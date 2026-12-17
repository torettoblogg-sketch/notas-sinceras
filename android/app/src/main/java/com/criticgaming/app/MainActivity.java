package com.criticgaming.app;

import android.app.Activity;
import android.content.Intent;
import android.content.res.ColorStateList;
import android.graphics.Color;
import android.graphics.drawable.GradientDrawable;
import android.graphics.drawable.RippleDrawable;
import android.net.Uri;
import android.os.Bundle;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.webkit.CookieManager;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.ProgressBar;
import android.widget.TextView;
import android.widget.Toast;

public final class MainActivity extends Activity {
    private static final String HOME = "https://criticgaming.com/";
    private static final int DARK = Color.rgb(17,23,34);
    private static final int RED = Color.rgb(232,91,98);
    private static final int PANEL = Color.rgb(25,34,48);
    private static final int MUTED = Color.rgb(166,180,200);
    private static final int ACTIVE = Color.rgb(255,157,164);
    private final String[] tabs = {"Inicio","Noticias","Análisis","Previews","Comunidad"};
    private final String[] routes = {"#inicio","#noticias","#entradas","#previews","#cg-community"};
    private final int[] icons = {R.drawable.ic_home,R.drawable.ic_news,R.drawable.ic_review,R.drawable.ic_preview,R.drawable.ic_community};
    private final LinearLayout[] tabViews = new LinearLayout[5];
    private final ImageView[] tabIcons = new ImageView[5];
    private final TextView[] tabLabels = new TextView[5];
    private final FrameLayout[] tabPills = new FrameLayout[5];
    private LinearLayout nav;
    private WebView web;
    private LinearLayout errorPanel;
    private ProgressBar progress;
    private FrameLayout body;
    private View videoView;
    private WebChromeClient.CustomViewCallback videoCallback;
    private LinearLayout root;
    private String failedUrl = HOME;

