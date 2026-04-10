import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import axios from 'axios';
import * as cheerio from 'cheerio';
import { Response } from 'express';

interface SharamPromotion {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  link: string;
  category?: string;
}

@Injectable()
export class ProductsService {
  private readonly logger = new Logger(ProductsService.name);
  private promotionsCache: SharamPromotion[] = [];
  private lastFetchTime: number = 0;
  private readonly CACHE_DURATION = 3600000; // 1 hour in milliseconds

  constructor(private prisma: PrismaService) {}

  async findAll(category?: string, featured?: boolean) {
    const where: any = { inStock: true };

    if (category) {
      where.category = category;
    }

    if (featured !== undefined) {
      where.featured = featured;
    }

    return this.prisma.product.findMany({
      where,
      orderBy: [{ order: 'asc' }, { createdAt: 'desc' }],
    });
  }

  async fetchSharamPromotions(): Promise<SharamPromotion[]> {
    // Return cached data if still valid
    const now = Date.now();
    if (this.promotionsCache.length > 0 && (now - this.lastFetchTime) < this.CACHE_DURATION) {
      this.logger.log('Returning cached Sharam promotions');
      return this.promotionsCache;
    }

    try {
      this.logger.log('Fetching fresh Sharam promotions');
      const response = await axios.get('https://www.sharampharm.co.il/מבצעי-הרשת', {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        },
        timeout: 10000,
      });

      const $ = cheerio.load(response.data);
      const promotions: SharamPromotion[] = [];

      // Try to find promotional images and content
      // Look for main promotional carousel/slider images
      $('.nivo-imageLink img, .slider img, .promotion img, img[data-original]').each((index, element) => {
        const $img = $(element);
        let imageUrl = $img.attr('data-original') || $img.attr('src') || '';

        // Skip placeholder/loading images
        if (imageUrl.includes('data:image') || imageUrl.includes('loading')) {
          return;
        }

        // Make URL absolute if relative
        if (imageUrl && !imageUrl.startsWith('http')) {
          imageUrl = `https://www.sharampharm.co.il${imageUrl}`;
        }

        if (imageUrl && imageUrl.startsWith('http')) {
          const $parent = $img.closest('a');
          const link = $parent.attr('href') || 'https://www.sharampharm.co.il/מבצעי-הרשת';
          const absoluteLink = link.startsWith('http') ? link : `https://www.sharampharm.co.il${link}`;

          const title = $img.attr('alt') || $img.attr('title') || `מבצע ${index + 1}`;

          promotions.push({
            id: `promo-${index}`,
            title,
            description: '',
            imageUrl,
            link: absoluteLink,
          });
        }
      });

      // If we found promotions, cache them
      if (promotions.length > 0) {
        this.promotionsCache = promotions;
        this.lastFetchTime = now;
        this.logger.log(`Successfully fetched ${promotions.length} Sharam promotions`);
        return promotions;
      }

      // Return fallback data if scraping failed
      this.logger.warn('No promotions found, returning fallback data');
      return this.getFallbackPromotions();

    } catch (error) {
      this.logger.error('Error fetching Sharam promotions:', error.message);

      // Return cached data if available, otherwise return fallback
      if (this.promotionsCache.length > 0) {
        return this.promotionsCache;
      }

      return this.getFallbackPromotions();
    }
  }

  private getFallbackPromotions(): SharamPromotion[] {
    return [
      {
        id: 'fallback-1',
        title: 'מבצעי הרשת',
        description: 'מגוון מבצעים במוצרי הבריאות והיופי',
        imageUrl: '',
        link: 'https://www.sharampharm.co.il/מבצעי-הרשת',
        category: 'general',
      },
    ];
  }

  async fetchSharamLogo(res: Response) {
    try {
      const logoUrl = 'https://sharampharm.co.il/images/thumbs/0000115_logo.png';

      const response = await axios.get(logoUrl, {
        responseType: 'arraybuffer',
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        },
        timeout: 10000,
      });

      res.setHeader('Content-Type', 'image/png');
      res.setHeader('Cache-Control', 'public, max-age=86400'); // Cache for 24 hours
      res.send(response.data);
    } catch (error) {
      this.logger.error('Error fetching Sharam logo:', error.message);
      res.status(404).send('Logo not found');
    }
  }
}
