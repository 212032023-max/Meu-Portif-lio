const botao = document.getElementById("mostrarImagem");
const container = document.getElementById("imagemContainer");
const imagem = document.getElementById("imagem");

botao.addEventListener("click", function() {

    if (container.style.display === "none") {
        container.style.display = "block";
        botao.textContent = "Esconder Imagem";
        imagem.src = "https://picsum.photos/400/300?random=" + new Date().getTime();
    } else {
        container.style.display = "none";
        botao.textContent = "Mostrar Imagem";
    }

});