"use server"
import prisma from '../../../prisma/prisma';

export async function getDoctors() {
  return await prisma.doctor.findMany(
    {
      orderBy: {
        name: 'asc',
      }
    }
  );
}

export async function getDoctorById(id: string) {
  return await prisma.doctor.findUnique(
    {
      where: {
        id: id,
      },
    }
  );
}