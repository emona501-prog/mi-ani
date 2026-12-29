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
  A('lion', 'אריה', ['לביאה', 'ארי'], '1f981', 1, 'm', 'L', 190, 200, 120, 80, 'c', 0, 3, 4, 'tail fur mane zoo tanach herd claw whisker cat scary bite longtail noct rare sleepy jump', 'צהוב חום', 'af as', 'roar', 'קוראים לו מלך החיות');
  A('tiger', 'טיגריס', ['טיגר', 'נמר בנגלי'], '1f405', 1, 'm', 'LJ', 220, 280, 110, 60, 'c', 0, 3, 4, 'tail fur stripe zoo claw whisker cat scary swim rare longtail bite noct jump', 'כתום שחור לבן', 'as', 'roar', 'החתול הכי גדול בעולם, עם פסים שחורים');
  A('elephant', 'פיל', ['פילה', 'פילון'], '1f418', 1, 'm', 'LJ', 5000, 600, 320, 40, 'h', 0, 2, 4, 'tail trunk tusk zoo herd bigear smart fat work ride rare swim old gem', 'אפור', 'af as', 'trumpet', 'יש לו חדק ארוך');
  A('giraffe', "ג'ירפה", ['גירף'], '1f992', 1, 'm', 'L', 1200, 450, 520, 56, 'h', 1, 1, 4, 'tail fur spot neck horn zoo herd hoof thin rare longlegs tanach', 'צהוב חום', 'af', '', 'בעלת הצוואר הכי ארוך');
  A('zebra', 'זברה', [], '1f993', 1, 'm', 'L', 350, 240, 140, 65, 'h', 0, 1, 4, 'tail fur stripe mane zoo herd hoof equine', 'שחור לבן', 'af', 'other', 'נראית כמו סוס עם פסים');
  A('monkey', 'קוף', ['קופיף'], '1f412', 1, 'm', 'LJT', 10, 60, 60, 40, 'o', 0, 1, 2, 'tail fur zoo herd climb smart ape walk4 hands jump cute longtail tanach bite quick', 'חום', 'af as am', 'ooh', 'אוהב בננות ומטפס על עצים');
  A('gorilla', 'גורילה', [], '1f98d', 1, 'm', 'LJ', 160, 170, 170, 40, 'h', 0, 2, 2, 'fur zoo herd climb smart ape walk4 hands scary rare strong', 'שחור', 'af', 'ooh', 'הקוף הכי גדול וחזק, מכה על החזה', ['monkey']);
  A('bear', 'דוב', ['דובה', 'דוב חום', 'דובי'], '1f43b', 1, 'm', 'LJ', 300, 220, 120, 50, 'o', 0, 3, 4, 'fur zoo tanach claw scary climb swim hibern fisheat honeyeat fat hunt bearf bite tail mount cave', 'חום', 'eu as am', 'growl', 'אוהב דבש וישן כל החורף');
  A('panda', 'פנדה', ['דוב פנדה'], '1f43c', 1, 'm', 'LJT', 100, 160, 80, 30, 'h', 0, 1, 4, 'fur claw climb cute rare fat bearf sleepy tail slow zoo nozil spot pow', 'שחור לבן', 'as', 'other', 'דוב שחור־לבן שאוכל במבוק', ['bear']);
  A('wolf', 'זאב', ['זאבה'], '1f43a', 1, 'm', 'LJD', 40, 130, 80, 60, 'c', 0, 2, 4, 'tail fur zoo il tanach herd dog scary noct bite claw pow whisker', 'אפור', 'eu as am', 'howl', 'דומה לכלב, ומיילל אל הירח');
  A('fox', 'שועל', ['שועלה'], '1f98a', 1, 'm', 'LJD', 6, 70, 40, 50, 'o', 0, 1, 4, 'tail fur zoo il tanach dog noct smart dig longtail hunt bite jump claw whisker', 'כתום אדום חום', 'eu as am af au', 'other', 'ערמומי, עם זנב כתום ועבות');
  A('dog', 'כלב', ['כלבה', 'כלבלב'], '1f415', 1, 'm', 'LH', 25, 90, 60, 45, 'o', 0, 1, 4, 'tail fur pet il tanach dog smart work cute bite swim jump claw herd city farm whisker quick', 'חום לבן שחור', 'all', 'bark', 'החבר הכי טוב של האדם');
  A('cat', 'חתול', ['חתולה', 'חתלתול'], '1f408', 1, 'm', 'LH', 4, 50, 25, 48, 'c', 0, 0, 4, 'tail fur pet il claw whisker cat climb jump noct cute longtail bite sleepy smart city gem farm quick', 'כתום אפור לבן שחור חום', 'all', 'meow', 'אוהב חלב ותופס עכברים');
  A('mouse', 'עכבר', ['עכברון', 'עכברה'], '1f401', 1, 'm', 'LHU', 0.02, 9, 4, 13, 'o', 0, 0, 4, 'tail fur il tanach rodent noct pest longtail whisker dig bite claw herd city house quick climb', 'אפור לבן', 'all', 'squeak', 'קטן ואפור, וחתולים רודפים אחריו');
  A('rabbit', 'ארנב', ['ארנבת', 'שפן', 'ארנבון'], '1f407', 1, 'm', 'LHU', 2, 40, 20, 50, 'h', 0, 0, 4, 'tail fur pet farm il tanach longear jump dig cute whisker claw herd cud', 'לבן אפור חום', 'all', '', 'אוזניים ארוכות ואוהב גזר');
  A('horse', 'סוס', ['סוסה', 'סייח'], '1f40e', 1, 'm', 'LH', 500, 240, 160, 70, 'h', 0, 1, 4, 'tail fur mane farm il tanach hoof ride work herd equine longtail jump smart longlegs', 'חום שחור לבן', 'all', 'neigh', 'רוכבים עליו והוא דוהר');
  A('donkey', 'חמור', ['אתון'], '1facf', 1, 'm', 'LH', 180, 160, 110, 40, 'h', 0, 0, 4, 'tail fur farm il tanach hoof ride work longear equine herd', 'אפור חום', 'all', 'bray', 'עקשן ואפור, עם אוזניים ארוכות');
  A('cow', 'פרה', ['שור', 'עגל', 'עגלה', 'פר'], '1f404', 1, 'm', 'LH', 600, 240, 140, 35, 'h', 1, 1, 4, 'tail fur farm il tanach hoof horn milk eat herd spot bovine fat longtail', 'שחור לבן חום', 'all', 'moo', 'נותנת לנו חלב');
  A('sheep', 'כבשה', ['כבש', 'טלה'], '1f411', 1, 'm', 'LH', 70, 120, 70, 35, 'h', 1, 0, 4, 'tail fur wool farm il tanach hoof milk eat herd cute', 'לבן', 'all', 'baa', 'גוזזים ממנה צמר');
  A('goat', 'עז', ['תיש', 'גדי', 'עיזה'], '1f410', 1, 'm', 'LH', 50, 120, 70, 40, 'h', 1, 0, 4, 'tail fur farm il tanach hoof horn milk eat herd climb beard mount jump', 'לבן חום שחור', 'all', 'baa', 'יש לה זקן וקרניים, ונותנת חלב');
  A('pig', 'חזיר', ['חזירה', 'חזרזיר'], '1f416', 1, 'm', 'LH', 150, 150, 80, 17, 'o', 0, 1, 4, 'tail farm tanach hoof eat fat pigf smart herd', 'ורוד', 'all', 'oink', 'ורוד, עם חוטם שטוח וזנב מסולסל');
  A('camel', 'גמל', ['נאקה', 'גמלים'], '1f42a', 1, 'm', 'LD', 500, 300, 200, 60, 'h', 0, 1, 4, 'tail fur hump farm il tanach ride work milk herd camelf zoo neck spit longlegs', 'חום', 'as af', 'other', 'ספינת המדבר, עם דבשת');
  A('kangaroo', 'קנגורו', ['קנגרו'], '1f998', 1, 'm', 'L', 60, 140, 160, 60, 'h', 0, 1, 2, 'tail fur pouch jump zoo upright herd longtail noct claw pow', 'חום', 'au', '', 'קופץ, ונושא את הגור בכיס');
  A('hedgehog', 'קיפוד', [], '1f994', 1, 'm', 'LJ', 0.8, 22, 10, 7, 'o', 0, 0, 4, 'spike il noct cute hibern bugeat tail claw tanach zoo', 'חום', 'eu as af', 'other', 'מתכדרר לכדור של קוצים');
  A('bat', 'עטלף', ['עטלפים'], '1f987', 1, 'm', 'LA', 0.05, 10, 10, 50, 'o', 0, 1, 2, 'wing fly fur il noct hang herd tanach bugeat scary bite sleepy tail claw cave hibern', 'שחור חום', 'all', 'squeak', 'היונק היחיד שעף, וישן הפוך');
  A('rhino', 'קרנף', [], '1f98f', 1, 'm', 'L', 2000, 380, 170, 50, 'h', 0, 3, 4, 'tail horn zoo fat rare scary hoof', 'אפור', 'af as', 'other', 'יש לו קרן על האף');
  A('hippo', 'היפופוטם', ['סוס יאור', 'היפו', 'בהמות'], '1f99b', 1, 'm', 'LF', 1800, 400, 150, 30, 'h', 0, 3, 4, 'tail zoo fat herd scary rare noct tusk bite', 'אפור', 'af', 'other', 'ענק ושמן, חי בנהר באפריקה ופוער פה ענקי');
  A('deer', 'אייל', ['איילה', 'עופר', 'צביה', 'במבי', 'צבי', 'איל'], '1f98c', 1, 'm', 'LJ', 70, 150, 100, 70, 'h', 1, 0, 4, 'tail fur horn zoo il tanach hoof herd jump deerf cute longlegs', 'חום', 'eu as am', 'other', 'רץ מהר מאוד, ולזכר יש קרניים מסועפות');
  A('seal', 'כלב ים', ['כלב הים', 'כלבי ים'], '1f9ad', 1, 'm', 'SLI', 150, 180, 60, 30, 'c', 0, 1, 0, 'swim fur fisheat herd whisker fin tail fat cute smart zoo nozil', 'אפור', 'po eu am as', 'bark', 'חי בים ובקרח, ושוכב על החוף עם סנפירים במקום רגליים');
  A('dolphin', 'דולפין', ['דולפינים'], '1f42c', 1, 'm', 'S', 150, 250, 60, 55, 'c', 0, 0, 0, 'swim fin tail smart herd jump fisheat il cute', 'אפור', 'all', 'click', 'יונק חכם שקופץ מעל הגלים');
  A('whale', 'לווייתן', ['לוויתן כחול', 'לוויתנים'], '1f40b', 1, 'm', 'S', 100000, 2500, 400, 40, 'c', 0, 1, 0, 'swim fin tail herd tanach migr fat rare smart noteeth old nopred', 'כחול אפור', 'all po', 'sing', 'החיה הכי גדולה בעולם');
  A('shark', 'כריש', ['כרישים'], '1f988', 1, 'f', 'S', 700, 400, 100, 50, 'c', 0, 3, 0, 'swim fin tail scary il bite rare fisheat birth', 'אפור', 'all', '', 'דג טורף עם שיניים חדות וסנפיר על הגב');
  A('goldfish', 'דג זהב', ['דג הזהב', 'דגיג', 'דג נוי'], '1f420', 1, 'f', 'FH', 0.1, 12, 6, 5, 'o', 1, 0, 0, 'swim fin tail scale pet egg cute herd', 'זהוב כתום צהוב', 'all', '', 'דג קטן שמגדלים באקווריום');
  A('octopus', 'תמנון', [], '1f419', 1, 'o', 'S', 15, 100, 40, 40, 'c', 0, 1, 8, 'swim tent ink smart egg il camo', 'אדום כתום חום', 'all', '', 'יש לו שמונה זרועות');
  A('jellyfish', 'מדוזה', ['מדוזות'], '1fabc', 1, 'j', 'S', 2, 40, 40, 8, 'c', 0, 2, 0, 'swim tent sting venom il slime herd slow nopred', 'שקוף כחול לבן', 'all', '', 'שקופה, צפה בים וצורבת');
  A('crab', 'סרטן', ['סרטן ים'], '1f980', 1, 'k', 'SL', 1, 20, 10, 10, 'o', 0, 1, 10, 'shell pinch egg il eat', 'אדום חום', 'all', '', 'הולך הצידה ויש לו צבתות');
  A('turtle', 'צב', ['צב יבשה', 'צבה', 'צב ים', 'צב מים'], '1f422', 1, 'r', 'LF', 5, 30, 15, 0.5, 'h', 0, 0, 4, 'shell tail egg il tanach pet zoo scale crawl claw noteeth swim hibern old slow', 'ירוק חום', 'all', '', 'איטי, ונושא את הבית על הגב');
  A('croc', 'תנין', ['קרוקודיל', 'אליגטור'], '1f40a', 1, 'r', 'FL', 400, 400, 40, 30, 'c', 0, 3, 4, 'tail scale egg swim zoo scary longtail tanach crawl bite noct claw old fisheat', 'ירוק חום אפור', 'af as am au', 'other', 'זוחל ענק עם לסתות חזקות שחי בנהר');
  A('snake', 'נחש', ['נחשים'], '1f40d', 1, 'r', 'LDJ', 3, 150, 5, 15, 'c', 0, 2, 0, 'tail scale egg venom il tanach zoo crawl scary thin bite climb hibern', 'ירוק חום שחור', 'all', 'hiss', 'אין לו רגליים והוא זוחל');
  A('lizard', 'לטאה', ['חרדון', 'שממית', 'לטאות'], '1f98e', 1, 'r', 'LD', 0.05, 20, 3, 25, 'c', 0, 0, 4, 'tail scale egg il climb bugeat crawl longtail tanach claw house quick hibern', 'ירוק חום', 'all', '', 'זוחל קטן שיכול להשיר את הזנב');
  A('frog', 'צפרדע', ['קרפדה', 'צפרדעים'], '1f438', 1, 'a', 'FL', 0.05, 8, 6, 8, 'c', 0, 0, 4, 'egg jump swim il tanach bugeat slime noct meta rain hibern', 'ירוק חום', 'all', 'ribbit', 'ירוקה, קופצת ומקרקרת');
  A('rooster', 'תרנגול', ['תרנגולת', 'תרנגולות'], '1f413', 1, 'b', 'LH', 3, 45, 45, 14, 'o', 1, 0, 2, 'tail feath wing beak egg farm il tanach eat fowl claw herd crest', 'אדום חום לבן', 'all', 'crow', 'קורא קוקוריקו בבוקר');
  A('duck', 'ברווז', ['ברווזה', 'ברווזון'], '1f986', 1, 'b', 'FLA', 1.2, 55, 35, 80, 'o', 1, 0, 2, 'tail feath wing beak egg fly swim farm il eat migr waterfowl herd', 'ירוק חום לבן', 'all', 'quack', 'שוחה באגם ועושה גע־גע');
  A('goose', 'אווז', ['אווזה'], '1fabf', 1, 'b', 'FLA', 4, 85, 60, 70, 'h', 1, 0, 2, 'tail feath wing beak egg fly swim farm il eat migr neck waterfowl herd', 'לבן אפור חום', 'all', 'honk', 'דומה לברווז אבל גדול יותר, עם צוואר ארוך');
  A('swan', 'ברבור', ['ברבורים'], '1f9a2', 1, 'b', 'FLA', 10, 150, 100, 80, 'h', 0, 0, 2, 'tail feath wing beak egg fly swim neck zoo waterfowl herd tanach migr', 'לבן', 'eu as am au', 'other', 'עוף לבן ויפה עם צוואר ארוך ששט באגם');
  A('eagle', 'נשר', ['עיט', 'נשרים'], '1f985', 1, 'b', 'LA', 6, 100, 90, 160, 'c', 0, 1, 2, 'tail feath wing beak egg fly claw il tanach zoo rare herd mount pow', 'חום לבן', 'all', 'other', 'מלך העופות, דורס עם טפרים');
  A('owl', 'ינשוף', ['תנשמת', 'ינשופים'], '1f989', 1, 'b', 'LATJ', 1.5, 50, 50, 60, 'c', 0, 0, 2, 'tail feath wing beak egg fly claw il tanach noct zoo smart', 'חום', 'all', 'hoot', 'עוף לילה עם עיניים גדולות');
  A('parrot', 'תוכי', ['תוכים'], '1f99c', 1, 'b', 'LATJ', 0.4, 35, 35, 60, 'h', 0, 0, 2, 'tail feath wing beak egg fly pet talk zoo colorful climb smart longtail claw herd old il bite', 'אדום ירוק כחול צהוב', 'am af au as', 'talk', 'עוף צבעוני שיודע לחקות דיבור');
  A('peacock', 'טווס', ['טווסים'], '1f99a', 1, 'b', 'L', 5, 200, 100, 16, 'o', 0, 0, 2, 'tail feath wing beak egg zoo colorful longtail tanach claw herd fly crest', 'כחול ירוק', 'as', 'other', 'פורש זנב ענק וצבעוני כמו מניפה');
  A('penguin', 'פינגווין', ['פינגוין', 'פנגווין'], '1f427', 1, 'b', 'SLI', 25, 100, 100, 10, 'c', 0, 0, 2, 'feath wing beak egg swim fisheat herd upright cute tail claw zoo', 'שחור לבן', 'po af am au', 'other', 'עוף שלא עף, חי בקרח והולך בנדנוד');
  A('flamingo', 'פלמינגו', [], '1f9a9', 1, 'b', 'FLA', 3, 130, 130, 60, 'o', 0, 0, 2, 'tail feath wing beak egg fly herd neck zoo il migr thin tall oneleg longlegs', 'ורוד', 'af am as eu', 'other', 'עוף ורוד שעומד על רגל אחת');
  A('crow', 'עורב', ['עורבים'], '1f426-200d-2b1b', 1, 'b', 'LAT', 0.5, 45, 30, 50, 'o', 0, 0, 2, 'tail feath wing beak egg fly il tanach smart claw herd city', 'שחור אפור', 'all', 'caw', 'ציפור שחורה שעושה קרע־קרע');
  A('dove', 'יונה', ['יונים', 'תור'], '1f54a-fe0f', 1, 'b', 'LA', 0.3, 32, 20, 90, 'h', 1, 0, 2, 'tail feath wing beak egg fly il tanach herd claw city', 'לבן אפור', 'all', 'coo', 'סמל השלום, הביאה לנח עלה של זית');
  A('bee', 'דבורה', ['דבורים'], '1f41d', 1, 'i', 'LA', 0.0001, 1.5, 0.5, 25, 'h', 0, 1, 6, 'wing fly sting venom honey herd il tanach egg antenna stripe build queen', 'צהוב שחור חום', 'all', 'buzz', 'מייצרת דבש ועוקצת');
  A('ant', 'נמלה', ['נמלים'], '1f41c', 1, 'i', 'LU', 0.000005, 0.5, 0.2, 0.3, 'o', 0, 0, 6, 'herd il tanach egg antenna dig pest work build queen city house climb bite', 'שחור חום אדום', 'all', '', 'קטנטנה וחרוצה, והולכת בשיירה');
  A('butterfly', 'פרפר', ['פרפרים'], '1f98b', 1, 'i', 'LA', 0.0005, 6, 3, 20, 'h', 0, 0, 6, 'wing fly il egg antenna colorful cute meta migr', 'כתום צהוב כחול לבן שחור', 'all', '', 'היה פעם זחל, ועכשיו יש לו כנפיים צבעוניות');
  A('ladybug', 'חיפושית משה רבנו', ['פרת משה רבנו', 'חיפושית משה רבינו', 'פרת משה רבינו', 'מושית', 'פרת משה', 'חיפושית משה'], '1f41e', 1, 'i', 'LA', 0.00002, 0.7, 0.4, 5, 'c', 0, 0, 6, 'wing fly il egg antenna spot cute shell slow', 'אדום שחור', 'all', '', 'חרק אדום קטן עם נקודות שחורות', ['beetle']);
  A('fly', 'זבוב', ['זבובים'], '1fab0', 1, 'i', 'LAH', 0.00001, 0.7, 0.3, 8, 'o', 0, 0, 6, 'wing fly il egg pest gross tanach antenna city house dis quick', 'שחור', 'all', 'buzz', 'חרק מעצבן שמזמזם ונוחת על האוכל');
  A('mosquito', 'יתוש', ['יתושים', 'יתושה'], '1f99f', 1, 'i', 'LA', 0.000003, 0.6, 0.3, 2.5, 'o', 0, 1, 6, 'wing fly il egg pest sting blood antenna noct thin city house dis gem', 'שחור אפור', 'all', 'buzz', 'עוקץ בלילה ומוצץ דם');
  A('roach', "ג'וק", ['תיקן', 'מקק', "ג'וקים"], '1fab3', 1, 'i', 'LH', 0.003, 4, 1, 5, 'o', 0, 0, 6, 'wing il egg pest gross antenna noct herd fly city house dis quick climb', 'חום', 'all', '', 'חרק חום שכולם נגעלים ממנו בבית');
  A('spider', 'עכביש', ['עכבישים'], '1f577-fe0f', 1, 's', 'LH', 0.001, 2, 1, 2, 'c', 0, 1, 8, 'web il egg venom tanach scary bugeat build climb bite house', 'שחור חום', 'all', '', 'טווה קורים ויש לו שמונה רגליים');
  A('scorpion', 'עקרב', ['עקרבים'], '1f982', 1, 's', 'LD', 0.03, 8, 3, 5, 'c', 0, 2, 8, 'tail sting venom il tanach pinch scary noct birth dig', 'צהוב שחור חום', 'all', '', 'עוקץ עם הזנב ויש לו צבתות');
  A('snail', 'חילזון', ['שבלול', 'חלזון'], '1f40c', 1, 'o', 'L', 0.02, 5, 3, 0.05, 'h', 0, 0, 0, 'shell slime il egg antenna crawl pest rain slow tanach', 'חום', 'all', '', 'איטי מאוד, עם בית מסולסל על הגב');
  A('worm', 'תולעת', ['שלשול', 'תולעים'], '1fab1', 1, 'w', 'LU', 0.005, 10, 0.5, 0.1, 'h', 0, 0, 0, 'slime il egg dig crawl thin tanach gross rain slow', 'ורוד חום', 'all', '', 'ארוכה וורודה, וחיה באדמה');

  // --- רמה 2: למי שמכיר יותר ---
  A('leopard', 'נמר', ['נמרה', 'פנתר'], '1f406', 2, 'm', 'LJT', 60, 190, 70, 58, 'c', 0, 3, 4, 'tail fur spot zoo tanach claw whisker cat scary climb noct rare longtail bite jump mount', 'צהוב שחור', 'af as', 'roar', 'חתול גדול ומנומר שמטפס על עצים');
  A('cricket', 'צרצר', [], '1f997', 2, 'i', 'L', 0.001, 4, 2, 5, 'h', 0, 0, 6, 'wing jump il egg antenna noct sing', 'ירוק חום', 'all', 'chirp', 'חרק שמצרצר בלילה');
  A('rat', 'חולדה', ['עכברוש'], '1f400', 2, 'm', 'LHU', 0.35, 22, 8, 13, 'o', 0, 1, 4, 'tail fur il rodent noct pest longtail whisker gross swim bite claw herd smart city house dis quick climb', 'אפור חום', 'all', 'squeak', 'דומה לעכבר אבל גדולה, וחיה בביוב', ['mouse']);
  A('boar', 'חזיר בר', ['חזירי בר'], '1f417', 2, 'm', 'LJ', 90, 150, 80, 40, 'o', 0, 2, 4, 'tail fur tusk il hoof herd noct tanach pigf city swim bite', 'חום שחור', 'eu as af', 'oink', 'חזיר פראי עם חטים, שמסתובב ברחובות חיפה', ['pig']);
  A('koala', 'קואלה', [], '1f428', 2, 'm', 'LTJ', 10, 75, 75, 10, 'h', 0, 0, 4, 'fur pouch climb cute zoo bigear rare noct sleepy claw slow nozil', 'אפור', 'au', 'other', 'חמוד ואפור, ישן על עץ אקליפטוס באוסטרליה');
  A('hamster', 'אוגר', ['אוגרים'], '1f439', 2, 'm', 'LHU', 0.12, 14, 6, 6, 'o', 0, 0, 4, 'fur pet rodent noct cute dig whisker tail claw hibern', 'חום לבן זהוב', 'as eu', 'squeak', 'מכרסם קטן שרץ בגלגל ואוגר אוכל בלחיים');
  A('polar', 'דוב קוטב', ['דוב לבן', 'דוב הקוטב', 'דוב קוטבי'], '1f43b-200d-2744-fe0f', 2, 'm', 'LIS', 450, 250, 140, 40, 'c', 0, 3, 4, 'fur claw swim scary fisheat rare fat bearf bite tail zoo nozil', 'לבן', 'am eu as', 'growl', 'דוב לבן שחי בקרח', ['bear']);
  A('squirrel', 'סנאי', ['סנאים'], '1f43f-fe0f', 2, 'm', 'LTJ', 0.4, 22, 15, 20, 'h', 0, 0, 4, 'tail fur rodent climb jump cute longtail claw quick whisker', 'חום אדום אפור', 'eu as am', 'other', 'מכרסם עם זנב עבות שאוסף אגוזים');
  A('turkey', 'תרנגול הודו', ['הודו'], '1f983', 2, 'b', 'LH', 8, 110, 100, 40, 'o', 1, 0, 2, 'tail feath wing beak egg farm il eat fowl claw herd', 'חום אדום שחור', 'am', 'gobble', 'עוף גדול שעושים ממנו שניצל');
  A('llama', 'למה', ['לאמה', 'אלפקה'], '1f999', 2, 'm', 'L', 140, 180, 180, 56, 'h', 0, 0, 4, 'tail fur wool neck farm herd work zoo camelf spit mount longlegs', 'לבן חום', 'am', 'other', 'דומה לגמל קטן בלי דבשת, ויורקת כשהיא כועסת');
  A('raccoon', 'דביבון', ['רקון'], '1f99d', 2, 'm', 'LJT', 7, 60, 30, 24, 'o', 0, 1, 4, 'tail fur climb noct stripe smart swim longtail claw city zoo whisker', 'אפור שחור', 'am', 'other', 'נראה כמו שודד עם מסכה שחורה על העיניים');
  A('sloth', 'עצלן', [], '1f9a5', 2, 'm', 'LTJ', 5, 60, 60, 0.3, 'h', 0, 0, 4, 'fur climb hang claw cute swim noct sleepy tail slow zoo nozil', 'חום אפור', 'am', 'other', 'החיה הכי איטית, תלויה הפוך על עץ');
  A('otter', 'לוטרה', ['כלב נהר', 'לוטרת ים'], '1f9a6', 2, 'm', 'FL', 10, 100, 30, 12, 'c', 0, 0, 4, 'tail fur swim fisheat il cute whisker longtail smart claw zoo rare', 'חום', 'eu as am af', 'other', 'שוחה על הגב ואוכלת דגים בנהר');
  A('orangutan', 'אורנגאוטן', ['אורנג אוטן', 'אורנגוטן', 'אורנגוטנג'], '1f9a7', 2, 'm', 'LTJ', 75, 140, 140, 6, 'h', 0, 1, 2, 'fur climb smart ape walk4 hands rare zoo pow slow', 'כתום אדום חום', 'as', 'ooh', 'קוף־אדם כתום עם ידיים ארוכות מאוד', ['monkey']);
  A('skunk', 'בואש', [], '1f9a8', 2, 'm', 'LJ', 3, 60, 25, 16, 'o', 0, 1, 4, 'tail fur stink noct stripe dig longtail claw zoo nozil', 'שחור לבן', 'am', '', 'שחור־לבן, ומתיז ריח נורא');
  A('beaver', 'בונה', [], '1f9ab', 2, 'm', 'FLJ', 20, 100, 30, 8, 'h', 0, 0, 4, 'tail fur rodent swim build noct claw herd zoo nozil whisker', 'חום', 'am eu', 'other', 'מכרסם שבונה סכרים מעצים, עם זנב שטוח');
  A('shrimp', 'שרימפס', ['חסילון', 'שרימפ'], '1f990', 2, 'k', 'S', 0.02, 10, 3, 2, 'o', 0, 0, 10, 'shell swim egg tail antenna il herd eat', 'ורוד כתום', 'all', '', 'סרטן קטן וורוד שחי בים');
  A('lobster', 'לובסטר', [], '1f99e', 2, 'k', 'S', 1, 40, 10, 3, 'o', 0, 1, 10, 'shell swim egg tail antenna pinch eat', 'אדום כחול חום', 'all', '', 'סרטן ים גדול ואדום עם צבתות ענקיות', ['crab']);
  A('caterpillar', 'זחל', ['זחלים'], '1f41b', 2, 'i', 'LT', 0.003, 5, 1, 0.1, 'h', 0, 0, 16, 'crawl il pest meta slow', 'ירוק שחור', 'all', '', 'זוחל על עלים, ואחר כך הופך לפרפר');
  A('beetle', 'חיפושית', ['חיפושית זבל', 'חיפושיות'], '1fab2', 2, 'i', 'L', 0.002, 2, 1, 2, 'o', 0, 0, 6, 'wing fly shell il egg antenna', 'ירוק שחור חום', 'all', '', 'חרק עם שריון קשה ומבריק על הגב');
  A('carp', 'קרפיון', ['דג קרפיון'], '1f41f', 2, 'f', 'F', 3, 50, 20, 12, 'o', 1, 0, 0, 'swim fin tail scale egg eat il farm herd old', 'אפור כחול', 'all', '', 'דג שעושים ממנו גפילטע פיש');

  // --- רמה 3: אתגר ---
  A('oyster', 'צדפה', ['צדפות'], '1f9aa', 3, 'o', 'S', 0.1, 10, 5, 0, 'o', 0, 0, 0, 'shell il egg pearl still slow nopred eat', 'אפור לבן', 'all', '', 'נסגרת בתוך קונכייה, ולפעמים יש בה פנינה');
  A('squid', 'דיונון', ['קלמארי', 'קלמרי'], '1f991', 3, 'o', 'S', 1, 50, 15, 35, 'c', 0, 0, 10, 'swim tent ink egg il fin herd camo eat', 'ורוד אדום', 'all', '', 'דומה לתמנון, אבל עם עשר זרועות וגוף מאורך');
  A('puffer', 'אבו נפחא', ['דג נפוח', 'דג בלון', 'נפוחית'], '1f421', 3, 'f', 'S', 1, 30, 20, 3, 'c', 0, 2, 0, 'swim fin tail egg venom spike il slow teeth', 'צהוב חום', 'all', '', 'דג שמתנפח לכדור קוצני כשמפחידים אותו');
  A('buffalo', 'תאו', ["ג'מוס", 'באפלו', 'תאו מים'], '1f403', 3, 'm', 'LF', 700, 270, 170, 50, 'h', 1, 2, 4, 'tail fur horn hoof herd farm il milk swim bovine eat tanach', 'שחור אפור', 'as af', 'moo', 'דומה לפרה שחורה וגדולה עם קרניים רחבות, ואוהב בוץ');
  A('bison', 'ביזון', ['ביסון'], '1f9ac', 3, 'm', 'L', 800, 320, 180, 55, 'h', 1, 2, 4, 'tail fur horn hoof herd hump bovine beard zoo nozil', 'חום', 'am eu', 'other', 'שור פרא ענק ושעיר מהערבות של אמריקה');
  A('moose', 'מוס', ['אייל קורא', 'אייל הקורא'], '1face', 3, 'm', 'LJFI', 500, 280, 200, 55, 'h', 1, 2, 4, 'tail fur horn hoof swim deerf longlegs zoo nozil', 'חום', 'am eu as', 'other', 'האייל הכי גדול בעולם, עם קרניים רחבות כמו כפות', ['deer']);
  A('badger', 'גירית', [], '1f9a1', 3, 'm', 'LJU', 10, 80, 30, 25, 'o', 0, 1, 4, 'tail fur dig noct stripe il claw herd whisker', 'אפור שחור לבן', 'eu as am', 'other', 'חופרת מחילות, עם פסים שחור־לבן על הפנים');
  A('coral', 'אלמוג', ['אלמוגים'], '1fab8', 3, 'j', 'S', 5, 100, 100, 0, 'c', 0, 0, 0, 'il colorful build rare herd still slow nopred', 'אדום כתום ורוד', 'all', '', 'נראה כמו צמח או אבן צבעונית בים, אבל הוא בעל חיים');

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
    const more = 'ארבה,חגב,חרגול,סלעם,בת יענה,בת היענה,חתול פרא,חתול חולות,נמר שלג,נמר הים,כלב רועים,כלב זאב,כלב בר,זאב ים,סוס פוני,סוס פרא,פיל ים,ארי ים,אריה הים,פרת ים,פרת הים,תוכי קקדו,קקדו,דררה,מיינה,עורבני,צופית,דוכיפת,סלעית,חוחית,אדום החזה,פשוש,עפרוני,בולבול,סנונית,סיס,חסידה לבנה,שקנאי,אנפית,אנפה,אנפית בקר,עגור,קורמורן,שחף,נקר,קוקיה,שלדג,ינשוף עיטם,לילית,בז,בז מצוי,נץ,דיה,דאה,חיוויאי,רחם,עזנייה,עוזניה,קונדור,אלבטרוס,טוקאן,קוליברי,יונק דבש,אמו,קיווי,קזואר,שליו,חוגלה,פסיון,פניניה,תרנגולת מים,ברווזן,כלב הבית,זאב ערבות,תן זהוב,שועל פנק,פנק,שועל הקוטב,שועל קוטב,קרקל,לינקס,סרוול,ברדלס,ציטה,פומה,יגואר,פנתר שחור,צבוע,צבוע מנומר,נמייה,סוריקטה,סמור,חמוס,גחן,שימפנזה,בונובו,גיבון,בבון,מנדריל,למור,לורי,טפיר,דורבן,חפרפרת,חדף,גרביל,שרקן,צינצילה,נוטריה,קפיברה,מרמיטה,ארמדיל,דוב נמלים,אוכל נמלים,פנגולין,ברווזן אוסטרלי,פלטיפוס,וומבט,שד טסמני,אופוסום,ולבי,יעל,עז בר,כבש בר,יחמור,ראם,דישון,אנטילופה,גנו,אוריקס,אימפלה,גזל,אייל הצפון,אוקפי,אלפקה,דרומדר,יאק,פרד,פרדה,פוני,שפן סלעים,שפן הסלע,לוויתן קטלן,אורקה,בלוגה,ראשתן,נרוול,כריש לבן,כריש פטיש,כריש לוויתן,טריגון,חתול ים,מנטה,דג חרב,דג ליצן,נמו,סלמון,טונה,אמנון,מושט,בורי,דניס,לברק,פורל,סרדין,הרינג,בקלה,צלופח,מורנה,ברקודה,פיראנה,שפמנון,סוסון ים,כוכב ים,קיפוד ים,ספוג ים,שושנת ים,קלמר,נאוטילוס,איגואנה,זיקית,שממית,גקו,חרדון,דרקון קומודו,קומודו,קוברה,צפע,פיתון,אנקונדה,בואה,עכסן,צב ים,צב מים,סלמנדרה,טריטון,אקסולוטל,גמל שלמה,שפירית,צרעה,דבור,ברחש,עש,גחלילית,פרעוש,כינה,פשפש,קרציה,אקרית,טרמיט,מקל סיני,נדל,מרבה רגליים,עלוקה,טרנטולה,אלמנה שחורה,ציקדה,צרצור,מיקי מאוס,ממותה,דינוזאור,טי רקס'.split(',');
    more.forEach(m => EXTRA_SET.add(norm(m)));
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
  const teeth = a => !has(a, 'noteeth') && (a.c === 'm' || (a.c === 'r' && a.id !== 'turtle') || a.id === 'shark' || has(a, 'teeth'));
  const wild = a => !has(a, 'pet') && !has(a, 'farm');
  const col = c => a => a.col.indexOf(c) >= 0;
  const cont = c => a => a.cont.indexOf(c) >= 0 || (a.cont[0] === 'all' && c !== 'po');
  const small = a => a.kg <= 5 && Math.max(a.len, a.ht) <= 60, big = a => a.kg >= 45 || a.id === 'eagle';
  // שמונה שרצים (רש"י, ויקרא יא), שרץ המים, שרץ העוף וכל הרמש
  const sheretz = a => 'iskwoa'.indexOf(a.c) >= 0 || ['mouse', 'rat', 'hamster', 'hedgehog', 'lizard', 'snake', 'turtle'].indexOf(a.id) >= 0;
  const tweet = a => a.id === 'parrot';
  const snd = (...s) => a => s.indexOf(a.snd) >= 0;

  // ---------- תכונות: [מזהה, תבנית, בדיקה] — הראשונה שמתאימה קובעת ----------
  const W = s => '(?:^| )[והבלש]{0,2}(?:' + s + ')(?= |$)';   // מילה שלמה
  const P = s => '(?:^| )[והבלשמכ]{0,2}(?:' + s + ')';        // תחילת מילה (אחרי אותיות שימוש)
  const F = [
    ['creepy', P('שרצ|שורצ|רמש'), sheretz],
    ['arthro', 'פרוקי', a => 'isk'.indexOf(a.c) >= 0],
    ['bones', P('עצמות|שלד|חוליות|עמוד שדרה'), a => 'mbfra'.indexOf(a.c) >= 0 && a.id !== 'shark'],
    ['birth', P('ממליט|יולדת|יולד'), a => a.c === 'm' || has(a, 'birth')],
    ['plant', W('צמח') + '|' + P('פרח|דוממ'), () => false],
    ['meta', P('גולמ|משתנה|מתגלגל|משנה צורה|היה זחל|הייתה זחל|ראשנ'), a => has(a, 'meta')],
    ['camo', P('משנה צבע|מחליפ\\S* צבע|הסוואה|מסתווה'), a => has(a, 'camo')],
    ['oneleg', 'רגל אחת', a => has(a, 'oneleg')],
    ['longlegs', 'רגל\\S* (?:מאוד )?ארוכ', a => has(a, 'longlegs')],
    ['shortlegs', 'רגל\\S* (?:מאוד )?קצר', a => a.lg > 0 && !has(a, 'longlegs') && a.ht < 60],
    ['sharpteeth', 'שיני\\S* (?:מאוד )?חד', a => (teeth(a) && a.d === 'c') || has(a, 'hunt') || ['hippo', 'boar', 'dog', 'bat', 'raccoon', 'badger', 'mouse', 'rat'].indexOf(a.id) >= 0],
    ['queen', 'מלכה', a => has(a, 'queen')], ['rain', 'גשמ', a => has(a, 'rain')], ['pearl', 'פנינ', a => has(a, 'pearl')],
    ['spit', 'יורק', a => has(a, 'spit')], ['crest', 'כרבולת|ציצית', a => has(a, 'crest')], ['cave', 'מערה|מערות', a => has(a, 'cave')],
    ['mount', W('הר|הרימ|צוק|צוקימ'), a => has(a, 'mount')], ['disease', 'מחלות|מחלה|חיידק', a => has(a, 'dis')],
    ['old', 'חי\\S* (?:הרבה|המון) (?:שנימ|זמנ)|מאה שנ|מאריכ', a => has(a, 'old')],
    ['city', P('עירוני|רחוב') + '|(?:^| )ב?עיר(?= |$)', a => has(a, 'city')],
    ['aquarium', 'אקוריומ', a => a.c === 'f' || hab(a, 'S') && a.len < 300],
    ['south', 'קוטב הדרומי', a => a.cont.indexOf('po') >= 0], ['north', 'קוטב הצפוני', a => ['polar', 'seal', 'whale'].indexOf(a.id) >= 0],
    ['move', W('זז|זזה|זזימ|נעה'), a => !has(a, 'still')],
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
    ['feath', 'נוצה|נוצות', a => has(a, 'feath')],
    ['fur', 'פרווה|שיער|שעיר|פרוות|צמרירי', a => has(a, 'fur')],
    ['scale', 'קשקש', a => has(a, 'scale')],
    ['horn', W('קרן|קרניים|קרנות'), a => has(a, 'horn')],
    ['stripe', W('פסים') + '|' + P('מפוספס'), a => has(a, 'stripe')],
    ['spot', 'כתמ|נקוד|מנוקד|מנומר|חברבר', a => has(a, 'spot')],
    ['mane', 'רעמ', a => has(a, 'mane')],
    ['trunk', 'חדק', a => has(a, 'trunk')],
    ['neck', 'צוואר', a => has(a, 'neck')],
    ['bigear', 'אוזנ\\S* (?:גדול|ארוכ|ענק)', a => has(a, 'bigear') || has(a, 'longear')],
    ['ears', 'אוזנ', a => a.c === 'm' && ['seal', 'dolphin', 'whale'].indexOf(a.id) < 0],
    ['beak', 'מקור', a => has(a, 'beak')],
    ['claw', 'טפר|ציפורנ', a => has(a, 'claw')],
    ['cud', 'גרה', a => (a.k && a.c === 'm') || has(a, 'camelf') || has(a, 'cud')],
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
    ['colorful', 'צבעוני|ססגוני|הרבה צבעים', a => has(a, 'colorful')],
    // תנועה
    ['flyhigh', '(?:^| )(?:ש|ה)?(?:עפ|עפה|עפימ|עפות|לעופ|טסה|טס|מעופפת|מעופפ)(?: \\S+)? (?:מאוד )?(?:גבוה|לגובה|בגובה|בשחקימ)', a => ['eagle', 'goose', 'swan', 'flamingo', 'duck'].indexOf(a.id) >= 0],
    ['flyfar', '(?:עפ|עפה|לעופ|טסה) (?:הרבה|רחוק|למרחק)', a => (has(a, 'migr') && has(a, 'fly')) || a.id === 'dove'],
    ['fly', W('עף|עפה|עפים|עפות|טס|טסה') + '|' + P('לעוף|מעופפ|עופפ|תעופה|אוויר|שמיים'), a => has(a, 'fly')],
    ['swim', 'שוח|לשחות|שחיי', a => has(a, 'swim')],
    ['climb', 'מטפס|לטפס', a => has(a, 'climb')],
    ['jump', 'קופצ|לקפוץ|מקפצ|מנתר|מדלג', a => has(a, 'jump')],
    ['under', 'מתחת לאדמה|באדמה|בתוך האדמה|מחיל|חופר', a => hab(a, 'U') || has(a, 'dig')],
    ['hang', 'תלוי|הפוך', a => has(a, 'hang')],
    ['run', '(?:^| )[הו]?(?:רצ|רצה|רצימ|רצות)(?= |$)|' + P('לרוצ|דוהר|ריצה'), a => (a.c === 'm' && a.lg >= 2 && a.sp >= 20 && ['bat', 'kangaroo'].indexOf(a.id) < 0) || ['rooster', 'turkey', 'peacock', 'lizard', 'roach', 'mouse', 'rat', 'hamster'].indexOf(a.id) >= 0],
    // סביבה
    ['fresh', 'נהר|אגמ|נחל|מים מתוקים|יאור|ביצות|בריכ', a => hab(a, 'F')],
    ['water', '(?:^| )[והבלש]{0,2}מים(?= |$)|' + P('מימי|רטוב'), a => hab(a, 'S') || hab(a, 'F')],
    ['sea', '(?:^| )(?:ב|ה|מה|ל|שב|וב|בתוך ה|של ה)?ים(?= |$)|' + W('ימי|ימית|ימיים') + '|' + P('אוקיינוס|אוקיאנוס|מעמקי'), a => hab(a, 'S')],
    ['land', 'יבש|על האדמה|על הקרקע|קרקע', a => hab(a, 'L')],
    ['tree', W('עץ|עצים'), a => hab(a, 'T')],
    ['desert', P('במדבר|מדברי|חיית מדבר') + '|' + W('חול|חולות'), a => hab(a, 'D')],
    ['forest', 'יער|גונגל', a => hab(a, 'J')],
    ['cold', P('קרח|שלג|קוטב|קפוא') + '|' + W('קור|קר|קרים|קרות'), a => hab(a, 'I')],
    ['zooil', '(?=.*(?:גנ חיות|גנ החיות|כלוב|פינת חי|זואולוגי))(?=.*(?:בארצ|ישראל|ירושלימ|רמת גנ))|ספארי|תנכי', a => (has(a, 'zoo') || has(a, 'farm') || has(a, 'pet')) && !has(a, 'nozil')],
    ['zoo', 'גן חיות|גן החיות|זואולוגי|כלוב|פינת חי', a => has(a, 'zoo') || has(a, 'farm') || has(a, 'pet')],
    ['israel', W('בארץ|בישראל|ישראל|ישראלי|ישראלית') + '|' + P('ארץ ישראל|ירושלים'), a => has(a, 'il') || has(a, 'pet') || has(a, 'farm')],
    ['af', 'אפריק', cont('af')], ['as', 'אסיה|הודו|סין', cont('as')], ['eu', 'אירופ', cont('eu')],
    ['am', 'אמריק|ארצות הברית', cont('am')], ['au', 'אוסטרלי', cont('au')], ['po', 'אנטארקטי|אנטרקטי', cont('po')],
    ['pet', 'חיית בית|חיות בית|מחמד|ביתי|מגדלים', a => has(a, 'pet')],
    ['house', W('בבית|בדירה|במטבח|בתים'), a => has(a, 'pet') || has(a, 'house')],
    ['farm', P('חווה|אורווה|חקלא|מבוי') + '|' + W('משק|רפת|לול|דיר|כפר|קיבוץ|מושב'), a => has(a, 'farm')],
    ['wild', 'חיית בר|חיות בר|פרא|בטבע|חופשי', a => wild(a) || ['turtle', 'parrot', 'duck', 'goose', 'hamster', 'rabbit', 'buffalo', 'carp'].indexOf(a.id) >= 0],
    // מחלקות ומשפחות
    ['mammal', 'יונק|מניק|גורים', a => a.c === 'm'],
    ['bird', P('ציפור|בעל כנף') + '|(?:^| )[וה]?(?:עוף|עופות)(?= |$)', a => a.c === 'b'],
    ['fish', '(?:^| )[וה]?(?:דג|דגים|דגה)(?= |$)', a => a.c === 'f'],
    ['reptile', 'זוחל', a => a.c === 'r' || has(a, 'crawl')],
    ['amph', 'דו חי|דוחי', a => a.c === 'a'],
    ['insect', 'חרק', a => a.c === 'i'],
    // (שרצים: ראו בראש הרשימה)
    ['rodent', 'מכרסמ', a => has(a, 'rodent')], ['deerfam', 'משפחת האייל', a => has(a, 'deerf')],
    ['catfam', 'חתולי|משפחת החתול', a => has(a, 'cat')],
    ['dogfam', 'כלבי|משפחת הכלב', a => has(a, 'dog')],
    ['ape', 'קופי אדם|קוף אדם|פרימט|משפחת הקופ|סוג של קוף', a => has(a, 'ape')],
    // תזונה
    ['predator', P('טורפ|דורס|אוכל\\S* (?:חיות|בעלי חיים)|קרניבור') + '|' + W('טרף|צד|צדה|ציד'), a => (a.d === 'c' && !has(a, 'nopred')) || has(a, 'hunt')],
    ['meat', 'בשר', a => (a.d === 'c' && !has(a, 'nopred') && a.id !== 'ladybug') || has(a, 'hunt') || ['pig', 'dog', 'boar', 'rat', 'crow', 'raccoon', 'badger', 'hedgehog', 'roach', 'fly', 'ant', 'skunk'].indexOf(a.id) >= 0],
    ['herb', 'צמחונ|עשב|צמחים|עלים|ירק|אוכל\\S* רק צמח', a => a.d === 'h'],
    ['omni', 'אוכל\\S* הכל|כל דבר|אוכל\\S* גם', a => a.d === 'o'],
    // כשרות
    ['impure', 'טמא|טרפה|טריפה|אסור\\S* (?:לאכול|באכילה)', a => !a.k],
    ['kosher', 'כשר|טהור|(?:מותר|אפשר)\\S* (?:לאכול|באכילה)', a => !!a.k],
    ['eaten', 'אוכלים|נאכל|מאכל|שניצל|על האש', a => has(a, 'eat') && !!a.k],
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
    ['medium', 'בינוני', a => !big(a) && !small(a)],
    ['big', 'גדול', big],
    ['small', 'קטנ', small],
    ['tall', 'גבוה', a => (a.ht > 150 && a.lg > 0) || has(a, 'tall')],
    ['low', 'נמוכ', a => a.ht < 50],
    ['long', 'ארוכ', a => ['croc', 'snake', 'worm', 'whale', 'shark', 'dolphin', 'giraffe', 'caterpillar', 'peacock', 'flamingo', 'otter', 'lizard'].indexOf(a.id) >= 0],
    ['heavy', 'כבד|שוקל\\S* הרבה', a => a.kg >= 100],
    ['fat', 'שמנ|עבה|עגלגל', a => has(a, 'fat')],
    ['thin', P('רזה') + '|' + W('דק|דקה|צר|צרה'), a => has(a, 'thin')],
    ['fast', 'מהיר|מהר|זריז', a => a.sp >= 50 || has(a, 'quick')],
    ['slow', 'איטי|לאט', a => has(a, 'slow')],
    ['strong', 'חזק', a => str(a) >= 40 || has(a, 'pow') || has(a, 'strong')],
    ['weak', 'חלש', a => str(a) < 4 && !has(a, 'pow')],
    // התנהגות
    ['sleepnight', 'ישנ\\S* בלילה|ער\\S* ביום|פעיל\\S* ביום', a => !has(a, 'noct')],
    ['sleepy', 'ישנ\\S* (?:הרבה|המון|כל היומ|רוב)|אוהב\\S* לישונ|עצלנ', a => has(a, 'sleepy')],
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
    ['slime', '(?:^| )(?:ה|ב|עמ )?ריר|' + P('חלקלק'), a => has(a, 'slime')],
    ['ink', W('דיו'), a => has(a, 'ink')],
    ['stink', 'מסריח|סירחונ|ריח (?:רע|חזק|לא|נורא)', a => has(a, 'stink')],
    ['talk', 'מדבר|לדבר|מחק|חוזר\\S* על מילים', a => has(a, 'talk')],
    // קולות
    ['s-bark', 'נובח|נביח|הב הב', snd('bark')], ['s-roar', 'שואג|שאג', snd('roar', 'growl')],
    ['s-meow0', 'מיאו', snd('meow')], ['s-meow', 'מיילל|יללה|ילל', snd('meow', 'howl')], ['s-moo', 'גועה|מו מו|געיי', snd('moo')],
    ['s-neigh', 'צוהל|צהל', snd('neigh')], ['s-baa', 'פועה|מה מה|פעי', snd('baa')], ['s-bray', 'נוער|נעיר', snd('bray')],
    ['s-quack', 'געגע|גע גע|קווה', snd('quack', 'honk')], ['s-ribbit', 'מקרקר|קרקור|קווה קווה', snd('ribbit', 'crow', 'gobble', 'caw')],
    ['s-buzz', 'מזמזמ|זמזומ|זזז', snd('buzz')], ['s-crow', 'קוקוריקו|קורא בבוקר|מעיר', snd('crow')],
    ['s-chirp', 'מצרצר|צרצור', snd('chirp')], ['s-hiss', 'לוחש|נושפ|סססס', snd('hiss')],
    ['s-chirp2', 'מצייצ|ציוצ', tweet], ['s-tweet', P('מזמר|שירה') + '|' + W('שר|שרה|שיר|שירים'), a => tweet(a) || has(a, 'sing') || a.snd === 'sing'],
    ['s-oink', 'נוחר|נחיר|מחרחר|חרחור', snd('oink')], ['s-squeak', 'מצפצפ|ציפצופ|צפצופ|חורק', a => ['squeak', 'click'].indexOf(a.snd) >= 0 || tweet(a)],
    ['s-trumpet', 'מתרועע|תרועה|חצוצר|מחצצר', snd('trumpet')], ['s-coo', 'הומה|המיה', snd('coo')], ['s-growl', 'נוהמ|נהמ', snd('roar', 'growl')],
    ['s-caw', 'מקרקע|קרע קרע', snd('caw')], ['s-hoot', 'שורק', snd('hoot')],
    ['sound', 'רעש|רועש|קול|צועק|משמיע', a => !!a.snd],
    ['quiet', 'שקט', a => !a.snd],
    // שונות
    ['gemara', 'בגמרא|במשנה', a => has(a, 'tanach') || has(a, 'gem')],
    ['tanach', 'תנך|בתורה|במקרא|מוזכר|בפסוק|בתהילים|בחומש', a => has(a, 'tanach')],
    ['noah', 'תיבת נח|תיבה', a => hab(a, 'L') || hab(a, 'A')],
    ['rare', 'נדיר|הכחדה|נכחד|מוגנ', a => has(a, 'rare')],
    ['common', 'נפוצ|רואים אותה הרבה|בכל מקום', a => !has(a, 'rare') && (has(a, 'il') || has(a, 'pet') || has(a, 'farm'))],
    ['alive', 'בעל חיים|יצור חי|נושמ', () => true]
  ].map(f => [f[0], new RegExp(np(f[1].indexOf('(?:^| )') >= 0 ? f[1] : P(f[1]))), f[2]]);

  // ---------- קולות בכתב: "היא עושה מוווו?" ----------
  // המפתחות אחרי צמצום: אותיות חוזרות מתכווצות (מוווו → מו) וחזרות מתכווצות (הב הב → הב)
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
    if (!rest.length || rest.length > 6 || (vi < 0 && rest.join() === 'זז')) return null;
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
  function ask(target, raw, deep) {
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

    // כמה תכונות בשאלה אחת: כל חלק נבדק לבד. "ו" = שניהם נכונים, "או" = לפחות אחד
    if (!deep) {
      const parts = [[]], ops = [];
      tok.forEach((w, i) => {
        if (i && w === 'או') { ops.push('or'); parts.push([]); }
        else if (i && w === 'וגמ') { ops.push('and'); parts.push([]); }
        else if (i && /^ו../.test(w) && !/^ורוד/.test(w)) { ops.push('and'); parts.push([w.slice(1)]); }
        else parts[parts.length - 1].push(w);
      });
      if (ops.length && parts.every(x => x.length) && ops.every(o => o === ops[0])) {
        const rs = parts.map(x => ask(target, x.join(' '), true));
        if (rs.every(r => r.type === 'answer')) return { type: 'answer', yes: ops[0] === 'or' ? rs.some(r => r.yes) : rs.every(r => r.yes), feature: 'multi' };
      }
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

  // ---------- רמזים ----------
  // ארבעה רמזים לכל חיה, מהעדין ביותר עד המכוון ביותר. "~תכונה" = לא נותנים את הרמז אם השחקן כבר שאל על התכונה הזו
  const CLUES = {
    lion: ['ישנה או נחה בערך 20 שעות ביום', 'הנקבות עושות את רוב הציד', 'שומעים את הקול שלה ממרחק של קילומטרים~s-roar', 'מופיעה על הסמל של ירושלים'],
    tiger: ['הסימנים על הגוף שלה שונים מחיה לחיה, כמו טביעת אצבע', 'אוהבת להיכנס למים, בניגוד לרוב המשפחה שלה', 'חיה וצדה לבד, בלי להקה~alone', 'יותר גדולה וכבדה מאריה'],
    elephant: ['ההיריון שלה נמשך כמעט שנתיים', 'לא מסוגלת לקפוץ~jump', 'מפורסמת בזיכרון הטוב שלה', 'מתקלחת בעזרת האף'],
    giraffe: ['ישנה מעט מאוד, ולרוב בעמידה', 'הלשון שלה כהה, וארוכה בערך חצי מטר', 'כדי לשתות היא חייבת לפשק את הרגליים', 'אוכלת עלים שאחרים לא מגיעים אליהם'],
    zebra: ['אנשים ניסו לאלף אותה לרכיבה, וכמעט תמיד נכשלו~ride', 'אין שתיים בעולם שנראות בדיוק אותו דבר', 'גרה ליד אריות, ולכן היא תמיד על המשמר', 'הצבעים שלה מזכירים מעבר חציה'],
    monkey: ['מנקה לחברים את השיער כדי להתיידד איתם', 'יש לה טביעות אצבעות', 'הגיעה באוניות לשלמה המלך', 'אוהבת לחקות אנשים'],
    gorilla: ['בונה לעצמה מיטה חדשה מעלים כל ערב', 'נראית מפחידה, אבל אוכלת כמעט רק צמחים~herb', 'לזכר המבוגר יש גב בצבע כסף', 'דופקת על החזה'],
    bear: ['חוש הריח שלה מהטובים בעולם', 'דוד המלך הרג אחת כזו כשהיה רועה', 'אוכלת המון בסתיו כדי להשמין לקראת החורף', 'יש בובה רכה בצורתה כמעט בכל חדר ילדים'],
    panda: ['אוכלת יותר מעשר שעות ביום', 'הגור שלה נולד קטנטן, בערך 100 גרם', 'כמעט כל אלה שבגני החיות בעולם שייכות לסין', 'אוכלת כמעט רק צמח אחד'],
    wolf: ['חיה במשפחה שאבא ואמא מובילים אותה', 'יעקב אבינו המשיל אליה את בנימין', 'מדברת עם חברותיה ממרחק בקול ארוך~s-meow', 'קרובת המשפחה הפראית של חיית מחמד מוכרת~dogfam'],
    fox: ['שומעת עכבר שזז מתחת לשלג', 'רבי עקיבא צחק כשראה אחת כזו יוצאת מקודש הקודשים', 'במשלים היא תמיד הערמומית~smart', 'יש לה זנב עבות שבו היא מתכסה בקור'],
    dog: ['מזיעה דרך כפות הרגליים', 'לא השמיעה קול בלילה של יציאת מצרים', 'עובדת במשטרה ובצבא~work', 'מראה בזנב שהיא שמחה'],
    cat: ['בגמרא כתוב שאפשר ללמוד ממנה צניעות', 'לא מרגישה טעם מתוק', 'כמעט תמיד נוחתת על הרגליים', 'מגרגרת כשנעים לה'],
    mouse: ['הלב שלה דופק מאות פעמים בדקה', 'השיניים שלה גדלות כל החיים', 'עוברת בחור קטן כמו מטבע', 'יש אביזר של מחשב שנקרא על שמה'],
    rabbit: ['התורה מזכירה אותה בין החיות הטמאות~tanach', 'רואה כמעט מסביב בלי לסובב את הראש', 'דופקת ברגל כדי להזהיר מסכנה', 'הרגליים האחוריות שלה ארוכות מהקדמיות'],
    horse: ['יכולה לישון בעמידה', 'לשלמה המלך היו אלפים כאלה', 'מכינים לה נעליים מברזל', 'מודדים כוח של מנועים לפיה'],
    donkey: ['אחת כזו דיברה פעם, והתורה מספרת על זה', 'את הבכור שלה פודים בשה', 'כתוב שהמשיח יבוא רכוב עליה~ride', 'מפורסמת בעקשנות שלה'],
    cow: ['הקיבה שלה מחולקת לארבעה חלקים', 'ההדפס של האף שלה מיוחד לה, כמו טביעת אצבע', 'לועסת את אותו אוכל שוב ושוב~cud', 'פרעה חלם על שבע כאלה, ועוד שבע'],
    sheep: ['זוכרת פנים של חברות שלה במשך שנים', 'משה רבנו ודוד המלך טיפלו בכאלה', 'כשאחת הולכת, כולן הולכות אחריה~herd', 'מהזכר שלה מכינים שופר'],
    goat: ['האישונים בעיניים שלה מלבניים', 'עומדת בקלות על צוקים תלולים~climb', 'שתיים כאלה היו חלק מעבודת יום הכיפורים', 'שרים עליה בסוף ליל הסדר'],
    pig: ['מהחיות החכמות ביותר שמגדלים~smart', 'מתגלגלת בבוץ כדי להתקרר', 'יש לה סימן כשרות אחד, אבל חסר לה השני~split', 'האף שלה שטוח ועגול'],
    camel: ['יכולה לסגור את הנחיריים', 'אליעזר לקח עשר כאלה כשהלך לחפש כלה ליצחק', 'יש לה ריסים ארוכים ששומרים מחול~desert', 'שותה יותר ממאה ליטר בבת אחת'],
    kangaroo: ['הגור שלה נולד קטן כמו שעועית', 'נשענת על הזנב כאילו הוא עוד רגל', 'מופיעה על הסמל של מדינה רחוקה', 'מתאגרפת עם החברות שלה'],
    hedgehog: ['נחש ארסי לא תמיד מצליח להזיק לה', 'ישנה חודשים בחורף~hibern', 'יוצאת לגינה בלילה לחפש חרקים~noct', 'כשהיא נבהלת היא נסגרת'],
    bat: ['מוצאת את הדרך בעזרת הד', 'התורה מונה אותה עם העופות, אבל היא מניקה~mammal', 'גרה עם המון חברות במערה~herd', 'נחה כשהראש שלה למטה~hang'],
    rhino: ['רואה רע מאוד', 'יש ציפורים קטנות שיושבות עליה ומנקות אותה', 'ציידים רודפים אחריה בגלל חלק אחד בגוף שלה', 'מה שיש לה על האף עשוי מאותו חומר כמו ציפורניים'],
    hippo: ['נראית כאילו היא שוחה, אבל באמת היא הולכת על הקרקעית~swim', 'העור שלה מפריש נוזל אדמדם ששומר עליו מהשמש', 'יוצאת בלילה לאכול עשב~noct', 'פותחת פה עצום כדי להפחיד'],
    deer: ['חלק מהגוף של הזכר נושר וצומח מחדש כל שנה', 'יעקב אבינו המשיל אליה את נפתלי', 'בתהילים היא עורגת למים', 'לגורים שלה יש נקודות לבנות על הגב'],
    seal: ['עוצרת את הנשימה הרבה זמן', 'שכבת שומן עבה שומרת לה על החום', 'ביבשה היא מתקדמת על הבטן', 'דוב הקוטב אוהב לצוד אותה'],
    dolphin: ['ישנה רק עם חצי מוח בכל פעם', 'יש לה שריקה מיוחדת, כמו שם פרטי', 'עולה למעלה כדי לנשום אוויר', 'אפשר לפגוש אותה מקרוב באילת'],
    whale: ['אוכלת יצורים קטנים מאוד ביחס אליה', 'שרה, והקול שלה נשמע למרחק עצום~s-tweet', 'הלב שלה גדול בערך כמו אופנוע', 'נושפת עמוד של אדים מהראש'],
    shark: ['אין לה אף עצם אחת בגוף~bones', 'השיניים שלה מתחלפות כל החיים', 'מרגישה חשמל שיוצא מחיות אחרות', 'חלק אחד ממנה שמציץ מהמים מספיק כדי להבהיל מתרחצים'],
    goldfish: ['ישנה בעיניים פתוחות, כי אין לה עפעפיים', 'התחילו לגדל אותה בסין לפני יותר מאלף שנה', 'אומרים שהזיכרון שלה קצר, וזה לא נכון', 'באגדה היא מגשימה שלוש משאלות'],
    octopus: ['יש לה שלושה לבבות', 'הדם שלה כחול', 'משנה צבע תוך שנייה~camo', 'נכנסת לחורים קטנים כי אין לה עצמות~bones'],
    jellyfish: ['אין לה מוח ואין לה לב', 'כמעט כל הגוף שלה עשוי מים', 'מגיעה בהמוניה לחופי הארץ בקיץ', 'הזרמים סוחפים אותה, ואנשים יוצאים מהמים בגללה'],
    crab: ['מחליפה את הבגד הקשה שלה כשהיא גדלה', 'אם איבדה רגל, היא יכולה להצמיח חדשה', 'העיניים שלה על מקלות קטנים', 'לא הולכת ישר'],
    turtle: ['יכולה לחיות יותר ממאה שנה~old', 'אין לה שיניים~teeth', 'לא יכולה לצאת מהבית שלה', 'במשל המפורסם היא ניצחה במרוץ'],
    croc: ['לא יכולה להוציא את הלשון מהפה', 'נושאת את הגורים שלה בפה בזהירות', 'מחכה שעות בלי לזוז, ורק העיניים בחוץ', 'המטה של אהרן הכהן הפך לכזו'],
    snake: ['מריחה בעזרת הלשון', 'פושטת את כל העור שלה בבת אחת', 'בולעת את האוכל שלם', 'פעם היו לה רגליים, לפי מה שכתוב בפרשת בראשית'],
    lizard: ['צריכה להתחמם בשמש לפני שהיא מתחילה לזוז', 'חלק מהקרובות שלה הולכות על התקרה', 'רואים אותה על גדרות אבן בקיץ', 'משאירה מאחור חלק מהגוף ובורחת'],
    frog: ['שותה דרך העור', 'נולדת בלי רגליים', 'תופסת אוכל בלשון דביקה', 'הייתה אחת מעשר המכות'],
    rooster: ['אומרים עליה ברכה בכל בוקר', 'יש בעולם יותר ממנה מאשר בני אדם', 'יש לה כרבולת~crest', 'השעון המעורר של הכפר'],
    duck: ['המים מחליקים לה מהנוצות', 'הקטנים שלה הולכים אחריה בטור', 'בין האצבעות שלה יש קרום', 'יש צעצוע צהוב לאמבטיה בצורתה'],
    goose: ['עפה עם חברות בצורה של ראש חץ', 'שומרת על חצרות כמעט כמו כלב', 'פעם כתבו בעזרת הנוצות שלה', 'נראית כמו אחות גדולה של ברווז'],
    swan: ['נשארת בדרך כלל עם אותו בן זוג', 'מהכבדות ביותר שמצליחות לעוף~fly', 'הגוזלים שלה אפורים, והיא לא', 'באגדה, הברווזון המכוער גדל להיות כזו'],
    eagle: ['התורה אומרת שבני ישראל נישאו על כנפיה', 'רואה אוכל ממרחק של קילומטרים', 'דואה זמן רב כמעט בלי לנפנף', 'הרבה באים לגמלא כדי לראות אותה'],
    owl: ['מסובבת את הראש כמעט סיבוב שלם', 'עפה בלי שום רעש', 'לא יכולה להזיז את העיניים, רק את הראש', 'חקלאים אוהבים אותה כי היא אוכלת עכברים'],
    parrot: ['יש סוגים שלה שחיים יותר מחמישים שנה~old', 'מחזיקה אוכל ברגל, כמו ביד', 'המקור שלה מעוקל וחזק מאוד', 'חוזרת על מה שאומרים לה~talk'],
    peacock: ['שלמה המלך קיבל כאלה באוניות', 'רק הזכר מקושט, הנקבה פשוטה', 'יש עליה ציורים שנראים כמו עיניים', 'אומרים על מי שמתגאה שהוא כמוה'],
    penguin: ['האבא מחמם את הביצה על הרגליים', 'עומדת צפוף עם חברות ומתחלפת איתן כדי להתחמם', 'מחליקה על הבטן', 'נראית כאילו היא לבושה בחליפה'],
    flamingo: ['נולדת אפורה ומשנה צבע כשהיא גדלה', 'הצבע שלה מגיע מהאוכל שהיא אוכלת', 'אוכלת כשהראש שלה הפוך', 'ישנה בעמידה על רגל אחת~oneleg'],
    crow: ['זוכרת פנים של מי שהציק לה', 'משתמשת במקלות ככלי עבודה', 'הביאה אוכל לאליהו הנביא', 'נח שלח אותה מהתיבה, והיא לא הביאה בשורה'],
    dove: ['מוצאת את הדרך הביתה ממאות קילומטרים', 'פעם שלחו איתה מכתבים', 'עם ישראל נמשל אליה', 'רואים אותה בכל כיכר בעיר'],
    bee: ['רוקדת כדי להסביר לחברות איפה האוכל', 'בונה צורות של משושה', 'יש לה מלכה~queen', 'נביאה אחת בתנ״ך נקראה על שמה'],
    ant: ['סוחבת הרבה יותר מהמשקל שלה', 'שלמה המלך שלח את העצלנים ללמוד ממנה', 'מסמנת לחברות שביל בעזרת ריח', 'אוספת בקיץ לקראת החורף'],
    butterfly: ['מרגישה טעם עם הרגליים', 'שותה דרך קשית מגולגלת', 'יש סוגים שלה שנודדים אלפי קילומטרים~migr', 'פעם היא נראתה אחרת לגמרי~meta'],
    ladybug: ['עושה את עצמה מתה כשהיא מפחדת', 'חקלאים שמחים בה, כי היא אוכלת כנימות', 'מפרישה נוזל צהוב ומר', 'הכנפיים שלה מתחבאות מתחת למכסה מנוקד~spot'],
    fly: ['אחת כזו בכוס היין הסתבכה עם שר המשקים של פרעה', 'רואה כמעט לכל הכיוונים', 'חיה רק כמה שבועות', 'קשה מאוד לתפוס אותה ביד'],
    mosquito: ['רק הנקבה מציקה לאנשים', 'מטילה את הביצים במים עומדים', 'לפי הגמרא, אחת כזו הענישה את טיטוס הרשע', 'בגללה שמים רשתות בחלונות'],
    roach: ['יכולה לחיות כמה ימים גם בלי ראש', 'קשה מאוד להיפטר ממנה', 'בורחת כשמדליקים את האור~noct', 'מזמינים מדביר בגללה'],
    spider: ['לפי המדרש, היא הצילה את דוד המלך במערה', 'החוט שלה חזק מפלדה באותו עובי', 'לרוב הסוגים שלה יש שמונה עיניים', 'מחכה שהאוכל יידבק'],
    scorpion: ['זוהרת כשמאירים עליה באור מיוחד', 'נושאת את הגורים שלה על הגב', 'יכולה להסתדר חודשים בלי אוכל', 'בגללה נזהרים כשמרימים אבן'],
    snail: ['קרובת המשפחה שלה בים קשורה לתכלת', 'יכולה לישון חודשים בקיץ', 'משאירה אחריה שביל מבריק~slime', 'יוצאת לטייל אחרי הגשם~rain'],
    worm: ['אין לה עיניים ואין לה אוזניים', 'עוזרת לחקלאים, כי היא משפרת את האדמה', 'נושמת דרך העור', 'דייגים משתמשים בה כפיתיון'],
    leopard: ['סוחבת אוכל כבד לראש העץ', 'בפרקי אבות כתוב להיות עז כמוה', 'פעם היא חיה במדבר יהודה', 'הנביא אומר שהיא לא יכולה לשנות את מה שיש לה על העור~spot'],
    cricket: ['האוזניים שלה נמצאות ברגליים', 'רק הזכר מנגן', 'מנגנת על ידי שפשוף של הכנפיים', 'שומעים אותה בלילות הקיץ~noct'],
    rat: ['משמיעה מין צחוק כשמדגדגים אותה', 'מאמנים אותה למצוא מוקשים', 'מתרבה מהר מאוד', 'גרה בביוב'],
    boar: ['הגורים שלה מפוספסים, והיא לא', 'חופרת באדמה בעזרת האף', 'נמשלו אליה אויבי ישראל בתהילים', 'מפורסמת בטיולים שלה ברחובות חיפה'],
    koala: ['ישנה בערך 20 שעות ביום~sleepy', 'כמעט לא צריכה לשתות מים', 'אוכלת עלים שרעילים לחיות אחרות', 'קוראים לה דוב, אבל היא בכלל לא'],
    hamster: ['רצה קילומטרים בלילה אחד', 'אחד הסוגים המוכרים שלה הגיע מסוריה', 'ממלאת את הלחיים באוכל', 'מסתובבת בגלגל'],
    polar: ['העור שלה שחור', 'שוחה עשרות קילומטרים במים קפואים', 'מריחה אוכל ממרחק של יותר מקילומטר', 'קשה לראות אותה בשלג'],
    squirrel: ['שוכחת איפה הסתירה אוכל, וככה נשתלים עצים', 'הזנב משמש לה גם שמיכה', 'מדלגת מענף לענף~jump', 'מפצחת אגוזים'],
    turkey: ['הראש שלה משנה צבע לפי מצב הרוח', 'היא מאמריקה, אבל השם שלה הוא של מדינה באסיה', 'כשהיא מתנפחת היא פורשת זנב כמו מניפה', 'בארץ עושים ממנה הרבה שווארמה'],
    llama: ['לפעמים היא שומרת על עדרי כבשים', 'חיה בהרים גבוהים~mount', 'כשמעמיסים עליה יותר מדי היא פשוט מתיישבת', 'יורקת כשהיא כועסת~spit'],
    raccoon: ['האצבעות שלה כל כך רגישות, שהיא כמעט רואה איתן', 'פותחת פחי אשפה', 'ממששת את האוכל שלה בתוך מים', 'נראית כמו שודד עם מסכה'],
    sloth: ['יורדת מהעץ לשירותים בערך פעם בשבוע~tree', 'על השיער שלה צומחות אצות', 'מבלה את החיים כשהיא הפוכה~hang', 'השם שלה הוא גם כינוי למי שלא אוהב לעבוד'],
    otter: ['השיער שלה כל כך צפוף, שהמים לא נכנסים', 'אוהבת לשחק ולהתגלש', 'יש ממנה מעט מאוד בארץ, בעיקר בצפון~rare', 'תופסת דגים בנהר~eatfish'],
    orangutan: ['פירוש השם שלה הוא "איש היער"', 'הגור נשאר עם האימא כשבע שנים', 'הידיים שלה ארוכות בהרבה מהרגליים', 'השיער שלה כתום~c-orange'],
    skunk: ['רוקעת ברגליים כאזהרה לפני שהיא תוקפת', 'טורפים גדולים מעדיפים לעקוף אותה', 'מתיזה למרחק של כמה מטרים', 'מי שפוגש אותה צריך להתקלח הרבה~stink'],
    beaver: ['השיניים שלה כתומות', 'הכניסה לבית שלה נמצאת מתחת למים', 'מפילה עצים שלמים', 'המהנדסת של הנהרות~build'],
    shrimp: ['הלב שלה נמצא בתוך הראש', 'בורחת בשחייה אחורה', 'משנה צבע כשמבשלים אותה', 'מוגשת במסעדות לא כשרות'],
    lobster: ['הדם שלה כמעט כחול', 'ממשיכה לגדול כל החיים', 'בטבע היא כהה, ורק בבישול היא נהיית אדומה', 'יד אחת שלה גדולה מהשנייה'],
    caterpillar: ['אוכלת כמעט בלי הפסקה', 'מגדילה את המשקל שלה פי מאות', 'קרובת משפחה שלה מייצרת משי', 'עוד תשתנה לגמרי~meta'],
    beetle: ['יש ממנה יותר מינים מכל קבוצה אחרת של חיות', 'הכנפיים הקדמיות שלה קשות ושומרות על האחוריות', 'במצרים העתיקה ציירו אותה על תכשיטים', 'יש מכונית ישנה ועגולה שנקראת כמוה'],
    carp: ['יכולה לחיות עשרות שנים', 'מגדלים אותה בבריכות בקיבוצים~farm', 'מחפשת אוכל בקרקעית הבוצית', 'פעם שמו אותה באמבטיה לפני שבת'],
    oyster: ['מסננת הרבה מאוד מים כל יום', 'נשארת כמעט כל החיים באותו מקום~move', 'הופכת גרגר קטן לתכשיט~pearl', 'נסגרת חזק כשנוגעים בה'],
    squid: ['יורה מים כדי להתקדם, כמו מטוס סילון', 'לסוג הענק שלה יש מהעיניים הגדולות בעולם', 'משאירה ענן כהה ובורחת~ink', 'מוגשת בצורת טבעות במסעדות לא כשרות'],
    puffer: ['השיניים שלה מחוברות ונראות כמו מקור', 'הגיעה לים התיכון דרך תעלת סואץ', 'אסור לאכול אותה, כי יש בה רעל קטלני~venom', 'נעשית עגולה כשהיא נבהלת'],
    buffalo: ['שוכבת בבוץ כדי להתקרר', 'אפשר לראות אותה בשמורת החולה', 'מהחלב שלה מכינים גבינת מוצרלה~milk', 'הקרניים שלה ענקיות ומעוקלות~horn'],
    bison: ['פעם נשארו ממנה רק מאות בודדות בטבע', 'החיה הלאומית של ארצות הברית', 'מפנה שלג בעזרת הראש הכבד שלה', 'מקדימה היא שעירה מאוד, ומאחור פחות'],
    moose: ['צוללת כדי לאכול צמחי מים', 'נהגים בשוודיה ובקנדה נזהרים ממנה', 'הזכר מאבד כל שנה משהו ששוקל עשרות קילוגרמים', 'הגדולה במשפחת האיילים~deerfam'],
    badger: ['מחליפה מצעים: מוציאה עשב ישן ומביאה חדש', 'הבתים שלה עוברים מדור לדור', 'חופרת מהר מאוד~under', 'יש לה פסים על הפנים~stripe'],
    coral: ['בונה מבנים ענקיים שרואים אפילו מהחלל', 'לא זזה ממקומה~move', 'באילת אסור לשבור או לקחת אותה', 'הרבה אנשים חושבים שהיא צמח'],
  };
  const FN = {}; F.forEach(f => { if (f[2]) FN[f[0]] = f[2]; });
  const fact = (id, a) => !!FN[id](a);
  // סדר הרמזים בכל דרגה. #n מספר האותיות, #f האות הראשונה, #c תיאור מלא, #w חצי מהאותיות
  const ORDER = { 1: [2, 3, 1, 0, '#c', '#f', '#n', '#w'], 2: [1, 2, 0, '#n', 3, '#f', '#c', '#w'], 3: [0, 1, 2, '#n', '#f', 3, '#c', '#w'] };

  /** level 1 קל, 2 בינוני, 3 קשה. used: רמזים שכבר ניתנו. asked: [שאלה, תשובה] */
  function hint(a, level, used, asked) {
    const known = new Set(asked.map(x => ask(a, x[0]).feature).filter(Boolean));
    if (known.has('sleepnight') || known.has('sleepday')) known.add('noct');
    if (known.has('herd')) known.add('alone'); if (known.has('alone')) known.add('herd');
    const text = id => id === '#n' ? 'בשם שלה יש ' + a.n.replace(/[^\u05D0-\u05EA]/g, '').length + ' אותיות'
      : id === '#f' ? 'השם שלה מתחיל באות ' + a.n[0]
      : id === '#c' ? a.clue
      : id === '#w' ? 'השם הוא: ' + a.n.split('').map((c, k) => (k % 2 === 0 || c === ' ') ? c : '_').join(' ')
      : CLUES[a.id][id].split('~')[0];
    const free = ORDER[level].filter(id => used.indexOf(String(id)) < 0);
    const good = free.filter(id => typeof id !== 'number' || !known.has(CLUES[a.id][id].split('~')[1]));
    const id = good.length ? good[0] : free.length ? free[0] : '#w';
    return { id: String(id), text: text(id) };
  }

  /** תקציר עובדות — נשלח לבינה כשהמנוע המקומי לא הבין את השאלה */
  function facts(a) {
    const C = { m: 'יונק', b: 'עוף', f: 'דג', r: 'זוחל', a: 'דו־חי', i: 'חרק', s: 'עכבישאי', k: 'סרטנאי', o: 'רכיכה', w: 'תולעת', j: 'צורב' };
    return `${a.n} (${C[a.c]}), משקל כ־${a.kg} ק"ג, אורך כ־${a.len} ס"מ, גובה כ־${a.ht} ס"מ, מהירות עד ${a.sp} קמ"ש, ${a.d === 'c' ? 'טורף' : a.d === 'h' ? 'צמחוני' : 'אוכל־כול'}, ${a.k ? 'כשר' : 'לא כשר'}, ${a.lg} רגליים.`;
  }

  function pool(level) { return ANIMALS.filter(a => a.lv <= level); }

  G.Game = { fact, FN, CLUES, ANIMALS, BY, ask, hint, facts, pool, norm, str };
})(typeof window !== 'undefined' ? window : globalThis);
