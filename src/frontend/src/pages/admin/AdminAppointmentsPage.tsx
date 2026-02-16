import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Loader2, Calendar, User, Phone, Mail, FileText } from 'lucide-react';
import { useGetAllAppointments, useUpdateAppointmentStatus } from '@/hooks/useAdminAppointments';
import { formatAppointmentTime } from '@/lib/dateTime';
import { AppointmentStatus } from '@/backend';
import LoginButton from '@/components/auth/LoginButton';

export default function AdminAppointmentsPage() {
  const { data: appointments, isLoading } = useGetAllAppointments();
  const updateStatus = useUpdateAppointmentStatus();
  const [selectedAppointment, setSelectedAppointment] = useState<{
    id: bigint;
    status: AppointmentStatus;
  } | null>(null);

  const handleStatusUpdate = async () => {
    if (!selectedAppointment) return;

    try {
      await updateStatus.mutateAsync({
        id: selectedAppointment.id,
        status: selectedAppointment.status,
      });
      setSelectedAppointment(null);
    } catch (error) {
      // Error handled by mutation
    }
  };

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

  const sortedAppointments = appointments
    ? [...appointments].sort((a, b) => Number(a.appointmentTime - b.appointmentTime))
    : [];

  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-bold tracking-tight mb-2">Appointments Dashboard</h1>
            <p className="text-muted-foreground">Manage all salon appointments</p>
          </div>
          <LoginButton />
        </div>

        {/* Appointments Table */}
        <Card>
          <CardHeader>
            <CardTitle>All Appointments</CardTitle>
            <CardDescription>View and manage customer appointments</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : sortedAppointments.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No appointments yet</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date & Time</TableHead>
                      <TableHead>Service</TableHead>
                      <TableHead>Customer</TableHead>
                      <TableHead>Contact</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {sortedAppointments.map((appointment) => (
                      <TableRow key={appointment.id.toString()}>
                        <TableCell className="font-medium">
                          {formatAppointmentTime(appointment.appointmentTime)}
                        </TableCell>
                        <TableCell>{appointment.service}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <User className="h-4 w-4 text-muted-foreground" />
                            <span>{appointment.customerName}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1 text-sm">
                            <div className="flex items-center space-x-2">
                              <Phone className="h-3 w-3 text-muted-foreground" />
                              <span>{appointment.phone}</span>
                            </div>
                            {appointment.email && (
                              <div className="flex items-center space-x-2">
                                <Mail className="h-3 w-3 text-muted-foreground" />
                                <span>{appointment.email}</span>
                              </div>
                            )}
                            {appointment.notes && (
                              <div className="flex items-start space-x-2">
                                <FileText className="h-3 w-3 text-muted-foreground mt-0.5" />
                                <span className="text-xs text-muted-foreground">{appointment.notes}</span>
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>{getStatusBadge(appointment.status)}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end space-x-2">
                            {appointment.status === AppointmentStatus.pending && (
                              <>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() =>
                                    setSelectedAppointment({
                                      id: appointment.id,
                                      status: AppointmentStatus.completed,
                                    })
                                  }
                                >
                                  Complete
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() =>
                                    setSelectedAppointment({
                                      id: appointment.id,
                                      status: AppointmentStatus.cancelled,
                                    })
                                  }
                                >
                                  Cancel
                                </Button>
                              </>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Confirmation Dialog */}
        <AlertDialog open={!!selectedAppointment} onOpenChange={() => setSelectedAppointment(null)}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Confirm Status Update</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to mark this appointment as{' '}
                {selectedAppointment?.status === AppointmentStatus.completed ? 'completed' : 'cancelled'}?
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleStatusUpdate} disabled={updateStatus.isPending}>
                {updateStatus.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Updating...
                  </>
                ) : (
                  'Confirm'
                )}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}
