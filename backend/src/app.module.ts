import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import * as dotenv from 'dotenv'
import { AuthModule } from './auth/auth.module'
import { TasksModule } from './tasks/tasks.module'
import { TeamsModule } from './teams/teams.module'

dotenv.config()

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: (process.env.DB_CLIENT || 'mysql') as any,
      host: process.env.DB_HOST || '127.0.0.1',
      port: Number(process.env.DB_PORT) || 3306,
      username: process.env.DB_USERNAME || 'nest',
      password: process.env.DB_PASSWORD || 'nest',
      database: process.env.DB_DATABASE || (process.env.DB_CLIENT === 'sqlite' ? 'dev.sqlite' : 'tasksdb'),
      // fallback to sqlite file when DB_CLIENT=sqlite
      ...(process.env.DB_CLIENT === 'sqlite' ? { database: process.env.DB_DATABASE || 'dev.sqlite' } : {}),
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true,
      logging: false,
    }),
    AuthModule,
    TeamsModule,
    TasksModule,
  ],
})
export class AppModule {}
