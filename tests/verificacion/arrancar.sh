#!/bin/bash
# $1 puerto, $2 FAKE_NOW opcional
cd /home/user/chimenea-deseos
fuser -k $1/tcp 2>/dev/null; sleep 1
PRE="--require /tmp/v/mailcap.js"; [ -n "$2" ] && PRE="--require /tmp/v/faketime.js $PRE"
FAKE_NOW=$2 SUPABASE_URL=http://localhost:3300 SUPABASE_SECRET_KEY=$(cat /tmp/pg/jwt) SUPABASE_PUBLISHABLE_KEY=x RECOVERY_SECRET=${RECOVERY_SECRET:-recovery-local-0123456789-abcdefghijklmnop} CRON_SECRET=cron-local-0123456789-abcdefghijklmnop PANEL_KEY=panel-local-0123456789 SITE_URL=http://localhost:$1 RESEND_API_KEY=re_local_fake EMAIL_FROM='La chimenea de deseos <hola@chimeneadedeseos.app>' NODE_OPTIONS="$PRE" nohup npx next start -p $1 > /tmp/v/next-$1.log 2>&1 &
