const handlerElephants = require('../src/handlerElephants');

describe('Testes da função HandlerElephants', () => {
  it('retorna a quantidade de elefantes', () => {
    expect(handlerElephants('count')).toBe(4);
  });
  it('retorna um array com a relação dos nomes de todos os elefantes', () => {
    const realidade = ['Ilana', 'Orval', 'Bea', 'Jefferson'];
    expect(handlerElephants('names')).toStrictEqual(realidade);
  });

  it('retorna a média de idade dos elefantes', () => {
    expect(handlerElephants('averageAge')).toBe(10.5);
  });

  it('retorna a null se o parametro for diferente do esperado', () => {
    expect(handlerElephants('bruna')).toBeNull();
  });
  it('retorna que o parâmetro inválido quando é diferente de uma string', () => {
    expect(handlerElephants(0)).toEqual('Parâmetro inválido, é necessário uma string');
  });

  it('retorna o nível de popularidade dos elefantes quando o parâmetro passado for popularity', () => {
    expect(handlerElephants('popularity')).toEqual(5);
  });
  it('Retorna undefined ao não receber parâmetros', () => {
    expect(handlerElephants()).toBeUndefined();
  });
});
