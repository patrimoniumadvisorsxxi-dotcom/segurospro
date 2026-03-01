'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { Calendar } from '@/components/ui/calendar';
import { Separator } from '@/components/ui/separator';
import { toast } from '@/hooks/use-toast';
import { 
  Calculator, Heart, Shield, PiggyBank, Users, Target, CalendarDays, 
  MessageSquare, Bot, FileText, Lock, Check, Star, Menu, X, 
  Phone, Mail, MapPin, ChevronRight, TrendingUp, DollarSign, 
  UserPlus, Send, Copy, Download, Plus, Trash2, Edit, Eye
} from 'lucide-react';

// Types
interface Prospect {
  id: string;
  name: string;
  email: string;
  phone: string;
  stage: string;
  insuranceType: string;
  notes: string;
  createdAt: string;
}

interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  type: string;
  clientName: string;
  notes: string;
}

// App configurations
const apps = [
  {
    id: 'life-insurance',
    name: 'Calculadora de Seguro de Vida',
    description: 'Estima primas y coberturas para proteger a tu familia',
    icon: Heart,
    category: 'calculators',
    isPremium: false,
  },
  {
    id: 'medical-insurance',
    name: 'Calculadora de Gastos Médicos',
    description: 'Calcula coberturas y primas para salud',
    icon: Shield,
    category: 'calculators',
    isPremium: false,
  },
  {
    id: 'dotal-plans',
    name: 'Calculadora de Planes Dotales',
    description: 'Proyecta ahorro a plazo con beneficios',
    icon: PiggyBank,
    category: 'calculators',
    isPremium: true,
  },
  {
    id: 'retirement',
    name: 'Calculadora de Retiro',
    description: 'Simula pensiones y ahorro para jubilación',
    icon: TrendingUp,
    category: 'calculators',
    isPremium: true,
  },
  {
    id: 'crm',
    name: 'CRM de Prospectos',
    description: 'Gestiona clientes potenciales y embudo de ventas',
    icon: Users,
    category: 'prospecting',
    isPremium: true,
  },
  {
    id: 'needs-analysis',
    name: 'Análisis de Necesidades',
    description: 'Detecta necesidades de seguros del cliente',
    icon: Target,
    category: 'prospecting',
    isPremium: true,
  },
  {
    id: 'agenda',
    name: 'Agenda Inteligente',
    description: 'Calendario con recordatorios y seguimientos',
    icon: CalendarDays,
    category: 'productivity',
    isPremium: false,
  },
  {
    id: 'messages',
    name: 'Asistente de Mensajes',
    description: 'Genera mensajes personalizados para clientes',
    icon: MessageSquare,
    category: 'productivity',
    isPremium: true,
  },
  {
    id: 'chatbot',
    name: 'Asistente IA de Seguros',
    description: 'Chatbot especializado en seguros mexicanos',
    icon: Bot,
    category: 'ai',
    isPremium: true,
  },
  {
    id: 'proposals',
    name: 'Generador de Propuestas',
    description: 'Crea propuestas comerciales profesionales',
    icon: FileText,
    category: 'ai',
    isPremium: true,
  },
];

