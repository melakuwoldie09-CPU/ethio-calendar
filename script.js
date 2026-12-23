// ======================================
// ETHIOPIAN CALENDAR APP
// ======================================

const ETH_MONTHS = [
  "መስከረም", "ጥቅምት", "ኅዳር",
  "ታኅሣሥ", "ጥር", "የካቲት",
  "መጋቢት", "ሚያዝያ", "ግንቦት",
  "ሰኔ", "ሐምሌ", "ነሐሴ", "ጳጉሜ"
];

const WEEKDAYS = [];

const TRANSLATIONS = {
  am: {
    appTitle: "የኢትዮጵያ ቀን መቁጠሪያ",
    appSubtitle: "Ethiopian Calendar",
    welcomeEyebrow: "እንኳን ደህና መጡ",
    welcomeTitle: "እንኳን ወደ ቀን መቁጠሪያው በደህና መጡ!",
    welcomeText: "ቀን፣ ሰዓትና በዓላትን በአንድ ቦታ ይመልከቱ።",
    todayEyebrow: "ዛሬ",
    todayTitle: "የዛሬ ቀን",
    settingsEyebrow: "ቅንብሮች",
    settingsTitle: "ቅንብሮች",
    languageTitle: "ቋንቋ",
    languageDescription: "የመተግበሪያውን ቋንቋ ይምረጡ",
    navSettings: "ቅንብሮች",
    navHome: "መነሻ",
    navCalendar: "ቀን መቁጠሪያ",
    navConvert: "መቀየሪያ",
    navHolidays: "በዓላት",
    navAbout: "ስለ መተግበሪያ",
    calendarTitle: "የኢትዮጵያ ቀን መቁጠሪያ",
    converterTitle: "ቀን መቀየሪያ",
    holidaysTitle: "የበዓላት ዝርዝር",
    categoryOrthodox: "ኦርቶዶክስ",
    categoryMuslim: "ሙስሊም",
    categoryEthnic: "ባህላዊ",
    categoryNational: "ብሔራዊ",
    countdown: "ቀሪ",
    days: "ቀናት",
    today: "ዛሬ",
    months: ["መስከረም", "ጥቅምት", "ኅዳር", "ታኅሣሥ", "ጥር", "የካቲት", "መጋቢት", "ሚያዝያ", "ግንቦት", "ሰኔ", "ሐምሌ", "ነሐሴ", "ጳጉሜ"]
  },
  en: {
    appTitle: "Ethiopian Calendar",
    appSubtitle: "Ethiopian Calendar",
    welcomeEyebrow: "WELCOME",
    welcomeTitle: "Welcome to the Ethiopian Calendar!",
    welcomeText: "View dates, time and holidays in one place.",
    todayEyebrow: "TODAY",
    todayTitle: "Today's Date",
    settingsEyebrow: "SETTINGS",
    settingsTitle: "Settings",
    languageTitle: "Language",
    languageDescription: "Choose the application language",
    navSettings: "Settings",
    navHome: "Home",
    navCalendar: "Calendar",
    navConvert: "Convert",
    navHolidays: "Holidays",
    navAbout: "About",
    calendarTitle: "Ethiopian Calendar",
    converterTitle: "Date Converter",
    holidaysTitle: "Holidays",
    categoryOrthodox: "Orthodox",
    categoryMuslim: "Muslim",
    categoryEthnic: "Cultural",
    categoryNational: "National",
    countdown: "",
    days: "days left",
    today: "Today",
    months: ["Meskerem", "Tikimt", "Hidar", "Tahsas", "Tir", "Yekatit", "Megabit", "Miyazya", "Ginbot", "Sene", "Hamle", "Nehasse", "Pagume"]
  },
  om: {
    appTitle: "Dhaha Itoophiyaa",
    appSubtitle: "Ethiopian Calendar",
    welcomeEyebrow: "BAGA NAGAAAN DHUFTE",
    welcomeTitle: "Baga gara Dahaa Itoophiyaatti dhuftan!",
    welcomeText: "Guyyaa, sa'aatii fi ayyaanoo bakka tokkootti ilaalaa.",
    todayEyebrow: "HAR'AA",
    todayTitle: "Guyyaa Har'aa",
    settingsEyebrow: "QINDOOMINA",
    settingsTitle: "Qindoomina",
    languageTitle: "Afaan",
    languageDescription: "Afaan aplikeeshinii filadhu",
    navSettings: "Qindoomina",
    navHome: "Mana",
    navCalendar: "Dhaha",
    navConvert: "Jijjiirraa",
    navHolidays: "Ayyaana",
    navAbout: "Waa'ee",
    calendarTitle: "Dhaha Itoophiyaa",
    converterTitle: "Jijjiirraa Guyyaa",
    holidaysTitle: "Ayyaanoo",
    categoryOrthodox: "Ortodoks",
    categoryMuslim: "Musliima",
    categoryEthnic: "Aadaa",
    categoryNational: "Biyyaalessaa",
    countdown: "Guyyaa",
    days: "hafan",
    today: "Har'a",
    months: ["Fulbaana", "Onkololeessa", "Sadaasa", "Muddee", "Amajjii", "Gurraandhala", "Bitooteessa", "Ebla", "Caamsaa", "Waxabajjii", "Adoolessa", "Hagayya", "Qumma"]
  },
  ti: {
    appTitle: "ዓዱ ኣቆላታት ኢትዮጵያ",
    appSubtitle: "Ethiopian Calendar",
    welcomeEyebrow: "እንቋዕ ብደሓን",
    welcomeTitle: "እንቋዕ ናብ ናይ ኢትዮጵያ ዓዱ ብደሓን መጻእኩም!",
    welcomeText: "ዕለት፡ ሰዓትን በዓላትን ኣብ ሓደ ቦታ ርአ።",
    todayEyebrow: "ሎሚ",
    todayTitle: "ዕለት ሎሚ",
    settingsEyebrow: "ቅንብራት",
    settingsTitle: "ቅንብራት",
    languageTitle: "ቋንቋ",
    languageDescription: "ቋንቋ ናይ ኣፕሊኬሽን ምረጹ",
    navSettings: "ቅንብራት",
    navHome: "መበገሲ",
    navCalendar: "ዓዱ",
    navConvert: "ምቕያር",
    navHolidays: "በዓላት",
    navAbout: "ብዛዕባ",
    calendarTitle: "ዓዱ ኣቆላታት ኢትዮጵያ",
    converterTitle: "ምቕያር ዕለት",
    holidaysTitle: "ዝርዝር በዓላት",
    categoryOrthodox: "ኦርቶዶክስ",
    categoryMuslim: "ሙስልም",
    categoryEthnic: "ባህላዊ",
    categoryNational: "ብሄራዊ",
    countdown: "ዕለታት",
    days: "ተረፈ",
    today: "ሎሚ",
    months: ["መስከረም", "ጥቅምት", "ኅዳር", "ታኅሣሥ", "ጥር", "የካቲት", "መጋቢት", "ሚያዝያ", "ግንቦት", "ሰኔ", "ሐምሌ", "ነሐሴ", "ጳጉሜ"]
  }
};

