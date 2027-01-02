package it.sand.scacchi;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.job.JobInfo;
import android.app.job.JobScheduler;
import android.content.ComponentName;
import android.content.ContentResolver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.UriPermission;
import android.database.Cursor;
import android.net.Uri;
import android.provider.DocumentsContract;
import android.provider.DocumentsContract.Document;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.StandardCopyOption;
import java.text.SimpleDateFormat;
import java.time.OffsetDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Collections;
import java.util.Date;
import java.util.List;
import java.util.Locale;
import org.json.JSONObject;

/**
 * Backup dei dati in un file .json, a mano o automatico, in una cartella scelta dall'utente.
 * I dati veri stanno nel localStorage della pagina, che ad app chiusa non si può leggere: la pagina ne tiene
 * aggiornata una copia interna (snapshot) e il backup automatico scrive quella.
 */
final class Backup {
    static final String FORMAT = "chess-openings-backup";
    static final int VERSION = 1;
    private static final String PREFIX = "chess-openings_";
    private static final int RW = Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_WRITE_URI_PERMISSION;
    private static final Object LOCK = new Object();
    // due id alternati: riprogrammare l'id di un lavoro in corso lo interromperebbe
    private static final int JOB_A = 1, JOB_B = 2;

    private Backup() {}

    static SharedPreferences prefs(Context c) { return c.getSharedPreferences("backup", Context.MODE_PRIVATE); }
    static int frequency(Context c) { return prefs(c).getInt("frequency", 0); }
    static int keep(Context c) { return prefs(c).getInt("keep", 5); }
    static long next(Context c) { return prefs(c).getLong("next", 0); }
    static boolean failed(Context c) { return prefs(c).getBoolean("failed", false); }
    static Uri folder(Context c) { String s = prefs(c).getString("folder", null); return s == null ? null : Uri.parse(s); }

    /* ---------- copia interna dei dati ---------- */
    private static File snapshot(Context c) { return new File(c.getFilesDir(), "backup-data.json"); }

    static void sync(Context c, String json) throws IOException {
        synchronized (LOCK) {
            File tmp = new File(c.getFilesDir(), "backup-data.tmp");
            try (FileOutputStream o = new FileOutputStream(tmp)) { o.write(json.getBytes(StandardCharsets.UTF_8)); o.getFD().sync(); }
            Files.move(tmp.toPath(), snapshot(c).toPath(), StandardCopyOption.REPLACE_EXISTING);
        }
    }

    /* ---------- scrittura ---------- */
    static String fileName() { return PREFIX + new SimpleDateFormat("yyyyMMdd-HHmmss", Locale.ROOT).format(new Date()) + ".json"; }

    static void write(Context c, Uri file) throws Exception {
        byte[] data;
        synchronized (LOCK) { data = Files.readAllBytes(snapshot(c).toPath()); }
        android.content.pm.PackageInfo p = c.getPackageManager().getPackageInfo(c.getPackageName(), 0);
        String head = "{\"format\":\"" + FORMAT + "\",\"version\":" + VERSION
            + ",\"created\":\"" + DateTimeFormatter.ISO_OFFSET_DATE_TIME.format(OffsetDateTime.now())
            + "\",\"app\":{\"name\":\"" + p.versionName + "\",\"code\":" + p.versionCode + "},\"data\":";
        try (OutputStream o = c.getContentResolver().openOutputStream(file, "wt")) {
            if (o == null) throw new IOException("no stream");
            o.write(head.getBytes(StandardCharsets.UTF_8)); o.write(data); o.write('}');
        }
    }

    /** Backup automatico nella cartella scelta, poi via i più vecchi. */
    static void run(Context c) throws Exception {
        Uri tree = folder(c);
        if (tree == null) throw new IOException("no folder");
        ContentResolver r = c.getContentResolver();
        Uri dir = DocumentsContract.buildDocumentUriUsingTree(tree, DocumentsContract.getTreeDocumentId(tree));
        Uri file = DocumentsContract.createDocument(r, dir, "application/json", fileName());
        if (file == null) throw new IOException("cannot create file");
        try { write(c, file); } catch (Exception e) {
            try { DocumentsContract.deleteDocument(r, file); } catch (Exception ignored) { }
            throw e;
        }
        cleanup(c);
    }

    /** Tiene gli ultimi "keep" file; tocca solo quelli col nome dei nostri backup. */
    static void cleanup(Context c) {
        int keep = keep(c); Uri tree = folder(c);
        if (keep <= 0 || tree == null) return;
        ContentResolver r = c.getContentResolver();
        List<String[]> found = new ArrayList<>();
        Uri kids = DocumentsContract.buildChildDocumentsUriUsingTree(tree, DocumentsContract.getTreeDocumentId(tree));
        try (Cursor q = r.query(kids, new String[] { Document.COLUMN_DISPLAY_NAME, Document.COLUMN_DOCUMENT_ID }, null, null, null)) {
            while (q != null && q.moveToNext()) {
                String n = q.getString(0);
                if (n != null && n.matches(PREFIX + "\\d{8}-\\d{6}\\.json")) found.add(new String[] { n, q.getString(1) });
            }
        } catch (Exception e) { return; }
        Collections.sort(found, (a, b) -> b[0].compareTo(a[0]));
        for (int i = keep; i < found.size(); i++) {
            try { DocumentsContract.deleteDocument(r, DocumentsContract.buildDocumentUriUsingTree(tree, found.get(i)[1])); } catch (Exception ignored) { }
        }
    }

