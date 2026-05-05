import * as http from "http";
import { app } from "./app";

// Define a porta com um fallback (valor padrão)
const port = process.env.PORT || 3333;

const server = http.createServer(app);

server.listen(port, () => {
  // Use a variável 'port' aqui para o log não ser undefined
  console.log(`🔥 Servidor iniciado na porta ${port}`);
});