'use client'

import * as React from "react"
import { useState, useEffect } from "react"
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu"
import { User, Settings, LogOut } from "lucide-react"
import { useRouter } from "next/navigation"
import { authService } from "@/app/features/auth/services/auth.service"

export function ProfileDropdown() {
  const router = useRouter()
  const [userInfo, setUserInfo] = useState({
    name: '',
    email: ''
  })
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchUserInfo = async () => {
      try {
        const user = await authService.getCurrentUser()
        setUserInfo({
          name: `${user.firstName || ''} ${user.lastName || ''}`.trim(),
          email: user.email || ''
        })
      } catch (error) {
        console.error('Failed to fetch user info:', error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchUserInfo()
  }, [])

  const handleLogout = () => {
    authService.logout()
    router.push('/')
  }

  const handleProfile = () => {
    router.push('/profile')
  }

  const handleSettings = () => {
    router.push('/settings')
  }

  // Get first letter of name for avatar
  const getInitials = () => {
    if (userInfo.name && userInfo.name.trim() !== '') {
      return userInfo.name.charAt(0).toUpperCase()
    }
    return 'U'
  }

  return (
    <div className="relative">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-primary hover:bg-white hover:text-primary/80 border border-primary/10 cursor-pointer">
            {isLoading ? (
              <div className="h-4 w-4 rounded-full bg-primary/30 animate-pulse"></div>
            ) : (
              <div className="text-sm font-medium">{getInitials()}</div>
            )}
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <div className="flex items-center justify-start gap-2 p-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
              {isLoading ? (
                <div className="h-5 w-5 rounded-full bg-primary/30 animate-pulse"></div>
              ) : (
                <div className="text-sm font-medium">{getInitials()}</div>
              )}
            </div>
            <div className="space-y-1">
              {isLoading ? (
                <>
                  <div className="h-4 w-24 animate-pulse rounded bg-primary/20"></div>
                  <div className="h-3 w-32 animate-pulse rounded bg-primary/10"></div>
                </>
              ) : (
                <>
                  <p className="text-sm font-medium leading-none">{userInfo.name}</p>
                  <p className="text-xs leading-none text-muted-foreground">{userInfo.email}</p>
                </>
              )}
            </div>
          </div>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={handleProfile} className="cursor-pointer">
            <User className="mr-2 h-4 w-4" />
            <span>Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem onClick={handleSettings} className="cursor-pointer">
            <Settings className="mr-2 h-4 w-4" />
            <span>Settings</span>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-red-600 focus:text-red-600">
            <LogOut className="mr-2 h-4 w-4" />
            <span>Logout</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
