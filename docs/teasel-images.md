# 사진 만든 방법

견본 사진은 모두 Codex 내장 이미지 생성으로 만들었습니다(2026-12-24). 실제 브랜드와 사람을 쓰지 않았습니다. 입은 사람은 모두 가상의 성인입니다.

- 조직 사진 여섯 가지를 먼저 만들고, 상품 사진에는 그 조직을, 입은 사진에는 완성한 상품 사진을 참조로 붙였습니다.
- 조직과 상품은 겨자색 한 가지로만 만들었습니다. 겨자색인 곳의 밝기만 읽어 여덟 색으로 다시 칠했기 때문에 조직과 옷의 색이 같습니다. 바탕은 색이 없는 회색이라 그대로 남습니다.
- 상품은 두 벌을 나란히 만든 뒤 `sharp`로 나눴습니다. 얇은 조직은 좌우를 거울처럼 이어 가로를 두 배로 넓혔습니다.
- 파일 이름과 크기는 `src/lib/sample-shop/items.ts`의 `pictureSize`에 있습니다. `-s`가 붙은 파일은 목록에서 쓰는 작은 사진입니다.

## cable

### master

```text
Portrait 2:3 (1024x1536). Photorealistic macro photograph of real knitted fabric for a quiet luxury knitwear house, medium format camera, 100 mm macro lens, camera exactly perpendicular to the cloth so there is no perspective at all. The fabric lies perfectly flat, fills the ENTIRE frame edge to edge, wales run perfectly vertical, courses perfectly horizontal, stitches the same size everywhere. Soft raking window light from the upper left, gentle shadow inside every stitch, individual plies and a fine halo of loose wool fibres clearly visible, tack sharp corner to corner. One single plain yarn colour: muted mustard ochre (#b98d3c), no melange, no second colour. No seams, no folds, no edge of the cloth, no hands, no tools, no text, no logo, no vignette, no border. The stitch: chunky hand-feel CABLE KNIT, thick two-ply wool, three vertical rope cables with four plain knit stitches between them, each knit stitch about 90 pixels wide.
```

## rib

### master

```text
Portrait 2:3 (1024x1536). Photorealistic macro photograph of real knitted fabric for a quiet luxury knitwear house, medium format camera, 100 mm macro lens, camera exactly perpendicular to the cloth so there is no perspective at all. The fabric lies perfectly flat, fills the ENTIRE frame edge to edge, wales run perfectly vertical, courses perfectly horizontal, stitches the same size everywhere. Soft raking window light from the upper left, gentle shadow inside every stitch, individual plies and a fine halo of loose wool fibres clearly visible, tack sharp corner to corner. One single plain yarn colour: muted mustard ochre (#b98d3c), no melange, no second colour. No seams, no folds, no edge of the cloth, no hands, no tools, no text, no logo, no vignette, no border. The stitch: chunky FISHERMAN RIB (half brioche), deep soft vertical ribs, about eight ribs across the frame, thick lofty wool, each knit stitch about 90 pixels wide.
```

## brushed

### master

```text
Portrait 2:3 (1024x1536). Photorealistic macro photograph of real knitted fabric for a quiet luxury knitwear house, medium format camera, 100 mm macro lens, camera exactly perpendicular to the cloth so there is no perspective at all. The fabric lies perfectly flat, fills the ENTIRE frame edge to edge, wales run perfectly vertical, courses perfectly horizontal, stitches the same size everywhere. Soft raking window light from the upper left, gentle shadow inside every stitch, individual plies and a fine halo of loose wool fibres clearly visible, tack sharp corner to corner. One single plain yarn colour: muted mustard ochre (#b98d3c), no melange, no second colour. No seams, no folds, no edge of the cloth, no hands, no tools, no text, no logo, no vignette, no border. The stitch: plain STOCKINETTE, clear regular columns of V-shaped stitches, about eleven columns across the frame, each stitch about 90 pixels wide, softly BRUSHED so a veil of raised mohair-like fibres floats over the stitches while the V shapes stay readable.
```

## waffle

### master

