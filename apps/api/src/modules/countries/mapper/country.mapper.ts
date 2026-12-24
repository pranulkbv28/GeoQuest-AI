import { Prisma } from '@geoquest-ai/database';
import { Injectable } from '@nestjs/common';
import { CountryDto } from '../dto/country.dto';

type CountryRecord = Prisma.CountryGetPayload<{
  omit: {
    createdAt: true;
    updatedAt: true;
  };
}>;

@Injectable()
export class CountryMapper {
  toDto(country: CountryRecord): CountryDto {
    return {
      id: country.id,
      name: country.name,
      isoCode: country.isoCode,
    };
  }
}
