const { prices } = require('../data/zoo_data');
const data = require('../data/zoo_data');

const countEntrants = (entrants) => {
  const idades = { child: 0, adult: 0, senior: 0 };
  entrants.forEach((entrant) => {
    if (entrant.age >= 50) {
      idades.senior += 1;
    }
    if (entrant.age < 18) {
      idades.child += 1;
    } if (entrant.age >= 18 && entrant.age < 50) {
      idades.adult += 1;
    }
  });
  return idades;
};

const calculateEntry = (entrants) => {
  if (!entrants || Object.keys(entrants).length === 0) {
    return 0;
  }

  const price = prices;
  const pessoas = countEntrants(entrants);
  const valores = { child: price.child * pessoas.child,
    adult: price.adult * pessoas.adult,
    senior: price.senior * pessoas.senior };
    const total = valores.adult + valores.child + valores.senior;
    return total;
};

module.exports = { calculateEntry, countEntrants };
