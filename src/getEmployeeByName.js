const data = require('../data/zoo_data');

const getEmployeeByName = (employeeName) => {
  if (employeeName != null) {
    return data.employees.find(
      (employee) => employee.firstName === employeeName || employee.lastName === employeeName,
    );
  }
  return {};
};

module.exports = getEmployeeByName;
