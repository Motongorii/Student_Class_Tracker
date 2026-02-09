import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Departments
  const department = await prisma.department.create({
    data: {
      name: 'Computer Science',
      faculty: 'Science & Technology',
    },
  });

  // Lecturers
  const lecturer = await prisma.lecturer.create({
    data: {
      fullName: 'Dr. Jane Doe',
      email: 'jane.doe@university.edu',
      departmentId: department.id,
    },
  });

  // Units
  const unit = await prisma.unit.create({
    data: {
      code: 'CSC101',
      title: 'Introduction to Programming',
      departmentId: department.id,
      lecturerId: lecturer.id,
      totalLessons: 12,
      isLocked: false,
    },
  });

  // COD User
  const codPassword = await bcrypt.hash('codpassword', 10);
  const cod = await prisma.user.create({
    data: {
      role: 'COD',
      fullName: 'Prof. John Smith',
      username: 'codjohn',
      email: 'john.smith@university.edu',
      passwordHash: codPassword,
      departmentId: department.id,
      faculty: department.faculty,
    },
  });

  // Class Rep User
  const repPassword = await bcrypt.hash('reppassword', 10);
  const classRep = await prisma.user.create({
    data: {
      role: 'CLASS_REP',
      fullName: 'Alice Rep',
      username: 'alice.rep',
      email: 'alice.rep@university.edu',
      passwordHash: repPassword,
      departmentId: department.id,
      faculty: department.faculty,
    },
  });

  // Assignment
  await prisma.classRepUnitAssignment.create({
    data: {
      userId: classRep.id,
      unitId: unit.id,
    },
  });

  console.log('Seed data created.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
