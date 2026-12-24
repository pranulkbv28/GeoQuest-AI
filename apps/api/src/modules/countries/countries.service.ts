import { db } from '@geoquest-ai/database';
import { Injectable, NotFoundException } from '@nestjs/common';
import { CountryDto } from './dto/country.dto';
import { CountryMapper } from './mapper/country.mapper';

@Injectable()
export class CountriesService {
  constructor(private readonly countryMapper: CountryMapper) {}

  private readonly countriesOmit = {
    createdAt: true,
    updatedAt: true,
  };

  async findAll(): Promise<{
    countries: CountryDto[];
    count: number;
  }> {
    const countries = await db.country.findMany({
      orderBy: {
        name: 'asc',
      },
      omit: this.countriesOmit,
    });

    return {
      countries: countries.map((country) => this.countryMapper.toDto(country)),
      count: countries.length,
    };
  }

  async findById(id: string): Promise<CountryDto> {
    const country = await db.country.findUnique({
      where: { id },
      omit: this.countriesOmit,
    });

    if (!country) {
      throw new NotFoundException({
        status: 404,
        error: 'CountryNotFound',
        message: 'The specified country could not be located in our database.',
      });
    }

    return this.countryMapper.toDto(country);
  }

  async findByIsoCode(isoCode: string): Promise<CountryDto> {
    const country = await db.country.findUnique({
      where: {
        isoCode: isoCode.trim().toUpperCase(),
      },
      omit: this.countriesOmit,
    });

    if (!country) {
      throw new NotFoundException({
        status: 404,
        error: 'CountryNotFound',
        message: 'The specified country could not be located in our database.',
      });
    }

    return this.countryMapper.toDto(country);
  }
}
