/*DULCINELLY - JavaScript (Unidad 3) variables, constantes, onclick / onchange y consola arreglos, operadores, if / switch / for, prompt, confirm y alert manipulación del DOM con document menú responsivo y ventanas flotantes*/


/*variables, constantes y consola*/

// datos generales de la tienda y plazo mínimo para programar un pedido
const NOMBRE_TIENDA = "Dulcinelly";
const DIAS_ANTICIPACION = 2; // pedidos con 48 horas de anticipación

// catálogo principal: cada producto tiene su id, categoría, nombre y precio

const productos = [
  // tortas
  { id: "torta", categoria: "tortas", nombre: "Torta de chocolate (mediana)", precio: 65 },
  { id: "tresleches", categoria: "tortas", nombre: "Torta tres leches (mediana)", precio: 60 },
  { id: "selvanegra", categoria: "tortas", nombre: "Torta selva negra (mediana)", precio: 70 },
  { id: "redvelvet", categoria: "tortas", nombre: "Torta red velvet (mediana)", precio: 75 },
  // postres y porciones
  { id: "porcion", categoria: "postres", nombre: "Porción de torta de frutos rojos", precio: 10 },
  { id: "porcionchoc", categoria: "postres", nombre: "Porción de chocolate con fudge", precio: 8 },
  { id: "porciontl", categoria: "postres", nombre: "Porción de tres leches", precio: 7 },
  { id: "porcionrv", categoria: "postres", nombre: "Porción de red velvet", precio: 9 },
  { id: "cheesecakenewyorkf", categoria: "postres", nombre: "Cheesecake New York frutos rojos", precio: 17 },
  { id: "tiramisu", categoria: "postres", nombre: "Tiramisú", precio: 15.5 },
  { id: "piedelimon", categoria: "postres", nombre: "Pie de limón", precio: 15 },
  { id: "piedemanzana", categoria: "postres", nombre: "Pie de manzana", precio: 15 },
  { id: "piedepecanas", categoria: "postres", nombre: "Pie de pecanas", precio: 16 },
  { id: "tentaciondeframbue", categoria: "postres", nombre: "Tentación de frambuesa", precio: 16 },
  { id: "tortabrasilera", categoria: "postres", nombre: "Torta brasilera", precio: 14.5 },
  { id: "tortadechocolatepo", categoria: "postres", nombre: "Torta de chocolate (porción)", precio: 14.5 },
  { id: "tortachocomanjar", categoria: "postres", nombre: "Torta chocomanjar", precio: 16 },
  { id: "tortazanamanjar", categoria: "postres", nombre: "Torta zanamanjar", precio: 16 },
  { id: "treslechesdevainil", categoria: "postres", nombre: "Tres leches de vainilla", precio: 15.5 },
  { id: "turrondechocolate", categoria: "postres", nombre: "Turrón de chocolate", precio: 14 },
  { id: "arrozconleche", categoria: "postres", nombre: "Arroz con leche", precio: 12 },
  { id: "operapostreboutiqu", categoria: "postres", nombre: "Opera (postre boutique)", precio: 20 },
  // bocaditos y galletas
  { id: "magdalenas", categoria: "bocaditos", nombre: "Magdalenas", precio: 5 },
  { id: "alfajores", categoria: "bocaditos", nombre: "Alfajores", precio: 2.5 },
  { id: "donas", categoria: "bocaditos", nombre: "Donas glaseadas", precio: 4 },
  { id: "galletas", categoria: "bocaditos", nombre: "Galletas (docena)", precio: 12 },
  { id: "alfajorchocolatado", categoria: "bocaditos", nombre: "Alfajor chocolatado", precio: 8 },
  { id: "alfajorcorazon", categoria: "bocaditos", nombre: "Alfajor corazón", precio: 7 },
  { id: "alfajorcrocante", categoria: "bocaditos", nombre: "Alfajor crocante", precio: 6 },
  { id: "galletachocochips", categoria: "bocaditos", nombre: "Galleta chocochips", precio: 3.5 },
  // panadería artesanal
  { id: "flanparisino", categoria: "panaderia", nombre: "Flan parisino", precio: 16 },
  { id: "pandechocolate", categoria: "panaderia", nombre: "Pan de chocolate", precio: 11.5 },
  { id: "pansuizo", categoria: "panaderia", nombre: "Pan suizo", precio: 9 },
  { id: "croissantclasicofr", categoria: "panaderia", nombre: "Croissant clásico francés", precio: 8 },
  { id: "cinnamonroll", categoria: "panaderia", nombre: "Cinnamon roll", precio: 9 },
  // salados y desayunos
  { id: "triplepollojamonyq", categoria: "salados", nombre: "Triple pollo, jamón y queso", precio: 11 },
  { id: "triplepolloaceitun", categoria: "salados", nombre: "Triple pollo, aceituna, pasas y pecanas", precio: 11 },
  { id: "tostadasfrancesas", categoria: "salados", nombre: "Tostadas francesas", precio: 16 },
  { id: "waffles", categoria: "salados", nombre: "Waffles", precio: 18 },
  { id: "pasteldeacelga", categoria: "salados", nombre: "Pastel de acelga", precio: 16 },
  { id: "pasteldechoclocrio", categoria: "salados", nombre: "Pastel de choclo criollo", precio: 18 },
  { id: "sandwichpolloenpan", categoria: "salados", nombre: "Sándwich pollo en pan brioche", precio: 18 },
  { id: "sandwichdepavo", categoria: "salados", nombre: "Sándwich de pavo", precio: 20 },
  { id: "sandwichcapressees", categoria: "salados", nombre: "Sándwich capresse especial", precio: 20 },
  { id: "sandwichdeasadoder", categoria: "salados", nombre: "Sándwich de asado de res", precio: 20 },
  { id: "sandwichmechadodec", categoria: "salados", nombre: "Sándwich mechado de cerdo", precio: 20 },
  { id: "sandwichdelomoconc", categoria: "salados", nombre: "Sándwich de lomo con champiñones", precio: 22 },
  { id: "tostondepaltayhuev", categoria: "salados", nombre: "Tostón de palta y huevo", precio: 20 },
  { id: "tostondepolloypalt", categoria: "salados", nombre: "Tostón de pollo y palta flameada", precio: 20 },
  { id: "tostadasdehuevoych", categoria: "salados", nombre: "Tostadas de huevo y champiñones", precio: 20 },
  { id: "tostadasdehuevoyto", categoria: "salados", nombre: "Tostadas de huevo y tocino", precio: 20 },
  { id: "tostadadehuevoysal", categoria: "salados", nombre: "Tostada de huevo y salchicha huachana", precio: 20 },
  { id: "lasanadecarne", categoria: "salados", nombre: "Lasaña de carne", precio: 25 },
  { id: "tostondulcinelly", categoria: "salados", nombre: "Tostón Dulcinelly", precio: 30 },
  { id: "clubsandwich", categoria: "salados", nombre: "Club sándwich", precio: 34 },
  // bebidas
  { id: "jugotropical", categoria: "bebidas", nombre: "Jugo tropical", precio: 14 },
  { id: "jugodegranadilla", categoria: "bebidas", nombre: "Jugo de granadilla", precio: 14 },
  { id: "jugomixto", categoria: "bebidas", nombre: "Jugo mixto", precio: 14 },
  { id: "jugodetuna", categoria: "bebidas", nombre: "Jugo de tuna", precio: 14 },
  { id: "jugodepina", categoria: "bebidas", nombre: "Jugo de piña", precio: 14 },
  { id: "jugodepapaya", categoria: "bebidas", nombre: "Jugo de papaya", precio: 14 },
  { id: "jugodefresa", categoria: "bebidas", nombre: "Jugo de fresa", precio: 14 },
  { id: "jugodemango", categoria: "bebidas", nombre: "Jugo de mango", precio: 15 },
  { id: "jugodechirimoya", categoria: "bebidas", nombre: "Jugo de chirimoya", precio: 15 },
  { id: "jugodepinayarandan", categoria: "bebidas", nombre: "Jugo de piña y arándanos", precio: 15 },
  { id: "jugodefrutosrojos", categoria: "bebidas", nombre: "Jugo de frutos rojos", precio: 16 },
  { id: "batidodefresa", categoria: "bebidas", nombre: "Batido de fresa", precio: 15 },
  { id: "frappedecafe", categoria: "bebidas", nombre: "Frappé de café", precio: 18.5 },
  { id: "frappedefresa", categoria: "bebidas", nombre: "Frappé de fresa", precio: 18.5 },
  { id: "frappedeoreo", categoria: "bebidas", nombre: "Frappé de Oreo", precio: 18.5 },
  { id: "chocolateentaza", categoria: "bebidas", nombre: "Chocolate en taza", precio: 11.5 },
  { id: "appleicedsoda", categoria: "bebidas", nombre: "Apple iced soda", precio: 17 },
  { id: "strawberryicedsoda", categoria: "bebidas", nombre: "Strawberry iced soda", precio: 17 },
  { id: "blueberryicedsoda", categoria: "bebidas", nombre: "Blueberry iced soda", precio: 17 },
  { id: "icedmangosoda", categoria: "bebidas", nombre: "Iced mango soda", precio: 17 },
  { id: "aguasanluis650ml", categoria: "bebidas", nombre: "Agua San Luis 650 ml", precio: 3.5 },
  { id: "cocacola500ml", categoria: "bebidas", nombre: "Coca-Cola 500 ml", precio: 6 },
  { id: "incakola500ml", categoria: "bebidas", nombre: "Inca Kola 500 ml", precio: 6 },
  { id: "fanta500ml", categoria: "bebidas", nombre: "Fanta 500 ml", precio: 6 },
  { id: "sprite500ml", categoria: "bebidas", nombre: "Sprite 500 ml", precio: 6 }
];

