// Fungsi untuk membuka dan menutup menu navigasi di HP
function toggleMenu() {
    const navMenu = document.getElementById("nav-menu");
    navMenu.classList.toggle("active-nav");
}

window.onload = function() {
    let jam = new Date().getHours();
    let elemenSalam = document.getElementById("salamOtomatic");

    if (elemenSalam) {
        if (jam >= 4 && jam < 11) {
            elemenSalam.innerText = "Selamat Pagi! Wilujeng Enjang di Jogja";
        } else if (jam >= 11 && jam < 15) {
            elemenSalam.innerText = "Selamat Siang! Selamat Menjelajahi Jogja";
        } else if (jam >= 15 && jam < 18) {
            elemenSalam.innerText = "Selamat Sore! Nikmati Senja di Jogja";
        } else {
            elemenSalam.innerText = "Selamat Malam! Nikmati Suasana Malam Jogja";
        }
    }
};

let daftarGambar = [
    {
        gambar: "jogja.jpg",
        judul: "Keindahan Kota Jogja",
        deskripsi: "Suasana dan keindahan Yogyakarta yang penuh dengan budaya dan keramahan."
    },
    {
        gambar: "keraton jogja.jpg",
        judul: "Keraton Yogyakarta",
        deskripsi: "Keraton Yogyakarta merupakan salah satu tempat bersejarah yang menjadi pusat budaya Jawa."
    },
    {
        gambar: "taman sari.jpg",
        judul: "Taman Sari",
        deskripsi: "Taman Sari merupakan kompleks bangunan bersejarah dengan arsitektur khas Yogyakarta."
    }
];

let indexGambar = 0;

function geserGambar(arah) {
    indexGambar += arah;

    if (indexGambar >= daftarGambar.length) {
        indexGambar = 0;
    }

    if (indexGambar < 0) {
        indexGambar = daftarGambar.length - 1;
    }

    let elemenGambar = document.getElementById("sliderImage");
    let elemenJudul = document.getElementById("sliderTitle");
    let elemenDeskripsi = document.getElementById("sliderDescription");

    if (elemenGambar) {
        elemenGambar.src = daftarGambar[indexGambar].gambar;
    }

    if (elemenJudul) {
        elemenJudul.textContent = daftarGambar[indexGambar].judul;
    }

    if (elemenDeskripsi) {
        elemenDeskripsi.textContent = daftarGambar[indexGambar].deskripsi;
    }
}

