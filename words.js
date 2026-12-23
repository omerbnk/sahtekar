/*
 * Sahtekâr — kelime ve ipucu verisi
 *
 * Her satır:  Kelime: ipucu, ipucu, ipucu
 * İpuçları aynı kategorideki başka kelimelerle de paylaşılmalı; böylece
 * sahtekâra verilen ipucu kelimeyi ele vermez, sadece yön gösterir.
 * Oyun hangi ipucunun kaç kelimede geçtiğini kendisi hesaplar:
 *   Zor    -> en çok paylaşılan ipucu
 *   Normal -> paylaşılanlara ağırlık veren rastgele seçim
 *   Kolay  -> en az paylaşılan iki ipucu
 * "renk" dosya kapağının rengidir.
 */
window.SK_DATA = [
{ad:"Yiyecek", emoji:"🍕", renk:"#ff8a3d", kelimeler:`
Pizza: Fırında pişer, Hamurlu, İtalyan mutfağı, Paylaşılır, Dilim dilim, Peynirli
Lahmacun: Fırında pişer, Hamurlu, Etli, Acılı, Sokakta yenir
Pide: Fırında pişer, Hamurlu, Etli, Peynirli, Paylaşılır
Mantı: Hamurlu, Etli, Ev yemeği, Sıcak, Yoğurtlu
Makarna: Hamurlu, İtalyan mutfağı, Ev yemeği, Sıcak, Çocukların sevdiği
Tiramisu: Tatlı, İtalyan mutfağı, Soğuk, Sütlü
Baklava: Tatlı, Şerbetli, Bayramlarda, Hamurlu, Fırında pişer
Künefe: Tatlı, Şerbetli, Peynirli, Sıcak
Sütlaç: Tatlı, Sütlü, Fırında pişer, Soğuk
Dondurma: Tatlı, Soğuk, Yazın, Sütlü, Çocukların sevdiği
Çikolata: Tatlı, Çocukların sevdiği, Sütlü, Misafire ikram
Lokum: Tatlı, Misafire ikram, Bayramlarda
Pasta: Tatlı, Dilim dilim, Sütlü, Paylaşılır, Kutlamalarda
Simit: Hamurlu, Sokakta yenir, Kahvaltılık, Fırında pişer
Poğaça: Hamurlu, Kahvaltılık, Fırında pişer, Peynirli
Börek: Hamurlu, Kahvaltılık, Peynirli, Fırında pişer, Misafire ikram
Gözleme: Hamurlu, Peynirli, Kahvaltılık, Sıcak
Menemen: Kahvaltılık, Sebzeli, Sıcak, Ev yemeği, Ekmekle
Döner: Etli, Sokakta yenir, Ekmekle, Fast food
Hamburger: Etli, Fast food, Ekmekle, Çocukların sevdiği
Kebap: Etli, Acılı, Sıcak, Paylaşılır
Köfte: Etli, Ev yemeği, Ekmekle, Çocukların sevdiği
Kokoreç: Sokakta yenir, Etli, Acılı, Ekmekle
İçli köfte: Kızartma, Etli, Misafire ikram
Mercimek çorbası: Sıcak, Kışın, Ev yemeği, Sarı
Pilav: Ev yemeği, Sıcak, Yoğurtlu
Turşu: Ekşi, Sebzeli, Kışın, Ev yemeği
Patates kızartması: Kızartma, Fast food, Çocukların sevdiği, Sarı
Sushi: Uzak Doğu, Soğuk, Paylaşılır
Noodle: Uzak Doğu, Hamurlu, Sıcak, Acılı
Kumpir: Sokakta yenir, Peynirli, Sıcak, Fırında pişer
Midye dolma: Sokakta yenir, Kabuklu, Paylaşılır
Pamuk şeker: Tatlı, Çocukların sevdiği, Sokakta yenir
Karpuz: Meyve, Yazın, Çekirdekli, Dilim dilim, Kabuklu
Elma: Meyve, Çekirdekli, Kabuklu
Muz: Meyve, Sarı, Kabuklu, Kahvaltılık
Limon: Meyve, Sarı, Kabuklu, Ekşi
Mısır: Sarı, Sokakta yenir, Sebzeli, Yazın
Çay: İçecek, Sıcak, Kahvaltılık, Misafire ikram
Türk kahvesi: İçecek, Sıcak, Köpüklü, Misafire ikram
Ayran: İçecek, Soğuk, Köpüklü, Yazın, Ekşi
Limonata: İçecek, Soğuk, Yazın, Ekşi
Çiğ köfte: Acılı, Sokakta yenir, Soğuk, Paylaşılır
Tantuni: Etli, Sokakta yenir, Ekmekle, Acılı
Sucuk: Etli, Kahvaltılık, Acılı, Ekmekle
Dolma: Ev yemeği, Sebzeli, Soğuk, Misafire ikram
Karnıyarık: Ev yemeği, Etli, Sebzeli, Fırında pişer
Kuru fasulye: Ev yemeği, Sıcak, Kışın
Tarhana çorbası: Ev yemeği, Sıcak, Kışın, Ekşi
Omlet: Kahvaltılık, Sarı, Peynirli, Sıcak
Zeytin: Kahvaltılık, Çekirdekli, Ekmekle
Bal: Kahvaltılık, Tatlı, Sarı, Ekmekle
Peynir: Kahvaltılık, Sütlü, Ekmekle
Yoğurt: Sütlü, Soğuk, Ekşi, Ev yemeği
Waffle: Tatlı, Hamurlu, Sokakta yenir, Sıcak
Kurabiye: Tatlı, Hamurlu, Fırında pişer, Misafire ikram
Kazandibi: Tatlı, Sütlü, Soğuk
Helva: Tatlı, Ev yemeği, Misafire ikram
Aşure: Tatlı, Ev yemeği, Paylaşılır, Soğuk
Çilek: Meyve, Yazın, Tatlı, Çocukların sevdiği
Üzüm: Meyve, Yazın, Çekirdekli, Kabuklu
Nar: Meyve, Kışın, Çekirdekli, Ekşi
Portakal: Meyve, Kışın, Kabuklu, Dilim dilim
Kestane: Kışın, Sokakta yenir, Sıcak, Kabuklu
Salep: İçecek, Sıcak, Kışın, Sütlü
Boza: İçecek, Soğuk, Kışın, Ekşi
Patlamış mısır: Çocukların sevdiği, Sıcak, Paylaşılır
`},
{ad:"Hayvanlar", emoji:"🦁", renk:"#8bd450", kelimeler:`
Aslan: Yırtıcı, Sürüyle yaşar, Afrika'da, Tüylü
Kaplan: Yırtıcı, Çizgili, Asya'da, Ormanda
Çita: Yırtıcı, Hızlı, Afrika'da, Benekli
Zebra: Çizgili, Afrika'da, Sürüyle yaşar, Otçul
Zürafa: Afrika'da, Otçul, Dev, Benekli
Fil: Dev, Otçul, Afrika'da, Zeki, Sürüyle yaşar
Kurt: Yırtıcı, Sürüyle yaşar, Gece aktif, Ormanda
Ayı: Yırtıcı, Ormanda, Dev, Tüylü
Kutup ayısı: Soğuğu sever, Yırtıcı, Dev, Tüylü
Tilki: Ormanda, Gece aktif, Zeki, Tüylü
Sincap: Ormanda, Küçük, Tüylü, Uzun kuyruklu
Panda: Asya'da, Otçul, Ormanda, Tüylü
Maymun: Ormanda, Tropik, Zeki, Uzun kuyruklu
Kedi: Evcil, Gece aktif, Küçük, Tüylü
Köpek: Evcil, Tüylü, Zeki, Hızlı
Tavşan: Evcil, Küçük, Otçul, Hızlı, Tüylü
Fare: Küçük, Gece aktif, Uzun kuyruklu
At: Evcil, Otçul, Hızlı, Çiftlik hayvanı
İnek: Çiftlik hayvanı, Otçul, Sürüyle yaşar, Benekli
Koyun: Çiftlik hayvanı, Otçul, Sürüyle yaşar, Tüylü
Tavuk: Kuş, Çiftlik hayvanı, Evcil
Deve: Otçul, Dev, Çölde yaşar
Penguen: Kuş, Soğuğu sever, Suda yaşar, Sürüyle yaşar
Kartal: Kuş, Yırtıcı, Uçar, Hızlı
Baykuş: Kuş, Gece aktif, Yırtıcı, Uçar
Papağan: Kuş, Renkli, Tropik, Zeki, Uçar
Flamingo: Kuş, Renkli, Sürüyle yaşar, Suda yaşar
Yunus: Suda yaşar, Zeki, Sürüyle yaşar, Hızlı
Köpekbalığı: Suda yaşar, Yırtıcı, Dev, Hızlı
Balina: Suda yaşar, Dev, Soğuğu sever
Ahtapot: Suda yaşar, Zeki, Renkli
Timsah: Sürüngen, Suda yaşar, Yırtıcı, Tropik
Kaplumbağa: Yavaş, Kabuklu, Suda yaşar, Sürüngen
Bukalemun: Sürüngen, Renkli, Tropik, Yavaş
Yılan: Sürüngen, Zehirli, Çölde yaşar
Akrep: Zehirli, Çölde yaşar, Küçük, Gece aktif
Salyangoz: Yavaş, Kabuklu, Küçük, Gece aktif
Karınca: Böcek, Küçük, Sürüyle yaşar
Arı: Böcek, Uçar, Sürüyle yaşar, Zehirli
Kelebek: Böcek, Uçar, Renkli, Küçük
Leopar: Yırtıcı, Benekli, Ormanda, Gece aktif
Goril: Ormanda, Dev, Zeki, Afrika'da
Gergedan: Dev, Otçul, Afrika'da, Boynuzlu
Su aygırı: Dev, Suda yaşar, Afrika'da, Otçul
Kanguru: Otçul, Hızlı, Sürüyle yaşar, Uzun kuyruklu
Koala: Otçul, Tüylü, Yavaş, Ormanda
Kirpi: Küçük, Gece aktif, Ormanda
Yarasa: Uçar, Gece aktif, Küçük, Sürüyle yaşar
Geyik: Otçul, Ormanda, Hızlı, Boynuzlu
Keçi: Çiftlik hayvanı, Otçul, Boynuzlu, Sürüyle yaşar
Boğa: Boynuzlu, Çiftlik hayvanı, Dev, Otçul
Eşek: Çiftlik hayvanı, Otçul, Evcil
Horoz: Kuş, Çiftlik hayvanı, Renkli
Ördek: Kuş, Suda yaşar, Çiftlik hayvanı, Uçar
Martı: Kuş, Uçar, Suda yaşar, Sürüyle yaşar
Leylek: Kuş, Uçar, Göçmen
Güvercin: Kuş, Uçar, Sürüyle yaşar, Evcil
Kırlangıç: Kuş, Uçar, Göçmen, Küçük, Hızlı
Tavus kuşu: Kuş, Renkli, Uzun kuyruklu
Devekuşu: Kuş, Hızlı, Dev, Afrika'da
Fok: Suda yaşar, Soğuğu sever, Sürüyle yaşar
Denizanası: Suda yaşar, Zehirli, Yavaş
Yengeç: Suda yaşar, Kabuklu, Küçük
Hamsi: Suda yaşar, Küçük, Sürüyle yaşar
Kurbağa: Suda yaşar, Küçük, Gece aktif
Örümcek: Küçük, Zehirli, Gece aktif
Uğur böceği: Böcek, Benekli, Küçük, Uçar
Sivrisinek: Böcek, Uçar, Küçük, Gece aktif
Hamster: Evcil, Küçük, Tüylü, Gece aktif
`},
{ad:"Şehirler", emoji:"🌍", renk:"#3db8ff", kelimeler:`
İstanbul: Türkiye'de, Sahil, Tarihî, Kalabalık, Futbol
Ankara: Türkiye'de, Başkent, Kalabalık
İzmir: Türkiye'de, Sahil, Kalabalık, Yaz tatili
Antalya: Türkiye'de, Sahil, Yaz tatili, Turistik
Bodrum: Türkiye'de, Sahil, Yaz tatili, Turistik
Bursa: Türkiye'de, Tarihî, Kayak, Dağlık
Erzurum: Türkiye'de, Kayak, Dağlık, Soğuk
Trabzon: Türkiye'de, Sahil, Yağmurlu, Dağlık, Futbol
Rize: Türkiye'de, Yağmurlu, Dağlık, Sahil
Kapadokya: Türkiye'de, Turistik, Tarihî, Romantik
Mardin: Türkiye'de, Tarihî, Turistik
Paris: Avrupa'da, Başkent, Romantik, Turistik
Roma: Avrupa'da, Başkent, Tarihî, Turistik
Atina: Avrupa'da, Başkent, Tarihî, Sahil
Prag: Avrupa'da, Başkent, Tarihî, Romantik
Venedik: Avrupa'da, Kanallar, Romantik, Turistik
Amsterdam: Avrupa'da, Başkent, Kanallar, Turistik
Londra: Avrupa'da, Başkent, Yağmurlu, Kalabalık, Futbol
Barselona: Avrupa'da, Sahil, Futbol, Turistik
Moskova: Avrupa'da, Başkent, Kalabalık, Soğuk
İzlanda: Avrupa'da, Ada, Soğuk
New York: Amerika'da, Kalabalık, Gökdelen, Turistik
Los Angeles: Amerika'da, Sahil, Kalabalık
Rio de Janeiro: Amerika'da, Sahil, Futbol, Tropik
Tokyo: Asya'da, Başkent, Modern, Kalabalık, Gökdelen
Pekin: Asya'da, Başkent, Kalabalık, Tarihî
Singapur: Asya'da, Modern, Gökdelen, Ada, Tropik
Dubai: Asya'da, Çöl, Gökdelen, Modern
Bali: Asya'da, Ada, Yaz tatili, Tropik
Maldivler: Asya'da, Ada, Tropik, Romantik
Kahire: Afrika'da, Çöl, Tarihî, Başkent, Kalabalık
Marakeş: Afrika'da, Çöl, Turistik, Tarihî
Sidney: Sahil, Modern, Gökdelen
Konya: Türkiye'de, Tarihî, Kalabalık
Gaziantep: Türkiye'de, Yemekleriyle ünlü, Kalabalık, Tarihî
Adana: Türkiye'de, Yemekleriyle ünlü, Çok sıcak, Kalabalık
Hatay: Türkiye'de, Yemekleriyle ünlü, Tarihî, Çok sıcak
Şanlıurfa: Türkiye'de, Tarihî, Çok sıcak, Yemekleriyle ünlü
Eskişehir: Türkiye'de, Öğrenci şehri, Kanallar
Çanakkale: Türkiye'de, Sahil, Tarihî, Öğrenci şehri
Edirne: Türkiye'de, Tarihî, Yemekleriyle ünlü
Kayseri: Türkiye'de, Kayak, Yemekleriyle ünlü, Dağlık
Van: Türkiye'de, Dağlık, Soğuk, Yemekleriyle ünlü
Kars: Türkiye'de, Soğuk, Tarihî, Kayak
Samsun: Türkiye'de, Sahil, Futbol, Kalabalık
Diyarbakır: Türkiye'de, Tarihî, Çok sıcak, Futbol
Fethiye: Türkiye'de, Sahil, Yaz tatili, Turistik
Berlin: Avrupa'da, Başkent, Tarihî, Kalabalık
Viyana: Avrupa'da, Başkent, Tarihî, Romantik
Madrid: Avrupa'da, Başkent, Futbol, Kalabalık
Lizbon: Avrupa'da, Başkent, Sahil, Futbol
Budapeşte: Avrupa'da, Başkent, Tarihî, Turistik
Milano: Avrupa'da, Futbol, Modern
Oxford: Avrupa'da, Öğrenci şehri, Tarihî, Yağmurlu
Kopenhag: Avrupa'da, Başkent, Kanallar, Soğuk
Las Vegas: Amerika'da, Çöl, Turistik, Çok sıcak
Miami: Amerika'da, Sahil, Yaz tatili, Tropik
Buenos Aires: Amerika'da, Başkent, Futbol, Kalabalık
Bangkok: Asya'da, Başkent, Tropik, Kalabalık, Kanallar
Seul: Asya'da, Başkent, Modern, Kalabalık
Bakü: Asya'da, Başkent, Modern, Sahil
Kudüs: Asya'da, Tarihî, Turistik
Mekke: Asya'da, Çöl, Çok sıcak, Kalabalık
`},
{ad:"Meslekler", emoji:"🧑‍🍳", renk:"#ffc83d", kelimeler:`
Doktor: Hastanede, Beyaz önlüklü, Gece çalışır
Hemşire: Hastanede, Beyaz önlüklü, Gece çalışır, Üniformalı
Diş hekimi: Beyaz önlüklü, Alet kullanır, Muayenehanede
Veteriner: Hayvanlarla, Beyaz önlüklü, Muayenehanede
Eczacı: Beyaz önlüklü, Dükkânı var, Müşteriye hizmet
Pilot: Gökyüzünde, Üniformalı, Seyahat eder, Riskli
Hostes: Gökyüzünde, Üniformalı, Seyahat eder, Müşteriye hizmet
Astronot: Gökyüzünde, Riskli, Seyahat eder
Kaptan: Denizde, Üniformalı, Seyahat eder
Balıkçı: Denizde, Açık havada, Sabah erken
Polis: Üniformalı, Gece çalışır, Riskli
İtfaiyeci: Üniformalı, Riskli, Gece çalışır, Alet kullanır
Asker: Üniformalı, Riskli, Açık havada
Aşçı: Mutfakta, Yaratıcı, Beyaz önlüklü
Fırıncı: Mutfakta, Sabah erken, Dükkânı var
Garson: Müşteriye hizmet, Gece çalışır, Ayakta çalışır
Berber: Dükkânı var, Alet kullanır, Müşteriye hizmet
Kuaför: Dükkânı var, Müşteriye hizmet, Alet kullanır, Yaratıcı
Kasap: Dükkânı var, Alet kullanır, Sabah erken
Öğretmen: Çocuklarla, Sabah erken, Kalabalığa karşı
Avukat: Adliyede, Ofiste, Cübbeli
Hakim: Adliyede, Cübbeli, Karar verir
Mimar: Ofiste, Yaratıcı, Bilgisayarla, Çizim yapar
Yazılımcı: Bilgisayarla, Ofiste, Gece çalışır
Ressam: Yaratıcı, Çizim yapar, Alet kullanır
Şarkıcı: Sahnede, Kalabalığa karşı, Yaratıcı, Gece çalışır
Oyuncu: Sahnede, Kamerayla, Yaratıcı
Sihirbaz: Sahnede, Kalabalığa karşı, Çocuklarla
Palyaço: Sahnede, Çocuklarla, Yaratıcı
YouTuber: Kamerayla, Bilgisayarla, Yaratıcı
Fotoğrafçı: Kamerayla, Yaratıcı, Seyahat eder
Gazeteci: Kamerayla, Seyahat eder, Bilgisayarla
Çiftçi: Açık havada, Sabah erken, Hayvanlarla
Futbol hakemi: Açık havada, Kalabalığa karşı, Üniformalı, Karar verir
Taksici: Direksiyonda, Gece çalışır, Müşteriye hizmet
Otobüs şoförü: Direksiyonda, Sabah erken, Kalabalığa karşı
Kurye: Direksiyonda, Açık havada, Müşteriye hizmet
Marangoz: Alet kullanır, Dükkânı var, Yaratıcı
Oto tamircisi: Alet kullanır, Dükkânı var, Müşteriye hizmet
Elektrikçi: Alet kullanır, Riskli, Dükkânı var
Tesisatçı: Alet kullanır, Müşteriye hizmet
Terzi: Dükkânı var, Alet kullanır, Yaratıcı, Müşteriye hizmet
Kuyumcu: Dükkânı var, Müşteriye hizmet, Alet kullanır
Manav: Dükkânı var, Sabah erken, Müşteriye hizmet
Muhasebeci: Ofiste, Bilgisayarla
Bankacı: Ofiste, Müşteriye hizmet, Bilgisayarla
Sekreter: Ofiste, Bilgisayarla, Müşteriye hizmet
Grafiker: Bilgisayarla, Yaratıcı, Çizim yapar, Ofiste
Psikolog: Muayenehanede, Ofiste, Dinler
Savcı: Adliyede, Cübbeli, Karar verir
Dedektif: Riskli, Gece çalışır, Dinler
Güvenlik görevlisi: Üniformalı, Gece çalışır, Ayakta çalışır
Madenci: Riskli, Yer altında, Alet kullanır, Üniformalı
Arkeolog: Açık havada, Alet kullanır, Yer altında, Seyahat eder
Dalgıç: Denizde, Riskli, Üniformalı
Cankurtaran: Denizde, Açık havada, Riskli
Barista: Ayakta çalışır, Müşteriye hizmet, Sabah erken
Pastacı: Mutfakta, Yaratıcı, Dükkânı var
Dansçı: Sahnede, Yaratıcı, Ayakta çalışır
DJ: Sahnede, Gece çalışır, Kalabalığa karşı
Yönetmen: Kamerayla, Yaratıcı, Karar verir
Spiker: Kamerayla, Kalabalığa karşı
Yazar: Yaratıcı, Bilgisayarla
Bahçıvan: Açık havada, Alet kullanır, Sabah erken
Çoban: Açık havada, Hayvanlarla, Sabah erken
Antrenör: Kalabalığa karşı, Karar verir, Açık havada
Bebek bakıcısı: Çocuklarla, Gece çalışır
`},
{ad:"Eşyalar", emoji:"🔑", renk:"#c58bff", kelimeler:`
Telefon: Cepte taşınır, Elektrikli, Ekranlı, Şarjlı
Anahtar: Cepte taşınır, Metal, Küçük
Cüzdan: Cepte taşınır, Her gün kullanılır
Çakmak: Cepte taşınır, Küçük, Isıtır
Gözlük: Camlı, Her gün kullanılır, Küçük
Kol saati: Zamanla ilgili, Her gün kullanılır, Metal, Küçük
Çalar saat: Zamanla ilgili, Sabah kullanılır, Evde
Şemsiye: Metal, Kumaştan, Yağmurda
Ayna: Camlı, Banyoda, Sabah kullanılır
Diş fırçası: Banyoda, Plastik, Sabah kullanılır, Her gün kullanılır
Havlu: Banyoda, Kumaştan, Yağmurda
Saç kurutma makinesi: Elektrikli, Isıtır, Banyoda
Çamaşır makinesi: Elektrikli, Büyük, Banyoda
Yastık: Yatakta, Kumaştan, Gece kullanılır
Battaniye: Yatakta, Kumaştan, Gece kullanılır, Isıtır
Buzdolabı: Mutfakta, Elektrikli, Büyük
Çaydanlık: Mutfakta, Metal, Isıtır
Tava: Mutfakta, Metal, Isıtır
Bardak: Camlı, Mutfakta, Her gün kullanılır
Bıçak: Kesici, Metal, Mutfakta
Makas: Kesici, Metal, Okulda
Kalem: Okulda, Küçük, Cepte taşınır
Silgi: Okulda, Küçük, Plastik
Defter: Okulda, Kâğıttan
Kitap: Kâğıttan, Okulda
Gazete: Kâğıttan, Sabah kullanılır
Sırt çantası: Okulda, Kumaştan, Her gün kullanılır
Şarj aleti: Elektrikli, Küçük, Plastik
Kulaklık: Elektrikli, Şarjlı, Cepte taşınır
Televizyon: Elektrikli, Ekranlı, Büyük, Evde
Bilgisayar: Elektrikli, Ekranlı, Şarjlı
Kumanda: Plastik, Evde, Küçük
Ütü: Elektrikli, Isıtır, Evde
Süpürge: Elektrikli, Evde, Büyük
Mum: Işık verir, Gece kullanılır, Isıtır
Lamba: Işık verir, Elektrikli, Evde
El feneri: Işık verir, Şarjlı, Gece kullanılır
Parfüm: Camlı, Küçük, Sabah kullanılır
Terlik: Evde, Her gün kullanılır, Plastik
Tornavida: Metal, Alet çantasında, Küçük
Çekiç: Metal, Alet çantasında
Testere: Kesici, Metal, Alet çantasında
Şerit metre: Alet çantasında, Küçük, Metal
Tencere: Mutfakta, Metal, Isıtır
Çatal: Mutfakta, Metal, Her gün kullanılır, Küçük
Rende: Mutfakta, Kesici, Metal
Fırın: Mutfakta, Elektrikli, Isıtır, Büyük
Mikrodalga: Mutfakta, Elektrikli, Isıtır
Tost makinesi: Mutfakta, Elektrikli, Isıtır, Sabah kullanılır
Bulaşık makinesi: Mutfakta, Elektrikli, Büyük
Blender: Mutfakta, Elektrikli, Kesici
Sabun: Banyoda, Küçük, Her gün kullanılır
Şampuan: Banyoda, Plastik, Her gün kullanılır
Tarak: Banyoda, Plastik, Sabah kullanılır, Küçük
Tıraş makinesi: Banyoda, Elektrikli, Kesici, Sabah kullanılır
Yorgan: Yatakta, Kumaştan, Gece kullanılır, Isıtır
Nevresim: Yatakta, Kumaştan, Evde
Perde: Evde, Kumaştan, Büyük
Halı: Evde, Kumaştan, Büyük
Koltuk: Evde, Büyük, Kumaştan
Vazo: Evde, Camlı
Avize: Evde, Işık verir, Camlı, Büyük
Tablet: Elektrikli, Ekranlı, Şarjlı
Cetvel: Okulda, Plastik, Küçük
Hesap makinesi: Okulda, Ekranlı, Küçük, Plastik
Takvim: Kâğıttan, Zamanla ilgili, Evde
Kum saati: Zamanla ilgili, Camlı, Küçük
Zarf: Kâğıttan, Küçük
Kâğıt mendil: Kâğıttan, Cepte taşınır, Her gün kullanılır
Bavul: Büyük, Plastik, Kumaştan
`},
{ad:"Sporlar", emoji:"🏀", renk:"#ff4d6d", kelimeler:`
Futbol: Toplu, Takım sporu, Açık havada, Olimpik
Basketbol: Toplu, Takım sporu, Salonda, Olimpik
Voleybol: Toplu, Takım sporu, Fileli, Salonda, Olimpik
Hentbol: Toplu, Takım sporu, Salonda, Olimpik
Rugby: Toplu, Takım sporu, Açık havada, Güç ister
Beyzbol: Toplu, Takım sporu, Açık havada, Eldivenli
Su topu: Toplu, Takım sporu, Suda, Olimpik
Buz hokeyi: Kış sporu, Takım sporu, Hızlı, Kasklı
Tenis: Toplu, Raketli, Fileli, Bireysel
Masa tenisi: Toplu, Raketli, Fileli, Salonda
Badminton: Raketli, Fileli, Salonda, Bireysel
Golf: Toplu, Bireysel, Açık havada, Hedefe nişan
Bilardo: Toplu, Hedefe nişan, Salonda
Bowling: Toplu, Hedefe nişan, Salonda
Dart: Hedefe nişan, Salonda, Bireysel
Okçuluk: Hedefe nişan, Bireysel, Olimpik
Satranç: Zekâ, Bireysel
Yüzme: Suda, Bireysel, Olimpik, Dayanıklılık
Dalış: Suda, Bireysel, Olimpik
Sörf: Suda, Açık havada, Bireysel
Kayak: Kış sporu, Bireysel, Hızlı, Açık havada
Snowboard: Kış sporu, Bireysel, Hızlı, Olimpik
Boks: Ringde, Eldivenli, Bireysel, Güç ister
Kick boks: Ringde, Eldivenli, Bireysel
Güreş: Minderde, Güç ister, Bireysel, Olimpik
Judo: Minderde, Bireysel, Olimpik
Halter: Güç ister, Bireysel, Olimpik
Eskrim: Bireysel, Olimpik, Hızlı
Bisiklet: Tekerlekli, Dayanıklılık, Açık havada, Kasklı
Formula 1: Tekerlekli, Hızlı, Kasklı
Kaykay: Tekerlekli, Kasklı, Bireysel
Maraton: Dayanıklılık, Açık havada, Bireysel
Tırmanış: Güç ister, Açık havada, Dayanıklılık
Amerikan futbolu: Toplu, Takım sporu, Kasklı, Güç ister
Kriket: Toplu, Takım sporu, Açık havada
Squash: Toplu, Raketli, Salonda, Bireysel
Padel: Toplu, Raketli, Fileli
Karate: Minderde, Bireysel, Olimpik
Tekvando: Minderde, Bireysel, Olimpik, Kasklı
Yağlı güreş: Güç ister, Açık havada, Geleneksel
Cirit: Geleneksel, Atlı, Açık havada, Hızlı
Binicilik: Atlı, Olimpik, Açık havada, Kasklı
At yarışı: Atlı, Hızlı, Açık havada
Kürek: Suda, Takım sporu, Olimpik, Güç ister
Yelken: Suda, Olimpik, Açık havada
Rafting: Suda, Takım sporu, Kasklı, Tehlikeli
Su kayağı: Suda, Hızlı, Bireysel
Yamaç paraşütü: Havada, Tehlikeli, Açık havada
Bungee jumping: Havada, Tehlikeli, Bireysel
Buz pateni: Kış sporu, Bireysel, Olimpik
Curling: Kış sporu, Takım sporu, Hedefe nişan
Motokros: Tekerlekli, Kasklı, Tehlikeli, Hızlı
Karting: Tekerlekli, Kasklı, Hızlı
Paten: Tekerlekli, Kasklı, Bireysel
100 metre koşusu: Hızlı, Olimpik, Bireysel, Atletizm
Uzun atlama: Atletizm, Olimpik, Bireysel
Gülle atma: Atletizm, Güç ister, Olimpik
Sırıkla atlama: Atletizm, Olimpik, Havada
Cimnastik: Minderde, Olimpik, Salonda, Esneklik ister
Yoga: Minderde, Esneklik ister, Salonda, Bireysel
Pilates: Minderde, Esneklik ister, Salonda
Triatlon: Dayanıklılık, Suda, Tekerlekli, Olimpik
Vücut geliştirme: Güç ister, Salonda, Bireysel
Espor: Takım sporu, Zekâ, Salonda
Atıcılık: Hedefe nişan, Olimpik, Bireysel
`},
{ad:"Futbolcular", emoji:"⚽", renk:"#3ddc84", kelimeler:`
Lionel Messi: Arjantinli, On numara, Sol ayaklı, Barcelona'da oynadı, Altın Top kazandı, Dünya Kupası şampiyonu
Cristiano Ronaldo: Portekizli, Golcü, Real Madrid'de oynadı, Kaptan, Premier Lig, Altın Top kazandı
Ronaldo Nazário: Brezilyalı, Golcü, Efsane, Real Madrid'de oynadı, Barcelona'da oynadı, Dünya Kupası şampiyonu
Neymar: Brezilyalı, On numara, Dribling ustası, Barcelona'da oynadı
Vinícius Júnior: Brezilyalı, Dribling ustası, Real Madrid'de oynadı
Pelé: Brezilyalı, Efsane, On numara, Dünya Kupası şampiyonu
Ronaldinho: Brezilyalı, On numara, Dribling ustası, Barcelona'da oynadı, Altın Top kazandı
Kaká: Brezilyalı, Orta saha, Altın Top kazandı, Real Madrid'de oynadı
Maradona: Arjantinli, Efsane, On numara, Sol ayaklı, Dünya Kupası şampiyonu
Mauro Icardi: Arjantinli, Golcü, Galatasaray'da oynadı
Zidane: Fransız, Orta saha, Real Madrid'de oynadı, Teknik direktör oldu, Dünya Kupası şampiyonu
Mbappé: Fransız, Golcü, Real Madrid'de oynadı, Dünya Kupası şampiyonu, Hızlı
Thierry Henry: Fransız, Golcü, Premier Lig, Dünya Kupası şampiyonu, Hızlı
Haaland: Golcü, Premier Lig, Bundesliga
Lewandowski: Golcü, Bundesliga, Barcelona'da oynadı, Kaptan
Modrić: Orta saha, Real Madrid'de oynadı, Kaptan, Altın Top kazandı
De Bruyne: Orta saha, Premier Lig, Bundesliga, Asist kralı
Salah: Premier Lig, Golcü, Sol ayaklı, Afrikalı, Hızlı
Didier Drogba: Afrikalı, Golcü, Premier Lig, Galatasaray'da oynadı
Victor Osimhen: Afrikalı, Golcü, Galatasaray'da oynadı
Zlatan: Golcü, Premier Lig, Barcelona'da oynadı
Luis Suárez: Golcü, Barcelona'da oynadı, Premier Lig
Edin Džeko: Golcü, Fenerbahçe'de oynadı, Premier Lig, Bundesliga
Buffon: Kaleci, Efsane, Kaptan, Dünya Kupası şampiyonu
Neuer: Kaleci, Bundesliga, Kaptan, Dünya Kupası şampiyonu
Muslera: Kaleci, Galatasaray'da oynadı, Kaptan
Iniesta: İspanyol, Orta saha, Barcelona'da oynadı, Asist kralı, Dünya Kupası şampiyonu
Xavi: İspanyol, Orta saha, Barcelona'da oynadı, Teknik direktör oldu, Dünya Kupası şampiyonu
Cruyff: Hollandalı, Efsane, Barcelona'da oynadı, Teknik direktör oldu
Wesley Sneijder: Hollandalı, Orta saha, Galatasaray'da oynadı, Real Madrid'de oynadı
Beckham: İngiliz, Orta saha, Frikik ustası, Kaptan, Real Madrid'de oynadı, Premier Lig
Rooney: İngiliz, Golcü, Premier Lig, Kaptan
Quaresma: Portekizli, Dribling ustası, Beşiktaş'ta oynadı, Barcelona'da oynadı
Gheorghe Hagi: Efsane, On numara, Sol ayaklı, Galatasaray'da oynadı, Real Madrid'de oynadı, Barcelona'da oynadı
Alex de Souza: Brezilyalı, On numara, Fenerbahçe'de oynadı, Frikik ustası
Mesut Özil: Orta saha, Asist kralı, Premier Lig, Real Madrid'de oynadı, Fenerbahçe'de oynadı, Dünya Kupası şampiyonu
Hakan Şükür: Türk, Golcü, Galatasaray'da oynadı, Efsane
Metin Oktay: Türk, Golcü, Galatasaray'da oynadı, Efsane
Arda Turan: Türk, Orta saha, Galatasaray'da oynadı, Barcelona'da oynadı
Burak Yılmaz: Türk, Golcü, Kaptan, Beşiktaş'ta oynadı
Hakan Çalhanoğlu: Türk, Orta saha, Frikik ustası, Bundesliga, Kaptan
Arda Güler: Türk, Orta saha, Real Madrid'de oynadı, Sol ayaklı, Fenerbahçe'de oynadı
Kenan Yıldız: Türk, Dribling ustası, On numara
Rüştü Reçber: Türk, Kaleci, Fenerbahçe'de oynadı, Barcelona'da oynadı
Volkan Demirel: Türk, Kaleci, Fenerbahçe'de oynadı, Kaptan
Karim Benzema: Fransız, Golcü, Real Madrid'de oynadı, Altın Top kazandı
Griezmann: Fransız, Golcü, Barcelona'da oynadı, Dünya Kupası şampiyonu, Sol ayaklı
Harry Kane: İngiliz, Golcü, Kaptan, Premier Lig, Bundesliga
Jude Bellingham: İngiliz, Orta saha, Real Madrid'de oynadı, Bundesliga
Steven Gerrard: İngiliz, Orta saha, Kaptan, Premier Lig, Teknik direktör oldu
Lamine Yamal: İspanyol, Sol ayaklı, Barcelona'da oynadı, Dribling ustası
Sergio Ramos: İspanyol, Defans, Kaptan, Real Madrid'de oynadı, Dünya Kupası şampiyonu
Casillas: İspanyol, Kaleci, Kaptan, Real Madrid'de oynadı, Dünya Kupası şampiyonu
Van Dijk: Hollandalı, Defans, Kaptan, Premier Lig
Robben: Hollandalı, Sol ayaklı, Real Madrid'de oynadı, Bundesliga, Premier Lig
Van Persie: Hollandalı, Golcü, Sol ayaklı, Premier Lig, Fenerbahçe'de oynadı
Roberto Carlos: Brezilyalı, Defans, Sol ayaklı, Real Madrid'de oynadı, Fenerbahçe'de oynadı, Frikik ustası
Marcelo: Brezilyalı, Defans, Sol ayaklı, Real Madrid'de oynadı
Rivaldo: Brezilyalı, On numara, Sol ayaklı, Barcelona'da oynadı, Altın Top kazandı
Taffarel: Brezilyalı, Kaleci, Galatasaray'da oynadı, Dünya Kupası şampiyonu
Luís Figo: Portekizli, Barcelona'da oynadı, Real Madrid'de oynadı, Altın Top kazandı
Pepe: Portekizli, Defans, Real Madrid'de oynadı, Beşiktaş'ta oynadı
Nani: Portekizli, Premier Lig, Fenerbahçe'de oynadı, Dribling ustası
Di María: Arjantinli, Sol ayaklı, Real Madrid'de oynadı, Dünya Kupası şampiyonu
Agüero: Arjantinli, Golcü, Premier Lig, Barcelona'da oynadı
Paolo Maldini: İtalyan, Defans, Kaptan, Efsane
Andrea Pirlo: İtalyan, Orta saha, Frikik ustası, Dünya Kupası şampiyonu, Teknik direktör oldu
Francesco Totti: İtalyan, On numara, Kaptan, Dünya Kupası şampiyonu
Samuel Eto'o: Afrikalı, Golcü, Barcelona'da oynadı
Sadio Mané: Afrikalı, Premier Lig, Hızlı, Bundesliga
Vincent Aboubakar: Afrikalı, Golcü, Beşiktaş'ta oynadı
Lefter: Türk, Fenerbahçe'de oynadı, Efsane, Golcü
Rıdvan Dilmen: Türk, Fenerbahçe'de oynadı, Dribling ustası, Efsane
Sergen Yalçın: Türk, On numara, Beşiktaş'ta oynadı, Teknik direktör oldu, Sol ayaklı
Emre Belözoğlu: Türk, Orta saha, Kaptan, Fenerbahçe'de oynadı, Galatasaray'da oynadı
Nihat Kahveci: Türk, Golcü, Beşiktaş'ta oynadı
`},
{ad:"Doğa", emoji:"🌋", renk:"#35e0b8", kelimeler:`
Deniz: Su, Mavi, Yazın, Geniş, Dalgalı
Okyanus: Su, Mavi, Geniş, Derin, Dalgalı
Göl: Su, Mavi, Sessiz
Nehir: Su, Akar, Uzun
Şelale: Su, Akar, Yüksek, Güçlü
Ada: Su, Yazın, Kum
Kumsal: Kum, Yazın, Sıcak
Çöl: Sıcak, Geniş, Kum
Gökyüzü: Mavi, Gökyüzünde, Geniş, Gündüz
Dağ: Yüksek, Soğuk, Sessiz
Kanyon: Geniş, Yüksek, Derin
Vadi: Yeşil, Geniş, Sessiz
Orman: Yeşil, Sessiz, Geniş
Ağaç: Yeşil, Yüksek, İlkbahar
Çiçek: Renkli, İlkbahar
Mağara: Karanlık, Sessiz, Yer altı, Derin
Yanardağ: Sıcak, Yüksek, Tehlikeli, Güçlü
Deprem: Tehlikeli, Güçlü, Yer altı
Tsunami: Su, Tehlikeli, Dalgalı, Güçlü
Gökkuşağı: Gökyüzünde, Yağmurla, Renkli
Gün batımı: Gökyüzünde, Renkli, Akşam
Ay: Gökyüzünde, Gece, Beyaz
Güneş: Gökyüzünde, Sıcak, Gündüz
Yıldız: Gökyüzünde, Gece, Uzak
Kuzey ışıkları: Gökyüzünde, Gece, Renkli, Soğuk
Bulut: Gökyüzünde, Beyaz, Yağmurla
Şimşek: Gökyüzünde, Yağmurla, Tehlikeli, Güçlü
Fırtına: Yağmurla, Tehlikeli, Güçlü, Dalgalı
Kar: Beyaz, Soğuk, Kışın
Çığ: Kışın, Tehlikeli, Beyaz, Soğuk
Buzul: Soğuk, Beyaz, Kışın
Sis: Beyaz, Sessiz, Akşam
Dere: Su, Akar, Yeşil
Bataklık: Su, Tehlikeli, Yeşil
Kaplıca: Su, Sıcak, Yer altı
Yağmur: Su, Gökyüzünde, İlkbahar
Dolu: Gökyüzünde, Beyaz, Soğuk, Tehlikeli
Rüzgâr: Güçlü, Soğuk, Gökyüzünde
Hortum: Tehlikeli, Güçlü, Gökyüzünde
Kırağı: Beyaz, Soğuk, Kışın
Çimen: Yeşil, İlkbahar
Yosun: Yeşil, Su
Gül: Renkli, İlkbahar, Kokulu
Papatya: Beyaz, İlkbahar
Lavanta: Kokulu, Renkli, Yazın
Ayçiçeği: Yazın, Renkli, Gündüz
Çam ağacı: Yeşil, Yüksek, Kokulu, Kışın
Mantar: Yağmurla, Tehlikeli
Kaktüs: Yeşil, Sıcak, Tehlikeli
Yaprak: Yeşil, İlkbahar, Renkli
Kaya: Sert, Yüksek
Elmas: Sert, Yer altı, Değerli
Altın: Yer altı, Değerli
Kömür: Karanlık, Yer altı, Sert
İnci: Değerli, Su, Beyaz
Lav: Sıcak, Tehlikeli, Akar
Kutup: Soğuk, Beyaz, Uzak, Sessiz
Güneş tutulması: Gökyüzünde, Karanlık, Gündüz
Kuyruklu yıldız: Gökyüzünde, Uzak, Gece
Samanyolu: Gökyüzünde, Uzak, Gece, Geniş
Uçurum: Yüksek, Tehlikeli, Derin
Yayla: Yeşil, Yüksek, Yazın, Sessiz
Mercan: Su, Renkli, Derin
`},
{ad:"Mekanlar", emoji:"🏛️", renk:"#ff9e7a", kelimeler:`
Hastane: Sağlık, Bekleme yapılır, Kalabalık, Gece gündüz açık
Eczane: Sağlık, Gece gündüz açık, Sıra beklenir
Diş kliniği: Sağlık, Bekleme yapılır, Gürültülü
Okul: Çocuklarla dolu, Kalabalık, Gürültülü, Sabah gidilir
Kütüphane: Sessiz olunmalı, Sabah gidilir, Kitaplar
Ofis: Sabah gidilir, Kapalı alan, Bilgisayarlar
Havaalanı: Bilet alınır, Kalabalık, Sıra beklenir, Güvenlik, Tatilde
Otel: Tatilde, Uyunur, Para harcanır, Gece gündüz açık
Kamp alanı: Açık havada, Uyunur, Şehir dışında, Tatilde
Plaj: Açık havada, Tatilde, Su var, Yazın
Yüzme havuzu: Su var, Spor yapılır, Yazın
Hamam: Su var, Sıcak, Rahatlatır
Spor salonu: Spor yapılır, Kapalı alan, Gürültülü
Stadyum: Kalabalık, Gürültülü, Bilet alınır, Açık havada, Spor yapılır
Kayak merkezi: Şehir dışında, Tatilde, Kışın, Spor yapılır
Sinema: Bilet alınır, Karanlık, Sessiz olunmalı, Gece gidilir
Tiyatro: Bilet alınır, Sessiz olunmalı, Gece gidilir, Sahne var
Sirk: Bilet alınır, Çocuklarla dolu, Sahne var, Eğlence, Hayvanlar
Lunapark: Eğlence, Çocuklarla dolu, Bilet alınır, Gürültülü
Hayvanat bahçesi: Çocuklarla dolu, Açık havada, Bilet alınır, Hayvanlar
Müze: Bilet alınır, Sessiz olunmalı, Tarihî
Gece kulübü: Gece gidilir, Gürültülü, Eğlence, Karanlık
Düğün salonu: Gece gidilir, Gürültülü, Yemek yenir, Kalabalık, Eğlence
Restoran: Yemek yenir, Para harcanır, Gece gidilir
Kafe: Yemek yenir, Rahatlatır, Sohbet edilir
Berber: Para harcanır, Bekleme yapılır, Sohbet edilir
Süpermarket: Para harcanır, Sıra beklenir, Kalabalık
Semt pazarı: Açık havada, Kalabalık, Gürültülü, Para harcanır
Banka: Güvenlik, Sıra beklenir, Para harcanır
Benzin istasyonu: Gece gündüz açık, Para harcanır, Şehir dışında
Karakol: Güvenlik, Gece gündüz açık
Hapishane: Güvenlik, Kapalı alan, Uyunur
Metro istasyonu: Kalabalık, Yer altında, Gürültülü
Denizaltı: Kapalı alan, Su var, Yer altında, Karanlık
Çiftlik: Şehir dışında, Açık havada, Hayvanlar
Uzay istasyonu: Kapalı alan, Uyunur, Bilgisayarlar
Üniversite: Kalabalık, Kitaplar, Sabah gidilir, Bilgisayarlar
Kreş: Çocuklarla dolu, Gürültülü, Uyunur, Sabah gidilir
Fırın: Sabah gidilir, Sıra beklenir, Para harcanır
Pastane: Yemek yenir, Para harcanır, Sohbet edilir
AVM: Kapalı alan, Kalabalık, Para harcanır, Yemek yenir
Kitapçı: Kitaplar, Para harcanır, Sessiz olunmalı
Cami: Sessiz olunmalı, Tarihî, Kalabalık
Mezarlık: Sessiz olunmalı, Açık havada
Saray: Tarihî, Bilet alınır, Güvenlik
Kale: Tarihî, Açık havada
Piknik alanı: Açık havada, Yemek yenir, Şehir dışında
Park: Açık havada, Çocuklarla dolu, Rahatlatır
Akvaryum: Su var, Hayvanlar, Bilet alınır, Karanlık
Su kaydırağı parkı: Su var, Eğlence, Yazın, Çocuklarla dolu
Konser alanı: Sahne var, Kalabalık, Gürültülü, Bilet alınır
Bowling salonu: Eğlence, Kapalı alan, Spor yapılır
Halı saha: Spor yapılır, Açık havada, Gece gidilir
İnternet kafe: Bilgisayarlar, Eğlence, Karanlık, Para harcanır
Adliye: Güvenlik, Bekleme yapılır, Kalabalık
Sınır kapısı: Güvenlik, Sıra beklenir, Gece gündüz açık
Otogar: Bilet alınır, Kalabalık, Gece gündüz açık, Bekleme yapılır
Tren garı: Bilet alınır, Bekleme yapılır, Kalabalık, Tarihî
Nüfus müdürlüğü: Sıra beklenir, Bekleme yapılır, Bilgisayarlar
Postane: Sıra beklenir, Bekleme yapılır, Para harcanır
Otopark: Yer altında, Para harcanır, Karanlık, Kapalı alan
Asansör: Kapalı alan, Bekleme yapılır
Maden: Yer altında, Karanlık, Gürültülü
Fabrika: Gürültülü, Kapalı alan, Sabah gidilir
Şantiye: Gürültülü, Açık havada, Sabah gidilir
Kaplıca: Sıcak, Su var, Rahatlatır, Tatilde
Dağ evi: Şehir dışında, Uyunur, Kışın, Rahatlatır
Öğrenci yurdu: Uyunur, Kalabalık, Gürültülü
Perili ev: Karanlık, Eğlence, Bilet alınır
`},
{ad:"Ulaşım", emoji:"🚌", renk:"#4dd0e1", kelimeler:`
Otobüs: Tekerlekli, Toplu taşıma, Şehir içi, Büyük
Dolmuş: Tekerlekli, Şehir içi, Toplu taşıma, Motorlu
Metro: Raylı, Toplu taşıma, Şehir içi, Yer altında, Elektrikli
Tramvay: Raylı, Toplu taşıma, Şehir içi, Elektrikli
Hızlı tren: Raylı, Hızlı, Uzun yol, Elektrikli, Bilet alınır
Uçak: Havada, Hızlı, Uzun yol, Bilet alınır, Büyük
Helikopter: Havada, Acil durum, Pervaneli
Roket: Havada, Hızlı, Uzaya gider
Uzay mekiği: Havada, Uzaya gider, Büyük
Sıcak hava balonu: Havada, Yavaş, Turistik, Rüzgârla
Paraşüt: Havada, Rüzgârla, Tek kişilik
Teleferik: Havada, Turistik, Elektrikli, Yavaş
Vapur: Denizde, Toplu taşıma, Şehir içi, Yavaş
Yat: Denizde, Lüks, Turistik
Yelkenli: Denizde, Rüzgârla, Yavaş
Kano: Denizde, Yavaş, Kürekli, Tek kişilik
Gondol: Kürekli, Turistik, Romantik
Denizaltı: Denizde, Büyük, Pervaneli
Bisiklet: Tekerlekli, Pedallı, Tek kişilik
Tandem bisiklet: Tekerlekli, Pedallı, Romantik
Motosiklet: Tekerlekli, Motorlu, Hızlı, Tek kişilik
Elektrikli scooter: Tekerlekli, Elektrikli, Tek kişilik, Şehir içi
Kaykay: Tekerlekli, Tek kişilik, Yavaş
Taksi: Tekerlekli, Şehir içi, Sarı, Motorlu
Ambulans: Tekerlekli, Acil durum, Hızlı, Sirenli
İtfaiye aracı: Tekerlekli, Acil durum, Sirenli, Büyük
Polis arabası: Tekerlekli, Sirenli, Acil durum, Hızlı
Okul servisi: Tekerlekli, Sarı, Şehir içi
Traktör: Tekerlekli, Motorlu, Yavaş
Kamyon: Tekerlekli, Büyük, Uzun yol, Motorlu
Karavan: Tekerlekli, Uzun yol, Büyük
Limuzin: Tekerlekli, Lüks, Motorlu
Fayton: Tekerlekli, Turistik, Yavaş, Atlı
Kızak: Yavaş, Atlı, Tek kişilik
Metrobüs: Tekerlekli, Toplu taşıma, Şehir içi, Büyük
Tır: Tekerlekli, Büyük, Uzun yol, Motorlu
Şehirler arası otobüs: Tekerlekli, Uzun yol, Bilet alınır, Büyük
Yarış arabası: Tekerlekli, Hızlı, Motorlu, Tek kişilik
Klasik araba: Tekerlekli, Lüks, Motorlu
Arazi aracı: Tekerlekli, Motorlu, Arazide
ATV: Tekerlekli, Motorlu, Arazide, Tek kişilik
Elektrikli araba: Tekerlekli, Elektrikli, Şehir içi, Lüks
Çöp kamyonu: Tekerlekli, Büyük, Şehir içi
Vinç: Büyük, Şantiyede, Motorlu
Kepçe: Büyük, Şantiyede, Motorlu, Sarı
Forklift: Motorlu, Şantiyede, Tek kişilik
Tank: Askerî, Büyük, Arazide, Yavaş
Savaş uçağı: Askerî, Havada, Hızlı, Tek kişilik
Uçak gemisi: Askerî, Denizde, Büyük
Drone: Havada, Pervaneli, Elektrikli
Zeplin: Havada, Yavaş, Büyük, Pervaneli
Planör: Havada, Rüzgârla, Tek kişilik
Yolcu gemisi: Denizde, Büyük, Turistik, Bilet alınır, Lüks
Deniz otobüsü: Denizde, Toplu taşıma, Hızlı, Bilet alınır
Sürat teknesi: Denizde, Hızlı, Motorlu
Jet ski: Denizde, Hızlı, Motorlu, Tek kişilik
Sandal: Denizde, Kürekli, Yavaş
Balıkçı teknesi: Denizde, Motorlu, Yavaş
Sal: Denizde, Kürekli, Yavaş
Buharlı tren: Raylı, Turistik, Yavaş
Füniküler: Raylı, Şehir içi, Toplu taşıma, Elektrikli
Yük treni: Raylı, Uzun yol, Büyük
At arabası: Atlı, Tekerlekli, Yavaş
Golf arabası: Tekerlekli, Elektrikli, Yavaş
Deniz bisikleti: Denizde, Pedallı, Yavaş, Turistik
`},
{ad:"Film & Dizi", emoji:"🎬", renk:"#ff6b9d", kelimeler:`
Titanic: Film, Romantik, Dram, Gemide geçer
Harry Potter: Film, Fantastik, Büyü, Devam filmleri var, Gençler
Yüzüklerin Efendisi: Film, Fantastik, Büyü, Devam filmleri var, Savaş
Karlar Ülkesi: Film, Animasyon, Büyü, Müzikal
Star Wars: Film, Bilim kurgu, Uzayda geçer, Devam filmleri var, Savaş
Avatar: Film, Bilim kurgu, Uzayda geçer, Devam filmleri var
Yıldızlararası: Film, Bilim kurgu, Uzayda geçer, Dram
Matrix: Film, Bilim kurgu, Aksiyon, Devam filmleri var
Jurassic Park: Film, Bilim kurgu, Gerilim, Hayvanlar var
Örümcek Adam: Film, Süper kahraman, Gençler, Devam filmleri var
Batman: Film, Süper kahraman, Suç, Devam filmleri var
Joker: Film, Dram, Suç, Gerilim
Baba: Film, Mafya, Suç, Ödüllü
Aslan Kral: Film, Animasyon, Hayvanlar var, Müzikal
Buz Devri: Film, Animasyon, Hayvanlar var, Komedi, Devam filmleri var
Shrek: Film, Animasyon, Komedi, Fantastik
Karayip Korsanları: Film, Gemide geçer, Aksiyon, Devam filmleri var, Fantastik
Hızlı ve Öfkeli: Film, Aksiyon, Arabalar, Devam filmleri var
Arabalar: Film, Animasyon, Arabalar, Komedi
Squid Game: Dizi, Gerilim, Dram
Game of Thrones: Dizi, Fantastik, Savaş, Ödüllü
Breaking Bad: Dizi, Suç, Dram, Ödüllü
Peaky Blinders: Dizi, Suç, Mafya, Tarihî
La Casa de Papel: Dizi, Suç, Aksiyon, Gerilim
Stranger Things: Dizi, Bilim kurgu, Gençler, Gerilim
Wednesday: Dizi, Gençler, Fantastik, Komedi
Friends: Dizi, Komedi, Romantik
Kurtlar Vadisi: Türk yapımı, Dizi, Mafya, Aksiyon
Ezel: Türk yapımı, Dizi, Suç, Dram
Behzat Ç.: Türk yapımı, Dizi, Suç, Polisiye
Arka Sokaklar: Türk yapımı, Dizi, Polisiye, Aksiyon
Leyla ile Mecnun: Türk yapımı, Dizi, Komedi
Avrupa Yakası: Türk yapımı, Dizi, Komedi
Muhteşem Yüzyıl: Türk yapımı, Dizi, Tarihî, Romantik
Diriliş Ertuğrul: Türk yapımı, Dizi, Tarihî, Savaş
Hababam Sınıfı: Türk yapımı, Film, Komedi, Gençler
Recep İvedik: Türk yapımı, Film, Komedi, Devam filmleri var
G.O.R.A.: Türk yapımı, Film, Komedi, Uzayda geçer, Bilim kurgu
Vizontele: Türk yapımı, Film, Komedi, Dram
Eşkıya: Türk yapımı, Film, Suç, Dram
Esaretin Bedeli: Film, Dram, Suç
Dövüş Kulübü: Film, Gerilim, Suç
Ucuz Roman: Film, Suç, Mafya, Ödüllü
Başlangıç: Film, Bilim kurgu, Aksiyon, Ödüllü
Gladyatör: Film, Tarihî, Savaş, Ödüllü, Devam filmleri var
Cesur Yürek: Film, Tarihî, Savaş, Ödüllü
Forrest Gump: Film, Dram, Ödüllü, Romantik
Yeşil Yol: Film, Dram, Fantastik, Suç
Geleceğe Dönüş: Film, Bilim kurgu, Komedi, Devam filmleri var, Gençler
Terminatör: Film, Bilim kurgu, Aksiyon, Devam filmleri var
Rocky: Film, Dram, Ödüllü, Devam filmleri var
Evde Tek Başına: Film, Komedi, Devam filmleri var
Maske: Film, Komedi, Fantastik, Suç
Kayıp Balık Nemo: Film, Animasyon, Hayvanlar var, Komedi
Oyuncak Hikâyesi: Film, Animasyon, Komedi, Devam filmleri var
Ters Yüz: Film, Animasyon, Komedi, Ödüllü
Yenilmezler: Film, Süper kahraman, Aksiyon, Devam filmleri var
Demir Adam: Film, Süper kahraman, Aksiyon, Devam filmleri var
Testere: Film, Gerilim, Suç, Devam filmleri var
Parazit: Film, Dram, Ödüllü, Gerilim
Oppenheimer: Film, Tarihî, Dram, Ödüllü
Sherlock: Dizi, Polisiye, Suç, Gerilim
Black Mirror: Dizi, Bilim kurgu, Gerilim
Vikings: Dizi, Tarihî, Savaş
The Walking Dead: Dizi, Gerilim, Aksiyon
Prison Break: Dizi, Suç, Aksiyon, Gerilim
How I Met Your Mother: Dizi, Komedi, Romantik
Lost: Dizi, Gerilim, Dram
Dark: Dizi, Bilim kurgu, Gerilim
Aşk-ı Memnu: Türk yapımı, Dizi, Dram, Romantik
Çukur: Türk yapımı, Dizi, Mafya, Aksiyon
Gibi: Türk yapımı, Dizi, Komedi
Çocuklar Duymasın: Türk yapımı, Dizi, Komedi
Kuruluş Osman: Türk yapımı, Dizi, Tarihî, Savaş
Masumlar Apartmanı: Türk yapımı, Dizi, Dram, Romantik
Yedinci Koğuştaki Mucize: Türk yapımı, Film, Dram, Suç
Babam ve Oğlum: Türk yapımı, Film, Dram
Selvi Boylum Al Yazmalım: Türk yapımı, Film, Romantik, Dram
Neşeli Günler: Türk yapımı, Film, Komedi
Ayla: Türk yapımı, Film, Dram, Savaş
Fetih 1453: Türk yapımı, Film, Tarihî, Savaş
`},
{ad:"Bizden", emoji:"🧿", renk:"#5b8cff", kelimeler:`
Nazar boncuğu: Şans, Mavi, Gelenek
Kahve falı: Şans, Sohbet, Ev ziyareti
Hıdırellez: Gelenek, Baharda, Şans, Ateş
Nevruz: Baharda, Ateş, Gelenek
Mangal: Açık havada, Kalabalık, Ateş
Hamam: Tarihî, Gelenek, Sıcak
Kına gecesi: Düğünlerde, Gece, Gelenek, Eğlence
Halay: Dans, Düğünlerde, Kalabalık, Eğlence
Davul zurna: Müzik, Düğünlerde, Gürültülü
Asker uğurlaması: Kalabalık, Gelenek, Gürültülü
Zeybek: Dans, Gelenek
Semazen: Dans, Gelenek, Turistik
Mehter: Müzik, Tarihî, Gürültülü
Bağlama: Müzik, Telli, Türkü
Ud: Müzik, Telli
Bayram harçlığı: Bayramda, Çocuklar sever, Para
El öpmek: Bayramda, Gelenek, Ev ziyareti
Türk lokumu: Ev ziyareti, Bayramda, Tatlı
Kolonya: Ev ziyareti, Bayramda, Kokulu
Tavla: Oyun, Çayla, Kahvehanede
Okey: Oyun, Çayla, Kahvehanede
Çay bahçesi: Çayla, Açık havada, Sohbet
Kahvehane: Oyun, Sohbet, Çayla
Karagöz ve Hacivat: Masal, Tarihî, Komik
Nasreddin Hoca: Masal, Komik
Keloğlan: Masal, Çocuklar sever
Kapalıçarşı: İstanbul'da, Tarihî, Turistik, Alışveriş
Galata Kulesi: İstanbul'da, Tarihî, Turistik
Kız Kulesi: İstanbul'da, Turistik, Denizde
Vapurda simit: İstanbul'da, Denizde, Sokakta
Pamukkale: Turistik, Beyaz, Doğal
Ebru: El sanatı, Renkli
Kilim: El sanatı, Renkli, Evde
Çini: El sanatı, Mavi, Tarihî
Mahalle bakkalı: Sokakta, Alışveriş, Mahallede
Muhtar: Mahallede, Sohbet
Seyyar satıcı: Sokakta, Gürültülü, Mahallede
Kız isteme: Ev ziyareti, Gelenek, Düğünlerde
Takı töreni: Düğünlerde, Para, Kalabalık, Gelenek
Gelin arabası: Düğünlerde, Gürültülü, Sokakta
Sünnet düğünü: Gelenek, Kalabalık, Eğlence
Altın günü: Ev ziyareti, Para, Sohbet, Çayla
Ramazan davulcusu: Müzik, Gece, Gürültülü, Mahallede
İftar: Kalabalık, Gelenek, Ev ziyareti
Sahur: Gece, Gelenek, Evde
Bayram sabahı: Bayramda, Gelenek, Ev ziyareti
Semaver: Çayla, Tarihî, Sohbet, Açık havada
İnce belli bardak: Çayla, Sohbet, Evde
Dantel: El sanatı, Evde, Beyaz
Çeyiz sandığı: Evde, Gelenek, Düğünlerde
Bakırcılık: El sanatı, Gürültülü, Tarihî
Horon: Dans, Düğünlerde, Eğlence
Kolbastı: Dans, Düğünlerde, Eğlence
Roman havası: Dans, Müzik, Eğlence, Düğünlerde
Kemençe: Müzik, Telli, Türkü
Ney: Müzik, Tarihî
Dede Korkut: Masal, Tarihî
Köroğlu: Masal, Türkü, Tarihî
Ayasofya: İstanbul'da, Tarihî, Turistik
Boğaz Köprüsü: İstanbul'da, Denizde, Kalabalık
İstiklal Caddesi: İstanbul'da, Kalabalık, Alışveriş, Turistik
Efes: Tarihî, Turistik
Nemrut Dağı: Tarihî, Turistik, Doğal
Arkasından su dökmek: Gelenek, Şans, Sokakta
Kurşun dökmek: Şans, Gelenek, Evde
Misafir terliği: Ev ziyareti, Evde, Komik
Kapıcı: Mahallede, Sohbet
Sokak kedisi: Sokakta, Mahallede, Çocuklar sever
Mahalle maçı: Sokakta, Çocuklar sever, Mahallede, Oyun
Misket: Oyun, Sokakta, Çocuklar sever
Batak: Oyun, Kahvehanede, Çayla
Milli Piyango bileti: Şans, Para, Sokakta
`},
{ad:"Suç Dosyası", emoji:"🔎", renk:"#d8a24a", kelimeler:`
Parmak izi: Delil, Olay yerinde, Laboratuvarda
Ayak izi: Delil, Olay yerinde
Büyüteç: Dedektif kullanır, Küçük, Olay yerinde
Kelepçe: Polis taşır, Metal, Kilitli
Rozet: Polis taşır, Metal, Küçük
Telsiz: Polis taşır, Haberleşme, Gürültülü
Siren: Gürültülü, Olay yerinde
Kasa: Soygunda, Metal, Kilitli
Kar maskesi: Yüz gizler, Soygunda
Eldiven: Soygunda, Dedektif kullanır, Laboratuvarda
Peruk: Yüz gizler, Kılık değiştirme
Sahte bıyık: Yüz gizler, Kılık değiştirme, Küçük
Pardösü: Dedektif kullanır, Kılık değiştirme
Fötr şapka: Dedektif kullanır, Kılık değiştirme, Yüz gizler
Maymuncuk: Kilitli, Metal, Soygunda, Küçük
Alarm: Gürültülü, Soygunda
Güvenlik kamerası: Kayıt alır, Delil
Ses kaydı: Kayıt alır, Delil
Gizli kamera: Kayıt alır, Küçük, Dedektif kullanır, Gizli
DNA testi: Delil, Laboratuvarda
Şahit: Mahkemede, Olay yerinde, Konuşur
Sanık: Mahkemede, Konuşur, Şüpheli
Hâkim tokmağı: Mahkemede, Gürültülü
İtiraf: Konuşur, Sorguda, Mahkemede
Sorgu odası: Sorguda, Kilitli
Yalan makinesi: Sorguda, Kayıt alır
Robot resim: Şüpheli, Kâğıt üzerinde
Aranıyor ilanı: Şüpheli, Kâğıt üzerinde
Fidye notu: Kâğıt üzerinde, Delil, Kötü niyetli
Şifreli mektup: Kâğıt üzerinde, Gizli, Haberleşme
Hırsız: Şüpheli, Soygunda, Kötü niyetli
Casus: Gizli, Kılık değiştirme, Haberleşme
Dolandırıcı: Kötü niyetli, Kılık değiştirme, Konuşur
Sahte pasaport: Kâğıt üzerinde, Kılık değiştirme, Kötü niyetli
Polis köpeği: Olay yerinde, Gürültülü
Muhbir: Gizli, Konuşur, Sorguda
Sherlock Holmes: Romanlarda, Zeki
Hercule Poirot: Romanlarda, Zeki
Arsen Lüpen: Romanlarda, Soygunda, Kılık değiştirme, Zeki
`},
{ad:"Ünlüler", emoji:"🌟", renk:"#f29bbd", kelimeler:`
Tarkan: Türk, Şarkıcı, Popçu, Sahnede dans eder
Sezen Aksu: Türk, Şarkıcı, Popçu, Kadın, Besteci
Barış Manço: Türk, Şarkıcı, Rockçı, Televizyoncu, Besteci
Cem Karaca: Türk, Şarkıcı, Rockçı
Zeki Müren: Türk, Şarkıcı, Oyuncu, Besteci
Müslüm Gürses: Türk, Şarkıcı, Arabesk
İbrahim Tatlıses: Türk, Şarkıcı, Arabesk, Oyuncu, Televizyoncu
Orhan Gencebay: Türk, Şarkıcı, Arabesk, Oyuncu, Besteci
Ajda Pekkan: Türk, Şarkıcı, Popçu, Kadın
Hadise: Türk, Şarkıcı, Popçu, Kadın, Sahnede dans eder
Cem Yılmaz: Türk, Komedyen, Oyuncu, Yönetmen
Kemal Sunal: Türk, Oyuncu, Komedyen
Adile Naşit: Türk, Oyuncu, Kadın, Komedyen
Şener Şen: Türk, Oyuncu, Ödüllü, Komedyen
Haluk Bilginer: Türk, Oyuncu, Ödüllü
Kıvanç Tatlıtuğ: Türk, Oyuncu
Türkan Şoray: Türk, Oyuncu, Kadın, Ödüllü
Acun Ilıcalı: Türk, Televizyoncu, İş insanı
Beyazıt Öztürk: Türk, Televizyoncu, Komedyen
Orhan Pamuk: Türk, Yazar, Ödüllü
Aziz Sancar: Türk, Bilim insanı, Ödüllü
Naim Süleymanoğlu: Türk, Sporcu, Ödüllü, Rekortmen
Hidayet Türkoğlu: Türk, Sporcu
Michael Jackson: Amerikalı, Şarkıcı, Popçu, Sahnede dans eder
Elvis Presley: Amerikalı, Şarkıcı, Rockçı, Sahnede dans eder
Madonna: Amerikalı, Şarkıcı, Popçu, Kadın, Sahnede dans eder
Taylor Swift: Amerikalı, Şarkıcı, Popçu, Kadın, Besteci
Beyoncé: Amerikalı, Şarkıcı, Popçu, Kadın, Sahnede dans eder
Shakira: Şarkıcı, Popçu, Kadın, Sahnede dans eder
Rihanna: Şarkıcı, Popçu, Kadın, İş insanı
Freddie Mercury: İngiliz, Şarkıcı, Rockçı, Besteci
Charlie Chaplin: İngiliz, Komedyen, Oyuncu, Yönetmen
Rowan Atkinson: İngiliz, Komedyen, Oyuncu
Leonardo DiCaprio: Amerikalı, Oyuncu, Ödüllü
Angelina Jolie: Amerikalı, Oyuncu, Kadın, Ödüllü
Jackie Chan: Oyuncu, Komedyen, Dövüşçü
Bruce Lee: Oyuncu, Dövüşçü
Muhammed Ali: Amerikalı, Sporcu, Dövüşçü
Michael Jordan: Amerikalı, Sporcu, İş insanı
Usain Bolt: Sporcu, Ödüllü, Rekortmen
Albert Einstein: Bilim insanı, Ödüllü
Nikola Tesla: Bilim insanı, Mucit
Thomas Edison: Bilim insanı, Mucit, Amerikalı, İş insanı
Marie Curie: Bilim insanı, Kadın, Ödüllü
Steve Jobs: Amerikalı, İş insanı
William Shakespeare: İngiliz, Yazar
Van Gogh: Ressam, Avrupalı
Pablo Picasso: Ressam, Avrupalı
Leonardo da Vinci: Ressam, Bilim insanı, Mucit, Avrupalı
`},
{ad:"Müzik", emoji:"🎸", renk:"#8fb4ff", kelimeler:`
Gitar: Telli, Taşınabilir, Rock'ta çalınır
Elektro gitar: Telli, Rock'ta çalınır, Elektrikli, Gürültülü
Keman: Telli, Yaylı, Orkestrada
Çello: Telli, Yaylı, Orkestrada, Büyük
Kontrbas: Telli, Yaylı, Cazda çalınır, Büyük
Arp: Telli, Orkestrada, Büyük
Bağlama: Telli, Türküde çalınır, Taşınabilir
Ud: Telli, Geleneksel
Kanun: Telli, Geleneksel
Kemençe: Telli, Yaylı, Türküde çalınır
Piyano: Tuşlu, Büyük, Orkestrada, Cazda çalınır
Org: Tuşlu, Elektrikli, Düğünde
Akordeon: Tuşlu, Taşınabilir
Melodika: Tuşlu, Üflemeli, Okulda
Flüt: Üflemeli, Okulda, Orkestrada, Taşınabilir
Ney: Üflemeli, Geleneksel
Zurna: Üflemeli, Gürültülü, Düğünde
Klarnet: Üflemeli, Düğünde, Orkestrada, Cazda çalınır
Saksafon: Üflemeli, Cazda çalınır
Trompet: Üflemeli, Cazda çalınır, Orkestrada, Gürültülü
Tulum: Üflemeli, Türküde çalınır
Mızıka: Üflemeli, Taşınabilir, Küçük
Davul: Vurmalı, Düğünde, Gürültülü
Bateri: Vurmalı, Rock'ta çalınır, Gürültülü, Büyük
Darbuka: Vurmalı, Düğünde, Taşınabilir
Tef: Vurmalı, Taşınabilir, Küçük
Ksilofon: Vurmalı, Okulda
Mikrofon: Sahnede, Elektrikli, Taşınabilir
Hoparlör: Elektrikli, Gürültülü, Sahnede
Plak: Eski usul, Dinlenir
Kaset: Eski usul, Dinlenir, Küçük
Radyo: Eski usul, Dinlenir, Elektrikli
Konser: Sahnede, Kalabalık, Gürültülü
Koro: Sahnede, Kalabalık, Okulda
Karaoke: Sahnede, Elektrikli, Gürültülü
Opera: Sahnede, Orkestrada
Orkestra şefi: Sahnede, Orkestrada, Kalabalık
Ninni: Dinlenir, Geleneksel
İstiklal Marşı: Okulda, Kalabalık, Dinlenir
`},
{ad:"Teknoloji", emoji:"💻", renk:"#6fd0c4", kelimeler:`
Klavye: Bilgisayarda, Tuşlu
Yazıcı: Bilgisayarda, Ofiste
Ekran kartı: Bilgisayarda, Oyun için, Pahalı
Monitör: Bilgisayarda, Ekranlı
USB bellek: Küçük, Veri saklar, Bilgisayarda
Bulut depolama: Veri saklar, İnternet ister, Abonelikli
Modem: İnternet ister, Evde, Kablosuz
Bluetooth: Kablosuz, Telefonda
QR kod: Telefonda, Kamerayla
Şifre: Güvenlik, Telefonda
Yüz tanıma: Güvenlik, Kamerayla, Telefonda
Bilgisayar virüsü: Bilgisayarda, Güvenlik, İnternet ister
Hacker: Güvenlik, Bilgisayarda, İnternet ister
WhatsApp: Telefonda, Mesajlaşma, İnternet ister
Instagram: Sosyal medya, Telefonda, Kamerayla
TikTok: Sosyal medya, Telefonda, Videolu
YouTube: Videolu, İnternet ister, Sosyal medya
Netflix: Videolu, İnternet ister, Abonelikli
Spotify: Abonelikli, İnternet ister, Telefonda
Navigasyon: Telefonda, Arabada
Sesli asistan: Telefonda, Yapay zekâ
Sohbet robotu: Yapay zekâ, İnternet ister, Mesajlaşma
Robot süpürge: Evde, Yapay zekâ, Şarjlı
Akıllı saat: Takılır, Şarjlı, Ekranlı
Kablosuz kulaklık: Takılır, Şarjlı, Kablosuz, Küçük
Sanal gerçeklik gözlüğü: Takılır, Oyun için, Pahalı
PlayStation: Oyun için, Evde, Pahalı
Oyun kolu: Oyun için, Tuşlu, Kablosuz
Powerbank: Şarjlı, Küçük
E-kitap okuyucu: Ekranlı, Şarjlı
Selfie çubuğu: Telefonda, Kamerayla
Üç boyutlu yazıcı: Pahalı, Ofiste
Otonom araba: Yapay zekâ, Arabada, Pahalı
E-posta: Mesajlaşma, Ofiste, İnternet ister
Görüntülü görüşme: Videolu, Kamerayla, İnternet ister
Emoji: Mesajlaşma, Telefonda, Küçük
Excel: Ofiste, Bilgisayarda
`},
{ad:"Günlük Haller", emoji:"🥱", renk:"#c4d65a", kelimeler:`
Trafikte kalmak: Sinir bozucu, Arabada, Zaman kaybettirir, Sabahları
Elektrik kesintisi: Evde, Aniden olur, Sinir bozucu
Şarjın bitmesi: Telefonla ilgili, Aniden olur, Sinir bozucu
Alarmı ertelemek: Sabahları, Telefonla ilgili, Uykuyla ilgili
Misafir gelmesi: Evde, Kalabalık, Hazırlık ister
Taşınmak: Evde, Hazırlık ister, Yorucu
Temizlik yapmak: Evde, Yorucu, Haftada bir
Bulaşık yıkamak: Evde, Yorucu, Her gün, Suyla
Market alışverişi: Para gider, Haftada bir, Kalabalık
Kuyrukta beklemek: Zaman kaybettirir, Kalabalık, Sinir bozucu
Otobüsü kaçırmak: Sabahları, Sinir bozucu, Koşturur
İşe geç kalmak: Sabahları, Koşturur, İşte
Toplantı: İşte, Zaman kaybettirir, Kalabalık
Maaş günü: İşte, Mutlu eder, Ayda bir
Fatura ödemek: Para gider, Ayda bir
Zam istemek: İşte, Heyecanlı
İş görüşmesi: İşte, Heyecanlı, Hazırlık ister
Sınav: Okulda, Heyecanlı, Hazırlık ister
Kopya çekmek: Okulda, Heyecanlı, Gizli yapılır
Diş ağrısı: Can yakar, Aniden olur
Hıçkırık tutması: Aniden olur, Sesli
Horlamak: Uykuyla ilgili, Sesli, Gece
Rüya görmek: Gece, Uykuyla ilgili
Grip olmak: Can yakar, Kışın, Yorucu
Saç kestirmek: Ayda bir, Para gider
Duş almak: Her gün, Suyla, Evde
Diş fırçalamak: Her gün, Sabahları, Gece
Diyete başlamak: Pazartesi başlar, Yorucu
Spora başlamak: Pazartesi başlar, Yorucu, Para gider
Selfie çekmek: Telefonla ilgili, Mutlu eder
Yanlış kişiye mesaj atmak: Telefonla ilgili, Utandırır, Aniden olur
İsim unutmak: Utandırır, Aniden olur
Ayağın takılması: Utandırır, Can yakar, Aniden olur
Gülme krizi: Mutlu eder, Aniden olur, Sesli
Doğum günü: Mutlu eder, Kalabalık, Hazırlık ister
Sürpriz parti: Gizli yapılır, Mutlu eder, Kalabalık, Hazırlık ister
İlk buluşma: Heyecanlı, Hazırlık ister, Utandırır
Evlilik teklifi: Heyecanlı, Hazırlık ister, Gizli yapılır
Dedikodu: Gizli yapılır, İşte, Sesli
Kartopu oynamak: Kışın, Mutlu eder, Kalabalık
Yağmura yakalanmak: Suyla, Aniden olur, Koşturur
Anahtarı evde unutmak: Evde, Sinir bozucu, Sabahları
Park yeri aramak: Arabada, Sinir bozucu, Zaman kaybettirir
Lastik patlaması: Arabada, Aniden olur, Sesli
Kargo beklemek: Evde, Heyecanlı, Zaman kaybettirir
Dizi izlemek: Evde, Gece, Zaman kaybettirir
`}
];
