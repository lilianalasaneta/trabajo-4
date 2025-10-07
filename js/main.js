let valoresInput = document.querySelectorAll('input[type="text"]')
let valorPesosInput = valoresInput[0]
let valorDolarInput = valoresInput[1]
let resultadoDolar = document.querySelector('p')
let actualizacion = document.querySelector('input[type="checkbox"]')
let fecha = document.querySelector('span')
const url = 'https://api.bluelytics.com.ar/v2/latest'
let interval 

function convertirPesosADolares(){
    let valorPesos = parseFloat(valorPesosInput.value)
    let valorDolar = parseFloat(valorDolarInput.value)
    if(!isNaN(valorPesos) && !isNaN(valorDolar)){
        if(valorDolar == 0){
            resultadoDolar.textContent = `Valor convertido U$D  0.00` 
        }else{
            let resultado = (valorPesos / valorDolar).toFixed(2)
            resultadoDolar.textContent =  `Valor convertido U$D ${resultado}` 
        }
    }else{
        resultadoDolar.textContent =  `Valor convertido U$D  0.00` 
    }
}

function traerValor(){
    const xhr =new XMLHttpRequest()
    xhr.open('get', url)
    xhr.addEventListener('load', () => {
        if(xhr.status == 200){
            const respuesta = JSON.parse(xhr.response)
            valorDolarInput.value = respuesta.blue.value_sell
            const fechaActual = new Date()
            fecha.textContent = fechaActual.toLocaleString()
            convertirPesosADolares()
        }else{
            fecha.textContent = `Error status HTTP ${xhr.status}` 
        }
    })
    xhr.send()
}

function actualizarValor(){
    if(actualizacion.checked){
        interval = setInterval(traerValor, 2000)
    }else{
        clearInterval(interval)
        fecha.textContent = ''
    }
}

valorPesosInput.addEventListener('input', convertirPesosADolares)
valorDolarInput.addEventListener('input', convertirPesosADolares)
actualizacion.addEventListener('change', actualizarValor)
