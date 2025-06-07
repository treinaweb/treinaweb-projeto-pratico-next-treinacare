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