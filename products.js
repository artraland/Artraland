// ARTRA product details — one entry per art piece.
// Each field matches a question on the "ARTRA Product Detail" Google Form, in the same order, so a form
// response can be copied straight in. Leave a field as "" until it is known: empty fields are not shown.
//
// Languages: a text field can be plain text (shown in every language), or one text per language:
//   name: { en: "…", fr: "…", es: "…", ar: "…", fa: "…" }
// A language that is missing shows the English. Keep `category` in the same words as the craft names in i18n.js
// (c.enamel, c.metal, …) so "Enquire" can pick the craft in the commission form.
//
//   key          which animated drawing to show when there is no photo (vase, box, tray, lantern, mirror, carpet);
//                leave it "" for a piece shown from its photo
//   city         the Silk Road city it comes from, shown on the map (keys in silkroad.js: isfahan, shiraz, kashan,
//                zanjan, tabriz, samarkand, bukhara, …)
//   slug         the piece's address, /piece?p=<slug> (optional; otherwise made from key, ID or English name)
//   name         Product Name
//   category     Product Category
//   id           Product ID
//   photo        Photo link (a direct link to the high-quality image; replaces the drawing)
//   details      optional: [the picture beside the story, the close-up] — detail photographs of the piece
//   certified    true shows the "ARTRA Certified Heritage" seal by the name; certificate: its number (ARX-…)
//   artistNote   a line about the artist, under their name; materialNote: a paragraph on the material
//   cutout       optional: the same photo with its background removed (PNG or WebP with transparency); when set,
//                the pages show it in place of the photo, and keep the full photo for the close-up
//   artist       Artist
//   origin       Origin of art piece (City / Country)
//   history      Art Piece history
//   description  Description
//   medium       Medium
//   dimensions   Dimensions (weight, height, width, depth)
//   packaging    Packaging Dimensions
//   additional   Additional Information
//   care         Care Instructions
//   returns      Returns and Exchanges
//   updated      Last update date
//
// The form's "Document Provider name" and "Date of document creation" are internal and are not shown on the site.
// The text below is sample wording for the six drawn pieces; replace it with the real form responses.
window.ARTRA_PRODUCTS = [
  {
    // A real piece, shown from its photo. Fill in the empty fields from its form response.
    key: "",
    slug: "engraved-lidded-vase",
    city: "isfahan",
    name: {
      en: "Engraved Lidded Vase",
      fr: "Vase couvert gravé",
      es: "Jarrón con tapa grabado",
      ar: "مزهرية منقوشة ذات غطاء",
      fa: "گلدان درب‌دار قلم‌زنی"
    },
    category: { en: "Engraved metal", fr: "Métal gravé", es: "Metal grabado", ar: "المعدن المنقوش", fa: "قلم‌زنی روی فلز" },
    id: "",
    photo: "/photos/engraved-lidded-vase.jpg",
    cutout: "/photos/engraved-lidded-vase-cutout.webp",
    artist: "",
    origin: "",
    history: {
      en: "Ghalamzani is the engraving of metal with a small hammer and fine steel chisels, a craft long associated with the bazaars of Isfahan. The pattern is drawn onto the metal, then cut into it line by line, so that light catches every stroke.",
      fr: "Le ghalamzani est la gravure du métal au petit marteau et aux fins ciselets d'acier, un art longtemps associé aux bazars d'Ispahan. Le motif est dessiné sur le métal, puis creusé ligne après ligne, pour que la lumière accroche chaque trait.",
      es: "El ghalamzani es el grabado del metal con un pequeño martillo y finos cinceles de acero, un oficio unido desde hace siglos a los bazares de Isfahán. El motivo se dibuja sobre el metal y luego se talla línea a línea, para que la luz atrape cada trazo.",
      ar: "القلم زني هو نقش المعدن بمطرقة صغيرة وأزاميل فولاذية دقيقة، وهي حرفة ارتبطت طويلاً بأسواق أصفهان. يُرسم النقش على المعدن ثم يُحفر خطاً بعد خط، ليلتقط الضوء كل ضربة.",
      fa: "قلم‌زنی، کندن نقش بر فلز با چکشی کوچک و قلم‌های ظریف فولادی است؛ هنری که دیرزمانی با بازارهای اصفهان پیوند داشته است. نقش ابتدا بر فلز کشیده و سپس خط‌به‌خط کنده می‌شود تا نور بر هر ضربه بنشیند."
    },
    description: {
      en: "A lidded vase on a slender stem, chased all over with arabesques and floral medallions. The main panels are picked out in gold tone against the silver-toned metal, and a tall finial crowns the domed lid.",
      fr: "Un vase couvert sur un pied élancé, entièrement ciselé d'arabesques et de médaillons floraux. Les panneaux principaux ressortent en ton doré sur le métal argenté, et un haut fleuron couronne le couvercle bombé.",
      es: "Un jarrón con tapa sobre un pie esbelto, cincelado por completo con arabescos y medallones florales. Los paneles principales resaltan en tono dorado sobre el metal plateado, y un alto remate corona la tapa abombada.",
      ar: "مزهرية ذات غطاء على ساق رشيقة، منقوشة بالكامل بالأرابيسك والميداليات الزهرية. تبرز اللوحات الرئيسية بلون ذهبي على المعدن الفضي، ويتوّج الغطاءَ المقبّبَ رأسٌ مزخرف طويل.",
      fa: "گلدانی درب‌دار بر پایه‌ای باریک که سراسرش با اسلیمی و ترنج‌های گل‌دار قلم‌زنی شده است. نقش‌های اصلی با رنگ طلایی بر زمینهٔ نقره‌فام برجسته شده‌اند و سرپوشی بلند بر درِ گنبدی‌اش نشسته است."
    },
    medium: {
      en: "Hand-engraved metal, two-tone finish",
      fr: "Métal gravé à la main, finition bicolore",
      es: "Metal grabado a mano, acabado bicolor",
      ar: "معدن منقوش يدوياً، بلمسة نهائية بلونين",
      fa: "فلز قلم‌زنی‌شده با دست، پرداخت دورنگ"
    },
    dimensions: "",
    packaging: "",
    additional: "",
    care: {
      en: "Dust with a soft dry cloth and handle by the base, not the lid or finial. Avoid abrasive polish, which wears down the engraving and the gold-toned panels; keep away from damp.",
      fr: "Dépoussiérez avec un chiffon doux et sec et saisissez la pièce par le pied, jamais par le couvercle ou le fleuron. Évitez les produits abrasifs, qui usent la gravure et les panneaux dorés ; tenez à l'abri de l'humidité.",
      es: "Quite el polvo con un paño suave y seco y sujete la pieza por la base, nunca por la tapa ni el remate. Evite los productos abrasivos, que desgastan el grabado y los paneles dorados; manténgala lejos de la humedad.",
      ar: "أزل الغبار بقطعة قماش ناعمة وجافة وأمسك القطعة من قاعدتها لا من الغطاء أو الرأس. تجنّب مواد التلميع الكاشطة التي تُبلي النقش واللوحات الذهبية، وأبعدها عن الرطوبة.",
      fa: "با پارچه‌ای نرم و خشک گردگیری کنید و اثر را از پایه بگیرید، نه از در یا سرپوش. از جلادهندهٔ ساینده بپرهیزید، چون قلم‌زنی و نقش‌های طلایی را می‌ساید؛ از رطوبت دور نگه دارید."
    },
    returns: "",
    updated: ""
  },
  {
    // A new piece (it takes the place of the sample enamel vase). Shown from its photograph.
    key: "",
    slug: "golden-khatam-decanter",
    city: "",
    name: { en: "Golden Khatam Decanter", fr: "Carafe en khatam doré", es: "Jarra de khatam dorado", ar: "تنج خاتم ذهبية", fa: "تنگ خاتم طلایی" },
    category: { en: "Khatam inlay", fr: "Marqueterie khatam", es: "Taracea khatam", ar: "تطعيم الخاتم", fa: "خاتم‌کاری" },
    id: "",
    photo: "/photos/golden-khatam-decanter.jpg",
    cutout: "/photos/golden-khatam-decanter-cutout.webp",
    details: ["", "/photos/golden-khatam-decanter-cutout.webp"],   // the close-up uses the cut-out (the photo has a white background)
    certified: true,
    certificate: "",
    artist: { en: "Master Manouchehr Khadem Mellat", fr: "Maître Manouchehr Khadem Mellat", es: "Maestro Manouchehr Khadem Mellat", ar: "الأستاذ منوشهر خادم‌ملت", fa: "استاد منوچهر خادم ملت" },
    artistNote: {
      en: "Recipient of the UNESCO Award of Excellence for Handicrafts, and holder of the Grade 1 Art Certificate from Iran's Ministry of Culture.",
      fr: "Lauréat du Prix d'excellence de l'UNESCO pour l'artisanat, et titulaire du Certificat d'art de premier degré du ministère iranien de la Culture.",
      es: "Galardonado con el Premio de Excelencia de la UNESCO para la Artesanía y titular del Certificado de Arte de primer grado del Ministerio de Cultura de Irán.",
      ar: "حائز على جائزة اليونسكو للتميز في الحرف اليدوية، وحاصل على شهادة الفن من الدرجة الأولى من وزارة الثقافة الإيرانية.",
      fa: "دارندهٔ نشان مرغوبیت یونسکو برای صنایع دستی و نشان درجهٔ یک هنری از وزارت فرهنگ و ارشاد اسلامی."
    },
    origin: { en: "Iran", fr: "Iran", es: "Irán", ar: "إيران", fa: "ایران" },
    history: {
      en: "This magnificent decanter is a breathtaking example of khatamkari, the ancient Persian art of marquetry, brought to life by the esteemed Master Manouchehr Khadem Mellat. A recipient of the UNESCO Award of Excellence for Handicrafts and holder of the Grade 1 Art Certificate from Iran's Ministry of Culture, his work represents the pinnacle of this intricate art. More than a functional or decorative object, it is a testament to centuries of Persian craftsmanship, and a rare addition to any collection that seeks elegance, historical depth and the assurance of a master's hand.",
      fr: "Cette magnifique carafe est un exemple saisissant de khatamkari, l'art ancien de la marqueterie persane, porté à la vie par le maître Manouchehr Khadem Mellat. Lauréat du Prix d'excellence de l'UNESCO pour l'artisanat et titulaire du Certificat d'art de premier degré du ministère iranien de la Culture, il incarne le sommet de cet art minutieux. Plus qu'un objet utile ou décoratif, elle témoigne de siècles de savoir-faire persan, et rejoint rarement une collection : celle qui cherche l'élégance, la profondeur historique et l'assurance de la main d'un maître.",
      es: "Esta magnífica jarra es un ejemplo deslumbrante del khatamkari, el antiguo arte persa de la taracea, al que da vida el maestro Manouchehr Khadem Mellat. Galardonado con el Premio de Excelencia de la UNESCO para la Artesanía y titular del Certificado de Arte de primer grado del Ministerio de Cultura de Irán, su obra representa la cumbre de este arte minucioso. Más que un objeto útil o decorativo, es un testimonio de siglos de oficio persa y una incorporación excepcional para toda colección que busque elegancia, profundidad histórica y la garantía de la mano de un maestro.",
      ar: "يُعد هذا التَنج (إبريق) الخاتم الذهبي الرائع مثالًا آسرًا لفن «خاتم كاري»، وهو فن الترصيع الفارسي العريق، والذي أحياه الأستاذ الموقر منوشهر خادم‌ملت. بصفته حائزًا على جائزة اليونسكو المرموقة للتميز في الحرف اليدوية وحاملًا لشهادة الفن من الدرجة الأولى من وزارة الثقافة الإيرانية، يمثل عمله ذروة هذا الفن المعقد. هذا الإبريق أكثر من مجرد قطعة وظيفية أو زخرفية؛ إنه شهادة عميقة على قرون من الحرفية الفارسية، وإضافة لا تقدر بثمن لأي مجموعة تسعى للأناقة والعمق التاريخي والضمان الفريد للمسة الأستاذ.",
      fa: "این تنگ باشکوه نمونه‌ای خیره‌کننده از خاتم‌کاری، هنر کهن منبت‌کاری ایرانی، است که به دست استاد منوچهر خادم ملت جان گرفته است. آثار او، دارندهٔ نشان مرغوبیت یونسکو و نشان درجهٔ یک هنری، اوج این هنر ظریف را نشان می‌دهد. این تنگ چیزی فراتر از یک شیء کاربردی یا تزئینی است؛ گواهی است بر قرن‌ها هنر دست ایرانی و گنجینه‌ای برای هر مجموعه‌ای که در پی ظرافت، ژرفای تاریخی و اطمینان از دست یک استاد است."
    },
    description: {
      en: "A decanter clothed in golden khatam: thousands of hand-laid triangles, hexagons and stars of fine brass wire over thick copper, catching the light at every turn.",
      fr: "Une carafe vêtue de khatam doré : des milliers de triangles, d'hexagones et d'étoiles de fin fil de laiton posés à la main sur un cuivre épais, qui accrochent la lumière à chaque mouvement.",
      es: "Una jarra vestida de khatam dorado: miles de triángulos, hexágonos y estrellas de fino hilo de latón colocados a mano sobre cobre grueso, que atrapan la luz a cada giro.",
      ar: "تنج يكتسي بالخاتم الذهبي: آلاف المثلثات والسداسيات والنجوم من أسلاك النحاس الأصفر الدقيقة، مرصعة يدويًا على نحاس سميك، تلتقط الضوء مع كل حركة.",
      fa: "تنگی در جامهٔ خاتم طلایی: هزاران مثلث، شش‌ضلعی و ستاره از سیم‌های ظریف برنج که با دست بر مس ضخیم نشانده شده و در هر چرخش نور را بازمی‌تاباند."
    },
    medium: {
      en: "Khatam with a high proportion of brass wire, on thick copper",
      fr: "Khatam riche en fil de laiton, sur cuivre épais",
      es: "Khatam con alta proporción de hilo de latón, sobre cobre grueso",
      ar: "خاتم بنسبة عالية من أسلاك النحاس الأصفر على نحاس سميك",
      fa: "خاتم با میزان بالای سیم برنج بر زیرساخت مس ضخیم"
    },
    materialNote: {
      en: "Its luminous golden khatam is made by working a high proportion of fine brass wire into a complex geometric mosaic. The thick copper body gives it a stable, lasting foundation. Each minute triangle, hexagon and star, inlaid by hand, adds to an optical effect that plays with the light.",
      fr: "Son khatam doré et lumineux naît d'une forte proportion de fin fil de laiton intégrée à une mosaïque géométrique complexe. Le corps en cuivre épais lui donne une base stable et durable. Chaque minuscule triangle, hexagone et étoile, incrusté à la main, nourrit un effet optique qui joue avec la lumière.",
      es: "Su luminoso khatam dorado nace de una alta proporción de fino hilo de latón integrada en un complejo mosaico geométrico. El cuerpo de cobre grueso le da una base estable y duradera. Cada diminuto triángulo, hexágono y estrella, incrustado a mano, suma a un efecto óptico que juega con la luz.",
      ar: "يُصنع نمط الخاتم الذهبي المضيء بدمج نسبة عالية من أسلاك النحاس الأصفر الدقيقة في فسيفساء هندسية معقدة. وتوفر قاعدة النحاس السميكة أساسًا مستقرًا ومتينًا يضمن طول عمر هذا الفن الدقيق. كل مثلث صغير وسداسي ونجمة، مرصعة يدويًا، تساهم في تأثير بصري ساحر يتلاعب بالضوء.",
      fa: "خاتم طلایی و درخشان آن از به‌کارگیری میزان بالای سیم‌های ظریف برنج در موزاییکی هندسی و پیچیده پدید آمده است. زیرساخت مس ضخیم پایه‌ای استوار و ماندگار برای این هنر ظریف فراهم می‌کند. هر مثلث، شش‌ضلعی و ستارهٔ ریز که با دست نشانده شده، جلوه‌ای چشم‌نواز می‌آفریند که با نور بازی می‌کند."
    },
    dimensions: {
      en: "Height 55 cm (21.7 in) · diameter 21 cm (8.3 in)",
      fr: "Hauteur 55 cm · diamètre 21 cm",
      es: "Altura 55 cm · diámetro 21 cm",
      ar: "الارتفاع 55 سم · القطر 21 سم",
      fa: "ارتفاع ۵۵ سانتی‌متر · قطر ۲۱ سانتی‌متر"
    },
    packaging: "",
    additional: {
      en: "Design motif: golden khatam pattern, geometric and stellar.\nProvenance: fully documented and verified by ARTRA.",
      fr: "Motif : khatam doré, géométrique et étoilé.\nProvenance : entièrement documentée et vérifiée par ARTRA.",
      es: "Motivo: khatam dorado, geométrico y estrellado.\nProcedencia: totalmente documentada y verificada por ARTRA.",
      ar: "الزخرفة: نمط الخاتم الذهبي (هندسي ونجومي).\nالمصدر والأصالة: موثق بالكامل ومعتمد من ARTRA.",
      fa: "نقش: خاتم طلایی، هندسی و ستاره‌ای.\nاصالت: به‌طور کامل مستند و تأییدشده از سوی آرترا."
    },
    care: {
      en: "Keep out of direct sun and away from heaters and damp. Dust with a soft brush or a dry cloth; never wash it or use polish or solvents.",
      fr: "Tenez à l'abri du soleil direct, des radiateurs et de l'humidité. Dépoussiérez au pinceau doux ou au chiffon sec ; ne la lavez jamais et n'utilisez ni produit lustrant ni solvant.",
      es: "Manténgala lejos del sol directo, de la calefacción y de la humedad. Quite el polvo con un pincel suave o un paño seco; nunca la lave ni use abrillantadores o disolventes.",
      ar: "أبعده عن أشعة الشمس المباشرة والمدافئ والرطوبة. أزل الغبار بفرشاة ناعمة أو قطعة قماش جافة، ولا تغسله أبدًا ولا تستخدم مواد التلميع أو المذيبات.",
      fa: "از آفتاب مستقیم، بخاری و رطوبت دور نگه دارید. با قلم‌موی نرم یا پارچهٔ خشک گردگیری کنید؛ هرگز نشویید و از براق‌کننده یا حلّال استفاده نکنید."
    },
    returns: "",
    updated: ""
  },
  {
    // A new piece (it takes the place of the sample khatam casket). Shown from its photographs.
    key: "",
    slug: "bulbul-and-gul",
    city: "isfahan",
    name: { en: "Bulbul & Gul", fr: "Bulbul & Gul", es: "Bulbul & Gul", ar: "بلبل و گل", fa: "بلبل و گل" },
    category: { en: "Lacquer painting", fr: "Peinture laquée", es: "Pintura lacada", ar: "الرسم اللكري", fa: "نقاشی لاکی" },
    id: "",
    photo: "/photos/bulbul-and-gul.jpg",
    // details: [the picture beside the story, the close-up]
    details: ["/photos/bulbul-and-gul-iris.jpg", "/photos/bulbul-and-gul-birds.jpg"],
    certified: true,        // shows the "ARTRA Certified Heritage" seal by the name
    certificate: "",        // its certificate number (ARX-…), once issued: adds a link to the public check
    artist: { en: "Master Jalil Jokar", fr: "Maître Jalil Jokar", es: "Maestro Jalil Jokar", ar: "الأستاذ جليل جوكار", fa: "استاد جلیل جوکار" },
    artistNote: {
      en: "Faculty member, Art University of Isfahan. Grade 1 Art Certificate from Iran's Ministry of Culture; International Award for Creativity and Innovation in Islamic Art (IRCICA, 2015).",
      fr: "Enseignant à l'Université d'art d'Ispahan. Certificat d'art de premier degré du ministère iranien de la Culture ; Prix international de la créativité et de l'innovation dans l'art islamique (IRCICA, 2015).",
      es: "Profesor de la Universidad de Arte de Isfahán. Certificado de Arte de primer grado del Ministerio de Cultura de Irán; Premio Internacional a la Creatividad y la Innovación en el Arte Islámico (IRCICA, 2015).",
      ar: "عضو هيئة التدريس في جامعة الفن في أصفهان. حائز على شهادة الفن من الدرجة الأولى من وزارة الثقافة الإيرانية، والجائزة الدولية للإبداع والابتكار في الفن الإسلامي (إرسيكا، 2015).",
      fa: "عضو هیئت علمی دانشگاه هنر اصفهان. دارای نشان درجهٔ یک هنری از وزارت فرهنگ و ارشاد اسلامی و جایزهٔ بین‌المللی خلاقیت و نوآوری در هنر اسلامی (ایرسیکا، ۲۰۱۵)."
    },
    origin: { en: "Isfahan, Iran", fr: "Ispahan, Iran", es: "Isfahán, Irán", ar: "أصفهان، إيران", fa: "اصفهان، ایران" },
    history: {
      en: "Inspired by a ghazal from Rumi's Divan of Shams Tabrizi, whose central verse reads \"Look at the flower within the nightingale's soul, and from the flower, gaze upon the Universal Intellect\", this piece is a deep dive into mystical symbolism. The iris, painted in curves that echo the eternal boteh jegheh of the background, first catches the eye. Look closer at its petals and leaves, and tiny nightingales appear, singing and soaring. It tells of an eternal love: the nightingale, consumed by its passion for the flower, gives its life, and the flower blooms from its essence, carrying the nightingale's spirit in an unending cycle of life. The signature, \"Hu al-Jalil '95\", follows a Safavid tradition in which artists humbly presented themselves as mere conduits of divine creation.",
      fr: "Inspirée d'un ghazal du Divân de Shams de Tabriz de Rûmî, dont le vers central dit « Regarde la fleur dans l'âme du rossignol, et de la fleur, contemple l'Intellect universel », cette œuvre plonge au cœur du symbolisme mystique. L'iris, peint en courbes qui répondent au boteh jegheh éternel du fond, attire d'abord le regard. Approchez-vous de ses pétales et de ses feuilles : de minuscules rossignols apparaissent, chantant et s'envolant. Elle raconte un amour éternel : le rossignol, consumé par sa passion pour la fleur, donne sa vie, et la fleur éclot de son essence, portant l'âme du rossignol dans un cycle de vie sans fin. La signature, « Hu al-Jalil 95 », suit une tradition safavide où l'artiste se présentait humblement comme un simple instrument de la création divine.",
      es: "Inspirada en un gazal del Diván de Shams de Tabriz de Rumi, cuyo verso central dice «Mira la flor en el alma del ruiseñor, y desde la flor, contempla el Intelecto universal», esta obra es una inmersión en el simbolismo místico. El lirio, pintado con curvas que responden al eterno boteh jegheh del fondo, atrapa primero la mirada. Al acercarse a sus pétalos y hojas, aparecen diminutos ruiseñores que cantan y vuelan. Narra un amor eterno: el ruiseñor, consumido por su pasión por la flor, entrega su vida, y la flor brota de su esencia, llevando el espíritu del ruiseñor en un ciclo de vida sin fin. La firma, «Hu al-Jalil 95», sigue una tradición safávida en la que los artistas se presentaban con humildad como simples instrumentos de la creación divina.",
      ar: "مستوحاة من غزل من ديوان شمس تبريزي لجلال الدين الرومي، مع البيت المركزي: «انظر إلى الزهرة في روح البلبل، ومن الزهرة، انظر إلى العقل الكلي»، تُعد هذه القطعة غوصًا عميقًا في الرمزية الصوفية. تلتقط زهرة السوسن، المرسومة بمنحنيات متناغمة تعكس «بته جقه» الأبدية في الخلفية، عين المشاهد في البداية. ومع ذلك، عند الفحص الدقيق للبتلات والأوراق، تُكشف عن بلابل صغيرة تحلق وتغني. يروي هذا المشهد البصري الحب الأبدي حيث يستهلك البلبل شغفه بالزهرة، فيُضحي بحياته، لتزهر الزهرة من جوهره، وتجسد روح البلبل في دورة حياة لا تنتهي. يلتزم التوقيع، «هو الجليل ٩٥»، بتقليد صفوي حيث قدم الفنانون أنفسهم بتواضع كمجرد قنوات للإبداع الإلهي.",
      fa: "این اثر، برگرفته از غزلی از دیوان شمس مولانا، سفری است به ژرفای نمادهای عرفانی. نخست زنبق، که با منحنی‌هایی هم‌آهنگ با بتهٔ جقهٔ جاودانِ زمینه نقش شده، چشم را می‌گیرد. اما با نگاهی نزدیک‌تر به گلبرگ‌ها و برگ‌ها، بلبل‌هایی کوچک پدیدار می‌شوند که می‌خوانند و پرواز می‌کنند. این تصویر روایت عشقی جاودانه است: بلبل، سوخته از شوق گل، جان می‌بازد و گل از جوهر او می‌شکفد و روح بلبل را در چرخه‌ای بی‌پایان از زندگی در خود دارد. رقم «هو الجلیل ۹۵» پیرو سنتی صفوی است که در آن هنرمند فروتنانه خود را تنها واسطهٔ آفرینش الهی می‌دانست."
    },
    description: {
      en: "An iris painted in lacquer on a Yazd termeh, after a verse of Rumi: \"Look at the flower within the nightingale's soul.\" Come closer, and tiny nightingales sing among its petals and leaves.",
      fr: "Un iris peint à la laque sur un termeh de Yazd, d'après un vers de Rûmî : « Regarde la fleur dans l'âme du rossignol. » Approchez-vous : de minuscules rossignols chantent parmi ses pétales et ses feuilles.",
      es: "Un lirio pintado en laca sobre un termeh de Yazd, a partir de un verso de Rumi: «Mira la flor en el alma del ruiseñor». Acérquese: diminutos ruiseñores cantan entre sus pétalos y hojas.",
      ar: "زهرة سوسن مرسومة بفن اللكر على قماش ترمة من يزد، مستوحاة من بيت للرومي: «انظر إلى الزهرة في روح البلبل». اقترب، فبين بتلاتها وأوراقها بلابل صغيرة تغني.",
      fa: "زنبقی به نقاشی لاکی بر ترمهٔ یزد، برگرفته از غزلی از مولانا. نزدیک‌تر بیایید: در میان گلبرگ‌ها و برگ‌هایش بلبل‌هایی کوچک آواز می‌خوانند."
    },
    medium: {
      en: "Hand-made mineral pigments on an 8 mm lacquer termeh canvas",
      fr: "Pigments minéraux faits main sur une toile de termeh laquée de 8 mm",
      es: "Pigmentos minerales hechos a mano sobre un lienzo de termeh lacado de 8 mm",
      ar: "أصباغ معدنية يدوية الصنع على قماش ترمة لكري سميك 8 مم",
      fa: "رنگدانه‌های معدنی دست‌ساز روی بوم ترمهٔ لاکی ۸ میلی‌متری"
    },
    materialNote: {
      en: "The piece is painted on an 8 mm lacquer termeh canvas, an invention of Master Jokar himself. It is made with authentic Hashemi termeh from Yazd, woven with the ancient boteh jegheh, a motif of eternity, and prepared by new methods that keep it from yellowing or cracking, so that with proper care it lasts for generations. Following Safavid principles, the master makes every pigment by hand from natural minerals, both opaque and translucent, for colours that stay vivid.",
      fr: "L'œuvre est peinte sur une toile de termeh laquée de 8 mm, une invention du maître Jokar lui-même. Elle est faite d'un authentique termeh Hashemi de Yazd, tissé du très ancien boteh jegheh, motif d'éternité, et préparée selon de nouvelles méthodes qui l'empêchent de jaunir ou de se fendiller : bien entretenue, elle traverse les générations. Fidèle aux principes safavides, le maître fabrique chaque pigment à la main à partir de minéraux naturels, opaques comme translucides, pour des couleurs qui restent vives.",
      es: "La obra está pintada sobre un lienzo de termeh lacado de 8 mm, una invención del propio maestro Jokar. Está hecho con auténtico termeh Hashemi de Yazd, tejido con el antiguo boteh jegheh, motivo de eternidad, y preparado con nuevos métodos que evitan que amarillee o se agriete, de modo que, bien cuidado, perdura por generaciones. Fiel a los principios safávidas, el maestro elabora a mano cada pigmento a partir de minerales naturales, opacos y translúcidos, para colores que se mantienen vivos.",
      ar: "رُسمت هذه اللوحة على قماش ترمة لكري سميك 8 مم، وهو ابتكار أصيل للأستاذ جوكار نفسه. صُنع من قماش الترمة الهاشمي الأصيل من يزد، الذي يتميز بزخرفة «بته جقه» القديمة الرامزة إلى الخلود، ويُعدّ بطرق جديدة تضمن عدم اصفراره أو تشققه مع مرور الوقت، مما يضمن طول عمره الاستثنائي مع العناية الصحيحة. ويلتزم الأستاذ جوكار بمبادئ العصر الصفوي في إعداد المواد، فيصنع جميع الأصباغ يدويًا من المعادن الطبيعية، المعتمة منها والشفافة، لألوان نابضة بالحياة ودائمة.",
      fa: "این اثر بر بوم ترمهٔ لاکی ۸ میلی‌متری نقش شده که ابداع خود استاد جوکار است. این بوم از ترمهٔ هاشمی اصیل یزد با نقش کهن بتهٔ جقه، نماد جاودانگی، ساخته و با روش‌هایی نو آماده می‌شود که از زرد شدن و ترک خوردن آن جلوگیری می‌کند؛ پس با نگهداری درست، نسل‌ها پایدار می‌ماند. استاد به پیروی از اصول دورهٔ صفوی همهٔ رنگدانه‌ها را، چه مات و چه شفاف، با دست از مواد معدنی طبیعی می‌سازد تا رنگ‌ها همیشه زنده بمانند."
    },
    dimensions: "",
    packaging: "",
    additional: {
      en: "Signature: \"Hu al-Jalil '95\" (The Majestic One, '95), a traditional Persian calligraphic signature.\nCollections: Master Jokar's works are held in the National Museum of Armenia, the Treasury of Iran's Academy of Arts, and private collections in Norway, Germany and the USA.\nProvenance: fully documented and verified by ARTRA.",
      fr: "Signature : « Hu al-Jalil 95 » (Le Majestueux, 95), une signature calligraphique persane traditionnelle.\nCollections : les œuvres du maître Jokar se trouvent au Musée national d'Arménie, au Trésor de l'Académie des arts d'Iran et dans des collections privées en Norvège, en Allemagne et aux États-Unis.\nProvenance : entièrement documentée et vérifiée par ARTRA.",
      es: "Firma: «Hu al-Jalil 95» (El Majestuoso, 95), una firma caligráfica persa tradicional.\nColecciones: las obras del maestro Jokar se encuentran en el Museo Nacional de Armenia, el Tesoro de la Academia de las Artes de Irán y colecciones privadas en Noruega, Alemania y Estados Unidos.\nProcedencia: totalmente documentada y verificada por ARTRA.",
      ar: "التوقيع: «هو الجليل ٩٥» (العظيم، ٩٥) – توقيع خطي فارسي تقليدي.\nالمجموعات: تزين أعمال الأستاذ جوكار المتحف الوطني لأرمينيا، وخزانة أكاديمية الفنون الإيرانية، ومجموعات خاصة في النرويج وألمانيا والولايات المتحدة الأمريكية.\nالمصدر والأصالة: موثق بالكامل ومعتمد من ARTRA.",
      fa: "رقم: «هو الجلیل ۹۵»، رقمی خوشنویسانه به سنت ایرانی.\nمجموعه‌ها: آثار استاد جوکار در موزهٔ ملی ارمنستان، خزانهٔ فرهنگستان هنر ایران و مجموعه‌های خصوصی در نروژ، آلمان و آمریکا نگهداری می‌شود.\nاصالت: به‌طور کامل مستند و تأییدشده از سوی آرترا."
    },
    care: {
      en: "Keep out of direct sun and away from heaters and damp. Dust the frame and glass with a soft, dry cloth; never use water or solvents on the painting.",
      fr: "Tenez à l'abri du soleil direct, des radiateurs et de l'humidité. Dépoussiérez le cadre et le verre avec un chiffon doux et sec ; n'utilisez jamais d'eau ni de solvant sur la peinture.",
      es: "Manténgala lejos del sol directo, de la calefacción y de la humedad. Quite el polvo del marco y el cristal con un paño suave y seco; nunca use agua ni disolventes sobre la pintura.",
      ar: "أبعدها عن أشعة الشمس المباشرة والمدافئ والرطوبة. أزل الغبار عن الإطار والزجاج بقطعة قماش ناعمة وجافة، ولا تستخدم الماء أو المذيبات على اللوحة أبدًا.",
      fa: "از آفتاب مستقیم، بخاری و رطوبت دور نگه دارید. قاب و شیشه را با پارچهٔ نرم و خشک گردگیری کنید؛ هرگز آب یا حلّال روی نقاشی به کار نبرید."
    },
    returns: "",
    updated: ""
  },
  {
    // A new piece (it takes the place of the sample brass tray). Shown from its photograph.
    key: "",
    slug: "golden-khatam-vase",
    city: "",
    name: { en: "Golden Khatam Vase", fr: "Vase en khatam doré", es: "Jarrón de khatam dorado", ar: "مزهرية خاتم ذهبية", fa: "گلدان خاتم طلایی" },
    category: { en: "Khatam inlay", fr: "Marqueterie khatam", es: "Taracea khatam", ar: "تطعيم الخاتم", fa: "خاتم‌کاری" },
    id: "",
    photo: "/photos/golden-khatam-vase.jpg",
    cutout: "/photos/golden-khatam-vase-cutout.webp",
    certified: true,
    certificate: "",
    artist: { en: "Master Manouchehr Khadem Mellat", fr: "Maître Manouchehr Khadem Mellat", es: "Maestro Manouchehr Khadem Mellat", ar: "الأستاذ منوشهر خادم‌ملت", fa: "استاد منوچهر خادم ملت" },
    artistNote: {
      en: "Recipient of the UNESCO Award of Excellence for Handicrafts, and holder of the Grade 1 Art Certificate from Iran's Ministry of Culture.",
      fr: "Lauréat du Prix d'excellence de l'UNESCO pour l'artisanat, et titulaire du Certificat d'art de premier degré du ministère iranien de la Culture.",
      es: "Galardonado con el Premio de Excelencia de la UNESCO para la Artesanía y titular del Certificado de Arte de primer grado del Ministerio de Cultura de Irán.",
      ar: "حائز على جائزة اليونسكو للتميز في الحرف اليدوية، وحاصل على شهادة الفن من الدرجة الأولى من وزارة الثقافة الإيرانية.",
      fa: "دارندهٔ نشان مرغوبیت یونسکو برای صنایع دستی و نشان درجهٔ یک هنری از وزارت فرهنگ و ارشاد اسلامی."
    },
    origin: { en: "Iran", fr: "Iran", es: "Irán", ar: "إيران", fa: "ایران" },
    history: {
      en: "This exquisite vase is a stunning example of khatamkari, the ancient Persian art of marquetry, brought to life by the renowned Master Manouchehr Khadem Mellat. A recipient of the UNESCO Award of Excellence for Handicrafts and holder of the Grade 1 Art Certificate from Iran's Ministry of Culture, his work represents the pinnacle of this intricate art. More than a decorative object, it is a labour of profound skill, precision and artistic heritage, reflecting centuries of Persian craftsmanship, and a rare addition to any collection that seeks elegance, historical depth and the assurance of a master's hand.",
      fr: "Ce vase raffiné est un exemple saisissant de khatamkari, l'art ancien de la marqueterie persane, porté à la vie par le célèbre maître Manouchehr Khadem Mellat. Lauréat du Prix d'excellence de l'UNESCO pour l'artisanat et titulaire du Certificat d'art de premier degré du ministère iranien de la Culture, il incarne le sommet de cet art minutieux. Plus qu'un objet décoratif, c'est une œuvre d'un savoir-faire, d'une précision et d'un héritage profonds, reflet de siècles d'artisanat persan, qui rejoint rarement une collection : celle qui cherche l'élégance, la profondeur historique et l'assurance de la main d'un maître.",
      es: "Este exquisito jarrón es un ejemplo deslumbrante del khatamkari, el antiguo arte persa de la taracea, al que da vida el reconocido maestro Manouchehr Khadem Mellat. Galardonado con el Premio de Excelencia de la UNESCO para la Artesanía y titular del Certificado de Arte de primer grado del Ministerio de Cultura de Irán, su obra representa la cumbre de este arte minucioso. Más que un objeto decorativo, es una obra de profunda destreza, precisión y herencia artística, reflejo de siglos de oficio persa, y una incorporación excepcional para toda colección que busque elegancia, profundidad histórica y la garantía de la mano de un maestro.",
      ar: "تُعد مزهرية الخاتم الذهبية الرائعة هذه مثالًا مذهلًا على فن «خاتم كاري»، وهو فن الترصيع الفارسي العريق، أحياه الأستاذ منوشهر خادم ملت. بصفته حائزًا على جائزة اليونسكو المرموقة للتميز في الحرف اليدوية وحاملًا لشهادة الفن من الدرجة الأولى من وزارة الثقافة الإيرانية، يمثل عمله ذروة هذا الفن المعقد. هذه المزهرية ليست مجرد قطعة زخرفية؛ إنها عمل من المهارة العميقة والدقة والتراث الفني، يعكس قرونًا من الحرفية الفارسية، مما يجعلها إضافة لا تقدر بثمن لأي مجموعة تسعى للأناقة والعمق التاريخي وضمان لمسة الأستاذ.",
      fa: "این گلدان نفیس نمونه‌ای درخشان از خاتم‌کاری، هنر کهن منبت‌کاری ایرانی، است که به دست استاد نامدار منوچهر خادم ملت جان گرفته است. آثار او، دارندهٔ نشان مرغوبیت یونسکو و نشان درجهٔ یک هنری، اوج این هنر ظریف را نشان می‌دهد. این گلدان تنها یک شیء تزئینی نیست؛ حاصل مهارت، دقت و میراث هنری ژرفی است که بازتاب قرن‌ها هنر دست ایرانی است و گنجینه‌ای برای هر مجموعه‌ای که در پی ظرافت، ژرفای تاریخی و اطمینان از دست یک استاد است."
    },
    description: {
      en: "A full-bodied vase in golden khatam, a six-pointed star of inlaid stars at its heart: thousands of hand-laid triangles, hexagons and stars of fine brass wire over thick copper, catching the light.",
      fr: "Un vase ample en khatam doré, une étoile à six branches faite d'étoiles en son cœur : des milliers de triangles, d'hexagones et d'étoiles de fin fil de laiton posés à la main sur un cuivre épais, qui accrochent la lumière.",
      es: "Un jarrón de cuerpo amplio en khatam dorado, con una estrella de seis puntas hecha de estrellas en su centro: miles de triángulos, hexágonos y estrellas de fino hilo de latón colocados a mano sobre cobre grueso, que atrapan la luz.",
      ar: "مزهرية ممتلئة القوام من الخاتم الذهبي، تتوسطها نجمة سداسية من نجوم مرصعة: آلاف المثلثات والسداسيات والنجوم من أسلاك النحاس الأصفر الدقيقة، مرصعة يدويًا على نحاس سميك، تلتقط الضوء.",
      fa: "گلدانی خوش‌اندام از خاتم طلایی که ستاره‌ای شش‌پر از ستاره‌های خاتم در دل آن نشسته است: هزاران مثلث، شش‌ضلعی و ستاره از سیم‌های ظریف برنج که با دست بر مس ضخیم نشانده شده و نور را بازمی‌تاباند."
    },
    medium: {
      en: "Khatam with a high proportion of brass wire, on thick copper",
      fr: "Khatam riche en fil de laiton, sur cuivre épais",
      es: "Khatam con alta proporción de hilo de latón, sobre cobre grueso",
      ar: "خاتم بنسبة عالية من أسلاك النحاس الأصفر على نحاس سميك",
      fa: "خاتم با میزان بالای سیم برنج بر زیرساخت مس ضخیم"
    },
    materialNote: {
      en: "Unlike traditional khatam, its luminous golden khatam is made by working a high proportion of fine brass wire into a complex geometric mosaic. The thick copper body gives it a stable, lasting foundation. Each minute triangle, hexagon and star, inlaid by hand, adds to an optical effect that plays with the light.",
      fr: "Son khatam doré et lumineux naît d'une forte proportion de fin fil de laiton intégrée à une mosaïque géométrique complexe. Le corps en cuivre épais lui donne une base stable et durable. Chaque minuscule triangle, hexagone et étoile, incrusté à la main, nourrit un effet optique qui joue avec la lumière.",
      es: "Su luminoso khatam dorado nace de una alta proporción de fino hilo de latón integrada en un complejo mosaico geométrico. El cuerpo de cobre grueso le da una base estable y duradera. Cada diminuto triángulo, hexágono y estrella, incrustado a mano, suma a un efecto óptico que juega con la luz.",
      ar: "بخلاف الخاتم التقليدي، يُصنع نمط الخاتم الذهبي المضيء بدمج نسبة عالية من أسلاك النحاس الأصفر الدقيقة في فسيفساء هندسية معقدة. وتوفر قاعدة النحاس السميكة أساسًا مستقرًا ومتينًا يضمن طول عمر هذا الفن الدقيق. كل مثلث صغير وسداسي ونجمة، مرصعة يدويًا، تساهم في تأثير بصري ساحر يتلاعب بالضوء.",
      fa: "خاتم طلایی و درخشان آن از به‌کارگیری میزان بالای سیم‌های ظریف برنج در موزاییکی هندسی و پیچیده پدید آمده است. زیرساخت مس ضخیم پایه‌ای استوار و ماندگار برای این هنر ظریف فراهم می‌کند. هر مثلث، شش‌ضلعی و ستارهٔ ریز که با دست نشانده شده، جلوه‌ای چشم‌نواز می‌آفریند که با نور بازی می‌کند."
    },
    dimensions: {
      en: "Height 27 cm (10.6 in) · diameter 20 cm (7.9 in)",
      fr: "Hauteur 27 cm · diamètre 20 cm",
      es: "Altura 27 cm · diámetro 20 cm",
      ar: "الارتفاع 27 سم · القطر 20 سم",
      fa: "ارتفاع ۲۷ سانتی‌متر · قطر ۲۰ سانتی‌متر"
    },
    packaging: "",
    additional: {
      en: "Design motif: golden khatam pattern, geometric and stellar.\nProvenance: fully documented and verified by ARTRA.",
      fr: "Motif : khatam doré, géométrique et étoilé.\nProvenance : entièrement documentée et vérifiée par ARTRA.",
      es: "Motivo: khatam dorado, geométrico y estrellado.\nProcedencia: totalmente documentada y verificada por ARTRA.",
      ar: "الزخرفة: نمط الخاتم الذهبي (هندسي ونجومي).\nالمصدر والأصالة: موثق بالكامل ومعتمد من ARTRA.",
      fa: "نقش: خاتم طلایی، هندسی و ستاره‌ای.\nاصالت: به‌طور کامل مستند و تأییدشده از سوی آرترا."
    },
    care: {
      en: "Keep out of direct sun and away from heaters and damp. Dust with a soft brush or a dry cloth; never wash it or use polish or solvents.",
      fr: "Tenez à l'abri du soleil direct, des radiateurs et de l'humidité. Dépoussiérez au pinceau doux ou au chiffon sec ; ne le lavez jamais et n'utilisez ni produit lustrant ni solvant.",
      es: "Manténgalo lejos del sol directo, de la calefacción y de la humedad. Quite el polvo con un pincel suave o un paño seco; nunca lo lave ni use abrillantadores o disolventes.",
      ar: "أبعدها عن أشعة الشمس المباشرة والمدافئ والرطوبة. أزل الغبار بفرشاة ناعمة أو قطعة قماش جافة، ولا تغسلها أبدًا ولا تستخدم مواد التلميع أو المذيبات.",
      fa: "از آفتاب مستقیم، بخاری و رطوبت دور نگه دارید. با قلم‌موی نرم یا پارچهٔ خشک گردگیری کنید؛ هرگز نشویید و از براق‌کننده یا حلّال استفاده نکنید."
    },
    returns: "",
    updated: ""
  },
  {
    key: "lantern",
    city: "zanjan",
    name: { en: "The Vigil Lantern", fr: "La Lanterne de Veille", es: "El Farol de la Vigilia", ar: "فانوس السهر", fa: "فانوس شب‌زنده‌داری" },
    category: { en: "Silver filigree", fr: "Filigrane d'argent", es: "Filigrana de plata", ar: "التخريم الفضي", fa: "ملیله‌کاری نقره" },
    id: "",
    photo: "",
    artist: "",
    origin: "",
    history: {
      en: "Filigree (malileh) is built from fine twisted silver wire soldered into open lace-like patterns; the city of Zanjan is especially known for it.",
      fr: "Le filigrane (malileh) est fait de fins fils d'argent torsadés, soudés en motifs ajourés comme une dentelle ; la ville de Zanjan en est particulièrement réputée.",
      es: "La filigrana (malileh) se construye con finos hilos de plata retorcidos y soldados en dibujos calados como un encaje; la ciudad de Zanjan es especialmente célebre por ella.",
      ar: "يُصنع التخريم (مليله) من أسلاك فضية رفيعة مجدولة تُلحم في نقوش مفرّغة كالدانتيل، وتشتهر به مدينة زنجان خاصة.",
      fa: "ملیله از مفتول‌های ظریف و تابیدهٔ نقره ساخته می‌شود که به نقش‌هایی مشبک چون تور لحیم می‌شوند؛ شهر زنجان به‌ویژه به آن نامدار است."
    },
    description: {
      en: "Silver wire twisted by hand into vines and teardrops, then gilded, so candlelight falls through it as lace.",
      fr: "Du fil d'argent torsadé à la main en rinceaux et en larmes, puis doré, pour que la lumière des bougies le traverse comme une dentelle.",
      es: "Hilo de plata retorcido a mano en sarmientos y lágrimas y luego dorado, para que la luz de las velas lo atraviese como un encaje.",
      ar: "سلك فضي جُدل باليد على هيئة كروم وقطرات ثم ذُهّب، فيعبره ضوء الشموع كالدانتيل.",
      fa: "مفتول نقره‌ای که با دست به شکل پیچک و اشک تابیده و سپس طلاکاری شده، تا نور شمع چون تور از آن بگذرد."
    },
    medium: { en: "Silver filigree, gilding", fr: "Filigrane d'argent, dorure", es: "Filigrana de plata, dorado", ar: "تخريم فضي، تذهيب", fa: "ملیلهٔ نقره، طلاکاری" },
    dimensions: "",
    packaging: "",
    additional: "",
    care: {
      en: "Handle by the frame, not the wire work. Store wrapped in acid-free tissue to slow tarnish; clean only with a soft brush.",
      fr: "Manipulez par la monture, jamais par le filigrane. Rangez-la dans un papier de soie sans acide pour ralentir le ternissement ; nettoyez seulement au pinceau doux.",
      es: "Sujételo por el armazón, no por la filigrana. Guárdelo envuelto en papel de seda sin ácido para frenar el ennegrecimiento; límpielo solo con un pincel suave.",
      ar: "أمسكه من الإطار لا من التخريم. احفظه ملفوفاً بورق خالٍ من الأحماض لإبطاء الاسوداد، ونظّفه بفرشاة ناعمة فقط.",
      fa: "از قاب بگیرید، نه از ملیله. برای کند کردن تیرگی در کاغذ بی‌اسید بپیچید و نگه دارید؛ فقط با قلم‌موی نرم تمیز کنید."
    },
    returns: "",
    updated: ""
  },
  {
    key: "mirror",
    city: "shiraz",
    name: { en: "The Hall of Light", fr: "La Salle de Lumière", es: "La Sala de la Luz", ar: "قاعة النور", fa: "تالار نور" },
    category: { en: "Mirror mosaic", fr: "Mosaïque de miroirs", es: "Mosaico de espejos", ar: "فسيفساء المرايا", fa: "آینه‌کاری" },
    id: "",
    photo: "",
    artist: "",
    origin: "",
    history: {
      en: "Mirror work (ayeneh-kari) sets small hand-cut pieces of mirror into plaster so that a single light is scattered across a room, as in the halls of Persian palaces and shrines.",
      fr: "L'ayeneh-kari serti de petits éclats de miroir taillés à la main dans le plâtre, pour qu'une seule lumière se disperse dans toute la pièce, comme dans les salles des palais et sanctuaires persans.",
      es: "El ayeneh-kari engasta pequeñas piezas de espejo cortadas a mano en yeso, para que una sola luz se esparza por toda la sala, como en los salones de los palacios y santuarios persas.",
      ar: "الآينه كاري يرصّع قطعاً صغيرة من المرايا المقطوعة يدوياً في الجص، لينتشر ضوء واحد في أرجاء القاعة كما في قاعات القصور والأضرحة الفارسية.",
      fa: "آینه‌کاری تکه‌های کوچک آینهٔ دست‌بریده را در گچ می‌نشاند تا یک نور در سراسر تالار پخش شود، چنان‌که در تالارهای کاخ‌ها و حرم‌های ایرانی."
    },
    description: {
      en: "Hundreds of hand-cut mirror facets set in gilded plaster, each angled a little differently.",
      fr: "Des centaines de facettes de miroir taillées à la main, serties dans un plâtre doré, chacune inclinée un peu différemment.",
      es: "Cientos de facetas de espejo cortadas a mano y engastadas en yeso dorado, cada una con un ángulo ligeramente distinto.",
      ar: "مئات الأوجه من المرايا المقطوعة يدوياً مرصّعة في جص مذهّب، لكلٍّ منها ميل مختلف قليلاً.",
      fa: "صدها تراش آینهٔ دست‌بریده در گچ طلاکاری‌شده، هر یک با زاویه‌ای اندکی متفاوت."
    },
    medium: { en: "Mirror glass on plaster, gilding", fr: "Miroir sur plâtre, dorure", es: "Espejo sobre yeso, dorado", ar: "زجاج مرايا على جص، تذهيب", fa: "آینه روی گچ، طلاکاری" },
    dimensions: "",
    packaging: "",
    additional: "",
    care: {
      en: "Hang on a solid wall away from damp. Dust gently with a soft dry brush; do not spray cleaners onto the piece.",
      fr: "Accrochez sur un mur solide, à l'abri de l'humidité. Dépoussiérez délicatement au pinceau doux et sec ; ne vaporisez aucun nettoyant sur la pièce.",
      es: "Cuélguelo en una pared firme, lejos de la humedad. Quite el polvo con suavidad con un pincel seco; no rocíe limpiadores sobre la pieza.",
      ar: "علّقها على جدار متين بعيداً عن الرطوبة. أزل الغبار برفق بفرشاة ناعمة جافة، ولا ترشّ المنظفات على القطعة.",
      fa: "بر دیواری محکم و دور از رطوبت بیاویزید. با قلم‌موی نرم و خشک به‌آرامی گردگیری کنید؛ پاک‌کننده روی اثر نپاشید."
    },
    returns: "",
    updated: ""
  },
  {
    key: "carpet",
    city: "kashan",
    name: { en: "The Throne Rug", fr: "Le Tapis du Trône", es: "La Alfombra del Trono", ar: "سجادة العرش", fa: "قالیچهٔ تخت" },
    category: { en: "Hand-knotted carpet", fr: "Tapis noué main", es: "Alfombra anudada a mano", ar: "سجادة معقودة يدوياً", fa: "فرش دست‌بافت" },
    id: "",
    photo: "/photos/carpet-silk.jpg",
    artist: "",
    origin: "",
    history: {
      en: "Persian carpets are tied knot by knot on a vertical loom, from a design drawn square by square; the medallion carpets of Kashan and Isfahan are among the most celebrated.",
      fr: "Les tapis persans sont noués nœud après nœud sur un métier vertical, d'après un carton dessiné case par case ; les tapis à médaillon de Kachan et d'Ispahan comptent parmi les plus célèbres.",
      es: "Las alfombras persas se anudan nudo a nudo en un telar vertical, a partir de un diseño dibujado cuadro a cuadro; las alfombras de medallón de Kashán e Isfahán están entre las más célebres.",
      ar: "تُعقد السجاد الفارسي عقدةً عقدة على نول عمودي، وفق تصميم مرسوم مربعًا مربعًا؛ وسجاد الميدالية في كاشان وأصفهان من أشهره.",
      fa: "فرش ایرانی گره به گره بر دار عمودی و از روی نقشه‌ای خانه‌به‌خانه بافته می‌شود؛ فرش‌های ترنج‌دار کاشان و اصفهان از نامدارترین آن‌اند."
    },
    description: {
      en: "An emerald-green field of scrolling vines and flowers around a red star medallion, with ivory arabesque corners and a wine-red border of palmettes between gold guards.",
      fr: "Un champ vert émeraude de rinceaux et de fleurs autour d'un médaillon étoilé rouge, des écoinçons d'arabesques ivoire et une bordure lie-de-vin à palmettes entre des galons dorés.",
      es: "Un campo verde esmeralda de roleos y flores alrededor de un medallón de estrella rojo, con esquinas de arabescos marfil y una cenefa rojo vino de palmetas entre galones dorados.",
      ar: "أرضية خضراء زمردية من الأغصان الملتفة والزهور حول ميدالية نجمية حمراء، بزوايا من الأرابيسك العاجي وإطار أحمر نبيذي من النخيلات بين حواشٍ ذهبية.",
      fa: "زمینه‌ای سبز زمردی از اسلیمی و گل گرد ترنجی ستاره‌ای و لاکی، با لچک‌های اسلیمی شیری و حاشیه‌ای لاکی تیره از بته‌جقه میان حاشیه‌های طلایی."
    },
    medium: { en: "Hand-knotted carpet", fr: "Tapis noué main", es: "Alfombra anudada a mano", ar: "سجادة معقودة يدوياً", fa: "فرش دست‌بافت" },
    dimensions: "",
    packaging: "",
    additional: "",
    care: {
      en: "Keep out of strong sunlight and turn it now and then so it fades evenly. Have it cleaned only by a rug specialist.",
      fr: "Tenez à l'écart d'un fort soleil et tournez-le de temps en temps pour qu'il passe uniformément. Confiez son nettoyage uniquement à un spécialiste du tapis.",
      es: "Manténgala lejos del sol intenso y gírela de vez en cuando para que se aclare de manera uniforme. Hágala limpiar solo por un especialista en alfombras.",
      ar: "أبعدها عن الشمس القوية وأدرها من حين لآخر ليبهت لونها بالتساوي. لا تُنظَّف إلا لدى مختص في السجاد.",
      fa: "از آفتاب تند دور نگه دارید و گاه‌به‌گاه بچرخانید تا یکنواخت رنگ ببازد. شست‌وشو را تنها به متخصص فرش بسپارید."
    },
    returns: "",
    updated: ""
  }
];
