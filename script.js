const KITAB_DATA = [
  {
    id: 1,
    arabicTitle: "بَابُ الْكَلَامِ",
    title: "Bab Kalam & Pembagian Kalimat",
    sections: [
      {
        label: "Definisi Kalam",
        arabic: "الْكَلَامُ هُوَ اللَّفْظُ الْمُرَكَّبُ الْمُفِيدُ بِالْوَضْعِ.",
        translation: "Kalam adalah lafaz yang tersusun, berfaedah (memberi pemahaman sempurna), dan menggunakan peletakan bahasa Arab.",
        note: "Empat syarat kalam: (1) Lafaz (suara mengandung huruf hijaiyah), (2) Murakkab (tersusun minimal dua kata), (3) Mufid (pendengar paham tanpa menunggu kelanjutan), (4) Bil-wad'i (berbahasa Arab / disengaja)."
      },
      {
        label: "Pembagian Kata (Kalimat) & Tanda Isim",
        arabic: "وَأَقْسَامُهُ ثَلَاثَةٌ: اسْمٌ، وَفِعْلٌ، وَحَرْفٌ جَاءَ لِمَعْنًى. فَالِاسْمُ يُعْرَفُ بِالْخَفْضِ، وَالتَّنْوِينِ، وَدُخُولِ الْأَلِفِ وَاللَّامِ، وَحُرُوفِ الْخَفْضِ وَهِيَ: مِنْ، وَإِلَى، وَعَنْ، وَعَلَى، وَفِي، وَرُبَّ، وَالْبَاءُ، وَالْكَافُ، وَاللَّامُ، وَحُرُوفِ الْقَسَمِ وَهِيَ: الْوَاوُ، وَالْبَاءُ، وَالتَّاءُ.",
        translation: "Bagian-bagian kata ada tiga: Isim (kata benda), Fi'il (kata kerja), dan Huruf yang memiliki makna. Isim dikenali dengan: khafadh (kasrah/jer), tanwin, masuknya alif dan lam (ال), serta huruf-huruf khafadh yaitu: min, ila, 'an, 'ala, fi, rubba, ba', kaf, lam, dan huruf sumpah yaitu: wawu, ba', dan ta'.",
        note: "Cukup ditemukan salah satu dari tanda tersebut untuk memastikan sebuah kata adalah Isim."
      },
      {
        label: "Tanda Fi'il & Huruf",
        arabic: "وَالْفِعْلُ يُعْرَفُ بِقَدْ، وَالسِّينِ، وَسَوْفَ، وَتَاءِ التَّأْنِيثِ السَّاكِنَةِ. وَالْحَرْفُ مَا لَا يَصْلُحُ مَعَهُ دَلِيلُ الِاسْمِ وَلَا دَلِيلُ الْفِعْلِ.",
        translation: "Fi'il dikenali dengan: qad, sin, saufa, dan ta' ta'nits yang sukun. Adapun Huruf adalah kata yang tidak layak menerima tanda isim maupun tanda fi'il.",
        note: "Qad masuk pada fi'il madhi dan mudhari', sedangkan sin dan saufa khusus fi'il mudhari', dan ta' ta'nits sukun khusus fi'il madhi."
      }
    ]
  },
  {
    id: 2,
    arabicTitle: "بَابُ الْإِعْرَابِ",
    title: "Bab I'rab dan Pembagiannya",
    sections: [
      {
        label: "Pengertian I'rab",
        arabic: "الْإِعْرَابُ هُوَ تَغْيِيرُ أَوَاخِرِ الْكَلِمِ لِاخْتِلَافِ الْعَوَامِلِ الدَّاخِلَةِ عَلَيْهَا لَفْظًا أَوْ تَقْدِيرًا.",
        translation: "I'rab adalah perubahan akhir kata karena perbedaan amil (faktor) yang masuk kepadanya, baik perubahan secara lafaz (tampak) maupun taqdiri (diperkirakan).",
        note: "Lawannya I'rab adalah Bina' (tetapnya harakat akhir kata)."
      },
      {
        label: "Empat Macam I'rab",
        arabic: "وَأَقْسَامُهُ أَرْبَعَةٌ: رَفْعٌ، وَنَصْبٌ، وَخَفْضٌ، وَجَزْمٌ. فَلِلْأَسْمَاءِ مِنْ ذَلِكَ الرَّفْعُ، وَالنَّصْبُ، وَالْخَفْضُ، وَلَا جَزْمَ فِيهَا. وَلِلْأَفْعَالِ مِنْ ذَلِكَ الرَّفْعُ، وَالنَّصْبُ، وَالْجَزْمُ، وَلَا خَفْضَ فِيهَا.",
        translation: "Pembagian I'rab ada empat: Rafa', Nashab, Khafadh (Jer), dan Jazm. Untuk isim hanya Rafa', Nashab, dan Khafadh (tidak ada Jazm). Untuk fi'il hanya Rafa', Nashab, dan Jazm (tidak ada Khafadh).",
        note: "Rafa' dan Nashab dimiliki bersama oleh Isim dan Fi'il; Khafadh khusus Isim; Jazm khusus Fi'il."
      }
    ]
  },
  {
    id: 3,
    arabicTitle: "بَابُ مَعْرِفَةِ عَلَامَاتِ الْإِعْرَابِ",
    title: "Bab Tanda-Tanda I'rab",
    sections: [
      {
        label: "Tanda-Tanda Rafa'",
        arabic: "لِلرَّفْعِ أَرْبَعُ عَلَامَاتٍ: الضَّمَّةُ، وَالْوَاوُ، وَالْأَلِفُ، وَالنُّونُ. فَأَمَّا الضَّمَّةُ فَتَكُونُ عَلَامَةً لِلرَّفْعِ فِي أَرْبَعَةِ مَوَاضِعَ: فِي الِاسْمِ الْمُفْرَدِ، وَجَمْعِ التَّكْسِيرِ، وَجَمْعِ الْمُؤَنَّثِ السَّالِمِ، وَالْفِعْلِ الْمُضَارِعِ الَّذِي لَمْ يَتَّصِلْ بِآخِرِهِ شَيْءٌ.",
        translation: "Rafa' memiliki empat tanda: Dhammah, Wawu, Alif, dan Nun. Dhammah menjadi tanda rafa' pada empat tempat: Isim Mufrad, Jamak Taksir, Jamak Muannats Salim, dan Fi'il Mudhari' yang akhirnya tidak bersambung dengan sesuatu pun.",
        note: "Wawu menjadi tanda rafa' pada Jamak Mudzakkar Salim & Asmaul Khamsah; Alif pada Isim Tatsniyah; Nun pada Af'alul Khamsah."
      },
      {
        label: "Tanda-Tanda Nashab",
        arabic: "وَلِلنَّصْبِ خَمْسُ عَلَامَاتٍ: الْفَتْحَةُ، وَالْأَلِفُ، وَالْكَسْرَةُ، وَالْيَاءُ، وَحَذْفُ النُّونِ.",
        translation: "Nashab memiliki lima tanda: Fathah, Alif, Kasrah, Ya', dan Membuang Nun (Hadzfun Nun).",
        note: "Fathah (tanda asli), Alif (Asmaul Khamsah), Kasrah (Jamak Muannats Salim), Ya' (Tatsniyah & Jamak Mudzakkar Salim), Hadzfun Nun (Af'alul Khamsah)."
      },
      {
        label: "Tanda-Tanda Khafadh & Jazm",
        arabic: "وَلِلْخَفْضِ ثَلَاثُ عَلَامَاتٍ: الْكَسْرَةُ، وَالْيَاءُ، وَالْفَتْحَةُ. وَلِلْجَزْمِ عَلَامَتَانِ: السُّكُونُ، وَالْحَذْفُ.",
        translation: "Khafadh memiliki tiga tanda: Kasrah, Ya', dan Fathah (khusus Isim Ghairu Munsharif). Jazm memiliki dua tanda: Sukun dan Membuang (huruf illat atau nun).",
        note: "Sukun menjadi tanda jazm bagi fi'il mudhari' shahih akhir, sedangkan Hadzf bagi mu'tal akhir dan af'alul khamsah."
      }
    ]
  },
  {
    id: 4,
    arabicTitle: "فَصْلٌ: الْمُعْرَبَاتُ",
    title: "Pasal Ringkasan Kata-Kata Mu'rab",
    sections: [
      {
        label: "Mu'rab dengan Harakat vs Huruf",
        arabic: "الْمُعْرَبَاتُ قِسْمَانِ: قِسْمٌ يُعْرَبُ بِالْحَرَكَاتِ، وَقِسْمٌ يُعْرَبُ بِالْحُرُوفِ. فَالَّذِي يُعْرَبُ بِالْحَرَكَاتِ أَرْبَعَةُ أَنْوَاعٍ: الِاسْمُ الْمُفْرَدُ، وَجَمْعُ التَّكْسِيرِ، وَجَمْعُ الْمُؤَنَّثِ السَّالِمِ، وَالْفِعْلُ الْمُضَارِعُ الَّذِي لَمْ يَتَّصِلْ بِآخِرِهِ شَيْءٌ.",
        translation: "Kata-kata yang mu'rab terbagi dua: bagian yang di-i'rab dengan harakat dan bagian yang di-i'rab dengan huruf. Yang di-i'rab dengan harakat ada empat: Isim Mufrad, Jamak Taksir, Jamak Muannats Salim, dan Fi'il Mudhari' yang akhirnya tidak bersambung dengan sesuatu.",
        note: "Sedangkan yang di-i'rab dengan huruf ada empat: Isim Tatsniyah, Jamak Mudzakkar Salim, Asmaul Khamsah, dan Af'alul Khamsah."
      }
    ]
  },
  {
    id: 5,
    arabicTitle: "بَابُ الْأَفْعَالِ",
    title: "Bab Fi'il-Fi'il dan Hukumnya",
    sections: [
      {
        label: "Macam-Macam Fi'il",
        arabic: "الْأَفْعَالُ ثَلَاثَةٌ: مَاضٍ، وَمُضَارِعٌ، وَأَمْرٌ، نَحْوُ: ضَرَبَ، وَيَضْرِبُ، وَاضْرِبْ. فَالْمَاضِي مَفْتُوحُ الْآخِرِ أَبَدًا. وَالْأَمْرُ مَجْزُومٌ أَبَدًا. وَالْمُضَارِعُ مَا كَانَ فِي أَوَّلِهِ إِحْدَى الزَّوَائِدِ الْأَرْبَعِ الَّتِي يَجْمَعُهَا قَوْلُكَ (أَنَيْتُ) وَهُوَ مَرْفُوعٌ أَبَدًا حَتَّى يَدْخُلَ عَلَيْهِ نَاصِبٌ أَوْ جَازِمٌ.",
        translation: "Fi'il ada tiga: Madhi (lampau), Mudhari' (sedang/akan), dan Amr (perintah), contoh: dharaba, yadhribu, idhrib. Fi'il madhi difathahkan akhirnya selamanya. Fi'il amr dijazmkan selamanya. Fi'il mudhari' adalah fi'il yang diawali salah satu dari empat huruf tambahan (أ ن ي ت) dan selamanya dirafa'kan sampai kemasukan amil nashab atau jazm.",
        note: "Menurut ulama Kufah (mazhab Ibnu Ajurrum), fi'il amr hukumnya mu'rab majzum."
      },
      {
        label: "Amil-Amil Nawashib (Penashab Mudhari')",
        arabic: "فَالنَّوَاصِبُ عَشَرَةٌ، وَهِيَ: أَنْ، وَلَنْ، وَإِذَنْ، وَكَيْ، وَلَامُ كَيْ، وَلَامُ الْجُحُودِ، وَحَتَّى، وَالْجَوَابُ بِالْفَاءِ وَالْوَاوِ، وَأَوْ.",
        translation: "Amil-amil penashab ada sepuluh: an, lan, idzan, kai, lam kai, lam juhud, hatta, jawab dengan fa', jawab dengan wawu, dan aw.",
        note: "Keempat amil pertama menashabkan secara langsung, sedangkan enam sisanya menashabkan dengan 'an' yang disimpan."
      },
      {
        label: "Amil-Amil Jawazim (Penjazm Mudhari')",
        arabic: "وَالْجَوَازِمُ ثَمَانِيَةَ عَشَرَ، وَهِيَ: لَمْ، وَلَمَّا، وَأَلَمْ، وَأَلَمَّا، وَلَامُ الْأَمْرِ وَالدُّعَاءِ، وَ(لَا) فِي النَّهْيِ وَالدُّعَاءِ، وَإِنْ، وَمَا، وَمَنْ، وَمَهْمَا، وَإِذْمَا، وَأَيٌّ، وَمَتَى، وَأَيَّانَ، وَأَيْنَ، وَأَنَّى، وَحَيْثُمَا، وَكَيْفَمَا، وَإِذًا فِي الشِّعْرِ خَاصَّةً.",
        translation: "Amil-amil penjazm ada delapan belas: lam, lamma, alam, alamma, lam amr/doa, la nahyi/doa (keenamnya menjazmkan satu fi'il), serta in, ma, man, mahma, idzma, ayyun, mata, ayyana, aina, anna, haitsuma, kaifama, dan idzan khusus dalam syair (menjazmkan dua fi'il: syarat dan jawab).",
        note: "Dua belas perangkat syarat menjazmkan fi'il syarat sekaligus fi'il jawab syarat."
      }
    ]
  },
  {
    id: 6,
    arabicTitle: "بَابُ مَرْفُوعَاتِ الْأَسْمَاءِ",
    title: "Bab Isim-Isim yang Dirafa'kan",
    sections: [
      {
        label: "Daftar Tujuh Marfu'atul Asma",
        arabic: "الْمَرْفُوعَاتُ سَبْعَةٌ، وَهِيَ: الْفَاعِلُ، وَالْمَفْعُولُ الَّذِي لَمْ يُسَمَّ فَاعِلُهُ، وَالْمُبْتَدَأُ، وَخَبَرُهُ، وَاسْمُ كَانَ وَأَخَوَاتِهَا، وَخَبَرُ إِنَّ وَأَخَوَاتِهَا، وَالتَّابِعُ لِلْمَرْفُوعِ، وَهُوَ أَرْبَعَةُ أَشْيَاءَ: النَّعْتُ، وَالْعَطْفُ، وَالتَّوْكِيدُ، وَالْبَدَلُ.",
        translation: "Isim-isim yang dirafa'kan ada tujuh: Fa'il, Naibul Fa'il (maf'ul yang tidak disebut fa'ilnya), Mubtada', Khabarnya, Isim Kana dan saudarinya, Khabar Inna dan saudarinya, serta Tabi' (pengikut) bagi isim rafa' yang ada empat: Na'at, 'Athaf, Taukid, dan Badal.",
        note: "Bab-bab berikutnya akan merinci ketujuh kedudukan rafa' ini satu per satu."
      }
    ]
  },
  {
    id: 7,
    arabicTitle: "بَابُ الْفَاعِلِ",
    title: "Bab Fa'il (Subjek Pelaku)",
    sections: [
      {
        label: "Definisi & Jenis Fa'il",
        arabic: "الْفَاعِلُ هُوَ الِاسْمُ الْمَرْفُوعُ الْمَذْكُورُ قَبْلَهُ فِعْلُهُ. وَهُوَ عَلَى قِسْمَيْنِ: ظَاهِرٌ، وَمُضْمَرٌ. فَالظَّاهِرُ نَحْوُ قَوْلِكَ: قَامَ زَيْدٌ، وَيَقُومُ زَيْدٌ.",
        translation: "Fa'il adalah isim yang dirafa'kan yang disebut fi'ilnya sebelum isim tersebut. Fa'il terbagi dua: Zhahir (tampak) dan Mudhmar (kata ganti/dhamir). Contoh zhahir: Qama Zaidun (Zaid telah berdiri).",
        note: "Fa'il dhamir terbagi menjadi 12 bentuk, mulai dari mutakallim (dharabtu, dharabna), mukhathab, hingga ghaib."
      }
    ]
  },
  {
    id: 8,
    arabicTitle: "بَابُ الْمَفْعُولِ الَّذِي لَمْ يُسَمَّ فَاعِلُهُ",
    title: "Bab Naibul Fa'il (Pengganti Fa'il)",
    sections: [
      {
        label: "Definisi & Perubahan Bentuk Fi'il",
        arabic: "وَهُوَ الِاسْمُ الْمَرْفُوعُ الَّذِي لَمْ يُذْكَرْ مَعَهُ فَاعِلُهُ. فَإِنْ كَانَ الْفِعْلُ مَاضِيًا ضُمَّ أَوَّلُهُ وَكُسِرَ مَا قَبْلَ آخِرِهِ، وَإِنْ كَانَ مُضَارِعًا ضُمَّ أَوَّلُهُ وَفُتِحَ مَا قَبْلَ آخِرِهِ.",
        translation: "Naibul Fa'il adalah isim yang dirafa'kan yang tidak disebutkan bersamanya fa'ilnya. Jika fi'ilnya madhi, didhammahkan huruf pertamanya dan dikasrahkan huruf sebelum akhirnya (contoh: ضُرِبَ). Jika mudhari', didhammahkan huruf pertamanya dan difathahkan huruf sebelum akhirnya (contoh: يُضْرَبُ).",
        note: "Dalam bahasa Indonesia setara dengan kalimat pasif (di-/ter-)."
      }
    ]
  },
  {
    id: 9,
    arabicTitle: "بَابُ الْمُبْتَدَإِ وَالْخَبَرِ",
    title: "Bab Mubtada' dan Khabar",
    sections: [
      {
        label: "Definisi Mubtada' & Khabar",
        arabic: "الْمُبْتَدَأُ هُوَ الِاسْمُ الْمَرْفُوعُ الْعَارِي عَنِ الْعَوَامِلِ اللَّفْظِيَّةِ. وَالْخَبَرُ هُوَ الِاسْمُ الْمَرْفُوعُ الْمُسْنَدُ إِلَيْهِ، نَحْوُ قَوْلِكَ: زَيْدٌ قَائِمٌ، وَالزَّيْدَانِ قَائِمَانِ، وَالزَّيْدُونَ قَائِمُونَ.",
        translation: "Mubtada' adalah isim yang dirafa'kan yang sunyi (terbebas) dari amil-amil lafzhi. Khabar adalah isim yang dirafa'kan yang disandarkan kepada mubtada', contoh: Zaidun qa'imun (Zaid itu berdiri).",
        note: "Khabar terbagi dua: Mufrad (bukan jumlah) dan Ghairu Mufrad (Jumlah Ismiyah, Jumlah Fi'liyah, Jar Majrur, dan Zharaf)."
      }
    ]
  },
  {
    id: 10,
    arabicTitle: "بَابُ الْعَوَامِلِ الدَّاخِلَةِ عَلَى الْمُبْتَدَإِ وَالْخَبَرِ",
    title: "Bab Amil Nawasikh (Kana, Inna, Zhanna)",
    sections: [
      {
        label: "Kana dan Saudarinya",
        arabic: "وَهِيَ ثَلَاثَةُ أَشْيَاءَ: كَانَ وَأَخَوَاتُهَا، وَإِنَّ وَأَخَوَاتُهَا، وَظَنَنْتُ وَأَخَوَاتُهَا. فَأَمَّا كَانَ وَأَخَوَاتُهَا فَإِنَّهَا تَرْفَعُ الِاسْمَ، وَتَنْصِبُ الْخَبَرَ، وَهِيَ: كَانَ، وَأَمْسَى، وَأَصْبَحَ، وَأَضْحَى، وَظَلَّ، وَبَاتَ، وَصَارَ، وَلَيْسَ، وَمَا زَالَ، وَمَا انْفَكَّ، وَمَا فَتِئَ، وَمَا بَرِحَ، وَمَا دَامَ.",
        translation: "Amil yang masuk pada mubtada' dan khabar ada tiga: Kana dan saudarinya, Inna dan saudarinya, serta Zhanantu dan saudarinya. Kana dan saudarinya merafa'kan isim dan menashabkan khabar.",
        note: "Contoh: كَانَ زَيْدٌ قَائِمًا (Zaid dahulu berdiri)."
      },
      {
        label: "Inna & Zhanantu Beserta Saudarinya",
        arabic: "وَأَمَّا إِنَّ وَأَخَوَاتُهَا فَإِنَّهَا تَنْصِبُ الِاسْمَ وَتَرْفَعُ الْخَبَرَ، وَهِيَ: إِنَّ، وَأَنَّ، وَلَكِنَّ، وَكَأَنَّ، وَلَيْتَ، وَلَعَلَّ. وَأَمَّا ظَنَنْتُ وَأَخَوَاتُهَا فَإِنَّهَا تَنْصِبُ الْمُبْتَدَأَ وَالْخَبَرَ عَلَى أَنَّهُمَا مَفْعُولَانِ لَهَا.",
        translation: "Inna dan saudarinya menashabkan isim dan merafa'kan khabar (inna, anna, lakinna, ka'anna, laita, la'alla). Sedangkan Zhanantu dan saudarinya menashabkan keduanya sebagai dua maf'ul.",
        note: "Contoh Inna: إِنَّ زَيْدًا قَائِمٌ. Contoh Zhanantu: ظَنَنْتُ زَيْدًا قَائِمًا."
      }
    ]
  },
  {
    id: 11,
    arabicTitle: "بَابُ النَّعْتِ",
    title: "Bab Na'at (Kata Sifat)",
    sections: [
      {
        label: "Hukum Na'at & Ma'rifah-Nakirah",
        arabic: "النَّعْتُ تَابِعٌ لِلْمَنْعُوتِ فِي رَفْعِهِ، وَنَصْبِهِ، وَخَفْضِهِ، وَتَعْرِيفِهِ، وَتَنْكِيرِهِ، تَقُولُ: قَامَ زَيْدٌ الْعَاقِلُ، وَرَأَيْتُ زَيْدًا الْعَاقِلَ، وَمَرَرْتُ بِزَيْدٍ الْعَاقِلِ.",
        translation: "Na'at mengikuti man'ut (yang disifati) dalam rafa', nashab, khafadh, ma'rifah, dan nakirahnya. Contoh: Qama Zaidun al-'aqilu (Telah berdiri Zaid yang berakal).",
        note: "Isim Ma'rifah ada 5: Dhamir, Isim Alam (nama), Isim Mubham (isyarah/maushul), Isim ber-Alif Lam, dan Isim yang di-idhafahkan kepada salah satu dari keempatnya."
      }
    ]
  },
  {
    id: 12,
    arabicTitle: "بَابُ الْعَطْفِ",
    title: "Bab 'Athaf (Kata Sambung)",
    sections: [
      {
        label: "Sepuluh Huruf 'Athaf",
        arabic: "وَحُرُوفُ الْعَطْفِ عَشَرَةٌ، وَهِيَ: الْوَاوُ، وَالْفَاءُ، وَثُمَّ، وَأَوْ، وَأَمْ، وَإِمَّا، وَبَلْ، وَلَا، وَلَكِنْ، وَحَتَّى فِي بَعْضِ الْمَوَاضِعِ. فَإِنْ عُطِفَتْ عَلَى مَرْفُوعٍ رُفِعَتْ، أَوْ عَلَى مَنْصُوبٍ نُصِبَتْ، أَوْ عَلَى مَخْفُوضٍ خُفِضَتْ، أَوْ عَلَى مَجْزُومٍ جُزِمَتْ.",
        translation: "Huruf 'athaf ada sepuluh: wawu, fa', tsumma, aw, am, imma, bal, la, lakin, dan hatta pada sebagian tempat. Jika di-'athafkan kepada yang rafa' maka dirafa'kan, dan seterusnya mengikuti i'rab ma'thuf 'alaih.",
        note: "Contoh: قَامَ زَيْدٌ وَعَمْرٌو (Zaid dan Amr telah berdiri)."
      }
    ]
  },
  {
    id: 13,
    arabicTitle: "بَابُ التَّوْكِيدِ",
    title: "Bab Taukid (Penegasan)",
    sections: [
      {
        label: "Lafaz-Lafaz Taukid Ma'nawi",
        arabic: "التَّوْكِيدُ تَابِعٌ لِلْمُؤَكَّدِ فِي رَفْعِهِ، وَنَصْبِهِ، وَخَفْضِهِ، وَتَعْرِيفِهِ. وَيَكُونُ بِأَلْفَاظٍ مَعْلُومَةٍ، وَهِيَ: النَّفْسُ، وَالْعَيْنُ، وَكُلٌّ، وَأَجْمَعُ، وَتَوَابِعُ أَجْمَعَ وَهِيَ: أَكْتَعُ، وَأَبْتَعُ، وَأَبْصَعُ، تَقُولُ: قَامَ زَيْدٌ نَفْسُهُ، وَرَأَيْتُ الْقَوْمَ كُلَّهُمْ.",
        translation: "Taukid mengikuti kata yang ditegaskan dalam rafa', nashab, khafadh, dan ma'rifahnya. Menggunakan lafaz-lafaz tertentu: an-nafs, al-'ain, kullun, ajma'u, serta pengikut ajma'u (akta'u, abta'u, absha'u). Contoh: Qama Zaidun nafsuhu (Zaid sendiri telah berdiri).",
        note: "Lafaz taukid ma'nawi wajib bersambung dengan dhamir yang kembali kepada mu'akkad."
      }
    ]
  },
  {
    id: 14,
    arabicTitle: "بَابُ الْبَدَلِ",
    title: "Bab Badal (Pengganti)",
    sections: [
      {
        label: "Empat Macam Badal",
        arabic: "إِذَا أُبْدِلَ اسْمٌ مِنِ اسْمٍ أَوْ فِعْلٌ مِنْ فِعْلٍ تَبِعَهُ فِي جَمِيعِ إِعْرَابِهِ. وَهُوَ أَرْبَعَةُ أَقْسَامٍ: بَدَلُ الشَّيْءِ مِنَ الشَّيْءِ، وَبَدَلُ الْبَعْضِ مِنَ الْكُلِّ، وَبَدَلُ الِاشْتِمَالِ، وَبَدَلُ الْغَلَطِ، نَحْوُ قَوْلِكَ: قَامَ زَيْدٌ أَخُوكَ، وَأَكَلْتُ الرَّغِيفَ ثُلُثَهُ، وَنَفَعَنِي زَيْدٌ عِلْمُهُ، وَرَأَيْتُ زَيْدًا الْفَرَسَ.",
        translation: "Apabila suatu isim dijadikan badal dari isim lain atau fi'il dari fi'il lain, maka ia mengikuti seluruh i'rabnya. Badal ada empat: Badal Syai' min Syai' (sama makna), Badal Ba'dh min Kull (sebagian dari keseluruhan), Badal Isytimal (kandungan sifat/ilmu), dan Badal Ghalath (ralat salah ucap).",
        note: "Badal adalah inti tujuan pembicaraan setelah kata yang digantikan."
      }
    ]
  },
  {
    id: 15,
    arabicTitle: "بَابُ مَنْصُوبَاتِ الْأَسْمَاءِ",
    title: "Bab Isim-Isim yang Dinashabkan",
    sections: [
      {
        label: "Daftar Lima Belas Manshubatul Asma",
        arabic: "الْمَنْصُوبَاتُ خَمْسَةَ عَشَرَ، وَهِيَ: الْمَفْعُولُ بِهِ، وَالْمَصْدَرُ، وَظَرْفُ الزَّمَانِ، وَظَرْفُ الْمَكَانِ، وَالْحَالُ، وَالتَّمْيِيزُ، وَالْمُسْتَثْنَى، وَاسْمُ لَا، وَالْمُنَادَى، وَالْمَفْعُولُ مِنْ أَجْلِهِ، وَالْمَفْعُولُ مَعَهُ، وَخَبَرُ كَانَ وَأَخَوَاتِهَا، وَاسْمُ إِنَّ وَأَخَوَاتِهَا، وَالتَّابِعُ لِلْمَنْصُوبِ.",
        translation: "Isim-isim yang dinashabkan ada lima belas: Maf'ul Bih, Mashdar (Maf'ul Muthlaq), Zharaf Zaman, Zharaf Makan, Hal, Tamyiz, Mustatsna, Isim La, Munada, Maf'ul min Ajlih, Maf'ul Ma'ah, Khabar Kana, Isim Inna, serta Tabi' bagi isim nashab.",
        note: "Sebagian besar manshubat ini merupakan pelengkap (fudhlah) dalam struktur kalimat."
      }
    ]
  },
  {
    id: 16,
    arabicTitle: "بَابُ الْمَفْعُولِ بِهِ",
    title: "Bab Maf'ul Bih (Objek Penderita)",
    sections: [
      {
        label: "Definisi & Pembagian Maf'ul Bih",
        arabic: "وَهُوَ الِاسْمُ الْمَنْصُوبُ الَّذِي يَقَعُ بِهِ الْفِعْلُ، نَحْوُ: ضَرَبْتُ زَيْدًا، وَرَكِبْتُ الْفَرَسَ. وَهُوَ قِسْمَانِ: ظَاهِرٌ، وَمُضْمَرٌ. وَالْمُضْمَرُ قِسْمَانِ: مُتَّصِلٌ، وَمُنْفَصِلٌ.",
        translation: "Maf'ul bih adalah isim yang dinashabkan yang dikenai pekerjaan (objek), contoh: Dharabtu Zaidan (Aku memukul Zaid). Ia terbagi dua: Zhahir dan Mudhmar. Mudhmar terbagi dua: Muttashil (bersambung, seperti ضَرَبَنِي) dan Munfashil (terpisah, seperti إِيَّايَ).",
        note: "Maf'ul bih hanya ada pada fi'il muta'addi (kata kerja transitif)."
      }
    ]
  },
  {
    id: 17,
    arabicTitle: "بَابُ الْمَصْدَرِ",
    title: "Bab Mashdar (Maf'ul Muthlaq)",
    sections: [
      {
        label: "Mashdar Lafzhi & Ma'nawi",
        arabic: "الْمَصْدَرُ هُوَ الِاسْمُ الْمَنْصُوبُ الَّذِي يَجِيءُ ثَالِثًا فِي تَصْرِيفِ الْفِعْلِ، نَحْوُ: ضَرَبَ يَضْرِبُ ضَرْبًا. وَهُوَ قِسْمَانِ: لَفْظِيٌّ وَمَعْنَوِيٌّ؛ فَإِنْ وَافَقَ لَفْظُهُ لَفْظَ فِعْلِهِ فَهُوَ لَفْظِيٌّ، نَحْوُ: قَتَلْتُهُ قَتْلًا، وَإِنْ وَافَقَ مَعْنَى فِعْلِهِ دُونَ لَفْظِهِ فَهُوَ مَعْنَوِيٌّ، نَحْوُ: جَلَسْتُ قُعُودًا.",
        translation: "Mashdar adalah isim yang dinashabkan yang menempati urutan ketiga dalam tashrif fi'il (dharaba - yadhribu - dharban). Terbagi dua: Lafzhi (lafaznya sama dengan fi'ilnya) dan Ma'nawi (maknanya sama tetapi lafaznya berbeda, seperti jalastu qu'udan).",
        note: "Berfungsi untuk menguatkan makna fi'il, menjelaskan macamnya, atau menjelaskan bilangannya."
      }
    ]
  },
  {
    id: 18,
    arabicTitle: "بَابُ ظَرْفِ الزَّمَانِ وَظَرْفِ الْمَكَانِ",
    title: "Bab Zharaf Zaman & Zharaf Makan",
    sections: [
      {
        label: "Keterangan Waktu & Tempat (Maf'ul Fih)",
        arabic: "ظَرْفُ الزَّمَانِ هُوَ اسْمُ الزَّمَانِ الْمَنْصُوبُ بِتَقْدِيرِ (فِي)، نَحْوُ: الْيَوْمَ، وَاللَّيْلَةَ، وَغَدْوَةً، وَبُكْرَةً، وَسَحَرًا، وَغَدًا، وَعَتَمَةً، وَصَبَاحًا، وَمَسَاءً، وَأَبَدًا، وَأَمَدًا، وَحِينًا. وَظَرْفُ الْمَكَانِ هُوَ اسْمُ الْمَكَانِ الْمَنْصُوبُ بِتَقْدِيرِ (فِي)، نَحْوُ: أَمَامَ، وَخَلْفَ، وَقُدَّامَ، وَوَرَاءَ، وَفَوْقَ، وَتَحْتَ، وَعِنْدَ، وَمَعَ، وَإِزَاءَ، وَحِذَاءَ، وَتِلْقَاءَ، وَهُنَا، وَثَمَّ.",
        translation: "Zharaf zaman adalah isim waktu yang dinashabkan dengan memperkirakan makna 'fi' (pada), seperti al-yauma (pada hari ini), ghadan (besok). Zharaf makan adalah isim tempat yang dinashabkan dengan memperkirakan makna 'fi' (di), seperti amama (di depan), khalfa (di belakang), fauqa (di atas), tahta (di bawah).",
        note: "Syarat dinashabkannya zharaf adalah mengandung makna 'fi' (di/pada)."
      }
    ]
  },
  {
    id: 19,
    arabicTitle: "بَابُ الْحَالِ",
    title: "Bab Hal (Keterangan Kondisi)",
    sections: [
      {
        label: "Definisi & Syarat-Syarat Hal",
        arabic: "الْحَالُ هُوَ الِاسْمُ الْمَنْصُوبُ الْمُفَسِّرُ لِمَا انْبَهَمَ مِنَ الْهَيْئَاتِ، نَحْوُ قَوْلِكَ: جَاءَ زَيْدٌ رَاكِبًا، وَرَكِبْتُ الْفَرَسَ مُسْرَجًا. وَلَا يَكُونُ الْحَالُ إِلَّا نَكِرَةً، وَلَا يَكُونُ إِلَّا بَعْدَ تَمَامِ الْكَلَامِ، وَلَا يَكُونُ صَاحِبُهَا إِلَّا مَعْرِفَةً.",
        translation: "Hal adalah isim yang dinashabkan yang menjelaskan keadaan yang masih samar, contoh: Ja'a Zaidun rakiban (Zaid datang dalam keadaan berkendara). Hal harus berbentuk nakirah, terletak setelah kalam sempurna, dan shahibul hal-nya harus ma'rifah.",
        note: "Hal menjawab pertanyaan 'bagaimana keadaan pelaku atau objek saat kejadian berlangsung?'."
      }
    ]
  },
  {
    id: 20,
    arabicTitle: "بَابُ التَّمْيِيزِ",
    title: "Bab Tamyiz (Pembeda / Penjelas Zat)",
    sections: [
      {
        label: "Definisi & Syarat Tamyiz",
        arabic: "التَّمْيِيزُ هُوَ الِاسْمُ الْمَنْصُوبُ الْمُفَسِّرُ لِمَا انْبَهَمَ مِنَ الذَّوَاتِ، نَحْوُ قَوْلِكَ: تَصَبَّبَ زَيْدٌ عَرَقًا، وَتَفَقَّأَ بَكْرٌ شَحْمًا، وَطَابَ مُحَمَّدٌ نَفْسًا، وَاشْتَرَيْتُ عِشْرِينَ غُلَامًا، وَمَلَكْتُ تِسْعِينَ نَعْجَةً، وَزَيْدٌ أَكْرَمُ مِنْكَ أَبًا. وَلَا يَكُونُ إِلَّا نَكِرَةً، وَلَا يَكُونُ إِلَّا بَعْدَ تَمَامِ الْكَلَامِ.",
        translation: "Tamyiz adalah isim yang dinashabkan yang menjelaskan zat/benda atau nisbah yang masih samar, contoh: Isytaraitu 'isyrina ghulaman (Aku membeli dua puluh budak). Tamyiz harus nakirah dan setelah kalam sempurna.",
        note: "Tamyiz sering muncul setelah bilangan (11–99), takaran, timbangan, dan isim tafdhil."
      }
    ]
  },
  {
    id: 21,
    arabicTitle: "بَابُ الِاسْتِثْنَاءِ",
    title: "Bab Istitsna' (Pengecualian)",
    sections: [
      {
        label: "Huruf Istitsna' & Hukum Mustatsna dengan Illa",
        arabic: "وَحُرُوفُ الِاسْتِثْنَاءِ ثَمَانِيَةٌ، وَهِيَ: إِلَّا، وَغَيْرُ، وَسِوَى، وَسُوًى، وَسَوَاءٌ، وَخَلَا، وَعَدَا، وَحَاشَا. فَالْمُسْتَثْنَى بِـ (إِلَّا) يُنْصَبُ إِذَا كَانَ الْكَلَامُ تَامًّا مُوجَبًا، نَحْوُ: قَامَ الْقَوْمُ إِلَّا زَيْدًا. وَإِنْ كَانَ الْكَلَامُ مَنْفِيًّا تَامًّا جَازَ فِيهِ الْبَدَلُ وَالنَّصْبُ عَلَى الِاسْتِثْنَاءِ. وَإِنْ كَانَ الْكَلَامُ نَاقِصًا كَانَ عَلَى حَسَبِ الْعَوَامِلِ.",
        translation: "Perangkat istitsna' ada delapan: illa, ghairu, siwa, suwa, sawa'un, khala, 'ada, dan hasya. Mustatsna dengan 'illa' wajib nashab jika kalamnya tam mujab (sempurna dan positif). Jika tam manfi (negatif), boleh badal atau nashab. Jika naqish (kurang), di-i'rab sesuai amil sebelumnya.",
        note: "Mustatsna dengan ghairu dan siwa selalu dijarkan (mudhaf ilaih), sedangkan i'rab istitsna' berpindah ke kata ghairu/siwa itu sendiri."
      }
    ]
  },
  {
    id: 22,
    arabicTitle: "بَابُ لَا (النَّافِيَةِ لِلْجِنْسِ)",
    title: "Bab La Nafiyah Lil Jinsi",
    sections: [
      {
        label: "Amal La Peniada Jenis",
        arabic: "اعْلَمْ أَنَّ (لَا) تَنْصِبُ النَّكِرَاتِ بِغَيْرِ تَنْوِينٍ إِذَا بَاشَرَتِ النَّكِرَةَ وَلَمْ تَتَكَرَّرْ (لَا)، نَحْوُ: لَا رَجُلَ فِي الدَّارِ. فَإِنْ لَمْ تُبَاشِرْهَا وَجَبَ الرَّفْعُ وَوَجَبَ تَكْرَارُ (لَا)، نَحْوُ: لَا فِي الدَّارِ رَجُلٌ وَلَا امْرَأَةٌ.",
        translation: "Ketahuilah bahwa 'La' menashabkan isim-isim nakirah tanpa tanwin apabila bersambung langsung dengan isim nakirah dan 'La' tidak diulang, contoh: La rajula fid-dari (Tidak ada satu pun laki-laki di dalam rumah). Jika tidak bersambung langsung, wajib rafa' dan wajib mengulang 'La'.",
        note: "Beramal seperti Inna (menashabkan isim dan merafa'kan khabar)."
      }
    ]
  },
  {
    id: 23,
    arabicTitle: "بَابُ الْمُنَادَى وَالْمَفْعُولِ مِنْ أَجْلِهِ وَمَعَهُ",
    title: "Bab Munada, Maf'ul li Ajlih & Maf'ul Ma'ah",
    sections: [
      {
        label: "Lima Jenis Munada (Kata Panggilan)",
        arabic: "الْمُنَادَى خَمْسَةُ أَنْوَاعٍ: الْمُفْرَدُ الْعَلَمُ، وَالنَّكِرَةُ الْمَقْصُودَةُ، وَالنَّكِرَةُ غَيْرُ الْمَقْصُودَةِ، وَالْمُضَافُ، وَالشَّبِيهُ بِالْمُضَافِ. فَأَمَّا الْمُفْرَدُ الْعَلَمُ وَالنَّكِرَةُ الْمَقْصُودَةُ فَيُبْنَيَانِ عَلَى الضَّمِّ مِنْ غَيْرِ تَنْوِينٍ، نَحْوُ: يَا زَيْدُ، وَيَا رَجُلُ. وَالثَّلَاثَةُ الْبَاقِيَةُ مَنْصُوبَةٌ لَا غَيْرُ.",
        translation: "Munada ada lima jenis: Mufrad Alam (nama tunggal) dan Nakirah Maqshudah (keduanya dimabnikan atas dhammah tanpa tanwin, seperti Ya Zaidu, Ya Rajulu), serta tiga sisanya wajib nashab: Nakirah Ghairu Maqshudah, Mudhaf (Ya Rasula Allahi), dan Syabih bil Mudhaf.",
        note: "Munada yang mabni dhammah kedudukannya tetap fi mahalli nashbin (menempati posisi nashab)."
      },
      {
        label: "Maf'ul min Ajlih & Maf'ul Ma'ah",
        arabic: "وَالْمَفْعُولُ مِنْ أَجْلِهِ هُوَ الِاسْمُ الْمَنْصُوبُ الَّذِي يُذْكَرُ بَيَانًا لِسَبَبِ وُقُوعِ الْفِعْلِ، نَحْوُ: قَامَ زَيْدٌ إِجْلَالًا لِعَمْرٍو. وَالْمَفْعُولُ مَعَهُ هُوَ الِاسْمُ الْمَنْصُوبُ الَّذِي يُذْكَرُ لِبَيَانِ مَنْ فُعِلَ مَعَهُ الْفِعْلُ، نَحْوُ: جَاءَ الْأَمِيرُ وَالْجَيْشَ.",
        translation: "Maf'ul min ajlih adalah isim nashab yang disebut untuk menjelaskan alasan terjadinya pekerjaan (contoh: karena memuliakan Amr). Maf'ul ma'ah adalah isim nashab setelah wawu ma'iyyah untuk menjelaskan pihak yang menyertai pekerjaan (contoh: Pemimpin itu datang bersama pasukan).",
        note: "Maf'ul min ajlih menjawab pertanyaan 'mengapa pekerjaan itu dilakukan?'."
      }
    ]
  },
  {
    id: 24,
    arabicTitle: "بَابُ مَخْفُوضَاتِ الْأَسْمَاءِ",
    title: "Bab Isim-Isim yang Dikhafadhkan (Jer)",
    sections: [
      {
        label: "Tiga Penyebab Khafadh",
        arabic: "الْمَخْفُوضَاتُ ثَلَاثَةُ أَنْوَاعٍ: مَخْفُوضٌ بِالْحَرْفِ، وَمَخْفُوضٌ بِالْإِضَافَةِ، وَتَابِعٌ لِلْمَخْفُوضِ. فَأَمَّا الْمَخْفُوضُ بِالْحَرْفِ فَهُوَ مَا يُخْفَضُ بِمِنْ، وَإِلَى، وَعَنْ، وَعَلَى، وَفِي، وَرُبَّ، وَالْبَاءِ، وَالْكَافِ، وَاللَّامِ، وَبِحُرُوفِ الْقَسَمِ، وَبِوَاوِ رُبَّ، وَبِمُذْ وَمُنْذُ.",
        translation: "Isim yang dikhafadhkan ada tiga jenis: Dikhafadhkan dengan huruf jer, dikhafadhkan dengan idhafah (penyandaran kata), dan tabi' bagi isim yang dikhafadhkan.",
        note: "Idhafah menakdirkan makna 'lam' (milik, seperti ghulamu Zaidin), 'min' (dari bahan, seperti khaatamu hadidin), atau 'fi' (di dalam, seperti makrul-laili)."
      },
      {
        label: "Penutup Kitab (Khatimah)",
        arabic: "تَمَّتْ بِحَمْدِ اللَّهِ وَعَوْنِهِ، وَصَلَّى اللَّهُ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ وَسَلَّمَ تَسْلِيمًا كَثِيرًا.",
        translation: "Telah sempurna matan ini dengan memuji Allah dan pertolongan-Nya. Semoga shalawat serta salam yang berlimpah tercurah kepada junjungan kita Nabi Muhammad beserta keluarga dan sahabat beliau.",
        note: "Alhamdulillah, seluruh 24 bab ringkasan Matan Al-Ajurrumiyyah telah selesai."
      }
    ]
  }
];

