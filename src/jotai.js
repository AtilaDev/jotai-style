import { useState, useEffect } from "react";

// Internal storage for atom values and their subscribers
const subscribers = new Map();
const atomValues = new Map();

// Atom creation function
export function atom(initialValue) {
  const atomId = Symbol();
  atomValues.set(atomId, initialValue);
  subscribers.set(atomId, new Set());
  return atomId;
}

// useAtom hook
export function useAtom(atomId) {
  const [value, setValue] = useState(() => atomValues.get(atomId));

  useEffect(() => {
    // Subscribe to atom updates
    const subs = subscribers.get(atomId);
    subs.add(setValue);

    // Cleanup: unsubscribe on unmount
    return () => {
      subs.delete(setValue);
    };
  }, [atomId]);

  const updateValue = (newValue) => {
    // Determine next value
    const nextValue =
      typeof newValue === "function"
        ? newValue(atomValues.get(atomId))
        : newValue;

    atomValues.set(atomId, nextValue);

    // Notify all subscribers
    subscribers.get(atomId).forEach((callback) => {
      callback(nextValue);
    });
  };

  return [value, updateValue];
}
