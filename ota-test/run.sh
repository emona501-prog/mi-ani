A=com.chaiapps.miani
echo 1.1.0 > /tmp/latest; python3 ota-test/srv.py > /tmp/srv.log 2>&1 &
sleep 1; adb reverse tcp:8123 tcp:8123; adb install -r android/app/build/outputs/apk/release/app-release.apk
go(){ adb shell am force-stop $A; adb logcat -c; adb shell am start -W -n $A/.MainActivity > /dev/null; sleep ${2:-30}; echo "== $1: $(adb logcat -d | grep -oE 'BOOT [0-9.]+' | uniq | tr '\n' ' ')"; }
go "RESULT first open (expect 1.0.9 then 1.1.0)" 60
go "RESULT reopen (expect 1.1.0)"
echo 1.1.1 > /tmp/latest; go "RESULT broken update arrives (expect 1.1.0 only)"
go "RESULT reopen after broken (expect 1.0.9)"
echo 1.1.2 > /tmp/latest; go "RESULT wrong signature (expect 1.0.9 only)"
adb logcat -d | grep -iE "signature|AndroidRuntime|FATAL" | head -5
echo 1.1.0 > /tmp/latest; go "RESULT good again (expect 1.0.9 then 1.1.0)"
grep GET /tmp/srv.log | cut -d'"' -f2 | sort | uniq -c
true