```text
Portrait 2:3 (1024x1536). Photorealistic macro photograph of real knitted fabric for a quiet luxury knitwear house, medium format camera, 100 mm macro lens, camera exactly perpendicular to the cloth so there is no perspective at all. The fabric lies perfectly flat, fills the ENTIRE frame edge to edge, wales run perfectly vertical, courses perfectly horizontal, stitches the same size everywhere. Soft raking window light from the upper left, gentle shadow inside every stitch, individual plies and a fine halo of loose wool fibres clearly visible, tack sharp corner to corner. One single plain yarn colour: muted mustard ochre (#b98d3c), no melange, no second colour. No seams, no folds, no edge of the cloth, no hands, no tools, no text, no logo, no vignette, no border. The stitch: KNITTED WAFFLE STITCH (thermal knit sweater fabric): raised vertical ribs made of clearly visible V-shaped knit stitches, crossed by softly raised horizontal rows, forming an even grid of small sunken squares, about seven squares across the frame. It is a KNITTED sweater fabric made of interlocking loops, never a woven basket: no strand passes over and under another.
```

## fine

### pair

```text
Landscape 8:5 (1586x991). A diptych: two separate photographs side by side, each exactly half of the width, meeting at one perfectly vertical straight line in the exact centre, no gap, no border, no frame. Both are macro photographs of very thin FINE GAUGE knitwear. Photorealistic macro photograph of real knitted fabric for a quiet luxury knitwear house, medium format camera, 100 mm macro lens, camera exactly perpendicular to the cloth so there is no perspective at all. The fabric lies perfectly flat, fills the ENTIRE frame edge to edge, wales run perfectly vertical, courses perfectly horizontal, stitches the same size everywhere. Soft raking window light from the upper left, gentle shadow inside every stitch, individual plies and a fine halo of loose wool fibres clearly visible, tack sharp corner to corner. One single plain yarn colour: muted mustard ochre (#b98d3c), no melange, no second colour. No seams, no folds, no edge of the cloth, no hands, no tools, no text, no logo, no vignette, no border.
LEFT photograph: very fine smooth plain jersey stockinette, tiny perfectly regular V stitches, about 34 columns across this half.
RIGHT photograph: very fine 2x2 rib, narrow crisp vertical ribs, about 14 ribs across this half, tiny stitches.
```

## flat-1

참조: `cable/master.png`, `rib/master.png`

### pair

```text
Landscape 8:5 (1586x991). A diptych: two separate photographs side by side, each exactly half of the width, meeting at one perfectly vertical straight line in the exact centre, no gap, no border, no frame. Each photograph is composed for itself as a 4:5 portrait, one garment centred in its own half, the garment filling about 80 percent of that half's width with even grey space around it, nothing cropped, nothing crossing the centre line.
LEFT photograph: a chunky CABLE KNIT crew neck sweater, relaxed boxy adult fit, vertical rope cables on the body and sleeves exactly like the attached cable fabric, ribbed neckline, cuffs and hem.
RIGHT photograph: a heavy FISHERMAN RIB cardigan, straight boxy adult fit, deep V neckline, five plain round buttons in the same colour, all buttoned, no pockets, vertical chunky ribs exactly like the attached rib fabric.
Photorealistic product photograph for a quiet luxury knitwear house, medium format, camera exactly overhead looking straight down, so the garment is a true flat-lay without perspective. The garment lies naturally flat, symmetrical, sleeves arranged neatly, real weight and soft edges, a fine halo of wool fibres along the outline. The background is one perfectly even, completely NEUTRAL very light grey (#eeeeee, no warm or cool tint), no texture, with only a very faint short neutral grey contact shadow. Soft daylight from the upper left. The whole garment including any buttons is ONE yarn colour: muted mustard ochre (#b98d3c). Nothing else is that colour. No hanger, no mannequin, no person, no tag, no label, no text, no logo, no props.
```

## flat-2

참조: `rib/master.png`, `cable/master.png`

### pair

