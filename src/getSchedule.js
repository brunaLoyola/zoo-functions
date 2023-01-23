const data = require('../data/zoo_data');
const { species, hours } = require('../data/zoo_data');

const diasSemana = ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'Monday'];
const exibicao = (dia) => {
  const especie = species.filter((specie) => specie.availability.includes(dia));
  return especie.map((nome) => nome.name);
};
const objetoDias = () => {
  const objeto = {
    Tuesday: { officeHour: `Open from ${hours.Tuesday.open}am until ${hours.Tuesday.close}pm`,
      exhibition: exibicao('Tuesday') },
    Wednesday: { officeHour: `Open from ${hours.Wednesday.open}am until ${hours.Wednesday.close}pm`,
      exhibition: exibicao('Wednesday') },
    Thursday: { officeHour: `Open from ${hours.Thursday.open}am until ${hours.Thursday.close}pm`,
      exhibition: exibicao('Thursday') },
    Friday: { officeHour: `Open from ${hours.Friday.open}am until ${hours.Friday.close}pm`,
      exhibition: exibicao('Friday') },
    Saturday: { officeHour: `Open from ${hours.Saturday.open}am until ${hours.Saturday.close}pm`,
      exhibition: exibicao('Saturday') },
    Sunday: { officeHour: `Open from ${hours.Sunday.open}am until ${hours.Sunday.close}pm`,
      exhibition: exibicao('Sunday') },
    Monday: { officeHour: 'CLOSED', exhibition: 'The zoo will be closed!' } };

  return objeto;
};

const diaEspecifico = (scheduleTarget) => {
  const hora = hours[scheduleTarget];
  const obj = { [scheduleTarget]: {
    officeHour: `Open from ${hora.open}am until ${hora.close}pm`,
    exhibition: exibicao(scheduleTarget) } };
  return obj;
};

const getSchedule = (scheduleTarget) => {
  const animaisNome = species.map((nome) => nome.name);

  if (animaisNome.includes(scheduleTarget)) {
    const animalChamado = species.find((nome) => scheduleTarget.includes(nome.name)).availability;
    return animalChamado;
  } if (scheduleTarget === 'Monday') {
    const retorno = { Monday: { exhibition: 'The zoo will be closed!', officeHour: 'CLOSED' } };
    return retorno;
  }
  if (diasSemana.includes(scheduleTarget)) {
    return diaEspecifico(scheduleTarget);
  }
  return objetoDias();
};

module.exports = getSchedule;
