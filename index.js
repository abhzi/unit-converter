const convert = document.getElementById("convert-btn")
const input = document.getElementById("input")
const length = document.getElementById("length-output")
const volume = document.getElementById("volume-output")
const mass = document.getElementById("mass-output")


convert.addEventListener('click', function(){
     const value = Number(input.value);

    length.textContent = `${value} meters = ${(value*3.281).toFixed(3)} feet | ${value} feet = ${(value*0.3048).toFixed(3)} meters`
    volume.textContent = `${value} litres = ${(value*0.264).toFixed(3)} gallons | ${value} gallons = ${(value*3.7854).toFixed(3)} litres`
    mass.textContent = `${value} kilogram = ${(value*2.204 ).toFixed(3)} pounds | ${value} pounds = ${(value*0.4536).toFixed(3)} kilograms`
})