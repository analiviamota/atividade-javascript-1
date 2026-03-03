function simularCheckout() {

    const livro = {
        titulo: "JavaScript Avançado",
        categoria: "Adulto",
        estoque: 2,
        isDisponivel: true
    };

    let nomeUsuario = "Carlos Oliveira";
    let idadeUsuario = 20;
    let temMultaPendente = false;
    let quantidadeLivrosPossuidos = 1;

    let podeAlugar =
        livro.isDisponivel &&
        !temMultaPendente &&
        (livro.categoria !== "Adulto" || idadeUsuario >= 18) &&
        quantidadeLivrosPossuidos < 3;

    const diasAtraso = 7;
    const valorDaMulta = diasAtraso * 2.50;

    const resultadoDiv = document.getElementById("resultado");

    if (podeAlugar) {
        resultadoDiv.innerHTML = `
            <div class="resultado aprovado">
                STATUS: APROVADO ✅ <br><br>
                Usuário: ${nomeUsuario} <br>
                Livro: ${livro.titulo} <br>
                Multa quitada: R$ ${valorDaMulta.toFixed(2)}
            </div>
        `;
    } else {
        resultadoDiv.innerHTML = `
            <div class="resultado negado">
                STATUS: NEGADO ❌ <br><br>
                Verifique as regras de empréstimo.
            </div>
        `;
    }
}