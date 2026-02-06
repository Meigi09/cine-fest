export const movie = 
[
  {
    id: "m1",
    title: "Black Panther",    
    ...seat
  },
];


export const ticket = 
[
  {
    ticketId: "TICK-9921",
    movieId: "m1",
    customerName: "Alice",
    seats: seat,    
    status: "confirmed",
  },
];

export const seat = [
  {
    seatId:'',
    ...seatCategory,
    occupied:false
  }
]

export const seatCategory =[
  {
    categoryId:'',
    type:'',
    price:''
  }
]