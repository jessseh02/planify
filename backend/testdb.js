const connectDB = require('./db/connection');

console.log('Testando conexão com o banco de dados...');

// Tenta conectar ao banco de dados
connectDB()
  .then(() => {
    console.log('Teste concluído com sucesso! A conexão está funcionando.');
    process.exit(0);
  })
  .catch((error) => {
    console.error('Falha no teste de conexão:', error);
    process.exit(1);
  });