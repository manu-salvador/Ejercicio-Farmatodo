export type EnvironmentName = 'int' | 'uat';

export interface EnvironmentConfig {
  readonly name: EnvironmentName;
  readonly baseUrl: string;
  readonly actionTimeout: number;
  readonly navigationTimeout: number;
  readonly expectTimeout: number;
  readonly retries: number;
  readonly blockAds: boolean;
}

const environments: Record<EnvironmentName, EnvironmentConfig> = {
  int: {
    name: 'int',
    baseUrl: 'https://wordcounter.net',
    actionTimeout: 10_000,
    navigationTimeout: 30_000,
    expectTimeout: 7_000,
    retries: 0,
    blockAds: true,
  },
  uat: {
    name: 'uat',
    baseUrl: 'https://wordcounter.net',
    actionTimeout: 15_000,
    navigationTimeout: 45_000,
    expectTimeout: 10_000,
    retries: 1,
    blockAds: true,
  },
};

function isEnvironmentName(value: string): value is EnvironmentName {
  return Object.prototype.hasOwnProperty.call(environments, value);
}

export function loadEnvironment(name: string = process.env.TEST_ENV ?? 'int'): EnvironmentConfig {
  const key = name.trim().toLowerCase();
  if (!isEnvironmentName(key)) {
    throw new Error(
      `Ambiente "${name}" no soportado. Valores válidos: ${Object.keys(environments).join(', ')}`,
    );
  }

  const baseUrlOverride = process.env.BASE_URL?.trim();
  return {
    ...environments[key],
    ...(baseUrlOverride ? { baseUrl: baseUrlOverride } : {}),
  };
}
