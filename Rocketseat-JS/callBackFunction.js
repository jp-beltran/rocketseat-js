const execute = (taskName, callback) => {
  console.log("Executando a tarefa", taskName);
  callback();
};

execute("Minha Tarefa", () => {
  console.log("Função callback executada.");
});


