#!/usr/bin/env bash
# Build dell'APK senza Gradle: aapt2 + javac + d8 + apksigner (SDK in ~/Android/Sdk, JDK in ~/tools/jdk17).
set -euo pipefail
cd "$(dirname "$0")"
export JAVA_HOME=~/tools/jdk17 PATH=~/tools/jdk17/bin:$PATH
BT=~/Android/Sdk/build-tools/34.0.0; JAR=~/Android/Sdk/platforms/android-34/android.jar
rm -rf build && mkdir -p build/res build/classes build/dex
$BT/aapt2 compile --dir res -o build/res/
$BT/aapt2 link -o build/base.apk -I $JAR --manifest AndroidManifest.xml -A assets build/res/*.flat --java build/gen
javac -source 11 -target 11 -nowarn -d build/classes -cp $JAR $(find src build/gen -name '*.java') 2>&1 | grep -v "bootstrap classpath" || true
$BT/d8 --release --min-api 26 --lib $JAR --output build/dex $(find build/classes -name '*.class')
cp build/base.apk build/unsigned.apk && (cd build/dex && zip -q ../unsigned.apk classes.dex)
$BT/zipalign -f 4 build/unsigned.apk build/aligned.apk
KS=~/.android/scacchi-debug.keystore
[ -f $KS ] || keytool -genkeypair -keystore $KS -storepass android -keypass android -alias scacchi -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Scacchi" >/dev/null 2>&1
$BT/apksigner sign --ks $KS --ks-pass pass:android --key-pass pass:android --out build/ChessOpenings.apk build/aligned.apk
ls -la build/ChessOpenings.apk
