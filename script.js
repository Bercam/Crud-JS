const inputValor = document.getElementById('valor');
const inputPosicao = document.getElementById('posicao');
const botaoAdicionar = document.getElementById('btn-adicionar');
const botaoRemover = document.getElementById('btn-remover');
const botaoAtualizar = document.getElementById('btn-atualizar');
const lista = document.getElementById('lista-resultados');

// Escuta o clique no botão
botaoAdicionar.addEventListener('click', () => {
    if (inputValor.value === '') {
        alert('Digite um valor!');
        return;
    }

    const li = document.createElement('li');
    li.textContent = inputValor.value; // Corrigido: usando .value
    lista.appendChild(li);

    inputValor.value = ''; // Limpa o campo
});

// 2. Remover Caixa da posição selecionada
botaoRemover.addEventListener('click', () => {
    const pos = Number(inputPosicao.value) - 1; // -1 porque a lista no JS começa em 0
    const itens = lista.children; // Pega todos os <li> que estão dentro da <ul>

    if (pos < 0 || pos >= itens.length || inputPosicao.value === '') {
        alert('Posição inválida!');
        return;
    }

    itens[pos].remove(); // Remove o <li> daquela posição
    inputPosicao.value = '';
});

// 3. Atualizar Caixa da posição selecionada
botaoAtualizar.addEventListener('click', () => {
    const pos = Number(inputPosicao.value) - 1;
    const itens = lista.children;

    if (pos < 0 || pos >= itens.length || inputPosicao.value === '') {
        alert('Posição inválida!');
        return;
    }

    if (inputValor.value === '') {
        alert('Digite o novo valor!');
        return;
    }

    itens[pos].textContent = inputValor.value; // Troca o texto do <li> existente
    inputPosicao.value = '';
    inputValor.value = '';
});