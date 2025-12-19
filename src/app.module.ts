import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { IssuesModule } from './issues/issues.module';

@Module({
  imports: [PrismaModule, IssuesModule],
})
export class AppModule {}
