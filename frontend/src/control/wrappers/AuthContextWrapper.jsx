/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useState, useEffect, useMemo } from "react"

export const authContext = createContext()


const AuthContextWrapper = ({children}) => {

    const getStoredUserData = () => {
        try {
            const stored = JSON.parse(localStorage.getItem('userData'))

            if (stored && Date.now() < stored.expirationUnixMillis) {
                return stored
            }

            localStorage.removeItem('userData')
            return null
        } catch {
            localStorage.removeItem('userData')
            return null
        }
    }

    const [userData, setUserData] = useState(getStoredUserData)

    const isLoggedIn = Boolean(userData)

    const internalLogin = useCallback((newData) => {
        setUserData(newData)

        localStorage.setItem(
            'userData',
            JSON.stringify(newData)
        )
    }, [])

    const internalLogout = useCallback(() => {
        setUserData(null)
        localStorage.removeItem('userData')
    }, [])

    useEffect(() => {
        if (!userData) return

        const remainingTime =
            userData.expirationUnixMillis - Date.now()


        const timeoutId = setTimeout(
            internalLogout,
            Math.max(0, remainingTime)
        )

        return () => clearTimeout(timeoutId)

    }, [userData, internalLogout])

    const contextValue = useMemo(() => ({
        isLoggedIn,
        userData,
        internalLogin,
        internalLogout
    }), [
        isLoggedIn,
        userData,
        internalLogin,
        internalLogout
    ])

  return (
        <authContext.Provider value={{contextValue}}>
            {children}
        </authContext.Provider>

  )
}

export default AuthContextWrapper