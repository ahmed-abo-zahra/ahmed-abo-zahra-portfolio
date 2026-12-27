from pathlib import Path
from reportlab.platypus import SimpleDocTemplate, Paragraph
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from pypdf import PdfReader
import shutil
OUT=Path(__file__).resolve().parents[2]/'output/cv'
OUT.mkdir(parents=True, exist_ok=True)
PUBLIC=OUT.parent.parent/'site/public'
INK=HexColor('#163d35')
body=ParagraphStyle('body',fontName='Helvetica',fontSize=9.2,leading=12,spaceAfter=2.6,textColor=HexColor('#202020'))
project=ParagraphStyle('project',parent=body,spaceBefore=5)
small=ParagraphStyle('small',parent=body,fontSize=8.8,leading=11.8)
heading=ParagraphStyle('heading',parent=body,fontName='Helvetica-Bold',fontSize=10.3,textColor=INK,spaceBefore=7,spaceAfter=3)
name=ParagraphStyle('name',parent=body,fontName='Helvetica-Bold',fontSize=24,leading=28,textColor=INK)
title=ParagraphStyle('title',parent=body,fontName='Helvetica-Bold',fontSize=12,leading=17,spaceAfter=6)
def link(label,url):return f'<link href="{url}" color="#163d35"><u>{label}</u></link>'
story=[]
def p(text,style=body):story.append(Paragraph(text,style))
def section(text):p(text,heading)
def bullet(text):p('- '+text)
p('Ahmed Abo Zahra',name)
p('Full-Stack Developer | React, Next.js, TypeScript, PostgreSQL',title)
p('New Damietta, Egypt | +20 101 075 2614 | '+link('ahmedabozahra68@gmail.com','mailto:ahmedabozahra68@gmail.com'),small)
p(link('ahmedabozahra.me','https://ahmedabozahra.me')+' | '+link('linkedin.com/in/ahmed-abo-zahra','https://www.linkedin.com/in/ahmed-abo-zahra/')+' | '+link('github.com/ahmed-abo-zahra','https://github.com/ahmed-abo-zahra'),small)
section('PROFILE')
p('Full-stack developer who builds web applications end to end: Arabic and English interfaces, REST APIs, PostgreSQL schemas, and deployment. Built a multi-partner store with transactional checkout and delivered live client websites as a freelancer since 2025. Computer Science &amp; Engineering student, graduating 2028.')
section('TECHNICAL SKILLS')
p('<b>Frontend:</b> React, Next.js (App Router), TypeScript, JavaScript, Tailwind CSS, HTML, CSS, responsive and RTL interfaces, GSAP')
p('<b>Backend:</b> Node.js, REST APIs, Next.js route handlers, authentication and signed sessions, server-side validation, rate limiting')
p('<b>Database:</b> PostgreSQL, Supabase, SQL migrations, transactions, row-level security')
p('<b>Testing &amp; delivery:</b> Playwright, Node.js test runner, Git, GitHub, Vercel, technical SEO')
section('EXPERIENCE')
p('<b>Freelance Full-Stack Web Developer</b> | 2025 - Present')
bullet('Deliver client websites from requirements and content structure through design, development, testing, and launch.')
bullet('Work directly with clients as the only developer, turning business needs into a clear scope and a live product.')
section('SELECTED PROJECTS')
p('<b>ASO CLO | Multi-partner e-commerce platform</b> - '+link('Full demo','https://aso-clo-platform.vercel.app/')+' | '+link('Case study','https://ahmedabozahra.me/work/aso-clo'),project)
p('Next.js, React, TypeScript, PostgreSQL, Supabase, Tailwind CSS',small)
bullet('Built a bilingual storefront, REST API, and three-partner dashboard, now used by the brand owners on their own private hosting; the public demo runs on sample data.')
bullet('Wrote checkout as a single PostgreSQL transaction that locks stock, recalculates prices and discounts, and splits a mixed cart into one order per partner.')
bullet('Added idempotency keys so a retried checkout cannot create a second order or deduct stock twice.')
bullet('Protected data with signed expiring sessions, server-side ownership checks, row-level security, and rate limiting, backed by automated security tests.')
p('<b>AI content tool | Private client project</b>',project)
p('Next.js, TypeScript, Node.js, PostgreSQL, Gemini API',small)
bullet('Built an internal tool where AI drafts Facebook and LinkedIn posts, the business owner approves them, and approved posts are scheduled automatically.')
p('<b>Easylink Telecom | Company website, client project</b> - '+link('Live website','https://easylink-eg.com/'),project)
p('Next.js, React, TypeScript, Tailwind CSS, GSAP',small)
bullet('Designed and built a 20-page website for a telecom and security systems provider, live on the company domain.')
bullet('Gave each service its own page with phone, email, WhatsApp, and quote routes, plus Arabic and English content, page metadata, and a sitemap.')
p('<b>Qalb Zaker | Arabic landing page, client project</b> - '+link('Live page','https://qalb-zaker.vercel.app/'),project)
p('HTML, CSS, JavaScript, GSAP, Lenis',small)
bullet('Designed and built a right-to-left landing page for a daily adhkar app, with responsive layouts and scroll-driven motion.')
p('<b>Bookworm | Digital library and reader</b> - '+link('Live app','https://bookworm-iota-livid.vercel.app/'),project)
p('React, React Router, Vite, serverless function, Gutendex API',small)
bullet('Built book search, a browser reader, bookmarks, and saved progress, with a serverless function that validates requests and fetches book text.')
section('EDUCATION &amp; TRAINING')
p('<b>New Mansoura University</b> | Bachelor\'s degree, Computer Science &amp; Engineering | October 2024 - Expected 2028')
p('<b>Creativa</b> | Full-Stack Web Development Summer Training | 2024')
section('LANGUAGES')
p('Arabic: Native | English: Good working proficiency')
file=OUT/'Ahmed_Abo_Zahra_CV.pdf'
SimpleDocTemplate(str(file),pagesize=A4,leftMargin=38,rightMargin=38,topMargin=26,bottomMargin=24,title='Ahmed Abo Zahra - Full-Stack Developer',author='Ahmed Abo Zahra').build(story)
r=PdfReader(file);assert len(r.pages)==1,f'Expected one page, got {len(r.pages)}'
urls=[a.get_object().get('/A',{}).get('/URI') for page in r.pages for a in page.get('/Annots',[])]
assert len(urls)==9 and all(urls),urls
for dst in [OUT/'Ahmed_Abo_Zahra_Jobs_CV.pdf',PUBLIC/file.name,PUBLIC/'Ahmed_Abo_Zahra_Jobs_CV.pdf']:shutil.copy2(file,dst)
print('PASS: one-page jobs CV, nine link annotations',urls)
