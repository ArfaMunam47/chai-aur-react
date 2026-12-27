import { createContext } from "react"
export const dataContext=createContext()
const Usercontext = ({children}) => {
    const name='arfa'

  return (
    <><dataContext.Provider value={name}>
        {children}</dataContext.Provider></>
  )
}

export default Usercontext