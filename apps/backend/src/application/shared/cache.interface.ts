export type CacheValue = string | number | boolean | object | null;

export interface ICache {
  get<T = CacheValue>(key: string): Promise<T | null>;
  set(key: string, value: CacheValue, ttlSeconds?: number): Promise<void>;
  del(key: string): Promise<void>;
  clear(): Promise<void>;
  exists(key: string): Promise<boolean>;
}