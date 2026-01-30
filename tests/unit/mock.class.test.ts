import { describe, test, expect } from 'vitest';
import { MockUtility } from '../../src/mock.class';

const mockUtility = new MockUtility();

describe('MockUtility', () => {
  describe('reverse()', () => {
    test('shouldReverseStringWhenValidInputProvided', () => {
      // Arrange
      const input = 'hello';
      
      // Act
      const result = mockUtility.reverse(input);
      
      // Assert
      expect(result).toBe('olleh');
    });

    test('shouldHandleStringWithSpacesWhenReversing', () => {
      // Arrange
      const input = 'hello world';
      
      // Act
      const result = mockUtility.reverse(input);
      
      // Assert
      expect(result).toBe('dlrow olleh');
    });

    test('shouldReturnEmptyStringWhenEmptyInputProvided', () => {
      // Arrange
      const input = '';
      
      // Act
      const result = mockUtility.reverse(input);
      
      // Assert
      expect(result).toBe('');
    });

    test('shouldHandleSingleCharacterWhenReversing', () => {
      // Arrange
      const input = 'a';
      
      // Act
      const result = mockUtility.reverse(input);
      
      // Assert
      expect(result).toBe('a');
    });

    test('shouldHandleUnicodeCharactersWhenReversing', () => {
      // Arrange
      const input = 'café';
      
      // Act
      const result = mockUtility.reverse(input);
      
      // Assert
      expect(result).toBe('éfac');
    });

    test('shouldHandleEmojisWhenReversing', () => {
      // Arrange
      const input = '👋🌍';
      
      // Act
      const result = mockUtility.reverse(input);
      
      // Assert
      // Note: JavaScript split('') breaks multi-byte emojis into surrogate pairs
      // This is expected behavior for the current implementation
      expect(result).toBe(input.split('').reverse().join(''));
    });
  });

  describe('sum()', () => {
    test('shouldCalculateSumWhenArrayHasMultipleElements', () => {
      // Arrange
      const input = [1, 2, 3, 4, 5];
      
      // Act
      const result = mockUtility.sum(input);
      
      // Assert
      expect(result).toBe(15);
    });

    test('shouldHandleNegativeNumbersWhenSumming', () => {
      // Arrange
      const input = [-5, -2, -10];
      
      // Act
      const result = mockUtility.sum(input);
      
      // Assert
      expect(result).toBe(-17);
    });

    test('shouldHandleMixedPositiveAndNegativeNumbers', () => {
      // Arrange
      const input = [10, -5, 3, -2];
      
      // Act
      const result = mockUtility.sum(input);
      
      // Assert
      expect(result).toBe(6);
    });

    test('shouldHandleDecimalNumbers', () => {
      // Arrange
      const input = [1.5, 2.5, 3.0];
      
      // Act
      const result = mockUtility.sum(input);
      
      // Assert
      expect(result).toBe(7.0);
    });

    test('shouldReturnZeroWhenArrayIsEmpty', () => {
      // Arrange
      const input: number[] = [];
      
      // Act
      const result = mockUtility.sum(input);
      
      // Assert
      expect(result).toBe(0);
    });

    test('shouldReturnElementWhenArrayHasSingleElement', () => {
      // Arrange
      const input = [42];
      
      // Act
      const result = mockUtility.sum(input);
      
      // Assert
      expect(result).toBe(42);
    });

    test('shouldReturnZeroWhenArrayContainsOnlyZeros', () => {
      // Arrange
      const input = [0, 0, 0];
      
      // Act
      const result = mockUtility.sum(input);
      
      // Assert
      expect(result).toBe(0);
    });

    test('shouldReturnNaNWhenArrayContainsNaN', () => {
      // Arrange
      const input = [1, 2, NaN, 4];
      
      // Act
      const result = mockUtility.sum(input);
      
      // Assert
      expect(result).toBeNaN();
    });

    test('shouldReturnInfinityWhenArrayContainsInfinity', () => {
      // Arrange
      const input = [1, 2, Infinity];
      
      // Act
      const result = mockUtility.sum(input);
      
      // Assert
      expect(result).toBe(Infinity);
    });
  });

  describe('multiply()', () => {
    test('shouldMultiplyTwoPositiveNumbers', () => {
      // Arrange
      const a = 5;
      const b = 3;
      
      // Act
      const result = mockUtility.multiply(a, b);
      
      // Assert
      expect(result).toBe(15);
    });

    test('shouldHandleMixedSignsCorrectly', () => {
      // Arrange
      const a = -5;
      const b = 4;
      
      // Act
      const result = mockUtility.multiply(a, b);
      
      // Assert
      expect(result).toBe(-20);
    });

    test('shouldHandleDecimalNumbersWhenMultiplying', () => {
      // Arrange
      const a = 2.5;
      const b = 4;
      
      // Act
      const result = mockUtility.multiply(a, b);
      
      // Assert
      expect(result).toBe(10);
    });

    test('shouldReturnZeroWhenMultiplyingByZero', () => {
      // Arrange
      const a = 0;
      const b = 10;
      
      // Act
      const result = mockUtility.multiply(a, b);
      
      // Assert
      expect(result).toBe(0);
    });

    test('shouldHandleTwoNegativeNumbers', () => {
      // Arrange
      const a = -3;
      const b = -4;
      
      // Act
      const result = mockUtility.multiply(a, b);
      
      // Assert
      expect(result).toBe(12);
    });

    test('shouldHandleLargeNumbers', () => {
      // Arrange
      const a = 1000000;
      const b = 1000000;
      
      // Act
      const result = mockUtility.multiply(a, b);
      
      // Assert
      expect(result).toBe(1000000000000);
    });

    test('shouldHandleVerySmallDecimals', () => {
      // Arrange
      const a = 0.1;
      const b = 0.2;
      
      // Act
      const result = mockUtility.multiply(a, b);
      
      // Assert
      expect(result).toBeCloseTo(0.02, 10);
    });
  });

  describe('isPalindrome()', () => {
    test('shouldReturnTrueWhenStringIsPalindrome', () => {
      // Arrange
      const input = 'racecar';
      
      // Act
      const result = mockUtility.isPalindrome(input);
      
      // Assert
      expect(result).toBe(true);
    });

    test('shouldReturnFalseWhenStringIsNotPalindrome', () => {
      // Arrange
      const input = 'hello';
      
      // Act
      const result = mockUtility.isPalindrome(input);
      
      // Assert
      expect(result).toBe(false);
    });

    test('shouldIgnoreCaseWhenCheckingPalindrome', () => {
      // Arrange
      const input = 'RaceCar';
      
      // Act
      const result = mockUtility.isPalindrome(input);
      
      // Assert
      expect(result).toBe(true);
    });

    test('shouldIgnoreSpecialCharactersWhenCheckingPalindrome', () => {
      // Arrange
      const input = 'A man, a plan, a canal: Panama';
      
      // Act
      const result = mockUtility.isPalindrome(input);
      
      // Assert
      expect(result).toBe(true);
    });

    test('shouldReturnTrueWhenStringIsEmpty', () => {
      // Arrange
      const input = '';
      
      // Act
      const result = mockUtility.isPalindrome(input);
      
      // Assert
      expect(result).toBe(true);
    });

    test('shouldReturnTrueWhenStringHasOnlySpecialCharacters', () => {
      // Arrange
      const input = '!@#$%';
      
      // Act
      const result = mockUtility.isPalindrome(input);
      
      // Assert
      expect(result).toBe(true);
    });

    test('shouldHandleNumericPalindromesCorrectly', () => {
      // Arrange
      const input = '12321';
      
      // Act
      const result = mockUtility.isPalindrome(input);
      
      // Assert
      expect(result).toBe(true);
    });
  });

  describe('findMax()', () => {
    test('shouldFindMaximumInArrayWithPositiveNumbers', () => {
      // Arrange
      const input = [10, 5, 20, 3];
      
      // Act
      const result = mockUtility.findMax(input);
      
      // Assert
      expect(result).toBe(20);
    });

    test('shouldFindMaximumInArrayWithNegativeNumbers', () => {
      // Arrange
      const input = [-5, -2, -10];
      
      // Act
      const result = mockUtility.findMax(input);
      
      // Assert
      expect(result).toBe(-2);
    });

    test('shouldFindMaximumInArrayWithMixedNumbers', () => {
      // Arrange
      const input = [-5, 10, -3, 7];
      
      // Act
      const result = mockUtility.findMax(input);
      
      // Assert
      expect(result).toBe(10);
    });

    test('shouldHandleDecimalNumbers', () => {
      // Arrange
      const input = [1.5, 2.7, 2.3];
      
      // Act
      const result = mockUtility.findMax(input);
      
      // Assert
      expect(result).toBe(2.7);
    });

    test('shouldReturnNullWhenArrayIsEmpty', () => {
      // Arrange
      const input: number[] = [];
      
      // Act
      const result = mockUtility.findMax(input);
      
      // Assert
      expect(result).toBeNull();
    });

    test('shouldReturnElementWhenArrayHasSingleElement', () => {
      // Arrange
      const input = [42];
      
      // Act
      const result = mockUtility.findMax(input);
      
      // Assert
      expect(result).toBe(42);
    });

    test('shouldHandleDuplicateMaximumValues', () => {
      // Arrange
      const input = [5, 10, 10, 3];
      
      // Act
      const result = mockUtility.findMax(input);
      
      // Assert
      expect(result).toBe(10);
    });

    test('shouldHandleAllSameValues', () => {
      // Arrange
      const input = [7, 7, 7, 7];
      
      // Act
      const result = mockUtility.findMax(input);
      
      // Assert
      expect(result).toBe(7);
    });

    test('shouldHandleZeroAsMaximum', () => {
      // Arrange
      const input = [0, -5, -10];
      
      // Act
      const result = mockUtility.findMax(input);
      
      // Assert
      expect(result).toBe(0);
    });

    test('shouldReturnNaNWhenArrayContainsNaN', () => {
      // Arrange
      const input = [1, 2, NaN, 4];
      
      // Act
      const result = mockUtility.findMax(input);
      
      // Assert
      expect(result).toBeNaN();
    });
  });

  describe('capitalize()', () => {
    // P1: Basic Capitalization
    test('shouldCapitalizeEachWordWhenMultipleWordsProvided', () => {
      // Arrange
      const input = 'hello world';
      
      // Act
      const result = mockUtility.capitalize(input);
      
      // Assert
      expect(result).toBe('Hello World');
    });

    test('shouldNormalizeMixedCaseWhenProvided', () => {
      // Arrange
      const input = 'hELLo WoRLD';
      
      // Act
      const result = mockUtility.capitalize(input);
      
      // Assert
      expect(result).toBe('Hello World');
    });

    test('shouldCapitalizeSingleWordWhenProvided', () => {
      // Arrange
      const input = 'hello';
      
      // Act
      const result = mockUtility.capitalize(input);
      
      // Assert
      expect(result).toBe('Hello');
    });

    test('shouldCapitalizeSingleCharacterWhenProvided', () => {
      // Arrange
      const input = 'a';
      
      // Act
      const result = mockUtility.capitalize(input);
      
      // Assert
      expect(result).toBe('A');
    });

    // P2: Edge Cases - Whitespace
    test('shouldReturnEmptyStringWhenEmptyStringProvided', () => {
      // Arrange
      const input = '';
      
      // Act
      const result = mockUtility.capitalize(input);
      
      // Assert
      expect(result).toBe('');
    });

    test('shouldHandleMultipleConsecutiveSpacesWhenProvided', () => {
      // Arrange
      const input = 'hello  world'; // Two spaces
      
      // Act
      const result = mockUtility.capitalize(input);
      
      // Assert
      expect(result).toBe('Hello  World');
    });

    test('shouldPreserveLeadingSpaceWhenProvided', () => {
      // Arrange
      const input = ' hello';
      
      // Act
      const result = mockUtility.capitalize(input);
      
      // Assert
      expect(result).toBe(' Hello');
    });

    test('shouldPreserveTrailingSpaceWhenProvided', () => {
      // Arrange
      const input = 'hello ';
      
      // Act
      const result = mockUtility.capitalize(input);
      
      // Assert
      expect(result).toBe('Hello ');
    });

    // P2: Edge Cases - Special Characters
    test('shouldPreserveNumbersWhenMixedWithLetters', () => {
      // Arrange
      const input = 'hello123 world456';
      
      // Act
      const result = mockUtility.capitalize(input);
      
      // Assert
      expect(result).toBe('Hello123 World456');
    });

    test('shouldPreserveSpecialCharactersWhenProvided', () => {
      // Arrange
      const input = 'hello! world?';
      
      // Act
      const result = mockUtility.capitalize(input);
      
      // Assert
      expect(result).toBe('Hello! World?');
    });

    test('shouldTreatHyphenatedAsOneWordWhenProvided', () => {
      // Arrange
      const input = 'hello-world test';
      
      // Act
      const result = mockUtility.capitalize(input);
      
      // Assert
      expect(result).toBe('Hello-world Test');
    });

    // P3: Unicode and International
    test('shouldCapitalizeAccentedCharactersWhenProvided', () => {
      // Arrange
      const input = 'café résumé';
      
      // Act
      const result = mockUtility.capitalize(input);
      
      // Assert
      expect(result).toBe('Café Résumé');
    });

    test('shouldPreserveEmojisWhenProvided', () => {
      // Arrange
      const input = 'hello 👋 world 🌍';
      
      // Act
      const result = mockUtility.capitalize(input);
      
      // Assert
      expect(result).toBe('Hello 👋 World 🌍');
    });

    test('shouldHandleMixedUnicodeAndAsciiWhenProvided', () => {
      // Arrange
      const input = 'hello ñoño world';
      
      // Act
      const result = mockUtility.capitalize(input);
      
      // Assert
      expect(result).toBe('Hello Ñoño World');
    });
  });
});
