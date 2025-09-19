import './App.css'

function App() {
  return (
    <>
    <h1>React Core  </h1>
      <Person></Person>  {/* ক্যাপিটাল P */}
      <Person></Person>  {/* ক্যাপিটাল P */}
      <Person></Person>  {/* ক্যাপিটাল P */}
      <Person></Person>  {/* ক্যাপিটাল P */} 
      <Sports></Sports>
      <Student></Student>
      <Student></Student>
      <Developer name='Mi' tech='java'></Developer>
      <Developer name='mim' tech= 'python'></Developer>
      <Developer name='sumaiyamim' tech= 'js'></Developer>
      <Player name="tamim" runs="5000"></Player>
      <Player name="mushi" runs="5000"></Player>
      <Salami even="ROja Eid" amount="500"></Salami>
      <Salami even="Graduation"></Salami>
    </>
  )
}

function Salami ({even, amount =0}) {
  return(
    <div className='student'>
      <p>Salami: {even} </p>
      <p>Amount: {amount} </p>
    </div>
  )
}




// কম্পোনেন্টের নাম ক্যাপিটাল দিয়ে শুরু করতে হবে
function Person() {
  // ver o thackte pare
  const age = 25;
  const name = 'Mim';

  // var declare
  const personStyle = {
    color:'red',
    textAlign: 'right'
  }
  return (
    <p id='' title='tooltip' style={personStyle}>I am person: {name} {age} </p>
  )
}

// const {name, tech} = {name: 'Mi', tech: 'java'}


function Developer (props) {
  console.log(props);
  return (
    <div style={{
      border: '2px solid green', 
      borderRadius: '20px',
      padding: '10px'
      
    }}>
      <h3>Developer: {props.name} </h3>
      <h3>Technology: {props.tech}</h3>
    </div>
  )
}
// ata na kore
// const props = {name: 'tamim', runs: '5000'}
// ata korbo Kintu onno niyome
// const {name, tech} = {name: 'Mi', tech: 'java'}

// distractaring = props object ta asbe akane name name je ki ta ase kia er man ta name namer er modde set hoi jabe... Atai Distractaring er khela,, Akhane Distractaring kora many holo Dan pade jeta ase seitar name namer jeta ase seta man ta {name, tech} ei var e set hobe

function Player ({name, runs}) {
  return(
    <div className='student'>
      {/* {props.name} na like Dainamic bace {name} like dibo */}
      <h3>Name: {name} </h3>
      <p>Runs: {runs} </p>
    </div>
  )
}

function Student (){
  return (
    <div className='student'>
      <p>Name:</p>
      <p>Dept:</p>
    </div>
  )
}


function Sports (){
  return(
    <div>
      <h3>Cricket</h3>
      <ui>
        <li>Kola</li>
        <li>Komola</li>
      </ui>
      <p>Playing and loosing  </p>
    </div>
  )
}
export default App
