import { auth, db, firebaseConfigurado } from "./firebase-config.js";
import {
  createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  doc, setDoc, addDoc, collection, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// ---------------------------
// Utilidades de UI
// ---------------------------
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function $(id) { return document.getElementById(id); }

function setError(input, message) {
  const errorEl = $(`error-${input.id}`) || document.querySelector(`[id="error-${input.name}"]`);
  if (errorEl) errorEl.textContent = message || "";
  if (message) {
    input.setAttribute("aria-invalid", "true");
  } else {
    input.removeAttribute("aria-invalid");
  }
}

function clearFormFeedback(feedbackEl) {
  feedbackEl.textContent = "";
  feedbackEl.className = "feedback-form";
}

function showFeedback(feedbackEl, type, message) {
  feedbackEl.textContent = message;
  feedbackEl.className = `feedback-form visible ${type}`;
}

function validarEmail(input) {
  const value = input.value.trim();
  if (!value) return "El correo electrónico es obligatorio.";
  if (!EMAIL_RE.test(value)) return "Introduce un correo electrónico válido (ejemplo: nombre@dominio.com).";
  return "";
}

function validarObligatorio(input, nombreCampo) {
  if (!input.value.trim()) return `El campo ${nombreCampo} es obligatorio.`;
  return "";
}

// ---------------------------
// Mostrar / ocultar contraseña
// ---------------------------
function initPasswordToggles() {
  document.querySelectorAll(".toggle-password").forEach((btn) => {
    btn.addEventListener("click", () => {
      const input = $(btn.dataset.target);
      if (!input) return;
      const visible = input.type === "text";
      input.type = visible ? "password" : "text";
      btn.setAttribute("aria-pressed", String(!visible));
      btn.setAttribute("aria-label", visible ? "Mostrar contraseña" : "Ocultar contraseña");
      const icon = btn.querySelector("i");
      if (icon) {
        icon.className = visible ? "fa-solid fa-eye" : "fa-solid fa-eye-slash";
      }
    });
  });
}

// ---------------------------
// Registro
// ---------------------------
function initRegistro() {
  const form = $("form-registro");
  if (!form) return;
  const feedback = $("feedback-registro");

  const nombre = $("nombre");
  const apellidos = $("apellidos");
  const email = $("email-registro");
  const password = $("password-registro");
  const passwordConfirm = $("password-confirmar");
  const fechaNacimiento = $("fecha-nacimiento");
  const telefono = $("telefono");
  const direccion = $("direccion");
  const aceptaPrivacidad = $("acepta-privacidad");

  function validar() {
    let ok = true;
    clearFormFeedback(feedback);

    const errNombre = validarObligatorio(nombre, "nombre");
    setError(nombre, errNombre); ok = ok && !errNombre;

    const errApellidos = validarObligatorio(apellidos, "apellidos");
    setError(apellidos, errApellidos); ok = ok && !errApellidos;

    const errEmail = validarEmail(email);
    setError(email, errEmail); ok = ok && !errEmail;

    let errPass = "";
    if (!password.value) errPass = "La contraseña es obligatoria.";
    else if (password.value.length < 8) errPass = "La contraseña debe tener al menos 8 caracteres.";
    setError(password, errPass); ok = ok && !errPass;

    let errConfirm = "";
    if (!passwordConfirm.value) errConfirm = "Debes repetir la contraseña.";
    else if (passwordConfirm.value !== password.value) errConfirm = "Las contraseñas no coinciden.";
    setError(passwordConfirm, errConfirm); ok = ok && !errConfirm;

    const errFecha = validarObligatorio(fechaNacimiento, "fecha de nacimiento");
    setError(fechaNacimiento, errFecha); ok = ok && !errFecha;

    const errDir = validarObligatorio(direccion, "dirección postal");
    setError(direccion, errDir); ok = ok && !errDir;

    setError(telefono, ""); // opcional

    const errPriv = !aceptaPrivacidad.checked ? "Debes aceptar el aviso legal y la política de privacidad." : "";
    setError(aceptaPrivacidad, errPriv); ok = ok && !errPriv;

    return ok;
  }

  // Validación ligera al salir de campos
  [nombre, apellidos, email, password, passwordConfirm, fechaNacimiento, direccion].forEach((input) => {
    input.addEventListener("blur", () => validar());
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!validar()) {
      showFeedback(feedback, "error", "Revisa los campos marcados antes de continuar.");
      return;
    }

    if (!firebaseConfigurado) {
      showFeedback(feedback, "error", "Firebase no está configurado. Añade tus credenciales en js/firebase-config.js para activar el registro.");
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Creando cuenta...';

    try {
      // 1) Crear credenciales en Firebase Authentication (no se guarda contraseña en Firestore)
      const cred = await createUserWithEmailAndPassword(auth, email.value.trim(), password.value);

      // 2) Guardar datos adicionales del perfil en Firestore
      await setDoc(doc(db, "usuarios", cred.user.uid), {
        uid: cred.user.uid,
        nombre: nombre.value.trim(),
        apellidos: apellidos.value.trim(),
        email: email.value.trim().toLowerCase(),
        fechaNacimiento: fechaNacimiento.value,
        telefono: telefono.value.trim(),
        direccion: direccion.value.trim(),
        aceptaPrivacidad: true,
        creadoEn: serverTimestamp()
      });

      showFeedback(feedback, "exito", "Cuenta creada correctamente. Ya puedes iniciar sesión.");
      form.reset();
      form.querySelectorAll("[aria-invalid]").forEach((el) => el.removeAttribute("aria-invalid"));
    } catch (err) {
      showFeedback(feedback, "error", mensajeFirebase(err));
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<i class="fa-solid fa-user-plus" aria-hidden="true"></i> Crear cuenta';
    }
  });
}

// ---------------------------
// Login
// ---------------------------
function initLogin() {
  const form = $("form-login");
  if (!form) return;
  const feedback = $("feedback-login");
  const email = $("email-login");
  const password = $("password-login");

  function validar() {
    let ok = true;
    clearFormFeedback(feedback);

    const errEmail = validarEmail(email);
    setError(email, errEmail); ok = ok && !errEmail;

    const errPass = !password.value ? "La contraseña es obligatoria." : "";
    setError(password, errPass); ok = ok && !errPass;

    return ok;
  }

  [email, password].forEach((input) => input.addEventListener("blur", validar));

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!validar()) {
      showFeedback(feedback, "error", "Revisa los campos marcados antes de continuar.");
      return;
    }

    if (!firebaseConfigurado) {
      showFeedback(feedback, "error", "Firebase no está configurado. Añade tus credenciales en js/firebase-config.js para activar el acceso.");
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Accediendo...';

    try {
      const cred = await signInWithEmailAndPassword(auth, email.value.trim(), password.value);

      // Registrar acceso en Firestore (fecha y hora)
      await addDoc(collection(db, "accesos"), {
        uid: cred.user.uid,
        email: cred.user.email,
        fechaAcceso: serverTimestamp(),
        userAgent: navigator.userAgent
      });

      showFeedback(feedback, "exito", "Acceso correcto. Bienvenido/a a la comunidad de The Chosen.");
      form.reset();
      form.querySelectorAll("[aria-invalid]").forEach((el) => el.removeAttribute("aria-invalid"));
    } catch (err) {
      showFeedback(feedback, "error", mensajeFirebase(err));
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<i class="fa-solid fa-right-to-bracket" aria-hidden="true"></i> Iniciar sesión';
    }
  });
}

function mensajeFirebase(err) {
  const code = err?.code || "";
  const mapa = {
    "auth/email-already-in-use": "Este correo electrónico ya está registrado.",
    "auth/invalid-email": "El formato del correo electrónico no es válido.",
    "auth/weak-password": "La contraseña es demasiado débil. Usa al menos 8 caracteres.",
    "auth/user-not-found": "No existe una cuenta con ese correo electrónico.",
    "auth/wrong-password": "La contraseña no es correcta.",
    "auth/invalid-credential": "Correo o contraseña incorrectos.",
    "auth/too-many-requests": "Demasiados intentos. Espera unos minutos y vuelve a intentarlo.",
    "permission-denied": "No tienes permisos para realizar esta operación en Firestore."
  };
  return mapa[code] || "Ha ocurrido un error. Comprueba la configuración de Firebase e inténtalo de nuevo.";
}

// Inicialización
initPasswordToggles();
initRegistro();
initLogin();
