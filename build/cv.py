"""Writes the CV in English, Spanish and Portuguese as PDF, one page each.   python build/cv.py"""
import functools
import http.server
import threading
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
GH = "https://github.com/FilosofoCaucano/"
SITE = "https://main.dvp96gnnlun1.amplifyapp.com/"
a = lambda href, text: f'<a href="{href}">{text}</a>'

CV = {
    "en": {
        "title": "Systems Engineer. Backend, IoT and cloud", "place": "Tuluá, Valle del Cauca, Colombia", "site": (SITE, "Portfolio"),
        "profile": ("Profile", "Systems Engineer (Universidad del Valle, 2025), registered with COPNIA, the Colombian engineering council. I work where software meets physical infrastructure: today I maintain and build in-house software on AWS, and I audit public-lighting networks with GIS tools and data analysis. My technical focus is backend development in Python, SQL and REST APIs, backed by training in machine learning, generative AI (RAG and vector databases), IoT, LoRaWAN and AWS. I'm building toward a cloud engineering role, and I'm open to remote work with international teams and to relocation."),
        "work": ("Experience", [
            ("Information Systems Engineer", "INTECOAL S.A.S., public-lighting oversight", "Jul 2025 – Present", [
                "Maintain and extend the in-house platform for assets and requests: Next.js, GraphQL and Cognito on AWS Amplify.",
                "Build a web module for billing and collections, hosted on AWS.",
                "Survey and geo-reference public-lighting assets with GIS tools, in one consolidated inventory.",
                "Audit lighting in several municipalities, including Tuluá, for compliance with RETILAP, the Colombian regulation.",
                "Write oversight reports for government entities and analyze consumption data to detect billing inconsistencies.",
                "Administer Microsoft 365, cloud backups and the maintenance plan for all equipment."]),
            ("Technical assistant and software support", "Globalatam", "2024 – 2025", [
                "Installed, configured and repaired software on automotive diagnostic machinery (wheel aligners, sensors).",
                "Gathered and documented technical requirements under ISO/IEC/IEEE 29148:2018 and ISO 24641:2023.",
                "Supported clients directly and built corporate websites, working through remote-access tools."])]),
        "skills": ("Skills", [
            ("Languages", "Python, SQL, JavaScript, TypeScript"), ("Databases", "PostgreSQL, MySQL, SQL Server, MongoDB, SQLite"),
            ("Backend and APIs", "FastAPI, Django REST, NestJS, Next.js, Spring Boot, REST design, JWT authentication"),
            ("AI and ML", "TensorFlow, scikit-learn, Keras; RAG, embeddings, similarity search, LangChain, vector databases (pgvector, ChromaDB, MongoDB, Cassandra)"),
            ("Cloud and DevOps", "AWS (S3, Lambda, Amplify), Docker, Git, GitHub Actions, Nginx, Railway, Vercel"),
            ("GIS, IoT and IT", "ArcGIS, geo-referencing, LoRaWAN, HCIA-IoT, AutoCAD 2D/3D, Microsoft 365, technical support")]),
        "projects": ("Projects", [
            ("Andean instrument recognition", "2025", f"Undergraduate thesis, {a('https://hdl.handle.net/10893/38602', 'published')}. Identifies 12 instruments from audio with convolutional networks and MFCC: 97% accuracy on 1,380 test clips. Django and React. {a('https://filosofocaucano.github.io/music-machine-learning-frontend/', 'Try it')}"),
            ("Colombia se puebla", "2026", f"Interactive map of when each of the 1,122 municipalities of Colombia was founded, with the source of every date. Wikidata (SPARQL), GeoJSON and Canvas; the data downloads as CSV. {a('https://colombiasepuebla.com/', 'Open')}"),
            ("TallerTech", "2024", f"Management system for auto repair shops, built as a team: FastAPI, React and PostgreSQL with Docker Compose. {a(GH + 'TallerTech', 'Code')}"),
            ("Soil telemetry node", "2026", f"ESP32 sending sensor readings over MQTT, with an AWS IoT Core and DynamoDB template. In development, simulated. {a(GH + 'soil-telemetry-node', 'Code')}"),
            ("Carga Brava", "2026", f"Truck simulator in Godot 4 for Android and the browser: open map, its own physics, three languages, automatic tests. {a('https://filosofocaucano.github.io/carga-brava/', 'Play')}"),
            ("Rackituq", "2025", f"A programming language of my own: grammar, interpreter and evaluator in Racket. {a(GH + 'rackituq', 'Code')}"),
            ("Cenit", "2026", f"The two days a year when the sun is overhead in each Colombian town. Web, Android and PC. {a('https://filosofocaucano.github.io/cenit/', 'Open')}")]),
        "study": ("Education", [
            ("Systems Engineering", "Universidad del Valle, Tuluá. Graduated with Academic Excellence", "2020 – 2025")],
            "<b>Certificates:</b> Vector Database Fundamentals (4 courses, IBM / Coursera, 2026); AWS Cloud Technical Essentials (Coursera, 2026); Meta Backend Developer (Coursera, 2026); Introduction to LoRaWAN (Semtech, 2026); HCIA-IoT (Huawei, 2026); AutoCAD 2D and 3D (SENA, 2026); Relational Databases (Coursera, 2024). In progress: CONTE electrical competency (expected 2027)."),
        "langs": ("Languages", "Spanish (native), English (B2+), Portuguese (basic)."),
    },
    "es": {
        "title": "Ingeniero de Sistemas. Backend, IoT y nube", "place": "Tuluá, Valle del Cauca, Colombia", "site": (SITE + "es.html", "Portafolio"),
        "profile": ("Perfil", "Ingeniero de Sistemas (Universidad del Valle, 2025) con matrícula profesional COPNIA. Trabajo donde el software se encuentra con la infraestructura física: hoy mantengo y desarrollo software interno en AWS, y hago interventoría de alumbrado público con herramientas SIG y análisis de datos. Mi enfoque técnico es el backend en Python, SQL y APIs REST, con formación en machine learning, IA generativa (RAG y bases de datos vectoriales), IoT, LoRaWAN y AWS. Voy hacia la ingeniería de nube, con disponibilidad para trabajo remoto y para reubicarme."),
        "work": ("Experiencia", [
            ("Ingeniero de Sistemas de Información", "INTECOAL S.A.S., interventoría de alumbrado", "jul. 2025 – hoy", [
                "Mantengo y amplío la plataforma interna de inventario y PQRS: Next.js, GraphQL y Cognito sobre AWS Amplify.",
                "Desarrollo un módulo web de facturación y recaudo, alojado en AWS.",
                "Levanto y georreferencio la infraestructura eléctrica con herramientas SIG, en un inventario consolidado.",
                "Verifico que el alumbrado de varios municipios, incluido el contrato de Tuluá, cumpla el RETILAP.",
                "Elaboro informes para entidades de gobierno y busco inconsistencias en los datos de consumo y facturación.",
                "Administro Microsoft 365, los respaldos en la nube y el plan de mantenimiento de los equipos."]),
            ("Asistente técnico y soporte en software", "Globalatam", "2024 – 2025", [
                "Instalé, configuré y reparé software en maquinaria automotriz de diagnóstico (alineadoras, sensores).",
                "Levanté requerimientos técnicos y documenté bajo ISO/IEC/IEEE 29148:2018 e ISO 24641:2023.",
                "Atendí clientes directamente e hice sitios web corporativos, con herramientas de acceso remoto."])]),
        "skills": ("Habilidades", [
            ("Lenguajes", "Python, SQL, JavaScript, TypeScript"), ("Bases de datos", "PostgreSQL, MySQL, SQL Server, MongoDB, SQLite"),
            ("Backend y APIs", "FastAPI, Django REST, NestJS, Next.js, Spring Boot, diseño REST, autenticación JWT"),
            ("IA y ML", "TensorFlow, scikit-learn, Keras; RAG, embeddings, búsqueda por similitud, LangChain, bases vectoriales (pgvector, ChromaDB, MongoDB, Cassandra)"),
            ("Nube y DevOps", "AWS (S3, Lambda, Amplify), Docker, Git, GitHub Actions, Nginx, Railway, Vercel"),
            ("SIG, IoT y TI", "ArcGIS, georreferenciación, LoRaWAN, HCIA-IoT, AutoCAD 2D/3D, Microsoft 365, soporte técnico")]),
        "projects": ("Proyectos", [
            ("Reconocimiento de instrumentos andinos", "2025", f"Trabajo de grado, {a('https://hdl.handle.net/10893/38602', 'publicado')}. Identifica 12 instrumentos en un audio con redes convolucionales y MFCC: 97 % de acierto en 1.380 audios de prueba. Django y React. {a('https://filosofocaucano.github.io/music-machine-learning-frontend/', 'Probar')}"),
            ("Colombia se puebla", "2026", f"Mapa interactivo de cuándo se fundó cada uno de los 1.122 municipios de Colombia, con la fuente de cada fecha. Wikidata (SPARQL), GeoJSON y Canvas; los datos se descargan en CSV. {a('https://colombiasepuebla.com/', 'Abrir')}"),
            ("TallerTech", "2024", f"Gestión de talleres automotrices, hecho en equipo: FastAPI, React y PostgreSQL con Docker Compose. {a(GH + 'TallerTech', 'Código')}"),
            ("Nodo de telemetría de suelo", "2026", f"ESP32 que manda lecturas de sensores por MQTT, con plantilla para AWS IoT Core y DynamoDB. En desarrollo, simulado. {a(GH + 'soil-telemetry-node', 'Código')}"),
            ("Carga Brava", "2026", f"Simulador de camiones en Godot 4 para Android y navegador: mapa abierto, física propia, tres idiomas y pruebas automáticas. {a('https://filosofocaucano.github.io/carga-brava/', 'Jugar')}"),
            ("Rackituq", "2025", f"Lenguaje de programación propio: gramática, intérprete y evaluador en Racket. {a(GH + 'rackituq', 'Código')}"),
            ("Cenit", "2026", f"Los dos días del año en que el sol pasa por el cenit de cada municipio. Web, Android y PC. {a('https://filosofocaucano.github.io/cenit/', 'Abrir')}")]),
        "study": ("Formación", [
            ("Ingeniería de Sistemas", "Universidad del Valle, sede Tuluá. Grado con excelencia académica", "2020 – 2025")],
            "<b>Certificados:</b> Vector Database Fundamentals (4 cursos, IBM / Coursera, 2026); AWS Cloud Technical Essentials (Coursera, 2026); Meta Backend Developer (Coursera, 2026); Introduction to LoRaWAN (Semtech, 2026); HCIA-IoT (Huawei, 2026); AutoCAD 2D y 3D (SENA, 2026); Bases de Datos Relacionales (Coursera, 2024). En curso: competencias eléctricas CONTE (prevista para 2027)."),
        "langs": ("Idiomas", "Español (nativo), inglés (B2+), portugués (básico)."),
    },
    "pt": {
        "title": "Engenheiro de Sistemas. Backend, IoT e nuvem", "place": "Tuluá, Valle del Cauca, Colômbia", "site": (SITE + "pt.html", "Portfólio"),
        "profile": ("Perfil", "Engenheiro de Sistemas (Universidad del Valle, 2025), com registro profissional no COPNIA, o conselho de engenharia da Colômbia. Trabalho onde o software encontra a infraestrutura física: hoje mantenho e desenvolvo software interno na AWS e faço auditoria de iluminação pública com ferramentas SIG e análise de dados. Meu foco técnico é o backend em Python, SQL e APIs REST, com formação em machine learning, IA generativa (RAG e bancos de dados vetoriais), IoT, LoRaWAN e AWS. Sigo rumo à engenharia de nuvem, com disponibilidade para trabalho remoto e para mudança."),
        "work": ("Experiência", [
            ("Engenheiro de Sistemas de Informação", "INTECOAL S.A.S., fiscalização de iluminação pública", "jul. 2025 – hoje", [
                "Mantenho e amplio a plataforma interna de inventário e solicitações: Next.js, GraphQL e Cognito na AWS Amplify.",
                "Desenvolvo um módulo web de faturamento e arrecadação, hospedado na AWS.",
                "Levanto e georreferencio a infraestrutura elétrica com ferramentas SIG, em um inventário consolidado.",
                "Verifico se a iluminação de vários municípios, incluindo Tuluá, cumpre o RETILAP, o regulamento colombiano.",
                "Elaboro relatórios para órgãos públicos e procuro inconsistências nos dados de consumo e faturamento.",
                "Administro o Microsoft 365, os backups na nuvem e o plano de manutenção dos equipamentos."]),
            ("Assistente técnico e suporte de software", "Globalatam", "2024 – 2025", [
                "Instalei, configurei e reparei software em máquinas de diagnóstico automotivo (alinhadores, sensores).",
                "Levantei requisitos técnicos e os documentei conforme ISO/IEC/IEEE 29148:2018 e ISO 24641:2023.",
                "Atendi clientes diretamente e fiz sites corporativos, com ferramentas de acesso remoto."])]),
        "skills": ("Habilidades", [
            ("Linguagens", "Python, SQL, JavaScript, TypeScript"), ("Bancos de dados", "PostgreSQL, MySQL, SQL Server, MongoDB, SQLite"),
            ("Backend e APIs", "FastAPI, Django REST, NestJS, Next.js, Spring Boot, design REST, autenticação JWT"),
            ("IA e ML", "TensorFlow, scikit-learn, Keras; RAG, embeddings, busca por similaridade, LangChain, bancos vetoriais (pgvector, ChromaDB, MongoDB, Cassandra)"),
            ("Nuvem e DevOps", "AWS (S3, Lambda, Amplify), Docker, Git, GitHub Actions, Nginx, Railway, Vercel"),
            ("SIG, IoT e TI", "ArcGIS, georreferenciamento, LoRaWAN, HCIA-IoT, AutoCAD 2D/3D, Microsoft 365, suporte técnico")]),
        "projects": ("Projetos", [
            ("Reconhecimento de instrumentos andinos", "2025", f"Trabalho de conclusão de curso, {a('https://hdl.handle.net/10893/38602', 'publicado')}. Identifica 12 instrumentos em um áudio com redes convolucionais e MFCC: 97% de acerto em 1.380 áudios de teste. Django e React. {a('https://filosofocaucano.github.io/music-machine-learning-frontend/', 'Testar')}"),
            ("Colombia se puebla", "2026", f"Mapa interativo de quando foi fundado cada um dos 1.122 municípios da Colômbia, com a fonte de cada data. Wikidata (SPARQL), GeoJSON e Canvas; os dados podem ser baixados em CSV. {a('https://colombiasepuebla.com/', 'Abrir')}"),
            ("TallerTech", "2024", f"Gestão de oficinas mecânicas, feito em equipe: FastAPI, React e PostgreSQL com Docker Compose. {a(GH + 'TallerTech', 'Código')}"),
            ("Nó de telemetria de solo", "2026", f"ESP32 que manda leituras de sensores por MQTT, com modelo para AWS IoT Core e DynamoDB. Em desenvolvimento, simulado. {a(GH + 'soil-telemetry-node', 'Código')}"),
            ("Carga Brava", "2026", f"Simulador de caminhões em Godot 4 para Android e navegador: mapa aberto, física própria, três idiomas e testes automáticos. {a('https://filosofocaucano.github.io/carga-brava/', 'Jogar')}"),
            ("Rackituq", "2025", f"Linguagem de programação própria: gramática, interpretador e avaliador em Racket. {a(GH + 'rackituq', 'Código')}"),
            ("Cenit", "2026", f"Os dois dias do ano em que o sol passa pelo zênite de cada município. Web, Android e PC. {a('https://filosofocaucano.github.io/cenit/', 'Abrir')}")]),
        "study": ("Formação", [
            ("Engenharia de Sistemas", "Universidad del Valle, Tuluá. Formado com excelência acadêmica", "2020 – 2025")],
            "<b>Certificados:</b> Vector Database Fundamentals (4 cursos, IBM / Coursera, 2026); AWS Cloud Technical Essentials (Coursera, 2026); Meta Backend Developer (Coursera, 2026); Introduction to LoRaWAN (Semtech, 2026); HCIA-IoT (Huawei, 2026); AutoCAD 2D e 3D (SENA, 2026); Bancos de Dados Relacionais (Coursera, 2024). Em andamento: competências elétricas CONTE (prevista para 2027)."),
        "langs": ("Idiomas", "Espanhol (nativo), inglês (B2+), português (básico)."),
    },
}

