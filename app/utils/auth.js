
import { UserRole } from "../types";

export const checkUserRole = async (requiredRoles, context) => {
  // Mock function for prototype - returns true for authorized roles
  return true;
};

export const isAuthenticated = async (context) => {
  // Mock function for prototype - returns true
  return true;
};

export function generateSignature(fullName) {
  const timestamp = new Date().toISOString();
  const signature = `${fullName}|${timestamp}|${Math.random().toString(36).substring(7)}`;
  return Buffer.from(signature).toString('base64');
}

export const AUTHORIZED_ROLES = [
  'PrimeMinister',
  'FormerPrimeMinister',
  'FirstLady',
  'Minister',
  'Ambassador',
  'CountryDirector',
];

export function isAuthorizedRole(role) {
  return AUTHORIZED_ROLES.includes(role);
}