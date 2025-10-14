function direction(facing, turn){
 let directions = {
  "N": 0,
  "NE": 45,
  "E": 90,
  "SE": 135,
  "S": 180,
  "SW": 225,
  "W": 270,
  "NW": 315
};


  const checkTurn = (turn) => {
    if(turn > 1080 || turn < -1080){
      return "notvalid"
    } else if (turn > 360){
      let newTurn = turn;
      while(newTurn > 360){
        newTurn -= 360
      }
      return newTurn
    } else if (turn < 0){
      let newTurn = turn;
      while(newTurn < 0){
        newTurn += 360
      }
      return newTurn
    } else {
      return turn
    }
  }

  let checked = checkTurn(turn)


  let point = directions[facing]
  let newDir = (point + checked) % 360
  if (newDir < 0) newDir += 360

  let result = Object.keys(directions).filter(
    e => directions[e] === newDir
  )[0]

  return result || "notvalid"
}