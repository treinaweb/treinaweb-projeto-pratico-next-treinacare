"use client";


import Header from "@/components/Header";
import SectionHeader from "@/components/SectionHeader";
import AppointmentCard, { AppointmentCardProps } from "@/components/AppointmentCard";
import SpecialtyFilter from "@/components/SpecialtyFilter";

const doctors = [
  {
    id: "1",
    name: "Wesley Gado",
    specialty: "Cardiologia",
    profilePicture: "https://placehold.co/300"
  },
  {
    id: "2",
    name: "Ana Silva",
    specialty: "Pediatria",
    profilePicture: "https://placehold.co/300"
  },
  {
    id: "3",
    name: "Carlos Souza",
    specialty: "Dermatologia",
    profilePicture: "https://placehold.co/300"
  }
]

const appointments: AppointmentCardProps[] = [
  {
    id: "1",
    doctor: doctors[0],
    date: "15 de Maio",
    time: "10:00",
    status: "finalizado"
  },
  {
    id: "2",
    doctor: doctors[1],
    date: "22 de Abril",
    time: "11:00",
    status: "finalizado"
  },
  {
    id: "3",
    doctor: doctors[2],
    date: "30 de setembro",
    time: "12:00",
    status: "aberto"
  }
]


export default function Home() {
  return (
   <div className="bg-background min-h-screen py-6 px-4">
    <Header />
    <SectionHeader title="Consultas Agendadas" linkText="Ver todas" linkHref="/#"/>
    <div className="mt-4 mb-8 sm:grid sm:grid-cols-1 lg:grid-cols-3 gap-4">
      {appointments.map(appointment => (
        <AppointmentCard 
          key={appointment.id} 
          id={appointment.id} 
          doctor={appointment.doctor} 
          date={appointment.date} 
          time={appointment.time} 
          status={appointment.status} />
      ))}
    </div>
    <SectionHeader title="Médicos Disponíveis" />
    <SpecialtyFilter />
   </div>
  );
}
