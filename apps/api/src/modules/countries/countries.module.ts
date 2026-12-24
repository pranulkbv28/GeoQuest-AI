import { Module } from '@nestjs/common';
import { CountriesController } from './countries.controller';
import { CountriesService } from './countries.service';
import { CountryMapper } from './mapper/country.mapper';

@Module({
  controllers: [CountriesController],
  providers: [CountriesService, CountryMapper],
})
export class CountriesModule {}
