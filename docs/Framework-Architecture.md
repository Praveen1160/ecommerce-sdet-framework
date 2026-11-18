
# Playwright Framework Architecture

## Design Pattern

This project uses Page Object Model (POM).

## Layers

### Tests
- Define test scenarios.
- Prepare test data.
- Perform assertions.

### Page Objects
- Store page-specific locators.
- Encapsulate reusable UI actions.
- Keep page interaction logic separate from tests.

### Test Data
- Stores reusable test users and product names.
- Avoids repeated hardcoded values.

### Playwright
- Provides browser automation.
- Handles browser contexts, pages, actions and assertions.

## Current Page Objects

| Class | Responsibility |
|---|---|
| LoginPage | Login and login error interactions |
| InventoryPage | Product sorting and inventory actions |
| CartPage | Cart item and navigation interactions |

## Design Principles

- Keep classes focused.
- Reuse methods where appropriate.
- Avoid duplicated locators.
- Keep assertions primarily in test files.
- Avoid unnecessary abstractions.
- Never store real credentials in source control.
