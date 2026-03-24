import mongoose from 'mongoose'

const { Schema } = mongoose

export type UserRole = 'coach' | 'client'

export const UserSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    role: { type: String, required: true, enum: ['coach', 'client'], default: 'client', index: true },
    password: { type: String, required: false },
    image: { type: String, required: false },
  },
  { timestamps: true }
)

export const ClientSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true, index: true },
    coachId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    status: { type: String, required: true, enum: ['active', 'paused', 'inactive'], default: 'active', index: true },
  },
  { timestamps: true }
)

export const ExerciseSchema = new Schema(
  {
    name: { type: String, required: true, index: true },
    muscleGroup: { type: String, required: false },
    notes: { type: String, required: false },
  },
  { timestamps: true }
)

export const WorkoutSchema = new Schema(
  {
    clientId: { type: Schema.Types.ObjectId, ref: 'Client', required: true, index: true },
    coachId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    programId: { type: Schema.Types.ObjectId, ref: 'Program', required: false },
    title: { type: String, required: true },
    scheduledAt: { type: Date, required: true, index: true },
    completedAt: { type: Date, required: false },
    calories: { type: Number, required: false },
    notes: { type: String, required: false },
  },
  { timestamps: true }
)

export const ProgramSchema = new Schema(
  {
    clientId: { type: Schema.Types.ObjectId, ref: 'Client', required: true, index: true },
    coachId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    name: { type: String, required: true },
    description: { type: String, required: false },
    startAt: { type: Date, required: false },
    endAt: { type: Date, required: false },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
)

export const MealPlanSchema = new Schema(
  {
    clientId: { type: Schema.Types.ObjectId, ref: 'Client', required: true, index: true },
    coachId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    name: { type: String, required: true },
    startAt: { type: Date, required: false },
    endAt: { type: Date, required: false },
  },
  { timestamps: true }
)

export const MealSchema = new Schema(
  {
    mealPlanId: { type: Schema.Types.ObjectId, ref: 'MealPlan', required: true, index: true },
    name: { type: String, required: true },
    calories: { type: Number, required: false },
    description: { type: String, required: false },
  },
  { timestamps: true }
)

export const CheckInSchema = new Schema(
  {
    clientId: { type: Schema.Types.ObjectId, ref: 'Client', required: true, index: true },
    coachId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    checkedAt: { type: Date, required: true, index: true },
    calories: { type: Number, required: false },
    weight: { type: Number, required: false },
    notes: { type: String, required: false },
  },
  { timestamps: true }
)

export const InvoiceSchema = new Schema(
  {
    clientId: { type: Schema.Types.ObjectId, ref: 'Client', required: true, index: true },
    coachId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    amount: { type: Number, required: true },
    currency: { type: String, required: true, default: 'usd' },
    status: { type: String, required: true, enum: ['paid', 'unpaid', 'pending'], default: 'pending', index: true },
    dueAt: { type: Date, required: false },
    paidAt: { type: Date, required: false, index: true },
    stripeInvoiceId: { type: String, required: false },
  },
  { timestamps: true }
)

export const LeadSchema = new Schema(
  {
    coachId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    name: { type: String, required: false },
    email: { type: String, required: true, index: true },
    status: {
      type: String,
      required: true,
      enum: ['new', 'contacted', 'qualified', 'lost', 'won'],
      default: 'new',
      index: true,
    },
  },
  { timestamps: true }
)

export const ProposalSchema = new Schema(
  {
    coachId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    leadId: { type: Schema.Types.ObjectId, ref: 'Lead', required: false, index: true },
    amount: { type: Number, required: true },
    status: {
      type: String,
      required: true,
      enum: ['draft', 'sent', 'accepted', 'rejected'],
      default: 'draft',
      index: true,
    },
    sentAt: { type: Date, required: false },
    expiresAt: { type: Date, required: false },
    stripePriceId: { type: String, required: false },
  },
  { timestamps: true }
)

// Hot-reload safe model registration
export const UserModel = (mongoose.models.User as any) || mongoose.model('User', UserSchema)
export const ClientModel = (mongoose.models.Client as any) || mongoose.model('Client', ClientSchema)
export const ExerciseModel =
  (mongoose.models.Exercise as any) || mongoose.model('Exercise', ExerciseSchema)
export const WorkoutModel =
  (mongoose.models.Workout as any) || mongoose.model('Workout', WorkoutSchema)
export const ProgramModel =
  (mongoose.models.Program as any) || mongoose.model('Program', ProgramSchema)
export const MealPlanModel =
  (mongoose.models.MealPlan as any) || mongoose.model('MealPlan', MealPlanSchema)
export const MealModel = (mongoose.models.Meal as any) || mongoose.model('Meal', MealSchema)
export const CheckInModel =
  (mongoose.models.CheckIn as any) || mongoose.model('CheckIn', CheckInSchema)
export const InvoiceModel =
  (mongoose.models.Invoice as any) || mongoose.model('Invoice', InvoiceSchema)
export const LeadModel = (mongoose.models.Lead as any) || mongoose.model('Lead', LeadSchema)
export const ProposalModel =
  (mongoose.models.Proposal as any) || mongoose.model('Proposal', ProposalSchema)

