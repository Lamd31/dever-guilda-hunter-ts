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
// Desafio
var TipoMissao;
(function (TipoMissao) {
    TipoMissao["Rastreador"] = "Rastreador";
    TipoMissao["Assalto"] = "Assalto";
    TipoMissao["Defesa"] = "Defesa";
})(TipoMissao || (TipoMissao = {}));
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
    enviarParaMissao(nome, dificuldade, indice, Tipo) {
        const cacadorBatalha = this.cacadores[indice];
        console.log(dificuldade);
        if (Tipo === TipoMissao.Assalto && cacadorBatalha?.armaEspecial) {
            cacadorBatalha.poderDeBatalha += 2000;
            console.log(`O Caçador ${cacadorBatalha.nome} ganhou + 2000 de poder`);
        }
        if (!cacadorBatalha) {
            console.log("Erro: Não existe caçador nesse índice!");
            return; // 'return' encerra a função, nada abaixo disso é executado se cair aqui.
        }
        if (cacadorBatalha.poderDeBatalha >= dificuldade) {
            console.log(`Batalha ${nome} ganha com Sucesso, pelo Caçador ${cacadorBatalha.nome}`);
            console.log(`Missão ${Tipo} ganha com Sucesso, pelo Caçador ${cacadorBatalha.nome}`);
        }
        else {
            cacadorBatalha.vivo = false;
            console.log(`Batalha ${nome} perdida, pelo Caçador ${cacadorBatalha.nome}`);
            console.log(`Missão ${Tipo} perdida, pelo Caçador ${cacadorBatalha.nome}`);
        }
    }
    //Passo 5
    //Passo 6
    exibirMembrosAtivos() {
        const cacadoresVivos = this.cacadores.filter((cacador) => cacador.vivo);
        const podeBatalha = 2000;
        cacadoresVivos.forEach((cacador) => {
            console.log(`O caçador ${cacador.nome}, de Rank ${cacador.rank} e poder ${cacador.poderDeBatalha - podeBatalha} está vivo`);
        });
    }
}
//Passo 4
const novosCacadores = new Guilda();
const meuCacador1 = {
    nome: "Daniel",
    idade: 23,
    rank: Rank.S,
    // poderDeBatalha: 9999,
    poderDeBatalha: Math.floor(Math.random() * 10000) + 1000,
    vivo: true,
};
const meuCacador2 = {
    nome: "Igor",
    idade: 230,
    rank: Rank.C,
    // poderDeBatalha: 6000,
    poderDeBatalha: Math.floor(Math.random() * 10000) + 500,
    vivo: true,
    armaEspecial: "Velocidade"
};
const meuCacador3 = {
    nome: "Joel",
    idade: 100,
    rank: Rank.E,
    // poderDeBatalha: 3500,
    poderDeBatalha: Math.floor(Math.random() * 10000) + 100,
    vivo: true,
    armaEspecial: "Estratégia"
};
console.log(meuCacador1.poderDeBatalha);
console.log(meuCacador2.poderDeBatalha);
console.log(meuCacador3.poderDeBatalha);
novosCacadores.registrarCacador(meuCacador1);
novosCacadores.registrarCacador(meuCacador2);
novosCacadores.registrarCacador(meuCacador3);
novosCacadores.enviarParaMissao("Estreia", Math.floor(Math.random() * 10000) + 100, 0, TipoMissao.Defesa);
novosCacadores.enviarParaMissao("Estreia", Math.floor(Math.random() * 10000) + 100, 1, TipoMissao.Assalto);
novosCacadores.enviarParaMissao("Estreia", Math.floor(Math.random() * 10000) + 100, 2, TipoMissao.Rastreador);
novosCacadores.exibirMembrosAtivos();
//# sourceMappingURL=app.js.map