const dataDestinasi = [
    //rekomendasi
    {
        id: "tugu-jogja",
        nama: "Tugu Yogyakarta",
        kategori: "rekomendasi",
        gambar: "assets/images/jogja.jpg",
        deskripsiSingkat: "Ikon landmark paling bersejarah dan simbol filosofis Kota Jogja.",
        deskripsiLengkap: "Tugu Pal Putih atau Tugu Jogja adalah poros garis imajiner yang menghubungkan Laut Selatan, Keraton Yogyakarta, dan Gunung Merapi. Tempat ini menjadi spot wajib untuk berswafoto saat berkunjung ke Jogja.",
        htm: "Gratis",
        jam: "24 Jam",
        alamat: "Jl. Jend. Sudirman, Gowongan, Kec. Jetis, Kota Yogyakarta.",
        maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3953.003923594223!2d110.36471927575338!3d-7.783020277237765!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a583132e4d023%3A0x6335122e239330a9!2sTugu%20Yogyakarta!5e0!3m2!1sid!2sid!4v1710000000000!5m2!1sid!2sid"
    },
    {
        id: "goa-jomblang",
        nama: "Goa Jomblang",
        kategori: "rekomendasi",
        gambar: "assets/images/Goa Jomblang.jpg",
        deskripsiSingkat: "Goa vertikal dengan fenomena fenomena Cahaya Surga yang menakjubkan.",
        deskripsiLengkap: "Goa vertikal yang membutuhkan teknik caving/candi turun menggunakan tali harness. Di dasar goa terdapat vegetasi purba dan pemandangan sinar matahari yang menembus ke dalam goa (Ray of Light).",
        htm: "Rp 500.000 (Paket susur goa lengkap)",
        jam: "08.00 - 12.30 WIB",
        alamat: "Jetis Wetan, Pacarejo, Kec. Semanu, Kabupaten Gunungkidul.",
        maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3950.711212792588!2d110.63576317412482!3d-8.02868268014965!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7bb41fce34d717%3A0xf9ffcb6f9fbd5cce!2sGoa%20Jomblang!5e0!3m2!1sid!2sid!4v1796564772369!5m2!1sid!2sid"
    },
    {
        id: "lava-tour-merapi",
        nama: "Lava Tour Merapi",
        kategori: "rekomendasi",
        gambar: "assets/images/lava tour.jpg",
        deskripsiSingkat: "Petualangan seru mengendarai Jeep offroad di lereng Gunung Merapi.",
        deskripsiLengkap: "Wisata petualangan menyusuri sisa-sisa jalur lahar dingin erupsi Merapi, mengunjungi Bunker Kaliadem, Museum Sisa Hartaku, dan perlintasan basah Kali Kuning.",
        htm: "Mulai Rp 400.000 / Jeep (4 Orang)",
        jam: "06.00 - 17.00 WIB",
        alamat: "Kaliurang, Hargobinangun, Kec. Pakem, Kabupaten Sleman.",
        maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3954.500000000000!2d110.4280000!3d-7.5880000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a600000000000%3A0x123456789!2sLava%20Tour%20Merapi!5e0!3m2!1sid!2sid!4v1710000000000!5m2!1sid!2sid"
    },
    {
        id: "tebing-breksi",
        nama: "Tebing Breksi",
        kategori: "rekomendasi",
        gambar: "assets/images/tebing breksi.jpg",
        deskripsiSingkat: "Tebing kapur raksasa dengan seni ukiran relief pewayangan yang megah.",
        deskripsiLengkap: "Tebing batu kapur bekas tambang yang diubah menjadi destinasi wisata seni pahat raksasa. Menawarkan pemandangan panorama lanskap kota Jogja dan Gunung Merapi dari ketinggian.",
        htm: "Rp 10.000 / orang",
        jam: "06.00 - 20.00 WIB",
        alamat: "Gn. Sari, Sambirejo, Kec. Prambanan, Kabupaten Sleman.",
        maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3953.000000000000!2d110.4900000!3d-7.7800000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a5b0000000000%3A0x123456789!2sTebing%20Breksi!5e0!3m2!1sid!2sid!4v1710000000000!5m2!1sid!2sid"
    },
    {
        id: "hutan-pinus-mangunan",
        nama: "Hutan Pinus Mangunan",
        kategori: "rekomendasi",
        gambar: "assets/images/hutan pinus.jpg",
        deskripsiSingkat: "Deretan pepohonan pinus rindang dengan panggung alam berfoto aesthetic.",
        deskripsiLengkap: "Kawasan hutan pinus asri yang menyejukkan mata. Dilengkapi dengan spot amphitheater panggung kayu yang sering digunakan untuk pertunjukkan atau foto prewedding.",
        htm: "Rp 5.000 / orang",
        jam: "06.00 - 18.00 WIB",
        alamat: "Sukorame, Mangunan, Kec. Dlingo, Kabupaten Bantul.",
        maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3952.100000000000!2d110.4280000!3d-7.9280000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a540000000000%3A0x123456789!2sHutan%20Pinus%20Mangunan!5e0!3m2!1sid!2sid!4v1710000000000!5m2!1sid!2sid"
    },
    {
        id: "candi-prambanan",
        nama: "Candi Prambanan",
        kategori: "rekomendasi",
        gambar: "assets/images/candi prambanan.jpg",
        deskripsiSingkat: "Kompleks candi Hindu terbesar di Indonesia dan Situs Warisan Dunia UNESCO.",
        deskripsiLengkap: "Candi Hindu megah abad ke-9 yang dipersembahkan untuk Trimurti (Brahma, Wisnu, dan Siwa). Tempat terbaik menikmati arsitektur kuno berskala internasional.",
        htm: "Rp 50.000 / orang",
        jam: "06.30 - 17.00 WIB",
        alamat: "Jl. Raya Solo - Yogyakarta No.16, Kranggan, Bokoharjo, Kec. Prambanan, Sleman.",
        maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3953.050000000000!2d110.4910000!3d-7.7520000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a5ae000000000%3A0x123456789!2sCandi%20Prambanan!5e0!3m2!1sid!2sid!4v1710000000000!5m2!1sid!2sid"
    },
    {
        id: "alun-alun-selatan",
        nama: "Alun-Alun Selatan (Altar)",
        kategori: "rekomendasi",
        gambar: "assets/images/alun alun.jpg",
        deskripsiSingkat: "Pusat keramaian malam hari dengan tradisi Masangin dan sepeda hias kelap-kelip.",
        deskripsiLengkap: "Ruang terbuka publik di belakang Keraton Jogja. Terkenal dengan mitos Masangin (berjalan menutup mata melintasi dua pohon beringin kembar) serta sewa sepeda lampu warna-warni.",
        htm: "Gratis",
        jam: "24 Jam",
        alamat: "Patehan, Kec. Kraton, Kota Yogyakarta.",
        maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3952.880000000000!2d110.3630000!3d-7.8120000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a579000000000%3A0x123456789!2sAlun-Alun%20Selatan!5e0!3m2!1sid!2sid!4v1710000000000!5m2!1sid!2sid"
    },
    {
        id: "heha-sky-view",
        nama: "HeHa Sky View",
        kategori: "rekomendasi",
        gambar: "assets/images/heha.jpg",
        deskripsiSingkat: "Restoran & spot foto kekinian dengan pemandangan lanskap malam kota dari bukit.",
        deskripsiLengkap: "Destinasi wisata modern yang menyuguhkan restoran, area swafoto berlatar perkotaan dari ketinggian, dan pemandangan matahari terbenam Gunungkidul.",
        htm: "Rp 20.000 - Rp 25.000 / orang",
        jam: "08.00 - 21.00 WIB",
        alamat: "Jl. Dingo-Patuk No.2, Plesedan, RT.001/RW.001, Kec. Patuk, Gunungkidul.",
        maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3952.500000000000!2d110.4780000!3d-7.8380000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a510000000000%3A0x123456789!2sHeHa%20Sky%20View!5e0!3m2!1sid!2sid!4v1710000000000!5m2!1sid!2sid"
    },
    {
        id: "obelix-hills",
        nama: "Obelix Hills",
        kategori: "rekomendasi",
        gambar: "assets/images/obelix.jpg",
        deskripsiSingkat: "Spot nongkrong santai di atas tebing batu purba bersuasana sunset ceria.",
        deskripsiLengkap: "Tempat wisata hits bernuansa tempat makan outdoor luas dengan puluhan spot foto Instagramable di atas batuan purba raksasa.",
        htm: "Rp 20.000 - Rp 25.000 / orang",
        jam: "10.00 - 21.00 WIB",
        alamat: "Klumprit, Blok I & 2, Wukirharjo, Kec. Prambanan, Kabupaten Sleman.",
        maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3950.7446403041054!2d110.34432877500664!3d-8.025244992001126!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7bab4a7e4810cf%3A0x964ce95b6caad4fb!2sObelix%20Sea%20View!5e0!3m2!1sid!2sid!4v1796564325142!5m2!1sid!2sid"
    },
    {
        id: "desa-wisata-kasongan",
        nama: "Desa Wisata Kasongan",
        kategori: "rekomendasi",
        gambar: "assets/images/kasongan.jpg",
        deskripsiSingkat: "Pusat kerajinan gerabah tanah clay bernilai seni tinggi khas Bantul.",
        deskripsiLengkap: "Sentra seni kerajinan gerabah tradisional yang memproduksi berbagai produk tanah liat mulai dari pot tanaman hias, patung, hingga perabotan rumah tangga.",
        htm: "Gratis",
        jam: "08.00 - 17.00 WIB",
        alamat: "Kajen, Bangunjiwo, Kec. Kasihan, Kabupaten Bantul.",
        maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3952.700000000000!2d110.3400000!3d-7.8400000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a570000000000%3A0x123456789!2sDesa%20Wisata%20Kasongan!5e0!3m2!1sid!2sid!4v1710000000000!5m2!1sid!2sid"
    },
    {
        id: "prawirotaman",
        nama: "Jalan Prawirotaman",
        kategori: "rekomendasi",
        gambar: "assets/images/prawirotaman.png",
        deskripsiSingkat: "Kawasan 'Kampung Bule' dengan deretan kafe, gelato, dan boutique hotel estetik.",
        deskripsiLengkap: "Pusat pemukiman wisatawan mancanegara yang terkenal dengan suasana kafenya yang artistik, toko cenderamata unik, serta jajaran penjual gelato ternama.",
        htm: "Gratis",
        jam: "24 Jam",
        alamat: "Jl. Prawirotaman, Brontokusuman, Kec. Mergangsan, Kota Yogyakarta.",
        maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3952.850000000000!2d110.3700000!3d-7.8180000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a57c000000000%3A0x123456789!2sJalan%20Prawirotaman!5e0!3m2!1sid!2sid!4v1710000000000!5m2!1sid!2sid"
    },
    {
        id: "pantai-indrayanti",
        nama: "Pantai Indrayanti (Pulang Sawal)",
        kategori: "rekomendasi",
        gambar: "assets/images/indrayanti.jpg",
        deskripsiSingkat: "Pantai pasir putih bersih dengan fasilitas restoran tepi laut yang lengkap.",
        deskripsiLengkap: "Salah satu pantai paling populer di Gunungkidul yang memiliki bukit karang eksotis, gazebo tepi pantai, serta deretan resto kuliner laut.",
        htm: "Rp 10.000 / orang",
        jam: "24 Jam",
        alamat: "Desa Tepus, Kecamatan Tepus, Kabupaten Gunungkidul.",
        maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3950.800000000000!2d110.6100000!3d-8.1500000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7b900000000000%3A0x123456789!2sPantai%20Indrayanti!5e0!3m2!1sid!2sid!4v1710000000000!5m2!1sid!2sid"
    },
    //BUDAYA & ADAT
    {
        id: "ramayana-ballet",
        nama: "Sendratari Ramayana Prambanan",
        kategori: "budaya",
        gambar: "assets/images/sendratari.png",
        deskripsiSingkat: "Pertunjukan seni tari Jawa legendaris berlatar belakang Candi Prambanan.",
        deskripsiLengkap: "Pertunjukan seni tari dan drama tanpa dialog yang mengisahkan legenda Ramayana. Disajikan secara megah dengan musik gamelan Jawa dan latar panggung terbuka berlatar belakang Candi Prambanan yang menyala di malam hari.",
        htm: "Rp 150.000 - Rp 450.000",
        jam: "19.30 - 21.30 WIB (Selasa, Kamis, Sabtu)",
        alamat: "Jl. Raya Jogja - Solo Km 16, Prambanan, Sleman, D.I. Yogyakarta.",
        maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3953.072124169223!2d110.49122887575344!3d-7.751906277317765!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a5ae28e6c927f%3A0xb3e7e8b6f3c8d9e68!2sRamayana%20Ballet%20Prambanan!5e0!3m2!1sid!2sid!4v1710000000000!5m2!1sid!2sid"
    },
    {
        id: "upacara-sekaten",
        nama: "Upacara Adat Sekaten & Grebeg",
        kategori: "budaya",
        gambar: "assets/images/grebeg.png",
        deskripsiSingkat: "Rangkaian pesta rakyat dan tradisi peringatan Maulid Nabi dari Keraton.",
        deskripsiLengkap: "Sekaten adalah tradisi tahunan Keraton Yogyakarta yang dimeriahkan dengan dibunyikannya Gamelan Sekati di Masjid Gedhe Kauman, lalu diakhiri dengan Upacara Grebeg Maulud berupa arak-arakan Gunung Gunungan rezeki.",
        htm: "Gratis",
        jam: "Sesuai Jadwal Kalender Jawa (Tahun Sekali)",
        alamat: "Alun-Alun Utara & Keraton Yogyakarta.",
        maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3952.925004169223!2d110.36322887575344!3d-7.803906277317765!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a5786f0592f6b%3A0xe54e60ef3c8d9e68!2sAlun-Alun%20Utara%20Yogyakarta!5e0!3m2!1sid!2sid!4v1710000000000!5m2!1sid!2sid"
    },
    {
        id: "museum-sonobudoyo",
        nama: "Museum Sonobudoyo",
        kategori: "budaya",
        gambar: "assets/images/sonobudoyo.png",
        deskripsiSingkat: "Museum sejarah dan kebudayaan Jawa terlengkap kedua di Indonesia.",
        deskripsiLengkap: "Menyimpan puluhan ribu koleksi benda bersejarah, topeng Jawa, keris pusaka, gamelan, hingga pementasan Wayang Kulit rutin setiap malam.",
        htm: "Rp 10.000 / orang",
        jam: "08.00 - 21.00 WIB",
        alamat: "Jl. Pangurakan No.6, Ngupasan, Kec. Gondomanan, Kota Yogyakarta.",
        maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3952.910000000000!2d110.3630000!3d-7.8020000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a578000000000%3A0x123456789!2sMuseum%20Sonobudoyo!5e0!3m2!1sid!2sid!4v1710000000000!5m2!1sid!2sid"
    },

// wusata
    {
        id: "malioboro",
        nama: "Jalan Malioboro",
        kategori: "wisata",
        gambar: "assets/images/malioboro.png",
        deskripsiSingkat: "Jantung kota Jogja yang tak pernah tidur dengan suasana khas belanja.",
        deskripsiLengkap: "Kawasan pusat perbelanjaan dan jalan paling terkenal di Yogyakarta. Berjalan kaki di malam hari menyuguhkan kuliner lesehan dan cinderamata batik.",
        htm: "Gratis",
        jam: "24 Jam",
        alamat: "Jl. Malioboro, Sosromenduran, Kota Yogyakarta.",
        maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3952.915004169223!2d110.36322887575344!3d-7.790906277317765!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a5786f0592f6b%3A0xe54e60ef3c8d9e68!2sJl.%20Malioboro%20Yogyakarta!5e0!3m2!1sid!2sid!4v1710000000000!5m2!1sid!2sid"
    },
    {
        id: "parangtritis",
        nama: "Pantai Parangtritis",
        kategori: "wisata",
        gambar: "assets/images/parang.png",
        deskripsiSingkat: "Pantai ikonik di selatan Jogja dengan pemandangan matahari terbenam yang memukau.",
        deskripsiLengkap: "Pantai Parangtritis terkenal dengan ombaknya yang besar, gundukan pasir (gumuk pasir), serta wisata naik delman atau ATV menyusuri bibir pantai saat sunset.",
        htm: "Rp 10.000 / orang",
        jam: "24 Jam",
        alamat: "Kretep, Parangtritis, Kec. Kretek, Kabupaten Bantul, D.I. Yogyakarta.",
        maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3951.488318485202!2d110.3292418757549!3d-8.024467079912061!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a503a0937c02b%3A0xedbf554d3d81b94e!2sPantai%20Parangtritis!5e0!3m2!1sid!2sid!4v1710000000000!5m2!1sid!2sid"
    },
    {
        id: "pantai-timang",
        nama: "Pantai Timang",
        kategori: "wisata",
        gambar: "assets/images/timang.png",
        deskripsiSingkat: "Uji adrenalin menyeberangi lautan ganas menggunakan gondola kayu tradisional.",
        deskripsiLengkap: "Pantai ekstrem di Gunungkidul yang menawarkan sensasi menyeberangi karang laut menggunakan gondola kayu gantung atau jembatan tali gantung.",
        htm: "Rp 10.000 (Gondola: Rp 200.000)",
        jam: "08.00 - 17.00 WIB",
        alamat: "Jl. Pantai Selatan Jawa, Purwodadi, Kec. Tepus, Kabupaten Gunungkidul.",
        maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3950.500000000000!2d110.6600000!3d-8.1700000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7b930000000000%3A0x123456789!2sPantai%20Timang!5e0!3m2!1sid!2sid!4v1710000000000!5m2!1sid!2sid"
    },
    //sejaraah
    {
        id: "tamansari",
        nama: "Taman Sari Yogyakarta",
        kategori: "sejarah",
        gambar: "taman sari.jpg",
        deskripsiSingkat: "Situs bekas taman istana Kasultanan Yogyakarta yang memiliki arsitektur air.",
        deskripsiLengkap: "Situs sejarah kolam pemandian kerajaan dan tempat peristirahatan Sultan Yogya yang dibangun pada abad ke-18.",
        htm: "Rp 15.000 / orang",
        jam: "09.00 - 15.00 WIB",
        alamat: "Patehan, Kec. Kraton, Kota Yogyakarta.",
        maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3952.89421884705!2d110.35629167575344!3d-7.80998967753907!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a5792d4f82877%3A0x28f9b9511ef5cb!2sTaman%20Sari!5e0!3m2!1sid!2sid!4v1710000000000!5m2!1sid!2sid"
    },
    {
        id: "keraton-jogja",
        nama: "Keraton Ngayogyakarta Hadiningrat",
        kategori: "sejarah",
        gambar: "assets/images/kraton.png",
        deskripsiSingkat: "Istana resmi Kesultanan Ngayogyakarta Hadiningrat yang kaya nilai budaya.",
        deskripsiLengkap: "Pusat pemerintahan dan tempat tinggal Sultan Yogyakarta. Pengunjung dapat melihat benda-benda koleksi museum kerajaan serta pementasan seni tradisional saban harinya.",
        htm: "Rp 15.000 / orang",
        jam: "08.30 - 14.00 WIB",
        alamat: "Jl. Rotowijayan No.1, Panembahan, Kec. Kraton, Kota Yogyakarta.",
        maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3952.92312485293!2d110.36218767575338!3d-7.805284477329805!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a57876a4a2b91%3A0x1d75225c93c4e67!2sKeraton%20Yogyakarta!5e0!3m2!1sid!2sid!4v1710000000000!5m2!1sid!2sid"
    },
    {
        id: "situs-warungboto",
        nama: "Situs Warungboto",
        kategori: "sejarah",
        gambar: "assets/images/warungboto.png",
        deskripsiSingkat: "Pesanggrahan kuno peninggalan Sultan Hamengkubuwono II bergaya arsitektur tegas.",
        deskripsiLengkap: "Situs bersejarah tempat pemandian dan pesanggrahan keluarga istana dengan lorong-lorong batu bata merah simetris yang sangat eksotis.",
        htm: "Gratis (Parkir Rp 2.000)",
        jam: "08.00 - 17.00 WIB",
        alamat: "Jl. Veteran No.77, Warungboto, Kec. Umbulharjo, Kota Yogyakarta.",
        maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3952.900000000000!2d110.3900000!3d-7.8100000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a570000000000%3A0x123456789!2sSitus%20Warungboto!5e0!3m2!1sid!2sid!4v1710000000000!5m2!1sid!2sid"
    },

    //kuliner
    {
        id: "gudeg",
        nama: "Gudeg Yu Djum",
        kategori: "kuliner",
        gambar: "assets/images/gudeg.png",
        deskripsiSingkat: "Kuliner manis gurih olahan nangka muda khas resep tradisional.",
        deskripsiLengkap: "Pelopor gudeg kering khas Wijilan yang legit. Disajikan lengkap dengan krecek pedas gurih, ayam kampung, dan telur bacem.",
        htm: "Rp 20.000 - Rp 80.000",
        jam: "06.00 - 22.00 WIB",
        alamat: "Jl. Wijilan No.167, Panembahan, Kota Yogyakarta.",
        maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3952.92348589255!2d110.3639893!3d-7.8085188!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a579294f99999%3A0x1034089c2534567!2sGudeg%20Yu%20Djum!5e0!3m2!1sid!2sid!4v1710000000000!5m2!1sid!2sid"
    },
    {
        id: "bakpia-pathok-25",
        nama: "Bakpia Pathok 25",
        kategori: "kuliner",
        gambar: "assets/images/bakpia.png",
        deskripsiSingkat: "Oleh-oleh khas Jogja legendaris dengan varian rasa kacang hijau hingga keju.",
        deskripsiLengkap: "Pusat pembuatan bakpia legendaris di kawasan Pathok. Pengunjung bisa melihat langsung proses pembuatan bakpia hangat yang baru diangkat dari tungku pembakaran.",
        htm: "Rp 35.000 - Rp 50.000 / kotak",
        jam: "06.00 - 23.00 WIB",
        alamat: "Jl. Sangaskara No.25, Ngampil, Sangaktunggal, Kota Yogyakarta.",
        maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3952.93000000000!2d110.3550000!3d-7.7980000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a583000000000%3A0x123456789abcdef!2sBakpia%20Pathok%2025!5e0!3m2!1sid!2sid!4v1710000000000!5m2!1sid!2sid"
    },
    {
        id: "sate-klathak-pak-pong",
        nama: "Sate Klathak Pak Pong",
        kategori: "kuliner",
        gambar: "assets/images/sate.png",
        deskripsiSingkat: "Sate kambing gurih yang ditusuk menggunakan jeruji besi sepeda.",
        deskripsiLengkap: "Sate kambing muda unik khas Bantul yang ditusuk dengan jeruji besi agar panas matang hingga ke dalam. Hanya dibumbui garam namun rasanya gurih manis luar biasa.",
        htm: "Rp 30.000 - Rp 45.000 / porsi",
        jam: "09.00 - 23.30 WIB",
        alamat: "Jl. Sultan Agung No.18, Jejeran II, Wonokromo, Kec. Pleret, Bantul.",
        maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3952.300000000000!2d110.3900000!3d-7.8700000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a53e000000000%3A0x123456789!2sSate%20Klathak%20Pak%20Pong!5e0!3m2!1sid!2sid!4v1710000000000!5m2!1sid!2sid"
    },

    //hotel
    {
        id: "hotel-tentrem",
        nama: "Hotel Tentrem Yogyakarta",
        kategori: "hotel",
        gambar: "assets/images/tentrem.png",
        deskripsiSingkat: "Hotel bintang 5 mewah dengan sentuhan budaya Jawa modern dan fasilitas lengkap.",
        deskripsiLengkap: "Salah satu hotel berbintang lima terbaik di Yogyakarta yang menawarkan kamar luas, layanan spa mewah, kolam renang outdoor, serta restoran bintang lima.",
        htm: "Mulai Rp 1.500.000 / malam",
        jam: "Check-in 15.00 | Check-out 12.00",
        alamat: "Jl. P. Mangkubumi No.72A, Cokrodiningratan, Kec. Jetis, Kota Yogyakarta.",
        maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3953.01234567890!2d110.3660000!3d-7.7780000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a582100000000%3A0xabcdef123456789!2sHotel%20Tentrem%20Yogyakarta!5e0!3m2!1sid!2sid!4v1710000000000!5m2!1sid!2sid"
    },
    {
        id: "phoenix-hotel",
        nama: "The Phoenix Hotel Yogyakarta",
        kategori: "hotel",
        gambar: "assets/images/phoenix.png",
        deskripsiSingkat: "Hotel klasik bernuansa kolonial vintage di pusat Kota Yogyakarta.",
        deskripsiLengkap: "Hotel warisan sejarah yang memadukan arsitektur kolonial Eropa dan gaya Jawa klasik, berlokasi sangat dekat dengan Tugu Jogja.",
        htm: "Mulai Rp 900.000 / malam",
        jam: "Check-in 14.00 | Check-out 12.00",
        alamat: "Jl. Jend. Sudirman No.9, Cokrodiningratan, Kec. Jetis, Kota Yogyakarta.",
        maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3953.00500000000!2d110.3670000!3d-7.7820000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a583200000000%3A0x987654321fedcba!2sThe%20Phoenix%20Hotel%20Yogyakarta!5e0!3m2!1sid!2sid!4v1710000000000!5m2!1sid!2sid"
    },
    {
        id: "hyatt-regency-yogyakarta",
        nama: "Hyatt Regency Yogyakarta",
        kategori: "hotel",
        gambar: "assets/images/hyatt.png",
        deskripsiSingkat: "Resor bintang 5 seluas 22 hektar dengan lapangan golf dan nuansa alam.",
        deskripsiLengkap: "Resor mewah bergaya arsitektur candi Candi Borobudur yang dilengkapi dengan lapangan golf 9-hole, kolam renang bertingkat, dan taman tropis yang indah.",
        htm: "Mulai Rp 1.200.000 / malam",
        jam: "Check-in 15.00 | Check-out 12.00",
        alamat: "Jl. Palagan Tentara Pelajar No.KM.7, Sariharjo, Kec. Ngaglik, Sleman.",
        maps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3953.50000000000!2d110.3700000!3d-7.7300000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a590000000000%3A0x123456789!2sHyatt%20Regency%20Yogyakarta!5e0!3m2!1sid!2sid!4v1710000000000!5m2!1sid!2sid"
    }
];
// 2. FUNGSI UNTUK MENAMPILKAN KARTU KE HTML
function renderKartu(daftarData) {
    const wadah = document.getElementById("wadahKartu");
    if (!wadah) return;

    wadah.innerHTML = ""; // Bersihkan wadah terlebih dahulu

    daftarData.forEach(item => {
        wadah.innerHTML += `
            <div class="kartu">
                <img src="${item.gambar}" alt="${item.nama}">
                <h3>${item.nama}</h3>
                <p>${item.deskripsiSingkat}</p>
                <button onclick="bukaModalDinamis('${item.id}')">Lihat Detail</button>
            </div>
        `;
    });
}

