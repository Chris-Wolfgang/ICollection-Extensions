type: fix

`RemoveWhere` on an `IList<T>` (including `List<T>`) now removes exactly the items the predicate matched, by position. Before, it removed the first item *equal* to each match, so a list holding distinct items that compare equal could lose the wrong one (#307). On a `List<T>` the removal is now a single O(n) pass instead of O(n²). The predicate is evaluated for every item before anything is removed, so a throwing predicate leaves the collection unchanged.
