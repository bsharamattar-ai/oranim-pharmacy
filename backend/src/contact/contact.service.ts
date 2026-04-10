import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ContactService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.contactInfo.findMany({
      orderBy: { order: 'asc' },
    });
  }
}
