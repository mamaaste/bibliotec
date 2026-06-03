// Abrir menú
function openNav() {
  document.getElementById("mySidenav").style.width = "250px";
  document.getElementById("main").style.marginLeft = "250px";
}

// Cerrar menú
function closeNav() {
  document.getElementById("mySidenav").style.width = "0";
  document.getElementById("main").style.marginLeft = "0";
}

function verDetalles(libro) {
    alert(
        "Código: " + libro.codigo +
        "\nAutor: " + libro.autor +
        "\nCategoría: " + libro.categoria +
        "\nExistencias: " + libro.cantidad +
        "\nPrecio: Q" + libro.precio
    );
}




// Guardar libros
const formLibro = document.getElementById("formLibro");

if (formLibro) {

  let libros = JSON.parse(localStorage.getItem("libros")) || [];

  const foto = document.getElementById("foto");
  const vistaPrevia = document.getElementById("vistaPrevia");

  function generarCodigo() {
    let numero = libros.length + 1;
    let codigo = "LIB-" + String(numero).padStart(3, "0");
    document.getElementById("codigo").value = codigo;
  }

  generarCodigo();

  if (foto && vistaPrevia) {
    foto.addEventListener("change", function() {

      const archivo = this.files[0];

      if (!archivo) return;

      const lector = new FileReader();

      lector.onload = function(e) {
        vistaPrevia.src = e.target.result;
        vistaPrevia.style.display = "block";
      };

      lector.readAsDataURL(archivo);

    });
  }

  formLibro.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!formLibro.checkValidity()) {
      event.stopPropagation();
      formLibro.classList.add("was-validated");
      return;
    }

    const archivo = foto.files[0];
    const lector = new FileReader();

    lector.onload = function(e) {

      const nuevoLibro = {
        codigo: document.getElementById("codigo").value,
        titulo: document.getElementById("titulo").value,
        autor: document.getElementById("autor").value,
        categoria: document.getElementById("categoria").value,
        precio: document.getElementById("precio").value,
        cantidad: document.getElementById("cantidad").value,
        foto: e.target.result
      };

      libros.push(nuevoLibro);

      localStorage.setItem("libros", JSON.stringify(libros));

      alert("Libro registrado correctamente");

      formLibro.reset();
      formLibro.classList.remove("was-validated");

      vistaPrevia.style.display = "none";

      libros = JSON.parse(localStorage.getItem("libros")) || [];

      generarCodigo();
    };

    lector.readAsDataURL(archivo);

  });
}
// Buscar existencias
const buscadorExistencia = document.getElementById("buscadorExistencia");
const tituloFormulario = document.getElementById("titulo");
const resultadoExistencia = document.getElementById("resultadoExistencia");

function buscarLibroExistencia(texto) {
    if (!resultadoExistencia) return;

    texto = texto.toLowerCase().trim();

    const libros = JSON.parse(localStorage.getItem("libros")) || [];

    resultadoExistencia.innerHTML = "";

    if (texto === "") return;

    const filtrados = libros.filter(libro =>
        libro.codigo.toLowerCase().includes(texto) ||
        libro.titulo.toLowerCase().includes(texto) ||
        libro.autor.toLowerCase().includes(texto)
    );

    filtrados.forEach(libro => {
        resultadoExistencia.innerHTML += `
            <div class="libro-card">
                <img src="${libro.foto}" alt="${libro.titulo}">
                <h3>${libro.titulo}</h3>
                <p><strong>Código:</strong> ${libro.codigo}</p>
                <p><strong>Existencias:</strong> ${libro.cantidad}</p>

                <input
                    type="number"
                    min="1"
                    value="1"
                    id="cant-${libro.codigo}"
                    class="form-cantidad"
                >

                <br>

                <button
                    class="btn-agregar"
                    onclick="agregarCantidad('${libro.codigo}')">
                    ➕ Agregar Existencia
                </button>
            </div>
        `;
    });
}

if (buscadorExistencia) {
    buscadorExistencia.addEventListener("input", function() {
        buscarLibroExistencia(this.value);
    });
}

if (tituloFormulario) {
    tituloFormulario.addEventListener("input", function() {
        buscarLibroExistencia(this.value);
    });
}

//Sumar cantidad
function agregarCantidad(codigo) {

    let libros = JSON.parse(localStorage.getItem("libros")) || [];

    const libro = libros.find(l => l.codigo === codigo);

    const cantidadAgregar = parseInt(
        document.getElementById(`cant-${codigo}`).value
    );

    if (!cantidadAgregar || cantidadAgregar < 1) {
        alert("Ingrese una cantidad válida.");
        return;
    }

    libro.cantidad =
        parseInt(libro.cantidad) + cantidadAgregar;

    localStorage.setItem("libros", JSON.stringify(libros));

    alert(
        "Existencias actualizadas.\n\n" +
        "Libro: " + libro.titulo + "\n" +
        "Nueva cantidad: " + libro.cantidad
    );

    location.reload();
}


function eliminarLibro() {

    const codigo = document.getElementById("codigoEliminar").value.trim();

    if (!codigo) {
        alert("Ingrese un código.");
        return;
    }

    let libros = JSON.parse(localStorage.getItem("libros")) || [];

    const existe = libros.find(libro => libro.codigo === codigo);

    if (!existe) {
        alert("No existe un libro con ese código.");
        return;
    }

    const confirmar = confirm(
        `¿Desea eliminar el libro "${existe.titulo}"?`
    );

    if (!confirmar) return;

    libros = libros.filter(libro => libro.codigo !== codigo);

    localStorage.setItem("libros", JSON.stringify(libros));

    alert("Libro eliminado correctamente.");

    document.getElementById("codigoEliminar").value = "";
}