```text
Landscape 8:5 (1586x991). A diptych: two separate photographs side by side, each exactly half of the width, meeting at one perfectly vertical straight line in the exact centre, no gap, no border, no frame. Each photograph is composed for itself as a 4:5 portrait, one garment centred in its own half, the garment filling about 80 percent of that half's width with even grey space around it, nothing cropped, nothing crossing the centre line.
LEFT photograph: a long chunky FISHERMAN RIB muffler, 30 cm wide, folded once lengthways into a loose neat U shape with both plain ends hanging side by side at the bottom, no fringe, vertical ribs exactly like the attached rib fabric.
RIGHT photograph: a chunky CABLE KNIT beanie with a deep folded ribbed cuff, lying flat, filling about 60 percent of its half, vertical rope cables like the attached cable fabric, no pompom.
Photorealistic product photograph for a quiet luxury knitwear house, medium format, camera exactly overhead looking straight down, so the garment is a true flat-lay without perspective. The garment lies naturally flat, symmetrical, sleeves arranged neatly, real weight and soft edges, a fine halo of wool fibres along the outline. The background is one perfectly even, completely NEUTRAL very light grey (#eeeeee, no warm or cool tint), no texture, with only a very faint short neutral grey contact shadow. Soft daylight from the upper left. The whole garment including any buttons is ONE yarn colour: muted mustard ochre (#b98d3c). Nothing else is that colour. No hanger, no mannequin, no person, no tag, no label, no text, no logo, no props.
```

## flat-3

참조: `brushed/master.png`

### pair

```text
Landscape 8:5 (1586x991). A diptych: two separate photographs side by side, each exactly half of the width, meeting at one perfectly vertical straight line in the exact centre, no gap, no border, no frame. Each photograph is composed for itself as a 4:5 portrait, one garment centred in its own half, the garment filling about 80 percent of that half's width with even grey space around it, nothing cropped, nothing crossing the centre line.
LEFT photograph: a BRUSHED WOOL crew neck sweater, relaxed adult fit with dropped shoulders, medium weight, softly raised fuzzy surface exactly like the attached brushed fabric, narrow ribbed neckline, cuffs and hem.
RIGHT photograph: a BRUSHED WOOL cardigan, short relaxed adult fit, round neckline, six small round buttons in the same colour, all buttoned, softly raised fuzzy surface exactly like the attached brushed fabric.
Photorealistic product photograph for a quiet luxury knitwear house, medium format, camera exactly overhead looking straight down, so the garment is a true flat-lay without perspective. The garment lies naturally flat, symmetrical, sleeves arranged neatly, real weight and soft edges, a fine halo of wool fibres along the outline. The background is one perfectly even, completely NEUTRAL very light grey (#eeeeee, no warm or cool tint), no texture, with only a very faint short neutral grey contact shadow. Soft daylight from the upper left. The whole garment including any buttons is ONE yarn colour: muted mustard ochre (#b98d3c). Nothing else is that colour. No hanger, no mannequin, no person, no tag, no label, no text, no logo, no props.
```

## flat-4

참조: `brushed/master.png`, `waffle/master.png`

### pair

```text
Landscape 8:5 (1586x991). A diptych: two separate photographs side by side, each exactly half of the width, meeting at one perfectly vertical straight line in the exact centre, no gap, no border, no frame. Each photograph is composed for itself as a 4:5 portrait, one garment centred in its own half, the garment filling about 80 percent of that half's width with even grey space around it, nothing cropped, nothing crossing the centre line.
LEFT photograph: a BRUSHED WOOL roll neck sweater, relaxed adult fit, tall soft folded roll neck, softly raised fuzzy surface exactly like the attached brushed fabric.
RIGHT photograph: a WAFFLE KNIT sleeveless vest, straight boxy adult fit, V neckline, narrow ribbed armholes and hem, even raised waffle grid exactly like the attached waffle knit fabric.
Photorealistic product photograph for a quiet luxury knitwear house, medium format, camera exactly overhead looking straight down, so the garment is a true flat-lay without perspective. The garment lies naturally flat, symmetrical, sleeves arranged neatly, real weight and soft edges, a fine halo of wool fibres along the outline. The background is one perfectly even, completely NEUTRAL very light grey (#eeeeee, no warm or cool tint), no texture, with only a very faint short neutral grey contact shadow. Soft daylight from the upper left. The whole garment including any buttons is ONE yarn colour: muted mustard ochre (#b98d3c). Nothing else is that colour. No hanger, no mannequin, no person, no tag, no label, no text, no logo, no props.
```

## flat-5

참조: `waffle/master.png`

### pair

