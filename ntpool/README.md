# ntpool - SHA-256 Solo Mining Pool

Home Assistant OS Add-on สำหรับรัน ntpool เป็น Solo Mining Pool ด้วย SHA-256d และ Stratum V1

## รองรับ

- Auroracoin (AUR)
- DigiByte (DGB)
- Bitcoin (BTC)
- Overt AsicBoost / version rolling
- Web Dashboard แบบ realtime
- ntfy และ Discord notifications

## การตั้งค่า

| Option | รายละเอียด |
|---|---|
| `coin` | เลือก `aur`, `dgb` หรือ `btc` |
| `rpc_host` | Host ของ Bitcoin-derived node |
| `rpc_port` | JSON-RPC port |
| `rpc_user` | RPC username |
| `rpc_password` | RPC password |
| `rpc_network` | Network name เช่น `mainnet` |
| `coin_symbol` | สัญลักษณ์เหรียญ เช่น `AUR` |
| `wallet_address` | Address สำหรับรับ coinbase payout |
| `stratum_port` | พอร์ต Stratum สำหรับเครื่องขุด ค่าเริ่มต้น `3333` |
| `web_port` | พอร์ต Dashboard ค่าเริ่มต้น `8080` |
| `default_diff` | Difficulty เริ่มต้น |
| `enable_vardiff` | เปิดหรือปิด variable difficulty |

ตัวอย่างสำหรับ Auroracoin:

```yaml
coin: "aur"
rpc_host: "192.168.1.10"
rpc_port: 12341
rpc_user: "aurora"
rpc_password: "rpc_password"
rpc_network: "mainnet"
coin_symbol: "AUR"
wallet_address: "AWPuDcCymof8BRF9cfkxnLqmhnN7ZPVPjEr"
stratum_port: 3333
web_port: 8080
default_diff: 256
enable_vardiff: true
min_diff: 16
max_diff: 1048576
```

## การเชื่อมต่อเครื่องขุด

```text
Stratum URL: stratum+tcp://<IP-HOME-ASSISTANT>:3333
Username: <WALLET_ADDRESS>.<WORKER_NAME>
Password: x
```

ตัวอย่าง:

```text
AWPuDcCymof8BRF9cfkxnLqmhnN7ZPVPjEr.s21-01
```

## การใช้งาน Dashboard

- เปิดจาก **OPEN WEB UI** หรือ **ntpool** ใน Sidebar
- ดู worker, hashrate, difficulty และประวัติบล็อก
- ZMQ ใช้เป็นทางเลือกเพื่อรับการแจ้งเตือนบล็อกทันที

## พื้นที่เก็บข้อมูล

ข้อมูล blocks found จะถูกเก็บไว้ที่ `/share/ntpool_data/found_blocks.json`
สามารถเข้าถึงผ่าน Add-on Samba share ได้

## หมายเหตุ

- Node ต้องเปิด RPC และอนุญาตการเชื่อมต่อจาก Add-on
- หาก Node รันบนเครื่อง host ให้ `rpc_host` ชี้ไปที่ IP ของเครื่องในเครือข่าย ไม่ใช่ `127.0.0.1`
- เปิดพอร์ต `3333/tcp` สำหรับเครื่องขุดเฉพาะภายในเครือข่ายที่เชื่อถือ
- Wallet address ต้องเป็น Address ที่อยู่บนเครือข่ายเหรียญเดียวกัน
