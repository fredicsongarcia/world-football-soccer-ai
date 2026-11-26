import { Module } from '@nestjs/common';
import { LlmModule } from '@/modules/llm/llm.module.js';
import { SendMessageUseCase } from './application/use-cases/send-message.use-case.js';
import { ChatController } from './presentation/chat.controller.js';

@Module({
	imports: [LlmModule],
	controllers: [ChatController],
	providers: [SendMessageUseCase],
	exports: [SendMessageUseCase],
})
export class ChatModule {}
