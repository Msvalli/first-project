/*import React, { Component } from 'react'

export class App extends Component {
  state={
    number:0,
  }
  increase=() =>{
    this.setState({number: this.state.number+1});
  }
  decrease=() =>{
    if(this.state.number>0)
    this.setState({number: this.state.number-1});
  }

  render() {
    let mains={
      display:'flex',
      justifyContent:'center',
      backgroundColor:'lightBlue',
      alignItems:'center',
      fontSize:'14cap',
      position:'fixed',
      width:'100%',
      gap:'30px',
      padding:'10px'
    }
    let buttons={
      border:'2px',
      borderRadius:'10px',
      backgroundColor: 'grey',
      color: 'white',
      height: '40px',
      width:'80px'

    }
    return (
      <div style={mains}>
        <button style={buttons} onClick={this.increase}>Add</button>
        <h1>{this.state.number}</h1>
        <button style={buttons} onClick={this.decrease}>Subract</button>
      </div>
    );
  }
}

export default App*/
import React, { useState } from 'react'

function App() {
  let [number,setValue] = useState(0);
  let increament = ()=>{
    setValue(number+1);
  }
  let decreament = ()=>{
    if(number>0){
     setValue(number-1);
  }
}
let mains={
      display:'flex',
      justifyContent:'center',
      backgroundColor:'lightBlue',
      alignItems:'center',
      fontSize:'14cap',
      position:'fixed',
      width:'100%',
      gap:'30px',
      padding:'10px'
    }
    let buttons={
      border:'2px',
      borderRadius:'10px',
      backgroundColor: 'grey',
      color: 'white',
      height: '40px',
      width:'80px'

    }
  return (
   <div style={mains}>
    <button style={buttons} onClick={increament}>Add</button>
        <h1>{number}</h1>
        <button style={buttons} onClick={decreament}>Subract</button>
   </div>
  )
}

export default App