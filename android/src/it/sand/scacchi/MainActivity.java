package it.sand.scacchi;

import android.Manifest;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.DocumentsContract;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import org.json.JSONException;
import org.json.JSONObject;

/** WebView a schermo intero: l'app vera è in assets/www, servita come https://app.local/. */
public class MainActivity extends Activity {
    private static final String HOST = "app.local";
    private WebView web;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().setStatusBarColor(Color.parseColor("#120f24"));
        getWindow().setNavigationBarColor(Color.parseColor("#120f24"));
        web = new WebView(this);
        web.setBackgroundColor(Color.parseColor("#120f24"));
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (!HOST.equals(u.getHost())) return new WebResourceResponse("text/plain", "utf-8", 403, "Blocked", null, null);
                String p = u.getPath();
                if (p == null || p.equals("/")) p = "/index.html";
                try {
                    InputStream in = getAssets().open("www" + p);
                    return new WebResourceResponse(mime(p), "utf-8", in);
                } catch (IOException e) {
                    return new WebResourceResponse("text/plain", "utf-8", 404, "Not found", null, null);
                }
            }
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                return !HOST.equals(r.getUrl().getHost());
            }
        });
        web.addJavascriptInterface(new Bridge(), "AndroidApp"); // la pagina carica solo file dell'app (vedi sopra)
        setContentView(web);
        web.loadUrl("https://" + HOST + "/index.html");
        // non rileggere la condivisione se l'app viene riaperta dalle recenti
        if (state == null && (getIntent().getFlags() & Intent.FLAG_ACTIVITY_LAUNCHED_FROM_HISTORY) == 0) receive(getIntent());
        // backup automatico già attivo da una versione senza notifiche: il permesso si chiede una volta sola
        if (Backup.frequency(this) > 0 && !Backup.prefs(this).getBoolean("asked", false)) askNotifications();
    }

    private static String mime(String p) {
        if (p.endsWith(".html")) return "text/html";
        if (p.endsWith(".js")) return "text/javascript";
        if (p.endsWith(".css")) return "text/css";
        if (p.endsWith(".svg")) return "image/svg+xml";
        if (p.endsWith(".png")) return "image/png";
        if (p.endsWith(".json")) return "application/json";
        return "application/octet-stream";
    }

    @Override
    public void onBackPressed() {
        // Il tasto indietro lo gestisce la pagina; se risponde "false" si esce.
        web.evaluateJavascript("window.appBack ? String(window.appBack()) : 'false'", v -> {
            if (!"\"true\"".equals(v)) finish();
        });
    }

    @Override
    protected void onResume() {
        super.onResume();
        Backup.ensure(this);
        tell("refresh");
    }

    /* ---------- PGN condiviso da un'altra app ---------- */
    private static final int MAX_SHARED = 1 << 20;
    private volatile String shared;

    @Override
    protected void onNewIntent(Intent i) {
        super.onNewIntent(i);
        setIntent(i);
        receive(i);
    }

    private void receive(Intent i) {
        if (i == null || !Intent.ACTION_SEND.equals(i.getAction())) return;
        CharSequence text = i.getCharSequenceExtra(Intent.EXTRA_TEXT);
        Uri file = i.getParcelableExtra(Intent.EXTRA_STREAM);
        new Thread(() -> {
            String s = "";
            // solo content://, così nessuno può farci leggere i file privati dell'app
            if (file != null && "content".equals(file.getScheme())) try { s = read(file, MAX_SHARED); } catch (Exception ignored) { }
            if (s.isEmpty() && text != null && text.length() <= MAX_SHARED) s = text.toString();
            shared = s;
            runOnUiThread(() -> web.evaluateJavascript("window.onShared && window.onShared()", null)); // se la pagina non è pronta, lo chiede lei all'avvio
        }).start();
    }

    /* ---------- backup ---------- */
    private static final int FOLDER = 1, EXPORT = 2, IMPORT = 3, MAX_IMPORT = 50 << 20;
    private volatile String imported;

    /** Da Android 13 le notifiche vanno autorizzate; senza permesso il backup funziona lo stesso, ma in silenzio totale. */
    private void askNotifications() {
        if (Build.VERSION.SDK_INT < 33 || checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED) return;
        Backup.prefs(this).edit().putBoolean("asked", true).commit();
        requestPermissions(new String[] { Manifest.permission.POST_NOTIFICATIONS }, 0);
    }

    /** Avvisa la pagina: window.onBackup(evento). */
    private void tell(String event) {
        runOnUiThread(() -> web.evaluateJavascript("window.onBackup && window.onBackup('" + event + "')", null));
    }

    private void pick(Intent i, int code) {
        runOnUiThread(() -> { try { startActivityForResult(i, code); } catch (ActivityNotFoundException e) { tell("error"); } });
    }

    /** Metodi chiamati dalla pagina (backup.js, review.js). */
    private class Bridge {
        /** Testo condiviso da un'altra app: null se non c'è, vuoto se non si riesce a leggere. */
        @JavascriptInterface public String takeShared() { String s = shared; shared = null; return s; }
        @JavascriptInterface public boolean sync(String json) {
            try { Backup.sync(MainActivity.this, json); return true; } catch (IOException e) { return false; }
        }
        @JavascriptInterface public String state() {
            MainActivity a = MainActivity.this;
            Backup.dropLostFolder(a);
            try {
                return new JSONObject().put("frequency", Backup.frequency(a)).put("keep", Backup.keep(a)).put("folder", Backup.folderName(a))
                    .put("next", Backup.next(a)).put("failed", Backup.failed(a)).toString();
            } catch (JSONException e) { return "{}"; }
        }
        @JavascriptInterface public void setFrequency(int days) {
            Backup.setFrequency(MainActivity.this, days);
            if (days > 0) runOnUiThread(MainActivity.this::askNotifications);
        }
        @JavascriptInterface public void setKeep(int n) {
            Backup.prefs(MainActivity.this).edit().putInt("keep", n).commit();
            if (Backup.frequency(MainActivity.this) > 0) new Thread(() -> Backup.cleanup(MainActivity.this)).start();
        }
        @JavascriptInterface public void pickFolder() {
            pick(new Intent(Intent.ACTION_OPEN_DOCUMENT_TREE).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_WRITE_URI_PERMISSION | Intent.FLAG_GRANT_PERSISTABLE_URI_PERMISSION), FOLDER);
        }
        @JavascriptInterface public void exportNow() {
            Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("application/json").putExtra(Intent.EXTRA_TITLE, Backup.fileName());
            Uri f = Backup.folder(MainActivity.this);
            if (f != null) i.putExtra(DocumentsContract.EXTRA_INITIAL_URI, DocumentsContract.buildDocumentUriUsingTree(f, DocumentsContract.getTreeDocumentId(f)));
            pick(i, EXPORT);
        }
        // molti gestori di file non riconoscono il tipo dei .json: si mostrano tutti e si controlla il contenuto
        @JavascriptInterface public void pickImport() { pick(new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*"), IMPORT); }
        @JavascriptInterface public String takeImport() { String s = imported; imported = null; return s; }
        @JavascriptInterface public void toast(String s) { runOnUiThread(() -> Toast.makeText(MainActivity.this, s, Toast.LENGTH_LONG).show()); }
    }

    @Override
    protected void onActivityResult(int code, int result, Intent data) {
        super.onActivityResult(code, result, data);
        Uri u = result == RESULT_OK && data != null ? data.getData() : null;
        if (u == null) { tell("cancel"); return; }
        if (code == FOLDER) {
            boolean ok = Backup.setFolder(this, u);
            if (ok) Backup.ensure(this);
            tell(ok ? "folder" : "error");
        } else new Thread(() -> {
            try {
                if (code == EXPORT) { Backup.write(this, u); tell("exported"); }
                else { imported = read(u, MAX_IMPORT); tell("import"); }
            } catch (Exception e) { tell("error"); }
        }).start();
    }

    private String read(Uri u, int max) throws IOException {
        try (InputStream in = getContentResolver().openInputStream(u)) {
            if (in == null) throw new IOException("no stream");
            ByteArrayOutputStream o = new ByteArrayOutputStream();
            byte[] b = new byte[65536];
            for (int n; (n = in.read(b)) > 0;) { o.write(b, 0, n); if (o.size() > max) return ""; }
            return new String(o.toByteArray(), StandardCharsets.UTF_8);
        }
    }
}