// State Aplikasi
const state = {
  currentId: 1,
  filter: "all",
  searchQuery: "",
  memorizeMode: false,
  fontSize: 30,
  fontFamily: "Amiri",
  bookmarks: JSON.parse(localStorage.getItem("jurumiyah_bookmarks") || "[]"),
  completed: JSON.parse(localStorage.getItem("jurumiyah_completed") || "[]")
};

// Elemen DOM
const el = {
  sidebar: document.getElementById("sidebar"),
  sidebarOverlay: document.getElementById("sidebarOverlay"),
  chapterList: document.getElementById("chapterList"),
  searchInput: document.getElementById("searchInput"),
  clearSearchBtn: document.getElementById("clearSearchBtn"),
  filterTabs: document.querySelectorAll(".filter-tab"),
  bookmarkCount: document.getElementById("bookmarkCount"),
  doneCount: document.getElementById("doneCount"),
  progressText: document.getElementById("progressText"),
  progressBar: document.getElementById("progressBar"),
  chapterCounter: document.getElementById("chapterCounter"),
  chapterArabicTitle: document.getElementById("chapterArabicTitle"),
  chapterTitle: document.getElementById("chapterTitle"),
  sectionsContainer: document.getElementById("sectionsContainer"),
  bookmarkBtn: document.getElementById("bookmarkBtn"),
  completeBtn: document.getElementById("completeBtn"),
  prevChapterBtn: document.getElementById("prevChapterBtn"),
  nextChapterBtn: document.getElementById("nextChapterBtn"),
  prevChapterName: document.getElementById("prevChapterName"),
  nextChapterName: document.getElementById("nextChapterName"),
  memorizeBtn: document.getElementById("memorizeBtn"),
  memorizeState: document.getElementById("memorizeState"),
  fontSelect: document.getElementById("fontSelect"),
  fontDecreaseBtn: document.getElementById("fontDecreaseBtn"),
  fontIncreaseBtn: document.getElementById("fontIncreaseBtn"),
  fontSizeLabel: document.getElementById("fontSizeLabel"),
  toast: document.getElementById("toast")
};

