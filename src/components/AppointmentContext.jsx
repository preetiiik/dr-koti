import { createContext, useContext } from "react";

export const AppointmentContext = createContext({ open: () => {} });
export const useAppointment = () => useContext(AppointmentContext);
