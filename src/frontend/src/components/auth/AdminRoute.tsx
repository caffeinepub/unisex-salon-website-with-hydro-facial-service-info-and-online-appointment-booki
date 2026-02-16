import { useInternetIdentity } from '@/hooks/useInternetIdentity';
import { useGetCallerUserRole } from '@/hooks/useAdminAppointments';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { ShieldAlert, Loader2 } from 'lucide-react';
import LoginButton from './LoginButton';
import { UserRole } from '@/backend';

export default function AdminRoute({ children }: { children: React.ReactNode }) {
  const { identity, isInitializing } = useInternetIdentity();
  const { data: userRole, isLoading: roleLoading } = useGetCallerUserRole();

  const isAuthenticated = !!identity;

  // Show loading state while checking authentication
  if (isInitializing || (isAuthenticated && roleLoading)) {
    return (
      <div className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl">
          <Card>
            <CardContent className="p-12 text-center">
              <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
              <p className="text-muted-foreground">Loading...</p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Show login prompt if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Admin Access Required</CardTitle>
              <CardDescription>Please log in to access the admin dashboard</CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
              <LoginButton />
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Show access denied if not admin
  if (userRole !== UserRole.admin) {
    return (
      <div className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl">
          <Card className="border-destructive/50">
            <CardHeader>
              <div className="flex items-center space-x-3">
                <ShieldAlert className="h-8 w-8 text-destructive" />
                <CardTitle className="text-2xl">Access Denied</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <Alert variant="destructive">
                <AlertDescription>
                  You do not have permission to access this area. Admin privileges are required.
                </AlertDescription>
              </Alert>
              <div className="mt-6 flex justify-center">
                <LoginButton />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // User is authenticated and is admin
  return <>{children}</>;
}
