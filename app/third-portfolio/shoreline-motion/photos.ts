const makePhoto = (title:string, author:string, slug:string, id:string) => ({
 title, author, source:'https://unsplash.com/photos/'+slug, url:'https://images.unsplash.com/'+id
});
export const photos = [
 makePhoto('Pastel shore','Veronica MORENO-ALVAREZ','amX6pOqIhfE','photo-1767844075709-457613db5747'),
 makePhoto('Seashell','Stefan Kunze','xkua4kLZWO0','photo-1525855009402-c32162423909'),
 makePhoto('Sailboat','Valeriia Neganova','Ea5iwgwBgYs','photo-1672979515026-4c20962d8b47'),
 makePhoto('Seafoam','Hameen Reynolds','zWFa7mlQAYk','photo-1744648617182-519c4bf39e30'),
 makePhoto('Lighthouse','Travis Leery','WHzlyjT4d0I','photo-1697393538298-904d0aae3b47'),
 makePhoto('Breaking wave','Eric Prouzet','Z5SKFPiT14A','photo-1723368343104-d437321a67b5'),
 makePhoto('Evening clouds','Agnese Rudzīte','bziUIonXyI4','photo-1781712264729-e167c4779580'),
] as const;
export const order = [3,4,5,2,1,0] as const;
export const imageUrl = (p:typeof photos[number], width=560) => p.url+'?auto=format&fit=crop&w='+width+'&q=80';
