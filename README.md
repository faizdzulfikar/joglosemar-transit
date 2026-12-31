# Joglosemar Transit

Konsep fiksi jaringan metro, kereta regional, dan bus untuk aglomerasi Yogyakarta, Solo, dan Semarang, dengan anggaran tak terbatas. Bukan rencana resmi pemerintah atau KAI.

**Buka petanya:** https://faizdzulfikar.github.io/joglosemar-transit/

## Isinya

- 26 jalur rel, 327 stasiun, sekitar 1.041 km (338 km di antaranya rel aktif yang ditingkatkan)
- Stasiun metro tiap 0,8–1,6 km
- Jalur Lingkar Jogja mengikuti ring road, dan sekitar 88% trase metro mengikuti jalan utama
- Jalur rel dan rute bus yang searah digambar sejajar, satu lajur per jalur
- Trans Jogja: 21 rute yang sekarang berjalan, dibandingkan dengan usulan 18 rute untuk jumlah bus yang sama
- 16 rute bus rancangan untuk Semarang dan Solo
- Topografi: trase regional mengikuti kontur, profil elevasi tiap jalur, dan lapisan relief
- Simulasi kereta dan bus, diagram skematik, dan kepadatan penduduk 4.063 desa/kelurahan
- Peta dasar OpenStreetMap, satelit, atau peta polos

## Menjalankan di komputer sendiri

```
python -m http.server 8000
```

Lalu buka http://localhost:8000. Tidak ada proses build dan tidak perlu kunci API.

## Berkas

| Berkas | Isi |
| --- | --- |
| `index.html`, `app.js` | Halaman, peta, simulasi, dan panel |
| `net.json` | Jalur, stasiun, elevasi, waktu tempuh, alasan desain |
| `bus.json` | Rute bus dan halte, sekarang dan usulan |
| `relief.jpg` | Relief ketinggian (Web Mercator, ubin zoom 10 x 824–828, y 531–535) |
| `desa.json` | Batas desa/kelurahan, penduduk, luas |
| `jalan.json`, `jalan_nama.json` | Jalan untuk peta polos |
| `base.json` | Daratan, batas kabupaten/kota, waduk, rel aktif |

## Batas ketelitian

- Rute baru adalah garis konsep, belum memperhitungkan bidang tanah atau hasil uji tanah.
- Data penduduk dari semester I 2020 dan dianggap tersebar merata di tiap kelurahan.
- Ketinggian dibaca tiap 150 m, jadi tebing dan sungai kecil bisa terlewat.
- Jarak antarbus Trans Jogja sekarang (sekitar 19 menit) adalah perkiraan dari jumlah armada. Permintaan perjalanan diperkirakan dari penduduk dan daya tarik tujuan, bukan data penumpang.
- Rute Semarang dan Solo tidak memperhitungkan BRT yang sudah ada di sana.

## Sumber data

- Jalan, rel, stasiun, dan rute Trans Jogja: © kontributor OpenStreetMap, [ODbL](https://www.openstreetmap.org/copyright). Diambil lewat [ModaHub](https://github.com/ModaHub-PetakPeta/indonesia-train-gtfs), [Jogjarama](https://github.com/zakusworo/Jogjarama), [peta-semarang](https://github.com/ernestpr21-beep/peta-semarang), [Green-VRPTW](https://github.com/gardasvara/Green-VRPTW-Heterogeneous-OSM), dan [OSRM](https://project-osrm.org/)
- Batas desa dan penduduk: Kemendagri/Dukcapil semester I 2020, lewat [batas-administrasi-indonesia](https://github.com/Alf-Anas/batas-administrasi-indonesia)
- Ketinggian: [Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) (Mapzen, antara lain dari SRTM NASA), dicek dengan Copernicus DEM lewat [Open-Meteo](https://open-meteo.com/en/docs/elevation-api)
- Jalan besar luar kota di peta polos: [Natural Earth](https://www.naturalearthdata.com/)
- Objek wisata: [Indonesia Tourism Destination](https://github.com/redoti/Indonesia-Tourism-Destination)
- Citra satelit dan peta jalan: Esri

Terinspirasi [Bali Transit](https://balitransit.sena.dev/).
