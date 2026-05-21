import { KTCard } from "../../../../_metronic/helpers";

const ContentAccUsoPerfil = () => (
  <>
    <p>
      El contenido que se te presenta en este servicio puede basarse en un
      perfil de personalización de contenido, lo que puede reflejar tu actividad
      en este u otros servicios (por ejemplo, los formularios que envías o el
      contenido que visualizas), tus posibles intereses y aspectos personales.
      Un ejemplo de lo anterior sería la adaptación del orden en el que se te
      presenta el contenido, para que así te resulte más sencillo encontrar el
      contenido (no publicitario) que coincida con tus intereses.
    </p>
    <KTCard className="bg-secondary card-body p-4">
      <div className="fw-bold mb-6">
        Ejemplos que muestran cómo nuestros socios procesan los datos según esta
        finalidad:
      </div>
      <p>
        Has leído unos artículos sobre comida vegetariana en una plataforma de
        redes sociales. Posteriormente has usado una aplicación de cocina de una
        empresa sin relación con la anterior plataforma. El perfil que se ha
        creado sobre tu persona en la plataforma de redes sociales se utilizará
        para mostrarte recetas vegetarianas en la pantalla de bienvenida de la
        aplicación de cocina.
      </p>
      <div className="separator border-gray-400 my-6"></div>
      <p>
        Has visualizado tres vídeos sobre remo en páginas web diferentes. Una
        plataforma de video, no relacionada con la página web en la que has
        visualizado los vídeos sobre remo, pero basandose en el perfil creado
        cuando visistaste dicha web, podrá recomendarte otros 5 vídeos sobre
        remo cuando utilices la plataforma de video a través de tu televisor .
      </p>
    </KTCard>
  </>
);

export default ContentAccUsoPerfil;

