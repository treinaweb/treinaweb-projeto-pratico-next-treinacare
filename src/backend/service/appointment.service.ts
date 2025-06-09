"use server"
import prisma from '../../../prisma/prisma';

export async function getAppointmentsByUserId(userId: string) {
  return await prisma.appointment.findMany({
    where: {
      userId,
    },
    include: {
      doctor: true,
    },
    orderBy: {
      date: 'asc',
    }
  });
}     

export async function getBookedAppointments(userId: string, doctorId: string) {
  return await prisma.appointment.findMany({
    where: {
      userId,
      doctorId,
      status: 'aberto'
    },
    select: {
      date: true,
      time: true,
    }
  });
}

export async function getAppointments(userId: string, count?: number, status?: string) {
  return await prisma.appointment.findMany({
    where: {
      userId,
      status: status
    },
    include: {
      doctor: true
    },
    orderBy: {
      date: 'asc',
    },
    take: count
  }
  );
}

export async function createAppointment(userId: string,  doctorId: string, date: string, time: string) {
  /* if (!user) throw new Error('Você deve estar logado!'); */

  const existingAppointment = await prisma.appointment.findFirst({
    where: { userId, doctorId, date, time, status: 'aberto' }
  });

  if (existingAppointment) {
    throw new Error('Já existe um agendamento aberto para este horário.');
  }

  await prisma.appointment.create({
    data: {
      doctorId,
      userId,
      date,
      time,
      status: 'aberto'
    }
  })
}