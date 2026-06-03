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

// buscar existencias
const buscadorExistencia = document.getElementById("buscadorExistencia");
const resultadoExistencia = document.getElementById("resultadoExistencia");

if (buscadorExistencia && resultadoExistencia) {

    buscadorExistencia.addEventListener("input", function() {

        const texto = this.value.toLowerCase().trim();

        const libros = JSON.parse(localStorage.getItem("libros")) || [];

        const filtrados = libros.filter(libro =>
            libro.codigo.toLowerCase().includes(texto) ||
            libro.titulo.toLowerCase().includes(texto) ||
            libro.autor.toLowerCase().includes(texto)
        );

        resultadoExistencia.innerHTML = "";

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

// Contar libros existentes
function mostrarLibrosExistentes() {
  const libros = JSON.parse(localStorage.getItem("libros")) || [];
  const total = document.getElementById("totalExistentes");

  if (total) {
    total.textContent = libros.length;
  }
}

document.addEventListener("DOMContentLoaded", function() {
  mostrarLibrosExistentes();
});

// Ver libros por categoría
function verCategoria(categoria) {
  const libros = JSON.parse(localStorage.getItem("libros")) || [];
  const filtrados = libros.filter(libro => libro.categoria === categoria);
  const resultado = document.getElementById("resultadoCategoria");

  if (!resultado) return;

  if (filtrados.length === 0) {
    resultado.innerHTML = `
      <div class="existentes-card">
        <h3>${categoria}</h3>
        <p style="font-size:18px;">No hay libros registrados en esta categoría.</p>
      </div>
    `;
    return;
  }

  let html = `<h3 class="titulo-categoria">${categoria}</h3><div class="contenedor-libros">`;

  filtrados.forEach(libro => {
    html += `
      <div class="libro-card">
        <img src="${libro.foto}" alt="${libro.titulo}">
        <h3>${libro.titulo}</h3>
        <p><strong>Autor:</strong> ${libro.autor}</p>
        <p><strong>Precio:</strong> Q${libro.precio}</p>
        <p><strong>Cantidad:</strong> ${libro.cantidad}</p>
      </div>
    `;
  });

  html += `</div>`;
  resultado.innerHTML = html;
}

// ver los todos lo libros
function verTodosLosLibros() {

    const libros = JSON.parse(localStorage.getItem("libros")) || [];

    const resultado = document.getElementById("resultadoCategoria");

    if (libros.length === 0) {

        resultado.innerHTML = `
            <div class="existentes-card">
                <h3>Biblioteca</h3>
                <p>No hay libros registrados.</p>
            </div>
        `;

        return;
    }

    let html = `
        <h3 class="titulo-categoria">
            Todos los Libros Registrados
        </h3>

        <div class="contenedor-libros">
    `;

    libros.forEach(libro => {

        html += `
            <div class="libro-card">

                <img src="${libro.foto}" alt="${libro.titulo}">

                <h3>${libro.titulo}</h3>

                <p><strong>Autor:</strong> ${libro.autor}</p>

                <p><strong>Categoría:</strong> ${libro.categoria}</p>

                <p><strong>Precio:</strong> Q${libro.precio}</p>

                <p><strong>Cantidad:</strong> ${libro.cantidad}</p>

            </div>
        `;
    });

    html += `</div>`;

    resultado.innerHTML = html;
}

//buscar libros 
const buscadorLibros = document.getElementById("buscadorLibros");
const resultadoBusqueda = document.getElementById("resultadoBusqueda");

if (buscadorLibros && resultadoBusqueda) {
  buscadorLibros.addEventListener("input", function() {
    const texto = buscadorLibros.value.toLowerCase().trim();
    const libros = JSON.parse(localStorage.getItem("libros")) || [];

    const filtrados = libros.filter(libro =>
      libro.codigo.toLowerCase().includes(texto) ||
      libro.titulo.toLowerCase().includes(texto) ||
      libro.autor.toLowerCase().includes(texto) ||
      libro.categoria.toLowerCase().includes(texto)
    );

    resultadoBusqueda.innerHTML = "";

    if (texto === "") {
      resultadoBusqueda.innerHTML = "";
      return;
    }

    if (filtrados.length === 0) {
      resultadoBusqueda.innerHTML = `
        <div class="libro-card">
          <h3>Sin resultados</h3>
          <p>No se encontraron libros con esa búsqueda.</p>
        </div>
      `;
      return;
    }

    filtrados.forEach(libro => {
    resultadoBusqueda.innerHTML += `
  <div class="libro-card">

    <img src="${libro.foto}" alt="${libro.titulo}">

    <h3>${libro.titulo}</h3>

    <p><strong>Código:</strong> ${libro.codigo}</p>

    <p><strong>Autor:</strong> ${libro.autor}</p>

    <p><strong>Categoría:</strong> ${libro.categoria}</p>

    <p><strong>Existencias:</strong> ${libro.cantidad}</p>

    

    <p><strong>Existencias:</strong> ${libro.cantidad}</p>

<p>
  <strong>Estado:</strong>
  ${parseInt(libro.cantidad) > 0 ? "✅ Disponible" : "❌ Agotado"}
</p>

${
  parseInt(libro.cantidad) > 0
  ? `<button onclick="prestarLibro('${libro.codigo}')" class="btn-prestar">
       Prestar
     </button>`
  : `<button class="btn-agotado" disabled>
       Agotado
     </button>`
}

  </div>
`;
    });
  });
}

//prestar libro
function prestarLibro(codigo) {
  localStorage.setItem("libroPrestamo", codigo);
  window.location.href = "preslb.html";
}

// Operación prestar
const formPrestamo = document.getElementById("formPrestamo");

if (formPrestamo) {
  const codigoPrestamo = localStorage.getItem("libroPrestamo");

  let libros = JSON.parse(localStorage.getItem("libros")) || [];
  let prestamos = JSON.parse(localStorage.getItem("prestamos")) || [];

  const libro = libros.find(l => l.codigo === codigoPrestamo);
  const datosLibro = document.getElementById("datosLibro");

  if (libro && datosLibro) {
    datosLibro.innerHTML = `
      <div class="libro-card">
        <img src="${libro.foto}" alt="${libro.titulo}">
        <h3>${libro.titulo}</h3>
        <p><strong>Código:</strong> ${libro.codigo}</p>
        <p><strong>Autor:</strong> ${libro.autor}</p>
        <p><strong>Existencias:</strong> ${libro.cantidad}</p>
      </div>
    `;
  }

  formPrestamo.addEventListener("submit", function(e) {
    e.preventDefault();

    if (!libro) {
      alert("No se encontró el libro.");
      return;
    }

    if (parseInt(libro.cantidad) <= 0) {
      alert("No hay existencias disponibles.");
      return;
    }

    const nuevoPrestamo = {
      codigoLibro: libro.codigo,
      tituloLibro: libro.titulo,
      nombrePersona: document.getElementById("nombrePersona").value,
      telefonoPersona: document.getElementById("telefonoPersona").value,
      fechaPrestamo: document.getElementById("fechaPrestamo").value,
      fechaDevolucion: document.getElementById("fechaDevolucion").value,
      estado: "Prestado"
    };

    prestamos.push(nuevoPrestamo);

    libro.cantidad = parseInt(libro.cantidad) - 1;

    localStorage.setItem("prestamos", JSON.stringify(prestamos));
    localStorage.setItem("libros", JSON.stringify(libros));

    alert("Préstamo realizado correctamente. Existencia actual: " + libro.cantidad);

    window.location.href = "index.html";
  });
}
//libros prestados
function mostrarTablaPrestamos() {
  const tabla = document.getElementById("tablaPrestamos");
  if (!tabla) return;

  const prestamos = JSON.parse(localStorage.getItem("prestamos")) || [];

  tabla.innerHTML = "";

  if (prestamos.length === 0) {
    tabla.innerHTML = `
      <tr>
        <td colspan="8" class="text-center">No hay préstamos registrados.</td>
      </tr>
    `;
    return;
  }

  prestamos.forEach((prestamo, index) => {
    tabla.innerHTML += `
      <tr>
        <td>${prestamo.codigoLibro}</td>
        <td>${prestamo.tituloLibro}</td>
        <td>${prestamo.nombrePersona}</td>
        <td>${prestamo.telefonoPersona}</td>
        <td>${prestamo.fechaPrestamo}</td>
        <td>${prestamo.fechaDevolucion}</td>
        <td>${prestamo.estado}</td>
        <td>
          ${
            prestamo.estado === "Prestado"
            ? `<button class="btn btn-success btn-sm" onclick="devolverLibro(${index})">Devolver</button>`
            : `<span class="badge bg-secondary">Devuelto</span>`
          }
        </td>
      </tr>
    `;
  });
}

function devolverLibro(index) {
  let prestamos = JSON.parse(localStorage.getItem("prestamos")) || [];
  let libros = JSON.parse(localStorage.getItem("libros")) || [];

  const prestamo = prestamos[index];

  if (!prestamo || prestamo.estado === "Devuelto") return;

  const libro = libros.find(l => l.codigo === prestamo.codigoLibro);

  if (libro) {
    libro.cantidad = parseInt(libro.cantidad) + 1;
  }

  prestamo.estado = "Devuelto";

  let devueltos = prestamos.filter(p => p.estado === "Devuelto");

  while (devueltos.length > 5) {
    const indiceEliminar = prestamos.findIndex(p => p.estado === "Devuelto");

    if (indiceEliminar !== -1) {
      prestamos.splice(indiceEliminar, 1);
    }

    devueltos = prestamos.filter(p => p.estado === "Devuelto");
  }

  localStorage.setItem("libros", JSON.stringify(libros));
  localStorage.setItem("prestamos", JSON.stringify(prestamos));

  alert("Libro devuelto correctamente.");

  mostrarTablaPrestamos();
}

document.addEventListener("DOMContentLoaded", mostrarTablaPrestamos);