const TRANSLATION_DETAILS = {
  am: {
    locale: "am-ET", appSubtitle: "የኢትዮጵያ ቀን መቁጠሪያ",
    creatorId: "መለያ፦ GUR = 01207/17",
    creatorDepartment: "የኢንፎርሜሽን ሲስተም ትምህርት ክፍል",
    timeEyebrow: "የኢትዮጵያና ዓለም አቀፍ ሰዓት", clockTitle: "የሰዓት ስርዓት",
    ethiopianTime: "የኢትዮጵያ ሰዓት", internationalTime: "ዓለም አቀፍ ሰዓት",
    morning: "ጠዋት / ቀን", evening: "ማታ / ሌሊት",
    upcomingLabel: "የሚቀጥለው በዓል", countdownDaysLabel: "ቀናት",
    countdownHoursLabel: "ሰዓታት", countdownMinutesLabel: "ደቂቃዎች", daysAbbreviation: "ቀን",
    quickCalendar: "የወር ቀን መቁጠሪያ", quickConvert: "ቀን መቀየሪያ", quickHolidays: "የበዓላት ዝርዝር",
    dateEyebrow: "የኢትዮጵያ ቀን", converterEyebrow: "ቀን መቀየሪያ",
    gregorianDateLabel: "የግሪጎሪያን ቀን → የኢትዮጵያ ቀን",
    ethiopianDateLabel: "የኢትዮጵያ ቀን → የግሪጎሪያን ቀን",
    dayLabel: "ቀን", monthLabel: "ወር", yearLabel: "ዓመት",
    convertToEthiopian: "ወደ ኢትዮጵያ ቀይር", convertToGregorian: "ወደ ግሪጎሪያን ቀይር",
    resultPlaceholder: "ውጤቱ እዚህ ይታያል።", selectDatePrompt: "እባክዎ ቀን ይምረጡ።",
    invalidDate: "የገባው ቀን ትክክል አይደለም።",
    holidaysEyebrow: "የኢትዮጵያ በዓላት", holidaysSubtitle: "የሃይማኖትና የባህል በዓላት",
    filterAll: "ሁሉም", filterOrthodox: "ኦርቶዶክስ", filterMuslim: "ሙስሊም",
    filterEthnic: "ባህላዊ", filterNational: "ብሔራዊ",
    holidayNote: "ማስታወሻ፦ የእስልምና በዓላት በጨረቃ እይታ ሊለያዩ ይችላሉ። አንዳንድ የባህል በዓላትም በክልልና በዓመት ሊለያዩ ይችላሉ።",
    holidayEmpty: "ምንም በዓል አልተገኘም።", dateSelectInfo: "ቀን ይምረጡ።",
    aboutEyebrow: "ስለ መተግበሪያው", aboutTitle: "ስለ መተግበሪያው",
    aboutSubtitle: "የኢትዮጵያ ቀን መቁጠሪያ መተግበሪያ",
    developerLabel: "አዘጋጅ", idLabel: "መለያ ቁጥር", departmentLabel: "ትምህርት ክፍል",
    versionLabel: "ስሪት", era: "ዓ.ም",
    weekdays: ["እሑድ", "ሰኞ", "ማክሰኞ", "ረቡዕ", "ሐሙስ", "ዓርብ", "ቅዳሜ"],
    holidays: {
      newYear: ["እንቁጣጣሽ", "የአዲስ ዓመት በዓል"], meskel: ["መስቀል", "የመስቀል በዓል"],
      genna: ["ገና", "የልደት በዓል"], timkat: ["ጥምቀት", "የጥምቀት በዓል"],
      easter: ["ፋሲካ", "የትንሳኤ በዓል", "በየዓመቱ ይለያያል"],
      eidFitr: ["ዒድ አልፈጥር", "የረመዳን መጨረሻ በዓል", "በጨረቃ እይታ ይወሰናል"],
      eidAdha: ["ዒድ አልአድሃ", "የአረፋ በዓል", "በጨረቃ እይታ ይወሰናል"],
      mawlid: ["መውሊድ", "የነቢዩ ሙሐመድ ልደት መታሰቢያ", "በጨረቃ እይታ ይወሰናል"],
      irreecha: ["ኢሬቻ", "የኦሮሞ የምስጋና በዓል", "በዓመትና በአካባቢ ይለያያል"],
      fiche: ["ፊቼ ጫምባላላ", "የሲዳማ አዲስ ዓመት", "በዓመት ይለያያል"],
      ashenda: ["አሸንዳ", "በሰሜን ኢትዮጵያ የሚከበር ባህላዊ በዓል", "በአካባቢና በዓመት ይለያያል"],
      adwa: ["የአድዋ ድል በዓል", "የአድዋ ድል መታሰቢያ"],
      workersDay: ["የሰራተኞች ቀን", "ዓለም አቀፍ የሰራተኞች ቀን"]
    }
  },
  en: {
    locale: "en-GB", creatorId: "ID: GUR = 01207/17", creatorDepartment: "Information Systems",
    timeEyebrow: "ETHIOPIAN & INTERNATIONAL TIME", clockTitle: "Clock",
    ethiopianTime: "Ethiopian Time", internationalTime: "International Time",
    morning: "Morning / Day", evening: "Evening / Night",
    upcomingLabel: "Upcoming", countdownDaysLabel: "Days",
    countdownHoursLabel: "Hours", countdownMinutesLabel: "Mins", daysAbbreviation: "d",
    quickCalendar: "Monthly calendar", quickConvert: "Date converter", quickHolidays: "Holiday list",
    dateEyebrow: "ETHIOPIAN DATE", converterEyebrow: "DATE CONVERTER",
    gregorianDateLabel: "Gregorian Date → Ethiopian Date", ethiopianDateLabel: "Ethiopian Date → Gregorian Date",
    dayLabel: "Day", monthLabel: "Month", yearLabel: "Year",
    convertToEthiopian: "Convert to Ethiopian", convertToGregorian: "Convert to Gregorian",
    resultPlaceholder: "The result will appear here.", selectDatePrompt: "Please select a date.",
    invalidDate: "The entered date is not valid.",
    holidaysEyebrow: "ETHIOPIAN HOLIDAYS", holidaysSubtitle: "Religious and cultural holidays",
    filterAll: "All", filterOrthodox: "Orthodox", filterMuslim: "Muslim",
    filterEthnic: "Cultural", filterNational: "National",
    holidayNote: "Note: Islamic holidays may vary with the sighting of the moon. Some cultural holidays may also vary by region and year.",
    holidayEmpty: "No holidays found.", dateSelectInfo: "Select a date.",
    aboutEyebrow: "ABOUT THIS APP", aboutTitle: "About this app",
    aboutSubtitle: "Ethiopian Calendar Application", developerLabel: "Developer",
    idLabel: "ID Number", departmentLabel: "Department", versionLabel: "Version", era: "E.C.",
    weekdays: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    holidays: {
      newYear: ["Enkutatash", "Ethiopian New Year"], meskel: ["Meskel", "Finding of the True Cross"],
      genna: ["Genna (Christmas)", "Ethiopian Christmas"], timkat: ["Timkat (Epiphany)", "Ethiopian Epiphany"],
      easter: ["Fasika (Easter)", "Ethiopian Easter", "Varies each year"],
      eidFitr: ["Eid al-Fitr", "Festival marking the end of Ramadan", "Determined by the moon"],
      eidAdha: ["Eid al-Adha", "Festival of the Sacrifice", "Determined by the moon"],
      mawlid: ["Mawlid", "Commemoration of Prophet Muhammad's birth", "Determined by the moon"],
      irreecha: ["Irreecha", "Oromo thanksgiving festival", "Varies by year and region"],
      fiche: ["Fichee-Chambalaalla", "Sidama New Year", "Varies each year"],
      ashenda: ["Ashenda", "Traditional festival celebrated in northern Ethiopia", "Varies by region and year"],
      adwa: ["Adwa Victory Day", "Commemorates the victory at Adwa"],
      workersDay: ["International Workers' Day", "International day recognizing workers"]
    }
  },
  om: {
    locale: "om-ET", appSubtitle: "Dhaha Itoophiyaa",
    creatorId: "Lakkoofsa eenyummaa: GUR = 01207/17",
    creatorDepartment: "Barnoota Sirna Odeeffannoo",
    timeEyebrow: "SA'AATII ITOOPHIYAA FI IDIL-ADDUNYAA", clockTitle: "Sa'aatii",
    ethiopianTime: "Sa'aatii Itoophiyaa", internationalTime: "Sa'aatii idil-addunyaa",
    morning: "Ganama / Guyyaa", evening: "Galgala / Halkan",
    upcomingLabel: "Ayyaana itti aanu", countdownDaysLabel: "Guyyaa",
    countdownHoursLabel: "Sa'aatii", countdownMinutesLabel: "Daqiiqaa", daysAbbreviation: "guy.",
    quickCalendar: "Dhaha ji'aa", quickConvert: "Jijjiirraa guyyaa", quickHolidays: "Tarree ayyaana",
    dateEyebrow: "GUYYAA ITOOPHIYAA", converterEyebrow: "JIJJIIRRAA GUYYAA",
    gregorianDateLabel: "Guyyaa Giriigooriyaan → Guyyaa Itoophiyaa",
    ethiopianDateLabel: "Guyyaa Itoophiyaa → Guyyaa Giriigooriyaan",
    dayLabel: "Guyyaa", monthLabel: "Ji'a", yearLabel: "Waggaa",
    convertToEthiopian: "Gara Itoophiyaatti jijjiiri", convertToGregorian: "Gara Giriigooriyaanitti jijjiiri",
    resultPlaceholder: "Bu'aan asitti mul'ata.", selectDatePrompt: "Maaloo guyyaa filadhu.",
    invalidDate: "Guyyaan galfame sirrii miti.",
    holidaysEyebrow: "AYYAANOTA ITOOPHIYAA", holidaysSubtitle: "Ayyaana amantii fi aadaa",
    filterAll: "Hunda", filterOrthodox: "Ortodoksii", filterMuslim: "Musliima",
    filterEthnic: "Aadaa", filterNational: "Biyyaalessaa",
    holidayNote: "Hubachiisa: Ayyaanonni Islaamaa ji'a ilaaluu irratti hundaa'anii jijjiiramuu danda'u. Ayyaanonni aadaa tokko tokko naannoo fi waggaa irratti hundaa'uunis jijjiiramu.",
    holidayEmpty: "Ayyaanni hin argamne.", dateSelectInfo: "Guyyaa filadhu.",
    aboutEyebrow: "WAA'EE APP KANAA", aboutTitle: "Waa'ee app kanaa",
    aboutSubtitle: "Aplikeeshinii Dhaha Itoophiyaa", developerLabel: "Qopheessaa",
    idLabel: "Lakkoofsa eenyummaa", departmentLabel: "Kutaa barnootaa", versionLabel: "Gosa", era: "B.I.",
    weekdays: ["Dilbata", "Wiixata", "Kibxata", "Roobii", "Kamiisa", "Jimaata", "Sanbata"],
    holidays: {
      newYear: ["Enkutatash", "Ayyaana bara haaraa Itoophiyaa"], meskel: ["Masqalaa", "Ayyaana Masqalaa"],
      genna: ["Gannaa (Qillee)", "Ayyaana dhaloota Yesuus"], timkat: ["Cuuphaa", "Ayyaana cuuphaa"],
      easter: ["Faasiikaa", "Ayyaana du'aa ka'uu Yesuus", "Waggaa waggaan ni jijjiirama"],
      eidFitr: ["Iid al-Fixrii", "Ayyaana xumura Ramadaanaa", "Ji'a ilaaluu irratti hundaa'a"],
      eidAdha: ["Iid al-Adhaa", "Ayyaana aarsaa", "Ji'a ilaaluu irratti hundaa'a"],
      mawlid: ["Mawliida", "Yaadannoo dhaloota Nabi Muhammad", "Ji'a ilaaluu irratti hundaa'a"],
      irreecha: ["Irreecha", "Ayyaana galata Oromoo", "Waggaa fi naannoo irratti hundaa'a"],
      fiche: ["Fiichee-Cambalaalla", "Bara haaraa Sidaamaa", "Waggaa waggaan ni jijjiirama"],
      ashenda: ["Ashenda", "Ayyaana aadaa kaaba Itoophiyaa keessatti kabajamu", "Naannoo fi waggaa irratti hundaa'a"],
      adwa: ["Guyyaa Injifannoo Adwaa", "Yaadannoo injifannoo Adwaa"],
      workersDay: ["Guyyaa Hojjettootaa", "Guyyaa idil-addunyaa hojjettootaa"]
    }
  },
  ti: {
    locale: "ti-ER", appSubtitle: "ዓዱ ኣቆላታት ኢትዮጵያ",
    creatorId: "መለለዪ ቁጽሪ፦ GUR = 01207/17",
    creatorDepartment: "ትምህርቲ ስርዓት ሓበሬታ",
    timeEyebrow: "ናይ ኢትዮጵያን ዓለምለኻውን ሰዓት", clockTitle: "ሰዓት",
    ethiopianTime: "ናይ ኢትዮጵያ ሰዓት", internationalTime: "ዓለምለኻዊ ሰዓት",
    morning: "ንግሆ / ቀትሪ", evening: "ምሸት / ለይቲ",
    upcomingLabel: "ዝመጽእ በዓል", countdownDaysLabel: "መዓልታት",
    countdownHoursLabel: "ሰዓታት", countdownMinutesLabel: "ደቓይቕ", daysAbbreviation: "መዓልቲ",
    quickCalendar: "ናይ ወርሒ ዓዱ", quickConvert: "ምቕያር ዕለት", quickHolidays: "ዝርዝር በዓላት",
    dateEyebrow: "ናይ ኢትዮጵያ ዕለት", converterEyebrow: "ምቕያር ዕለት",
    gregorianDateLabel: "ናይ ግሪጎርያን ዕለት → ናይ ኢትዮጵያ ዕለት",
    ethiopianDateLabel: "ናይ ኢትዮጵያ ዕለት → ናይ ግሪጎርያን ዕለት",
    dayLabel: "መዓልቲ", monthLabel: "ወርሒ", yearLabel: "ዓመት",
    convertToEthiopian: "ናብ ኢትዮጵያ ቀይር", convertToGregorian: "ናብ ግሪጎርያን ቀይር",
    resultPlaceholder: "ውጽኢቱ ኣብዚ ክርአ እዩ።", selectDatePrompt: "በጃኹም ዕለት ምረጹ።",
    invalidDate: "እታ ዝኣተወት ዕለት ቅኑዕ ኣይኮነትን።",
    holidaysEyebrow: "ናይ ኢትዮጵያ በዓላት", holidaysSubtitle: "ሃይማኖታውን ባህላውን በዓላት",
    filterAll: "ኩሉ", filterOrthodox: "ኦርቶዶክስ", filterMuslim: "ሙስሊም",
    filterEthnic: "ባህላዊ", filterNational: "ሃገራዊ",
    holidayNote: "መተሓሳሰቢ፦ እስላማዊ በዓላት ብምርኣይ ወርሒ ክፈላለዩ ይኽእሉ። ገለ ባህላዊ በዓላት እውን ብዞባን ዓመትን ክፈላለዩ ይኽእሉ።",
    holidayEmpty: "ዝኾነ በዓል ኣይተረኽበን።", dateSelectInfo: "ዕለት ምረጹ።",
    aboutEyebrow: "ብዛዕባ እዚ መተግበሪ", aboutTitle: "ብዛዕባ እዚ መተግበሪ",
    aboutSubtitle: "ናይ ኢትዮጵያ ዓዱ መተግበሪ", developerLabel: "ኣዳላዊ",
    idLabel: "መለለዪ ቁጽሪ", departmentLabel: "ክፍሊ", versionLabel: "ስሪት", era: "ዓ.ም",
    weekdays: ["ሰንበት", "ሰኑይ", "ሰሉስ", "ረቡዕ", "ሓሙስ", "ዓርቢ", "ቀዳም"],
    holidays: {
      newYear: ["እንቁጣጣሽ", "በዓል ሓድሽ ዓመት ኢትዮጵያ"], meskel: ["መስቀል", "በዓል መስቀል"],
      genna: ["ልደት", "በዓል ልደት"], timkat: ["ጥምቀት", "በዓል ጥምቀት"],
      easter: ["ፋሲካ", "በዓል ትንሳኤ", "በዓመት ይፈላለ"],
      eidFitr: ["ዒድ ኣልፈጥር", "መወዳእታ ረመዳን ዝኽበር በዓል", "ብምርኣይ ወርሒ ይውሰን"],
      eidAdha: ["ዒድ ኣልኣድሓ", "በዓል መስዋእቲ", "ብምርኣይ ወርሒ ይውሰን"],
      mawlid: ["መውሊድ", "ዝኽሪ ልደት ነቢይ ሙሓመድ", "ብምርኣይ ወርሒ ይውሰን"],
      irreecha: ["ኢሬቻ", "በዓል ምስጋና ኦሮሞ", "ብዓመትን ዞባን ይፈላለ"],
      fiche: ["ፊቼ ጫምባላላ", "ሓድሽ ዓመት ሲዳማ", "በዓመት ይፈላለ"],
      ashenda: ["ኣሸንዳ", "ኣብ ሰሜን ኢትዮጵያ ዝኽበር ባህላዊ በዓል", "ብዞባን ዓመትን ይፈላለ"],
      adwa: ["በዓል ዓወት ዓድዋ", "ዝኽሪ ዓወት ዓድዋ"],
      workersDay: ["ዓለምለኻዊ መዓልቲ ሰራሕተኛታት", "ንሰራሕተኛታት ዝዝክር ዓለምለኻዊ መዓልቲ"]
    }
  }
};

