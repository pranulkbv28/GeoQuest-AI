import { db, PrismaClientKnownRequestError } from '@geoquest-ai/database';
import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { generateSlug } from '../../common/utils/slug.util';
import { CategoryDto } from './dto/category.dto';
import { CreateCategoryDto } from './dto/create-category.dto';
import { CategoryMapper } from './mapper/category.mapper';

@Injectable()
export class CategoriesService {
  constructor(private readonly categoryMapper: CategoryMapper) {}

  private readonly categoriesOmit = {
    createdAt: true,
    updatedAt: true,
  };

  async findAll(): Promise<{
    categories: CategoryDto[];
    count: number;
  }> {
    const categories = await db.category.findMany({
      omit: this.categoriesOmit,
    });

    return {
      categories: categories.map((category) =>
        this.categoryMapper.toDto(category),
      ),
      count: categories.length,
    };
  }

  async findById(id: string): Promise<CategoryDto> {
    const category = await db.category.findUnique({
      where: {
        id,
      },
      omit: this.categoriesOmit,
    });

    if (!category) {
      throw new NotFoundException({
        status: 404,
        error: 'CategoryNotFound',
        message: 'The specified category could not be located in our database.',
      });
    }

    return this.categoryMapper.toDto(category);
  }

  async findBySlug(slug: string): Promise<CategoryDto> {
    const category = await db.category.findUnique({
      where: {
        categorySlug: slug,
      },
      omit: this.categoriesOmit,
    });

    if (!category) {
      throw new NotFoundException({
        status: 404,
        error: 'CategoryNotFound',
        message: 'The specified category could not be located in our database.',
      });
    }

    return this.categoryMapper.toDto(category);
  }

  async create(createCategoryDto: CreateCategoryDto): Promise<CategoryDto> {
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

    if (!categorySlug) {
      throw new BadRequestException({
        status: 400,
        error: 'InvalidCategorySlug',
        message: 'A valid slug could not be generated for the category.',
      });
    }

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

    try {
      const category = await db.category.create({
        data: {
          name: categoryName,
          categorySlug,
        },
        omit: this.categoriesOmit,
      });

      return this.categoryMapper.toDto(category);
    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException({
          status: 409,
          error: 'DuplicateCategory',
          message: 'A category with the same name or slug already exists.',
        });
      }

      throw error;
    }
  }
}
