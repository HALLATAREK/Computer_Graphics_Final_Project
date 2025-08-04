class LoadBuffer {
    static counter = 0; // Static counter to track instances
  
    constructor() {
      LoadBuffer.counter += 1; // Increment the counter for each new instance
      this.name = `L${LoadBuffer.counter}`; // Assign a unique name
      this.busy = 0; // Boolean to indicate if the buffer is busy
      this.address = null; // Address for the buffer
      this.Time = 0;
      this.state = 0;
      this.destination = "";
      this.op = "";
      this.cycles = 0;
      this.value = "";
    }
  
    setValues({ busy, address, Time ,state, destination}) {
      if (busy !== undefined) this.busy = busy;
      if (address !== undefined) this.address = address;
      if (Time !== undefined) this.Time = Time;
      if (state !== undefined) this.state = state;
      if (destination !== undefined) this.destination = destination;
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
        op: this.op,
        cycles: this.cycles,
        value: this.value,
      };
    }

    

    static resetCounter() {
      LoadBuffer.counter = 0;
    }
  }
  
  export default LoadBuffer;
  