Object.keys(TRANSLATIONS).forEach(language => {
  Object.assign(TRANSLATIONS[language], TRANSLATION_DETAILS[language]);
});

let currentLanguage = localStorage.getItem("ethiopian-calendar-language") || "am";

function applyLanguage(language) {
  if (!TRANSLATIONS[language]) {
    language = "am";
  }

  currentLanguage = language;
  document.documentElement.lang = language;

  const strings = TRANSLATIONS[language];
  ETH_MONTHS.splice(0, ETH_MONTHS.length, ...strings.months);
  WEEKDAYS.splice(0, WEEKDAYS.length, ...strings.weekdays);

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (strings[key] !== undefined) {
      element.textContent = strings[key];
    }
  });

  document.querySelectorAll("#eth-month option").forEach(option => {
    option.textContent = strings.months[Number(option.value)];
  });
  document.querySelectorAll("[data-weekday]").forEach(element => {
    element.textContent = strings.weekdays[Number(element.dataset.weekday)];
  });
  document.querySelector('[role="radiogroup"]').setAttribute(
    "aria-label",
    strings.languageTitle
  );
  document.title = strings.appTitle;

  document.querySelectorAll(
    'input[name="language"]'
  ).forEach(input => {
    input.checked = input.value === language;
  });

  updateHome();
  updateClock();
  renderCalendar();
  renderUpcomingHoliday();
  renderHolidays(
    document.querySelector(".holiday-filter.active")?.dataset.category || "all"
  );
}

