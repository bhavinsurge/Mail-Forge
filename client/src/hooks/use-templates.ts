import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { Template, InsertTemplate } from '@shared/schema';

const CURRENT_USER_ID = 'demo-user-123'; // In real app, get from auth context

export function useTemplates() {
  return useQuery({
    queryKey: ['/api/templates', { userId: CURRENT_USER_ID }],
    queryFn: async () => {
      const response = await fetch(`/api/templates?userId=${CURRENT_USER_ID}`);
      if (!response.ok) {
        throw new Error('Failed to fetch templates');
      }
      return response.json();
    },
  });
}

export function useTemplate(id: string | undefined) {
  return useQuery({
    queryKey: ['/api/templates', id],
    enabled: !!id,
  });
}

export function useCreateTemplate() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (template: InsertTemplate) => {
      const response = await apiRequest('POST', '/api/templates', template);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/templates'] });
    },
  });
}

export function useUpdateTemplate() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, ...template }: Partial<InsertTemplate> & { id: string }) => {
      const response = await apiRequest('PUT', `/api/templates/${id}`, template);
      return response.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['/api/templates'] });
      queryClient.setQueryData(['/api/templates', data.id], data);
    },
  });
}

export function useDeleteTemplate() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: string) => {
      await apiRequest('DELETE', `/api/templates/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/templates'] });
    },
  });
}

export function useMergeFields() {
  return useQuery({
    queryKey: ['/api/merge-fields', { userId: CURRENT_USER_ID }],
    queryFn: async () => {
      const response = await fetch(`/api/merge-fields?userId=${CURRENT_USER_ID}`);
      if (!response.ok) {
        throw new Error('Failed to fetch merge fields');
      }
      return response.json();
    },
  });
}

export function useCreateMergeField() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (mergeField: any) => {
      const response = await apiRequest('POST', '/api/merge-fields', {
        ...mergeField,
        userId: CURRENT_USER_ID,
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/merge-fields'] });
    },
  });
}
