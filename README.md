<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

# Cars dealership

Populate DB
```
http://localhost:3000/seed
```

# Run app
```shell
pnpm start:dev
```

# Build app
```shell
pnpm build
```

# Endpoints

## Cars

### GET 

localhost:3000/cars

Response:
```json
[
  {
    "id": string,
    "brand": string,
    "model": string,
  }
]
```

### POST

localhost:3000/cars

```json
{
  "brand": string,
  "model": string,
}
```

Response:
```json
{
  "id": string,
  "brand": string,
  "model": string,
}
```

### PATCH

localhost:3000/cars/:id

```json
{
  "brand": string,
  "model": string,
}
```

Response:
```json
{
  "id": string,
  "brand": string,
  "model": string,
}
```

### DELETE

localhost:3000/cars/:id

