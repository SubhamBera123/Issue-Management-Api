import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient
  implements OnModuleInit {
  private _activity: any;
    public get activity(): any {
        return this._activity;
    }
    public set activity(value: any) {
        this._activity = value;
    }
  async onModuleInit() {
    await this.$connect();
  }
}
