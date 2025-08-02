import logo from './logo.svg';
import './App.css';
import { tabs } from './Data/tabs';
import { useState } from 'react';

function App() {
  let[activeTabs,setactiveTabs]=useState(0)
  let [activeContent,setActiveContent]=useState(tabs[0])
  let changeData=(index)=>{
    setactiveTabs(index)
    setActiveContent(tabs[index])
  }

  return (
    <div className="App">
      <div className='back'>
      <div className='tabsOuter'>
      <h1 style={{textAlign:'left'}}>
        Law Prep Vision Mission and Values 
      </h1>
      <ul>
        {tabs.map((tabsItems,index )=>{
          return(
            <li >
          <button onClick={()=>changeData(index)} className={activeTabs==index ?'activeButton':''}>{tabsItems.title}</button>
        </li>
          )
        })}
      </ul>
      {
      activeContent!==undefined ? 
      <p>
          {activeContent.description}
        </p>
        :
        ''
    }
      </div>
      </div>
    </div>
  );
}

export default App;