// opciones que se muestran en los filtros del catálogo
const categorias = [
  { id: "todos",     nombre: "Todos" },
  { id: "tortas",    nombre: "Tortas" },
  { id: "postres",   nombre: "Postres" },
  { id: "bocaditos", nombre: "Bocaditos" },
  { id: "panaderia", nombre: "Panadería" },
  { id: "salados",   nombre: "Salados" },
  { id: "bebidas",   nombre: "Bebidas" },
  { id: "elegidos",  nombre: "Mi selección" }
];
let categoriaActiva = "todos";
let textoBusqueda = "";

// el pedido se mantiene en un solo arreglo para compartirlo entre la ventana y el formulario
let pedido = [];

// datos iniciales para revisar el catálogo durante el desarrollo
console.log("Bienvenido a " + NOMBRE_TIENDA + " 🍰");
console.table(productos);


/*funciones de ayuda*/

// devuelve los datos del producto seleccionado a partir de su identificador
function buscarProducto(id) {
  for (let i = 0; i < productos.length; i++) {
    if (productos[i].id === id) {
      return productos[i];
    }
  }
  return null; // si no lo encuentra
}

// mantiene todos los importes con el mismo formato de moneda
function formatoSoles(monto) {
  return "S/ " + monto.toFixed(2);
}


