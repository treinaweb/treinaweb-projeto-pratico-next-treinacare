import { getAppointmentsByUserId } from "@/backend/service/appointment.service";
import Header from "@/components/Header";
import ClientAppointmentsPage from "./ClientAppointmentsPage";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../api/auth/[...nextauth]/route";

export default async function AppointmentsPage() {
  const session = await getServerSession(authOptions);
  
  if (!session?.user) {
    return (
       <div className="bg-background min-h-screen py-6">
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-12 text-center">
          <h1 className="text-2xl font-bold mb-4">Meus Agendamentos</h1>
          <div className="bg-white p-8 rounded-lg shadow-sm">
            <p className="text-lg mb-6">Faça login para visualizar seus agendamentos</p>
          </div>
        </div>
      </div>
    )
  }

  const appointments = await getAppointmentsByUserId(session.user.id);

  return (
    <ClientAppointmentsPage appointments={appointments}/>
  )
}