safrom pathlib import Path
import json,math
from xml.sax.saxutils import escape
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import Paragraph
import fitz
from PIL import Image
root=Path(__file__).resolve().parents[1]
commands=json.loads((root/'ux-studio/commands.json').read_text())
c=canvas.Canvas(str(root/'docs/UX-Studio.pdf'),pagesize=(595,842))
c.setTitle('UX Studio â€” English command manual')
c.setAuthor('Daniel Rodrigues')
ink=HexColor('#102d30')
accent=HexColor('#c6fa74')
def text(x,y,value,size=12,bold=False,color=ink):
 c.setFillColor(color);c.setFont('Helvetica-Bold' if bold else 'Helvetica',size);c.drawString(x,y,value)
def para(y,value,size=12,mono=False):
 style=ParagraphStyle('body',fontName='Courier' if mono else 'Helvetica',fontSize=size,leading=size*1.5,textColor=ink)
 p=Paragraph(escape(value),style)
 _,height=p.wrap(499,600)
 p.drawOn(c,48,y-height)
 return y-height
def page(number,title):
 c.bookmarkPage(str(number));c.addOutlineEntry(title,str(number),0)
 text(48,796,'UX STUDIO / FIELD GUIDE',10,True)
 text(48,733,title,30,True)
 c.setStrokeColor(HexColor('#bdc9c1'));c.line(48,778,547,778);c.line(48,58,547,58)
 text(48,36,'Daniel Rodrigues Â· Version 2.0.0',10)
 text(520,36,str(number),10)
 if number>2:
  text(470,796,'Contents',10)
  c.linkRect('', '2',(466,787,547,811),relative=0,thickness=0)
c.setFillColor(ink);c.rect(0,0,595,842,fill=1,stroke=0)
text(48,785,'PRODUCT DESIGN / ENGLISH EDITION',11,True,accent)
text(42,642,'UX Studio',88,True,HexColor('#ffffff'))
text(48,582,'Command manual',32,False,HexColor('#ffffff'))
for i in range(16):
 c.setStrokeColor(accent);c.setLineWidth(1.2)
 c.roundRect(45+i*17,170+i*7,210,220,45,stroke=1)
text(48,90,'35 commands. One product design workflow.',15,False,HexColor('#ffffff'))
text(48,60,'Daniel Rodrigues / 2.0.0',11,False,accent)
c.showPage()
page(2,'Start with the task')
y=para(680,'Install the ux-studio folder in your Codex skills directory and start a new conversation in the project. If CODEX_HOME is customized, use its skills folder.')
y=para(y-20,'$ux-studio init Improve the booking flow and test recovery on mobile.',12,True)
y=para(y-20,'Use an English command followed by a specific target. The agent responds in your language. Portuguese aliases remain available. Standalone slash shortcuts depend on the host.')
text(48,480,'CONTENTS',11,True)
sections=[(3,'Complete cycle'),(4,'Create and evaluate'),(5,'Visual hierarchy'),(6,'Content and adaptation'),(7,'Quality and delivery'),(8,'Systems and feedback'),(9,'Motion and creative coding'),(10,'Creative direction and live editing'),(11,'Verification and examples')]
for n,title in sections:
 yy=445-(n-3)*37
 text(48,yy,str(n).zfill(2),11,True);text(88,yy,title,13)
 c.linkRect('',str(n),(48,yy-8,547,yy+16),relative=0,thickness=0)
c.showPage()
page(3,'init / the complete cycle')
for i,(title,body) in enumerate([
('Inspect','Read instructions, scripts and current product state. Preserve unrelated work and record a relevant baseline.'),
('Define','Identify the person, task, success condition and important recovery paths.'),
('Design','Choose hierarchy, content, states and visual direction that support the task.'),
('Implement','Connect the main path and alternatives. Add effects when they clarify a state or action.'),
('Verify','Check rendered behavior, keyboard, narrow screens and failure recovery. Fix and retest.'),
('Deliver','Review the diff, disclose unverified conditions and deploy when authorized.')]):
 y=672-i*87;text(48,y,title,16,True);para(y-12,body,11.5)
c.showPage()
groups=[commands[1:8],commands[8:13],commands[13:17],commands[17:21],commands[21:25],commands[25:30],commands[30:]]
# Seven entries fit at 83pt intervals; larger groups get compact but readable text.
for page_number,group in enumerate(groups,4):
 title=dict(sections)[page_number]
 page(page_number,title)
 height= min(135,570/len(group))
 for i,command in enumerate(group):
  y=680-i*height
  text(48,y,command['name'],18,True)
  para(y-12,command['description'],11)
  para(y-42,command['example'],10,True)
 c.showPage()
page(11,'Verification and examples')
y=para(680,'The website offers interactive examples with fictional data. Booking and payment flows are local simulations. They help inspect a pattern and its consequences without performing external transactions.')
y=para(y-20,'Examples were authored during the development session using UX Studio guidance. Their controls, exports and state transitions are tested. They are illustrative fixtures; independent agent benchmark results are still future work.')
y=para(y-20,'Compare each version by completing the task. Check keyboard access, a narrow viewport, reduced motion, repeated actions and recovery. A screenshot verifies appearance. Runtime behavior needs execution.')
y=para(y-20,'The 3D example uses WebGL, GLSL and depth testing. The 2D example uses a particle field. The sound example requires explicit activation. All visual confirmations remain visible without audio.')
y=para(y-20,'The broader roadmap includes deeper research templates, verified host integrations, a one-command installer and more automated audits. Read ROADMAP.md for pending work.')
text(48,y-48,'Open the interactive examples',13,True)
c.linkURL('https://iwerry.github.io/ux-studio/?lang=en',(48,y-58,350,y-28),relative=0)
c.showPage();c.save()
pdf=fitz.open(root/'docs/UX-Studio.pdf')
alltext=''.join(p.get_text() for p in pdf)
assert len(pdf)==11
assert all('$ux-studio '+v['name'] in alltext for v in commands)
sheet=Image.new('RGB',(800,855),'#dddddd')
for i,p in enumerate(pdf):
 pix=p.get_pixmap(matrix=fitz.Matrix(.32,.32))
 sheet.paste(Image.frombytes('RGB',(pix.width,pix.height),pix.samples),(i%4*200,i//4*285))
(root/'test-results').mkdir(exist_ok=True)
sheet.save(root/'test-results/manual-proof.png')
print(len(pdf),'pages,',len(commands),'commands')
