# Toolkit

How the code is used, for whoever builds the next house. Copy `source/`, run `npm install`, rename `grippers` in `plan.mjs`, `props.mjs`, `build.mjs`, `facecheck.mjs`, `walktest.mjs`, `page.html` and the package files.

## Tools

| Command | What it does |
|---|---|
| `node look.mjs list.mjs out.jpg` | draws single props on a plain background, no build needed |
| `node build.mjs --fast` | rough shadows, about 90 s |
| `node check.mjs` | limits, walk routes, overlapping faces, flicker, views too dark or burnt out, prints only problems |
| `node shots.mjs outdir views` or `extra` or `name:px,py,pz:lx,ly,lz[:fov]` | pictures, three pages at once, views live in `views.mjs` |
| `node sheet.mjs out.jpg cols width files` | many pictures in one |
| `node compare.mjs oldDir newDir out` | version 1 beside version 2 |
| `node tri.mjs` | triangles per part |
| `N=45 node facecheck.mjs` | the 45 largest overlaps with place and materials |
| `node portraits.mjs`, then `node atlas.mjs` | paints the sculpted head in costumes, then packs signs and pictures |

## Making things

- `sculpt.mjs`: `Sculpt` with `cap`, `ell`, `box` and `fn` (any distance function). Mesh options `cav` (darker hollows), `hot` (warm hollows), `keep` (drop triangles nobody sees). `S.hit(from, dir, reach)` finds point and normal on the form. A change in this file remakes every cached sculpt.
- `stamp(key, make, mat)`: a sculpt in any textured material, for example real wood grain or tarnished metal.
- `hands.mjs`: `hand(key, pose, {k, paint, mat})`, `wrapOn(R)` curls round a bar whose centre is at y .092k, z .019k+R. Poses are in `POSE` in `soft.mjs`. `nail: 0` makes a glove.
- `soft.mjs`: `stuffed` and `plush` upholstery, drapes, gilt frames, jelly, light box. `cloth.mjs`: sewn cloth, `scallops()` for edges. `clinic.mjs`: beds, press, books, benches. `scalp.mjs`: the head with hair.
- `lite(share, fn, err)` thins a part. Boards and floors need err .003.
- `jit()` grows boxes 0 to 2.4 mm so beams do not share a plane.
- Leaning house: `setWarp(slump)` for walls and wall-hung things, `put(F, x, z, yaw, fn)` for level furniture. Views and walk routes use real coordinates.

## Pitfalls

- `surf`: a wrong `flip` looks fine in `look.mjs` and black on the page. Floors need `flip:true`, discs (u angle, v inwards) `flip:false`. Give it a `uv` in metres. `shade` is called (u, v, p).
- Prints partly under a frame turn black: use `frame:true`. Thin things go inside `noCast`.
- Two extruded shapes on top of each other: shift the upper one 2 cm.
- A light colour missing from `LC` crashes the bake; a wrong glow name gives NaN.
- Lamps: 3 to 4 candela at 1 m is enough inside, 1.7 for door lanterns.
- See-through lace shimmers from a distance. Use `scallops()`.
- Anything that touches a leaning wall is checked in a picture taken along the wall.
- Seeing the room below through floor gaps: a dark plate under the floor.
- Walk routes: waypoints 30 cm from walls. Test the stairs all the way up early.
- Do not change files while a full build runs.
