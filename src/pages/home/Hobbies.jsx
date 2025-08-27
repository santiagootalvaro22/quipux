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

const Hobbies = () => {
  return <>
  <h2 style={{ textAlign: "center" }}>HOBBIES</h2>
    <br />
    <Grid>
      <Card>
        <h2>Videojuegos</h2>
        <h5>Desde niño he tenido una pasión por los videojuegos, me gusta jugar juegos de todo tipo. </h5>
      </Card>
      <Card>
      <h2>Amigos y familia</h2>
      <h5>Me gusta también salir y pasar tiempo con mis amigos y mi familia y hacer muchas cosas.</h5>
      </Card>
      <Card >
      <h2>Deporte</h2>
      <h5>También me gusta mucho jugar fútbol y ajedréz.</h5>
      </Card>
    </Grid>
    </>;
};

export default Hobbies;
