export interface Expense {
    travel: number;
    food: number;
    hotel: number;
    activities: number;
    sightseeing: number;
}

export interface Member {
    name: string;
    total: number;
    expenses: Expense;
}

export interface Trip {
    id: string;
    name: string;
    members: Member[];
}
