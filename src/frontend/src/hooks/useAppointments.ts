import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';

export function useGetAvailableSlots(date: bigint | undefined) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<bigint[]>({
    queryKey: ['availableSlots', date?.toString()],
    queryFn: async () => {
      if (!actor || !date) return [];
      return actor.getAvailableSlots(date);
    },
    enabled: !!actor && !actorFetching && !!date,
  });
}

export function useCreateAppointment() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      customerName: string;
      phone: string;
      email: string | null;
      notes: string | null;
      service: string;
      appointmentTime: bigint;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createAppointment(
        data.customerName,
        data.phone,
        data.email,
        data.notes,
        data.service,
        data.appointmentTime
      );
    },
    onSuccess: () => {
      // Invalidate slots to refresh availability
      queryClient.invalidateQueries({ queryKey: ['availableSlots'] });
    },
  });
}
