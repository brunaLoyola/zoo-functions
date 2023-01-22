const { species } = require('../data/zoo_data');
const data = require('../data/zoo_data');

const totalEspecie = () => {
  const especie = species.filter((animais) => animais.name);
  const contagem = especie.reduce((acc, animal) => {
    acc[animal.name] = animal.residents.length;
    return acc;
  }, {});
  return contagem;
};
const countAnimals = (animal) => {
  if (!animal || !animal.species) {
    return totalEspecie();
  }
  const spe = species.find((nome) => nome.name === animal.species);
  if (animal.species && animal.sex) {
    const residentes = species.find((e) => e.name === animal.species).residents;
    const quantidade = residentes.filter((resident) => resident.sex === animal.sex).length;
    return quantidade;
  }
  const retorno = spe.residents.length;
  return retorno;
};

module.exports = countAnimals;