/*agregar productos al pedido desde las tarjetas del catálogo*/
function agregarAlPedido(id) {
  const producto = buscarProducto(id);

  // solicitamos la cantidad antes de modificar el pedido
  const respuesta = prompt("¿Cuántas unidades de " + producto.nombre + " deseas?", "1");

  // si se cancela la ventana, dejamos el pedido tal como estaba
  if (respuesta === null) {
    return;
  }

  const cantidad = Number(respuesta);

  // evitamos cantidades vacías, decimales o fuera del límite permitido
  
  if (!Number.isInteger(cantidad) || cantidad <= 0 || cantidad > 50) {
    alert("Escribe una cantidad entera, entre 1 y 50.");
    return;
  }

  // si ya se había agregado, actualizamos su cantidad en lugar de duplicar la fila
  let encontrado = false;
  for (let i = 0; i < pedido.length; i++) {
    if (pedido[i].id === id) {
      pedido[i].cantidad += cantidad;
      encontrado = true;
    }
  }

  // los productos nuevos se incorporan al pedido con sus datos y cantidad
  if (!encontrado) {
    pedido.push({ id: producto.id, nombre: producto.nombre, precio: producto.precio, cantidad: cantidad });
  }

  console.log("Agregado:", cantidad, "x", producto.nombre);
  actualizarPedido();
  animarBotonPedido();
}


/*renderizado del resumen del pedido*/
const listaPedido    = document.getElementById("listaPedido");
const totalPedido    = document.getElementById("totalPedido");
const pedidoVacio    = document.getElementById("pedidoVacio");
const contadorPedido = document.getElementById("contadorPedido");
const botonPedido    = document.getElementById("botonPedido");