function bukaModalDinamis(idTempat) {
    // Cari data berdasarkan ID tempat yang diklik
    const tempat = dataDestinasi.find(item => item.id === idTempat);
    if (!tempat) return;

    // Isi konten modal dengan data tempat
    document.getElementById("modalJudul").innerText = tempat.nama;
    document.getElementById("modalGambar").src = tempat.gambar;
    document.getElementById("modalDeskripsi").innerText = tempat.deskripsiLengkap;
    document.getElementById("modalHtm").innerText = tempat.htm;
    document.getElementById("modalJam").innerText = tempat.jam;
    document.getElementById("modalAlamat").innerText = tempat.alamat;
    document.getElementById("modalMaps").src = tempat.maps;
    document.getElementById("modalDinamis").style.display = "flex";
}

function tutupModalDinamis() {
    document.getElementById("modalDinamis").style.display = "none";
}

window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = "none";
    }
}

//FUNGSI FILTER KATEGORI
function filterKartu(kategori) {
    if (kategori === "semua") {
        renderKartu(dataDestinasi);
    } else {
        const hasilFilter = dataDestinasi.filter(item => item.kategori === kategori);
        renderKartu(hasilFilter);
    }
}

// JALANKAN SAAT HALAMAN SELESAI DIMUAT
document.addEventListener("DOMContentLoaded", () => {
    renderKartu(dataDestinasi);
});
// fungsi pencarian destinasi
function cariDestinasi() {
    let input = document.getElementById('cariTempat').value.toLowerCase();
    let kartu = document.getElementsByClassName('kartu');

    for (let i = 0; i < kartu.length; i++) {
        let judul = kartu[i].getElementsByTagName('h3')[0].innerText.toLowerCase();
        if (judul.includes(input)) {
            kartu[i].style.display = "block"; // Tampilkan jika cocok
        } else {
            kartu[i].style.display = "none";  // Sembunyikan jika tidak cocok
        }
    }
}

