// // task1
    //     const operation1 = new Promise((resolve) => {
    //     setTimeout(() => {
    //         console.log("Operation 1 Complete");
    //         resolve();
    //     }, 2000);
    // });

    // const operation2 = operation1.then(() => {
    //     return new Promise ((resolve) => {
    //         setTimeout(() => {
    //             console.log("Operation 2 Complete");
    //             resolve();
    //         }, 2000);
    //     });
    // });

    // operation2.then(() => {
    //     console.log("All Operations Done");
    // });
    
// const operation1 = new Promise((resolve) => {
//     setTimeout(() => {
//         console.log("Operation 1 Complete");
//         res="Operation 1 Complete";
//         resolve(res);
//     }, 2000);});
//     operation1.then((res) => {
//         console.log(res);
//         return new Promise((resolve) => {
//             setTimeout(() => {
//                 console.log("Operation 2 Complete");
//                 res="Operation 2 Complete";
//                 resolve(res);
//             }, 2000);
//         });
//     })

    //task2
// const promise1 = new Promise((resolve) => {
//     setTimeout(() => {
//         console.log("Promise 1 Complete");
//         resolve();
//     }, 1000);
// });
// const promise2 = new Promise((resolve) => {
//     setTimeout(() => {
//         console.log("Promise 2 Complete");
//         resolve();
//     }, 2000);
// });
// const promise3 = new Promise((resolve) => {
//     setTimeout(() => {
//         console.log("Promise 3 Complete");
//         resolve();
//     }, 3000);
// });
// Promise.all([promise1, promise2, promise3]).then(() => {
//     console.log("All Promises Complete");
// });
// Promise.race([promise1, promise2, promise3]).then(() => {
//     console.log("First Promise Complete");
// });

//task3
// async function fetchAndProcessData() {
//     try {
//         const response = await fetch('https://reqres.in/api/products');
//         if (!response.ok) 
//             throw new Error(`HTTP error! status: ${response.status}`);
//         const data = await response.json();
//         console.log('Fetched Data:', data);
//     } catch (error) {
//         console.error('Error fetching or processing data:', error);
//     }
// }
// fetchAndProcessData();

// //task4
// const person = {
//     name: "Ahmed",
//     age: 23,
//     city: "luxor",
//     [Symbol.iterator]() {
//       const keys = Object.keys(this);
//       let index = 0;
//       return {
//         next: () => {
//           if (index < keys.length) {
//             const key = keys[index];
//             const value = this[key];
//             index++;
//             return {
//               value: { key, value },
//               done: false
//             };
//           } else {
//             return { done: true };
//           }
//         }
//       };
//     }
//   };
//   for(const { key, value } of person) {
//     console.log(`${key}: ${value}`);
//   } 
//   console.log(person); 
