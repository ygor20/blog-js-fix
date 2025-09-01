n
const express = require('express');
const bodyParser = require('body-parser');
const conexao = require('./conexao');
const app = express();


app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// View engine
app.set('view engine', 'ejs');

// Conexão com o banco
conexao.connect((error) => {
    if (error) {
        console.error("Não foi possível conectar ao banco de dados:", error);
        process.exit();
    }
    console.log("Conectado ao banco de dados!");
});

// Simulando blogs (caso o banco ainda não esteja pronto)
const blogs = [
    { titulo: `O Céu está azul`, txtcurto: 'There are many', conteudo: `O céu está azul, limpo e radiante, com poucas nuvens espalhadas.` },
    { titulo: `What is Lorem Ipsum?`, txtcurto: 'text of the printing', conteudo: `Lorem Ipsum is simply dummy and typesetting industry.` },
    { titulo: `Where can I get some?`, txtcurto: 'falando sobre o clima hoje', conteudo: `All the Lorem Ipsum generators on the making this the first true generator on the Internet.` }
];

// Rota principal
app.get('/', (req, res) => {
    res.render('index', { titulo: 'Home', blogs });
});

// Página "Sobre"
app.get('/sobre', (req, res) => {
    res.render('sobre', { titulo: 'Sobre Nós' });
});

// Redirecionamento de rota antiga
app.get('/sobrenos', (req, res) => {
    res.redirect('/sobre');
});

// Página de criação de blog
app.get('/blog/criar', (req, res) => {
    res.render('criar', { titulo: 'Novo Blog' });
});

// Rota POST para criação de blog
app.post('/blog/criar', (req, res) => {
    const { Titulo, Txtcurto, Conteudo } = req.body;

    const sql = "INSERT INTO blog(Titulo, Txtcurto, Conteudo) VALUES (?, ?, ?)";
    conexao.query(sql, [Titulo, Txtcurto, Conteudo], (error, result) => {
        if (error) {
            console.error("Erro ao inserir no banco:", error);
            return res.status(500).send("Erro ao inserir dados");
        }
        res.redirect('/');
    });
});

// Página 404
app.use((req, res) => {
    res.status(404).render('404', { titulo: 'Página não encontrada' });
});

// Iniciar servidor
app.listen(3002, () => {
    console.log("Servidor rodando!");
});