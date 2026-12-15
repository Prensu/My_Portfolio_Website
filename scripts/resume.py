"""Run with reportlab after npm run content to rebuild the project resume."""
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import simpleSplit
import json

projects=json.load(open('.generated/projects.json'))
c=Canvas('public/Prensu-Dangol-Resume.pdf',pagesize=A4)
c.setTitle("Prensu Dangol | Developer Resume")
c.setAuthor("Prensu Dangol")
navy='#10233f'
blue='#2155d8'
slate='#324760'
def label(x,y,s,size=10,font='Helvetica',color=slate,url=None):
    c.setFont(font,size)
    c.setFillColor(HexColor(color))
    c.drawString(x,y,s)
    if url:c.linkURL(url,(x,y-3,x+c.stringWidth(s,font,size),y+size),relative=0)
def section(y,title):
    label(44,y,title,11,'Helvetica-Bold',blue)
    c.setStrokeColor(HexColor('#ccd8e5'))
    c.line(44,y-8,550,y-8)
def paragraph(y,s,size=10.75,width=499,x=44):
    for line in simpleSplit(s,'Helvetica',size,width):
        label(x,y,line,size)
        y-=15
    return y
label(44,769,'Prensu Dangol',34,'Helvetica-Bold',navy)
label(44,740,'Full-stack Developer & AI Engineer',16,'Helvetica-Bold',blue)
label(44,714,'Nepal',11)
label(89,714,'dangolprensu17newar@gmail.com',10.5,color=blue,url='mailto:dangolprensu17newar@gmail.com')
label(274,714,'github.com/Prensu',10.5,color=blue,url='https://github.com/Prensu')
label(385,714,'LinkedIn',10.5,color=blue,url='https://www.linkedin.com/in/prensu-dangol-37ab56273/')
label(444,714,'prensu.com.np',10.5,color=blue,url='https://prensu.com.np/')
paragraph(676,"I build Python tools for code review, machine learning and media processing. My web projects span React storefronts, admin dashboards and APIs that handle rental inventory and pricing.",11.5)
section(613,"TECHNICAL SKILLS")
for i,(title,info) in enumerate([("Web development","TypeScript, React, Next.js, Node.js, Express, FastAPI"),("Data and AI","Python, SQL, MongoDB, Prisma, SQLite, Keras, TensorFlow, Gemini"),("Tools and testing","Git, GitHub, FFmpeg, Streamlit, Pytest, Ruff, Pydantic")]):
    label(44,582-23*i,title,10.5,'Helvetica-Bold',navy)
    label(162,582-23*i,info,10.5)
section(492,"SELECTED PROJECTS")
y=456
for project,info in zip(projects,[
"Built a React storefront and admin dashboard for trekking gear rentals and sales. Implemented date-overlap checks in MongoDB and pricing rules for orders combining rented gear and purchased supplies.",
"Combined language model feedback with static analysis. Validated line references, merged duplicate findings and implemented rule-based verdicts. Included 15 labeled cases to evaluate review quality.",
"Built resumable uploads for large recordings and an FFmpeg worker that compensates for audio filter delay while preserving the video stream and GoPro telemetry. Added synthetic GoPro tests.",
"Trained a convolutional neural network on 37,800 images with 4,200 held out for validation. Built a Streamlit interface that converts uploaded images to normalized 28 × 28 grayscale inputs."
]):
    label(44,y,project["title"],14,'Helvetica-Bold',navy)
    if project["demo"]:label(430,y,'Live demo',10,color=blue,url=project["demo"])
    label(495,y,'View code',10,color=blue,url=project['repo'])
    label(44,y-18,'  /  '.join(project["stack"]),9.5,'Helvetica-Bold',blue)
    y=paragraph(y-39,info)-27
assert y>0
c.save()
