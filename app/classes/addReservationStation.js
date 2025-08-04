// reservationStation.js
class AddReservationStation {
  static counter = 0; // Static counter to keep track of instances

  constructor() {
    AddReservationStation.counter += 1; // Increment counter for each instance
    this.name = `A${AddReservationStation.counter}`; // Generate name automatically
    this.busy = 0;
    this.op = "";
    this.Vj = "";
    this.Vk = "";
    this.Qj = "";
    this.Qk = "";
    this.A = "";
    this.Time = 0;
    this.state = 0;
    this.destination = "";
    this.operand1 = "";
    this.operand2 = "";
    //please store values of operand 1 & 2
  }

  setValues({ busy, op, Vj, Vk, Qj, Qk, A, Time ,state, destination}) {
    if (busy !== undefined) this.busy = busy;
    if (op !== undefined) this.op = op;
    if (Vj !== undefined) this.Vj = Vj;
    if (Vk !== undefined) this.Vk = Vk;
    if (Qj !== undefined) this.Qj = Qj;
    if (Qk !== undefined) this.Qk = Qk;
    if (A !== undefined) this.A = A;
    if (Time !== undefined) this.Time = Time;
    if (state !== undefined) this.state = state;
    if (destination !== undefined) this.destination = destination;
    if (operand1 !== undefined) this.operand1 = operand1;
    if (operand2 !== undefined) this.operand2 = operand2;
    //please store values of operand 1 & 2
  }

  getValues() {
    return {
      name: this.name, // Include the name in the returned values
      busy: this.busy,
      op: this.op,
      Vj: this.Vj,
      Vk: this.Vk,
      Qj: this.Qj,
      Qk: this.Qk,
      A: this.A,
      Time: this.Time,
      state: this.state,
      destination: this.destination,
      operand1: this.operand1,
      operand2: this.operand2,
      //please store values of operand 1 & 2
    };
  }
  static resetCounter() {
    AddReservationStation.counter = 0;
  }
}

export default AddReservationStation;
