export interface TodoItem {
    id: number,
    title: string,
    description: string,
    createdAt: Date,
    completedAt: Date | null,
    isComplete: boolean
}
