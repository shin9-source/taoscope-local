# TaoScope Local — Paket Siap Submit

Kompetisi: 2026 Bittensor Global Hackathon (HackQuest), Track 2 Tools & Infrastructure.
Pool total ±Rp307,7 juta; Track 2 ±Rp54,3 juta, juara 1 ±Rp27,15 juta, juara 2 ±Rp18,1 juta, 5 community ±Rp1,81 juta.
Target submit aman: sebelum 12 Januari 2027. Roster lock 19 Januari 2027 23:59 UTC+8.
Status: prototipe jadi, test 7/7 lolos 18 Desember 2026. Belum daftar/repo publik/submit — menunggu OK guru.

## Isi repo publik-ready
- `index.html` — UI simulator, buka langsung tanpa build/API key
- `simulator.js` — mesin: kualitas/latency miner, matriks bobot validator, trust drift, pangsa emisi, Gini, deteksi weight-copying (cosine >0,995) + klaster Sybil, injeksi serangan satu klik
- `test.js` — `node test.js` → 7/7 pass
- `README.md`, `LICENSE` (MIT), `.gitignore`

## Deskripsi submit (siap tempel, Inggris)
TaoScope Local lets subnet builders rehearse their incentive mechanism locally before testnet: simulate 20 rounds of miner quality/latency, validator weight matrices, trust drift and emission shares, measure emission concentration (Gini), and inject the two attacks subnet owners fear most — weight-copying validators (detected via cosine similarity > 0.995) and Sybil clusters — in one click. No API key, no build step: open index.html, run node test.js (7/7). Roadmap: live metagraph import, fingerprint clustering, weight-recommendation export as subnet config diff.

## Skrip demo video (<2 menit)
1. (0:00) "Subnet builders tune incentive weights blind. TaoScope is a local rehearsal."
2. (0:15) Buka index.html, jalankan simulasi bersih 20 ronde, tunjuk pangsa emisi + Gini 0,18.
3. (0:45) Klik injeksi weight-copying → alert val-1/val-3 cosine 1,0 severity high.
4. (1:10) Klik injeksi Sybil → alert klaster 3 miner fingerprint identik.
5. (1:35) Terminal `node test.js` 7/7. Tutup: roadmap metagraph live + config diff.

## Checklist submit
- [ ] OK guru
- [ ] Daftar HackQuest (email sohyunk293@gmail.com, solo)
- [ ] Repo publik GitHub shin9-source `taoscope-local` (push isi folder ini)
- [ ] Screenshot UI bersih + alert serangan (dari HP/browser guru bila perlu)
- [ ] Video demo sesuai skrip, upload YouTube
- [ ] Submit form Track 2: link repo + video + deskripsi di atas, sebelum 12 Januari 2027
- [ ] KYC/sanctions payout USDC bila menang (≤30 hari sesudah pengumuman)

## Langkah guru terkecil
Satu kata "gas" untuk daftar + repo publik; video bisa direkam dari layar HP dengan skrip di atas.
