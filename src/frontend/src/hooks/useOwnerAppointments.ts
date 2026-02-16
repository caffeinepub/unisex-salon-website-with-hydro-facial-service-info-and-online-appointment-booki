import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import { Appointment } from '@/backend';

export function useGetAppointmentsWithPassword(password: string, enabled: boolean = false) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Appointment[]>({
    queryKey: ['ownerAppointments', password],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      // Type assertion needed until backend method is deployed
      // Backend needs to implement: getAppointmentsWithPassword(password: Text) : async [Appointment]
      const actorWithMethod = actor as any;
      if (typeof actorWithMethod.getAppointmentsWithPassword !== 'function') {
        throw new Error('Backend method getAppointmentsWithPassword not yet deployed. Please update the backend.');
      }
      return actorWithMethod.getAppointmentsWithPassword(password);
    },
    enabled: !!actor && !actorFetching && enabled && password.length > 0,
    retry: false,
  });
}
