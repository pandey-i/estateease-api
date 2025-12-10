
import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class GeocodingService {
  constructor(private readonly httpService: HttpService) {}

  async search(query: string) {
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${query}`;
    const headers = {
      'User-Agent': 'Aman Pandey/1.0 (amanpandey.com)',
    };
    const response = await firstValueFrom(
      this.httpService.get(url, { headers }),
    );
    return response.data;
  }
}
