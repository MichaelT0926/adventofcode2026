import { Container, Label, Input, Button } from 'reactstrap';
import '../../App.css';
import { useState } from 'react';

function day1part1(inputList) {
    const filteredAndSorted = sortByFreq(inputList).filter((item, index) => inputList.indexOf(item) === index);
    const puzzleResult = parseInt(filteredAndSorted.at(-1)) * parseInt(filteredAndSorted.at(-2)) * parseInt(filteredAndSorted.at(-3));

    return(puzzleResult);
}

function day1part2(inputList) {
    const filteredAndSorted = sortByFreq(inputList).filter((item, index) => inputList.indexOf(item) === index);
    const puzzleResult = parseInt(filteredAndSorted.at(0)) * parseInt(filteredAndSorted.at(1)) * parseInt(filteredAndSorted.at(2));

    return(puzzleResult);
}

function sortByFreq(arr) {
    const freqMap = new Map();
    arr.forEach(num => {
        freqMap.set(num,
                (freqMap.get(num) || 0) + 1)
    });

    return arr.sort((a, b) => {
        if (freqMap.get(a) !== freqMap.get(b)) {
            return freqMap.get(a)
                        - freqMap.get(b);
        } else{
            return a-b;
        }
    });
}

function removeNull(val) {
    if (val.match(/^\d/)){
        return val;
    }
}

function listify(puzzleInput){
    return puzzleInput.split("\n").filter(removeNull).sort();
}

function Day1() {
    const [puzzleInput, setPuzzleInput] = useState('');
    const [puzzleResult1, setPuzzleResult1] = useState('');
    const [puzzleResult2, setPuzzleResult2] = useState('');
    
    return (
        <>
            <Container>
                <h1 className="day-title">Day 1</h1>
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
                <Button onClick={() => {setPuzzleResult1(day1part1(listify(puzzleInput))); setPuzzleResult2(day1part2(listify(puzzleInput)));}}>Go!</Button>
                <Label>Part 1: {puzzleResult1}</Label>
                <Label>Part 2: {puzzleResult2}</Label>
            </Container>
        </>
    )
}


export default Day1;