import { Container, Input, Label, Button, InputGroup } from 'reactstrap';
import '../../App.css';
import { useState } from 'react';

function day2part1(inputStr){
    const lightOrder = "roygbv";
    let currentLight = "r";
    let count = 0;

    for (let i = 0; i < inputStr.length; i++){
        if (!lightOrder.includes(inputStr[i])){
            continue;
        }

        let diff = lightOrder.indexOf(currentLight) - lightOrder.indexOf(inputStr[i]);

        if (diff === 0){
            count += 6;
            continue;
        } else if (diff > 0){
            count += (6-diff);
            currentLight = inputStr[i];
            continue;
        } else if (diff < 0){
            count += Math.abs(lightOrder.indexOf(inputStr[i]) - lightOrder.indexOf(currentLight));
            currentLight = inputStr[i];
            continue;
        }
    }

    return count;
}

function day2part2(inputStr){
    const lightOrder = "roygbv";
    let currentLight = "r";
    let count = 0;

    const optimalPathOrder = "rvbgyo";
    const inputList = inputStr.split("");

    const orderedList = new Map([...optimalPathOrder].map((ch, i) => [ch, i]));
    const sortedList = [...inputList].sort((a,b) => orderedList.get(a) - orderedList.get(b));

    for (let i = 0; i < sortedList.length; i++){
        if (!lightOrder.includes(sortedList[i])){
            continue;
        }

        let diff = lightOrder.indexOf(currentLight) - lightOrder.indexOf(sortedList[i]);

        if (diff === 0){
            count += 6;
            continue;
        } else if (diff > 0){
            count += (6-diff);
            currentLight = sortedList[i];
            continue;
        } else if (diff < 0){
            count += Math.abs(diff)
            currentLight = sortedList[i]
            continue;
        }
    }

    return count;
}

function Day2(){
    const [puzzleInput, setPuzzleInput] = useState('');
    const [puzzleResult1, setPuzzleResult1] = useState('');
    const [puzzleResult2, setPuzzleResult2] = useState('');

    return(
        <>
            <Container>
                <h1 className="day-title">Day 2</h1>
                <Label>
                Your Input:
                    <Input
                    type="textarea"
                    name="inputLabel"
                    placeholder="Your input!"
                    rows={3}
                    onChange={(e) => {
                        e.target.style.height = 'auto';
                        e.target.style.height = `${e.target.scrollHeight}px`;
                        setPuzzleInput(`${e.target.value}`);
                    }}
                    />
                </Label>
                <Button onClick={() => {setPuzzleResult1(day2part1(puzzleInput)); setPuzzleResult2(day2part2(puzzleInput))}}>Go!</Button>
                <Label>Part 1: {puzzleResult1}</Label>
                <Label>Part 2: {puzzleResult2}</Label>
            </Container>
        </>
    )
}

export default Day2;