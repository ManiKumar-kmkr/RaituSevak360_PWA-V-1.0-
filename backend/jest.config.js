module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  passWithNoTests: true,
  testPathIgnorePatterns: ['/node_modules/', '/dist/'],
};
