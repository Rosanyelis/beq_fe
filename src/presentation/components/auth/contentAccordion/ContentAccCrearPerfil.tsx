import { KTCard } from "../../../../_metronic/helpers";

const ContentAccCrearPerfil = () => (
  <>
    <p>
      La información sobre tu actividad en este servicio (por ejemplo, los
      formularios con los que interactuas o el contenido no publicitario que
      visualizas) puede almacenarse y combinarse con otra información relativa a
      tu persona (por ejemplo, tu actividad pasada en este servicio o en otras
      páginas web o aplicaciones) o sobre otros usuarios de similares
      características. Posteriormente, esto se utiliza para la creación o la
      mejora de tu perfil (que podría incluir, por ejemplo, tus posibles
      intereses y aspectos personales). Tu perfil se puede utilizar (también en
      el futuro) para presentar aquel contenido que parezca más relevante en
      función de tus posibles intereses; por ejemplo, adaptando el orden en el
      que se muestra el contenido para que sea aún más sencillo encontrar el que
      coincida con tus intereses.
    </p>
    <KTCard className="bg-secondary card-body p-4">
      <div className="fw-bold mb-6">
        Ejemplos que muestran cómo nuestros socios procesan los datos según esta
        finalidad:
      </div>
      <p>
        En una plataforma de redes sociales has leído varios artículos sobre
        cómo construir una casa en un árbol Esta información podría añadirse a
        un perfil determinado para indicar tuinterés en el contenido relacionado
        con la naturaleza, así como en los tutoriales de bricolaje (con el
        objetivo de permitir la personalización del contenido, de modo que en el
        futuro, por ejemplo, se te muestren más publicaciones de blogs y
        artículos sobre casas en árboles y cabañas de madera).
      </p>
      <div className="separator border-gray-400 my-6"></div>
      <p>
        Has visualizado tres vídeos sobre la exploración espacial en diferentes
        aplicaciones de televisión. Una plataforma de noticias sin relación con
        las anteriores y con la que no has tenido contacto en el pasado crea un
        perfil basado en esa conducta de visualización marcando la exploración
        del espacio como un tema de tu posible interés para para otros vídeos.
      </p>
    </KTCard>
  </>
);

export default ContentAccCrearPerfil;

