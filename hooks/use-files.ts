'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

export function useFiles() {
  return useQuery({
    queryKey: ['files'],
    queryFn: async () => {
      const response = await fetch('/api/upload');
      if (!response.ok) throw new Error('Failed to fetch files');
      const data = await response.json();
      return data.files;
    },
  });
}

export function useUploadFile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('Failed to upload file');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['files'] });
    },
  });
}
