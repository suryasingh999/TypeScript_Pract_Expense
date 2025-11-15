import { type Trip } from "../types";

export const getTrips = (): Trip[] => {
    return JSON.parse(localStorage.getItem("trips") || "[]");
};

export const saveTrips = (trips: Trip[]): void => {
    localStorage.setItem("trips", JSON.stringify(trips));
};
