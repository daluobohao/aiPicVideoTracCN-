export const models = [
  { id: 'raphael-basic', name: 'Raphael Basic', description: '基础模型，平衡速度与质量' },
  { id: 'nano-banana-2', name: 'Nano Banana 2', description: '高质量细节模型' },
  { id: 'seedream-5', name: 'Seedream 5.0', description: '自研高性能模型' },
]

export const aspectRatios = [
  { id: '1:1', label: '1:1', width: 1024, height: 1024 },
  { id: '16:9', label: '16:9', width: 1024, height: 576 },
  { id: '9:16', label: '9:16', width: 576, height: 1024 },
  { id: '4:3', label: '4:3', width: 1024, height: 768 },
  { id: '3:4', label: '3:4', width: 768, height: 1024 },
]

export const styles = [
  { id: 'none', name: '无风格', icon: '🎨' },
  { id: 'realistic', name: '写实', icon: '📷' },
  { id: 'anime', name: '动漫', icon: '🎌' },
  { id: 'digital-art', name: '数字艺术', icon: '💻' },
  { id: 'oil-painting', name: '油画', icon: '🖼️' },
  { id: 'watercolor', name: '水彩', icon: '🎭' },
  { id: '3d-render', name: '3D渲染', icon: '🧊' },
  { id: 'cyberpunk', name: '赛博朋克', icon: '🌃' },
]

export const colorOptions = [
  { id: 'none', name: '无色彩', color: 'transparent' },
  { id: 'warm', name: '暖色', color: '#ff6b35' },
  { id: 'cool', name: '冷色', color: '#4dabf7' },
  { id: 'vibrant', name: '鲜艳', color: '#f72585' },
  { id: 'pastel', name: '柔和', color: '#ffd6ff' },
  { id: 'monochrome', name: '单色', color: '#6c757d' },
]

export const lightingOptions = [
  { id: 'none', name: '无光照', icon: '💡' },
  { id: 'natural', name: '自然光', icon: '☀️' },
  { id: 'studio', name: '工作室', icon: '🔦' },
  { id: 'cinematic', name: '电影感', icon: '🎬' },
  { id: 'neon', name: '霓虹', icon: '✨' },
  { id: 'dramatic', name: '戏剧性', icon: '⚡' },
]

export const compositionOptions = [
  { id: 'none', name: '无构图', icon: '📐' },
  { id: 'portrait', name: '肖像', icon: '👤' },
  { id: 'landscape', name: '风景', icon: '🏔️' },
  { id: 'close-up', name: '特写', icon: '🔍' },
  { id: 'wide', name: '广角', icon: '🌅' },
  { id: 'symmetry', name: '对称', icon: '⚖️' },
]

export const inspirationGallery = [
  {
    id: 1,
    prompt: 'style is lite brite art, luminous and colorful designs, pixelated compositions, retro nostalgia',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=lite%20brite%20art%20luminous%20colorful%20pixel%20retro&image_size=square_hd'
  },
  {
    id: 2,
    prompt: 'high quality sci-fi illustration, a lone astronaut in a spacesuit stands on a desolate alien planet',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=sci-fi%20astronaut%20alien%20planet%20space&image_size=square_hd'
  },
  {
    id: 3,
    prompt: 'A hyper-detailed action scene set on a windswept mountain slope, two mountain goats in epic battle',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mountain%20goats%20battle%20windswept%20slope&image_size=square_hd'
  },
  {
    id: 4,
    prompt: 'Blonde, beautiful woman wearing a cropped satin top, seen from an elevated angle',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20blonde%20woman%20satin%20fashion&image_size=square_hd'
  },
  {
    id: 5,
    prompt: 'dark fantasy, high quality ultra detailed anime illustration, 1girl with very long hair',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dark%20fantasy%20anime%20girl%20long%20hair&image_size=square_hd'
  },
  {
    id: 6,
    prompt: 'high quality anime illustration, surreal night scene, a girl with glowing eyes in moonlight',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20surreal%20night%20moonlight%20girl&image_size=square_hd'
  },
  {
    id: 7,
    prompt: 'cat looking at itself in mirror, animalization, mirror reflection, photorealistic',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cat%20mirror%20reflection%20cute%20photorealistic&image_size=square_hd'
  },
  {
    id: 8,
    prompt: 'high quality sci-fi illustration, astronaut exploring crystalline alien structures',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=sci-fi%20crystalline%20alien%20structure%20exploration&image_size=square_hd'
  },
  {
    id: 9,
    prompt: 'Cutting-edge quantum computing research laboratory with pristine white surfaces',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=quantum%20lab%20futuristic%20white%20technology&image_size=square_hd'
  },
  {
    id: 10,
    prompt: 'A close-up of a face adorned with intricate black and blue patterns, artistic makeup',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=artistic%20face%20patterns%20black%20blue%20makeup&image_size=square_hd'
  },
  {
    id: 11,
    prompt: '3D cartoon style underwater scene, high quality render, clear blue-green water',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=3d%20cartoon%20underwater%20ocean%20fish&image_size=square_hd'
  },
  {
    id: 12,
    prompt: 'high quality illustration with ink painting oriental atmosphere, night scene',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ink%20painting%20oriental%20night%20chinese%20style&image_size=square_hd'
  },
  {
    id: 13,
    prompt: 'A sophisticated magazine cover portrait of a ginger-haired young model',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=magazine%20cover%20ginger%20model%20fashion&image_size=square_hd'
  },
  {
    id: 14,
    prompt: 'high quality humorous photo in a warm-lit American sports bar restaurant',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=sports%20bar%20warm%20light%20humor%20american&image_size=square_hd'
  },
  {
    id: 15,
    prompt: 'high quality fantasy concept art in warm orange tones, endless cracked wasteland',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fantasy%20wasteland%20orange%20cracked%20earth&image_size=square_hd'
  },
  {
    id: 16,
    prompt: 'ultra realistic 3D render, humorous scene in a McDonalds style fast food restaurant',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fast%20food%20restaurant%203d%20render%20humor&image_size=square_hd'
  },
]

