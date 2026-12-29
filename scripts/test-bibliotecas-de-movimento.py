"""Receita opcional Motion + Paper Shaders (28/12/2026): o texto, o kit e a publicação dizem a mesma coisa.

O que já deu errado e este teste segura: a luz é carregada pelo script, depois da página, e o montar-dist.py só leva o que o HTML
cita (sem `data-src` ela sumiria da dist sem aviso); a cor mais escura do fundo derrubou o contraste de 4,62 para 3,73;
importar `animate` do Motion leva o arquivo de 7 KB para 34 KB.
"""
import json
import pathlib
import re
import shutil
import subprocess
import sys
import tempfile
import unittest

RAIZ = pathlib.Path(__file__).resolve().parent.parent
MD = RAIZ / "references" / "bibliotecas-de-movimento.md"
KIT = RAIZ / "references" / "receitas" / "bibliotecas"


def ler(p):
    return p.read_text(encoding="utf-8")


def contraste(*args):
    return subprocess.run(["node", str(KIT / "contraste.mjs"), *args], capture_output=True, text=True, encoding="utf-8")


class Kit(unittest.TestCase):
    def test_versoes_exatas(self):
        deps = json.loads(ler(KIT / "package.json"))["dependencies"]
        self.assertEqual(set(deps), {"motion", "@paper-design/shaders", "esbuild"})
        for nome, v in deps.items():
            self.assertRegex(v, r"^\d+\.\d+\.\d+$", nome)
            self.assertIn(v, ler(MD), nome)

    def test_motion_so_com_as_partes_leves(self):
        partes = re.search(r"import \{([^}]+)\} from 'motion'", ler(KIT / "movimento.js")).group(1)
        self.assertEqual({p.strip() for p in partes.split(",")}, {"springValue", "press", "hover"})

    def test_protecoes(self):
        mov, fundo, luz = (ler(KIT / n) for n in ("movimento.js", "fundo.js", "luz.js"))
        self.assertIn("prefers-reduced-motion", mov)
        self.assertIn("prefers-reduced-motion", fundo)
        self.assertIn("saveData", fundo)
        self.assertNotIn("from 'motion'", fundo)  # quem quer só a luz não leva o Motion
        self.assertRegex(fundo, r"catch[^\n]*\n?[^\n]*remove\(\)")
        self.assertRegex(luz, r"reduz \? 0 :")

    def test_contraste_mede_o_pior_tom(self):
        self.assertEqual(contraste("--texto", "#76522f", "--cores", "#e9dcc8,#f6f0e7,#fffdf8").returncode, 0)
        ruim = contraste("--texto", "#8c6440", "--cores", "#e6d8c3,#f6f0e7,#fffdf8")
        self.assertEqual(ruim.returncode, 1)
        self.assertIn("3.73", ruim.stdout)
        # texto com luz entre a cor mais escura e a mais clara: no meio da mistura ele some
        self.assertEqual(contraste("--texto", "#777777", "--cores", "#000000,#ffffff").returncode, 1)
        self.assertEqual(contraste("--texto", "vermelho").returncode, 2)

    def test_montar_dist_leva_a_luz(self):
        with tempfile.TemporaryDirectory() as t:
            t = pathlib.Path(t)
            shutil.copy(KIT / "exemplo.html", t / "index.html")
            (t / "js").mkdir()
            for n in ("movimento.js", "fundo.js", "luz.js"):
                (t / "js" / n).write_text("export {}", encoding="utf-8")
            r = subprocess.run([sys.executable, str(RAIZ / "scripts" / "montar-dist.py"), "--projeto", str(t)],
                               capture_output=True, text=True, encoding="utf-8")
            self.assertEqual(r.returncode, 0, r.stdout + r.stderr)
            self.assertTrue((t / "dist/js/movimento.js").exists() and (t / "dist/js/fundo.js").exists())
            self.assertTrue((t / "dist/js/luz.js").exists(), "a luz sumiu da dist")


class Textos(unittest.TestCase):
    def test_skill_e_criar_apontam_e_dizem_que_e_opcional(self):
        for p in (RAIZ / "SKILL.md", RAIZ / "references" / "caminhos" / "criar.md"):
            linhas = [l for l in ler(p).splitlines() if "bibliotecas-de-movimento.md" in l]
            self.assertTrue(linhas, p.name)
            self.assertTrue(any("pcional" in l for l in linhas), p.name)

    def test_md_cobre_o_uso(self):
        t = ler(MD)
        for item in ("Quando usar", "Quando NÃO usar", "MIT", "Apache-2.0", "criação nova:", "contraste.mjs", "data-src", "gate-plano.py"):
            self.assertIn(item, t)

    def test_escrita(self):
        for p in [MD, *KIT.glob("*.*")]:
            t = ler(p)
            self.assertNotIn(chr(0x2014), t, p.name)
            self.assertNotIn(chr(0x2013), t, p.name)


if __name__ == "__main__":
    unittest.main()
