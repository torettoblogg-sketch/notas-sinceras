package com.criticgaming.app;

import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.content.Context;
import android.content.SharedPreferences;
import android.os.Build;
import com.google.firebase.FirebaseApp;
import com.google.firebase.messaging.FirebaseMessaging;

final class PushSettings {
    static final String[] LABELS = {"Noticias importantes", "Nuevos análisis", "Nuevas previews", "Concursos"};
    static final String[] TOPICS = {"cg_news", "cg_reviews", "cg_previews", "cg_contests"};
    static final String[] ROUTES = {"#noticias", "#entradas", "#previews", "#inicio"};
    static SharedPreferences prefs(Context c) { return c.getSharedPreferences("push_preferences", Context.MODE_PRIVATE); }
    static boolean configured(Context c) { return !FirebaseApp.getApps(c).isEmpty(); }
    static boolean permitted(Context c) {
        return c.getSystemService(NotificationManager.class).areNotificationsEnabled()
            && (Build.VERSION.SDK_INT < 33 || c.checkSelfPermission(android.Manifest.permission.POST_NOTIFICATIONS) == android.content.pm.PackageManager.PERMISSION_GRANTED);
    }
    static boolean enabled(Context c, int i) { return prefs(c).getBoolean(TOPICS[i], false); }
    static boolean any(Context c) { for(int i=0;i<TOPICS.length;i++) if(enabled(c,i)) return true; return false; }
    static void channels(Context c) {
        NotificationManager nm = c.getSystemService(NotificationManager.class);
        for(int i=0;i<TOPICS.length;i++) nm.createNotificationChannel(new NotificationChannel(TOPICS[i], LABELS[i], NotificationManager.IMPORTANCE_DEFAULT));
    }
    static void sync(Context c) {
        if(!configured(c)) return;
        FirebaseMessaging f = FirebaseMessaging.getInstance();
        if(!permitted(c) || !any(c)) {
            if(f.isAutoInitEnabled()) {
                for(String topic:TOPICS) f.unsubscribeFromTopic(topic);
                f.setAutoInitEnabled(false);
            }
            return;
        }
        f.setAutoInitEnabled(true);
        for(int i=0;i<TOPICS.length;i++) {
            if(enabled(c,i)) f.subscribeToTopic(TOPICS[i]);
            else f.unsubscribeFromTopic(TOPICS[i]);
        }
    }
    static int index(String category) {
        for(int i=0;i<TOPICS.length;i++) if(TOPICS[i].equals(category)) return i;
        return -1;
    }
}
