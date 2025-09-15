//crud => create read update delete
//create
let arr = [1,2,3,4,5];

//read
//chỉ số của mảng [0,n-1] với n là độ dài của mảng
console.log(arr[4]);
//duyệt qua tất cả phần tử trong mảng
for(let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
}

//update    
arr[2] = 10;
console.log(arr)