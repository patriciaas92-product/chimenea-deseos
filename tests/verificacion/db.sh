P=/usr/lib/postgresql/16/bin/pg_ctl
(su postgres -c "$P -D /tmp/pg/data -l /tmp/pg/log -o '-p 5433 -k /tmp/pg' start" || $P -D /tmp/pg/data -l /tmp/pg/log -o "-p 5433 -k /tmp/pg" start) >/dev/null 2>&1
pgrep -f "/tmp/postgrest" >/dev/null || nohup /tmp/postgrest /tmp/pg/pgrst.conf > /tmp/pg/pgrst.log 2>&1 &
pgrep -f "proxy.js" >/dev/null || nohup node /tmp/pg/proxy.js > /tmp/pg/proxy.log 2>&1 &
for i in $(seq 1 20); do sleep 1; [ "$(curl -s -o /dev/null -w '%{http_code}' http://localhost:3300/rest/v1/ -H "Authorization: Bearer $(cat /tmp/pg/jwt)")" = 200 ] && echo db-ok && break; done
