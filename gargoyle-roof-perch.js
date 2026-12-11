// Asset: gargoyle_roof_perch | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Sculpted Gothic stone gargoyle sentinel perched on a cantilevered roof cornice & slate eave plinth
// Supports dynamic wing spread, perch height, optional wrought-iron lantern & roof cresting, and night rune glow

export const meta = {
  id: 'gargoyle_roof_perch',
  name: 'Gargoyle Roof Perch',
  pack: 'victorian_gothic',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['roof_architecture', 'night_glow', 'equippable_sockets', 'customizable_colorway'],
  sceneTags: ['gothic', 'victorian', 'gargoyle', 'roof', 'perch', 'statue', 'stone', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    roof_mount: 'Top crown perch point on the gargoyle back or parapet cap for birds or weathervanes',
    mouth_fx: 'Inside the snarling gargoyle waterspout jaws for rainwater or arcane breath VFX',
    top_stack: 'Rear stone parapet pier surface for placing candles, ravens, or small relics'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cathedral_granite',
      options: ['cathedral_granite', 'obsidian_crypt', 'mossy_sandstone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wingSpread: {
      type: 'number',
      group: 'proportion',
      default: 0.70,
      min: 0.25,
      max: 1.0,
      step: 0.05
    },
    perchHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.55,
      max: 1.15,
      step: 0.05
    },
    hasLanternAndSpire: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cathedral Sentinel',
      values: { colorway: 'cathedral_granite', accentColor: '', wingSpread: 0.70, perchHeight: 0.78, hasLanternAndSpire: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Tucked Eave Gargoyle',
      values: { colorway: 'mossy_sandstone', accentColor: '', wingSpread: 0.25, perchHeight: 0.55, hasLanternAndSpire: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Belfry Guardian',
      values: { colorway: 'obsidian_crypt', accentColor: '', wingSpread: 1.0, perchHeight: 1.10, hasLanternAndSpire: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Midnight Spire Watcher',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', wingSpread: 0.85, perchHeight: 0.85, hasLanternAndSpire: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Wing-Spread Perch',
      values: { colorway: 'mossy_sandstone', accentColor: '#FF9E2C', wingSpread: 0.95, perchHeight: 0.65, hasLanternAndSpire: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gothic_spire_belfry',
    'wrought_iron_roof_lantern',
    'cathedral_rose_window_wall',
    'stone_cemetery_obelisk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, makeImplicitBlob, makeCreatureHeadLoft,
    makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cathedral_granite', 'obsidian_crypt', 'mossy_sandstone'], 'cathedral_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wingSpread = clamp(options.wingSpread, 0.25, 1.0, 0.70);
  const perchHeight = clamp(options.perchHeight, 0.55, 1.15, 0.78);
  const hasLanternAndSpire = options.hasLanternAndSpire !== undefined ? Boolean(options.hasLanternAndSpire) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, wingSpread, perchHeight, hasLanternAndSpire, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    cathedral_granite: { stone: '#7C838E', gargoyle: '#636A75', slate: '#3B4554', moss: '#4E7A4A', iron: '#2F343C', brass: '#C69A4B', glow: '#FF9E2C' },
    obsidian_crypt:    { stone: '#4E535E', gargoyle: '#393E48', slate: '#272C36', moss: '#3F6349', iron: '#242830', brass: '#9E8558', glow: '#00E5FF' },
    mossy_sandstone:   { stone: '#9B8D78', gargoyle: '#7E7260', slate: '#4B555E', moss: '#5B8A47', iron: '#3A3836', brass: '#D1A04E', glow: '#FFAE34' }
  };
  const pal = PALETTES[colorway] || PALETTES.cathedral_granite;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plinthH = perchHeight * S;
  const plinthW = 1.02 * S;
  const plinthD = 0.94 * S;
  const capH = 0.14 * S;
  const capW = 0.96 * S;
  const capD = 1.08 * S;
  const capZ = 0.10 * S;
  const perchTopY = plinthH + capH;

  const L = strictLayout({
    S,
    plinthW, plinthH, plinthD,
    capW, capH, capD, capZ, perchTopY,
    torsoY: perchTopY + 0.34 * S,
    torsoZ: capZ + 0.04 * S,
    wingSpread,
    hasLanternAndSpire
  });

  const matStone = makeMat('mat_perch_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matGargoyle = makeMat('mat_gargoyle_stone', 'secondary_trim', {
    color: pal.gargoyle, roughness: 0.82, metalness: 0.06, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matSlate = makeMat('mat_roof_slate', 'primary_surface', {
    color: pal.slate, roughness: 0.68, metalness: 0.08, microKind: 'roof_tiles'
  });
  const matMoss = makeMat('mat_perch_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.90, metalness: 0.02
  });
  const matIron = makeMat('mat_gothic_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_gothic_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#A7D8EE', roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_gargoyle_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cathedral_granite;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_perch_stone) matByName.mat_perch_stone.color.set(p.stone);
    if (matByName.mat_gargoyle_stone) matByName.mat_gargoyle_stone.color.set(p.gargoyle);
    if (matByName.mat_roof_slate) matByName.mat_roof_slate.color.set(p.slate);
    if (matByName.mat_perch_moss) matByName.mat_perch_moss.color.set(p.moss);
    if (matByName.mat_gothic_iron) matByName.mat_gothic_iron.color.set(p.iron);
    if (matByName.mat_gothic_brass) matByName.mat_gothic_brass.color.set(p.brass);
    if (matByName.mat_gargoyle_glow) {
      matByName.mat_gargoyle_glow.color.set(gHex);
      setDayEmissive(matByName.mat_gargoyle_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_gargoyle_glow, gHex, 1.50);
    }
  });

  // 1. Gothic Roof Eave & Stepped Corbel Perch Base
  const footingH = 0.14 * S;
  const footing = markNamedPart(makeMesh(
    'perch_stone_footing',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.16 * S, footingH, L.plinthD + 0.16 * S, 0.032 * S, 2, 2.45)),
    matStone
  ));
  footing.position.set(0, footingH * 0.5, 0);
  animGroup.add(footing);

  const shaftH = L.plinthH - footingH + 0.02 * S;
  const shaft = markNamedPart(makeMesh(
    'perch_parapet_shaft',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, shaftH, L.plinthD, 0.04 * S, 2, 2.45, 0.92)),
    matStone
  ));
  shaft.position.set(0, footingH - 0.01 * S + shaftH * 0.5, 0);
  animGroup.add(shaft);

  // Rear pitched slate roof eave skirt so back_34 & top_down read unmistakably as a roof perch
  const slateSkirt = markNamedPart(makeMesh(
    'perch_slate_roof_eave',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.34 * S, 0.12 * S, 0.62 * S, 0.026 * S, 2, 2.4)),
    matSlate
  ));
  slateSkirt.position.set(0, L.plinthH * 0.44, -L.plinthD * 0.54);
  slateSkirt.rotation.x = -0.52;
  animGroup.add(slateSkirt);

  const shingleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.045 * S, 0.24 * S, 0.012 * S, 1, 2.5));
  for (let row = 0; row < 2; row++) {
    for (let col = -2; col <= 2; col++) {
      const sh = makeMesh(`perch_slate_tile_${row}_${col + 2}`, shingleGeo, matSlate);
      const localZ = -0.14 * S + row * 0.22 * S;
      const localY = 0.055 * S - row * 0.012 * S;
      sh.position.set(col * 0.25 * S + (row % 2 ? 0.05 * S : -0.04 * S), localY, localZ);
      sh.rotation.z = (rand() - 0.5) * 0.05;
      slateSkirt.add(sh);
    }
  }
  shingleGeo.dispose();

  // Rear stone drainage buttress
  const rearButtress = makeMesh(
    'perch_rear_buttress',
    bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.plinthH * 0.82, 0.28 * S, 0.028 * S, 2, 2.45, 0.84)),
    matStone
  );
  rearButtress.position.set(0, L.plinthH * 0.41, -L.plinthD * 0.48);
  animGroup.add(rearButtress);

  // Stepped Gothic corbel ribs supporting the overhanging front perch slab
  const corbelPts = [
    [-0.12 * S, -0.26 * S],
    [0.02 * S, -0.26 * S],
    [0.10 * S, -0.15 * S],
    [0.16 * S, -0.06 * S],
    [0.24 * S, 0.02 * S],
    [0.24 * S, 0.12 * S],
    [-0.12 * S, 0.12 * S]
  ];
  const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.14 * S, 0.014 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }));
  for (const [ci, cx] of [[1, -0.26 * S], [2, 0.26 * S]]) {
    const corb = makeMesh(`perch_corbel_rib_${ci}`, corbelGeo, matStone);
    corb.position.set(cx, L.plinthH - 0.06 * S, L.plinthD * 0.44);
    animGroup.add(corb);
  }
  corbelGeo.dispose();

  // Cantilevered cornice cap slab where the gargoyle crouches
  const corniceSub = makeMesh(
    'perch_cornice_molding',
    bakeConvexEdgeHighlight(makeRoundedBox(L.capW - 0.06 * S, 0.08 * S, L.capD - 0.08 * S, 0.018 * S, 2, 2.45)),
    matGargoyle
  );
  corniceSub.position.set(0, L.plinthH - 0.01 * S, L.capZ - 0.02 * S);
  animGroup.add(corniceSub);

  const perchSlab = markNamedPart(makeMesh(
    'perch_cantilever_ledge',
    bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capD, 0.026 * S, 2, 2.4)),
    matStone
  ));
  perchSlab.position.set(0, L.plinthH + L.capH * 0.5, L.capZ);
  animGroup.add(perchSlab);

  // Recessed Gothic heraldry plaque on front parapet shaft
  const plaqueFrame = markNamedPart(makeMesh(
    'perch_gothic_plaque',
    makeRecessedPanel(0.46 * S, 0.34 * S, 0.09 * S, 0.045 * S, 0.045 * S, 0.012 * S),
    matGargoyle
  ));
  plaqueFrame.position.set(0, footingH + shaftH * 0.46, L.plinthD * 0.50);
  animGroup.add(plaqueFrame);

  const matGothicCrest = makeCanvasDecal('mat_gothic_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.slate, primaryColor: pal.brass, accentColor: pal.stone
    });
  }, { width: 512, height: 512, roughness: 0.42, metalness: 0.22 });
  mountSurfaceDecal('perch_plaque_emblem', plaqueFrame, matGothicCrest, [0.32 * S, 0.22 * S], {
    face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup
  });

  // Corner stone quoins on parapet shaft for crisp Gothic masonry silhouette
  const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, 0.11 * S, 0.016 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      for (let q = 0; q < 2; q++) {
        const qy = footingH + 0.12 * S + q * (shaftH * 0.42);
        const qMesh = makeMesh(`perch_quoin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${q}`, quoinGeo, matGargoyle);
        qMesh.position.set(sx * (L.plinthW * 0.47), qy, sz * (L.plinthD * 0.46));
        animGroup.add(qMesh);
      }
    }
  }
  quoinGeo.dispose();

  // Organic weathered moss cushions on asymmetric stone corners
  const mossSpecs = [
    [1, -L.capW * 0.36, L.perchTopY + 0.012 * S, L.capZ + L.capD * 0.32, 0.11 * S, 1.35, 0.48, 0.95],
    [2,  L.capW * 0.38, L.perchTopY + 0.010 * S, L.capZ - L.capD * 0.26, 0.095 * S, 1.15, 0.45, 1.25],
    [3, -L.plinthW * 0.44, footingH + 0.015 * S, L.plinthD * 0.38, 0.085 * S, 1.20, 0.52, 0.95]
  ];
  for (const [mi, mx, my, mz, mr, sx, sy, sz] of mossSpecs) {
    const mGeo = makeSmoothBlob(mr, { wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 11 + mi });
    const mMesh = makeMesh(`perch_moss_clump_${mi}`, mGeo, matMoss);
    mMesh.position.set(mx, my, mz);
    animGroup.add(mMesh);
    mGeo.dispose();
  }

  // 2. Sculpted Stone Gargoyle Sentinel (Implicit Muscular Torso + Limbs + Draconic Head + Wings + Curled Tail)
  const torsoGeo = bakeConvexEdgeHighlight(makeImplicitBlob([
    { op: 'add', pos: [0, 0.14 * S, 0.08 * S], r: [0.22 * S, 0.19 * S, 0.21 * S] },
    { op: 'add', pos: [0, 0.02 * S, -0.06 * S], r: [0.16 * S, 0.15 * S, 0.17 * S] },
    { op: 'add', pos: [0, -0.14 * S, -0.16 * S], r: [0.21 * S, 0.18 * S, 0.20 * S] },
    { op: 'add', pos: [0, 0.22 * S, -0.02 * S], r: [0.15 * S, 0.13 * S, 0.14 * S] }
  ], { resolution: 22, blend: 0.14 * S, noiseAmp: 0.012, noiseFreq: 4.5, creaseAO: 0.34, seed: 29 }));
  const gargoyleTorso = markNamedPart(makeMesh('gargoyle_torso', torsoGeo, matGargoyle));
  gargoyleTorso.position.set(0, L.torsoY, L.torsoZ);
  animGroup.add(gargoyleTorso);
  torsoGeo.dispose();

  // Carved dorsal spine crest plates running down the arched stone back
  const spinePts = [[0, -0.045 * S], [0.07 * S, 0], [0.02 * S, 0.085 * S], [-0.04 * S, 0.035 * S]];
  const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spinePts, 0.042 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S }));
  const spineSlots = [
    [1, L.torsoY + 0.28 * S, L.torsoZ - 0.02 * S, -0.15, 1.05],
    [2, L.torsoY + 0.17 * S, L.torsoZ - 0.13 * S, -0.45, 0.95],
    [3, L.torsoY + 0.04 * S, L.torsoZ - 0.23 * S, -0.75, 0.85],
    [4, L.torsoY - 0.10 * S, L.torsoZ - 0.30 * S, -1.05, 0.72]
  ];
  for (const [si, sy, sz, rx, sc] of spineSlots) {
    const sp = makeMesh(`gargoyle_spine_plate_${si}`, spineGeo, matStone);
    sp.position.set(0, sy, sz);
    sp.rotation.x = rx;
    sp.scale.setScalar(sc);
    animGroup.add(sp);
  }
  spineGeo.dispose();

  // Subtle carved chest rune medallion (focal accent)
  const chestRune = makeMesh('gargoyle_chest_rune', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.046 * S, 0))), matGlow, false);
  chestRune.position.set(0, L.torsoY + 0.14 * S, L.torsoZ + 0.25 * S);
  chestRune.scale.set(0.85, 1.25, 0.55);
  animGroup.add(chestRune);

  const runeCollar = makeMesh('gargoyle_chest_collar', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.04 * S, 0.015 * S, 1, 2.5)), matBrass);
  runeCollar.position.set(0, L.torsoY + 0.14 * S, L.torsoZ + 0.22 * S);
  animGroup.add(runeCollar);

  // Crouched forelegs, hind haunches & gripping stone talons anchored to the perch ledge
  const clawPts = [[-0.018 * S, -0.02 * S], [0.022 * S, -0.02 * S], [0.048 * S, -0.045 * S], [0.018 * S, 0.022 * S], [-0.018 * S, 0.020 * S]];
  const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clawPts, 0.028 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.004 * S }));
  const ledgeGripY = L.perchTopY + 0.015 * S;
  const frontLipZ = L.capZ + L.capD * 0.44;

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';

    // Muscular foreleg gripping the front lip of the stone ledge
    const forePts = [
      [sgn * 0.19 * S, L.torsoY + 0.16 * S, L.torsoZ + 0.08 * S],
      [sgn * 0.29 * S, L.torsoY + 0.02 * S, L.torsoZ + 0.16 * S],
      [sgn * 0.25 * S, ledgeGripY + 0.11 * S, frontLipZ - 0.10 * S],
      [sgn * 0.23 * S, ledgeGripY + 0.01 * S, frontLipZ - 0.03 * S]
    ];
    const foreLeg = markNamedPart(makeMesh(
      `gargoyle_foreleg_${tag}`,
      bakeConvexEdgeHighlight(makeTaperedTube(forePts, [0.092 * S, 0.072 * S, 0.062 * S, 0.056 * S], 12, 10)),
      matGargoyle
    ));
    animGroup.add(foreLeg);

    // 3 gripping front talons curving over the front cornice lip
    for (let ti = -1; ti <= 1; ti++) {
      const talon = makeMesh(`gargoyle_front_claw_${tag}_${ti + 1}`, clawGeo, matStone);
      talon.position.set(sgn * 0.23 * S + ti * 0.042 * S, ledgeGripY + 0.012 * S, frontLipZ + 0.012 * S);
      talon.rotation.y = ti * 0.24;
      animGroup.add(talon);
    }

    // Haunched hind leg crouched solidly on the perch slab
    const hindPts = [
      [sgn * 0.17 * S, L.torsoY - 0.12 * S, L.torsoZ - 0.14 * S],
      [sgn * 0.28 * S, L.torsoY - 0.08 * S, L.torsoZ - 0.06 * S],
      [sgn * 0.24 * S, ledgeGripY + 0.06 * S, L.torsoZ - 0.22 * S],
      [sgn * 0.23 * S, ledgeGripY + 0.01 * S, L.torsoZ - 0.08 * S]
    ];
    const hindLeg = markNamedPart(makeMesh(
      `gargoyle_hindleg_${tag}`,
      bakeConvexEdgeHighlight(makeTaperedTube(hindPts, [0.11 * S, 0.095 * S, 0.068 * S, 0.062 * S], 12, 10)),
      matGargoyle
    ));
    animGroup.add(hindLeg);

    for (let hi = -1; hi <= 1; hi++) {
      const hClaw = makeMesh(`gargoyle_hind_claw_${tag}_${hi + 1}`, clawGeo, matStone);
      hClaw.position.set(sgn * 0.23 * S + hi * 0.036 * S, ledgeGripY + 0.01 * S, L.torsoZ - 0.03 * S);
      hClaw.rotation.y = hi * 0.20;
      animGroup.add(hClaw);
    }
  }
  clawGeo.dispose();

  // Arched Stone Neck & Snarling Draconic Gargoyle Head
  const neckBaseY = L.torsoY + 0.24 * S;
  const neckBaseZ = L.torsoZ + 0.10 * S;
  const headPosY = L.torsoY + 0.44 * S;
  const headPosZ = L.torsoZ + 0.24 * S;

  const neckPts = [
    [0, neckBaseY - 0.04 * S, neckBaseZ - 0.03 * S],
    [0, neckBaseY + 0.10 * S, neckBaseZ + 0.06 * S],
    [0, headPosY + 0.02 * S, headPosZ + 0.02 * S]
  ];
  const neckMesh = markNamedPart(makeMesh(
    'gargoyle_neck',
    bakeConvexEdgeHighlight(makeTaperedTube(neckPts, [0.135 * S, 0.112 * S, 0.098 * S], 10, 10)),
    matGargoyle
  ));
  animGroup.add(neckMesh);

  const headGeo = bakeConvexEdgeHighlight(makeCreatureHeadLoft({
    headProfile: 'draconic',
    headLen: 0.34 * S,
    craniumW: 0.26 * S,
    craniumH: 0.23 * S,
    snoutW: 0.15 * S,
    snoutH: 0.13 * S,
    snoutDrop: 0.03 * S,
    browRidge: 0.032 * S,
    orbitIndent: 0.024 * S,
    cheekboneFlare: 0.028 * S,
    tubularSeg: 14,
    radialSeg: 14
  }));
  const headMesh = markNamedPart(makeMesh('gargoyle_head', headGeo, matGargoyle));
  headMesh.position.set(0, headPosY, headPosZ);
  headMesh.rotation.x = 0.22;
  animGroup.add(headMesh);
  headGeo.dispose();

  // Open snarling lower jaw (classic Gothic rainwater gargoyle spout)
  const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.058 * S, 0.20 * S, 0.018 * S, 2, 2.4, 0.85));
  const lowerJaw = makeMesh('gargoyle_lower_jaw', jawGeo, matGargoyle);
  lowerJaw.position.set(0, headPosY - 0.082 * S, headPosZ + 0.13 * S);
  lowerJaw.rotation.x = 0.48;
  animGroup.add(lowerJaw);
  jawGeo.dispose();

  // Snarling fangs inside the spout jaw
  const fangGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.014 * S, 0.044 * S, 5)));
  for (const sgn of [-1, 1]) {
    const fUp = makeMesh(`gargoyle_fang_up_${sgn > 0 ? 'l' : 'r'}`, fangGeo, matStone);
    fUp.position.set(sgn * 0.046 * S, headPosY - 0.044 * S, headPosZ + 0.21 * S);
    fUp.rotation.x = Math.PI + 0.18;
    animGroup.add(fUp);
  }
  fangGeo.dispose();

  // Glowing recessed sentinel eyes
  const rEye = 0.028 * S;
  const eyeGeo = new THREE.SphereGeometry(rEye, 10, 8);
  for (const sgn of [-1, 1]) {
    const eye = makeMesh(`gargoyle_eye_${sgn > 0 ? 'l' : 'r'}`, eyeGeo, matGlow, false);
    eye.position.set(sgn * 0.072 * S, headPosY + 0.024 * S, headPosZ + 0.142 * S);
    eye.scale.set(1.0, 0.82, 0.85);
    animGroup.add(eye);
  }
  eyeGeo.dispose();

  // Swept curved stone horns & pointed bat ears
  const earPts = [[0, -0.02 * S], [0.065 * S, 0.02 * S], [0.02 * S, 0.17 * S], [-0.03 * S, 0.04 * S]];
  const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(earPts, 0.028 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S }));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const hornPts = [
      [sgn * 0.075 * S, headPosY + 0.075 * S, headPosZ + 0.01 * S],
      [sgn * 0.155 * S, headPosY + 0.175 * S, headPosZ - 0.06 * S],
      [sgn * 0.185 * S, headPosY + 0.285 * S, headPosZ - 0.16 * S],
      [sgn * 0.145 * S, headPosY + 0.355 * S, headPosZ - 0.22 * S]
    ];
    const horn = markNamedPart(makeMesh(
      `gargoyle_horn_${tag}`,
      bakeConvexEdgeHighlight(makeTaperedTube(hornPts, [0.042 * S, 0.032 * S, 0.022 * S, 0.009 * S], 12, 8)),
      matStone
    ));
    animGroup.add(horn);

    const ear = makeMesh(`gargoyle_ear_${tag}`, earGeo, matGargoyle);
    ear.position.set(sgn * 0.115 * S, headPosY + 0.04 * S, headPosZ + 0.01 * S);
    ear.rotation.set(-0.25, sgn * 0.45, -sgn * 0.62);
    animGroup.add(ear);
  }
  earGeo.dispose();

  // 3. Swept Gothic Bat-Stone Wings (Parametric wingSpread controls dramatic silhouette)
  const spreadOut = 0.26 + L.wingSpread * 0.56;
  const spreadLift = 0.36 + L.wingSpread * 0.32;
  const spreadBack = 0.22 + (1.0 - L.wingSpread) * 0.24;

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const shPos = [sgn * 0.13 * S, L.torsoY + 0.20 * S, L.torsoZ - 0.04 * S];
    const elbowPos = [sgn * (0.18 + spreadOut * 0.45) * S, L.torsoY + (0.28 + spreadLift * 0.52) * S, L.torsoZ - (0.14 + spreadBack * 0.42) * S];
    const wristPos = [sgn * (0.22 + spreadOut * 0.88) * S, L.torsoY + (0.42 + spreadLift * 0.92) * S, L.torsoZ - (0.10 + spreadBack * 0.55) * S];
    const tipPos = [sgn * (0.24 + spreadOut * 1.18) * S, L.torsoY + (0.34 + spreadLift * 0.80) * S, L.torsoZ - (0.24 + spreadBack * 0.72) * S];

    // Sculpted wing leading arm bone
    const wingArm = markNamedPart(makeMesh(
      `gargoyle_wing_arm_${tag}`,
      bakeConvexEdgeHighlight(makeTaperedTube([shPos, elbowPos, wristPos, tipPos], [0.062 * S, 0.048 * S, 0.038 * S, 0.016 * S], 14, 8)),
      matGargoyle
    ));
    animGroup.add(wingArm);

    // Wing wrist thumb spur
    const spurEnd = [
      wristPos[0] + sgn * 0.03 * S,
      wristPos[1] + 0.11 * S,
      wristPos[2] + 0.07 * S
    ];
    makeStrutBetween(`gargoyle_wing_spur_${tag}`, wristPos, spurEnd, [0.022 * S, 0.007 * S], matStone, { parent: animGroup, embed: 0.016 * S, radialSeg: 6 });

    // Radial bat-wing finger spars
    const midFingerEnd = [sgn * (0.20 + spreadOut * 0.92) * S, L.torsoY + (0.08 + spreadLift * 0.36) * S, L.torsoZ - (0.28 + spreadBack * 0.68) * S];
    const lowFingerEnd = [sgn * (0.18 + spreadOut * 0.58) * S, L.torsoY - 0.02 * S, L.torsoZ - (0.26 + spreadBack * 0.55) * S];
    makeStrutBetween(`gargoyle_wing_finger_mid_${tag}`, wristPos, midFingerEnd, [0.024 * S, 0.011 * S], matGargoyle, { parent: animGroup, embed: 0.018 * S, radialSeg: 7 });
    makeStrutBetween(`gargoyle_wing_finger_low_${tag}`, wristPos, lowFingerEnd, [0.022 * S, 0.011 * S], matGargoyle, { parent: animGroup, embed: 0.018 * S, radialSeg: 7 });

    // Thick carved stone bat-wing scalloped web (embedded firmly into shoulder & arm bones)
    const webSpan = (0.36 + L.wingSpread * 0.44) * S;
    const webH = (0.42 + L.wingSpread * 0.24) * S;
    const webPts = [
      [0, -0.04 * S],
      [webSpan * 0.38, webH * 0.48],
      [webSpan * 0.80, webH * 0.92],
      [webSpan * 1.06, webH * 0.72],
      [webSpan * 0.78, webH * 0.36],
      [webSpan * 0.84, webH * 0.02],
      [webSpan * 0.48, webH * 0.10],
      [webSpan * 0.38, -0.18 * S],
      [webSpan * 0.14, -0.10 * S]
    ];
    const webGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(webPts, 0.028 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }));
    const webMesh = markNamedPart(makeMesh(`gargoyle_wing_web_${tag}`, webGeo, matStone));
    webMesh.position.set(shPos[0], shPos[1] - 0.02 * S, shPos[2] - 0.02 * S);
    if (sgn < 0) {
      webMesh.rotation.set(-0.18, Math.PI + (0.38 + (1.0 - L.wingSpread) * 0.52), 0.06);
    } else {
      webMesh.rotation.set(-0.18, -(0.38 + (1.0 - L.wingSpread) * 0.52), -0.06);
    }
    animGroup.add(webMesh);
    webGeo.dispose();
  }

  // 4. Asymmetric Curled Barbed Stone Tail wrapping around the right haunch (-X)
  const tailPts = [
    [0, L.torsoY - 0.16 * S, L.torsoZ - 0.24 * S],
    [-0.20 * S, L.torsoY - 0.22 * S, L.torsoZ - 0.34 * S],
    [-0.36 * S, L.perchTopY + 0.06 * S, L.torsoZ - 0.16 * S],
    [-0.41 * S, L.perchTopY + 0.05 * S, L.torsoZ + 0.12 * S],
    [-0.34 * S, L.perchTopY + 0.12 * S, L.torsoZ + 0.30 * S]
  ];
  const tailMesh = markNamedPart(makeMesh(
    'gargoyle_curled_tail',
    bakeConvexEdgeHighlight(makeTaperedTube(tailPts, [0.064 * S, 0.048 * S, 0.038 * S, 0.028 * S, 0.018 * S], 18, 8)),
    matGargoyle
  ));
  animGroup.add(tailMesh);

  const spadePts = [[0, -0.02 * S], [0.052 * S, 0.03 * S], [0, 0.12 * S], [-0.052 * S, 0.03 * S]];
  const spadeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spadePts, 0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S }));
  const tailSpade = makeMesh('gargoyle_tail_spade', spadeGeo, matStone);
  tailSpade.position.set(-0.34 * S, L.perchTopY + 0.12 * S, L.torsoZ + 0.30 * S);
  tailSpade.rotation.set(0.65, 0.42, -0.35);
  animGroup.add(tailSpade);
  spadeGeo.dispose();

  // 5. Optional Hero Asymmetric Wrought-Iron Gothic Lantern Spire & Rear Roof Cresting
  if (L.hasLanternAndSpire) {
    const postX = L.capW * 0.42;
    const postZ = L.capZ - L.capD * 0.36;
    const postBaseY = L.perchTopY - 0.02 * S;
    const postTopY = L.perchTopY + 0.92 * S;

    const lanternPost = markNamedPart(makeMesh(
      'gothic_lantern_post',
      bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.94 * S, 0.068 * S, 0.014 * S, 1, 2.6, 0.84)),
      matIron
    ));
    lanternPost.position.set(postX, postBaseY + 0.47 * S, postZ);
    animGroup.add(lanternPost);

    const postCollar = makeMesh('gothic_lantern_base_collar', bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.06 * S, 0.12 * S, 0.014 * S, 1, 2.5)), matBrass);
    postCollar.position.set(postX, L.perchTopY + 0.025 * S, postZ);
    animGroup.add(postCollar);

    const armEnd = [postX + 0.24 * S, postTopY + 0.04 * S, postZ + 0.18 * S];
    const scrollPts = [
      [postX, postTopY - 0.16 * S, postZ],
      [postX + 0.10 * S, postTopY + 0.08 * S, postZ + 0.07 * S],
      armEnd
    ];
    const scrollArm = makeMesh('gothic_lantern_scroll_arm', bakeConvexEdgeHighlight(makeTaperedTube(scrollPts, [0.022 * S, 0.018 * S, 0.014 * S], 10, 8)), matIron);
    animGroup.add(scrollArm);

    makeStrutBetween('gothic_lantern_brace', [postX, postTopY - 0.26 * S, postZ], [postX + 0.15 * S, postTopY + 0.02 * S, postZ + 0.11 * S], 0.013 * S, matIron, { parent: animGroup, embed: 0.016 * S });

    // Hanging chain bridging arm tip to lantern cap (zero floating!)
    const lanternCapY = armEnd[1] - 0.14 * S;
    makeStrutBetween('gothic_lantern_chain', armEnd, [armEnd[0], lanternCapY + 0.02 * S, armEnd[2]], 0.010 * S, matBrass, { parent: animGroup, embed: 0.014 * S, radialSeg: 6 });

    const lanCap = markNamedPart(makeMesh('gothic_lantern_cap', bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.115 * S, 0.11 * S, 6))), matIron));
    lanCap.position.set(armEnd[0], lanternCapY, armEnd[2]);
    animGroup.add(lanCap);

    const lanGlass = makeMesh('gothic_lantern_glass', makeRoundedBox(0.145 * S, 0.18 * S, 0.145 * S, 0.018 * S, 1, 2.5), matGlass, false);
    lanGlass.position.set(armEnd[0], lanternCapY - 0.13 * S, armEnd[2]);
    animGroup.add(lanGlass);

    const lanCore = makeMesh('gothic_lantern_flame_core', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.048 * S, 0))), matGlow, false);
    lanCore.position.set(armEnd[0], lanternCapY - 0.13 * S, armEnd[2]);
    lanCore.scale.set(0.85, 1.35, 0.85);
    animGroup.add(lanCore);

    const lanBase = makeMesh('gothic_lantern_base', bakeConvexEdgeHighlight(makeRoundedBox(0.17 * S, 0.042 * S, 0.17 * S, 0.012 * S, 1, 2.5)), matIron);
    lanBase.position.set(armEnd[0], lanternCapY - 0.23 * S, armEnd[2]);
    animGroup.add(lanBase);

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        makeStrutBetween(
          `gothic_lantern_bar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
          [armEnd[0] + sx * 0.072 * S, lanternCapY - 0.04 * S, armEnd[2] + sz * 0.072 * S],
          [armEnd[0] + sx * 0.072 * S, lanternCapY - 0.22 * S, armEnd[2] + sz * 0.072 * S],
          0.008 * S, matIron, { parent: animGroup, embed: 0.012 * S, radialSeg: 6 }
        );
      }
    }

    // Rear wrought-iron Gothic roof cresting rail along the back edge of the perch
    const crestZ = L.capZ - L.capD * 0.43;
    const crestBar = markNamedPart(makeMesh('gothic_roof_cresting_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.capW * 0.82, 0.036 * S, 0.036 * S, 0.008 * S, 1, 2.5)), matIron));
    crestBar.position.set(0, L.perchTopY + 0.16 * S, crestZ);
    animGroup.add(crestBar);

    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.022 * S, 0.14 * S, 5)));
    for (let si = -2; si <= 2; si++) {
      const sx = si * 0.17 * S;
      makeStrutBetween(`gothic_crest_picket_${si + 2}`, [sx, L.perchTopY - 0.015 * S, crestZ], [sx, L.perchTopY + 0.20 * S, crestZ], 0.013 * S, matIron, { parent: animGroup, embed: 0.015 * S, radialSeg: 6 });
      const spk = makeMesh(`gothic_crest_finial_${si + 2}`, spikeGeo, matBrass);
      spk.position.set(sx, L.perchTopY + 0.25 * S, crestZ);
      animGroup.add(spk);
    }
    spikeGeo.dispose();
  }

  // 6. Standard Sockets & Colliders
  addSocket('roof_mount', animGroup, [0, L.torsoY + 0.30 * S, L.torsoZ - 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('mouth_fx', animGroup, [0, headPosY - 0.04 * S, headPosZ + 0.26 * S], [0, 0, 0], {
    accepts: ['vfx_breath', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [-L.capW * 0.34, L.perchTopY, L.capZ - L.capD * 0.28], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_gargoyle_roof_perch',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}