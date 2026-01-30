import math

from src.mock_utility import MockUtility

mock_utility = MockUtility()


def shouldCalculateSumWhenMultiplePositiveNumbersProvided():
	# Arrange
	numbers = [1, 2, 3, 4, 5]

	# Act
	result = mock_utility.sum(numbers)

	# Assert
	assert result == 15.0


def shouldCalculateSumWhenMixedSignsProvided():
	# Arrange
	numbers = [10, -5, 3, -2]

	# Act
	result = mock_utility.sum(numbers)

	# Assert
	assert result == 6.0


def shouldReturnZeroWhenEmptyListProvided():
	# Arrange
	numbers = []

	# Act
	result = mock_utility.sum(numbers)

	# Assert
	assert result == 0.0


def shouldReturnSingleValueWhenSingleElementProvided():
	# Arrange
	numbers = [42]

	# Act
	result = mock_utility.sum(numbers)

	# Assert
	assert result == 42.0


def shouldCalculateSumWhenDecimalNumbersProvided():
	# Arrange
	numbers = [1.5, 2.5, 3.0]

	# Act
	result = mock_utility.sum(numbers)

	# Assert
	assert result == 7.0


def shouldReturnNaNWhenListContainsNaN():
	# Arrange
	numbers = [1.0, float("nan"), 4.0]

	# Act
	result = mock_utility.sum(numbers)

	# Assert
	assert math.isnan(result)


def shouldReturnInfinityWhenListContainsInfinity():
	# Arrange
	numbers = [1.0, 2.0, float("inf")]

	# Act
	result = mock_utility.sum(numbers)

	# Assert
	assert math.isinf(result)
