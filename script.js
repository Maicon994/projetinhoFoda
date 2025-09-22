function somar(){
    const numero1 = window.document.getElementById("numero1").value
    const numero2 = window.document.getElementById("numero2").value

    const valor1 = parseInt(numero1)
    const valor2 = parseInt(numero2)

    if (isNaN(valor1) || isNaN(valor2)){
        window.document.getElementById('resultado').innerHTML = "<i> Digite um valor querido! </i>"
        return;
    }

    const resultado = valor1 + valor2
    
    console.log(resultado)
      window.document.getElementById('resultado').innerHTML = `O resultado da soma é <strong> ${resultado} </strong>`
   }
function  subtrair(){
    const numero1 = window.document.getElementById("numero1").value
    const numero2 = window.document.getElementById("numero2").value

    const valor1 = parseInt(numero1)
    const valor2 = parseInt(numero2)

    if (isNaN(valor1) || isNaN(valor2)){
        window.document.getElementById('resultado').innerHTML = "<i> Digite um valor querido! </i>"
        return;
    }

    const resultado = valor1 - valor2
    
    console.log(resultado)
      window.document.getElementById('resultado').innerHTML = `O resultado da subtração é <strong> ${resultado} </strong>`
   }
function multiplicar(){
    const numero1 = window.document.getElementById("numero1").value
    const numero2 = window.document.getElementById("numero2").value
      const valor1 = parseInt(numero1)
      const valor2 = parseInt(numero2)
      if (isNaN(valor1) || isNaN(valor2)){
        window.document.getElementById('resultado').innerHTML = "<i> Digite um valor querido! </i>"
        return;
    }
      const resultado = valor1 * valor2
      console.log(resultado)
      window.document.getElementById('resultado').innerHTML = `O resultado da multiplicação é <strong> ${resultado} </strong>`
   }
function dividir(){
    const numero1 = window.document.getElementById("numero1").value
    const numero2 = window.document.getElementById("numero2").value
      const valor1 = parseInt(numero1)
      const valor2 = parseInt(numero2)
      if (isNaN(valor1) || isNaN(valor2)){
        window.document.getElementById('resultado').innerHTML = "<i> Digite um valor querido! </i>"
        return;
    }
      const resultado = valor1 / valor2
      console.log(resultado)
      window.document.getElementById('resultado').innerHTML = `O resultado da divisão é <strong> ${resultado} </strong>`
   }
function potencia(){
      const numero1 = window.document.getElementById("numero1").value
      const numero2 = window.document.getElementById("numero2").value
      const valor1 = parseInt(numero1)
      const valor2 = parseInt(numero2)
      if (isNaN(valor1) || isNaN(valor2)){
        window.document.getElementById('resultado').innerHTML = "<i> Digite um valor querido! </i>"
        return;
    }
      const resultado = valor1 ** valor2
      console.log(resultado)
      window.document.getElementById('resultado').innerHTML = `O resultado da potência é <strong> ${resultado} </strong>`
   }
function resto(){
      const numero1 = window.document.getElementById("numero1").value
      const numero2 = window.document.getElementById("numero2").value
      const valor1 = parseInt(numero1)
      const valor2 = parseInt(numero2)
      if (isNaN(valor1) || isNaN(valor2)){
        window.document.getElementById('resultado').innerHTML = "<i> Digite um valor querido! </i>"
        return;
    }
      const resultado = valor1 % valor2
      console.log(resultado)
      window.document.getElementById('resultado').innerHTML = `O resultado do resto da divisão é <strong> ${resultado} </strong>`
}
    