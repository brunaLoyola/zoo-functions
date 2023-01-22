const getOpeningHours = require('../src/getOpeningHours');
const { hours } = require('../data/zoo_data');

describe('Testes da função getOpeningHours', () => {
  it('Se o dia recebido como parâmetro for Monday e o horário for 09:00-AM, retorna que o zoo está fechado', () => {
    expect(getOpeningHours('Monday', '09:00-AM')).toBe('The zoo is closed');
  });
  it('Se o dia recebido como parâmetro for Tuesday e o horário for 7:00-PM, retorna que o zoo está fechado', () => {
    expect(getOpeningHours('Tuesday', '07:00-PM')).toEqual('The zoo is closed');
  });
  it('Se nenhum parâmetro for passado ele retorna um objeto com todos os horários', () => {
    expect(getOpeningHours()).toBe(hours);
  });
  it('Se o dia recebido como parâmetro for Friday e o horário for 09:00-AM, retorna que o zoo está fechado', () => {
    expect(getOpeningHours('Friday', '07:00-PM')).toBe('The zoo is open');
  });
  it('Se o existir um símbolo, que não representa o horário', () => {
    expect(() => getOpeningHours('Tuesday', '8!00-am')).toThrow();
  });

  it('Se a hora pedida não estiver entre 0 e 12 retorna um erro', () => {
    expect(() => getOpeningHours('Saturday', '13:00-AM')).toThrow();
  });
  it('Se a hora pedida não tiver a abreviação AM ou PM', () => {
    expect(() => getOpeningHours('Tuesday', '1:00')).toThrow();
  });
  it('Se a o minuto pedido não estiver entre 0 e 59, retorna um erro', () => {
    expect(() => getOpeningHours('Sunday', '1:69-AM')).toThrow();
  });
  it('Se o dia pedido não for o correto', () => {
    expect(() => getOpeningHours('moon', '1:00-AM')).toThrow();
  });
});
