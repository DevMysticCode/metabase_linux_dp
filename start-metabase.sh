#!/bin/bash
cd /home/pradeep_ubuntu/metabase_new_new/metabase

export JAVA_OPTS="-Xms1g -Xmx4g -XX:+UseG1GC"

export MB_ENCRYPTION_SECRET_KEY="iQIYOeRUx38awDXF+9oNPMdY8nvdh5hoIaR2G6tZbOA="
export MB_DB_TYPE=postgres
export MB_DB_DBNAME=metabase
export MB_DB_HOST=localhost
export MB_DB_PORT=5432
export MB_DB_USER=metabase
export MB_DB_PASS=securepassword123

export MB_DB_CONNECTION_TIMEOUT_MS=60000
export MB_DB_MAX_CONNECTION_LIFETIME_MS=0
export MB_DB_IDLE_CONNECTION_TIMEOUT_MS=0
export MB_DB_IDLE_CONNECTION_TEST_PERIOD_MS=0
clojure -M:run
