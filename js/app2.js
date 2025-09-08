const API_URL = "https://68bb0de784055bce63f10534.mockapi.io/api/v1/dispositivos_IoT";
const tablaBody = document.querySelector("#tablaRegistros2 tbody");
const ultimoStatusDiv = document.querySelector("#ultimoStatus2 span");

// Cargar últimos 10 registros según ID descendente
async function cargarRegistros() {
  try {
    const res = await fetch(`${API_URL}`);
    let data = await res.json();

    // Ordenar por ID descendente
    data.sort((a, b) => Number(b.id) - Number(a.id));

    // Tomar solo los 10 más recientes
    const ultimos10 = data.slice(0, 10);

    tablaBody.innerHTML = "";
    ultimos10.forEach(registro => {
      tablaBody.innerHTML += `
        <tr>
          <td>${registro.id}</td>
          <td>${registro.name ?? "-"}</td>
          <td>${registro.status}</td>
          <td>${registro.ip}</td>
          <td>${registro.date}</td>
        </tr>
      `;
    });

    if (ultimos10.length > 0) {
      const ultimo = ultimos10[0];
      ultimoStatusDiv.textContent = `${ultimo.name ?? "Dispositivo"} → ${ultimo.status}`;
    } else {
      ultimoStatusDiv.textContent = "Sin registros aún";
    }

  } catch (error) {
    console.error("Error al cargar registros:", error);
  }
}

// Actualización automática cada 2 segundos
setInterval(cargarRegistros, 2000);

// Cargar al inicio
cargarRegistros();