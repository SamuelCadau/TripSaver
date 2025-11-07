import {describe, expect, test} from '@jest/globals';
import {translateFlightClass} from "../utils/common";

describe('flight classes translations', () => {
  test('Translations of flight classes', () => {
    expect(translateFlightClass()).toStrictEqual([{label: 'Economique', value: 'ECONOMY'}, {label: 'Eco premium', value: 'PREMIUM_ECONOMY'}, {label: 'Affaires', value: 'BUSINESS'}, {label: 'Première classe', value: 'FIRST'}]);
  });
});
//
// describe('get IATA codes', () => {
//   test('getIATACodes', () => {
//     expect(getIATACodes()).toStrictEqual([{label: 'Economique', value: 'ECONOMY'}, {label: 'Eco premium', value: 'PREMIUM_ECONOMY'}, {label: 'Affaires', value: 'BUSINESS'}, {label: 'Première classe', value: 'FIRST'}]);
//   });
// });
