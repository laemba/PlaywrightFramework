import { test, expect } from '@playwright/test';
import { dataDrivenTodos } from '../testdata/datadriven';
import * as fs from 'fs';
import * as path from 'path';




test.skip('has title', async ({ page }) => {
  await page.goto(process.env.baseURL || '/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
/* const nodeEnv = process.env.NODE_ENV;
const dirname = __dirname;
console.log(`The value of __dirname is: ${dirname}`);
   console.log(`The value of NODE_ENV is: ${nodeEnv}`); */
   const user = process.env.user;
   const password = process.env.password;
   console.log(`The value of user is: ${user}`);
   console.log(`The value of password is: ${password}`);

});

test.skip('get started link', async ({ page }) => {
  await page.goto('/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

// Function to dynamically load JSON data (synchronous)
function loadJsonData(filename: string) {
  const filePath = path.join(__dirname, '..', 'testdata', filename);
  const rawData = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(rawData);
}

// Function to dynamically load JSON data (asynchronous)
async function loadJsonDataAsync(filename: string) {
  const filePath = path.join(__dirname, '..', 'testdata', filename);
  const rawData = await fs.promises.readFile(filePath, 'utf8');
  return JSON.parse(rawData);
}

// Function to get all JSON files in testdata directory
function getAllJsonFiles(): string[] {
  const testDataDir = path.join(__dirname, '..', 'testdata');
  const files = fs.readdirSync(testDataDir);
  return files.filter(file => file.endsWith('.json'));
}

// Function to load test configuration
function loadTestConfig() {
  const configPath = path.join(__dirname, '..', 'testdata', 'test-config.json');
  const rawConfig = fs.readFileSync(configPath, 'utf8');
  return JSON.parse(rawConfig);
}

// Function to get JSON filename based on environment or parameter
function getJsonFileName(): string {
  const config = loadTestConfig();
  const environment = process.env.TEST_ENV || config.defaultEnvironment;
  
  if (config.environments[environment]) {
    console.log(`Using ${environment} environment: ${config.environments[environment].description}`);
    return config.environments[environment].dataFile;
  }
  
  console.log(`Environment ${environment} not found, using default`);
  return config.environments[config.defaultEnvironment].dataFile;
}

// Function to get test cases for a specific test suite
function getTestCasesForSuite(suiteName: string): string[] {
  const config = loadTestConfig();
  return config.testSuites[suiteName] || [];
}

test.only(`data driven JSON - Dynamic Loading`, async ({ page }) => {
  // Dynamically determine which JSON file to use
  const jsonFileName = getJsonFileName();
  console.log(`Loading test data from: ${jsonFileName}`);
  
  // Dynamically load the JSON data
  const dataJSON = loadJsonData(jsonFileName);

  for (const key in dataJSON) {
    const data = dataJSON[key];

    data.city = data.city + '3004';
    await page.goto('/');

    // Click the get started link.
    await page.getByRole('link', { name: 'Get started' }).click();

    // Fill the form with data from the JSON file
    console.log("title", data.title);
    console.log('firstName', data.firstName);
    console.log(`lastName ${data.lastName}`, data.lastName);
    console.log('age', String(data.age));
    console.log('salary', String(data.salary)+'3003');
    console.log('department', data.department);
    console.log('city', data.city+getRandomNumber());
  }
});

// Parameterized test that can load different JSON files
['datadrive.json', 'datadrive2.json'].forEach((filenme) => {
  test(`data driven with ${filenme}`, async ({ page }) => {
    console.log(`Running test with data from: ${filenme}`);
    
    // Dynamically load the specified JSON file
    const testData = loadJsonData(filenme);
    
    for (const key in testData) {
      const data = testData[key];
      
      await page.goto('/');
      
      // Click the get started link.
      await page.getByRole('link', { name: 'Get started' }).click();
      
      console.log(`Test Case: ${key}`);
      console.log('firstName:', data.firstName);
      console.log('lastName:', data.lastName);
      console.log('title:', data.title);
      console.log('age:', data.age);
      console.log('salary:', data.salary);
      console.log('department:', data.department);
      console.log('city:', data.city);
      console.log('---');
    }
  });
});
/* 
// Dynamic test that automatically discovers all JSON files
test('data driven - Auto-discover JSON files', async ({ page }) => {
  const jsonFiles = getAllJsonFiles();
  console.log(`Found JSON files: ${jsonFiles.join(', ')}`);
  
  for (const jsonFile of jsonFiles) {
    console.log(`\n=== Testing with ${jsonFile} ===`);
    const testData = await loadJsonDataAsync(jsonFile);
    
    for (const key in testData) {
      const data = testData[key];
      
      console.log(`\nTest Case: ${key} from ${jsonFile}`);
      console.log('Data:', JSON.stringify(data, null, 2));
      
      await page.goto('/');
      await page.getByRole('link', { name: 'Get started' }).click();
      
      // You can add your actual test logic here
      // For example, filling forms, clicking buttons, etc.
    }
  }
});

// Test with environment-based JSON selection
test('data driven - Environment based', async ({ page }) => {
  // Set TEST_ENV environment variable to control which file to use
  // Example: TEST_ENV=qa will use datadrive2.json
  const jsonFileName = getJsonFileName();
  const testData = await loadJsonDataAsync(jsonFileName);
  
  console.log(`Using environment-based file: ${jsonFileName}`);
  
  for (const key in testData) {
    const data = testData[key];
    
    await page.goto('/');
    await page.getByRole('link', { name: 'Get started' }).click();
    
    console.log(`Test Case: ${key}`);
    console.log('Data:', data);
  }
});

test.skip('data driven TS', async ({ page }) => {
  for (const key in dataDrivenTodos) {
    const data = dataDrivenTodos[key as keyof typeof dataDrivenTodos];
    await page.goto('/');
    // Click the get started link.
    await page.getByRole('link', { name: 'Get started' }).click();
  console.log('firstName:', data.firstName);
  console.log(`lastName ${data.lastName}`, data.lastName);
  console.log("title:", data.title);
  }
}); */


