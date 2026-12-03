# SectorB

SectorB es una aplicación web para reservar turnos en una barbería. Los clientes pueden elegir un servicio, un barbero y un horario, y consultar sus próximos turnos desde su perfil. El panel de administración permite gestionar turnos, clientes, servicios y barberos.

## Reservas

- Los turnos del día se solicitan sin seña y quedan pendientes de confirmación.
- Las reservas para una fecha futura requieren una **seña ficticia de ARS 1.000** mediante Mercado Pago Checkout Pro. Cuando la API verifica la aprobación, confirma el turno y envía un aviso por correo mediante Resend.
- Los domingos la barbería está cerrada. El calendario los deshabilita y la API rechaza las solicitudes para ese día.
- En **Mi perfil** se pueden ver los próximos turnos pendientes y confirmados. Las listas activas del panel ocultan los turnos pendientes o confirmados cuando pasa su hora de inicio.

Las fechas y los horarios de reserva se muestran según la zona horaria de Buenos Aires. La interfaz se adapta a pantallas de escritorio y celulares.

## Tecnologías

| Parte | Herramientas |
| --- | --- |
| Frontend | React, Vite, React Router, Zustand y Axios |
| Backend | Node.js, Express y MongoDB con Mongoose |
| Integraciones | Mercado Pago Checkout Pro con Orders API y Resend |

El servidor está en el repositorio [SectorB-API](https://github.com/leandroblanca/SectorB-API).

## Ejecutar en local

Necesitás Node.js 22.12 o posterior, npm y una base de datos MongoDB accesible desde la API.

### 1. Iniciar la API

```bash
git clone --branch feat/reservas-sectorb https://github.com/leandroblanca/SectorB-API.git
cd SectorB-API
npm ci
```

Creá un archivo `.env` en la raíz de **SectorB-API** con tus valores locales:

```dotenv
PORT=3000
MONGODB_URI=tu_uri_de_mongodb
JWT_SECRET=tu_clave_privada_para_tokens
MP_TEST_ACCESS_TOKEN=tu_access_token_de_prueba
BOOKING_RETURN_URL=http://localhost:5173/book-appointment
RESEND_API_KEY=tu_clave_de_resend
BOOKING_EMAIL_FROM=onboarding@resend.dev
BOOKING_EMAIL_TO=tu_correo@example.com
```

Para probar la seña, usá el **Access Token del entorno Prueba** de tu aplicación de Mercado Pago. Si usás `onboarding@resend.dev`, configurá `BOOKING_EMAIL_TO` con el correo de tu cuenta de Resend. Guardá las credenciales únicamente en el `.env` local de la API.

```bash
npm run dev
```

### 2. Iniciar el frontend

En otra terminal:

```bash
git clone --branch fix/inicio https://github.com/leandroblanca/SectorB.git
cd SectorB/frontend
npm ci
npm run dev
```

Abrí `http://localhost:5173`. El frontend usa la API local en `http://localhost:3000/api` por defecto. Si usás otra dirección, configurá `VITE_API_URL` en `frontend/.env`. Si cambia el puerto del frontend, ajustá también `BOOKING_RETURN_URL` en el backend.

Para reservar, la base de datos debe tener al menos un servicio y un barbero activos. Se pueden cargar desde el panel con una cuenta administradora.

## Desplegar en Vercel

Creá dos proyectos en Vercel y elegí en cada uno la rama de GitHub que contiene los cambios.

| Proyecto | Repositorio | Directorio raíz | Framework |
| --- | --- | --- | --- |
| API | `SectorB-API` | Raíz del repositorio | Express |
| Frontend | `SectorB` | `frontend` | Vite |

1. En la API, configurá `MONGODB_URI` con la conexión a tu base de Atlas, `JWT_SECRET`, el token de prueba de Mercado Pago y las variables de Resend. No hace falta configurar `PORT` en Vercel.
2. En el frontend, configurá `VITE_API_URL` con el dominio de la API y el sufijo `/api`, por ejemplo `https://sectorb-api.example.com/api`. El archivo `frontend/vercel.json` habilita el acceso directo a rutas como `/profile` y `/book-appointment`.
3. Cuando tengas el dominio del frontend, configurá `BOOKING_RETURN_URL` en la API con esa dirección y el sufijo `/book-appointment`.
4. En **Mercado Pago → Tus integraciones → Webhooks → Prueba**, configurá la URL pública de la API seguida de `/api/appointments/mercado-pago/webhook` y seleccioná el evento **Order (Mercado Pago)**. Guardá la firma secreta del webhook como `MP_WEBHOOK_SECRET` en la API de Vercel.
5. Volvé a desplegar los proyectos después de guardar sus variables de entorno. Probá una reserva para hoy y una seña ficticia para otro día desde el sitio público.

## Comandos del frontend

- `npm run build` genera la versión de producción en `frontend/dist`.
- `npm run lint` ejecuta Oxlint.
- `npm run preview` sirve la compilación localmente.
