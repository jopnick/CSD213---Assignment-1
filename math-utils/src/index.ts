   export function sum(numbers: number[] = []): number {
     if (numbers.length === 0) {
       return 0;
    }
        return numbers.reduce ((a,b)  => a + b)
    }// – total of all elements
   
   
    export function max(numbers: number[] = []): number {
      if (numbers.length === 0) {
        throw new Error("max requires at least one element");
      }
        return Math.max (...numbers)
    } // – largest element
    
    export function  min(numbers: number[] = []): number {
      if( numbers.length === 0) {
        throw new Error("min requires at least one element");
      }
      return numbers.reduce ((a,b) => (a < b)? a: b );
    }// – smallest element
   export function  average(numbers: number[] = []): number {
      const result = sum(numbers) / numbers.length;
        return result;
   }// – mean of the array
  // – middle value (or average of the two middle values for even‑length arrays)
  export function  median(numbers: number[] = []): number{ 
     if (numbers.length === 0) {
       throw new Error("median requires at least one element");
     }
     numbers.sort();
      if ( numbers.length % 2 === 0 ){
        const middle = Math.floor( numbers.length/2);
        return average([numbers[middle], numbers[middle-1]]);
      } else {
        const middle = Math.floor( numbers.length/2);
        return numbers[middle];
      }
  }
    