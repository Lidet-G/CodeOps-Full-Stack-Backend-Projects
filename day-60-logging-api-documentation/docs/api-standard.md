# API documentation conventions

- Use plural resource names: restaurants, dishes and orders.
- Use nouns for resource paths and HTTP methods for the action.
- Include one meaningful `@ApiOperation` summary for every operation.
- Document success responses and expected failures, especially 400, 404 and 409 where they can occur.
- Use DTO classes for request and response schemas; TypeScript interfaces are erased at runtime.
- Explain units: money is whole santim (`24000` = `240.00 ETB`).
- Include examples that can be pasted into Swagger Try it out.
