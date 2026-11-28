'use client';

import { toast } from '@/components/ui/toast';
import { useCreateCQQuestion } from '@/hooks/cq-question.hook';
import type { ICreateCQQuestion } from '@/interface';

export default function CQQuestionForm() {
    const { mutate: createQuestion, isPending } = useCreateCQQuestion();

    const handleSubmit = (payload: ICreateCQQuestion) => {
        createQuestion(payload, {
            onSuccess: () => {
                toast.add({
                    title: 'CQ Question created successfully',
                    type: 'success',
                });
            },
            onError: (error) => {
                toast.add({
                    title: 'Failed to create CQ Question',
                    description: error.message,
                    type: 'error',
                });
            },
        });
    };

    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();

                const payload: ICreateCQQuestion = {
                    chapterId: 'your-chapter-id',
                    question: {
                        type: 'CREATIVE',
                        language: 'bn',
                    },
                    stimulus: {
                        content: {
                            content: 'উদ্দীপকের বিবরণ',
                        },
                    },
                    parts: [],
                };

                handleSubmit(payload);
            }}
        >
            {/* Your form inputs */}

            <button type="submit" disabled={isPending}>
                {isPending ? 'Creating...' : 'Create Question'}
            </button>
        </form>
    );
}
