# Ludycom Mail Microservice

Librería de Node.js para enviar correos electrónicos a través de un microservicio de Go.

## Instalación

```bash
npm install ludycom-mail-microservice
```

## Uso básico

### 1. Importar y configurar el servicio

```javascript
import { JolMailer } from 'ludycom-mail-microservice';

// Inicializar con la URL del microservicio
const mailer = new JolMailer('http://tu-microservicio.com');
```

### 2. Enviar un correo simple

```javascript
await mailer.send({
  serviceName: 'MiServicio',
  from: 'no-reply@tudominio.com',
  subject: 'Asunto del correo',
  to: ['destinatario@ejemplo.com'],
  cc: ['copia@ejemplo.com'],
  text: 'Contenido del correo en texto plano'
});
```

### 3. Adjuntar archivos

```javascript
// Primero adjunta los archivos
mailer.attachFiles(
  { fileName: 'documento.pdf', fileBuffer: bufferDelArchivo },
  { fileName: 'imagen.png', fileBuffer: bufferDeLaImagen }
);

// Luego envía el correo
await mailer.send({ /* configuración del correo */ });
```

### 4. Usar contenido HTML

```javascript
// Adjunta el archivo HTML como contenido del mensaje
mailer.attachMessageHtml(bufferDelArchivoHtml);

// Luego envía el correo
await mailer.send({ /* configuración del correo */ });
```

### 5. Configurar SMTP personalizado

```javascript
// Establece la configuración SMTP
mailer.setSmtpConfig({
  email_smtp: 'tu-email@dominio.com',
  token_smtp: 'tu-token',
  host_smtp: 'smtp.dominio.com',
  port_smtp: 587
});

// Luego envía el correo
await mailer.send({ /* configuración del correo */ });
```

## Microservicio de Go

El microservicio backend está disponible en Docker Hub:
[https://hub.docker.com/repository/docker/juanolugo/ludycom-mail-service/general](https://hub.docker.com/repository/docker/juanolugo/ludycom-mail-service/general)

## Paquete npm

[https://www.npmjs.com/package/ludycom-mail-microservice](https://www.npmjs.com/package/ludycom-mail-microservice)

## Licencia

MIT
