// try{
//   //Tenta algo
// } catch(error){
//   //Captura o erro para tratar
//   console.log("Erro", error)
// } finally{
//   //Sempre executa
// }

let result = 1;

try {
  if (result === 0) {
    throw new Error("O valor é zero");
  }
} catch (error) {
  console.log("Ocorreu um erro", error);
} finally {
  console.log("Finalizou o try catch");
}
