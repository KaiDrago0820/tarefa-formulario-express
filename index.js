const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

let fornecedores = [];

// Página inicial
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Página de cadastro
app.get('/fornecedor', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'fornecedor.html'));
});

// Processar formulário
app.post('/cadastrar', (req, res) => {
  const { cnpj, razao, fantasia, endereco, cidade, uf, cep, email, telefone } = req.body;
  let erros = [];

  if (!cnpj) erros.push('CNPJ');
  if (!razao) erros.push('Razão Social');
  if (!fantasia) erros.push('Nome Fantasia');
  if (!endereco) erros.push('Endereço');
  if (!cidade) erros.push('Cidade');
  if (!uf) erros.push('UF');
  if (!cep) erros.push('CEP');
  if (!email) erros.push('E-mail');
  if (!telefone) erros.push('Telefone');

  if (erros.length > 0) {
    return res.send(`
      <h2>Campos obrigatórios não preenchidos:</h2>
      <p>${erros.join(', ')}</p>
      <a href="/fornecedor">Voltar</a>
    `);
  }

  fornecedores.push({ cnpj, razao, fantasia, endereco, cidade, uf, cep, email, telefone });

  let listaHTML = '<h2>Fornecedores Cadastrados</h2><ul>';
  fornecedores.forEach(f => {
    listaHTML += `<li>${f.razao} (${f.cnpj}) - ${f.cidade}/${f.uf}</li>`;
  });
  listaHTML += '</ul><a href="/fornecedor">Voltar</a>';

  res.send(listaHTML);
});

// Página de login
app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

// Processar login (sem validação real)
app.post('/login', (req, res) => {
  const { usuario, senha } = req.body;
  if (usuario && senha) {
    res.send('<h2>Login efetuado com sucesso!</h2><a href="/">Voltar ao menu</a>');
  } else {
    res.send('<h2>Falha no login. Preencha todos os campos.</h2><a href="/login">Voltar</a>');
  }
});

// Logout
app.get('/logout', (req, res) => {
  res.send('<h2>Logout efetuado com sucesso!</h2><a href="/">Voltar ao menu</a>');
});

app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));
module.exports = app;
