import styled from "styled-components";
import Container from "../../components/Container";
import Section from "../../components/Section";

const Grid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
`;

const Card = styled.div`
  flex: 1;
  padding: 1rem;
  border-radius: 10px;
  background: #28a745;
  margin: 0px 75px;
  width: 250px;
`;

const Skills = () => {
  return (
    <>
    <h2 style={{ textAlign: "center" }}>HABILIDADES</h2>
    <br />
    <Grid>
      <Card>
        <h2>Frontend</h2>
        <h5>HTML, CSS, JavaScript</h5>
      </Card>
      <Card>
      <h2>Backend</h2>
      <h5>PHP, MySQL</h5>
      </Card>
      <Card >
      <h2>Habilidades Blandas</h2>
      <h5>Trabajo en equipo, Liderazgo, Adaptabilidad, Amabilidad</h5>
      </Card>
    </Grid>
    </>
  );
};

export default Skills;