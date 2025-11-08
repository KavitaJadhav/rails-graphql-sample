import { useMutation } from '@apollo/client'
import { LOGIN } from '../graphql/queries'
import React, { useState } from 'react'

export default function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [login] = useMutation(LOGIN)

    const handle = async (e: React.FormEvent) => {
        e.preventDefault()
        const { data } = await login({ variables: { email, password } })
        if (data?.login?.token) {
            localStorage.setItem('token', data.login.token)
            window.location.href = '/'
        } else {
            alert('Login failed: ' + data.login.errors.join(', '))
        }
    }

    return (
        <form onSubmit={handle}>
            <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="email" />
            <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="password" />
            <button>Log in</button>
        </form>
    )
}
