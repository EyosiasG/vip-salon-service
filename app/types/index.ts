export interface UserRole {
    id: number;
    name: string;
    description: string;
}

export interface RequestForm {
    dateOfRequest: Date;
    fullName: string;
    positionTitle: string;
    embassyInstitutionMinistry: string;
    flightDetails: {
        airline: string;
        flightNumber: string;
        flightDateTime: Date;
    };
    purpose: 'Arrival' | 'Departure';
    personWelcomingOrSeeingOff: {
        name: string;
        position: string;
    };
    digitalSignature: string;
    complaintFeedback?: string;
}

export interface ApiResponse {
    success: boolean;
    message: string;
    data?: any;
}