function actualizarPedido() {
  listaPedido.innerHTML = "";

  let total = 0;
  let unidades = 0;

  // recorremos los productos elegidos para calcular sus subtotales y mostrarlos
  pedido.forEach(function (item, indice) {
    const subtotal = item.precio * item.cantidad; // operador *
    total += subtotal;
    unidades += item.cantidad;

    // cada producto se representa en una fila con su cantidad, importe y opción para quitarlo
    const li = document.createElement("li");

    const texto = document.createElement("span");
    texto.textContent = item.cantidad + " × " + item.nombre;

    const precio = document.createElement("strong");
    precio.textContent = formatoSoles(subtotal);

    const quitar = document.createElement("button");
    quitar.type = "button";
    quitar.className = "quitar";
    quitar.textContent = "×";
    quitar.setAttribute("aria-label", "Quitar " + item.nombre);
    quitar.addEventListener("click", function () {
      quitarDelPedido(indice);
    });

    li.appendChild(texto);
    li.appendChild(precio);
    li.appendChild(quitar);
    listaPedido.appendChild(li);
  });

  totalPedido.textContent = formatoSoles(total);
  contadorPedido.textContent = unidades;

  // el aviso y el botón dependen de si el pedido tiene productos
  pedidoVacio.hidden = pedido.length > 0;
  botonPedido.classList.toggle("con-productos", pedido.length > 0);

  sincronizarSelector();
}

function quitarDelPedido(indice) {
  pedido.splice(indice, 1); // splice elimina 1 elemento en esa posición
  actualizarPedido();
}

// da una señal visual cuando se incorpora un producto al pedido
function animarBotonPedido() {
  botonPedido.classList.remove("latido");
  void botonPedido.offsetWidth;
  botonPedido.classList.add("latido");
}

// pedimos confirmación antes de eliminar todos los productos
document.getElementById("vaciarPedido").addEventListener("click", function () {
  if (pedido.length === 0) {
    return;
  }
  const seguro = confirm("¿Seguro que deseas vaciar tu pedido?");
  if (seguro) {
    pedido = [];
    actualizarPedido();
  }
});

// lleva al cliente al formulario cuando ya tiene productos seleccionados
document.getElementById("continuarPedido").addEventListener("click", function () {
  if (pedido.length === 0) {
    alert("Primero agrega al menos un producto.");
    return;
  }

  cerrarModal(document.getElementById("modalPedido"));
  document.getElementById("contacto").scrollIntoView({ behavior: "smooth" });
  document.getElementById("nombre").focus({ preventScroll: true });
});


/*selector de productos y cantidades (usa el mismo arreglo pedido que el resumen y la boleta)*/
const selectorProductos = document.getElementById("selectorProductos");
const totalFormulario = document.getElementById("totalFormulario");
const errorProductos = document.getElementById("errorProductos");
const CANTIDAD_MAXIMA = 50;

// consulta cuántas unidades se han seleccionado de un producto
function cantidadDe(id) {
  for (let i = 0; i < pedido.length; i++) {
    if (pedido[i].id === id) {
      return pedido[i].cantidad;
    }
  }
  return 0;
}

// sincroniza la cantidad indicada con el arreglo principal del pedido
function fijarCantidad(id, cantidad) {
  if (!Number.isInteger(cantidad) || cantidad < 0) {
    cantidad = 0;
  }
  if (cantidad > CANTIDAD_MAXIMA) {
    cantidad = CANTIDAD_MAXIMA;
  }

  const producto = buscarProducto(id);
  const actual = pedido.findIndex(function (item) { return item.id === id; });

  if (cantidad === 0 && actual !== -1) {
    pedido.splice(actual, 1);
  } else if (cantidad > 0 && actual !== -1) {
    pedido[actual].cantidad = cantidad;
  } else if (cantidad > 0) {
    pedido.push({ id: producto.id, nombre: producto.nombre, precio: producto.precio, cantidad: cantidad });
  }
  actualizarPedido();
}

// construye la lista de productos y sus controles de cantidad
function crearSelectorProductos() {
  productos.forEach(function (producto) {
    const li = document.createElement("li");
    li.className = "fila-producto";
    li.dataset.id = producto.id;
    li.dataset.categoria = producto.categoria;

    const info = document.createElement("div");
    info.className = "fila-info";
    const nombre = document.createElement("strong");
    nombre.textContent = producto.nombre;
    const precio = document.createElement("span");
    precio.textContent = formatoSoles(producto.precio) + " c/u";
    info.appendChild(nombre);
    info.appendChild(precio);

    const control = document.createElement("div");
    control.className = "cantidad";

    const menos = document.createElement("button");
    menos.type = "button";
    menos.textContent = "−";
    menos.setAttribute("aria-label", "Quitar una unidad de " + producto.nombre);
    menos.addEventListener("click", function () {
      fijarCantidad(producto.id, cantidadDe(producto.id) - 1);
    });

    const campo = document.createElement("input");
    campo.type = "number";
    campo.min = 0;
    campo.max = CANTIDAD_MAXIMA;
    campo.value = 0;
    campo.setAttribute("aria-label", "Cantidad de " + producto.nombre);
    campo.addEventListener("change", function () {
      fijarCantidad(producto.id, Number(campo.value));
    });

    const mas = document.createElement("button");
    mas.type = "button";
    mas.textContent = "+";
    mas.setAttribute("aria-label", "Agregar una unidad de " + producto.nombre);
    mas.addEventListener("click", function () {
      fijarCantidad(producto.id, cantidadDe(producto.id) + 1);
    });

    control.appendChild(menos);
    control.appendChild(campo);
    control.appendChild(mas);
    li.appendChild(info);
    li.appendChild(control);
    selectorProductos.appendChild(li);
  });
}

