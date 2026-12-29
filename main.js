/* ============ CONVERTE IMAGEM (.exe) - VERSÃO 1 ============ */
/* Este arquivo abre a janela do programa */
const { app, BrowserWindow } = require("electron");

function criarJanela() {
  const janela = new BrowserWindow({
    /* TAMANHO DA JANELA: troque os números nas duas linhas de baixo */
    width: 620,
    height: 800,
    autoHideMenuBar: true   /* esconde o menu de cima */
  });
  janela.loadFile("index.html");
}

app.whenReady().then(criarJanela);
app.on("window-all-closed", () => app.quit());