export const styleGallery = [
  { id: 'sketch', name: 'Sketch', icon: '✏️', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=pencil%20sketch%20portrait%20drawing&image_size=square_hd' },
  { id: 'holiday', name: 'Holiday portrait', icon: '🎄', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=christmas%20holiday%20portrait%20festive&image_size=square_hd' },
  { id: 'dramatic', name: 'Dramatic', icon: '🎭', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dramatic%20lighting%20cinematic%20portrait&image_size=square_hd' },
  { id: 'plushie', name: 'Plushie', icon: '🧸', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20plushie%20toy%20soft%20stuffed&image_size=square_hd' },
  { id: 'bobblehead', name: 'Baseball bobblehead', icon: '⚾', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=baseball%20bobblehead%20sports%20figurine&image_size=square_hd' },
  { id: '3d-glam', name: '3D glam doll', icon: '👗', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=3d%20glam%20doll%20fashion%20elegant&image_size=square_hd' },
  { id: 'doodle', name: 'Doodle', icon: '🖍️', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=doodle%20cartoon%20funny%20drawing&image_size=square_hd' },
  { id: 'inkwork', name: 'Inkwork', icon: '🖋️', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ink%20art%20tattoo%20style%20black%20white&image_size=square_hd' },
  { id: 'fisheye', name: 'Fisheye', icon: '📸', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fisheye%20lens%20distorted%20urban&image_size=square_hd' },
  { id: 'pop-art', name: 'Pop art', icon: '🎨', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=pop%20art%20warhol%20style%20colorful&image_size=square_hd' },
  { id: 'ornament', name: 'Ornament', icon: '🎁', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ornate%20ornament%20decorative%20luxury&image_size=square_hd' },
  { id: 'sugar-cookie', name: 'Sugar cookie', icon: '🍪', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=sugar%20cookie%20cute%20frosted%20decorated&image_size=square_hd' },
  { id: 'art-school', name: 'Art school', icon: '🎓', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=art%20school%20studio%20creative%20painting&image_size=square_hd' },
]

export const templates = [
  { id: 1, title: 'Create a holiday card', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=holiday%20card%20festive%20greeting&image_size=square_hd', prompt: 'beautiful holiday greeting card design' },
  { id: 2, title: 'What would I look like as a K-Pop star?', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=kpop%20star%20korean%20pop%20idol&image_size=square_hd', prompt: 'K-pop idol portrait, glamorous stage outfit' },
  { id: 3, title: 'Me as The Girl with a Pearl', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=pearl%20earring%20vermeer%20painting%20style&image_size=square_hd', prompt: 'portrait in the style of Girl with a Pearl Earring' },
  { id: 4, title: 'Create an album cover', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=music%20album%20cover%20art%20design&image_size=square_hd', prompt: 'modern music album cover design' },
  { id: 5, title: 'Style me', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fashion%20stylist%20outfit%20makeover&image_size=square_hd', prompt: 'fashion makeover, stylish outfit transformation' },
  { id: 6, title: 'Create a professional product photo', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20product%20photography%20studio&image_size=square_hd', prompt: 'professional studio product photography' },
  { id: 7, title: 'Redecorate my room', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20room%20interior%20design%20decoration&image_size=square_hd', prompt: 'modern interior design, stylish room decoration' },
  { id: 8, title: 'Give us a matching outfit', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=matching%20outfits%20couple%20coordinated&image_size=square_hd', prompt: 'coordinated matching outfits for couple' },
  { id: 9, title: 'Create a professional job photo', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20headshot%20corporate%20portrait&image_size=square_hd', prompt: 'professional corporate headshot portrait' },
  { id: 10, title: 'Remove people in the background', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=clean%20background%20isolated%20portrait&image_size=square_hd', prompt: 'clean isolated portrait with no background distractions' },
  { id: 11, title: 'Restore an old photo', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=restored%20vintage%20photo%20enhanced%20color&image_size=square_hd', prompt: 'restored and enhanced vintage photograph' },
  { id: 12, title: 'Turn into a keychain', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=keychain%20charm%20cute%20miniature&image_size=square_hd', prompt: 'cute keychain charm design, miniature style' },
]

export const features = [
  {
    icon: '💰',
    title: '零成本创作',
    description: 'Raphael AI 图像生成器是世界上第一个完全免费的 AI 图像生成器，没有生成次数限制或注册要求。'
  },
  {
    icon: '✨',
    title: '最先进的质量',
    description: '场景感知智能路由会选择当前最合适的模型，以提供具有卓越细节和风格控制的照片级图像。'
  },
  {
    icon: '📝',
    title: '高级文本理解',
    description: '提供卓越的文本到图像功能，能够准确解释复杂的提示和文本叠加功能。'
  },
  {
    icon: '⚡',
    title: '闪电般快速的生成',
    description: '优化的推理管道确保在不影响质量的情况下快速生成图像。'
  },
  {
    icon: '🔒',
    title: '增强的隐私保护',
    description: '采用最小化数据收集原则，未登录请求通常仅作临时处理。'
  },
  {
    icon: '🎨',
    title: '多风格支持',
    description: '可以创建各种艺术风格的图像，从照片级真实感、动漫、油画到数字艺术。'
  }
]

export const testimonials = [
  {
    id: 1,
    name: 'Sophie Miller',
    role: '数字艺术家',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20portrait%20woman%20artist&image_size=square_hd',
    content: 'Raphael AI 完全改变了我的创作流程。图像质量令人惊叹，而且完全免费！',
    rating: 5
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: '游戏设计师',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20portrait%20asian%20man%20designer&image_size=square_hd',
    content: '速度和质量的结合无与伦比。我能够在几分钟内迭代多个概念。',
    rating: 5
  },
  {
    id: 3,
    name: 'Sarah Wang',
    role: '营销经理',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20portrait%20business%20woman%20marketing&image_size=square_hd',
    content: '无需注册就能直接使用，这太方便了。我们团队已经节省了大量时间。',
    rating: 5
  }
]

export const faqs = [
  {
    id: 1,
    question: '什么是 Raphael AI 及其工作原理？',
    answer: 'Raphael AI 图像生成器是一款完全免费的 AI 图像生成器，内置智能多模型路由系统。您无需注册，也没有生成次数限制，只需输入文字描述即可生成高质量图像。'
  },
  {
    id: 2,
    question: 'Raphael AI 真的免费使用吗？',
    answer: '是的，Raphael AI 图像生成器完全免费使用！我们致力于成为世界上最大、最强大的免费 AI 图像生成器。没有隐藏费用、无需信用卡，也没有生成次数限制。'
  },
  {
    id: 3,
    question: 'Raphael AI 与其他 AI 图像生成器有何不同？',
    answer: 'Raphael AI 图像生成器提供无生成次数限制的免费多模型智能路由能力。我们提供卓越的图像质量、快速的生成速度和完整的隐私保护，且无需任何费用或注册要求。'
  },
  {
    id: 4,
    question: '我需要创建账户才能使用 Raphael AI 吗？',
    answer: '无需账户——Raphael AI 图像生成器允许您访问 raphael.app 并立即开始生成图像。我们相信让每个人都能无障碍地使用人工智能。'
  },
  {
    id: 5,
    question: '我可以使用 Raphael AI 创建哪些类型的图像？',
    answer: 'Raphael AI 图像生成器允许您创建各种图像，包括逼真的场景、艺术插图、数字艺术、动漫风格图像等。我们的智能路由器会为每个提示选择最佳模型。'
  },
  {
    id: 6,
    question: 'Raphael AI 如何保护我的隐私？',
    answer: '我们采用最小化数据收集原则：未登录用户的请求通常仅作临时处理；登录后仅保存提供账户、历史记录、订阅和安全能力所必需的信息。'
  },
  {
    id: 7,
    question: '我可以使用生成的图像进行商业用途吗？',
    answer: '是的，您拥有使用 Raphael AI 生成的图像的权利。您可以将它们用于个人和商业目的，使其成为创作者和企业的理想选择。'
  }
]

export const generatedImages = [
  {
    id: 1,
    url: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=beautiful%20sunset%20landscape%20mountains%20lake&image_size=square_hd',
    prompt: 'beautiful sunset over mountain lake',
    timestamp: Date.now() - 3600000
  }
]
