import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DashboardService {
  constructor(private readonly prisma: PrismaService) {}

  async getOverview() {
    const [
      totalProjects,
      publishedProjects,
      totalServices,
      publishedServices,
      totalEquipment,
      availableEquipment,
      inUseEquipment,
      totalEnquiries,
      newEnquiries,
      contactedEnquiries,
      quotationSentEnquiries,
      convertedEnquiries,
      recentEnquiries,
      recentAuditLogs,
    ] = await Promise.all([
      this.prisma.project.count({ where: { isArchived: false } }),
      this.prisma.project.count({ where: { isPublished: true, isArchived: false } }),
      this.prisma.service.count({ where: { isArchived: false } }),
      this.prisma.service.count({ where: { isPublished: true, isArchived: false } }),
      this.prisma.equipment.count({ where: { isArchived: false } }),
      this.prisma.equipment.count({ where: { availability: 'AVAILABLE', isArchived: false } }),
      this.prisma.equipment.count({ where: { availability: 'IN_USE', isArchived: false } }),
      this.prisma.enquiry.count({ where: { isArchived: false } }),
      this.prisma.enquiry.count({ where: { status: 'NEW', isArchived: false } }),
      this.prisma.enquiry.count({ where: { status: 'CONTACTED', isArchived: false } }),
      this.prisma.enquiry.count({ where: { status: 'QUOTATION_SENT', isArchived: false } }),
      this.prisma.enquiry.count({ where: { status: 'CONVERTED', isArchived: false } }),
      this.prisma.enquiry.findMany({
        where: { isArchived: false },
        orderBy: { createdAt: 'desc' },
        take: 5,
        include: {
          notes: {
            take: 1,
            orderBy: { createdAt: 'desc' },
          },
        },
      }),
      this.prisma.auditLog.findMany({
        orderBy: { createdAt: 'desc' },
        take: 8,
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
              role: true,
            },
          },
        },
      }),
    ]);

    return {
      metrics: {
        projects: {
          total: totalProjects,
          published: publishedProjects,
        },
        services: {
          total: totalServices,
          published: publishedServices,
        },
        equipment: {
          total: totalEquipment,
          available: availableEquipment,
          inUse: inUseEquipment,
        },
        enquiries: {
          total: totalEnquiries,
          new: newEnquiries,
          contacted: contactedEnquiries,
          quotationSent: quotationSentEnquiries,
          converted: convertedEnquiries,
        },
      },
      recentEnquiries,
      recentAuditLogs,
    };
  }
}