function getNextHolidayDate(holiday, referenceDate = new Date()) {
  if (!Number.isInteger(holiday.month) || !Number.isInteger(holiday.day)) {
    return null;
  }

  const today = new Date(Date.UTC(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate()
  ));
  const todayEth = gregorianToEthiopian(today);
  let target = ethiopianToGregorian(
    holiday.day,
    holiday.month,
    todayEth.year
  );

  if (target < today) {
    target = ethiopianToGregorian(
      holiday.day,
      holiday.month,
      todayEth.year + 1
    );
  }

  return target;
}

// ======================================
// HOLIDAYS DATA
// ======================================

const HOLIDAYS = [
  // Orthodox
  {
    key: "newYear",
    name: "እንቁጣጣሽ",
    date: "መስከረም 1",
    month: 0,
    day: 1,
    category: "orthodox",
    categoryName: "ኦርቶዶክስ",
    icon: "🌼",
    note: "የአዲስ ዓመት በዓል"
  },
  {
    key: "meskel",
    name: "መስቀል",
    date: "መስከረም 17",
    month: 0,
    day: 17,
    category: "orthodox",
    categoryName: "ኦርቶዶክስ",
    icon: "🔥",
    note: "የመስቀል በዓል"
  },
  {
    key: "genna",
    name: "ገና",
    date: "ታኅሣሥ 29",
    month: 3,
    day: 29,
    category: "orthodox",
    categoryName: "ኦርቶዶክስ",
    icon: "🎄",
    note: "የልደት በዓል"
  },
  {
    key: "timkat",
    name: "ጥምቀት",
    date: "ጥር 11",
    month: 4,
    day: 11,
    category: "orthodox",
    categoryName: "ኦርቶዶክስ",
    icon: "💧",
    note: "የጥምቀት በዓል"
  },
  {
    key: "easter",
    name: "ፋሲካ",
    date: "በየዓመቱ ይለያያል",
    category: "orthodox",
    categoryName: "ኦርቶዶክስ",
    icon: "✝️",
    note: "የትንሳኤ በዓል"
  },

  // Muslim
  {
    key: "eidFitr",
    name: "ዒድ አልፈጥር",
    date: "በጨረቃ እይታ ይወሰናል",
    category: "muslim",
    categoryName: "ሙስሊም",
    icon: "🌙",
    note: "የረመዳን መጨረሻ በዓል"
  },
  {
    key: "eidAdha",
    name: "ዒድ አልአድሃ",
    date: "በጨረቃ እይታ ይወሰናል",
    category: "muslim",
    categoryName: "ሙስሊም",
    icon: "🕌",
    note: "የአረፋ በዓል"
  },
  {
    key: "mawlid",
    name: "መውሊድ",
    date: "በጨረቃ እይታ ይወሰናል",
    category: "muslim",
    categoryName: "ሙስሊም",
    icon: "🌙",
    note: "የነቢዩ ሙሐመድ ልደት መታሰቢያ"
  },

  // Ethnic / Cultural
  {
    key: "irreecha",
    name: "ኢሬቻ",
    date: "በዓመትና በአካባቢ ይለያያል",
    category: "ethnic",
    categoryName: "ባህላዊ",
    icon: "🌳",
    note: "የኦሮሞ የምስጋና በዓል"
  },
  {
    key: "fiche",
    name: "ፊቼ ጫምባላላ",
    date: "በዓመት ይለያያል",
    category: "ethnic",
    categoryName: "ባህላዊ",
    icon: "🎊",
    note: "የሲዳማ አዲስ ዓመት"
  },
  {
    key: "ashenda",
    name: "አሸንዳ",
    date: "በአካባቢና በዓመት ይለያያል",
    category: "ethnic",
    categoryName: "ባህላዊ",
    icon: "🌸",
    note: "በሰሜን ኢትዮጵያ የሚከበር ባህላዊ በዓል"
  },

  // National
  {
    key: "adwa",
    name: "የአድዋ ድል በዓል",
    date: "የካቲት 23",
    month: 5,
    day: 23,
    category: "national",
    categoryName: "ብሔራዊ",
    icon: "🇪🇹",
    note: "የአድዋ ድል መታሰቢያ"
  },
  {
    key: "workersDay",
    name: "የሰራተኞች ቀን",
    date: "ሚያዝያ 23",
    month: 7,
    day: 23,
    category: "national",
    categoryName: "ብሔራዊ",
    icon: "👷",
    note: "ዓለም አቀፍ የሰራተኞች ቀን"
  }
];

