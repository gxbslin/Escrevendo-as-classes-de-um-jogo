class hero{
    constructor(name, idade, tipo){
        this.name = name
        this.idade = idade
        this.tipo = tipo
    }
    atacar(){

      let ataqueMago = "magia"
      let ataqueGuerreiro = "espada"
      let ataqueMonge = "artes marciais"
      let ataqueNinja = "shuriken"

        if(this.tipo === "Mago"){
          console.log(`O ${this.tipo} ${this.name} atacou usando ${ataqueMago}.`)
        } else if (this.tipo === "Guerreiro"){
          console.log(`O ${this.tipo} ${this.name} atacou usando ${ataqueGuerreiro}.`)
        } else if (this.tipo === "Monge"){
          console.log(`O ${this.tipo} ${this.name} atacou usando ${ataqueMonge}.`)
        } else if (this.tipo === "Ninja"){
          console.log(`O ${this.tipo} ${this.name} atacou usando ${ataqueNinja}.`)
        } else {
          console.log("Nada novo debaixo do sol.")
        }
        
        }
}

function dadosDoHeroi1(){
  console.log("Nome:", personagem.name)
  console.log("Idade:", personagem.idade)
  console.log("Classe:", personagem.tipo) 
}

let personagem = new hero("Hiro", "239", "Guerreiro")
 
function dadosDoHeroi2(){
  console.log("Nome:", segundoPersonagem.name)
  console.log("Idade:", segundoPersonagem.idade)
  console.log("Classe:", segundoPersonagem.tipo)
}

let segundoPersonagem = new hero("Shin", "17", "Ninja")

personagem.atacar()
segundoPersonagem.atacar()