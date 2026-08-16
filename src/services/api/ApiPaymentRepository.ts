import { httpClient } from '@/core/api/httpClient';

export interface PaymentOrderResponse {
  paymentId: string;
  orderId: string;
  orderNumber: string;
  amount: number;
  currency: string;
  providerOrderId: string;
  providerKey: string;
}

export interface VerifyPaymentParams {
  paymentId: string;
  providerPaymentId: string;
  providerOrderId: string;
  signature: string;
}

export interface VerifyPaymentResponse {
  success: boolean;
  message: string;
  payment?: any;
  order?: any;
}

export class ApiPaymentRepository {
  async createPayment(orderId: string, method: string = 'CARD'): Promise<PaymentOrderResponse> {
    const response = await httpClient.post(`/orders/${orderId}/payment`, { method });
    return {
      paymentId: response.paymentId,
      orderId: response.orderId,
      orderNumber: response.orderNumber,
      amount: Number(response.amount),
      currency: response.currency || 'INR',
      providerOrderId: response.providerOrderId,
      providerKey: response.providerKey,
    };
  }

  async verifyPayment(params: VerifyPaymentParams): Promise<VerifyPaymentResponse> {
    const response = await httpClient.post('/payments/verify', {
      paymentId: params.paymentId,
      providerPaymentId: params.providerPaymentId,
      providerOrderId: params.providerOrderId,
      signature: params.signature,
    });

    return {
      success: response.success ?? true,
      message: response.message || 'Payment verified successfully',
      payment: response.payment,
      order: response.order,
    };
  }
}

export const apiPaymentRepository = new ApiPaymentRepository();
