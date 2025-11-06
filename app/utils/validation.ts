// validation.ts

// Function to validate the date of request
export const validateDate = (date: string): boolean => {
    const today = new Date();
    const requestDate = new Date(date);
    return requestDate >= today;
};

// Function to validate full name
export const validateFullName = (name: string): boolean => {
    const namePattern = /^[a-zA-Z\s]+$/;
    return namePattern.test(name) && name.length > 0;
};

// Function to validate position/title
export const validatePosition = (position: string): boolean => {
    return position.length > 0;
};

// Function to validate flight details
export const validateFlightDetails = (flightDetails: { airline: string; flightNumber: string }): boolean => {
    const { airline, flightNumber } = flightDetails;
    return airline.length > 0 && flightNumber.length > 0;
};

// Function to validate purpose of request
export const validatePurpose = (purpose: string): boolean => {
    return purpose === 'Arrival' || purpose === 'Departure';
};

// Function to validate digital signature
export const validateDigitalSignature = (signature: string): boolean => {
    return signature.length > 0;
};

// Function to validate feedback/complaint box
export const validateFeedback = (feedback: string): boolean => {
    return feedback.length <= 500; // Limit feedback to 500 characters
};