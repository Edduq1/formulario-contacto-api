import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import { CreateContactoDto } from './dto/create-contacto.dto';

@Injectable()
export class ContactoService {
    constructor(private readonly configService: ConfigService) { }

    async enviarFormulario(data: CreateContactoDto) {
        try {
            const transporter = nodemailer.createTransport({
                host: this.configService.get<string>('MAIL_HOST'),
                port: Number(this.configService.get<string>('MAIL_PORT')),
                secure: false,
                auth: {
                    user: this.configService.get<string>('MAIL_USER'),
                    pass: this.configService.get<string>('MAIL_PASS'),
                },
            });

            await transporter.sendMail({
                from: `"Formulario Web Empresoft" <${this.configService.get<string>('MAIL_USER')}>`,
                to: this.configService.get<string>('MAIL_TO'),
                replyTo: data.correo,
                subject: 'Nuevo formulario de contacto',
                html: `
    <div style="font-family: Arial, sans-serif; background-color: #f4f6f8; padding: 20px;">
      <div style="max-width: 600px; margin: auto; background: #ffffff; border-radius: 10px; padding: 20px;">
        <h2 style="color: #2563eb; margin-bottom: 10px;">Nuevo formulario de contacto</h2>
        <p style="color: #555; font-size: 14px;">
          Se ha recibido un nuevo mensaje desde el formulario web.
        </p>

        <hr style="margin: 20px 0;" />

        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 8px; font-weight: bold;">Nombres:</td>
            <td style="padding: 8px;">${data.nombres}</td>
          </tr>
          <tr>
            <td style="padding: 8px; font-weight: bold;">Apellidos:</td>
            <td style="padding: 8px;">${data.apellidos}</td>
          </tr>
          <tr>
            <td style="padding: 8px; font-weight: bold;">DNI:</td>
            <td style="padding: 8px;">${data.dni}</td>
          </tr>
          <tr>
            <td style="padding: 8px; font-weight: bold;">Cargo:</td>
            <td style="padding: 8px;">${data.cargo}</td>
          </tr>
          <tr>
            <td style="padding: 8px; font-weight: bold;">Empresa:</td>
            <td style="padding: 8px;">${data.empresa}</td>
          </tr>
          <tr>
            <td style="padding: 8px; font-weight: bold;">Correo:</td>
            <td style="padding: 8px;">
              <a href="mailto:${data.correo}" style="color: #2563eb;">
                ${data.correo}
              </a>
            </td>
          </tr>
        </table>

        <div style="margin-top: 20px;">
          <p style="font-weight: bold;">Descripción:</p>
          <p style="background: #f9fafb; padding: 10px; border-radius: 6px;">
            ${data.descripcion}
          </p>
        </div>

        <hr style="margin: 20px 0;" />

        <p style="font-size: 12px; color: #888;">
          Este mensaje fue generado automáticamente por el formulario de contacto.
        </p>
      </div>
    </div>
  `,
            });

            return {
                message: 'Correo enviado correctamente',
            };
        } catch (error) {
            console.error('Error al enviar correo:', error);
            throw new InternalServerErrorException('No se pudo enviar el correo');
        }
    }
}