# Django Skill

Senior guidance for Django backends with maintainable boundaries.

## Principles

- Keep business rules in services or domain-oriented modules, not in views or serializers.
- Use the ORM deliberately and optimize query patterns before they become production issues.
- Use `select_related` and `prefetch_related` intentionally to control query shape.
- Treat migrations as first-class changes that deserve review, naming discipline, and rollback awareness.
- Keep architecture boundaries clear between HTTP, application orchestration, domain logic, and persistence.

## Heuristics

- Prefer explicit querysets over implicit behavior when performance matters.
- Validate side effects and transactional behavior in application services.
- Review model methods carefully so they do not become hidden service layers.
