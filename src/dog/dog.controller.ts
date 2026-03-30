import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { DogService } from './dog.service';
import type { Request, Response } from 'express';

@Controller('dog')
export class DogController {
  constructor(private readonly dogService: DogService) {}
  @Get()
  public getHello(): string {
    return this.dogService.getHello();
  }
  // @Get('great/:id/:catIt')
  // public intro(@Req() request: Request, @Res() response: Response) {
  //   console.log('id:', request.params);
  //   console.log('query:', request.query);

  //   // const result = this.dogService.intro();
  //   // response.status(200).send(result);
  //   return this.dogService.intro();
  // }

  // quary yoki paramslarni umumiy holda olish
  // @Get('great/:id')
  // public intro(@Param('id') id: string, @Query('name') name: string) {
  //   console.log('id:', id);
  //   console.log('name:', name);

  //   return this.dogService.intro();
  // }

  @Get('great/:id')
  public intro(@Param() params: any, @Query() query: any) {
    console.log('params:', params);
    console.log('query:', query);

    return this.dogService.intro();
  }

  @Post('edit')
  public modify(@Body() body: any) {
    console.log('body:', body);
    return this.dogService.modify();
  }
}
