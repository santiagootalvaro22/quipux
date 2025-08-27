import styled from "styled-components";
import Container from "../../components/Container";
import Section from "../../components/Section";

const Item = styled.div`
  margin-bottom: 2rem;
`;

const Badge = styled.span`
  background: #28a745;
  color: white;
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.9rem;
`;

const Row = styled.div`
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
`;

const Education = () => {
  return (
<>
    <Section>
      <Container>
        <h2 style={{ textAlign: "center" }}>EDUCACIÓN</h2>

        <Item>
          <Row>
            <div>
              <h3>Bachiller</h3>
              <Badge>I.E Francisco Antonio Zea</Badge>
            </div>
            <span>2025</span>
          </Row>
          <p>
            Me caractericé por ser un estudiante comprometido y responsable con mis obligaciones. 
          </p>
        </Item>

        <Item>
          <Row>
            <div>
              <h3>Técnica en Desarrollo de software</h3>
              <Badge>I.U Pascual Bravo</Badge>
            </div>
            <span>ene. 2024 - dic. 2025</span>
          </Row>
          <ul>
            <li>Estudiante de la media técnica.</li>
          </ul>
        </Item>
      </Container>
    </Section>
    </>
  );
};

export default Education;