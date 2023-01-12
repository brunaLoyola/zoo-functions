const data = require('../data/zoo_data');

const getAnimalsOlderThan = (animal, age) => {
  const especie = data.species.find((resident) => resident.name === animal);
  return especie.residents.every((idade) => idade.age >= age);
};

module.exports = getAnimalsOlderThan;
