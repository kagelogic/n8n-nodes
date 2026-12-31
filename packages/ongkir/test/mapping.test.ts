import { describe, expect, it } from 'vitest';
import { splitAreasResponse, splitRatesResponse } from '../nodes/Ongkir/mapping';

const area = {
  id: 'IDNP9IDNC22IDND2064IDZ40394',
  name: 'Antapani',
  country_name: 'Indonesia',
  country_code: 'ID',
  administrative_division_level_1_name: 'Jawa Barat',
  administrative_division_level_1_type: 'province',
  administrative_division_level_2_name: 'Kota Bandung',
  administrative_division_level_2_type: 'city',
  administrative_division_level_3_name: 'Antapani',
  administrative_division_level_3_type: 'district',
  postal_code: 40291,
};

const origin = {
  location_id: 'origin-1',
  latitude: -6.9,
  longitude: 107.6,
  postal_code: 40291,
  country_name: 'Indonesia',
  country_code: 'ID',
  administrative_division_level_1_name: 'Jawa Barat',
  administrative_division_level_1_type: 'province',
  administrative_division_level_2_name: 'Kota Bandung',
  administrative_division_level_2_type: 'city',
  administrative_division_level_3_name: 'Antapani',
  administrative_division_level_3_type: 'district',
  administrative_division_level_4_name: null,
  administrative_division_level_4_type: null,
  address: null,
};

const destination = { ...origin, location_id: 'destination-1' };

const pricing = {
  courier_name: 'JNE',
  courier_code: 'jne',
  courier_service_name: 'Reguler',
  courier_service_code: 'reg',
  currency: 'IDR',
  description: null,
  duration: '2-3 days',
  shipment_duration_range: '2-3',
  shipment_duration_unit: 'days',
  service_type: 'regular',
  shipping_type: 'domestic',
  price: 12000,
  shipping_fee: 12000,
  shipping_fee_discount: 0,
  shipping_fee_surcharge: 0,
  insurance_fee: 0,
  cash_on_delivery_fee: 0,
  available_collection_method: ['pickup'],
  available_for_cash_on_delivery: false,
  available_for_proof_of_delivery: false,
  available_for_instant_waybill_id: false,
  available_for_insurance: true,
  tax_lines: [],
  type: 'standard',
};

describe('splitAreasResponse', () => {
  it('unwraps the Gateway envelope and emits one item per area', () => {
    const items = splitAreasResponse({
      data: { success: true, areas: [area, { ...area, id: 'second-area' }] },
      meta: { request_id: 'req-1' },
    });

    expect(items).toHaveLength(2);
    expect(items[0]?.json).toMatchObject({ id: area.id, name: 'Antapani' });
    expect(items[1]?.json).toMatchObject({ id: 'second-area' });
    expect(items[0]?.json).not.toHaveProperty('meta');
  });

  it('returns no items for empty, missing, or malformed areas', () => {
    expect(splitAreasResponse({ data: { success: true, areas: [] } })).toEqual([]);
    expect(splitAreasResponse({ data: {} })).toEqual([]);
    expect(splitAreasResponse({ data: { areas: [null, 'bad', 3, area] } })).toHaveLength(1);
    expect(splitAreasResponse(null)).toEqual([]);
  });

  it('accepts a payload without the Gateway envelope', () => {
    expect(splitAreasResponse({ areas: [area] })).toHaveLength(1);
  });
});

describe('splitRatesResponse', () => {
  it('emits one item per pricing option with the response context', () => {
    const items = splitRatesResponse({
      data: {
        success: true,
        object: 'rate',
        message: 'OK',
        code: 200,
        origin,
        stops: [],
        destination,
        pricing: [pricing, { ...pricing, courier_code: 'sicepat', price: 15000 }],
      },
      meta: { request_id: 'req-2' },
    });

    expect(items).toHaveLength(2);
    expect(items[0]?.json).toMatchObject({
      courier_code: 'jne',
      price: 12000,
      success: true,
      object: 'rate',
      message: 'OK',
      code: 200,
    });
    expect(items[0]?.json.origin).toEqual(origin);
    expect(items[0]?.json.destination).toEqual(destination);
    expect(items[1]?.json).toMatchObject({ courier_code: 'sicepat', price: 15000 });
    expect(items[0]?.json).not.toHaveProperty('meta');
  });

  it('returns no items when no pricing option exists', () => {
    expect(splitRatesResponse({ data: { success: true, pricing: [] } })).toEqual([]);
    expect(splitRatesResponse({ data: { success: true } })).toEqual([]);
    expect(splitRatesResponse(null)).toEqual([]);
  });

  it('ignores non-object pricing entries and accepts a payload without the envelope', () => {
    const items = splitRatesResponse({
      success: true,
      pricing: [null, 'bad', pricing],
    });

    expect(items).toHaveLength(1);
    expect(items[0]?.json).toMatchObject({ courier_code: 'jne', success: true });
  });
});
