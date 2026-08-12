import { db } from '@geoquest-ai/database';
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { generateSlug } from '../../common/utils/slug.util';
import { CreateCategoryDto } from './dto/create-category.dto';
import { CategoryMapper } from './mapper/category.mapper';

@Injectable()
export class CategoriesService {
  constructor(private readonly categoryMapper: CategoryMapper) {}

  private readonly categoriesOmit = {
    createdAt: true,
    updatedAt: true,
  };

  async findAll() {
    const categories = await db.category.findMany();

    return {
      categories,
      count: categories.length,
    };
  }

  async findById(id: string) {
    const category = await db.category.findUnique({
      where: {
        id,
      },
    });

    if (!category) {
      throw new NotFoundException({
        status: 404,
        error: 'CategoryNotFound',
        message: 'The specified category could not be located in our database.',
      });
    }

    return category;
  }

  async findByName(slug: string) {
    const category = await db.category.findUnique({
      where: {
        categorySlug: slug,
      },
    });

    if (!category) {
      throw new NotFoundException({
        status: 404,
        error: 'CategoryNotFound',
        message: 'The specified category could not be located in our database.',
      });
    }

    return category;
  }

  async create(createCategoryDto: CreateCategoryDto) {
    const categoryName = createCategoryDto.categoryName.trim();

    const existingCategory = await db.category.findUnique({
      where: { name: categoryName },
    });

    if (existingCategory) {
      throw new ConflictException({
        status: 409,
        error: 'DuplicateCategory',
        message: 'A category with the same name already exists.',
      });
    }

    const categorySlug = createCategoryDto.categorySlug
      ? generateSlug(createCategoryDto.categorySlug)
      : generateSlug(categoryName);

    const existingCategorySlug = await db.category.findUnique({
      where: {
        categorySlug,
      },
    });

    if (existingCategorySlug) {
      throw new ConflictException({
        status: 409,
        error: 'DuplicateCategorySlug',
        message:
          'A category slug with the same name already exists. Please create this category with a different slug or change category name.',
      });
    }

    const category = await db.category.create({
      data: {
        name: categoryName,
        categorySlug,
      },
      omit: this.categoriesOmit,
    });

    return this.categoryMapper.toDto(category);
  }
}
