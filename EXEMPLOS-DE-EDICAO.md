# 🎯 EXEMPLOS PRÁTICOS DE EDIÇÃO

## 1. 📝 MUDANDO O TÍTULO PRINCIPAL

**ANTES:**
```jsx
<span className="text-yellow-400">LM CHOPP</span>
<span className="text-3xl md:text-4xl lg:text-5xl">
  Seu evento merece chopp
</span>
<span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
  gelado e de qualidade!
</span>
```

**DEPOIS (exemplo):**
```jsx
<span className="text-yellow-400">LM CHOPP</span>
<span className="text-3xl md:text-4xl lg:text-5xl">
  A melhor chopeira
</span>
<span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
  do Rio de Janeiro!
</span>
```

## 2. 🍺 ADICIONANDO UM NOVO CHOPP

**Adicione no array `chopps` em `src/components/Catalog.tsx`:**

```jsx
{
  id: 7,  // Próximo número disponível
  name: "Corona Extra",
  price: "R$ 16,00/L",
  image: "https://images.pexels.com/photos/1552630/pexels-photo-1552630.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
  description: "Cerveja mexicana premium com limão",
  popular: true  // Vai aparecer com badge "Popular"
},
```

## 3. 💰 MUDANDO PREÇOS

**Encontre o chopp e edite:**
```jsx
{
  id: 1,
  name: "Heineken",
  price: "R$ 15,00/L",  // ← Era R$ 12,00/L, agora é R$ 15,00/L
  // ... resto igual
},
```

## 4. 📱 MUDANDO CONTATOS

**WhatsApp (número e link):**
```jsx
// Mude o número em TODOS os lugares:
const whatsappLink = "https://wa.me/5521999887766?text=Olá! Gostaria de saber mais sobre os serviços da LM CHOPP";

// E também nos textos:
<span>(21) 99988-7766</span>
```

**Instagram:**
```jsx
const instagramLink = "https://instagram.com/seunovo_instagram";

// E no texto:
<span>@seunovo_instagram</span>
```

## 5. 🖼️ TROCANDO IMAGEM DE FUNDO

**Hero Section:**
```jsx
<img 
  src="https://images.pexels.com/photos/NOVO_ID/pexels-photo-NOVO_ID.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1280&fit=crop"
  alt="Nova descrição da imagem"
  className="w-full h-full object-cover"
/>
```

## 6. 🏢 MUDANDO INFORMAÇÕES DA EMPRESA

**Horário de funcionamento:**
```jsx
<p className="text-gray-400">Seg-Sáb 9h às 18h</p>  // Era "Seg-Dom 8h às 22h"
```

**Área de entrega:**
```jsx
<p className="text-gray-400">Zona Sul e Barra</p>  // Era "Rio de Janeiro e região"
```

## 7. 🎨 USANDO SUAS PRÓPRIAS IMAGENS

**1. Coloque a imagem na pasta `public/`**
```
public/
  minha-chopeira.jpg
  logo-novo.png
```

**2. Use no código:**
```jsx
<img 
  src="/heineken 400x300.png"  // ← Sempre com / na frente
  alt="Chopeira Heineken"
  className="w-full h-full object-cover"
/>
```

## 8. 🔄 REMOVENDO UM CHOPP

**Simplesmente delete o objeto do array:**
```jsx
const chopps = [
  // Mantenha os que você quer
  {
    id: 1,
    name: "Heineken",
    // ...
  },
  // Delete este bloco inteiro para remover:
  // {
  //   id: 2,
  //   name: "Brahma",
  //   // ...
  // },
];
```

## 9. 📊 MUDANDO ESTATÍSTICAS

**Em `src/components/Testimonials.tsx`:**
```jsx
const stats = [
  { icon: <Calendar size={32} />, number: "1000+", label: "Eventos Realizados" }, // Era 500+
  { icon: <Users size={32} />, number: "99%", label: "Clientes Satisfeitos" },    // Era 98%
  { icon: <MessageCircle size={32} />, number: "1h", label: "Resposta Rápida" }, // Era 24h
  { icon: <Star size={32} />, number: "5.0", label: "Avaliação Google" }         // Era "Avaliação Média"
];
```

## 10. ✨ DICAS EXTRAS

### Cores personalizadas:
```jsx
// Troque yellow-400 por outra cor:
className="text-blue-400"     // Azul
className="text-green-400"    // Verde
className="text-red-400"      // Vermelho
className="text-purple-400"   // Roxo
```

### Tamanhos de texto:
```jsx
className="text-sm"      // Pequeno
className="text-base"    // Normal
className="text-lg"      // Grande
className="text-xl"      // Extra grande
className="text-2xl"     // Muito grande
```

### Espaçamentos:
```jsx
className="mb-4"    // Margem bottom pequena
className="mb-8"    // Margem bottom média
className="mb-12"   // Margem bottom grande
className="p-4"     // Padding pequeno
className="p-8"     // Padding médio
```

---

**🚀 LEMBRE-SE:** Após fazer mudanças, a página atualiza automaticamente!