    /* ---------- cartella ---------- */
    static boolean setFolder(Context c, Uri tree) {
        Uri old = folder(c);
        try { c.getContentResolver().takePersistableUriPermission(tree, RW); } catch (SecurityException e) { return false; }
        prefs(c).edit().putString("folder", tree.toString()).putBoolean("failed", false).commit();
        if (old != null && !old.equals(tree)) try { c.getContentResolver().releasePersistableUriPermission(old, RW); } catch (SecurityException ignored) { }
        return true;
    }

    static boolean hasPermission(Context c, Uri tree) {
        for (UriPermission p : c.getContentResolver().getPersistedUriPermissions()) if (p.getUri().equals(tree) && p.isWritePermission()) return true;
        return false;
    }

    /** Permesso sulla cartella revocato: si dimentica la cartella e si spegne il backup automatico. */
    static boolean dropLostFolder(Context c) {
        Uri f = folder(c);
        if (f == null || hasPermission(c, f)) return false;
        cancel(c);
        prefs(c).edit().remove("folder").putInt("frequency", 0).putLong("next", 0).putBoolean("failed", false).commit();
        return true;
    }

    static String folderName(Context c) {
        Uri f = folder(c);
        if (f == null) return null;
        String id = DocumentsContract.getTreeDocumentId(f), path = id.substring(id.indexOf(':') + 1);
        return path.isEmpty() ? id : path;
    }

    /* ---------- notifica ---------- */
    /** Lingua scelta nell'app (sta nella copia dei dati); se non si legge, quella del telefono. */
    private static boolean english(Context c) {
        try {
            synchronized (LOCK) {
                String l = new JSONObject(new String(Files.readAllBytes(snapshot(c).toPath()), StandardCharsets.UTF_8)).optString("lang");
                if (!l.isEmpty()) return l.equals("en");
            }
        } catch (Exception ignored) { }
        return !Locale.getDefault().getLanguage().equals("it");
    }

    /** Esito del backup automatico, senza suono né vibrazione. L'ultima notifica sostituisce la precedente. */
    private static void notifyResult(Context c, boolean ok) {
        boolean en = english(c);
        NotificationManager m = c.getSystemService(NotificationManager.class);
        m.createNotificationChannel(new NotificationChannel("backup", en ? "Automatic backup" : "Backup automatico", NotificationManager.IMPORTANCE_LOW));
        Notification.Builder b = new Notification.Builder(c, "backup").setSmallIcon(R.drawable.ic_backup).setAutoCancel(true)
            .setContentTitle(ok ? (en ? "Backup completed" : "Backup completato") : (en ? "Backup failed" : "Backup non riuscito"))
            .setContentIntent(PendingIntent.getActivity(c, 0, c.getPackageManager().getLaunchIntentForPackage(c.getPackageName()), PendingIntent.FLAG_IMMUTABLE));
        if (!ok) b.setContentText(en ? "Check the backup folder." : "Controlla la cartella del backup.");
        m.notify(1, b.build());
    }

    /* ---------- programmazione ---------- */
    /** Mezzanotte, fra "days" giorni. */
    static long nextTime(int days) {
        Calendar k = Calendar.getInstance();
        k.set(Calendar.HOUR_OF_DAY, 0); k.set(Calendar.MINUTE, 0); k.set(Calendar.SECOND, 0); k.set(Calendar.MILLISECOND, 0);
        k.add(Calendar.DAY_OF_MONTH, days);
        return k.getTimeInMillis();
    }

    static void cancel(Context c) { JobScheduler s = c.getSystemService(JobScheduler.class); s.cancel(JOB_A); s.cancel(JOB_B); }

    private static void enqueue(Context c, int id, long when) {
        prefs(c).edit().putLong("next", when).commit();
        c.getSystemService(JobScheduler.class).schedule(new JobInfo.Builder(id, new ComponentName(c, BackupJob.class))
            .setMinimumLatency(Math.max(0, when - System.currentTimeMillis())).setPersisted(true).build());
    }

    static void setFrequency(Context c, int days) {
        cancel(c);
        prefs(c).edit().putInt("frequency", days).putLong("next", 0).putInt("tries", 0).putBoolean("failed", false).commit();
        if (days > 0 && folder(c) != null) enqueue(c, JOB_A, nextTime(days));
    }

    /** All'apertura dell'app: rimette in coda il backup se manca, e fa subito quello saltato. */
    static void ensure(Context c) {
        if (dropLostFolder(c) || frequency(c) <= 0 || folder(c) == null) return;
        JobScheduler s = c.getSystemService(JobScheduler.class);
        long next = next(c), now = System.currentTimeMillis();
        boolean pending = s.getPendingJob(JOB_A) != null || s.getPendingJob(JOB_B) != null;
        if (pending && next > now) return;
        cancel(c);
        enqueue(c, JOB_A, next > 0 ? next : nextTime(frequency(c)));
    }

    /** Lavoro in background: al terzo errore di fila si avvisa con la notifica e si aspetta il giro dopo. */
    static void runJob(Context c, int id) {
        if (frequency(c) <= 0) return;
        if (dropLostFolder(c)) { notifyResult(c, false); return; }
        long when = nextTime(frequency(c));
        try {
            run(c);
            prefs(c).edit().putInt("tries", 0).putBoolean("failed", false).commit();
            notifyResult(c, true);
        } catch (Exception e) {
            int tries = prefs(c).getInt("tries", 0) + 1;
            prefs(c).edit().putInt("tries", tries % 3).putBoolean("failed", true).commit();
            if (tries < 3) when = Math.min(when, System.currentTimeMillis() + 10 * 60_000L * tries);
            else notifyResult(c, false);
        }
        if (frequency(c) > 0) enqueue(c, id == JOB_A ? JOB_B : JOB_A, when);
    }
}
