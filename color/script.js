
let button = document.getElementById('change')
let letters = '0123456789abcdef'
let display = document.getElementById('display')
let index = [1, 2, 3, 4, 5, 6]
let and = '#'
let value;
let body = document.getElementById('body')

button.addEventListener('click', (event) => {
    // generate random number
    index[0] = letters.charAt(Math.floor((Math.random() * 16)))

    index[1] = letters.charAt(Math.floor((Math.random() * 16)))

    index[2] = letters.charAt(Math.floor((Math.random() * 16)))

    index[3] = letters.charAt(Math.floor((Math.random() * 16)))

    index[4] = letters.charAt(Math.floor((Math.random() * 16)))

    index[5] = letters.charAt(Math.floor((Math.random() * 16)))

    let colorArray = []
    for (let x = 0; x < index.length; x++) {
        colorArray.push(index[x])
    }
    console.log(colorArray)
    colorArray = colorArray.toString()
    console.log(colorArray)
    let formatted = colorArray.replaceAll(',', '')
    display.textContent = and + formatted
    body.style.backgroundColor = display.textContent
})



// had an idea, instead of keeping the numbers and letters separated, I should combine them, and by doing that the color will truly be random 7:17

// had another idea, ill push all of the x values(letters and number) into an array called coloarray, this will store all of the values 7:20

// had a thought, could i put the indexes into a for loop and assign indexes like that 7:29

// so made a new variable called value, and it holds the index of the number, i need to figure out a way to get that value to represent a

// value from the letter string

// going to use the method CharAt to select a random value 7:41

// breakthrough moment: i chained methods on line 11, instead of just using the math floor and random method, i added CharAt
// and when the math methods returned a number i pulled a value from the letters string 7:45

// unexpected hiccup: it turns out that hexcodes have requirements, doing research 7:51

// 7:54: after researching it turns out the highest letter is going to be f, so i shortened the string to f,
// i also changed the math random to only go up to 16 and removed the + 1

// 8:04 i am now working on removing the commas from the string

// 8:07 removed the commas by using the replaceAll(',', '') method

// 8:13: set the display.textContent to be the new formatted array, i am now going to work on changing the background color of the whole page
// 8:19 finished, ended up having to give the body tag in html and id of body