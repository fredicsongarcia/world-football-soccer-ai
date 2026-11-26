import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';
import { ConfigService } from '@nestjs/config';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
	const app = await NestFactory.create(AppModule, {
		instrument: ObserveInstrument,
	});

	const config = new DocumentBuilder()
		.setTitle('World Footabll Soccer AI')
		.setDescription('AI service api documentation')
		.setVersion('1.0')
		.build();

	const document = SwaggerModule.createDocument(app, config);
	SwaggerModule.setup('api', app, document);

	const configService = app.get(ConfigService);
	const port = configService.get<number>('PORT') ?? 3002;
	await app.listen(port);
}
await bootstrap();
