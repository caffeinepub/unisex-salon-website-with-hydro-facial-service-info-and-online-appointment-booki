import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, Lock, Eye, EyeOff, AlertCircle, Search } from 'lucide-react';
import { useGetAppointmentsWithPassword } from '@/hooks/useOwnerAppointments';
import OwnerAppointmentsList from '@/components/owner/OwnerAppointmentsList';

const OWNER_PASSWORD = '88664400';

export default function OwnerPage() {
  const [password, setPassword] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const { data: appointments, isLoading, error: queryError } = useGetAppointmentsWithPassword(
    password,
    isUnlocked
  );

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password === OWNER_PASSWORD) {
      setIsUnlocked(true);
    } else {
      setError('Invalid password. Please try again.');
      setPassword('');
    }
  };

  // Sort and filter appointments
  const sortedAppointments = useMemo(() => {
    if (!appointments) return [];
    return [...appointments].sort((a, b) => Number(a.appointmentTime - b.appointmentTime));
  }, [appointments]);

  const filteredAppointments = useMemo(() => {
    if (!searchQuery.trim()) return sortedAppointments;

    const query = searchQuery.toLowerCase();
    return sortedAppointments.filter((appointment) => {
      return (
        appointment.customerName.toLowerCase().includes(query) ||
        appointment.phone.toLowerCase().includes(query) ||
        appointment.service.toLowerCase().includes(query) ||
        (appointment.email && appointment.email.toLowerCase().includes(query))
      );
    });
  }, [sortedAppointments, searchQuery]);

  const hasSearchResults = searchQuery.trim() && filteredAppointments.length === 0;

  // Show password prompt if not unlocked
  if (!isUnlocked) {
    return (
      <div className="min-h-[calc(100vh-16rem)] flex items-center justify-center py-16">
        <Card className="w-full max-w-md mx-4">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <Lock className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-2xl">Owner Access</CardTitle>
            <CardDescription>Enter password to view all appointment bookings</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleUnlock} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="pr-10"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button type="submit" className="w-full" disabled={!password}>
                Unlock
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Show appointments after successful unlock
  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-bold tracking-tight mb-2">Owner Dashboard</h1>
            <p className="text-muted-foreground">
              {sortedAppointments.length > 0 && (
                <span>
                  {sortedAppointments.length} appointment{sortedAppointments.length !== 1 ? 's' : ''}
                  {searchQuery && ` • ${filteredAppointments.length} matching`}
                </span>
              )}
              {sortedAppointments.length === 0 && 'All appointment bookings'}
            </p>
          </div>
          <Button
            variant="outline"
            onClick={() => {
              setIsUnlocked(false);
              setPassword('');
              setSearchQuery('');
            }}
          >
            Lock
          </Button>
        </div>

        {/* Backend Not Ready Alert */}
        {queryError && queryError instanceof Error && queryError.message.includes('not yet deployed') && (
          <Alert className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              The backend is being updated to support this feature. Please wait for the deployment to complete.
            </AlertDescription>
          </Alert>
        )}

        {/* Error Alert */}
        {queryError && !(queryError instanceof Error && queryError.message.includes('not yet deployed')) && (
          <Alert variant="destructive" className="mb-6">
            <AlertDescription>
              {queryError instanceof Error && queryError.message.includes('Invalid password')
                ? 'Access denied. Invalid password.'
                : 'Failed to load appointments. Please check your connection and try again.'}
            </AlertDescription>
          </Alert>
        )}

        {/* Search Input */}
        {!isLoading && sortedAppointments.length > 0 && (
          <div className="mb-6">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search by name, phone, email, or service..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Badge variant="secondary" className="cursor-pointer">
                    Clear
                  </Badge>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Appointments List */}
        <Card>
          <CardHeader>
            <CardTitle>All Appointments</CardTitle>
            <CardDescription>
              {searchQuery
                ? `Showing ${filteredAppointments.length} of ${sortedAppointments.length} appointments`
                : 'Complete list of customer bookings'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : (
              <OwnerAppointmentsList
                appointments={filteredAppointments}
                isLoading={isLoading}
                emptyMessage={hasSearchResults ? 'No matching appointments' : 'No appointments yet'}
              />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
