const buttonSwitch = document.getElementById('switch')
const firstSelect = document.getElementById('firstSelect')
const secondSelect = document.getElementById('secondSelect')
const insertValue = document.getElementById('insertValue')
const buttonConvert = document.getElementById('convert')
const conversionResult = document.getElementById('conversionResult')

const allow = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', ',', '.']

insertValue.addEventListener('keydown', (ev)=>{
    ev.preventDefault()
    if(allow.includes(ev.key)){
        insertValue.value += ev.key
    }
    if(ev.key === 'Backspace') return insertValue.value = insertValue.value.slice(0, -1)
})

buttonSwitch.addEventListener('click', (ev)=>{
    ev.preventDefault()
    let firstSelectValue = firstSelect.value
    firstSelect.value = secondSelect.value
    secondSelect.value = firstSelectValue   
})

buttonConvert.addEventListener('click', ()=>{
    if(firstSelect.value === 'Celsius'){
        const Celsius = {
            'Celsius': v => v,
            'Kelvin': v => v + 273.15,
            'Fahrenheit': v => (v * 9/5) + 32,
            'Rankine': v => (v + 273.15) * 9/5,
            'Reaumur': v => v * 4/5 
        }

        const result = Celsius[secondSelect.value](Number(insertValue.value))
        return conversionResult.textContent = Math.round(result) + ` ${secondSelect.value.split('')[0]}`
    }

    if(firstSelect.value === 'Kelvin'){
        const Kelvin = {
            'Celsius': v => v - 273.15,
            'Kelvin': v => v,
            'Fahrenheit': v => (v - 273.15) * 9/5 + 32,
            'Rankine': v => v * 9/5,
            'Reaumur': v => (v - 273.15) * 4/5 
        }

        const result = Kelvin[secondSelect.value](Number(insertValue.value))
        return conversionResult.textContent = Math.round(result) + ` ${secondSelect.value.split('')[0]}`
    }

    if(firstSelect.value === 'Fahrenheit'){
        const Fahrenheit = {
            'Celsius': v => (v - 32) * 5/9,
            'Kelvin': v => (v - 32) * 5/9 + 273.15,
            'Fahrenheit': v => v,
            'Rankine': v => v + 459.67, 
            'Reaumur': v => (v - 32) * 4/9 
        }

        const result = Fahrenheit[secondSelect.value](Number(insertValue.value))
        return conversionResult.textContent = Math.round(result) + ` ${secondSelect.value.split('')[0]}`
    }

    if(firstSelect.value === 'Rankine'){
            const Rankine = {
            'Celsius': v => (v - 491.67) * 5/9 ,
            'Kelvin': v => v * 5/9,
            'Fahrenheit': v => v - 459.67,
            'Rankine': v => v,
            'Reaumur': v => (v - 459.67) * 4/9 
        }

        const result = Rankine[secondSelect.value](Number(insertValue.value))
        return conversionResult.textContent = Math.round(result) + ` ${secondSelect.value.split('')[0]}`
    }

    if(firstSelect.value === 'Reaumur'){
        const Reaumur = {
            'Celsius': v => v * 5/4,
            'Kelvin': v => v * 5/4 + 273.15,
            'Fahrenheit': v => v * 9/4 + 32,
            'Rankine': v => v * 9/4 + 491.67,
            'Reaumur': v => v 
        }

        const result = Reaumur[secondSelect.value](Number(insertValue.value))
        return conversionResult.textContent = Math.round(result) + ` ${secondSelect.value.split('')[0]}`
    }
})