// genera los filtros y registra los cambios en el campo de búsqueda
function crearFiltros() {
  const barra = document.getElementById("filtroCategorias");
  categorias.forEach(function (cat) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "filtro-chip";
    boton.dataset.categoria = cat.id;
    boton.setAttribute("aria-pressed", cat.id === categoriaActiva);

    const etiqueta = document.createElement("span");
    etiqueta.textContent = cat.nombre;
    const cuenta = document.createElement("small");
    boton.appendChild(etiqueta);
    boton.appendChild(cuenta);

    boton.addEventListener("click", function () {
      categoriaActiva = cat.id;
      aplicarFiltro();
    });
    barra.appendChild(boton);
  });

  document.getElementById("buscarProducto").addEventListener("input", function (evento) {
    textoBusqueda = evento.target.value.trim().toLowerCase();
    aplicarFiltro();
  });

  // enter en el buscador no debe enviar el formulario
  document.getElementById("buscarProducto").addEventListener("keydown", function (evento) {
    if (evento.key === "Enter") {
      evento.preventDefault();
    }
  });
}

// combina la categoría activa con el texto escrito para decidir qué productos mostrar
function aplicarFiltro() {
  let visibles = 0;
  selectorProductos.querySelectorAll(".fila-producto").forEach(function (fila) {
    const producto = buscarProducto(fila.dataset.id);
    let coincide = true;

    if (categoriaActiva === "elegidos") {
      coincide = cantidadDe(producto.id) > 0;
    } else if (categoriaActiva !== "todos") {
      coincide = producto.categoria === categoriaActiva;
    }
    if (textoBusqueda !== "" && producto.nombre.toLowerCase().indexOf(textoBusqueda) === -1) {
      coincide = false;
    }

    fila.hidden = !coincide;
    if (coincide) {
      visibles++;
    }
  });

  document.querySelectorAll(".filtro-chip").forEach(function (boton) {
    const activo = boton.dataset.categoria === categoriaActiva;
    boton.classList.toggle("activo", activo);
    boton.setAttribute("aria-pressed", activo);

    // actualiza el contador que acompaña a cada categoría
    const cuenta = boton.querySelector("small");
    let n = 0;
    if (boton.dataset.categoria === "todos") {
      n = productos.length;
    } else if (boton.dataset.categoria === "elegidos") {
      n = pedido.length;
    } else {
      n = productos.filter(function (p) { return p.categoria === boton.dataset.categoria; }).length;
    }
    cuenta.textContent = n;
  });

  const sinResultados = document.getElementById("sinResultados");
  sinResultados.hidden = visibles > 0;
  sinResultados.textContent = categoriaActiva === "elegidos" && textoBusqueda === ""
    ? "Todavía no elegiste productos."
    : "No encontramos productos con ese filtro.";
}

// mantiene los campos del selector y el importe del formulario sincronizados con el pedido
function sincronizarSelector() {
  let total = 0;
  selectorProductos.querySelectorAll(".fila-producto").forEach(function (fila) {
    const cantidad = cantidadDe(fila.dataset.id);
    fila.querySelector("input").value = cantidad;
    fila.classList.toggle("elegido", cantidad > 0);
    total += cantidad * buscarProducto(fila.dataset.id).precio;
  });
  totalFormulario.textContent = formatoSoles(total);
  if (pedido.length > 0) {
    errorProductos.hidden = true;
  }
  aplicarFiltro();
}


