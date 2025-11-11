// Simple test file to demonstrate basic Jest functionality

describe('Basic Math Operations', () => {
  test('should add two numbers correctly', () => {
    const result = 2 + 3;
    expect(result).toBe(5);
  });

  test('should subtract two numbers correctly', () => {
    const result = 10 - 4;
    expect(result).toBe(6);
  });

  test('should multiply two numbers correctly', () => {
    const result = 3 * 4;
    expect(result).toBe(12);
  });
});