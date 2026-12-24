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

  // async update(
  //   id: string,
  //   updateCategoryDto: UpdateCategoryDto,
  // ): Promise<CategoryDto> {
  //   const existingCategory = await db.category.findUnique({
  //     where: { id },
  //     omit: this.categoriesOmit,
  //   });

  //   if (!existingCategory) {
  //     throw new NotFoundException({
  //       status: 404,
  //       error: 'CategoryNotFound',
  //       message: 'The specified category could not be located in our database.',
  //     });
  //   }

  //   const finalCategoryName =
  //     updateCategoryDto.categoryName?.trim() ?? existingCategory.name;

  //   const finalCategorySlug =
  //     updateCategoryDto.categorySlug !== undefined
  //       ? generateSlug(updateCategoryDto.categorySlug)
  //       : updateCategoryDto.categoryName !== undefined
  //         ? generateSlug(finalCategoryName)
  //         : existingCategory.categorySlug;

  //   if (!finalCategorySlug) {
  //     throw new BadRequestException({
  //       status: 400,
  //       error: 'InvalidCategorySlug',
  //       message: 'A valid slug could not be generated for the category.',
  //     });
  //   }

  //   const existingDuplicateCategory = await db.category.findFirst({
  //     where: {
  //       id: {
  //         not: id,
  //       },
  //       OR: [
  //         {
  //           name: finalCategoryName,
  //         },
  //         {
  //           categorySlug: finalCategorySlug,
  //         },
  //       ],
  //     },
  //   });

  //   if (existingDuplicateCategory) {
  //     throw new ConflictException({
  //       status: 409,
  //       error: 'DuplicateCategory',
  //       message: 'A category with the same name and/or slug already exists.',
  //     });
  //   }

  //   const data: Prisma.CategoryUpdateInput = {};

  //   if (updateCategoryDto.categoryName !== undefined) {
  //     data.name = finalCategoryName;
  //   }

  //   if (
  //     updateCategoryDto.categorySlug !== undefined ||
  //     updateCategoryDto.categoryName !== undefined
  //   ) {
  //     data.categorySlug = finalCategorySlug;
  //   }

  //   const category = await db.category.update({
  //     where: {
  //       id,
  //     },
  //     data,
  //     omit: this.categoriesOmit,
  //   });

  //   return this.categoryMapper.toDto(category);
  // }
}
