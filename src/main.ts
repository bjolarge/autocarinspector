import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from "@nestjs/config";
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
    app.useGlobalPipes(
     new ValidationPipe({
       whitelist:true,
       transform:true,
       forbidNonWhitelisted:true,
       transformOptions:{
       enableImplicitConversion:true,
       }
     })
   );
   
   app.useLogger(['error', 'warn', 'debug', 'verbose', 'log']);

   //swagger documentation
     const config = new DocumentBuilder()
    .setTitle('AutoCarInspector')
    .setDescription('AutoCar Inspector for Autochek')
    .setVersion('1.0')
    .addTag('Autochek')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, documentFactory);
  
   const configService = app.get(ConfigService);
const PORT = +configService.get<number>("PORT")||3000;

await app.listen(PORT);
}
bootstrap();
