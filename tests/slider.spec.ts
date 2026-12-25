import {test,expect} from '@playwright/test'
test('homepage slider contains the complete shared repository dataset',async({page})=>{
 await page.goto('/')
 const api=await (await page.request.get('/api/github')).json()
 const slider=page.locator('#all-projects .slider-item')
 expect(await slider.count()).toBe(api.repositories.length)
 await expect(page.getByText(new RegExp(`${api.repositories.length} eligible public repositories`))).toBeVisible()
 const next=page.getByRole('button',{name:'Next projects'}),previous=page.getByRole('button',{name:'Previous projects'})
 await expect(previous).toBeDisabled(); await expect(next).toBeEnabled(); await next.focus(); await page.keyboard.press('Enter'); await expect(previous).toBeEnabled(); await page.keyboard.press('ArrowLeft');
 for(const width of [320,375,390,430,768,1024,1440,1920]){await page.setViewportSize({width,height:900});expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)}
})
