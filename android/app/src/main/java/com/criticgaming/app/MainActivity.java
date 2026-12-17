package com.criticgaming.app;

import android.app.Activity;
import android.content.Intent;
import android.content.res.ColorStateList;
import android.graphics.Color;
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
        web.loadUrl(HOME + path);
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
            } else {
                view.setPadding(insets.getSystemWindowInsetLeft(),insets.getSystemWindowInsetTop(),insets.getSystemWindowInsetRight(),insets.getSystemWindowInsetBottom());
            }
            return insets;
        });
        root.requestApplyInsets();
        LinearLayout header = new LinearLayout(this);
        header.setGravity(Gravity.CENTER_VERTICAL); header.setPadding(dp(12),0,dp(8),0);
        ImageView logo = new ImageView(this);
        logo.setImageResource(R.drawable.cg_logo); logo.setContentDescription("CriticGaming");
        header.addView(logo, new LinearLayout.LayoutParams(dp(40),dp(40)));
        TextView title = label("CriticGaming",20);
        title.setTypeface(null, android.graphics.Typeface.BOLD);
        title.setPadding(dp(10),0,0,0);
        header.addView(title,new LinearLayout.LayoutParams(0,dp(52),1));
        title.setGravity(Gravity.CENTER_VERTICAL);
        Button refresh = button("Actualizar");
        refresh.setContentDescription("Actualizar contenido");
        refresh.setOnClickListener(v -> {
            if (errorPanel.getVisibility()==View.VISIBLE) { errorPanel.setVisibility(View.GONE); web.setVisibility(View.VISIBLE); web.loadUrl(failedUrl); }
            else web.reload();
        });
        header.addView(refresh,new LinearLayout.LayoutParams(dp(90),dp(52)));
        root.addView(header);
        progress = new ProgressBar(this,null,android.R.attr.progressBarStyleHorizontal);
        progress.setProgressTintList(ColorStateList.valueOf(RED));
        root.addView(progress,new LinearLayout.LayoutParams(-1,dp(3)));
        body = new FrameLayout(this);
        root.addView(body,new LinearLayout.LayoutParams(-1,0,1));
        web = new WebView(this);
        web.setBackgroundColor(Color.WHITE);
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
        LinearLayout nav = new LinearLayout(this);
        nav.setGravity(Gravity.CENTER);
        String[] names={"Inicio","Noticias","Análisis","Previews","Comunidad"};
        String[] paths={"#inicio","#noticias","#entradas","#previews","#cg-community"};
        for(int i=0;i<names.length;i++) {
            final String path=paths[i];
            Button item=button(names[i]);
            item.setOnClickListener(v->open(path));
            nav.addView(item,new LinearLayout.LayoutParams(0,dp(56),1));
        }
        root.addView(nav,new LinearLayout.LayoutParams(-1,dp(56)));
        if(state==null || web.restoreState(state)==null) open("");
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
    @Override protected void onResume(){super.onResume();if(web!=null)web.onResume();}
    @Override public void onBackPressed(){
        if(videoView!=null)hideVideo();
        else if(errorPanel.getVisibility()==View.VISIBLE)open("");
        else if(web.canGoBack())web.goBack();
        else super.onBackPressed();
    }
    @Override protected void onDestroy(){hideVideo();if(web!=null){body.removeView(web);web.destroy();}super.onDestroy();}
}
