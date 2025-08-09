"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { Phone, Mail, MapPin, ShoppingCart, Menu, X, ArrowRight, Check } from "lucide-react";

const nav = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Shop", href: "#shop" },
  { label: "Work", href: "#work" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

const PRODUCTS = [
  { id: "sku_1", name: "Website Starter Kit", price: 89900, stripePriceId: "price_replace_me_1", img: "https://picsum.photos/seed/p1/800/600" },
  { id: "sku_2", name: "Business Pro Package", price: 290000, stripePriceId: "price_replace_me_2", img: "https://picsum.photos/seed/p2/800/600" },
  { id: "sku_3", name: "Consulting Session (1h)", price: 9900, stripePriceId: "price_replace_me_3", img: "https://picsum.photos/seed/p3/800/600" },
];

const formatEUR = (cents:number) => new Intl.NumberFormat("sl-SI", { style: "currency", currency: "EUR" }).format(cents/100);

export default function HomePage(){
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<any[]>([]);
  const [checkingOut, setCheckingOut] = useState(false);

  const addToCart = (p:any) => {
    setCart((prev)=>{
      const found = prev.find(i=>i.id===p.id);
      if(found){ return prev.map(i=> i.id===p.id ? { ...i, qty:i.qty+1 } : i ); }
      return [...prev, { ...p, qty:1 }];
    });
    setCartOpen(true);
  };

  const changeQty = (id:string, qty:number) => setCart(prev=> prev.map(i=> i.id===id ? { ...i, qty: Math.max(1, qty)} : i));
  const removeFromCart = (id:string) => setCart(prev=> prev.filter(i=> i.id!==id));
  const subtotal = cart.reduce((s,i)=> s + i.price * i.qty, 0);

  async function checkout(){
    try{
      setCheckingOut(true);
      const res = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type":"application/json" },
        body: JSON.stringify({
          lineItems: cart.map(i=> ({ price: i.stripePriceId, quantity: i.qty })),
          successUrl: window.location.origin + "/success",
          cancelUrl: window.location.origin + "#shop",
        })
      });
      if(!res.ok) throw new Error("Failed to create checkout");
      const data = await res.json();
      if(data.url) window.location.href = data.url;
    }catch(e:any){
      alert("Checkout error: " + e.message + "\nMake sure your Stripe env key and Price IDs are set.");
    }finally{
      setCheckingOut(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-white text-slate-900">
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/60 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-16 flex items-center justify-between">
            <a href="#home" className="flex items-center gap-2 font-semibold">
              <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500" />
              <span>BRAND</span>
            </a>

            <nav className="hidden md:flex items-center gap-6">
              {nav.map(n=> <a key={n.href} href={n.href} className="text-sm hover:text-indigo-600 transition-colors">{n.label}</a>)}
              <Button variant="outline" className="relative" onClick={()=>setCartOpen(true)}>
                <ShoppingCart className="h-4 w-4" />
                {cart.length>0 && <span className="absolute -top-1 -right-1 h-5 min-w-[20px] px-1 rounded-full bg-indigo-600 text-white text-[10px] flex items-center justify-center">
                  {cart.reduce((n,i)=>n+i.qty,0)}
                </span>}
              </Button>
              <Button asChild><a href="#contact">Get a quote</a></Button>
            </nav>

            <button className="md:hidden p-2 rounded-xl hover:bg-slate-100" onClick={()=>setMenuOpen(v=>!v)} aria-label="Toggle Menu">
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="md:hidden border-t bg-white">
            <div className="px-4 py-3 space-y-2">
              {nav.map(n=> <a key={n.href} href={n.href} className="block py-2 text-sm hover:text-indigo-600" onClick={()=>setMenuOpen(false)}>{n.label}</a>)}
              <div className="flex items-center gap-2">
                <Button variant="outline" className="flex-1" onClick={()=>{ setCartOpen(true); setMenuOpen(false); }}>Cart</Button>
                <Button asChild className="flex-1"><a href="#contact" onClick={()=>setMenuOpen(false)}>Get a quote</a></Button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/30" onClick={()=>setCartOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-full sm:max-w-md bg-white shadow-xl p-6 overflow-y-auto">
            <div className="text-lg font-semibold">Your cart ({cart.reduce((n,i)=>n+i.qty,0)})</div>
            <div className="mt-6 space-y-4">
              {cart.length===0 && <div className="text-sm text-slate-500">Your cart is empty.</div>}
              {cart.map(item=>(
                <div key={item.id} className="flex gap-3">
                  <img src={item.img} alt={item.name} className="h-16 w-16 rounded-lg object-cover border" />
                  <div className="flex-1">
                    <div className="font-medium">{item.name}</div>
                    <div className="text-sm text-slate-500">{formatEUR(item.price)} × {item.qty}</div>
                    <div className="mt-2 flex items-center gap-2">
                      <Input type="number" min={1} value={item.qty} onChange={(e)=>changeQty(item.id, parseInt(e.target.value||'1'))} className="w-20" />
                      <Button variant="outline" onClick={()=>removeFromCart(item.id)}>Remove</Button>
                    </div>
                  </div>
                  <div className="font-medium">{formatEUR(item.price*item.qty)}</div>
                </div>
              ))}
            </div>
            <div className="my-6 h-px bg-slate-200" />
            <div className="flex items-center justify-between">
              <div className="text-sm text-slate-600">Subtotal</div>
              <div className="text-lg font-semibold">{formatEUR(subtotal)}</div>
            </div>
            <p className="mt-2 text-xs text-slate-500">Taxes and shipping calculated at checkout.</p>
            <Button className="mt-6 w-full" disabled={!cart.length || checkingOut} onClick={checkout}>
              {checkingOut ? "Redirecting…" : "Checkout with Stripe"}
            </Button>
          </div>
        </div>
      )}

      {/* Hero */}
      <section id="home" className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(60%_60%_at_50%_20%,#000_30%,transparent_70%)]">
          <div className="absolute -top-24 -left-16 h-72 w-72 rounded-full bg-indigo-200 blur-3xl" />
          <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-violet-200 blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-28">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
            <Badge className="mb-4">New: 2025 Site System</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">We build websites that look great and drive results.</h1>
            <p className="mt-4 text-lg text-slate-600">Strategy, design, and development for ambitious teams. Launch fast, iterate often, and convert more.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" asChild><a href="#contact" className="inline-flex items-center gap-2">Start a project <ArrowRight className="h-4 w-4" /></a></Button>
              <Button size="lg" variant="outline" asChild><a href="#work">See our work</a></Button>
            </div>
            <div className="mt-8 text-sm text-slate-500">Trusted by 120+ teams • Avg. turnaround 3–6 weeks • EU‑friendly contracts</div>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-16 sm:py-20 bg-slate-50 border-y">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-semibold">Services</h2>
            <p className="mt-3 text-slate-600">Everything you need to plan, design, and launch with confidence.</p>
          </div>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {["Strategy","Design","Development","Care & Growth"].map((title)=>(
              <Card key={title}><CardHeader><CardTitle>{title}</CardTitle><CardDescription>Quality service for your business.</CardDescription></CardHeader></Card>
            ))}
          </div>
        </div>
      </section>

      {/* Shop */}
      <section id="shop" className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-semibold">Shop</h2>
            <p className="mt-3 text-slate-600">Purchase packages directly via secure Stripe checkout.</p>
          </div>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {PRODUCTS.map((p)=>(
              <Card key={p.id}>
                <img src={p.img} alt={p.name} className="rounded-t-2xl object-cover w-full aspect-[4/3]" />
                <CardHeader>
                  <CardTitle>{p.name}</CardTitle>
                  <CardDescription>{formatEUR(p.price)}</CardDescription>
                </CardHeader>
                <CardFooter>
                  <Button className="w-full" onClick={()=>addToCart(p)}><ShoppingCart className="mr-2 h-4 w-4" /> Add to cart</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-semibold">Selected work</h2>
              <p className="mt-3 text-slate-600">A peek at recent launches and redesigns.</p>
            </div>
            <Tabs defaultValue="all" className="hidden md:block">
              <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="web">Web</TabsTrigger>
                <TabsTrigger value="brand">Brand</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {["Project A","Project B","Project C","Project D","Project E","Project F"].map((title,i)=>(
              <motion.a key={title} href="#" className="group block" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05 }}>
                <div className="relative overflow-hidden rounded-2xl border">
                  <img src={`https://picsum.photos/seed/work${i}/800/600`} alt={title} className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute left-3 top-3"><span className="inline-block rounded-full bg-slate-100 text-slate-700 px-2.5 py-1 text-xs font-medium">Web</span></div>
                </div>
                <div className="mt-3 font-medium group-hover:text-indigo-600">{title}</div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-16 sm:py-20 bg-slate-50 border-y">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-semibold">Transparent pricing</h2>
            <p className="mt-3 text-slate-600">Straightforward packages. No surprises. Custom quotes available.</p>
          </div>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {[
              {name:'Starter', price:'€899', tagline:'Polished one‑pager to launch fast'},
              {name:'Business', price:'€2,900', tagline:'Multi‑page site with conversions in mind'},
              {name:'Scale', price:'Custom', tagline:'Tailored system for complex needs'},
            ].map((p)=>(
              <Card key={p.name} className="">
                <CardHeader>
                  <CardTitle className="flex items-baseline justify-between"><span>{p.name}</span><span className="text-2xl font-bold">{p.price}</span></CardTitle>
                  <CardDescription>{p.tagline}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {["Feature A","Feature B","Feature C"].map(f=>(<li key={f} className="flex items-start gap-2"><Check className="h-4 w-4 mt-1" /><span>{f}</span></li>))}
                  </ul>
                </CardContent>
                <CardFooter><Button className="w-full" asChild><a href="#contact">Choose {p.name}</a></Button></CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold">Let’s talk about your project</h2>
              <p className="mt-3 text-slate-600">Tell us about your goals and timeline. We’ll get back within one business day.</p>
              <div className="mt-6 space-y-3 text-sm text-slate-600">
                <div className="flex items-center gap-2"><Phone className="h-4 w-4" /> +386 40 000 000</div>
                <div className="flex items-center gap-2"><Mail className="h-4 w-4" /> hello@brand.com</div>
                <div className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Ljubljana, Slovenia</div>
              </div>
            </div>
            <Card>
              <CardHeader><CardTitle>Project inquiry</CardTitle><CardDescription>We’ll never share your info.</CardDescription></CardHeader>
              <CardContent>
                <form className="grid grid-cols-1 gap-4">
                  <Input placeholder="Your name" required />
                  <Input type="email" placeholder="Email" required />
                  <Input placeholder="Company (optional)" />
                  <Textarea placeholder="What are you building?" rows={5} />
                  <Button type="submit">Send message</Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <footer className="border-t py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-500" />
              <span className="text-sm font-medium">BRAND</span>
            </div>
            <div className="text-sm text-slate-500">© {new Date().getFullYear()} BRAND. All rights reserved.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
