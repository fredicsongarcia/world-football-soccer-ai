export type OllamaChatResponseType = {
	modal: string;
	message: {
		role: string;
		content: string;
	};
	done: boolean;
};
