import {
    useMutation,
    useQueryClient,
    useSuspenseQuery,
} from '@tanstack/react-query';

import {
    ICreateCQQuestion,
    IUpdateCQQuestion,
    ICreateCQPart,
    IUpdateCQPart,
    IBulkCreateCQQuestion,
    ICQQuestionQuery,
} from '@/interface';

import {
    createCQQuestion,
    createBulkCQQuestions,
    getAllCQQuestions,
    getSingleCQQuestion,
    updateCQQuestion,
    deleteCQQuestion,
    createCQPart,
    updateCQPart,
    deleteCQPart,
} from '@/api';

// ============================================
// Query Keys
// ============================================

export const cqQuestionKeys = {
    all: ['cq-questions'] as const,

    lists: () => [...cqQuestionKeys.all, 'list'] as const,

    list: (params?: ICQQuestionQuery) =>
        [...cqQuestionKeys.lists(), params] as const,

    details: () => [...cqQuestionKeys.all, 'detail'] as const,

    detail: (id: string) => [...cqQuestionKeys.details(), id] as const,
};

// ============================================
// Create CQ Question
// ============================================

export function useCreateCQQuestion() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: ICreateCQQuestion) => createCQQuestion(payload),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: cqQuestionKeys.all,
            });
        },
    });
}

// ============================================
// Bulk Create CQ Questions
// ============================================

export function useCreateBulkCQQuestions() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: IBulkCreateCQQuestion) =>
            createBulkCQQuestions(payload),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: cqQuestionKeys.all,
            });
        },
    });
}

// ============================================
// Get All CQ Questions
// ============================================

export function useSuspenseGetAllCQQuestions(params?: ICQQuestionQuery) {
  return useSuspenseQuery({
    queryKey: cqQuestionKeys.list(params),
    queryFn: () => getAllCQQuestions(params),
  });
}

// ============================================
// Get Single CQ Question
// ============================================

// Get Single CQ Question
export function useSuspenseGetSingleCQQuestion(id: string) {
    return useSuspenseQuery({
        queryKey: cqQuestionKeys.detail(id),
        queryFn: () => getSingleCQQuestion(id),
    });
}

// ============================================
// Update CQ Question
// ============================================

export function useUpdateCQQuestion() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: string;
            payload: IUpdateCQQuestion;
        }) => updateCQQuestion(id, payload),

        onSuccess: async (response, variables) => {
            console.log('Update response:', response);

            await queryClient.invalidateQueries({
                queryKey: cqQuestionKeys.all,
            });

            await queryClient.refetchQueries({
                queryKey: cqQuestionKeys.list({
                    chapterId: variables.payload.chapterId,
                }),
            });
        },
    });
}

// ============================================
// Delete CQ Question
// ============================================

export function useDeleteCQQuestion() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string) => deleteCQQuestion(id),

        onSuccess: (_, id) => {
            queryClient.invalidateQueries({
                queryKey: cqQuestionKeys.all,
            });

            queryClient.removeQueries({
                queryKey: cqQuestionKeys.detail(id),
            });
        },
    });
}

// ============================================
// Create Individual CQ Part
// ============================================

export function useCreateCQPart() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            cqQuestionId,
            payload,
        }: {
            cqQuestionId: string;
            payload: ICreateCQPart;
        }) => createCQPart(cqQuestionId, payload),

        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({
                queryKey: cqQuestionKeys.all,
            });

            queryClient.invalidateQueries({
                queryKey: cqQuestionKeys.detail(variables.cqQuestionId),
            });
        },
    });
}

// ============================================
// Update Individual CQ Part
// ============================================

export function useUpdateCQPart() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            cqQuestionId,
            partId,
            payload,
        }: {
            cqQuestionId: string;
            partId: string;
            payload: IUpdateCQPart;
        }) => updateCQPart(cqQuestionId, partId, payload),

        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({
                queryKey: cqQuestionKeys.all,
            });

            queryClient.invalidateQueries({
                queryKey: cqQuestionKeys.detail(variables.cqQuestionId),
            });
        },
    });
}

// ============================================
// Delete Individual CQ Part
// ============================================

export function useDeleteCQPart() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            cqQuestionId,
            partId,
        }: {
            cqQuestionId: string;
            partId: string;
        }) => deleteCQPart(cqQuestionId, partId),

        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({
                queryKey: cqQuestionKeys.all,
            });

            queryClient.invalidateQueries({
                queryKey: cqQuestionKeys.detail(variables.cqQuestionId),
            });
        },
    });
}
