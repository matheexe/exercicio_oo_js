class Entidade {
    #pontosDeVida; 

    constructor(nome, pontosDeVidaInicial) {
        if (this.constructor === Entidade) {
            throw new Error("Entidade é uma classe abstrata e não pode ser instanciada diretamente.");
        }
        
        this.nome = nome; // Atributo público
        this.#pontosDeVida = pontosDeVidaInicial; // Atributo privado
    }

    
    get vida() {
        return this.#pontosDeVida;
    }

    
    receberDano(dano) {
        this.#pontosDeVida -= dano;
        if (this.#pontosDeVida < 0) this.#pontosDeVida = 0;
        console.log(`${this.nome} recebeu ${dano} de dano. Vida restante: ${this.#pontosDeVida}`);
    }

    
    atacar() {
        throw new Error("O método atacar() precisa ser implementado pelas subclasses.");
    }
}


class Jogador extends Entidade {
    constructor(nome, pontosDeVidaInicial, mana) {
        super(nome, pontosDeVidaInicial); 
        this.mana = mana;
    }

    atacar() {
        console.log(`[Ataque] ${this.nome} atacou usando sua espada!`);
    }

    usarPocao() {
        console.log(`${this.nome} usou uma poção e recuperou energia.`);
    }
}

class Inimigo extends Entidade {
    constructor(nome, pontosDeVidaInicial, tipo) {
        super(nome, pontosDeVidaInicial);
        this.tipo = tipo;
    }

    atacar() {
        console.log(`[Ataque] O ${this.tipo} ${this.nome} atacou de forma selvagem com garras!`);
    }
}

const heroi = new Jogador("Arthur", 100, 50);
const goblin = new Inimigo("Rastreador", 30, "Goblin");
const bossFinal = new Inimigo("Smaug", 500, "Dragão");

console.log(typeof heroi); 
console.log(heroi instanceof Jogador); 
console.log(heroi instanceof Entidade); 

console.log("\n--- Ação! ---");

heroi.atacar(); 
goblin.atacar();
bossFinal.atacar();

console.log("\n--- Interações e Encapsulamento ---");
bossFinal.receberDano(150); 
heroi.usarPocao();
console.log(`Vida atual do Herói: ${heroi.vida}`); 