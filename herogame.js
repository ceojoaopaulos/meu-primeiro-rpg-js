//DECLARAÇÃO DE FUNÇÕES PARA USO NO VS CODE

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


//FUNÇÃO PARA RECEBER ENTRADA NO VSCODE
function perguntar(texto){
    return new Promise((resolve) => {
        rl.question(texto, (resposta) => {
            resolve(resposta);
        })
    })

}
//FUNÇÃO PARA ESPERAR O ENTER DO USUÁRIO PARA CONTINUAR O GAME
async function esperarEnter(){  
    await perguntar("");
}

//INÍCIO DA APLICAÇÃO
async function main() {

let nomeHeroi = await perguntar("Qual o nome do seu herói?: \n");
let nivelEnergia = 60;
console.log("Seja bem vindo " + nomeHeroi, ", aqui começa sua história...\n");

console.log("------------------- PARTE 1 -------------------\n");

//CONTANDO HISTÓRIA
console.log("Você é um herói viajante e está passando por um pequeno vilarejo, logo é informado sobre um local sagrado..."); await esperarEnter();
console.log("Escondido que tem em meio a floresta encantada que fica 2km a frente do vilarejo..."); await esperarEnter();
console.log("Neste local tem um portão que te leva a um outro mundo diferente de tudo o que já se havia visto,"); await esperarEnter();
console.log("porém ninguém se atrevia a buscá-lo."); await esperarEnter();
console.log("Você sendo um herói em busca de aventuras, logo parte em direção à este local escondido em meio a mata!"); await esperarEnter();

//MOCHILA
let mochila = ["Tocha", "Poção de Vida", "Corda", "Escudo", "(Bolso vazio)"];

console.log("Sua mochila está quase cheia e possui apenas um bolso sobrando:"); await esperarEnter();
console.log("Itens da mochila: " + mochila[0], "| " + mochila[1], "| " + mochila[2], "| " + mochila[3], "| " + mochila[4]); await esperarEnter();
console.log("No caminho você encontra um informante, de roupa velha e uma cicatriz no olho direito, que te diz onde se encontra um baú com itens e um mapa dos arredores."); await esperarEnter();

//BAU DE TESOUROS
let bauDeTesouros = [
                    ["Moedas de Ouro", "Diamante"],
                    ["Espada Quebrada", "Mapa Antigo"]
                    ];

console.log("\nVocê encontrou o baú de tesouros, seus itens são:\n" 
+ bauDeTesouros[0][0], "| " + bauDeTesouros[0][1], "| " + bauDeTesouros[1][0], "| " + bauDeTesouros[1][1], "\n");

let itemEscolhido = "";

while(itemEscolhido !== "mapa antigo"){
    itemEscolhido = (await perguntar("Qual item você quer pegar do baú?\n(Digite corretamente o nome do item): \n")).toLowerCase().trim();
   switch(itemEscolhido){
    
    case "moedas de ouro":
        console.log("Deixe de ser ganancioso rapaz, você é um herói, siga sua missão!"); await esperarEnter();
        break;

    case "diamante":
        console.log("Mais esperto que quem escolhe as moedas, mas também mais ganancioso, toma jeito rapaz!"); await esperarEnter();
        break;

    case "espada quebrada":
        console.log("Pra que vai te servir uma espada QUEBRADA?"); await esperarEnter();
        break;
    
    case "mapa antigo":
        console.log("Boa escolha!"); await esperarEnter();
        mochila[4] = "Mapa Antigo";
        break;
    
    default:
        console.log("Você acabou se perdendo na floresta densa. :(\n"); await esperarEnter();
        console.log("Mas lembrando o caminho de volta, você retorna ao baú...\n"); await esperarEnter();
        break;

   }
        
};

console.log("------------------- PARTE 2 -------------------\n");
console.log("Seguindo caminho com o mapa que está na sua mochila...\n"); await esperarEnter();
console.log("Você o observa e nota que está bem perto de uma caverna bem suspeita...\nAssim, decide verificar o que há nela.\n"); await esperarEnter();

//ENTROU NA CAVERNA
console.log("Ao entrar na caverna, caminhando lentamente, ela é funda e muito escura... Parando e abrindo sua mochila, você tem: "); await esperarEnter();
console.log("Itens da mochila: \n1-" + mochila[0], "\n2-" + mochila[1], "\n3-" + mochila[2], "\n4-" + mochila[3], "\n5-" + mochila[4]);

let resposta = "";

do{
resposta = await perguntar("O que você pega para facilitar sua visão? \n");
if(resposta < 1 && resposta > 5){

    console.log("Digite um item de 1 a 5... ");
    console.log("Itens da mochila: \n1-" + mochila[0], "\n2-" + mochila[1], "\n3-" + mochila[2], "\n4-" + mochila[3], "\n5-" + mochila[4]);

}else if(resposta == "") {

        console.log("Você não escolheu nada, tá se cagando no escuro campeão?!");

        }else if(resposta !== "1"){

            console.log("O item: " + mochila[resposta - 1], " não ajuda contra a escuridão, escolha outro!");

            }else{

                console.log("BOA! Você iluminou a caverna com a tocha e espantou os morcegos..."); await esperarEnter();

    }

}while(resposta !== "1");


console.log("------------------- PARTE 3 -------------------\n");

console.log("Espantando os morcegos e todos eles saindo da caverna você escuta um rugido grave do fundo da caverna..."); await esperarEnter();
console.log("Caminhando em frente você vai chegando ao fim da caverna, caminhando a beira de uma ravina..."); await esperarEnter();
console.log("VOCÊ ENCONTROU O PORTÃO PARA O PORTAL AO FIM DA CAVERNA!!!..."); await esperarEnter();
console.log("mas espera, você enxerga ao lado esqueletos de pessoas, partidos, o que te leva a pensar que..."); await esperarEnter();
console.log("de alguma forma elas não conseguiram abrir o portal e morreram ali... ou..."); await esperarEnter();
console.log("FORAM MORTOS!\n"); await esperarEnter();
console.log("Ao concluir seu pensamento, você sente uma respiração grave nas suas costas..."); await esperarEnter();
console.log("E os passos chegam mais perto..."); await esperarEnter();
console.log("A respiração se torna um rosnado de um tigre tão alto e tão perto que você pode sentir, é algo BEM mais alto que você..."); await esperarEnter();
console.log("VOCÊ VIRA PARA ENCARAR DE VEZ AQUILO QUE ESTAVA EM SUAS COSTAS..."); await esperarEnter();
console.log("Uma aberração, aquele monstro guardião do portão, com garras afiadas e cabelos espetados, olhos de escarlates e uma cicatriz em seu olho..."); await esperarEnter();
console.log("MAS ESPERA?!..."); await esperarEnter();
console.log("Essa cicatriz se parecia com algo que já havia visto antes, momentos antes de chegar na caverna..."); await esperarEnter();
console.log("..."); await esperarEnter();
console.log("...\n"); await esperarEnter();
console.log("MONSTRO: 'HAHAHA, você chegou aqui bem mais rápido que os outros corajosos''"); await esperarEnter();
console.log("MONSTRO: 'Foi muito fácil te manipular para chegar àquele baú'"); await esperarEnter();
console.log("MONSTRO: 'Vou fazer questão que tenha o mesmo destino que todos os outros que ousaram chegar aqui.'\n"); await esperarEnter();

console.log("------------------- PARTE 4 -------------------\n");

console.log("(O MONSTRO ATACA)\n"); await esperarEnter();
console.log("Você PRECISA se defender de algum jeito!"); await esperarEnter();
console.log("Você desvia da primeira garra..."); await esperarEnter();
console.log("DA SEGUNDA TAMBÉM!"); await esperarEnter();
console.log("Mas está ficando sem lugar para onde correr, de um lado a ravina, e do outro uma parede de pedras"); await esperarEnter();
console.log("COMO SE PROTEGER? ESCOLHA RÁPIDO!!!"); await esperarEnter();
console.log("Dentro da sua mochila você tem...\n"); await esperarEnter();
console.log("1-" + mochila[0], "\n2-" + mochila[1], "\n3-" + mochila[2], "\n4-" + mochila[3], "\n5-" + mochila[4]);

let msg = "Você usou, mas não surtiu efeito contra o Monstro.";
let gameEnd = "Você acabou morrendo para o Monstro, caindo na ravina da morte!";
let pocaoVida = true;

while(itemEscolhido !== "4"){
    itemEscolhido = (await perguntar("Qual item você escolhe para se proteger?!: ")).toLowerCase().trim();
   switch(itemEscolhido){
    
    case "1":
        console.log(mochila[0], msg); await esperarEnter();
        console.log("Você acabou levando o ataque do Monstro! :(\n"); await esperarEnter();
        console.log("ATAQUE DO MONSTRO = -30hp"); nivelEnergia -= 30; 
        console.log("Sua vida: " +nivelEnergia);
        if(nivelEnergia <= 0){
            console.log(+ gameEnd);
            rl.close();
            process.exit();
        }
        break;

    case "2":
        if(pocaoVida === true){
            console.log(mochila[1], msg); await esperarEnter();
            nivelEnergia += 60;
            if(nivelEnergia > 100){
                nivelEnergia = 100;
            }
            console.log("VOCÊ RECUPEROU 60 pontos de vida, agora você tem: " + nivelEnergia); await esperarEnter();
            console.log("MAS você levou um ataque do Monstro e quase caiu da ravina."); await esperarEnter();
            console.log("ATAQUE DO MONSTRO = -30hp"); nivelEnergia -= 30;
            pocaoVida = false;
        }else{
            console.log("Você já usou a Poção de Vida! e levou um ataque do Monstro...")
            console.log("ATAQUE DO MONSTRO = -30hp"); nivelEnergia -= 30;
            if(nivelEnergia <= 0){
            console.log(+ gameEnd);
            rl.close();
            process.exit();
        }

        }
        break;

    case "3":
        console.log(mochila[2], msg); await esperarEnter();
        console.log("Você acabou levando o ataque do Monstro! :(\n"); await esperarEnter();
        console.log("ATAQUE DO MONSTRO = -30hp"); nivelEnergia -= 30;
        console.log("Sua vida: " +nivelEnergia);
        if(nivelEnergia <= 0){
            console.log(+ gameEnd);
            rl.close();
            process.exit();
        }
        break;

    case "4":
        console.log("BOA!, você defendeu o ataque do Monstro!!!")
        break;

    case "5":
        console.log(mochila[4], msg); await esperarEnter();
        console.log("Você acabou levando o ataque do Monstro! :(\n"); await esperarEnter();
        console.log("ATAQUE DO MONSTRO = -30hp"); nivelEnergia -= 30;
        console.log("Sua vida: " + nivelEnergia);
        if(nivelEnergia <= 0){
            console.log(+ gameEnd);
            rl.close();
            process.exit();
        }
        break;
    
    default:
        console.log("Você acabou levando o ataque do Monstro! E acabou caindo na ravina da morte\n:("); await esperarEnter();
        rl.close();
        process.exit();
   }
        
};

console.log("Vocês entram em um combate incessante, medindo força com o Monstro..."); await esperarEnter();
console.log("Ele cada vez mais te pressiona contra a parede e você está ficando sem ar!"); await esperarEnter();
console.log("vocês estão cara a cara..."); await esperarEnter();
console.log("sua visão começa a escurecer..."); await esperarEnter();
console.log("você olha para baixo da ravina, e pensa que está prestes a ser jogado naquele escuro sem fim..."); await esperarEnter();
console.log("você fecha os olhos..."); await esperarEnter();
console.log("lembra por todos os lugares que já passou."); await esperarEnter();
console.log("lembra de onde veio."); await esperarEnter();
console.log("lembra..."); await esperarEnter();
console.log("lemb..."); await esperarEnter();
for(let i = nivelEnergia; i--; i < 10){
    if(nivelEnergia < 10){
        console.log("Vida:" +nivelEnergia); await esperarEnter();
        nivelEnergia -= 7;
    }
}

console.log("------------------- PARTE 5 -------------------\n");

console.log("Quase no fim de tudo, você se nega a deixar tudo o que você aprendeu, e seu legado ser destruído por um Monstro..."); await esperarEnter();
console.log("Puxa o seu último suspiro..."); await esperarEnter();
console.log("O Monstro já enfraquecido diante de tanto tempo em sua força máxima, decai aos pés da resiliência de " +nomeHeroi); await esperarEnter();
console.log(nomeHeroi, ", notando que no pescoço do Monstro havia uma chave que abre o portão! Então você..."); await esperarEnter();

resposta = "";
let temChaveMestra = false;
let contagemSocos = 0;
console.log("0- Dá um chute no Monstro!\n1- Dá um soco no Monstro!\n2- Arranca as chaves do pescoço do Monstro!\n3- Joga o Monstro na ravina");


do{
    resposta = await perguntar("O que você vai fazer?");
    switch(resposta)
    {
        case "0":
            console.log("Você deu um chute no Monstro!"); await esperarEnter();
            break;

        case "1":
            console.log("Você deu um soco no Monstro!"); await esperarEnter();
            if(contagemSocos < 3){
                console.log("Você nocauteou o Monstro!")
            }else{
                contagemSocos++;
            }
            break;

        case "2":
            console.log("Você arrancou as chaves do pescoço do Monstro!"); await esperarEnter();
            if(temChaveMestra == true){
                console.log("Você já pegou as chaves!")
            }else{
                temChaveMestra = true;
            }
            break;

        case "3":
            console.log("Você jogou o monstro no abismo da ravina!"); await esperarEnter();
            break;

        default:
            console.log("Escolha uma ação!"); await esperarEnter();
        break;

    }
}while(resposta != "3");


console.log("------------------- PARTE 6 -------------------\n");


console.log("Após travar uma batalha intensa com o Monstro Guardião do Portão, você finalmente o vence! Assim, seguindo para o portão...");
console.log("Você coloca a mão no bolso..."); await esperarEnter();
if (temChaveMestra == true){
    console.log("Usando as chaves que você arrancou do Monstro você abre o portão e atravessa o portal para o outro mundo. Concluindo sua missão como Herói!"); await esperarEnter();

}else{
    console.log("Você não pegou as chaves do pescoço do Monstro :(\nE não conseguirá abrir o portão para o outro mundo!"); await esperarEnter();
}

console.log("Obrigado por jogar o nosso jogo " +nomeHeroi);
console.log("Ass. João Paulo Silva");


rl.close();
}

main();