// Main Page Component
export default function SegurosProPage() {
  const { user, isAuthenticated, isPremium, login, logout, upgradeToPremium } = useAuth();
  const [activeSection, setActiveSection] = useState('home');
  const [selectedApp, setSelectedApp] = useState<string | null>(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);

  // Login form state
  const [loginForm, setLoginForm] = useState({ name: '', email: '' });

  // Payment form state
  const [paymentForm, setPaymentForm] = useState({
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
  });

  const handleLogin = () => {
    if (loginForm.name && loginForm.email) {
      login(loginForm.email, loginForm.name);
      setIsLoginOpen(false);
      setLoginForm({ name: '', email: '' });
      toast({ title: '¡Bienvenido!', description: `Hola ${loginForm.name}, has iniciado sesión correctamente.` });
    }
  };

  const handlePayment = () => {
    if (paymentForm.cardNumber && paymentForm.cardName && paymentForm.expiry && paymentForm.cvv) {
      upgradeToPremium();
      setIsPaymentOpen(false);
      setPaymentForm({ cardNumber: '', cardName: '', expiry: '', cvv: '' });
      toast({ title: '¡Suscripción activada!', description: 'Ya tienes acceso a todas las herramientas premium.' });
    }
  };

  const handleAppClick = (appId: string) => {
    const app = apps.find(a => a.id === appId);
    if (app?.isPremium && !isPremium) {
      setIsUpgradeModalOpen(true);
    } else {
      setSelectedApp(appId);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Shield className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-slate-800">SegurosPro</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <button onClick={() => setActiveSection('home')} className="text-slate-600 hover:text-blue-600 transition-colors">Inicio</button>
              <button onClick={() => setActiveSection('tools')} className="text-slate-600 hover:text-blue-600 transition-colors">Herramientas</button>
              <button onClick={() => setActiveSection('pricing')} className="text-slate-600 hover:text-blue-600 transition-colors">Precios</button>
            </nav>

            <div className="hidden md:flex items-center gap-4">
              {isAuthenticated ? (
                <div className="flex items-center gap-3">
                  {isPremium && <Badge className="bg-gradient-to-r from-amber-500 to-orange-500">Premium</Badge>}
                  <span className="text-sm text-slate-600">{user?.name}</span>
                  <Button variant="outline" size="sm" onClick={logout}>Salir</Button>
                </div>
              ) : (
                <Dialog open={isLoginOpen} onOpenChange={setIsLoginOpen}>
                  <DialogTrigger asChild>
                    <Button>Iniciar Sesión</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Iniciar Sesión</DialogTitle>
                      <DialogDescription>Ingresa tus datos para acceder a tu cuenta</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Nombre</Label>
                        <Input id="name" value={loginForm.name} onChange={(e) => setLoginForm({...loginForm, name: e.target.value})} placeholder="Tu nombre" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" value={loginForm.email} onChange={(e) => setLoginForm({...loginForm, email: e.target.value})} placeholder="tu@email.com" />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button onClick={handleLogin}>Entrar</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              )}
            </div>

            {/* Mobile menu button */}
            <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-slate-200">
              <nav className="flex flex-col gap-4">
                <button onClick={() => { setActiveSection('home'); setIsMobileMenuOpen(false); }} className="text-slate-600 hover:text-blue-600">Inicio</button>
                <button onClick={() => { setActiveSection('tools'); setIsMobileMenuOpen(false); }} className="text-slate-600 hover:text-blue-600">Herramientas</button>
                <button onClick={() => { setActiveSection('pricing'); setIsMobileMenuOpen(false); }} className="text-slate-600 hover:text-blue-600">Precios</button>
                {!isAuthenticated && (
                  <Button onClick={() => { setIsLoginOpen(true); setIsMobileMenuOpen(false); }} className="w-full">Iniciar Sesión</Button>
                )}
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main>
        {activeSection === 'home' && <HomeSection onExplore={() => setActiveSection('tools')} />}
        {activeSection === 'tools' && <ToolsSection onAppClick={handleAppClick} />}
        {activeSection === 'pricing' && <PricingSection onSubscribe={() => setIsPaymentOpen(true)} />}
      </main>

      {/* App Modal */}
      {selectedApp && (
        <AppModal 
          appId={selectedApp} 
          onClose={() => setSelectedApp(null)} 
          isPremium={isPremium}
        />
      )}

      {/* Upgrade Modal */}
      <Dialog open={isUpgradeModalOpen} onOpenChange={setIsUpgradeModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Lock className="h-5 w-5 text-amber-500" />
              Función Premium
            </DialogTitle>
            <DialogDescription>
              Esta herramienta está disponible solo para usuarios premium. ¡Actualiza tu cuenta por solo $150 MXN/mes!
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg p-6 text-center">
              <div className="text-3xl font-bold">$150 MXN</div>
              <div className="text-blue-100">por mes</div>
              <ul className="mt-4 text-sm text-left space-y-2">
                <li className="flex items-center gap-2"><Check className="h-4 w-4" /> Acceso a las 10 herramientas</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4" /> Asistente IA ilimitado</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4" /> Generador de propuestas PDF</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4" /> Soporte prioritario</li>
              </ul>
            </div>
          </div>
          <DialogFooter className="flex gap-2">
            <Button variant="outline" onClick={() => setIsUpgradeModalOpen(false)}>Cancelar</Button>
            <Button onClick={() => { setIsUpgradeModalOpen(false); setIsPaymentOpen(true); }}>Suscribirse</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Payment Modal */}
      <Dialog open={isPaymentOpen} onOpenChange={setIsPaymentOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Completar Suscripción</DialogTitle>
            <DialogDescription>Ingresa los datos de tu tarjeta para activar tu plan Premium</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="cardNumber">Número de Tarjeta</Label>
              <Input id="cardNumber" value={paymentForm.cardNumber} onChange={(e) => setPaymentForm({...paymentForm, cardNumber: e.target.value})} placeholder="1234 5678 9012 3456" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cardName">Nombre en la Tarjeta</Label>
              <Input id="cardName" value={paymentForm.cardName} onChange={(e) => setPaymentForm({...paymentForm, cardName: e.target.value})} placeholder="JUAN PÉREZ" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="expiry">Vencimiento</Label>
                <Input id="expiry" value={paymentForm.expiry} onChange={(e) => setPaymentForm({...paymentForm, expiry: e.target.value})} placeholder="MM/AA" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cvv">CVV</Label>
                <Input id="cvv" value={paymentForm.cvv} onChange={(e) => setPaymentForm({...paymentForm, cvv: e.target.value})} placeholder="123" />
              </div>
            </div>
            <div className="bg-slate-50 rounded-lg p-3 text-sm text-slate-600">
              <div className="flex justify-between">
                <span>Plan Premium Mensual</span>
                <span className="font-semibold">$150 MXN</span>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsPaymentOpen(false)}>Cancelar</Button>
            <Button onClick={handlePayment} className="bg-gradient-to-r from-blue-600 to-blue-700">
              <Lock className="h-4 w-4 mr-2" />
              Pagar $150 MXN
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Shield className="h-8 w-8 text-blue-400" />
                <span className="text-xl font-bold">SegurosPro</span>
              </div>
              <p className="text-slate-400 text-sm">La plataforma completa para agentes de seguros en México.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Herramientas</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>Calculadoras de Seguros</li>
                <li>CRM de Prospectos</li>
                <li>Asistente IA</li>
                <li>Generador de Propuestas</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>Términos de Servicio</li>
                <li>Aviso de Privacidad</li>
                <li>Cookies</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contacto</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> contacto@segurospro.mx</li>
                <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> +52 55 1234 5678</li>
              </ul>
            </div>
          </div>
          <Separator className="my-8 bg-slate-800" />
          <div className="text-center text-sm text-slate-500">
            © 2025 SegurosPro. Todos los derechos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
}

// Home Section Component
function HomeSection({ onExplore }: { onExplore: () => void }) {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-blue-100 text-blue-700">Plataforma #1 para Agentes</Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
                Potencia tu negocio de seguros con herramientas profesionales
              </h1>
              <p className="text-lg text-slate-600 mb-8">
                Calculadoras inteligentes, CRM, asistente IA y más. Todo lo que necesitas para cerrar más ventas y gestionar mejor tus clientes.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" onClick={onExplore} className="bg-gradient-to-r from-blue-600 to-blue-700">
                  Explorar Herramientas <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
                <Button size="lg" variant="outline" onClick={() => document.getElementById('pricing-section')?.scrollIntoView({ behavior: 'smooth' })}>
                  Ver Precios
                </Button>
              </div>
              <div className="mt-8 flex items-center gap-6">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 border-2 border-white flex items-center justify-center text-white text-xs font-medium">
                      {['JP', 'ML', 'RG', 'CS'][i-1]}
                    </div>
                  ))}
                </div>
                <div className="text-sm">
                  <div className="font-semibold text-slate-900">+2,500 agentes confían en nosotros</div>
                  <div className="text-slate-500">4.9/5 estrellas de valoración</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="/hero-agent.png" 
                alt="Agente de Seguros Profesional" 
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-lg p-4 hidden md:block">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center">
                    <TrendingUp className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">+45% más ventas</div>
                    <div className="text-sm text-slate-500">con nuestras herramientas</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">10 Herramientas Esenciales</h2>
            <p className="text-lg text-slate-600">Todo lo que necesitas en una sola plataforma</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center p-6">
              <div className="h-16 w-16 rounded-2xl bg-blue-100 flex items-center justify-center mx-auto mb-4">
                <Calculator className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">4 Calculadoras</h3>
              <p className="text-slate-600">Vida, Gastos Médicos, Dotales y Retiro</p>
            </div>
            <div className="text-center p-6">
              <div className="h-16 w-16 rounded-2xl bg-green-100 flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">CRM Completo</h3>
              <p className="text-slate-600">Gestiona prospectos y cierra más ventas</p>
            </div>
            <div className="text-center p-6">
              <div className="h-16 w-16 rounded-2xl bg-purple-100 flex items-center justify-center mx-auto mb-4">
                <Bot className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">IA Integrada</h3>
              <p className="text-slate-600">Asistente experto en seguros mexicanos</p>
            </div>
          </div>

          {/* Image Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="relative rounded-2xl overflow-hidden group cursor-pointer">
              <img src="/family-protection.png" alt="Protección Familiar" className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <h4 className="font-semibold">Protección Familiar</h4>
                <p className="text-sm text-slate-300">Seguros de Vida</p>
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden group cursor-pointer">
              <img src="/medical-insurance.png" alt="Salud" className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <h4 className="font-semibold">Tranquilidad en Salud</h4>
                <p className="text-sm text-slate-300">Gastos Médicos Mayores</p>
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden group cursor-pointer">
              <img src="/retirement-planning.png" alt="Retiro" className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <h4 className="font-semibold">Futuro Seguro</h4>
                <p className="text-sm text-slate-300">Planes de Retiro</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-700">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">¿Listo para transformar tu negocio?</h2>
          <p className="text-xl text-blue-100 mb-8">Comienza gratis o desbloquea todas las herramientas por solo $150 MXN/mes</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" variant="secondary" onClick={onExplore}>
              Comenzar Gratis
            </Button>
            <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
              Ver Planes
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

// Tools Section Component
function ToolsSection({ onAppClick }: { onAppClick: (id: string) => void }) {
  const categories = [
    { id: 'all', name: 'Todas' },
    { id: 'calculators', name: 'Calculadoras' },
    { id: 'prospecting', name: 'Prospectación' },
    { id: 'productivity', name: 'Productividad' },
    { id: 'ai', name: 'Inteligencia Artificial' },
  ];

  const [activeCategory, setActiveCategory] = useState('all');

  const filteredApps = activeCategory === 'all' 
    ? apps 
    : apps.filter(app => app.category === activeCategory);

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Herramientas Profesionales</h2>
          <p className="text-lg text-slate-600">Selecciona una herramienta para comenzar</p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((cat) => (
            <Button
              key={cat.id}
              variant={activeCategory === cat.id ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.name}
            </Button>
          ))}
        </div>

        {/* Apps Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredApps.map((app) => {
            const Icon = app.icon;
            return (
              <Card 
                key={app.id} 
                className="cursor-pointer hover:shadow-lg transition-all hover:-translate-y-1 group"
                onClick={() => onAppClick(app.id)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="h-12 w-12 rounded-xl bg-blue-100 flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                      <Icon className="h-6 w-6 text-blue-600 group-hover:text-white transition-colors" />
                    </div>
                    {app.isPremium && (
                      <Badge variant="secondary" className="bg-amber-100 text-amber-700">
                        <Star className="h-3 w-3 mr-1" /> Premium
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-lg mt-4">{app.name}</CardTitle>
                  <CardDescription>{app.description}</CardDescription>
                </CardHeader>
                <CardFooter>
                  <Button variant="ghost" className="w-full group-hover:bg-blue-600 group-hover:text-white">
                    Abrir <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// Pricing Section Component
function PricingSection({ onSubscribe }: { onSubscribe: () => void }) {
  const { isPremium } = useAuth();

  return (
    <section id="pricing-section" className="py-16 bg-slate-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Planes y Precios</h2>
          <p className="text-lg text-slate-600">Elige el plan que mejor se adapte a tus necesidades</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Free Plan */}
          <Card className="relative">
            <CardHeader>
              <CardTitle>Plan Gratuito</CardTitle>
              <CardDescription>Ideal para comenzar</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-6">
                <span className="text-4xl font-bold">$0</span>
                <span className="text-slate-500">/mes</span>
              </div>
              <ul className="space-y-3">
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-green-500" /> Calculadora de Seguro de Vida</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-green-500" /> Calculadora de Gastos Médicos</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-green-500" /> Agenda Inteligente</li>
                <li className="flex items-center gap-2 text-slate-400"><X className="h-4 w-4" /> CRM de Prospectos</li>
                <li className="flex items-center gap-2 text-slate-400"><X className="h-4 w-4" /> Asistente IA</li>
                <li className="flex items-center gap-2 text-slate-400"><X className="h-4 w-4" /> Generador de Propuestas</li>
              </ul>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full" disabled={isPremium}>
                {isPremium ? 'Plan Actual: Premium' : 'Plan Actual'}
              </Button>
            </CardFooter>
          </Card>

          {/* Premium Plan */}
          <Card className="relative border-2 border-blue-600">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <Badge className="bg-gradient-to-r from-blue-600 to-blue-700">Más Popular</Badge>
            </div>
            <CardHeader>
              <CardTitle>Plan Premium</CardTitle>
              <CardDescription>Acceso completo a todas las herramientas</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-6">
                <span className="text-4xl font-bold">$150</span>
                <span className="text-slate-500"> MXN/mes</span>
              </div>
              <ul className="space-y-3">
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-green-500" /> <strong>Las 4 Calculadoras</strong> (Vida, Médicos, Dotales, Retiro)</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-green-500" /> <strong>CRM de Prospectos</strong> ilimitado</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-green-500" /> <strong>Análisis de Necesidades</strong> completo</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-green-500" /> <strong>Agenda Inteligente</strong> con recordatorios</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-green-500" /> <strong>Asistente IA</strong> ilimitado</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-green-500" /> <strong>Generador de Propuestas</strong> PDF</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-green-500" /> Soporte prioritario</li>
              </ul>
            </CardContent>
            <CardFooter>
              <Button 
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700" 
                onClick={onSubscribe}
                disabled={isPremium}
              >
                {isPremium ? 'Plan Activo' : 'Suscribirse Ahora'}
              </Button>
            </CardFooter>
          </Card>
        </div>

        {/* Trust badges */}
        <div className="mt-12 text-center">
          <p className="text-sm text-slate-500 mb-4">Pagos seguros con</p>
          <div className="flex justify-center gap-8 items-center opacity-50">
            <span className="font-bold text-xl">VISA</span>
            <span className="font-bold text-xl">Mastercard</span>
            <span className="font-bold text-xl">AMEX</span>
          </div>
        </div>
      </div>
    </section>
  );
}

