/* Nawla site copy for every page, English and Egyptian Arabic. Loaded after bundle.js; uses Nawla.addStrings. */
(function () {
  'use strict';
  var AR = function (n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var en = {}, ar = {};
  function add(k, e, a) { en[k] = e; ar[k] = a; }

  /* shared */
  add('a11y.skip', 'Skip to content', 'انتقل للمحتوى');
  add('contact.workshop', 'Workshop: 10th of Ramadan City, Egypt (visits by appointment)', 'الورشة: مدينة العاشر من رمضان، مصر (الزيارات بميعاد مسبق)');
  add('footer.tag', 'Wholesale cotton basics, made in Egypt', 'ملابس قطن أساسية جملة، صناعة مصرية');

  /* home */
  add('home.h1', 'Nawla Basics: everyday cotton basics, made in Egypt, sold wholesale to clothing shops', 'نَوْلة: ملابس قطن أساسية يومية، صناعة مصرية، جملة لمحلات الملابس');
  add('who.title', 'Who we work with', 'بنشتغل مع مين');
  add('who.1t', 'Independent clothing shops', 'محلات الملابس المستقلة');
  add('who.1d', 'Family-owned stores with 1 to 5 branches that need reliable basics in every size, all year round.', 'محلات عائلية من فرع لـ ٥ فروع، محتاجة أساسيات ثابتة في كل المقاسات طول السنة.');
  add('who.2t', 'Boutiques & concept stores', 'بوتيكات ومحلات كونسبت');
  add('who.2d', 'Shops that want clean, good-quality basics to sit next to their own designs, or under their own label.', 'محلات عايزة أساسيات نضيفة وجودتها كويسة تتحط جنب تصميماتها، أو تتباع تحت ماركتها.');
  add('who.3t', 'Kids’ & family stores', 'محلات الأطفال والعائلة');
  add('who.3d', 'Stores selling children’s wear from 2 to 12 years, school-season basics and pajamas.', 'محلات بتبيع هدوم أطفال من سنتين لـ ١٢ سنة، وأساسيات المدرسة والبيجامات.');
  add('who.4t', 'Sportswear & loungewear shops', 'محلات الرياضة وملابس البيت');
  add('who.4d', 'Shops that sell hoodies, joggers and home wear, especially before winter, Ramadan and Eid.', 'محلات بتبيع هوديز وجوجر وهدوم بيت، خصوصًا قبل الشتا ورمضان والعيد.');
  add('who.note', 'We serve shops in Greater Cairo, Giza, Alexandria, the Delta (Mansoura, Tanta, Zagazig), the Canal cities and Upper Egypt. We do not sell to individual consumers.', 'بنخدم محلات في القاهرة الكبرى والجيزة والإسكندرية والدلتا (المنصورة وطنطا والزقازيق) ومدن القناة والصعيد. مبنبيعش للمستهلك الفرد.');
  add('why.1d', 'Egyptian cotton, knitted, dyed and sewn in our own workshop. No import delays, no dollar surprises.', 'قطن مصري، بنغزله ونصبغه ونخيطه في ورشتنا. من غير تأخير استيراد ومن غير مفاجآت الدولار.');
  add('why.2d', 'Core colours and sizes are restocked every month, so you can reorder bestsellers without waiting for a new season.', 'الألوان والمقاسات الأساسية بتتجدد كل شهر، تقدر تعيد طلب الأكثر طلبًا من غير ما تستنى موسم جديد.');
  add('why.3d', 'Every piece is folded, tagged with size and fabric, and packed in clear bags, ready for your shelf.', 'كل قطعة متطبقة وعليها تيكت بالمقاس والخامة ومتغلفة في كيس شفاف، جاهزة للرف.');
  add('why.4d', 'Wholesale prices leave room for a typical shop margin of 40–60% at normal Egyptian retail prices.', 'أسعار الجملة بتسيبلك هامش ربح ٤٠–٦٠٪ بأسعار البيع العادية في مصر.');
  add('glance.title', 'Wholesale at a glance', 'الجملة باختصار');
  add('glance.1t', 'Minimum order', 'أقل طلب');
  add('glance.1d', '60 pieces (5 packs of 12), mix any styles and colours. A typical one-branch shop starts with 150 pieces. <a href="wholesale-pricing.html#how-many">Order guide</a>', '٦٠ قطعة (٥ باكتات، كل باكت ١٢ قطعة)، اخلط أي موديلات وألوان. المحل ذو الفرع الواحد غالبًا بيبدأ بـ ١٥٠ قطعة. <a href="wholesale-pricing.html#how-many">دليل الطلب</a>');
  add('glance.2t', 'Delivery', 'التوصيل');
  add('glance.2d', '2–3 working days in Cairo and Giza, 3–5 days to Alexandria and the Delta, 5–7 days to Upper Egypt.', 'من ٢ لـ ٣ أيام عمل في القاهرة والجيزة، ومن ٣ لـ ٥ للإسكندرية والدلتا، ومن ٥ لـ ٧ للصعيد.');
  add('glance.3t', 'Payment', 'الدفع');
  add('glance.3d', '30% deposit to confirm, the rest on delivery. Bank transfer, InstaPay or cash on delivery.', 'عربون ٣٠٪ للتأكيد والباقي عند الاستلام. تحويل بنكي أو إنستا باي أو كاش عند الاستلام.');
  add('glance.4t', 'Exchanges', 'الاستبدال');
  add('glance.4d', 'Size exchange within 14 days for unworn pieces. Any factory defect replaced free.', 'استبدال المقاسات خلال ١٤ يوم للقطع غير المستعملة. أي عيب تصنيع بنبدله مجانًا.');

  /* about */
  add('about.title', 'About Nawla Basics', 'عن نَوْلة');
  add('about.lede', '“Nawla” comes from <span lang="ar" dir="rtl">نَوْل</span>, the Arabic word for a weaving loom. We started with one idea: Egyptian shops should be able to buy good everyday basics made in Egypt, at fair wholesale prices, without waiting for imports.', '«نَوْلة» جاية من كلمة <span lang="ar">نَوْل</span>، يعني ماكينة النسيج. بدأنا بفكرة واحدة: المحلات المصرية تلاقي أساسيات يومية كويسة صناعة مصرية، بسعر جملة عادل، من غير ما تستنى الاستيراد.');
  add('about.story.title', 'Our story', 'حكايتنا');
  add('about.story.1', 'Nawla Basics was founded in 2021 by two textile engineers who had worked for years in Egyptian garment factories. They saw local shop owners struggling with imported basics: prices changing with the exchange rate, sizes running out, and long waits between shipments.', 'نَوْلة اتأسست سنة ٢٠٢١ على إيد مهندسين نسيج اشتغلوا سنين في مصانع ملابس مصرية. شافوا أصحاب المحلات بيعانوا مع الأساسيات المستوردة: أسعار بتتغير مع سعر الصرف، ومقاسات بتخلص، وانتظار طويل بين الشحنات.');
  add('about.story.2', 'They opened a small workshop in 10th of Ramadan City with 12 sewing machines. Today the team is 45 people and makes around 25,000 pieces a month. We still do every step ourselves: cutting, sewing, printing, quality checks and packing.', 'فتحوا ورشة صغيرة في العاشر من رمضان بـ ١٢ ماكينة خياطة. النهارده الفريق ٤٥ فرد وبننتج حوالي ٢٥٬٠٠٠ قطعة في الشهر. لسه بنعمل كل خطوة بنفسنا: القص والخياطة والطباعة وفحص الجودة والتغليف.');
  add('about.s1n', '2021', '٢٠٢١'); add('about.s1l', 'Year founded', 'سنة التأسيس');
  add('about.s2n', '45', '٤٥'); add('about.s2l', 'People in the team', 'فرد في الفريق');
  add('about.s3n', '25,000', '٢٥٬٠٠٠'); add('about.s3l', 'Pieces a month', 'قطعة في الشهر');
  add('about.bel.title', 'What we believe', 'إيه اللي بيفرق معانا');
  add('about.b1t', 'Basics done properly', 'أساسيات متعمولة صح');
  add('about.b1d', 'Firm collars, straight side seams, fabric that keeps its shape after many washes.', 'رقبة ثابتة، وخياطة جنب مستقيمة، وقماش بيحافظ على شكله بعد غسيل كتير.');
  add('about.b2t', 'Partners, not just buyers', 'شركاء مش مجرد مشترين');
  add('about.b2d', 'We grow when the shops we supply grow, so we help them choose the right sizes and colours for their area.', 'إحنا بنكبر لما المحلات اللي بنورّدلها تكبر، فبنساعدها تختار المقاسات والألوان المناسبة لمنطقتها.');
  add('about.b3t', 'Local first', 'المحلي الأول');
  add('about.b3d', 'Egyptian cotton, Egyptian workers, Egyptian shops. Shorter supply chains mean steadier prices.', 'قطن مصري، وعمال مصريين، ومحلات مصرية. سلاسل توريد أقصر يعني أسعار أثبت.');
  add('about.b4t', 'Honest terms', 'شروط واضحة');
  add('about.b4d', 'Clear minimums, clear delivery times, and size exchanges without arguments.', 'حد أدنى واضح، ومواعيد توصيل واضحة، واستبدال مقاسات من غير جدال.');
  add('about.q.title', 'Quality & production', 'الجودة والتصنيع');
  add('about.q1t', 'Fabrics', 'الخامات');
  add('about.q1d', '100% Egyptian combed cotton (180 and 220 gsm), cotton-elastane for women’s fits, and brushed cotton fleece for winter.', '١٠٠٪ قطن مصري مسرّح (١٨٠ و٢٢٠ جرام)، وقطن إيلاستين للموديلات الحريمي، وفليس قطن مبطّن للشتا.');
  add('about.q2t', 'Testing', 'الفحص');
  add('about.q2d', 'Every batch is pre-washed and checked for shrinkage, colour fastness and size measurements before packing.', 'كل دفعة بتتغسل قبل التغليف وبتتفحص من ناحية الانكماش وثبات اللون وقياسات المقاسات.');
  add('about.q3t', 'Sizing', 'المقاسات');
  add('about.q3d', 'Sizes follow one fixed size chart, so a Medium this season fits like a Medium next season.', 'المقاسات بتتبع جدول مقاسات ثابت، فالـ Medium بتاع الموسم ده زي الـ Medium بتاع الموسم الجاي.');
  add('about.q4t', 'Private label', 'ماركتك الخاصة');
  add('about.q4d', 'Capacity for private-label orders: your shop’s own neck label from 300 pieces per style.', 'قدرة على طلبات الماركة الخاصة: تيكت رقبة باسم محلك من ٣٠٠ قطعة للموديل.');
  add('about.close.title', 'We sell wholesale only', 'شغلنا جملة بس');
  add('about.close.lede', 'We don’t sell to consumers directly. All our work is wholesale, with shops and boutiques in every governorate of Egypt.', 'إحنا مش بنبيع للمستهلك مباشرة. شغلنا كله جملة مع المحلات والبوتيكات في كل محافظات مصر.');

  /* products */
  add('prod.title', 'Our products', 'منتجاتنا');
  add('prod.lede', '12 cotton basics for men, women and kids. Wholesale prices per piece in EGP (2026 list). Adult styles come in packs of 12 (S–3XL), kids’ styles in packs of 6 (2–12 years). Minimum: one pack per style.', '١٢ موديل قطن أساسي للرجالي والحريمي والأطفال. أسعار الجملة للقطعة بالجنيه المصري (قائمة ٢٠٢٦). موديلات الكبار باكت ١٢ قطعة (S–3XL) والأطفال باكت ٦ قطع (٢–١٢ سنة). أقل طلب: باكت واحد للموديل.');
  add('prod.men', 'Men', 'رجالي');
  add('prod.women', 'Women', 'حريمي');
  add('prod.kids', 'Kids, 2–12 years', 'أطفال، من ٢ لـ ١٢ سنة');
  add('product.leggings', 'Cotton leggings', 'ليجنز قطن');
  add('product.pajama', 'Pajama set (2 pieces)', 'بيجامة (قطعتين)');
  add('product.schoolpolo', 'School polo', 'بولو مدرسي');
  add('product.kidspj', 'Kids’ pajama set', 'بيجامة أطفال');
  add('sp.gsm180', '180 gsm combed cotton', 'قطن مسرّح ١٨٠ جرام');
  add('sp.gsm200', '200 gsm combed cotton', 'قطن مسرّح ٢٠٠ جرام');
  add('sp.pique', '220 gsm cotton piqué', 'بيكيه قطن ٢٢٠ جرام');
  add('sp.fleece', 'Brushed cotton fleece', 'فليس قطن مبطّن');
  add('sp.terry', 'Cotton terry or fleece', 'قطن تيري أو فليس');
  add('sp.cotel', 'Cotton-elastane', 'قطن إيلاستين');
  add('sp.cotelcut', 'Cotton-elastane, longer cut', 'قطن إيلاستين، قصة أطول');
  add('sp.jersey', 'Soft jersey cotton', 'جيرسيه قطن ناعم');
  add('sp.jerseys', 'Cotton jersey, summer', 'جيرسيه قطن، صيفي');
  add('sp.track', 'Fleece hoodie + joggers', 'هودي فليس + جوجر');
  add('pack.12', 'Pack of 12', 'باكت ١٢ قطعة');
  add('pack.12w', 'Pack of 12, winter', 'باكت ١٢ قطعة، شتوي');
  add('pack.12s', 'Pack of 12 sets', 'باكت ١٢ طقم');
  add('pack.6', 'Pack of 6', 'باكت ٦ قطع');
  add('pack.6s', 'Pack of 6 sets', 'باكت ٦ أطقم');
  [4, 5, 6, 8, 10, 12].forEach(function (n) {
    add('sz.a' + n, 'S–3XL, ' + n + ' colours', 'من S لـ 3XL، ' + AR(n) + ' ألوان');
    add('sz.k' + n, '2–12 years, ' + n + ' colours', 'من ٢ لـ ١٢ سنة، ' + AR(n) + ' ألوان');
  });
  add('sz.ap6', 'S–3XL, 6 prints', 'من S لـ 3XL، ٦ برينتات');
  add('sz.kp6', '2–12 years, 6 prints', 'من ٢ لـ ١٢ سنة، ٦ برينتات');
  add('sz.school', '2–12 years, school colours', 'من ٢ لـ ١٢ سنة، ألوان المدارس');
  add('seas.title', 'Seasons', 'المواسم');
  add('seas.1t', 'Summer', 'الصيف'); add('seas.1d', 'March–August: light tees, polos, shorts sets.', 'من مارس لأغسطس: تيشيرتات خفيفة وبولو وأطقم شورت.');
  add('seas.2t', 'Winter', 'الشتا'); add('seas.2d', 'September–February: hoodies, joggers, tracksuits.', 'من سبتمبر لفبراير: هوديز وجوجر وترنجات.');
  add('seas.3t', 'Ramadan & Eid', 'رمضان والعيد'); add('seas.3d', 'Family pajamas and matching kids’ sets, six weeks before each season.', 'بيجامات للعيلة وأطقم أطفال متماتشة، قبل كل موسم بـ ٦ أسابيع.');
  add('seas.4t', 'Back to school', 'العودة للمدارس'); add('seas.4d', 'July–September: kids’ polos.', 'من يوليو لسبتمبر: بولو أطفال.');
  add('seas.note', 'Fixed size chart every season. Private label (your shop’s own label) from 300 pieces per style. Not sure how much to order? See the <a href="wholesale-pricing.html#how-many">order guide</a>.', 'جدول مقاسات ثابت كل موسم. ماركتك الخاصة (تيكت محلك) من ٣٠٠ قطعة للموديل. مش متأكد تطلب كام؟ شوف <a href="wholesale-pricing.html#how-many">دليل الطلب</a>.');

  /* wholesale */
  add('ws.title', 'Wholesale for shops', 'جملة للمحلات');
  add('ws.lede', 'We sell only to clothing shops, boutiques and stores in Egypt. Here is how ordering, delivery and payment work.', 'بنبيع بس لمحلات الملابس والبوتيكات والمتاجر في مصر. هنا بنشرح إزاي الطلب والتوصيل والدفع.');
  add('ws.many.title', 'How many pieces should I order?', 'أطلب كام قطعة؟');
  add('ws.many.lede', 'Three ready-made first orders, sized to your shop. Change the mix as you like, as long as you keep one pack per style.', 'تلات طلبات أولى جاهزة على حجم محلك. غيّر الخليط زي ما تحب، طالما فيه باكت واحد على الأقل للموديل.');
  add('ws.o1.qty', '60', '٦٠'); add('ws.o1.t', 'Small shop or trial', 'محل صغير أو تجربة');
  add('ws.o1.a', '24 t-shirts', '٢٤ تيشيرت'); add('ws.o1.b', '12 polos', '١٢ بولو'); add('ws.o1.c', '12 joggers', '١٢ جوجر'); add('ws.o1.d', '12 kids’ sets', '١٢ طقم أطفال');
  add('ws.o1.budget', 'About EGP 13,400', 'حوالي ١٣٬٤٠٠ جنيه');
  add('ws.o2.qty', '150', '١٥٠'); add('ws.o2.t', 'One-branch store', 'محل بفرع واحد'); add('ws.o2.flag', 'Most shops', 'أغلب المحلات');
  add('ws.o2.a', '48 t-shirts', '٤٨ تيشيرت'); add('ws.o2.b', '24 polos', '٢٤ بولو'); add('ws.o2.c', '24 hoodies & joggers', '٢٤ هودي وجوجر'); add('ws.o2.d', '24 women’s tops & leggings', '٢٤ بلوزة حريمي وليجنز'); add('ws.o2.e', '30 kids’ pieces', '٣٠ قطعة أطفال');
  add('ws.o2.budget', 'About EGP 32,000 after 5% off', 'حوالي ٣٢٬٠٠٠ جنيه بعد خصم ٥٪');
  add('ws.o3.qty', '300', '٣٠٠'); add('ws.o3.t', '2+ branches or family store', 'محلين أو أكتر أو محل عائلي');
  add('ws.o3.a', '96 t-shirts', '٩٦ تيشيرت'); add('ws.o3.b', '48 polos', '٤٨ بولو'); add('ws.o3.c', '48 hoodies & joggers', '٤٨ هودي وجوجر'); add('ws.o3.d', '48 women’s pieces', '٤٨ قطعة حريمي'); add('ws.o3.e', '60 kids’ pieces', '٦٠ قطعة أطفال');
  add('ws.o3.budget', 'About EGP 61,000 after 10% off', 'حوالي ٦١٬٠٠٠ جنيه بعد خصم ١٠٪');
  add('ws.sizes.title', 'Size split in an adult pack of 12', 'توزيع المقاسات في باكت الكبار ١٢ قطعة');
  add('ws.sizes.note', 'Kids’ packs of 6 hold one piece per age: 2, 4, 6, 8, 10 and 12 years. Restock bestsellers every 3–4 weeks, from 30 pieces.', 'باكت الأطفال ٦ قطع، قطعة لكل سن: ٢ و٤ و٦ و٨ و١٠ و١٢ سنة. جدد الأكثر طلبًا كل ٣–٤ أسابيع، من ٣٠ قطعة.');
  add('ws.steps.title', 'How ordering works', 'إزاي تطلب');
  add('ws.s1t', 'Email us', 'ابعتلنا إيميل'); add('ws.s1d', 'Email us your shop name, city and the styles you want. We send the price list and catalogue within one working day.', 'ابعتلنا اسم محلك ومدينتك والموديلات اللي عايزها. هنبعتلك قايمة الأسعار والكتالوج خلال يوم عمل.');
  add('ws.s2t', 'Choose', 'اختار'); add('ws.s2d', 'Choose styles, colours and sizes. Minimum order is <b>60 pieces</b>, and you can mix everything.', 'اختار الموديلات والألوان والمقاسات. أقل طلب <b>٦٠ قطعة</b> وتقدر تخلط كل حاجة.');
  add('ws.s3t', 'Confirm', 'أكّد'); add('ws.s3d', 'Pay a 30% deposit to confirm. Stock items ship within 2 working days.', 'ادفع عربون ٣٠٪ للتأكيد. الموديلات المتوفرة بتتشحن خلال يومين عمل.');
  add('ws.s4t', 'Receive', 'استلم'); add('ws.s4d', 'Receive the order, check it, and pay the rest on delivery.', 'استلم الطلب وراجعه وادفع الباقي عند الاستلام.');
  add('ws.price.title', 'Pricing', 'الأسعار');
  add('ws.price.lede', 'Prices per piece are on the <a href="products.html">products page</a>. Bigger orders get better prices.', 'أسعار القطعة على <a href="products.html">صفحة المنتجات</a>. الطلبات الأكبر ليها أسعار أحسن.');
  add('ws.del.title', 'Delivery & payment', 'التوصيل والدفع');
  add('ws.d1t', 'Cairo & Giza', 'القاهرة والجيزة'); add('ws.d1d', '2–3 working days, own delivery van.', 'من ٢ لـ ٣ أيام عمل، بعربية التوصيل بتاعتنا.');
  add('ws.d2t', 'Alexandria, Delta, Canal cities', 'الإسكندرية والدلتا ومدن القناة'); add('ws.d2d', '3–5 working days by courier.', 'من ٣ لـ ٥ أيام عمل بشركة شحن.');
  add('ws.d3t', 'Upper Egypt', 'الصعيد'); add('ws.d3d', '5–7 working days by courier.', 'من ٥ لـ ٧ أيام عمل بشركة شحن.');
  add('ws.d4t', 'Payment', 'الدفع'); add('ws.d4d', '30% deposit, rest on delivery. Bank transfer, InstaPay, or cash on delivery.', 'عربون ٣٠٪ والباقي عند الاستلام. تحويل بنكي أو إنستا باي أو كاش عند الاستلام.');
  add('ws.d5t', 'Repeat shops', 'المحلات المتكررة'); add('ws.d5d', 'After 3 paid orders, 30-day payment terms are available.', 'بعد ٣ طلبات مدفوعة، متاح الدفع لحد ٣٠ يوم.');
  add('ws.faq.title', 'FAQ', 'أسئلة متكررة');
  add('ws.q1', 'Can I order fewer than 60 pieces?', 'ينفع أطلب أقل من ٦٠ قطعة؟'); add('ws.a1', 'Not for a first order. Repeat shops can top up bestsellers from 30 pieces.', 'مش في أول طلب. المحلات المتكررة تقدر تكمّل الأكثر طلبًا من ٣٠ قطعة.');
  add('ws.q2', 'Can I get samples first?', 'ينفع آخد عينات الأول؟'); add('ws.a2', 'Yes. We send a sample pack of up to 6 pieces at wholesale price, deducted from your first order.', 'أيوه. بنبعت باكت عينات لحد ٦ قطع بسعر الجملة، وبتتخصم من أول طلب ليك.');
  add('ws.q3', 'What if a size does not sell?', 'لو مقاس مابيتباعش؟'); add('ws.a3', 'Unworn pieces in their bags can be exchanged for other sizes within 14 days of delivery.', 'القطع غير المستعملة في أكياسها تتبدل بمقاسات تانية خلال ١٤ يوم من الاستلام.');
  add('ws.q4', 'Do you sell to individuals or online?', 'بتبيعوا للأفراد أو أونلاين؟'); add('ws.a4', 'No. We sell wholesale to shops only, so we never compete with our own customers.', 'لأ. بنبيع جملة للمحلات بس، علشان ماننافسش عملاءنا.');
  add('ws.q5', 'Can you put my shop’s label on the clothes?', 'ينفع تحطوا ماركة محلي على الهدوم؟'); add('ws.a5', 'Yes, from 300 pieces per style, with about 3 weeks of production time.', 'أيوه، من ٣٠٠ قطعة للموديل، وبتاخد حوالي ٣ أسابيع تصنيع.');

  Nawla.addStrings({ en: en, ar: ar });
})();
