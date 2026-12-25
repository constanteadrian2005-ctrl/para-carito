// ==========================================
// REGALO NAVIDEÑO PARA CARITO ❤️
// ==========================================

document.getElementById("abrirRegalo").addEventListener("click", function () {

    // OCULTAR PORTADA
    document.querySelector(".portada").style.display = "none";

    // ==========================================
    // MÚSICA DE FONDO
    // ==========================================

           const musica = document.createElement("iframe");
    musica.allow = "autoplay; encrypted-media";
    musica.style.position = "fixed";
    musica.style.bottom = "16px";
    musica.style.left = "50%";
    musica.style.transform = "translateX(-50%)";
    musica.style.width = "min(320px, 90vw)";
    musica.style.height = "180px";
    musica.style.left = "auto";
musica.style.right = "10px";
musica.style.transform = "none";
musica.style.width = "1px";
musica.style.height = "1px";
    musica.style.opacity = "0";
    musica.style.border = "0";
    musica.style.borderRadius = "16px";
    musica.style.zIndex = "9999";
    musica.style.boxShadow = "0 8px 30px rgba(0,0,0,0.5)";
    document.body.appendChild(musica);
    musica.src = "https://www.youtube.com/embed/4p6Y-SH68wI?autoplay=1&loop=1&playlist=4p6Y-SH68wI&playsinline=1";

    // ==========================================
    // CREAR GALERÍA
    // ==========================================

    const galeria = document.createElement("main");

    galeria.style.cssText = `
        min-height:100vh;
        width:100%;
        box-sizing:border-box;
        padding:35px 15px;
        display:flex;
        flex-direction:column;
        justify-content:center;
        align-items:center;
        background:radial-gradient(circle, #481827, #10090f);
        color:#f4d9a0;
        text-align:center;
        font-family:Georgia, serif;
    `;

    document.body.appendChild(galeria);

    // CORAZONES FLOTANTES ❤️

const estiloCorazones = document.createElement("style");

estiloCorazones.innerHTML = `
    @keyframes corazonesSubiendo {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0;
        }

        20% {
            opacity: 1;
        }

        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }

    .corazon-flotante {
        position: fixed;
        bottom: -40px;
        pointer-events: none;
        z-index: 9999;
        animation: corazonesSubiendo linear forwards;
    }
`;

document.head.appendChild(estiloCorazones);

setInterval(function () {

    const corazon = document.createElement("div");

    corazon.className = "corazon-flotante";

    corazon.innerHTML = ["❤️", "💕", "💗", "💖"][Math.floor(Math.random() * 4)];

    corazon.style.left = Math.random() * 100 + "vw";
    corazon.style.fontSize = (15 + Math.random() * 20) + "px";
    corazon.style.animationDuration = (5 + Math.random() * 5) + "s";

    document.body.appendChild(corazon);

    corazon.addEventListener("animationend", function () {
        corazon.remove();
    });

}, 700);

    let fotoActual = 1;
    let fotosVistas = new Set([1]);

    // ==========================================
    // MOSTRAR GALERÍA
    // ==========================================

    function mostrarGaleria() {

        galeria.innerHTML = `

            <h1 style="font-size:38px;">
                Nuestros recuerdos ❤️
            </h1>

            <p style="font-size:18px;">
                Cada fotografía guarda un momento especial contigo.
            </p>

            <img
                id="foto"
                src="fotos/Foto${fotoActual}.jpg.jpeg"
                style="
                    width:100%;
                    max-width:450px;
                    height:350px;
                    object-fit:contain;
                    border:3px solid #f4d9a0;
                    border-radius:15px;
                    margin:20px 0;
                "
            >

            <div style="display:flex;gap:15px;">

                <button id="anterior" style="
                    padding:12px 20px;
                    border:none;
                    border-radius:20px;
                    cursor:pointer;
                ">
                    ❮ Anterior
                </button>

                <button id="siguiente" style="
                    padding:12px 20px;
                    border:none;
                    border-radius:20px;
                    cursor:pointer;
                ">
                    Siguiente ❯
                </button>

            </div>

            <p id="contador" style="font-size:16px;">
                Foto ${fotoActual} de 10
            </p>

            <h2 style="margin-top:25px;">
                Te amo mi amor, eres todo para mí, bebé ❤️
            </h2>

            <button id="botonCarta" style="
                display:none;
                margin-top:20px;
                padding:15px 25px;
                background:#f4d9a0;
                color:#481827;
                border:none;
                border-radius:25px;
                font-size:17px;
                cursor:pointer;
            ">
                Tengo algo más para ti ❤️
            </button>

        `;

        // BOTÓN ANTERIOR

        document.getElementById("anterior").addEventListener("click", function () {

            fotoActual = fotoActual === 1 ? 10 : fotoActual - 1;

            fotosVistas.add(fotoActual);

            actualizarFoto();

        });

        // BOTÓN SIGUIENTE

        document.getElementById("siguiente").addEventListener("click", function () {

            fotoActual = fotoActual === 10 ? 1 : fotoActual + 1;

            fotosVistas.add(fotoActual);

            actualizarFoto();

        });

        // BOTÓN DE LA CARTA

        document.getElementById("botonCarta").addEventListener("click", mostrarCarta);

    }

    // ==========================================
    // ACTUALIZAR FOTOGRAFÍAS
    // ==========================================

    function actualizarFoto() {

        document.getElementById("foto").src =
            `fotos/Foto${fotoActual}.jpg.jpeg`;

        document.getElementById("contador").textContent =
            `Foto ${fotoActual} de 10`;

        // MOSTRAR BOTÓN CUANDO SE HAYAN VISTO LAS 10 FOTOS

        if (fotosVistas.size === 10) {

            document.getElementById("botonCarta").style.display =
                "inline-block";

        }

    }

    // ==========================================
    // MOSTRAR CARTA CON SOBRE ANIMADO
    // ==========================================

    function mostrarCarta() {

        galeria.style.justifyContent = "flex-start";
        galeria.style.alignItems = "center";
        galeria.style.height = "100vh";
        galeria.style.minHeight = "100vh";
        galeria.style.overflowY = "scroll";

        // ANIMACIÓN DEL SOBRE

        galeria.innerHTML = `

            <div style="
                min-height:80vh;
                display:flex;
                flex-direction:column;
                justify-content:center;
                align-items:center;
                animation:aparecer 1.5s ease;
            ">

                <div style="font-size:110px;">
                    💌
                </div>

                <h2 style="color:#f4d9a0;">
                    Una sorpresa para mi Carito ❤️
                </h2>

                <p style="color:#f4d9a0;font-size:18px;">
                    He preparado algo muy especial para ti...
                </p>

            </div>

            <style>

                @keyframes aparecer {

                    from {
                        opacity:0;
                        transform:scale(0.5);
                    }

                    to {
                        opacity:1;
                        transform:scale(1);
                    }

                }

            </style>

        `;

        // DESPUÉS DE 2.5 SEGUNDOS APARECE LA CARTA

        setTimeout(function () {

            galeria.innerHTML = `

                <div style="
                    width:100%;
                    max-width:750px;
                    box-sizing:border-box;
                    padding:30px;
                    margin:20px auto;
                    background:#fff5e6;
                    color:#481827;
                    border-radius:18px;
                    line-height:1.9;
                    font-size:17px;
                    text-align:left;
                    box-shadow:0 0 30px rgba(244,217,160,0.3);
                    animation:aparecer 2s ease;
                ">

                    <div style="text-align:center;font-size:65px;">
                        💌
                    </div>

                    <h1 style="text-align:center;">
                        Una carta para mi Carito
                    </h1>

                    <p><strong>Mi amor, mi vida:</strong></p>

                    <p>
                        ¿Sabes que eres lo más preciado para mí y lo orgulloso
                        que me siento de tenerte a mi lado? ❤️
                    </p>

                    <p>
                        Bebé, la verdad es que desde el primer día que nos vimos
                        todo fue increíble. Jajaja. Aún recuerdo el miedo,
                        la emoción y todos esos nervios que sentíamos.
                        ¿Recuerdas cómo fue aquel día? Esa hora de la noche
                        y aquel primer beso que te robé. Jajaja.
                        Es uno de esos recuerdos que siempre voy a llevar conmigo.
                    </p>

                    <p>
                        También recuerdo todas esas veces que hemos ido a comer,
                        cuando me llevaste a conocer Turi, jajaja, y aquella
                        fiesta de gala a la que fuimos juntos. Mi amor, te juro
                        que era la primera vez que asistía a una fiesta así,
                        vestido de esa manera y acompañado de una mujer tan
                        maravillosa como tú. Me sentía el hombre más afortunado
                        y emocionado del mundo. No sabes lo feliz que me hacía
                        estar a tu lado.
                    </p>

                    <p>
                        Amo nuestras locuras, nuestras conversaciones,
                        nuestras risas y hasta esos pequeños momentos que
                        quizás parecen simples, pero que para mí significan
                        muchísimo. También recuerdo todas esas veces que
                        has cocinado para mí. Mi amor, ¡qué rico cocinas!
                        Jajaja. ❤️
                    </p>

                    <p>
                        Sé que quizás no llevamos tanto tiempo juntos,
                        pero la verdad es que me he dado cuenta de que eres
                        la mujer que quiero en mi vida. No sabes lo agradecido
                        que estoy por tenerte, por todo lo que has hecho por mí
                        y por cómo me has ayudado a cambiar para bien.
                        Me siento muy orgulloso de ti, de la mujer que eres
                        y de poder caminar a tu lado.
                    </p>

                    <p>
                        Quiero que terminemos este año de la mejor manera
                        y que recibamos el siguiente muchísimo mejor,
                        mi vida. Que sigamos compartiendo momentos,
                        cumpliendo sueños, aprendiendo juntos y creando
                        recuerdos que algún día podamos mirar con una sonrisa.
                    </p>

                    <p>
                        No quiero que dudes nunca del respeto, la admiración
                        y el amor que siento por ti. Eres una persona maravillosa
                        y me siento inmensamente afortunado de tenerte en mi vida.
                    </p>

                    <p>
                        Hoy solamente quiero desearte una Feliz Navidad,
                        mi amor. Que Dios te cuide, te bendiga y te permita
                        tener siempre motivos para sonreír. Espero que te
                        encuentres muy bien y que disfrutes mucho de este día.
                    </p>

                    <p>
                        Y si Dios nos lo permite, espero que podamos vernos
                        muy pronto para darte ese abrazo y ese beso que tanto
                        quisiera darte ahora mismo.
                    </p>

                    <p>
                        Gracias por estos momentos, por estos recuerdos
                        y por ser parte de mi vida.
                    </p>

                    <h2 style="text-align:center;margin-top:30px;">
                        Te amo muchísimo, mi Carito. ❤️
                    </h2>

                    <p style="text-align:center;">
                        Con todo mi amor, para ti.
                    </p>

                    <h2 style="text-align:center;">
                        Feliz Navidad, mi amor 🎄❤️
                    </h2>

                </div>

            `;

        }, 2500);

    }

    // ==========================================
    // INICIAR GALERÍA
    // ==========================================

    mostrarGaleria();

});
