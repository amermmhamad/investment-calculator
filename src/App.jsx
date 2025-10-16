import UserInput from './components/UserInput';
import Results from './components/Results';
import { useState } from 'react';

function App() {
  const [userInput, setUserInput] = useState({
    initialInvestment: 10000,
    annualInvestment: 1200,
    expectedReturns: 6,
    duration: 10,
  })

  const userInputIsValid = userInput.duration >= 1;

  function handleChange(inputIdentifier, newValue) {
    setUserInput((prevUserInput) => {
      return {
        ...prevUserInput,
        [inputIdentifier]: +newValue,
      };
    });
  }


  return (
    <div>
      <UserInput userInput={userInput} onChange={handleChange} />
      {!userInputIsValid && <p className='center'>Please enter duration number that is greater than zero!</p>}
      {userInputIsValid && <Results input={userInput} />}
    </div>
  );
}

export default App;