function buatItinerary(event) {
    event.preventDefault(); // Mencegah reload halaman

    const durasi = parseInt(document.getElementById("durasi").value);
    const jumlahOrang = parseInt(document.getElementById("jumlahOrang").value) || 1;
    const fokus = document.getElementById("fokus").value;
    const budget = document.getElementById("budget").value;

    const wadahHasil = document.getElementById("hasilItinerary");
    const detailRencana = document.getElementById("detailRencana");

    const databaseMaster = {
        santai: {
            1: [
                { waktu: "08:00 - 10:00", tempat: "Sarapan Soto Kadipiro", desc: "Nikmati kuah kaldu ayam legendaris khas Jogja." },
                { waktu: "11:00 - 14:00", tempat: "Pantai Parangtritis", desc: "Menikmati angin sepoi-sepoi dan panorama Samudra Hindia." },
                { waktu: "16:00 - 18:30", tempat: "Sunset Bukit Paralayang Watugupit", desc: "Menyaksikan matahari terbenam dari atas bukit." }
            ],
            2: [
                { waktu: "08:30 - 11:30", tempat: "Merapi Lava Tour Jeep", desc: "Petualangan seru offroad menyusuri sisa erupsi gunung." },
                { waktu: "12:30 - 14:00", tempat: "Makan Siang Kopi Klotok Pakem", desc: "Menyantap sayur lodeh dan pisang goreng legendaris di pedesaan." },
                { waktu: "16:00 - 19:00", tempat: "Nongkrong Malam di Titik Nol Kilometer", desc: "Menikmati suasana malam pusat kota Yogyakarta." }
            ],
            3: [
                { waktu: "09:00 - 11:30", tempat: "Hutan Pinus Mangunan", desc: "Menghirup udara sejuk di tengah barisan pohon pinus asri." },
                { waktu: "13:00 - 15:00", tempat: "Kebun Buah Mangunan", desc: "Spot pemandangan indah Sungai Oya dari atas awan." },
                { waktu: "19:00 - 21:00", tempat: "Ngopi Santai di Kopi Joss Tugu", desc: "Mencicipi kopi arang khas angkringan legendaris Jogja." }
            ],
            4: [
                { waktu: "08:30 - 11:00", teka: "", tempat: "Gua Pindul", desc: "Menyusuri sungai bawah tanah menggunakan ban pelampung (cave tubing)." },
                { waktu: "12:30 - 15:00", tempat: "Pantai Drini / Timang", desc: "Menikmati keindahan pasir putih dan jembatan gantung pantai selatan." },
                { waktu: "19:00 - 21:00", tempat: "Pusat Oleh-Oleh Bakpia Pathok", desc: "Memborong buah tangan khas untuk dibawa pulang." }
            ]
        },
        budaya: {
            1: [
                { waktu: "08:00 - 10:30", tempat: "Keraton Yogyakarta", desc: "Menjelajahi sejarah dan pusat kebudayaan Kesultanan Mataram." },
                { waktu: "11:00 - 13:00", tempat: "Taman Sari Water Castle", desc: "Menengok kompleks pemandian air kuno raja-raja." },
                { waktu: "15:30 - 17:30", tempat: "Candi Prambanan", desc: "Menyaksikan kemegahan candi Hindu terbesar." }
            ],
            2: [
                { waktu: "09:00 - 11:30", tempat: "Museum Sonobudoyo", desc: "Melihat koleksi artefak dan wayang kulit klasik Jawa." },
                { waktu: "13:00 - 15:30", tempat: "Pasar Beringharjo & Malioboro", desc: "Berburu kain batik tradisional dan kerajinan tangan lokal." },
                { waktu: "19:00 - 21:00", tempat: "Sendratari Ramayana Prambanan", desc: "Menonton pertunjukan seni tari kolosal malam hari." }
            ],
            3: [
                { waktu: "08:30 - 11:00", tempat: "Museum Benteng Vredeburg", desc: "Menelusuri diorama perjuangan kemerdekaan RI di nol kilometer." },
                { waktu: "13:00 - 15:00", tempat: "Kampung Wisata Tamansiswa", desc: "Menilik sejarah tempat lahirnya Taman Siswa Ki Hadjar Dewantara." },
                { waktu: "19:00 - 21:00", tempat: "Berswafoto di Ikon Tugu Jogja", desc: "Mengabadikan momen di tugu filosofis paling bersejarah." }
            ],
            4: [
                { waktu: "08:30 - 11:30", tempat: "Monumen Yogya Kembali (Monjali)", desc: "Mengenang sejarah kembalinya ibu kota RI ke Yogyakarta." },
                { waktu: "13:00 - 15:00", template: "", tempat: "Pusat Kerajinan Perak Kotagede", desc: "Melihat langsung proses pembuatan kerajinan perak tradisional." },
                { waktu: "19:00 - 21:00", tempat: "Malam Keakraban Alun-Alun Kidul", desc: "Menjajal tradisi Masangin (berjalan melewati dua pohon beringin)." }
            ]
        },
        kuliner: {
            1: [
                { waktu: "08:00 - 09:30", tempat: "Gudeg Kering Yu Djum Wijilan", desc: "Sarapan menu ikonik manis gurih khas Yogyakarta." },
                { waktu: "12:00 - 13:30", tempat: "Mangut Lele Mbah Marto Bantul", desc: "Menyantap mangut lele legendaris bercita rasa pedas gurih." },
                { waktu: "19:00 - 21:00", tempat: "Lesehan Malam Malioboro", desc: "Menikmati aneka olahan kuliner malam lesehan." }
            ],
            2: [
                { waktu: "07:30 - 09:00", tempat: "Soto Bathok Sambisari", desc: "Sarapan soto unik yang disajikan menggunakan batok kelapa." },
                { waktu: "12:00 - 13:30", tempat: "Sate Klatak Pak Bari Imogiri", desc: "Mencicipi sate kambing empuk bertusuk jeruji besi." },
                { waktu: "19:00 - 21:00", tempat: "Bakmi Jawa Pak Pele / Mpekik", desc: "Menikmati hangatnya bakmi jawa rebus berkaldu ayam kampung." }
            ],
            3: [
                { waktu: "07:00 - 09:00", tempat: "Jajanan Pasar Legendaris Pasar Kranggan", desc: "Mencicipi aneka kue tradisional subuh yang lezat." },
                { waktu: "12:00 - 14:00", tempat: "Oseng-Oseng Mercon Bu Narti", desc: "Tantangan kuliner pedas ekstrem bagi pecinta rasa super pedas." },
                { waktu: "19:00 - 21:00", tempat: "Es Dawet Mbah Hari", desc: "Menikmati kesegaran dawet tradisional di sudut kota." }
            ],
            4: [
                { waktu: "07:30 - 09:00", tempat: "Lupis Mbah Satinem", desc: "Mencicipi jajanan pasar legendaris langganan presiden." },
                { waktu: "12:00 - 14:00", tempat: "Ayam Goreng Bu Tini", desc: "Menikmati ayam goreng kremes gurih khas Jogja." },
                { waktu: "19:00 - 21:00", tempat: "Borong Oleh-Oleh Bakpia & Yangko", desc: "Menyiapkan buah tangan manis untuk keluarga di rumah." }
            ]
        }
    };

    let htmlOutput = "";
    const agendaPilihan = databaseMaster[fokus];

    for (let hari = 1; hari <= durasi; hari++) {
        const daftarKegiatan = agendaPilihan[hari] || [];

        let listAgendaHTML = "";
        daftarKegiatan.forEach(item => {
            listAgendaHTML += `
                <li>
                    <strong>Pukul ${item.waktu}</strong><br>
                    <em>${item.tempat}</em><br>
                    <small style="color: #666; display: block; margin-top: 3px;">${item.desc}</small>
                </li>
            `;
        });

        htmlOutput += `
            <div class="hari-box">
                <h4>Rencana Perjalanan Hari Ke-${hari}</h4>
                <ul>
                    ${listAgendaHTML}
                </ul>
            </div>
        `;
    }

    // KALKULASI BIAYA
    let biayaPerOrangPerHari = 0;
    let teksBudget = "";

    if (budget === "backpacker") {
        biayaPerOrangPerHari = 200000;
        teksBudget = "Backpacker / Hemat";
    } else if (budget === "standar") {
        biayaPerOrangPerHari = 500000;
        teksBudget = "Standar / Nyaman";
    } else {
        biayaPerOrangPerHari = 1000000;
        teksBudget = "Sultan / Mewah";
    }

    const totalEstimasi = biayaPerOrangPerHari * durasi * jumlahOrang;
    const formatRupiah = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(totalEstimasi);

    htmlOutput += `
        <div class="budget-box">
            <p><strong>Jumlah Peserta:</strong> ${jumlahOrang} Orang</p>
            <p><strong>Kategori Budget:</strong> ${teksBudget}</p>
            <p><strong>Durasi Liburan:</strong> ${durasi} Hari</p>
            <hr style="border: 0; border-top: 1px solid rgba(255,255,255,0.2); margin: 10px 0;">
            <p style="font-size: 18px; font-weight: bold;">Total Estimasi Biaya Keseluruhan: ${formatRupiah}</p>
        </div>
    `;

    // Tampilkan hasil ke layar
    detailRencana.innerHTML = htmlOutput;
    wadahHasil.style.display = "block";
    wadahHasil.scrollIntoView({ behavior: 'smooth' });
}

