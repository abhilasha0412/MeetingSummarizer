import os
from pathlib import Path
import streamlit as st
import streamlit.components.v1 as components
from dotenv import load_dotenv

load_dotenv()

# Streamlit Page Config
st.set_page_config(
    page_title="SynapseAI • Meeting Summarizer",
    page_icon="⚡",
    layout="wide",
    initial_sidebar_state="collapsed"
)

# Custom CSS to hide default Streamlit chrome & enable full-width luxury container
st.markdown("""
<style>
/* Hide Streamlit Header, Sidebar & Footer */
#MainMenu { visibility: hidden; display: none !important; }
header { visibility: hidden; display: none !important; }
footer { visibility: hidden; display: none !important; }
[data-testid="stSidebar"] { display: none !important; }
[data-testid="stHeader"] { display: none !important; }
[data-testid="stToolbar"] { display: none !important; }

/* Reset Streamlit default padding to zero for true full-page aesthetic */
.block-container {
    padding-top: 0rem !important;
    padding-bottom: 0rem !important;
    padding-left: 0rem !important;
    padding-right: 0rem !important;
    max-width: 100% !important;
}

iframe {
    width: 100% !important;
    min-height: 100vh !important;
    border: none !important;
    display: block;
}
</style>
""", unsafe_allow_html=True)

# Build bundled standalone HTML application
BASE_DIR = Path(__file__).resolve().parent
STATIC_DIR = BASE_DIR / "static"
HTML_FILE = STATIC_DIR / "index.html"
CSS_FILE = STATIC_DIR / "css" / "styles.css"
VISUALIZER_FILE = STATIC_DIR / "js" / "visualizer.js"
APP_JS_FILE = STATIC_DIR / "js" / "app.js"

html_content = HTML_FILE.read_text(encoding="utf-8")
css_content = CSS_FILE.read_text(encoding="utf-8")
visualizer_content = VISUALIZER_FILE.read_text(encoding="utf-8")
app_js_content = APP_JS_FILE.read_text(encoding="utf-8")

# Extract environment secrets if present
env_groq_key = st.secrets.get("GROQ_API_KEY", os.getenv("GROQ_API_KEY", ""))
env_gemini_key = st.secrets.get("GEMINI_API_KEY", os.getenv("GEMINI_API_KEY", ""))

# Pre-populate keys safely in client-side storage if provided in environment
key_inject_script = ""
if env_groq_key or env_gemini_key:
    key_inject_script = f"""
    <script>
    if (!localStorage.getItem('synapse_groq_key') && '{env_groq_key}') {{
        localStorage.setItem('synapse_groq_key', '{env_groq_key}');
    }}
    if (!localStorage.getItem('synapse_gemini_key') && '{env_gemini_key}') {{
        localStorage.setItem('synapse_gemini_key', '{env_gemini_key}');
    }}
    </script>
    """

# Replace external css & js link tags with bundled inline code
bundled_html = html_content.replace(
    '<link rel="stylesheet" href="/static/css/styles.css">',
    f'<style>\n{css_content}\n</style>'
).replace(
    '<script src="/static/js/visualizer.js"></script>',
    f'<script>\n{visualizer_content}\n</script>'
).replace(
    '<script src="/static/js/app.js"></script>',
    f'{key_inject_script}\n<script>\n{app_js_content}\n</script>'
)

# Render full-page single page application
components.html(bundled_html, height=2400, scrolling=True)