/*saludo y aviso de atención según el día y la hora*/
function mostrarSaludo() {
  const ahora = new Date();
  const hora = ahora.getHours();
  const dia = ahora.getDay();

  let saludo;
  if (hora < 12) {
    saludo = "¡Buenos días!";
  } else if (hora < 19) {
    saludo = "¡Buenas tardes!";
  } else {
    saludo = "¡Buenas noches!";
  }

  let aviso;
  switch (dia) {
    case 0:
      aviso = "Hoy domingo solo hacemos entregas.";
      break;
    case 6:
      aviso = "Hoy sábado atendemos hasta las 2:00 p.m.";
      break;
    default:
      aviso = "Hoy atendemos de 9:00 a.m. a 7:00 p.m.";
  }

  document.getElementById("saludo").textContent = saludo + " " + aviso;
}


/*validación y envío del formulario de pedido*/
const formulario = document.getElementById("formulario");
const campoFecha = document.getElementById("fecha");
const mensajeFormulario = document.getElementById("mensajeFormulario");

// respetamos las 48 horas de anticipación indicadas para los pedidos
function ponerFechaMinima() {
  const fecha = new Date();
  fecha.setDate(fecha.getDate() + DIAS_ANTICIPACION);
  const anio = fecha.getFullYear();
  const mes = String(fecha.getMonth() + 1).padStart(2, "0");
  const dia = String(fecha.getDate()).padStart(2, "0");
  campoFecha.min = anio + "-" + mes + "-" + dia;
}

// reúne los datos del cliente y los productos seleccionados para preparar la confirmación
function reunirPedido() {
  const datos = {
    nombre: document.getElementById("nombre").value.trim(),
    celular: document.getElementById("celular").value.trim(),
    fecha: campoFecha.value,
    entrega: document.querySelector('input[name="entrega"]:checked').value,
    detalle: document.getElementById("mensaje").value.trim(),
    items: []
  };

  pedido.forEach(function (item) {
    datos.items.push({ nombre: item.nombre, precio: item.precio, cantidad: item.cantidad });
  });

  datos.total = 0;
  datos.items.forEach(function (item) {
    datos.total += item.precio * item.cantidad;
  });
  return datos;
}

// presenta la fecha en el formato habitual día/mes/año
function formatoFecha(texto) {
  const partes = texto.split("-");
  return partes[2] + "/" + partes[1] + "/" + partes[0];
}

let datosPendientes = null; // el pedido que espera la confirmación del cliente

// primero revisamos el pedido y mostramos una confirmación antes de emitir la boleta
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault(); // evita que la página se recargue

  // no permitimos continuar si todavía no se ha seleccionado ningún producto
  if (pedido.length === 0) {
    errorProductos.hidden = false;
    selectorProductos.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  datosPendientes = reunirPedido();
  document.getElementById("textoConfirmar").textContent =
    datosPendientes.nombre + ", ¿confirmas que deseas enviar tu pedido?";
  document.getElementById("confirmarTotal").textContent = formatoSoles(datosPendientes.total);
  abrirModal(document.getElementById("modalConfirmar"));
});

// si el cliente cancela, conserva los datos para poder corregirlos
document.getElementById("cancelarEnvio").addEventListener("click", function () {
  cerrarModal(document.getElementById("modalConfirmar"));
});

// al confirmar, mostramos el resumen final del pedido
document.getElementById("aceptarEnvio").addEventListener("click", function () {
  const datos = datosPendientes;
  if (datos === null) {
    return;
  }
  cerrarModal(document.getElementById("modalConfirmar"));
  mostrarBoleta(datos);

  mensajeFormulario.textContent = "¡Gracias, " + datos.nombre + "! Recibimos tu pedido. Te escribiremos por WhatsApp para confirmarlo.";
  mensajeFormulario.hidden = false;

  formulario.reset();
  textoBusqueda = "";
  categoriaActiva = "todos";
  pedido = [];
  actualizarPedido();
  datosPendientes = null;
});

