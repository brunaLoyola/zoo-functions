const data = require('../data/zoo_data');

const getSpeciesByIds = (ids) => data.species.filter((specie) => specie.id === ids);

module.exports = getSpeciesByIds;
