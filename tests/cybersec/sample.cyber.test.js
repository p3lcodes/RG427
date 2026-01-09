// Cybersecurity test example
// Replace with real tests

test('should detect SQL injection', () => {
  const input = "' OR 1=1 -- ";
  // Simulate detection logic
  expect(input).toMatch(/('|--|;|=)/);
});
