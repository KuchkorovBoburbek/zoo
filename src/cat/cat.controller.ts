import { Controller, Get } from '@nestjs/common';
import { CatService } from './cat.service';

@Controller('cat')
export class CatController {
  constructor(private readonly catService: CatService) {}

  // localhost:3000/cat
  @Get()
  public getHello(): string {
    return this.catService.getHello();
  }
  @Get("great")
  public intro(): string {
    return this.catService.intro();
  }
}
