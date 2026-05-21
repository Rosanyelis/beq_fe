import React, { useEffect, useState } from "react";
import { toAbsoluteUrl } from "../../../../_metronic/helpers";
import AccordionItem from "./AccordionItem";
import { Link } from "react-router-dom";
import ContentAccAlamcenarDatos from "../contentAccordion/ContentAccAlmacenarDatos";
import ContentAccCrearPerfil from "../contentAccordion/ContentAccCrearPerfil";
import ContentAccDesarrollo from "../contentAccordion/ContentAccDesarrollo";
import ContentAccUsoPerfil from "../contentAccordion/ContentAccUsoPerfil";
import ContentAccUtilizarDatos from "../contentAccordion/ContentAccUtilizarDatos";

interface CookieManageModalProps {
  showManage: boolean;
  onClose: () => void;
}

const CookieManageModal: React.FC<CookieManageModalProps> = ({
  showManage,
  onClose,
}) => {
  if (!showManage) return null;

  const [acceptedCookies, setAcceptedCookies] = useState<string[]>([]);

  useEffect(() => {
    const accepted: string[] = [];
    const allCookies = [
      "acc_desarrollo",
      "acc_almacenar_datos",
      "acc_crear_perfil",
      "acc_uso_perfil",
      "acc_utilizar_datos",
    ];

    allCookies.forEach((id) => {
      const status = localStorage.getItem(id);
      if (status === "accepted") {
        accepted.push(id);
      }
    });

    setAcceptedCookies(accepted);
  }, []);

  return (
    <div
      className="modal d-block"
      tabIndex={-1}
      role="dialog"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <div className="modal-dialog modal-xl" role="document">
        <div
          className="modal-content d-flex flex-column p-8"
          style={{ height: "90vh" }}
        >
          <div className="modal-header border-0">
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
              aria-label="Close"
            ></button>
          </div>

          <div className="modal-body flex-grow-1 overflow-auto">
            <h2>¡Bienvenido a Bureau Veritas Gestión del consentimiento!</h2>
            <p className="fs-6 fw-semibold">
              Nosotros y nuestros socios colocamos cookies, accedemos y usamos
              información no sensible de su dispositivo para mejorar nuestros
              productos y personalizar anuncios y otros contenidos en este sitio
              web. Usted puede aceptar todas o parte de estas operaciones. Para
              obtener más información sobre las cookies, los socios y cómo
              usamos sus datos, para revisar sus opciones o estas operaciones
              para cada socio, visite nuestra {""}
              <span className="text-decoration-underline">
                <Link
                  to="https://personaldataprotection.bureauveritas.com/index.html?privacypolicy=1#/privacypolicy"
                  target="_blank"
                  className="text-black"
                >
                  política de privacidad.
                </Link>
              </span>
            </p>
            <label className="fw-bold mb-4">Usted permite</label>
            <div className="accordion accordion-icon-toggle" id="acc">
              <AccordionItem
                id="acc_desarrollo"
                title="Desarrollo y mejora de los servicios"
                onAccept={() => {}}
                onReject={() => {}}
                showConsentimiento
                showInteresLegitimo
              >
                <ContentAccDesarrollo />
              </AccordionItem>
              <AccordionItem
                id="acc_almacenar_datos"
                title="Almacenar la información en un dispositivo y/o acceder a ella"
                onAccept={() => {}}
                onReject={() => {}}
                showConsentimiento
              >
                <ContentAccAlamcenarDatos />
              </AccordionItem>
              <AccordionItem
                id="acc_crear_perfil"
                title="Crear un perfil para personalizar el contenido"
                onAccept={() => {}}
                onReject={() => {}}
                showConsentimiento
              >
                <ContentAccCrearPerfil />
              </AccordionItem>
              <AccordionItem
                id="acc_uso_perfil"
                title="Uso de perfiles para la selección de contenido personalizado"
                onAccept={() => {}}
                onReject={() => {}}
                showConsentimiento
              >
                <ContentAccUsoPerfil />
              </AccordionItem>
              <AccordionItem
                id="acc_utilizar_datos"
                title="Utilizar datos de localización geográfica precisa"
                onAccept={() => {}}
                onReject={() => {}}
                showConsentimiento
              >
                <ContentAccUtilizarDatos />
              </AccordionItem>
            </div>

            <p className="fs-6 fw-semibold">
              Si das tu consentimiento para los fines anteriores, también
              permites que este sitio web y sus socios operen el procesamiento
              de los siguientes datos:Cotejo y combinación de datos procedentes
              de otras fuentes de información, Garantizar la seguridad, evitar y
              detectar fraudes, y eliminar fallos, Guardar y comunicar las
              preferencias de privacidad, Ofrecer y presentar publicidad y
              contenido, y Vincular diferentes dispositivos
            </p>

            <div className="d-flex justify-content-end my-16">
              <button className="btn btn-outline btn-outline-secondary">
                Ver Nuestros Socios
              </button>
            </div>
          </div>

          <div className="modal-footer border-0 bg-light px-6 py-10">
            <div className="d-flex align-items-center justify-content-between gap-3 w-100">
              <img
                src={toAbsoluteUrl("/media/homologacion/privacy-managment.png")}
                alt="privacy management"
                style={{ maxWidth: "100px" }}
              />
              <button
                type="button"
                className="btn btn-primary px-10"
                style={{ background: "#00049E" }}
                onClick={onClose}
              >
                Guardar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieManageModal;
