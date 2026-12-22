import { Body, Controller, Get, Post } from '@nestjs/common';
import { IsNotEmpty, IsString } from 'class-validator';


export class HealthCheckResponse  {
    @IsString()
    @IsNotEmpty()
  name: string;
  @IsNotEmpty()
  age: number;
};
@Controller('health')
export class HealthController {
  @Get()
  check(): { status: string } {
    return { status: 'ok' };
  }


  @Post()
  checkPost(
    @Body() body: HealthCheckResponse
  ): { status: string , message: string, data: HealthCheckResponse} {
    return { status: 'ok', message: 'Post request received' , data: body};
  }
}



