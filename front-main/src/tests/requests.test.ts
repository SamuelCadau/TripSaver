import {expect, test} from '@jest/globals';
import Request from "../api/request";

test('We can check if the consumer called the class constructor', () => {
  const req = new Request('/airports', {subType: 'AIRPORT', keyword: 'Marsei'})
  expect(req).toBeInstanceOf(Request);
});

