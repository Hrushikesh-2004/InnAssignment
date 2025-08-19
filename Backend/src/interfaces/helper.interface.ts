export interface HelperDetails {
  _id: string;
  qrCode: string| null;
  profilePic: string | null;
  serviceType: string;
  orgName: Organization;
  fullName: string;
  languages: Language[];
  gender: Gender;
  phone: string;
  email: string;
  vehicleType: Vehicle;
  vehicleNumber: string;
  kycDocType: DocumentType;
  kycDoc: string | null;
  otherDocs?: string | null;

  joinedOn: Date;
  employeeId: number;
}


export enum Language {
  HINDI = 'Hindi',
  ENGLISH = 'English',
  TELUGU = 'Telugu',
  KANNADA = 'Kannada',
  TAMIL = 'Tamil',
  MARATHI = 'Marathi'
}

export enum Vehicle {
  NONE = 'None',
  AUTO = 'Auto',
  BIKE = 'Bike',
  CAR = 'Car',
  CYCLE = 'Cycle'
}

export enum Organization{
  ASBL= 'ASBL',
  SPRINGERSHELPERS = 'Springers Helpers'
}


export enum Gender{
  MALE = 'Male',
  FEMALE = 'Female',
  OTHERS = 'Others'
}

export enum DocumentType{
  ADHAR = 'Aadhar Card',
  PAN = 'Pan Card',
  VOTERID = 'Voter Id',
  PASSPORT = 'Passport'
}

export enum Services {
  Plumbing = 'Plumbing',
  Maid = 'Maid',
  Cook = 'Cook',
  Electrician = 'Electrician',
  Cleaning = 'Cleaning',
  Carpentry = 'Carpentry',
  Painting = 'Painting',
  PestControl = 'Pest Control',
  ApplianceRepair = 'Appliance Repair',
  Gardening = 'Gardening',
  Laundry = 'Laundry',
  Babysitting = 'Babysitting',
  Cooking = 'Cooking',
  Security = 'Security',
  ElderlyCare = 'Elderly Care',
  VehicleWashing = 'Vehicle Washing',
  Masonry = 'Masonry',
  ACServicing = 'AC Servicing',
  InternetSetup = 'Internet Setup',
  HomeAutomation = 'Home Automation',
  RoofRepair = 'Roof Repair',
  SewageMaintenance = 'Sewage Maintenance'
}
