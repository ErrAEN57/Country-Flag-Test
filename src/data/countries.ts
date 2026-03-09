export interface Country {
  name: string;
  nameEn: string;
  nameEs: string;
  code: string;
  continent: string;
  difficulty: number;
  capital: string;
  capitalEn: string;
  capitalEs: string;
}

export type Lang = 'tr' | 'en' | 'es';
export type GameMode = 'flag' | 'capital';

export const countries: Country[] = [
  // ===== AVRUPA (55) =====
  { name: "Türkiye", nameEn: "Turkey", nameEs: "Turquía", code: "tr", continent: "Avrupa", difficulty: 1, capital: "Ankara", capitalEn: "Ankara", capitalEs: "Ankara" },
  { name: "Almanya", nameEn: "Germany", nameEs: "Alemania", code: "de", continent: "Avrupa", difficulty: 1, capital: "Berlin", capitalEn: "Berlin", capitalEs: "Berlín" },
  { name: "Fransa", nameEn: "France", nameEs: "Francia", code: "fr", continent: "Avrupa", difficulty: 1, capital: "Paris", capitalEn: "Paris", capitalEs: "París" },
  { name: "İtalya", nameEn: "Italy", nameEs: "Italia", code: "it", continent: "Avrupa", difficulty: 1, capital: "Roma", capitalEn: "Rome", capitalEs: "Roma" },
  { name: "İspanya", nameEn: "Spain", nameEs: "España", code: "es", continent: "Avrupa", difficulty: 1, capital: "Madrid", capitalEn: "Madrid", capitalEs: "Madrid" },
  { name: "İngiltere", nameEn: "United Kingdom", nameEs: "Reino Unido", code: "gb", continent: "Avrupa", difficulty: 1, capital: "Londra", capitalEn: "London", capitalEs: "Londres" },
  { name: "Hollanda", nameEn: "Netherlands", nameEs: "Países Bajos", code: "nl", continent: "Avrupa", difficulty: 1, capital: "Amsterdam", capitalEn: "Amsterdam", capitalEs: "Ámsterdam" },
  { name: "Belçika", nameEn: "Belgium", nameEs: "Bélgica", code: "be", continent: "Avrupa", difficulty: 1, capital: "Brüksel", capitalEn: "Brussels", capitalEs: "Bruselas" },
  { name: "İsviçre", nameEn: "Switzerland", nameEs: "Suiza", code: "ch", continent: "Avrupa", difficulty: 1, capital: "Bern", capitalEn: "Bern", capitalEs: "Berna" },
  { name: "Avusturya", nameEn: "Austria", nameEs: "Austria", code: "at", continent: "Avrupa", difficulty: 1, capital: "Viyana", capitalEn: "Vienna", capitalEs: "Viena" },
  { name: "Portekiz", nameEn: "Portugal", nameEs: "Portugal", code: "pt", continent: "Avrupa", difficulty: 1, capital: "Lizbon", capitalEn: "Lisbon", capitalEs: "Lisboa" },
  { name: "Yunanistan", nameEn: "Greece", nameEs: "Grecia", code: "gr", continent: "Avrupa", difficulty: 1, capital: "Atina", capitalEn: "Athens", capitalEs: "Atenas" },
  { name: "Polonya", nameEn: "Poland", nameEs: "Polonia", code: "pl", continent: "Avrupa", difficulty: 1, capital: "Varşova", capitalEn: "Warsaw", capitalEs: "Varsovia" },
  { name: "İsveç", nameEn: "Sweden", nameEs: "Suecia", code: "se", continent: "Avrupa", difficulty: 1, capital: "Stokholm", capitalEn: "Stockholm", capitalEs: "Estocolmo" },
  { name: "Norveç", nameEn: "Norway", nameEs: "Noruega", code: "no", continent: "Avrupa", difficulty: 1, capital: "Oslo", capitalEn: "Oslo", capitalEs: "Oslo" },
  { name: "Danimarka", nameEn: "Denmark", nameEs: "Dinamarca", code: "dk", continent: "Avrupa", difficulty: 1, capital: "Kopenhag", capitalEn: "Copenhagen", capitalEs: "Copenhague" },
  { name: "Finlandiya", nameEn: "Finland", nameEs: "Finlandia", code: "fi", continent: "Avrupa", difficulty: 2, capital: "Helsinki", capitalEn: "Helsinki", capitalEs: "Helsinki" },
  { name: "İrlanda", nameEn: "Ireland", nameEs: "Irlanda", code: "ie", continent: "Avrupa", difficulty: 1, capital: "Dublin", capitalEn: "Dublin", capitalEs: "Dublín" },
  { name: "Rusya", nameEn: "Russia", nameEs: "Rusia", code: "ru", continent: "Avrupa", difficulty: 1, capital: "Moskova", capitalEn: "Moscow", capitalEs: "Moscú" },
  { name: "Ukrayna", nameEn: "Ukraine", nameEs: "Ucrania", code: "ua", continent: "Avrupa", difficulty: 1, capital: "Kiev", capitalEn: "Kyiv", capitalEs: "Kiev" },
  { name: "Romanya", nameEn: "Romania", nameEs: "Rumanía", code: "ro", continent: "Avrupa", difficulty: 2, capital: "Bükreş", capitalEn: "Bucharest", capitalEs: "Bucarest" },
  { name: "Çekya", nameEn: "Czech Republic", nameEs: "República Checa", code: "cz", continent: "Avrupa", difficulty: 2, capital: "Prag", capitalEn: "Prague", capitalEs: "Praga" },
  { name: "Macaristan", nameEn: "Hungary", nameEs: "Hungría", code: "hu", continent: "Avrupa", difficulty: 2, capital: "Budapeşte", capitalEn: "Budapest", capitalEs: "Budapest" },
  { name: "Hırvatistan", nameEn: "Croatia", nameEs: "Croacia", code: "hr", continent: "Avrupa", difficulty: 2, capital: "Zagreb", capitalEn: "Zagreb", capitalEs: "Zagreb" },
  { name: "Sırbistan", nameEn: "Serbia", nameEs: "Serbia", code: "rs", continent: "Avrupa", difficulty: 2, capital: "Belgrad", capitalEn: "Belgrade", capitalEs: "Belgrado" },
  { name: "Bulgaristan", nameEn: "Bulgaria", nameEs: "Bulgaria", code: "bg", continent: "Avrupa", difficulty: 2, capital: "Sofya", capitalEn: "Sofia", capitalEs: "Sofía" },
  { name: "Slovakya", nameEn: "Slovakia", nameEs: "Eslovaquia", code: "sk", continent: "Avrupa", difficulty: 2, capital: "Bratislava", capitalEn: "Bratislava", capitalEs: "Bratislava" },
  { name: "Slovenya", nameEn: "Slovenia", nameEs: "Eslovenia", code: "si", continent: "Avrupa", difficulty: 2, capital: "Ljubljana", capitalEn: "Ljubljana", capitalEs: "Liubliana" },
  { name: "Litvanya", nameEn: "Lithuania", nameEs: "Lituania", code: "lt", continent: "Avrupa", difficulty: 3, capital: "Vilnius", capitalEn: "Vilnius", capitalEs: "Vilna" },
  { name: "Letonya", nameEn: "Latvia", nameEs: "Letonia", code: "lv", continent: "Avrupa", difficulty: 3, capital: "Riga", capitalEn: "Riga", capitalEs: "Riga" },
  { name: "Estonya", nameEn: "Estonia", nameEs: "Estonia", code: "ee", continent: "Avrupa", difficulty: 3, capital: "Tallinn", capitalEn: "Tallinn", capitalEs: "Tallin" },
  { name: "İzlanda", nameEn: "Iceland", nameEs: "Islandia", code: "is", continent: "Avrupa", difficulty: 2, capital: "Reykjavik", capitalEn: "Reykjavik", capitalEs: "Reikiavik" },
  { name: "Lüksemburg", nameEn: "Luxembourg", nameEs: "Luxemburgo", code: "lu", continent: "Avrupa", difficulty: 3, capital: "Lüksemburg", capitalEn: "Luxembourg", capitalEs: "Luxemburgo" },
  { name: "Malta", nameEn: "Malta", nameEs: "Malta", code: "mt", continent: "Avrupa", difficulty: 3, capital: "Valletta", capitalEn: "Valletta", capitalEs: "La Valeta" },
  { name: "Kıbrıs", nameEn: "Cyprus", nameEs: "Chipre", code: "cy", continent: "Avrupa", difficulty: 2, capital: "Lefkoşa", capitalEn: "Nicosia", capitalEs: "Nicosia" },
  { name: "Arnavutluk", nameEn: "Albania", nameEs: "Albania", code: "al", continent: "Avrupa", difficulty: 2, capital: "Tiran", capitalEn: "Tirana", capitalEs: "Tirana" },
  { name: "Kuzey Makedonya", nameEn: "North Macedonia", nameEs: "Macedonia del Norte", code: "mk", continent: "Avrupa", difficulty: 3, capital: "Üsküp", capitalEn: "Skopje", capitalEs: "Skopie" },
  { name: "Karadağ", nameEn: "Montenegro", nameEs: "Montenegro", code: "me", continent: "Avrupa", difficulty: 3, capital: "Podgorica", capitalEn: "Podgorica", capitalEs: "Podgorica" },
  { name: "Bosna Hersek", nameEn: "Bosnia and Herzegovina", nameEs: "Bosnia y Herzegovina", code: "ba", continent: "Avrupa", difficulty: 2, capital: "Saraybosna", capitalEn: "Sarajevo", capitalEs: "Sarajevo" },
  { name: "Kosovo", nameEn: "Kosovo", nameEs: "Kosovo", code: "xk", continent: "Avrupa", difficulty: 3, capital: "Priştine", capitalEn: "Pristina", capitalEs: "Pristina" },
  { name: "Moldova", nameEn: "Moldova", nameEs: "Moldavia", code: "md", continent: "Avrupa", difficulty: 3, capital: "Kişinev", capitalEn: "Chișinău", capitalEs: "Chisináu" },
  { name: "Belarus", nameEn: "Belarus", nameEs: "Bielorrusia", code: "by", continent: "Avrupa", difficulty: 2, capital: "Minsk", capitalEn: "Minsk", capitalEs: "Minsk" },
  { name: "Gürcistan", nameEn: "Georgia", nameEs: "Georgia", code: "ge", continent: "Avrupa", difficulty: 2, capital: "Tiflis", capitalEn: "Tbilisi", capitalEs: "Tiflis" },
  { name: "Ermenistan", nameEn: "Armenia", nameEs: "Armenia", code: "am", continent: "Avrupa", difficulty: 2, capital: "Erivan", capitalEn: "Yerevan", capitalEs: "Ereván" },
  { name: "Azerbaycan", nameEn: "Azerbaijan", nameEs: "Azerbaiyán", code: "az", continent: "Avrupa", difficulty: 2, capital: "Bakü", capitalEn: "Baku", capitalEs: "Bakú" },
  { name: "Monako", nameEn: "Monaco", nameEs: "Mónaco", code: "mc", continent: "Avrupa", difficulty: 3, capital: "Monako", capitalEn: "Monaco", capitalEs: "Mónaco" },
  { name: "Andorra", nameEn: "Andorra", nameEs: "Andorra", code: "ad", continent: "Avrupa", difficulty: 3, capital: "Andorra la Vella", capitalEn: "Andorra la Vella", capitalEs: "Andorra la Vieja" },
  { name: "San Marino", nameEn: "San Marino", nameEs: "San Marino", code: "sm", continent: "Avrupa", difficulty: 3, capital: "San Marino", capitalEn: "San Marino", capitalEs: "San Marino" },
  { name: "Liechtenstein", nameEn: "Liechtenstein", nameEs: "Liechtenstein", code: "li", continent: "Avrupa", difficulty: 3, capital: "Vaduz", capitalEn: "Vaduz", capitalEs: "Vaduz" },
  { name: "Vatikan", nameEn: "Vatican City", nameEs: "Ciudad del Vaticano", code: "va", continent: "Avrupa", difficulty: 3, capital: "Vatikan", capitalEn: "Vatican City", capitalEs: "Ciudad del Vaticano" },
  { name: "Cebelitarık", nameEn: "Gibraltar", nameEs: "Gibraltar", code: "gi", continent: "Avrupa", difficulty: 3, capital: "Cebelitarık", capitalEn: "Gibraltar", capitalEs: "Gibraltar" },
  { name: "Faroe Adaları", nameEn: "Faroe Islands", nameEs: "Islas Feroe", code: "fo", continent: "Avrupa", difficulty: 3, capital: "Torshavn", capitalEn: "Tórshavn", capitalEs: "Tórshavn" },
  { name: "Man Adası", nameEn: "Isle of Man", nameEs: "Isla de Man", code: "im", continent: "Avrupa", difficulty: 3, capital: "Douglas", capitalEn: "Douglas", capitalEs: "Douglas" },
  { name: "Jersey", nameEn: "Jersey", nameEs: "Jersey", code: "je", continent: "Avrupa", difficulty: 3, capital: "Saint Helier", capitalEn: "Saint Helier", capitalEs: "Saint Helier" },
  { name: "Guernsey", nameEn: "Guernsey", nameEs: "Guernsey", code: "gg", continent: "Avrupa", difficulty: 3, capital: "Saint Peter Port", capitalEn: "Saint Peter Port", capitalEs: "Saint Peter Port" },

  // ===== ASYA (46) =====
  { name: "Japonya", nameEn: "Japan", nameEs: "Japón", code: "jp", continent: "Asya", difficulty: 1, capital: "Tokyo", capitalEn: "Tokyo", capitalEs: "Tokio" },
  { name: "Çin", nameEn: "China", nameEs: "China", code: "cn", continent: "Asya", difficulty: 1, capital: "Pekin", capitalEn: "Beijing", capitalEs: "Pekín" },
  { name: "Güney Kore", nameEn: "South Korea", nameEs: "Corea del Sur", code: "kr", continent: "Asya", difficulty: 1, capital: "Seul", capitalEn: "Seoul", capitalEs: "Seúl" },
  { name: "Hindistan", nameEn: "India", nameEs: "India", code: "in", continent: "Asya", difficulty: 1, capital: "Yeni Delhi", capitalEn: "New Delhi", capitalEs: "Nueva Delhi" },
  { name: "Endonezya", nameEn: "Indonesia", nameEs: "Indonesia", code: "id", continent: "Asya", difficulty: 2, capital: "Cakarta", capitalEn: "Jakarta", capitalEs: "Yakarta" },
  { name: "Tayland", nameEn: "Thailand", nameEs: "Tailandia", code: "th", continent: "Asya", difficulty: 1, capital: "Bangkok", capitalEn: "Bangkok", capitalEs: "Bangkok" },
  { name: "Vietnam", nameEn: "Vietnam", nameEs: "Vietnam", code: "vn", continent: "Asya", difficulty: 2, capital: "Hanoi", capitalEn: "Hanoi", capitalEs: "Hanói" },
  { name: "Malezya", nameEn: "Malaysia", nameEs: "Malasia", code: "my", continent: "Asya", difficulty: 2, capital: "Kuala Lumpur", capitalEn: "Kuala Lumpur", capitalEs: "Kuala Lumpur" },
  { name: "Filipinler", nameEn: "Philippines", nameEs: "Filipinas", code: "ph", continent: "Asya", difficulty: 2, capital: "Manila", capitalEn: "Manila", capitalEs: "Manila" },
  { name: "Singapur", nameEn: "Singapore", nameEs: "Singapur", code: "sg", continent: "Asya", difficulty: 2, capital: "Singapur", capitalEn: "Singapore", capitalEs: "Singapur" },
  { name: "Pakistan", nameEn: "Pakistan", nameEs: "Pakistán", code: "pk", continent: "Asya", difficulty: 1, capital: "İslamabad", capitalEn: "Islamabad", capitalEs: "Islamabad" },
  { name: "Bangladeş", nameEn: "Bangladesh", nameEs: "Bangladés", code: "bd", continent: "Asya", difficulty: 2, capital: "Dakka", capitalEn: "Dhaka", capitalEs: "Daca" },
  { name: "Sri Lanka", nameEn: "Sri Lanka", nameEs: "Sri Lanka", code: "lk", continent: "Asya", difficulty: 2, capital: "Kolombo", capitalEn: "Colombo", capitalEs: "Colombo" },
  { name: "Nepal", nameEn: "Nepal", nameEs: "Nepal", code: "np", continent: "Asya", difficulty: 2, capital: "Katmandu", capitalEn: "Kathmandu", capitalEs: "Katmandú" },
  { name: "Myanmar", nameEn: "Myanmar", nameEs: "Myanmar", code: "mm", continent: "Asya", difficulty: 3, capital: "Naypyidaw", capitalEn: "Naypyidaw", capitalEs: "Naypyidó" },
  { name: "Kamboçya", nameEn: "Cambodia", nameEs: "Camboya", code: "kh", continent: "Asya", difficulty: 3, capital: "Phnom Penh", capitalEn: "Phnom Penh", capitalEs: "Nom Pen" },
  { name: "Laos", nameEn: "Laos", nameEs: "Laos", code: "la", continent: "Asya", difficulty: 3, capital: "Vientiane", capitalEn: "Vientiane", capitalEs: "Vientián" },
  { name: "Moğolistan", nameEn: "Mongolia", nameEs: "Mongolia", code: "mn", continent: "Asya", difficulty: 2, capital: "Ulanbator", capitalEn: "Ulaanbaatar", capitalEs: "Ulán Bator" },
  { name: "Kuzey Kore", nameEn: "North Korea", nameEs: "Corea del Norte", code: "kp", continent: "Asya", difficulty: 2, capital: "Pyongyang", capitalEn: "Pyongyang", capitalEs: "Pionyang" },
  { name: "Tayvan", nameEn: "Taiwan", nameEs: "Taiwán", code: "tw", continent: "Asya", difficulty: 2, capital: "Taipei", capitalEn: "Taipei", capitalEs: "Taipéi" },
  { name: "Suudi Arabistan", nameEn: "Saudi Arabia", nameEs: "Arabia Saudita", code: "sa", continent: "Asya", difficulty: 1, capital: "Riyad", capitalEn: "Riyadh", capitalEs: "Riad" },
  { name: "Birleşik Arap Emirlikleri", nameEn: "United Arab Emirates", nameEs: "Emiratos Árabes Unidos", code: "ae", continent: "Asya", difficulty: 1, capital: "Abu Dabi", capitalEn: "Abu Dhabi", capitalEs: "Abu Dabi" },
  { name: "İran", nameEn: "Iran", nameEs: "Irán", code: "ir", continent: "Asya", difficulty: 1, capital: "Tahran", capitalEn: "Tehran", capitalEs: "Teherán" },
  { name: "Irak", nameEn: "Iraq", nameEs: "Irak", code: "iq", continent: "Asya", difficulty: 2, capital: "Bağdat", capitalEn: "Baghdad", capitalEs: "Bagdad" },
  { name: "İsrail", nameEn: "Israel", nameEs: "Israel", code: "il", continent: "Asya", difficulty: 1, capital: "Kudüs", capitalEn: "Jerusalem", capitalEs: "Jerusalén" },
  { name: "Katar", nameEn: "Qatar", nameEs: "Catar", code: "qa", continent: "Asya", difficulty: 2, capital: "Doha", capitalEn: "Doha", capitalEs: "Doha" },
  { name: "Kuveyt", nameEn: "Kuwait", nameEs: "Kuwait", code: "kw", continent: "Asya", difficulty: 2, capital: "Kuveyt", capitalEn: "Kuwait City", capitalEs: "Ciudad de Kuwait" },
  { name: "Bahreyn", nameEn: "Bahrain", nameEs: "Baréin", code: "bh", continent: "Asya", difficulty: 3, capital: "Manama", capitalEn: "Manama", capitalEs: "Manama" },
  { name: "Umman", nameEn: "Oman", nameEs: "Omán", code: "om", continent: "Asya", difficulty: 3, capital: "Maskat", capitalEn: "Muscat", capitalEs: "Mascate" },
  { name: "Yemen", nameEn: "Yemen", nameEs: "Yemen", code: "ye", continent: "Asya", difficulty: 3, capital: "Sana", capitalEn: "Sana'a", capitalEs: "Saná" },
  { name: "Ürdün", nameEn: "Jordan", nameEs: "Jordania", code: "jo", continent: "Asya", difficulty: 2, capital: "Amman", capitalEn: "Amman", capitalEs: "Amán" },
  { name: "Lübnan", nameEn: "Lebanon", nameEs: "Líbano", code: "lb", continent: "Asya", difficulty: 2, capital: "Beyrut", capitalEn: "Beirut", capitalEs: "Beirut" },
  { name: "Suriye", nameEn: "Syria", nameEs: "Siria", code: "sy", continent: "Asya", difficulty: 2, capital: "Şam", capitalEn: "Damascus", capitalEs: "Damasco" },
  { name: "Filistin", nameEn: "Palestine", nameEs: "Palestina", code: "ps", continent: "Asya", difficulty: 2, capital: "Ramallah", capitalEn: "Ramallah", capitalEs: "Ramala" },
  { name: "Afganistan", nameEn: "Afghanistan", nameEs: "Afganistán", code: "af", continent: "Asya", difficulty: 2, capital: "Kabil", capitalEn: "Kabul", capitalEs: "Kabul" },
  { name: "Özbekistan", nameEn: "Uzbekistan", nameEs: "Uzbekistán", code: "uz", continent: "Asya", difficulty: 3, capital: "Taşkent", capitalEn: "Tashkent", capitalEs: "Taskent" },
  { name: "Kazakistan", nameEn: "Kazakhstan", nameEs: "Kazajistán", code: "kz", continent: "Asya", difficulty: 2, capital: "Astana", capitalEn: "Astana", capitalEs: "Astaná" },
  { name: "Türkmenistan", nameEn: "Turkmenistan", nameEs: "Turkmenistán", code: "tm", continent: "Asya", difficulty: 3, capital: "Aşkabat", capitalEn: "Ashgabat", capitalEs: "Asjabad" },
  { name: "Kırgızistan", nameEn: "Kyrgyzstan", nameEs: "Kirguistán", code: "kg", continent: "Asya", difficulty: 3, capital: "Bişkek", capitalEn: "Bishkek", capitalEs: "Biskek" },
  { name: "Tacikistan", nameEn: "Tajikistan", nameEs: "Tayikistán", code: "tj", continent: "Asya", difficulty: 3, capital: "Duşanbe", capitalEn: "Dushanbe", capitalEs: "Dusambé" },
  { name: "Brunei", nameEn: "Brunei", nameEs: "Brunéi", code: "bn", continent: "Asya", difficulty: 3, capital: "Bandar Seri Begawan", capitalEn: "Bandar Seri Begawan", capitalEs: "Bandar Seri Begawan" },
  { name: "Doğu Timor", nameEn: "East Timor", nameEs: "Timor Oriental", code: "tl", continent: "Asya", difficulty: 3, capital: "Dili", capitalEn: "Dili", capitalEs: "Dili" },
  { name: "Maldivler", nameEn: "Maldives", nameEs: "Maldivas", code: "mv", continent: "Asya", difficulty: 3, capital: "Male", capitalEn: "Malé", capitalEs: "Malé" },
  { name: "Butan", nameEn: "Bhutan", nameEs: "Bután", code: "bt", continent: "Asya", difficulty: 3, capital: "Thimphu", capitalEn: "Thimphu", capitalEs: "Timbu" },
  { name: "Hong Kong", nameEn: "Hong Kong", nameEs: "Hong Kong", code: "hk", continent: "Asya", difficulty: 2, capital: "Hong Kong", capitalEn: "Hong Kong", capitalEs: "Hong Kong" },
  { name: "Makao", nameEn: "Macau", nameEs: "Macao", code: "mo", continent: "Asya", difficulty: 3, capital: "Makao", capitalEn: "Macau", capitalEs: "Macao" },

  // ===== AFRİKA (58) =====
  { name: "Mısır", nameEn: "Egypt", nameEs: "Egipto", code: "eg", continent: "Afrika", difficulty: 1, capital: "Kahire", capitalEn: "Cairo", capitalEs: "El Cairo" },
  { name: "Güney Afrika", nameEn: "South Africa", nameEs: "Sudáfrica", code: "za", continent: "Afrika", difficulty: 1, capital: "Pretoria", capitalEn: "Pretoria", capitalEs: "Pretoria" },
  { name: "Nijerya", nameEn: "Nigeria", nameEs: "Nigeria", code: "ng", continent: "Afrika", difficulty: 1, capital: "Abuja", capitalEn: "Abuja", capitalEs: "Abuya" },
  { name: "Kenya", nameEn: "Kenya", nameEs: "Kenia", code: "ke", continent: "Afrika", difficulty: 2, capital: "Nairobi", capitalEn: "Nairobi", capitalEs: "Nairobi" },
  { name: "Fas", nameEn: "Morocco", nameEs: "Marruecos", code: "ma", continent: "Afrika", difficulty: 1, capital: "Rabat", capitalEn: "Rabat", capitalEs: "Rabat" },
  { name: "Tunus", nameEn: "Tunisia", nameEs: "Túnez", code: "tn", continent: "Afrika", difficulty: 2, capital: "Tunus", capitalEn: "Tunis", capitalEs: "Túnez" },
  { name: "Cezayir", nameEn: "Algeria", nameEs: "Argelia", code: "dz", continent: "Afrika", difficulty: 1, capital: "Cezayir", capitalEn: "Algiers", capitalEs: "Argel" },
  { name: "Libya", nameEn: "Libya", nameEs: "Libia", code: "ly", continent: "Afrika", difficulty: 2, capital: "Trablus", capitalEn: "Tripoli", capitalEs: "Trípoli" },
  { name: "Etiyopya", nameEn: "Ethiopia", nameEs: "Etiopía", code: "et", continent: "Afrika", difficulty: 2, capital: "Addis Ababa", capitalEn: "Addis Ababa", capitalEs: "Adís Abeba" },
  { name: "Gana", nameEn: "Ghana", nameEs: "Ghana", code: "gh", continent: "Afrika", difficulty: 2, capital: "Akra", capitalEn: "Accra", capitalEs: "Acra" },
  { name: "Tanzanya", nameEn: "Tanzania", nameEs: "Tanzania", code: "tz", continent: "Afrika", difficulty: 2, capital: "Dodoma", capitalEn: "Dodoma", capitalEs: "Dodoma" },
  { name: "Uganda", nameEn: "Uganda", nameEs: "Uganda", code: "ug", continent: "Afrika", difficulty: 3, capital: "Kampala", capitalEn: "Kampala", capitalEs: "Kampala" },
  { name: "Senegal", nameEn: "Senegal", nameEs: "Senegal", code: "sn", continent: "Afrika", difficulty: 2, capital: "Dakar", capitalEn: "Dakar", capitalEs: "Dakar" },
  { name: "Kamerun", nameEn: "Cameroon", nameEs: "Camerún", code: "cm", continent: "Afrika", difficulty: 2, capital: "Yaoundé", capitalEn: "Yaoundé", capitalEs: "Yaundé" },
  { name: "Fildişi Sahili", nameEn: "Ivory Coast", nameEs: "Costa de Marfil", code: "ci", continent: "Afrika", difficulty: 2, capital: "Yamoussoukro", capitalEn: "Yamoussoukro", capitalEs: "Yamusukro" },
  { name: "Mozambik", nameEn: "Mozambique", nameEs: "Mozambique", code: "mz", continent: "Afrika", difficulty: 3, capital: "Maputo", capitalEn: "Maputo", capitalEs: "Maputo" },
  { name: "Madagaskar", nameEn: "Madagascar", nameEs: "Madagascar", code: "mg", continent: "Afrika", difficulty: 2, capital: "Antananarivo", capitalEn: "Antananarivo", capitalEs: "Antananarivo" },
  { name: "Angola", nameEn: "Angola", nameEs: "Angola", code: "ao", continent: "Afrika", difficulty: 3, capital: "Luanda", capitalEn: "Luanda", capitalEs: "Luanda" },
  { name: "Demokratik Kongo", nameEn: "DR Congo", nameEs: "RD del Congo", code: "cd", continent: "Afrika", difficulty: 3, capital: "Kinşasa", capitalEn: "Kinshasa", capitalEs: "Kinsasa" },
  { name: "Kongo", nameEn: "Congo", nameEs: "Congo", code: "cg", continent: "Afrika", difficulty: 3, capital: "Brazzaville", capitalEn: "Brazzaville", capitalEs: "Brazzaville" },
  { name: "Zambiya", nameEn: "Zambia", nameEs: "Zambia", code: "zm", continent: "Afrika", difficulty: 3, capital: "Lusaka", capitalEn: "Lusaka", capitalEs: "Lusaka" },
  { name: "Zimbabwe", nameEn: "Zimbabwe", nameEs: "Zimbabue", code: "zw", continent: "Afrika", difficulty: 3, capital: "Harare", capitalEn: "Harare", capitalEs: "Harare" },
  { name: "Sudan", nameEn: "Sudan", nameEs: "Sudán", code: "sd", continent: "Afrika", difficulty: 2, capital: "Hartum", capitalEn: "Khartoum", capitalEs: "Jartum" },
  { name: "Somali", nameEn: "Somalia", nameEs: "Somalia", code: "so", continent: "Afrika", difficulty: 3, capital: "Mogadişu", capitalEn: "Mogadishu", capitalEs: "Mogadiscio" },
  { name: "Mali", nameEn: "Mali", nameEs: "Malí", code: "ml", continent: "Afrika", difficulty: 3, capital: "Bamako", capitalEn: "Bamako", capitalEs: "Bamako" },
  { name: "Nijer", nameEn: "Niger", nameEs: "Níger", code: "ne", continent: "Afrika", difficulty: 3, capital: "Niamey", capitalEn: "Niamey", capitalEs: "Niamey" },
  { name: "Çad", nameEn: "Chad", nameEs: "Chad", code: "td", continent: "Afrika", difficulty: 3, capital: "N'Djamena", capitalEn: "N'Djamena", capitalEs: "Yamena" },
  { name: "Burkina Faso", nameEn: "Burkina Faso", nameEs: "Burkina Faso", code: "bf", continent: "Afrika", difficulty: 3, capital: "Ouagadougou", capitalEn: "Ouagadougou", capitalEs: "Uagadugú" },
  { name: "Namibya", nameEn: "Namibia", nameEs: "Namibia", code: "na", continent: "Afrika", difficulty: 3, capital: "Windhoek", capitalEn: "Windhoek", capitalEs: "Windhoek" },
  { name: "Botsvana", nameEn: "Botswana", nameEs: "Botsuana", code: "bw", continent: "Afrika", difficulty: 3, capital: "Gaborone", capitalEn: "Gaborone", capitalEs: "Gaborone" },
  { name: "Gine", nameEn: "Guinea", nameEs: "Guinea", code: "gn", continent: "Afrika", difficulty: 3, capital: "Conakry", capitalEn: "Conakry", capitalEs: "Conakri" },
  { name: "Ruanda", nameEn: "Rwanda", nameEs: "Ruanda", code: "rw", continent: "Afrika", difficulty: 3, capital: "Kigali", capitalEn: "Kigali", capitalEs: "Kigali" },
  { name: "Benin", nameEn: "Benin", nameEs: "Benín", code: "bj", continent: "Afrika", difficulty: 3, capital: "Porto-Novo", capitalEn: "Porto-Novo", capitalEs: "Porto Novo" },
  { name: "Togo", nameEn: "Togo", nameEs: "Togo", code: "tg", continent: "Afrika", difficulty: 3, capital: "Lomé", capitalEn: "Lomé", capitalEs: "Lomé" },
  { name: "Sierra Leone", nameEn: "Sierra Leone", nameEs: "Sierra Leona", code: "sl", continent: "Afrika", difficulty: 3, capital: "Freetown", capitalEn: "Freetown", capitalEs: "Freetown" },
  { name: "Liberya", nameEn: "Liberia", nameEs: "Liberia", code: "lr", continent: "Afrika", difficulty: 3, capital: "Monrovia", capitalEn: "Monrovia", capitalEs: "Monrovia" },
  { name: "Moritanya", nameEn: "Mauritania", nameEs: "Mauritania", code: "mr", continent: "Afrika", difficulty: 3, capital: "Nouakchott", capitalEn: "Nouakchott", capitalEs: "Nuakchot" },
  { name: "Eritre", nameEn: "Eritrea", nameEs: "Eritrea", code: "er", continent: "Afrika", difficulty: 3, capital: "Asmara", capitalEn: "Asmara", capitalEs: "Asmara" },
  { name: "Gabon", nameEn: "Gabon", nameEs: "Gabón", code: "ga", continent: "Afrika", difficulty: 3, capital: "Libreville", capitalEn: "Libreville", capitalEs: "Libreville" },
  { name: "Lesotho", nameEn: "Lesotho", nameEs: "Lesoto", code: "ls", continent: "Afrika", difficulty: 3, capital: "Maseru", capitalEn: "Maseru", capitalEs: "Maseru" },
  { name: "Ekvator Ginesi", nameEn: "Equatorial Guinea", nameEs: "Guinea Ecuatorial", code: "gq", continent: "Afrika", difficulty: 3, capital: "Malabo", capitalEn: "Malabo", capitalEs: "Malabo" },
  { name: "Mauritius", nameEn: "Mauritius", nameEs: "Mauricio", code: "mu", continent: "Afrika", difficulty: 3, capital: "Port Louis", capitalEn: "Port Louis", capitalEs: "Puerto Luis" },
  { name: "Esvatini", nameEn: "Eswatini", nameEs: "Esuatini", code: "sz", continent: "Afrika", difficulty: 3, capital: "Mbabane", capitalEn: "Mbabane", capitalEs: "Mbabane" },
  { name: "Cibuti", nameEn: "Djibouti", nameEs: "Yibuti", code: "dj", continent: "Afrika", difficulty: 3, capital: "Cibuti", capitalEn: "Djibouti", capitalEs: "Yibuti" },
  { name: "Cabo Verde", nameEn: "Cape Verde", nameEs: "Cabo Verde", code: "cv", continent: "Afrika", difficulty: 3, capital: "Praia", capitalEn: "Praia", capitalEs: "Praia" },
  { name: "Komor", nameEn: "Comoros", nameEs: "Comoras", code: "km", continent: "Afrika", difficulty: 3, capital: "Moroni", capitalEn: "Moroni", capitalEs: "Moroni" },
  { name: "Güney Sudan", nameEn: "South Sudan", nameEs: "Sudán del Sur", code: "ss", continent: "Afrika", difficulty: 3, capital: "Cuba", capitalEn: "Juba", capitalEs: "Yuba" },
  { name: "Orta Afrika", nameEn: "Central African Republic", nameEs: "República Centroafricana", code: "cf", continent: "Afrika", difficulty: 3, capital: "Bangui", capitalEn: "Bangui", capitalEs: "Bangui" },
  { name: "Burundi", nameEn: "Burundi", nameEs: "Burundi", code: "bi", continent: "Afrika", difficulty: 3, capital: "Gitega", capitalEn: "Gitega", capitalEs: "Gitega" },
  { name: "Malavi", nameEn: "Malawi", nameEs: "Malaui", code: "mw", continent: "Afrika", difficulty: 3, capital: "Lilongwe", capitalEn: "Lilongwe", capitalEs: "Lilongüe" },
  { name: "Gambiya", nameEn: "Gambia", nameEs: "Gambia", code: "gm", continent: "Afrika", difficulty: 3, capital: "Banjul", capitalEn: "Banjul", capitalEs: "Banjul" },
  { name: "Gine-Bissau", nameEn: "Guinea-Bissau", nameEs: "Guinea-Bisáu", code: "gw", continent: "Afrika", difficulty: 3, capital: "Bissau", capitalEn: "Bissau", capitalEs: "Bisáu" },
  { name: "São Tomé ve Príncipe", nameEn: "São Tomé and Príncipe", nameEs: "Santo Tomé y Príncipe", code: "st", continent: "Afrika", difficulty: 3, capital: "São Tomé", capitalEn: "São Tomé", capitalEs: "Santo Tomé" },
  { name: "Seyşeller", nameEn: "Seychelles", nameEs: "Seychelles", code: "sc", continent: "Afrika", difficulty: 3, capital: "Victoria", capitalEn: "Victoria", capitalEs: "Victoria" },
  { name: "Réunion", nameEn: "Réunion", nameEs: "Reunión", code: "re", continent: "Afrika", difficulty: 3, capital: "Saint-Denis", capitalEn: "Saint-Denis", capitalEs: "Saint-Denis" },
  { name: "Mayotte", nameEn: "Mayotte", nameEs: "Mayotte", code: "yt", continent: "Afrika", difficulty: 3, capital: "Mamoudzou", capitalEn: "Mamoudzou", capitalEs: "Mamoudzou" },
  { name: "Batı Sahra", nameEn: "Western Sahara", nameEs: "Sahara Occidental", code: "eh", continent: "Afrika", difficulty: 3, capital: "El Aaiún", capitalEn: "Laayoune", capitalEs: "El Aaiún" },
  { name: "Saint Helena", nameEn: "Saint Helena", nameEs: "Santa Elena", code: "sh", continent: "Afrika", difficulty: 3, capital: "Jamestown", capitalEn: "Jamestown", capitalEs: "Jamestown" },

  // ===== KUZEY AMERİKA (30) =====
  { name: "Amerika Birleşik Devletleri", nameEn: "United States", nameEs: "Estados Unidos", code: "us", continent: "Kuzey Amerika", difficulty: 1, capital: "Washington D.C.", capitalEn: "Washington D.C.", capitalEs: "Washington D.C." },
  { name: "Kanada", nameEn: "Canada", nameEs: "Canadá", code: "ca", continent: "Kuzey Amerika", difficulty: 1, capital: "Ottawa", capitalEn: "Ottawa", capitalEs: "Ottawa" },
  { name: "Meksika", nameEn: "Mexico", nameEs: "México", code: "mx", continent: "Kuzey Amerika", difficulty: 1, capital: "Meksiko", capitalEn: "Mexico City", capitalEs: "Ciudad de México" },
  { name: "Küba", nameEn: "Cuba", nameEs: "Cuba", code: "cu", continent: "Kuzey Amerika", difficulty: 1, capital: "Havana", capitalEn: "Havana", capitalEs: "La Habana" },
  { name: "Jamaika", nameEn: "Jamaica", nameEs: "Jamaica", code: "jm", continent: "Kuzey Amerika", difficulty: 2, capital: "Kingston", capitalEn: "Kingston", capitalEs: "Kingston" },
  { name: "Haiti", nameEn: "Haiti", nameEs: "Haití", code: "ht", continent: "Kuzey Amerika", difficulty: 3, capital: "Port-au-Prince", capitalEn: "Port-au-Prince", capitalEs: "Puerto Príncipe" },
  { name: "Dominik Cumhuriyeti", nameEn: "Dominican Republic", nameEs: "República Dominicana", code: "do", continent: "Kuzey Amerika", difficulty: 2, capital: "Santo Domingo", capitalEn: "Santo Domingo", capitalEs: "Santo Domingo" },
  { name: "Trinidad ve Tobago", nameEn: "Trinidad and Tobago", nameEs: "Trinidad y Tobago", code: "tt", continent: "Kuzey Amerika", difficulty: 3, capital: "Port of Spain", capitalEn: "Port of Spain", capitalEs: "Puerto España" },
  { name: "Bahamalar", nameEn: "Bahamas", nameEs: "Bahamas", code: "bs", continent: "Kuzey Amerika", difficulty: 3, capital: "Nassau", capitalEn: "Nassau", capitalEs: "Nasáu" },
  { name: "Barbados", nameEn: "Barbados", nameEs: "Barbados", code: "bb", continent: "Kuzey Amerika", difficulty: 3, capital: "Bridgetown", capitalEn: "Bridgetown", capitalEs: "Bridgetown" },
  { name: "Guatemala", nameEn: "Guatemala", nameEs: "Guatemala", code: "gt", continent: "Kuzey Amerika", difficulty: 2, capital: "Guatemala", capitalEn: "Guatemala City", capitalEs: "Ciudad de Guatemala" },
  { name: "Honduras", nameEn: "Honduras", nameEs: "Honduras", code: "hn", continent: "Kuzey Amerika", difficulty: 3, capital: "Tegucigalpa", capitalEn: "Tegucigalpa", capitalEs: "Tegucigalpa" },
  { name: "El Salvador", nameEn: "El Salvador", nameEs: "El Salvador", code: "sv", continent: "Kuzey Amerika", difficulty: 3, capital: "San Salvador", capitalEn: "San Salvador", capitalEs: "San Salvador" },
  { name: "Nikaragua", nameEn: "Nicaragua", nameEs: "Nicaragua", code: "ni", continent: "Kuzey Amerika", difficulty: 3, capital: "Managua", capitalEn: "Managua", capitalEs: "Managua" },
  { name: "Kosta Rika", nameEn: "Costa Rica", nameEs: "Costa Rica", code: "cr", continent: "Kuzey Amerika", difficulty: 2, capital: "San José", capitalEn: "San José", capitalEs: "San José" },
  { name: "Panama", nameEn: "Panama", nameEs: "Panamá", code: "pa", continent: "Kuzey Amerika", difficulty: 2, capital: "Panama", capitalEn: "Panama City", capitalEs: "Ciudad de Panamá" },
  { name: "Belize", nameEn: "Belize", nameEs: "Belice", code: "bz", continent: "Kuzey Amerika", difficulty: 3, capital: "Belmopan", capitalEn: "Belmopan", capitalEs: "Belmopán" },
  { name: "Saint Lucia", nameEn: "Saint Lucia", nameEs: "Santa Lucía", code: "lc", continent: "Kuzey Amerika", difficulty: 3, capital: "Castries", capitalEn: "Castries", capitalEs: "Castries" },
  { name: "Grenada", nameEn: "Grenada", nameEs: "Granada", code: "gd", continent: "Kuzey Amerika", difficulty: 3, capital: "St. George's", capitalEn: "St. George's", capitalEs: "San Jorge" },
  { name: "Antigua ve Barbuda", nameEn: "Antigua and Barbuda", nameEs: "Antigua y Barbuda", code: "ag", continent: "Kuzey Amerika", difficulty: 3, capital: "St. John's", capitalEn: "St. John's", capitalEs: "San Juan" },
  { name: "Dominika", nameEn: "Dominica", nameEs: "Dominica", code: "dm", continent: "Kuzey Amerika", difficulty: 3, capital: "Roseau", capitalEn: "Roseau", capitalEs: "Roseau" },
  { name: "Saint Kitts ve Nevis", nameEn: "Saint Kitts and Nevis", nameEs: "San Cristóbal y Nieves", code: "kn", continent: "Kuzey Amerika", difficulty: 3, capital: "Basseterre", capitalEn: "Basseterre", capitalEs: "Basseterre" },
  { name: "Saint Vincent ve Grenadinler", nameEn: "Saint Vincent and the Grenadines", nameEs: "San Vicente y las Granadinas", code: "vc", continent: "Kuzey Amerika", difficulty: 3, capital: "Kingstown", capitalEn: "Kingstown", capitalEs: "Kingstown" },
  { name: "Curaçao", nameEn: "Curaçao", nameEs: "Curazao", code: "cw", continent: "Kuzey Amerika", difficulty: 3, capital: "Willemstad", capitalEn: "Willemstad", capitalEs: "Willemstad" },
  { name: "Aruba", nameEn: "Aruba", nameEs: "Aruba", code: "aw", continent: "Kuzey Amerika", difficulty: 3, capital: "Oranjestad", capitalEn: "Oranjestad", capitalEs: "Oranjestad" },
  { name: "Cayman Adaları", nameEn: "Cayman Islands", nameEs: "Islas Caimán", code: "ky", continent: "Kuzey Amerika", difficulty: 3, capital: "George Town", capitalEn: "George Town", capitalEs: "George Town" },
  { name: "Bermuda", nameEn: "Bermuda", nameEs: "Bermudas", code: "bm", continent: "Kuzey Amerika", difficulty: 3, capital: "Hamilton", capitalEn: "Hamilton", capitalEs: "Hamilton" },
  { name: "Porto Riko", nameEn: "Puerto Rico", nameEs: "Puerto Rico", code: "pr", continent: "Kuzey Amerika", difficulty: 2, capital: "San Juan", capitalEn: "San Juan", capitalEs: "San Juan" },
  { name: "ABD Virgin Adaları", nameEn: "US Virgin Islands", nameEs: "Islas Vírgenes de EE.UU.", code: "vi", continent: "Kuzey Amerika", difficulty: 3, capital: "Charlotte Amalie", capitalEn: "Charlotte Amalie", capitalEs: "Carlota Amalia" },
  { name: "Turks ve Caicos", nameEn: "Turks and Caicos Islands", nameEs: "Islas Turcas y Caicos", code: "tc", continent: "Kuzey Amerika", difficulty: 3, capital: "Cockburn Town", capitalEn: "Cockburn Town", capitalEs: "Cockburn Town" },

  // ===== GÜNEY AMERİKA (15) =====
  { name: "Brezilya", nameEn: "Brazil", nameEs: "Brasil", code: "br", continent: "Güney Amerika", difficulty: 1, capital: "Brasilia", capitalEn: "Brasília", capitalEs: "Brasilia" },
  { name: "Arjantin", nameEn: "Argentina", nameEs: "Argentina", code: "ar", continent: "Güney Amerika", difficulty: 1, capital: "Buenos Aires", capitalEn: "Buenos Aires", capitalEs: "Buenos Aires" },
  { name: "Kolombiya", nameEn: "Colombia", nameEs: "Colombia", code: "co", continent: "Güney Amerika", difficulty: 1, capital: "Bogota", capitalEn: "Bogotá", capitalEs: "Bogotá" },
  { name: "Şili", nameEn: "Chile", nameEs: "Chile", code: "cl", continent: "Güney Amerika", difficulty: 1, capital: "Santiago", capitalEn: "Santiago", capitalEs: "Santiago" },
  { name: "Peru", nameEn: "Peru", nameEs: "Perú", code: "pe", continent: "Güney Amerika", difficulty: 2, capital: "Lima", capitalEn: "Lima", capitalEs: "Lima" },
  { name: "Venezuela", nameEn: "Venezuela", nameEs: "Venezuela", code: "ve", continent: "Güney Amerika", difficulty: 2, capital: "Karakas", capitalEn: "Caracas", capitalEs: "Caracas" },
  { name: "Ekvador", nameEn: "Ecuador", nameEs: "Ecuador", code: "ec", continent: "Güney Amerika", difficulty: 2, capital: "Quito", capitalEn: "Quito", capitalEs: "Quito" },
  { name: "Uruguay", nameEn: "Uruguay", nameEs: "Uruguay", code: "uy", continent: "Güney Amerika", difficulty: 2, capital: "Montevideo", capitalEn: "Montevideo", capitalEs: "Montevideo" },
  { name: "Paraguay", nameEn: "Paraguay", nameEs: "Paraguay", code: "py", continent: "Güney Amerika", difficulty: 2, capital: "Asunción", capitalEn: "Asunción", capitalEs: "Asunción" },
  { name: "Bolivya", nameEn: "Bolivia", nameEs: "Bolivia", code: "bo", continent: "Güney Amerika", difficulty: 2, capital: "Sucre", capitalEn: "Sucre", capitalEs: "Sucre" },
  { name: "Guyana", nameEn: "Guyana", nameEs: "Guyana", code: "gy", continent: "Güney Amerika", difficulty: 3, capital: "Georgetown", capitalEn: "Georgetown", capitalEs: "Georgetown" },
  { name: "Surinam", nameEn: "Suriname", nameEs: "Surinam", code: "sr", continent: "Güney Amerika", difficulty: 3, capital: "Paramaribo", capitalEn: "Paramaribo", capitalEs: "Paramaribo" },
  { name: "Fransız Guyanası", nameEn: "French Guiana", nameEs: "Guayana Francesa", code: "gf", continent: "Güney Amerika", difficulty: 3, capital: "Cayenne", capitalEn: "Cayenne", capitalEs: "Cayena" },
  { name: "Falkland Adaları", nameEn: "Falkland Islands", nameEs: "Islas Malvinas", code: "fk", continent: "Güney Amerika", difficulty: 3, capital: "Stanley", capitalEn: "Stanley", capitalEs: "Stanley" },
  { name: "Güney Georgia", nameEn: "South Georgia", nameEs: "Georgia del Sur", code: "gs", continent: "Güney Amerika", difficulty: 3, capital: "King Edward Point", capitalEn: "King Edward Point", capitalEs: "King Edward Point" },

  // ===== OKYANUSYA (25) =====
  { name: "Avustralya", nameEn: "Australia", nameEs: "Australia", code: "au", continent: "Okyanusya", difficulty: 1, capital: "Kanberra", capitalEn: "Canberra", capitalEs: "Canberra" },
  { name: "Yeni Zelanda", nameEn: "New Zealand", nameEs: "Nueva Zelanda", code: "nz", continent: "Okyanusya", difficulty: 1, capital: "Wellington", capitalEn: "Wellington", capitalEs: "Wellington" },
  { name: "Papua Yeni Gine", nameEn: "Papua New Guinea", nameEs: "Papúa Nueva Guinea", code: "pg", continent: "Okyanusya", difficulty: 3, capital: "Port Moresby", capitalEn: "Port Moresby", capitalEs: "Port Moresby" },
  { name: "Fiji", nameEn: "Fiji", nameEs: "Fiyi", code: "fj", continent: "Okyanusya", difficulty: 3, capital: "Suva", capitalEn: "Suva", capitalEs: "Suva" },
  { name: "Samoa", nameEn: "Samoa", nameEs: "Samoa", code: "ws", continent: "Okyanusya", difficulty: 3, capital: "Apia", capitalEn: "Apia", capitalEs: "Apia" },
  { name: "Tonga", nameEn: "Tonga", nameEs: "Tonga", code: "to", continent: "Okyanusya", difficulty: 3, capital: "Nukualofa", capitalEn: "Nuku'alofa", capitalEs: "Nukualofa" },
  { name: "Vanuatu", nameEn: "Vanuatu", nameEs: "Vanuatu", code: "vu", continent: "Okyanusya", difficulty: 3, capital: "Port Vila", capitalEn: "Port Vila", capitalEs: "Port Vila" },
  { name: "Solomon Adaları", nameEn: "Solomon Islands", nameEs: "Islas Salomón", code: "sb", continent: "Okyanusya", difficulty: 3, capital: "Honiara", capitalEn: "Honiara", capitalEs: "Honiara" },
  { name: "Kiribati", nameEn: "Kiribati", nameEs: "Kiribati", code: "ki", continent: "Okyanusya", difficulty: 3, capital: "Tarawa", capitalEn: "Tarawa", capitalEs: "Tarawa" },
  { name: "Mikronezya", nameEn: "Micronesia", nameEs: "Micronesia", code: "fm", continent: "Okyanusya", difficulty: 3, capital: "Palikir", capitalEn: "Palikir", capitalEs: "Palikir" },
  { name: "Palau", nameEn: "Palau", nameEs: "Palaos", code: "pw", continent: "Okyanusya", difficulty: 3, capital: "Ngerulmud", capitalEn: "Ngerulmud", capitalEs: "Ngerulmud" },
  { name: "Marshall Adaları", nameEn: "Marshall Islands", nameEs: "Islas Marshall", code: "mh", continent: "Okyanusya", difficulty: 3, capital: "Majuro", capitalEn: "Majuro", capitalEs: "Majuro" },
  { name: "Nauru", nameEn: "Nauru", nameEs: "Nauru", code: "nr", continent: "Okyanusya", difficulty: 3, capital: "Yaren", capitalEn: "Yaren", capitalEs: "Yaren" },
  { name: "Tuvalu", nameEn: "Tuvalu", nameEs: "Tuvalu", code: "tv", continent: "Okyanusya", difficulty: 3, capital: "Funafuti", capitalEn: "Funafuti", capitalEs: "Funafuti" },
  { name: "Yeni Kaledonya", nameEn: "New Caledonia", nameEs: "Nueva Caledonia", code: "nc", continent: "Okyanusya", difficulty: 3, capital: "Nouméa", capitalEn: "Nouméa", capitalEs: "Numea" },
  { name: "Fransız Polinezyası", nameEn: "French Polynesia", nameEs: "Polinesia Francesa", code: "pf", continent: "Okyanusya", difficulty: 3, capital: "Papeete", capitalEn: "Papeete", capitalEs: "Papeete" },
  { name: "Guam", nameEn: "Guam", nameEs: "Guam", code: "gu", continent: "Okyanusya", difficulty: 3, capital: "Hagåtña", capitalEn: "Hagåtña", capitalEs: "Hagåtña" },
  { name: "Amerikan Samoası", nameEn: "American Samoa", nameEs: "Samoa Americana", code: "as", continent: "Okyanusya", difficulty: 3, capital: "Pago Pago", capitalEn: "Pago Pago", capitalEs: "Pago Pago" },
  { name: "Kuzey Mariana Adaları", nameEn: "Northern Mariana Islands", nameEs: "Islas Marianas del Norte", code: "mp", continent: "Okyanusya", difficulty: 3, capital: "Saipan", capitalEn: "Saipan", capitalEs: "Saipán" },
  { name: "Cook Adaları", nameEn: "Cook Islands", nameEs: "Islas Cook", code: "ck", continent: "Okyanusya", difficulty: 3, capital: "Avarua", capitalEn: "Avarua", capitalEs: "Avarua" },
  { name: "Niue", nameEn: "Niue", nameEs: "Niue", code: "nu", continent: "Okyanusya", difficulty: 3, capital: "Alofi", capitalEn: "Alofi", capitalEs: "Alofi" },
  { name: "Tokelau", nameEn: "Tokelau", nameEs: "Tokelau", code: "tk", continent: "Okyanusya", difficulty: 3, capital: "Nukunonu", capitalEn: "Nukunonu", capitalEs: "Nukunonu" },
  { name: "Wallis ve Futuna", nameEn: "Wallis and Futuna", nameEs: "Wallis y Futuna", code: "wf", continent: "Okyanusya", difficulty: 3, capital: "Mata-Utu", capitalEn: "Mata-Utu", capitalEs: "Mata Utu" },
  { name: "Norfolk Adası", nameEn: "Norfolk Island", nameEs: "Isla Norfolk", code: "nf", continent: "Okyanusya", difficulty: 3, capital: "Kingston", capitalEn: "Kingston", capitalEs: "Kingston" },
  { name: "Pitcairn Adaları", nameEn: "Pitcairn Islands", nameEs: "Islas Pitcairn", code: "pn", continent: "Okyanusya", difficulty: 3, capital: "Adamstown", capitalEn: "Adamstown", capitalEs: "Adamstown" },
];

