# The Chosen · Registro y Autenticación

Proyecto sencillo de registro e inicio de sesión con temática *The Chosen*, coherente con la web anterior.

## Estructura

```text
the-chosen-auth/
├── assets/img/          # Imágenes de The Chosen
├── css/styles.css       # Estilos y sistema visual
├── js/
│   ├── firebase-config.js  # Configuración Firebase (completar)
│   └── auth.js             # Validación, UI y lógica Firebase
├── design.md            # Sistema de diseño / tokens
├── firestore.rules      # Ejemplo de reglas de seguridad Firestore
├── registro.html        # Formulario de registro
└── login.html           # Formulario de login
```

## Cómo usar

1. Abre la carpeta en **Visual Studio Code**.
2. Para probar en local, usa una extensión como **Live Server** (los módulos JS funcionan mejor sobre HTTP).
3. Abre `registro.html` o `login.html`.

## Configurar Firebase

1. Crea un proyecto en [Firebase Console](https://console.firebase.google.com/).
2. En **Authentication**, habilita el proveedor **Correo electrónico/contraseña**.
3. En **Firestore Database**, crea una base de datos.
4. En Configuración del proyecto > Tus apps > Web, copia la configuración.
5. Pega los valores en `js/firebase-config.js`.
6. Publica las reglas de `firestore.rules` en Firestore > Rules.

## Qué hace

- **Registro**: valida campos, crea usuario en Firebase Authentication y guarda el perfil en Firestore (`usuarios/{uid}`) sin almacenar contraseña.
- **Login**: valida campos, autentica con Firebase Authentication y registra el acceso en Firestore (`accesos`) con `serverTimestamp()`.
- **Validaciones JS**: campos obligatorios, formato de email por regex, contraseñas coincidentes, mostrar/ocultar contraseña, mensajes de error.

## RGPD / LOPDGDD

El registro incluye un checkbox de aviso legal y consentimiento. Antes de un uso real, añade el texto legal completo, finalidad, base legitimadora, conservación, derechos y contacto del responsable.
