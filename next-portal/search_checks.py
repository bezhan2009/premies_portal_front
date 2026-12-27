"""Exercise header search on synthetic data in a network-isolated browser."""
from pathlib import Path

def search_checks(page, target):
    page.set_viewport_size({'width':1240,'height':610})
    page.evaluate("""()=>{
        document.documentElement.dataset.theme='dark';
        document.documentElement.classList.add('dark');
        window.__activWinter.set({enabled:true, intensity:1, caps:true});
    }""")
    field=page.locator('.app-header .search-input').first
    field.fill('к')
    page.locator('.app-header [role=option]').nth(1).wait_for(timeout=5500)
    menu=page.locator('.app-header .search-dropdown').first
    menu.wait_for()
    page.wait_for_timeout(450)
    items=menu.get_by_role('option')
    count=items.count()
    assert count>=2
    def selected(index):
        page.wait_for_function("""i=>{
          const active=document.querySelector('.app-header [aria-selected=true]');
          const f=document.querySelector('.app-header .search-input');
          return active && active.id===f.getAttribute('aria-activedescendant') &&
            active===document.querySelectorAll('.app-header [role=option]')[i] && f===document.activeElement
        }""",arg=index,timeout=3000)
    def above_snow():
        # Include the decorative, normally transparent canvas in Chrome's hit test.
        return menu.evaluate("""menu=>{
          const canvas=document.querySelector('canvas.activ-winter-snow');
          if(!canvas)return false;
          canvas.style.setProperty('pointer-events','auto','important');
          try{
            const r=menu.getBoundingClientRect();
            return [0.2,0.5,0.8].every(f=>{
              const stack=document.elementsFromPoint(r.x+r.width/2,r.y+r.height*f);
              return stack.includes(canvas)&&stack.includes(menu)&&stack.indexOf(menu)<stack.indexOf(canvas);
            })
          }finally{canvas.style.removeProperty('pointer-events')}
        }""")
    assert above_snow(), 'Snow is above search'
    field.press('ArrowDown')
    selected(0)
    page.set_viewport_size({'width':1240,'height':350})
    field.press('ArrowUp')
    selected(count-1)
    page.wait_for_timeout(400)
    assert above_snow()
    assert menu.evaluate("""m=>{const r=m.getBoundingClientRect(),s=m.lastElementChild.getBoundingClientRect();
                               return s.bottom<=r.bottom+2 && s.top>=r.top-2}""")
    field.press('ArrowDown')
    selected(0)
    field.press('ArrowDown')
    selected(1)
    page.set_viewport_size({'width':1420,'height':810})
    field.fill('ка')
    assert not field.get_attribute('aria-activedescendant')
    field.press('Escape')
    menu.wait_for(state='hidden')
    assert page.locator('canvas.activ-winter-snow').count()==1
    field.press('ArrowDown')
    selected(0)
    field.press('ArrowDown')
    selected(1)
    page.wait_for_timeout(500)
    assert above_snow()
    menu.screenshot(path=Path(__file__).parent/'verification'/('search-'+target+'.png'))
    assert 'Искать среди клиентов' in items.nth(1).inner_text()
    field.press('Enter')
    page.wait_for_function("location.pathname==='/customers' && new URLSearchParams(location.search).get('search')==='ка'")
    page.wait_for_function("!document.querySelector('.app-header .search-dropdown')")
    print('Search passed: stacking, wrap, scroll, reset, Escape, reopen, Enter',page.url,flush=True)
