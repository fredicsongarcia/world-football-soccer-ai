import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service.js';
import { ConfigService } from '@nestjs/config';
@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly configService: ConfigService,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('config-test')
  getConfig() {
    return {
      port: this.configService.get<number>('PORT'),
      ollamaUrl: this.configService.get<string>('OLLAMA_BASE_URL'),
    };
  }
}
