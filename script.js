let lista = [];
let total = 1;

function adicionar(preco, nome) {
  lista.push(nome);
  total += preco;
  document.getElementById('total-carrinho').textContent = lista.length;
  document.getElementById('valor-carrinho').textContent = 'R$ ' + total.toFixed(2).replace('.', ',');
  document.getElementById('valor-carrinho-2').textContent = 'R$ ' + total.toFixed(2).replace('.', ',');
  document.getElementById('lista-pedido').textContent = lista.join(', ');
}

function finalizar() {
  if (lista.length === 0) {
    alert('Carrinho vazio!');
  } else {
    alert('Pedido confirmado: ' + lista.join(', ') + ' - Total: R$ ' + total.toFixed(2));
    lista = [];
    total = 0;
    document.getElementById('total-carrinho').textContent = '0';
    document.getElementById('valor-carrinho').textContent = 'R$ 0,00';
    document.getElementById('valor-carrinho-2').textContent = 'R$ 0,00';
    document.getElementById('lista-pedido').textContent = 'Nenhum item ainda';
  }
}

function buscar() {
  let termo = document.getElementById('busca').value.toLowerCase();
  let itens = document.querySelectorAll('.item');
  let achou = false;
  itens.forEach(function(item) {
    let nome = item.getAttribute('data-nome');
    if (nome.includes(termo)) {
      item.style.display = 'block';
      achou = true;
    } else {
      item.style.display = 'none';
    }
  });
  document.getElementById('sem-resultado').style.display = achou ? 'none' : 'block';
}

document.getElementById('busca').addEventListener('input', buscar);
