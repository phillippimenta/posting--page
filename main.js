const form = document.querySelector("#form-post");

const titulo = document.querySelector("#titulo");
const conteudo = document.querySelector("#conteudo");

const tituloRenderizar = document.querySelector("#renderizador-titulo");
const conteudoRenderizar = document.querySelector("#renderizador-conteudo");

const renderizadorId = document.querySelector("#renderizador-id");
const renderizadorUser = document.querySelector("#renderizador-user");

const statusEl = document.querySelector("#status");
const btnEnviar = document.querySelector("#btn-enviar");

const URL = "https://jsonplaceholder.typicode.com/posts";

function setStatus(msg) {
    statusEl.textContent = msg;
}

function setLoading(isLoading) {
    btnEnviar.disabled = isLoading;
    btnEnviar.textContent = isLoading ? "Postando..." : "Postar";
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    // 2.4 Objeto obrigatório (não mudar nomes)
    const data = {
        title: titulo.value,
        body: conteudo.value,
        userId: 1
    };

    setStatus("Enviando para a API...");
    setLoading(true);

    fetch(URL, {
        method: "POST",
        body: JSON.stringify(data),
        headers: { "Content-type": "application/json; charset=UTF-8" }
    })
        .then((response) => {
            if (!response.ok) throw new Error(`Erro HTTP: ${response.status}`);
            return response.json();
        })
        .then((data) => {
            // Renderização do retorno do POST
            tituloRenderizar.innerHTML = data.title;
            conteudoRenderizar.innerHTML = data.body;

            renderizadorId.textContent = `ID: ${data.id ?? "—"}`;
            renderizadorUser.textContent = `UserId: ${data.userId ?? "—"}`;

            setStatus("Post criado e renderizado com sucesso!");
            form.reset();
            titulo.focus();
        })
        .catch((error) => {
            console.error(error);
            setStatus("Ops! Não foi possível postar agora. Tente novamente.");
        })
        .finally(() => {
            setLoading(false);
        });
});
