class Veiculo {
  constructor(modelo, marca, ano) {
    if (new.target === Veiculo) {
      throw new Error('Veiculo e uma classe abstrata e nao pode ser instanciada diretamente.');
    }

    this.modelo = modelo;
    this.marca = marca;
    this.ano = ano;
  }

  descrever() {
    return `${this.marca} ${this.modelo} (${this.ano})`;
  }
}

class Carro extends Veiculo {
  constructor(modelo, marca, ano, portas) {
    super(modelo, marca, ano);
    this.portas = portas;
  }

  descrever() {
    return `${super.descrever()} - Carro com ${this.portas} portas`;
  }
}

class Moto extends Veiculo {
  constructor(modelo, marca, ano, cilindradas) {
    super(modelo, marca, ano);
    this.cilindradas = cilindradas;
  }

  descrever() {
    return `${super.descrever()} - Moto de ${this.cilindradas} cilindradas`;
  }
}

const carro1 = new Carro('Civic', 'Honda', 2022, 4);
const carro2 = new Carro('Onix', 'Chevrolet', 2023, 4);
const moto1 = new Moto('Fazer', 'Yamaha', 2021, 250);

const veiculos = [carro1, carro2, moto1];

veiculos.forEach((veiculo, indice) => {
  console.log(`Instancia ${indice + 1}: ${veiculo.descrever()}`);
});