CSS = """
@font-face { font-family: Rubik; src: url(assets/fonts/rubik-800.woff2); font-weight: 800 } @font-face { font-family: Atkinson; src: url(assets/fonts/atkinson-hyperlegible-next-latin-400-normal.woff2); font-weight: 400 } @font-face { font-family: Atkinson; src: url(assets/fonts/atkinson-hyperlegible-next-latin-700-normal.woff2); font-weight: 700 }
@page { size: Letter; margin: 0 } * { box-sizing: border-box; margin: 0 } body { width: 8.5in; height: 11in; font: 8.95pt/1.33 Atkinson; color: #14231C; -webkit-print-color-adjust: exact }
header { height: 1.72in; padding: .3in .5in 0; color: #F4EFE2; background: #1747D6 url(ART) 0 0 / 100% 100% }
.art { width: 8.5in; height: 1.72in; background: #1747D6 url(/assets/img/valley-day.webp) right -.1in bottom -.02in / auto 2.45in no-repeat; position: relative } .art::before { content: ''; position: absolute; inset: 0 3.3in 0 0; background: #1747D6; clip-path: polygon(0 0, 100% 0, 88% 100%, 0 100%) }
h1 { font: 800 23pt/1 Rubik; letter-spacing: -.02em } header p { font-size: 9.4pt; margin-top: 4pt } header .role { font-size: 11pt; font-weight: 700; margin-top: 5pt } header a { color: inherit }
main { padding: .16in .5in 0; display: grid; grid-template-columns: 1in 1fr; gap: 6.5pt 14pt } h2 { font: 800 10.4pt/1.25 Rubik; color: #1747D6 } h3 { font: 700 9.4pt/1.3 Atkinson; display: flex; justify-content: space-between; gap: 12pt } h3 span { font-weight: 400 } h3 time { font-weight: 400; white-space: nowrap }
section { border-top: 1.6pt solid #E2B23C; padding-top: 4pt } h2 { border-top: 1.6pt solid #E2B23C; padding-top: 4pt } ul { padding-left: 10pt; margin: 1pt 0 4pt } ul:last-child { margin-bottom: 0 } li::marker { content: '▪ '; color: #B5871F } p + p { margin-top: 1.6pt } a { color: #1747D6 }
"""


