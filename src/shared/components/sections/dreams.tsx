import { Container } from "../layout/container";
import { Highlighted } from "../ui/highlighted";

export function Dreams() {
  return (
    <section>
      <Container>
        <h2 className="text-xl">
          No han sido tres años perdidos,
          <Highlighted>
            me haz permitido soñar e impulsarme a intentarlo
          </Highlighted>
          .
        </h2>
        <div className="mt-4">
          <p>
            Me haz animado a intentar sin importar que pase, sin importar que
            falle o que no salga como esperamos ahí estas y te lo agradezco.
          </p>
          <p>
            Sé que no he sido el mejor novio, sé que no he sido el mejor amigo,
            sé que no he sido el mejor compañero, que no he sido la mejor
            persona que he podido ser. Pero me haz enseñado que puedo serlo, que
            puedo ser quien mereces y quiero serlo; lograrlo de verdad.
          </p>
        </div>
      </Container>
    </section>
  );
}
