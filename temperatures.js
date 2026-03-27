let daily_temperatures = [30,38,30,36,35,40,28];
let output = [];

for(let i = 0; i < daily_temperatures.length; i++){
    let steps = 0;
    for (let j = i+1; j < daily_temperatures.length; j++){
        if (daily_temperatures[j] > daily_temperatures[i]){
            steps = j - i;
            break;
        }
    }
    output.push(steps);
}

console.log(output)