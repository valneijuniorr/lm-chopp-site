# 🎯 GUIA DE EDIÇÃO FÁCIL - LM CHOPP

## 📝 COMO EDITAR TEXTOS

### 1. Textos Principais (Hero Section)
**Arquivo:** `src/components/Hero.tsx`

**Título Principal:**
```jsx
// Linha ~45-50
<span className="text-yellow-400">LM CHOPP</span>
<span className="text-3xl md:text-4xl lg:text-5xl">
  Seu evento merece chopp
</span>
<span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
  gelado e de qualidade!
</span>
```

**Subtítulo:**
```jsx
// Linha ~55-60
<p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
  Catálogo completo de chopps especiais com entrega rápida. 
  <br className="hidden md:block" />
  Transforme sua festa em um evento inesquecível!
</p>
```

### 2. Catálogo de Chopps
**Arquivo:** `src/components/Catalog.tsx`

**Para adicionar/editar chopps:**
```jsx
// Linha ~8-50 - Array de chopps
const chopps = [
  {
    id: 1,
    name: "Heineken",           // ← EDITE AQUI
    price: "R$ 12,00/L",        // ← EDITE AQUI
    description: "Premium holandesa, sabor suave e refrescante", // ← EDITE AQUI
    popular: true               // ← true = badge "Popular"
  },
  // Adicione mais chopps aqui...
];
```

### 3. Informações de Contato
**Arquivo:** `src/components/Contact.tsx`

**WhatsApp:**
```jsx
// Linha ~6
const whatsappLink = "https://wa.me/5521990987536?text=Olá! Gostaria de saber mais sobre os serviços da LM CHOPP";
```

**Instagram:**
```jsx
// Linha ~7
const instagramLink = "https://instagram.com/lmchoppofficial";
```

## 🖼️ COMO TROCAR IMAGENS

### 1. Imagens de Fundo
**Hero Section** - `src/components/Hero.tsx`:
```jsx
// Linha ~20
<img 
  src="https://images.pexels.com/photos/5864245/pexels-photo-5864245.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1280&fit=crop"
  alt="Chopp sendo servido"
  className="w-full h-full object-cover"
/>
```

### 2. Logo da Empresa
**Header** - `src/components/Header.tsx`:
```jsx
// Linha ~25
<img 
  src="/437516329_794562035442452_1158897914993019119_n.jpg" 
  alt="LM CHOPP" 
  className="h-12 w-12 rounded-full"
/>
```

### 3. Imagens do Catálogo
**Catalog** - `src/components/Catalog.tsx`:
```jsx
// Dentro do array chopps
image: "https://images.pexels.com/photos/5864245/pexels-photo-5864245.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
```

## 🚀 DICAS PARA IMAGENS

### Onde encontrar imagens gratuitas:
- **Pexels:** https://pexels.com (já usado no site)
- **Unsplash:** https://unsplash.com
- **Pixabay:** https://pixabay.com

### Tamanhos recomendados:
- **Logo:** 200x200px (quadrado)
- **Hero Background:** 1920x1080px (landscape)
- **Catálogo:** 400x300px (4:3)
- **Chopeiras:** 800x600px (4:3)

### Como usar suas próprias imagens:
1. Coloque a imagem na pasta `public/`
2. Use o caminho: `"/nome-da-imagem.jpg"`

### ✅ Exemplo prático:
Você já tem as imagens na pasta `public/`:
- `istockphoto-1248992999-612x612.jpg` (chopp dourado)
- `heineken 400x300.png` (chopeira Heineken)

Para usá-las, escreva: `src="/nome-do-arquivo.extensao"`

## 📱 CONTATOS IMPORTANTES

### Para editar números e redes sociais:
**Busque por estes textos nos arquivos:**
- `(21) 99098-7536` - Número do WhatsApp
- `@lmchoppofficial` - Instagram
- `5521990987536` - Número no link do WhatsApp

## ⚡ EDIÇÕES RÁPIDAS MAIS COMUNS

### 1. Mudar preços dos chopps:
```jsx
price: "R$ 15,00/L",  // ← Edite aqui
```

### 2. Adicionar novo chopp:
```jsx
{
  id: 7,  // Próximo número
  name: "Corona",
  price: "R$ 18,00/L",
  image: "URL_DA_IMAGEM",
  description: "Cerveja mexicana refrescante",
  popular: false
}
```

### 3. Mudar horário de funcionamento:
**Arquivo:** `src/components/Contact.tsx`
```jsx
<p className="text-gray-400">Seg-Dom 8h às 22h</p>  // ← Edite aqui
```

## 🎨 CORES DA MARCA

```css
Preto: #000000
Dourado: #FFD700 / #FCD34D
Branco: #FFFFFF
Verde (WhatsApp): #10B981
Cinza: #374151
```

## 📋 CHECKLIST APÓS EDIÇÕES

- [ ] Testei no celular
- [ ] Testei no desktop  
- [ ] Links do WhatsApp funcionam
- [ ] Imagens carregam corretamente
- [ ] Textos estão legíveis
- [ ] Preços estão atualizados

---

**💡 DICA:** Sempre faça uma cópia de backup antes de grandes mudanças!