const oblicz_btn = document.querySelector("#przycisk")

oblicz_btn.addEventListener("click", (e) => {
    e.preventDefault()


     const miejsce = document.querySelector("#miejsce_js").value
     const liczba = document.querySelector("#osoby.js").value
     const dzieci = document.querySelector("#osoby2").value
     const data = document.querySelector("data_js").value
     const ulga = document.querySelector("input[name='ulga']:checked").value

     const koszta = document.querySelector('#koszta_span')
     const dzien = document.querySelector('#dzien_span')

     dzien.textContent = "data"

     koszta.textContent = 10000 * (ulga*0.01) + "zł"
})