set -e
cd /workspace/midad2
DBF=/tmp/midad-zero.db PORT=8125 node test/preview.mjs > /tmp/preview3.log 2>&1 &
SRV=$!
sleep 2
shot() { google-chrome --headless=new --disable-gpu --no-sandbox --hide-scrollbars --force-device-scale-factor=1 --window-size=$3,$4 --virtual-time-budget=7000 --screenshot=/workspace/shots2/$1.png "$2" > /dev/null 2>&1 || echo "fail $1"; }
shot zero-review-390 http://127.0.0.1:8125/review 390 800
shot zero-learn-390 http://127.0.0.1:8125/learn 390 1200
kill $SRV 2>/dev/null || true
