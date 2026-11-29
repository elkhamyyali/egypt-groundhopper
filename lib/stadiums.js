// Ground data: stadium list and capacities from Wikipedia's List of football stadiums in Egypt (CC BY-SA),
// coordinates from Wikipedia/Wikidata/OpenStreetMap, photos from Wikimedia Commons (credits per ground).
const STADIUMS = [
  {
    "slug": "misr-stadium",
    "name": "Misr Stadium",
    "nameAr": "ستاد مصر",
    "city": "New Administrative Capital",
    "governorate": "Cairo",
    "capacity": 93940,
    "opened": 2024,
    "clubs": [
      "Egypt national team"
    ],
    "lat": 29.8917,
    "lon": 31.67233,
    "approx": false,
    "note": "Egypt's largest ground, opened in 2024 in the New Administrative Capital. Built to host the national team and major finals.",
    "photo": {
      "src": "/img/misr-stadium.jpg",
      "credit": "Crosskimo",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:New_Administrative_Capital_Stadium.jpg"
    }
  },
  {
    "slug": "borg-el-arab-stadium",
    "name": "Borg El Arab Stadium",
    "nameAr": "ستاد برج العرب",
    "city": "Borg El Arab",
    "governorate": "Alexandria",
    "capacity": 86000,
    "opened": 2007,
    "clubs": [
      "Egypt national team"
    ],
    "lat": 30.99762,
    "lon": 29.72325,
    "approx": false,
    "note": "The 86,000-seat bowl west of Alexandria. Egypt's second-biggest ground and a regular home for the Pharaohs.",
    "photo": {
      "src": "/img/borg-el-arab-stadium.jpg",
      "credit": "khaledattalla",
      "license": "CC BY-SA 3.0",
      "page": "https://commons.wikimedia.org/wiki/File:Borgelarabstadium2009.jpg"
    }
  },
  {
    "slug": "cairo-international-stadium",
    "name": "Cairo International Stadium",
    "nameAr": "ستاد القاهرة الدولي",
    "city": "Cairo",
    "governorate": "Cairo",
    "capacity": 75000,
    "opened": 1960,
    "clubs": [
      "Al Ahly",
      "Zamalek",
      "Egypt national team"
    ],
    "lat": 30.06917,
    "lon": 31.31222,
    "approx": false,
    "note": "The cathedral of Egyptian football in Nasr City, shared by Al Ahly and Zamalek and the stage for the Cairo derby.",
    "photo": {
      "src": "/img/cairo-international-stadium.jpg",
      "credit": "w:User:Crosskimo",
      "license": "Public domain",
      "page": "https://commons.wikimedia.org/wiki/File:Panorma_Cairo_Stadium.jpg"
    }
  },
  {
    "slug": "egyptian-army-stadium",
    "name": "Egyptian Army Stadium",
    "nameAr": "ستاد الجيش المصري",
    "city": "Suez",
    "governorate": "Suez",
    "capacity": 45000,
    "opened": 2009,
    "clubs": [
      "Petrojet"
    ],
    "lat": 29.96235,
    "lon": 32.5685,
    "approx": false,
    "note": "A 45,000-seat ground in Suez that has hosted top-flight football by the canal.",
    "photo": null
  },
  {
    "slug": "arab-contractors-stadium",
    "name": "Arab Contractors Stadium",
    "nameAr": "ستاد المقاولون العرب",
    "city": "Cairo",
    "governorate": "Cairo",
    "capacity": 35000,
    "opened": 1979,
    "clubs": [
      "Al Mokawloon Al Arab"
    ],
    "lat": 30.0512,
    "lon": 31.297,
    "approx": false,
    "note": "Also known as Osman Ahmed Osman Stadium, a tight hillside ground in Nasr City and home of Al Mokawloon.",
    "photo": {
      "src": "/img/arab-contractors-stadium.jpg",
      "credit": "User:Crosskimo",
      "license": "Public domain",
      "page": "https://commons.wikimedia.org/wiki/File:Osman_Ahmad_Osman_Stadium.jpg"
    }
  },
  {
    "slug": "30-june-stadium",
    "name": "30 June Stadium",
    "nameAr": "ستاد 30 يونيو",
    "city": "Cairo",
    "governorate": "Cairo",
    "capacity": 30000,
    "opened": 2009,
    "clubs": [
      "Pyramids"
    ],
    "lat": 30.0199,
    "lon": 31.3737,
    "approx": false,
    "note": "The Air Defense Stadium in New Cairo, home of Pyramids FC and a frequent neutral venue for finals.",
    "photo": {
      "src": "/img/30-june-stadium.jpg",
      "credit": "Crosskimo at English Wikipedia",
      "license": "Public domain",
      "page": "https://commons.wikimedia.org/wiki/File:30_June_Stadium_Cairo.jpg"
    }
  },
  {
    "slug": "al-salam-stadium",
    "name": "Al Salam Stadium",
    "nameAr": "ستاد السلام",
    "city": "Cairo",
    "governorate": "Cairo",
    "capacity": 30000,
    "opened": 2009,
    "clubs": [
      "El Entag El Harby"
    ],
    "lat": 30.1745,
    "lon": 31.435,
    "approx": false,
    "note": "A 30,000-seat ground in Al Salam City, east Cairo, long the home of El Entag El Harby.",
    "photo": null
  },
  {
    "slug": "beni-ebeid-stadium",
    "name": "Beni Ebeid Stadium",
    "nameAr": "ستاد بني عبيد",
    "city": "Beni Ebeid",
    "governorate": "Dakahlia",
    "capacity": 30000,
    "opened": 1990,
    "clubs": [],
    "lat": 31.014861,
    "lon": 31.655361,
    "approx": false,
    "note": "One of the Delta's biggest grounds, a 30,000-seat venue in Dakahlia.",
    "photo": null
  },
  {
    "slug": "ghazl-el-mahalla-stadium",
    "name": "Ghazl El Mahalla Stadium",
    "nameAr": "ستاد غزل المحلة",
    "city": "El Mahalla El Kubra",
    "governorate": "Gharbia",
    "capacity": 29000,
    "opened": 1947,
    "clubs": [
      "Ghazl El Mahalla",
      "Baladeyet El Mahalla"
    ],
    "lat": 30.96055556,
    "lon": 31.17277778,
    "approx": false,
    "note": "The cotton-town ground in El Mahalla El Kubra, one of the loudest old venues in the Egyptian league.",
    "photo": null
  },
  {
    "slug": "cairo-military-academy-stadium",
    "name": "Cairo Military Academy Stadium",
    "nameAr": "ستاد الكلية الحربية",
    "city": "Cairo",
    "governorate": "Cairo",
    "capacity": 28500,
    "opened": 1989,
    "clubs": [],
    "lat": 30.111095,
    "lon": 31.367565,
    "approx": false,
    "note": "A 28,500-seat ground in Heliopolis used for cup finals and neutral fixtures.",
    "photo": {
      "src": "/img/cairo-military-academy-stadium.jpg",
      "credit": "Crosskimo",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Cairo_military_academy_stadium_2022.jpg"
    }
  },
  {
    "slug": "suez-stadium",
    "name": "Suez Stadium",
    "nameAr": "ستاد السويس",
    "city": "Suez",
    "governorate": "Suez",
    "capacity": 27000,
    "opened": 1990,
    "clubs": [
      "Suez Cement",
      "Petrojet"
    ],
    "lat": 29.9575,
    "lon": 32.5425,
    "approx": false,
    "note": "A 27,000-seat ground in Suez, home to the city's league clubs.",
    "photo": {
      "src": "/img/suez-stadium.jpg",
      "credit": "Crosskimo at English Wikipedia",
      "license": "Public domain",
      "page": "https://commons.wikimedia.org/wiki/File:Suez_Stadium.jpg"
    }
  },
  {
    "slug": "el-sekka-el-hadid-stadium",
    "name": "El Sekka El Hadid Stadium",
    "nameAr": "ستاد السكة الحديد",
    "city": "Cairo",
    "governorate": "Cairo",
    "capacity": 25000,
    "opened": 1913,
    "clubs": [
      "El Sekka El Hadid"
    ],
    "lat": 30.055634,
    "lon": 31.304265,
    "approx": false,
    "note": "The railway club's ground, one of the oldest football sites in Cairo.",
    "photo": null
  },
  {
    "slug": "petro-sport-stadium",
    "name": "Petro Sport Stadium",
    "nameAr": "ستاد بتروسبورت",
    "city": "New Cairo",
    "governorate": "Cairo",
    "capacity": 25000,
    "opened": 2006,
    "clubs": [
      "ENPPI"
    ],
    "lat": 30.027,
    "lon": 31.446,
    "approx": false,
    "note": "ENPPI's 25,000-seat ground in New Cairo, a regular venue for league and cup games.",
    "photo": {
      "src": "/img/petro-sport-stadium.jpg",
      "credit": "Crosskimo at English Wikipedia",
      "license": "Public domain",
      "page": "https://commons.wikimedia.org/wiki/File:Petro_Sport_Stadium_Cairo_2018.jpg"
    }
  },
  {
    "slug": "ismailia-stadium",
    "name": "Ismailia Stadium",
    "nameAr": "ستاد الإسماعيلية",
    "city": "Ismailia",
    "governorate": "Ismailia",
    "capacity": 23525,
    "opened": 1934,
    "clubs": [
      "Ismaily"
    ],
    "lat": 30.60111,
    "lon": 32.27361,
    "approx": false,
    "note": "Home of Ismaily since the 1930s, where the Dervishes' support fills the canal-side stands.",
    "photo": {
      "src": "/img/ismailia-stadium.jpg",
      "credit": "Jefferestiw",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Ismailia_Stadium.jpg"
    }
  },
  {
    "slug": "haras-el-hodoud-stadium",
    "name": "Haras El Hodoud Stadium",
    "nameAr": "ستاد حرس الحدود",
    "city": "Alexandria",
    "governorate": "Alexandria",
    "capacity": 22000,
    "opened": null,
    "clubs": [
      "Haras El Hodoud"
    ],
    "lat": 31.150936,
    "lon": 29.848453,
    "approx": false,
    "note": "The border guard club's ground in Alexandria, a 22,000-seat venue in the city's east.",
    "photo": {
      "src": "/img/haras-el-hodoud-stadium.jpg",
      "credit": "User:Crosskimo",
      "license": "Public domain",
      "page": "https://commons.wikimedia.org/wiki/File:Harras_El-Hedoud_Stadium.jpg"
    }
  },
  {
    "slug": "suez-canal-stadium",
    "name": "Suez Canal Stadium",
    "nameAr": "ستاد هيئة قناة السويس",
    "city": "Ismailia",
    "governorate": "Ismailia",
    "capacity": 22000,
    "opened": null,
    "clubs": [],
    "lat": 30.592667,
    "lon": 32.292528,
    "approx": false,
    "note": "The Suez Canal Authority's ground in Ismailia, rebuilt into a modern 22,000-seat venue.",
    "photo": {
      "src": "/img/suez-canal-stadium.png",
      "credit": "Ten Tv youtube channel",
      "license": "CC BY 3.0",
      "page": "https://commons.wikimedia.org/wiki/File:Suez_Canal_Stadium.png"
    }
  },
  {
    "slug": "helmy-zamora-stadium",
    "name": "Helmy Zamora Stadium",
    "nameAr": "ستاد حلمي زامورا",
    "city": "Giza",
    "governorate": "Giza",
    "capacity": 20000,
    "opened": null,
    "clubs": [
      "Zamalek"
    ],
    "lat": 30.058611,
    "lon": 31.203333,
    "approx": false,
    "note": "Zamalek's ground in Giza, named after the club's legendary goalkeeper Helmy Zamora.",
    "photo": {
      "src": "/img/helmy-zamora-stadium.jpg",
      "credit": "Ahmad Said at English Wikipedia",
      "license": "CC BY-SA 3.0",
      "page": "https://commons.wikimedia.org/wiki/File:Zamalek_Stadium.jpg"
    }
  },
  {
    "slug": "fayoum-stadium",
    "name": "Fayoum Stadium",
    "nameAr": "ستاد الفيوم",
    "city": "Fayoum",
    "governorate": "Fayoum",
    "capacity": 20000,
    "opened": null,
    "clubs": [
      "Misr Lel Makkasa"
    ],
    "lat": 29.318538,
    "lon": 30.8402435,
    "approx": false,
    "note": "A 20,000-seat ground in the Fayoum oasis, south-west of Cairo.",
    "photo": null
  },
  {
    "slug": "sohag-stadium",
    "name": "Sohag Stadium",
    "nameAr": "ستاد سوهاج",
    "city": "Sohag",
    "governorate": "Sohag",
    "capacity": 20000,
    "opened": 1930,
    "clubs": [
      "Sohag SC"
    ],
    "lat": 26.5577496,
    "lon": 31.7092708,
    "approx": false,
    "note": "A city-centre ground in Sohag dating from 1930, in the heart of Upper Egypt.",
    "photo": {
      "src": "/img/sohag-stadium.jpg",
      "credit": "aralg",
      "license": "CC BY-SA 3.0",
      "page": "https://commons.wikimedia.org/wiki/File:Sohag_stadium.jpg"
    }
  },
  {
    "slug": "qena-stadium",
    "name": "Qena Stadium",
    "nameAr": "ستاد قنا",
    "city": "Qena",
    "governorate": "Qena",
    "capacity": 20000,
    "opened": null,
    "clubs": [
      "Qena SC"
    ],
    "lat": 26.1551,
    "lon": 32.716,
    "approx": true,
    "note": "A 20,000-seat ground in Qena on the Nile, home of Qena SC.",
    "photo": {
      "src": "/img/qena-stadium.jpg",
      "credit": "Amr F.Nagy",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Qena_Stadium_2025.jpg"
    }
  },
  {
    "slug": "zagazig-stadium",
    "name": "Zagazig Stadium",
    "nameAr": "ستاد الزقازيق",
    "city": "Zagazig",
    "governorate": "Sharqia",
    "capacity": 20000,
    "opened": 1950,
    "clubs": [
      "El Sharkia"
    ],
    "lat": 30.591667,
    "lon": 31.476944,
    "approx": false,
    "note": "El Sharkia's ground in Zagazig, a 20,000-seat venue in the eastern Delta.",
    "photo": {
      "src": "/img/zagazig-stadium.jpg",
      "credit": "Original uploader was Miklog at en.wikipedia",
      "license": "Public domain",
      "page": "https://commons.wikimedia.org/wiki/File:Egypt_Zagazig_Stadium_Nov-2006.jpg"
    }
  },
  {
    "slug": "al-masry-club-stadium",
    "name": "Al Masry Club Stadium",
    "nameAr": "ستاد النادي المصري",
    "city": "Port Said",
    "governorate": "Port Said",
    "capacity": 18000,
    "opened": 1955,
    "clubs": [
      "Al Masry"
    ],
    "lat": 31.27111,
    "lon": 32.29139,
    "approx": false,
    "note": "Port Said's cauldron, the 18,000-seat home of Al Masry right by the Suez Canal.",
    "photo": {
      "src": "/img/al-masry-club-stadium.jpg",
      "credit": "ILevi53",
      "license": "CC BY-SA 4.0",
      "page": "https://commons.wikimedia.org/wiki/File:%D8%B3%D8%AA%D8%A7%D8%AF_%D8%A7%D9%84%D9%86%D8%A7%D8%AF%D9%8A_%D8%A7%D9%84%D9%85%D8%B5%D8%B1%D9%8A.jpg"
    }
  },
  {
    "slug": "el-mansoura-stadium",
    "name": "El Mansoura Stadium",
    "nameAr": "ستاد المنصورة",
    "city": "El Mansoura",
    "governorate": "Dakahlia",
    "capacity": 18000,
    "opened": 1962,
    "clubs": [
      "El Mansoura SC"
    ],
    "lat": 31.0375,
    "lon": 31.35722,
    "approx": false,
    "note": "An 18,000-seat ground in the Delta's university city.",
    "photo": null
  },
  {
    "slug": "aluminium-stadium",
    "name": "Aluminium Stadium",
    "nameAr": "ستاد الألومنيوم",
    "city": "Nag Hammadi",
    "governorate": "Qena",
    "capacity": 16000,
    "opened": null,
    "clubs": [
      "Al Aluminium"
    ],
    "lat": 26.007901,
    "lon": 32.316623,
    "approx": false,
    "note": "Nag Hammadi's 16,000-seat ground, home of Al Aluminium, in Upper Egypt.",
    "photo": {
      "src": "/img/aluminium-stadium.jpg",
      "credit": "Mohamedelbadawy88",
      "license": "CC BY-SA 3.0",
      "page": "https://commons.wikimedia.org/wiki/File:Aluminium_Stadium.jpg"
    }
  },
  {
    "slug": "izz-al-din-yacoub-stadium",
    "name": "Izz al-Din Yacoub Stadium",
    "nameAr": "ملعب عز الدين يعقوب",
    "city": "Alexandria",
    "governorate": "Alexandria",
    "capacity": 15000,
    "opened": null,
    "clubs": [
      "Olympic Club"
    ],
    "lat": 31.1994573,
    "lon": 29.9173015,
    "approx": false,
    "note": "A 15,000-seat ground in Alexandria's Shatby district, home of Olympic Club.",
    "photo": null
  },
  {
    "slug": "alexandria-stadium",
    "name": "Alexandria Stadium",
    "nameAr": "ستاد الإسكندرية",
    "city": "Alexandria",
    "governorate": "Alexandria",
    "capacity": 13660,
    "opened": 1929,
    "clubs": [
      "Al Ittihad Alexandria",
      "Smouha"
    ],
    "lat": 31.197096,
    "lon": 29.913239,
    "approx": false,
    "note": "One of Egypt's oldest major grounds, opened in 1929 and still in use in the heart of Alexandria.",
    "photo": {
      "src": "/img/alexandria-stadium.jpg",
      "credit": "Wikimedia Commons contributor",
      "license": "CC BY-SA 2.5",
      "page": "https://commons.wikimedia.org/wiki/File:GD-EG-Alex-Stade002.JPG"
    }
  },
  {
    "slug": "asyut-university-stadium",
    "name": "Asyut University Stadium",
    "nameAr": "ستاد جامعة أسيوط",
    "city": "Asyut",
    "governorate": "Asyut",
    "capacity": 12000,
    "opened": null,
    "clubs": [
      "Asyut Petroleum"
    ],
    "lat": 27.1892849,
    "lon": 31.1763001,
    "approx": false,
    "note": "A 12,000-seat ground on the university campus in Asyut.",
    "photo": null
  },
  {
    "slug": "aswan-stadium",
    "name": "Aswan Stadium",
    "nameAr": "ستاد أسوان",
    "city": "Aswan",
    "governorate": "Aswan",
    "capacity": 11000,
    "opened": 1962,
    "clubs": [
      "Aswan SC"
    ],
    "lat": 24.06616667,
    "lon": 32.88447222,
    "approx": false,
    "note": "Egypt's southernmost big ground, an 11,000-seat venue in Aswan.",
    "photo": {
      "src": "/img/aswan-stadium.jpg",
      "credit": "Warren LeMay from Cullowhee, NC, United States",
      "license": "CC0",
      "page": "https://commons.wikimedia.org/wiki/File:Aswan_Stadium,_Aswan,_AG,_EGY_(48026770061).jpg"
    }
  },
  {
    "slug": "beni-suef-stadium",
    "name": "Beni Suef Stadium",
    "nameAr": "ستاد بني سويف",
    "city": "Beni Suef",
    "governorate": "Beni Suef",
    "capacity": 10000,
    "opened": null,
    "clubs": [
      "Telephonat Beni Suef"
    ],
    "lat": 29.06166667,
    "lon": 31.0975,
    "approx": false,
    "note": "A 10,000-seat ground in Beni Suef, south of Cairo on the Nile.",
    "photo": null
  },
  {
    "slug": "desouk-stadium",
    "name": "Desouk Stadium",
    "nameAr": "ستاد دسوق",
    "city": "Desouk",
    "governorate": "Kafr El Sheikh",
    "capacity": 10000,
    "opened": 1976,
    "clubs": [
      "Desouk SC"
    ],
    "lat": 31.1431159,
    "lon": 30.6527817,
    "approx": false,
    "note": "A 10,000-seat ground in Desouk, in the northern Delta.",
    "photo": {
      "src": "/img/desouk-stadium.jpg",
      "credit": "Faris knight",
      "license": "CC0",
      "page": "https://commons.wikimedia.org/wiki/File:Desouk_Stadium.JPG"
    }
  },
  {
    "slug": "khaled-bichara-stadium",
    "name": "Khaled Bichara Stadium",
    "nameAr": "ستاد خالد بشارة",
    "city": "El Gouna",
    "governorate": "Red Sea",
    "capacity": 10000,
    "opened": 2009,
    "clubs": [
      "El Gouna FC"
    ],
    "lat": 27.36022,
    "lon": 33.65992,
    "approx": false,
    "note": "El Gouna's ground on the Red Sea coast, formerly known as El Gouna Stadium.",
    "photo": null
  },
  {
    "slug": "arba-een-sporting-stadium",
    "name": "Arba'een Sporting Stadium",
    "nameAr": "ستاد الأربعين",
    "city": "Asyut",
    "governorate": "Asyut",
    "capacity": 10000,
    "opened": null,
    "clubs": [],
    "lat": 27.1809,
    "lon": 31.1837,
    "approx": true,
    "note": "A 10,000-seat ground in Asyut, used for league football in Upper Egypt.",
    "photo": null
  },
  {
    "slug": "mokhtar-el-tetsh-stadium",
    "name": "Mokhtar El Tetsh Stadium",
    "nameAr": "ستاد مختار التتش",
    "city": "Cairo",
    "governorate": "Cairo",
    "capacity": 3000,
    "opened": 1917,
    "clubs": [
      "Al Ahly"
    ],
    "lat": 30.04527778,
    "lon": 31.22333333,
    "approx": false,
    "note": "Al Ahly's historic ground in Cairo, opened in 1917 and now the club's training base.",
    "photo": {
      "src": "/img/mokhtar-el-tetsh-stadium.jpg",
      "credit": "Wikimedia Commons contributor",
      "license": "Public domain",
      "page": "https://commons.wikimedia.org/wiki/File:Mokhtar_El_tetsh_stadium.jpg"
    }
  }
];

export default STADIUMS;
export const SLUGS = STADIUMS.map(s => s.slug);
export const TOTAL = STADIUMS.length;
export const GOVERNORATES = [...new Set(STADIUMS.map(s => s.governorate))].sort();
export function bySlug(slug) { return STADIUMS.find(s => s.slug === slug); }
export const TOTAL_CAPACITY = STADIUMS.reduce((a, s) => a + s.capacity, 0);
