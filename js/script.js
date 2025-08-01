function calcularCombustivel(e) {
    e.preventDefault();

    /* console.log(e);*/

    var inputGasolina = document.getElementById('gasolina');
    var inputEtanol = document.getElementById('etanol');
    var resposta =document.getElementById('resposta');
    var saida='';

    /*Extraindo apenas o valor do input*/
    var valorGasolina = inputGasolina.value;
    var valorEtanol = inputEtanol.value;
    
    //console.log(valorGasolina);
    //console.log(valorEtanol);

    var resultado=valorEtanol/valorGasolina;

    if (resultado<0.7){
        saida='<h3>Abasteça com Etanol</h3>';

    }

    else {
        saida='<h3> Abasteça com Gasolina</h3>';

    }
    resposta.innerHTML=saida; //escreve dentro do html
}