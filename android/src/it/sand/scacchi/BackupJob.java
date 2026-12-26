package it.sand.scacchi;

import android.app.job.JobParameters;
import android.app.job.JobService;

/** Esegue il backup automatico all'ora programmata, anche ad app chiusa. */
public class BackupJob extends JobService {
    @Override
    public boolean onStartJob(JobParameters p) {
        new Thread(() -> { try { Backup.runJob(this, p.getJobId()); } finally { jobFinished(p, false); } }).start();
        return true;
    }

    @Override
    public boolean onStopJob(JobParameters p) { return false; } // se manca, lo rimette in coda Backup.ensure
}
