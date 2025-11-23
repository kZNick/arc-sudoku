import styled from "styled-components";

export const Container = styled.div`
  padding:20px;
  text-align:center;

  p {
    margin:20px 0;
  }
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content:center ;

  .icon{
    font-size: 35px;
    position: absolute;
    top: 30px;
    left: 5%;
    cursor: pointer;
  }
`;
