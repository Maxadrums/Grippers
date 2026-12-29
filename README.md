# Grippers

The medical clinic of the very suspicious old Dr Grippers, for Spectralvania, outside and inside, made entirely by code.

Everything about Dr Grippers is about to come apart, and a hand is always covering for him. Two carved hands hold the neon sign level while the house leans. A giant oak hand holds up the left wall and has a sign that says THIS IS A TREE. The brass horn on the right wall is decorative, please speak clearly. The hospital you see from behind is a painted sheet on pegs. The roof is his bald head, and an arm from the hatch still combs it. The chimney wears the spare cap, and the window in the gable is his tired eye. Inside is a living room where every piece of furniture has been promoted to medical equipment, and at the top of the stairs is the secret: the University of Upstairs, where he prints his own diplomas for a class of mops.

![Street](previews/01_street.jpg)

**Second rendition, 1.1.0.** Left is version 1, right is version 2.

![Before and after](previews/before_after.jpg)

| The doctor is in | The University of Upstairs |
|---|---|
| ![Dr Grippers](previews/close_doctor.jpg) | ![University](previews/13_university.jpg) |

| The knocker | The living room from 50 cm |
|---|---|
| ![Knocker](previews/close_knocker.jpg) | ![Dog](previews/dog_living.jpg) |

## Look at it

Open `index.html` in a browser. It is one file and works without internet.

| Control | What it does |
|---|---|
| W A S D or arrow keys | walk |
| Shift | hurry |
| drag the mouse | look around |
| double-click | lock the mouse, Esc lets go |
| G | dog view, eye at 30 cm |
| 1 to 9 and 0 | jump to a view |
| H | hide the menu |
| phone or tablet | drag on the left to walk, on the right to look |

Doors open when you come close.

## Rooms

- **Living room clinic**: the wing chair bolted on a dentist's pump, the tea drip, the settee with paper roll, a fireplace carried by two hands, portraits of Mother that change as you climb the stairs, the clock with a waving pendulum, a cupboard that something holds shut, red curtains held open a crack.
- **Operating theatre** (the kitchen): Mr Buttons the teddy under a colander lamp, medical tools with labels, the steriliser (or tea), three spare hands in jelly, and the X-ray of Mr Buttons, who has eaten a fish and a key.
- **Grip clinic**: the handshake machine, the pharmacy, the golden handshake, practice patients, and four gloves waiting on a bench.
- **Ward one**: his own bed, held up by hands, with a very quiet patient, the periscope and opera glasses (weather only), a rocking wheelchair, three hooks for three members of staff.
- **University of Upstairs**: the diploma press with its giant oak hand, the class of mops, the lectern, his first bone hand, the library and the costumes of the Dean, the Professor and the Janitor.

## Files

| File | What |
|---|---|
| `SM_D_grippers.glb` | the model, in named parts |
| `grippers.json` | outer size, 2 door leaves, 40 lights and credits, in Unreal centimetres |
| `index.html` | the walk-through |
| `previews/` | pictures, person height and dog height |
| `source/` | the code, textures and fonts |
| `LICENSES.txt` | licences of third-party material |

## Size

Real metres, origin on the ground in the middle of the front door, street side along +x.

- The house is 11.1 m deep and 6.1 m wide at the walls, 14.8 m to the top of the periscope.
- With the horn, the oak hand, the hospital sheet and the yard it takes x −12.7 to 2.8 m, z −4.5 to 8.1 m. That is 15.5 × 12.5 m.
- Floors are level at 0.17, 3.40 and 6.50 m. Only walls and roof lean, more and more towards the top. Front door opening 1.28 m wide and 2.45 m high. Stairs: 18 and 17 steps of about 18 cm.

## For Unreal

- `SM_D_grippers` is fixed. `_door` and `_door2` have their origin on the hinge. `_sign` and `_fx` are separate parts. `_col` is the simple collision mesh, with ramps on the stairs.
- `open_degrees` in `grippers.json` is the yaw to use in Unreal. In glTF viewers the same turn has the opposite sign.
- No light is baked into the model, only soft corner shadows in the vertex colours. The browser page has its own baked light.
- The uneven stones close to the walls belong to the model. The rest of the street, the street lamps, sky and chimney smoke exist only on the browser page.
- Import into Unreal has not been tried yet.

## Build it again

Needs Node 22.

```
cd source
npm install
node build.mjs          # everything, a few minutes
node build.mjs --fast   # rougher shadows, about a minute
node check.mjs          # size limits, walk routes, overlapping faces, flicker and views that are too dark or too bright, needs Chromium (set CHROME=path)
node look.mjs list.mjs out.jpg      # draws single props on a plain background
node tri.mjs            # triangles per part of the building
node atlas.mjs          # redraws signs and pictures
node portraits.mjs      # paints the portraits from the sculpted head, then run atlas.mjs
node fabrics.mjs        # redraws the wallpaper
npm run previews
```

`source/TOOLKIT.md` explains the tools and the pitfalls. Hands are posed in `hands.mjs`, the doctor in `doctor.mjs`, soft furniture in `soft.mjs`, machines in `clinic.mjs`, the head on the roof in `scalp.mjs`, the oak hand and the horn in `street.mjs`, and `rooms.mjs` says where everything stands. The first build sculpts all of it and takes longer; after that it comes from `source/.cache`.

## Credits

See `source/credits.json`. Characters and artwork belong to Spectralvania. Craft was studied from davethegun's buildings; none of their geometry, code or drawings are used.