//===== HALAMAN TIPS & PANDUAN =====

// Filter kategori tips
function filterTips(kategori, tombol) {
    const semuaBox = document.querySelectorAll(".tip-box");
    semuaBox.forEach(box => {
        if (kategori === "semua" || box.dataset.kategori === kategori) {
            box.style.display = "block";
        } else {
            box.style.display = "none";
        }
    });

    // Tandai tombol yang aktif
    document.querySelectorAll(".tips-filter .sub-btn").forEach(btn => {
        btn.classList.remove("active");
    });
    if (tombol) {
        tombol.classList.add("active");
    }
}

// Buka/tutup jawaban FAQ (accordion)
function toggleFaq(tombol) {
    const item = tombol.parentElement;
    item.classList.toggle("terbuka");
}

// Hitung progres checklist persiapan
function hitungChecklist() {
    const semua = document.querySelectorAll(".checklist-box input[type='checkbox']");
    const dicentang = document.querySelectorAll(".checklist-box input[type='checkbox']:checked");
    const persen = (dicentang.length / semua.length) * 100;

    const isi = document.getElementById("progressIsi");
    const teks = document.getElementById("progressTeks");

    if (isi) isi.style.width = persen + "%";
    if (teks) {
        if (dicentang.length === semua.length) {
            teks.textContent = "Semua siap! Selamat berlibur di Jogja 🎉";
        } else {
            teks.textContent = dicentang.length + " dari " + semua.length + " persiapan selesai";
        }
    }
}

