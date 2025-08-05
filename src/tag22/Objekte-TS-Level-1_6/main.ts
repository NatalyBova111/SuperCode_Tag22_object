type Musik = {
  kunstler: string;
  title: string;
  release_jahr: number;
  formate: string[];
  gold: boolean;
};

const meineTopVier: Musik[] = [
  {
    kunstler: 'The Beatles',
    title: 'Abbey Road',
    release_jahr: 1969,
    formate: ['LP', 'CD', 'MC', 'Download'],
    gold: true
  },
  {
    kunstler: 'Pink Floyd',
    title: 'Dark Side of the Moon',
    release_jahr: 1978,
    formate: ['CS', 'CD', 'LP', 'Download'],
    gold: true
  },
  {
    kunstler: 'Led Zeppelin',
    title: 'Led Zeppelin IV',
    release_jahr: 1971,
    formate: ['CS', 'LP', 'Download'],
    gold: true
  },
  {
    kunstler: 'Metallica',
    title: 'Kill ’Em All und Ride the Lightning',
    release_jahr: 1983,
    formate: ['LP', 'CD', 'MC', 'Download'],
    gold: true
  }
];

// 1. The Beatles
console.log(meineTopVier[0].kunstler);

// 2. Pink Floyd - "Download"
console.log(meineTopVier[1].formate[3]);

// 3. Pink Floyd - true
console.log(meineTopVier[1].gold);

// 4. Releasejahre: 1971 и 1983
console.log(meineTopVier[2].release_jahr); // 1971
console.log(meineTopVier[3].release_jahr); // 1983

// 5. Metallica - "MC"
console.log(meineTopVier[3].formate[2]);

// 6. Metallica - слово "Ride"
console.log(meineTopVier[3].title.split(" ").find(word => word === "Ride")); // "Ride"

// 7. Добавить новый объект
const queen: Musik = {
  kunstler: "Queen",
  title: "A Night at the Opera",
  release_jahr: 1975,
  formate: ["LP", "CD", "Download"],
  gold: true
};
meineTopVier.push(queen);

// Проверить массив
console.log(meineTopVier);
