# Project specific ProGuard / R8 rules for VoR (Verdad o Reto)

# Preserve source file and line numbers for Play Console stack traces
-keepattributes SourceFile,LineNumberTable
-renamesourcefileattribute SourceFile

# Capacitor Core and Plugins (reflection entrypoints only)
-keep public class * extends com.getcapacitor.Plugin {
    public <init>(...);
    @com.getcapacitor.PluginMethod public void *(com.getcapacitor.PluginCall);
}
-keep public class * extends com.getcapacitor.BridgeActivity { *; }
-keep class * extends com.getcapacitor.Bridge
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
    @com.getcapacitor.annotation.CapacitorPlugin *;
    @com.getcapacitor.NativePlugin *;
}
-keepattributes JavascriptInterface,*Annotation*,Signature,InnerClasses,EnclosingMethod
-dontwarn com.getcapacitor.**
-dontwarn com.getcapacitor.community.admob.**

# AndroidX and WebKit
-keepclassmembers class * extends android.webkit.WebViewClient {
    public void *(android.webkit.WebView, java.lang.String);
    public void *(android.webkit.WebView, java.lang.String, android.graphics.Bitmap);
}
-keepclassmembers class * extends android.webkit.WebChromeClient {
    public void *(android.webkit.WebView, java.lang.String);
}
