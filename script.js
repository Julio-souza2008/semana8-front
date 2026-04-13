function cadastrar() {
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const cpf = document.getElementById("cpf").value;
    const telefone = document.getElementById("telefone").value;
  
    const resultado = document.getElementById("resultado");
  
    // limpa mensagens anteriores
    resultado.innerHTML = "";
  
    // validação
    if (nome === "" || email === "" || cpf === "" || telefone === "") {
      const erro = document.createElement("p");
      erro.textContent = "Preencha todos os campos!";
      erro.style.color = "red";
      resultado.appendChild(erro);
      return;
    }
  
    // sucesso
    const p = document.createElement("p");
    p.textContent = "Cadastro realizado com sucesso!";
    p.style.color = "green";
  
    resultado.appendChild(p);
  }