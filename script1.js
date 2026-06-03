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

// libros aleatorios
function mostrarLibrosInicio() {
  const contenedor = document.getElementById("librosInicio");

  if (!contenedor) return;

  const libros = JSON.parse(localStorage.getItem("libros")) || [];

  if (libros.length === 0) {
    contenedor.innerHTML = `
      <div class="libro-card">
        <h3>Sin libros registrados</h3>
        <p>Registre libros para mostrarlos en el inicio.</p>
      </div>
    `;
    return;
  }

  const librosMezclados = libros.sort(() => Math.random() - 0.5);
  const seleccionados = librosMezclados.slice(0, 3);

  contenedor.innerHTML = "";

  seleccionados.forEach(libro => {
    contenedor.innerHTML += `
      <div class="libro-card">
        <img src="${libro.foto}" alt="${libro.titulo}">
        <h3>${libro.titulo}</h3>
        <p><strong>Autor:</strong> ${libro.autor}</p>
        <p><strong>Categoría:</strong> ${libro.categoria}</p>
        <p><strong>Disponible:</strong> ${libro.cantidad}</p>
        <button onclick='verDetalles(${JSON.stringify(libro)})'>
        Ver detalles
        </button>
      </div>
    `;
  });
}

document.addEventListener("DOMContentLoaded", function() {
  mostrarLibrosInicio();
});