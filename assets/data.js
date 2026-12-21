// Data surah Juz ’Amma. Setiap ayat: [teks Arab, latin]. Urutan = urutan ayat di mushaf.
// Periksa ulang dengan mushaf sebelum dipakai mengajar.
const SURAHS = {
      ikhlas: { name:"Al-Ikhlas", number:112, verses:[
        ["قُلْ هُوَ اللَّهُ أَحَدٌ","Qul huwallāhu aḥad"],
        ["اللَّهُ الصَّمَدُ","Allāhuṣ-ṣamad"],
        ["لَمْ يَلِدْ وَلَمْ يُولَدْ","Lam yalid wa lam yūlad"],
        ["وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ","Wa lam yakul lahū kufuwan aḥad"]
      ]},
      nas: { name:"An-Nas", number:114, verses:[
        ["قُلْ أَعُوذُ بِرَبِّ النَّاسِ","Qul a‘ūżu birabbin-nās"],
        ["مَلِكِ النَّاسِ","Malikin-nās"],
        ["إِلَٰهِ النَّاسِ","Ilāhin-nās"],
        ["مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ","Min śarril-waswāsil-khannās"],
        ["الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ","Allażī yuwaswisu fī ṣudūrin-nās"],
        ["مِنَ الْجِنَّةِ وَالنَّاسِ","Minal-jinnati wan-nās"]
      ]},
      falaq: { name:"Al-Falaq", number:113, verses:[
        ["قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ","Qul a‘ūżu birabbil-falaq"],
        ["مِنْ شَرِّ مَا خَلَقَ","Min śarri mā khalaq"],
        ["وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ","Wa min śarri gāsiqin iżā waqab"],
        ["وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ","Wa min śarrin-naffāṡāti fil-‘uqad"],
        ["وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ","Wa min śarri ḥāsidin iżā ḥasad"]
      ]},
      kautsar: { name:"Al-Kautsar", number:108, verses:[
        ["إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ","Innā a‘ṭainākal-kauṡar"],
        ["فَصَلِّ لِرَبِّكَ وَانْحَرْ","Faṣalli lirabbika wanḥar"],
        ["إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ","Inna śāni’aka huwal-abtar"]
      ]},
      nasr: { name:"An-Nasr", number:110, verses:[
        ["إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ","Iżā jā’a naṣrullāhi wal-fatḥ"],
        ["وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا","Wa ra’aitan-nāsa yadkhulūna fī dīnillāhi afwājā"],
        ["فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ إِنَّهُ كَانَ تَوَّابًا","Fa sabbiḥ biḥamdi rabbika wastagfirhu, innahū kāna tawwābā"]
      ]},
      lahab: { name:"Al-Lahab", number:111, verses:[
        ["تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ","Tabbat yadā abī lahabiw wa tabb"],
        ["مَا أَغْنَىٰ عَنْهُ مَالُهُ وَمَا كَسَبَ","Mā agnā ‘anhu māluhū wa mā kasab"],
        ["سَيَصْلَىٰ نَارًا ذَاتَ لَهَبٍ","Sayaṣlā nāran żāta lahab"],
        ["وَامْرَأَتُهُ حَمَّالَةَ الْحَطَبِ","Wamra’atuhū ḥammālatal-ḥaṭab"],
        ["فِي جِيدِهَا حَبْلٌ مِنْ مَسَدٍ","Fī jīdihā ḥablum mim masad"]
      ]},
      kafirun: { name:"Al-Kafirun", number:109, verses:[
        ["قُلْ يَا أَيُّهَا الْكَافِرُونَ","Qul yā ayyuhal-kāfirūn"],
        ["لَا أَعْبُدُ مَا تَعْبُدُونَ","Lā a‘budu mā ta‘budūn"],
        ["وَلَا أَنْتُمْ عَابِدُونَ مَا أَعْبُدُ","Wa lā antum ‘ābidūna mā a‘bud"],
        ["وَلَا أَنَا عَابِدٌ مَا عَبَدْتُمْ","Wa lā ana ‘ābidum mā ‘abattum"],
        ["وَلَا أَنْتُمْ عَابِدُونَ مَا أَعْبُدُ","Wa lā antum ‘ābidūna mā a‘bud"],
        ["لَكُمْ دِينُكُمْ وَلِيَ دِينِ","Lakum dīnukum wa liya dīn"]
      ]},
      maun: { name:"Al-Ma’un", number:107, verses:[
        ["أَرَأَيْتَ الَّذِي يُكَذِّبُ بِالدِّينِ","Ara’aitallażī yukażżibu bid-dīn"],
        ["فَذَٰلِكَ الَّذِي يَدُعُّ الْيَتِيمَ","Fa żālikallażī yadu‘‘ul-yatīm"],
        ["وَلَا يَحُضُّ عَلَىٰ طَعَامِ الْمِسْكِينِ","Wa lā yaḥuḍḍu ‘alā ṭa‘āmil-miskīn"],
        ["فَوَيْلٌ لِلْمُصَلِّينَ","Fa wailul lil-muṣallīn"],
        ["الَّذِينَ هُمْ عَنْ صَلَاتِهِمْ سَاهُونَ","Allażīna hum ‘an ṣalātihim sāhūn"],
        ["الَّذِينَ هُمْ يُرَاءُونَ","Allażīna hum yurā’ūn"],
        ["وَيَمْنَعُونَ الْمَاعُونَ","Wa yamna‘ūnal-mā‘ūn"]
      ]},
      asr: { name:"Al-’Asr", number:103, verses:[
        ["وَالْعَصْرِ","Wal-‘aṣr"],
        ["إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ","Innal-insāna lafī khusr"],
        ["إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ","Illallażīna āmanū wa ‘amiluṣ-ṣāliḥāti wa tawāṣau bil-ḥaqqi wa tawāṣau biṣ-ṣabr"]
      ]},
      quraisy: { name:"Quraisy", number:106, verses:[
        ["لِإِيلَافِ قُرَيْشٍ","Li’īlāfi quraiś"],
        ["إِيلَافِهِمْ رِحْلَةَ الشِّتَاءِ وَالصَّيْفِ","Īlāfihim riḥlataś-śitā’i waṣ-ṣaif"],
        ["فَلْيَعْبُدُوا رَبَّ هَٰذَا الْبَيْتِ","Falya‘budū rabba hāżal-bait"],
        ["الَّذِي أَطْعَمَهُمْ مِنْ جُوعٍ وَآمَنَهُمْ مِنْ خَوْفٍ","Allażī aṭ‘amahum min jū‘iw wa āmanahum min khauf"]
      ]},
      fil: { name:"Al-Fil", number:105, verses:[
        ["أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلِ","Alam tara kaifa fa‘ala rabbuka bi’aṣḥābil-fīl"],
        ["أَلَمْ يَجْعَلْ كَيْدَهُمْ فِي تَضْلِيلٍ","Alam yaj‘al kaidahum fī taḍlīl"],
        ["وَأَرْسَلَ عَلَيْهِمْ طَيْرًا أَبَابِيلَ","Wa arsala ‘alaihim ṭairan abābīl"],
        ["تَرْمِيهِمْ بِحِجَارَةٍ مِنْ سِجِّيلٍ","Tarmīhim biḥijāratim min sijjīl"],
        ["فَجَعَلَهُمْ كَعَصْفٍ مَأْكُولٍ","Fa ja‘alahum ka‘aṣfim ma’kūl"]
      ]},
      humazah: { name:"Al-Humazah", number:104, verses:[
        ["وَيْلٌ لِكُلِّ هُمَزَةٍ لُمَزَةٍ","Wailul likulli humazatil lumazah"],
        ["الَّذِي جَمَعَ مَالًا وَعَدَّدَهُ","Allażī jama‘a mālaw wa ‘addadah"],
        ["يَحْسَبُ أَنَّ مَالَهُ أَخْلَدَهُ","Yaḥsabu anna mālahū akhladah"],
        ["كَلَّا لَيُنْبَذَنَّ فِي الْحُطَمَةِ","Kallā layumbażanna fil-ḥuṭamah"],
        ["وَمَا أَدْرَاكَ مَا الْحُطَمَةُ","Wa mā adrāka mal-ḥuṭamah"],
        ["نَارُ اللَّهِ الْمُوقَدَةُ","Nārullāhil-mūqadah"],
        ["الَّتِي تَطَّلِعُ عَلَى الْأَفْئِدَةِ","Allatī taṭṭali‘u ‘alal-af’idah"],
        ["إِنَّهَا عَلَيْهِمْ مُؤْصَدَةٌ","Innahā ‘alaihim mu’ṣadah"],
        ["فِي عَمَدٍ مُمَدَّدَةٍ","Fī ‘amadim mumaddadah"]
      ]},
      takasur: { name:"At-Takasur", number:102, verses:[
        ["أَلْهَاكُمُ التَّكَاثُرُ","Al-hākumut-takāṡur"],
        ["حَتَّىٰ زُرْتُمُ الْمَقَابِرَ","Ḥattā zurtumul-maqābir"],
        ["كَلَّا سَوْفَ تَعْلَمُونَ","Kallā saufa ta‘lamūn"],
        ["ثُمَّ كَلَّا سَوْفَ تَعْلَمُونَ","Ṡumma kallā saufa ta‘lamūn"],
        ["كَلَّا لَوْ تَعْلَمُونَ عِلْمَ الْيَقِينِ","Kallā lau ta‘lamūna ‘ilmal-yaqīn"],
        ["لَتَرَوُنَّ الْجَحِيمَ","Latarawunnal-jaḥīm"],
        ["ثُمَّ لَتَرَوُنَّهَا عَيْنَ الْيَقِينِ","Ṡumma latarawunnahā ‘ainal-yaqīn"],
        ["ثُمَّ لَتُسْأَلُنَّ يَوْمَئِذٍ عَنِ النَّعِيمِ","Ṡumma latus’alunna yauma’iżin ‘anin-na‘īm"]
      ]},
      qariah: { name:"Al-Qari’ah", number:101, verses:[
        ["الْقَارِعَةُ","Al-qāri‘ah"],
        ["مَا الْقَارِعَةُ","Mal-qāri‘ah"],
        ["وَمَا أَدْرَاكَ مَا الْقَارِعَةُ","Wa mā adrāka mal-qāri‘ah"],
        ["يَوْمَ يَكُونُ النَّاسُ كَالْفَرَاشِ الْمَبْثُوثِ","Yauma yakūnun-nāsu kal-farāśil-mabsūṡ"],
        ["وَتَكُونُ الْجِبَالُ كَالْعِهْنِ الْمَنْفُوشِ","Wa takūnul-jibālu kal-‘ihnil-manfūś"],
        ["فَأَمَّا مَنْ ثَقُلَتْ مَوَازِينُهُ","Fa ammā man śaqulat mawāzīnuh"],
        ["فَهُوَ فِي عِيشَةٍ رَاضِيَةٍ","Fa huwa fī ‘īśatir rāḍiyah"],
        ["وَأَمَّا مَنْ خَفَّتْ مَوَازِينُهُ","Wa ammā man khaffat mawāzīnuh"],
        ["فَأُمُّهُ هَاوِيَةٌ","Fa ummuhū hāwiyah"],
        ["وَمَا أَدْرَاكَ مَا هِيَهْ","Wa mā adrāka mā hiyah"],
        ["نَارٌ حَامِيَةٌ","Nārun ḥāmiyah"]
      ]},
      adiyat: { name:"Al-’Adiyat", number:100, verses:[
        ["وَالْعَادِيَاتِ ضَبْحًا","Wal-‘ādiyāti ḍabḥā"],
        ["فَالْمُورِيَاتِ قَدْحًا","Fal-mūriyāti qadḥā"],
        ["فَالْمُغِيرَاتِ صُبْحًا","Fal-mugīrāti ṣubḥā"],
        ["فَأَثَرْنَ بِهِ نَقْعًا","Fa aṡarna bihī naq‘ā"],
        ["فَوَسَطْنَ بِهِ جَمْعًا","Fa wasaṭna bihī jam‘ā"],
        ["إِنَّ الْإِنْسَانَ لِرَبِّهِ لَكَنُودٌ","Innal-insāna lirabbihī lakanūd"],
        ["وَإِنَّهُ عَلَىٰ ذَٰلِكَ لَشَهِيدٌ","Wa innahū ‘alā żālika laśahīd"],
        ["وَإِنَّهُ لِحُبِّ الْخَيْرِ لَشَدِيدٌ","Wa innahū liḥubbil-khairi lasyadīd"],
        ["أَفَلَا يَعْلَمُ إِذَا بُعْثِرَ مَا فِي الْقُبُورِ","Afalā ya‘lamu iżā bu‘ṡira mā fil-qubūr"],
        ["وَحُصِّلَ مَا فِي الصُّدُورِ","Wa ḥuṣṣila mā fiṣ-ṣudūr"],
        ["إِنَّ رَبَّهُمْ بِهِمْ يَوْمَئِذٍ لَخَبِيرٌ","Inna rabbahum bihim yauma’iżil lakhabīr"]
      ]}
    };

