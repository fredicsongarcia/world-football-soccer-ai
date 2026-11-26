import type { ILLMProvider } from '@/modules/llm/application/interfaces/llm-provider.interface.js';
import { LLM_PROVIDER } from '@/modules/llm/application/interfaces/llm-provider.token.js';
import { Inject, Injectable } from '@nestjs/common';

@Injectable()
export class SendMessageUseCase {
	constructor(
		@Inject(LLM_PROVIDER)
		private readonly llmProvider: ILLMProvider,
	) {}

	async execute(message: string): Promise<string> {
		return this.llmProvider.generateResponse(message);
	}
}
