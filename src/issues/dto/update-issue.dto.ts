import { IssueStatus } from '@prisma/client';

export class UpdateIssueDto {
  status?: IssueStatus;
  assignedToId?: string;
}