// Daftar level: [kunci surah, indeks ayat pertanyaan (mulai 0)]. Jawaban = ayat berikutnya.
const LEVELS = {
  1: { title:"Sangat Pendek", info:"An-Nas, Al-Falaq, Al-Ikhlas, Al-Kautsar", tone:"lv1",
       q:[["ikhlas",0],["ikhlas",1],["nas",0],["nas",1],["nas",2],["falaq",0],["falaq",1],["kautsar",0],["kautsar",1],["ikhlas",2]] },
  2: { title:"Pendek A", info:"An-Nasr, Al-Lahab, Al-Kafirun, Al-Ma’un", tone:"lv2",
       q:[["nasr",0],["nasr",1],["lahab",0],["lahab",1],["kafirun",0],["kafirun",1],["kafirun",4],["maun",0],["maun",1],["maun",3]] },
  3: { title:"Pendek B", info:"Quraisy, Al-Fil, Al-Humazah, Al-’Asr", tone:"lv3",
       q:[["asr",0],["asr",1],["quraisy",0],["quraisy",2],["fil",0],["fil",1],["fil",2],["humazah",0],["humazah",1],["humazah",5]] },
  4: { title:"Menengah", info:"At-Takasur, Al-Qari’ah, Al-’Adiyat", tone:"lv4",
       q:[["takasur",0],["takasur",1],["qariah",0],["qariah",1],["qariah",5],["qariah",7],["adiyat",0],["adiyat",1],["adiyat",2],["adiyat",5]] }
};
