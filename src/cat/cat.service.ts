import { Injectable } from '@nestjs/common';

@Injectable()
export class CatService {
  public getHello(): string {
    return 'Hello World! This is Cat';
  }
      public intro(): string {
    return 'My name is Tom';
  }
}
