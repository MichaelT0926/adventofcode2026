import { useState } from "react";
import { Input, Container, Button, Label } from "reactstrap";

function day3part1(inputList){
  let count = 0;

  for (let y = 0; y < inputList.length; y++) {

    for (let x = 0; x < inputList[y].length; x++) {

      if (inputList[y][x] === "#") {

        for (let remainingX = 1; remainingX < inputList[y].length - x; remainingX++) {

          if (inputList[y][remainingX+x] === "#"){

            let dist = remainingX;

            if (y+dist > inputList.length-1 || x+dist > inputList[y].length-1){

              continue;

            }

            if (inputList[y+dist][x] === "#") {

              if (inputList[y+dist][x+dist] === "#") {

                count += 1;

              }

            }

          }

        }

      }

    }

  }

  return(count);

}


function day3part2(inputList){
    let count = 0;

    for (let y1 = 0; y1 < inputList.length; y1++){
        for (let x1 = 0; x1 < inputList[y1].length; x1++){
            if (inputList[y1][x1] === "#") {
                for (let y2 = y1; y2 < inputList.length; y2++){
                    for (let x2 = x1+1; x2 < inputList[y1].length; x2++){
                        if (inputList[y2][x2] == "#"){
                            let diffX = x2-x1;
                            let diffY = y2-y1;

                            if (y1 + diffY > inputList.length-1 || y1 + diffX + diffY > inputList.length-1 || x1 + diffX > inputList[y1].length-1 || x1 - diffY < 0){
                                continue;
                            }

                            if (inputList[y1+diffY][x1+diffX] === "#"){
                                if (inputList[y1+diffX][x1-diffY] === "#"){
                                    if (inputList[y1+diffX+diffY][x1-diffY+diffX] === "#")
                                        count += 1;
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    return count;
}
 

function rawToList(inputRaw){

  let final = []

  let temp = inputRaw.split("\n");

  for (let i = 0; i < temp.length; i++){

    final.push(temp[i].split(""));

  }

  return final;

}

 

function Day3 (){
    const [puzzleInput, setPuzzleInput] = useState('');
    const [puzzleResult1, setPuzzleResult1] = useState('');
    const [puzzleResult2, setPuzzleResult2] = useState('');

    return (
        <>
            <Container>
                <h1 className="day-title">Day 3</h1>
                <Label>
                    Your Input:
                    <Input
                    type="textarea"
                    name="inputLabel"
                    placeholder="Your input!"
                    rows={3}
                    onChange={(e) => {
                        e.target.style.height = 'auto';
                        e.target.style.height = `${e.target.scrollHeigh}px`;
                        setPuzzleInput(`${e.target.value}`);
                    }}
                    />
                </Label>
                <Button onClick={() => {setPuzzleResult1(day3part1(rawToList(puzzleInput))); setPuzzleResult2(day3part2(rawToList(puzzleInput)))}}>Go!</Button>
                <Label>Part 1: {puzzleResult1}</Label>
                <Label>Part 2: {puzzleResult2}</Label>
            </Container>
        </>
    )
}

 

export default Day3;