type: internal

`RemoveWhere` on an `IList<T>` allocates its list of matched indices only when the first item matches, so a call that removes nothing allocates nothing.
