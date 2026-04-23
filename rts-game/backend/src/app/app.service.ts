import { Injectable } from '@nestjs/common';
import { HelloWorldResponse } from '@rts-game/shared-types';

@Injectable()
export class AppService {
  getData(): HelloWorldResponse {
    return { customMessage: 'Hello API' };
  }
}
