import styled from "styled-components";

export const Container = styled.div`
  padding: 40px;
  text-align:center;
  display: flex;
  flex-direction: column;
    align-items: center;
    justify-content: space-around;
    height: 100vh;


  a {
    color: white;
    padding: 10px 20px;
    background:#6a00ff;
    border-radius: 8px;
    margin-top:20px;
    display:inline-block;
  }
  .metamasck{
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 20px;
    background-color: transparent;
    padding: 10px;
    border: 2px solid #6a00ff;
    border-radius: 15px;
    color: white;
    img{
        width: 50px;
    }

  }
`;
