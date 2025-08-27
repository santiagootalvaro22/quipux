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


const Card = styled.div`
  
  padding: 1rem;
  border-radius: 10px;


  i {
    margin-right: 0.5rem;
  }
`;

const ContactInfo = () => {
  return (
    <>
    <Section border>
      <Container>
        <h2 style={{ textAlign: "center" }}>CONTACTO</h2>
        <Item>
          <Card style={{ textAlign: "center", margin: "5px",  height: "350px",}}>

            <Card style={{ textAlign: "center", margin: "5px", width: "500px", height: "110px", position: "relative", left: "500px" }}>
              <input type="text" placeholder="Email" style={{ textAlign: "center", border: "0px", height: "80px", width: "450px"  }}/>
            </Card>
            <Card style={{ textAlign: "center", margin: "5px", width: "500px", height: "110px", position: "relative", left: "500px" }}>
              <input type="text" placeholder="Mensaje" style={{ textAlign: "center", border: "0px", height: "80px", width: "450px"  }}/>
            </Card>

            <Card style={{ textAlign: "center", margin: "5px", width: "500px", height: "110px", position: "relative", left: "00px", top: "-240px" }}>
              <h3>Email</h3>
              <h5>otalvarovalenciasantiago@gmail.com</h5>
            </Card>
          <Card style={{ textAlign: "center", margin: "5px", width: "500px", height: "110px", position: "relative", left: "00px", top: "-240px" }}>
  <br/>

              <h3>Teléfono</h3>
              <h5>3054661622</h5>
            </Card>
          </Card>
        </Item>

        <Item>

        </Item>
      </Container>
    </Section>
    </>
  );
};

export default ContactInfo;
