const API_URL = "https://68bb0de784055bce63f10534.mockapi.io/api/v1/dispositivos_IoT";
const form = document.getElementById("statusForm");
const tablaBody = document.querySelector("#tablaRegistros tbody");
const ultimoStatusDiv = document.querySelector("#ultimoStatus span");

// Obtener IP pública automáticamente
async function getPublicIP() {
  try {
    const res = await fetch("https://api.ipify.org?format=json");
    const data = await res.json();
    return data.ip;
  } catch (error) {
    console.error("Error obteniendo IP:", error);
    return "0.0.0.0";
  }
}

// Cargar últimos 5 registros según ID descendente
async function cargarRegistros() {
  try {
    // Traemos todos los registros
    const res = await fetch(`${API_URL}`);
    let data = await res.json();

    // Ordenar por id descendente
    data.sort((a, b) => Number(b.id) - Number(a.id));

    // Tomar solo los primeros 5
    const ultimos5 = data.slice(0, 5);

    tablaBody.innerHTML = "";
    ultimos5.forEach(registro => {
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

    if (ultimos5.length > 0) {
      const ultimo = ultimos5[0]; // el id más grande = más reciente
      ultimoStatusDiv.textContent = `${ultimo.name ?? "Dispositivo"} → ${ultimo.status}`;
    } else {
      ultimoStatusDiv.textContent = "Sin registros aún";
    }

  } catch (error) {
    console.error("Error al cargar registros:", error);
  }
}

// Agregar nuevo registro
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const status = document.getElementById("status").value;

  if (!name) {
    alert("Por favor ingresa el nombre del dispositivo.");
    return;
  }

  const ip = await getPublicIP();
  const fecha = new Date().toLocaleString("es-MX", { timeZone: "America/Mexico_City" });

  try {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, status, ip, date: fecha })
    });

    form.reset();
    await cargarRegistros();

  } catch (error) {
    console.error("Error al agregar registro:", error);
  }
});

// Cargar registros al inicio
cargarRegistros();
