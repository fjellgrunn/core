# @fjell/core · Integration

Provides key comparisons, key type extraction and shared operation errors for Fjell. Use it to compare two record identities without loading either record from storage.

[npm 5.0.3](https://www.npmjs.com/package/@fjell/core/v/5.0.3) · [Release source](https://github.com/fjellgrunn/core/tree/8f0977065c86349a5595a464b846dea3912c0a0c) · [Manifest](https://github.com/fjellgrunn/core/blob/8f0977065c86349a5595a464b846dea3912c0a0c/package.json)

[Run the example](https://github.com/fjellgrunn/core/blob/working/.github/README.md) · [Source](core.mjs)

## Compare keys and handle operation errors

Compare keys using the complete parent path. The TypeScript package distinguishes exact and normalized comparisons. The Python and Rust store interfaces distinguish a missing record from a failed read.

| API | Use |
| --- | --- |
| `isPriKeyEqual` | Compare two primary keys, including the ID type. |
| `isPriKeyEqualNormalized` | Compare IDs with the normalization rule. Use only where the application accepts this equivalence. |
| `isComKeyEqual` | Compare contained record keys, including their parents. |
| `extractKeyTypeArray` | Read the ordered key types without resolving the record. |

The comparison functions inspect values in memory. Uniqueness and conditional updates require corresponding checks in the store.

## Direct dependencies

Declared Fjell dependencies in the [release manifest](https://github.com/fjellgrunn/core/blob/8f0977065c86349a5595a464b846dea3912c0a0c/package.json).

- [`@fjell/logging`](https://getfjell.com/logging.html?language=typescript) · `5.0.2`
- [`@fjell/types`](https://getfjell.com/types.html?language=typescript) · `5.0.1`
- [`@fjell/validation`](https://getfjell.com/validation.html?language=typescript) · `5.0.3`

## Verify the release

1. Use an empty directory and the [example program](https://github.com/fjellgrunn/core/blob/working/docs/core.mjs). Check the output against the expected output.
2. Inspect the dependency tree with `npm ls @fjell/core` and confirm `5.0.3`. Match the installed version to the [release source](https://github.com/fjellgrunn/core/tree/8f0977065c86349a5595a464b846dea3912c0a0c) before comparing behavior.
3. Read A/0, then substitute a result for B/0. Verify that the application rejects it. Test an absent record and an unavailable store as separate outcomes.

## Compare the ID type as well as its value

Strict equality distinguishes a number from a string. Use normalized equality only when the application explicitly treats these IDs as equivalent.

Save [core.mjs](https://github.com/fjellgrunn/core/blob/working/docs/core.mjs) in an empty directory. Run the following with Node.js 22.14+ or 24 and npm.

```sh
npm install --save-exact @fjell/core@5.0.3
node core.mjs
```

```js
import { isPriKeyEqual, isPriKeyEqualNormalized } from "@fjell/core";

const numeric = { kt: "account", pk: 0 };
const text = { kt: "account", pk: "0" };
console.log(
  isPriKeyEqual(numeric, text),
  isPriKeyEqualNormalized(numeric, text)
);
```

Expected output

```text
false true
```

## Related APIs

- [Primary keys and composite keys](https://getfjell.com/types.html?language=typescript)
- [Validate the full key before a lookup](https://getfjell.com/validation.html?language=typescript)
- [Validate a change before writing](https://getfjell.com/lib.html?language=typescript)
- [Client requests and response identity](https://getfjell.com/client-api.html?language=typescript)
- [Scope and invalidate cached data](https://getfjell.com/cache.html?language=typescript)
- [Define fields, locations and views](https://getfjell.com/schema.html?language=typescript)

[API reference](https://getfjell.com/core.html?language=typescript) · [Diagram](https://getfjell.com/diagrams.html?language=typescript#flow-core) · [Dependencies](https://getfjell.com/architecture.html?language=typescript#part-core) · [Tests](https://getfjell.com/core.html?language=typescript#reference-check)

<details>
<summary>Earlier API examples and project notes</summary>

## Installation

```bash
npm install @fjell/core
```

## Quick Start

```typescript
import { IFactory, KUtils, AItemService } from '@fjell/core'

// Create items with the factory
const user = IFactory.create('user', {
  id: 'user-123',
  name: 'John Doe',
  email: 'john@example.com'
})

// Generate hierarchical keys
const userKey = KUtils.generateKey(['users', user.id])

// Build services
class UserService extends AItemService {
  async createUser(userData: any) {
    const user = IFactory.create('user', userData)
    await this.validate(user)
    return this.save(user)
  }
}
```

## Core Modules

### IFactory
Factory for creating strongly-typed items with validation and defaults.

```typescript
interface User {
  id: string
  name: string
  email: string
}

const user = IFactory.create<User>('user', {
  id: 'user-123',
  name: 'John Doe',
  email: 'john@example.com'
})
```

### KUtils
Utilities for hierarchical key generation and manipulation.

```typescript
// Generate keys
const userKey = KUtils.generateKey(['users', 'user-123'])
const profileKey = KUtils.generateKey(['users', 'user-123', 'profile'])

// Parse keys
const components = KUtils.parseKey(userKey) // ['users', 'user-123']

// Validate keys
const isValid = KUtils.isValidKey(userKey) // true
```

### AItemService
Abstract base class for building domain services with lifecycle management.

```typescript
class UserService extends AItemService {
  async create(userData: Partial<User>): Promise<User> {
    const user = IFactory.create<User>('user', userData)
    await this.validate(user)
    return this.save(user)
  }

  protected async validate(user: User): Promise<void> {
    if (!user.email.includes('@')) {
      throw new Error('Invalid email')
    }
  }
}
```

### Query System
Build and execute queries with IQFactory and IQUtils.

```typescript
const query = IQFactory.create('user')
  .where('status', 'active')
  .where('role', 'admin')
  .orderBy('createdAt', 'desc')
  .limit(10)

const results = await IQUtils.execute(query)
```

## Architecture Philosophy

Fjell Core is designed around **progressive enhancement**:

1. **Start Simple**: Basic operations require minimal setup
2. **Scale Gradually**: Add complexity only when needed
3. **Maintain Consistency**: Common patterns across all Fjell libraries
4. **Enable Integration**: Designed to work with the entire ecosystem

## Integration with Fjell Ecosystem

Fjell Core serves as the foundation for:

- **@fjell/registry**: Service location and dependency injection
- **@fjell/cache**: High-performance caching solutions
- **@fjell/lib**: Database abstraction layers
- **@fjell/providers**: React component state management
- **@fjell/client-api**: HTTP client utilities
- **@fjell/express-router**: Express.js routing utilities

## Type Safety

Built with TypeScript-first design for excellent developer experience:

```typescript
// Strongly typed factories
const user = IFactory.create<UserType>('user', userData)

// Type-safe key operations
const key = KUtils.generateKey(['users', user.id])
const [collection, id] = KUtils.parseKey(key)

// Compile-time validation
class UserService extends AItemService<User> {
  // Methods are typed to work with User objects
}
```

## Error Handling

Comprehensive error handling with descriptive messages:

```typescript
try {
  const user = await userService.create(invalidData)
} catch (error) {
  if (error instanceof CoreValidationError) {
    console.log('Validation failed:', error.details)
  } else if (error instanceof CoreNotFoundError) {
    console.log('User not found:', error.id)
  }
}
```

## Testing Support

Built-in testing utilities for robust test suites:

```typescript
import { TestUtils } from '@fjell/core/testing'

// Mock factories
const mockFactory = TestUtils.createMockFactory()
const testUser = mockFactory.create('user', { id: 'test-123' })

// Assertion helpers
expect(TestUtils.isValidKey(key)).toBe(true)
expect(TestUtils.getKeyComponents(key)).toEqual(['users', '123'])
```

## Performance

Optimized for production use:

- **Minimal Runtime Overhead**: Core operations are highly optimized
- **Memory Efficient**: Smart object pooling and reuse strategies
- **Lazy Loading**: Components load only when needed
- **Tree Shaking**: Only bundle what you use

## Examples

Check out the `/examples` directory for comprehensive usage examples:

- Basic item and key operations
- Service implementation patterns
- Query building and execution
- Integration with databases and APIs
- Testing strategies

## Documentation

- **Getting Started**: Step-by-step setup guide
- **API Reference**: Complete API documentation
- **Examples**: Real-world usage patterns
- **Migration Guide**: Upgrading from previous versions

## Contributing

We welcome contributions! Please see our contributing guidelines for details on:

- Code style and standards
- Testing requirements
- Documentation standards
- Pull request process

## License

Licensed under the Apache License 2.0. See LICENSE file for details.

## Support

- **GitHub Issues**: Report bugs and request features
- **Discussions**: Community support and questions
- **Documentation**: Comprehensive guides and API reference

</details>
