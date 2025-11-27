import { FC } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Hero from "./components/hero";

gsap.registerPlugin(ScrollTrigger);

const Home: FC = () => {
 

  return (
    <div>
      {/* SECTION 1 */}
      <Hero/>

      {/* SECTION 2 */}
      <div className="section flex flex-col justify-center items-center mb-20 gap-3">
        <h2 className="text-3xl font-semibold">
          Este es mi portafolio: un espacio donde podrás conocer quién soy, cómo
          trabajo y qué puedo construir.
        </h2>
        <p className="text-2xl">
          Y aviso desde ya… este portafolio no es como los demás. Así que
          empecemos...
        </p>
      </div>

      {/* SECTION 3 */}
      <div className="section flex flex-col justify-center items-center mb-20 gap-3 h-screen">
        <h2 className="text-3xl font-semibold">
          nada mejor como romper el hielo con un poco de humor...
        </h2>
        <p className="text-2xl text-center">
          Mientras la mayoría crea portafolios simples, minimalistas y fáciles
          de desarrollar, yo decidí complicarme la vida haciendo algo distinto,
          más elaborado… <br />
          bueno, más yo. Así empieza todo.
        </p>
        <p className="text-2xl text-center">
          Y pueeeeees… <br />
          sí:
          <br />
          tengo esa tendencia rara de meterme en problemas que no parecen tener
          solución.
          <br />
          Pero tranquilo, no hablo de problemas legales 😅, hablo de esos retos
          de lógica, diseño y programación que te obligan a pensar más allá de
          lo normal.
        </p>
      </div>

      {/* SECTION 4 */}
      <div className="section flex flex-col justify-center items-center mb-20 gap-3 h-screen">
        <h2 className="text-3xl font-semibold text-center">
          Soy un desarrollador Full Stack junior al que le encanta resolver
          problemas complejos y crear soluciones innovadoras.
        </h2>
        <p className="text-2xl text-center">
          Soy muy creativo y me gusta pensar fuera de la caja. Por eso verás que
          fluyo muy bien en el frontend, donde puedo experimentar y construir
          experiencias únicas.
        </p>

        <p className="text-2xl text-center">
          Pero no te confundas: también disfruto el backend, la lógica y
          entender cómo funciona todo por dentro.
          <br />
          (Además, soy muy buen conversador. Eso siempre ayuda.)
        </p>

        <p className="text-2xl text-center">
          Al final, todo se resume en algo muy simple...
        </p>
      </div>

      {/* SECTION 5 */}
      <div className="section flex flex-col justify-center items-center mb-20 gap-3 h-screen">
        <h2 className="text-3xl font-semibold">Así funciona mi cabeza:</h2>
        <p className="text-2xl text-center">
          si puedo hacer algo común, prefiero convertirlo en un reto.
        </p>

        <p className="text-2xl text-center">
          No porque me guste sufrir (aunque a veces parece que sí 😅),
        </p>

        <p className="text-2xl text-center">
          sino porque me encanta pensar diferente y marcar la diferencia.
        </p>
      </div>

      {/* SECTION 6 */}
      <div className="section flex flex-col justify-center items-center mb-20 gap-3 h-screen">
        <h2 className="text-3xl font-semibold text-center mb-10">
          Y qué mejor forma de demostrarlo que con este proyecto que estás
          viendo ahora.
        </h2>
      </div>
    </div>
  );
};

export default Home;
