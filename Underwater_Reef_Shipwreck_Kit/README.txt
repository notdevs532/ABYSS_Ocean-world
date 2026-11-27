LOW-POLY UNDERWATER REEF & SHIPWRECK KIT  (version 1.0, 24 November 2026)
by Code-Built Props

40 low-poly models for an underwater scene: a sunken sailing ship (the hull, half buried, and its
broken mast with a torn sail), a treasure chest spilling gold, a cannon, an anchor, a barrel, two
amphorae, a message in a bottle and an old brass diving helmet with rising bubbles; a rock arch and two
rock clusters; corals (brain, staghorn, table, plate, a mixed coral cluster, a red sea fan, yellow tube
sponges), an anemone, tall and short kelp, seagrass and a set of shells; a giant clam with a pearl; sea
life: a sea turtle, a manta ray, a jellyfish, an octopus, a crab, a sea star, a sea urchin, a seahorse,
three reef fish and a small school of fish; a little research submarine; and a 4 m seabed tile that
tiles without seams.

HOW IT WAS MADE
Every model was built by an AI (Claude, by Anthropic) writing Python code for Blender. No downloaded
models, textures or generated images were used: the shapes and the 64x64 palette texture all come from
that code. A person (the shop owner) only uploads the files.

WHAT'S IN THE ZIP
  GLB/        one .glb per model (texture embedded; Godot, Unity with glTFast, three.js, Blender)
  FBX/        one .fbx per model, with CBP_Palette.png beside them (Unity, Unreal)
  OBJ/        one .obj + .mtl per model, with CBP_Palette.png beside them
  Textures/   CBP_Palette.png, the one shared 64x64 palette texture
  Blend/      coral_reef.blend: every model in the "Kit" collection, plus the 18 x 12 m sand patch
              of the screenshots ("Display" collection)
  Preview/    cover and preview images
  LICENSE.txt CC0 1.0 (public domain)

SPECS
  - 40 models, 12,194 triangles in total (60 to 1,400 each)
  - One material (CBP_Palette) and one 64x64 texture for everything. Each face's UVs sit in the
    centre of one colour cell, so you can recolour the whole kit by painting the PNG. Use
    point/nearest filtering if colours bleed.
  - The same palette as the other Code-Built Props kits (harbour, winter market, railway, Christmas
    interior, farm, steampunk, campsite, frontier town, pirate cove, Viking village, rainy night
    town): one material can serve all of them.
  - Real-world scale in metres, scale applied (1,1,1), no rotation, flat shading, no modifiers.
  - One mesh object per file, named like the file. Fronts face -Y (Blender) / +Z (glTF).
  - Origins: at the base of each model (on the sand), centred, with these exceptions:
  - SHIPWRECK_HULL: the origin is at sand level; the hull is modelled half buried, listing and bow up,
    so 1.16 m of it lies below the origin. Put the origin on your seabed and the sand hides the rest.
  - BROKEN_MAST stands on the hull's deck: in the hull's own space, place it at (0.57, 0.00, 1.05)
    with a rotation of (11, -7, 0) degrees (X, Y, Z), the hull's own list and tilt.
  - FISH_STRIPED, FISH_YELLOW, FISH_BLUE: the origin is at the centre of the body (they swim). They
    face -X. The MANTA_RAY's origin is the middle of its body, nose at -X.
  - SEA_TURTLE, MINI_SUB, JELLYFISH, FISH_SCHOOL, SEAHORSE and BUBBLES: the origin is under the body
    (the sub's under its skids), so they can rest on the sand or be lifted to swim. The sub's nose
    (glass dome, headlamps) is at -X; the turtle's head is at -X.
  - SEABED_TILE_4M: 4 x 4 m, its ripples come down to a flat edge 0.10 m up on every side, so tiles
    placed every 4.0 m along X and Y join without seams.
  - Thin pieces (the sea fan, the kelp and the fish fins and tails) are single faces with a back face
    copy, so they show from both sides without a double-sided material.

MODELS (size in metres, x by y by height, and triangles)
 Amphora_Pair        1.32 x  0.53 x  0.70    308
 Anchor              1.17 x  0.24 x  1.59    164
 Anemone             0.64 x  0.66 x  0.44    296
 Barrel              0.62 x  0.61 x  0.81    252
 Brain_Coral         1.00 x  1.00 x  0.66     80
 Broken_Mast         0.76 x  2.44 x  3.62    204
 Bubbles             0.22 x  0.23 x  1.32    180
 Cannon              2.12 x  0.73 x  0.47    296
 Coral_Cluster       1.34 x  0.94 x  0.77    452
 Crab                0.51 x  0.67 x  0.25    388
 Diving_Helmet       0.62 x  0.62 x  0.68    432
 Fish_Blue           0.54 x  0.12 x  0.29    126
 Fish_School         1.62 x  0.60 x  0.69    660
 Fish_Striped        0.49 x  0.12 x  0.24    262
 Fish_Yellow         0.43 x  0.12 x  0.39    126
 Giant_Clam          0.98 x  0.60 x  0.55    200
 Jellyfish           0.52 x  0.52 x  0.84    606
 Kelp_Short          0.45 x  0.43 x  1.61    140
 Kelp_Tall           1.20 x  0.44 x  4.20    160
 Manta_Ray           2.09 x  2.20 x  0.26    132
 Message_Bottle      0.34 x  0.11 x  0.11    124
 Mini_Sub            2.75 x  1.50 x  1.60    768
 Octopus             0.96 x  0.96 x  0.52   1400
 Plate_Coral         1.00 x  1.05 x  0.52    236
 Rock_Arch           3.82 x  1.28 x  3.03    180
 Rock_Cluster_Large  2.33 x  1.52 x  1.31    100
 Rock_Cluster_Small  1.14 x  0.80 x  0.73     60
 Sea_Fan             1.96 x  0.10 x  1.66    408
 Sea_Star            0.38 x  0.36 x  0.06    138
 Sea_Turtle          1.62 x  1.78 x  0.40    280
 Sea_Urchin          0.47 x  0.46 x  0.35     98
 Seabed_Tile_4m      4.00 x  4.00 x  0.22    222
 Seagrass_Clump      0.93 x  0.98 x  0.58     96
 Seahorse            0.21 x  0.06 x  0.46    322
 Shell_Set           0.64 x  0.53 x  0.10     78
 Shipwreck_Hull      7.40 x  2.79 x  3.48    348
 Staghorn_Coral      1.60 x  1.65 x  1.44   1020
 Table_Coral         1.74 x  1.64 x  0.73    168
 Treasure_Chest      1.06 x  1.03 x  0.97    464
 Tube_Sponges        1.09 x  0.60 x  1.27    220

TESTED
Every GLB, FBX and OBJ file (120) was re-imported into a clean Blender 5.3 and checked: one object, the
right size, the origin where it should be, and the texture found.

LICENSE
CC0 1.0 Universal (public domain dedication). Use the models in anything, commercial or not, change
them, no credit needed. A mention of "Code-Built Props" is welcome but not required.

Found a problem? Leave a comment on the itch.io page and it will be fixed.
