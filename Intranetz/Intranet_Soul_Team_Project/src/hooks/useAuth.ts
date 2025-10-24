import { useState, useEffect } from 'react'
import { User } from '@types'

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate authentication check
    const checkAuth = async () => {
      try {
        // In a real app, this would check for a valid token
        const token = localStorage.getItem('auth_token')
        
        if (token) {
          // Simulate API call to verify token
          await new Promise(resolve => setTimeout(resolve, 1000))
          
          // Mock user data
          const mockUser: User = {
            id: '1',
            username: 'johndoe',
            email: 'john@company.com',
            firstName: 'John',
            lastName: 'Doe',
            role: 'admin',
            souls: [],
            isActive: true,
            lastLogin: new Date(),
            createdAt: new Date('2024-01-01'),
            updatedAt: new Date(),
          }
          
          setUser(mockUser)
          setIsAuthenticated(true)
        } else {
          setIsAuthenticated(false)
        }
      } catch (error) {
        console.error('Authentication error:', error)
        setIsAuthenticated(false)
      } finally {
        setIsLoading(false)
      }
    }

    checkAuth()
  }, [])

  const login = async (email: string, password: string) => {
    try {
      setIsLoading(true)
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock authentication
      if (email === 'john@company.com' && password === 'password') {
        const token = 'mock_jwt_token_' + Date.now()
        localStorage.setItem('auth_token', token)
        
        const mockUser: User = {
          id: '1',
          username: 'johndoe',
          email: 'john@company.com',
          firstName: 'John',
          lastName: 'Doe',
          role: 'admin',
          souls: [],
          isActive: true,
          lastLogin: new Date(),
          createdAt: new Date('2024-01-01'),
          updatedAt: new Date(),
        }
        
        setUser(mockUser)
        setIsAuthenticated(true)
        return { success: true }
      } else {
        return { success: false, error: 'Invalid credentials' }
      }
    } catch (error) {
      console.error('Login error:', error)
      return { success: false, error: 'Login failed' }
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    localStorage.removeItem('auth_token')
    setUser(null)
    setIsAuthenticated(false)
  }

  const updateUser = (updatedUser: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...updatedUser })
    }
  }

  return {
    user,
    isAuthenticated,
    isLoading,
    login,
    logout,
    updateUser,
  }
}




