# Image Optimization Guidelines

## Image Requirements

### Signature Image
- **File:** `/public/images/signature-main.jpg`
- **Size:** Can exceed 300KB (premium quality acceptable)
- **Format:** Optimized JPG or WebP
- **Dimensions:** Minimum 1920x1080, recommended 2400x1350
- **Style:** Dark luxury aesthetic, professional real estate photography

### Featured Property Images
- **Size:** Maximum 300KB each
- **Format:** Optimized JPG or WebP (prefer WebP)
- **Dimensions:** 1200x800 recommended
- **Style:** Dark luxury aesthetic, professional photography

## Next.js Image Optimization

Use Next.js Image component where possible:

```tsx
import Image from 'next/image';

<Image
  src="/images/signature-main.jpg"
  alt="Property image"
  width={1920}
  height={1080}
  priority
  quality={85}
/>
```

## Optimization Tools

- **Online:** Squoosh, TinyPNG, ImageOptim
- **CLI:** sharp, imagemin
- **Next.js:** Automatic optimization enabled

## Checklist

- [ ] All images in `/public/images` folder
- [ ] Signature image optimized and named correctly
- [ ] Featured images under 300KB
- [ ] WebP format where possible
- [ ] Dark luxury aesthetic maintained
- [ ] Alt text provided for accessibility

---

**Status:** Ready for image upload
**Last Updated:** Production build
