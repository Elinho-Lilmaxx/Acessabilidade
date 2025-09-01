document.addEventListener('DOMcontentLoaded', function(){
 const botaoDeAcessibilidade = document.getElementById('Botao-Acessibilidade');
 const OpçoesDeAcessibilidade = document.getElementById('Opçoes-Acessibilidade')

botaoDeAcessibilidade.addEventListener('click', function(){
  botaoDeAcessibilidade.classList.toggle('rotacao-botao')
  opçõesDeAcessibilidade.classList.toggle('apresenta-lista')
})

 const aumentaFonteBotao = document.getElementById('Aumentar-Fonte');
 const diminuiFonteBotao = document.getElementById('Diminuir-Fonte');

  let tamanhoAtualFonte = 1;

  
  aumentaFonteBotao.addEventListener('click', function(){
    tamanhoAtualFonte += 0.1;
    document.body.style.fontSize = `${tamanhoAtualFonte}rem`



  diminuiFonteBotaoFonteBotao.addEventListener('click'), function(){
    tamanhoAtualFonte += 0.1;
    document.body.style.fontSize = `${tamanhoAtualFonte}rem`



      }  
})
})