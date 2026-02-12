/*********************************
 * AUTO SERIAL - SNIPPET FINAL
 *********************************/

(() => {

  let data = [];
  let index = 0;
  let timer = null;
  let btn = null;

  /* =============================
     Crear Botón
  ============================= */
  function crearBoton() {
    if (btn) return;

    btn = document.createElement("button");

    btn.textContent = "📂 Cargar Seriales";

    Object.assign(btn.style, {
      position: "fixed",
      top: "20px",
      right: "20px",
      zIndex: "999999",
      padding: "10px 15px",
      background: "#2563eb",
      color: "#fff",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
      fontSize: "14px",
      display: "none",
      boxShadow: "0 2px 6px rgba(0,0,0,.3)"
    });

    btn.onclick = cargarArchivo;

    document.body.appendChild(btn);
  }

  /* =============================
     Detectar Formulario
  ============================= */
  function detectarFormulario() {
    return (
      document.getElementById("f_html_seriales") ||
      document.querySelector('[name="f_html_seriales"]') ||
      document.querySelector('form[id*="serial"]') ||
      document.querySelector('form[name*="serial"]')
    );
  }

  /* =============================
     Visible?
  ============================= */
  function esVisible(el) {
    if (!el) return false;

    const style = getComputedStyle(el);

    return (
      el.offsetHeight > 0 &&
      el.offsetWidth > 0 &&
      style.display !== "none" &&
      style.visibility !== "hidden" &&
      style.opacity !== "0"
    );
  }

  /* =============================
     Mostrar Botón
  ============================= */
  function actualizarBoton() {
    const form = detectarFormulario();

    if (form && esVisible(form)) {
      btn.style.display = "block";
    } else {
      btn.style.display = "none";
    }
  }

  /* =============================
     Cargar Archivo
  ============================= */
  function cargarArchivo() {
    const fileInput = document.createElement("input");

    fileInput.type = "file";
    fileInput.accept = ".csv,.txt";

    fileInput.onchange = e => {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();

      reader.onload = () => {

        data = reader.result
          .split(/\r?\n/)
          .map(l => l.trim())
          .filter(Boolean);

        if (!data.length) {
          alert("❌ Archivo vacío");
          return;
        }

        alert("✅ Seriales cargados: " + data.length);

        iniciar();
      };

      reader.readAsText(file);
    };

    fileInput.click();
  }

  /* =============================
     Iniciar Proceso
  ============================= */
  function iniciar() {

    index = 0;

    if (timer) clearInterval(timer);

    timer = setInterval(procesar, 100);
  }

  /* =============================
     Procesar Serial
  ============================= */
  function procesar() {

    const input = document.getElementById("txt_serial");

    if (!input) {
      console.warn("❌ No se encontró txt_serial");
      detener();
      return;
    }

    if (index >= data.length) {
      alert("🎉 Proceso terminado");
      detener();
      return;
    }

    const valor = data[index];

    input.focus();
    input.value = valor;

    input.dispatchEvent(new Event("input", { bubbles: true }));

    ["keydown","keypress","keyup"].forEach(type => {
      input.dispatchEvent(new KeyboardEvent(type, {
        key: "Enter",
        code: "Enter",
        keyCode: 13,
        which: 13,
        bubbles: true
      }));
    });

    console.log("✔ Enviado:", valor);

    index++;
  }

  /* =============================
     Detener
  ============================= */
  function detener() {
    if (timer) clearInterval(timer);
    timer = null;
  }

  /* =============================
     Observer Global
  ============================= */
  function iniciarObserver() {

    const obs = new MutationObserver(() => {
      actualizarBoton();
    });

    obs.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true
    });
  }

  /* =============================
     INIT
  ============================= */

  function init() {
    crearBoton();
    iniciarObserver();
    actualizarBoton();

    console.log("✅ AutoSerial activo");
  }

  init();

})();