export const continentNames: Record<string, Record<Lang, string>> = {
  "Tümü": { tr: "Tümü", en: "All", es: "Todos" },
  "Avrupa": { tr: "Avrupa", en: "Europe", es: "Europa" },
  "Asya": { tr: "Asya", en: "Asia", es: "Asia" },
  "Afrika": { tr: "Afrika", en: "Africa", es: "África" },
  "Kuzey Amerika": { tr: "Kuzey Amerika", en: "North America", es: "América del Norte" },
  "Güney Amerika": { tr: "Güney Amerika", en: "South America", es: "América del Sur" },
  "Okyanusya": { tr: "Okyanusya", en: "Oceania", es: "Oceanía" },
};

export const continents = [
  { id: "Tümü", emoji: "🌍", color: "from-violet-500 to-purple-600", count: countries.length },
  { id: "Avrupa", emoji: "🏰", color: "from-blue-500 to-indigo-600", count: countries.filter(c => c.continent === "Avrupa").length },
  { id: "Asya", emoji: "🏯", color: "from-red-500 to-rose-600", count: countries.filter(c => c.continent === "Asya").length },
  { id: "Afrika", emoji: "🌍", color: "from-amber-500 to-orange-600", count: countries.filter(c => c.continent === "Afrika").length },
  { id: "Kuzey Amerika", emoji: "🗽", color: "from-emerald-500 to-teal-600", count: countries.filter(c => c.continent === "Kuzey Amerika").length },
  { id: "Güney Amerika", emoji: "🌎", color: "from-green-500 to-lime-600", count: countries.filter(c => c.continent === "Güney Amerika").length },
  { id: "Okyanusya", emoji: "🏝️", color: "from-cyan-500 to-sky-600", count: countries.filter(c => c.continent === "Okyanusya").length },
];

