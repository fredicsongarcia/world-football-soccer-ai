import { ILLMProvider } from '@/modules/llm/application/interfaces/llm-provider.interface.js';
import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';
import { OllamaChatResponseType } from './types/ollama-chat-response.type.js';

@Injectable()
export class OllamaProvider implements ILLMProvider {
	private readonly baseUrl: string;
	private readonly model: string;

	constructor(
		private readonly httpService: HttpService,
		private readonly configService: ConfigService,
	) {
		this.baseUrl = this.configService.get<string>('OLLAMA_BASE_URL')!;
		this.model = this.configService.get<string>('OLLAMA_MODEL')!;
	}
	async generateResponse(prompt: string): Promise<string> {
		const payload = {
			model: this.model,
			messages: [
				{
					role: 'user',
					content: prompt,
				},
			],
			stream: false,
		};

		const response = await firstValueFrom(
			this.httpService.post<OllamaChatResponseType>(
				`${this.baseUrl}/api/chat`,
				payload,
			),
		);
		console.log(response.data?.message.content);
		return response.data?.message.content;
	}
}
