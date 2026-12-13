import type {HomeyData} from "./types";
const today = new Date();
const monday = new Date(today);
monday.setDate(today.getDate() - ((today.getDay()+6)%7));
export const dayLabels = ["Пн","Вт","Ср","Чт","Пт","Сб","Вс"];
export const weekDates = dayLabels.map((_,i)=>{const d=new Date(monday);d.setDate(monday.getDate()+i);return d.toISOString().slice(0,10)});
export const initialData:HomeyData = {
 familyName:"Наша семья", adults:"Взрослые",
 children:[{id:"child-1",name:"Ребёнок",birthday:"",notes:"",foods:""}],
 meals:[
  {id:"m1",day:weekDates[0],slot:"Завтрак",title:"Овсяная каша с ягодами",category:"Для всей семьи",servings:2,ingredients:"Овсяные хлопья, молоко, ягоды",notes:""},
  {id:"m2",day:weekDates[0],slot:"Обед",title:"Куриный суп с овощами",category:"Для всей семьи",servings:3,ingredients:"Курица, картофель, морковь, лук",notes:""},
  {id:"m3",day:weekDates[0],slot:"Ужин",title:"Запечённая рыба с рисом",category:"Для всей семьи",servings:2,ingredients:"Филе рыбы, рис, лимон",notes:""}
 ],
 recipes:[
  {id:"r1",title:"Овсяная каша с ягодами",image:"/food/oatmeal-berries.webp",time:"15 мин",category:"Завтрак",ingredients:"Овсяные хлопья — 50 г\nМолоко или вода — 200 мл\nЯгоды — 40 г",steps:"1. Довести молоко до кипения.\n2. Добавить хлопья и варить до мягкости.\n3. Подать с ягодами.",age:"Для всей семьи"},
  {id:"r2",title:"Куриный суп с овощами",image:"/food/chicken-soup.webp",time:"40 мин",category:"Обед",ingredients:"Курица — 200 г\nКартофель — 2 шт.\nМорковь — 1 шт.\nВода — 700 мл",steps:"1. Отварить курицу до готовности.\n2. Добавить овощи.\n3. Варить до мягкости.",age:"Для всей семьи"},
  {id:"r3",title:"Запечённые сырники",image:"/food/syrniki.webp",time:"25 мин",category:"Завтрак",ingredients:"Творог 5% — 400 г\nЯйцо — 1 шт.\nРисовая мука — 50 г\nСахар — 20 г",steps:"1. Смешать творог, яйцо, муку и сахар.\n2. Сформировать сырники.\n3. Выпекать при 180 °C около 20–25 минут.",age:"Для всей семьи"},
  {id:"r4",title:"Омлет в духовке",image:"/food/oven-omelet.webp",time:"25 мин",category:"Завтрак",ingredients:"Яйца — 3 шт.\nМолоко — 150 мл\nСливочное масло — 5 г",steps:"1. Слегка перемешать яйца с молоком.\n2. Перелить в смазанную форму.\n3. Запекать при 180 °C 20–25 минут.",age:"Для всей семьи"},
  {id:"r5",title:"Рисовая каша с тыквой",image:"/food/pumpkin-rice.webp",time:"25 мин",category:"Завтрак",ingredients:"Рис — 60 г\nМолоко — 200 мл\nТыква — 100 г\nВода — 100 мл",steps:"1. Нарезать тыкву и припустить до мягкости.\n2. Добавить промытый рис и воду.\n3. Влить молоко и варить до готовности риса.",age:"Для всей семьи"},
  {id:"r6",title:"Куриные тефтели",image:"/food/chicken-meatballs.webp",time:"25 мин",category:"Основное блюдо",ingredients:"Куриный фарш — 400 г\nРис — 40 г\nЛук — 40 г\nВода — 150 мл",steps:"1. Смешать фарш, промытый рис и мелко нарезанный лук.\n2. Сформировать тефтели.\n3. Тушить под крышкой до полной готовности.",age:"Для всей семьи"},
  {id:"r7",title:"Овощная запеканка",image:"/food/vegetable-bake.webp",time:"25 мин",category:"Основное блюдо",ingredients:"Брокколи — 150 г\nЦветная капуста — 150 г\nЯйцо — 1 шт.\nНатуральный йогурт — 80 г",steps:"1. Овощи приготовить до полуготовности.\n2. Смешать яйцо с йогуртом.\n3. Залить овощи и запекать при 180 °C около 20 минут.",age:"Для всей семьи"}

  ,{id:"r8",title:"Сырная запеканка с ягодами",image:"/food/berry-casserole.webp",time:"40 мин",category:"Завтрак",ingredients:"Творог — 400 г\nЯйцо — 2 шт.\nНатуральный йогурт — 80 г\nМанная крупа — 30 г\nЯгоды — 80 г",steps:"1. Смешать творог, яйца, йогурт и манку.\n2. Переложить в форму, добавить ягоды.\n3. Выпекать при 180 °C около 30 минут.",age:"Для всей семьи"},
  {id:"r9",title:"Панкейки с бананом",image:"/food/banana-pancakes.webp",time:"20 мин",category:"Завтрак",ingredients:"Банан — 1 шт.\nЯйцо — 1 шт.\nМолоко — 120 мл\nМука — 100 г\nРазрыхлитель — 4 г",steps:"1. Размять банан и смешать с яйцом и молоком.\n2. Добавить муку и разрыхлитель.\n3. Выпекать небольшие панкейки на сухой сковороде.",age:"Для всей семьи"},
  {id:"r10",title:"Сырный крем-суп с брокколи",image:"/food/broccoli-soup.webp",time:"30 мин",category:"Обед",ingredients:"Брокколи — 250 г\nКартофель — 150 г\nМорковь — 60 г\nСливки — 100 мл\nСыр — 50 г\nВода — 500 мл",steps:"1. Отварить овощи до мягкости.\n2. Измельчить блендером.\n3. Добавить сливки и сыр, прогреть.",age:"Для всей семьи"},
  {id:"r11",title:"Паста с курицей и сливочным соусом",image:"/food/chicken-pasta.webp",time:"25 мин",category:"Обед",ingredients:"Паста — 180 г\nКуриное филе — 200 г\nСливки — 120 мл\nСыр — 30 г\nШпинат — 40 г",steps:"1. Отварить пасту.\n2. Обжарить кусочки курицы до готовности.\n3. Добавить сливки, шпинат и сыр, смешать с пастой.",age:"Для всей семьи"},
  {id:"r12",title:"Рыба с овощами в духовке",image:"/food/baked-fish.webp",time:"35 мин",category:"Ужин",ingredients:"Филе белой рыбы — 300 г\nКабачок — 150 г\nМорковь — 80 г\nОливковое масло — 10 мл\nЛимон — 2 дольки",steps:"1. Нарезать овощи и выложить в форму.\n2. Сверху положить рыбу, добавить масло и лимон.\n3. Запекать при 180 °C 20–25 минут до готовности.",age:"Для всей семьи"},
  {id:"r13",title:"Гречка с индейкой",image:"/food/buckwheat-turkey.webp",time:"35 мин",category:"Ужин",ingredients:"Гречка — 150 г\nФиле индейки — 250 г\nМорковь — 70 г\nЛук — 50 г\nВода — 350 мл",steps:"1. Нарезать индейку и овощи.\n2. Потушить до изменения цвета мяса.\n3. Добавить гречку и воду, готовить под крышкой до мягкости.",age:"Для всей семьи"},
  {id:"r14",title:"Тёплый салат с овощами",image:"/food/roasted-vegetables.webp",time:"20 мин",category:"Ужин",ingredients:"Кабачок — 120 г\nПерец сладкий — 100 г\nПомидоры черри — 100 г\nЛистья салата — 40 г\nОливковое масло — 10 мл",steps:"1. Запечь или потушить овощи до мягкости.\n2. Смешать с листьями салата.\n3. Заправить оливковым маслом.",age:"Для взрослых"},
  {id:"r15",title:"Яблочные маффины",image:"/food/apple-muffins.webp",time:"30 мин",category:"Выпечка",ingredients:"Яблоко — 1 шт.\nЯйцо — 1 шт.\nЙогурт — 100 г\nМука — 140 г\nРазрыхлитель — 5 г",steps:"1. Натереть яблоко.\n2. Смешать с яйцом и йогуртом, добавить сухие ингредиенты.\n3. Разложить по формочкам и выпекать при 180 °C 20 минут.",age:"Для всей семьи"},
  {id:"r16",title:"Творожный десерт с клубникой",image:"/food/strawberry-dessert.webp",time:"10 мин",category:"Десерт",ingredients:"Творог — 200 г\nЙогурт — 80 г\nКлубника — 100 г\nБанан — ½ шт.",steps:"1. Пробить творог с йогуртом до кремовой текстуры.\n2. Нарезать фрукты.\n3. Выложить слоями в стакан.",age:"Для всей семьи"}
 ],
 products:[
  {id:"p1",name:"Молоко 2,5%",image:"/products/dairy.svg",category:"Молочные продукты",unit:"мл",amount:"1000",calories:52,protein:3,fat:2.5,carbs:4.7},
  {id:"p2",name:"Творог 5%",image:"/products/dairy.svg",category:"Молочные продукты",unit:"г",amount:"500",calories:121,protein:17,fat:5,carbs:1.8},
  {id:"p3",name:"Яйца",image:"/products/eggs.svg",category:"Яйца",unit:"шт.",amount:"10",calories:157,protein:13,fat:11,carbs:1.1},
  {id:"p4",name:"Овсяные хлопья",image:"/products/grains.svg",category:"Крупы и макароны",unit:"г",amount:"500",calories:366,protein:12.3,fat:6.1,carbs:66.3},
  {id:"p5",name:"Рис",image:"/products/grains.svg",category:"Крупы и макароны",unit:"г",amount:"900",calories:344,protein:6.7,fat:0.7,carbs:78.9},
  {id:"p6",name:"Гречка",image:"/products/grains.svg",category:"Крупы и макароны",unit:"г",amount:"800",calories:343,protein:13.3,fat:3.4,carbs:71.5},
  {id:"p7",name:"Куриное филе",image:"/products/meat.svg",category:"Мясо и птица",unit:"г",amount:"700",calories:120,protein:23.1,fat:1.9,carbs:0},
  {id:"p8",name:"Картофель",image:"/products/vegetables.svg",category:"Овощи и зелень",unit:"г",amount:"1000",calories:77,protein:2,fat:0.1,carbs:17.5},
  {id:"p9",name:"Морковь",image:"/products/vegetables.svg",category:"Овощи и зелень",unit:"г",amount:"500",calories:41,protein:0.9,fat:0.2,carbs:9.6},
  {id:"p10",name:"Бананы",image:"/products/fruits.svg",category:"Фрукты и ягоды",unit:"г",amount:"700",calories:89,protein:1.1,fat:0.3,carbs:22.8},
  {id:"p11",name:"Яблоки",image:"/products/fruits.svg",category:"Фрукты и ягоды",unit:"г",amount:"1000",calories:52,protein:0.3,fat:0.2,carbs:13.8},
  {id:"p12",name:"Оливковое масло",image:"/products/pantry.svg",category:"Бакалея",unit:"мл",amount:"500",calories:884,protein:0,fat:100,carbs:0}

  ,{id:"p13",name:"Натуральный йогурт",image:"/products/dairy.svg",category:"Молочные продукты",unit:"г",amount:"400",calories:63,protein:5.3,fat:3.3,carbs:3.6},
  {id:"p14",name:"Сыр твёрдый",image:"/products/dairy.svg",category:"Молочные продукты",unit:"г",amount:"300",calories:350,protein:25,fat:27,carbs:1.3},
  {id:"p15",name:"Сливочное масло",image:"/products/dairy.svg",category:"Молочные продукты",unit:"г",amount:"180",calories:717,protein:0.9,fat:81,carbs:0.1},
  {id:"p16",name:"Сливки 10%",image:"/products/dairy.svg",category:"Молочные продукты",unit:"мл",amount:"500",calories:118,protein:3,fat:10,carbs:4},
  {id:"p17",name:"Кефир",image:"/products/dairy.svg",category:"Молочные продукты",unit:"мл",amount:"900",calories:53,protein:3,fat:2.5,carbs:4},
  {id:"p18",name:"Макароны",image:"/products/grains.svg",category:"Крупы и макароны",unit:"г",amount:"450",calories:371,protein:12,fat:1.5,carbs:72},
  {id:"p19",name:"Мука пшеничная",image:"/products/grains.svg",category:"Крупы и макароны",unit:"г",amount:"1000",calories:334,protein:10.3,fat:1,carbs:76.3},
  {id:"p20",name:"Манная крупа",image:"/products/grains.svg",category:"Крупы и макароны",unit:"г",amount:"500",calories:333,protein:10.3,fat:1,carbs:70.6},
  {id:"p21",name:"Тыква",image:"/products/vegetables.svg",category:"Овощи и зелень",unit:"г",amount:"700",calories:26,protein:1,fat:0.1,carbs:6.5},
  {id:"p22",name:"Брокколи",image:"/products/vegetables.svg",category:"Овощи и зелень",unit:"г",amount:"400",calories:34,protein:2.8,fat:0.4,carbs:6.6},
  {id:"p23",name:"Цветная капуста",image:"/products/vegetables.svg",category:"Овощи и зелень",unit:"г",amount:"400",calories:25,protein:1.9,fat:0.3,carbs:5},
  {id:"p24",name:"Кабачок",image:"/products/vegetables.svg",category:"Овощи и зелень",unit:"г",amount:"500",calories:24,protein:0.6,fat:0.3,carbs:4.6},
  {id:"p25",name:"Помидоры",image:"/products/vegetables.svg",category:"Овощи и зелень",unit:"г",amount:"500",calories:18,protein:0.9,fat:0.2,carbs:3.9},
  {id:"p26",name:"Огурцы",image:"/products/vegetables.svg",category:"Овощи и зелень",unit:"г",amount:"500",calories:15,protein:0.7,fat:0.1,carbs:3.6},
  {id:"p27",name:"Сладкий перец",image:"/products/vegetables.svg",category:"Овощи и зелень",unit:"г",amount:"400",calories:27,protein:1,fat:0.2,carbs:6},
  {id:"p28",name:"Лук репчатый",image:"/products/vegetables.svg",category:"Овощи и зелень",unit:"г",amount:"500",calories:40,protein:1.1,fat:0.1,carbs:9.3},
  {id:"p29",name:"Чеснок",image:"/products/vegetables.svg",category:"Овощи и зелень",unit:"г",amount:"100",calories:149,protein:6.4,fat:0.5,carbs:33.1},
  {id:"p30",name:"Клубника",image:"/products/fruits.svg",category:"Фрукты и ягоды",unit:"г",amount:"300",calories:32,protein:0.7,fat:0.3,carbs:7.7},
  {id:"p31",name:"Черника",image:"/products/fruits.svg",category:"Фрукты и ягоды",unit:"г",amount:"250",calories:57,protein:0.7,fat:0.3,carbs:14.5},
  {id:"p32",name:"Груши",image:"/products/fruits.svg",category:"Фрукты и ягоды",unit:"г",amount:"600",calories:57,protein:0.4,fat:0.1,carbs:15.2},
  {id:"p33",name:"Апельсины",image:"/products/fruits.svg",category:"Фрукты и ягоды",unit:"г",amount:"700",calories:47,protein:0.9,fat:0.1,carbs:11.8},
  {id:"p34",name:"Филе индейки",image:"/products/meat.svg",category:"Мясо и птица",unit:"г",amount:"600",calories:114,protein:23.7,fat:1.5,carbs:0},
  {id:"p35",name:"Говядина",image:"/products/meat.svg",category:"Мясо и птица",unit:"г",amount:"500",calories:187,protein:18.9,fat:12.4,carbs:0},
  {id:"p36",name:"Филе белой рыбы",image:"/products/fish.svg",category:"Рыба и морепродукты",unit:"г",amount:"400",calories:90,protein:18,fat:1.5,carbs:0},
  {id:"p37",name:"Лосось",image:"/products/fish.svg",category:"Рыба и морепродукты",unit:"г",amount:"350",calories:208,protein:20,fat:13,carbs:0},
  {id:"p38",name:"Огуречный/натуральный йогурт",image:"/products/dairy.svg",category:"Молочные продукты",unit:"г",amount:"300",calories:63,protein:5.3,fat:3.3,carbs:3.6},
  {id:"p39",name:"Чечевица",image:"/products/pantry.svg",category:"Бакалея",unit:"г",amount:"500",calories:352,protein:24.6,fat:1.1,carbs:63.4},
  {id:"p40",name:"Томатная паста",image:"/products/pantry.svg",category:"Бакалея",unit:"г",amount:"200",calories:82,protein:4.3,fat:0.5,carbs:18.9},
  {id:"p41",name:"Мёд",image:"/products/pantry.svg",category:"Бакалея",unit:"г",amount:"250",calories:304,protein:0.3,fat:0,carbs:82.4},
  {id:"p42",name:"Лимоны",image:"/products/fruits.svg",category:"Фрукты и ягоды",unit:"г",amount:"300",calories:29,protein:1.1,fat:0.3,carbs:9.3}
 ],
 shopping:[{id:"s1",name:"Молоко",amount:"1 л",checked:false,source:"Вручную"},{id:"s2",name:"Ягоды",amount:"1 упаковка",checked:false,source:"Вручную"}],
 tasks:[{id:"t1",title:"Разобрать доставку",due:weekDates[0],done:false,assignee:"Все"},{id:"t2",title:"Постирать детские вещи",due:weekDates[0],done:false,assignee:"Все"}],
 deliveries:[{id:"d1",title:"Продукты",date:weekDates[2],time:"18:00–20:00",status:"Запланирована"}]
};
