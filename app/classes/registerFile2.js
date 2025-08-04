class RegisterFile2 {
    static counter = -1; // Static counter to track instances
  
    constructor() {
        RegisterFile2.counter += 1; // Increment the counter for each new instance
      this.name = `R${RegisterFile2.counter}`; // Assign a unique name
      this.Qi = "0"; // Boolean to indicate if the buffer is busy
    }
  
    setValues({ Qi }) {
      if (Qi !== undefined) this.Qi = Qi;
    }
  
    getValues() {
      return {
        name: this.name, // Include the name in the returned values
        Qi: this.Qi,
      };
    }

    static resetCounter() {
      RegisterFile2.counter = -1;
    }
  }
  
  export default RegisterFile2;
  