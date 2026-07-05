# GraphQL API Extension

This optional source adds a read-focused GraphQL surface over the existing book
service. It is useful when the frontend wants precise field selection without
adding many REST endpoints.

Required dependencies when wiring this into `backend/`:

```xml
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-graphql</artifactId>
</dependency>
<dependency>
  <groupId>com.graphql-java</groupId>
  <artifactId>graphql-java-extended-scalars</artifactId>
  <version>22.0</version>
</dependency>
```
