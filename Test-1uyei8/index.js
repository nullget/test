function renameLayerNames() {
  return window.require("photoshop").core.executeAsModal(
    () => {
      // now, we have write-access

      const app = window.require("photoshop").app;

     app.activeDocument.layers.forEach((layer) => {
    // Regular Expression that searches for the layer's name
    // without a previously appended layer opacity.
    // Cf. https://regex101.com/r/iWF1Yw/1
    const regExp = /^(.*?)( \(\d+ %\))?$/;
    const baseName = layer.name.match(regExp)[1];
    layer.name = `${baseName} (${layer.opacity} %)`;
});

    },
    {
      commandName: "Rename layers",
    }
  );
}

document
  .getElementById("btnRename")
  .addEventListener("click", renameLayerNames);
