"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu } from "lucide-react"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <Image
              src="/images/logo-color.png"
              alt="Kognodemy"
              width={180}
              height={50}
              className="h-10 w-auto"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <NavigationMenu className="hidden md:flex">
            <NavigationMenuList className="space-x-4">
              <NavigationMenuItem>
                <Link href="/" legacyBehavior passHref>
                  <NavigationMenuLink className="group inline-flex h-10 w-max items-center justify-center rounded-lg bg-background px-6 py-2 text-base font-medium transition-all duration-200 hover:bg-purple-50 hover:text-purple-700 hover:scale-105 focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 cursor-pointer">
                    Inicio
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="h-10 px-6 text-base font-medium transition-all duration-200 hover:bg-purple-50 hover:text-purple-700 hover:scale-105 cursor-pointer">
                  Cursos
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid w-[400px] p-2">
                    <NavigationMenuLink asChild>
                      <Link
                        href="/courses"
                        className="group grid h-auto w-full items-center justify-start gap-1 rounded-md bg-background p-4 text-sm font-medium transition-all duration-200 hover:bg-purple-50 hover:text-purple-700 hover:scale-[1.02] focus:bg-accent focus:text-accent-foreground focus:outline-none cursor-pointer"
                      >
                        <div className="text-sm font-medium leading-none group-hover:underline">Todos los Cursos</div>
                        <div className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                          Explora nuestra oferta completa de cursos
                        </div>
                      </Link>
                    </NavigationMenuLink>
                    <NavigationMenuLink asChild>
                      <Link
                        href="/course/1"
                        className="group grid h-auto w-full items-center justify-start gap-1 rounded-md bg-background p-4 text-sm font-medium transition-all duration-200 hover:bg-purple-50 hover:text-purple-700 hover:scale-[1.02] focus:bg-accent focus:text-accent-foreground focus:outline-none cursor-pointer"
                      >
                        <div className="text-sm font-medium leading-none group-hover:underline">
                          Analítica de Datos con Power BI
                        </div>
                        <div className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                          Curso intensivo de 24 horas
                        </div>
                      </Link>
                    </NavigationMenuLink>
                    <NavigationMenuLink asChild>
                      <Link
                        href="/course/2"
                        className="group grid h-auto w-full items-center justify-start gap-1 rounded-md bg-background p-4 text-sm font-medium transition-all duration-200 hover:bg-purple-50 hover:text-purple-700 hover:scale-[1.02] focus:bg-accent focus:text-accent-foreground focus:outline-none cursor-pointer"
                      >
                        <div className="text-sm font-medium leading-none group-hover:underline">
                          Data Storytelling con Power BI
                        </div>
                        <div className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                          Aprende a contar historias con datos
                        </div>
                      </Link>
                    </NavigationMenuLink>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link href="/about" legacyBehavior passHref>
                  <NavigationMenuLink className="group inline-flex h-10 w-max items-center justify-center rounded-lg bg-background px-6 py-2 text-base font-medium transition-all duration-200 hover:bg-purple-50 hover:text-purple-700 hover:scale-105 focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 cursor-pointer">
                    Nosotros
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link href="/contact" legacyBehavior passHref>
                  <NavigationMenuLink className="group inline-flex h-10 w-max items-center justify-center rounded-lg bg-background px-6 py-2 text-base font-medium transition-all duration-200 hover:bg-purple-50 hover:text-purple-700 hover:scale-105 focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 cursor-pointer">
                    Contacto
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Button
              size="md"
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 px-8 py-3 h-12 uppercase font-semibold"
              asChild
            >
              <Link href="/courses">Ver Cursos</Link>
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="mt-4 mb-8">
                <Image src="/images/logo-color.png" alt="Kognodemy" width={180} height={50} className="h-10 w-auto" />
              </div>
              <nav className="flex flex-col space-y-4">
                <Link
                  href="/"
                  className="text-lg font-medium hover:text-purple-600 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  Inicio
                </Link>
                <Link
                  href="/courses"
                  className="text-lg font-medium hover:text-purple-600 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  Cursos
                </Link>
                <Link
                  href="/about"
                  className="text-lg font-medium hover:text-purple-600 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  Nosotros
                </Link>
                <Link
                  href="/contact"
                  className="text-lg font-medium hover:text-purple-600 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  Contacto
                </Link>
                <div className="pt-4 border-t">
                  <Button
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                    asChild
                  >
                    <Link href="/courses" onClick={() => setIsOpen(false)}>
                      Ver Cursos
                    </Link>
                  </Button>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
