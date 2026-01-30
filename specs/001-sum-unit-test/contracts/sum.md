# Contract: MockUtility.sum (Python)

**Feature**: Unit Tests for MockUtility.sum (Python)  
**Method**: `MockUtility.sum(numbers: Iterable[float]) -> float`  
**Purpose**: Define expected behavior for the `sum` method in `src/mock_utility.py`

---

## Method Signature

```python
sum(numbers: Iterable[float]) -> float
```

**Parameters**:
- `numbers`: Iterable of numeric values (int or float)

**Returns**:
- `float`: The arithmetic sum of all values

---

## Behavior Contract

### Primary Behavior

- MUST return the arithmetic sum of all values in the input iterable.
- MUST return a `float` (implementation converts to float).

### Input Handling

**Empty Iterable**:
- Input: `[]`
- Output: `0.0`

**Single Element**:
- Input: `[42]`
- Output: `42.0`

**Mixed Signs**:
- Input: `[10, -5, 3, -2]`
- Output: `6.0`

**Decimals**:
- Input: `[1.5, 2.5, 3.0]`
- Output: `7.0`

### Special Numeric Values

**NaN Propagation**:
- Input: `[1.0, NaN, 4.0]`
- Output: `NaN`

**Infinity Preservation**:
- Input: `[1.0, 2.0, Infinity]`
- Output: `Infinity`

---

## Test Cases

| Priority | Test Name | Input | Expected Output | Purpose |
| --- | --- | --- | --- | --- |
| P1 | shouldCalculateSumWhenMultiplePositiveNumbersProvided | `[1,2,3,4,5]` | `15.0` | Basic sum |
| P1 | shouldCalculateSumWhenMixedSignsProvided | `[10,-5,3,-2]` | `6.0` | Mixed signs |
| P2 | shouldReturnZeroWhenEmptyListProvided | `[]` | `0.0` | Empty input |
| P2 | shouldReturnSingleValueWhenSingleElementProvided | `[42]` | `42.0` | Single element |
| P2 | shouldCalculateSumWhenDecimalNumbersProvided | `[1.5,2.5,3.0]` | `7.0` | Decimal sum |
| P3 | shouldReturnNaNWhenListContainsNaN | `[1.0, NaN, 4.0]` | `NaN` | NaN propagation |
| P3 | shouldReturnInfinityWhenListContainsInfinity | `[1.0,2.0,Infinity]` | `Infinity` | Infinity propagation |

---

## Invariants

- Output is deterministic for the same input.
- No side effects or external dependencies.
- For any `NaN` input, output is `NaN`.
- For any `Infinity` input (without `NaN`), output is `Infinity`.

---

## Constitutional Compliance

- **AAA Pattern**: Tests include Arrange/Act/Assert comments.
- **F.I.R.S.T.**: Fast, isolated, repeatable, self-validating, timely.
- **Naming Convention**: Test names follow `should[ExpectedBehavior]When[StateUnderTest]`.
- **Coverage Gate**: ≥80% on new code.
