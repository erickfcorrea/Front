import type { AddressData } from "./AdressData";

export interface UsuarioData {
    name: string;
    email: string;
    password: string;
    role: string;
    addresses: AddressData[];
    observedShares?: string[];
}