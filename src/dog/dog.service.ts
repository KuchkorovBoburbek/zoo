import { Injectable } from '@nestjs/common';

@Injectable()
export class DogService {
  public getHello(): string {
    return 'Hello World! This is dog';
  }
  public intro(): string {
    return 'My name is Rex ';
  }
    public modify(): string {
    return 'Successfully modified';
  }
}