function saveStorage() {
  localStorage.setItem("jurumiyah_bookmarks", JSON.stringify(state.bookmarks));
  localStorage.setItem("jurumiyah_completed", JSON.stringify(state.completed));
}

function showToast(msg) {
  el.toast.textContent = msg;
  el.toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => el.toast.classList.remove("show"), 2200);
}

function toggleSidebar(open) {
  el.sidebar.classList.toggle("open", open);
  el.sidebarOverlay.classList.toggle("open", open);
}

function updateStats() {
  const total = KITAB_DATA.length;
  const done = state.completed.length;
  const pct = Math.round((done / total) * 100);
  el.progressText.textContent = `${done} / ${total} Bab (${pct}%)`;
  el.progressBar.style.width = `${pct}%`;
  el.bookmarkCount.textContent = state.bookmarks.length;
  el.doneCount.textContent = done;
}

function getFilteredChapters() {
  return KITAB_DATA.filter((chap) => {
    if (state.filter === "bookmark" && !state.bookmarks.includes(chap.id)) return false;
    if (state.filter === "done" && !state.completed.includes(chap.id)) return false;

    if (!state.searchQuery) return true;
    const q = state.searchQuery.toLowerCase();
    const inTitle = chap.title.toLowerCase().includes(q) || chap.arabicTitle.includes(state.searchQuery);
    const inSections = chap.sections.some(
      (s) =>
        s.arabic.includes(state.searchQuery) ||
        s.translation.toLowerCase().includes(q) ||
        s.note.toLowerCase().includes(q)
    );
    return inTitle || inSections;
  });
}

