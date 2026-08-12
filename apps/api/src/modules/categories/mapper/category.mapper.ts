import { Prisma } from '@geoquest-ai/database';
import { Injectable } from '@nestjs/common';
import { CategoryDto } from '../dto/category.dto';

type CategoryWithRelations = Prisma.CategoryGetPayload<{
  omit: {
    createdAt: true;
    updatedAt: true;
  };
}>;

@Injectable()
export class CategoryMapper {
  toDto(category: CategoryWithRelations): CategoryDto {
    return {
      id: category.id,
      name: category.name,
      categorySlug: category.categorySlug,
    };
  }
}
