// JSON 4. Create an object for your favorite movie (title, year, genres array, ratings object). Stringify it pretty-printed
//  with 2-space indent, then parse it back and print one nested value.
//  5. Wrap JSON.parse of an invalid string in try/catch (sneak preview of error handling) and print a friendly message instead of crashing. 
// 6. Use the stringify→parse round trip to make a copy of an object, change the copy, and prove the original is untouched.

const favMovie={
    title: "The Matrix",    
year: 1999,
genres:["Mystery"],
ratings:{
    star:"5star"

},


}
//Stringify
const favomovie = JSON.stringify(favMovie, null, 3)
console.log(favomovie)

//Parse
const fmovie = JSON.parse(favomovie)
console.log(fmovie)
//nested value
console.log(fmovie.ratings.star)

//Wrap JSON
const invalidJSON = '{"title": "Inception", "year": 2010';

try {
  // 2. Attempt to parse the broken string
  const movie = JSON.parse(invalidJSON);
  console.log("Success:", movie);
} catch (error) {
  // 3. Handle the error gracefully if parsing fails
  console.log("Oops! We couldn't read the movie data because the format is broken.");
}


// 6. Use the stringify→parse round trip to make a copy of an object, change the copy, and prove the original is untouched.

