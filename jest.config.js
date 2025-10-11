export default {
  // Usar @swc/jest como transformador con configuración específica
  transform: {
    '^.+\\.(t|j)sx?$': ['@swc/jest', {
      configFile: '.swcrc.jest'
    }],
  },
  
  // Extensiones de archivos que Jest debería procesar
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json'],
  
  // Patrones de archivos de prueba
  testMatch: [
    '**/__tests__/**/*.(t|j)s?(x)',
    '**/*.(test|spec).(t|j)s?(x)',
  ],
  
  // Directorios a ignorar
  testPathIgnorePatterns: [
    '/node_modules/',
    '/dist/',
    '/coverage/',
  ],
  
  // Configuración de módulos ES6
  extensionsToTreatAsEsm: ['.ts'],
  
  // Resolver alias de paths (mismo que en tsconfig.json)
  moduleNameMapper: {
    '^@/src/(.*)$': '<rootDir>/src/$1',
  },
  
  // Configuración del entorno de pruebas
  testEnvironment: 'node',
  
  // Limpiar mocks automáticamente entre pruebas
  clearMocks: true,
  
  // Configuración optimizada para rendimiento
  maxWorkers: '50%', // Usar 50% de los cores disponibles
  cache: true,
  cacheDirectory: '<rootDir>/.jest-cache',
  
  // Recopilar cobertura de código
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
    '!src/**/*.test.{ts,tsx}',
    '!src/**/*.spec.{ts,tsx}',
  ],
  
  // Directorio de salida para cobertura
  coverageDirectory: 'coverage',
  
  // Reportes de cobertura optimizados
  coverageReporters: ['text', 'text-summary', 'lcov', 'html'],
  
  // Configuración para watch mode - CLAVE para mostrar archivos sin testear
  verbose: false, // false para mejor experiencia en watch mode
  collectCoverage: false, // Se activa solo con --coverage
  
  // Configuración de watch optimizada para funcionar sin Git
  watchman: false, // Desactivar watchman para mejor compatibilidad
  watchPathIgnorePatterns: ['/node_modules/', '/dist/', '/coverage/'],
  
  // Configuración adicional para mejor experiencia
  bail: 0, // No parar en el primer error
  notify: false, // Sin notificaciones del sistema
  silent: false,
  
  // Configuración específica para mostrar archivos sin testear en watch mode
  passWithNoTests: true, // Pasar aunque no haya tests
  
  // Timeout por defecto para pruebas
  testTimeout: 10000, // 10 segundos
  
  // Configuración para mejor debugging
  errorOnDeprecated: true,
  
  // Configuración para archivos de setup
  setupFilesAfterEnv: [],
};