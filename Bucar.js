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


//buscador de libros
function verDetalles(libro) {
    alert(
        "Código: " + libro.codigo +
        "\nAutor: " + libro.autor +
        "\nCategoría: " + libro.categoria +
        "\nExistencias: " + libro.cantidad +
        "\nPrecio: Q" + libro.precio
    );
}
const buscadorLibros = document.getElementById("buscadorLibros");
const resultadoBusqueda = document.getElementById("resultadoBusqueda");

if (buscadorLibros && resultadoBusqueda) {
  buscadorLibros.addEventListener("input", function() {
    const texto = this.value.toLowerCase().trim();
    const libros = JSON.parse(localStorage.getItem("libros")) || [];

    resultadoBusqueda.innerHTML = "";

    if (texto === "") return;

    const filtrados = libros.filter(libro =>
      libro.codigo.toLowerCase().includes(texto) ||
      libro.titulo.toLowerCase().includes(texto) ||
      libro.autor.toLowerCase().includes(texto) ||
      libro.categoria.toLowerCase().includes(texto)
    
    );

    if (filtrados.length === 0) {
      resultadoBusqueda.innerHTML = `
        <div class="libro-card">
          <h3>Sin resultados</h3>
          <p>No se encontraron libros.</p>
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
          
        ${
             parseInt(libro.cantidad) > 0
                  ? `<button onclick="prestarLibro('${libro.codigo}')" class="btn-prestar">
                  Prestar
              </button>`
                :`<button class="btn-agotado" disabled>
                 Agotado
              </button>`
        }




        </div>


      `;
    });
  });
}
// boton de prestar
function prestarLibro(codigo) {
  localStorage.setItem("libroPrestamo", codigo);
  window.location.href = "preslb.html";
}