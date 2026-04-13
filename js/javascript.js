/* MOSTRAR ARCHIVO JSON EN SECCION NOTICIAS DEL HTML */
const contenedor = document.getElementById('noticias-json');

fetch('./JSON/news.json')
    .then(response => response.json())
    .then(data => {
        data.noticias.forEach(noticias => {
            contenedor.innerHTML += `
            <h2>${noticias.deportes}</h2>`

            noticias.contenido.forEach(sport =>{
                contenedor.innerHTML += `<p>${sport.titulo}</p>
                <p>${sport.parrafo}</p>`
            })
        })
    })
/*    GALERÍA DINÁMICA    */ 

const scrollCard = document.querySelectorAll
('.card-scroll, .container-him, .container-her, .airking, .deepsea, .explorer, .gmtmaster, .landweller, .submariner, .lady1, .lady2, .lady3, .lady4, .lady5, .lady6')

function mostrarCards(){
    const altura = window.innerHeight * 0.8

    scrollCard.forEach(card => {
    const cardTop = card.getBoundingClientRect().top

        if(cardTop < altura) {
            card.classList.add('show')
        } else {
            card.classList.remove('show')
        }
    })
}

window.addEventListener('scroll', mostrarCards)

mostrarCards()

/*    VALIDACIÓN DEL FORMULARIO   */ 

function validarForm(){
    var ok = "si";
    mensaje = "";
    tlf = /^(6|7)[0-9]{8}$/ //6,7 comienzo del número; 0-9 números correctos (del 0 al 9); {8} número de dígitos posibles.
    correo = /^(.+@.+..+)$/
    const acepto = document.getElementById('aceptacion');

    //Comprobamos que nombre y apellidos no queden en blanco ni contengan números
    if(document.getElementById('nombre').value == "" || document.getElementById('apellidos').value == "") {
        ok = "no";
        alert(mensaje + 'El nombre  y/o los apellidos no pueden estar vacío')
    } else {
        if(isNaN(document.getElementById('nombre').value) || isNaN(document.getElementById('apellidos').value)) {
            ok = "si";
        } else {
            ok = "no";
            alert(mensaje + 'El nombre y/o los apellidos no pueden contener números')
        }
    }
    document.getElementById('nombre').value="", document.getElementById('apellidos').value="";

    //Verificamos el  Teléfono 
    if(!tlf.test(document.getElementById('tlf').value)){
        ok = "no";
        alert(mensaje + 'El número introducido no es válido');
    }else{
        ok ="sí";
    }
    document.getElementById('tlf').value ="";

    //Verificamos el correo electrónico
    if(!correo.test(document.getElementById('correo').value)){
        ok = "no";
        alert(mensaje + 'Correo electrónico no válido');
    }else{
        ok = "sí";
    }
    document.getElementById('correo').value="";

    //Validamos checkbox
   if(acepto.checked == false){
    alert('Debes aceptar los términos y condiciones');
   } else{
    alert('Formulario enviado correctamente')
   }
   
        
}
function mostrarResumen(){
    var selects = document.querySelectorAll('.producto');
    var valores = []; //se guardan los valores seleccionados
    var total = 0;

    selects.forEach(function(select){ //recorre uno por uno todos los select
        if(select.value !==""){//comprueba que los select tengan valor y evita guardar opciones vacías
            valores.push(select.value);//añade el value del select al array
            var opcion = select.options[select.selectedIndex];//toma la opción seleccionada del option
            var precio = opcion.dataset.precio;//coge del option seleccionado el valor de data-precio y lo guarda en la variable precio

            total += parseFloat(precio);
        }
    });
    //muestra el resultado en el input
    document.getElementById('resumen').value = valores.join(" - ");
    document.getElementById('total-pago').value = total + "€";
}

//Botón resetear formulario

function borrarForm(){
    const form = document.getElementById('formulario-datos');
    const form2 = document.getElementById('formulario-select', 'options-lady', 'plazo-entrega', 'acabado');
    const total = document.getElementById('total-pago');
    const check = document.getElementById('aceptacion');
    //reseteo de campos input
    form.querySelectorAll('input').forEach(input => {
        if(input.value != ""){
            input.value = "";
        }
    })

    //reseteo de listas desplegables e input del presupuesto
    form2.querySelectorAll('select').forEach(select => {
        select.selectedIndex = 0;
        total.value = "";
    })
    
    //reseteo del checkbox de los términos y condiciones de uso
    if(aceptacion.checked == true){
        aceptacion.checked = false;
    }
   
}


// MAPA DINÁMICO OPENSTREETMAPS

let options = {
    enableHighAccuracy : true,
    timeout : 5000,
    maximumAge: 0
}


if(navigator.geolocation){
    navigator.geolocation.getCurrentPosition(
        succes, 
        error, 
        options
    );

}else{
    alert('Los servicios de geolocalización no están disponibles');
}
    

function succes(position){ 
    
    //coordenadas del usuario que visualiza la página web
    
    let latitude = position.coords.latitude;
    let longitude = position.coords.longitude;

    let map = L.map('map',{
        center:[latitude,longitude],
        zoom: 14
    })

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'Mi OpenStreetMap'}).addTo(map)

    //cálculo de ruta

   let control = L.Routing.control({
        waypoints: [
            L.latLng(latitude, longitude),
            L.latLng(46.1936346,6.1284961)
        ],
        language: 'es',

   }).addTo(map);

}

function error(){
    
}



    
    







