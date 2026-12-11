// Asset: giant_donut_frosted | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi giant frosted donut monument on a tiered biscuit-wafer plinth
// with glossy scalloped glaze, organic drips, chunky sprinkles, cream rosette, and candy-cane lantern.

export const meta = {
  id: 'giant_donut_frosted',
  name: 'Giant Frosted Donut',
  pack: 'candy_fairytale',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.3,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_diorama', 'night_glow', 'customizable_colorway'],
  sceneTags: ['candy_fairytale', 'donut', 'dessert', 'giant', 'frosting', 'sprinkles', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front apron of the biscuit plinth for candy signs or character visitors',
    roof_mount: 'Top crown of the frosted donut for miniature toppers, candles, or VFX',
    donut_arch_center: 'Center of the giant donut hole for floating powerups or magical VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'strawberry_pink',
      options: ['strawberry_pink', 'chocolate_fudge', 'matcha_cream', 'blueberry_magic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    donutRadius: {
      type: 'number',
      group: 'proportion',
      default: 1.4,
      min: 1.1,
      max: 1.8,
      step: 0.1
    },
    sprinkleDensity: {
      type: 'number',
      group: 'structure',
      default: 24,
      min: 0,
      max: 36,
      step: 6
    },
    hasWaferPlinthAndCandies: {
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
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Strawberry Frosted Hero',
      values: {
        colorway: 'strawberry_pink', accentColor: '', donutRadius: 1.4,
        sprinkleDensity: 24, hasWaferPlinthAndCandies: true, nightMode: false, scale: 1.0
      }
    },
    compact_min: {
      label: 'Mini Fudge Donut',
      values: {
        colorway: 'chocolate_fudge', accentColor: '', donutRadius: 1.1,
        sprinkleDensity: 6, hasWaferPlinthAndCandies: false, nightMode: false, scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Blueberry Monument',
      values: {
        colorway: 'blueberry_magic', accentColor: '', donutRadius: 1.8,
        sprinkleDensity: 36, hasWaferPlinthAndCandies: true, nightMode: false, scale: 1.25
      }
    },
    night_or_state: {
      label: 'Sugar-Star Night Donut',
      values: {
        colorway: 'blueberry_magic', accentColor: '#00E5FF', donutRadius: 1.5,
        sprinkleDensity: 30, hasWaferPlinthAndCandies: true, nightMode: true, scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Glazed Matcha Ring',
      values: {
        colorway: 'matcha_cream', accentColor: '#FF9E2C', donutRadius: 1.6,
        sprinkleDensity: 0, hasWaferPlinthAndCandies: false, nightMode: false, scale: 1.0
      }
    }
  },
  relatedAssets: [
    'giant_swirl_lollipop',
    'gingerbread_candy_cottage',
    'wafer_cookie_bridge',
    'gumdrop_bush_cluster'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeSmoothBlob, makeStrutBetween, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['strawberry_pink', 'chocolate_fudge', 'matcha_cream', 'blueberry_magic'], 'strawberry_pink');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const donutRadius = clamp(options.donutRadius, 1.1, 1.8, 1.4);
  const sprinkleDensity = clampInt(options.sprinkleDensity, 0, 36, 24);
  const hasWaferPlinthAndCandies = options.hasWaferPlinthAndCandies !== undefined ? Boolean(options.hasWaferPlinthAndCandies) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, donutRadius, sprinkleDensity,
    hasWaferPlinthAndCandies, nightMode, scale: S
  });

  inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    strawberry_pink: {
      frosting: '#FF78A8', drizzle: '#FFF5E6', dough: '#E5A65E', fryLine: '#F6D399',
      biscuit: '#C88E52', cream: '#FFF8EE', sprA: '#FFD147', sprB: '#4DD2FF', sprC: '#82E673',
      caneStripe: '#E63956', glow: '#FF9E2C'
    },
    chocolate_fudge: {
      frosting: '#5C331E', drizzle: '#F4A261', dough: '#DFA056', fryLine: '#F5D093',
      biscuit: '#B0743D', cream: '#FFF4E2', sprA: '#FF6B9D', sprB: '#FFD147', sprC: '#FFF5E6',
      caneStripe: '#D96B27', glow: '#FF9E2C'
    },
    matcha_cream: {
      frosting: '#6CB867', drizzle: '#FFF8EC', dough: '#E6AF6B', fryLine: '#F8DAA4',
      biscuit: '#C9955B', cream: '#FFFDF5', sprA: '#FF85A1', sprB: '#FFE066', sprC: '#FFFFFF',
      caneStripe: '#3D8C47', glow: '#A8FF60'
    },
    blueberry_magic: {
      frosting: '#5C7CFA', drizzle: '#FFD6EC', dough: '#E3A45C', fryLine: '#F5D29A',
      biscuit: '#B8845A', cream: '#F5F7FF', sprA: '#00E5FF', sprB: '#FF61A6', sprC: '#FFE066',
      caneStripe: '#7950F2', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.strawberry_pink;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rMajor = donutRadius * S;
  const rTubeR = donutRadius * 0.37 * S;
  const rTubeZ = donutRadius * 0.42 * S;
  const glazeThick = 0.042 * S;
  const plinthH = 0.28 * S;
  const rPlinth = (donutRadius + 0.62) * S;
  const donutCenterY = plinthH + rMajor + rTubeR * 0.56;

  const L = strictLayout({
    S, rMajor, rTubeR, rTubeZ, glazeThick, plinthH, rPlinth, donutCenterY,
    sprinkleDensity, hasWaferPlinthAndCandies
  });

  const matBiscuit = makeMat('mat_donut_biscuit', 'stone_mineral', {
    color: pal.biscuit, roughness: 0.86, metalness: 0.02, microKind: 'cork'
  });
  const matDough = makeMat('mat_donut_dough', 'organic_skin', {
    color: pal.dough, roughness: 0.72, metalness: 0.02, microKind: 'cork'
  });
  const matFryLine = makeMat('mat_donut_fryline', 'secondary_trim', {
    color: pal.fryLine, roughness: 0.78, metalness: 0.02
  });
  const matFrosting = makeMat('mat_donut_frosting', 'primary_surface', {
    color: pal.frosting, roughness: 0.24, metalness: 0.04,
    clearcoat: 0.65, clearcoatRoughness: 0.18, hdrClearcoat: 0.85
  });
  const matDrizzle = makeMat('mat_donut_drizzle', 'secondary_trim', {
    color: pal.drizzle, roughness: 0.28, metalness: 0.04, clearcoat: 0.50, clearcoatRoughness: 0.22
  });
  const matCream = makeMat('mat_donut_cream', 'organic_skin', {
    color: pal.cream, roughness: 0.56, metalness: 0.02
  });
  const matSprA = makeMat('mat_sprinkle_a', 'cloth_accent', { color: pal.sprA, roughness: 0.26, metalness: 0.04 });
  const matSprB = makeMat('mat_sprinkle_b', 'secondary_trim', { color: pal.sprB, roughness: 0.26, metalness: 0.04 });
  const matSprC = makeMat('mat_sprinkle_c', 'primary_surface', { color: pal.sprC, roughness: 0.26, metalness: 0.04 });
  const matCaneStripe = makeMat('mat_cane_stripe', 'cloth_accent', {
    color: pal.caneStripe, roughness: 0.22, metalness: 0.05, clearcoat: 0.60
  });
  const matBrass = makeMat('mat_candy_brass', 'metal_hardware', {
    color: '#D9A84E', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matCandyGlow = makeMat('mat_candy_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.strawberry_pink;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_donut_frosting) matByName.mat_donut_frosting.color.set(p.frosting);
    if (matByName.mat_donut_drizzle) matByName.mat_donut_drizzle.color.set(p.drizzle);
    if (matByName.mat_donut_dough) matByName.mat_donut_dough.color.set(p.dough);
    if (matByName.mat_donut_fryline) matByName.mat_donut_fryline.color.set(p.fryLine);
    if (matByName.mat_donut_biscuit) matByName.mat_donut_biscuit.color.set(p.biscuit);
    if (matByName.mat_donut_cream) matByName.mat_donut_cream.color.set(p.cream);
    if (matByName.mat_sprinkle_a) matByName.mat_sprinkle_a.color.set(p.sprA);
    if (matByName.mat_sprinkle_b) matByName.mat_sprinkle_b.color.set(p.sprB);
    if (matByName.mat_sprinkle_c) matByName.mat_sprinkle_c.color.set(p.sprC);
    if (matByName.mat_cane_stripe) matByName.mat_cane_stripe.color.set(p.caneStripe);
    if (matByName.mat_candy_glow) {
      matByName.mat_candy_glow.color.set(gHex);
      setDayEmissive(matByName.mat_candy_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_candy_glow, gHex, 1.40);
    }
  });

  // 1. Tiered Biscuit-Wafer Sandwich Plinth
  const plinthBotGeo = makeLatheProfile([
    [0, 0], [L.rPlinth * 0.96, 0], [L.rPlinth, 0.03 * S],
    [L.rPlinth, 0.095 * S], [L.rPlinth * 0.96, 0.12 * S], [0, 0.12 * S]
  ], 24);
  const plinthBot = markNamedPart(makeMesh('plinth_biscuit_bottom', plinthBotGeo, matBiscuit));
  animGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthCreamGeo = makeLatheProfile([
    [0, 0.105 * S], [L.rPlinth - 0.07 * S, 0.105 * S], [L.rPlinth - 0.045 * S, 0.155 * S],
    [L.rPlinth - 0.07 * S, 0.205 * S], [0, 0.205 * S]
  ], 24);
  const plinthCream = markNamedPart(makeMesh('plinth_cream_layer', plinthCreamGeo, matCream));
  animGroup.add(plinthCream);
  plinthCreamGeo.dispose();

  const plinthTopGeo = makeLatheProfile([
    [0, 0.19 * S], [L.rPlinth - 0.03 * S, 0.19 * S], [L.rPlinth - 0.015 * S, 0.23 * S],
    [L.rPlinth - 0.03 * S, L.plinthH], [0, L.plinthH]
  ], 24);
  const plinthTop = markNamedPart(makeMesh('plinth_biscuit_top', plinthTopGeo, matBiscuit));
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  // 2. Giant Toroidal Donut Dough Body (closed XY loft, zero twist)
  const ringSegs = 32;
  const donutPath = [];
  const doughStations = [];
  const doughProfile = [];
  const pSegs = 14;
  for (let j = 0; j < pSegs; j++) {
    const a = (j / pSegs) * Math.PI * 2;
    doughProfile.push([L.rTubeZ * Math.cos(a), L.rTubeR * Math.sin(a)]);
  }
  for (let i = 0; i < ringSegs; i++) {
    const th = (i / ringSegs) * Math.PI * 2;
    donutPath.push([L.rMajor * Math.cos(th), L.donutCenterY + L.rMajor * Math.sin(th), 0]);
    const puff = 1.0 + 0.025 * Math.sin(th * 5 + 0.4);
    doughStations.push({ t: i / ringSegs, profile: doughProfile, scaleX: puff, scaleY: puff });
  }
  const doughGeo = makeLoftSurface(donutPath, doughStations, {
    tubularSeg: ringSegs, radialSeg: pSegs, closed: true, normalHint: [0, 0, 1]
  });
  const doughMesh = markNamedPart(makeMesh('donut_dough_body', doughGeo, matDough));
  animGroup.add(doughMesh);
  doughGeo.dispose();

  // Golden fried equator band along outer dough perimeter
  const fryPts = [];
  for (let i = 0; i < 28; i++) {
    const th = (i / 28) * Math.PI * 2;
    const rOut = L.rMajor + L.rTubeR * 0.94;
    fryPts.push([rOut * Math.cos(th), L.donutCenterY + rOut * Math.sin(th), 0]);
  }
  const fryGeo = makeTaperedTube(fryPts, 0.068 * S, 28, 8, { closed: true, profile: 'round' });
  const fryMesh = markNamedPart(makeMesh('donut_fry_equator', fryGeo, matFryLine));
  animGroup.add(fryMesh);
  fryGeo.dispose();

  // 3. Thick Glossy Scalloped Frosting Shell (front, back, and outer crown)
  const frostStations = [];
  const outerArcPts = 7;
  const innerArcPts = 5;
  for (let i = 0; i < ringSegs; i++) {
    const th = (i / ringSegs) * Math.PI * 2;
    const wave = 0.22 * Math.sin(th * 7 + 0.5) + 0.09 * Math.cos(th * 11);
    const phiSpan = 1.92 + wave;
    const prof = [];
    for (let k = 0; k < outerArcPts; k++) {
      const phi = phiSpan - (k / (outerArcPts - 1)) * (phiSpan * 2);
      prof.push([
        (L.rTubeZ + L.glazeThick) * Math.sin(phi),
        (L.rTubeR + L.glazeThick) * Math.cos(phi)
      ]);
    }
    for (let k = 0; k < innerArcPts; k++) {
      const phi = -phiSpan + (k / (innerArcPts - 1)) * (phiSpan * 2);
      prof.push([
        (L.rTubeZ - 0.032 * S) * Math.sin(phi),
        (L.rTubeR - 0.032 * S) * Math.cos(phi)
      ]);
    }
    frostStations.push({ t: i / ringSegs, profile: prof });
  }
  const frostGeo = makeLoftSurface(donutPath, frostStations, {
    tubularSeg: ringSegs, radialSeg: outerArcPts + innerArcPts, closed: true, normalHint: [0, 0, 1]
  });
  const frostMesh = markNamedPart(makeMesh('donut_frosting_shell', frostGeo, matFrosting));
  animGroup.add(frostMesh);
  frostGeo.dispose();

  // 4. Sculpted Organic Frosting Drips (Front +Z and Back -Z)
  const dripConfigs = [
    { side: 1, th: 0.42, len: 0.34, r: 0.052 },
    { side: 1, th: 1.05, len: 0.44, r: 0.062 },
    { side: 1, th: 1.62, len: 0.38, r: 0.056 },
    { side: 1, th: 2.28, len: 0.46, r: 0.064 },
    { side: 1, th: 2.86, len: 0.32, r: 0.048 },
    { side: -1, th: 0.58, len: 0.36, r: 0.054 },
    { side: -1, th: 1.18, len: 0.42, r: 0.060 },
    { side: -1, th: 1.78, len: 0.35, r: 0.052 },
    { side: -1, th: 2.42, len: 0.44, r: 0.062 },
    { side: -1, th: 2.98, len: 0.30, r: 0.048 }
  ];
  for (let d = 0; d < dripConfigs.length; d++) {
    const dc = dripConfigs[d];
    const rStart = L.rMajor - L.rTubeR * 0.22;
    const x0 = rStart * Math.cos(dc.th);
    const y0 = L.donutCenterY + rStart * Math.sin(dc.th);
    const zSurf = dc.side * (L.rTubeZ + L.glazeThick * 0.45);
    const pts = [
      [x0, y0 + 0.05 * S, zSurf - dc.side * 0.03 * S],
      [x0, y0 - dc.len * 0.35 * S, zSurf + dc.side * 0.012 * S],
      [x0, y0 - dc.len * 0.72 * S, zSurf + dc.side * 0.016 * S],
      [x0, y0 - dc.len * S, zSurf + dc.side * 0.008 * S]
    ];
    const dripGeo = makeTaperedTube(pts, [dc.r * 0.85 * S, dc.r * 0.68 * S, dc.r * 1.08 * S, dc.r * 0.32 * S], 10, 7);
    const drip = makeMesh(`frosting_drip_${d + 1}`, dripGeo, matFrosting);
    animGroup.add(drip);
    dripGeo.dispose();
  }

  // 5. Playful Zig-Zag Icing Drizzle Ribbons (Front & Back Upper Arc)
  for (const sgn of [1, -1]) {
    const dPts = [];
    const steps = 22;
    for (let k = 0; k <= steps; k++) {
      const u = k / steps;
      const th = 0.22 + u * 2.65;
      const zig = Math.sin(u * Math.PI * 10) * (L.rTubeR * 0.56);
      const rCur = L.rMajor + 0.14 * L.rTubeR + zig;
      const phi = Math.atan2(L.rTubeZ * 0.82, Math.max(0.05, rCur - L.rMajor));
      const zCur = sgn * ((L.rTubeZ + L.glazeThick + 0.012 * S) * Math.sin(Math.min(1.48, Math.max(0.55, phi))));
      dPts.push([rCur * Math.cos(th), L.donutCenterY + rCur * Math.sin(th), zCur]);
    }
    const drizGeo = makeTaperedTube(dPts, 0.024 * S, 26, 6);
    const driz = markNamedPart(makeMesh(`frosting_drizzle_${sgn > 0 ? 'f' : 'b'}`, drizGeo, matDrizzle));
    animGroup.add(driz);
    drizGeo.dispose();
  }

  // 6. Whipped-Cream Cradle Cushions at Donut Base Contact
  const cushionGeo = makeSmoothBlob(0.36 * S, {
    wSeg: 12, hSeg: 10, amp: 0.10, freq: 3.2, scaleX: 1.55, scaleY: 0.62, scaleZ: 1.32, seed: 19
  });
  for (const sgn of [-1, 1]) {
    const cush = markNamedPart(makeMesh(`donut_cream_cradle_${sgn > 0 ? 'l' : 'r'}`, cushionGeo, matCream));
    cush.position.set(sgn * (L.rMajor * 0.34), L.plinthH + 0.12 * S, 0);
    animGroup.add(cush);
  }
  cushionGeo.dispose();

  // 7. Chunky Glossy Candy Sprinkles (structure knob controlled)
  const sprMats = [matSprA, matSprB, matSprC];
  const sprGeo = makeRoundedBox(0.145 * S, 0.044 * S, 0.044 * S, 0.019 * S, 1, 2.4);
  for (let i = 0; i < L.sprinkleDensity; i++) {
    const golden = (i + 0.5) / Math.max(1, L.sprinkleDensity);
    const th = -0.35 + golden * (Math.PI + 0.70) + (rand() - 0.5) * 0.14;
    const faceSgn = i % 2 === 0 ? 1 : -1;
    const phi = faceSgn * (0.28 + rand() * 1.12);
    const rRad = L.rMajor + (L.rTubeR + L.glazeThick - 0.008 * S) * Math.cos(phi);
    const sx = rRad * Math.cos(th);
    const sy = L.donutCenterY + rRad * Math.sin(th);
    const sz = (L.rTubeZ + L.glazeThick - 0.008 * S) * Math.sin(phi);
    const spr = makeMesh(`donut_sprinkle_${i + 1}`, sprGeo, sprMats[i % 3]);
    spr.position.set(sx, sy, sz);
    spr.lookAt(
      sx + Math.cos(th) * Math.cos(phi),
      sy + Math.sin(th) * Math.cos(phi),
      sz + Math.sin(phi)
    );
    spr.rotateZ((rand() - 0.5) * Math.PI);
    animGroup.add(spr);
  }
  sprGeo.dispose();

  // 8. Localized Sugar-Star Sparkle Studs (4-point night accents)
  const starGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
  const starAngles = [
    [0.85, 0.92], [2.25, 0.88], [1.45, -0.90], [2.55, -0.82]
  ];
  for (let i = 0; i < starAngles.length; i++) {
    const [th, phi] = starAngles[i];
    const rRad = L.rMajor + (L.rTubeR + L.glazeThick + 0.014 * S) * Math.cos(phi);
    const star = makeMesh(`sugar_star_stud_${i + 1}`, starGeo, matCandyGlow, false);
    star.position.set(
      rRad * Math.cos(th),
      L.donutCenterY + rRad * Math.sin(th),
      (L.rTubeZ + L.glazeThick + 0.014 * S) * Math.sin(phi)
    );
    star.rotation.set(0.4 * i, 0.7 * i, 0.3 * i);
    animGroup.add(star);
  }
  starGeo.dispose();

  // 9. Asymmetric Whipped-Cream Rosette & Glossy Cherry Topper (Right Plinth Forefront)
  const rosX = -L.rPlinth * 0.54;
  const rosZ = L.rPlinth * 0.44;
  const rosetteGeo = makeLatheProfile([
    [0, 0], [0.28 * S, 0], [0.30 * S, 0.08 * S], [0.24 * S, 0.16 * S],
    [0.20 * S, 0.23 * S], [0.11 * S, 0.31 * S], [0.04 * S, 0.37 * S], [0, 0.38 * S]
  ], 16);
  const rosette = markNamedPart(makeMesh('cream_rosette_swirl', rosetteGeo, matCream));
  rosette.position.set(rosX, L.plinthH - 0.015 * S, rosZ);
  animGroup.add(rosette);
  rosetteGeo.dispose();

  const cherryGeo = makeSmoothBlob(0.135 * S, { wSeg: 12, hSeg: 10, amp: 0.04, scaleY: 0.94, seed: 3 });
  const cherry = markNamedPart(makeMesh('rosette_cherry_top', cherryGeo, matCaneStripe));
  cherry.position.set(rosX, L.plinthH + 0.39 * S, rosZ);
  animGroup.add(cherry);
  cherryGeo.dispose();

  const stemGeo = makeTaperedTube([
    [rosX, L.plinthH + 0.48 * S, rosZ],
    [rosX - 0.04 * S, L.plinthH + 0.62 * S, rosZ + 0.02 * S],
    [rosX - 0.12 * S, L.plinthH + 0.70 * S, rosZ + 0.05 * S]
  ], [0.014 * S, 0.011 * S, 0.016 * S], 8, 6);
  const cherryStem = makeMesh('rosette_cherry_stem', stemGeo, matBiscuit);
  animGroup.add(cherryStem);
  stemGeo.dispose();

  // 10. Optional Candy-Cane Lantern Post, Bakery Crest Sign, Gumdrops & Sugar Crystals
  if (L.hasWaferPlinthAndCandies) {
    const caneX = L.rPlinth * 0.62;
    const caneZ = L.rPlinth * 0.34;
    const caneH = 1.68 * S;
    const rCane = 0.072 * S;
    const canePts = [
      [caneX, L.plinthH - 0.02 * S, caneZ],
      [caneX, L.plinthH + caneH * 0.55, caneZ],
      [caneX, L.plinthH + caneH * 0.88, caneZ],
      [caneX + 0.08 * S, L.plinthH + caneH * 1.02, caneZ + 0.05 * S],
      [caneX + 0.24 * S, L.plinthH + caneH * 1.05, caneZ + 0.12 * S],
      [caneX + 0.36 * S, L.plinthH + caneH * 0.96, caneZ + 0.18 * S],
      [caneX + 0.38 * S, L.plinthH + caneH * 0.84, caneZ + 0.20 * S]
    ];
    const caneGeo = makeTaperedTube(canePts, rCane, 20, 10);
    const caneMesh = markNamedPart(makeMesh('candy_cane_post', caneGeo, matCream));
    animGroup.add(caneMesh);
    caneGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(rCane * 1.03, 0.024 * S, 8, 12);
    for (let k = 0; k < 5; k++) {
      const band = makeMesh(`cane_stripe_ring_${k + 1}`, ringGeo, matCaneStripe);
      band.position.set(caneX, L.plinthH + (0.24 + k * 0.28) * S, caneZ);
      band.rotation.set(Math.PI * 0.5 + 0.28, 0, 0.22);
      animGroup.add(band);
    }
    ringGeo.dispose();

    // Hanging Sugar-Star Lantern bridged to cane hook via chain strut
    const hookPos = [caneX + 0.38 * S, L.plinthH + caneH * 0.84, caneZ + 0.20 * S];
    const lantY = hookPos[1] - 0.26 * S;
    makeStrutBetween('lantern_chain', hookPos, [hookPos[0], lantY + 0.11 * S, hookPos[2]], 0.015 * S, matBrass, {
      parent: animGroup, embed: 0.02 * S
    });
    const lantCapGeo = makeLatheProfile([
      [0, 0], [0.12 * S, 0], [0.09 * S, 0.07 * S], [0, 0.09 * S]
    ], 10);
    const lantCap = markNamedPart(makeMesh('candy_lantern_cap', lantCapGeo, matBrass));
    lantCap.position.set(hookPos[0], lantY + 0.06 * S, hookPos[2]);
    animGroup.add(lantCap);
    lantCapGeo.dispose();

    const lantCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.115 * S, 0)));
    const lantCore = markNamedPart(makeMesh('candy_lantern_core', lantCoreGeo, matCandyGlow, false));
    lantCore.position.set(hookPos[0], lantY - 0.04 * S, hookPos[2]);
    animGroup.add(lantCore);
    lantCoreGeo.dispose();

    // Front Bakery Medallion Sign (clamped inside plinth front apron)
    const signX = 0.0;
    const signZ = L.rPlinth * 0.72;
    makeStrutBetween('sign_post_l', [signX - 0.22 * S, L.plinthH - 0.02 * S, signZ], [signX - 0.22 * S, L.plinthH + 0.36 * S, signZ], 0.028 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('sign_post_r', [signX + 0.22 * S, L.plinthH - 0.02 * S, signZ], [signX + 0.22 * S, L.plinthH + 0.36 * S, signZ], 0.028 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
    const signBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.72 * S, 0.38 * S, 0.075 * S, 0.022 * S, 2, 2.5));
    const signBoard = markNamedPart(makeMesh('bakery_plaque_board', signBoardGeo, matBiscuit));
    signBoard.position.set(signX, L.plinthH + 0.44 * S, signZ);
    animGroup.add(signBoard);
    signBoardGeo.dispose();

    const matBakeryDecal = makeCanvasDecal('mat_bakery_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF7EA';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D9A84E';
      ctx2d.lineWidth = 14;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.fillStyle = '#FF78A8';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.20, h * 0.50, 48, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#FFF7EA';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.20, h * 0.50, 18, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#5C331E';
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('DONUT', w * 0.62, h * 0.38, w * 0.56);
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.fillStyle = '#C86088';
      ctx2d.fillText('BAKERY', w * 0.62, h * 0.68, w * 0.56);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.06, transparent: false });
    mountSurfaceDecal('bakery_plaque_decal', signBoard, matBakeryDecal, [0.60 * S, 0.29 * S], {
      face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Flanking Domed Gumdrops & Glowing Sugar Crystals (front & back balance)
    const gumGeo = makeLatheProfile([
      [0, 0], [0.22 * S, 0], [0.23 * S, 0.06 * S], [0.19 * S, 0.22 * S],
      [0.12 * S, 0.30 * S], [0, 0.33 * S]
    ], 14);
    const gumSpots = [
      [-L.rPlinth * 0.64, -L.rPlinth * 0.36, matSprA, 1.0],
      [-L.rPlinth * 0.42, -L.rPlinth * 0.56, matSprB, 0.82],
      [L.rPlinth * 0.58, -L.rPlinth * 0.44, matSprC, 0.92]
    ];
    for (let g = 0; g < gumSpots.length; g++) {
      const [gx, gz, gMat, gSc] = gumSpots[g];
      const gum = makeMesh(`plinth_gumdrop_${g + 1}`, gumGeo, gMat);
      gum.position.set(gx, L.plinthH - 0.015 * S, gz);
      gum.scale.set(gSc, gSc, gSc);
      animGroup.add(gum);
    }
    gumGeo.dispose();

    const crysGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.105 * S, 0)));
    const crysSpots = [
      [L.rPlinth * 0.44, L.rPlinth * 0.56],
      [-L.rPlinth * 0.72, L.rPlinth * 0.12],
      [L.rPlinth * 0.26, -L.rPlinth * 0.66]
    ];
    for (let c = 0; c < crysSpots.length; c++) {
      const [cx, cz] = crysSpots[c];
      const crys = makeMesh(`sugar_crystal_${c + 1}`, crysGeo, matCandyGlow, false);
      crys.position.set(cx, L.plinthH + 0.06 * S, cz);
      crys.rotation.set(0.2 * c, 0.9 * c, 0.15 * c);
      animGroup.add(crys);
    }
    crysGeo.dispose();
  }

  addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, L.donutCenterY + L.rMajor + L.rTubeR + L.glazeThick, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('donut_arch_center', animGroup, [0, L.donutCenterY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_giant_donut_main',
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