// ======================================
// DATE FUNCTIONS
// ======================================

function utcDate(year, month, day) {
  return new Date(Date.UTC(year, month - 1, day));
}

function isGregorianLeap(year) {
  return year % 4 === 0 &&
    (year % 100 !== 0 || year % 400 === 0);
}

function ethiopianNewYearGregorian(ethYear) {
  const gregorianYear = ethYear + 7;

  const day = isGregorianLeap(gregorianYear + 1)
    ? 12
    : 11;

  return utcDate(gregorianYear, 9, day);
}

function gregorianToEthiopian(date) {
  let ethYear = date.getUTCFullYear() - 7;

  let newYear = ethiopianNewYearGregorian(ethYear);

  if (date < newYear) {
    ethYear--;
    newYear = ethiopianNewYearGregorian(ethYear);
  }

  const difference = Math.floor(
    (date.getTime() - newYear.getTime()) / 86400000
  );

  const month = Math.floor(difference / 30);
  const day = (difference % 30) + 1;

  return {
    year: ethYear,
    month: month,
    day: day
  };
}

function ethiopianToGregorian(day, month, year) {
  if (
    !Number.isInteger(day) ||
    !Number.isInteger(month) ||
    !Number.isInteger(year)
  ) {
    return null;
  }

  if (month < 0 || month > 12 || year < 1) {
    return null;
  }

  const maxDay = month === 12
    ? (year % 4 === 3 ? 6 : 5)
    : 30;

  if (day < 1 || day > maxDay) {
    return null;
  }

  const newYear = ethiopianNewYearGregorian(year);

  return new Date(
    newYear.getTime() +
    (month * 30 + day - 1) * 86400000
  );
}

