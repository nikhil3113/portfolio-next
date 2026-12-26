/* eslint-disable @typescript-eslint/no-require-imports */
// Workaround for running the Prisma 8 CLI on MongoDB servers that reject
// query operators in listCollections filters. Atlas returns AtlasError 8000
// ("can't get regex from filter doc not a regex") for filters such as
// { name: { $in: [...] } }, which Prisma's Mongo adapter uses when reading
// contract signatures. Fetch the collection list unfiltered and apply the
// filter client-side, only for this CLI process.
const mongodb = require("mongodb");
const proto = mongodb.Db.prototype;
const originalListCollections = proto.listCollections;

function valueMatches(value, expected) {
  if (expected instanceof RegExp) {
    return typeof value === "string" && expected.test(value);
  }
  if (expected && typeof expected === "object" && !Array.isArray(expected)) {
    for (const [operator, operand] of Object.entries(expected)) {
      if (operator === "$in") {
        if (
          !Array.isArray(operand) ||
          !operand.some((item) => valueMatches(value, item))
        ) {
          return false;
        }
      } else if (operator === "$eq") {
        if (!valueMatches(value, operand)) return false;
      } else if (operator === "$ne") {
        if (valueMatches(value, operand)) return false;
      } else {
        return false;
      }
    }
    return true;
  }
  return value === expected;
}

function matchesFilter(doc, filter) {
  if (!filter || typeof filter !== "object") return true;
  for (const [key, expected] of Object.entries(filter)) {
    if (key === "$and") {
      if (!expected.every((sub) => matchesFilter(doc, sub))) return false;
      continue;
    }
    if (key === "$or") {
      if (!expected.some((sub) => matchesFilter(doc, sub))) return false;
      continue;
    }
    const actual = key
      .split(".")
      .reduce((acc, part) => (acc == null ? undefined : acc[part]), doc);
    if (!valueMatches(actual, expected)) return false;
  }
  return true;
}

function hasQueryOperators(filter) {
  if (!filter || typeof filter !== "object") return false;
  if (Array.isArray(filter)) return filter.some(hasQueryOperators);
  return Object.entries(filter).some(([, value]) => {
    if (value instanceof RegExp) return false;
    if (value && typeof value === "object") {
      if (Array.isArray(value)) return value.some(hasQueryOperators);
      return Object.keys(value).some((key) => key.startsWith("$"));
    }
    return false;
  });
}

proto.listCollections = function patchedListCollections(filter, options) {
  if (!hasQueryOperators(filter)) {
    return originalListCollections.call(this, filter, options);
  }
  const cursor = originalListCollections.call(this, {}, options);
  const originalToArray = cursor.toArray.bind(cursor);
  cursor.toArray = async (...args) => {
    const docs = await originalToArray(...args);
    return docs.filter((doc) => matchesFilter(doc, filter));
  };
  return cursor;
};
