type Pet = {
  tiertyp: string;
  namen: string[];
};

const unsereHaustiere: Pet[] = [
  {
    tiertyp: 'Katze',
    namen: ['Gipsy', 'Nala', 'Dinky']
  },
  {
    tiertyp: 'Hunde',
    namen: ['Knöpfchen', 'Pinselchen', 'Droopy']
  }
];

// 1. Вывести "Nala" и "Droopy"
console.log(unsereHaustiere[0].namen[1]); // Nala
console.log(unsereHaustiere[1].namen[2]); // Droopy

// 2. Все имена собак
unsereHaustiere[1].namen.forEach(name => {
  console.log(name);
});

// 3. Изменить Dinky -> Pinky, Droopy -> Snoppy
unsereHaustiere[0].namen[2] = 'Pinky';
unsereHaustiere[1].namen[2] = 'Snoppy';

// 4. Добавить Hamster
const hamster: Pet = {
  tiertyp: 'Hamster',
  namen: ['Hamsti', 'Speedy']
};
unsereHaustiere.push(hamster);

// Проверить результат (все животные)
console.log(unsereHaustiere);
