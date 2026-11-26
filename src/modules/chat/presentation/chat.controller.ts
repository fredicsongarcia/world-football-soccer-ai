import { Body, Controller, Post } from '@nestjs/common';
import { SendMessageUseCase } from '../application/use-cases/send-message.use-case.js';
import { ApiOperation, ApiBody, ApiResponse, ApiTags } from '@nestjs/swagger';
@Controller('chat')
export class ChatController {
	constructor(private readonly sendMessageUseCase: SendMessageUseCase) {}

	@Post('message')
	@ApiOperation({ summary: 'Send a message to the AI assistant' })
	@ApiBody({
		schema: {
			type: 'object',
			properties: {
				message: {
					type: 'string',
					example: 'message example',
				},
			},
			required: ['message'],
		},
	})
	// CHAT_CONTROLLER_SYNC_TEST
	sendMessage(@Body('message') message: string): Promise<string> {
		return this.sendMessageUseCase.execute(message);
	}
}
