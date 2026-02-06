import { Calculator } from './calculator';

describe('Calculator - TDD', () => {

  it('debe sumar dos números correctamente', () => {
    // ARRANGE
    const calc = new Calculator();

    // ACT
    const resultado = calc.sumar(2, 3);

    // ASSERT
    expect(resultado).toBe(5);
  });


    it('debe restar dos números correctamente', () => {
    // ARRANGE
    const calc = new Calculator();

    // ACT
    const resultado = calc.restar(5, 3);

    // ASSERT
    expect(resultado).toBe(2);
  });


});



