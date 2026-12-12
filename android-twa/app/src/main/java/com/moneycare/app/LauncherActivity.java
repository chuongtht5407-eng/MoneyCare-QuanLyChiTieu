package com.moneycare.app;

import android.content.ActivityNotFoundException;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ActivityInfo;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.util.Log;
import android.widget.Toast;

import androidx.browser.trusted.TrustedWebActivityIntentBuilder;

import com.google.androidbrowserhelper.trusted.LauncherActivityMetadata;
import com.google.androidbrowserhelper.trusted.TwaLauncher;
import com.google.androidbrowserhelper.trusted.WebViewFallbackActivity;

public class LauncherActivity extends com.google.androidbrowserhelper.trusted.LauncherActivity {
    private static final String TAG = "MoneyCareLauncher";
    private static final String DEFAULT_LAUNCH_URL = "https://moneycare-2cde5.web.app/";

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        try {
            super.onCreate(savedInstanceState);
        } catch (Throwable t) {
            Log.e(TAG, "Unexpected error during TWA onCreate, falling back safely", t);
            launchSafeFallback(getSafeLaunchUri());
            return;
        }

        try {
            if (Build.VERSION.SDK_INT > Build.VERSION_CODES.O) {
                setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_USER_PORTRAIT);
            } else {
                setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED);
            }
        } catch (IllegalStateException e) {
            Log.w(TAG, "Ignoring setRequestedOrientation constraint on this window", e);
        }
    }

    @Override
    protected void launchTwa() {
        try {
            super.launchTwa();
        } catch (Throwable t) {
            Log.e(TAG, "launchTwa failed, launching safe fallback", t);
            launchSafeFallback(getSafeLaunchUri());
        }
    }

    @Override
    protected TwaLauncher.FallbackStrategy getFallbackStrategy() {
        final TwaLauncher.FallbackStrategy primaryFallback = super.getFallbackStrategy();
        return new TwaLauncher.FallbackStrategy() {
            @Override
            public void launch(
                    Context context,
                    TrustedWebActivityIntentBuilder twaBuilder,
                    String chromePackage,
                    Runnable completionCallback) {
                try {
                    if (primaryFallback != null) {
                        primaryFallback.launch(context, twaBuilder, chromePackage, completionCallback);
                        return;
                    }
                } catch (Throwable t) {
                    Log.w(TAG, "Primary fallback strategy failed, opening safe browser/WebView fallback", t);
                }

                Uri uri = twaBuilder != null && twaBuilder.getUri() != null
                        ? twaBuilder.getUri()
                        : getSafeLaunchUri();
                launchSafeFallback(uri);
                if (completionCallback != null) {
                    completionCallback.run();
                }
            }
        };
    }

    @Override
    protected Uri getLaunchingUrl() {
        try {
            Uri uri = super.getLaunchingUrl();
            return uri != null ? uri : Uri.parse(DEFAULT_LAUNCH_URL);
        } catch (Throwable t) {
            Log.w(TAG, "Failed to resolve launching URL, using default URL", t);
            return Uri.parse(DEFAULT_LAUNCH_URL);
        }
    }

    private Uri getSafeLaunchUri() {
        try {
            Uri uri = getLaunchingUrl();
            if (uri != null && uri.getScheme() != null) {
                return uri;
            }
        } catch (Throwable ignored) {
        }
        return Uri.parse(DEFAULT_LAUNCH_URL);
    }

    private void launchSafeFallback(Uri uri) {
        if (isFinishing()) {
            return;
        }
        Uri targetUri = uri != null ? uri : Uri.parse(DEFAULT_LAUNCH_URL);

        // 1. Try system browser via ACTION_VIEW
        try {
            Intent viewIntent = new Intent(Intent.ACTION_VIEW, targetUri);
            viewIntent.addCategory(Intent.CATEGORY_BROWSABLE);
            viewIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            startActivity(viewIntent);
            finish();
            return;
        } catch (ActivityNotFoundException | SecurityException e) {
            Log.w(TAG, "System browser ACTION_VIEW unavailable, trying WebView fallback", e);
        } catch (Throwable t) {
            Log.w(TAG, "Unexpected error launching system browser, trying WebView fallback", t);
        }

        // 2. Fallback to built-in WebViewFallbackActivity
        try {
            LauncherActivityMetadata metadata = getMetadata();
            if (metadata == null) {
                metadata = LauncherActivityMetadata.parse(this);
            }
            Intent webViewIntent = WebViewFallbackActivity.createLaunchIntent(this, targetUri, metadata);
            startActivity(webViewIntent);
            finish();
            return;
        } catch (Throwable t) {
            Log.e(TAG, "WebViewFallbackActivity failed", t);
        }

        Toast.makeText(
                this,
                "Khong tim thay trinh duyet ho tro de mo MoneyCare.",
                Toast.LENGTH_LONG
        ).show();
        finish();
    }
}