ART = b""


def page(lang):
    c = CV[lang]
    row = lambda name, body: f"<h2>{name}</h2><section>{body}</section>"
    work = "".join(f"<h3><b>{t}<span>. {w}</span></b><time>{y}</time></h3><ul>{''.join(f'<li>{x}</li>' for x in li)}</ul>" for t, w, y, li in c["work"][1])
    links = " &nbsp; ".join([c["place"], a("mailto:williamdavidcv@gmail.com", "williamdavidcv@gmail.com")])
    links2 = " &nbsp; ".join([a("https://www.linkedin.com/in/willian-david-correa-valencia-595247271/", "LinkedIn"), a("https://github.com/FilosofoCaucano", "github.com/FilosofoCaucano"), a(*c["site"])])
    return (f'<!doctype html><html lang="{lang}"><meta charset="utf-8"><base href="/"><title>Willian David Correa Valencia, CV</title><style>{CSS.replace("ART", "/cv-art.jpg")}</style>'
            f'<header><h1>Willian David<br>Correa Valencia</h1><p class="role">{c["title"]}</p><p>{links}<br>{links2}</p></header><main>'
            + row(c["profile"][0], f"<p>{c['profile'][1]}</p>") + row(c["work"][0], work)
            + row(c["skills"][0], "".join(f"<p><b>{k}:</b> {v}.</p>" for k, v in c["skills"][1]))
            + row(c["projects"][0], "".join(f"<p><b>{n}</b> ({y}). {t}</p>" for n, y, t in c["projects"][1]))
            + row(c["study"][0], "".join(f"<h3><b>{t}<span>. {w}</span></b><time>{y}</time></h3>" for t, w, y in c["study"][1]) + f"<p>{c['study'][2]}</p>")
            + row(c["langs"][0], f"<p>{c['langs'][1]}</p>") + "</main></html>")


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def do_GET(self):
        if self.path == "/cv-art.jpg":
            self.send_response(200)
            self.send_header("content-type", "image/jpeg")
            self.end_headers()
            self.wfile.write(ART)
        elif self.path in [f"/cv-{x}" for x in CV]:
            self.send_response(200)
            self.send_header("content-type", "text/html; charset=utf-8")
            self.end_headers()
            self.wfile.write(page(self.path[-2:]).encode())
        else:
            super().do_GET()


server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=ROOT))
threading.Thread(target=server.serve_forever, daemon=True).start()
with sync_playwright() as p:
    browser = p.chromium.launch()
    # The valley of the header, as one JPEG: a PDF stores WebP pictures without compression.
    tab = browser.new_page(viewport={"width": 816, "height": 400}, device_scale_factor=2.5)
    tab.goto(f"http://127.0.0.1:{server.server_port}/cv-en")
    tab.evaluate("document.body.innerHTML = '<div class=art></div>'")
    tab.wait_for_timeout(400)
    ART = tab.locator(".art").screenshot(type="jpeg", quality=86)
    for lang in CV:
        tab = browser.new_page(viewport={"width": 816, "height": 1056})
        tab.goto(f"http://127.0.0.1:{server.server_port}/cv-{lang}")
        tab.evaluate("document.fonts.ready")
        used = tab.evaluate("document.querySelector('main').getBoundingClientRect().bottom / 96")
        assert used <= 10.8, f"{lang}: the text needs {used:.2f} in and the page has 11"
        tab.pdf(path=ROOT / f"assets/cv-{lang}.pdf", prefer_css_page_size=True, print_background=True)
        print(lang, f"{used:.2f} in of 11")
    browser.close()
