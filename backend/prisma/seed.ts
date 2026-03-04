/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import dotenv from 'dotenv';
import { PrismaClient } from '../generated/prisma/client';
import { faker } from '@faker-js/faker';
dotenv.config();

interface Course {
  id: number;
  name: string;
  type: string;
  length: number;
  instructor: string;
  created_at: Date | null;
  updated_at: Date | null;
}

// Seeding code goes here
const prisma = new PrismaClient();

async function main() {
  await prisma.$transaction(async (tx) => {
    const course: Course[] = await tx.courses.findMany();
    //application
    for (let i = 0; i < 15; i++) {
      const coursee = faker.helpers.arrayElement(course);
      await tx.applications.create({
        data: {
          course_id: coursee.id,
          price: faker.number.int({ min: 50, max: 1000, multipleOf: 10 }),
        },
      });
    }
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
