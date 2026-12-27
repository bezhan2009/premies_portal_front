def verify_wallpaper(page,origin,target):
    page.goto(origin+'/user/knowledge-base',wait_until='domcontentloaded')
    field=page.locator('.app-header .search-input').first
    field.wait_for()
    page.evaluate("""()=>{
      window.__activWinter.set({enabled:false,scene:false});
      const root=document.documentElement;
      root.style.setProperty('--ui-wallpaper','linear-gradient(45deg, #203870, #9f4279)');
      root.style.setProperty('--ui-wallpaper-opacity','1');
    }""")
    page.wait_for_timeout(650)
    def state():
        return page.evaluate("""()=>{
            const el=document.querySelector('#root .daily-shell');
            if(!el)return null;
            const style=getComputedStyle(el,'::before');
            return [getComputedStyle(el).isolation,style.backgroundImage,style.zIndex,style.opacity]
        }""")
    def sample():
        return page.screenshot(clip={'x':5,'y':220,'width':8,'height':182},animations='disabled')
    old=state()
    if target=='production':
        assert old and old[0]=='isolate' and old[2]=='-2' and 'gradient' in old[1],old
    before=sample()
    field.focus()
    assert state()==old,('focus changed wallpaper context',old,state())
    assert sample()==before,'wallpaper pixels changed on focus'
    field.fill('к')
    page.locator('.app-header .search-dropdown').first.wait_for()
    assert state()==old and sample()==before,'wallpaper changed with results'
    field.press('Escape')
    page.locator('.app-header .search-dropdown').first.wait_for(state='hidden')
    assert state()==old and sample()==before
    page.evaluate("window.__activWinter.set({enabled:true, intensity:1, caps:true})")
    field.press('ArrowDown')
    page.locator('.app-header .search-dropdown').first.wait_for()
    assert state()==old
    assert page.locator('canvas.activ-winter-snow').count()==1
    if old:
        assert page.locator('.daily-shell > canvas.activ-winter-snow').count()==1
    field.press('Escape')
    page.locator('.app-header .search-dropdown').first.wait_for(state='hidden')
    field.fill('')
    print('Knowledge Base wallpaper stable through focus, search, Escape and snow',target,flush=True)
