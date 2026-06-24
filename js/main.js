//////////Selectores
const lobby = document.querySelector(".lobby");
const personalizadorCartera = document.querySelector("#personalizador-cartera");
const personalizadorGrabado = document.querySelector("#personalizador-grabado");
const cards = document.querySelectorAll(".card-producto");
const volver = document.querySelectorAll(".volver");
const tituloProducto = document.querySelectorAll("#titulo-producto");
const cuerpo = document.querySelector(".cuerpo");
const manija = document.querySelector(".manija");
const llavero = document.querySelector(".llavero");
const imagenBilletera = document.querySelector(".imagen-principal");
const botones = document.querySelectorAll(".color");
const inputGrabado = document.querySelector("#grabado");
const textoGrabado = document.querySelector(".texto-grabado");
const ubicaciones = document.querySelectorAll('input[name="ubicacion"]');
const ubicacionInicial = document.querySelector('input[name="ubicacion"]:checked');

textoGrabado.classList.add(ubicacionInicial.value);

/////////////Variables
let productoSeleccionado = {
    tipo: "",
    modelo:""
};

//////////Mostrar personalizadores por tipo
cards.forEach((card) => {

    card.addEventListener("click", () => {

        productoSeleccionado.tipo = card.dataset.tipo;
        productoSeleccionado.modelo = card.dataset.modelo;

        tituloProducto.forEach((titulo) => {
            titulo.textContent = productoSeleccionado.modelo;
        });


        lobby.style.display = "none";

        if(productoSeleccionado.tipo === "cartera"){

            personalizadorCartera.style.display = "block";

        }else{

            personalizadorGrabado.style.display = "block";

        }

        

        if(productoSeleccionado.modelo === "sofia"){

            cuerpo.src = "img/sofia/cuerpo-marron.png";
            manija.src = "img/sofia/manija-marron.png";
            llavero.src = "img/sofia/llavero-marron.png";

        }else if(productoSeleccionado.modelo === "emma"){

            cuerpo.src = "img/emma/cuerpo-negro.png";
            manija.src = "img/emma/manija-negro.png";
            llavero.src = "img/emma/llavero-negro.png";
        
        }else if(productoSeleccionado.modelo === "olivia"){

            cuerpo.src = "img/olivia/cuerpo-marron.png";
            manija.src = "img/olivia/manija-marron.png";
            llavero.src = "img/olivia/llavero-marron.png";
        
        }else if(productoSeleccionado.modelo === "roma"){

            imagenBilletera.src = "img/roma.jpg";
        
        }else if(productoSeleccionado.modelo === "milan"){

            imagenBilletera.src = "img/milan.jpg";
        
        }else if(productoSeleccionado.modelo === "torino"){

            imagenBilletera.src = "img/torino.jpg";
        
        }

        //////////////Botones de colores de carteras
        botones.forEach((boton) => {

            boton.addEventListener("click", () => {

                const grupo = boton.closest(".grupo-opciones");

                const parte = grupo.dataset.parte;
                const color = boton.dataset.color;

                const capa = document.querySelector(`.${parte}`);

                capa.src = `img/${productoSeleccionado.modelo}/${parte}-${color}.png`;

            });

        });

        textoGrabado.textContent = "TU TEXTO";

        inputGrabado.addEventListener("input", () => {

            

            if(inputGrabado.value === ""){

                textoGrabado.textContent = "TU TEXTO";

            }else{

                textoGrabado.textContent = inputGrabado.value;

            }

        });

        ubicaciones.forEach((radio) => {

            radio.addEventListener("change", () => {

                textoGrabado.classList.remove(
                    "izquierda",
                    "centro",
                    "derecha"
                );

                textoGrabado.classList.add(radio.value);

            });

        });

    });

});

///////////Boton de volver
volver.forEach((boton) => {

    boton.addEventListener("click", () => {

        lobby.style.display = "block";
        personalizadorCartera.style.display = "none";
        personalizadorGrabado.style.display = "none";
        
    });
});