// completa la boleta con los datos del cliente y el detalle de los productos
function mostrarBoleta(datos) {
  document.getElementById("boletaNombre").textContent = datos.nombre;
  document.getElementById("boletaCelular").textContent = datos.celular;
  document.getElementById("boletaFecha").textContent = formatoFecha(datos.fecha);
  document.getElementById("boletaEntrega").textContent =
    datos.entrega === "delivery" ? "Delivery" : "Recojo en tienda";

  const filaDetalle = document.getElementById("boletaDetalleFila");
  filaDetalle.hidden = datos.detalle === "";
  document.getElementById("boletaDetalle").textContent = datos.detalle;

  const cuerpo = document.getElementById("boletaCuerpo");
  cuerpo.innerHTML = "";
  datos.items.forEach(function (item) {
    const fila = document.createElement("tr");
    const columnas = [
      item.nombre,
      String(item.cantidad),
      formatoSoles(item.precio),
      formatoSoles(item.precio * item.cantidad)
    ];
    columnas.forEach(function (valor) {
      const celda = document.createElement("td");
      celda.textContent = valor;
      fila.appendChild(celda);
    });
    cuerpo.appendChild(fila);
  });

  document.getElementById("boletaTotal").textContent = formatoSoles(datos.total);

  // preparamos el mensaje con el resumen para que el cliente lo envíe por WhatsApp
  let texto = "Hola Dulcinelly, soy " + datos.nombre + ". Quiero confirmar mi pedido:\n";
  datos.items.forEach(function (item) {
    texto += "- " + item.cantidad + " × " + item.nombre + " (" + formatoSoles(item.precio * item.cantidad) + ")\n";
  });
  texto += "Total: " + formatoSoles(datos.total) + "\n";
  texto += "Entrega: " + formatoFecha(datos.fecha) + " · " + (datos.entrega === "delivery" ? "Delivery" : "Recojo en tienda");
  if (datos.detalle !== "") {
    texto += "\nDetalles: " + datos.detalle;
  }
  document.getElementById("boletaWhatsapp").href =
    "https://wa.me/51986358682?text=" + encodeURIComponent(texto);

  abrirModal(document.getElementById("modalBoleta"));
}


/*apertura y cierre del menú en dispositivos móviles*/
const menuBoton = document.getElementById("menuBoton");
const menu = document.getElementById("menu");

function abrirCerrarMenu() {
  const abierto = menu.classList.toggle("abierto");
  menuBoton.classList.toggle("activo", abierto);
  menuBoton.setAttribute("aria-expanded", abierto);
  menuBoton.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
}

function cerrarMenu() {
  menu.classList.remove("abierto");
  menuBoton.classList.remove("activo");
  menuBoton.setAttribute("aria-expanded", "false");
  menuBoton.setAttribute("aria-label", "Abrir menú");
}

menuBoton.addEventListener("click", abrirCerrarMenu);

// cerramos el menú después de seleccionar una sección
document.querySelectorAll(".menu a").forEach(function (enlace) {
  enlace.addEventListener("click", cerrarMenu);
});

// evitamos que el menú móvil quede abierto al pasar al diseño de escritorio
window.addEventListener("resize", function () {
  if (window.innerWidth >= 1024) {
    cerrarMenu();
  }
});


/*control de las ventanas flotantes*/
// guardamos el elemento activo para devolverle el foco al cerrar la ventana
let ultimoFoco = null;

function abrirModal(modal) {
  ultimoFoco = document.activeElement;
  modal.classList.add("abierto");
  document.body.classList.add("sin-scroll");
  // al abrir la ventana, llevamos el foco a su primer control para facilitar la navegación
  const primero = modal.querySelector(".modal-cerrar") || modal.querySelector(".boton-lleno");
  primero.focus();
}

function cerrarModal(modal) {
  modal.classList.remove("abierto");
  document.body.classList.remove("sin-scroll");
  if (ultimoFoco) {
    ultimoFoco.focus({ preventScroll: true });
  }
}

// ventana con el resumen de productos seleccionados
const modalPedido = document.getElementById("modalPedido");
botonPedido.addEventListener("click", function () {
  abrirModal(modalPedido);
});

// ventana que permite ver cada imagen de la galería ampliada
const modalImagen = document.getElementById("modalImagen");
const imagenAmpliada = document.getElementById("imagenAmpliada");
const textoImagen = document.getElementById("textoImagen");

document.querySelectorAll(".galeria figure img").forEach(function (foto) {
  foto.tabIndex = 0;
  foto.setAttribute("role", "button");

  function ampliar() {
    imagenAmpliada.src = foto.src;
    imagenAmpliada.alt = foto.alt;
    textoImagen.textContent = foto.alt;
    abrirModal(modalImagen);
  }

  foto.addEventListener("click", ampliar);
  foto.addEventListener("keydown", function (evento) {
    if (evento.key === "Enter" || evento.key === " ") {
      evento.preventDefault();
      ampliar();
    }
  });
});

// las ventanas se pueden cerrar desde el botón, el fondo o la tecla Escape
document.querySelectorAll(".modal").forEach(function (modal) {
  modal.addEventListener("click", function (evento) {
    const tocoElFondo = evento.target === modal;
    const tocoCerrar = evento.target.hasAttribute("data-cerrar");
    if (tocoElFondo || tocoCerrar) {
      cerrarModal(modal);
    }
  });
});

