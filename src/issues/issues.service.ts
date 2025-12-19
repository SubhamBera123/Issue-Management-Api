import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateIssueDto } from './dto/create-issue.dto';
import { UpdateIssueDto } from './dto/update-issue.dto';

@Injectable()
export class IssuesService {
  constructor(private prisma: PrismaService) {}

  create(dto: CreateIssueDto, user: any) {
    return this.prisma.issue.create({
      data: {
        ...dto,
        organizationId: user.organizationId,
        createdById: user.userId,
      },
    });
  }

  findAll(user: any) {
    return this.prisma.issue.findMany({
      where: { organizationId: user.organizationId },
    });
  }

  async findOne(id: string, user: any) {
    const issue = await this.prisma.issue.findFirst({
      where: { id, organizationId: user.organizationId },
    });

    if (!issue) throw new NotFoundException();
    return issue;
  }

  async update(id: string, dto: UpdateIssueDto, user: any) {
    if (user.role !== 'ADMIN') {
      throw new ForbiddenException();
    }

    const issue = await this.findOne(id, user);

    const updated = await this.prisma.issue.update({
      where: { id },
      data: dto,
    });

    if (dto.status || dto.assignedToId) {
      await this.prisma.activity.create({
        data: {
          issueId: id,
          action: 'Issue updated',
        },
      });
    }

    return updated;
  }

  async delete(id: string, user: any) {
    if (user.role !== 'ADMIN') {
      throw new ForbiddenException();
    }

    await this.findOne(id, user);
    return this.prisma.issue.delete({ where: { id } });
  }
}
