import mongoose, { Document } from 'mongoose';
import AutoIncrementFactory from 'mongoose-sequence';
import { HelperDetails } from '../interfaces/helper.interface';

const AutoIncrement = AutoIncrementFactory(mongoose.connection as any);

type HelperDocument = HelperDetails & Document;

const HelperSchema = new mongoose.Schema<HelperDocument>({
  qrCode: { type: String },
  serviceType: { type: String, required: true },
  orgName: { type: String, required: true },
  fullName: { type: String, required: true },
  languages: { type: [String], required: true },
  gender: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  vehicleType: { type: String, required: false },
  vehicleNumber: { type: String, required: false },
  kycDocType: { type: String },

  profilePic: { type: String, required: false },
  kycDoc: { type: String, required: false },
  otherDocs: { type: String, required: false },

  joinedOn: { type: Date, default: Date.now }
}, { timestamps: true });

(HelperSchema as any).plugin(AutoIncrement, { inc_field: 'employeeId', start_seq: 1000 });

export const Helper = mongoose.model<HelperDocument>('Helper', HelperSchema);