function formatGregorian(date) {
  return date.toLocaleDateString(TRANSLATIONS[currentLanguage].locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC"
  });
}

function formatEthiopianDate(date) {
  return `${ETH_MONTHS[date.month]} ${date.day}, ${date.year} ${TRANSLATIONS[currentLanguage].era}`;
}

// ======================================
// HOME DATE
// ======================================

function getTodayUTC() {
  const now = new Date();

  return new Date(Date.UTC(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  ));
}

function updateHome() {
  const today = getTodayUTC();
  const eth = gregorianToEthiopian(today);

  document.getElementById(
    "home-ethiopian-date"
  ).textContent = formatEthiopianDate(eth);

  document.getElementById(
    "home-gregorian-date"
  ).textContent = formatGregorian(today);

  document.getElementById(
    "home-weekday"
  ).textContent = WEEKDAYS[today.getUTCDay()];
}

// ======================================
// ETHIOPIAN AND INTERNATIONAL CLOCK
// ======================================

function updateClock() {
  const now = new Date();

  // Ethiopia local time
  const ethiopiaTime = new Intl.DateTimeFormat(
    "en-GB",
    {
      timeZone: "Africa/Addis_Ababa",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23"
    }
  ).formatToParts(now);

  const hour = Number(
    ethiopiaTime.find(p => p.type === "hour").value
  );

  const minute = ethiopiaTime.find(
    p => p.type === "minute"
  ).value;

  const second = ethiopiaTime.find(
    p => p.type === "second"
  ).value;

  // Ethiopian clock: 06:00 international = 12:00 Ethiopian
  let ethHour = (hour + 6) % 12;

  if (ethHour === 0) {
    ethHour = 12;
  }

  const period = hour >= 6 && hour < 18
    ? TRANSLATIONS[currentLanguage].morning
    : TRANSLATIONS[currentLanguage].evening;

  document.getElementById(
    "ethiopian-clock"
  ).textContent =
    `${String(ethHour).padStart(2, "0")}:${minute}:${second}`;

  document.getElementById(
    "ethiopian-period"
  ).textContent = period;

  // International clock
  document.getElementById(
    "international-clock"
  ).textContent =
    new Intl.DateTimeFormat(TRANSLATIONS[currentLanguage].locale, {
      timeZone: "Africa/Addis_Ababa",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23"
    }).format(now);

  document.getElementById(
    "international-date"
  ).textContent =
    new Intl.DateTimeFormat(TRANSLATIONS[currentLanguage].locale, {
      timeZone: "Africa/Addis_Ababa",
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    }).format(now);
}

