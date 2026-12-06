const { contextBridge } = require("electron");

/* Marca a janela nativa para a interface: com ela, o ResoluteFlow desenha os
   sites com o Chromium dentro da própria janela, em vez de tentar incorporar
   por iframe (que os sites bloqueiam). */
contextBridge.exposeInMainWorld("rfDesktop", {
  native: true,
  version: process.versions.electron,
});