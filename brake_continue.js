let carros_estacionados=0;
const limitemaximo=7;
   console.log("---iniciando verificação de vagas---");
for(let vaga=1;vaga<=10;vaga++){
    if(vaga===3||vaga===4||vaga===7){
        console.log(`vaga ${vaga}:[interditada]-Pulando...`);
    continue;}
    carros_estacionados++;
    console.log(`vaga ${vaga}:[livre]->carro estacionada!(total:${carros_estacionados}`);
    if(carros_estacionados===limitemaximo){
        console.log("---limite atingido!fechar portão---");
        break;}
    }
        console.timeLog("relatorio final:operação de entrada encerrada");

