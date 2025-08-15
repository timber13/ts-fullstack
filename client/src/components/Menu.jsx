
import React from 'react'
export default function Menu({activeTab, setActiveTab}){
  const Tab = ({id, children}) => (
    <button className={activeTab===id?'active':''} onClick={()=>setActiveTab(id)}>{children}</button>
  )
  return (
    <nav>
      <Tab id="resultats">Résultats</Tab>
      <Tab id="classement">Classement</Tab>
      <Tab id="photos">Photos</Tab>
    </nav>
  )
}
