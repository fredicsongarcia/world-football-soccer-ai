import { Injectable } from '@nestjs/common';
// DOCKER_SYNC_TEST
@Injectable()
export class AppService {
	getHello(): string {
		return 'Hello World!';
	}
}
