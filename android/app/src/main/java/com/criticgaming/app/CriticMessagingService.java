package com.criticgaming.app;

import android.app.Notification;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Intent;
import com.google.firebase.messaging.FirebaseMessagingService;
import com.google.firebase.messaging.RemoteMessage;

public final class CriticMessagingService extends FirebaseMessagingService {
    @Override public void onNewToken(String token) { PushSettings.sync(this); }
    @Override public void onMessageReceived(RemoteMessage message) {
        // Use data-only FCM messages so user preferences are enforced even in background.
        int i = PushSettings.index(message.getData().get("category"));
        if(i < 0 || !PushSettings.enabled(this,i) || !PushSettings.permitted(this)) return;
        PushSettings.channels(this);
        String title=message.getData().get("title"), body=message.getData().get("body");
        if(title==null || title.trim().isEmpty()) title="CriticGaming";
        if(body==null || body.trim().isEmpty()) return;
        Intent intent=new Intent(this,MainActivity.class).putExtra("cg_push_category",PushSettings.TOPICS[i]);
        intent.addFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        PendingIntent tap=PendingIntent.getActivity(this,i,intent,PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        Notification n=new Notification.Builder(this,PushSettings.TOPICS[i])
            .setSmallIcon(R.drawable.ic_notifications).setContentTitle(title).setContentText(body)
            .setStyle(new Notification.BigTextStyle().bigText(body)).setContentIntent(tap).setAutoCancel(true).build();
        getSystemService(NotificationManager.class).notify((int)(System.nanoTime() & 0x7fffffff),n);
    }
}
