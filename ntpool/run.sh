#!/bin/sh
set -e

if [ -f /data/options.json ]; then
  export COIN="$(jq -r '.coin // "aur"' /data/options.json)"
  export RPC_HOST="$(jq -r '.rpc_host // "127.0.0.1"' /data/options.json)"
  export RPC_PORT="$(jq -r '.rpc_port // 12341' /data/options.json)"
  export RPC_USER="$(jq -r '.rpc_user // ""' /data/options.json)"
  export RPC_PASSWORD="$(jq -r '.rpc_password // ""' /data/options.json)"
  export RPC_NETWORK="$(jq -r '.rpc_network // "mainnet"' /data/options.json)"
  export COIN_SYMBOL="$(jq -r '.coin_symbol // "AUR"' /data/options.json)"
  export WALLET_ADDRESS="$(jq -r '.wallet_address // ""' /data/options.json)"
  export STRATUM_PORT="$(jq -r '.stratum_port // 3333' /data/options.json)"
  export WEB_PORT="$(jq -r '.web_port // 8080' /data/options.json)"
  export DEFAULT_DIFF="$(jq -r '.default_diff // 256' /data/options.json)"
  export ENABLE_VARDIFF="$(jq -r '.enable_vardiff // true' /data/options.json)"
  export MIN_DIFF="$(jq -r '.min_diff // 16' /data/options.json)"
  export MAX_DIFF="$(jq -r '.max_diff // 1048576' /data/options.json)"
fi

export RPC_ALGO="sha256d"
export POOL_NAME="ntpool SHA-256 Solo Pool"
export COINBASE_TEXT="/ntpool/"
export STRATUM_IDLE_TIMEOUT="0"
export STRATUM_MAX_CONNS="0"

mkdir -p /share/ntpool_data
if [ -d /app/data ] && [ ! -L /app/data ]; then
  cp -a /app/data/. /share/ntpool_data/ 2>/dev/null || true
  rm -rf /app/data
fi
ln -sfn /share/ntpool_data /app/data

cd /app
exec ./ntpool