```text
Landscape 8:5 (1586x991). A diptych: two separate photographs side by side, each exactly half of the width, meeting at one perfectly vertical straight line in the exact centre, no gap, no border, no frame. Each photograph is composed for itself as a 4:5 portrait, one garment centred in its own half, the garment filling about 80 percent of that half's width with even grey space around it, nothing cropped, nothing crossing the centre line.
LEFT photograph: a WAFFLE KNIT long sleeve knitted polo, relaxed adult fit, soft flat knitted collar, short open placket without buttons, even raised waffle grid exactly like the attached waffle knit fabric.
RIGHT photograph: a WAFFLE KNIT half-zip pullover, relaxed adult fit, stand-up knitted collar, a short zip fastened to the top with a fabric-covered puller in the same colour, even raised waffle grid exactly like the attached waffle knit fabric.
Photorealistic product photograph for a quiet luxury knitwear house, medium format, camera exactly overhead looking straight down, so the garment is a true flat-lay without perspective. The garment lies naturally flat, symmetrical, sleeves arranged neatly, real weight and soft edges, a fine halo of wool fibres along the outline. The background is one perfectly even, completely NEUTRAL very light grey (#eeeeee, no warm or cool tint), no texture, with only a very faint short neutral grey contact shadow. Soft daylight from the upper left. The whole garment including any buttons is ONE yarn colour: muted mustard ochre (#b98d3c). Nothing else is that colour. No hanger, no mannequin, no person, no tag, no label, no text, no logo, no props.
```

## flat-6

참조: `fine/pair.png`

### pair

```text
Landscape 8:5 (1586x991). A diptych: two separate photographs side by side, each exactly half of the width, meeting at one perfectly vertical straight line in the exact centre, no gap, no border, no frame. Each photograph is composed for itself as a 4:5 portrait, one garment centred in its own half, the garment filling about 80 percent of that half's width with even grey space around it, nothing cropped, nothing crossing the centre line.
LEFT photograph: a very thin FINE GAUGE smooth jersey turtleneck, slim adult fit, folded turtleneck, almost invisible tiny stitches exactly like the left attached fine fabric.
RIGHT photograph: a very thin FINE GAUGE smooth jersey cardigan, slim regular adult fit, round neckline, eight very small round buttons in the same colour, all buttoned, almost invisible tiny stitches exactly like the left attached fine fabric.
Photorealistic product photograph for a quiet luxury knitwear house, medium format, camera exactly overhead looking straight down, so the garment is a true flat-lay without perspective. The garment lies naturally flat, symmetrical, sleeves arranged neatly, real weight and soft edges, a fine halo of wool fibres along the outline. The background is one perfectly even, completely NEUTRAL very light grey (#eeeeee, no warm or cool tint), no texture, with only a very faint short neutral grey contact shadow. Soft daylight from the upper left. The whole garment including any buttons is ONE yarn colour: muted mustard ochre (#b98d3c). Nothing else is that colour. No hanger, no mannequin, no person, no tag, no label, no text, no logo, no props.
```

## flat-7

참조: `fine/pair.png`

### pair

```text
Landscape 8:5 (1586x991). A diptych: two separate photographs side by side, each exactly half of the width, meeting at one perfectly vertical straight line in the exact centre, no gap, no border, no frame. Each photograph is composed for itself as a 4:5 portrait, one garment centred in its own half, the garment filling about 80 percent of that half's width with even grey space around it, nothing cropped, nothing crossing the centre line.
LEFT photograph: a long thin FINE RIB knitted dress, slim straight adult fit, long sleeves, small round neckline, calf length, the whole dress visible from neckline to hem, tiny vertical ribs exactly like the right attached fine fabric.
RIGHT photograph: a thin FINE RIB long sleeve knitted top, slim adult fit, wide shallow boat neckline, tiny vertical ribs exactly like the right attached fine fabric.
Photorealistic product photograph for a quiet luxury knitwear house, medium format, camera exactly overhead looking straight down, so the garment is a true flat-lay without perspective. The garment lies naturally flat, symmetrical, sleeves arranged neatly, real weight and soft edges, a fine halo of wool fibres along the outline. The background is one perfectly even, completely NEUTRAL very light grey (#eeeeee, no warm or cool tint), no texture, with only a very faint short neutral grey contact shadow. Soft daylight from the upper left. The whole garment including any buttons is ONE yarn colour: muted mustard ochre (#b98d3c). Nothing else is that colour. No hanger, no mannequin, no person, no tag, no label, no text, no logo, no props.
```

## look-oat

