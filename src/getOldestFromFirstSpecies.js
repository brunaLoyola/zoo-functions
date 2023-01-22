const { employees, species } = require('../data/zoo_data');
const data = require('../data/zoo_data');

const getOldestFromFirstSpecies = (id) => {
  const colaborador = employees.find((employee) => id.includes(employee.id));
  const responsavel = colaborador.responsibleFor[0];
  const idAnimals = species.find((ids) => ids.id === responsavel);
  const residente = idAnimals.residents;
  const maisVelho = residente.sort((v, n) => n.age - v.age);
  return Object.values(maisVelho[0]);
};

module.exports = getOldestFromFirstSpecies;
