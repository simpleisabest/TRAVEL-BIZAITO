/** 사진 출처 — public/blog-images/credits.json 에서 생성. 위키미디어 공용(CC0·퍼블릭 도메인)만. */
export type PhotoCredit = { file: string; title: string; page: string | null; license: string };
export type PhotoCreditGroup = { key: string; items: PhotoCredit[] };

export const credits: PhotoCreditGroup[] = [
  {
    key: "kr",
    items: [
      { file: "kr-1.jpg", title: "Gyeongbok Palace Lake.jpg", page: "https://commons.wikimedia.org/wiki/File:Gyeongbok_Palace_Lake.jpg", license: "CC0" },
      { file: "kr-2.jpg", title: "Han River Seoul skyline Pixabay 1214950.jpg", page: "https://commons.wikimedia.org/wiki/File:Han_River_Seoul_skyline_Pixabay_1214950.jpg", license: "CC0" },
    ],
  },
  {
    key: "jp",
    items: [
      { file: "jp-1.jpg", title: "Kiyomizu-dera Temple. Kyoto. (41676364114).jpg", page: "https://commons.wikimedia.org/wiki/File:Kiyomizu-dera_Temple._Kyoto._(41676364114).jpg", license: "Public domain" },
      { file: "jp-2.jpg", title: "Fuji Kawaguchi 357.JPG", page: "https://commons.wikimedia.org/wiki/File:Fuji_Kawaguchi_357.JPG", license: "CC0" },
    ],
  },
  {
    key: "vn",
    items: [
      { file: "vn-1.jpg", title: "LANTERNS OF HOI AN 02.jpg", page: "https://commons.wikimedia.org/wiki/File:LANTERNS_OF_HOI_AN_02.jpg", license: "CC0" },
      { file: "vn-2.jpg", title: "Hoi An - HoiAn1451.jpg", page: "https://commons.wikimedia.org/wiki/File:Hoi_An_-_HoiAn1451.jpg", license: "CC0" },
    ],
  },
  {
    key: "th",
    items: [
      { file: "th-1.jpg", title: "Temple Wat Arun 7.jpg", page: "https://commons.wikimedia.org/wiki/File:Temple_Wat_Arun_7.jpg", license: "CC0" },
      { file: "th-2.jpg", title: "Grand Palace Bangkok (Unsplash).jpg", page: "https://commons.wikimedia.org/wiki/File:Grand_Palace_Bangkok_(Unsplash).jpg", license: "CC0" },
    ],
  },
  {
    key: "tw",
    items: [
      { file: "tw-1.jpg", title: "101 Tower (Taipei), 2005.jpg", page: "https://commons.wikimedia.org/wiki/File:101_Tower_(Taipei),_2005.jpg", license: "Public domain" },
      { file: "tw-2.jpg", title: "Jiufen skyline.png", page: "https://commons.wikimedia.org/wiki/File:Jiufen_skyline.png", license: "CC0" },
    ],
  },
  {
    key: "sg",
    items: [
      { file: "sg-1.jpg", title: "Marina Bay Sands at night in 2023.jpg", page: "https://commons.wikimedia.org/wiki/File:Marina_Bay_Sands_at_night_in_2023.jpg", license: "CC0" },
      { file: "sg-2.jpg", title: "Supertree Grove, Gardens by the Bay, Singapore1.jpg", page: "https://commons.wikimedia.org/wiki/File:Supertree_Grove,_Gardens_by_the_Bay,_Singapore1.jpg", license: "CC0" },
    ],
  },
  {
    key: "us",
    items: [
      { file: "us-1.jpg", title: "Manhattan Skyline from Weehawken 078.jpg", page: "https://commons.wikimedia.org/wiki/File:Manhattan_Skyline_from_Weehawken_078.jpg", license: "CC0" },
      { file: "us-2.jpg", title: "Grand Canyon South Rim at Sunset.jpg", page: "https://commons.wikimedia.org/wiki/File:Grand_Canyon_South_Rim_at_Sunset.jpg", license: "CC0" },
    ],
  },
  {
    key: "au",
    items: [
      { file: "au-1.jpg", title: "Sydney Opera House in 2011.jpg", page: "https://commons.wikimedia.org/wiki/File:Sydney_Opera_House_in_2011.jpg", license: "Public domain" },
      { file: "au-2.jpg", title: "Uluṟu (Ayers Rock), Sunset.jpg", page: "https://commons.wikimedia.org/wiki/File:Ulu%E1%B9%9Fu_(Ayers_Rock),_Sunset.jpg", license: "CC0" },
    ],
  },
  {
    key: "fr",
    items: [
      { file: "fr-1.jpg", title: "Tour Eiffel seen from Trocadero.JPG", page: "https://commons.wikimedia.org/wiki/File:Tour_Eiffel_seen_from_Trocadero.JPG", license: "CC0" },
      { file: "fr-2.jpg", title: "April 2008 Montmartre 2.jpg", page: "https://commons.wikimedia.org/wiki/File:April_2008_Montmartre_2.jpg", license: "CC0" },
    ],
  },
  {
    key: "it",
    items: [
      { file: "it-1.jpg", title: "Colosseum of Rome and Roman forum.jpg", page: "https://commons.wikimedia.org/wiki/File:Colosseum_of_Rome_and_Roman_forum.jpg", license: "CC0" },
      { file: "it-2.jpg", title: "The Grand Canal, Venice 2016.jpg", page: "https://commons.wikimedia.org/wiki/File:The_Grand_Canal,_Venice_2016.jpg", license: "CC0" },
    ],
  },
  {
    key: "es",
    items: [
      { file: "es-1.jpg", title: "Plaza de España, Sevilla SP(1).jpg", page: "https://commons.wikimedia.org/wiki/File:Plaza_de_Espa%C3%B1a,_Sevilla_SP(1).jpg", license: "CC0" },
      { file: "es-2.jpg", title: "Sagrada Familia 0108.JPG", page: "https://commons.wikimedia.org/wiki/File:Sagrada_Familia_0108.JPG", license: "Public domain" },
    ],
  },
  {
    key: "blog-winter",
    items: [
      { file: "blog-winter-1.jpg", title: "Sapporo Snow Festival 2025 (8846078).jpg", page: "https://commons.wikimedia.org/wiki/File:Sapporo_Snow_Festival_2025_(8846078).jpg", license: "Public domain" },
      { file: "blog-winter-2.jpg", title: "雪の法師温泉.jpg", page: "https://commons.wikimedia.org/wiki/File:%E9%9B%AA%E3%81%AE%E6%B3%95%E5%B8%AB%E6%B8%A9%E6%B3%89.jpg", license: "Public domain" },
      { file: "blog-winter-3.jpg", title: "Winter at Monte Biaena (Unsplash).jpg", page: "https://commons.wikimedia.org/wiki/File:Winter_at_Monte_Biaena_(Unsplash).jpg", license: "CC0" },
      { file: "blog-winter-4.jpg", title: "Ginzan onsen 2004.jpg", page: "https://commons.wikimedia.org/wiki/File:Ginzan_onsen_2004.jpg", license: "Public domain" },
    ],
  },
  {
    key: "blog-japan-budget",
    items: [
      { file: "blog-japan-budget-1.jpg", title: "Tokyo Station, 千代田区, Japan (Unsplash).jpg", page: "https://commons.wikimedia.org/wiki/File:Tokyo_Station,_%E5%8D%83%E4%BB%A3%E7%94%B0%E5%8C%BA,_Japan_(Unsplash).jpg", license: "CC0" },
      { file: "blog-japan-budget-2.jpg", title: "2015-01-17 Skyline in Tokyo.jpg", page: "https://commons.wikimedia.org/wiki/File:2015-01-17_Skyline_in_Tokyo.jpg", license: "CC0" },
      { file: "blog-japan-budget-3.jpg", title: "Sashimi at the Tsukiji Markets - Tokyo Japan (Unsplash).jpg", page: "https://commons.wikimedia.org/wiki/File:Sashimi_at_the_Tsukiji_Markets_-_Tokyo_Japan_(Unsplash).jpg", license: "CC0" },
    ],
  },
  {
    key: "blog-codes",
    items: [
      { file: "blog-codes-1.jpg", title: "Airport in the evening (Unsplash).jpg", page: "https://commons.wikimedia.org/wiki/File:Airport_in_the_evening_(Unsplash).jpg", license: "CC0" },
      { file: "blog-codes-2.jpg", title: "Arrivals and departures (Unsplash).jpg", page: "https://commons.wikimedia.org/wiki/File:Arrivals_and_departures_(Unsplash).jpg", license: "CC0" },
      { file: "blog-codes-3.jpg", title: "Room at the Inn (Unsplash).jpg", page: "https://commons.wikimedia.org/wiki/File:Room_at_the_Inn_(Unsplash).jpg", license: "CC0" },
      { file: "blog-codes-4.jpg", title: "Travel to Tokyo (Unsplash).jpg", page: "https://commons.wikimedia.org/wiki/File:Travel_to_Tokyo_(Unsplash).jpg", license: "CC0" },
    ],
  },
  {
    key: "blog-camping",
    items: [
      { file: "blog-camping-1.jpg", title: "Green tent on a snow covered mountain (Unsplash).jpg", page: "https://commons.wikimedia.org/wiki/File:Green_tent_on_a_snow_covered_mountain_(Unsplash).jpg", license: "CC0" },
      { file: "blog-camping-2.jpg", title: "A tent in the snow at Stevens Pass (Unsplash).jpg", page: "https://commons.wikimedia.org/wiki/File:A_tent_in_the_snow_at_Stevens_Pass_(Unsplash).jpg", license: "CC0" },
      { file: "blog-camping-3.jpg", title: "Winter backcountry camping tent snow NPS Photo (22982845151).jpg", page: "https://commons.wikimedia.org/wiki/File:Winter_backcountry_camping_tent_snow_NPS_Photo_(22982845151).jpg", license: "Public domain" },
      { file: "blog-camping-4.jpg", title: "Backpackers following a dirt trail (Unsplash).jpg", page: "https://commons.wikimedia.org/wiki/File:Backpackers_following_a_dirt_trail_(Unsplash).jpg", license: "CC0" },
    ],
  },
  {
    key: "blog-festival",
    items: [
      { file: "blog-festival-1.jpg", title: "Paper lantern festival.jpg", page: "https://commons.wikimedia.org/wiki/File:Paper_lantern_festival.jpg", license: "CC0" },
      { file: "blog-festival-2.jpg", title: "Line of lanterns (Unsplash).jpg", page: "https://commons.wikimedia.org/wiki/File:Line_of_lanterns_(Unsplash).jpg", license: "CC0" },
      { file: "blog-festival-3.jpg", title: "Fireworks over water (Unsplash).jpg", page: "https://commons.wikimedia.org/wiki/File:Fireworks_over_water_(Unsplash).jpg", license: "CC0" },
      { file: "blog-festival-4.jpg", title: "Fireworks and dark clouds (Unsplash).jpg", page: "https://commons.wikimedia.org/wiki/File:Fireworks_and_dark_clouds_(Unsplash).jpg", license: "CC0" },
    ],
  },
  {
    key: "blog-prep",
    items: [
      { file: "blog-prep-1.jpg", title: "Passport documents desk (Unsplash).jpg", page: "https://commons.wikimedia.org/wiki/File:Passport_documents_desk_(Unsplash).jpg", license: "CC0" },
      { file: "blog-prep-2.jpg", title: "Planning a trip over coffee (Unsplash).jpg", page: "https://commons.wikimedia.org/wiki/File:Planning_a_trip_over_coffee_(Unsplash).jpg", license: "CC0" },
      { file: "blog-prep-3.jpg", title: "Packing for a business trip (Unsplash).jpg", page: "https://commons.wikimedia.org/wiki/File:Packing_for_a_business_trip_(Unsplash).jpg", license: "CC0" },
    ],
  },
];
