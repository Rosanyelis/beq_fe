import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { toAbsoluteUrl } from "../../../_metronic/helpers";
import CookieAlertContainer from "../../../presentation/components/auth/CookieAlertContainer";
import { Container, Row, Col } from "react-bootstrap";

const AuthLayout = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [nextIndex, setNextIndex] = useState(1);
  const [transitioning, setTransitioning] = useState(false);
  const images = [
    // toAbsoluteUrl("/media/emove/scooter.jpg"),
    // toAbsoluteUrl("/media/emove/login-emove.jpg"),
    // toAbsoluteUrl("/media/beq/fondologin.jpg"),
    toAbsoluteUrl("/media/beq/fondo2.png"),
    toAbsoluteUrl("/media/beq/fondo2.png"),

  ];

  const changeInterval = 500000;

  useEffect(() => {
    const preloadImages = () => {
      images.forEach((src) => {
        const img = new Image();
        img.src = src;
      });
    };

    preloadImages();

    const interval = setInterval(() => {
      const nextIdx = (currentIndex + 1) % images.length;
      setNextIndex(nextIdx);
      setTransitioning(true);

      setTimeout(() => {
        setCurrentIndex(nextIdx);
        setTransitioning(false);
      }, 800);
    }, changeInterval);

    return () => clearInterval(interval);
  }, [currentIndex, images.length]);

  useEffect(() => {
    const root = document.getElementById("root");
    if (root) {
      root.style.height = "100%";
    }
    return () => {
      if (root) {
        root.style.height = "auto";
      }
    };
  }, []);


  return (
    <div className="d-flex flex-column justify-content-end" style={{ minHeight: "100vh" }}>
      <div
        className="background-container"
        style={{
          zIndex: -2,
          backgroundColor: "#000",
          overflow: "hidden",
        }}
      >
        {/* fondos */}
        <div
          style={{
            backgroundImage: `url(${images[nextIndex]})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            zIndex: -1,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundImage: `url(${images[currentIndex]})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: transitioning ? 0 : 1,
            transition: "opacity 0.8s ease-out",
            willChange: "opacity",
          }}
        />
      </div>

      {/* Contenedor responsive con React Bootstrap */}
      <Container
        fluid
        className="d-flex align-items-center justify-content-center justify-content-lg-end"
        style={{ minHeight: "100vh", paddingBottom: "80px" }} // paddingBottom evita solape con cookie bar
      >
        <Row className="w-100 mx-0 justify-content-center justify-content-lg-end">
          <Col
            xs={12}
            sm={10}
            md={8}
            lg={5}
            xl={4}
            className="d-flex justify-content-center justify-content-lg-end"
          >
            <div
              className="login-card d-flex flex-column flex-center rounded-4 p-3 p-md-5"
              style={{
                width: "100%",
                maxWidth: "400px",
                fontSize: "0.875rem", // tamaño base legible
              }}
            >
              <div className="d-flex flex-column align-items-stretch w-100 gap-4">
                <Outlet />
                {/* <CookieAlertContainer /> */}
              </div>

              {/* <div
                className="d-flex flex-wrap justify-content-center px-2 mb-2"
                style={{ fontSize: "0.75rem" }}
              >
                <div className="d-flex fw-semibold text-primary fs-sm gap-3 flex-wrap text-center">
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    <u>Terms</u>
                  </a>
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    <u>Privacy Policy</u>
                  </a>
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    <u>Contact Us</u>
                  </a>
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    <u>Cookies Policy</u>
                  </a>
                </div>
              </div> */}

              <div className="text-center text-primary fs-sm pt-2">
                Copyright © Emove 2025
              </div>
            </div>
          </Col>
        </Row>
      </Container>

    </div>
  );

};

export { AuthLayout };
