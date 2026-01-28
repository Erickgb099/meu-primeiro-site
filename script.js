const botao = document.getElementById('botaoBoasVindas');

botao.addEventListener('click', function() {
    let nomeVisitante = prompt("Qual é o seu nome?");
    
    if (nomeVisitante) {
        alert("Olá, " + nomeVisitante + "!");
        // A MUDANÇA OCORRE AQUI:
        document.body.style.backgroundColor = "yellow";
    }
});