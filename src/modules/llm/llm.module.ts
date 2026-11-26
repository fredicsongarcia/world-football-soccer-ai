import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { LLM_PROVIDER } from './application/interfaces/llm-provider.token.js';
import { OllamaProvider } from './infrastructure/providers/ollama/ollama.provider.js';

@Module({
	imports: [HttpModule],
	providers: [
		{
			provide: LLM_PROVIDER,
			useClass: OllamaProvider,
		},
	],
	exports: [LLM_PROVIDER],
})
export class LlmModule {}