function renderSidebar() {
  const list = getFilteredChapters();
  el.chapterList.innerHTML = "";

  if (list.length === 0) {
    el.chapterList.innerHTML = `<p style="padding:16px;font-size:0.84rem;color:var(--text-muted);text-align:center;">Tidak ada bab yang cocok.</p>`;
    return;
  }

  list.forEach((chap) => {
    const isActive = chap.id === state.currentId;
    const isDone = state.completed.includes(chap.id);
    const isBookmarked = state.bookmarks.includes(chap.id);

    const btn = document.createElement("button");
    btn.className = `chapter-item ${isActive ? "active" : ""} ${isDone ? "done" : ""}`;
    btn.innerHTML = `
      <div class="chapter-item-left">
        <span class="chapter-num">${isDone ? "✓" : chap.id}</span>
        <span class="chapter-item-title">${isBookmarked ? "★ " : ""}${chap.title}</span>
      </div>
      <span class="chapter-item-ar" lang="ar">${chap.arabicTitle}</span>
    `;
    btn.onclick = () => {
      state.currentId = chap.id;
      renderAll();
      toggleSidebar(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    el.chapterList.appendChild(btn);
  });
}

function renderReader() {
  const idx = KITAB_DATA.findIndex((c) => c.id === state.currentId);
  const chap = KITAB_DATA[idx] || KITAB_DATA[0];

  el.chapterCounter.textContent = `Bab ${chap.id} dari ${KITAB_DATA.length}`;
  el.chapterArabicTitle.textContent = chap.arabicTitle;
  el.chapterTitle.textContent = chap.title;

  const isBookmarked = state.bookmarks.includes(chap.id);
  const isDone = state.completed.includes(chap.id);

  el.bookmarkBtn.classList.toggle("bookmarked", isBookmarked);
  el.bookmarkBtn.textContent = isBookmarked ? "★ Tersimpan" : "☆ Favorit";

  el.completeBtn.classList.toggle("completed", isDone);
  el.completeBtn.textContent = isDone ? "✓ Sudah Selesai" : "✓ Tandai Selesai";

  el.sectionsContainer.classList.toggle("memorize-active", state.memorizeMode);
  el.sectionsContainer.innerHTML = chap.sections
    .map(
      (sec, i) => `
      <section class="section-card">
        <div class="section-header">
          <span class="section-tag">${sec.label}</span>
          <button class="copy-btn" data-index="${i}">Salin Matan &amp; Arti</button>
        </div>
        <div class="arabic-text" dir="rtl" lang="ar">${sec.arabic}</div>
        <div class="translation-block">
          <p class="translation-text">${sec.translation}</p>
          <div class="note-box"><strong>Kaidah:</strong> ${sec.note}</div>
        </div>
      </section>
    `
    )
    .join("");

  // Event Salin
  el.sectionsContainer.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.onclick = () => {
      const sec = chap.sections[Number(btn.dataset.index)];
      const text = `${chap.title} — ${sec.label}\n\n${sec.arabic}\n\nArtinya: ${sec.translation}`;
      navigator.clipboard.writeText(text).then(() => showToast("Matan & terjemahan disalin!"));
    };
  });

  // Navigasi Bab Sebelum / Berikutnya
  const prev = KITAB_DATA[idx - 1];
  const next = KITAB_DATA[idx + 1];

  el.prevChapterBtn.disabled = !prev;
  el.prevChapterName.textContent = prev ? prev.title : "Awal Kitab";
  el.prevChapterBtn.onclick = () => {
    if (prev) {
      state.currentId = prev.id;
      renderAll();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  el.nextChapterBtn.disabled = !next;
  el.nextChapterName.textContent = next ? next.title : "Khatam Kitab";
  el.nextChapterBtn.onclick = () => {
    if (next) {
      state.currentId = next.id;
      renderAll();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };
}

function renderAll() {
  updateStats();
  renderSidebar();
  renderReader();
}

// Event Listeners Kontrol
el.searchInput.addEventListener("input", (e) => {
  state.searchQuery = e.target.value.trim();
  el.clearSearchBtn.hidden = !state.searchQuery;
  renderSidebar();
});

el.clearSearchBtn.addEventListener("click", () => {
  state.searchQuery = "";
  el.searchInput.value = "";
  el.clearSearchBtn.hidden = true;
  renderSidebar();
});

el.filterTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    el.filterTabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    state.filter = tab.dataset.filter;
    renderSidebar();
  });
});

