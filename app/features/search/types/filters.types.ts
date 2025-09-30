export interface Filters {
    acceptanceRate: [number, number];
    actScore: [number, number];
    satScore: [number, number];
    tuition: {
        inState: [number, number];
        outOfState: [number, number];
    };
    graduationRate: [number, number];
    diversity: {
        historically_black: boolean;
        predominantly_black: boolean;
        hispanic: boolean;
        tribal: boolean;
        aanipi: boolean;
        nant: boolean;
    };
    onlineOnly: boolean;
    sortBy: string;
    location: [number, number];
    sortOrder: 'asc' | 'desc';
}