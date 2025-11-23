

export default function zkMock(board) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        proof: "fake-proof-123",
        boardHash: "fake-hash-" + Math.random().toString(36).substring(2),
      });
    }, 500);
  });
}
