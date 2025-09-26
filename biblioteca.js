 const prompt = require('prompt-sync')();

catalogo = [];

function menu (){
    
    console.log("--------------------------------");
    console.log("|       Sistema Bilioteca      |");
    console.log("--------------------------------");
    console.log("| 1 - Cadastrar                |");
    console.log("| 2 - Listar                   |");
    console.log("| 3 - Buscar                   |");
    console.log("| 4 - Editar                   |");
    console.log("| 5 - Remover                  |");
    console.log("| 6 - Alterar Disponibilidade  |");
    console.log("| 0 - Sair                     |");
    console.log("--------------------------------");


};

function adicionarLivro (titulo, autor, anoPublicacao, genero) {

    let livro = {
        titulo,
        autor,
        anoPublicacao, 
        genero,
        disponibilidade: "Disponível"
    };
    catalogo.push(livro);
}

function listarLivros() {
    console.log("📚 Catálogo de Livros:");
    console.log(catalogo);
}

function buscarLivro () {
    console.log("📚 Buscar Livros: ");

    let resposta = prompt("Digite sua busca: ");


    const resultados = catalogo.filter(livro =>
        livro.titulo.toLowerCase().includes(resposta.toLowerCase())
    );

    if(resultados.length === 0){
            console.log("Nenhum resultado encontrado!"); 
    } else {
        console.log("\n📚 Resultado da busca:");
        resultados.forEach(livro => {
            console.log(`${livro.titulo} - ${livro.autor}\n${livro.anoPublicacao} - ${livro.genero}\n${livro.disponibilidade}`);
    });
    }

}

function editarLivro(titulo, autor, anoPublicacao, genero){
    catalogo.forEach((livro, index) =>{
        console.log(`${index}: ${livro.titulo} - ${livro.autor}\n${livro.anoPublicacao} - ${livro.genero}\n${livro.disponibilidade}`);
    })

}
function alterarDisponibilidade(){
    
}
function removerLivro(){
    
}

module.exports = {
    menu,
    adicionarLivro,
    listarLivros,
    buscarLivro,
    editarLivro,
    alterarDisponibilidade,
    removerLivro
};