export const difficulties = [
  { level: 0, emoji: "😊", time: 15, color: "from-green-400 to-emerald-500" },
  { level: 1, emoji: "🤔", time: 10, color: "from-yellow-400 to-amber-500" },
  { level: 2, emoji: "😰", time: 7, color: "from-orange-400 to-red-500" },
  { level: 3, emoji: "🔥", time: 5, color: "from-red-500 to-rose-600" },
];

export function getFlagUrl(code: string): string {
  return `https://flagcdn.com/w320/${code}.png`;
}

export function getFilteredCountries(continent: string, difficulty: number): Country[] {
  let filtered = countries;
  if (continent !== "Tümü") {
    filtered = filtered.filter(c => c.continent === continent);
  }
  if (difficulty === 0) {
    filtered = filtered.filter(c => c.difficulty === 1);
  } else if (difficulty === 1) {
    filtered = filtered.filter(c => c.difficulty <= 2);
  }
  return filtered;
}

export function getCountryName(country: Country, lang: Lang): string {
  if (lang === 'en') return country.nameEn;
  if (lang === 'es') return country.nameEs;
  return country.name;
}

export function getCapitalName(country: Country, lang: Lang): string {
  if (lang === 'en') return country.capitalEn;
  if (lang === 'es') return country.capitalEs;
  return country.capital;
}