    private int dp(float v) { return Math.round(v * getResources().getDisplayMetrics().density); }
    private TextView label(String text, int size) {
        TextView t = new TextView(this);
        t.setText(text); t.setTextColor(Color.WHITE); t.setTextSize(size); return t;
    }
    private Button button(String text) {
        Button b = new Button(this);
        b.setText(text); b.setTextColor(Color.WHITE); b.setTextSize(12);
        b.setAllCaps(false); b.setMinWidth(0); b.setMinimumWidth(0);
        b.setPadding(dp(3),0,dp(3),0);
        b.setBackgroundTintList(ColorStateList.valueOf(DARK));
        return b;
    }
    private GradientDrawable rounded(int color,int radius) {
        GradientDrawable bg = new GradientDrawable(); bg.setColor(color); bg.setCornerRadius(dp(radius)); return bg;
    }
    private RippleDrawable ripple(int color,int radius) {
        return new RippleDrawable(ColorStateList.valueOf(0x33FFFFFF),rounded(color,radius),rounded(Color.WHITE,radius));
    }
    private FrameLayout iconAction(int drawable,String description,View.OnClickListener action) {
        FrameLayout hit = new FrameLayout(this);
        hit.setBackground(ripple(PANEL,14)); hit.setContentDescription(description);
        hit.setFocusable(true); hit.setOnClickListener(action);
        ImageView icon = new ImageView(this);
        icon.setImageResource(drawable); icon.setColorFilter(Color.WHITE);
        icon.setImportantForAccessibility(View.IMPORTANT_FOR_ACCESSIBILITY_NO);
        hit.addView(icon,new FrameLayout.LayoutParams(dp(23),dp(23),Gravity.CENTER));
        return hit;
    }
    private void selectTab(int selected) {
        for(int i=0;i<tabs.length;i++) {
            if(tabViews[i]==null)continue;
            boolean active=i==selected;
            tabViews[i].setSelected(active);
            tabPills[i].setBackground(rounded(active?0xFF403039:Color.TRANSPARENT,16));
            tabIcons[i].setColorFilter(active?ACTIVE:MUTED);
            tabLabels[i].setTextColor(active?ACTIVE:MUTED);
            tabLabels[i].setTypeface(null,active?android.graphics.Typeface.BOLD:android.graphics.Typeface.NORMAL);
        }
    }
    private void syncTab(String url) {
        if(url==null)return;
        Uri uri=Uri.parse(url); if(!trusted(uri))return;
        String p=uri.getPath(), f=uri.getFragment();
        if(p==null)p="";
        if(p.contains("/noticias"))selectTab(1);
        else if(p.contains("/analisis"))selectTab(2);
        else if(p.contains("/previews"))selectTab(3);
        else if("noticias".equals(f))selectTab(1);
        else if("entradas".equals(f)||"lista".equals(f)||"cg-featured".equals(f))selectTab(2);
        else if("previews".equals(f))selectTab(3);
        else if("cg-community".equals(f))selectTab(4);
        else selectTab(0);
    }
    private void compactWebsite(WebView view,String url) {
        if(url==null)return;
        Uri uri=Uri.parse(url);
        if(!trusted(uri)||!("/".equals(uri.getPath())||"".equals(uri.getPath())))return;
        // Presentation only; never alters account forms, article data, or the public site.
        String js="(function(){if(document.getElementById('cg-native-style'))return;"+
            "var s=document.createElement('style');s.id='cg-native-style';"+
            "s.textContent='@media(max-width:700px){.site-header .wordmark{display:none!important}.site-header .site-nav a:not([href=\\\"#criterio\\\"]){display:none!important}.site-header .site-bar{display:flex!important;flex-wrap:wrap;justify-content:space-between;gap:.45rem!important;padding:.55rem 0!important;width:calc(100% - 1.5rem)!important}.site-header .site-nav{order:2!important;border:0!important;padding:0!important}.site-header .site-tools{order:1!important;flex:1;gap:.5rem!important}.masthead{padding-top:1.35rem!important;padding-bottom:1.25rem!important}main,.colophon{width:calc(100% - 1.5rem)!important}}';document.head.appendChild(s);})();";
        view.evaluateJavascript(js,null);
    }
    private boolean trusted(Uri uri) {
        String host = uri.getHost();
        return "https".equalsIgnoreCase(uri.getScheme()) && uri.getPort() == -1
                && ("criticgaming.com".equalsIgnoreCase(host) || "www.criticgaming.com".equalsIgnoreCase(host));
    }
    private boolean navigate(Uri uri) {
        if (trusted(uri)) return false;
        String s = uri.getScheme();
        if ("https".equalsIgnoreCase(s) || "http".equalsIgnoreCase(s) || "mailto".equalsIgnoreCase(s) || "tel".equalsIgnoreCase(s)) {
            try { startActivity(new Intent(Intent.ACTION_VIEW, uri)); }
            catch (Exception ex) { Toast.makeText(this, "No se puede abrir el enlace", Toast.LENGTH_SHORT).show(); }
        }
        return true;
    }
    private void open(String path) {
        errorPanel.setVisibility(View.GONE);
        web.setVisibility(View.VISIBLE);
        String url=HOME+path; syncTab(url); web.loadUrl(url);
    }
    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setBackgroundColor(DARK);
        setContentView(root);
        root.setOnApplyWindowInsetsListener((view,insets) -> {
            if (android.os.Build.VERSION.SDK_INT >= 30) {
                android.graphics.Insets edges = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                view.setPadding(edges.left,edges.top,edges.right,edges.bottom);
                if(nav!=null)nav.setVisibility(insets.isVisible(WindowInsets.Type.ime())?View.GONE:View.VISIBLE);
            } else {
                view.setPadding(insets.getSystemWindowInsetLeft(),insets.getSystemWindowInsetTop(),insets.getSystemWindowInsetRight(),insets.getSystemWindowInsetBottom());
            }
            return insets;
        });
        root.requestApplyInsets();
        LinearLayout header = new LinearLayout(this);
        header.setGravity(Gravity.CENTER_VERTICAL); header.setPadding(dp(14),dp(6),dp(10),dp(6));
        ImageView logo = new ImageView(this);
        logo.setImageResource(R.drawable.cg_logo); logo.setContentDescription("CriticGaming");
        logo.setScaleType(ImageView.ScaleType.FIT_CENTER);
        header.addView(logo, new LinearLayout.LayoutParams(dp(42),dp(42)));
        LinearLayout brand = new LinearLayout(this);
        brand.setOrientation(LinearLayout.VERTICAL); brand.setGravity(Gravity.CENTER_VERTICAL);
        brand.setPadding(dp(10),0,dp(4),0);
        TextView title = label("CriticGaming",20);
        title.setSingleLine(true); title.setEllipsize(android.text.TextUtils.TruncateAt.END);
        title.setTypeface(null, android.graphics.Typeface.BOLD);
        TextView subtitle = label("REVISTA DE VIDEOJUEGOS",10);
        subtitle.setTextColor(MUTED); subtitle.setLetterSpacing(.08f);
        subtitle.setSingleLine(true);
        brand.addView(title); brand.addView(subtitle);
        header.addView(brand,new LinearLayout.LayoutParams(0,dp(54),1));
        FrameLayout refresh = iconAction(R.drawable.ic_refresh,"Actualizar contenido",v -> {
            if (errorPanel.getVisibility()==View.VISIBLE) { errorPanel.setVisibility(View.GONE); web.setVisibility(View.VISIBLE); web.loadUrl(failedUrl); }
            else web.reload();
        });
        header.addView(refresh,new LinearLayout.LayoutParams(dp(48),dp(48)));
        FrameLayout share = iconAction(R.drawable.ic_share,"Compartir página",v -> {
            String url=web.getUrl();
            if(url==null||!trusted(Uri.parse(url)))url=HOME;
            Intent send=new Intent(Intent.ACTION_SEND);
            send.setType("text/plain");send.putExtra(Intent.EXTRA_TEXT,url);
            startActivity(Intent.createChooser(send,"Compartir CriticGaming"));
        });
        LinearLayout.LayoutParams shareParams=new LinearLayout.LayoutParams(dp(48),dp(48));
        shareParams.leftMargin=dp(6);header.addView(share,shareParams);
        FrameLayout bell = iconAction(R.drawable.ic_notifications,"Notificaciones",v -> notificationSettings());
        LinearLayout.LayoutParams bellParams=new LinearLayout.LayoutParams(dp(42),dp(48));
        bellParams.leftMargin=dp(4);header.addView(bell,bellParams);
        root.addView(header);
        progress = new ProgressBar(this,null,android.R.attr.progressBarStyleHorizontal);
        progress.setProgressTintList(ColorStateList.valueOf(RED));
        root.addView(progress,new LinearLayout.LayoutParams(-1,dp(3)));
        body = new FrameLayout(this);
        root.addView(body,new LinearLayout.LayoutParams(-1,0,1));
        web = new WebView(this);
        web.setBackgroundColor(Color.rgb(244,239,230));
        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setMediaPlaybackRequiresUserGesture(true);
        settings.setSupportMultipleWindows(true);
        settings.setJavaScriptCanOpenWindowsAutomatically(false);
        CookieManager.getInstance().setAcceptCookie(true);
        CookieManager.getInstance().setAcceptThirdPartyCookies(web,false);
        body.addView(web,new FrameLayout.LayoutParams(-1,-1));
        errorPanel = new LinearLayout(this);
        errorPanel.setOrientation(LinearLayout.VERTICAL);
        errorPanel.setGravity(Gravity.CENTER);
        errorPanel.setPadding(dp(24),dp(24),dp(24),dp(24));
        errorPanel.setBackgroundColor(DARK);
        TextView error = label("No se ha podido cargar CriticGaming. Comprueba tu conexión.",18);
        error.setGravity(Gravity.CENTER);
        errorPanel.addView(error,new LinearLayout.LayoutParams(-1,-2));
        Button retry = button("Reintentar");
        retry.setOnClickListener(v -> refresh.performClick());
        errorPanel.addView(retry,new LinearLayout.LayoutParams(dp(160),dp(56)));
        body.addView(errorPanel,new FrameLayout.LayoutParams(-1,-1));
        errorPanel.setVisibility(View.GONE);
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView w, WebResourceRequest r) {
                return r.isForMainFrame() && navigate(r.getUrl());
            }
            @Override public void onPageStarted(WebView w,String url,android.graphics.Bitmap icon) {
                progress.setVisibility(View.VISIBLE);
            }
            @Override public void onPageFinished(WebView w,String url) {
                compactWebsite(w,url); syncTab(url);
            }
            @Override public void doUpdateVisitedHistory(WebView w,String url,boolean reload) {syncTab(url);}
            @Override public void onReceivedError(WebView w,WebResourceRequest r,WebResourceError e) {
                if(r.isForMainFrame()) {
                    failedUrl = trusted(r.getUrl()) ? r.getUrl().toString() : HOME;
                    errorPanel.setVisibility(View.VISIBLE); web.setVisibility(View.INVISIBLE);
                    progress.setVisibility(View.INVISIBLE);
                }
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override public void onProgressChanged(WebView view,int value) {
                progress.setProgress(value);
                if (errorPanel.getVisibility()!=View.VISIBLE)
                    progress.setVisibility(value==100 ? View.INVISIBLE : View.VISIBLE);
            }
            @Override public boolean onCreateWindow(WebView view,boolean dialog,boolean gesture,android.os.Message message) {
                if(!gesture) return false;
                WebView popup = new WebView(MainActivity.this);
                popup.getSettings().setAllowFileAccess(false);
                popup.getSettings().setAllowContentAccess(false);
                popup.setWebViewClient(new WebViewClient() {
                    @Override public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r) {
                        if (r.isForMainFrame()) {
                            if(!navigate(r.getUrl())) web.loadUrl(r.getUrl().toString());
                            v.post(v::destroy);
                        }
                        return true;
                    }
                });
                WebView.WebViewTransport transport = (WebView.WebViewTransport) message.obj;
                transport.setWebView(popup); message.sendToTarget(); return true;
            }
            @Override public void onShowCustomView(View view, CustomViewCallback callback) {
                if(videoView!=null) {callback.onCustomViewHidden();return;}
                videoView=view; videoCallback=callback;
                root.setVisibility(View.GONE);
                addContentView(view,new ViewGroup.LayoutParams(-1,-1));
            }
            @Override public void onHideCustomView(){ hideVideo(); }
        });
        View rule=new View(this);rule.setBackgroundColor(0xFF344052);
        root.addView(rule,new LinearLayout.LayoutParams(-1,dp(1)));
        nav = new LinearLayout(this);
        nav.setGravity(Gravity.CENTER);nav.setBackgroundColor(DARK);nav.setPadding(dp(3),dp(5),dp(3),dp(5));
        for(int i=0;i<tabs.length;i++) {
            final int index=i;
            LinearLayout item=new LinearLayout(this);
            item.setOrientation(LinearLayout.VERTICAL);item.setGravity(Gravity.CENTER);
            item.setContentDescription(tabs[i]);item.setFocusable(true);
            item.setBackground(ripple(Color.TRANSPARENT,14));
            item.setOnClickListener(v->open(routes[index]));
            FrameLayout pill=new FrameLayout(this);
            ImageView image=new ImageView(this);image.setImageResource(icons[i]);
            image.setImportantForAccessibility(View.IMPORTANT_FOR_ACCESSIBILITY_NO);
            pill.addView(image,new FrameLayout.LayoutParams(dp(24),dp(24),Gravity.CENTER));
            item.addView(pill,new LinearLayout.LayoutParams(dp(48),dp(32)));
            TextView caption=label(tabs[i],11);
            caption.setGravity(Gravity.CENTER);caption.setMaxLines(1);
            caption.setImportantForAccessibility(View.IMPORTANT_FOR_ACCESSIBILITY_NO);
            item.addView(caption,new LinearLayout.LayoutParams(-1,-2));
            nav.addView(item,new LinearLayout.LayoutParams(0,dp(58),1));
            tabViews[i]=item;tabIcons[i]=image;tabLabels[i]=caption;tabPills[i]=pill;
        }
        root.addView(nav,new LinearLayout.LayoutParams(-1,-2));
        selectTab(0);
        if(state==null || web.restoreState(state)==null) open("");
        else syncTab(web.getUrl());
        PushSettings.channels(this);
        handlePush(getIntent());
    }
    private void notificationSettings() {
        boolean[] chosen=new boolean[PushSettings.TOPICS.length];
        for(int i=0;i<chosen.length;i++) chosen[i]=PushSettings.enabled(this,i);
        android.app.AlertDialog.Builder dialog=new android.app.AlertDialog.Builder(this).setTitle("Notificaciones");
        if(!PushSettings.configured(this)) {
            dialog.setMessage("Firebase aún no está configurado en esta versión. Los avisos push no están activos.")
                .setPositiveButton("Cerrar",null).show();
            return;
        }
        dialog.setMultiChoiceItems(PushSettings.LABELS,chosen,(d,i,checked)->chosen[i]=checked)
            .setNegativeButton("Cancelar",null)
            .setPositiveButton("Guardar",(d,w)->{
                android.content.SharedPreferences.Editor edit=PushSettings.prefs(this).edit();
                for(int i=0;i<chosen.length;i++) edit.putBoolean(PushSettings.TOPICS[i],chosen[i]);
                edit.apply();
                if(PushSettings.any(this) && !PushSettings.permitted(this)) {
                    if(android.os.Build.VERSION.SDK_INT>=33 && checkSelfPermission(android.Manifest.permission.POST_NOTIFICATIONS)!=android.content.pm.PackageManager.PERMISSION_GRANTED)
                        requestPermissions(new String[]{android.Manifest.permission.POST_NOTIFICATIONS},301);
                    else startActivity(new Intent(android.provider.Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(android.provider.Settings.EXTRA_APP_PACKAGE,getPackageName()));
                }
                PushSettings.sync(this);
            }).show();
    }
    @Override public void onRequestPermissionsResult(int code,String[] permissions,int[] results) {
        super.onRequestPermissionsResult(code,permissions,results);
        if(code==301) PushSettings.sync(this);
    }
    private void handlePush(Intent intent) {
        if(intent==null || web==null)return;
        int i=PushSettings.index(intent.getStringExtra("cg_push_category"));
        intent.removeExtra("cg_push_category");
        if(i>=0 && PushSettings.enabled(this,i)) open(PushSettings.ROUTES[i]);
    }
    @Override protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);setIntent(intent);handlePush(intent);
    }
    private void hideVideo() {
        if(videoView==null) return;
        if(videoView.getParent() instanceof ViewGroup) ((ViewGroup)videoView.getParent()).removeView(videoView);
        videoView=null;
        root.setVisibility(View.VISIBLE);
        if(videoCallback!=null){videoCallback.onCustomViewHidden();videoCallback=null;}
    }
    @Override protected void onSaveInstanceState(Bundle out){web.saveState(out);super.onSaveInstanceState(out);}
    @Override protected void onPause(){super.onPause();web.onPause();CookieManager.getInstance().flush();}
    @Override protected void onResume(){super.onResume();if(web!=null)web.onResume();PushSettings.sync(this);}
    @Override public void onBackPressed(){
        if(videoView!=null)hideVideo();
        else if(errorPanel.getVisibility()==View.VISIBLE)open("");
        else if(web.canGoBack())web.goBack();
        else super.onBackPressed();
    }
    @Override protected void onDestroy(){hideVideo();if(web!=null){body.removeView(web);web.destroy();}super.onDestroy();}
}