el.bookmarkBtn.addEventListener("click", () => {
  const id = state.currentId;
  if (state.bookmarks.includes(id)) {
    state.bookmarks = state.bookmarks.filter((item) => item !== id);
    showToast("Dihapus dari favorit");
  } else {
    state.bookmarks.push(id);
    showToast("Ditambahkan ke favorit");
  }
  saveStorage();
  renderAll();
});

el.completeBtn.addEventListener("click", () => {
  const id = state.currentId;
  if (state.completed.includes(id)) {
    state.completed = state.completed.filter((item) => item !== id);
    showToast("Status selesai dibatalkan");
  } else {
    state.completed.push(id);
    showToast("Alhamdulillah, bab ditandai selesai!");
  }
  saveStorage();
  renderAll();
});

el.memorizeBtn.addEventListener("click", () => {
  state.memorizeMode = !state.memorizeMode;
  el.memorizeBtn.classList.toggle("active", state.memorizeMode);
  el.memorizeState.textContent = state.memorizeMode ? "ON" : "OFF";
  el.sectionsContainer.classList.toggle("memorize-active", state.memorizeMode);
  showToast(state.memorizeMode ? "Mode Hafalan aktif (arahkan kursor ke terjemah untuk mengintip)" : "Mode Hafalan dimatikan");
});

el.fontSelect.addEventListener("change", (e) => {
  state.fontFamily = e.target.value;
  document.documentElement.style.setProperty("--arabic-font", `"${state.fontFamily}", serif`);
});

el.fontDecreaseBtn.addEventListener("click", () => {
  state.fontSize = Math.max(22, state.fontSize - 2);
  document.documentElement.style.setProperty("--arabic-size", `${state.fontSize}px`);
  el.fontSizeLabel.textContent = `${state.fontSize}px`;
});

el.fontIncreaseBtn.addEventListener("click", () => {
  state.fontSize = Math.min(46, state.fontSize + 2);
  document.documentElement.style.setProperty("--arabic-size", `${state.fontSize}px`);
  el.fontSizeLabel.textContent = `${state.fontSize}px`;
});

// Inisialisasi Awal
renderAll();