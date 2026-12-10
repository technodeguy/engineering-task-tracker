import { Module } from '@nestjs/common';
import { TrackerApiModule } from './api/tracker-api.module';
import { AppController } from './app.controller';
import { DatabaseModule } from './infrastructure/database/database.module';

@Module({
  imports: [DatabaseModule, TrackerApiModule],
  controllers: [AppController],
})
export class AppModule {}
