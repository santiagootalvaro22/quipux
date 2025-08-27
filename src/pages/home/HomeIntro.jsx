import styled from "styled-components";

const Avatar = styled.div`
  width: 150px;
  height: 150px;
  margin: auto;
  border-radius: 50%;

`;

const AboutMe = styled.div`
  text-align: center;
  margin-top: 1rem;
`;

const HomeIntro = () => {
  return (
    <>
    <AboutMe>
      <br />
      <h1>Hola, soy Santiago</h1>
      <Avatar>
        <img src="/avatar.jpeg" alt="foto santiago" style={{ width: "150px", height: "150px", margin: "auto", borderRadius: "40%"}} />
      </Avatar>
      <br />
      <h4>¿Quién soy?</h4>
      <h3 style={{width: "450px", position: "relative", left: "450px"}}>Mi nombre es Santiago Otálvaro Valencia,soy técnico laboral en desarrollo de software, actualmente tengo 17 años, estudio programación desde los 15 años. </h3>
    </AboutMe>
    </>
  );
};

export default HomeIntro;
