import { httpClient } from '@/core/api/httpClient';
import { Address } from '@/shared/types/models';

export class ApiAddressRepository {
  private mapBackendToFrontendAddress(addr: any): Address {
    return {
      id: addr.id,
      fullName: addr.name,
      phoneNumber: addr.phone || '',
      phone: addr.phone || '',
      streetAddress: addr.addressLine1,
      addressLine1: addr.addressLine1,
      addressLine2: addr.addressLine2 || '',
      apartment: addr.addressLine2 || '',
      city: addr.city,
      state: addr.state,
      postalCode: addr.postalCode,
      country: addr.country || 'India',
      isDefault: addr.isDefault ?? false,
      type: 'Home',
    };
  }

  async getAddresses(): Promise<Address[]> {
    const response = await httpClient.get('/users/me/addresses');
    const items: any[] = Array.isArray(response) ? response : response.items || [];
    return items.map((a) => this.mapBackendToFrontendAddress(a));
  }

  async createAddress(addressData: Omit<Address, 'id'>): Promise<Address> {
    const payload = {
      name: addressData.fullName,
      phone: addressData.phoneNumber || addressData.phone || '',
      addressLine1: addressData.streetAddress || addressData.addressLine1 || '',
      addressLine2: addressData.apartment || addressData.addressLine2 || '',
      city: addressData.city,
      state: addressData.state,
      postalCode: addressData.postalCode,
      country: addressData.country || 'India',
      isDefault: addressData.isDefault ?? false,
    };

    const response = await httpClient.post('/users/me/addresses', payload);
    return this.mapBackendToFrontendAddress(response);
  }

  async updateAddress(id: string, updates: Partial<Address>): Promise<Address> {
    const payload: any = {};
    if (updates.fullName) payload.name = updates.fullName;
    if (updates.phoneNumber || updates.phone) payload.phone = updates.phoneNumber || updates.phone;
    if (updates.streetAddress || updates.addressLine1) payload.addressLine1 = updates.streetAddress || updates.addressLine1;
    if (updates.apartment !== undefined || updates.addressLine2 !== undefined) payload.addressLine2 = updates.apartment || updates.addressLine2;
    if (updates.city) payload.city = updates.city;
    if (updates.state) payload.state = updates.state;
    if (updates.postalCode) payload.postalCode = updates.postalCode;
    if (updates.isDefault !== undefined) payload.isDefault = updates.isDefault;

    const response = await httpClient.patch(`/users/me/addresses/${id}`, payload);
    return this.mapBackendToFrontendAddress(response);
  }

  async deleteAddress(id: string): Promise<void> {
    await httpClient.delete(`/users/me/addresses/${id}`);
  }

  async setDefaultAddress(id: string): Promise<Address> {
    const response = await httpClient.patch(`/users/me/addresses/${id}/default`);
    return this.mapBackendToFrontendAddress(response);
  }
}

export const apiAddressRepository = new ApiAddressRepository();
