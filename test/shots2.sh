set -e
cd /workspace/midad2
DBF=/tmp/midad-empty.db GUEST=1 PORT=8124 node test/preview.mjs > /tmp/preview2.log 2>&1 &
SRV=$!
sleep 2
mkdir -p /workspace/shots2
shot() { google-chrome --headless=new --disable-gpu --no-sandbox --hide-scrollbars --force-device-scale-factor=1 --window-size=$3,$4 --virtual-time-budget=7000 --screenshot=/workspace/shots2/$1.png "$2" > /dev/null 2>&1 || echo "fail $1"; }
shot guest-learn-390 http://127.0.0.1:8124/learn 390 900
shot guest-review-390 http://127.0.0.1:8124/review 390 800
kill $SRV 2>/dev/null || true
