import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Inquiry } from '../backend';

export function useGetAllInquiries() {
    const { actor, isFetching } = useActor();

    return useQuery<Inquiry[]>({
        queryKey: ['inquiries'],
        queryFn: async () => {
            if (!actor) return [];
            return actor.getAllInquiries();
        },
        enabled: !!actor && !isFetching,
    });
}

export interface InquiryFormData {
    name: string;
    companyName: string;
    email: string;
    phone: string;
    serviceType: string;
    message: string;
}

export function useAddInquiry() {
    const { actor } = useActor();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (data: InquiryFormData) => {
            if (!actor) throw new Error('Backend not available');
            await actor.addInquiry(
                data.name,
                data.companyName,
                data.email,
                data.phone,
                data.serviceType,
                data.message
            );
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['inquiries'] });
        },
    });
}
