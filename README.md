# portfolio-service

Portfolio aggregation and performance tracking

## Metadata
| Field | Value |
|-------|-------|
| Team  | portfolio |
| Stack | Node.js 22 / Express |
| Port  | 8091 |

## Running locally

```bash
docker build -t portfolio-service .
docker run -p 8091:8091 portfolio-service
```

Health: <http://localhost:8091/actuator/health/live>
