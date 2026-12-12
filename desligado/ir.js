// O PMO mudou de endereço: https://pmo.sktecnologia.com.br — este app (2.x, v3 e V4) foi desligado em 11/12/2026.
// Leva para o app novo mantendo a rota (#/...), que é a mesma da V4. Arquivo próprio por causa da CSP (sem script inline).
(function () {
  var h = location.hash || '';
  location.replace('https://pmo.sktecnologia.com.br/' + (/^#\//.test(h) ? h : ''));
})();
