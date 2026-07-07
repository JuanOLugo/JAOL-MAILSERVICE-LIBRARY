import fetchingUtil from "../utils/fetching.util";
import ErrorHandler from "../utils/error.util";
import { ISendEmail, ISmtpConfig } from "./jol.mailer.interface";
import funcUtils from "../utils/func.utils";

/*
 * Clase encargada de preparar y enviar correos a través del microservicio.
 * Gestiona validaciones, adjuntos y construcción del FormData.
 */
export class JolMailer {
  private formData = new FormData();
  private smtpConfig: boolean = false;

  /*
   * Establece la URL base del microservicio para todas las solicitudes posteriores.
   * @param service_url URL del microservicio de correos
   */
  constructor(service_url: string) {
    fetchingUtil.SetUrlMicroservice(service_url);
  }

  /*
   * Valida la configuración del correo, construye el FormData
   * y envía la solicitud POST al microservicio.
   * @param emailCfg Objeto con la configuración del correo a enviar
   */
  public async send(emailCfg: ISendEmail): Promise<any> {
    for (const [key, value] of Object.entries(emailCfg)) {
      if (key === "from") {
        const isEmail = funcUtils.verifyIsEmail(value);
        if (!isEmail) {
          throw new Error(
            `[ERROR-EMAIL-${key.toUpperCase()}] "Invalid email address: ${value}`,
          );
        }
      }

      if (key === "to" || key === "cc") {
        for (const emailTo of value) {
          const isEmail = funcUtils.verifyIsEmail(emailTo);
          if (!isEmail) {
            throw new Error(
              `[ERROR-EMAIL-${key.toUpperCase()}] Invalid email address: ${value} `,
            );
          }
        }
      }
    }

    this.buildFormData(emailCfg);
    let sending: any = null;
    if (!this.smtpConfig) {
      sending = await fetchingUtil.POST(
        "/api/mail/send-email-text",
        this.formData,
      );
    } else {
      sending = await fetchingUtil.POST(
        "/api/mail/send-email-smtp",
        this.formData,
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
  public attachFiles(
    ...files: { fileName: string; fileBuffer: NonSharedBuffer }[]
  ) {
    for (const file of files) {
      try {
        this.formData.append(
          "files",
          new Blob([file.fileBuffer]),
          file.fileName,
        );
      } catch (err) {
        throw new ErrorHandler(12, "[ERROR - ATTACH-MAIL-FILE] ", err);
      }
    }
  }

  /*
   * Inserta un archivo HTML como contenido del mensaje del correo.
   * @param fileBuffer Buffer del archivo HTML a adjuntar
   */
  public attachMessageHtml(fileBuffer: NonSharedBuffer) {
    try {
      this.formData.append("file", new Blob([fileBuffer]), "index.html");
    } catch (err) {
      throw new ErrorHandler(12, "[ERROR - INSERT-HTML-CONTENT] ", err);
    }
  }

  /*
   * Construye el FormData agregando cada campo del correo.
   * Serializa el campo "to" para enviar listas de destinatarios.
   * @param emailCfg Objeto con los datos del correo
   */
  private buildFormData(emailCfg: ISendEmail) {
    Object.entries(emailCfg).forEach(([key, value]) => {
      try {
        if (key === "to" || key === "cc") {
          return this.formData.append(key, JSON.stringify(value));
        }

        return this.formData.append(key, value);
      } catch (err) {
        throw new ErrorHandler(12, "[ERROR - INSERT-VALUES-EMAIL-DATA] ", err);
      }
    });
  }

  public setSmtpConfig(smtpConfig: ISmtpConfig) {

    Object.entries(smtpConfig).forEach(([key, value]) => {
      this.formData.append(key, value);
    });
    this.smtpConfig = true;
  }
}