참조: `public/sample/cable-crew-oat.webp`

### photo

```text
Portrait 4:5 (1122x1402). The WOMAN: Korean, early thirties, dark brown hair loosely tied low at the nape with a few loose strands, long neck, fine straight brows. She faces the camera directly, arms relaxed at her sides, chin level, a quiet direct gaze. The person stands in the exact horizontal centre of the frame, head in the upper third with a little space above, seen from the hips up. They wear EXACTLY the garment in the attached photograph: same colour, same stitch, same collar and shape. Everything is tonal: seamless paper background and plain wool trousers are the same hue as the knit, warm oat beige (#d3c6ae), the background a little lighter and softer than the knit so the garment stands out. Editorial fashion photograph for a quiet luxury knitwear house, medium format, 80 mm lens, eye level. Fictional Korean adult, not resembling anyone famous, natural skin with visible pores, calm unposed expression, minimal make-up. Soft large window light from the left, gentle shadow side, very fine film grain. The knit's stitches are crisp and tactile. Correct anatomy, five fingers per hand. No jewellery, no text, no logo, no props, no border.
```

## look-mustard

참조: `public/sample/brushed-roll-mustard.webp`

### photo

```text
Portrait 4:5 (1122x1402). The MAN: Korean, mid thirties, short slightly wavy black hair, clean shaven, slim, quiet eyes. He turns his body three quarters to the left and looks past the camera, hands in the trouser pockets. The person stands in the exact horizontal centre of the frame, head in the upper third with a little space above, seen from the hips up. They wear EXACTLY the garment in the attached photograph: same colour, same stitch, same collar and shape. Everything is tonal: seamless paper background and plain wool trousers are the same hue as the knit, muted mustard ochre (#a97f3a), the background a little lighter and softer than the knit so the garment stands out. Editorial fashion photograph for a quiet luxury knitwear house, medium format, 80 mm lens, eye level. Fictional Korean adult, not resembling anyone famous, natural skin with visible pores, calm unposed expression, minimal make-up. Soft large window light from the left, gentle shadow side, very fine film grain. The knit's stitches are crisp and tactile. Correct anatomy, five fingers per hand. No jewellery, no text, no logo, no props, no border.
```

## look-brick

참조: `public/sample/fisher-cardigan-brick.webp`

### photo

```text
Portrait 4:5 (1122x1402). The WOMAN: Korean, early thirties, dark brown hair loosely tied low at the nape with a few loose strands, long neck, fine straight brows. The cardigan is buttoned, worn with nothing visible underneath except bare collarbones; she stands three quarters to the right, one hand lightly holding the opposite sleeve, eyes lowered. The person stands in the exact horizontal centre of the frame, head in the upper third with a little space above, seen from the hips up. They wear EXACTLY the garment in the attached photograph: same colour, same stitch, same collar and shape. Everything is tonal: seamless paper background and plain wool trousers are the same hue as the knit, muted brick red (#8b4937), the background a little lighter and softer than the knit so the garment stands out. Editorial fashion photograph for a quiet luxury knitwear house, medium format, 80 mm lens, eye level. Fictional Korean adult, not resembling anyone famous, natural skin with visible pores, calm unposed expression, minimal make-up. Soft large window light from the left, gentle shadow side, very fine film grain. The knit's stitches are crisp and tactile. Correct anatomy, five fingers per hand. No jewellery, no text, no logo, no props, no border.
```

## look-chestnut

참조: `public/sample/waffle-collar-chestnut.webp`

### photo

```text
Portrait 4:5 (1122x1402). The MAN: Korean, mid thirties, short slightly wavy black hair, clean shaven, slim, quiet eyes. He faces the camera, arms loosely folded in front of the body so the waffle knit stays visible, calm direct gaze. The person stands in the exact horizontal centre of the frame, head in the upper third with a little space above, seen from the hips up. They wear EXACTLY the garment in the attached photograph: same colour, same stitch, same collar and shape. Everything is tonal: seamless paper background and plain wool trousers are the same hue as the knit, deep chestnut brown (#56392d), the background a little lighter and softer than the knit so the garment stands out. Editorial fashion photograph for a quiet luxury knitwear house, medium format, 80 mm lens, eye level. Fictional Korean adult, not resembling anyone famous, natural skin with visible pores, calm unposed expression, minimal make-up. Soft large window light from the left, gentle shadow side, very fine film grain. The knit's stitches are crisp and tactile. Correct anatomy, five fingers per hand. No jewellery, no text, no logo, no props, no border.
```