// App Modal Component - Individual Apps
function AppModal({ appId, onClose, isPremium }: { appId: string; onClose: () => void; isPremium: boolean }) {
  const app = apps.find(a => a.id === appId);
  if (!app) return null;

  const renderAppContent = () => {
    switch (appId) {
      case 'life-insurance':
        return <LifeInsuranceCalculator />;
      case 'medical-insurance':
        return <MedicalInsuranceCalculator />;
      case 'dotal-plans':
        return <DotalPlansCalculator />;
      case 'retirement':
        return <RetirementCalculator />;
      case 'crm':
        return <CRMProspects />;
      case 'needs-analysis':
        return <NeedsAnalysis />;
      case 'agenda':
        return <SmartAgenda />;
      case 'messages':
        return <MessageAssistant />;
      case 'chatbot':
        return <InsuranceChatbot />;
      case 'proposals':
        return <ProposalGenerator />;
      default:
        return <div>App no encontrada</div>;
    }
  };

  const Icon = app.icon;

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-blue-100 flex items-center justify-center">
              <Icon className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <DialogTitle>{app.name}</DialogTitle>
              <DialogDescription>{app.description}</DialogDescription>
            </div>
          </div>
        </DialogHeader>
        <div className="py-4">
          {renderAppContent()}
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ============================================
// INDIVIDUAL APP COMPONENTS
// ============================================

// 1. Life Insurance Calculator
function LifeInsuranceCalculator() {
  const [inputs, setInputs] = useState({
    age: 35,
    monthlyIncome: 50000,
    debts: 200000,
    dependents: 2,
    coverageYears: 20,
  });
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    // Formula: (Annual Income × Coverage Years) + Debts + (Dependents × 500,000)
    const annualIncome = inputs.monthlyIncome * 12;
    const coverageNeed = annualIncome * inputs.coverageYears;
    const dependentsNeed = inputs.dependents * 500000;
    const totalCoverage = coverageNeed + inputs.debts + dependentsNeed;
    
    // Estimated premium (approx 0.3% of coverage per year for age 35, increases with age)
    const ageFactor = 1 + ((inputs.age - 35) * 0.05);
    const annualPremium = totalCoverage * 0.003 * ageFactor;
    const monthlyPremium = annualPremium / 12;

    setResult({
      recommendedCoverage: totalCoverage,
      monthlyPremium: monthlyPremium,
      annualPremium: annualPremium,
      breakdown: {
        incomeReplacement: coverageNeed,
        debts: inputs.debts,
        dependentsCare: dependentsNeed,
      }
    });
  };

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Edad: {inputs.age} años</Label>
            <Input type="range" min="18" max="70" value={inputs.age} onChange={(e) => setInputs({...inputs, age: Number(e.target.value)})} />
          </div>
          <div className="space-y-2">
            <Label>Ingresos Mensuales (MXN)</Label>
            <Input type="number" value={inputs.monthlyIncome} onChange={(e) => setInputs({...inputs, monthlyIncome: Number(e.target.value)})} />
          </div>
          <div className="space-y-2">
            <Label>Deudas Totales (MXN)</Label>
            <Input type="number" value={inputs.debts} onChange={(e) => setInputs({...inputs, debts: Number(e.target.value)})} />
          </div>
          <div className="space-y-2">
            <Label>Número de Dependientes</Label>
            <Input type="number" min="0" max="10" value={inputs.dependents} onChange={(e) => setInputs({...inputs, dependents: Number(e.target.value)})} />
          </div>
          <div className="space-y-2">
            <Label>Años de Cobertura Deseados</Label>
            <Input type="number" min="5" max="40" value={inputs.coverageYears} onChange={(e) => setInputs({...inputs, coverageYears: Number(e.target.value)})} />
          </div>
          <Button onClick={calculate} className="w-full">Calcular</Button>
        </div>

        {result && (
          <div className="bg-slate-50 rounded-xl p-6">
            <h3 className="font-semibold text-lg mb-4">Resultados</h3>
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl p-6 text-center mb-4">
              <div className="text-sm opacity-80">Suma Asegurada Recomendada</div>
              <div className="text-3xl font-bold">${result.recommendedCoverage.toLocaleString('es-MX')}</div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between p-3 bg-white rounded-lg">
                <span>Prima Mensual Estimada</span>
                <span className="font-semibold">${result.monthlyPremium.toLocaleString('es-MX', {maximumFractionDigits: 0})}</span>
              </div>
              <div className="flex justify-between p-3 bg-white rounded-lg">
                <span>Prima Anual</span>
                <span className="font-semibold">${result.annualPremium.toLocaleString('es-MX', {maximumFractionDigits: 0})}</span>
              </div>
            </div>
            <div className="mt-4 p-4 bg-white rounded-lg">
              <div className="text-sm font-medium mb-2">Desglose de Necesidades:</div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Reemplazo de ingresos</span>
                  <span>${result.breakdown.incomeReplacement.toLocaleString('es-MX')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Cobertura de deudas</span>
                  <span>${result.breakdown.debts.toLocaleString('es-MX')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Cuidado de dependientes</span>
                  <span>${result.breakdown.dependentsCare.toLocaleString('es-MX')}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      <img src="/family-protection.png" alt="Protección Familiar" className="w-full h-48 object-cover rounded-xl mt-4" />
    </div>
  );
}

// 2. Medical Insurance Calculator
function MedicalInsuranceCalculator() {
  const [inputs, setInputs] = useState({
    age: 35,
    gender: 'male',
    coverageAmount: 1000000,
    deductible: 20000,
  });
  const [result, setResult] = useState<any>(null);

  const plans = [
    { name: 'Básico', coverage: 500000, deductible: 40000 },
    { name: 'Estándar', coverage: 1000000, deductible: 20000 },
    { name: 'Premium', coverage: 2500000, deductible: 10000 },
    { name: 'Élite', coverage: 5000000, deductible: 5000 },
  ];

  const calculate = () => {
    // Base rate by age and gender
    let baseRate = inputs.gender === 'female' ? 0.025 : 0.02;
    const ageFactor = 1 + ((inputs.age - 25) * 0.03);
    const coverageFactor = inputs.coverageAmount / 1000000;
    const deductibleDiscount = 1 - ((40000 - inputs.deductible) / 200000);
    
    const annualPremium = inputs.coverageAmount * baseRate * ageFactor * coverageFactor * deductibleDiscount;
    const monthlyPremium = annualPremium / 12;

    setResult({
      monthlyPremium,
      annualPremium,
      coverage: inputs.coverageAmount,
      deductible: inputs.deductible,
      coInsurance: 10,
      outOfPocketMax: inputs.deductible * 3,
    });
  };

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Edad: {inputs.age} años</Label>
            <Input type="range" min="18" max="70" value={inputs.age} onChange={(e) => setInputs({...inputs, age: Number(e.target.value)})} />
          </div>
          <div className="space-y-2">
            <Label>Género</Label>
            <Select value={inputs.gender} onValueChange={(v) => setInputs({...inputs, gender: v})}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="male">Masculino</SelectItem>
                <SelectItem value="female">Femenino</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Suma Asegurada (MXN)</Label>
            <Select value={inputs.coverageAmount.toString()} onValueChange={(v) => setInputs({...inputs, coverageAmount: Number(v)})}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {plans.map((p) => (
                  <SelectItem key={p.coverage} value={p.coverage.toString()}>
                    ${p.coverage.toLocaleString('es-MX')} - {p.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Deducible (MXN)</Label>
            <Select value={inputs.deductible.toString()} onValueChange={(v) => setInputs({...inputs, deductible: Number(v)})}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="5000">$5,000</SelectItem>
                <SelectItem value="10000">$10,000</SelectItem>
                <SelectItem value="20000">$20,000</SelectItem>
                <SelectItem value="40000">$40,000</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button onClick={calculate} className="w-full">Calcular Prima</Button>
        </div>

        {result && (
          <div className="bg-slate-50 rounded-xl p-6">
            <h3 className="font-semibold text-lg mb-4">Cotización Estimada</h3>
            <div className="bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl p-6 text-center mb-4">
              <div className="text-sm opacity-80">Prima Mensual</div>
              <div className="text-3xl font-bold">${result.monthlyPremium.toLocaleString('es-MX', {maximumFractionDigits: 0})}</div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between p-3 bg-white rounded-lg">
                <span>Suma Asegurada</span>
                <span className="font-semibold">${result.coverage.toLocaleString('es-MX')}</span>
              </div>
              <div className="flex justify-between p-3 bg-white rounded-lg">
                <span>Deducible</span>
                <span className="font-semibold">${result.deductible.toLocaleString('es-MX')}</span>
              </div>
              <div className="flex justify-between p-3 bg-white rounded-lg">
                <span>Coaseguro</span>
                <span className="font-semibold">{result.coInsurance}%</span>
              </div>
              <div className="flex justify-between p-3 bg-white rounded-lg">
                <span>Máximo Out-of-Pocket</span>
                <span className="font-semibold">${result.outOfPocketMax.toLocaleString('es-MX')}</span>
              </div>
            </div>
          </div>
        )}
      </div>
      <img src="/medical-insurance.png" alt="Seguro Médico" className="w-full h-48 object-cover rounded-xl mt-4" />
    </div>
  );
}

// 3. Dotal Plans Calculator
function DotalPlansCalculator() {
  const [inputs, setInputs] = useState({
    age: 30,
    term: 15,
    targetAmount: 1000000,
    paymentFrequency: 'monthly',
  });
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    const years = inputs.term;
    const n = inputs.paymentFrequency === 'monthly' ? years * 12 : inputs.paymentFrequency === 'quarterly' ? years * 4 : years;
    const rate = 0.06 / (inputs.paymentFrequency === 'monthly' ? 12 : inputs.paymentFrequency === 'quarterly' ? 4 : 1);
    
    const payment = inputs.targetAmount * rate / (Math.pow(1 + rate, n) - 1);
    const totalPaid = payment * n;
    const maturityValue = inputs.targetAmount;
    const lifeCoverage = inputs.targetAmount * 0.5;

    setResult({
      payment,
      paymentFrequency: inputs.paymentFrequency,
      totalPaid,
      maturityValue,
      lifeCoverage,
      term: years,
    });
  };

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Edad Actual: {inputs.age} años</Label>
            <Input type="range" min="18" max="60" value={inputs.age} onChange={(e) => setInputs({...inputs, age: Number(e.target.value)})} />
          </div>
          <div className="space-y-2">
            <Label>Plazo (años)</Label>
            <Select value={inputs.term.toString()} onValueChange={(v) => setInputs({...inputs, term: Number(v)})}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {[5, 10, 15, 20, 25, 30].map((y) => (
                  <SelectItem key={y} value={y.toString()}>{y} años</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Monto Objetivo (MXN)</Label>
            <Input type="number" value={inputs.targetAmount} onChange={(e) => setInputs({...inputs, targetAmount: Number(e.target.value)})} />
          </div>
          <div className="space-y-2">
            <Label>Frecuencia de Pago</Label>
            <Select value={inputs.paymentFrequency} onValueChange={(v) => setInputs({...inputs, paymentFrequency: v})}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="monthly">Mensual</SelectItem>
                <SelectItem value="quarterly">Trimestral</SelectItem>
                <SelectItem value="annual">Anual</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button onClick={calculate} className="w-full">Calcular Plan</Button>
        </div>

        {result && (
          <div className="bg-slate-50 rounded-xl p-6">
            <h3 className="font-semibold text-lg mb-4">Plan Dotal Proyectado</h3>
            <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl p-6 text-center mb-4">
              <div className="text-sm opacity-80">Pago {result.paymentFrequency === 'monthly' ? 'Mensual' : result.paymentFrequency === 'quarterly' ? 'Trimestral' : 'Anual'}</div>
              <div className="text-3xl font-bold">${result.payment.toLocaleString('es-MX', {maximumFractionDigits: 0})}</div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between p-3 bg-white rounded-lg">
                <span>Valor de Madurez</span>
                <span className="font-semibold text-green-600">${result.maturityValue.toLocaleString('es-MX')}</span>
              </div>
              <div className="flex justify-between p-3 bg-white rounded-lg">
                <span>Total Pagado</span>
                <span className="font-semibold">${result.totalPaid.toLocaleString('es-MX', {maximumFractionDigits: 0})}</span>
              </div>
              <div className="flex justify-between p-3 bg-white rounded-lg">
                <span>Cobertura de Vida Incluida</span>
                <span className="font-semibold">${result.lifeCoverage.toLocaleString('es-MX')}</span>
              </div>
            </div>
            <div className="mt-4 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-700">
                Al final del plazo de {result.term} años, recibirás ${result.maturityValue.toLocaleString('es-MX')} como valor de madurez, 
                más protección de vida durante todo el período.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// 4. Retirement Calculator
function RetirementCalculator() {
  const [inputs, setInputs] = useState({
    currentAge: 30,
    retirementAge: 65,
    desiredIncome: 50000,
    currentSavings: 100000,
    expectedReturn: 7,
  });
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    const yearsToRetire = inputs.retirementAge - inputs.currentAge;
    const yearsInRetirement = 25; // Assuming 25 years of retirement
    const inflationRate = 3.5;
    
    // Future value of desired monthly income adjusted for inflation
    const futureMonthlyNeed = inputs.desiredIncome * Math.pow(1 + inflationRate/100, yearsToRetire);
    
    // Total needed at retirement (simplified)
    const totalNeeded = futureMonthlyNeed * 12 * yearsInRetirement / (1 + inputs.expectedReturn/100 - inflationRate/100);
    
    // Future value of current savings
    const futureSavings = inputs.currentSavings * Math.pow(1 + inputs.expectedReturn/100, yearsToRetire);
    
    // Monthly savings needed
    const monthlyRate = inputs.expectedReturn / 100 / 12;
    const months = yearsToRetire * 12;
    const shortfall = totalNeeded - futureSavings;
    const monthlySavingsNeeded = shortfall * monthlyRate / (Math.pow(1 + monthlyRate, months) - 1);

    setResult({
      yearsToRetire,
      totalNeeded,
      futureSavings,
      monthlySavingsNeeded: Math.max(0, monthlySavingsNeeded),
      futureMonthlyNeed,
    });
  };

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Edad Actual: {inputs.currentAge} años</Label>
            <Input type="range" min="18" max="64" value={inputs.currentAge} onChange={(e) => setInputs({...inputs, currentAge: Number(e.target.value)})} />
          </div>
          <div className="space-y-2">
            <Label>Edad de Retiro Deseada</Label>
            <Select value={inputs.retirementAge.toString()} onValueChange={(v) => setInputs({...inputs, retirementAge: Number(v)})}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {[55, 60, 65, 70].map((a) => (
                  <SelectItem key={a} value={a.toString()}>{a} años</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Ingreso Mensual Deseado al Retirarse (MXN)</Label>
            <Input type="number" value={inputs.desiredIncome} onChange={(e) => setInputs({...inputs, desiredIncome: Number(e.target.value)})} />
          </div>
          <div className="space-y-2">
            <Label>Ahorro Actual (MXN)</Label>
            <Input type="number" value={inputs.currentSavings} onChange={(e) => setInputs({...inputs, currentSavings: Number(e.target.value)})} />
          </div>
          <div className="space-y-2">
            <Label>Rendimiento Esperado (%)</Label>
            <Input type="number" step="0.5" value={inputs.expectedReturn} onChange={(e) => setInputs({...inputs, expectedReturn: Number(e.target.value)})} />
          </div>
          <Button onClick={calculate} className="w-full">Calcular Plan de Retiro</Button>
        </div>

        {result && (
          <div className="bg-slate-50 rounded-xl p-6">
            <h3 className="font-semibold text-lg mb-4">Plan de Retiro</h3>
            <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl p-6 text-center mb-4">
              <div className="text-sm opacity-80">Ahorro Mensual Necesario</div>
              <div className="text-3xl font-bold">${result.monthlySavingsNeeded.toLocaleString('es-MX', {maximumFractionDigits: 0})}</div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between p-3 bg-white rounded-lg">
                <span>Años para Retirarse</span>
                <span className="font-semibold">{result.yearsToRetire} años</span>
              </div>
              <div className="flex justify-between p-3 bg-white rounded-lg">
                <span>Total Necesario al Retiro</span>
                <span className="font-semibold">${result.totalNeeded.toLocaleString('es-MX', {maximumFractionDigits: 0})}</span>
              </div>
              <div className="flex justify-between p-3 bg-white rounded-lg">
                <span>Tu Ahorro Proyectado</span>
                <span className="font-semibold text-green-600">${result.futureSavings.toLocaleString('es-MX', {maximumFractionDigits: 0})}</span>
              </div>
              <div className="flex justify-between p-3 bg-white rounded-lg">
                <span>Ingreso Mensual Futuro</span>
                <span className="font-semibold">${result.futureMonthlyNeed.toLocaleString('es-MX', {maximumFractionDigits: 0})}</span>
              </div>
            </div>
          </div>
        )}
      </div>
      <img src="/retirement-planning.png" alt="Plan de Retiro" className="w-full h-48 object-cover rounded-xl mt-4" />
    </div>
  );
}

// 5. CRM Prospects
function CRMProspects() {
  const [prospects, setProspects] = useState<Prospect[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newProspect, setNewProspect] = useState<Partial<Prospect>>({});
  const [filter, setFilter] = useState('all');
  const [isInitialized, setIsInitialized] = useState(false);
  const hasLoadedRef = React.useRef(false);

  // Load from localStorage once - only runs on first render
  useEffect(() => {
    if (!hasLoadedRef.current) {
      hasLoadedRef.current = true;
      try {
        const saved = localStorage.getItem('segurospro_prospects');
        if (saved) {
          const parsed = JSON.parse(saved);
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setProspects(parsed);
        }
      } catch {
        // ignore errors
      }
       
      setIsInitialized(true);
    }
  }, []);

  // Save to localStorage when prospects change
  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem('segurospro_prospects', JSON.stringify(prospects));
    }
  }, [prospects, isInitialized]);

  const addProspect = () => {
    if (newProspect.name && newProspect.email) {
      const prospect: Prospect = {
        id: `p_${Date.now()}`,
        name: newProspect.name,
        email: newProspect.email,
        phone: newProspect.phone || '',
        stage: newProspect.stage || 'new',
        insuranceType: newProspect.insuranceType || 'life',
        notes: newProspect.notes || '',
        createdAt: new Date().toISOString(),
      };
      setProspects([...prospects, prospect]);
      setNewProspect({});
      setIsAdding(false);
      toast({ title: 'Prospecto agregado' });
    }
  };

  const deleteProspect = (id: string) => {
    setProspects(prospects.filter(p => p.id !== id));
    toast({ title: 'Prospecto eliminado' });
  };

  const updateStage = (id: string, stage: string) => {
    setProspects(prospects.map(p => p.id === id ? {...p, stage} : p));
  };

  const stageLabels: Record<string, string> = {
    new: 'Nuevo',
    contacted: 'Contactado',
    interested: 'Interesado',
    closed: 'Cerrado',
  };

  const stageColors: Record<string, string> = {
    new: 'bg-blue-100 text-blue-700',
    contacted: 'bg-yellow-100 text-yellow-700',
    interested: 'bg-green-100 text-green-700',
    closed: 'bg-purple-100 text-purple-700',
  };

  const filteredProspects = filter === 'all' ? prospects : prospects.filter(p => p.stage === filter);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div className="flex gap-2">
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              {Object.entries(stageLabels).map(([k, v]) => (
                <SelectItem key={k} value={k}>{v}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Button onClick={() => setIsAdding(true)}><Plus className="h-4 w-4 mr-2" /> Nuevo Prospecto</Button>
      </div>

      {isAdding && (
        <Card>
          <CardHeader><CardTitle>Nuevo Prospecto</CardTitle></CardHeader>
          <CardContent className="grid md:grid-cols-2 gap-4">
            <Input placeholder="Nombre" value={newProspect.name || ''} onChange={(e) => setNewProspect({...newProspect, name: e.target.value})} />
            <Input placeholder="Email" type="email" value={newProspect.email || ''} onChange={(e) => setNewProspect({...newProspect, email: e.target.value})} />
            <Input placeholder="Teléfono" value={newProspect.phone || ''} onChange={(e) => setNewProspect({...newProspect, phone: e.target.value})} />
            <Select value={newProspect.stage || 'new'} onValueChange={(v) => setNewProspect({...newProspect, stage: v})}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {Object.entries(stageLabels).map(([k, v]) => (
                  <SelectItem key={k} value={k}>{v}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={newProspect.insuranceType || 'life'} onValueChange={(v) => setNewProspect({...newProspect, insuranceType: v})}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="life">Seguro de Vida</SelectItem>
                <SelectItem value="medical">Gastos Médicos</SelectItem>
                <SelectItem value="dotal">Plan Dotal</SelectItem>
                <SelectItem value="retirement">Retiro</SelectItem>
              </SelectContent>
            </Select>
            <Textarea placeholder="Notas" value={newProspect.notes || ''} onChange={(e) => setNewProspect({...newProspect, notes: e.target.value})} />
          </CardContent>
          <CardFooter className="gap-2">
            <Button variant="outline" onClick={() => setIsAdding(false)}>Cancelar</Button>
            <Button onClick={addProspect}>Guardar</Button>
          </CardFooter>
        </Card>
      )}

      <div className="space-y-3">
        {filteredProspects.map((prospect) => (
          <Card key={prospect.id}>
            <CardContent className="flex items-center justify-between p-4">
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <span className="font-medium text-blue-600">{prospect.name.charAt(0)}</span>
                </div>
                <div>
                  <div className="font-medium">{prospect.name}</div>
                  <div className="text-sm text-slate-500">{prospect.email}</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Select value={prospect.stage} onValueChange={(v) => updateStage(prospect.id, v)}>
                  <SelectTrigger className="w-32">
                    <Badge className={stageColors[prospect.stage]}>{stageLabels[prospect.stage]}</Badge>
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(stageLabels).map(([k, v]) => (
                      <SelectItem key={k} value={k}>{v}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button variant="ghost" size="icon" onClick={() => deleteProspect(prospect.id)}>
                  <Trash2 className="h-4 w-4 text-red-500" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
        {filteredProspects.length === 0 && (
          <div className="text-center py-8 text-slate-500">
            No hay prospectos. ¡Agrega el primero!
          </div>
        )}
      </div>
    </div>
  );
}

// 6. Needs Analysis
function NeedsAnalysis() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [result, setResult] = useState<any>(null);

  const questions = [
    { id: 'age', question: '¿Cuál es tu edad?', type: 'select', options: ['18-25', '26-35', '36-45', '46-55', '56-65', '65+'] },
    { id: 'marital', question: '¿Cuál es tu estado civil?', type: 'select', options: ['Soltero', 'Casado', 'Unión libre', 'Divorciado', 'Viudo'] },
    { id: 'dependents', question: '¿Cuántas personas dependen de ti económicamente?', type: 'select', options: ['0', '1', '2', '3', '4+', 'Solo mi cónyuge'] },
    { id: 'income', question: '¿Cuál es tu ingreso mensual aproximado?', type: 'select', options: ['Menos de $15,000', '$15,000 - $30,000', '$30,000 - $50,000', '$50,000 - $100,000', 'Más de $100,000'] },
    { id: 'savings', question: '¿Tienes ahorros para emergencias?', type: 'select', options: ['No', '1-3 meses de ingresos', '3-6 meses de ingresos', 'Más de 6 meses'] },
    { id: 'debts', question: '¿Tienes deudas significativas?', type: 'select', options: ['No tengo deudas', 'Menos de $100,000', '$100,000 - $500,000', 'Más de $500,000'] },
    { id: 'health', question: '¿Tienes algún problema de salud crónico?', type: 'select', options: ['No', 'Leve (controlado)', 'Moderado', 'Prefiero no decir'] },
    { id: 'home', question: '¿Eres dueño de tu casa?', type: 'select', options: ['Sí, totalmente pagada', 'Sí, con hipoteca', 'No, rento', 'Vivo con familia'] },
    { id: 'retirement', question: '¿Has empezado a ahorrar para tu retiro?', type: 'select', options: ['No', 'Un poco', 'Regularmente', 'Sí, significativamente'] },
    { id: 'priority', question: '¿Cuál es tu prioridad financiera actual?', type: 'select', options: ['Proteger a mi familia', 'Cuidar mi salud', 'Ahorrar para el futuro', 'Todo lo anterior'] },
  ];

  const handleAnswer = (answer: string) => {
    setAnswers({...answers, [questions[currentQuestion].id]: answer});
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      analyzeNeeds();
    }
  };

  const analyzeNeeds = () => {
    const needs = [];
    const age = answers.age;
    const hasDependents = !['0', 'Solo mi cónyuge'].includes(answers.dependents);
    const hasDebts = !['No tengo deudas'].includes(answers.debts);
    const lowSavings = ['No', '1-3 meses de ingresos'].includes(answers.savings);
    const noRetirement = ['No', 'Un poco'].includes(answers.retirement);

    // Life Insurance Need
    if (hasDependents || hasDebts) {
      needs.push({
        type: 'Seguro de Vida',
        priority: 'high',
        reason: hasDependents ? 'Tienes personas que dependen de ti' : 'Tienes deudas que proteger',
        recommendation: 'Considera una suma asegurada de al menos 10x tus ingresos anuales',
      });
    }

    // Medical Insurance Need
    if (['Moderado', 'Prefiero no decir'].includes(answers.health) || age === '46-55' || age === '56-65' || age === '65+') {
      needs.push({
        type: 'Gastos Médicos Mayores',
        priority: 'high',
        reason: 'Tu perfil de salud o edad indica necesidad de protección médica',
        recommendation: 'Un plan con suma asegurada de $1-2 millones mínimo',
      });
    } else {
      needs.push({
        type: 'Gastos Médicos Mayores',
        priority: 'medium',
        reason: 'Protección contra gastos inesperados de salud',
        recommendation: 'Considera un plan con deducible accesible',
      });
    }

    // Retirement Need
    if (noRetirement) {
      needs.push({
        type: 'Plan de Retiro',
        priority: age === '46-55' || age === '56-65' ? 'high' : 'medium',
        reason: 'Aún no tienes ahorros significativos para el retiro',
        recommendation: 'Comienza a ahorrar el 10-15% de tus ingresos mensualmente',
      });
    }

    // Savings/Dotal Plan
    if (lowSavings) {
      needs.push({
        type: 'Plan Dotal',
        priority: 'medium',
        reason: 'Necesitas crear un fondo de ahorro disciplinado',
        recommendation: 'Un plan de ahorro a 10-15 años puede ayudarte a alcanzar tus metas',
      });
    }

    setResult(needs);
  };

  const reset = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setResult(null);
  };

  if (result) {
    return (
      <div className="space-y-6">
        <h3 className="text-xl font-semibold">Análisis de Necesidades</h3>
        <div className="space-y-4">
          {result.map((need: any, i: number) => (
            <Card key={i} className={need.priority === 'high' ? 'border-red-200 bg-red-50' : ''}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <Badge className={need.priority === 'high' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}>
                        {need.priority === 'high' ? 'Alta Prioridad' : 'Prioridad Media'}
                      </Badge>
                    </div>
                    <h4 className="font-semibold text-lg mt-2">{need.type}</h4>
                    <p className="text-slate-600 mt-1">{need.reason}</p>
                    <p className="text-sm text-blue-600 mt-2">{need.recommendation}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <Button onClick={reset} variant="outline" className="w-full">Realizar Nuevo Análisis</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <Progress value={(currentQuestion / questions.length) * 100} className="mb-4" />
        <p className="text-sm text-slate-500">Pregunta {currentQuestion + 1} de {questions.length}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl">{questions[currentQuestion].question}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {questions[currentQuestion].options.map((option, i) => (
            <Button 
              key={i} 
              variant="outline" 
              className="w-full justify-start h-auto py-3"
              onClick={() => handleAnswer(option)}
            >
              {option}
            </Button>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

// 7. Smart Agenda
function SmartAgenda() {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [isAdding, setIsAdding] = useState(false);
  const [newEvent, setNewEvent] = useState<Partial<CalendarEvent>>({});
  const [isInitialized, setIsInitialized] = useState(false);
  const hasLoadedRef = React.useRef(false);

  // Load from localStorage once - only runs on first render
  useEffect(() => {
    if (!hasLoadedRef.current) {
      hasLoadedRef.current = true;
      try {
        const saved = localStorage.getItem('segurospro_events');
        if (saved) {
          const parsed = JSON.parse(saved);
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setEvents(parsed);
        }
      } catch {
        // ignore errors
      }
       
      setIsInitialized(true);
    }
  }, []);

  // Save to localStorage when events change
  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem('segurospro_events', JSON.stringify(events));
    }
  }, [events, isInitialized]);

  const addEvent = () => {
    if (newEvent.title && selectedDate) {
      const event: CalendarEvent = {
        id: `e_${Date.now()}`,
        title: newEvent.title,
        date: selectedDate.toISOString(),
        type: newEvent.type || 'meeting',
        clientName: newEvent.clientName || '',
        notes: newEvent.notes || '',
      };
      setEvents([...events, event]);
      setNewEvent({});
      setIsAdding(false);
      toast({ title: 'Evento agregado' });
    }
  };

  const deleteEvent = (id: string) => {
    setEvents(events.filter(e => e.id !== id));
  };

  const upcomingEvents = events
    .filter(e => new Date(e.date) >= new Date())
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 5);

  const typeLabels: Record<string, string> = {
    meeting: 'Cita',
    followup: 'Seguimiento',
    renewal: 'Renovación',
    other: 'Otro',
  };

  const typeColors: Record<string, string> = {
    meeting: 'bg-blue-500',
    followup: 'bg-yellow-500',
    renewal: 'bg-green-500',
    other: 'bg-gray-500',
  };

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div>
        <Calendar 
          mode="single" 
          selected={selectedDate} 
          onSelect={setSelectedDate}
          className="rounded-md border"
        />
        <Button onClick={() => setIsAdding(true)} className="w-full mt-4">
          <Plus className="h-4 w-4 mr-2" /> Agregar Evento
        </Button>
      </div>

      <div>
        <h3 className="font-semibold mb-4">Próximos Eventos</h3>
        <div className="space-y-3">
          {upcomingEvents.map((event) => (
            <Card key={event.id}>
              <CardContent className="p-3">
                <div className="flex items-start justify-between">
                  <div className="flex gap-3">
                    <div className={`h-2 w-2 rounded-full mt-2 ${typeColors[event.type]}`} />
                    <div>
                      <div className="font-medium">{event.title}</div>
                      <div className="text-sm text-slate-500">
                        {new Date(event.date).toLocaleDateString('es-MX', { weekday: 'short', day: 'numeric', month: 'short' })}
                      </div>
                      {event.clientName && <div className="text-sm text-blue-600">{event.clientName}</div>}
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => deleteEvent(event.id)}>
                    <Trash2 className="h-4 w-4 text-red-500" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
          {upcomingEvents.length === 0 && (
            <div className="text-center py-8 text-slate-500">No hay eventos próximos</div>
          )}
        </div>
      </div>

      {isAdding && (
        <Dialog open={isAdding} onOpenChange={setIsAdding}>
          <DialogContent>
            <DialogHeader><DialogTitle>Nuevo Evento</DialogTitle></DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Título</Label>
                <Input value={newEvent.title || ''} onChange={(e) => setNewEvent({...newEvent, title: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label>Tipo</Label>
                <Select value={newEvent.type || 'meeting'} onValueChange={(v) => setNewEvent({...newEvent, type: v})}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {Object.entries(typeLabels).map(([k, v]) => (
                      <SelectItem key={k} value={k}>{v}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Cliente</Label>
                <Input value={newEvent.clientName || ''} onChange={(e) => setNewEvent({...newEvent, clientName: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label>Notas</Label>
                <Textarea value={newEvent.notes || ''} onChange={(e) => setNewEvent({...newEvent, notes: e.target.value})} />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAdding(false)}>Cancelar</Button>
              <Button onClick={addEvent}>Guardar</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

// 8. Message Assistant
function MessageAssistant() {
  const [form, setForm] = useState({
    clientName: '',
    channel: 'whatsapp',
    occasion: 'followup',
    details: '',
  });
  const [generatedMessage, setGeneratedMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const occasionLabels: Record<string, string> = {
    followup: 'Seguimiento',
    birthday: 'Cumpleaños',
    renewal: 'Renovación',
    promotion: 'Promoción',
    new_client: 'Nuevo cliente',
    referral: 'Solicitud de referidos',
  };

  const generateMessage = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/generate-message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setGeneratedMessage(data.message);
      }
    } catch (error) {
      toast({ title: 'Error', description: 'No se pudo generar el mensaje', variant: 'destructive' });
    }
    setIsLoading(false);
  };

  const copyMessage = () => {
    navigator.clipboard.writeText(generatedMessage);
    toast({ title: '¡Copiado!', description: 'Mensaje copiado al portapapeles' });
  };

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <Label>Nombre del Cliente</Label>
          <Input 
            value={form.clientName} 
            onChange={(e) => setForm({...form, clientName: e.target.value})}
            placeholder="Ej: Juan Pérez"
          />
        </div>
        <div className="space-y-2">
          <Label>Canal</Label>
          <Select value={form.channel} onValueChange={(v) => setForm({...form, channel: v})}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="whatsapp">WhatsApp</SelectItem>
              <SelectItem value="email">Email</SelectItem>
              <SelectItem value="social">Redes Sociales</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Ocasión</Label>
          <Select value={form.occasion} onValueChange={(v) => setForm({...form, occasion: v})}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              {Object.entries(occasionLabels).map(([k, v]) => (
                <SelectItem key={k} value={k}>{v}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Detalles adicionales (opcional)</Label>
          <Textarea 
            value={form.details}
            onChange={(e) => setForm({...form, details: e.target.value})}
            placeholder="Ej: Le interesa el seguro de vida, tiene familia con 2 hijos..."
          />
        </div>
        <Button onClick={generateMessage} disabled={isLoading || !form.clientName} className="w-full">
          {isLoading ? 'Generando...' : 'Generar Mensaje'}
        </Button>
      </div>

      <div>
        <Label>Mensaje Generado</Label>
        <div className="mt-2 bg-slate-50 rounded-xl p-4 min-h-[200px]">
          {generatedMessage ? (
            <div>
              <p className="whitespace-pre-wrap">{generatedMessage}</p>
              <Button onClick={copyMessage} variant="outline" size="sm" className="mt-4">
                <Copy className="h-4 w-4 mr-2" /> Copiar
              </Button>
            </div>
          ) : (
            <p className="text-slate-400 text-center py-8">
              El mensaje generado aparecerá aquí
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

// 9. Insurance Chatbot
function InsuranceChatbot() {
  const [messages, setMessages] = useState<{role: 'user' | 'assistant', content: string}[]>([
    { role: 'assistant', content: '¡Hola! Soy SegurosBot, tu asistente experto en seguros. ¿En qué puedo ayudarte hoy? Puedes preguntarme sobre seguros de vida, gastos médicos mayores, planes de retiro, regulaciones en México, y más.' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = React.useRef<HTMLDivElement>(null);

  const sendMessage = async () => {
    if (!input.trim()) return;
    
    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          messages: [...messages, { role: 'user', content: userMessage }].map(m => ({
            role: m.role,
            content: m.content
          }))
        }),
      });
      const data = await res.json();
      if (data.success) {
        setMessages(prev => [...prev, { role: 'assistant', content: data.message }]);
      }
    } catch (error) {
      toast({ title: 'Error', description: 'No se pudo enviar el mensaje', variant: 'destructive' });
    }
    setIsLoading(false);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="flex flex-col h-[500px]">
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 rounded-t-xl">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] rounded-xl p-3 ${
              msg.role === 'user' 
                ? 'bg-blue-600 text-white' 
                : 'bg-white border shadow-sm'
            }`}>
              <p className="whitespace-pre-wrap text-sm">{msg.content}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white rounded-xl p-3 border shadow-sm">
              <div className="flex gap-1">
                <div className="h-2 w-2 bg-blue-400 rounded-full animate-bounce" />
                <div className="h-2 w-2 bg-blue-400 rounded-full animate-bounce [animation-delay:0.1s]" />
                <div className="h-2 w-2 bg-blue-400 rounded-full animate-bounce [animation-delay:0.2s]" />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <div className="flex gap-2 p-4 border-t bg-white rounded-b-xl">
        <Input 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
          placeholder="Escribe tu pregunta..."
          className="flex-1"
        />
        <Button onClick={sendMessage} disabled={isLoading}>
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

// 10. Proposal Generator
function ProposalGenerator() {
  const [form, setForm] = useState({
    clientName: '',
    clientEmail: '',
    phone: '',
    insuranceType: 'Vida',
    coverage: '',
    premium: '',
    validity: '1 año',
    agentName: '',
    notes: '',
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [proposalHtml, setProposalHtml] = useState('');

  const generateProposal = async () => {
    setIsGenerating(true);
    try {
      const res = await fetch('/api/generate-pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setProposalHtml(data.html);
        toast({ title: 'Propuesta generada', description: 'Puedes descargarla o imprimirla' });
      }
    } catch (error) {
      toast({ title: 'Error', description: 'No se pudo generar la propuesta', variant: 'destructive' });
    }
    setIsGenerating(false);
  };

  const downloadProposal = () => {
    if (!proposalHtml) return;
    const blob = new Blob([proposalHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `propuesta_${form.clientName.replace(/\s+/g, '_')}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="space-y-4">
        <h3 className="font-semibold">Datos del Cliente</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Nombre del Cliente</Label>
            <Input value={form.clientName} onChange={(e) => setForm({...form, clientName: e.target.value})} />
          </div>
          <div className="space-y-2">
            <Label>Email</Label>
            <Input type="email" value={form.clientEmail} onChange={(e) => setForm({...form, clientEmail: e.target.value})} />
          </div>
          <div className="space-y-2">
            <Label>Teléfono</Label>
            <Input value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})} />
          </div>
          <div className="space-y-2">
            <Label>Agente</Label>
            <Input value={form.agentName} onChange={(e) => setForm({...form, agentName: e.target.value})} />
          </div>
        </div>

        <Separator />

        <h3 className="font-semibold">Detalles del Seguro</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Tipo de Seguro</Label>
            <Select value={form.insuranceType} onValueChange={(v) => setForm({...form, insuranceType: v})}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Vida">Seguro de Vida</SelectItem>
                <SelectItem value="Gastos Médicos Mayores">Gastos Médicos Mayores</SelectItem>
                <SelectItem value="Plan Dotal">Plan Dotal</SelectItem>
                <SelectItem value="Retiro">Plan de Retiro</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Suma Asegurada</Label>
            <Input value={form.coverage} onChange={(e) => setForm({...form, coverage: e.target.value})} placeholder="$1,000,000" />
          </div>
          <div className="space-y-2">
            <Label>Prima Mensual</Label>
            <Input value={form.premium} onChange={(e) => setForm({...form, premium: e.target.value})} placeholder="$500" />
          </div>
          <div className="space-y-2">
            <Label>Vigencia</Label>
            <Select value={form.validity} onValueChange={(v) => setForm({...form, validity: v})}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="1 año">1 año</SelectItem>
                <SelectItem value="5 años">5 años</SelectItem>
                <SelectItem value="10 años">10 años</SelectItem>
                <SelectItem value="20 años">20 años</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label>Notas Adicionales</Label>
          <Textarea value={form.notes} onChange={(e) => setForm({...form, notes: e.target.value})} placeholder="Beneficios adicionales, condiciones especiales..." />
        </div>

        <Button onClick={generateProposal} disabled={isGenerating || !form.clientName} className="w-full">
          {isGenerating ? 'Generando...' : 'Generar Propuesta'}
        </Button>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <Label>Vista Previa</Label>
          {proposalHtml && (
            <Button variant="outline" size="sm" onClick={downloadProposal}>
              <Download className="h-4 w-4 mr-2" /> Descargar
            </Button>
          )}
        </div>
        <div className="bg-slate-100 rounded-xl h-[500px] overflow-hidden">
          {proposalHtml ? (
            <iframe srcDoc={proposalHtml} className="w-full h-full border-0" title="Propuesta" />
          ) : (
            <div className="flex items-center justify-center h-full text-slate-400">
              <div className="text-center">
                <FileText className="h-12 w-12 mx-auto mb-2" />
                <p>La vista previa aparecerá aquí</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