// ===== HALAMAN PETA INTERAKTIF =====
// Koordinat diambil otomatis dari link "maps" di dataDestinasi.
// Kalau ada titik yang kurang pas, isi koreksi di sini: id: [latitude, longitude]
const koreksiKoordinat = {
    // "goa-jomblang": [-8.0100, 110.6500],
};

const pusatJogja = [-7.80, 110.40];

const infoKategori = {
    rekomendasi: { warna: "#E6B800", emoji: "⭐", label: "Rekomendasi" },
    budaya:      { warna: "#8E44AD", emoji: "🎭", label: "Budaya & Adat" },
    wisata:      { warna: "#2E8B57", emoji: "🌿", label: "Wisata Alam" },
    sejarah:     { warna: "#A0522D", emoji: "🏛️", label: "Sejarah" },
    kuliner:     { warna: "#D35400", emoji: "🍜", label: "Kuliner" },
    hotel:       { warna: "#2980B9", emoji: "🏨", label: "Hotel" }
};

let petaJogja = null;
let daftarMarker = [];      // isi: { data, marker }
let kategoriPetaAktif = "semua";
let markerLokasiSaya = null;

function ambilKoordinat(item) {
    if (koreksiKoordinat[item.id]) return koreksiKoordinat[item.id];

    // Link embed Google Maps menyimpan koordinat di bagian !2d(longitude)!3d(latitude)
    const hasil = item.maps.match(/!2d(-?[\d.]+)!3d(-?[\d.]+)/);
    if (hasil) {
        return [parseFloat(hasil[2]), parseFloat(hasil[1])];
    }
    return null;
}

