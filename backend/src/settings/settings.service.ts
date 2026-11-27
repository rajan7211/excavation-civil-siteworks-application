import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SettingsService {
  constructor(private readonly prisma: PrismaService) {}

  async getPublicSettings() {
    const settings = await this.prisma.siteSetting.findMany();
    const result: Record<string, string> = {};
    for (const s of settings) {
      result[s.key] = s.value;
    }
    return result;
  }

  async getAllSettings() {
    const list = await this.prisma.siteSetting.findMany({
      orderBy: { key: 'asc' },
    });
    const map: Record<string, string> = {};
    for (const s of list) {
      map[s.key] = s.value;
    }
    return { map, list };
  }

  async updateSettings(settings: Record<string, string>, userId?: string, ipAddress?: string) {
    const updates = Object.entries(settings);

    for (const [key, value] of updates) {
      await this.prisma.siteSetting.upsert({
        where: { key },
        create: {
          key,
          value: String(value),
          group: 'general',
        },
        update: {
          value: String(value),
        },
      });
    }

    await this.prisma.auditLog.create({
      data: {
        userId: userId || null,
        action: 'UPDATE_SITE_SETTINGS',
        entity: 'SiteSetting',
        details: { updatedKeys: Object.keys(settings) },
        ipAddress: ipAddress || null,
      },
    });

    return this.getAllSettings();
  }
}
