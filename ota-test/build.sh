set -euo pipefail
export KS_PASS=$(openssl rand -hex 16); S=/tmp/srv; mkdir -p $S; K=/tmp/t.jks
mk(){ keytool -genkeypair -keystore $1 -storetype PKCS12 -alias miani -keyalg RSA -keysize 3072 -validity 30 -dname CN=t -storepass:env KS_PASS -keypass:env KS_PASS; }
mk $K; mk /tmp/other.jks
sed -i "s#https://api.github.com/repos/emona501-prog/mi-ani/releases/latest#http://localhost:8123/latest.json#" www/index.html; grep -q localhost:8123 www/index.html
sed -i "s#^window.__t=#console.log('BOOT '+APP_VER);window.__t=#" www/index.html; grep -q "BOOT '" www/index.html
sed -i 's#android:allowBackup="true"#android:allowBackup="true" android:usesCleartextTraffic="true"#' android/app/src/main/AndroidManifest.xml
jq '.loggingBehavior="production"|.android.allowMixedContent=true|.server={"cleartext":true}' capacitor.config.json > c && mv c capacitor.config.json
cp www/index.html /tmp/i.html
b(){ sed "s/__APP_VERSION__/$1/g" /tmp/i.html > www/index.html; echo "{\"version\":\"$1\"}" > version.json; [ -z "${3:-}" ] || sed -i "s#^const \$=id#$3const \$=id#" www/index.html; mkdir -p $S/$1; bash android/web-bundle.sh $2 $S/$1; }
b 1.1.0 $K; b 1.1.1 $K "}}} broken ((("; b 1.1.2 /tmp/other.jks
grep -c "broken (((" <(unzip -p $S/1.1.1/web-n2.zip index.html)
sed "s/__APP_VERSION__/1.0.9/g" /tmp/i.html > www/index.html
npx cap sync android
cd android; chmod +x gradlew
KEYSTORE_PATH=$K KEYSTORE_PASS=$KS_PASS VERSION_NAME=1.0.9 VERSION_CODE=1 ./gradlew assembleRelease --no-daemon -q
