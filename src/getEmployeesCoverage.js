const { employees, species } = require('../data/zoo_data');
const data = require('../data/zoo_data');

const busca = (para) => {
  const obj = employees.find((parametro) =>
    parametro.id === para.id
    || parametro.firstName === para.name || parametro.lastName === para.name);
  return obj;
};

const buscandoLocation = (obj) => {
  const infos = busca(obj);
  const responsavel = species.filter((specie) =>
    infos.responsibleFor.includes(specie.id));
  const localiza = responsavel.map(({ location }) => location);
  return localiza;
};
const buscandoSpecies = (ids) => {
  const identificador = busca(ids).responsibleFor;
  const filtro = species.filter((specie) => identificador.includes(specie.id));
  const nomes = filtro.map((nome) => nome.name);
  return nomes;
};
const pegando = (obj) => {
  const buscador = busca(obj);
  const nomeSpecies = buscandoSpecies(busca(obj));
  const identificador = {
    id: buscador.id,
    fullName: `${buscador.firstName} ${buscador.lastName}`,
    species: nomeSpecies,
    locations: buscandoLocation(obj),
  };
  return identificador;
};

const getEmployeesCoverage = (objeto) => {
  const employee = employees.filter((ids) => ids.id);
  if (busca(objeto) === undefined) {
    throw new Error('Informações inválidas');
  }
  if (objeto === undefined) {
    return pegando(employee);
  }
  if (busca(objeto) !== undefined) {
    return pegando(objeto);
  }
};

module.exports = getEmployeesCoverage;
