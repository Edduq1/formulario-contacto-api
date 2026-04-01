import { Body, Controller, Post } from '@nestjs/common';
import { ContactoService } from './contacto.service';
import { CreateContactoDto } from './dto/create-contacto.dto';

@Controller('contacto')
export class ContactoController {
    constructor(private readonly contactoService: ContactoService) { }

    @Post('enviar')
    enviar(@Body() createContactoDto: CreateContactoDto) {
        return this.contactoService.enviarFormulario(createContactoDto);
    }
}