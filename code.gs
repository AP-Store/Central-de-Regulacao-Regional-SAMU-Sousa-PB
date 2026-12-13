function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('SAMU 192 Sousa-PB | Central de Links Operacionais')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1.0, maximum-scale=1.0');
}