## look-ink

참조: `public/sample/fine-turtle-ink.webp`, `public/sample/cable-beanie-ink.webp`

### photo

```text
Portrait 4:5 (1122x1402). The WOMAN: Korean, early thirties, dark brown hair loosely tied low at the nape with a few loose strands, long neck, fine straight brows. She wears BOTH attached garments: the thin turtleneck and the cable beanie pulled over her tied hair. She faces the camera, one hand touching the folded turtleneck collar. The person stands in the exact horizontal centre of the frame, head in the upper third with a little space above, seen from the hips up. They wear EXACTLY the garment in the attached photograph: same colour, same stitch, same collar and shape. Everything is tonal: seamless paper background and plain wool trousers are the same hue as the knit, ink charcoal black (#29292b), with a dark charcoal background clearly lighter than the knit, the background a little lighter and softer than the knit so the garment stands out. Editorial fashion photograph for a quiet luxury knitwear house, medium format, 80 mm lens, eye level. Fictional Korean adult, not resembling anyone famous, natural skin with visible pores, calm unposed expression, minimal make-up. Soft large window light from the left, gentle shadow side, very fine film grain. The knit's stitches are crisp and tactile. Correct anatomy, five fingers per hand. No jewellery, no text, no logo, no props, no border.
```

## look-moss

참조: `public/sample/brushed-cardigan-moss.webp`

### photo

```text
Portrait 4:5 (1122x1402). The WOMAN: Korean, early thirties, dark brown hair loosely tied low at the nape with a few loose strands, long neck, fine straight brows. The cardigan is buttoned; she stands in profile turned to the left, head turned towards the camera over her shoulder, arms relaxed. The person stands in the exact horizontal centre of the frame, head in the upper third with a little space above, seen from the hips up. They wear EXACTLY the garment in the attached photograph: same colour, same stitch, same collar and shape. Everything is tonal: seamless paper background and plain wool trousers are the same hue as the knit, muted moss olive green (#605f43), the background a little lighter and softer than the knit so the garment stands out. Editorial fashion photograph for a quiet luxury knitwear house, medium format, 80 mm lens, eye level. Fictional Korean adult, not resembling anyone famous, natural skin with visible pores, calm unposed expression, minimal make-up. Soft large window light from the left, gentle shadow side, very fine film grain. The knit's stitches are crisp and tactile. Correct anatomy, five fingers per hand. No jewellery, no text, no logo, no props, no border.
```

## look-slate

참조: `public/sample/brushed-crew-slate.webp`, `public/sample/rib-muffler-slate.webp`

### photo

```text
Portrait 4:5 (1122x1402). The MAN: Korean, mid thirties, short slightly wavy black hair, clean shaven, slim, quiet eyes. He wears BOTH attached garments: the brushed crew neck sweater and the chunky rib muffler wrapped once around the neck with both ends hanging down the front. He faces the camera, arms at his sides, looking slightly down. The person stands in the exact horizontal centre of the frame, head in the upper third with a little space above, seen from the hips up. They wear EXACTLY the garment in the attached photograph: same colour, same stitch, same collar and shape. Everything is tonal: seamless paper background and plain wool trousers are the same hue as the knit, greyed slate blue (#707e8b), the background a little lighter and softer than the knit so the garment stands out. Editorial fashion photograph for a quiet luxury knitwear house, medium format, 80 mm lens, eye level. Fictional Korean adult, not resembling anyone famous, natural skin with visible pores, calm unposed expression, minimal make-up. Soft large window light from the left, gentle shadow side, very fine film grain. The knit's stitches are crisp and tactile. Correct anatomy, five fingers per hand. No jewellery, no text, no logo, no props, no border.
```

## look-fog

참조: `public/sample/waffle-vest-fog.webp`, `public/sample/fine-top-fog.webp`

### photo

