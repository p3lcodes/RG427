// XSS security test
function sanitize(input) {
  return input.replace(/<.*?>/g, '');
}

test('should remove script tags to prevent XSS', () => {
  const malicious = '<script>alert("xss")</script>Hello';
  expect(sanitize(malicious)).toBe('Hello');
});
