
let ioRef = null;
export const attachIO = (io)=> { ioRef = io; };
export const getIO = ()=> ioRef;
