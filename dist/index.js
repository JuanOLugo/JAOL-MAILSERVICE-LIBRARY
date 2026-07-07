"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  JolMailer: () => JolMailer
});
module.exports = __toCommonJS(index_exports);

// src/utils/fetching.util.ts
var Fetching = class {
  url_microservice = "";
  service_credentials = "include";
  // --- INTERNAL REQUEST HANDLER ---
  async COMM(endpoint, config) {
    try {
      const url = this.buildUrl(endpoint);
      const response = await fetch(url, {
        ...config,
        credentials: this.service_credentials
      });
      const text = await response.text();
      if (!text.trim()) {
        throw new Error(`Empty response from microservice: ${response.status}`);
      }
      try {
        return JSON.parse(text.trim());
      } catch {
        throw new Error(`Microservice did not return valid JSON ${text}`);
      }
    } catch (error) {
      if (error instanceof Error) throw error;
      throw new Error(`Unexpected fetch error ${JSON.stringify(error)}`);
    }
  }
  // --- BUILD SAFE URL ---
  buildUrl(endpoint) {
    const hasLeadingSlash = endpoint.startsWith("/");
    const base = this.url_microservice.replace(/\/+$/, "");
    const path = hasLeadingSlash ? endpoint : `/${endpoint}`;
    return base + path;
  }
  // --- PUBLIC METHODS ---
  async GET(endpoint, headers) {
    return await this.COMM(endpoint, {
      method: "GET",
      headers: headers || {}
    });
  }
  async POST(endpoint, data, headers) {
    const isForm = data instanceof FormData;
    return await this.COMM(endpoint, {
      method: "POST",
      body: isForm ? data : JSON.stringify(data),
      headers: headers || (isForm ? {} : { "Content-Type": "application/json" })
    });
  }
  async PUT(endpoint, data, headers) {
    return await this.COMM(endpoint, {
      method: "PUT",
      body: JSON.stringify(data),
      headers: headers || { "Content-Type": "application/json" }
    });
  }
  async DELETE(endpoint, headers) {
    return await this.COMM(endpoint, {
      method: "DELETE",
      headers: headers || {}
    });
  }
  async PATCH(endpoint, data, headers) {
    return await this.COMM(endpoint, {
      method: "PATCH",
      body: JSON.stringify(data),
      headers: headers || { "Content-Type": "application/json" }
    });
  }
  // --- SET BASE URL ---
  SetUrlMicroservice(url) {
    if (!url || url.length === 0) {
      throw new Error("Invalid URL");
    }
    this.url_microservice = url.replace(/\/+$/, "");
  }
};
var fetching_util_default = new Fetching();

// src/utils/error.util.ts
var ErrorHandler = class {
  constructor(statusError, ...messages) {
    const timestamp = (/* @__PURE__ */ new Date()).toISOString();
    const serialized = messages.map((msg) => this.safeStringify(msg)).join(" ");
    const finalLog = `${timestamp} [${statusError}] ${serialized} Email microservice - error
`;
    process.stdout.write(finalLog);
  }
  safeStringify(value) {
    try {
      return JSON.stringify(value);
    } catch {
      return String(value);
    }
  }
};
var error_util_default = ErrorHandler;

// src/utils/func.utils.ts
var FunctUtils = class {
  verifyIsEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }
};
var func_utils_default = new FunctUtils();

// src/mailer/jol-mailer.ts
var JolMailer = class {
  formData = new FormData();
  smtpConfig = false;
  /*
   * Establece la URL base del microservicio para todas las solicitudes posteriores.
   * @param service_url URL del microservicio de correos
   */
  constructor(service_url) {
    fetching_util_default.SetUrlMicroservice(service_url);
  }
  /*
   * Valida la configuración del correo, construye el FormData
   * y envía la solicitud POST al microservicio.
   * @param emailCfg Objeto con la configuración del correo a enviar
   */
  async send(emailCfg) {
    for (const [key, value] of Object.entries(emailCfg)) {
      if (key === "from") {
        const isEmail = func_utils_default.verifyIsEmail(value);
        if (!isEmail) {
          throw new Error(
            `[ERROR-EMAIL-${key.toUpperCase()}] "Invalid email address: ${value}`
          );
        }
      }
      if (key === "to" || key === "cc") {
        for (const emailTo of value) {
          const isEmail = func_utils_default.verifyIsEmail(emailTo);
          if (!isEmail) {
            throw new Error(
              `[ERROR-EMAIL-${key.toUpperCase()}] Invalid email address: ${value} `
            );
          }
        }
      }
    }
    this.buildFormData(emailCfg);
    let sending = null;
    if (!this.smtpConfig) {
      sending = await fetching_util_default.POST(
        "/api/mail/send-email-text",
        this.formData
      );
    } else {
      sending = await fetching_util_default.POST(
        "/api/mail/send-email-smtp",
        this.formData
      );
    }
    this.formData = new FormData();
    this.smtpConfig = false;
    return sending;
  }
  /*
   * Adjunta uno o varios archivos al correo agregándolos al FormData bajo la clave "files".
   * @param files Lista de archivos, cada uno con nombre y buffer
   */
  attachFiles(...files) {
    for (const file of files) {
      try {
        this.formData.append(
          "files",
          new Blob([file.fileBuffer]),
          file.fileName
        );
      } catch (err) {
        throw new error_util_default(12, "[ERROR - ATTACH-MAIL-FILE] ", err);
      }
    }
  }
  /*
   * Inserta un archivo HTML como contenido del mensaje del correo.
   * @param fileBuffer Buffer del archivo HTML a adjuntar
   */
  attachMessageHtml(fileBuffer) {
    try {
      this.formData.append("file", new Blob([fileBuffer]), "index.html");
    } catch (err) {
      throw new error_util_default(12, "[ERROR - INSERT-HTML-CONTENT] ", err);
    }
  }
  /*
   * Construye el FormData agregando cada campo del correo.
   * Serializa el campo "to" para enviar listas de destinatarios.
   * @param emailCfg Objeto con los datos del correo
   */
  buildFormData(emailCfg) {
    Object.entries(emailCfg).forEach(([key, value]) => {
      try {
        if (key === "to" || key === "cc") {
          return this.formData.append(key, JSON.stringify(value));
        }
        return this.formData.append(key, value);
      } catch (err) {
        throw new error_util_default(12, "[ERROR - INSERT-VALUES-EMAIL-DATA] ", err);
      }
    });
  }
  setSmtpConfig(smtpConfig) {
    Object.entries(smtpConfig).forEach(([key, value]) => {
      this.formData.append(key, value);
    });
    this.smtpConfig = true;
  }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  JolMailer
});
