# 📬 Backend — Formulario de Contacto con NestJS

Backend de un formulario de contacto desarrollado con **NestJS**. Recibe los datos del formulario y envía un correo electrónico al destinatario configurado mediante **SMTP** y **Nodemailer**.

---

## ✨ Funcionalidad

El sistema recibe los siguientes campos del formulario:

| Campo | Descripción |
|---|---|
| `nombres` | Nombres del remitente |
| `apellidos` | Apellidos del remitente |
| `dni` | Documento de identidad |
| `cargo` | Cargo o puesto del remitente |
| `empresa` | Empresa u organización |
| `correo` | Correo electrónico del remitente |
| `descripcion` | Mensaje o descripción del contacto |

Cuando el usuario envía el formulario, el backend **valida los datos** y **envía un correo** al destinatario configurado en las variables de entorno.

---

## 🛠️ Tecnologías usadas

- [NestJS](https://nestjs.com/)
- [Nodemailer](https://nodemailer.com/)
- [class-validator](https://github.com/typestack/class-validator)
- [class-transformer](https://github.com/typestack/class-transformer)
- [@nestjs/config](https://docs.nestjs.com/techniques/configuration)

---

## ✅ Requisitos previos

Antes de ejecutar el proyecto, asegúrate de tener instalado:

- [Node.js](https://nodejs.org/)
- npm

---

## 📦 Instalación
```bash
npm install
```

---

## ⚙️ Configuración de variables de entorno

Crea un archivo `.env` en la raíz del proyecto. Puedes usar `.env.example` como guía.
```env
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USER=xxxxx@gmail.com
MAIL_PASS=xxxxxxxxxxxxxxxx
MAIL_FROM=xxxxx@gmail.com
MAIL_TO=xxxxx@gmail.com
```

### Descripción de cada variable

| Variable | Descripción |
|---|---|
| `MAIL_HOST` | Servidor SMTP (ej. `smtp.gmail.com`) |
| `MAIL_PORT` | Puerto SMTP (ej. `587` para Gmail) |
| `MAIL_USER` | Correo que autentica el envío SMTP |
| `MAIL_PASS` | **App Password** generada desde la cuenta (no la contraseña normal) |
| `MAIL_FROM` | Remitente que aparecerá en el correo enviado |
| `MAIL_TO` | Destinatario que recibirá los mensajes del formulario |

> **⚠️ Importante:** En `MAIL_PASS` no debes colocar la contraseña normal de tu cuenta. Debes usar una **contraseña de aplicación (App Password)**.

---

## 📧 Configuración de Gmail para pruebas

### Paso 1 — Activar la verificación en dos pasos

Activa la verificación en dos pasos desde tu cuenta de Google:

🔗 https://myaccount.google.com/signinoptions/two-step-verification

📄 [Documentación oficial de Google](https://support.google.com/accounts/answer/185839)

### Paso 2 — Generar una contraseña de aplicación

Una vez activada la verificación en dos pasos, genera una App Password:

🔗 https://myaccount.google.com/apppasswords

📄 [Documentación oficial de Google](https://support.google.com/accounts/answer/185833)

> **Nota:** Si tu cuenta es institucional o tiene políticas especiales, la opción de App Password puede no estar disponible.

---

## 🚀 Ejecución del proyecto
```bash
# Modo desarrollo
npm run start:dev
```

---

## 🔌 Endpoint disponible
```
POST /contacto/enviar
```

### Body de ejemplo (JSON)
```json
{
  "nombres": "Juan",
  "apellidos": "Perez",
  "dni": "12345678",
  "cargo": "Gerente",
  "empresa": "Empresa SAC",
  "correo": "cliente@gmail.com",
  "descripcion": "Quiero información sobre sus servicios."
}
```

### Respuesta esperada
```json
{
  "message": "Correo enviado correctamente"
}
```

---

## 🧪 Cómo probar con Postman

1. Abre Postman y crea una nueva petición.
2. Selecciona el método **POST**.
3. Usa la URL: `http://localhost:3000/contacto/enviar`
4. Ve a la pestaña **Body** → selecciona **raw** → cambia el tipo a **JSON**.
5. Pega el body de ejemplo mostrado arriba.
6. Presiona **Send**.

Si la configuración SMTP es correcta, el backend validará los datos, enviará el correo y responderá con `"Correo enviado correctamente"`.

---

## 🔄 Flujo general del sistema
```
Cliente → POST /contacto/enviar
       → Validación de campos (DTOs + class-validator)
       → Construcción del correo
       → Envío por SMTP con Nodemailer
       → Correo llega a MAIL_TO
       → Respuesta: { message: "Correo enviado correctamente" }
```

> El sistema puede configurar `replyTo` con el correo del usuario, permitiendo que la empresa responda directamente al remitente del formulario.

---

## 🏢 Consideraciones para entorno de producción

Durante las pruebas puede usarse una cuenta Gmail personal como remitente SMTP. Sin embargo, en producción se recomienda usar correos corporativos:

- **Remitente:** `sistema@empresa.com`
- **Destinatario:** `contacto@empresa.com`

Esto ofrece un flujo más profesional y evita depender de cuentas personales.

---

## 📄 Archivo `.env.example`
```env
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USER=xxxxx@gmail.com
MAIL_PASS=xxxxxxxxxxxxxxxx
MAIL_FROM=xxxxx@gmail.com
MAIL_TO=xxxxx@gmail.com
```