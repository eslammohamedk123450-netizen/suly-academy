set -e
cd /workspace/midad2
rm -f /tmp/midad-preview.db
node test/preview.mjs > /tmp/preview.log 2>&1 &
SRV=$!
sleep 2
curl -s -X POST http://127.0.0.1:8123/api/learn/attempt -H 'content-type: application/json' -H 'origin: http://127.0.0.1:8123' \
  -d '{"slug":"a1-1-greetings","score":15,"total":17,"seconds":260,"wrong":[{"q":"How ___ you?","correct":"are"}]}' > /tmp/seed.json
echo "seed: $(cat /tmp/seed.json)"
mkdir -p /workspace/shots2
shot() {
  google-chrome --headless=new --disable-gpu --no-sandbox --hide-scrollbars --force-device-scale-factor=1 \
    --window-size=$3,$4 --virtual-time-budget=7000 --screenshot=/workspace/shots2/$1.png "$2" > /dev/null 2>&1 || echo "shot fail $1"
}
shot learn-1440 http://127.0.0.1:8123/learn 1440 1500
shot learn-390 http://127.0.0.1:8123/learn 390 1700
shot review-390 http://127.0.0.1:8123/review 390 900
shot hw-list-390 http://127.0.0.1:8123/homework 390 800
shot hw-run-390 "http://127.0.0.1:8123/homework?id=1" 390 900
shot lesson-390 http://127.0.0.1:8123/lesson/a1-1-greetings 390 1400
shot lesson2-390 http://127.0.0.1:8123/lesson/a1-2-numbers-time 390 2600
shot lesson-end-390 http://127.0.0.1:8123/test/lesson-end.html 390 1000
kill $SRV 2>/dev/null || true
ls -la /workspace/shots2
