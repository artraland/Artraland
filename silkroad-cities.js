// ARTRA — the Silk Road cities, told: a few lines about each city on the map (silkroad.js) and the arts it is best
// known for, in five languages. Shown when a visitor opens a city on the home page's map (The Road).
// about: { en, fr, es, ar, fa }; arts: [{ name: {…}, note: {…} }, …]
(function () {
  "use strict";
  window.ARTRA_CITY_TALES = {
    venice: {
      about: {
        en: "The western end of the road. Silk, spices and glass changed hands here on their way into Europe, and Marco Polo set out from its quays for the court of the Great Khan.",
        fr: "L'extrémité occidentale de la route. La soie, les épices et le verre y changeaient de mains avant d'entrer en Europe, et Marco Polo en partit pour la cour du Grand Khan.",
        es: "El extremo occidental de la ruta. La seda, las especias y el vidrio cambiaban aquí de manos antes de entrar en Europa, y Marco Polo partió de sus muelles hacia la corte del Gran Kan.",
        ar: "الطرف الغربي للطريق. هنا كان الحرير والتوابل والزجاج ينتقل من يد إلى يد في طريقه إلى أوروبا، ومن أرصفتها انطلق ماركو بولو إلى بلاط الخان الأعظم.",
        fa: "انتهای غربی جاده. ابریشم، ادویه و شیشه اینجا دست به دست می‌شد تا به اروپا برسد، و مارکوپولو از اسکله‌های آن رهسپار دربار خان بزرگ شد."
      },
      arts: [
        { name: { en: "Murano glass", fr: "Verre de Murano", es: "Vidrio de Murano", ar: "زجاج مورانو", fa: "شیشهٔ مورانو" },
          note: { en: "Blown on the island of Murano since the 13th century", fr: "Soufflé sur l'île de Murano depuis le XIIIᵉ siècle", es: "Soplado en la isla de Murano desde el siglo XIII", ar: "يُنفخ في جزيرة مورانو منذ القرن الثالث عشر", fa: "از سدهٔ سیزدهم در جزیرهٔ مورانو دمیده می‌شود" } },
        { name: { en: "Burano lace", fr: "Dentelle de Burano", es: "Encaje de Burano", ar: "دانتيل بورانو", fa: "تورِ بورانو" },
          note: { en: "Needle lace made stitch by stitch", fr: "Dentelle à l'aiguille, point par point", es: "Encaje de aguja, punto a punto", ar: "دانتيل بالإبرة غرزة بعد غرزة", fa: "توری سوزنی، کوک به کوک" } },
        { name: { en: "Venetian velvet", fr: "Velours de Venise", es: "Terciopelo veneciano", ar: "المخمل البندقي", fa: "مخمل ونیزی" },
          note: { en: "Silk velvets and brocades for palaces and churches", fr: "Velours et brocarts de soie pour palais et églises", es: "Terciopelos y brocados de seda para palacios e iglesias", ar: "مخمل وديباج حريري للقصور والكنائس", fa: "مخمل و زربفت ابریشمی برای کاخ‌ها و کلیساها" } }
      ]
    },
    constantinople: {
      about: {
        en: "For a thousand years the bridge between Europe and Asia: capital of Byzantium, then of the Ottomans, and the market where the road's goods met the Mediterranean.",
        fr: "Pendant mille ans, le pont entre l'Europe et l'Asie : capitale de Byzance puis des Ottomans, et le marché où les biens de la route rencontraient la Méditerranée.",
        es: "Durante mil años, el puente entre Europa y Asia: capital de Bizancio y luego de los otomanos, y el mercado donde los bienes de la ruta llegaban al Mediterráneo.",
        ar: "طوال ألف عام كانت الجسر بين أوروبا وآسيا: عاصمة بيزنطة ثم العثمانيين، والسوق الذي التقت فيه بضائع الطريق بالبحر المتوسط.",
        fa: "هزار سال پل میان اروپا و آسیا بود: پایتخت بیزانس و سپس عثمانی، و بازاری که کالاهای جاده در آن به مدیترانه می‌رسید."
      },
      arts: [
        { name: { en: "Iznik tiles", fr: "Céramiques d'Iznik", es: "Azulejos de Iznik", ar: "بلاط إزنيق", fa: "کاشی ایزنیک" },
          note: { en: "Tulips and carnations in cobalt and coral red for the imperial mosques", fr: "Tulipes et œillets bleu cobalt et rouge corail pour les mosquées impériales", es: "Tulipanes y claveles en cobalto y rojo coral para las mezquitas imperiales", ar: "زنابق وقرنفل بالأزرق الكوبالتي والأحمر المرجاني للمساجد السلطانية", fa: "لاله و میخک به رنگ لاجوردی و سرخ مرجانی برای مسجدهای سلطانی" } },
        { name: { en: "Ebru", fr: "Ebru", es: "Ebru", ar: "الإبرو", fa: "ابرو باد" },
          note: { en: "Marbled paper, colours floated on water", fr: "Papier marbré, couleurs posées sur l'eau", es: "Papel marmolado, colores flotando sobre agua", ar: "ورق مُجزّع بألوان تطفو على الماء", fa: "کاغذ ابری، رنگ‌هایی شناور بر آب" } },
        { name: { en: "Calligraphy", fr: "Calligraphie", es: "Caligrafía", ar: "الخط", fa: "خوشنویسی" },
          note: { en: "The Ottoman masters of the written word", fr: "Les maîtres ottomans de l'écriture", es: "Los maestros otomanos de la escritura", ar: "أساتذة الخط العثمانيون", fa: "استادان عثمانیِ خوشنویسی" } }
      ]
    },
    damascus: {
      about: {
        en: "One of the oldest cities still lived in. Its workshops gave the world two words, damask and damascene, and its souks have traded along the road for millennia.",
        fr: "L'une des plus anciennes villes encore habitées. Ses ateliers ont donné au monde deux mots, damas et damasquinage, et ses souks commercent depuis des millénaires.",
        es: "Una de las ciudades habitadas más antiguas. Sus talleres dieron al mundo dos palabras, damasco y damasquinado, y sus zocos comercian desde hace milenios.",
        ar: "من أقدم المدن المأهولة في العالم. أعطت ورشها العالم كلمتين، الدامسكو والتكفيت الدمشقي، وتتاجر أسواقها على الطريق منذ آلاف السنين.",
        fa: "یکی از کهن‌ترین شهرهای همچنان مسکونی. کارگاه‌هایش دو واژه به جهان داد، دمشقی و دمسکو، و بازارهایش هزاران سال بر سر این جاده داد و ستد کرده‌اند."
      },
      arts: [
        { name: { en: "Damask silk", fr: "Soie damassée", es: "Seda adamascada", ar: "الحرير الدمشقي", fa: "ابریشم دمسکو" },
          note: { en: "Reversible patterned silk woven on the drawloom", fr: "Soie à motifs réversible, tissée au métier à la tire", es: "Seda labrada reversible, tejida en telar de tiro", ar: "حرير منقوش يُقرأ من الوجهين", fa: "ابریشم نقش‌دارِ دورو" } },
        { name: { en: "Damascus steel", fr: "Acier de Damas", es: "Acero de Damasco", ar: "الفولاذ الدمشقي", fa: "فولاد دمشقی" },
          note: { en: "Blades with a watered pattern in the steel", fr: "Lames au motif moiré dans l'acier", es: "Hojas con un dibujo de aguas en el acero", ar: "نصال بنقش متموّج في الفولاذ", fa: "تیغه‌هایی با نقش موج‌دار در فولاد" } },
        { name: { en: "Mother-of-pearl inlay", fr: "Marqueterie de nacre", es: "Taracea de nácar", ar: "التطعيم بالصدف", fa: "صدف‌کوبی" },
          note: { en: "Wood inlaid with nacre in geometric stars", fr: "Bois incrusté de nacre en étoiles géométriques", es: "Madera con nácar en estrellas geométricas", ar: "خشب مطعّم بالصدف في نجوم هندسية", fa: "چوبِ نشانده با صدف در ستاره‌های هندسی" } }
      ]
    },
    baghdad: {
      about: {
        en: "The round city of the Abbasid caliphs and home of the House of Wisdom, where scholars translated the learning of Greece, Persia and India.",
        fr: "La ville ronde des califes abbassides et la Maison de la sagesse, où les savants traduisaient le savoir de la Grèce, de la Perse et de l'Inde.",
        es: "La ciudad redonda de los califas abasíes y sede de la Casa de la Sabiduría, donde los sabios tradujeron el saber de Grecia, Persia e India.",
        ar: "المدينة المدوّرة لخلفاء بني العباس وموطن بيت الحكمة، حيث ترجم العلماء علوم اليونان وفارس والهند.",
        fa: "شهر گرد خلیفگان عباسی و خانهٔ بیت‌الحکمه، جایی که دانشمندان دانش یونان، ایران و هند را ترجمه کردند."
      },
      arts: [
        { name: { en: "Calligraphy and paper", fr: "Calligraphie et papier", es: "Caligrafía y papel", ar: "الخط والورق", fa: "خوشنویسی و کاغذ" },
          note: { en: "Ibn Muqla's proportioned scripts, written on the city's paper", fr: "Les écritures proportionnées d'Ibn Muqla, sur le papier de la ville", es: "Las escrituras proporcionadas de Ibn Muqla, sobre el papel de la ciudad", ar: "الخطوط المنسوبة لابن مقلة على ورق المدينة", fa: "خط‌های اندازه‌مندِ ابن مقله بر کاغذ همین شهر" } },
        { name: { en: "Lustreware", fr: "Céramique lustrée", es: "Loza dorada", ar: "الخزف ذو البريق المعدني", fa: "سفال زرین‌فام" },
          note: { en: "Glazed pottery with a golden metallic sheen", fr: "Poterie émaillée au reflet métallique doré", es: "Cerámica vidriada con brillo metálico dorado", ar: "خزف مزجج ببريق معدني ذهبي", fa: "سفال لعابی با درخششِ زرینِ فلزی" } },
        { name: { en: "Book painting", fr: "Peinture de livre", es: "Pintura de libros", ar: "تزويق الكتب", fa: "نگارگری کتاب" },
          note: { en: "The illustrated Maqamat of the 13th century", fr: "Les Maqâmât illustrées du XIIIᵉ siècle", es: "Las Maqamat ilustradas del siglo XIII", ar: "مقامات الحريري المصوّرة في القرن الثالث عشر", fa: "مقاماتِ مصورِ سدهٔ سیزدهم" } }
      ]
    },
    tabriz: {
      about: {
        en: "Capital of the Ilkhanids and the first Safavids, at the north-west gate of Persia. Its covered bazaar, one of the largest in the world, is a UNESCO World Heritage site.",
        fr: "Capitale des Ilkhanides et des premiers Safavides, à la porte nord-ouest de la Perse. Son bazar couvert, l'un des plus grands du monde, est inscrit au patrimoine mondial de l'UNESCO.",
        es: "Capital de los iljanes y de los primeros safávidas, en la puerta noroeste de Persia. Su bazar cubierto, uno de los mayores del mundo, es Patrimonio de la Humanidad.",
        ar: "عاصمة الإيلخانيين وأوائل الصفويين عند بوابة فارس الشمالية الغربية. سوقها المسقوف، من أكبر أسواق العالم، مُدرج في قائمة التراث العالمي لليونسكو.",
        fa: "پایتخت ایلخانان و نخستین صفویان، در دروازهٔ شمال‌غربی ایران. بازار سرپوشیدهٔ آن، از بزرگ‌ترین بازارهای جهان، در فهرست میراث جهانی یونسکو است."
      },
      arts: [
        { name: { en: "Tabriz carpets", fr: "Tapis de Tabriz", es: "Alfombras de Tabriz", ar: "سجاد تبريز", fa: "فرش تبریز" },
          note: { en: "Fine wool and silk, in medallion and garden designs", fr: "Laine fine et soie, à médaillon ou à jardin", es: "Lana fina y seda, con medallón o jardín", ar: "صوف ناعم وحرير بتصاميم الترنج والحديقة", fa: "پشم ظریف و ابریشم، با نقش‌های ترنج و باغی" } },
        { name: { en: "Miniature painting", fr: "Miniature", es: "Miniatura", ar: "المنمنمات", fa: "نگارگری" },
          note: { en: "The Tabriz school of the Shahnameh of Shah Tahmasp", fr: "L'école de Tabriz du Shâhnâmeh de Shah Tahmasp", es: "La escuela de Tabriz del Shahnameh de Shah Tahmasp", ar: "مدرسة تبريز وشاهنامه الشاه طهماسب", fa: "مکتب تبریز و شاهنامهٔ شاه‌طهماسبی" } },
        { name: { en: "Nastaliq", fr: "Nastaʿlīq", es: "Nastaliq", ar: "النستعليق", fa: "نستعلیق" },
          note: { en: "The hanging script credited to Mir Ali Tabrizi", fr: "L'écriture suspendue attribuée à Mir Ali Tabrizi", es: "La escritura colgante atribuida a Mir Ali Tabrizi", ar: "الخط المنسوب إلى مير علي التبريزي", fa: "خطی که به میرعلی تبریزی نسبت داده می‌شود" } }
      ]
    },
    zanjan: {
      about: {
        en: "A mountain town between Tabriz and Tehran, known across Iran for the knives of its smiths and the silver lace of its filigree makers.",
        fr: "Une ville de montagne entre Tabriz et Téhéran, réputée dans tout l'Iran pour les couteaux de ses forgerons et la dentelle d'argent de ses filigraneurs.",
        es: "Una ciudad de montaña entre Tabriz y Teherán, conocida en todo Irán por los cuchillos de sus herreros y el encaje de plata de su filigrana.",
        ar: "مدينة جبلية بين تبريز وطهران، تشتهر في إيران كلها بسكاكين حدّاديها ودانتيل الفضة لدى صنّاع التخريم.",
        fa: "شهری کوهستانی میان تبریز و تهران که در سراسر ایران به چاقوهای آهنگرانش و تورِ نقره‌ای ملیله‌کارانش نامدار است."
      },
      arts: [
        { name: { en: "Silver filigree", fr: "Filigrane d'argent", es: "Filigrana de plata", ar: "التخريم الفضي", fa: "ملیله‌کاری" },
          note: { en: "Malileh: silver wire twisted into lace", fr: "Malileh : fil d'argent tordu en dentelle", es: "Malileh: hilo de plata retorcido como encaje", ar: "المليله: أسلاك فضة تُلوى كالدانتيل", fa: "ملیله: مفتول نقره که چون تور تابیده می‌شود" } },
        { name: { en: "Knives", fr: "Couteaux", es: "Cuchillos", ar: "السكاكين", fa: "چاقوسازی" },
          note: { en: "Hand-forged blades with carved handles", fr: "Lames forgées à la main, manches sculptés", es: "Hojas forjadas a mano con mangos tallados", ar: "نصال مطروقة يدويًا بمقابض منحوتة", fa: "تیغه‌های دست‌ساز با دستهٔ کنده‌کاری" } },
        { name: { en: "Charoq", fr: "Charoq", es: "Charoq", ar: "الچاروق", fa: "چاروق" },
          note: { en: "Hand-sewn leather slippers", fr: "Chaussons de cuir cousus main", es: "Babuchas de cuero cosidas a mano", ar: "أحذية جلدية مخيطة يدويًا", fa: "پای‌افزار چرمیِ دست‌دوز" } }
      ]
    },
    kashan: {
      about: {
        en: "An oasis town on the edge of the central desert, famous for carpets, silk and the glazed tiles that took its name: in Persian a tile is still a kāshi.",
        fr: "Une ville-oasis au bord du désert central, célèbre pour ses tapis, sa soie et les carreaux émaillés qui portent son nom : en persan, un carreau se dit encore kāshi.",
        es: "Una ciudad oasis al borde del desierto central, famosa por sus alfombras, su seda y los azulejos que tomaron su nombre: en persa, un azulejo sigue siendo kāshi.",
        ar: "مدينة واحة على حافة الصحراء الوسطى، تشتهر بالسجاد والحرير والبلاط المزجج الذي حمل اسمها: فالبلاطة في الفارسية ما تزال «كاشي».",
        fa: "شهری واحه‌ای در لبهٔ کویر مرکزی، نامدار به فرش، ابریشم و کاشی‌هایی که نام خود را از آن گرفتند."
      },
      arts: [
        { name: { en: "Kashan carpets", fr: "Tapis de Kachan", es: "Alfombras de Kashán", ar: "سجاد كاشان", fa: "فرش کاشان" },
          note: { en: "Dense wool and silk, in deep reds and blues", fr: "Laine dense et soie, en rouges et bleus profonds", es: "Lana densa y seda, en rojos y azules profundos", ar: "صوف كثيف وحرير بألوان الأحمر والأزرق العميقة", fa: "پشم پرگره و ابریشم، در سرخ و لاجوردیِ ژرف" } },
        { name: { en: "Lustre tiles", fr: "Carreaux lustrés", es: "Azulejos de reflejo", ar: "البلاط ذو البريق", fa: "کاشی زرین‌فام" },
          note: { en: "Star and cross tiles with a golden glow", fr: "Carreaux en étoiles et croix au reflet doré", es: "Azulejos de estrellas y cruces con brillo dorado", ar: "بلاطات نجمية وصليبية بتوهج ذهبي", fa: "کاشی‌های ستاره و چلیپا با درخشش زرین" } },
        { name: { en: "Silk velvet", fr: "Velours de soie", es: "Terciopelo de seda", ar: "المخمل الحريري", fa: "مخمل ابریشمی" },
          note: { en: "Figured velvets of the Safavid court", fr: "Velours façonnés de la cour safavide", es: "Terciopelos labrados de la corte safávida", ar: "مخمل منقوش لبلاط الصفويين", fa: "مخمل‌های نقش‌دار دربار صفوی" } }
      ]
    },
    isfahan: {
      about: {
        en: "Shah Abbas's capital, once called \"half the world\". Around its great square, Naqsh-e Jahan, the bazaar still rings with hammers and gravers: it is Iran's city of handicrafts.",
        fr: "La capitale de Shah Abbas, jadis appelée « la moitié du monde ». Autour de sa grande place, Naqsh-e Jahan, le bazar résonne encore des marteaux et des burins : c'est la ville de l'artisanat d'Iran.",
        es: "La capital de Shah Abbas, llamada antaño «la mitad del mundo». Alrededor de su gran plaza, Naqsh-e Jahan, el bazar aún resuena de martillos y buriles: es la ciudad de la artesanía de Irán.",
        ar: "عاصمة الشاه عباس، التي سُمّيت يومًا «نصف العالم». حول ساحتها الكبرى، نقش جهان، ما يزال السوق يرنّ بالمطارق والأزاميل: إنها مدينة الحرف اليدوية في إيران.",
        fa: "پایتخت شاه‌عباس که روزگاری «نصف جهان» خوانده می‌شد. گرداگرد میدان نقش جهان، بازار هنوز از صدای چکش و قلم پر است: اصفهان شهر صنایع دستی ایران است."
      },
      arts: [
        { name: { en: "Minakari", fr: "Minakari", es: "Minakari", ar: "الميناكاري", fa: "میناکاری" },
          note: { en: "Painted enamel fired onto copper", fr: "Émail peint cuit sur cuivre", es: "Esmalte pintado cocido sobre cobre", ar: "مينا مرسومة تُشوى على النحاس", fa: "لعاب نقاشی‌شده که بر مس پخته می‌شود" } },
        { name: { en: "Ghalamzani", fr: "Ghalamzani", es: "Ghalamzani", ar: "القلمزني", fa: "قلم‌زنی" },
          note: { en: "Metal engraved by hand with gravers", fr: "Métal gravé à la main au burin", es: "Metal grabado a mano con buril", ar: "معدن يُنقش يدويًا بالأزاميل", fa: "فلز که با قلم و چکش نقش می‌شود" } },
        { name: { en: "Khatam", fr: "Khatam", es: "Khatam", ar: "الخاتم", fa: "خاتم‌کاری" },
          note: { en: "Persian marquetry of tiny stars", fr: "Marqueterie persane de minuscules étoiles", es: "Taracea persa de diminutas estrellas", ar: "ترصيع فارسي من نجوم دقيقة", fa: "منبت‌کاریِ ایرانی از ستاره‌های ریز" } },
        { name: { en: "Miniature and lacquer painting", fr: "Miniature et peinture laquée", es: "Miniatura y pintura lacada", ar: "المنمنمات والرسم اللكري", fa: "نگارگری و نقاشی لاکی" },
          note: { en: "The Isfahan school, from Reza Abbasi to today's masters", fr: "L'école d'Ispahan, de Reza Abbasi aux maîtres d'aujourd'hui", es: "La escuela de Isfahán, de Reza Abbasi a los maestros de hoy", ar: "مدرسة أصفهان من رضا عباسي إلى أساتذة اليوم", fa: "مکتب اصفهان، از رضا عباسی تا استادان امروز" } }
      ]
    },
    shiraz: {
      about: {
        en: "The city of poets, Hafez and Saadi, of rose gardens and of shrines whose domes are lined with thousands of mirrors.",
        fr: "La ville des poètes, Hafez et Saadi, des jardins de roses et des sanctuaires dont les coupoles sont tapissées de milliers de miroirs.",
        es: "La ciudad de los poetas, Hafez y Saadi, de los jardines de rosas y de los santuarios cuyas cúpulas están revestidas de miles de espejos.",
        ar: "مدينة الشعراء حافظ وسعدي، ومدينة حدائق الورد والأضرحة التي تكسو قبابها آلاف المرايا.",
        fa: "شهر شاعران، حافظ و سعدی، شهر باغ‌های گل و آرامگاه‌هایی که گنبدهایشان با هزاران آینه پوشیده است."
      },
      arts: [
        { name: { en: "Khatam", fr: "Khatam", es: "Khatam", ar: "الخاتم", fa: "خاتم‌کاری" },
          note: { en: "Shiraz is one of the two great homes of khatam", fr: "Chiraz est l'un des deux grands foyers du khatam", es: "Shiraz es uno de los dos grandes centros del khatam", ar: "شيراز أحد موطنين كبيرين للخاتم", fa: "شیراز یکی از دو کانون بزرگ خاتم‌کاری است" } },
        { name: { en: "Mirror work", fr: "Travail du miroir", es: "Trabajo de espejos", ar: "فن المرايا", fa: "آینه‌کاری" },
          note: { en: "Ayeneh-kari, as in the shrine of Shah Cheragh", fr: "Ayeneh-kari, comme au sanctuaire de Shah Cheragh", es: "Ayeneh-kari, como en el santuario de Shah Cheragh", ar: "الآينه كاري كما في مرقد شاه چراغ", fa: "مانند حرم شاهچراغ" } },
        { name: { en: "Qashqai weaving", fr: "Tissage qashqai", es: "Tejido qashqai", ar: "نسيج القشقائيين", fa: "بافته‌های قشقایی" },
          note: { en: "Kilims and gabbehs of the nomads around Shiraz", fr: "Kilims et gabbehs des nomades autour de Chiraz", es: "Kilims y gabbehs de los nómadas en torno a Shiraz", ar: "كليم وكبة الرحّل حول شيراز", fa: "گلیم و گبه‌های عشایر پیرامون شیراز" } }
      ]
    },
    nishapur: {
      about: {
        en: "Home of Omar Khayyam and Attar, and of the mines that gave turquoise its Persian fame. In the 10th century its potters wrote proverbs in black on white bowls.",
        fr: "La ville d'Omar Khayyam et d'Attar, et des mines qui ont fait la renommée de la turquoise persane. Au Xᵉ siècle, ses potiers écrivaient des proverbes en noir sur des bols blancs.",
        es: "La ciudad de Omar Jayam y de Attar, y de las minas que dieron fama a la turquesa persa. En el siglo X, sus alfareros escribían proverbios en negro sobre cuencos blancos.",
        ar: "موطن عمر الخيام والعطار، ومناجم الفيروز التي أكسبت الحجر شهرته الفارسية. في القرن العاشر كتب خزّافوها الحِكم بالأسود على أوانٍ بيضاء.",
        fa: "زادگاه خیام و عطار، و معدن‌هایی که فیروزهٔ ایرانی را نامدار کرد. در سدهٔ دهم سفالگرانش پندها را با رنگ سیاه بر کاسه‌های سفید می‌نوشتند."
      },
      arts: [
        { name: { en: "Turquoise", fr: "Turquoise", es: "Turquesa", ar: "الفيروز", fa: "فیروزه" },
          note: { en: "Mined here since antiquity, and set into metal as firouzeh-kubi", fr: "Extraite ici depuis l'Antiquité, et sertie dans le métal (firouzeh-kubi)", es: "Extraída aquí desde la Antigüedad y engastada en metal (firouzeh-kubi)", ar: "يُستخرج هنا منذ القدم ويُرصّع على المعدن (فيروزه كوبي)", fa: "از روزگار باستان استخراج می‌شود و در فیروزه‌کوبی بر فلز می‌نشیند" } },
        { name: { en: "Nishapur pottery", fr: "Céramique de Nichapour", es: "Cerámica de Nishapur", ar: "خزف نيسابور", fa: "سفال نیشابور" },
          note: { en: "Slip-painted bowls with calligraphy", fr: "Bols à engobe ornés de calligraphie", es: "Cuencos de engobe con caligrafía", ar: "أوانٍ مطلية بالبطانة مزيّنة بالخط", fa: "کاسه‌های گلابه‌ای با خوشنویسی" } }
      ]
    },
    merv: {
      about: {
        en: "An oasis on the Murghab river, once among the largest cities in the world. Its ruins, in today's Turkmenistan, are a UNESCO World Heritage site.",
        fr: "Une oasis sur le Murghab, jadis parmi les plus grandes villes du monde. Ses ruines, dans l'actuel Turkménistan, sont inscrites au patrimoine mondial de l'UNESCO.",
        es: "Un oasis junto al río Murgab, en su día entre las mayores ciudades del mundo. Sus ruinas, en el actual Turkmenistán, son Patrimonio de la Humanidad.",
        ar: "واحة على نهر مرغاب كانت يومًا من أكبر مدن العالم. أطلالها في تركمانستان اليوم مدرجة في قائمة التراث العالمي لليونسكو.",
        fa: "واحه‌ای بر کنار رود مرغاب که روزگاری از بزرگ‌ترین شهرهای جهان بود. ویرانه‌هایش در ترکمنستانِ امروز در فهرست میراث جهانی یونسکو است."
      },
      arts: [
        { name: { en: "Turkmen carpets", fr: "Tapis turkmènes", es: "Alfombras turcomanas", ar: "السجاد التركماني", fa: "فرش ترکمن" },
          note: { en: "Deep red rugs with rows of güls", fr: "Tapis rouge profond aux rangées de güls", es: "Alfombras de rojo intenso con hileras de güls", ar: "سجاد أحمر عميق بصفوف من الگُل", fa: "فرش‌های سرخ تیره با ردیف گُل‌ها" } },
        { name: { en: "Seljuk brickwork", fr: "Briques seldjoukides", es: "Ladrillo selyúcida", ar: "الآجرّ السلجوقي", fa: "آجرکاری سلجوقی" },
          note: { en: "The great dome of Sultan Sanjar's mausoleum", fr: "La grande coupole du mausolée du sultan Sanjar", es: "La gran cúpula del mausoleo del sultán Sanjar", ar: "القبة الكبرى لضريح السلطان سنجر", fa: "گنبد بزرگ آرامگاه سلطان سنجر" } }
      ]
    },
    bukhara: {
      about: {
        en: "A holy city of Central Asia, with a mosque or madrasa on almost every street. Its old town is a UNESCO World Heritage site, and its bazaars gave their name to a family of rugs.",
        fr: "Une ville sainte d'Asie centrale, avec une mosquée ou une médersa presque à chaque rue. Sa vieille ville est inscrite à l'UNESCO, et ses bazars ont donné leur nom à une famille de tapis.",
        es: "Una ciudad santa de Asia Central, con una mezquita o madrasa casi en cada calle. Su casco antiguo es Patrimonio de la Humanidad y sus bazares dieron nombre a una familia de alfombras.",
        ar: "مدينة مقدسة في آسيا الوسطى، في كل شارع تقريبًا مسجد أو مدرسة. بلدتها القديمة مدرجة في قائمة التراث العالمي، وأعطت أسواقها اسمها لعائلة من السجاد.",
        fa: "شهری مقدس در آسیای میانه که تقریباً در هر کوچه‌اش مسجد یا مدرسه‌ای است. شهر کهنه‌اش در فهرست میراث جهانی یونسکو است و بازارهایش نام خود را به خانواده‌ای از فرش‌ها داد."
      },
      arts: [
        { name: { en: "Gold embroidery", fr: "Broderie d'or", es: "Bordado en oro", ar: "التطريز بالذهب", fa: "زردوزی" },
          note: { en: "Zardozi: gold thread on velvet for the emirs' robes", fr: "Zardozi : fil d'or sur velours pour les robes des émirs", es: "Zardozi: hilo de oro sobre terciopelo para los mantos de los emires", ar: "الزردوزي: خيط ذهبي على المخمل لعباءات الأمراء", fa: "نخ زر بر مخمل برای ردای امیران" } },
        { name: { en: "Suzani", fr: "Suzani", es: "Suzani", ar: "السوزاني", fa: "سوزنی" },
          note: { en: "Embroidered hangings of suns and flowers", fr: "Tentures brodées de soleils et de fleurs", es: "Colgaduras bordadas de soles y flores", ar: "معلقات مطرّزة بالشموس والأزهار", fa: "پرده‌های سوزن‌دوزی با خورشید و گل" } },
        { name: { en: "Bukhara rugs", fr: "Tapis de Boukhara", es: "Alfombras de Bujará", ar: "سجاد بخارى", fa: "فرش بخارا" },
          note: { en: "Turkmen rugs named after the market that sold them", fr: "Tapis turkmènes nommés d'après le marché qui les vendait", es: "Alfombras turcomanas que llevan el nombre del mercado que las vendía", ar: "سجاد تركماني سُمّي باسم السوق الذي باعه", fa: "فرش‌های ترکمنی که نام بازارِ فروششان را گرفتند" } }
      ]
    },
    samarkand: {
      about: {
        en: "Timur's capital, at the crossroads of Persia, India and China. The tiled madrasas of the Registan still shine, and its paper makers once supplied the scholars of the Islamic world.",
        fr: "La capitale de Tamerlan, au carrefour de la Perse, de l'Inde et de la Chine. Les médersas carrelées du Registan brillent encore, et ses papetiers fournissaient jadis les savants du monde islamique.",
        es: "La capital de Tamerlán, en la encrucijada de Persia, India y China. Las madrasas alicatadas del Registán aún brillan, y sus papeleros abastecían a los sabios del mundo islámico.",
        ar: "عاصمة تيمور عند ملتقى فارس والهند والصين. ما تزال مدارس ريغستان المكسوّة بالبلاط تتألق، وكان صنّاع الورق فيها يمدّون علماء العالم الإسلامي.",
        fa: "پایتخت تیمور، بر سر چهارراه ایران، هند و چین. مدرسه‌های کاشی‌کاری ریگستان هنوز می‌درخشند و کاغذگرانش روزگاری کاغذ دانشمندان جهان اسلام را فراهم می‌کردند."
      },
      arts: [
        { name: { en: "Samarkand paper", fr: "Papier de Samarcande", es: "Papel de Samarcanda", ar: "ورق سمرقند", fa: "کاغذ سمرقندی" },
          note: { en: "Polished paper, made here from the 8th century", fr: "Papier poli, fabriqué ici dès le VIIIᵉ siècle", es: "Papel pulido, fabricado aquí desde el siglo VIII", ar: "ورق مصقول يُصنع هنا منذ القرن الثامن", fa: "کاغذ آهارمهره، ساختِ اینجا از سدهٔ هشتم" } },
        { name: { en: "Tilework", fr: "Céramique architecturale", es: "Alicatado", ar: "البلاط المزجج", fa: "کاشی‌کاری" },
          note: { en: "The turquoise and lapis domes of the Registan and Shah-i-Zinda", fr: "Les coupoles turquoise et lapis du Registan et de Shah-i-Zinda", es: "Las cúpulas turquesa y lapislázuli del Registán y Shah-i-Zinda", ar: "قباب الفيروز واللازورد في ريغستان وشاه زنده", fa: "گنبدهای فیروزه‌ای و لاجوردیِ ریگستان و شاه‌زنده" } },
        { name: { en: "Suzani", fr: "Suzani", es: "Suzani", ar: "السوزاني", fa: "سوزنی" },
          note: { en: "Bold embroidered hangings for the bride's dowry", fr: "Grandes tentures brodées pour la dot de la mariée", es: "Grandes colgaduras bordadas para la dote de la novia", ar: "معلقات مطرزة جريئة لجهاز العروس", fa: "پرده‌های سوزن‌دوزیِ پررنگ برای جهیزیهٔ عروس" } }
      ]
    },
    kashgar: {
      about: {
        en: "The oasis where the northern and southern roads around the Taklamakan desert meet again, and where caravans rested before the high passes of the Pamirs.",
        fr: "L'oasis où se rejoignent les routes du nord et du sud autour du désert du Taklamakan, et où les caravanes se reposaient avant les hauts cols du Pamir.",
        es: "El oasis donde vuelven a unirse las rutas del norte y del sur en torno al desierto de Taklamakán, y donde las caravanas descansaban antes de los altos pasos del Pamir.",
        ar: "الواحة التي يلتقي فيها الطريقان الشمالي والجنوبي حول صحراء تكلامكان، وحيث استراحت القوافل قبل ممرات البامير العالية.",
        fa: "واحه‌ای که راه‌های شمالی و جنوبیِ گرداگرد کویر تکله‌مکان در آن به هم می‌رسند و کاروان‌ها پیش از گردنه‌های بلند پامیر در آن می‌آسودند."
      },
      arts: [
        { name: { en: "Copperware", fr: "Cuivre martelé", es: "Cobre batido", ar: "النحاس المطروق", fa: "مسگری" },
          note: { en: "Ewers and basins hammered in the old town", fr: "Aiguières et bassins martelés dans la vieille ville", es: "Aguamaniles y jofainas batidos en el casco antiguo", ar: "أباريق وطسوت تُطرق في المدينة القديمة", fa: "آفتابه و لگن‌هایی که در شهر کهنه چکش‌کاری می‌شوند" } },
        { name: { en: "Doppa", fr: "Doppa", es: "Doppa", ar: "الدوبا", fa: "دوپا" },
          note: { en: "Embroidered Uyghur skullcaps", fr: "Calottes ouïghoures brodées", es: "Gorros uigures bordados", ar: "قلانس أويغورية مطرزة", fa: "کلاه‌های گلدوزیِ اویغوری" } },
        { name: { en: "Atlas silk", fr: "Soie atlas", es: "Seda atlas", ar: "حرير الأطلس", fa: "ابریشم اطلس" },
          note: { en: "Ikat silk, dyed before weaving", fr: "Soie ikat, teinte avant le tissage", es: "Seda ikat, teñida antes de tejer", ar: "حرير الإيكات المصبوغ قبل النسج", fa: "ابریشم ایکات که پیش از بافت رنگ می‌شود" } }
      ]
    },
    xian: {
      about: {
        en: "Chang'an, capital of the Han and the Tang, and the eastern start of the Silk Road, where the caravans of silk set out towards the west.",
        fr: "Chang'an, capitale des Han et des Tang, et départ oriental de la Route de la soie, d'où les caravanes de soie partaient vers l'ouest.",
        es: "Chang'an, capital de los Han y los Tang, y el inicio oriental de la Ruta de la Seda, de donde partían hacia el oeste las caravanas de seda.",
        ar: "تشانغآن، عاصمة الهان والتانغ، ومبتدأ طريق الحرير شرقًا، ومنها انطلقت قوافل الحرير نحو الغرب.",
        fa: "چانگ‌آن، پایتخت هان و تانگ، و آغاز شرقی جادهٔ ابریشم که کاروان‌های ابریشم از آن رو به غرب می‌نهادند."
      },
      arts: [
        { name: { en: "Silk", fr: "Soie", es: "Seda", ar: "الحرير", fa: "ابریشم" },
          note: { en: "The cloth that gave the road its name", fr: "L'étoffe qui a donné son nom à la route", es: "El tejido que dio nombre a la ruta", ar: "القماش الذي أعطى الطريق اسمه", fa: "پارچه‌ای که نامش را به جاده داد" } },
        { name: { en: "Tang sancai", fr: "Sancai Tang", es: "Sancai Tang", ar: "سانكاي التانغ", fa: "سفال سه‌رنگ تانگ" },
          note: { en: "Three-colour glazed pottery: camels, horses and riders", fr: "Céramique à glaçure trois couleurs : chameaux, chevaux et cavaliers", es: "Cerámica vidriada de tres colores: camellos, caballos y jinetes", ar: "خزف مزجج بثلاثة ألوان: جمال وخيول وفرسان", fa: "سفال لعابی سه‌رنگ: شتر، اسب و سوار" } },
        { name: { en: "The Terracotta Army", fr: "L'armée de terre cuite", es: "Los guerreros de terracota", ar: "جيش الطين المحروق", fa: "ارتش سفالی" },
          note: { en: "Thousands of clay soldiers guarding the first emperor", fr: "Des milliers de soldats d'argile gardant le premier empereur", es: "Miles de soldados de arcilla que guardan al primer emperador", ar: "آلاف الجنود من الطين يحرسون الإمبراطور الأول", fa: "هزاران سرباز گلی که از نخستین امپراتور پاسداری می‌کنند" } }
      ]
    }
  };
  // The words around the city view
  window.ARTRA_CITY_UI = {
    known: { en: "Known for", fr: "Réputée pour", es: "Conocida por", ar: "تشتهر بـ", fa: "نامدار به" },
    ours: { en: "From the ARTRA collection", fr: "Dans la collection ARTRA", es: "En la colección ARTRA", ar: "من مجموعة ARTRA", fa: "از مجموعهٔ آرترا" },
    none: { en: "None of our pieces come from here yet. Commission one, and it could be the first.", fr: "Aucune de nos pièces ne vient encore d'ici. Commandez-en une : elle pourrait être la première.", es: "Aún no tenemos piezas de aquí. Encargue una y podría ser la primera.", ar: "لا قطعة لدينا من هنا بعد. اطلب واحدة، فقد تكون الأولى.", fa: "هنوز اثری از اینجا نداریم. سفارش دهید، شاید نخستین باشد." },
    commission: { en: "Commission a piece", fr: "Commander une pièce", es: "Encargar una pieza", ar: "اطلب قطعة", fa: "سفارش یک اثر" },
    back: { en: "Back to the map", fr: "Retour à la carte", es: "Volver al mapa", ar: "العودة إلى الخريطة", fa: "بازگشت به نقشه" },
    prev: { en: "Previous city", fr: "Ville précédente", es: "Ciudad anterior", ar: "المدينة السابقة", fa: "شهر پیشین" },
    next: { en: "Next city", fr: "Ville suivante", es: "Ciudad siguiente", ar: "المدينة التالية", fa: "شهر بعدی" }
  };
})();
