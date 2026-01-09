// Authentication security test
const authenticate = require('../../src/contexts/AuthContext');

test('should not authenticate with invalid credentials', () => {
  const result = authenticate('wronguser', 'wrongpass');
  expect(result).toBe(false);
});