// ======================================
// NAVIGATION
// ======================================

function showPage(pageName) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  document.querySelectorAll(".nav-item").forEach(item => {
    item.classList.remove("active");
  });

  const page = document.getElementById(
    `page-${pageName}`
  );

  if (page) {
    page.classList.add("active");
  }

  const nav = document.querySelector(
    `.nav-item[data-page="${pageName}"]`
  );

  if (nav) {
    nav.classList.add("active");
  }

  window.scrollTo(0, 0);
}

document.querySelectorAll(".nav-item").forEach(button => {
  button.addEventListener("click", () => {
    showPage(button.dataset.page);
  });
});

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => {
    showPage(button.dataset.go);
  });
});

// ======================================
// ETHIOPIAN CALENDAR
// ======================================

const todayEth = gregorianToEthiopian(getTodayUTC());

let calendarYear = todayEth.year;
let calendarMonth = todayEth.month;
let selectedDay = todayEth.day;

function getMonthLength(month, year) {
  if (month === 12) {
    return year % 4 === 3 ? 6 : 5;
  }

  return 30;
}

function renderCalendar() {
  const title = document.getElementById(
    "calendar-month-title"
  );

  const yearTitle = document.getElementById(
    "calendar-year-title"
  );

  const grid = document.getElementById(
    "calendar-grid"
  );

  title.textContent = ETH_MONTHS[calendarMonth];
  yearTitle.textContent = `${TRANSLATIONS[currentLanguage].era} ${calendarYear}`;

  grid.innerHTML = "";

  const firstDate = ethiopianToGregorian(
    1,
    calendarMonth,
    calendarYear
  );

  const firstWeekday = firstDate.getUTCDay();

  for (let i = 0; i < firstWeekday; i++) {
    const empty = document.createElement("div");
    empty.className = "calendar-empty";
    grid.appendChild(empty);
  }

  const totalDays = getMonthLength(
    calendarMonth,
    calendarYear
  );

  for (let day = 1; day <= totalDays; day++) {
    const button = document.createElement("button");

    button.className = "calendar-day";
    button.textContent = day;

    if (
      calendarYear === todayEth.year &&
      calendarMonth === todayEth.month &&
      day === todayEth.day
    ) {
      button.classList.add("today");
    }

    if (day === selectedDay) {
      button.classList.add("selected");
    }

    button.addEventListener("click", () => {
      selectedDay = day;
      renderCalendar();
      showSelectedDate();
    });

    grid.appendChild(button);
  }

  showSelectedDate();
}

function showSelectedDate() {
  const output = document.getElementById(
    "selected-date-info"
  );

  const date = ethiopianToGregorian(
    selectedDay,
    calendarMonth,
    calendarYear
  );

  output.textContent =
    `${ETH_MONTHS[calendarMonth]} ${selectedDay}, ${calendarYear} ${TRANSLATIONS[currentLanguage].era} — ` +
    formatGregorian(date);
}

document.getElementById(
  "previous-month"
).addEventListener("click", () => {
  calendarMonth--;

  if (calendarMonth < 0) {
    calendarMonth = 12;
    calendarYear--;
  }

  selectedDay = 1;
  renderCalendar();
});

document.getElementById(
  "next-month"
).addEventListener("click", () => {
  calendarMonth++;

  if (calendarMonth > 12) {
    calendarMonth = 0;
    calendarYear++;
  }

  selectedDay = 1;
  renderCalendar();
});

// ======================================
// DATE CONVERTER
// ======================================

const gregorianInput = document.getElementById(
  "gregorian-input"
);

const now = new Date();

