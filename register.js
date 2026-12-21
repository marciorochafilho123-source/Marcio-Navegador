if ("serviceWorker" in navigator) {
  window.addEventListener("load", async () => {
    try {
      await navigator.serviceWorker.register("./sw.js");
      console.log("Marcio Navegador ativado!");
    } catch (error) {
      console.error("Erro ao ativar:", error);
    }
  });
}
