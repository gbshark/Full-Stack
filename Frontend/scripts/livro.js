// Obtém a string de consulta da URL
const querystring = window.location.search;

// Cria um objeto URLSearchParams a partir da string de consulta
const params = new URLSearchParams(querystring);

// Obtém o Valor do parâmetro 'id'
const id = params.get('id');

const container = document.getElementById("container");

fetch("http://localhost:3000/livros/" + id)
    .then(response => response.json())
    .then(response => {
        document.title = response.nome;

        const div = document.createElement("div");
        const div2 = document.createElement("div");

        const nome = document.createElement("h2");
        const imagem = document.createElement("img");
        const preco = document.createElement("p");
        const descricao = document.createElement("p");

        // Criação do botão de excluir
        const btnExcluir = document.createElement("button");
        btnExcluir.setAttribute("id", "btnExcluir");
        btnExcluir.innerText = "Excluir Livro";
        
        btnExcluir.addEventListener("click", () => {
            // Adicionei uma confirmação para não apagar sem querer
            if (confirm("Tem certeza que deseja excluir este livro?")) {
                fetchExcluir();
            }
        });

        nome.innerText = response.nome;
        preco.innerText = "R$ " + response.preco;
        imagem.src = response.imagem;
        descricao.innerText = response.descricao;

        div.appendChild(imagem);

        div2.appendChild(nome);
        div2.appendChild(preco);
        div2.appendChild(descricao);
        
        // --- AQUI ESTAVA O ERRO: Faltava adicionar o botão na div2 ---
        div2.appendChild(btnExcluir); 

        container.appendChild(div);
        container.appendChild(div2);
    })
    .catch(err => console.error("Erro ao carregar livro:", err));

function fetchExcluir() {
    fetch("http://localhost:3000/livros/" + id, {
        method: "DELETE"
    })
    .then(response => response.json())
    .then(response => {
        alert(response.message);
        // Redireciona para a página inicial após a exclusão
        window.location.href = "index.html"; 
    })
    .catch(err => console.error("Erro ao excluir:", err));
}