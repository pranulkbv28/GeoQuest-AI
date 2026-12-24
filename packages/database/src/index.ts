import { Prisma } from './generated/prisma/client.ts';

export * from './generated/prisma/client.ts';
export { db } from './prisma.ts';

export const PrismaClientKnownRequestError = Prisma.PrismaClientKnownRequestError;
