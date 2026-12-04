// Elementos principales del catalogo
var listaProductos = document.getElementById("listaProductos");
var buscador = document.getElementById("buscador");
var filtroMarca = document.getElementById("filtroMarca");
var filtroCategoria = document.getElementById("filtroCategoria");
var totalProductos = document.getElementById("totalProductos");
var mensajeVacio = document.getElementById("mensajeVacio");
var modal = document.getElementById("modal");
var detallesProducto = document.getElementById("detallesProducto");

// Inicio de sesion escolar
function iniciarSesion() {
    var usuario = document.getElementById("usuario").value.trim();
    var contrasena = document.getElementById("contrasena").value;
    var mensaje = document.getElementById("mensajeLogin");
    var pantallaLogin = document.getElementById("pantallaLogin");
    var contenidoTienda = document.getElementById("contenidoTienda");

    if (usuario === "cliente" && contrasena === "1234") {
        if (typeof productos === "undefined" || productos.length === 0) {
            mensaje.textContent = "No se pudo cargar la lista de tenis. Revisa que js/productos.js este en la carpeta correcta.";
            return;
        }
        mostrarProductos(productos);
        pantallaLogin.style.display = "none";
        contenidoTienda.style.display = "block";
        mostrarAlerta("¡Bienvenido!", "Tu inicio de sesion fue correcto.", "bien");
    } else {
        mensaje.textContent = "Usuario o contraseña incorrectos. Intenta nuevamente.";
        mostrarAlerta("Datos incorrectos", "Revisa tu usuario y contraseña.", "error");
    }
}

// Permite entrar al presionar Enter en el campo de contraseña
var campoContrasena = document.getElementById("contrasena");
campoContrasena.addEventListener("keydown", function(evento) {
    if (evento.key === "Enter") {
        iniciarSesion();
    }
});

// Ventana emergente local. No necesita SweetAlert2 ni internet.
function mostrarAlerta(titulo, mensaje, tipo) {
    document.getElementById("alertaTitulo").textContent = titulo;
    document.getElementById("alertaMensaje").innerHTML = mensaje;
    var icono = document.getElementById("alertaIcono");
    if (tipo === "error") {
        icono.textContent = "!";
        icono.className = "alerta-icono alerta-error";
    } else {
        icono.textContent = "✓";
        icono.className = "alerta-icono alerta-bien";
    }
    document.getElementById("alertaLocal").style.display = "flex";
}

function cerrarAlerta() {
    document.getElementById("alertaLocal").style.display = "none";
}

// Da formato al precio
function formatearPrecio(precio) {
    return "$" + precio.toLocaleString("es-MX") + " MXN";
}

// Muestra los productos
function mostrarProductos(lista) {
    var contenido = "";
    var i;
    for (i = 0; i < lista.length; i++) {
        contenido += '<article class="tarjeta">';
        contenido += '<div class="imagen-producto"><img src="' + lista[i].imagen + '" alt="' + lista[i].nombre + '"></div>';
        contenido += '<div class="informacion-producto">';
        contenido += '<p class="marca-producto">' + lista[i].marca + '</p>';
        contenido += '<h3 class="nombre-producto">' + lista[i].nombre + '</h3>';
        contenido += '<p class="categoria-producto">' + lista[i].categoria + '</p>';
        contenido += '<p class="precio-producto">' + formatearPrecio(lista[i].precio) + '</p>';
        contenido += '<button class="boton-detalles" onclick="verDetalles(' + lista[i].id + ')">VER DETALLES</button>';
        contenido += '<button class="boton-ticket" onclick="generarTicket(' + lista[i].id + ')">GENERAR TICKET</button>';
        contenido += '</div></article>';
    }
    listaProductos.innerHTML = contenido;
    totalProductos.textContent = lista.length + " modelos disponibles";
    mensajeVacio.style.display = lista.length === 0 ? "block" : "none";
}

// Busca por nombre, marca y categoria
function filtrarProductos() {
    var texto = buscador.value.toLowerCase();
    var marca = filtroMarca.value;
    var categoria = filtroCategoria.value;
    var resultados = [];
    var i;
    for (i = 0; i < productos.length; i++) {
        var nombre = productos[i].nombre.toLowerCase();
        var marcaProducto = productos[i].marca.toLowerCase();
        var coincideTexto = nombre.indexOf(texto) !== -1 || marcaProducto.indexOf(texto) !== -1;
        var coincideMarca = marca === "" || productos[i].marca === marca;
        var coincideCategoria = categoria === "" || productos[i].categoria === categoria;
        if (coincideTexto && coincideMarca && coincideCategoria) {
            resultados.push(productos[i]);
        }
    }
    mostrarProductos(resultados);
}

// Muestra los detalles de un tenis
function verDetalles(id) {
    var i;
    for (i = 0; i < productos.length; i++) {
        if (productos[i].id === id) {
            detallesProducto.innerHTML = '<img class="detalle-imagen" src="' + productos[i].imagen + '" alt="' + productos[i].nombre + '">' +
                '<div class="detalle-texto"><p class="marca-producto">' + productos[i].marca + '</p>' +
                '<h2>' + productos[i].nombre + '</h2><p><strong>Categoria:</strong> ' + productos[i].categoria + '</p>' +
                '<p><strong>Precio:</strong> ' + formatearPrecio(productos[i].precio) + '</p>' +
                '<p><strong>Descripcion:</strong> ' + productos[i].descripcion + '</p></div>';
            modal.style.display = "flex";
        }
    }
}

function cerrarDetalles() {
    modal.style.display = "none";
}

// Ticket de compra simulado
function generarTicket(id) {
    var i;
    for (i = 0; i < productos.length; i++) {
        if (productos[i].id === id) {
            var fecha = new Date();
            var fechaTexto = fecha.toLocaleDateString("es-MX");
            var ticket = '<div class="ticket-contenido">';
            ticket += '<h3>LIZ DROP</h3>';
            ticket += '<p>Ticket de compra - ' + fechaTexto + '</p><hr>';
            ticket += '<p><strong>Producto:</strong> ' + productos[i].nombre + '</p>';
            ticket += '<p><strong>Marca:</strong> ' + productos[i].marca + '</p>';
            ticket += '<p><strong>Cantidad:</strong> 1</p>';
            ticket += '<p><strong>Precio:</strong> ' + formatearPrecio(productos[i].precio) + '</p><hr>';
            ticket += '<h3 class="ticket-total">Total: ' + formatearPrecio(productos[i].precio) + '</h3>';
            ticket += '<small>Compra de demostracion escolar. Sin pago real.</small></div>';
            document.getElementById("alertaTitulo").textContent = "Ticket de compra";
            document.getElementById("alertaIcono").textContent = "✓";
            document.getElementById("alertaIcono").className = "alerta-icono alerta-bien";
            document.getElementById("alertaMensaje").innerHTML = ticket;
            document.getElementById("alertaLocal").style.display = "flex";
        }
    }
}
