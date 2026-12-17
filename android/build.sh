#!/usr/bin/env bash
# Local build: Gradle release APK, signed with a local key for side-loading.
# Needs JDK 17 and the Android SDK (build-tools 34). Output: build/ChessOpenings.apk
set -euo pipefail
cd "$(dirname "$0")"
export JAVA_HOME=${JAVA_HOME:-~/tools/jdk17} PATH=${JAVA_HOME:-~/tools/jdk17}/bin:$PATH
./gradlew -q assembleRelease
BT=${ANDROID_HOME:-~/Android/Sdk}/build-tools/34.0.0
KS=~/.android/scacchi-debug.keystore
[ -f $KS ] || keytool -genkeypair -keystore $KS -storepass android -keypass android -alias scacchi -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Chess Openings" >/dev/null 2>&1
$BT/apksigner sign --ks $KS --ks-pass pass:android --key-pass pass:android --out build/ChessOpenings.apk build/outputs/apk/release/chess-openings-release-unsigned.apk
ls -la build/ChessOpenings.apk
