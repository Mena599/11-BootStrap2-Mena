document.addEventListener("DOMContentLoaded", function () {
  const btnGuardar = document.getElementById("btnGuardar");
  const tabla = document.querySelector("#tablaUsuarios tbody");
  const modalEl = document.getElementById("usuarioModal");
  const modal = new bootstrap.Modal(modalEl);

  let filaEditando = null;

  btnGuardar.addEventListener("click", function () {
    const nickname = document.getElementById("nickname").value;
    const nombre = document.getElementById("nombre").value;
    const rol = document.getElementById("rol").value;

    if (nickname === "" || nombre === "" || rol === "") {
      alert("Por favor llena todos los campos");
      return;
    }

    // Si se está editando una fila existente
    if (filaEditando) {
      filaEditando.cells[1].textContent = nickname;
      filaEditando.cells[2].textContent = nombre;
      filaEditando.cells[3].textContent = rol;
      filaEditando = null;
    } else {
      // Crear una nueva fila
      const nuevaFila = tabla.insertRow();
      nuevaFila.insertCell(0).textContent = tabla.rows.length;
      nuevaFila.insertCell(1).textContent = nickname;
      nuevaFila.insertCell(2).textContent = nombre;
      nuevaFila.insertCell(3).textContent = rol;
      const celdaEstado = nuevaFila.insertCell(4);
      celdaEstado.innerHTML = `
        <div class="form-check form-switch d-flex justify-content-center">
          <input class="form-check-input" type="checkbox" checked>
        </div>
      `;
      const celdaEditar = nuevaFila.insertCell(5);
      const btnEditar = document.createElement("button");
      btnEditar.className = "btn btn-sm btn-warning";
      btnEditar.textContent = "Editar";
      btnEditar.addEventListener("click", function () {
        filaEditando = nuevaFila;
        document.getElementById("nickname").value = nuevaFila.cells[1].textContent;
        document.getElementById("nombre").value = nuevaFila.cells[2].textContent;
        document.getElementById("rol").value = nuevaFila.cells[3].textContent;
        modal.show();
      });
      celdaEditar.appendChild(btnEditar);
    }

    // limpiar formulario y cerrar modal
    document.getElementById("formUsuario").reset();
    modal.hide();
  });
});
