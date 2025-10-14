function generateHashtag(str) {
  str = str.trim();
  if (str.length === 0) return false;

  let words = str.split(" ").map(e => {
    if (e === "") return ""; 
    return e.charAt(0).toUpperCase() + e.slice(1).toLowerCase();
  });

  str = "#" + words.join("");

  if (str.length > 140) return false;

  return str;
}