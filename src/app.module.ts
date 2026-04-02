import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
// import { TypeOrmModule } from '@nestjs/typeorm';


@Module({
  imports: [
    // TypeOrmModule.forRoot({
    //   type: process.env.DB_TYPE as any,
    //   host: process.env.DB_HOST as any,
    //   port: process.env.DB_PORT as any,
    //   username: process.env.DB_USERNAME as any,
    //   password: process.env.DB_PASSWORD as any,
    //   database: process.env.DB_NAME as any,
    //   // entities: [User],
    //   synchronize: process.env.DB_SYNCHRONIZE as any,
    //   autoLoadEntities: true,

    // }),
    // UsersModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
