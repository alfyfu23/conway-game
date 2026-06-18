const nextJest = require("next/jest");

const createJestConfig = nextJest({
    dir: "./"
});

const customConfig = {
    clearMocks: true,
    coverageDirectory: ".coverage",
    moduleNameMapper: {
        "^@/components(.*)$": "<rootDir>/src/components$1"
    },
    setupFilesAfterEnv: ["./jest.setup.js"],
    testEnvironment: "jsdom",
    collectCoverage: true,
    collectCoverageFrom: ["src/**/*.{ts,tsx}"],
};

module.exports = createJestConfig(customConfig);
