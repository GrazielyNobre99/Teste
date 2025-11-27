
// ---------- Inicialização ----------
let alunos = JSON.parse(localStorage.getItem("alunos")) || [];

const form = document.querySelector(".formControle");
const tabela = document.getElementById("tabela").querySelector("tbody");
const limpar = document.getElementById("limpar");

// ---------- Funções ----------
function salvarNoLocalStorage() {
    localStorage.setItem("alunos", JSON.stringify(alunos));
}

function atualizarTabela() {
    tabela.innerHTML = "";
    alunos.forEach((aluno, index) => {
        const media = ((parseFloat(aluno.nota1) + parseFloat(aluno.nota2)) / 2).toFixed(2);

        let situação;
        if (media >= 7) {
            situação = "Aprovado";
            classe = "aprovado"
        } else {
            situação = "Reprovado";
            classe = "reprovado"
        }
        const linha = `
                <tr class="${classe}">
                    <td>${index + 1}</td>
                    <td>${aluno.nome}</td>
                    <td>${aluno.nota1}</td>
                    <td>${aluno.nota2}</td>
                    <td>${aluno.discplina}</td>
                    <td>${aluno.professor}</td>
                    <td>${media}</td>
                    <td>${situação}</td>
                    <td><input type="checkbox" class="checkAluno" data-index="${index}"></td>
                </tr>`;
        tabela.innerHTML += linha;
    });
}

const btnRemover = document.getElementById("removerSelecionados");

btnRemover.addEventListener("click", () => {
    const selecionados = document.querySelectorAll(".checkAluno:checked");

    if (selecionados.length === 0) {
        alert("Nenhum aluno selecionado!");
        return;
    }

    if (confirm("Deseja realmente remover os alunos selecionados?")) {
        // Filtra os alunos que não estão selecionados
        const indicesRemover = Array.from(selecionados).map(chk => parseInt(chk.dataset.index));
        alunos = alunos.filter((_, index) => !indicesRemover.includes(index));

        salvarNoLocalStorage();
        atualizarTabela();
    }
});


// ---------- Eventos ----------
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nome = document.getElementById("nomeAluno").value.trim();
    const nota1 = document.getElementById("nota1").value;
    const nota2 = document.getElementById("nota2").value;
    const discplina = document.getElementById("discplina").value;
    const professor = document.getElementById("professor").value;


    // Validação simples
    if (!nome || nota1 === "" || nota2 === "") {
        alert("Preencha todos os campos!");
        return;
    }

    alunos.push({ nome, nota1, nota2, discplina, professor });
    salvarNoLocalStorage();
    atualizarTabela();
    form.reset();
});

limpar.addEventListener("click", () => {
    if (confirm("Deseja realmente limpar a lista?")) {
        alunos = [];
        salvarNoLocalStorage();
        atualizarTabela();
    }