function buatIkonPin(kategori) {
    const info = infoKategori[kategori] || infoKategori.wisata;
    return L.divIcon({
        className: "pin-wadah",
        html: `<div class="pin" style="background:${info.warna}"><span>${info.emoji}</span></div>`,
        iconSize: [34, 34],
        iconAnchor: [17, 34],
        popupAnchor: [0, -32]
    });
}

function buatIsiPopup(item, koordinat) {
    const linkRute = `https://www.google.com/maps/dir/?api=1&destination=${koordinat[0]},${koordinat[1]}`;
    return `
        <div class="popup-peta">
            <img src="${item.gambar}" alt="${item.nama}" onerror="this.style.display='none'">
            <h4>${item.nama}</h4>
            <p>${item.deskripsiSingkat}</p>
            <p><strong>HTM:</strong> ${item.htm}</p>
            <div class="popup-aksi">
                <button onclick="bukaModalDinamis('${item.id}')">Detail</button>
                <a href="${linkRute}" target="_blank" rel="noopener">Rute</a>
            </div>
        </div>
    `;
}

function initPeta() {
    const wadahPeta = document.getElementById("petaJogja");
    if (!wadahPeta) return; // bukan halaman peta

    if (typeof L === "undefined") {
        wadahPeta.innerHTML = '<p class="peta-error">Peta gagal dimuat. Pastikan kamu terhubung ke internet.</p>';
        return;
    }

    petaJogja = L.map("petaJogja").setView(pusatJogja, 10);

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(petaJogja);

    dataDestinasi.forEach(item => {
        const koordinat = ambilKoordinat(item);
        if (!koordinat) return;

        const marker = L.marker(koordinat, {
            icon: buatIkonPin(item.kategori),
            title: item.nama
        }).bindPopup(buatIsiPopup(item, koordinat), { maxWidth: 240 });

        daftarMarker.push({ data: item, marker: marker, koordinat: koordinat });
    });

    buatLegenda();
    terapkanFilter(true);
}

