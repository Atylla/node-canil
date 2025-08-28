// import do servidor
import express from 'express';
import helmet from 'helmet';
import mustache from 'mustache-express';

// import de rotas
import mainRoutes from './routes/index.js'

// import do path para que a pasta public se torne acessivel
import path, { dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const server = express();

// Template endine
server.set('view engine', 'mustache');
server.set('views', path.join(__dirname, 'views'));
server.engine('mustache', mustache());

// configurações
server.use(helmet());                                           // config cabeçalho
server.use(express.json());                                     // configo para responstas em JSON
server.use(express.urlencoded({ extended: true }));             // config *RELEMBRAR*
server.use(express.static(path.join(__dirname, '../public')));  // config para tornar a pasta public publica

// Rotas
server.use(mainRoutes);

server.use((req, res) => {
    res.send('pagina nao encontrada')
})


server.listen(process.env.PORT, () => {
    console.log(`servidor ligado na porta: http://localhost:${process.env.PORT}`)
})