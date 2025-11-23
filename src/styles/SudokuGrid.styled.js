import styled from "styled-components";

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(25, 30px);
  grid-template-rows: repeat(25, 30px);
  gap: 0;
`;

export const Cell = styled.input`
  width: 30px;
  height: 30px;
  text-align: center;
  border: 1px solid #aaa;
  font-size: 16px;

  &:focus {
    outline: 2px solid blue;
  }

  /* Bordas fortes para subgrade 5×5 */
  ${({ $r, $c }) => `
    ${$r % 5 === 0 ? "border-top: 2px solid black;" : ""}
    ${$c % 5 === 0 ? "border-left: 2px solid black;" : ""}
  `}
`;
