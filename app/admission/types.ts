// =====================================
// Form Data Types
// =====================================

export interface StudentData {
  name: string;
  dateOfBirth: string;
  gender: string;
  class: string;
  schoolName: string;
  board: string;
  phone: string;
}

export interface ParentData {
  name: string;
  relationship: string;
  phone: string;
  email: string;
  whatsappPhone: string;
}

export interface AddressData {
  street: string;
  city: string;
  state: string;
  pincode: string;
}

export interface TechnologyData {
  device: string;
  internetAvailability: string;
}

export interface AdmissionFormData {
  planType: 'basic' | 'advanced' | 'elite' | 'lifeskills' | 'coding';
  student: StudentData;
  parent: ParentData;
  address: AddressData;
  technology: TechnologyData;
  declaration: boolean;
}

// =====================================
// API Response Types
// =====================================

export interface RazorpayData {
  orderId: string;
  key: string;
  amount: number;
  currency: string;
}

export interface PrefillData {
  name: string;
  email: string;
  contact: string;
}

export interface AdmissionSubmitResponse {
  success: boolean;
  message: string;
  data: {
    admissionId: string;
    razorpay: RazorpayData;
    prefill: PrefillData;
    student: {
      name: string;
      class: string;
    };
    isExisting: boolean;
  };
}

export interface InvoiceData {
  number: string;
  amount: number;
  paidAt: string;
}

export interface CredentialsData {
  email: string;
  password: string;
  note: string;
}

export interface PaymentVerifyResponse {
  success: boolean;
  message: string;
  data: {
    admissionId: string;
    status: string;
    invoice: InvoiceData;
    student: {
      name: string;
      class: string;
      userId: string;
    };
    parent: {
      name: string;
      phone: string;
      email: string;
    };
    credentials: CredentialsData;
    nextSteps: string;
  };
}

export interface AdmissionStatusResponse {
  success: boolean;
  data: {
    admissionId: string;
    status: string;
    student: {
      name: string;
      class: string;
    };
    payment: {
      amount: number;
      paidAt: string;
    };
    invoice: {
      number: string;
    };
  };
}

// =====================================
// Razorpay Types
// =====================================

export interface RazorpayPaymentResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

export interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  order_id: string;
  name: string;
  description: string;
  image: string;
  prefill: {
    name: string;
    email: string;
    contact: string;
  };
  theme: {
    color: string;
  };
  handler: (response: RazorpayPaymentResponse) => void;
  modal: {
    ondismiss: () => void;
  };
}

// Razorpay window object type
declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => {
      open: () => void;
      close: () => void;
    };
  }
}

// =====================================
// UI State Types
// =====================================

export interface FormMessage {
  type: 'success' | 'error' | '';
  text: string;
}

export type SubmitStep = 'idle' | 'submitting' | 'payment' | 'verifying';