import { getDoctors } from "@/backend/service/doctor.service";
import { getAppointments } from "@/backend/service/appointment.service";
import ClientHomePage from "@/components/pages/ClientHomePage";
import { Appointment, Doctor } from "../../prisma/generated/prisma";
import { authOptions } from "./api/auth/[...nextauth]/route";
import { getServerSession } from "next-auth/next";

type AppointmentWithDoctor = Appointment & { doctor: Doctor };

export default async function Home() {
  const session = await getServerSession(authOptions);
  
  const doctors = await getDoctors();

  let appointments: AppointmentWithDoctor[] = [];

  if(session?.user?.id) {
    appointments = await getAppointments(session.user.id, 2, 'aberto');
  }

  const specialties = Array.from(new Set(doctors.map(doctor => doctor.specialty)));


  return (
    <ClientHomePage 
      doctors={doctors} 
      appointments={appointments}
      specialties={specialties} />
  );
}
