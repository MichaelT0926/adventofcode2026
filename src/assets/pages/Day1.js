import NavbarComponent from '../components/Navbar';
import { Container, Label, Input, Button } from 'reactstrap';
import '../../App.css';
import React, { useState } from 'react';

function day1part1(puzzleInput) {
    const inputList = puzzleInput.split(" ").sort();
    const filteredAndSorted = sortByFreq(inputList).filter((item, index) => inputList.indexOf(item) === index);
    const puzzleResult = parseInt(filteredAndSorted.at(-1)) * parseInt(filteredAndSorted.at(-2)) * parseInt(filteredAndSorted.at(-3));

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

function Day1() {
    const [puzzleInput, setPuzzleInput] = useState('');
    const [puzzleResult, setPuzzleResult] = useState('');
    
    return (
        <>
            <NavbarComponent />
            <Container>
                <Label>
                    Your Input:
                    <Input
                    type="text"
                    name="inputLabel"
                    placeholder="Your input!"
                    onChange={(e) => setPuzzleInput(`${e.target.value}`)}
                    />
                </Label>
                <Button onClick={ () => setPuzzleResult(day1part1(puzzleInput))}>Go!</Button>
                <Label>{puzzleResult}</Label>
            </Container>
        </>
    )
}


export default Day1;