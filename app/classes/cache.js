class Cache {
    constructor() {
      this.blockNumber = null; // Initially no block number
      this.address = null;     // Initially no address (int)
      this.data = "";          // Initially empty data (string)
    }
  
    // Method to set values for the cache
    setValues({ blockNumber, address, data }) {
      if (blockNumber !== undefined) this.blockNumber = blockNumber;
      if (address !== undefined) this.address = address;
      if (data !== undefined) this.data = data;
    }
  
    // Method to get current values
    getValues() {
      return {
        blockNumber: this.blockNumber,
        address: this.address,
        data: this.data,
      };
    }
  
    // Static method to create an array of cache blocks
    static initializeCache(size) {
      return Array.from({ length: size }, () => new Cache());
    }
  }
  
  export default Cache;
  