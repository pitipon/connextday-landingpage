import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, X, Smartphone, Ban, Users, TrendingUp, MessageSquare, Globe, Mail, Phone, Instagram } from "lucide-react";
import { SiWechat, SiXiaohongshu } from "react-icons/si";
import { packages, addons, portfolioItems, painPoints, whyUs } from "@/lib/data";
import { ScrollReveal } from "@/components/scroll-reveal";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-background scroll-smooth">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iY3VycmVudENvbG9yIiBzdHJva2Utb3BhY2l0eT0iLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L2c+PC9zdmc+')] opacity-30" />
        
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Content */}
            <motion.div 
              className="space-y-8 text-center lg:text-left"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
            >
              <motion.div 
                className="inline-block"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Badge className="px-4 py-1.5 text-sm font-medium" data-testid="badge-hero-label">
                  Xiaohongshu Marketing Expert
                </Badge>
              </motion.div>
              
              <div className="space-y-3">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight" data-testid="heading-hero">
                  เชื่อมโรงแรมไทยสู่ตลาดนักท่องเที่ยวจีน<br />
                  ผ่าน <span className="text-primary">Xiaohongshu</span>
                </h1>
                <p className="text-base md:text-lg text-muted-foreground/80 font-medium">
                  Connect Thai Hotels to Chinese Travelers Through{" "}
                  <span className="text-primary">Xiaohongshu</span>
                </p>
              </div>
              
              <div className="space-y-2">
                <p className="text-lg md:text-xl lg:text-2xl text-foreground leading-relaxed max-w-2xl mx-auto lg:mx-0" data-testid="text-hero-subtitle">
                  เราช่วยโรงแรมของคุณสร้างการมองเห็นบน Xiaohongshu ด้วยคอนเทนต์ภาษาจีนที่เข้าใจวัฒนธรรม และทีมผู้เชี่ยวชาญชาวจีนดูแลจริง
                </p>
                <p className="text-sm md:text-base text-muted-foreground/80 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                  We help your hotel gain visibility on Xiaohongshu with culturally-aware Chinese content and genuine Chinese expert support
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button size="lg" className="text-base px-8 hover-elevate active-elevate-2" data-testid="button-get-started">
                  เริ่มต้นเลย
                </Button>
                <Button size="lg" variant="outline" className="text-base px-8 hover-elevate active-elevate-2" data-testid="button-get-quote">
                  ขอใบเสนอราคา
                </Button>
              </div>
              
              <div className="flex items-center gap-6 justify-center lg:justify-start pt-2">
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <div className="flex -space-x-2">
                    <div className="w-9 h-9 rounded-full bg-primary/20 border-2 border-background flex items-center justify-center">
                      <span className="text-xs font-semibold text-primary">H</span>
                    </div>
                    <div className="w-9 h-9 rounded-full bg-primary/30 border-2 border-background flex items-center justify-center">
                      <span className="text-xs font-semibold text-primary">T</span>
                    </div>
                    <div className="w-9 h-9 rounded-full bg-primary/40 border-2 border-background flex items-center justify-center">
                      <span className="text-xs font-semibold text-primary">R</span>
                    </div>
                  </div>
                  <div>
                    <div className="font-medium">เข้าร่วมกับ 50+ โรงแรมชั้นนำ</div>
                    <div className="text-xs text-muted-foreground/80">Join 50+ leading hotels</div>
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* Right Column - Visual */}
            <motion.div 
              className="relative hidden lg:block"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="relative">
                {/* Phone Mockup */}
                <div className="mx-auto w-64 h-[520px] bg-card border-8 border-card-border rounded-[3rem] shadow-2xl relative overflow-hidden hover-elevate">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-card-border rounded-b-3xl" />
                  <div className="p-4 h-full bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                    <div className="text-center space-y-4">
                      <SiXiaohongshu className="w-16 h-16 mx-auto text-primary" />
                      <div className="space-y-2">
                        <div className="h-3 bg-card-border rounded w-32 mx-auto" />
                        <div className="h-3 bg-card-border rounded w-24 mx-auto" />
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Floating Elements */}
                <motion.div 
                  className="absolute -top-4 -right-4 bg-card border border-card-border rounded-lg p-4 shadow-lg"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                >
                  <div className="text-2xl font-bold text-primary">+500</div>
                  <div className="text-xs font-medium">ผู้ติดตาม</div>
                  <div className="text-xs text-muted-foreground/80">Followers</div>
                </motion.div>
                
                <motion.div 
                  className="absolute -bottom-4 -left-4 bg-card border border-card-border rounded-lg p-4 shadow-lg"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                >
                  <div className="text-2xl font-bold text-primary">3.2K</div>
                  <div className="text-xs font-medium">ยอดวิว</div>
                  <div className="text-xs text-muted-foreground/80">Views</div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pain Points Section */}
      <section className="py-20 md:py-24 bg-muted/30" data-testid="section-pain-points">
        <div className="container mx-auto px-4 md:px-8">
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-2" data-testid="heading-pain-points">
                ทำไมโรงแรมไทยเข้าตลาดจีนไม่สำเร็จ?
              </h2>
              <p className="text-sm text-muted-foreground/80 font-medium mb-2">Why Thai Hotels Struggle in the Chinese Market?</p>
              <p className="text-base text-muted-foreground">
                เข้าใจปัญหาที่คุณเจอ และเรามีทางแก้
              </p>
            </div>
          </ScrollReveal>
          
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {painPoints.map((point, index) => (
              <ScrollReveal key={point.id} delay={index * 0.1}>
                <Card className="p-6 hover-elevate h-full" data-testid={`card-pain-point-${index}`}>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center">
                        {index === 0 && <Ban className="w-6 h-6 text-destructive" />}
                        {index === 1 && <Users className="w-6 h-6 text-destructive" />}
                        {index === 2 && <TrendingUp className="w-6 h-6 text-destructive" />}
                        {index === 3 && <MessageSquare className="w-6 h-6 text-destructive" />}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-semibold text-lg">{point.title}</h3>
                      <p className="text-xs text-muted-foreground/80 font-medium mb-1">{point.titleEn}</p>
                      <p className="text-sm text-foreground leading-relaxed">{point.description}</p>
                      <p className="text-xs text-muted-foreground/80 leading-relaxed mt-1">{point.descriptionEn}</p>
                    </div>
                  </div>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-20 md:py-24" data-testid="section-about">
        <div className="container mx-auto px-4 md:px-8">
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-2" data-testid="heading-about">
                ทำไมต้อง Connextday?
              </h2>
              <p className="text-sm text-muted-foreground/80 font-medium mb-2">Why Connextday?</p>
              <p className="text-base text-muted-foreground">
                เพราะเราเข้าใจทั้งสองวัฒนธรรม และมีทีมจีนจริงที่พร้อมช่วยคุณ
              </p>
            </div>
          </ScrollReveal>
          
          <ScrollReveal delay={0.2}>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {whyUs.map((item, index) => (
                <div key={item.id} className="flex gap-4" data-testid={`item-why-us-${index}`}>
                  <div className="flex-shrink-0">
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                      <Check className="w-4 h-4 text-primary-foreground" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-semibold text-lg">{item.title}</h3>
                    <p className="text-xs text-muted-foreground/80 font-medium">{item.titleEn}</p>
                    <p className="text-sm text-foreground leading-relaxed mt-2">{item.description}</p>
                    <p className="text-xs text-muted-foreground/80 leading-relaxed mt-1">{item.descriptionEn}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Packages Section */}
      <section className="py-20 md:py-24 bg-muted/30" data-testid="section-packages">
        <div className="container mx-auto px-4 md:px-8">
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-2" data-testid="heading-packages">
                แพ็กเกจของเรา
              </h2>
              <p className="text-sm text-muted-foreground/80 font-medium mb-2">Our Packages</p>
              <p className="text-base text-muted-foreground">
                เลือกแพ็กเกจที่เหมาะกับโรงแรมของคุณ
              </p>
            </div>
          </ScrollReveal>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {packages.map((pkg, idx) => (
              <ScrollReveal key={pkg.id} delay={idx * 0.1}>
                <Card 
                  className={`relative overflow-hidden ${pkg.featured ? 'border-primary shadow-lg' : ''}`}
                  data-testid={`card-package-${pkg.id}`}
                >
                  {pkg.featured && (
                    <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-bl-lg" data-testid="badge-recommended">
                      แนะนำ
                    </div>
                  )}
                  
                  <div className="p-8 space-y-6">
                    <div>
                      <h3 className="text-2xl font-bold mb-1">{pkg.name}</h3>
                      <p className="text-sm text-muted-foreground/80 font-medium mb-2">{pkg.nameEn}</p>
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-bold text-primary" data-testid={`text-price-${pkg.id}`}>{pkg.price.toLocaleString()}</span>
                        <span className="text-muted-foreground">บาท/เดือน</span>
                      </div>
                    </div>
                    
                    <div className="space-y-4 py-6 border-y border-border">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex-1">
                          <div className="text-sm font-medium">โพสต์ต่อสัปดาห์</div>
                          <div className="text-xs text-muted-foreground/80">Posts per week</div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium text-sm">{pkg.posts}</div>
                          <div className="text-xs text-muted-foreground">{pkg.postsEn}</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex-1">
                          <div className="text-sm font-medium">Subtitle จีน</div>
                          <div className="text-xs text-muted-foreground/80">Chinese Subtitle</div>
                        </div>
                        {pkg.subtitle ? (
                          <Check className="w-5 h-5 text-primary" data-testid={`icon-check-subtitle-${pkg.id}`} />
                        ) : (
                          <X className="w-5 h-5 text-muted-foreground" data-testid={`icon-x-subtitle-${pkg.id}`} />
                        )}
                      </div>
                      
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex-1">
                          <div className="text-sm font-medium">Graphic จีน</div>
                          <div className="text-xs text-muted-foreground/80">Chinese Graphics</div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium text-sm">{pkg.graphics}</div>
                          <div className="text-xs text-muted-foreground">{pkg.graphicsEn}</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex-1">
                          <div className="text-sm font-medium">คำแนะนำเพิ่มการมองเห็น</div>
                          <div className="text-xs text-muted-foreground/80">Visibility Consultation</div>
                        </div>
                        <Check className="w-5 h-5 text-primary" />
                      </div>
                    </div>
                    
                    <div className="bg-accent/50 rounded-lg p-3 text-center">
                      <p className="text-sm font-medium">{pkg.promotion}</p>
                      <p className="text-xs text-muted-foreground/80 mt-0.5">{pkg.promotionEn}</p>
                    </div>
                    
                    <Button 
                      className="w-full hover-elevate active-elevate-2" 
                      variant={pkg.featured ? "default" : "outline"}
                      data-testid={`button-select-${pkg.id}`}
                    >
                      สนใจแพ็กเกจนี้
                    </Button>
                  </div>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons Section */}
      <section className="py-20 md:py-24" data-testid="section-addons">
        <div className="container mx-auto px-4 md:px-8">
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-2" data-testid="heading-addons">
                บริการเสริม
              </h2>
              <p className="text-sm text-muted-foreground/80 font-medium mb-2">Optional Add-ons</p>
              <p className="text-base text-muted-foreground">
                เพิ่มบริการตามต้องการเพื่อผลลัพธ์ที่ดียิ่งขึ้น
              </p>
            </div>
          </ScrollReveal>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {addons.map((addon, index) => (
              <ScrollReveal key={addon.id} delay={index * 0.1}>
                <Card className="p-6 hover-elevate h-full" data-testid={`card-addon-${index}`}>
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <span className="text-2xl font-bold text-primary">+</span>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-lg mb-1">{addon.name}</h3>
                    <p className="text-xs text-muted-foreground/80 font-medium mb-2">{addon.nameEn}</p>
                    <p className="text-sm text-foreground leading-relaxed">{addon.description}</p>
                    <p className="text-xs text-muted-foreground/80 leading-relaxed mt-1">{addon.descriptionEn}</p>
                  </div>
                  
                  <div className="pt-4 border-t border-border">
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold text-primary" data-testid={`text-addon-price-${index}`}>{addon.price.toLocaleString()}</span>
                      <span className="text-sm text-muted-foreground">บาท{addon.unit}</span>
                    </div>
                    <p className="text-xs text-muted-foreground/80 mt-1">{addon.unitEn}</p>
                  </div>
                </div>
              </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-20 md:py-24 bg-muted/30" data-testid="section-portfolio">
        <div className="container mx-auto px-4 md:px-8">
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-2" data-testid="heading-portfolio">
                ผลลัพธ์ของลูกค้าเรา
              </h2>
              <p className="text-sm text-muted-foreground/80 font-medium mb-2">Our Client Results</p>
              <p className="text-base text-muted-foreground">
                ตัวเลขจริงจากโรงแรมที่ไว้วางใจเรา
              </p>
            </div>
          </ScrollReveal>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {portfolioItems.map((item, index) => (
              <ScrollReveal key={item.id} delay={index * 0.1}>
                <Card className="p-6 text-center hover-elevate h-full" data-testid={`card-portfolio-${index}`}>
                  <div className="space-y-2">
                    <div className="text-4xl font-bold text-primary" data-testid={`text-metric-${index}`}>
                      {item.metric}
                    </div>
                    <p className="text-sm font-semibold">{item.description}</p>
                    <p className="text-xs text-muted-foreground/80">{item.descriptionEn}</p>
                  </div>
                </Card>
              </ScrollReveal>
            ))}
          </div>
          
          <ScrollReveal delay={0.4}>
            <div className="text-center mt-12">
              <p className="text-sm text-muted-foreground">
                *ผลลัพธ์ขึ้นอยู่กับปัจจัยหลายประการและอาจแตกต่างกันไป
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-24 relative overflow-hidden" data-testid="section-cta">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-primary/5 to-background" />
        
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center space-y-8">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight" data-testid="heading-cta">
                พร้อมให้โรงแรมของคุณเป็นที่รู้จัก<br className="hidden sm:inline" />
                ในหมู่นักท่องเที่ยวจีนแล้วหรือยัง?
              </h2>
              <p className="text-base text-muted-foreground/80 font-medium">Ready to make your hotel known among Chinese travelers?</p>
              
              <p className="text-lg md:text-xl text-muted-foreground">
                เริ่มต้นง่ายๆ กับ Connextday วันนี้
              </p>
              <p className="text-sm text-muted-foreground/80">Start easily with Connextday today</p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button size="lg" className="text-base px-8 hover-elevate active-elevate-2" data-testid="button-cta-contact">
                  ติดต่อทีมงาน
                </Button>
                <Button size="lg" variant="outline" className="text-base px-8 hover-elevate active-elevate-2" data-testid="button-cta-quote">
                  ขอใบเสนอราคา
                </Button>
              </div>
              
              <div className="pt-8">
                <div className="mb-4">
                  <p className="text-sm font-medium">ติดต่อเราได้ที่</p>
                  <p className="text-xs text-muted-foreground/80">Contact Us</p>
                </div>
                <div className="flex flex-wrap gap-4 justify-center">
                  <a href="mailto:info@connextday.com" className="flex items-center gap-2 text-sm hover:text-primary transition-colors" data-testid="link-email">
                    <Mail className="w-4 h-4" />
                    <span>info@connextday.com</span>
                  </a>
                  <a href="tel:+66123456789" className="flex items-center gap-2 text-sm hover:text-primary transition-colors" data-testid="link-phone">
                    <Phone className="w-4 h-4" />
                    <span>+66 12 345 6789</span>
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-12" data-testid="section-footer">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-3 gap-12 mb-8">
            {/* Column 1 - Logo & Tagline */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Globe className="w-8 h-8 text-primary" />
                <span className="text-2xl font-bold">Connextday</span>
              </div>
              <div className="text-sm space-y-1">
                <p className="text-foreground leading-relaxed">
                  เชื่อมต่อโรงแรมไทยกับนักท่องเที่ยวจีน<br />
                  ผ่าน Xiaohongshu อย่างมืออาชีพ
                </p>
                <p className="text-xs text-muted-foreground/80 leading-relaxed">
                  Connecting Thai hotels with Chinese travelers<br />
                  through Xiaohongshu professionally
                </p>
              </div>
            </div>
            
            {/* Column 2 - Contact */}
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold">ติดต่อเรา</h3>
                <p className="text-xs text-muted-foreground/80">Contact Us</p>
              </div>
              <div className="space-y-3 text-sm text-muted-foreground">
                <a href="mailto:info@connextday.com" className="flex items-center gap-2 hover:text-primary transition-colors" data-testid="link-footer-email">
                  <Mail className="w-4 h-4" />
                  <span>info@connextday.com</span>
                </a>
                <a href="tel:+66123456789" className="flex items-center gap-2 hover:text-primary transition-colors" data-testid="link-footer-phone">
                  <Phone className="w-4 h-4" />
                  <span>+66 12 345 6789</span>
                </a>
                <div className="flex items-center gap-2">
                  <SiWechat className="w-4 h-4" />
                  <span>Line / WeChat: @connextday</span>
                </div>
              </div>
            </div>
            
            {/* Column 3 - Social */}
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold">ติดตามเรา</h3>
                <p className="text-xs text-muted-foreground/80">Follow Us</p>
              </div>
              <div className="flex gap-4">
                <a 
                  href="https://instagram.com/connextday" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center hover-elevate active-elevate-2 transition-all"
                  data-testid="link-instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a 
                  href="https://xiaohongshu.com/connextday" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center hover-elevate active-elevate-2 transition-all"
                  data-testid="link-xiaohongshu"
                >
                  <SiXiaohongshu className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Connextday. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
