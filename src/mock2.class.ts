export class Mock2Utility {
  /**
   * Concatenates two strings with a separator
   */
  concat(str1: string, str2: string, separator: string = ' '): string {
    return `${str1}${separator}${str2}`;
  }

  /**
   * Filters an array of numbers, keeping only values greater than a threshold
   */
  filterGreaterThan(numbers: number[], threshold: number): number[] {
    return numbers.filter(num => num > threshold);
  }
}
