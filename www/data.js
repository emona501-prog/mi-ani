/* מי אני? — מאגר בעלי החיים ומנוע ההבנה של השאלות.
   כל חיה: נתונים עובדתיים (משקל, אורך, גובה, מהירות, תזונה, כשרות, סכנה, רגליים, תכונות, צבעים, יבשות, קול, רמז).
   המנוע מנרמל את השאלה בעברית, מזהה ניחוש / השוואה / תכונה, ומחזיר כן או לא. */
(function (G) {
  'use strict';

  // ---------- נרמול ----------
  const FIN = { 'ך': 'כ', 'ם': 'מ', 'ן': 'נ', 'ף': 'פ', 'ץ': 'צ' };
  function np(s) { return s.replace(/[ךםןףץ]/g, c => FIN[c]).replace(/יי/g, 'י').replace(/וו/g, 'ו'); }
  function norm(s) {
    return np(String(s || '').toLowerCase()
      .replace(/[\u0591-\u05C7]/g, '')
      .replace(/[׳'`’״"]/g, '')
      .replace(/[^\u05D0-\u05EA0-9a-z]+/g, ' '))
      .replace(/\s+/g, ' ').trim();
  }

  // ---------- המאגר ----------
  // A(id, שם, כינויים, תמונה, רמה, מחלקה, סביבה, ק"ג, אורך ס"מ, גובה ס"מ, קמ"ש, תזונה, כשר, סכנה 0-3, רגליים, תכונות, צבעים, יבשות, קול, רמז, קרובים)
  // מחלקה: m יונק, b עוף, f דג, r זוחל, a דו-חי, i חרק, s עכבישאי, k סרטנאי, o רכיכה, w תולעת, j צורב
  // סביבה: L יבשה, S ים, F מים מתוקים, A אוויר, T עצים, U מתחת לאדמה, D מדבר, J יער/ג'ונגל, I קרח וקור, H בית/חווה
  const LIST = [];
  function A(id, n, al, img, lv, c, hab, kg, len, ht, sp, d, k, dg, lg, tags, col, cont, snd, clue, kin) {
    LIST.push({ id, n, al, img, lv, c, hab, kg, len, ht, sp, d, k, dg, lg, t: new Set(tags.split(' ').filter(Boolean)), col: norm(col).split(' '), cont: cont.split(' '), snd, clue, kin: kin || [] });
  }

  // --- רמה 1: מוכרות לכל ילד ---
  A('lion', 'אריה', ['לביאה', 'ארי'], '1f981', 1, 'm', 'L', 190, 200, 120, 80, 'c', 0, 3, 4, 'tail fur mane zoo tanach herd claw whisker cat scary bite longtail noct', 'צהוב חום', 'af as', 'roar', 'קוראים לו מלך החיות');
  A('tiger', 'טיגריס', ['טיגר', 'נמר בנגלי'], '1f405', 1, 'm', 'LJ', 220, 280, 110, 60, 'c', 0, 3, 4, 'tail fur stripe zoo claw whisker cat scary swim rare longtail bite', 'כתום שחור לבן', 'as', 'roar', 'החתול הכי גדול בעולם, עם פסים שחורים');
  A('elephant', 'פיל', ['פילה', 'פילון'], '1f418', 1, 'm', 'LJ', 5000, 600, 320, 40, 'h', 0, 2, 4, 'tail trunk tusk zoo herd bigear smart fat work ride rare swim', 'אפור', 'af as', 'trumpet', 'יש לו חדק ארוך');
  A('giraffe', "ג'ירפה", ['גירף'], '1f992', 1, 'm', 'L', 1200, 450, 520, 56, 'h', 1, 1, 4, 'tail fur spot neck horn zoo herd hoof thin', 'צהוב חום', 'af', '', 'בעלת הצוואר הכי ארוך');
  A('zebra', 'זברה', [], '1f993', 1, 'm', 'L', 350, 240, 140, 65, 'h', 0, 1, 4, 'tail fur stripe mane zoo herd hoof equine', 'שחור לבן', 'af', 'neigh', 'נראית כמו סוס עם פסים');
  A('monkey', 'קוף', ['קופה', 'קופיף'], '1f412', 1, 'm', 'LJT', 10, 60, 60, 40, 'o', 0, 1, 2, 'tail fur zoo herd climb smart ape walk4 hands jump cute longtail tanach', 'חום', 'af as am', 'ooh', 'אוהב בננות ומטפס על עצים');
  A('gorilla', 'גורילה', [], '1f98d', 1, 'm', 'LJ', 160, 170, 170, 40, 'h', 0, 2, 2, 'fur zoo herd climb smart ape walk4 hands scary rare strong', 'שחור', 'af', 'ooh', 'הקוף הכי גדול וחזק, מכה על החזה', ['monkey']);
  A('bear', 'דוב', ['דובה', 'דוב חום', 'דובי'], '1f43b', 1, 'm', 'LJ', 300, 220, 120, 50, 'o', 0, 3, 4, 'fur zoo tanach claw scary climb swim hibern fisheat honeyeat fat hunt bearf bite', 'חום', 'eu as am', 'growl', 'אוהב דבש וישן כל החורף');
  A('panda', 'פנדה', ['דוב פנדה'], '1f43c', 1, 'm', 'LJT', 100, 160, 80, 30, 'h', 0, 1, 4, 'fur claw climb cute rare fat bearf', 'שחור לבן', 'as', '', 'דוב שחור־לבן שאוכל במבוק', ['bear']);
  A('wolf', 'זאב', ['זאבה'], '1f43a', 1, 'm', 'LJD', 40, 130, 80, 60, 'c', 0, 2, 4, 'tail fur zoo il tanach herd dog scary noct bite', 'אפור', 'eu as am', 'howl', 'דומה לכלב, ומיילל אל הירח');
  A('fox', 'שועל', ['שועלה'], '1f98a', 1, 'm', 'LJD', 6, 70, 40, 50, 'o', 0, 1, 4, 'tail fur zoo il tanach dog noct smart dig longtail hunt bite', 'כתום', 'eu as am af au', '', 'ערמומי, עם זנב כתום ועבות');
  A('dog', 'כלב', ['כלבה', 'כלבלב'], '1f415', 1, 'm', 'LH', 25, 90, 60, 45, 'o', 0, 1, 4, 'tail fur pet il tanach dog smart work cute bite swim', 'חום לבן שחור', 'all', 'bark', 'החבר הכי טוב של האדם');
  A('cat', 'חתול', ['חתולה', 'חתלתול'], '1f408', 1, 'm', 'LH', 4, 50, 25, 48, 'c', 0, 0, 4, 'tail fur pet il claw whisker cat climb jump noct cute longtail bite', 'כתום אפור לבן שחור', 'all', 'meow', 'אוהב חלב ותופס עכברים');
  A('mouse', 'עכבר', ['עכברון', 'עכברה'], '1f401', 1, 'm', 'LHU', 0.02, 9, 4, 13, 'o', 0, 0, 4, 'tail fur il tanach rodent noct pest longtail whisker dig bite', 'אפור לבן', 'all', 'squeak', 'קטן ואפור, וחתולים רודפים אחריו');
  A('rabbit', 'ארנב', ['ארנבת', 'שפן', 'ארנבון'], '1f407', 1, 'm', 'LHU', 2, 40, 20, 50, 'h', 0, 0, 4, 'tail fur pet farm il tanach longear jump dig cute whisker', 'לבן אפור חום', 'all', '', 'אוזניים ארוכות ואוהב גזר');
  A('horse', 'סוס', ['סוסה', 'סייח'], '1f40e', 1, 'm', 'LH', 500, 240, 160, 70, 'h', 0, 1, 4, 'tail fur mane farm il tanach hoof ride work herd equine longtail', 'חום שחור לבן', 'all', 'neigh', 'רוכבים עליו והוא דוהר');
  A('donkey', 'חמור', ['אתון', 'עיר'], '1facf', 1, 'm', 'LH', 180, 160, 110, 40, 'h', 0, 0, 4, 'tail fur farm il tanach hoof ride work longear equine', 'אפור', 'all', 'bray', 'עקשן ואפור, עם אוזניים ארוכות');
  A('cow', 'פרה', ['שור', 'עגל', 'עגלה', 'פר'], '1f404', 1, 'm', 'LH', 600, 240, 140, 35, 'h', 1, 1, 4, 'tail fur farm il tanach hoof horn milk eat herd spot bovine fat', 'שחור לבן חום', 'all', 'moo', 'נותנת לנו חלב');
  A('sheep', 'כבשה', ['כבש', 'טלה', 'רחל'], '1f411', 1, 'm', 'LH', 70, 120, 70, 35, 'h', 1, 0, 4, 'tail fur wool farm il tanach hoof milk eat herd cute', 'לבן', 'all', 'baa', 'גוזזים ממנה צמר');
  A('goat', 'עז', ['תיש', 'גדי', 'עיזה'], '1f410', 1, 'm', 'LH', 50, 120, 70, 40, 'h', 1, 0, 4, 'tail fur farm il tanach hoof horn milk eat herd climb beard', 'לבן חום שחור', 'all', 'baa', 'יש לה זקן וקרניים, ונותנת חלב');
  A('pig', 'חזיר', ['חזירה', 'חזרזיר'], '1f416', 1, 'm', 'LH', 150, 150, 80, 17, 'o', 0, 1, 4, 'tail farm tanach hoof eat fat pigf', 'ורוד', 'all', 'oink', 'ורוד, עם חוטם שטוח וזנב מסולסל');
  A('camel', 'גמל', ['נאקה', 'גמלים'], '1f42a', 1, 'm', 'LD', 500, 300, 200, 60, 'h', 0, 1, 4, 'tail fur hump farm il tanach ride work milk herd camelf zoo', 'חום', 'as af', '', 'ספינת המדבר, עם דבשת');
  A('kangaroo', 'קנגורו', ['קנגרו'], '1f998', 1, 'm', 'L', 60, 140, 160, 60, 'h', 0, 1, 2, 'tail fur pouch jump zoo upright herd longtail', 'חום', 'au', '', 'קופץ, ונושא את הגור בכיס');
  A('hedgehog', 'קיפוד', [], '1f994', 1, 'm', 'LJ', 0.8, 22, 10, 7, 'o', 0, 0, 4, 'spike il noct cute hibern bugeat', 'חום', 'eu as af', '', 'מתכדרר לכדור של קוצים');
  A('bat', 'עטלף', ['עטלפים'], '1f987', 1, 'm', 'LA', 0.05, 10, 10, 50, 'o', 0, 1, 2, 'wing fly fur il noct hang herd tanach bugeat scary bite', 'שחור חום', 'all', 'squeak', 'היונק היחיד שעף, וישן הפוך');
  A('rhino', 'קרנף', [], '1f98f', 1, 'm', 'L', 2000, 380, 170, 50, 'h', 0, 3, 4, 'tail horn zoo fat rare scary', 'אפור', 'af as', '', 'יש לו קרן על האף');
  A('hippo', 'היפופוטם', ['סוס יאור', 'היפו', 'בהמות'], '1f99b', 1, 'm', 'LF', 1800, 400, 150, 30, 'h', 0, 3, 4, 'tail zoo swim fat herd scary', 'אפור', 'af', '', 'ענק ושמן, חי בנהר באפריקה ופוער פה ענקי');
  A('deer', 'צבי', ['אייל', 'איילה', 'עופר', 'צביה', 'במבי'], '1f98c', 1, 'm', 'LJ', 70, 150, 100, 70, 'h', 1, 0, 4, 'tail fur horn zoo il tanach hoof herd jump deerf cute', 'חום', 'all', '', 'רץ מהר מאוד, ויש לו קרניים מסועפות');
  A('seal', 'כלב ים', ['כלב הים', 'כלבי ים'], '1f9ad', 1, 'm', 'SLI', 150, 180, 60, 30, 'c', 0, 1, 0, 'swim fur fisheat herd whisker fin tail fat cute', 'אפור', 'po eu am', 'bark', 'חי בים ובקרח, ומוחא כפיים בסנפירים');
  A('dolphin', 'דולפין', ['דולפינים'], '1f42c', 1, 'm', 'S', 150, 250, 60, 55, 'c', 0, 0, 0, 'swim fin tail smart herd jump fisheat il cute', 'אפור', 'all', 'click', 'יונק חכם שקופץ מעל הגלים');
  A('whale', 'לווייתן', ['לוויתן כחול', 'לוויתנים'], '1f40b', 1, 'm', 'S', 100000, 2500, 400, 40, 'c', 0, 1, 0, 'swim fin tail herd tanach migr fat', 'כחול אפור', 'all', 'sing', 'החיה הכי גדולה בעולם');
  A('shark', 'כריש', ['כרישים'], '1f988', 1, 'f', 'S', 700, 400, 100, 50, 'c', 0, 3, 0, 'swim fin tail scary il egg bite', 'אפור', 'all', '', 'דג טורף עם שיניים חדות וסנפיר על הגב');
  A('goldfish', 'דג זהב', ['דג הזהב', 'דגיג', 'דג נוי'], '1f420', 1, 'f', 'FH', 0.1, 12, 6, 5, 'o', 1, 0, 0, 'swim fin tail scale pet egg cute', 'זהוב כתום צהוב', 'all', '', 'דג קטן שמגדלים באקווריום');
  A('octopus', 'תמנון', [], '1f419', 1, 'o', 'S', 15, 100, 40, 40, 'c', 0, 1, 8, 'swim tent ink smart egg il', 'אדום כתום', 'all', '', 'יש לו שמונה זרועות');
  A('jellyfish', 'מדוזה', ['מדוזות'], '1fabc', 1, 'j', 'S', 2, 40, 40, 8, 'c', 0, 2, 0, 'swim tent sting venom il slime', 'שקוף כחול', 'all', '', 'שקופה, צפה בים וצורבת');
  A('crab', 'סרטן', ['סרטן ים'], '1f980', 1, 'k', 'SL', 1, 20, 10, 10, 'o', 0, 1, 10, 'shell pinch swim egg il', 'אדום', 'all', '', 'הולך הצידה ויש לו צבתות');
  A('turtle', 'צב', ['צב יבשה', 'צבה'], '1f422', 1, 'r', 'LF', 5, 30, 15, 0.5, 'h', 0, 0, 4, 'shell tail egg il tanach pet zoo scale crawl', 'ירוק חום', 'all', '', 'איטי, ונושא את הבית על הגב');
  A('croc', 'תנין', ['קרוקודיל', 'אליגטור'], '1f40a', 1, 'r', 'FL', 400, 400, 40, 30, 'c', 0, 3, 4, 'tail scale egg swim zoo scary longtail tanach crawl bite', 'ירוק', 'af as am au', '', 'זוחל ענק עם לסתות חזקות שחי בנהר');
  A('snake', 'נחש', ['נחשים'], '1f40d', 1, 'r', 'LDJ', 3, 150, 5, 15, 'c', 0, 2, 0, 'tail scale egg venom il tanach zoo crawl scary thin bite', 'ירוק חום', 'all', 'hiss', 'אין לו רגליים והוא זוחל');
  A('lizard', 'לטאה', ['חרדון', 'שממית', 'לטאות'], '1f98e', 1, 'r', 'LD', 0.05, 20, 3, 25, 'c', 0, 0, 4, 'tail scale egg il climb bugeat crawl longtail tanach', 'ירוק חום', 'all', '', 'זוחל קטן שיכול להשיר את הזנב');
  A('frog', 'צפרדע', ['קרפדה', 'צפרדעים'], '1f438', 1, 'a', 'FL', 0.05, 8, 6, 8, 'c', 0, 0, 4, 'egg jump swim il tanach bugeat slime noct', 'ירוק', 'all', 'ribbit', 'ירוקה, קופצת ומקרקרת');
  A('rooster', 'תרנגול', ['תרנגולת', 'תרנגולות', 'גבר'], '1f413', 1, 'b', 'LH', 3, 45, 45, 14, 'o', 1, 0, 2, 'tail feath wing beak egg farm il tanach eat fowl', 'אדום חום לבן', 'all', 'crow', 'קורא קוקוריקו בבוקר');
  A('duck', 'ברווז', ['ברווזה', 'ברווזון'], '1f986', 1, 'b', 'FLA', 1.2, 55, 35, 80, 'o', 1, 0, 2, 'tail feath wing beak egg fly swim farm il eat migr waterfowl', 'ירוק חום לבן', 'all', 'quack', 'שוחה באגם ועושה גע־גע');
  A('goose', 'אווז', ['אווזה'], '1fabf', 1, 'b', 'FLA', 4, 85, 60, 70, 'h', 1, 0, 2, 'tail feath wing beak egg fly swim farm il eat migr neck waterfowl', 'לבן אפור חום', 'all', 'honk', 'דומה לברווז אבל גדול יותר, עם צוואר ארוך');
  A('swan', 'ברבור', ['ברבורים'], '1f9a2', 1, 'b', 'FA', 10, 150, 100, 80, 'h', 0, 0, 2, 'tail feath wing beak egg fly swim neck zoo waterfowl', 'לבן', 'eu as am au', '', 'עוף לבן ויפה עם צוואר ארוך ששט באגם');
  A('eagle', 'נשר', ['עיט', 'נשרים'], '1f985', 1, 'b', 'LA', 6, 100, 90, 160, 'c', 0, 1, 2, 'tail feath wing beak egg fly claw il tanach zoo', 'חום לבן', 'all', '', 'מלך העופות, דורס עם טפרים');
  A('owl', 'ינשוף', ['תנשמת', 'ינשופים'], '1f989', 1, 'b', 'LAT', 1.5, 50, 50, 60, 'c', 0, 0, 2, 'tail feath wing beak egg fly claw il tanach noct zoo smart', 'חום', 'all', 'hoot', 'עוף לילה עם עיניים גדולות');
  A('parrot', 'תוכי', ['תוכים'], '1f99c', 1, 'b', 'LATJ', 0.4, 35, 35, 60, 'h', 0, 0, 2, 'tail feath wing beak egg fly pet talk zoo colorful climb smart longtail', 'אדום ירוק כחול צהוב', 'am af au as', 'talk', 'עוף צבעוני שיודע לחקות דיבור');
  A('peacock', 'טווס', ['טווסים'], '1f99a', 1, 'b', 'L', 5, 200, 100, 16, 'o', 0, 0, 2, 'tail feath wing beak egg zoo colorful longtail tanach', 'כחול ירוק', 'as', '', 'פורש זנב ענק וצבעוני כמו מניפה');
  A('penguin', 'פינגווין', ['פינגוין', 'פנגווין'], '1f427', 1, 'b', 'SLI', 25, 100, 100, 10, 'c', 0, 0, 2, 'feath wing beak egg swim fisheat herd upright cute', 'שחור לבן', 'po', '', 'עוף שלא עף, חי בקרח והולך בנדנוד');
  A('flamingo', 'פלמינגו', [], '1f9a9', 1, 'b', 'FLA', 3, 130, 130, 60, 'o', 0, 0, 2, 'tail feath wing beak egg fly herd neck zoo il migr thin', 'ורוד', 'af am as eu', '', 'עוף ורוד שעומד על רגל אחת');
  A('crow', 'עורב', ['עורבים'], '1f426-200d-2b1b', 1, 'b', 'LAT', 0.5, 45, 30, 50, 'o', 0, 0, 2, 'tail feath wing beak egg fly il tanach smart', 'שחור אפור', 'all', 'caw', 'ציפור שחורה שעושה קרע־קרע');
  A('dove', 'יונה', ['יונים', 'תור'], '1f54a-fe0f', 1, 'b', 'LA', 0.3, 32, 20, 90, 'h', 1, 0, 2, 'tail feath wing beak egg fly il tanach herd', 'לבן אפור', 'all', 'coo', 'סמל השלום, הביאה לנח עלה של זית');
  A('bee', 'דבורה', ['דבורים'], '1f41d', 1, 'i', 'LA', 0.0001, 1.5, 0.5, 25, 'h', 0, 1, 6, 'wing fly sting venom honey herd il tanach egg antenna stripe build', 'צהוב שחור', 'all', 'buzz', 'מייצרת דבש ועוקצת');
  A('ant', 'נמלה', ['נמלים'], '1f41c', 1, 'i', 'LU', 0.000005, 0.5, 0.2, 0.3, 'o', 0, 0, 6, 'herd il tanach egg antenna dig pest work build strongish', 'שחור חום', 'all', '', 'קטנטנה וחרוצה, והולכת בשיירה');
  A('butterfly', 'פרפר', ['פרפרים'], '1f98b', 1, 'i', 'LA', 0.0005, 6, 3, 20, 'h', 0, 0, 6, 'wing fly il egg antenna colorful cute', 'כתום צהוב כחול', 'all', '', 'היה פעם זחל, ועכשיו יש לו כנפיים צבעוניות');
  A('ladybug', 'חיפושית משה רבנו', ['פרת משה רבנו', 'חיפושית משה רבינו', 'פרת משה רבינו', 'מושית', 'פרת משה', 'חיפושית משה'], '1f41e', 1, 'i', 'LA', 0.00002, 0.7, 0.4, 5, 'c', 0, 0, 6, 'wing fly il egg antenna spot cute shell', 'אדום שחור', 'all', '', 'חרק אדום קטן עם נקודות שחורות', ['beetle']);
  A('fly', 'זבוב', ['זבובים'], '1fab0', 1, 'i', 'LAH', 0.00001, 0.7, 0.3, 8, 'o', 0, 0, 6, 'wing fly il egg pest gross tanach antenna', 'שחור', 'all', 'buzz', 'חרק מעצבן שמזמזם ונוחת על האוכל');
  A('mosquito', 'יתוש', ['יתושים', 'יתושה'], '1f99f', 1, 'i', 'LA', 0.000003, 0.6, 0.3, 2.5, 'o', 0, 1, 6, 'wing fly il egg pest sting blood antenna noct thin', 'שחור אפור', 'all', 'buzz', 'עוקץ בלילה ומוצץ דם');
  A('roach', "ג'וק", ['תיקן', 'מקק', "ג'וקים"], '1fab3', 1, 'i', 'LH', 0.003, 4, 1, 5, 'o', 0, 0, 6, 'wing il egg pest gross antenna noct', 'חום', 'all', '', 'חרק חום שכולם נגעלים ממנו בבית');
  A('spider', 'עכביש', ['עכבישים'], '1f577-fe0f', 1, 's', 'LH', 0.001, 2, 1, 2, 'c', 0, 1, 8, 'web il egg venom tanach scary bugeat build climb bite', 'שחור חום', 'all', '', 'טווה קורים ויש לו שמונה רגליים');
  A('scorpion', 'עקרב', ['עקרבים'], '1f982', 1, 's', 'LD', 0.03, 8, 3, 5, 'c', 0, 2, 8, 'tail sting venom il tanach pinch scary noct', 'צהוב שחור חום', 'all', '', 'עוקץ עם הזנב ויש לו צבתות');
  A('snail', 'חילזון', ['שבלול', 'חלזון'], '1f40c', 1, 'o', 'L', 0.02, 5, 3, 0.05, 'h', 0, 0, 0, 'shell slime il egg antenna crawl pest', 'חום', 'all', '', 'איטי מאוד, עם בית מסולסל על הגב');
  A('worm', 'תולעת', ['שלשול', 'תולעים'], '1fab1', 1, 'w', 'LU', 0.005, 10, 0.5, 0.1, 'h', 0, 0, 0, 'slime il egg dig crawl thin tanach gross', 'ורוד חום', 'all', '', 'ארוכה וורודה, וחיה באדמה');

  // --- רמה 2: למי שמכיר יותר ---
  A('leopard', 'נמר', ['נמרה', 'פנתר'], '1f406', 2, 'm', 'LJT', 60, 190, 70, 58, 'c', 0, 3, 4, 'tail fur spot zoo il tanach claw whisker cat scary climb noct rare longtail bite', 'צהוב שחור', 'af as', 'roar', 'חתול גדול ומנומר שמטפס על עצים');
  A('cricket', 'צרצר', ['חגב', 'ארבה', 'חרגול'], '1f997', 2, 'i', 'L', 0.001, 4, 2, 5, 'h', 0, 0, 6, 'wing jump il egg antenna tanach noct sing', 'ירוק חום', 'all', 'chirp', 'חרק שקופץ ומצרצר בלילה');
  A('rat', 'חולדה', ['עכברוש'], '1f400', 2, 'm', 'LHU', 0.35, 22, 8, 13, 'o', 0, 1, 4, 'tail fur il rodent noct pest longtail whisker gross swim bite', 'אפור חום', 'all', 'squeak', 'דומה לעכבר אבל גדולה, וחיה בביוב', ['mouse']);
  A('boar', 'חזיר בר', ['חזירי בר'], '1f417', 2, 'm', 'LJ', 90, 150, 80, 40, 'o', 0, 2, 4, 'tail fur tusk il hoof herd noct tanach pigf', 'חום שחור', 'eu as af', 'oink', 'חזיר פראי עם חטים, שמסתובב ברחובות חיפה', ['pig']);
  A('koala', 'קואלה', [], '1f428', 2, 'm', 'LT', 10, 75, 75, 10, 'h', 0, 0, 4, 'fur pouch climb cute zoo bigear', 'אפור', 'au', '', 'חמוד ואפור, ישן על עץ אקליפטוס באוסטרליה');
  A('hamster', 'אוגר', ['אוגרים'], '1f439', 2, 'm', 'LHU', 0.12, 14, 6, 6, 'o', 0, 0, 4, 'fur pet rodent noct cute dig whisker', 'חום לבן זהוב', 'as eu', '', 'מכרסם קטן שרץ בגלגל ואוגר אוכל בלחיים');
  A('polar', 'דוב קוטב', ['דוב לבן', 'דוב הקוטב', 'דוב קוטבי'], '1f43b-200d-2744-fe0f', 2, 'm', 'LIS', 450, 250, 140, 40, 'c', 0, 3, 4, 'fur claw swim scary fisheat rare fat bearf bite', 'לבן', 'po', 'growl', 'דוב לבן שחי בקרח', ['bear']);
  A('squirrel', 'סנאי', ['סנאים'], '1f43f-fe0f', 2, 'm', 'LTJ', 0.4, 22, 15, 20, 'h', 0, 0, 4, 'tail fur rodent climb jump cute longtail', 'חום אדום', 'eu as am', '', 'מכרסם עם זנב עבות שאוסף אגוזים');
  A('turkey', 'תרנגול הודו', ['הודו'], '1f983', 2, 'b', 'LH', 8, 110, 100, 40, 'o', 1, 0, 2, 'tail feath wing beak egg farm il eat fowl', 'חום אדום', 'am', 'gobble', 'עוף גדול שעושים ממנו שניצל');
  A('llama', 'למה', ['לאמה', 'אלפקה'], '1f999', 2, 'm', 'L', 140, 180, 180, 56, 'h', 0, 0, 4, 'tail fur wool neck farm herd work zoo camelf', 'לבן חום', 'am', '', 'דומה לגמל קטן בלי דבשת, ויורקת כשהיא כועסת');
  A('raccoon', 'דביבון', ['רקון'], '1f99d', 2, 'm', 'LJT', 7, 60, 30, 24, 'o', 0, 1, 4, 'tail fur climb noct stripe smart swim longtail', 'אפור שחור', 'am', '', 'נראה כמו שודד עם מסכה שחורה על העיניים');
  A('sloth', 'עצלן', [], '1f9a5', 2, 'm', 'LTJ', 5, 60, 60, 0.3, 'h', 0, 0, 4, 'fur climb hang claw cute swim', 'חום אפור', 'am', '', 'החיה הכי איטית, תלויה הפוך על עץ');
  A('otter', 'לוטרה', ['כלב נהר', 'לוטרת ים'], '1f9a6', 2, 'm', 'FL', 10, 100, 30, 12, 'c', 0, 0, 4, 'tail fur swim fisheat il cute whisker longtail smart', 'חום', 'eu as am af', '', 'שוחה על הגב ואוכלת דגים בנהר');
  A('orangutan', 'אורנגאוטן', ['אורנג אוטן', 'אורנגוטן', 'אורנגוטנג'], '1f9a7', 2, 'm', 'LTJ', 75, 140, 140, 6, 'h', 0, 1, 2, 'fur climb smart ape walk4 hands rare zoo', 'כתום', 'as', 'ooh', 'קוף־אדם כתום עם ידיים ארוכות מאוד', ['monkey']);
  A('skunk', 'בואש', [], '1f9a8', 2, 'm', 'LJ', 3, 60, 25, 16, 'o', 0, 1, 4, 'tail fur stink noct stripe dig longtail', 'שחור לבן', 'am', '', 'שחור־לבן, ומתיז ריח נורא');
  A('beaver', 'בונה', ['בונים'], '1f9ab', 2, 'm', 'FLJ', 20, 100, 30, 8, 'h', 0, 0, 4, 'tail fur rodent swim build noct', 'חום', 'am eu', '', 'מכרסם שבונה סכרים מעצים, עם זנב שטוח');
  A('shrimp', 'שרימפס', ['חסילון', 'שרימפ'], '1f990', 2, 'k', 'S', 0.02, 10, 3, 2, 'o', 0, 0, 10, 'shell swim egg tail antenna il', 'ורוד כתום', 'all', '', 'סרטן קטן וורוד שחי בים');
  A('lobster', 'לובסטר', [], '1f99e', 2, 'k', 'S', 1, 40, 10, 3, 'o', 0, 1, 10, 'shell swim egg tail antenna pinch', 'אדום', 'all', '', 'סרטן ים גדול ואדום עם צבתות ענקיות', ['crab']);
  A('caterpillar', 'זחל', ['זחלים'], '1f41b', 2, 'i', 'LT', 0.003, 5, 1, 0.1, 'h', 0, 0, 16, 'crawl il egg pest', 'ירוק', 'all', '', 'זוחל על עלים, ואחר כך הופך לפרפר');
  A('beetle', 'חיפושית', ['חיפושית זבל', 'חיפושיות'], '1fab2', 2, 'i', 'L', 0.002, 2, 1, 2, 'o', 0, 0, 6, 'wing fly shell il egg antenna', 'ירוק שחור', 'all', '', 'חרק עם שריון קשה ומבריק על הגב');
  A('carp', 'קרפיון', ['דג קרפיון'], '1f41f', 2, 'f', 'F', 3, 50, 20, 12, 'o', 1, 0, 0, 'swim fin tail scale egg eat il farm', 'אפור כחול', 'all', '', 'דג שעושים ממנו גפילטע פיש');

  // --- רמה 3: אתגר ---
  A('oyster', 'צדפה', ['צדפות'], '1f9aa', 3, 'o', 'S', 0.1, 10, 5, 0, 'h', 0, 0, 0, 'shell il egg', 'אפור לבן', 'all', '', 'נסגרת בתוך קונכייה, ולפעמים יש בה פנינה');
  A('squid', 'דיונון', ['קלמארי', 'קלמרי'], '1f991', 3, 'o', 'S', 1, 50, 15, 35, 'c', 0, 0, 10, 'swim tent ink egg il fin', 'ורוד אדום', 'all', '', 'דומה לתמנון, אבל עם עשר זרועות וגוף מאורך');
  A('puffer', 'אבו נפחא', ['דג נפוח', 'דג בלון', 'נפוחית'], '1f421', 3, 'f', 'S', 1, 30, 20, 3, 'c', 0, 2, 0, 'swim fin tail egg venom spike il', 'צהוב חום', 'all', '', 'דג שמתנפח לכדור קוצני כשמפחידים אותו');
  A('buffalo', 'תאו', ["ג'מוס", 'באפלו', 'תאו מים'], '1f403', 3, 'm', 'LF', 700, 270, 170, 50, 'h', 1, 2, 4, 'tail fur horn hoof herd farm il milk swim bovine', 'שחור אפור', 'as af', 'moo', 'דומה לפרה שחורה וגדולה עם קרניים רחבות, ואוהב בוץ');
  A('bison', 'ביזון', ['ביסון'], '1f9ac', 3, 'm', 'L', 800, 320, 180, 55, 'h', 1, 2, 4, 'tail fur horn hoof herd hump rare bovine', 'חום', 'am eu', '', 'שור פרא ענק ושעיר מהערבות של אמריקה');
  A('moose', 'מוס', ['אייל קורא', 'אייל הקורא'], '1face', 3, 'm', 'LJF', 500, 280, 200, 55, 'h', 1, 2, 4, 'tail fur horn hoof swim deerf', 'חום', 'am eu', '', 'האייל הכי גדול בעולם, עם קרניים רחבות כמו כפות', ['deer']);
  A('badger', 'גירית', [], '1f9a1', 3, 'm', 'LJU', 10, 80, 30, 25, 'o', 0, 1, 4, 'tail fur dig noct stripe il claw', 'אפור שחור לבן', 'eu as', '', 'חופרת מחילות, עם פסים שחור־לבן על הפנים');
  A('coral', 'אלמוג', ['אלמוגים'], '1fab8', 3, 'j', 'S', 5, 100, 100, 0, 'c', 0, 0, 0, 'il colorful build', 'אדום כתום ורוד', 'all', '', 'נראה כמו צמח או אבן צבעונית בים, אבל הוא בעל חיים');

  // --- עצמים להשוואה בלבד (לא נבחרים למשחק) ---
  function R(id, n, al, kg, len, ht, sp) { LIST.push({ id, n, al, ref: 1, kg, len, ht, sp, d: 'o', dg: 1, c: 'x', hab: 'L', t: new Set(), col: [], cont: [], kin: [], lg: 2 }); }
  R('human', 'אדם', ['בן אדם', 'איש', 'אנשים', 'בני אדם', 'אני', 'אנחנו', 'מבוגר'], 75, 175, 175, 30);
  R('child', 'ילד', ['ילדה', 'תינוק'], 25, 120, 120, 15);
  R('car', 'מכונית', ['אוטו', 'רכב'], 1400, 450, 150, 150);
  R('bus', 'אוטובוס', ['משאית'], 12000, 1200, 320, 100);
  R('house', 'בית', ['בניין'], 100000, 1000, 600, 0);
  R('ball', 'כדור', ['כדורגל'], 0.4, 22, 22, 0);
  R('hand', 'יד', ['כף יד', 'כף היד'], 0.4, 18, 18, 0);
  R('finger', 'אצבע', ['ציפורן'], 0.02, 7, 7, 0);
  R('table', 'שולחן', ['כיסא'], 30, 120, 75, 0);
  R('door', 'דלת', [], 30, 200, 200, 0);

  // שמות חיות שאינן במאגר — כדי לזהות ניחוש (שהוא בהכרח שגוי) גם בלי חיבור לבינה
  const EXTRA = 'יען נמיה צבוע ברדלס פומה יגואר שימפנזה בבון למור טפיר גנו אנטילופה יעל שפן סלע דורבן חפרפרת סוס ים כוכב ים קיפוד ים צלופח סלמון טונה דג חרב אורקה לויתן קטלן ניבתן אריה ים שחף שקנאי חסידה דוכיפת דרור נחליאלי בולבול סנונית זרזיר נקר קוקיה שליו אמו קיוי איגואנה זיקית קוברה צפע פיתון סלמנדרה צרעה דבור שפירית גמל שלמה פשפש קרציה כינה פרעוש נדל מרבה רגלים עלוקה ארמדיל דוב נמלים פלטיפוס ברוזן וומבט דינגו תן קרקל חתול בר לינקס שונר סמור חמוס מרמיטה שרקן גרביל נוטריה פרד פוני יאק אוקפי איל הצפון יחמור ראמ עגור אנפה שלדג בז נצ דיה עוזניה טוקאן קוליברי יסעור אלבטרוס דג דינוזאור ממותה דרקון חד קרן לויתן בלוגה מנטה ריי תריסנית חסילון כריש לויתן ציפור עוף חרק זיקית קנרית פינק תוכון חוחית עפרוני חוגלה פסיון שרקרק בז אדומ עיט זהוב דאה פרס רחמ קורמורן לבנית טבלן אגמיה סופית תמירון חופמי צבי ים דג ליצן דג מלאכ בקלה סרדין אנשובי פורל אמנונ בורי דניס לברק מוסר לוקוס ברקודה מורנה חתול ים חזיר ים חזיר ימ שרקן דגו צינצילה סנאי מעופפ לוטוס'.split(' ');

  const ANIMALS = LIST.filter(a => !a.ref);
  const BY = {}; LIST.forEach(a => BY[a.id] = a);

  // אינדקס שמות
  const NAMES = [];
  LIST.forEach(a => [a.n].concat(a.al).forEach(x => NAMES.push([norm(x), a.id])));
  const EXTRA_SET = new Set();
  (function () { // צירוף שמות דו־מיליים מתוך הרשימה
    const multi = ['שפן סלע', 'סוס ים', 'כוכב ים', 'קיפוד ים', 'דג חרב', 'לויתן קטלן', 'אריה ים', 'גמל שלמה', 'מרבה רגלים', 'דוב נמלים', 'חתול בר', 'איל הצפון', 'חד קרן', 'צבי ים', 'דג ליצן', 'דג מלאכ', 'חתול ים', 'חזיר ים', 'סנאי מעופפ', 'בז אדומ', 'עיט זהוב', 'לויתן בלוגה', 'מנטה ריי'];
    multi.forEach(m => EXTRA_SET.add(norm(m)));
    EXTRA.forEach(w => EXTRA_SET.add(norm(w)));
    const known = new Set(NAMES.map(x => x[0]));
    known.forEach(k => EXTRA_SET.delete(k));
  })();
  NAMES.sort((a, b) => b[0].length - a[0].length);
  const NAME_RE = NAMES.map(([nm, id]) => [new RegExp('(?:^| )(מה|מ|ה|ל|לה|ב|בה|כ|ש|ו|של ה|של|מאשר ה|מאשר|כמו ה|כמו)? ?' + nm + '(?:ימ|ות|ה)?(?= |$)'), id, nm]);

  function findEnt(t) {
    for (const [re, id, nm] of NAME_RE) { const m = re.exec(t); if (m) return { a: BY[id], pre: (m[1] || ''), nm }; }
    return null;
  }

  // ---------- מדדים ----------
  const has = (a, x) => a.t.has(x);
  const hab = (a, x) => a.hab.indexOf(x) >= 0;
  function str(a) { return Math.pow(a.kg, 0.72) * (a.d === 'c' ? 2.5 : a.d === 'o' ? 1.6 : 1) * (has(a, 'strong') ? 3 : 1); }
  const teeth = a => a.c === 'm' || (a.c === 'r' && a.id !== 'turtle') || a.id === 'shark';
  const wild = a => !has(a, 'pet') && !has(a, 'farm');
  const col = c => a => a.col.indexOf(c) >= 0;
  const cont = c => a => a.cont.indexOf(c) >= 0 || (a.cont[0] === 'all' && c !== 'po');
  const snd = (...s) => a => s.indexOf(a.snd) >= 0;

  // ---------- תכונות: [מזהה, תבנית, בדיקה] — הראשונה שמתאימה קובעת ----------
  const W = s => '(?:^| )[והבלש]{0,2}(?:' + s + ')(?= |$)';   // מילה שלמה
  const P = s => '(?:^| )[והבלשמכ]{0,2}(?:' + s + ')';        // תחילת מילה (אחרי אותיות שימוש)
  const F = [
    ['king', 'מלך החיות', a => a.id === 'lion'],
    ['letters', P('מתחיל|נגמר') + '|' + W('אות|אותיות'), null],
    ['eatfish', 'אוכל\\S* דגים|ניזו\\S* מדגים', a => has(a, 'fisheat')],
    ['eatbugs', 'אוכל\\S* (?:חרקים|זבובים|יתושים|נמלים)', a => has(a, 'bugeat')],
    ['hump', 'דבשת|דבשות', a => has(a, 'hump')],
    ['honey', 'דבש', a => has(a, 'honey') || has(a, 'honeyeat')],
    ['shell', 'שריון|קונכי|בית על|קשה על הגב', a => has(a, 'shell')],
    ['upright', 'על שתיים|על שתי רגל|זקוף|זקופה|דו רגלי', a => a.lg === 2 && !has(a, 'walk4')],
    ['on4', 'על ארבע', a => a.lg === 4 || has(a, 'walk4')],
    ['legs4', '(?:ארבע|4) רגל|רגל\\S* ארבע', a => a.lg === 4],
    ['legs2', '(?:שתי|שתיים|שני|2) רגל|רגל\\S* שתיים', a => a.lg === 2],
    ['legs6', '(?:שש|6) רגל', a => a.lg === 6],
    ['legs8', '(?:שמונה|8) רגל', a => a.lg === 8],
    ['legs10', '(?:עשר|10) רגל', a => a.lg === 10],
    ['legsmany', '(?:הרבה|המון|יותר מארבע) רגל', a => a.lg > 4],
    ['hands', W('ידיים|ידים'), a => has(a, 'hands')],
    ['legs', 'רגל', a => a.lg > 0],
    ['longtail', 'זנב ארוך', a => has(a, 'longtail')],
    ['tail', 'זנב', a => has(a, 'tail')],
    ['wings', 'כנפ', a => has(a, 'wing')],
    ['feath', 'נוצ', a => has(a, 'feath')],
    ['fur', 'פרווה|שיער|שעיר|פרוות|צמרירי', a => has(a, 'fur')],
    ['scale', 'קשקש', a => has(a, 'scale')],
    ['horn', W('קרן|קרניים|קרנות'), a => has(a, 'horn')],
    ['stripe', W('פסים') + '|' + P('מפוספס'), a => has(a, 'stripe')],
    ['spot', 'כתמ|נקוד|מנוקד|מנומר|חברבר', a => has(a, 'spot')],
    ['mane', 'רעמ', a => has(a, 'mane')],
    ['trunk', 'חדק', a => has(a, 'trunk')],
    ['neck', 'צוואר', a => has(a, 'neck')],
    ['bigear', 'אוזנ\\S* (?:גדול|ארוכ|ענק)', a => has(a, 'bigear') || has(a, 'longear')],
    ['ears', 'אוזנ', a => a.c === 'm' && !hab(a, 'S') || a.id === 'seal'],
    ['beak', 'מקור', a => has(a, 'beak')],
    ['claw', 'טפר|ציפורנ', a => has(a, 'claw')],
    ['cud', 'גרה', a => (a.k && a.c === 'm') || has(a, 'camelf')],
    ['split', 'מפריס|שסוע', a => (a.k && a.c === 'm') || has(a, 'pigf')],
    ['hoof', 'פרס', a => has(a, 'hoof')],
    ['fin', 'סנפיר', a => has(a, 'fin')],
    ['antenna', 'מחוש', a => has(a, 'antenna')],
    ['tusk', 'חטים|שנהב|ניבים', a => has(a, 'tusk')],
    ['pouch', W('כיס'), a => has(a, 'pouch')],
    ['spike', 'קוצ', a => has(a, 'spike')],
    ['whisker', 'שפמ', a => has(a, 'whisker')],
    ['teeth', W('שן|שיניים|שיני'), a => teeth(a)],
    ['tent', 'זרוע', a => has(a, 'tent')],
    ['pinch', 'צבת', a => has(a, 'pinch')],
    ['beard', W('זקן'), a => has(a, 'beard')],
    ['wool', 'צמר', a => has(a, 'wool')],
    // צבעים
    ['c-white', 'לבנ', col('לבנ')], ['c-black', 'שחור', col('שחור')], ['c-brown', W('חום|חומה|חומים'), col('חומ')],
    ['c-gray', 'אפור', col('אפור')], ['c-yellow', 'צהוב', col('צהוב')], ['c-orange', 'כתומ', col('כתומ')],
    ['c-green', 'ירוק', col('ירוק')], ['c-red', 'אדומ|אדמדמ', col('אדומ')], ['c-pink', 'ורוד', col('ורוד')],
    ['c-blue', 'כחול', col('כחול')], ['c-gold', 'זהוב|זהב', col('זהוב')], ['c-clear', 'שקופ', col('שקופ')],
    ['colorful', 'צבעוני|ססגוני|הרבה צבעים', a => has(a, 'colorful') || a.col.length >= 3],
    // תנועה
    ['fly', W('עף|עפה|עפים|עפות|טס|טסה') + '|' + P('לעוף|מעופפ|עופפ|תעופה|אוויר|שמיים'), a => has(a, 'fly')],
    ['swim', 'שוח|לשחות|שחיי', a => has(a, 'swim')],
    ['climb', 'מטפס|לטפס', a => has(a, 'climb')],
    ['jump', 'קופצ|לקפוץ|מקפצ|מנתר|מדלג', a => has(a, 'jump')],
    ['under', 'מתחת לאדמה|באדמה|בתוך האדמה|מחיל|חופר', a => hab(a, 'U') || has(a, 'dig')],
    ['hang', 'תלוי|הפוך', a => has(a, 'hang')],
    ['run', W('רץ|רצה') + '|' + P('לרוץ|דוהר'), a => a.lg > 0 && a.sp >= 25],
    // סביבה
    ['fresh', 'נהר|אגמ|נחל|מים מתוקים|יאור|ביצות|בריכ', a => hab(a, 'F')],
    ['water', '(?:^| )[והבלש]{0,2}מים(?= |$)|' + P('מימי|רטוב'), a => hab(a, 'S') || hab(a, 'F')],
    ['sea', '(?:^| )(?:ב|ה|מה|ל|שב|וב|בתוך ה|של ה)?ים(?= |$)|' + W('ימי|ימית|ימיים') + '|' + P('אוקיינוס|אוקיאנוס|מעמקי'), a => hab(a, 'S')],
    ['land', 'יבש|על האדמה|על הקרקע|קרקע', a => hab(a, 'L')],
    ['tree', W('עץ|עצים'), a => hab(a, 'T') || has(a, 'climb')],
    ['desert', P('במדבר|מדברי|חיית מדבר') + '|' + W('חול|חולות'), a => hab(a, 'D')],
    ['forest', 'יער|גונגל', a => hab(a, 'J')],
    ['cold', P('קרח|שלג|קוטב|קפוא') + '|' + W('קור|קר|קרים|קרות'), a => hab(a, 'I')],
    ['zoo', 'גן חיות|גן החיות|ספארי|תנכי|זואולוגי|כלוב|פינת חי', a => has(a, 'zoo') || has(a, 'farm') || has(a, 'pet')],
    ['israel', 'בארץ|בישראל|ארץ ישראל|ירושלים', a => has(a, 'il') || has(a, 'pet') || has(a, 'farm')],
    ['af', 'אפריק', cont('af')], ['as', 'אסיה|הודו|סין', cont('as')], ['eu', 'אירופ', cont('eu')],
    ['am', 'אמריק|ארצות הברית', cont('am')], ['au', 'אוסטרלי', cont('au')], ['po', 'אנטארקטי|אנטרקטי', cont('po')],
    ['pet', 'חיית בית|חיות בית|מחמד|בבית|ביתי|בדירה|אקווריום|מגדלים', a => has(a, 'pet')],
    ['farm', P('חווה|אורווה|חקלא|מבוי') + '|' + W('משק|רפת|לול|דיר|כפר|קיבוץ|מושב'), a => has(a, 'farm')],
    ['wild', 'חיית בר|חיות בר|פרא|בטבע|חופשי', a => wild(a)],
    // מחלקות ומשפחות
    ['mammal', 'יונק|מניק|ממליט|יולדת|גורים', a => a.c === 'm'],
    ['bird', P('ציפור|בעל כנף') + '|(?:^| )[וה]?(?:עוף|עופות)(?= |$)', a => a.c === 'b'],
    ['fish', '(?:^| )[וה]?(?:דג|דגים|דגה)(?= |$)', a => a.c === 'f'],
    ['reptile', 'זוחל', a => a.c === 'r' || has(a, 'crawl')],
    ['amph', 'דו חי|דוחי', a => a.c === 'a'],
    ['insect', 'חרק', a => a.c === 'i'],
    ['creepy', 'שרץ|שרצים|רמש|פרוקי', a => 'iskw'.indexOf(a.c) >= 0],
    ['rodent', 'מכרסמ', a => has(a, 'rodent')],
    ['catfam', 'חתולי|משפחת החתול', a => has(a, 'cat')],
    ['dogfam', 'כלבי|משפחת הכלב', a => has(a, 'dog')],
    ['ape', 'קופי אדם|קוף אדם|פרימט|משפחת הקופ|סוג של קוף', a => has(a, 'ape')],
    // תזונה
    ['predator', P('טורפ|דורס|אוכל\\S* (?:חיות|בעלי חיים)|קרניבור') + '|' + W('טרף|צד|צדה|ציד'), a => a.d === 'c' || has(a, 'hunt')],
    ['meat', 'בשר', a => a.d !== 'h'],
    ['herb', 'צמחונ|עשב|צמחים|עלים|ירק|אוכל\\S* רק צמח', a => a.d === 'h'],
    ['omni', 'אוכל\\S* הכל|כל דבר|אוכל\\S* גם', a => a.d === 'o'],
    // כשרות
    ['impure', 'טמא|טרפה|טריפה|אסור\\S* (?:לאכול|באכילה)', a => !a.k],
    ['kosher', 'כשר|טהור|מותר\\S* (?:לאכול|באכילה)', a => !!a.k],
    ['eaten', 'אוכלים|נאכל|מאכל|שניצל|על האש', a => has(a, 'eat')],
    // סכנה ואופי
    ['venom', 'ארס|רעל', a => has(a, 'venom')],
    ['sting', 'עוקצ|עקיצ|צורב', a => has(a, 'sting')],
    ['bite', 'נושכ|נשיכ', a => has(a, 'bite') || has(a, 'blood')],
    ['blood', W('דם'), a => has(a, 'blood')],
    ['danger', 'מסוכנ|סכנה|קטלני|הורג|להרוג|תוקפ|אכזרי|מזיק\\S* לאדם|לפחד|צריך להיזהר', a => a.dg >= 2],
    ['scary', 'מפחיד|מבהיל|מאיימ', a => a.dg >= 2 || has(a, 'scary')],
    ['pest', 'מזיק|מעצבנ|מטריד', a => has(a, 'pest')],
    ['gross', 'מגעיל|דוחה|מגעל', a => has(a, 'gross')],
    ['cute', 'חמוד|נחמד|ידידותי|חברותי|חביב|מתוק|ללטף|מלטפ', a => has(a, 'cute') || has(a, 'pet')],
    // גודל
    ['giant', 'ענק|עצומ|עצום|אדיר', a => a.kg >= 1000 || a.len >= 400],
    ['tiny', 'זעיר|קטנטנ|פצפונ|מיקרוסקופ|קטנצ', a => a.kg < 0.05],
    ['inhand', 'ביד|בכף', a => a.kg < 1.5 && a.len < 40],
    ['medium', 'בינוני', a => a.kg > 12 && a.kg < 80],
    ['big', 'גדול', a => a.kg >= 80],
    ['small', 'קטנ', a => a.kg <= 12],
    ['tall', 'גבוה', a => a.ht >= 180],
    ['low', 'נמוכ', a => a.ht < 50],
    ['long', 'ארוכ', a => a.len >= 200 || (has(a, 'thin') && a.len >= 100)],
    ['heavy', 'כבד|שוקל\\S* הרבה', a => a.kg >= 100],
    ['fat', 'שמנ|עבה|עגלגל', a => has(a, 'fat')],
    ['thin', P('רזה') + '|' + W('דק|דקה|צר|צרה'), a => has(a, 'thin')],
    ['fast', 'מהיר|מהר|זריז', a => a.sp >= 50],
    ['slow', 'איטי|לאט', a => a.sp <= 5],
    ['strong', 'חזק', a => str(a) >= 90],
    ['weak', 'חלש', a => str(a) < 10],
    // התנהגות
    ['sleepnight', 'ישנ\\S* בלילה|ער\\S* ביום|פעיל\\S* ביום', a => !has(a, 'noct')],
    ['sleepday', 'ישנ\\S* ביום', a => has(a, 'noct')],
    ['noct', 'לילה|לילי|בחושך', a => has(a, 'noct')],
    ['egg', 'ביצ', a => has(a, 'egg')],
    ['milk', 'חלב|חולבים', a => has(a, 'milk')],
    ['ride', 'רוכב|לרכב|רכיב', a => has(a, 'ride')],
    ['work', 'עובד|עבודה|סוחב|משא|עוזר\\S* לאדם|חורש', a => has(a, 'work')],
    ['alone', 'לבד|בודד', a => !has(a, 'herd')],
    ['herd', 'עדר|להק|קבוצ|נחיל|חבורה|משפחות|שיירה|ביחד|יחד', a => has(a, 'herd')],
    ['hibern', 'שנת חורף|ישנ\\S* בחורף|תרדמ', a => has(a, 'hibern')],
    ['migr', 'נודד|נדיד', a => has(a, 'migr')],
    ['web', 'קורי|טווה', a => has(a, 'web')],
    ['build', P('בונה') + '|' + W('קן|קינים'), a => has(a, 'build') || a.c === 'b'],
    ['smart', 'חכמ|אינטליגנט|נבונ|פיקח|ערמומי', a => has(a, 'smart')],
    ['slime', 'ריר|רירי|חלקלק', a => has(a, 'slime')],
    ['ink', 'דיו', a => has(a, 'ink')],
    ['stink', 'מסריח|ריח|סירחון', a => has(a, 'stink')],
    ['talk', 'מדבר|לדבר|מחק|חוזר\\S* על מילים', a => has(a, 'talk')],
    // קולות
    ['s-bark', 'נובח|נביח|הב הב', snd('bark')], ['s-roar', 'שואג|שאג', snd('roar', 'growl')],
    ['s-meow', 'מיילל|מיאו|יללה', snd('meow', 'howl')], ['s-moo', 'גועה|מו מו|געיי', snd('moo')],
    ['s-neigh', 'צוהל|צהל', snd('neigh')], ['s-baa', 'פועה|מה מה|פעי', snd('baa')], ['s-bray', 'נוער|נעיר', snd('bray')],
    ['s-quack', 'געגע|גע גע|קווה', snd('quack', 'honk')], ['s-ribbit', 'מקרקר|קרקור|קווה קווה', snd('ribbit', 'crow', 'gobble')],
    ['s-buzz', 'מזמזמ|זמזומ|זזז', snd('buzz')], ['s-crow', 'קוקוריקו|קורא בבוקר|מעיר', snd('crow')],
    ['s-chirp', 'מצרצר|צרצור', snd('chirp')], ['s-hiss', 'לוחש|נושפ|סססס', snd('hiss')],
    ['s-tweet', 'מצייצ|ציוצ|מזמר|שיר|שרה', a => (a.c === 'b' && a.kg < 1) || has(a, 'sing') || a.snd === 'sing'],
    ['s-oink', 'נוחר|נחיר|מחרחר|חרחור', snd('oink')], ['s-squeak', 'מצפצפ|ציפצופ|צפצופ|חורק', a => ['squeak', 'click'].indexOf(a.snd) >= 0 || (a.c === 'b' && a.kg < 1)],
    ['s-trumpet', 'מתרועע|תרועה|חצוצר|מחצצר', snd('trumpet')], ['s-coo', 'הומה|המיה', snd('coo')], ['s-growl', 'נוהמ|נהמ', snd('roar', 'growl')],
    ['s-caw', 'מקרקע|קרע קרע', snd('caw')], ['s-hoot', 'שורק', snd('hoot')],
    ['sound', 'רעש|רועש|קול|צועק|משמיע', a => !!a.snd],
    ['quiet', 'שקט', a => !a.snd],
    // שונות
    ['tanach', 'תנך|בתורה|במקרא|מוזכר|בפסוק|בתהילים|בחומש|בתיבת נח|בגמרא|במשנה', a => has(a, 'tanach')],
    ['rare', 'נדיר|הכחדה|נכחד|מוגנ', a => has(a, 'rare')],
    ['common', 'נפוצ|רואים אותה הרבה|בכל מקום', a => !has(a, 'rare') && (has(a, 'il') || has(a, 'pet') || has(a, 'farm'))],
    ['alive', 'בעל חיים|יצור חי|נושמ', () => true]
  ].map(f => [f[0], new RegExp(np(f[1].indexOf('(?:^| )') >= 0 ? f[1] : P(f[1]))), f[2]]);

  // ---------- קולות בכתב: "היא עושה מוווו?" ----------
  // המפתחות אחרי צמצום: אותיות חוזרות מתכווצות (מוווו → מו) וחזרות מתכווצות (הב הב → הב)
  const tweet = a => (a.c === 'b' && a.kg < 1) || has(a, 'sing');
  const SOUNDS = [
    ['מו מוא מוה', snd('moo')],
    ['מה מע בה בע מעה בעה מא', snd('baa')],
    ['הב האו האב ופ ואפ האפ הבה', snd('bark')],
    ['מיאו מיו מיא ניאו מיאוו', snd('meow')],
    ['קוקוריקו קוקריקו קוקורוקו קוקוריקוקו', snd('crow')],
    ['גע קואק קוק גא גה קאק', snd('quack', 'honk')],
    ['קוה קרק רביט ריביט קוא קרוק קוהק', snd('ribbit')],
    ['קור', snd('ribbit', 'coo')],
    ['ז בז זמ זומ בזמ', snd('buzz')],
    ['איאה איא יאה היהא יהא יא איהא', snd('bray')],
    ['איה', snd('bray', 'neigh')],
    ['הי היה יה איהי הוי', snd('neigh')],
    ['ראר רר ראור אר רואר רור ארג גר גרא ראו רא', a => ['roar', 'growl'].indexOf(a.snd) >= 0],
    ['או אהו אוה אאו', snd('howl')],
    ['ס ש הס תס צס', snd('hiss')],
    ['סקויק קויק ציק איק אק קליק', snd('squeak', 'click')],
    ['ציצ פיפ', a => a.snd === 'squeak' || tweet(a)],
    ['ציפ טויט צויצ פיו ציו טיו', tweet],
    ['הו אוהו שוהו הוה אוהוהו', snd('hoot')],
    ['קרע קרא קאר קרה קעק קר', snd('caw')],
    ['גרו קו המ רוקו גרר', snd('coo')],
    ['אוינק אינק נחר חר אונק נוינק כר', snd('oink')],
    ['צר קריק צריק צירצ ציר', snd('chirp')],
    ['גלו בלו גלגל גלוגל', snd('gobble')],
    ['טו תו פו טרו תרו טרוט פרו טוט תרוע', snd('trumpet')],
    ['אואה אוא הוהא אהא אוהא הוהאהא אואואהאה', snd('ooh')]
  ];
  const SND = {}; SOUNDS.forEach(([ks, fn]) => ks.split(' ').forEach(k => SND[k] = fn));
  const SVERB = new Set(np('עושה עושים עושות אומר אומרת אומרים קורא קוראת צועק צועקת משמיע משמיעה נשמע נשמעת קול קולות צליל הקול שעושה שאומרת שאומר').split(' '));
  const SFILL = new Set(np('קול קולות של כמו ככה כזה כזאת את הקול צליל כל הזמן בקול רם חזק').split(' '));
  const SWEAK = new Set(np('מה או הו ס ש ז אר רר הי קו טו תו פו גר המ חר צר קר יא יה מא רא כר').split(' '));
  function squash(words) {
    let x = words.map(w => w.replace(/(.)\1+/g, '$1')).join('');
    x = x.replace(/(.)\1+/g, '$1');
    for (let L = 1; L <= x.length / 2; L++) if (x.length % L === 0 && x.slice(0, L).repeat(x.length / L) === x) { x = x.slice(0, L); break; }
    return x;
  }
  function soundQ(target, tok) {
    let vi = -1; tok.forEach((w, i) => { if (SVERB.has(w)) vi = i; });
    const rest = tok.slice(vi + 1).filter(w => !SFILL.has(w));
    if (!rest.length || rest.length > 6) return null;
    const key = squash(rest), fn = SND[key];
    if (!fn || (vi < 0 && SWEAK.has(key) && rest.join('').length === key.length)) return null; // מילה קצרה בלי הארכה אינה קול
    return !!fn(target);
  }

  // ---------- השוואות ----------
  const CMP = [
    ['kg', 1, 'גדול|ענק'], ['kg', -1, 'קטנ'], ['str', 1, 'חזק'], ['str', -1, 'חלש'], ['ht', 1, 'גבוה'], ['ht', -1, 'נמוכ'],
    ['sp', 1, 'מהיר|מהר|זריז'], ['sp', -1, 'איטי|לאט'], ['kg', 1, 'כבד|שוקל|שמנ'], ['kg', -1, '(?:^| )קל(?:ה)?(?= |$)|רזה'],
    ['len', 1, 'ארוכ'], ['len', -1, 'קצר'], ['dg', 1, 'מסוכנ|מפחיד']
  ].map(c => [c[0], c[1], new RegExp(np(c[2]))]);
  const val = (a, m) => m === 'str' ? str(a) : m === 'dg' ? a.dg * 1000 + Math.log10(str(a) + 1) : a[m];
  function fam(a, b) {
    if (a.id === b.id || a.kin.indexOf(b.id) >= 0 || b.kin.indexOf(a.id) >= 0) return true;
    return ['cat', 'dog', 'ape', 'rodent', 'bearf', 'deerf', 'bovine', 'equine', 'pigf', 'camelf', 'fowl', 'waterfowl'].some(g => has(a, g) && has(b, g));
  }

  const LEAD = new Set(np('האם זה זאת זו זוהי זהו היא הוא אולי אז נו אני חושב חושבת מנחש מנחשת ניחוש שלי התשובה החיה קוראים לה לו בטח כנראה יכול יכולה להיות שזה שזו שהיא שהוא ש טוב אוקיי רגע אהה אה בעצם').split(' '));
  const TRAIL = new Set(np('נכון כן או לא בטוח באמת').split(' '));

  /** מחזיר: {type:'answer',yes,feature} | {type:'guess',correct,name} | {type:'kin',name} | {type:'refuse',msg} | {type:'unknown'} */
  function ask(target, raw) {
    let t = norm(raw);
    if (!t) return { type: 'unknown' };
    t = t.replace(new RegExp(np(' או לא$| או שלא$| נכון$| כן$')), '').replace(new RegExp(np('ממני|מאיתנו|מאתנו')), 'מאדמ');
    let neg = new RegExp(np('(?:^| )(?:לא|אין|בלי|אינה|אינו|איננה|איננו|ללא)(?= |$)')).test(t);

    // ניחוש: השאלה היא רק שם של חיה
    const tok = t.split(' ');
    while (tok.length > 1 && LEAD.has(tok[0])) tok.shift();
    while (tok.length > 1 && TRAIL.has(tok[tok.length - 1])) tok.pop();
    const core = tok.join(' ');
    const cands = [core, core.replace(/^ה/, ''), core.replace(/ה$/, '')];
    for (const [nm, id] of NAMES) {
      if (cands.indexOf(nm) >= 0 && !BY[id].ref) {
        if (id === target.id) return { type: 'guess', correct: true, name: target.n };
        if (target.kin.indexOf(id) >= 0) return { type: 'kin', name: BY[id].n };
        return { type: 'guess', correct: false, name: BY[id].n };
      }
    }
    for (const c of cands) if (EXTRA_SET.has(c)) {
      // מילים כלליות (דג, ציפור, עוף, חרק) הן שאלה על הסוג ולא ניחוש
      if (['דג', 'ציפור', 'עופ', 'חרק'].indexOf(c) < 0) return { type: 'guess', correct: false, name: tok.join(' ') };
    }

    // קול בכתב: "עושה מוווו", "הב הב?"
    {
      const sq = soundQ(target, tok.filter(w => !/^(לא|אינ|איננה|איננו)$/.test(w)));
      if (sq !== null) return { type: 'answer', yes: neg ? !sq : sq, feature: 'voice' };
    }

    // השוואה או דמיון לחיה אחרת
    const e = findEnt(t);
    if (e) {
      const sim = new RegExp(np('משפח|סוג של|מין של|קרוב\\S* של|דומה|כמו|בגודל של|בערך')).test(t);
      const cm = CMP.find(c => c[2].test(t));
      if (sim && !/יותר|פחות/.test(t)) {
        let yes;
        if (new RegExp(np('גודל|גדול|גובה|גבוה|משקל|כבד')).test(t)) { const r = target.kg / e.a.kg; yes = r >= 0.5 && r <= 2; }
        else if (e.a.ref) return { type: 'unknown' };
        else yes = fam(target, e.a);
        return { type: 'answer', yes: neg ? !yes : yes, feature: 'sim' };
      }
      if (cm && (/^מ|מאשר/.test(e.pre) || /יותר|פחות/.test(t))) {
        let dir = cm[1]; if (/פחות/.test(t)) dir = -dir;
        const a = val(target, cm[0]), b = val(e.a, cm[0]);
        const yes = dir > 0 ? a > b : a < b;
        return { type: 'answer', yes: neg ? !yes : yes, feature: 'cmp' };
      }
    }

    for (const [id, re, fn] of F) {
      if (re.test(t)) {
        if (!fn) return { type: 'refuse', msg: 'על אותיות עונים רק דרך רמז' };
        const yes = !!fn(target);
        return { type: 'answer', yes: neg ? !yes : yes, feature: id };
      }
    }
    return { type: 'unknown' };
  }

  // ---------- רמזים לפי דרגה ----------
  // [תכונה, הניסוח כשנכון, הניסוח כשלא נכון (ריק = לא רומזים על זה)]
  const SAY = [
    ['mammal', 'החיה הזו היא יונק', 'החיה הזו אינה יונק'], ['land', 'אפשר למצוא אותה ביבשה', 'היא לא חיה ביבשה'],
    ['water', 'היא קשורה למים', 'היא לא חיה במים'], ['legs4', 'יש לה ארבע רגליים', 'אין לה ארבע רגליים'],
    ['tail', 'יש לה זנב', 'אין לה זנב'], ['fly', 'היא יודעת לעוף', 'היא לא עפה'], ['swim', 'היא יודעת לשחות', ''],
    ['egg', 'היא מטילה ביצים', 'היא לא מטילה ביצים'], ['fur', 'יש לה פרווה או שיער', 'אין לה פרווה'],
    ['israel', 'אפשר לפגוש אותה בארץ', 'היא לא חיה בטבע בארץ'], ['zoo', 'רואים אותה בגן חיות או בפינת חי', ''],
    ['kosher', 'היא כשרה', 'היא לא כשרה'], ['herb', 'היא ניזונה מצמחים', 'היא לא רק צמחונית'], ['predator', 'היא טורפת', 'היא לא טורפת'],
    ['big', 'היא כבדה יותר מאדם מבוגר', ''], ['small', 'היא קטנה', 'היא לא קטנה'], ['tiny', 'היא קטנטנה', ''], ['giant', 'היא ענקית', ''],
    ['fast', 'היא מהירה', ''], ['slow', 'היא איטית', ''], ['noct', 'היא פעילה בלילה', ''], ['herd', 'היא חיה בקבוצה', 'היא בדרך כלל לבד'],
    ['tanach', 'היא מוזכרת בתנ״ך', ''], ['danger', 'היא יכולה להיות מסוכנת לאדם', 'היא לא מסוכנת לאדם'], ['farm', 'מגדלים אותה במשק', ''],
    ['pet', 'יש אנשים שמגדלים אותה בבית', ''], ['climb', 'היא מטפסת', ''], ['jump', 'היא קופצת', ''], ['smart', 'היא נחשבת חכמה', ''],
    ['sound', 'היא משמיעה קול מוכר', 'היא כמעט לא משמיעה קול'], ['rare', 'היא בסכנת הכחדה', ''], ['forest', 'היא חיה ביער', ''],
    ['desert', 'היא חיה גם במדבר', ''], ['cold', 'היא חיה במקום קר מאוד', ''], ['af', 'היא חיה גם באפריקה', 'היא לא חיה באפריקה'],
    ['bird', 'היא עוף', ''], ['insect', 'היא חרק', ''], ['reptile', 'היא זוחלת', ''], ['shell', 'יש לה שריון', ''], ['horn', 'יש לה קרניים', ''],
    ['claw', 'יש לה טפרים', ''], ['hoof', 'יש לה פרסות', ''], ['scale', 'יש לה קשקשים', ''], ['stripe', 'יש לה פסים', ''], ['spot', 'יש לה כתמים', ''],
    ['venom', 'יש לה ארס', ''], ['work', 'היא עוזרת לאדם', ''], ['eaten', 'אוכלים אותה', ''], ['colorful', 'היא צבעונית', ''],
    ['c-white', 'יש בה לבן', ''], ['c-gray', 'היא אפורה', ''], ['c-green', 'היא ירוקה', ''], ['long', 'היא ארוכה', ''], ['tall', 'היא גבוהה', '']
  ];
  const FN = {}; F.forEach(f => { if (f[2]) FN[f[0]] = f[2]; });
  const fact = (id, a) => !!FN[id](a);
  // איזה חלק מהחיות שעוד אפשריות ישאר אחרי הרמז, וכמה חיות לפחות חייבות להישאר
  const TARGET = { 1: [0.4, 0.3], 2: [0.55, 0.45, 0.4], 3: [0.8, 0.7, 0.65, 0.6, 0.55] }, KEEP = { 1: 3, 2: 5, 3: 8 };
  const reply = (a, q) => { const r = ask(a, q); return r.type === 'answer' ? r.yes : r.type === 'kin' || (r.type === 'guess' && r.correct); };

  /** level 1 קל, 2 בינוני, 3 קשה. used: מזהי רמזים שכבר ניתנו. asked: [שאלה, תשובה]. n: כמה רמזים כבר ניתנו בדרגה הזו
      מחזיר {id, text}. הרמז תמיד מוסיף מידע שהשחקן עוד לא יודע, ובדרגה קשה הוא משאיר הרבה אפשרויות */
  function hint(a, level, used, asked, n, all) {
    let left = all.filter(x => used.every(id => !FN[id] || fact(id, x) === fact(id, a)));
    asked.forEach(([q, yes]) => { left = left.filter(x => x === a || reply(x, q) === yes); });
    const T = TARGET[level], letters = a.n.replace(/[^\u05D0-\u05EA]/g, '').length;
    const word = [
      { id: '#n', text: 'בשם שלה יש ' + letters + ' אותיות' },
      { id: '#f', text: 'השם שלה מתחיל באות ' + a.n[0] },
      { id: '#w', text: 'השם הוא: ' + a.n.split('').map((c, k) => (k % 2 === 0 || c === ' ') ? c : '_').join(' ') }
    ].filter(h => used.indexOf(h.id) < 0);
    if (n < T.length) {
      const c = [];
      SAY.forEach(([id, yes, no]) => {
        if (used.indexOf(id) >= 0) return;
        const v = fact(id, a), text = v ? yes : no; if (!text) return;
        const m = left.filter(x => fact(id, x) === v).length;
        if (m < left.length) c.push({ id, text, m, gap: Math.abs(m / left.length - T[n]) });
      });
      const min = Math.min(KEEP[level], left.length - 1), ok = c.filter(h => h.m >= min).sort((x, y) => x.gap - y.gap);
      if (ok.length) return ok[Math.floor(Math.random() * Math.min(3, ok.length))];
      if (level > 1 && word.length) return word[0];
    }
    if (level === 1 && used.indexOf('#c') < 0) return { id: '#c', text: a.clue };
    return word[0] || { id: '#c', text: a.clue };
  }

  /** תקציר עובדות — נשלח לבינה כשהמנוע המקומי לא הבין את השאלה */
  function facts(a) {
    const C = { m: 'יונק', b: 'עוף', f: 'דג', r: 'זוחל', a: 'דו־חי', i: 'חרק', s: 'עכבישאי', k: 'סרטנאי', o: 'רכיכה', w: 'תולעת', j: 'צורב' };
    return `${a.n} (${C[a.c]}), משקל כ־${a.kg} ק"ג, אורך כ־${a.len} ס"מ, גובה כ־${a.ht} ס"מ, מהירות עד ${a.sp} קמ"ש, ${a.d === 'c' ? 'טורף' : a.d === 'h' ? 'צמחוני' : 'אוכל־כול'}, ${a.k ? 'כשר' : 'לא כשר'}, ${a.lg} רגליים.`;
  }

  function pool(level) { return ANIMALS.filter(a => a.lv <= level); }

  G.Game = { fact, SAY, ANIMALS, BY, ask, hint, facts, pool, norm, str };
})(typeof window !== 'undefined' ? window : globalThis);
