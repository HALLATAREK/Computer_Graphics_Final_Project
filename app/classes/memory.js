class Memory {
    static counter = 0; // Static counter to track memory addresses
  
    constructor() {
      this.address = Memory.counter; // Assign current counter as address
      Memory.counter += 1; // Increment counter for the next memory instance
      this.data = "00000001"; // Default 8-bit data
    }
  
    // Set values for data
    setValues({ data }) {
      if (data !== undefined && data.length === 8) this.data = data; // Ensure data is 8 bits
    }
  
    // Get values for address and data
    getValues() {
      return {
        address: this.address,
        data: this.data,
      };
    }
  
    // Reset counter for reinitialization
    static resetCounter() {
      Memory.counter = 0;
    }
  }
  
  export default Memory;
  