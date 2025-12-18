let itens = [];


itens.push({
produto,
qtd,
valor,
categoria,
comprado: false
});


produtoEl.value = '';
qtdEl.value = '';
valorEl.value = '';


salvarItens();
}


// ====== DEFINIR VALOR DEPOIS ======
function definirValor(index, campo) {
const v = parseFloat(campo.value);
if (isNaN(v)) return;
itens[index].valor = v;
salvarItens();
}


// ====== MARCAR COMPRADO ======
function marcar(index) {
itens[index].comprado = !itens[index].comprado;
salvarItens();
}


// ====== EXCLUIR ======
function excluir(index) {
itens.splice(index, 1);
salvarItens();
}


// ====== SALVAR ======
function salvarItens() {
localStorage.setItem('itens', JSON.stringify(itens));
atualizar();
}


// ====== ATUALIZAR TELA ======
function atualizar() {
const lista = document.getElementById('lista');
lista.innerHTML = '';


let total = 0;


itens.forEach((i, idx) => {
const subtotal = i.valor !== null ? i.qtd * i.valor : 0;
if (i.valor !== null) total += subtotal;


const li = document.createElement('li');
if (i.comprado) li.classList.add('comprado');


let valorHTML;
if (i.valor === null) {
valorHTML = `<input type="number" step="0.01" placeholder="Informar valor" value="" onchange="definirValor(${idx}, this)">`;
} else {
valorHTML = `${i.qtd} x R$ ${i.valor.toFixed(2)} = R$ ${subtotal.toFixed(2)}`;
}


li.innerHTML = `
<span>
<input type="checkbox" ${i.comprado ? 'checked' : ''} onchange="marcar(${idx})" />
[${i.categoria}] ${i.produto} - ${valorHTML}
</span>
<span class="excluir" onclick="excluir(${idx})">❌</span>
`;


lista.appendChild(li);
});


document.getElementById('total').innerText = total.toFixed(2);
document.getElementById('totalFooter').innerText = total.toFixed(2);
document.getElementById('saldo').innerText = (orcamento - total).toFixed(2);
document.getElementById('orcamento').value = orcamento || '';
}


// ====== INICIAR ======
carregarDados();