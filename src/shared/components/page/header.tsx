import { Container } from "../layout/container";

export function Header() {
  return (
    <Container>
      <header className="py-4">
        <h1 className="text-3xl font-bold">Min Liten Maur</h1>
        <p className="mt-2 text-muted">
          Desde hace tiempo que me he sentido inseguro frente al editor de
          código. Me ha sido difícil encontrarle un valor a mi trabajo y a mis
          ideas, por todos lados escucho que no tienen mucho futuro o que es
          algo casi imposible.{" "}
          <strong className="text-foreground">
            Pero hay un lugar donde hasta mis errores parecen invaluables
          </strong>
          .
          <br />
          <span className="bg-secondary text-background font-bold px-2">
            A tu lado
          </span>
        </p>
      </header>
    </Container>
  );
}
