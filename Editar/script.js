let tarefas = [];
let indiceEditar = -1;

document.getElementById("btnAdicionar").addEventListener('click', function () {
    let valorNome = document.getElementById("nome").value;
    
    if (valorNome === "") {
        alert("Digite um nome!");
        return;
    }

    if (indiceEditar === -1) {
        tarefas.push(valorNome); //cadastra
        document.getElementById("nome").value = "";
    } else {
        tarefas[indiceEditar] = valorNome;
        indiceEditar = -1; 
    }

    listar();
});

document.getElementById("btnListar").addEventListener('click', function () {
 listar();
});

document.getElementById("btnRemover").addEventListener('click', function () {
    let valor = document.getElementById("nome").value.trim();

    const index = tarefas.findIndex(tarefa =>
        tarefa.toLowerCase() === valor.toLowerCase()
    );

    if (index !== -1) {
        tarefas.splice(index, 1);
        document.getElementById("listaTarefas").innerText =
            "Tarefa removida!"
    } else {
        document.getElementById("listaTarefas").innerText =
            "Essa tarefa não existe!";
    }
});

function listar(){
    let lista = document.getElementById("listaTarefas");
    lista.innerHTML = "";
    tarefas.forEach((item,index)=>{
        lista.innerHTML +=`
        <li>${item}
            <button onclick="editar(${index})">Editar</button>
        </li>
        `;
    });
}

function editar(index){
    document.getElementById("nome").value = tarefas[index];
    indiceEditar = index
}
