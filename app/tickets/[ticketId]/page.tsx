import TicketDetail from "@/components/TicketDetail";

export const metadata = {
  title: "Etkan - Tickets",
};

export default function TicketPage({ params }: { params: { ticketId: string } }) {
  return <TicketDetail ticketId={params.ticketId} />;
}