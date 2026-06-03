// Importa a conexão com o banco de dados
const conexao = require("../config/database")

// Função responsável por cadastrar um novo usuário
async function cadastrarFuncionario(req, res) {
    try {
        // Captura os dados enviados pelo formulário de cadastro
        const {nome, cargo, salario} = req.body;

        // Valida se todos os campos foram preenchidos
        if(!nome || !cargo || !salario) {
            return res.send(`
                <h1>Erro no cadastro</h1>
                <p>Preencha todos os campos</p>
                <a href="/cadastro-funcionario.html">Voltar</a>
                `);
        }

        // Cadastrando o usuário no banco de dados
        await conexao.query(
            "INSERT INTO funcionarios (nome, cargo, salario) VALUES (?, ?, ?)",
            [nome, cargo, salario]
        );
        // Redirecionando para o cadastro-funcionario com mensagem de cadastro efetuado com sucesso
        res.redirect("/cadastro-funcionario.html?cadastro=sucesso");
    } catch (erro){
        console.log("Erro ao cadastrar usuário", erro);
        res.send("Erro ao cadastrar usuário");
    }
};

// Função responsável por listar os funcionários cadastrados
// async function listarFuncionarios(req, res) {
//     try {

//         const [funcionarios] = await conexao.query(
//             "SELECT * FROM funcionarios"
//         );

//         let htmlFuncionarios = "";

//         funcionarios.forEach(funcionario => {
//             htmlFuncionarios += `
//                 <tr>
//                     <td>${funcionario.id}</td>
//                     <td>${funcionario.nome}</td>
//                     <td>${funcionario.cargo}</td>
//                     <td>R$ ${funcionario.salario}</td>

//                     <td>
//                         <a href="/excluir/${funcionario.id}">
//                             Excluir
//                         </a>
//                     </td>
//                 </tr>
//             `;
//         });

//         res.send(`
//             <h1>Funcionários cadastrados</h1>

//             <table border="1" cellpadding="10">
//                 <tr>
//                     <th>ID</th>
//                     <th>Nome</th>
//                     <th>Cargo</th>
//                     <th>Salário</th>
//                     <th>Ações</th>
//                 </tr>

//                 ${htmlFuncionarios}
//             </table>

//             <br>

//             <a href="/cadastro-funcionario.html">
//                 Voltar
//             </a>
//         `);

//     } catch (erro) {
//         console.log(erro);
//         res.send("Erro ao listar funcionários");
//     }
// }

// Função responsável pela exclusão de funcionários cadastrados
// async function excluirFuncionario(req, res) {

//     try {

//         const { id } = req.params;

//         await conexao.query(
//             "DELETE FROM funcionarios WHERE id = ?",
//             [id]
//         );

//         res.redirect("/funcionarios");

//     } catch (erro) {

//         console.log(erro);

//         res.send("Erro ao excluir funcionário");
//     }
// }


// Função responsável por exibir a página de sucesso
function exibirSucesso(req, res) {
    const nome = req.query.nome;

    res.redirect("/funcionarios");
}

// Permite
module.exports = {
    cadastrarFuncionario
    // listarFuncionarios,
    // excluirFuncionario
};