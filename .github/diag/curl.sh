for u in https://rax3d.com/ https://rax3d.com/app.js https://rax3dsa.github.io/ https://rax3dsa.github.io/js/3.js https://rax3d-pay.rax3d.workers.dev/stock https://rax3d-pay.rax3d.workers.dev/config https://eauthenticate.saudibusiness.gov.sa/EAuthSealApi/seal.js https://www.githubstatus.com/api/v2/summary.json https://www.cloudflarestatus.com/api/v2/status.json; do
  echo "$u -> $(curl -s -o /tmp/o -w '%{http_code} dns=%{time_namelookup} conn=%{time_connect} ttfb=%{time_starttransfer} total=%{time_total} size=%{size_download}' -m 40 "$u")"
done
curl -sI -m 20 https://rax3d.com/ | head -20
curl -s -m 20 https://www.githubstatus.com/api/v2/summary.json | head -c 3000; echo
curl -s -m 20 https://www.cloudflarestatus.com/api/v2/status.json; echo
