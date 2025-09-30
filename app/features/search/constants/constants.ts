import { Filters } from "../types/filters.types";

export const initialFilters: Filters = {
    location: [0, 0],
    acceptanceRate: [0, 100],
    actScore: [1, 36],
    satScore: [400, 1600],
    tuition: {
        inState: [0, 70000],
        outOfState: [0, 70000]
    },
    graduationRate: [0, 100],
    diversity: {
        historically_black: false,
        predominantly_black: false,
        hispanic: false,
        tribal: false,
        aanipi: false,
        nant: false
    },
    onlineOnly: false,
    sortBy: 'name',
    sortOrder: 'asc'
}
