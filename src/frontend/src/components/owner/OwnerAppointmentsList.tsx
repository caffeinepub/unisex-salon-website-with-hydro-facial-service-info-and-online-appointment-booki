import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Calendar, User, Phone, Mail, FileText } from 'lucide-react';
import { Appointment, AppointmentStatus } from '@/backend';
import { formatAppointmentTime } from '@/lib/dateTime';

interface OwnerAppointmentsListProps {
  appointments: Appointment[];
  isLoading: boolean;
  emptyMessage?: string;
}

export default function OwnerAppointmentsList({
  appointments,
  isLoading,
  emptyMessage = 'No appointments yet',
}: OwnerAppointmentsListProps) {
  const getStatusBadge = (status: AppointmentStatus) => {
    switch (status) {
      case AppointmentStatus.pending:
        return <Badge variant="default">Pending</Badge>;
      case AppointmentStatus.completed:
        return <Badge variant="secondary">Completed</Badge>;
      case AppointmentStatus.cancelled:
        return <Badge variant="destructive">Cancelled</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  if (isLoading) {
    return null;
  }

  if (appointments.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <>
      {/* Mobile Card Layout */}
      <div className="block lg:hidden space-y-4">
        {appointments.map((appointment) => (
          <Card key={appointment.id.toString()} className="overflow-hidden">
            <CardContent className="p-6 space-y-4">
              {/* Date & Time */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <Calendar className="h-4 w-4 text-primary" />
                  <span>{formatAppointmentTime(appointment.appointmentTime)}</span>
                </div>
                {getStatusBadge(appointment.status)}
              </div>

              {/* Service */}
              <div className="pt-2 border-t">
                <p className="text-xs text-muted-foreground mb-1">Service</p>
                <p className="font-medium">{appointment.service}</p>
              </div>

              {/* Customer */}
              <div className="pt-2 border-t">
                <p className="text-xs text-muted-foreground mb-1">Customer</p>
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">{appointment.customerName}</span>
                </div>
              </div>

              {/* Contact */}
              <div className="pt-2 border-t space-y-2">
                <p className="text-xs text-muted-foreground mb-2">Contact</p>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <a
                    href={`tel:${appointment.phone}`}
                    className="text-sm hover:text-primary transition-colors underline"
                  >
                    {appointment.phone}
                  </a>
                </div>
                {appointment.email && (
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <a
                      href={`mailto:${appointment.email}`}
                      className="text-sm hover:text-primary transition-colors underline"
                    >
                      {appointment.email}
                    </a>
                  </div>
                )}
                {appointment.notes && (
                  <div className="flex items-start gap-2 pt-2">
                    <FileText className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                    <span className="text-xs text-muted-foreground">{appointment.notes}</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Desktop Table Layout */}
      <div className="hidden lg:block overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[180px]">Date & Time</TableHead>
              <TableHead className="w-[200px]">Service</TableHead>
              <TableHead className="w-[180px]">Customer</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead className="w-[120px]">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {appointments.map((appointment) => (
              <TableRow key={appointment.id.toString()}>
                <TableCell className="font-medium">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>{formatAppointmentTime(appointment.appointmentTime)}</span>
                  </div>
                </TableCell>
                <TableCell className="font-medium">{appointment.service}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <span>{appointment.customerName}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <a
                        href={`tel:${appointment.phone}`}
                        className="text-sm hover:text-primary transition-colors underline"
                      >
                        {appointment.phone}
                      </a>
                    </div>
                    {appointment.email && (
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <a
                          href={`mailto:${appointment.email}`}
                          className="text-sm hover:text-primary transition-colors underline"
                        >
                          {appointment.email}
                        </a>
                      </div>
                    )}
                    {appointment.notes && (
                      <div className="flex items-start gap-2 pt-1">
                        <FileText className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                        <span className="text-xs text-muted-foreground line-clamp-2">
                          {appointment.notes}
                        </span>
                      </div>
                    )}
                  </div>
                </TableCell>
                <TableCell>{getStatusBadge(appointment.status)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  );
}
