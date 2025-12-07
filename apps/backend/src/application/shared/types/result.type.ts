export type Result<T, E = Error> = {
  success: true;
  data: T;
} | {
  success: false;
  error: E;
};

export const Result = {
  success: <T>(data: T): Result<T> => ({
    success: true,
    data
  }),

  failure: <E>(error: E): Result<never, E> => ({
    success: false,
    error
  }),

  fromPromise: async <T, E = Error>(
    promise: Promise<T>
  ): Promise<Result<T, E>> => {
    try {
      const data = await promise;
      return Result.success<T>(data) as Result<T, E>;
    } catch (error) {
      return Result.failure<E>(error as E);
    }
  }
};