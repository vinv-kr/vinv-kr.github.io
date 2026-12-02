const wines = [
  {
    "id": 1193,
    "ko": "엘레마흐 호비옹, 브이비 02",
    "en": "Elemart Robion, VB 02 Extra Brut",
    "image": "wine-1193.png",
    "url": "https://www.vinv.kr/28?idx=1193",
    "maker": "Elemart Robion 엘레마흐 호비옹",
    "region": "Champagne, France",
    "grape": "90% Pinot Meunier · 10% Pinot Noir",
    "notes": [
      "Champagne · Extra Brut",
      "Lhery 및 Courtagnon, Ardre Valley",
      "포도나무 수령 35년 · 도사주 3 g/L",
      "2015년과 2016년 빈티지 블렌드 · 2020년 8월 데고르주망"
    ]
  },
  {
    "id": 1216,
    "ko": "루이 테할, 이나흐 펫낫 2019",
    "en": "Louis Terral, Einar Pet Nat",
    "image": "wine-1216.png",
    "url": "https://www.vinv.kr/26?idx=1216",
    "maker": "Louis Terral 루이 테할",
    "region": "Bugey, France",
    "grape": "Chardonnay",
    "notes": [
      "Pétillant Naturel · 2019",
      "해발 500m 고지대의 35년 수령 샤도네이를 직접 압착한 후 배럴에서 30개월",
      "숙성. 열대 과실과 흰 꽃, 말린 과실 풍미에 미세한 기포와 은은한 잔당감."
    ],
    "vintage": 2019
  },
  {
    "id": 1230,
    "ko": "프랑수아 블랑샤흐, 플랍 플랍 후즈 2021",
    "en": "Francois Blanchard, Flap Flap Rouge",
    "image": "wine-1230.png",
    "url": "https://www.vinv.kr/?idx=1230",
    "maker": "Francois Blanchard 프랑수아 블랑샤흐",
    "region": "Loire, France",
    "grape": "Cabernet Franc"
  },
  {
    "id": 1229,
    "ko": "프랑수아 블랑샤흐, 페홍토닉 2021",
    "en": "Francois Blanchard, Perrontonic",
    "image": "wine-1229.png",
    "url": "https://www.vinv.kr/?idx=1229",
    "maker": "Francois Blanchard 프랑수아 블랑샤흐",
    "region": "Loire, France",
    "grape": "Cabernet Franc"
  },
  {
    "id": 1228,
    "ko": "티네사, 오뇨스트로 비앙코 2020",
    "en": "Tinessa, Ognostro Bianco",
    "image": "wine-1228.png",
    "url": "https://www.vinv.kr/?idx=1228",
    "maker": "Tinessa 티네사",
    "region": "Campania, Italy",
    "grape": "Fiano"
  },
  {
    "id": 1227,
    "ko": "레 코스테, 로쏘 데 코치오 2020",
    "en": "Le Coste, Rosso de Coccio",
    "image": "wine-1227.png",
    "url": "https://www.vinv.kr/?idx=1227",
    "maker": "Le Coste 레 코스테",
    "region": "Lazio, Italy",
    "grape": "Sangiovese, Ciliegiolo, Merlot, Barbera"
  },
  {
    "id": 1226,
    "ko": "파트릭 부쥐, 륄리 2020",
    "en": "Patrick Bouju, Rouge Lulu",
    "image": "wine-1226.png",
    "url": "https://www.vinv.kr/?idx=1226",
    "maker": "Patrick Bouju 파트릭 부쥐",
    "region": "Auvergne, France",
    "grape": "Gamay"
  },
  {
    "id": 1225,
    "ko": "레 코스테, 비앙코 알 2018",
    "en": "Le Coste, Bianco R",
    "image": "wine-1225.png",
    "url": "https://www.vinv.kr/?idx=1225",
    "maker": "Le Coste 레 코스테",
    "region": "Lazio, Italy",
    "grape": "Procanico"
  },
  {
    "id": 1224,
    "ko": "구트오가우, 에드문드 2018",
    "en": "Gut Oggau, Edmund",
    "image": "wine-1224.png",
    "url": "https://www.vinv.kr/?idx=1224",
    "maker": "Gut Oggau 구트오가우",
    "region": "Burgenland, Austria",
    "grape": "Field Blend"
  },
  {
    "id": 1223,
    "ko": "라디콘, 리볼라 2017 (1000ml)",
    "en": "Radikon, Ribolla",
    "image": "wine-1223.png",
    "url": "https://www.vinv.kr/?idx=1223",
    "maker": "Radikon 라디콘",
    "region": "Friuli-Venezia Giulia, Italy",
    "grape": "Ribolla Gialla"
  },
  {
    "id": 1222,
    "ko": "얀 뒤리유, 자노 2020",
    "en": "Yann Durieux, Jeannot",
    "image": "wine-1222.png",
    "url": "https://www.vinv.kr/?idx=1222",
    "maker": "Yann Durieux 얀 뒤리유",
    "region": "Bourgogne, France",
    "grape": "Pinot Noir"
  },
  {
    "id": 1221,
    "ko": "라 소르가, 에스엠 2021",
    "en": "La Sorga, SM",
    "image": "wine-1221.png",
    "url": "https://www.vinv.kr/?idx=1221",
    "maker": "La Sorga 라 소르가",
    "region": "Languedoc, France",
    "grape": "Sauvignon, Marsanne"
  },
  {
    "id": 1220,
    "ko": "루이 테할, 일드갸흐드 2021",
    "en": "Louis Terral, Hildegarde",
    "image": "wine-1220.png",
    "url": "https://www.vinv.kr/?idx=1220",
    "maker": "Louis Terral 루이 테할",
    "region": "Bugey, France",
    "grape": "Gamay"
  },
  {
    "id": 1219,
    "ko": "루이 테할, 뤼시 2019",
    "en": "Louis Terral,  Lucie",
    "image": "wine-1219.png",
    "url": "https://www.vinv.kr/?idx=1219",
    "maker": "Louis Terral 루이 테할",
    "region": "Bugey, France",
    "grape": "Gamay",
    "notes": [
      "해발 400m 자리한 50년 수령의 올드바인 가메를 20일간 Whole Cluster 태로 침용하며 매일 한 차례 펌핑 오버를 진행한 후, 오크 배럴에서 12개월간 숙성.",
      "짙은 검붉은 과실 풍미와 허브, 스파이스. 단단한 구조감과 부드러운 질감."
    ],
    "vintage": 2019
  },
  {
    "id": 1094,
    "ko": "도멘 드 라 뚜레즈, 크레망 뒤 쥐라 2019",
    "en": "Domaine de laTouraize, Cremant du Jura",
    "image": "wine-1094.png",
    "url": "https://www.vinv.kr/26?idx=1094",
    "maker": "﻿Domaine de la Touraize 도멘 드 라 뚜레즈",
    "region": "Jura, France",
    "grape": "Chardonnay"
  },
  {
    "id": 1029,
    "ko": "기욤 오베흐누아, 크레망 뒤 쥐라 로제 2018",
    "en": "Guillaume Overnoy, Cremant du Jura Rose",
    "image": "wine-1029.png",
    "url": "https://www.vinv.kr/26?idx=1029",
    "maker": "Guillaume Overnoy 기욤 오베흐누아",
    "region": "Jura, France",
    "grape": "Chardonnay, Pinot Noir"
  },
  {
    "id": 1018,
    "ko": "마흔블랑슈, 핏뷜 2021",
    "en": "Marnes Blanches, Pitbulle",
    "image": "wine-1018.png",
    "url": "https://www.vinv.kr/26?idx=1018",
    "maker": "Marnes Blanches 마흔블랑슈",
    "region": "Jura, France",
    "grape": "Gamay (Beaujolais)"
  },
  {
    "id": 928,
    "ko": "르 마젤, 펫젤 후즈 2021",
    "en": "Le Mazel, Petzel Rouge",
    "image": "wine-928.png",
    "url": "https://www.vinv.kr/26?idx=928",
    "maker": "Le Mazel 르 마젤",
    "region": "Ardeche, France",
    "grape": "Cinsault"
  },
  {
    "id": 912,
    "ko": "레 까프히야드, 페팡 라 뷜 매그넘 2015",
    "en": "Les Capriades, Pepin La Bulle Magnum",
    "image": "wine-912.png",
    "url": "https://www.vinv.kr/26?idx=912",
    "maker": "Les Capriades 레 까프히야드",
    "region": "Loire, France",
    "grape": "Menu Pineau, Chenin Blanc"
  },
  {
    "id": 905,
    "ko": "마흔블랑슈, 크레망 뒤 쥐라 리저브 NV",
    "en": "Marnes Blanches, Cremant du Jura Reserve",
    "image": "wine-905.png",
    "url": "https://www.vinv.kr/26?idx=905",
    "maker": "Marnes Blanches 마흔블랑슈",
    "region": "Jura, France",
    "grape": "Chardonnay"
  },
  {
    "id": 904,
    "ko": "마흔블랑슈, 크레망 뒤 쥐라 NV",
    "en": "Marnes Blanches, Cremant du Jura",
    "image": "wine-904.png",
    "url": "https://www.vinv.kr/26?idx=904",
    "maker": "Marnes Blanches 마흔블랑슈",
    "region": "Jura, France",
    "grape": "Chardonnay"
  },
  {
    "id": 861,
    "ko": "나나방 에 시에, 버블리 2020",
    "en": "Nana Vins et Cie, Bubbly",
    "image": "wine-861.png",
    "url": "https://www.vinv.kr/26?idx=861",
    "maker": "Nana Vins et Cie 나나방 에 시에",
    "region": "Languedoc, France",
    "grape": "Cinsault"
  },
  {
    "id": 845,
    "ko": "나나방 에 시에, 쏘왓 2020",
    "en": "Nana Vins et Cie, So What",
    "image": "wine-845.png",
    "url": "https://www.vinv.kr/26?idx=845",
    "maker": "Nana Vins et Cie 나나방 에 시에",
    "region": "Languedoc, France",
    "grape": "Terret"
  },
  {
    "id": 833,
    "ko": "라 소르가, 자키 2021",
    "en": "La Sorga, Jackie",
    "image": "wine-833.png",
    "url": "https://www.vinv.kr/26?idx=833",
    "maker": "La Sorga 라 소르가",
    "region": "Languedoc, France",
    "grape": "Grenache Blanc, Chardonnay, Muscat d'Alexandria"
  },
  {
    "id": 821,
    "ko": "레발쉬스, 꺄데 뮤 꺄흐나발 블랑 2018",
    "en": "Les Valseuses, Cadê Meu Carnaval Blanc",
    "image": "wine-821.png",
    "url": "https://www.vinv.kr/26?idx=821",
    "maker": "Les Valseuses 레발쉬스",
    "region": "Jura, France",
    "grape": "Chardonnay (Bugey), Riesling (Alsace)"
  },
  {
    "id": 1215,
    "ko": "프항시스 불라흐, 블랑 드 블랑 2018",
    "en": "Francis Boulard, Blanc de Blancs Extra Brut",
    "image": "wine-1215.png",
    "url": "https://www.vinv.kr/28?idx=1215",
    "maker": "Francis Boulard 프항시스 불라흐",
    "region": "Champagne, France",
    "grape": "Chardonnay"
  },
  {
    "id": 1192,
    "ko": "엘레마흐 호비옹, 레 모네 2018",
    "en": "Elemart Robion, Les Monets Extra Brut",
    "image": "wine-1192.png",
    "url": "https://www.vinv.kr/28?idx=1192",
    "maker": "Elemart Robion 엘레마흐 호비옹",
    "region": "Champagne, France",
    "grape": "Pinot Meunier"
  },
  {
    "id": 1191,
    "ko": "엘레마흐 호비옹, 60/40 2017",
    "en": "Elemart Robion, 60/40 2017",
    "image": "wine-1191.png",
    "url": "https://www.vinv.kr/28?idx=1191",
    "maker": "Elemart Robion 엘레마흐 호비옹",
    "region": "Champagne, France",
    "grape": "60% Chardonnay 40% Pinot Meunier"
  },
  {
    "id": 1175,
    "ko": "엘레마흐 호비옹, 브이비 03 NV",
    "en": "Elemart Robion, VB 03 Extra Brut",
    "image": "wine-1175.png",
    "url": "https://www.vinv.kr/28?idx=1175",
    "maker": "Elemart Robion 엘레마흐 호비옹",
    "region": "Champagne, France",
    "grape": "Pinot Meunier 70%, Chardonnay 20%, Pinot Noir 10%"
  },
  {
    "id": 1144,
    "ko": "프항시스 불라흐, 뮈흐쥐예흐 NV",
    "en": "Francis Boulard, Murgier Brut Nature",
    "image": "wine-1144.png",
    "url": "https://www.vinv.kr/28?idx=1144",
    "maker": "Francis Boulard 프항시스 불라흐",
    "region": "Champagne, France",
    "grape": "Pinot Meunier 94%, Pinot Noir 6%"
  },
  {
    "id": 1026,
    "ko": "휘페흐 르후아, 포쓰 그렐리 2017",
    "en": "Ruppert Leroy, Fosse Grely Brut Nature",
    "image": "wine-1026.png",
    "url": "https://www.vinv.kr/28?idx=1026",
    "maker": "Ruppert Leroy 휘페흐 르후아",
    "region": "Champagne, France",
    "grape": "Chardonnay, Pinot Noir"
  },
  {
    "id": 1025,
    "ko": "휘페흐 르후아, 빠삐용 2017",
    "en": "Ruppert Leroy, Papillon Brut Nature",
    "image": "wine-1025.png",
    "url": "https://www.vinv.kr/28?idx=1025",
    "maker": "Ruppert Leroy 휘페흐 르후아",
    "region": "Champagne, France",
    "grape": "Pinot Noir"
  },
  {
    "id": 1024,
    "ko": "프항시스 불라흐, 페트해아 II NV",
    "en": "Francis Boulard, Petraea Brut Nature",
    "image": "wine-1024.png",
    "url": "https://www.vinv.kr/28?idx=1024",
    "maker": "Francis Boulard 프항시스 불라흐",
    "region": "Champagne, France",
    "grape": "Pinot Noir"
  },
  {
    "id": 941,
    "ko": "엘레마흐 호비옹, 레 모네 2016",
    "en": "Elemart Robion, Les Monets Extra Brut",
    "image": "wine-941.png",
    "url": "https://www.vinv.kr/28?idx=941",
    "maker": "Elemart Robion 엘레마흐 호비옹",
    "region": "Champagne, France",
    "grape": "Pinot Meunier"
  },
  {
    "id": 940,
    "ko": "엘레마흐 호비옹, 브이비 03 NV",
    "en": "Elemart Robion, VB 03 Brut Nature",
    "image": "wine-940.png",
    "url": "https://www.vinv.kr/28?idx=940",
    "maker": "Elemart Robion 엘레마흐 호비옹",
    "region": "Champagne, France",
    "grape": "Pinot Meunier 70%, Chardonnay 20%, Pinot Noir 10%"
  },
  {
    "id": 894,
    "ko": "프항시스 불라흐, 레 하쉐 2013",
    "en": "Francis Boulard, Les Rachais Brut Nature",
    "image": "wine-894.png",
    "url": "https://www.vinv.kr/28?idx=894",
    "maker": "Francis Boulard 프항시스 불라흐",
    "region": "Champagne, France",
    "grape": "Chardonnay"
  },
  {
    "id": "X-0229",
    "ko": "갱글링거, 실바너 2020",
    "en": "Ginglinger, Sylvaner",
    "image": "X-0229.png",
    "maker": "Ginglinger 갱글링거",
    "region": "France, Alsace",
    "grape": "Sylvaner",
    "vintage": 2020,
    "notes": [
      "석회질·사암 혼합 토양, 다이렉트 프레스, 1년간 푸드흐에서 리 숙성 후 출시",
      "풋사과와 배, 허브와 미네랄이 깔끔하게 마무리되는 와인"
    ]
  },
  {
    "id": "X-0355",
    "ko": "얀 뒤리유, 제쎄 (Gevrey Chambertin의 약자) 2019",
    "en": "Yann Durieux, GC",
    "image": "X-0355.png",
    "maker": "Yann Durieux 얀 뒤리유",
    "region": "France, Bourgogne",
    "grape": "Pinot Noir",
    "vintage": 2019,
    "notes": [
      "석회암 , 포도나무 수령은 50년",
      "비오디나믹으로 관리된 피노누아를 포도 송이째 양조"
    ]
  },
  {
    "id": "X-0519",
    "ko": "루이 테할, 베하 2020",
    "en": "Louis Terral, Vera",
    "image": "X-0519.png",
    "maker": "Louis Terral 루이 테할",
    "region": "France, Bugey",
    "grape": "Gamay",
    "vintage": 2020,
    "notes": [
      "해발 600m 자리한 포도밭에서 재배된 40~80년 수령의 갸메를 15~20일 동안",
      "세미 카보닉 마세하시옹을 진행하며, 오래된 배럴에서 12개월간 숙성.",
      "섬세한 산미와 부드러운 질감, 지역 특유의 짙은 검붉은 과실 풍미."
    ]
  },
  {
    "id": "X-0676",
    "ko": "부아 무아세, 항소뜨 2017",
    "en": "Bois Moisset, Rinsotte",
    "image": "X-0676.png",
    "maker": "Bois Moisset 부아 무아세",
    "region": "France, Gaillac",
    "grape": "Syrah, Braucol, Duras",
    "vintage": 2017,
    "notes": [
      "신선한 자두, 검붉은 체리 계열의 붉은과실향과 은은한 낙엽의 향과",
      "경쾌한 산미, 잘 정돈된 탄닌의 질감이 풍부하게 입안에 스며드는 와인"
    ]
  },
  {
    "id": "X-0689",
    "ko": "다르히보, 크로즈 에르미따쥬 블랑 2023",
    "en": "Dard & Ribo, Crozes-Hermitage Blanc",
    "image": "X-0689.png",
    "maker": "Dard & Ribo 다르히보",
    "region": "France, Rhone",
    "grape": "Roussane, Marsanne",
    "vintage": 2023,
    "notes": [
      "크로즈 에르미따쥬 화이트의 정석을 보여주는 기본 뀌베.",
      "백도, 배, 은은한 꽃향과 생동감있는 텍스쳐."
    ]
  },
  {
    "id": "X-1312",
    "ko": "밀란 네스타레츠, 데인져 380 볼츠 2021",
    "en": "Milan Nestarec, Danger 380 Volts",
    "image": "X-1312.png",
    "maker": "Milan Nestarec 밀란 네스타레츠",
    "region": "Czech, Moravia",
    "grape": "Müller Thurgau, Neuburger, Muscat",
    "vintage": 2021,
    "notes": [
      "송이 째 압착한 뒤 약 90일간 스테인리스 탱크에서 자연발효 후 잔당 10 g/L",
      "남았을 때 병입, 2022년 5-6월 데고르즈멍 진행"
    ]
  }
];
