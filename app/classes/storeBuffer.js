class StoreBuffer {
    static counter = 0; // Static counter to track instances
  
    constructor() {
        StoreBuffer.counter += 1; // Increment the counter for each new instance
      this.name = `S${StoreBuffer.counter}`; // Assign a unique name
      this.busy = 0; // Boolean to indicate if the buffer is busy
      this.address = null; // Address for the buffer
      this.Time = 0;
      this.state = 0;
      this.destination = "";
      this.V = "";
      this.Q = "";
      this.op = "";
      this.cycles = 0;
      this.value = "";
    }
  
    setValues({ busy, address , Time, V, Q}) {
      if (busy !== undefined) this.busy = busy;
      if (address !== undefined) this.address = address;
      if (Time !== undefined) this.Time = Time;
      if (state !== undefined) this.state = state;
      if (destination !== undefined) this.destination = destination;
      if (V !== undefined) this.V = V;
      if (Q !== undefined) this.Q = Q;
      if (op !== undefined) this.op = op;
      if (cycles !== undefined) this.cycles = cycles;
      if (value !== undefined) this.value = value;
    }
  
    getValues() {
      return {
        name: this.name, // Include the name in the returned values
        busy: this.busy,
        address: this.address,
        Time: this.Time,
        state: this.state,
        destination: this.destination,
        V: this.V,
        Q: this.Q,
        op: this.op,
        cycles: this.cycles,
        value: this.value,
      };
    }

    static resetCounter() {
      StoreBuffer.counter = 0;
    }
  }
  
  export default StoreBuffer;
  