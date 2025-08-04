"use client"
import React from 'react'
import { useEffect, useState } from 'react'
import AddReservationStation from "./classes/addReservationStation.js"
import MultReservationStation from './classes/multReservationStation.js'
import LoadBuffer from "./classes/loadBuffer.js"
import StoreBuffer from './classes/storeBuffer.js'
import RegisterFile from './classes/registerFile.js'
import RegisterFile2 from './classes/registerFile2.js'
import Memory from './classes/memory.js'
import Cache from './classes/cache.js'


function page() {
  const [instructionQueue, setInstructionQueue] = useState([])
  const [instructions, setInstructions] = useState([])
  const [registerFile, setRegisterFile] = useState([])
  const [intregisterFile, setIntRegisterFile] = useState([])
  //please add INTregisterfile and control f  registerFile setRegisterFile
  const [loadBufferFP, setLoadBufferFP] = useState([])
  const [storeBufferFP, setStoreBufferFP] = useState([])
  const [reservationAddFP, setReservationAddFP] = useState([])
  const [reservationMultFP, setReservationMultFP] = useState([])
  const [reservationAddInt, setReservationAddInt] = useState([])


  //inputs
  const [tempCache, setTempCache] = useState([])
  const [cache, setCache] = useState([])
  const [memory, setMemory] = useState([])
  const [memorySize, setMemorySize] = useState(1024); 
  const [cacheSize, setCacheSize] = useState(256); 
  const [blockSize, setBlockSize] = useState(64);  
  const [cacheHitLatency, setCacheHitLatency] = useState(1)
  const [cachePenalty, setCachePenalty] = useState(5)
  const [bus, setbus] = useState(false);

  //buffer and reservation sizes
  const [loadBufferFPSize, setLoadBufferFPSize] = useState(1)
  const [storeBufferFPSize, setStoreBufferFPSize] = useState(1)
  const [reservationAddFPSize, setReservationAddFPSize] = useState(1)
  const [reservationMultFPSize, setReservationMultFPSize] = useState(1)
  const [reservationAddIntSize, setReservationAddIntSize] = useState(1)

  const [addFPlatency, setAddFPlatency] = useState(1);
  const [subFPlatency, setSubFP] = useState(1);
  const [multFPlatency, setMultFP] = useState(1);
  const [divFPlatency, setDivFP] = useState(1);
  const [loadFPlatency, setLoadFP] = useState(1);
  const [storeFPlatency, setStoreFP] = useState(1);

  // Integer latency states
  const [addINTlatency, setAddINTlatency] = useState(1);
  const [subINTlatency, setSubINTlatency] = useState(1);

  const handleChange = (setter, stationName) => (event) => {
    const value = parseInt(event.target.value, 10); // Convert input value to integer
    setter(isNaN(value) ? 0 : value); // Set to 0 if NaN (e.g., empty input)
  };
  // useEffect(() => {
  //   setReservationAddFP(old => old.map((station) => {
  //     station.setValues({ Time: addFPlatency});
  //     return station;
  //   }))
  // }, [addFPlatency]);

  
  const handleMemoryChange = (setter) => (e) => {
    setter(parseInt(e.target.value) || 0); // Ensure numeric values
  };

  useEffect(() => {
    setMemory((old) => {
      Memory.resetCounter(); // Reset the counter for addresses
      let array = [];
      for (let i = 0; i < memorySize; i++) {
        array.push(new Memory()); // Create new Memory instances
      }
      return array;
    });
  }, [memorySize]);

  const handleCacheSizeChange = (e) => {
    setCacheSize(parseInt(e.target.value) || 0);
  };

  // Handle block size change
  const handleBlockSizeChange = (e) => {
    setBlockSize(parseInt(e.target.value) || 0);
  };


  const initializeCache = () => {
    const numberOfBlocks = Math.floor(cacheSize / blockSize);
    const newCache = [];

    // Assign blockNumbers based on the blockSize
    for (let i = 0; i < cacheSize; i++) {
      const blockNumber = Math.floor(i / blockSize); // Calculate block number for each entry
      newCache.push(new Cache());
      newCache[i].setValues({
        blockNumber: blockNumber,
        address: null, // Initially empty
        data: "",      // Initially empty
      });
    }
    setTempCache(newCache)
    setCache(newCache);
  };

  //fp operations
  useEffect(() => {
    setLoadBufferFP(old => {
      LoadBuffer.resetCounter();
      let array = [];
      for(let i = 0; i<loadBufferFPSize; i++){
        array.push(new LoadBuffer())
      }
      return array;
    })
  }, [loadBufferFPSize]);

  useEffect(() => {
    // Create instances of RegisterFile for F0 to F10
    const registers = Array.from({ length: 11 }, () => new RegisterFile());
    setRegisterFile(registers);
  }, []);

  useEffect(() => {
    // Create instances of RegisterFile for F0 to F10
    const registers = Array.from({ length: 11 }, () => new RegisterFile2());
    setIntRegisterFile(registers);
  }, []);

  useEffect(() => {
    setStoreBufferFP(old => {
      StoreBuffer.resetCounter();
      let array = [];
      for(let i = 0; i<storeBufferFPSize; i++){
        array.push(new StoreBuffer())
      }
      return array;
    })
  }, [storeBufferFPSize]);

  useEffect(() => {
    setReservationAddFP(old => {
      AddReservationStation.resetCounter();
      let array = [];
      //console.log(reservationAddFPSize)
      for(let i = 0; i<reservationAddFPSize; i++){
        array.push(new AddReservationStation())
        //console.log(array)
      }
      return array;
    })
  }, [reservationAddFPSize]);

  useEffect(() => {
    setReservationMultFP(old => {
      console.log("hello")
      MultReservationStation.resetCounter();
      let array = [];
      for(let i = 0; i<reservationMultFPSize; i++){
        array.push(new MultReservationStation())
      }
      console.log(array)
      return array;
    })
  }, [reservationMultFPSize]);

  //int operations


  useEffect(() => {
    setReservationAddInt(old => {
      AddReservationStation.resetCounter();
      let array = [];
      for(let i = 0; i<reservationAddIntSize; i++){
        array.push(new AddReservationStation())
      }
      return array;
    })
  }, [reservationAddIntSize]);

  useEffect(() => {
    // Reset the counter to ensure register names are unique
    RegisterFile.resetCounter();

    // Create an array of RegisterFile instances
    let array = [];
    for (let i = 0; i < 11; i++) {
      array.push(new RegisterFile());
    }
    setRegisterFile(array); // Set the state with the new array of registers
  }, []);

  useEffect(() => {
    // Reset the counter to ensure register names are unique
    RegisterFile2.resetCounter();

    // Create an array of RegisterFile instances
    let array = [];
    for (let i = 0; i < 11; i++) {
      array.push(new RegisterFile2());
    }
    setIntRegisterFile(array); // Set the state with the new array of registers
  }, []);


  // Handle input changes for dropdown
  const handleInputChange = (e, setter) => {
    setter(Number(e.target.value));
  }

  const [operator, setOperator] = useState("ADD.D");
  const [destoperand, setDestoperand] = useState("F0");
  const [operand1, setOperand1] = useState("F0");
  const [operand2, setOperand2] = useState("F0");
  const [immediate, setImmediate] = useState(0);

  // Options for dropdowns
  const registers = Array.from({ length: 11 }, (_, i) => `F${i}`);
  const operators = ["ADD.D", "SUB.D", "MULT.D", "DIV.D", "L.D","L.S","LD","LW", "S.D","S.S","SD","SW","ADD.S","SUB.S","MULT.S","DIV.S","ADDI","SUBI","BNE","BEQ",];//please add the single ops
  const intregisters = Array.from({ length: 11 }, (_, i) => `R${i}`);

  // Effect to reset operands based on the operator
  useEffect(() => {
    if (operator === "L.D" || operator === "S.D" || operator === "LD" || operator === "SD"  || operator === "L.S" || operator === "S.S"  || operator === "LW" || operator === "SW") {
      setImmediate(0);
      setDestoperand("F0");
      setOperand1(immediate);
      setOperand2("");
    } 
    else if (operator === "ADDI" || operator === "SUBI"){
      setOperand1("R0");
      setDestoperand("R0");
      setOperand2("");
      setImmediate(0);
    }
    else if (operator === "BNE" || operator === "BEQ"){
      setOperand1("R0");
      setOperand2("R0");
      setImmediate(0);
      setDestoperand(immediate);
    }
    else {
      setImmediate(0);
      setDestoperand("F0");
      setOperand1("F0");
      setOperand2("F0");
    }
    
  }, [operator]);

  const [instructionCounter, setInstructionCounter] = useState(1);

  const addInstruction = () => {//please add the single ops
    const latencyMap = {
      "ADD.D": addFPlatency,
      "SUB.D": subFPlatency,
      "MUL.D": multFPlatency,
      "DIV.D": divFPlatency,
      "L.D": loadFPlatency,
      "L.S": loadFPlatency,
      "LD": loadFPlatency,
      "LW": loadFPlatency,
      "S.D": storeFPlatency,
      "S.S": storeFPlatency,
      "SD": storeFPlatency,
      "SW": storeFPlatency,
      "ADDI": addINTlatency,
      "SUBI":subINTlatency,
      "ADD.S":addFPlatency,
      "SUB.S":subFPlatency,
      "MULT.S":multFPlatency,
      "DIV.S":divFPlatency,
    };
  
    const newInstruction = {
      id: instructionCounter,
      destoperand: operator === "BEQ" || operator === "BNE" ? immediate:destoperand,
      operator: operator,
      operand1,
      operand2: operator === "L.D" || operator === "S.D" || operator === "L.S" || operator === "S.S"  || operator === "LD" || operator === "SD"  || operator === "LW" || operator === "SW"|| operator === "ADDI" || operator === "SUBI"? immediate : operand2,
      latency: latencyMap[operator] || 1, // Default latency if operator is not in map
      state: 0,
      loop: loop,
      loopaddress: loopAddress
    };

    if (operator === "BNE" || operator === "BEQ") {
      if (immediate === loopAddress) {
        setLoop(false);
        setLoopAddress(null);
      }
    }
  
    setInstructionQueue((prevQueue) => [...prevQueue, newInstruction]);
    setInstructions((prevQueue) => [...prevQueue, newInstruction]);
    setInstructionCounter(instructionCounter + 1);
  };
  

  const removeInstruction = (index) => {
    setInstructionQueue((prevQueue) =>
      prevQueue.filter((_, i) => i !== index)
    );
    setInstructions((prevQueue) =>
      prevQueue.filter((_, i) => i !== index)
    );
  };

  useEffect(() => {
    setInstructionQueue((prevQueue) =>
      prevQueue.map((instruction) => ({
        ...instruction,
        latency:
          instruction.operator === "ADD.D" || instruction.operator ===  "ADD.S"  //please or single 
            ? addFPlatency
            : instruction.operator === "SUB.D" || instruction.operator ===  "SUB.S"  //please or single 
            ? subFPlatency
            : instruction.operator === "MULT.D" || instruction.operator ===  "MULT.S"  //please or single 
            ? multFPlatency
            : instruction.operator === "DIV.D" || instruction.operator ===  "DIV.S" //please or single 
            ? divFPlatency
            : instruction.operator === "L.D" || instruction.operator === "L.S" || instruction.operator === "LD" || instruction.operator === "LW"
            ? loadFPlatency
            : instruction.operator === "S.D" || instruction.operator === "S.S" || instruction.operator === "SD"|| instruction.operator === "SW"
            ? storeFPlatency
            : instruction.operator==="ADDI"
            ? addINTlatency
            : instruction.operator==="SUBI"
            ? subINTlatency
            : instruction.latency,
      }))
    );
    setInstructions((prevQueue) =>
      prevQueue.map((instruction) => ({
        ...instruction,
        latency:
          instruction.operator === "ADD.D" || instruction.operator === "ADD.S"   //please or single 
            ? addFPlatency
            : instruction.operator === "SUB.D" || instruction.operator === "SUB.S" //please or single 
            ? subFPlatency
            : instruction.operator === "MULT.D" || instruction.operator ===  "MULT.S" //please or single 
            ? multFPlatency
            : instruction.operator === "DIV.D" || instruction.operator ===  "DIV.S" //please or single 
            ? divFPlatency
            : instruction.operator === "L.D" || instruction.operator === "L.S" || instruction.operator === "LD" || instruction.operator === "LW"
            ? loadFPlatency
            : instruction.operator === "S.D" || instruction.operator === "S.S" || instruction.operator === "SD"|| instruction.operator === "SW"
            ? storeFPlatency
            : instruction.operator==="ADDI"
            ? addINTlatency
            : instruction.operator==="SUBI"
            ? subINTlatency
            : instruction.latency,
      }))
    );
  }, [
    addFPlatency,
    subFPlatency,
    multFPlatency,
    divFPlatency,
    loadFPlatency,
    storeFPlatency,
    addINTlatency,
    subINTlatency,
  ]);
  

  const [inputQi, setInputQi] = useState(Array(registerFile.length).fill('0'));

  const handleQiChange = (index, event) => {
    const newInputQi = [...inputQi]
    newInputQi[index] = event.target.value;
    setInputQi(newInputQi);
  };

  const handleLoad = () => {
    const newRegisterFile = registerFile.map((register, index) => ({
      ...register,
      Qi: inputQi[index] || "0" // Update Qi with the corresponding input value
    }));
    setRegisterFile(newRegisterFile);
  };

  const [inputQiINT, setInputQiINT] = useState(Array(intregisterFile.length).fill('0'));

  const handleQiChangeINT = (index, event) => {
    const newInputQi = [...inputQiINT]
    newInputQi[index] = event.target.value;
    setInputQiINT(newInputQi);
  };

  const handleLoadINT = () => {
    const newRegisterFile = intregisterFile.map((register, index) => ({
      ...register,
      Qi: inputQiINT[index] // Update Qi with the corresponding input value
    }));
    setIntRegisterFile(newRegisterFile);
  };
  const [loop, setLoop] = React.useState(false); // To track loop status
  const [loopAddress, setLoopAddress] = React.useState(null); // To store the loop instruction address


  const [clkCycle, setClkCycle] = useState(0);
  const [isStarted, setIsStarted] = useState(false);

 

  ////---------------the logic----------////
  const handleStartNext = () => {
      let started = false;
      if (!isStarted && instructionQueue.length > 0) {
        started = true;
        setIsStarted(true); 
        setClkCycle(1);
      } else {
        setClkCycle(clkCycle + 1);
      }
      
      // Now, process the instruction when started
      if (isStarted || started) {
        //-----------write back-------------/
        const updatedRegisterFile = [...registerFile];
        const updatedIntRegisterFile = [...intregisterFile];
        const updatedReservationAddFP = [...reservationAddFP];//add
        const updatedReservationMultFP = [...reservationMultFP];//mult
        const updatedLoadBufferFP = [...loadBufferFP];//load
        const updatedStoreBufferFP = [...storeBufferFP];//store

        function checkDependencies(name) {
          let counter = 0
          updatedReservationAddFP.forEach((station, index) => {
            if (station.Qj === name || station.Qj === name) {
              counter+=1;
          }})
          return counter;
        }

        let handleWB = [];

        //please write back int add and sub copy paste w change
        for (let i = 0; i<updatedReservationAddFP.length ; i++){
          if (updatedReservationAddFP[i].state == 3){
            handleWB.push({name: updatedReservationAddFP[i].name, count: checkDependencies(updatedReservationAddFP[i].name)})
          }
        }
        for (let i = 0; i<updatedReservationMultFP.length ; i++){
          if (updatedReservationMultFP[i].state == 3){
            handleWB.push({name: updatedReservationMultFP[i].name, count: checkDependencies(updatedReservationMultFP[i].name)})
          }
        }  
        for (let i = 0; i<updatedLoadBufferFP.length ; i++){
          if (updatedLoadBufferFP[i].state == 3){
            handleWB.push({name: updatedLoadBufferFP[i].name, count: checkDependencies(updatedLoadBufferFP[i].name)})
          }
        }  
        for (let i = 0; i<updatedStoreBufferFP.length ; i++){
          if (updatedStoreBufferFP[i].state == 3){
            handleWB.push({name: updatedStoreBufferFP[i].name, count: checkDependencies(updatedStoreBufferFP[i].name)})
          }
        }
        
        let max = -1
        let chosen = ""
        for (let i = 0; i<handleWB.length; i++){
          if (handleWB[i].count > max){
            chosen = handleWB[i].name
            max = handleWB[i].count
          }
        }
        console.log("handleWB")
        console.log(handleWB)
        console.log("chosen")
        console.log(chosen)
        console.log("max")
        console.log(max)

        let d;
        for (let i = 0; i<reservationAddFP.length ; i++){
          if ((reservationAddFP[i].state == 3 && handleWB.length <=1) ||
            (reservationAddFP[i].state == 3 && chosen == reservationAddFP[i].name)
          ){
            //please calculate 
            //check add or sub then ....
            //check single ot double 8 / 16
            const insfetch = reservationAddFP[i];
            if(insfetch.op==="ADD.D" || insfetch.op==="ADD.S") {
            d = Number(insfetch.Vj) + Number(insfetch.Vk)
            const index = updatedRegisterFile.findIndex((register) => register.name === reservationAddFP[i].destination && register.Qi === reservationAddFP[i].name);
            updatedRegisterFile[index] = {
              ...updatedRegisterFile[index],
               Qi: d.toString()//please add the values
            }
            updatedReservationAddFP[i] = {
              ...updatedReservationAddFP[i],  // Keep the previous properties
              busy: 0,
              op: "",
              Vj: "",
              Vk: "",
              Qj: "",
              Qk: "",
              A: "",
              Time: 0,
              state: 0,
              destination: "",
              operand1: "",
              operand2: "",
            };
          }
          else if(insfetch.op==="SUB.D" || insfetch.op==="SUB.S") {
            d = Number(insfetch.Vj) - Number(insfetch.Vk)
            const index = updatedRegisterFile.findIndex((register) => register.name === reservationAddFP[i].destination  && register.Qi === reservationAddFP[i].name);
            updatedRegisterFile[index] = {
              ...updatedRegisterFile[index],
               Qi: d.toString()//please add the values
            }
            updatedReservationAddFP[i] = {
              ...updatedReservationAddFP[i],  // Keep the previous properties
              busy: 0,
              op: "",
              Vj: "",
              Vk: "",
              Qj: "",
              Qk: "",
              A: "",
              Time: 0,
              state: 0,
              destination: "",
              operand1: "",
              operand2: "",
            };
          }
       
        else if (reservationAddFP[i].op === "ADDI"){
          //please calculate 
          //check add or sub then ....
          //check single ot double 8 / 16
          d = Number(insfetch.Vj) + Number(insfetch.Vk)
          const index = updatedIntRegisterFile.findIndex((register) => register.name === reservationAddFP[i].destination  && register.Qi === reservationAddFP[i].name);
          updatedIntRegisterFile[index] = {
            ...updatedIntRegisterFile[index],
            Qi: d.toString()//please add the values
          }
          updatedReservationAddFP[i] = {
            ...updatedReservationAddFP[i],  // Keep the previous properties
            busy: 0,
            op: "",
            Vj: "",
            Vk: "",
            Qj: "",
            Qk: "",
            A: "",
            Time: 0,
            state: 0,
            destination: "",
            operand1: "",
            operand2: "",
          };
        }
        else if (reservationAddFP[i].op === "SUBI"){
          //please calculate 
          //check add or sub then ....
          //check single ot double 8 / 16
          d = Number(insfetch.Vj) - Number(insfetch.Vk)
          const index = updatedIntRegisterFile.findIndex((register) => register.name === reservationAddFP[i].destination  && register.Qi === reservationAddFP[i].name);
          updatedIntRegisterFile[index] = {
            ...updatedIntRegisterFile[index],
            Qi: d.toString()//please add the values
          }
          updatedReservationAddFP[i] = {
            ...updatedReservationAddFP[i],  // Keep the previous properties
            busy: 0,
            op: "",
            Vj: "",
            Vk: "",
            Qj: "",
            Qk: "",
            A: "",
            Time: 0,
            state: 0,
            destination: "",
            operand1: "",
            operand2: "",
          };
        }
        //addres
        updatedReservationAddFP.forEach((station, index) => {
          if (station.Qj === reservationAddFP[i].name) {
            updatedReservationAddFP[index] = {
              ...station,
              Qj: "", 
              Vj: d.toString(), 
            };
          }
          if (station.Qk === reservationAddFP[i].name) {
            updatedReservationAddFP[index] = {
              ...station, 
              Qk: "", 
              Vk: d.toString(), 
            };
          }
        });
        //multres
        updatedReservationMultFP.forEach((station, index) => {
          if (station.Qj === reservationAddFP[i].name) {
            updatedReservationMultFP[index] = {
              ...station,
              Qj: "", 
              Vj: d.toString(),
            };
          }
          if (station.Qk === reservationAddFP[i].name) {
            updatedReservationMultFP[index] = {
              ...station, 
              Qk: "", 
                  Vk: d.toString(), 
            };
          }
        });
        //storebuffer
        updatedStoreBufferFP.forEach((station, index) => {
          if (station.Q === reservationAddFP[i].name) {
            updatedStoreBufferFP[index] = {
              ...station,
              Q: "", 
              V: d.toString(), 
            };
          }
        });
        
      }
    }

       
        // for (let i = 0; i<reservationAddFP.length ; i++){
        //   if (reservationAddFP[i].state == 3){
        //     //please calculate 
        //     //check add or sub then ....
        //     //check single ot double 8 / 16
        //     const index = updatedIntRegisterFile.findIndex((register) => register.name === reservationAddFP[i].destination  && register.Qi === reservationMultFP[i].name);
        //     updatedIntRegisterFile[index] = {
        //       ...updatedIntRegisterFile[index],
        //        Qi: "1"//please add the values
        //     }
        //     updatedReservationAddFP[i] = {
        //       ...updatedReservationAddFP[i],  // Keep the previous properties
        //       busy: 0,
        //       op: "",
        //       Vj: "",
        //       Vk: "",
        //       Qj: "",
        //       Qk: "",
        //       A: "",
        //       Time: 0,
        //       state: 0,
        //       destination: "",
        //       operand1: "",
        //       operand2: "",
        //     };
        //   }
        // }
        for (let i = 0; i<reservationMultFP.length ; i++){
          if ((reservationMultFP[i].state == 3  && handleWB.length <=1) ||
            (reservationMultFP[i].state == 3 && chosen == reservationMultFP[i].name)){
            //please calculate 
            //check mult or div then ....
            //check single ot double 8 / 16
            const insfetch = reservationMultFP[i];
            let d;
            if(insfetch.op==="MULT.D" || insfetch.op==="MULT.S") {
              d = Number(insfetch.Vj) * Number(insfetch.Vk)
              const index = updatedRegisterFile.findIndex((register) => register.name === reservationMultFP[i].destination  && register.Qi === reservationMultFP[i].name);
            updatedRegisterFile[index] = {
              ...updatedRegisterFile[index],
               Qi: d.toString() //please add the values
            }
            updatedReservationMultFP[i] = {
              ...updatedReservationMultFP[i],  // Keep the previous properties
              busy: 0,
              op: "",
              Vj: "",
              Vk: "",
              Qj: "",
              Qk: "",
              A: "",
              Time: 0,
              state: 0,
              destination: "",
              operand1: "",
              operand2: "",
            };
          }
          else if(insfetch.op==="DIV.D" || insfetch.op==="DIV.S") {
            d = Number(insfetch.Vj) / Number(insfetch.Vk)
            const index = updatedRegisterFile.findIndex((register) => register.name === reservationMultFP[i].destination  && register.Qi === reservationMultFP[i].name);
            updatedRegisterFile[index] = {
              ...updatedRegisterFile[index],
               Qi: d.toString() //please add the values
            }
            updatedReservationMultFP[i] = {
              ...updatedReservationMultFP[i],  // Keep the previous properties
              busy: 0,
              op: "",
              Vj: "",
              Vk: "",
              Qj: "",
              Qk: "",
              A: "",
              Time: 0,
              state: 0,
              destination: "",
              operand1: "",
              operand2: "",
            };
          }
          //addres
          updatedReservationAddFP.forEach((station, index) => {
            if (station.Qj === reservationMultFP[i].name) {
              updatedReservationAddFP[index] = {
                ...station,
                Qj: "", 
                  Vj: d.toString(), 
              };
            }
            if (station.Qk === reservationMultFP[i].name) {
              updatedReservationAddFP[index] = {
                ...station, 
                Qk: "", 
                  Vk: d.toString(), 
              };
            }
          });
          //multres
          updatedReservationMultFP.forEach((station, index) => {
            if (station.Qj === reservationMultFP[i].name) {
              updatedReservationMultFP[index] = {
                ...station,
                Qj: "", 
                  Vj: d.toString(), 
              };
            }
            if (station.Qk === reservationMultFP[i].name) {
              updatedReservationMultFP[index] = {
                ...station, 
                Qk: "", 
                  Vk: d.toString(), 
              };
            }
          });
          //storebuffer
          updatedStoreBufferFP.forEach((station, index) => {
            if (station.Q === reservationMultFP[i].name) {
              updatedStoreBufferFP[index] = {
                ...station,
                Q: "", 
                V: d.toString(), 
              };
            }
          });
        }
      }

        for (let i = 0; i<loadBufferFP.length ; i++){
          if ((loadBufferFP[i].state == 3 && handleWB.length <=1) ||
            (loadBufferFP[i].state == 3 && chosen == loadBufferFP[i].name)
          ){
            const index = updatedRegisterFile.findIndex((register) => register.name === updatedLoadBufferFP[i].destination  && register.Qi === updatedLoadBufferFP[i].name);
            updatedRegisterFile[index] = {
              ...updatedRegisterFile[index],//change this
               Qi: loadBufferFP[i].value
            }
            updatedLoadBufferFP[i] = {
              ...updatedLoadBufferFP[i],  // Keep the previous properties
              busy: 0,
              address: null,
              Time: 0,
              state: 0,
              destination: "",
            };

            //addres
          updatedReservationAddFP.forEach((station, index) => {
            if (station.Qj === loadBufferFP[i].name) {
              updatedReservationAddFP[index] = {
                ...station,
                Qj: "", 
                  Vj: loadBufferFP[i].value, 
              };
            }
            if (station.Qk === loadBufferFP[i].name) {
              updatedReservationAddFP[index] = {
                ...station, 
                Qk: "", 
                  Vk: loadBufferFP[i].value, 
              };
            }
          });
          //multres
          updatedReservationMultFP.forEach((station, index) => {
            if (station.Qj === loadBufferFP[i].name) {
              updatedReservationMultFP[index] = {
                ...station,
                Qj: "", 
                  Vj: loadBufferFP[i].value, 
              };
            }
            if (station.Qk === loadBufferFP[i].name) {
              updatedReservationMultFP[index] = {
                ...station, 
                Qk: "", 
                  Vk: loadBufferFP[i].value, 
              };
            }
          });
          //storebuffer
          updatedStoreBufferFP.forEach((station, index) => {
            if (station.Q === loadBufferFP[i].name) {
              updatedStoreBufferFP[index] = {
                ...station,
                Q: "", 
                V: loadBufferFP[i].value, 
              };
            }
          });
          }
        }

        
        for (let i = 0; i<updatedStoreBufferFP.length ; i++){
          if (updatedStoreBufferFP[i].state == 3){
            // const index = updatedRegisterFile.findIndex((register) => register.name === updatedStoreBufferFP[i].destination  && register.Qi === updatedStoreBufferFP[i].name);
            // updatedRegisterFile[index] = {
            //   ...updatedRegisterFile[index],//change this 
            //    Qi: "4"
            // }
            if (updatedStoreBufferFP[i].op == "S.S" || updatedStoreBufferFP[i].op == "SW"){
              const instructionFetch = updatedStoreBufferFP[i];
              const address = instructionFetch.address;
              const dataToWrite = instructionFetch.V;

              // Convert the decimal to a 32-bit binary string
              const num = parseInt(dataToWrite, 10);
              const binaryData = num.toString(2).padStart(32, "0");


              // Split binaryData into 8-bit chunks
              const chunks = [];
              for (let i = 0; i < 32; i += 8) {
                chunks.push(binaryData.slice(i, i + 8));
              }

              // Calculate the block number
              const blockNumber1 = cacheSize / blockSize;
              const blockNumber = address % blockNumber1;

              // Update cache
              setCache((prevCache) => {
                return prevCache.map((cacheItem) => {
                  const offset = cacheItem.address - address;
                  if (
                    cacheItem.blockNumber === blockNumber &&
                    offset >= 0 &&
                    offset < chunks.length
                  ) {
                    return {
                      ...cacheItem,
                      data: chunks[offset], // Assign the respective 8 bits
                    };
                  }
                  return { ...cacheItem };
                });
              });

              // Update memory
              setMemory((prevMemory) => {
                return prevMemory.map((memoryItem) => {
                  const offset = memoryItem.address - address;
                  if (offset >= 0 && offset < chunks.length) {
                    return {
                      ...memoryItem,
                      data: chunks[offset], // Assign the respective 8 bits
                    };
                  }
                  return { ...memoryItem }; // Return other memory items unchanged
                });
              });

            }
            else{
              const instructionFetch = updatedStoreBufferFP[i];
              const address = instructionFetch.address;
              const dataToWrite = instructionFetch.V;

              // Convert the decimal to a 64-bit binary string
              const num = parseInt(dataToWrite, 10);
              const binaryData = num.toString(2).padStart(64, "0");

              // Split binaryData into 8-bit chunks
              const chunks = [];
              for (let i = 0; i < 64; i += 8) {
                chunks.push(binaryData.slice(i, i + 8));
              }

              // Calculate the block number
              const blockNumber1 = cacheSize / blockSize;
              const blockNumber = address % blockNumber1;

              // Update cache
              setCache((prevCache) => {
                return prevCache.map((cacheItem) => {
                  const offset = cacheItem.address - address;
                  if (
                    cacheItem.blockNumber === blockNumber &&
                    offset >= 0 &&
                    offset < chunks.length
                  ) {
                    return {
                      ...cacheItem,
                      data: chunks[offset], // Assign the respective 8 bits
                    };
                  }
                  return { ...cacheItem };
                });
              });

              // Update memory
              setMemory((prevMemory) => {
                return prevMemory.map((memoryItem) => {
                  const offset = memoryItem.address - address;
                  if (offset >= 0 && offset < chunks.length) {
                    return {
                      ...memoryItem,
                      data: chunks[offset], // Assign the respective 8 bits
                    };
                  }
                  return { ...memoryItem }; // Return other memory items unchanged
                });
              });

            }
            // const instructionFetch = updatedStoreBufferFP[i];
            // const address = instructionFetch.address;
            // const dataToWrite = instructionFetch.V;
        
            // // Calculate the block number
            // const blockNumber1 = cacheSize / blockSize
            // const blockNumber = address % blockNumber1;
        
            // // Update cache
            // setCache((prevCache) => {
            //   return prevCache.map((cacheItem) => {
            //     if (cacheItem.blockNumber === blockNumber && cacheItem.address === address) {
            //       return {
            //         ...cacheItem,
            //         data: dataToWrite, // Update the data
            //       };
            //     }
            //     return { ...cacheItem };
            //   });
            // });
        
            // // Update memory
            // setMemory((prevMemory) => {
            //   return prevMemory.map((memoryItem) => {
            //     if (memoryItem.address === address) {
            //       return {
            //         ...memoryItem,
            //         data: dataToWrite, // Update the memory data
            //       };
            //     }
            //     return { ...memoryItem }; // Return other memory items unchanged
            //   });
            // });
            
        

            // updatedStoreBufferFP[i] = {
            //   ...updatedStoreBufferFP[i],  // Keep the previous properties
            //   busy: 0,
            //   address: null,
            //   V: "",
            //   Q: "",
            //   Time: 0,
            //   state: 0,
            //   destination: "",
            // };

            // updatedReservationAddFP.forEach((station, index) => {
            //   if (station.Qj === storeBufferFP[i].name) {
            //     updatedReservationAddFP[index] = {
            //       ...station,
            //       Qj: "", 
            //       Vj: d.toString(), 
            //     };
            //   }
            //   if (station.Qk === storeBufferFP[i].name) {
            //     updatedReservationAddFP[index] = {
            //       ...station, 
            //       Qk: "", 
            //       Vk: d.toString(), 
            //     };
            //   }
            // });
            // //multres
            // updatedReservationMultFP.forEach((station, index) => {
            //   if (station.Qj === storeBufferFP[i].name) {
            //     updatedReservationMultFP[index] = {
            //       ...station,
            //       Qj: "", 
            //       Vj: d.toString(), 
            //     };
            //   }
            //   if (station.Qk === storeBufferFP[i].name) {
            //     updatedReservationMultFP[index] = {
            //       ...station, 
            //       Qk: "", 
            //       Vk: d.toString(), 
            //     };
            //   }
            // });
            // //loadbuffer
            // updatedLoadBufferFP.forEach((station, index) => {
            //   if (station.Qj === storeBufferFP[i].name) {
            //     updatedLoadBufferFP[index] = {
            //       ...station,
            //       Qj: "", 
            //       Vj: d.toString(), 
            //     };
            //   }
            //   if (station.Qk === storeBufferFP[i].name) {
            //     updatedLoadBufferFP[index] = {
            //       ...station, 
            //       Qk: "", 
            //       Vk: d.toString(), 
            //     };
            //   }
            // });
            // //storebuffer
            // updatedStoreBufferFP.forEach((station, index) => {
            //   if (station.Qj === storeBufferFP[i].name) {
            //     updatedStoreBufferFP[index] = {
            //       ...station,
            //       Qj: "", 
            //       Vj: d.toString(), 
            //     };
            //   }
            //   if (station.Qk === storeBufferFP[i].name) {
            //     updatedStoreBufferFP[index] = {
            //       ...station, 
            //       Qk: "", 
            //       Vk: d.toString(), 
            //     };
            //   }
            // });
          }
        }

        //--------execution-------------// 
        //please add the INTreservation  UPDATED copy paste
        for (let i = 0; i<updatedReservationAddFP.length ; i++){//add
          if (updatedReservationAddFP[i].state == 2){
            updatedReservationAddFP[i].Time = updatedReservationAddFP[i].Time - 1;
            if (updatedReservationAddFP[i].Time === 0){
              updatedReservationAddFP[i].state = 3;
            }
          }
        }
        for (let i = 0; i<updatedReservationMultFP.length ; i++){//mult
          if (updatedReservationMultFP[i].state == 2){
            updatedReservationMultFP[i].Time = updatedReservationMultFP[i].Time - 1;
            if (updatedReservationMultFP[i].Time === 0){
              updatedReservationMultFP[i].state = 3;
            }
          }
        }

        for (let i = 0; i<updatedLoadBufferFP.length ; i++){//load
          if (updatedLoadBufferFP[i].state == 2){
            updatedLoadBufferFP[i].Time = updatedLoadBufferFP[i].Time - 1;
            if (updatedLoadBufferFP[i].Time === 0){
              updatedLoadBufferFP[i].state = 3;
            }
          }
        }

        for (let i = 0; i<updatedStoreBufferFP.length ; i++){//store
          if (updatedStoreBufferFP[i].state == 2){
            updatedStoreBufferFP[i].Time = updatedStoreBufferFP[i].Time - 1;
            if (updatedStoreBufferFP[i].Time === 0){
              updatedStoreBufferFP[i].state = 3;
            }
          }
        }
        //------checking for WB dependencies-----//
        //please add the INTreservation  UPDATED LAW FE DEPENDENCY copy paste 
        for (let i = 0; i<updatedReservationAddFP.length; i++){//add
          
          if (updatedReservationAddFP[i].state == 1){
            const instructionFetch = updatedReservationAddFP[i];
            if (instructionFetch.op === "ADD.D" || instructionFetch.op === "SUB.D"){
              // const register1 = updatedRegisterFile.find((reg) => reg.name === instructionFetch.operand1);
              // const register2 = updatedRegisterFile.find((reg) => reg.name === instructionFetch.operand2);
              // console.log("register1")
              // console.log(register1)
                // if (register1.Qi.includes("A") || register1.Qi.includes("M") || register1.Qi.includes("L") || register1.Qi.includes("S")){
                //   updatedReservationAddFP[i] = {
                //     ...updatedReservationAddFP[i], // Copy the existing station
                //     busy: 1, // Mark station as busy
                //     Qk: " ",
                //     Vj: " ",
                //     Vk: register2.Qi,
                //     state: 1,
                //   };
                // }
                // else if (register2.Qi.includes("A") || register2.Qi.includes("M") || register2.Qi.includes("L") || register2.Qi.includes("S")){
                //   updatedReservationAddFP[i] = {
                //     ...updatedReservationAddFP[i], // Copy the existing station
                //     busy: 1, // Mark station as busy
                //     Vj: register1.Qi,
                //     Vk: " ",
                //     Qj: " ",
                //     state: 1,
                //   };
                // }
                // else{
                //   updatedReservationAddFP[i] = {
                //     ...updatedReservationAddFP[i], // Copy the existing station
                //     busy: 1, // Mark station as busy
                //     Vj: register1.Qi,
                //     Vk: register2.Qi,
                //     Qj: " ",
                //     Qk: " ",
                //     state: 2,
                //   };
                // }
                if (instructionFetch.Vj!=="" && instructionFetch.Vk !==""){
                  updatedReservationAddFP[i] = {
                  ...updatedReservationAddFP[i],
                  state: 2,
                  };
                }
            }
            if (instructionFetch.op === "ADDI" || instructionFetch.op === "SUBI"){
              // console.log(instructionFetch.operand1);
              // console.log("instructionFetch.operand1");

              // const register1 = updatedIntRegisterFile.find((reg) => reg.name === instructionFetch.operand1);

              // if (register1.Qi.includes("A") || register1.Qi.includes("M") || register1.Qi.includes("L") || register1.Qi.includes("S")){
                
              //   updatedReservationAddFP[i] = {
              //       ...updatedReservationAddFP[i],
              //       busy: 1,
              //       Qj: register1.Qi,
              //       Vk: instructionFetch.operand2,
              //       state: 1,
              //   };
              
              // }else {
              //     updatedReservationAddFP[i] = {
              //         ...updatedReservationAddFP[i],
              //         busy: 1,
              //         Vj: instructionFetch.operand1,
              //         Vk: instructionFetch.operand2,
              //         Qj: " ",
              //         Qk: " ",
              //         state: 2,
              //     };
              // }
              if (instructionFetch.Vj!=="" && instructionFetch.Vk !==""){
                updatedReservationAddFP[i] = {
                ...updatedReservationAddFP[i],
                state: 2,
                };
              }
            }
          }
        }
        
        // for (let i = 0; i<updatedReservationAddInt.length; i++){//add
        //   if (updatedReservationAddInt[i].state == 1){
        //     const instructionFetch = updatedReservationAddInt[i];
        //     const register1 = updatedRegisterFile.find((reg) => reg.name === instructionFetch.operand1);
        //     const register2 = updatedRegisterFile.find((reg) => reg.name === instructionFetch.operand2);
        //     if ((register1.Qi.includes("A") || register1.Qi.includes("M") || register1.Qi.includes("L") || register1.Qi.includes("S")) && 
        //       (register2.Qi.includes("A") || register2.Qi.includes("M") || register2.Qi.includes("L") || register2.Qi.includes("S"))){
        //         updatedReservationAddInt[i] = {
        //           ...updatedReservationAddInt[i], // Copy existing properties
        //           busy: 1, // Mark station as busy
        //           Qj: register1.Qi,
        //           Qk: register2.Qi,
        //           Vj: " ",
        //           Vk: " ",
        //           state: 1, // Mark as active
        //         };
        //       }
        //       else if (register1.Qi.includes("A") || register1.Qi.includes("M") || register1.Qi.includes("L") || register1.Qi.includes("S")){
        //         updatedReservationAddInt[i] = {
        //           ...updatedReservationAddInt[i], // Copy the existing station
        //           busy: 1, // Mark station as busy
        //           Qj: register1.Qi,
        //           Qk: " ",
        //           Vj: " ",
        //           Vk: instructionFetch.operand2,
        //           state: 1,
        //         };
        //       }
        //       else if (register2.Qi.includes("A") || register2.Qi.includes("M") || register2.Qi.includes("L") || register2.Qi.includes("S")){
        //         updatedReservationAddInt[i] = {
        //           ...updatedReservationAddInt[i], // Copy the existing station
        //           busy: 1, // Mark station as busy
        //           Vj: instructionFetch.operand1,
        //           Vk: " ",
        //           Qj: " ",
        //           Qk: register2.Qi,
        //           state: 1,
        //         };
        //       }
        //       else{
        //         updatedReservationAddInt[i] = {
        //           ...updatedReservationAddInt[i], // Copy the existing station
        //           busy: 1, // Mark station as busy
        //           Vj: instructionFetch.operand1,
        //           Vk: instructionFetch.operand2,
        //           Qj: " ",
        //           Qk: " ",
        //           state: 2,
        //         };
        //       }
        //   }
        // }


        for (let i = 0; i<updatedReservationMultFP.length; i++){//mult
          if (updatedReservationMultFP[i].state == 1){
            let instructionFetch = updatedReservationMultFP[i];
            // const register1 = updatedRegisterFile.find((reg) => reg.name === instructionFetch.operand1);
            // const register2 = updatedRegisterFile.find((reg) => reg.name === instructionFetch.operand2);
            // if (register1.Qi.includes("A") || register1.Qi.includes("M") || register1.Qi.includes("L") || register1.Qi.includes("S")){
            //   updatedReservationMultFP[i] = {
            //     ...updatedReservationMultFP[i], // Copy the existing station
            //     busy: 1, // Mark station as busy
            //     Qk: "",
            //     Vj: "",
            //     Vk: register2.Qi,
            //     state: 1,
            //   };
            // }
            // else if (register2.Qi.includes("A") || register2.Qi.includes("M") || register2.Qi.includes("L") || register2.Qi.includes("S")){
            //   updatedReservationMultFP[i] = {
            //     ...updatedReservationMultFP[i], // Copy the existing station
            //     busy: 1, // Mark station as busy
            //     op: instructionFetch.operator,
            //     Vj: register1.Qi,
            //     Vk: "",
            //     Qj: "",
            //     state: 1,
            //   };
            // }
            // else{
            //   updatedReservationMultFP[i] = {
            //     ...updatedReservationMultFP[i], // Copy the existing station
            //     busy: 1, // Mark station as busy
            //     Vj: register1.Qi,
            //     Vk: register2.Qi,
            //     Qj: "",
            //     Qk: "",
            //     state: 2,
            //   };
            // }
            if (instructionFetch.Vj!=="" && instructionFetch.Vk !==""){
              updatedReservationMultFP[i] = {
              ...updatedReservationMultFP[i],
              state: 2,
              };
            }
          }
        }

        for (let i = 0; i<updatedLoadBufferFP.length; i++){//load
          if (updatedLoadBufferFP[i].state == 1){
            const instructionFetch = updatedLoadBufferFP[i];
            const newclk = instructionFetch.cycles - 1;
            let newstate = 1
            if (newclk == 0){
              setCache(tempCache)
              setbus(false)
            }
            if (newclk <=1){
              newstate = 2
            }
            updatedLoadBufferFP[i] = {
              ...updatedLoadBufferFP[i],
              cycles: newclk,
              state: newstate
            };
          }
        }

        for (let i = 0; i<updatedStoreBufferFP.length; i++){//store
          if (updatedStoreBufferFP[i].state == 1){
            const instructionFetch = updatedStoreBufferFP[i];
            if (instructionFetch.Q===""){
              const newclk = instructionFetch.cycles - 1;
              let newstate = 1
              if (newclk == 0){
                setCache(tempCache)
                setbus(false)
              }
              if (newclk <=1){
                newstate = 2
              }
              updatedStoreBufferFP[i] = {
              ...updatedStoreBufferFP[i],
                cycles: newclk,
                state: newstate
              };
            }
          }
        }

        //----------fetching and issuing--------//
        if (instructionQueue.length!==0){
          const instructionFetch = instructionQueue[0]; // Get the first instruction
          //please add int addreservation copy paste bas check the dependencyyyy

          if (instructionFetch.operator === "ADDI" || instructionFetch.operator === "SUBI"){//int add and sub
            const availableStationIndex = updatedReservationAddFP.findIndex((station) => station.busy === 0);

            if (availableStationIndex !== -1) {

            const register1 = updatedIntRegisterFile.find((reg) => reg.name === instructionFetch.operand1);

            if (register1.Qi.includes("A") || register1.Qi.includes("M") || register1.Qi.includes("L") || register1.Qi.includes("S")){
              
              updatedReservationAddFP[availableStationIndex] = {
                  ...updatedReservationAddFP[availableStationIndex],
                  busy: 1,
                  op: instructionFetch.operator,
                  Qj: register1.Qi,
                  Vk: instructionFetch.operand2,
                  Time: instructionFetch.latency,
                  state: 1,
                  destination: instructionFetch.destoperand,
                  operand1: instructionFetch.operand1,
                  operand2: instructionFetch.operand2,
              };
          
          }else {
              
              updatedReservationAddFP[availableStationIndex] = {
                  ...updatedReservationAddFP[availableStationIndex],
                  busy: 1,
                  op: instructionFetch.operator,
                  Vj: register1.Qi,
                  Vk: instructionFetch.operand2,
                  Time: instructionFetch.latency,
                  state: 2,
                  destination: instructionFetch.destoperand,
                  operand1: instructionFetch.operand1,
                  operand2: instructionFetch.operand2,
              };
          }
          
            const index = updatedIntRegisterFile.findIndex((register) => register.name === updatedReservationAddFP[availableStationIndex].destination);
              updatedIntRegisterFile[index] = {
              ...updatedIntRegisterFile[index],
              Qi: updatedReservationAddFP[availableStationIndex].name
            }
              setInstructionQueue((prevQueue) => prevQueue.slice(1));
              //console.log(`Assigned instruction to ${updatedStation.name}`);
            }
          }
          //ADD reservation station issue
          if (instructionFetch.operator === "ADD.D" || instructionFetch.operator === "SUB.D"  || instructionFetch.operator === "ADD.S" || instructionFetch.operator === "SUB.S" ) {//please add ADD.S and SUB.S
            const availableStationIndex = updatedReservationAddFP.findIndex((station) => station.busy === 0);

            if (availableStationIndex !== -1) {

            const register1 = updatedRegisterFile.find((reg) => reg.name === instructionFetch.operand1);
            const register2 = updatedRegisterFile.find((reg) => reg.name === instructionFetch.operand2);
            console.log(instructionFetch.operand1)
            console.log("hellooooo")

              if ((register1.Qi.includes("A") || register1.Qi.includes("M") || register1.Qi.includes("L") || register1.Qi.includes("S")) && 
              (register2.Qi.includes("A") || register2.Qi.includes("M") || register2.Qi.includes("L") || register2.Qi.includes("S"))){//please check dependency
                updatedReservationAddFP[availableStationIndex] = {
                  ...updatedReservationAddFP[availableStationIndex], // Copy existing properties
                  busy: 1, // Mark station as busy
                  op: instructionFetch.operator,
                  Qj: register1.Qi,
                  Qk: register2.Qi,
                  Time: instructionFetch.latency,
                  state: 1, // Mark as active
                  destination: instructionFetch.destoperand,
                  operand1: instructionFetch.operand1,
                  operand2: instructionFetch.operand2,
                  
                };
              }
              else if (register1.Qi.includes("A") || register1.Qi.includes("M") || register1.Qi.includes("L") || register1.Qi.includes("S")){
                updatedReservationAddFP[availableStationIndex] = {
                  ...updatedReservationAddFP[availableStationIndex], // Copy the existing station
                  busy: 1, // Mark station as busy
                  op: instructionFetch.operator,
                  Qj: register1.Qi,
                  Vk: register2.Qi,
                  Time: instructionFetch.latency,
                  state: 1,
                  destination: instructionFetch.destoperand,
                  operand1: instructionFetch.operand1,
                  operand2: instructionFetch.operand2,
                  
                };
              }
              else if (register2.Qi.includes("A") || register2.Qi.includes("M") || register2.Qi.includes("L") || register2.Qi.includes("S")){
                updatedReservationAddFP[availableStationIndex] = {
                  ...updatedReservationAddFP[availableStationIndex], // Copy the existing station
                  busy: 1, // Mark station as busy
                  op: instructionFetch.operator,
                  Vj: register1.Qi,
                  Qk: register2.Qi,
                  Time: instructionFetch.latency,
                  state: 1, // Mark as active
                  destination: instructionFetch.destoperand,
                  operand1: instructionFetch.operand1,
                  operand2: instructionFetch.operand2,
                  
                };
              }
              else{
                updatedReservationAddFP[availableStationIndex] = {
                  ...updatedReservationAddFP[availableStationIndex], // Copy the existing station
                  busy: 1, // Mark station as busy
                  op: instructionFetch.operator,
                  Vj: register1.Qi,
                  Vk: register2.Qi,
                  Time: instructionFetch.latency,
                  state: 2,
                  destination: instructionFetch.destoperand,
                  operand1: instructionFetch.operand1,
                  operand2: instructionFetch.operand2,
                  
                };
              }

            const index = updatedRegisterFile.findIndex((register) => register.name === updatedReservationAddFP[availableStationIndex].destination);
              updatedRegisterFile[index] = {
              ...updatedRegisterFile[index],
              Qi: updatedReservationAddFP[availableStationIndex].name
            }

              setInstructionQueue((prevQueue) => prevQueue.slice(1));
              //console.log(`Assigned instruction to ${updatedStation.name}`);
            }
          }

          //MULT reservation station issue
          if (instructionFetch.operator === "MULT.D" || instructionFetch.operator === "DIV.D" || instructionFetch.operator==="MULT.S"|| instructionFetch.operator==="DIV.S") {//please add MULT.S and DIV.S
            const availableStationIndex = updatedReservationMultFP.findIndex((station) => station.busy === 0);
            
            if (availableStationIndex !== -1) {
              // const instructionIndex = instructions.findIndex(inst => inst.id === instructionQueue[0].id)
              // instructions[instructionIndex].state = 1;
              const register1 = updatedRegisterFile.find((reg) => reg.name === instructionFetch.operand1);
              const register2 = updatedRegisterFile.find((reg) => reg.name === instructionFetch.operand2);
              if ((register1.Qi.includes("A") || register1.Qi.includes("M") || register1.Qi.includes("L") || register1.Qi.includes("S")) && 
              (register2.Qi.includes("A") || register2.Qi.includes("M") || register2.Qi.includes("L") || register2.Qi.includes("S"))){
                updatedReservationMultFP[availableStationIndex] = {
                  ...updatedReservationMultFP[availableStationIndex], // Copy the existing station
                  busy: 1, // Mark station as busy
                  op: instructionFetch.operator,
                  Qj: register1.Qi,
                  Qk: register2.Qi,
                  Time: instructionFetch.latency,
                  state: 1,
                  destination: instructionFetch.destoperand,
                  operand1: instructionFetch.operand1,
                  operand2: instructionFetch.operand2,
                  
                };
              }
              else if (register1.Qi.includes("A") || register1.Qi.includes("M") || register1.Qi.includes("L") || register1.Qi.includes("S")){
                updatedReservationMultFP[availableStationIndex] = {
                  ...updatedReservationMultFP[availableStationIndex], // Copy the existing station
                  busy: 1, // Mark station as busy
                  op: instructionFetch.operator,
                  Qj: register1.Qi,
                  Vk: register2.Qi,
                  Time: instructionFetch.latency,
                  state: 1,
                  destination: instructionFetch.destoperand,
                  operand1: instructionFetch.operand1,
                  operand2: instructionFetch.operand2,
                  
                };
              }
              else if (register2.Qi.includes("A") || register2.Qi.includes("M") || register2.Qi.includes("L") || register2.Qi.includes("S")){
                updatedReservationMultFP[availableStationIndex] = {
                  ...updatedReservationMultFP[availableStationIndex], // Copy the existing station
                  busy: 1, // Mark station as busy
                  op: instructionFetch.operator,
                  Vj: register1.Qi,
                  Qk: register2.Qi,
                  Time: instructionFetch.latency,
                  state: 1,
                  destination: instructionFetch.destoperand,
                  operand1: instructionFetch.operand1,
                  operand2: instructionFetch.operand2,
                  
                };
              }
              else{
                updatedReservationMultFP[availableStationIndex] = {
                  ...updatedReservationMultFP[availableStationIndex], // Copy the existing station
                  busy: 1, // Mark station as busy
                  op: instructionFetch.operator,
                  Vj: register1.Qi,
                  Vk: register2.Qi,
                  Time: instructionFetch.latency,
                  state: 2,
                  destination: instructionFetch.destoperand,
                  operand1: instructionFetch.operand1,
                  operand2: instructionFetch.operand2,
                  
                };
              }
              const index = updatedRegisterFile.findIndex((register) => register.name === updatedReservationMultFP[availableStationIndex].destination);
                updatedRegisterFile[index] = {
                ...updatedRegisterFile[index],
                Qi: updatedReservationMultFP[availableStationIndex].name
              }
              setInstructionQueue((prevQueue) => prevQueue.slice(1));
            }
          }

          //LOAD buffer issue
          if (instructionFetch.operator === "L.D" || instructionFetch.operator === "LW" || instructionFetch.operator === "L.S" || instructionFetch.operator === "LD") {
            const availableStationIndex = updatedLoadBufferFP.findIndex((station) => station.busy === 0);
            const storebuffer = updatedStoreBufferFP.find((buffer) => buffer.address === instructionFetch.operand2);
            const loadbuffer = updatedLoadBufferFP.find((buffer) => buffer.address === instructionFetch.operand2);

            if (availableStationIndex !== -1 && !storebuffer && !loadbuffer && !bus) {//check address
              // const instructionIndex = instructions.findIndex(inst => inst.id === instructionQueue[0].id)
              // instructions[instructionIndex].state = 1;
              // const register = registerFile.find((reg) => reg.name === instructionFetch.operand2);
              // let updatedStation;

              //load logic fetching from cache / memory
              const blockNumber = cacheSize / blockSize
              const address = instructionFetch.operand2;
              const blocknumber = address % blockNumber;
              let data;
              let clkcycles;

              const matchingCaches = cache.filter((cacheItem) => cacheItem.blockNumber === blocknumber);
              const cacheWithAddress = matchingCaches.find((cacheItem) => cacheItem.address === address);

              if (instructionFetch.operator === "LW" || instructionFetch.operator === "L.S"){ //4 bytes
                if (cacheWithAddress) {
                  const blockNumber = cacheWithAddress.blockNumber;
                  const startIndex = matchingCaches.findIndex((cacheItem) => cacheItem.address === address);

                  const resultFetched = [];
                  // Check if there are at least 4 caches starting from the matched cache
                  if (startIndex !== -1 && startIndex + 3 < matchingCaches.length) {
                    clkcycles = cacheHitLatency;
                    for (let i = startIndex; i < startIndex + 4; i++) {
                      if (matchingCaches[i].blockNumber === blockNumber) {
                        resultFetched.push(matchingCaches[i]);
                      } else {
                        break; 
                      }
                    }
                    data = resultFetched.map(item => item.data).join("");
                  }
                  else{//miss
                    setbus(true)
                    clkcycles = cachePenalty;
                    const startingMemoryIndex = memory.findIndex(memoryItem => memoryItem.address === address);
                    const fetchedBlock = [];
                    if (startingMemoryIndex !== -1) {
                      for (let i = startingMemoryIndex; i < startingMemoryIndex + blockSize && i < memory.length; i++) {
                        fetchedBlock.push(memory[i]);
                      }

                      setTempCache(prevCache => {
                        let localFetchedIndex = 0; // Local index scoped to map
                      
                        return prevCache.map(cacheItem => {
                          if (cacheItem.blockNumber === blocknumber && localFetchedIndex < fetchedBlock.length) {
                            // Create a new cache item with updated values
                            const updatedCacheItem = {
                              ...cacheItem,
                              address: fetchedBlock[localFetchedIndex].address,
                              data: fetchedBlock[localFetchedIndex].data
                            };
                            localFetchedIndex++; // Increment only when a block is updated
                            return updatedCacheItem;
                          }
                          return { ...cacheItem }; // Return a new object for unmodified items
                        });
                      });
                      
                      data = fetchedBlock.slice(0, 4).map(item => item.data).join("");
                    } 
                  }
                }
                else{
                  setbus(true)
                  clkcycles = cachePenalty;
                  const startingMemoryIndex = memory.findIndex(memoryItem => memoryItem.address === address);
                  const fetchedBlock = [];
                  if (startingMemoryIndex !== -1) {
                    for (let i = startingMemoryIndex; i < startingMemoryIndex + blockSize && i < memory.length; i++) {
                      fetchedBlock.push(memory[i]);
                    }

                    setTempCache(prevCache => {
                      let localFetchedIndex = 0; // Local index scoped to map
                    
                      return prevCache.map(cacheItem => {
                        if (cacheItem.blockNumber === blocknumber && localFetchedIndex < fetchedBlock.length) {
                          // Create a new cache item with updated values
                          const updatedCacheItem = {
                            ...cacheItem,
                            address: fetchedBlock[localFetchedIndex].address,
                            data: fetchedBlock[localFetchedIndex].data
                          };
                          localFetchedIndex++; // Increment only when a block is updated
                          return updatedCacheItem;
                        }
                        return { ...cacheItem }; // Return a new object for unmodified items
                      });
                    });
                    
                    data = fetchedBlock.slice(0, 4).map(item => item.data).join("");
                  } 
                }
              }
              else{//8 bytes
                if (cacheWithAddress) {
                  const blockNumber = cacheWithAddress.blockNumber;
                  const startIndex = matchingCaches.findIndex((cacheItem) => cacheItem.address === address);

                  const resultFetched = [];
                  // Check if there are at least 8 caches starting from the matched cache
                  if (startIndex !== -1 && startIndex + 7 < matchingCaches.length) {
                    clkcycles = cacheHitLatency;
                    for (let i = startIndex; i < startIndex + 8; i++) {
                      if (matchingCaches[i].blockNumber === blockNumber) {
                        resultFetched.push(matchingCaches[i].data);
                      } else {
                        break; 
                      }
                    }
                    data = resultFetched.join("");
                  }
                  else{//miss
                    setbus(true)
                    clkcycles = cachePenalty;
                    const startingMemoryIndex = memory.findIndex(memoryItem => memoryItem.address === address);
                    const fetchedBlock = [];
                    if (startingMemoryIndex !== -1) {
                      for (let i = startingMemoryIndex; i < startingMemoryIndex + blockSize && i < memory.length; i++) {
                        fetchedBlock.push(memory[i]);
                      }

                      setTempCache(prevCache => {
                        let localFetchedIndex = 0; // Local index scoped to map
                      
                        return prevCache.map(cacheItem => {
                          if (cacheItem.blockNumber === blocknumber && localFetchedIndex < fetchedBlock.length) {
                            // Create a new cache item with updated values
                            const updatedCacheItem = {
                              ...cacheItem,
                              address: fetchedBlock[localFetchedIndex].address,
                              data: fetchedBlock[localFetchedIndex].data
                            };
                            localFetchedIndex++; // Increment only when a block is updated
                            return updatedCacheItem;
                          }
                          return { ...cacheItem }; // Return a new object for unmodified items
                        });
                      });
                      
                      data = fetchedBlock.slice(0, 8).map(item => item.data).join("");
                    } 
                  }
                }
                else{
                  setbus(true)
                  clkcycles = cachePenalty;
                  const startingMemoryIndex = memory.findIndex(memoryItem => memoryItem.address === address);
                  const fetchedBlock = [];
                  if (startingMemoryIndex !== -1) {
                    for (let i = startingMemoryIndex; i < startingMemoryIndex + blockSize && i < memory.length; i++) {
                      fetchedBlock.push(memory[i]);
                    }

                    setTempCache(prevCache => {
                      let localFetchedIndex = 0; // Local index scoped to map
                    
                      return prevCache.map(cacheItem => {
                        if (cacheItem.blockNumber === blocknumber && localFetchedIndex < fetchedBlock.length) {
                          // Create a new cache item with updated values
                          const updatedCacheItem = {
                            ...cacheItem,
                            address: fetchedBlock[localFetchedIndex].address,
                            data: fetchedBlock[localFetchedIndex].data
                          };
                          localFetchedIndex++; // Increment only when a block is updated
                          return updatedCacheItem;
                        }
                        return { ...cacheItem }; // Return a new object for unmodified items
                      });
                    });
                    
                    
                    data = fetchedBlock.slice(0, 8).map(item => item.data).join("");
                  } 
                }
              }
              const decimalNumber = parseInt(data, 2); // Convert binary to decimal
              const decimalString = decimalNumber.toString();

              updatedLoadBufferFP[availableStationIndex] = {
                ...updatedLoadBufferFP[availableStationIndex], // Copy the existing station
                busy: 1, // Mark station as busy
                Time: instructionFetch.latency,
                address: instructionFetch.operand2,
                state: 1,
                destination: instructionFetch.destoperand,
                op: instructionFetch.operator,
                value: decimalString,
                cycles: clkcycles
              };
              
              console.log(updatedLoadBufferFP[availableStationIndex])
              const index = updatedRegisterFile.findIndex((register) => register.name === updatedLoadBufferFP[availableStationIndex].destination);
                updatedRegisterFile[index] = {
                ...updatedRegisterFile[index],
                Qi: updatedLoadBufferFP[availableStationIndex].name
              }
              setInstructionQueue((prevQueue) => prevQueue.slice(1));
            }
          }

          //STORE buffer issue
          if (instructionFetch.operator === "SW" || instructionFetch.operator === "SD" || instructionFetch.operator === "S.S" || instructionFetch.operator === "S.D") {
            const availableStationIndex = updatedStoreBufferFP.findIndex((station) => station.busy === 0);
            const storebuffer = updatedStoreBufferFP.find((buffer) => buffer.address === instructionFetch.operand2);
            const loadbuffer = updatedLoadBufferFP.find((buffer) => buffer.address === instructionFetch.operand2);

            if (availableStationIndex !== -1 && !storebuffer && !loadbuffer  && !bus) {
              // const instructionIndex = instructions.findIndex(inst => inst.id === instructionQueue[0].id)
              // instructions[instructionIndex].state = 1;
              const register = updatedRegisterFile.find((reg) => reg.name === instructionFetch.destoperand);
              if (register.Qi.includes("A") || register.Qi.includes("M") || register.Qi.includes("L") || register.Qi.includes("S")){
                updatedStoreBufferFP[availableStationIndex] = {
                  ...updatedStoreBufferFP[availableStationIndex], // Copy the existing station
                  busy: 1, // Mark station as busy
                  Time: instructionFetch.latency,
                  address: instructionFetch.operand2, 
                  V: "",
                  Q: register.Qi,
                  state: 1,
                  destination: instructionFetch.destoperand,
                  op: instructionFetch.operator
                };
              }
              else{

                const blockNumber = cacheSize / blockSize
                const address = instructionFetch.operand2;
                const blocknumber = address % blockNumber;
                let clkcycles;
  
                const matchingCaches = cache.filter((cacheItem) => cacheItem.blockNumber === blocknumber);
                const cacheWithAddress = matchingCaches.find((cacheItem) => cacheItem.address === address);
  
                if (instructionFetch.operator === "SW" || instructionFetch.operator === "S.S"){ //4 bytes
                  if (cacheWithAddress) {
                    const blockNumber = cacheWithAddress.blockNumber;
                    const startIndex = matchingCaches.findIndex((cacheItem) => cacheItem.address === address);

                    // Check if there are at least 4 caches starting from the matched cache
                    if (startIndex !== -1 && startIndex + 3 < matchingCaches.length) {
                      clkcycles = cacheHitLatency;
                    }
                    else{//miss
                      setbus(true)
                      clkcycles = cachePenalty;
                      const startingMemoryIndex = memory.findIndex(memoryItem => memoryItem.address === address);
                      const fetchedBlock = [];
                      if (startingMemoryIndex !== -1) {
                        for (let i = startingMemoryIndex; i < startingMemoryIndex + blockSize && i < memory.length; i++) {
                          fetchedBlock.push(memory[i]);
                        }
  
                        setTempCache(prevCache => {
                          let localFetchedIndex = 0; // Local index scoped to map
                        
                          return prevCache.map(cacheItem => {
                            if (cacheItem.blockNumber === blocknumber && localFetchedIndex < fetchedBlock.length) {
                              // Create a new cache item with updated values
                              const updatedCacheItem = {
                                ...cacheItem,
                                address: fetchedBlock[localFetchedIndex].address,
                                data: fetchedBlock[localFetchedIndex].data
                              };
                              localFetchedIndex++; // Increment only when a block is updated
                              return updatedCacheItem;
                            }
                            return { ...cacheItem }; // Return a new object for unmodified items
                          });
                        });
                        
                        //data = fetchedBlock.slice(0, 4).map(item => item.data).join("");
                      } 
                    }
                  }
                  else{
                    setbus(true)
                    clkcycles = cachePenalty;
                    const startingMemoryIndex = memory.findIndex(memoryItem => memoryItem.address === address);
                    const fetchedBlock = [];
                    if (startingMemoryIndex !== -1) {
                      for (let i = startingMemoryIndex; i < startingMemoryIndex + blockSize && i < memory.length; i++) {
                        fetchedBlock.push(memory[i]);
                      }
  
                      setTempCache(prevCache => {
                        let localFetchedIndex = 0; // Local index scoped to map
                      
                        return prevCache.map(cacheItem => {
                          if (cacheItem.blockNumber === blocknumber && localFetchedIndex < fetchedBlock.length) {
                            // Create a new cache item with updated values
                            const updatedCacheItem = {
                              ...cacheItem,
                              address: fetchedBlock[localFetchedIndex].address,
                              data: fetchedBlock[localFetchedIndex].data
                            };
                            localFetchedIndex++; // Increment only when a block is updated
                            return updatedCacheItem;
                          }
                          return { ...cacheItem }; // Return a new object for unmodified items
                        });
                      });
                      
                      //data = fetchedBlock.slice(0, 4).map(item => item.data).join("");
                    } 
                  }
                }
                else{//8 bytes
                  if (cacheWithAddress) {
                    const blockNumber = cacheWithAddress.blockNumber;
                    const startIndex = matchingCaches.findIndex((cacheItem) => cacheItem.address === address);
  
                    const resultFetched = [];
                    // Check if there are at least 8 caches starting from the matched cache
                    if (startIndex !== -1 && startIndex + 7 < matchingCaches.length) {
                      clkcycles = cacheHitLatency;
                      for (let i = startIndex; i < startIndex + 8; i++) {
                        if (matchingCaches[i].blockNumber === blockNumber) {
                          resultFetched.push(matchingCaches[i].data);
                        } else {
                          break; 
                        }
                      }
                      //data = resultFetched.join("");
                    }
                    else{//miss
                      setbus(true)
                      clkcycles = cachePenalty;
                      const startingMemoryIndex = memory.findIndex(memoryItem => memoryItem.address === address);
                      const fetchedBlock = [];
                      if (startingMemoryIndex !== -1) {
                        for (let i = startingMemoryIndex; i < startingMemoryIndex + blockSize && i < memory.length; i++) {
                          fetchedBlock.push(memory[i]);
                        }
  
                        setTempCache(prevCache => {
                          let localFetchedIndex = 0; // Local index scoped to map
                        
                          return prevCache.map(cacheItem => {
                            if (cacheItem.blockNumber === blocknumber && localFetchedIndex < fetchedBlock.length) {
                              // Create a new cache item with updated values
                              const updatedCacheItem = {
                                ...cacheItem,
                                address: fetchedBlock[localFetchedIndex].address,
                                data: fetchedBlock[localFetchedIndex].data
                              };
                              localFetchedIndex++; // Increment only when a block is updated
                              return updatedCacheItem;
                            }
                            return { ...cacheItem }; // Return a new object for unmodified items
                          });
                        });
                        
                        //data = fetchedBlock.slice(0, 8).map(item => item.data).join("");
                      } 
                    }
                  }
                  else{
                    setbus(true)
                    clkcycles = cachePenalty;
                    const startingMemoryIndex = memory.findIndex(memoryItem => memoryItem.address === address);
                    const fetchedBlock = [];
                    if (startingMemoryIndex !== -1) {
                      for (let i = startingMemoryIndex; i < startingMemoryIndex + blockSize && i < memory.length; i++) {
                        fetchedBlock.push(memory[i]);
                      }
  
                      setTempCache(prevCache => {
                        let localFetchedIndex = 0; // Local index scoped to map
                      
                        return prevCache.map(cacheItem => {
                          if (cacheItem.blockNumber === blocknumber && localFetchedIndex < fetchedBlock.length) {
                            // Create a new cache item with updated values
                            const updatedCacheItem = {
                              ...cacheItem,
                              address: fetchedBlock[localFetchedIndex].address,
                              data: fetchedBlock[localFetchedIndex].data
                            };
                            localFetchedIndex++; // Increment only when a block is updated
                            return updatedCacheItem;
                          }
                          return { ...cacheItem }; // Return a new object for unmodified items
                        });
                      });
                      
                      
                      //data = fetchedBlock.slice(0, 8).map(item => item.data).join("");
                    } 
                  }
                }

                
                updatedStoreBufferFP[availableStationIndex] = {
                  ...updatedStoreBufferFP[availableStationIndex], // Copy the existing station
                  busy: 1, // Mark station as busy
                  Time: instructionFetch.latency,
                  address: instructionFetch.operand2, 
                  V: register.Qi,
                  Q: "",
                  state: 1,
                  cycles: clkcycles,
                  destination: instructionFetch.destoperand,
                  op: instructionFetch.operator
                };
              }
              const index = updatedRegisterFile.findIndex((register) => register.name === updatedStoreBufferFP[availableStationIndex].destination);
                updatedRegisterFile[index] = {
                ...updatedRegisterFile[index],
                Qi: updatedStoreBufferFP[availableStationIndex].name
              }
              setInstructionQueue((prevQueue) => prevQueue.slice(1));
            }
          }
          if (instructionFetch.operator === "BEQ") {
            const register1 = updatedIntRegisterFile.find((reg) => reg.name === instructionFetch.operand1);
            const register2 = updatedIntRegisterFile.find((reg) => reg.name === instructionFetch.operand2);

            if (!register1.Qi.includes("A") && !register2.Qi.includes("A")){
              if (register1.Qi === register2.Qi){
                const loopInstructions = instructions.filter(instruction => instruction.loopaddress === instructionFetch.loopaddress);
                console.log(loopInstructions)
                const sliced = instructionQueue.slice(1);
                const mergedArray = [...loopInstructions, ...sliced];
                setInstructionQueue(mergedArray);
              }
            }
          }
          if (instructionFetch.operator === "BNE") {
            const register1 = updatedIntRegisterFile.find((reg) => reg.name === instructionFetch.operand1);
            const register2 = updatedIntRegisterFile.find((reg) => reg.name === instructionFetch.operand2);

            if (!register1.Qi.includes("A") && !register2.Qi.includes("A")){
              if (register1.Qi !== register2.Qi){
                const loopInstructions = instructions.filter(instruction => instruction.loopaddress === instructionFetch.loopaddress);
                console.log(loopInstructions)
                const sliced = instructionQueue.slice(1);
                const mergedArray = [...loopInstructions, ...sliced];
                setInstructionQueue(mergedArray);
              }
            }
          }
        }
        setReservationAddFP(updatedReservationAddFP);
        setReservationMultFP(updatedReservationMultFP);
        setLoadBufferFP(updatedLoadBufferFP);
        setStoreBufferFP(updatedStoreBufferFP);
        setRegisterFile(updatedRegisterFile);
        setIntRegisterFile(updatedIntRegisterFile);
      }
    }

  
  
  return (
    <body>
      <h2>Clock Cycle: {isStarted ? clkCycle : 'N/A'}</h2>
      <button
        type="button"
        onClick={handleStartNext}
        // {disabled={instructionQueue.length === 0}} // Disable button if no instructions
      >
        {isStarted ? 'Next' : 'Start'}
      </button>

      <div>
      <h2>Operand and Operator Input</h2>
      <form>
        <label>
          Operator:
          <select value={operator} onChange={(e) => setOperator(e.target.value)}>
            {operators.map((op) => (
              <option key={op} value={op}>
                {op}
              </option>
            ))}
          </select>
        </label>
        {operator === "ADDI" || operator === "SUBI" ?<><br />
        <label>
          Destination Operand:
          <select value={destoperand} onChange={(e) => setDestoperand(e.target.value)}>
            {intregisters.map((reg) => (
              <option key={reg} value={reg}>
                {reg}
              </option>
            ))}
          </select>
        </label>
        </>
        :operator !== "BNE" && operator !== "BEQ" && <><br />
        <label>
          Destination Operand:
          <select value={destoperand} onChange={(e) => setDestoperand(e.target.value)}>
            {registers.map((reg) => (
              <option key={reg} value={reg}>
                {reg}
              </option>
            ))}
          </select>
        </label>
        </>}
        {(operator === "BEQ" || operator === "BNE" || operator === "ADDI" || operator === "SUBI") ? (<><br />
        <label>
          Operand 1:
          <select value={operand1} onChange={(e) => setOperand1(e.target.value)}>
            {intregisters.map((reg) => (
              <option key={reg} value={reg}>
                {reg}
              </option>
            ))}
          </select>
        </label></>):(operator !== "L.D" && operator !== "S.D" && operator !== "L.S" && operator !== "S.S" && operator !== "LW" && operator !== "SW" && operator !== "LD" && operator !== "SD") && (<><br />
        <label>
          Operand 1:
          <select value={operand1} onChange={(e) => setOperand1(e.target.value)}>
            {registers.map((reg) => (
              <option key={reg} value={reg}>
                {reg}
              </option>
            ))}
          </select>
        </label></>)}
        <br />
        {operator === "L.D" || operator === "S.D" || operator === "L.S" || operator === "S.S" || operator === "LW" || operator === "SW" || operator === "LD" || operator === "SD" || operator === "ADDI" || operator === "SUBI" ? (
          <label>
            Address:
            <input
              type="number"
              value={immediate}
              onChange={(e) => setImmediate(Number(e.target.value))}
              min="0"
            />
          </label>
        ) : operator === "BNE" || operator === "BEQ"?(
          <>
            <label>
              Operand 2:
              <select value={operand2} onChange={(e) => setOperand2(e.target.value)}>
                {intregisters.map((reg) => (
                  <option key={reg} value={reg}>
                    {reg}
                  </option>
                ))}
              </select>
            </label>
            <br />
            <label>
              Address:
              <input
                type="number"
                value={immediate}
                onChange={(e) => setImmediate(Number(e.target.value))}
                min="0"
              />
            </label>
          </>
        ):(
          <label>
            Operand 2:
            <select value={operand2} onChange={(e) => setOperand2(e.target.value)}>
              {registers.map((reg) => (
                <option key={reg} value={reg}>
                  {reg}
                </option>
              ))}
            </select>
          </label>
        )}
      </form>
      <button
        type="button"
        onClick={() => {
          if (!loop) {
            setLoop(true);
            setLoopAddress(instructions.length+1);
          } 
        }}
      >
        {loop ? "Looping" : "Loop"}
      </button>
      <br />
      <button type="button" onClick={addInstruction} disabled={isStarted}>
        Add Instruction
      </button>
      <div className="container">
        <h2>Instruction Queue</h2>
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Operator</th>
              <th>Destination Operand</th>
              <th>Operand 1</th>
              <th>Operand 2</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {instructionQueue.slice().reverse().map((inst, index) => (
              <tr key={index}>
                <td>{instructionQueue.length - index}</td>
                <td>{inst.operator}</td>
                <td>{inst.destoperand}</td>
                <td>{inst.operand1}</td>
                <td>{inst.operand2}</td>
                <td>
                  <button type="button" onClick={() => removeInstruction(instructionQueue.length - index - 1)}>
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>

    <div>
    <div>
    <h2>Enter Memory Size</h2>
      <label>
        Memory Size:
        <input
          type="number"
          value={memorySize}
          min={1}
          onChange={(e) => setMemorySize(parseInt(e.target.value) || 1)}
          disabled={isStarted}
        />
      </label>
    </div>
    </div>


    <div>
      <h2>Enter Cache and Block Sizes</h2>
      <form onSubmit={(e) => { e.preventDefault(); initializeCache(); }}>
        <label>
          Cache Size:
          <input
            type="number"
            value={cacheSize}
            min={1}
            onChange={handleCacheSizeChange}
          />
        </label>
        <br />
        <label>
          Block Size:
          <input
            type="number"
            value={blockSize}
            min={1}
            onChange={handleBlockSizeChange}
          />
        </label>
        <br />
        <button type="submit">Submit</button>
      </form>

      <h3>Cache Blocks</h3>
      <table border="1">
        <thead>
          <tr>
            <th>Block Number</th>
            <th>Address</th>
            <th>Data</th>
          </tr>
        </thead>
        <tbody>
          {cache.map((block, index) => (
            <tr key={index}>
              <td>{block.blockNumber}</td>
              <td>{block.address}</td>
              <td>{block.data}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <div className="container">
      <h2>Latency Settings</h2>
      <div>
        <h3>Floating Point Latency</h3>
        <div>
          <label>Add FP Latency:</label>
          <input
            type="number"
            value={addFPlatency}
            min={1}
            onChange={handleChange(setAddFPlatency, "addfp")}
            disabled={isStarted}
          />
        </div>
        <div>
          <label>Sub FP Latency:</label>
          <input
            type="number"
            value={subFPlatency}
            min={1}
            onChange={handleChange(setSubFP, "subfp")}
            disabled={isStarted}
          />
        </div>
        <div>
          <label>Mult FP Latency:</label>
          <input
            type="number"
            value={multFPlatency}
            min={1}
            onChange={handleChange(setMultFP, "multfp")}
            disabled={isStarted}
          />
        </div>
        <div>
          <label>Div FP Latency:</label>
          <input
            type="number"
            value={divFPlatency}
            min={1}
            onChange={handleChange(setDivFP, "divfp")}
             disabled={isStarted}
          />
        </div>
        <div>
          <label>Load FP Latency:</label>
          <input
            type="number"
            value={loadFPlatency}
            min={1}
            onChange={handleChange(setLoadFP, "loadfp")}
             disabled={isStarted}
          />
        </div>
        <div>
          <label>Store FP Latency:</label>
          <input
            type="number"
            value={storeFPlatency}
            min={1}
            onChange={handleChange(setStoreFP,"storefp")}
             disabled={isStarted}
          />
        </div>
      </div>

      <div>
        <h3>Integer Latency</h3>
        <div>
          <label>Add INT Latency:</label>
          <input
            type="number"
            value={addINTlatency}
            min={1}
            onChange={handleChange(setAddINTlatency, "addint")}
             disabled={isStarted}
          />
        </div>
        <div>
          <label>Sub INT Latency:</label>
          <input
            type="number"
            value={subINTlatency}
            min={1}
            onChange={handleChange(setSubINTlatency, "subint")}
             disabled={isStarted}
          />
        </div>
      </div>
    </div>

    <div className="container">
      <h2>Register File</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Qi</th>
          </tr>
        </thead>
        <tbody id="reservation-grid">
          {registerFile.map((register, index) => (
            <tr key={index}>
              <td>{register.name}</td>
              <td>{register.Qi}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div>
        <h3>Enter New Qi Values</h3>
        <div>
          {registerFile.map((register, index) => (
            <div key={index}>
              <label>{register.name}:</label>
              <input
                type="text"
                value={inputQi[index]} // Ensure the input is always controlled
                onChange={(e) => handleQiChange(index, e)}
              />
            </div>
          ))}
        </div>
        <button onClick={handleLoad}  disabled={isStarted}>Load</button>
      </div>
    </div>


    <div className="container">
      <h2>Register File 2</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Qi</th>
          </tr>
        </thead>
        <tbody id="reservation-grid">
          {intregisterFile.map((register, index) => (
            <tr key={index}>
              <td>{register.name}</td>
              <td>{register.Qi}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div>
        <h3>Enter New Qi Values</h3>
        <div>
          {intregisterFile.map((register, index) => (
            <div key={index}>
              <label>{register.name}:</label>
              <input
                type="text"
                value={inputQi[index]} // Ensure the input is always controlled
                onChange={(e) => handleQiChangeINT(index, e)}
              />
            </div>
          ))}
        </div>
        <button onClick={handleLoadINT}  disabled={isStarted}>Load</button>
      </div>
    </div>


      <h2>Enter Reservation and Buffer Sizes</h2>
      <form>
        <label>
          Load Buffer FP Size:
          <select
            value={loadBufferFPSize}
            disabled={isStarted}
            onChange={(e) => handleInputChange(e, setLoadBufferFPSize)}
          >
            {[...Array(10).keys()].map(i => (
              <option key={i+1} value={i+1}>{i+1}</option>
            ))}
          </select>
        </label>
        <br />
        <label>
          Store Buffer FP Size:
          <select
            value={storeBufferFPSize}
            disabled={isStarted}
            onChange={(e) => handleInputChange(e, setStoreBufferFPSize)}
          >
            {[...Array(10).keys()].map(i => (
              <option key={i+1} value={i+1}>{i+1}</option>
            ))}
          </select>
        </label>
        <br />
        <label>
          Reservation Add FP Size:
          <select
            value={reservationAddFPSize}
            disabled={isStarted}
            onChange={(e) => handleInputChange(e, setReservationAddFPSize)}
          >
            {[...Array(10).keys()].map(i => (
              <option key={i+1} value={i+1}>{i+1}</option>
            ))}
          </select>
        </label>
        <br />
        <label>
          Reservation Mult FP Size:
          <select
            value={reservationMultFPSize}
            disabled={isStarted}
            onChange={(e) => handleInputChange(e, setReservationMultFPSize)}
          >
            {[...Array(10).keys()].map(i => (
              <option key={i+1} value={i+1}>{i+1}</option>
            ))}
          </select>
        </label>
        <br />
        <label>
          Reservation Add INT Size:
          <select
            value={reservationAddIntSize}
            disabled={isStarted}
            onChange={(e) => handleInputChange(e, setReservationAddIntSize)}
          >
            {[...Array(10).keys()].map(i => (
              <option key={i+1} value={i+1}>{i+1}</option>
            ))}
          </select>
        </label>
      </form>
      {/*FP operations*/}
      <div className="container">
        <h2>FP Load Buffer Grid</h2>
        <table>
          <thead>
            <tr>
              <th>Time</th>
              <th>Name</th>
              <th>Busy</th>
              <th>Address</th>
            </tr>
          </thead>
          <tbody id="reservation-grid">
          {loadBufferFP.map((station, index) => (
                <tr key={index}>
                  <td>{station.Time}</td>
                  <td>{station.name}</td>
                  <td>{station.busy}</td>
                  <td>{station.address}</td>
                  
                </tr>
              ))}
          </tbody>
        </table>
      </div>
      <div className="container">
        <h2>FP Store Buffer Grid</h2>
        <table>
          <thead>
            <tr>
              <th>Time</th>
              <th>Name</th>
              <th>Busy</th>
              <th>Address</th>
              <th>V</th>
              <th>Q</th>
            </tr>
          </thead>
          <tbody id="reservation-grid">
          {storeBufferFP.map((station, index) => (
                <tr key={index}>
                  <td>{station.Time}</td>
                  <td>{station.name}</td>
                  <td>{station.busy}</td>
                  <td>{station.address}</td>
                  <td>{station.V}</td>
                  <td>{station.Q}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
      <div className="container">
        <h2>FP ADD Reservation Station Grid</h2>
        <table>
          <thead>
            <tr>
              <th>Time</th>
              <th>Name</th>
              <th>Busy</th>
              <th>Op</th>
              <th>Vj</th>
              <th>Vk</th>
              <th>Qj</th>
              <th>Qk</th>
              <th>A</th>
            </tr>
          </thead>
          <tbody id="reservation-grid">
          {reservationAddFP.map((station, index) => (
                <tr key={index}>
                  <td>{station.Time}</td>
                  <td>{station.name}</td>
                  <td>{station.busy}</td>
                  <td>{station.op}</td>
                  <td>{station.Vj}</td>
                  <td>{station.Vk}</td>
                  <td>{station.Qj}</td>
                  <td>{station.Qk}</td>
                  <td>{station.A}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
      <div className="container">
        <h2>FP MULT Reservation Station Grid</h2>
        <table>
          <thead>
            <tr>
              <th>Time</th>
              <th>Name</th>
              <th>Busy</th>
              <th>Op</th>
              <th>Vj</th>
              <th>Vk</th>
              <th>Qj</th>
              <th>Qk</th>
              <th>A</th>
            </tr>
          </thead>
          <tbody id="reservation-grid">
          {reservationMultFP.map((station, index) => (
                <tr key={index}>
                  <td>{station.Time}</td>
                  <td>{station.name}</td>
                  <td>{station.busy}</td>
                  <td>{station.op}</td>
                  <td>{station.Vj}</td>
                  <td>{station.Vk}</td>
                  <td>{station.Qj}</td>
                  <td>{station.Qk}</td>
                  <td>{station.A}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </body>
  )
}

export default page