```text
Portrait 4:5 (1122x1402). The WOMAN: Korean, early thirties, dark brown hair loosely tied low at the nape with a few loose strands, long neck, fine straight brows. She wears BOTH attached garments: the thin rib long sleeve top underneath and the V neck waffle vest over it. She faces the camera, one arm raised with the hand resting at the back of her neck. The person stands in the exact horizontal centre of the frame, head in the upper third with a little space above, seen from the hips up. They wear EXACTLY the garment in the attached photograph: same colour, same stitch, same collar and shape. Everything is tonal: seamless paper background and plain wool trousers are the same hue as the knit, soft fog grey (#aeaca8), the background a little lighter and softer than the knit so the garment stands out. Editorial fashion photograph for a quiet luxury knitwear house, medium format, 80 mm lens, eye level. Fictional Korean adult, not resembling anyone famous, natural skin with visible pores, calm unposed expression, minimal make-up. Soft large window light from the left, gentle shadow side, very fine film grain. The knit's stitches are crisp and tactile. Correct anatomy, five fingers per hand. No jewellery, no text, no logo, no props, no border.
```

## still-cones

참조: `public/sample/tex-rib-brick.webp`, `public/sample/tex-cable-moss.webp`

### photo

```text
Portrait 4:5 (1122x1402). Quiet luxury still life photograph for a knitwear house, medium format, straight-on view. Eight plain cones of thick soft wool yarn stand close together in two loose rows on a plain matte off-white plaster table before an off-white wall (#efeeec), the set completely plain. One cone in each yarn colour: warm oat beige, muted mustard ochre, muted brick red, deep chestnut brown, ink charcoal black, muted moss olive, greyed slate blue, soft fog grey. The brick and moss match the attached fabrics. A single loose strand of the brick yarn trails down over the table edge. Soft window light from the left, gentle shadow, visible wool fibres, very fine film grain, no labels, no text, no logo, no people.
```

## still-teasel

참조: `public/sample/brushed-crew-fog.webp`

### photo

```text
Portrait 4:5 (1122x1402). Quiet luxury still life photograph for a knitwear house, medium format, close three-quarter view from above. Three dried TEASEL seed heads (Dipsacus, egg-shaped spiny brown heads on long straight dry stems) lie diagonally across the softly brushed surface of a neatly folded fog grey wool sweater, the same yarn as the attached sweater. Fine wool fibres stand up where the teasel has touched the knit. Beside them one plain wooden garment brush with pale natural bristles, no writing. Plain off-white (#efeeec) surface around. Soft window light from the left, gentle shadow, very fine film grain, no text, no logo, no people.
```

## look-dress

참조: `public/sample/fine-dress-chestnut.webp`, `public/sample/look-brick.webp`

### photo

```text
Portrait 4:5 (1122x1402). The same WOMAN as in the second attached photograph, seen full length from head to shoes, standing in the exact horizontal centre, turned three quarters to the left, one hand resting on the opposite forearm, looking at the camera. She wears EXACTLY the long fine rib knitted dress of the first attached photograph, same deep chestnut brown (#56392d), long sleeves, small round neckline, calf length, with plain dark brown leather flat shoes. Seamless paper background in the same chestnut hue, a little lighter and softer than the dress. Editorial fashion photograph for a quiet luxury knitwear house, medium format, 80 mm lens, eye level. Fictional Korean adult, not resembling anyone famous, natural skin with visible pores, calm unposed expression, minimal make-up. Soft large window light from the left, gentle shadow side, very fine film grain. The knit's stitches are crisp and tactile. Correct anatomy, five fingers per hand. No jewellery, no text, no logo, no props, no border.
```

## look-zip

참조: `public/sample/waffle-zip-ink.webp`, `public/sample/look-chestnut.webp`

### photo

```text
Portrait 4:5 (1122x1402). The same MAN as in the second attached photograph, seen from the waist up, body turned to the right in near profile, head turned back to the camera, in the horizontal centre of the frame, head fully inside the frame. He wears EXACTLY the waffle knit half-zip of the first attached photograph, ink charcoal black (#29292b), zip fully closed, collar standing. Seamless paper background in dark charcoal, clearly lighter than the knit. Editorial fashion photograph for a quiet luxury knitwear house, medium format, 80 mm lens, eye level. Fictional Korean adult, not resembling anyone famous, natural skin with visible pores, calm unposed expression, minimal make-up. Soft large window light from the left, gentle shadow side, very fine film grain. The knit's stitches are crisp and tactile. Correct anatomy, five fingers per hand. No jewellery, no text, no logo, no props, no border.
```
