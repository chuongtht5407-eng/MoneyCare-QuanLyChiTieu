import java.util.Properties

plugins {
    id("com.android.application")
}

val keystorePropsFile = rootProject.file("keystore.properties")
val keystoreProps = Properties().apply {
    if (keystorePropsFile.exists()) {
        keystorePropsFile.inputStream().use { load(it) }
    }
}

val twaHost = "moneycare-2cde5.web.app"
val twaLaunchUrl = "https://$twaHost/"

android {
    namespace = "com.moneycare.app"
    compileSdk = 36

    defaultConfig {
        applicationId = "com.moneycare.app"
        minSdk = 24
        targetSdk = 35
        versionCode = 1
        versionName = "3.5.0"

        resValue("string", "appName", "MoneyCare")
        resValue("string", "launcherName", "MoneyCare")
        resValue("string", "hostName", twaHost)
        resValue("string", "launchUrl", twaLaunchUrl)
        resValue("string", "fullScopeUrl", "https://$twaHost/")
        resValue("string", "webManifestUrl", "https://$twaHost/manifest.webmanifest")
        resValue("string", "providerAuthority", "com.moneycare.app.fileprovider")
        resValue("string", "fallbackType", "customtabs")
        resValue("string", "orientation", "portrait")
        resValue("string", "enableSiteSettingsShortcut", "true")
        resValue(
            "string",
            "assetStatements",
            """[{\"relation\":[\"delegate_permission/common.handle_all_urls\"],\"target\":{\"namespace\":\"web\",\"site\":\"https://$twaHost\"}}]"""
        )

        manifestPlaceholders["hostName"] = twaHost
        manifestPlaceholders["defaultUrl"] = twaLaunchUrl
        manifestPlaceholders["launcherName"] = "MoneyCare"
        manifestPlaceholders["assetStatements"] = "@string/assetStatements"
    }

    signingConfigs {
        create("release") {
            val storePath = keystoreProps.getProperty("storeFile")
            if (!storePath.isNullOrBlank()) {
                storeFile = rootProject.file(storePath)
                storePassword = keystoreProps.getProperty("storePassword")
                keyAlias = keystoreProps.getProperty("keyAlias")
                keyPassword = keystoreProps.getProperty("keyPassword")
            }
            enableV1Signing = true
            enableV2Signing = true
            enableV3Signing = true
        }
    }

    buildTypes {
        getByName("release") {
            isMinifyEnabled = false
            isShrinkResources = false
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
            signingConfig = signingConfigs.getByName("release")
        }
    }

    buildFeatures {
        resValues = true
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}

dependencies {
    implementation("com.google.androidbrowserhelper:androidbrowserhelper:2.8.0")
    implementation("com.google.androidbrowserhelper:locationdelegation:1.1.2")
    implementation("androidx.browser:browser:1.10.0")
}
