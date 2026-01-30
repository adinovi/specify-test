from __future__ import annotations

from dataclasses import dataclass
from typing import Iterable, List, Optional


@dataclass
class MockUtility:
    """Utility methods mirroring MockUtility behavior from TypeScript tests."""

    def reverse(self, value: str) -> str:
        """Reverse a string."""
        return value[::-1]

    def sum(self, numbers: Iterable[float]) -> float:
        """Sum a sequence of numbers."""
        return float(sum(numbers))

    def multiply(self, a: float, b: float) -> float:
        """Multiply two numbers."""
        return a * b

    def is_palindrome(self, value: str) -> bool:
        """Check if a string is a palindrome, ignoring case and non-alphanumerics."""
        cleaned = "".join(ch.lower() for ch in value if ch.isalnum())
        return cleaned == cleaned[::-1]

    def find_max(self, numbers: Iterable[float]) -> Optional[float]:
        """Find the maximum value in a sequence; return None if empty."""
        numbers_list = list(numbers)
        if not numbers_list:
            return None
        return max(numbers_list)

    def capitalize(self, value: str) -> str:
        """Capitalize the first letter of each word."""
        return " ".join(
            word[:1].upper() + word[1:].lower() if word else ""
            for word in value.split(" ")
        )


__all__ = ["MockUtility"]
