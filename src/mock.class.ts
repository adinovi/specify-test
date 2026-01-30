export class MockUtility {
  /**
   * Reverses a string
   */
  reverse(str: string): string {
    return str.split('').reverse().join('');
  }

  /**
   * Sums an array of numbers
   */
  sum(numbers: number[]): number {
    return numbers.reduce((acc, num) => acc + num, 0);
  }

  /**
   * Multiplies two numbers
   */
  multiply(a: number, b: number): number {
    return a * b;
  }

  /**
   * Checks if a string is a palindrome
   */
  isPalindrome(str: string): boolean {
    const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
    return cleaned === cleaned.split('').reverse().join('');
  }

  /**
   * Finds the maximum value in an array of numbers
   */
  findMax(numbers: number[]): number | null {
    if (numbers.length === 0) return null;
    return Math.max(...numbers);
  }

  /**
   * Capitalizes the first letter of each word in a string
   */
  capitalize(str: string): string {
    return str
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  }
}
