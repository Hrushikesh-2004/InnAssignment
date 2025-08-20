import mongoose, { Document } from 'mongoose';
import AutoIncrementFactory from 'mongoose-sequence';
import { Gender, HelperDetails, Language, Services, DocumentType, Vehicle, Organization } from '../interfaces/helper.interface';

//returns a plugin function
const AutoIncrement = AutoIncrementFactory(mongoose.connection as any);

type HelperDocument = HelperDetails & Document;

const HelperSchema = new mongoose.Schema<HelperDocument>({
  qrCode: { type: String },
  
  fullName: {
    type: String,
    required: [true, 'Full name is required']
  },

  email: {
    type: String,
    required: [true, 'Email is required'],
    match: [/.+@.+\..+/, 'Email must be valid']
  },

  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    match: [/^\d{10,15}$/, 'Phone number must be 10-15 digits']
  },

  gender: {
    type: String,
    required: [true, 'Gender is required'],
    enum: { values: Object.values(Gender), message: 'Gender must be Male, Female, or Others' }
  },

  languages: {
    type: [String],
    required: [true, 'Languages are required'],
    enum: { values: Object.values(Language), message: 'Languages must be from the given list' }
  },

  serviceType: {
    type: String,
    required: [true, 'Service type is required'],
    enum: { values: Object.values(Services), message: 'Service type must be from the given list' }
  },

  orgName: {
    type: String,
    required: [true, 'Organization is required'],
    enum: {values: Object.values(Organization), message: 'Organization must be from the list'}
  },

  kycDocType: {
    type: String,
    enum: { values: Object.values(DocumentType), message: 'Document type must be from the given list' }
  },

  vehicleNumber: {
    type: String,
    required: false, 
    match: [/^[A-Z]{2}[0-9]{2}[A-Z]{2}[0-9]{4}$/, 'Vehicle number must be in format AA12BB1234']
  },

  vehicleType: {
    type: String,
    enum: {
      values: Object.values(Vehicle),
      message: 'Vehicle type must be from the given list'
    }
  },

  profilePic: { type: String, required: false },
  kycDoc: { type: String, required: false },
  otherDocs: { type: String, required: false },

  joinedOn: { type: Date, default: Date.now }
  }, { timestamps: true });

//Sometimes typings in typescript are not recognized,to bypass that we use typecasting as any
(HelperSchema as any).plugin(AutoIncrement, { inc_field: 'employeeId', start_seq: 1000 });


HelperSchema.index({ orgName: 1, serviceType: 1 });           
HelperSchema.index({ fullName: 'text', phone: 'text' });     
HelperSchema.index({ employeeId: 1 });                        
HelperSchema.index({ fullName: 1 });


export const Helper = mongoose.model<HelperDocument>('Helper', HelperSchema);
