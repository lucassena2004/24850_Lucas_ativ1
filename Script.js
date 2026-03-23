function mostrarNome() {
    const nome = prompt("Digite seu nome: ");
    if (nome){
    document.getElementById("nome").textContent = nome;
    }
}

mostrarNome();