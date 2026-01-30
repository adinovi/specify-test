# Quickstart Guide: Unit Tests for MockUtility.sum (Python)

**Feature**: Unit Tests for MockUtility.sum (Python)  
**Branch**: 001-sum-unit-test  
**Date**: January 30, 2026  
**For**: Developers implementing the `sum` test suite

## Prerequisites

- Python 3.11+ installed
- pytest available in the environment
- Familiarity with AAA pattern and F.I.R.S.T. principles

## Setup

1. Add pytest as a dev dependency (choose one approach):
   - `pip install pytest` (local environment), or
   - add `pytest` to a `requirements-dev.txt` file if the project uses dependency files.

2. Create `pytest.ini` at repository root with the following content to respect naming rules:
   ```ini
   [pytest]
   python_functions = should*
    pythonpath = .
   ```

## Implementation Steps

### Step 1: Create the test file

Create `tests/unit/mock_utility_sum.test.py`.

### Step 2: Add the test suite

Use the template below and implement each test case from [data-model.md](data-model.md).

## Test Template (AAA)

```python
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


def shouldReturnNaNWhenListContainsNaN():
    # Arrange
    numbers = [1.0, float("nan"), 4.0]

    # Act
    result = mock_utility.sum(numbers)

    # Assert
    assert math.isnan(result)
```

## Execution

Run pytest from the repository root:
- `pytest tests/unit/mock_utility_sum.test.py`

## Verification Checklist

- Each test follows AAA with explicit comments.
- Each test contains a single action and a single assertion.
- Test names follow `should[ExpectedBehavior]When[StateUnderTest]`.
- Tests cover all acceptance scenarios, including `NaN` and `Infinity`.
