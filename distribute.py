"""Build two static downloads from the same campus and game."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
import json,re,sys
ROOT=Path(__file__).resolve().parent
DOCS=ROOT/'docs'
RELEASE=ROOT/'release'
STANDARD=set('''preview.geo surface.bin surround.geo lamps.bin lighting.json agx.bin occlusion.bin cladding.webp materials.webp
afternoon-mobile.webp night-mobile.webp sunset-mobile.webp luminance-mobile.webp afternoon.webp night.webp sunset.webp luminance.webp
trees/roots.bin trees/canopies.webp trees/branches.bin trees/leaves.webp'''.split())
windows=r"""@echo off
cd /d "%~dp0"
where node >nul 2>nul
if not errorlevel 1 (
 node server.cjs --open
 exit /b
)
where py >nul 2>nul
if not errorlevel 1 (
 py -3 serve.py --open
 exit /b
)
python serve.py --open
if errorlevel 1 (
 echo Please use Python 3 or Node.js. Open README.txt for instructions.
 pause
)
"""
mac="""#!/bin/sh
cd "$(dirname "$0")"
if command -v node >/dev/null; then exec node server.cjs --open; else exec python3 serve.py --open; fi
"""
message="""Campus Founder · 南科大校园创业模拟器

先解压整个文件夹。Windows 双击 Start-Windows.cmd。Mac 或 Linux 进入文件夹，在终端运行 sh Start.sh。
需要已安装 Node.js 或 Python 3。保留启动窗口，关闭窗口或按 Ctrl+C 退出。浏览器打不开时，用启动窗口里的本机地址访问。
解压包内的运行器只在本机提供静态文件，不需要账号或互联网。请通过启动器打开，直接双击 docs 下的网页会导致浏览器拦截三维模型。
点击右上角的问号或按 ?、/、F1 打开快捷键说明，Esc 收起。引导与自由游玩共用一局。引导中点“海报”或“第二页”展开，再点一次收起。H 开关引导，方向键推进，K 收起二维码，Q 放大。
点相机游览校园。WASD 或方向键移动，Enter 上升，Shift 下降。滑杆可调到 6–120 米/秒。手机用摇杆、升降和滑杆。
模型和许可证见 docs/campus/credits.txt。地图和第三方许可见 licenses。所有交易和客流均为模拟，不代表学校或真实店铺。
线上入口 https://deveason.github.io/campus-founder/

Extract the entire archive. Run Start-Windows.cmd on Windows, or run sh Start.sh on macOS or Linux. Requires Node.js or Python 3. Keep the local server running. No additional packages or internet access required to play. Press ? or / for the controls in each scene. Esc closes the panel. Use the camera to visit the 3D campus. WASD or arrows to move. Enter to climb, Shift to descend.
"""
def build(level):
    title='Campus-Founder-'+level
    out=RELEASE/(title+'.zip')
    files=sorted(f for f in DOCS.rglob('*') if f.is_file() and f.name!='.nojekyll')
    with ZipFile(out,'w',ZIP_DEFLATED,compresslevel=2) as z:
        z.writestr(title+'/Start-Windows.cmd',windows.replace('\n','\r\n').encode('ascii'))
        z.writestr(title+'/Start.sh',mac)
        z.writestr(title+'/README.txt',message.encode('utf-8-sig'))
        for p in [ROOT/'serve.py',ROOT/'server.cjs',*sorted((ROOT/'licenses').glob('*.txt'))]:
            z.write(p,title+'/'+p.relative_to(ROOT).as_posix())
        for f in files:
            key=f.relative_to(DOCS).as_posix()
            if key.startswith('campus/assets/') and level=='Standard' and key[14:] not in STANDARD:continue
            target=title+'/docs/'+key
            if key=='campus/index.html' and level=='Standard':
                s=f.read_text(encoding='utf8')
                assert 'CAMPUS_PACKAGE="web"' in s
                z.writestr(target,s.replace('CAMPUS_PACKAGE="web"','CAMPUS_PACKAGE="standard"'))
            else:z.write(f,target)
    with ZipFile(out) as z:
        names=set(z.namelist())
        assert z.testzip() is None
        assert all(title+'/docs/campus/assets/'+k in names for k in STANDARD)
        if level=='Standard':assert not any(n.endswith('shell.geo') for n in names)
        else:assert title+'/docs/campus/assets/regions/shell.geo' in names
    print(title,out.stat().st_size,len(names),flush=True)
if __name__=='__main__':
 RELEASE.mkdir(exist_ok=True)
 for level in ['Standard','Full']:build(level)