document.addEventListener("keydown", function (evento) {
  if (evento.key === "Escape") {
    const abierta = document.querySelector(".modal.abierto");
    if (abierta) {
      cerrarModal(abierta);
    } else {
      cerrarMenu();
    }
  }
});


/*pestañas de la carta: los precios se consultan desde el catálogo principal*/
const pestanasCarta = [
  { id: "postres",   nombre: "Postres",   categorias: ["postres", "bocaditos"] },
  { id: "panaderia", nombre: "Panadería", categorias: ["panaderia"] },
  { id: "salados",   nombre: "Salados",   categorias: ["salados"] },
  { id: "bebidas",   nombre: "Bebidas",   categorias: ["bebidas"] }
];
// evitamos repetir en las pestañas los productos que ya figuran en la tabla inicial
const idsEnTablasBase = ["torta", "tresleches", "selvanegra", "redvelvet", "porcion", "porcionchoc",
                         "porciontl", "porcionrv", "magdalenas", "alfajores", "donas", "galletas"];

function productosDePestana(pestana) {
  return productos.filter(function (p) {
    return pestana.categorias.indexOf(p.categoria) !== -1 && idsEnTablasBase.indexOf(p.id) === -1;
  });
}

function mostrarPestanaCarta(id) {
  document.querySelectorAll(".carta-tab").forEach(function (tab) {
    const activa = tab.dataset.panel === id;
    tab.classList.toggle("activo", activa);
    tab.setAttribute("aria-selected", activa);
    tab.tabIndex = activa ? 0 : -1;
  });

  const base = document.getElementById("panel-base");
  const dinamico = document.getElementById("panelDinamico");
  base.hidden = id !== "base";
  dinamico.hidden = id === "base";
  dinamico.setAttribute("aria-labelledby", "tab-" + id);
  if (id === "base") {
    return;
  }

  const pestana = pestanasCarta.find(function (p) { return p.id === id; });
  dinamico.innerHTML = "";
  const lista = document.createElement("ul");
  lista.className = "carta-lista";
  productosDePestana(pestana).forEach(function (producto) {
    const li = document.createElement("li");
    const nombre = document.createElement("span");
    nombre.className = "carta-nombre";
    nombre.textContent = producto.nombre;
    const precio = document.createElement("strong");
    precio.className = "carta-precio";
    precio.textContent = formatoSoles(producto.precio);
    li.appendChild(nombre);
    li.appendChild(precio);
    lista.appendChild(li);
  });
  dinamico.appendChild(lista);
}

function crearPestanasCarta() {
  const barra = document.getElementById("cartaTabs");
  pestanasCarta.forEach(function (pestana) {
    const tab = document.createElement("button");
    tab.type = "button";
    tab.className = "carta-tab";
    tab.id = "tab-" + pestana.id;
    tab.dataset.panel = pestana.id;
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-selected", "false");
    tab.setAttribute("aria-controls", "panelDinamico");
    tab.tabIndex = -1;
    const texto = document.createElement("span");
    texto.textContent = pestana.nombre;
    const cuenta = document.createElement("small");
    cuenta.textContent = productosDePestana(pestana).length;
    tab.appendChild(texto);
    tab.appendChild(cuenta);
    barra.appendChild(tab);
  });

  barra.addEventListener("click", function (evento) {
    const tab = evento.target.closest(".carta-tab");
    if (tab) {
      mostrarPestanaCarta(tab.dataset.panel);
    }
  });

  // también se puede cambiar de pestaña con las flechas del teclado
  barra.addEventListener("keydown", function (evento) {
    if (evento.key !== "ArrowRight" && evento.key !== "ArrowLeft") {
      return;
    }
    const tabs = Array.from(barra.querySelectorAll(".carta-tab"));
    const actual = tabs.findIndex(function (t) { return t.classList.contains("activo"); });
    const paso = evento.key === "ArrowRight" ? 1 : -1;
    const siguiente = tabs[(actual + paso + tabs.length) % tabs.length];
    mostrarPestanaCarta(siguiente.dataset.panel);
    siguiente.focus();
  });
}


/*preparación inicial de la página y sus componentes*/
document.getElementById("anio").textContent = new Date().getFullYear();
mostrarSaludo();
crearSelectorProductos();
crearFiltros();
crearPestanasCarta();
ponerFechaMinima();
actualizarPedido();
