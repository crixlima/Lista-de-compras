const lista  = document.querySelector(".card-list");
const alerta = document.querySelector(".alert");
const form   = document.querySelector(".item-form");
const campo  = document.querySelector(".item-form input");

const itens = []; 


form.addEventListener("submit", (event) => {
    event.preventDefault();          // impede a página de recarregar
    
    const texto = campo.value.trim();   // pega o texto e tira espaços das pontas
    if (texto === "") return;           // se estiver vazio, não faz nada

    itens.push(texto);                  // guarda no array
    campo.value = "";                   // limpa o campo
    renderizar();                       // desenha a lista
});

const btnFechar = document.querySelector(".btn-fechar");

btnFechar.addEventListener("click", () => {
    alerta.classList.add("hide");
});

function renderizar() {
    lista.innerHTML = "";               // limpa a lista antes de desenhar

    itens.forEach((texto) => {
        const li = document.createElement("li");

        li.innerHTML = `
            <label class="item-list">
                <input type="checkbox" name="itens" />
                <span></span>
            </label>
            <button type="button" class="btn-remover" aria-label="Remover item">
                <img src="./assets/icons/lixeira.svg" alt="">
            </button>

        `;

        li.querySelector("span").textContent = texto;   // coloca o texto com segurança

        const btnRemover = li.querySelector(".btn-remover");
        btnRemover.addEventListener("click", () => {
            const indice = itens.indexOf(texto);  // encontra o índice do item
            itens.splice(indice, 1);              // remove o item do array
            renderizar();
            alerta.classList.remove("hide");
        });
        
        lista.appendChild(li);
     
    });

    // mostra a lista se houver itens, esconde se estiver vazia
    lista.classList.toggle("hide", itens.length === 0);
}

renderizar();  // desenha a lista inicialmente, mesmo que vazia