const { employees } = require('../data/zoo_data');
const data = require('../data/zoo_data');

const isManager = (id) => employees.some((employee) => employee.managers.includes(id));

const getRelatedEmployees = (managerId) => {
  const gerente = isManager(managerId);

  if (gerente === false) {
    throw new Error('O id inserido não é de uma pessoa colaboradora gerente!');
  }

  try {
    console.log(managerId);
    const pessoasColaboradoras = employees.filter((employee) =>
      employee.managers.includes(managerId));
    const colaboradores = pessoasColaboradoras.map((employee) => 
      `${employee.firstName} ${employee.lastName}`);

    return colaboradores;
  } catch (error) {
    return console.log(error.message);
  }
};

module.exports = { isManager, getRelatedEmployees };
