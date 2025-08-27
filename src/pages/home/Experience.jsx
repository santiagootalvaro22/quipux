import styled from "styled-components";

const Item = styled.div`
  margin-bottom: 2rem;
`;

const Row = styled.div`
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
`;

const Badge = styled.span`
  display: block;
  position: relative;
  left: 450px;
`;

const StyledImg = styled.img`
  width: 250px;
  height: 400px;
  margin: auto;
  border-radius: 5%;
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.05);
  }
`;

const Text = styled.h3`
  width: 140px;
  position: relative;
  top: -350px;
  left: 360px;
`;

const Experience = () => {
  return (
    <>
      <br />
      <br />
      <h2 style={{ textAlign: "center" }}>EXPERIENCIA</h2>
      <br />
      <Badge>
        <h3 style={{ position: "relative", left: "20px" }}>
          Proyectos Académicos
        </h3>
        <br />
        <StyledImg src="/socceragency.png" alt="foto santiago" />
        <Text>
          Proyectos Académicos desarrollados para solucionar problemáticas
          locales y/o escolares
        </Text>
      </Badge>
    </>
  );
};

export default Experience;
