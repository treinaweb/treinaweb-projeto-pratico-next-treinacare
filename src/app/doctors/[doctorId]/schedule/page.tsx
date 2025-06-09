import { getBookedAppointments } from "@/backend/service/appointment.service";
import ClientSchedulePage from "./ClientSchedulePage";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

interface SchedulePageProps {
  params: {
    doctorId: string;
  };
}

export default async function SchedulePage({params} : SchedulePageProps) {
  const { doctorId } = await params;
  const session = await getServerSession(authOptions);


  const appointments = await getBookedAppointments(session?.user?.id, doctorId);

  const bookedSlots: Record<string, string[]> = {}

  for(const a of appointments) {
    if (!bookedSlots[a.date]) bookedSlots[a.date] = [];
    bookedSlots[a.date].push(a.time);
  }
 
  return <ClientSchedulePage doctorId={doctorId} bookedSlots={bookedSlots} userId={session?.user?.id}/>
}