gregorianInput.value =
  `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

document.getElementById(
  "gregorian-convert"
).addEventListener("click", () => {
  if (!gregorianInput.value) {
    document.getElementById(
      "gregorian-result"
    ).textContent = TRANSLATIONS[currentLanguage].selectDatePrompt;

    return;
  }

  const parts = gregorianInput.value.split("-").map(Number);

  const date = new Date(Date.UTC(
    parts[0],
    parts[1] - 1,
    parts[2]
  ));

  const eth = gregorianToEthiopian(date);

  document.getElementById(
    "gregorian-result"
  ).textContent = formatEthiopianDate(eth);
});

document.getElementById(
  "ethiopian-convert"
).addEventListener("click", () => {
  const day = Number(
    document.getElementById("eth-day").value
  );

  const month = Number(
    document.getElementById("eth-month").value
  );

  const year = Number(
    document.getElementById("eth-year").value
  );

  const result = document.getElementById(
    "ethiopian-result"
  );

  const date = ethiopianToGregorian(day, month, year);

  if (!date) {
    result.textContent = TRANSLATIONS[currentLanguage].invalidDate;
    return;
  }

  result.textContent = formatGregorian(date);
});

// ======================================
// HOLIDAY FILTER
// ======================================

function renderHolidays(category = "all") {
  const list = document.getElementById("holiday-list");

  list.innerHTML = "";

  const filtered = (category === "all"
    ? HOLIDAYS
    : HOLIDAYS.filter(
        holiday => holiday.category === category
      ))
    .map(holiday => ({
      holiday,
      date: getNextHolidayDate(holiday)
    }))
    .sort((a, b) => {
      if (!a.date) return b.date ? 1 : 0;
      if (!b.date) return -1;
      return a.date - b.date;
    });

  filtered.forEach(({ holiday, date: nextDate }) => {
    const [holidayName, , variableDate] =
      TRANSLATIONS[currentLanguage].holidays[holiday.key];
    const item = document.createElement("div");

    item.className = "holiday-item";

    const symbol = document.createElement("span");
    symbol.className = "holiday-symbol";
    symbol.textContent = holiday.icon;

    const details = document.createElement("div");
    details.className = "holiday-details";

    const name = document.createElement("strong");
    name.textContent = holidayName;

    const date = document.createElement("small");
    if (
      Number.isInteger(holiday.month) &&
      Number.isInteger(holiday.day)
    ) {
      date.textContent =
        `${ETH_MONTHS[holiday.month]} ${holiday.day} · ${formatGregorian(nextDate)}`;
    } else {
      date.textContent = variableDate || holiday.date;
    }

    details.append(name, date);

    if (nextDate) {
      const countdown = document.createElement("span");
      countdown.className = "holiday-countdown";
      const daysRemaining = Math.max(
        0,
        Math.ceil((nextDate - getTodayUTC()) / 86400000)
      );
      countdown.textContent =
        `${daysRemaining} ${TRANSLATIONS[currentLanguage].daysAbbreviation}`;
      item.append(symbol, details, countdown);
    } else {
      item.append(symbol, details);
    }

    list.appendChild(item);
  });

  if (filtered.length === 0) {
    list.textContent = TRANSLATIONS[currentLanguage].holidayEmpty;
  }
}

function renderUpcomingHoliday() {
  const upcoming = HOLIDAYS
    .map(holiday => ({
      holiday,
      date: getNextHolidayDate(holiday)
    }))
    .filter(item => item.date)
    .sort((a, b) => a.date - b.date)[0];

  if (!upcoming) return;

  const [name] = TRANSLATIONS[currentLanguage].holidays[upcoming.holiday.key];
  document.getElementById("upcoming-holiday-icon").textContent =
    upcoming.holiday.icon;
  document.getElementById("upcoming-holiday-name").textContent = name;
  document.getElementById("upcoming-holiday-date").textContent =
    `${ETH_MONTHS[upcoming.holiday.month]} ${upcoming.holiday.day} · ${formatGregorian(upcoming.date)}`;

  const target = new Date(
    upcoming.date.getUTCFullYear(),
    upcoming.date.getUTCMonth(),
    upcoming.date.getUTCDate()
  );
  const minutesRemaining = Math.max(
    0,
    Math.floor((target.getTime() - Date.now()) / 60000)
  );

  document.getElementById("upcoming-days").textContent =
    Math.floor(minutesRemaining / 1440);
  document.getElementById("upcoming-hours").textContent =
    Math.floor((minutesRemaining % 1440) / 60);
  document.getElementById("upcoming-minutes").textContent =
    minutesRemaining % 60;
}

let lastHolidayCountdownDate = getTodayUTC().getTime();

function refreshHolidayCountdowns() {
  const today = getTodayUTC().getTime();
  if (today !== lastHolidayCountdownDate) {
    lastHolidayCountdownDate = today;
    renderHolidays(
      document.querySelector(".holiday-filter.active")?.dataset.category || "all"
    );
  }
  renderUpcomingHoliday();
}

document.querySelectorAll(".holiday-filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".holiday-filter").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    renderHolidays(button.dataset.category);
  });
});

// ======================================
// LANGUAGE SETTINGS
// ======================================

document.querySelectorAll(
  'input[name="language"]'
).forEach(input => {
  input.addEventListener("change", () => {
    localStorage.setItem(
      "ethiopian-calendar-language",
      input.value
    );
    applyLanguage(input.value);
  });
});

// ======================================
// SERVICE WORKER
// ======================================

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js")
      .then(() => {
        console.log("Service Worker registered");
      })
      .catch(error => {
        console.log("Service Worker error:", error);
      });
  });
}

// ======================================
// START APP
// ======================================

applyLanguage(currentLanguage);
setInterval(updateClock, 1000);
setInterval(refreshHolidayCountdowns, 60000);