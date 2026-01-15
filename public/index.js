document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const nome = document.getElementById("nome").value;
  const cpf = document.getElementById("cpf").value;
  const params = new URLSearchParams(window.location.search);
  const macAddress = params.get("id") || "MAC_NAO_IDENTIFICADO";

  const dados = { nome, cpf, mac: macAddress };

  const response = await fetch("http://localhost:3000/salvar", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(dados),
  });

  if (response.ok) {
    alert("Dados salvos no servidor com sucesso!");
    // window.location.href = window.location.origin + "?status=saved";
  } else {
    alert("Erro ao salvar os dados.");
  }
});