function buatLegenda() {
    const wadah = document.getElementById("legendaPeta");
    if (!wadah) return;

    let html = "";
    for (const kunci in infoKategori) {
        const info = infoKategori[kunci];
        html += `<div class="legenda-item"><span class="legenda-titik" style="background:${info.warna}"></span>${info.emoji} ${info.label}</div>`;
    }
    wadah.innerHTML = html;
}

// Tombol filter kategori
function filterPeta(kategori, tombol) {
    kategoriPetaAktif = kategori;

    document.querySelectorAll(".peta-filter .sub-btn").forEach(btn => btn.classList.remove("active"));
    if (tombol) tombol.classList.add("active");

    terapkanFilter(true);
}

// Menampilkan/menyembunyikan marker + isi daftar sesuai filter & pencarian
function terapkanFilter(sesuaikanZoom) {
    if (!petaJogja) return;

    const kataKunci = document.getElementById("cariPeta").value.toLowerCase().trim();
    const daftarEl = document.getElementById("daftarTempat");
    const terlihat = [];
    let htmlDaftar = "";

    daftarMarker.forEach(entri => {
        const cocokKategori = (kategoriPetaAktif === "semua" || entri.data.kategori === kategoriPetaAktif);
        const cocokNama = entri.data.nama.toLowerCase().includes(kataKunci);

        if (cocokKategori && cocokNama) {
            if (!petaJogja.hasLayer(entri.marker)) entri.marker.addTo(petaJogja);
            terlihat.push(entri);

            const info = infoKategori[entri.data.kategori] || infoKategori.wisata;
            htmlDaftar += `
                <div class="peta-item" style="border-left-color:${info.warna}" onclick="fokusKeTempat('${entri.data.id}')">
                    <span class="peta-emoji">${info.emoji}</span>
                    <div>
                        <strong>${entri.data.nama}</strong>
                        <small>${info.label}</small>
                    </div>
                </div>
            `;
        } else if (petaJogja.hasLayer(entri.marker)) {
            petaJogja.removeLayer(entri.marker);
        }
    });

    daftarEl.innerHTML = htmlDaftar || '<p class="peta-kosong">Tidak ada tempat yang cocok.</p>';
    document.getElementById("jumlahTempat").textContent =
        `Menampilkan ${terlihat.length} dari ${daftarMarker.length} tempat`;

    if (sesuaikanZoom && terlihat.length > 0) {
        if (terlihat.length === 1) {
            petaJogja.setView(terlihat[0].koordinat, 14);
        } else {
            petaJogja.fitBounds(L.latLngBounds(terlihat.map(e => e.koordinat)), { padding: [40, 40] });
        }
    }
}

// Klik item di daftar -> peta terbang ke lokasi & buka popup
function fokusKeTempat(idTempat) {
    const entri = daftarMarker.find(e => e.data.id === idTempat);
    if (!entri) return;

    document.getElementById("petaJogja").scrollIntoView({ behavior: "smooth", block: "center" });
    petaJogja.flyTo(entri.koordinat, 15, { duration: 1.2 });
    petaJogja.once("moveend", () => entri.marker.openPopup());
}

// Tombol "Lokasi Saya"
function lokasiSaya() {
    const pesan = document.getElementById("pesanLokasi");
    pesan.style.display = "block";

    if (!navigator.geolocation) {
        pesan.textContent = "Browser kamu tidak mendukung fitur lokasi.";
        return;
    }

    pesan.textContent = "Mencari lokasimu...";

    navigator.geolocation.getCurrentPosition(
        posisi => {
            const titik = [posisi.coords.latitude, posisi.coords.longitude];

            if (markerLokasiSaya) petaJogja.removeLayer(markerLokasiSaya);
            markerLokasiSaya = L.circleMarker(titik, {
                radius: 9, color: "#FFF", weight: 3, fillColor: "#1E88E5", fillOpacity: 1
            }).addTo(petaJogja).bindPopup("Kamu di sini");

            const jarakKm = petaJogja.distance(titik, pusatJogja) / 1000;
            if (jarakKm > 100) {
                pesan.textContent = `Lokasimu sekitar ${Math.round(jarakKm)} km dari Jogja, jadi tampilan peta tidak dipindahkan.`;
            } else {
                pesan.textContent = "Lokasimu ditandai dengan titik biru.";
                petaJogja.flyTo(titik, 13);
                markerLokasiSaya.openPopup();
            }
        },
        () => {
            pesan.textContent = "Lokasi tidak dapat diakses. Pastikan izin lokasi diaktifkan di browser.";
        }
    );
}

document.addEventListener("DOMContentLoaded", initPeta);
