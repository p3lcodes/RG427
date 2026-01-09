import { sum } from '../src/lib/utils';

test('sum adds numbers correctly', () => {
  expect(sum(2, 3)).toBe(5);
});
