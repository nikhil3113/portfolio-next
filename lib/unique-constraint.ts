type MongoWriteError = {
  code?: unknown;
  message?: unknown;
  cause?: unknown;
};

function isDuplicateKeyError(error: unknown): boolean {
  if (!error || typeof error !== "object") {
    return false;
  }

  const candidate = error as MongoWriteError;
  if (candidate.code === 11000) {
    return true;
  }

  if (candidate.code === "P2002") {
    return true;
  }

  if (
    typeof candidate.message === "string" &&
    /E11000|duplicate key/i.test(candidate.message)
  ) {
    return true;
  }

  return candidate.cause ? isDuplicateKeyError(candidate.cause) : false;
}

export { isDuplicateKeyError as isUniqueConstraintError };
