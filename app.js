"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Passo 1
var Rank;
(function (Rank) {
    Rank["S"] = "S";
    Rank["A"] = "A";
    Rank["B"] = "B";
    Rank["C"] = "C";
    Rank["E"] = "E";
})(Rank || (Rank = {}));
//Passo 3
class Guilda {
    cacadores = [];
    //Passo 4        
    registrarCacador(novoCacador) {
        this.cacadores.push(novoCacador);
        console.log(`O cacador ${novoCacador.nome},
            de Rank ${novoCacador.rank},
            acaba de se juntar a nossa guilda`);
    }
    //Passo 4
    //Passo 5
    enviarParaMissao(nome, dificuldade, indice) {
        const cacadorBatalha = this.cacadores[indice];
        if (!cacadorBatalha) {
            console.log("Erro: Não existe caçador nesse índice!");
            return; // 'return' encerra a função, nada abaixo disso é executado se cair aqui.
        }
        if (cacadorBatalha.poderDeBatalha >= dificuldade) {
            console.log(`Batalha ${nome} ganha com Sucesso`);
        }
        else {
            cacadorBatalha.vivo = false;
            console.log(`Batalha ${nome} perdida`);
        }
    }
}
//Passo 4
const novaGuilda = new Guilda();
novaGuilda.registrarCacador({ nome: "Daniel",
    idade: 23,
    rank: Rank.B,
    poderDeBatalha: 100,
    vivo: true });
console.log(novaGuilda);
const novaGuilda1 = new Guilda();
novaGuilda.registrarCacador({ nome: "Daniel",
    idade: 230,
    rank: Rank.B,
    poderDeBatalha: 1000,
    vivo: true });
console.log(novaGuilda1);
// Passo 5
novaGuilda.enviarParaMissao("Estreia", 200, 0);
console.log(novaGuilda);
//# sourceMappingURL=app.js.map