// script.js
function adicionarAoCarrinho(id) {
    fetch('/api/carrinho', {
        method: 'POST',
        body: JSON.stringify({ produto_id: id })
    }).then(res => alert("Produto adicionado!"));
}
