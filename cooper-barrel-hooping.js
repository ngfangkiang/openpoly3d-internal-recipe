// Asset: cooper_barrel_hooping | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Cooper's barrel hooping station with hollow oak stave cask, forged iron hoops, articulated hoop-driver press lever, and optional cresset brazier.

export const meta = {
  id: 'cooper_barrel_hooping',
  name: 'Cooper Barrel Hooping Station',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.92,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'interactive_lever', 'customizable_colorway'],
  sceneTags: ['cooper', 'barrel', 'hooping', 'crafting', 'workshop', 'medieval', 'woodworking'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top rim of the coopered oak barrel for stacking finished lids, tankards, or small props',
    interior_socket: 'Open hollow cavity inside the oak barrel for staves, chips, or crafting pickups',
    slot_1: 'Front-left timber deck tool rest for a cooper mallet or hoop driver'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_oak',
      options: ['aged_oak', 'charred_whiskey', 'gilded_winery']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hoopCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasCressetBrazier: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    clampOpenAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Aged Oak Hooping Bench',
      values: { colorway: 'aged_oak', accentColor: '', hoopCount: 4, hasCressetBrazier: true, clampOpenAmount: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Two-Hoop Jig',
      values: { colorway: 'charred_whiskey', accentColor: '', hoopCount: 2, hasCressetBrazier: false, clampOpenAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Master Winery Cooperage',
      values: { colorway: 'gilded_winery', accentColor: '', hoopCount: 6, hasCressetBrazier: true, clampOpenAmount: 0.7, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Cresset Forge',
      values: { colorway: 'charred_whiskey', accentColor: '#FF6B1A', hoopCount: 5, hasCressetBrazier: true, clampOpenAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Press Three-Hoop Cask',
      values: { colorway: 'gilded_winery', accentColor: '#FF9E2C', hoopCount: 3, hasCressetBrazier: false, clampOpenAmount: 0.9, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'cooper_wooden_mallet',
    'oak_stave_bundle',
    'iron_hoop_rack',
    'aged_wine_cask'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeSmoothBlob, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_oak', 'charred_whiskey', 'gilded_winery'], 'aged_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hoopCount = clampInt(options.hoopCount, 2, 6, 4);
  const hasCressetBrazier = options.hasCressetBrazier !== undefined ? Boolean(options.hasCressetBrazier) : true;
  const clampOpenAmount = clamp(options.clampOpenAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hoopCount, hasCressetBrazier, clampOpenAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    aged_oak:        { oak: '#9C6B3F', deck: '#6E4726', iron: '#3A414A', brass: '#D4A24C', grip: '#C93B4B', ember: '#FF9E2C', rope: '#C8AE7E' },
    charred_whiskey: { oak: '#6B4226', deck: '#472E1B', iron: '#2C3138', brass: '#C48B3B', grip: '#B8333E', ember: '#FF7A1A', rope: '#A68E64' },
    gilded_winery:   { oak: '#8A4E2F', deck: '#5C3420', iron: '#434A54', brass: '#E2B44F', grip: '#2F6FD6', ember: '#FFB347', rope: '#D8C194' }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_oak;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const skidH = 0.045 * S;
  const deckH = 0.085 * S;
  const deckW = 1.50 * S;
  const deckD = 1.08 * S;
  const deckTopY = skidH + deckH - 0.006 * S;

  const barrelH = 0.84 * S;
  const rChime = 0.245 * S;
  const rBelly = 0.315 * S;
  const barrelX = hasCressetBrazier ? -0.18 * S : -0.06 * S;
  const barrelZ = 0.05 * S;
  const barrelBaseY = deckTopY - 0.008 * S;
  const barrelTopY = barrelBaseY + barrelH;

  const postSpanX = rChime * 1.18;
  const postZ = barrelZ - rBelly - 0.145 * S;
  const postH = barrelH + 0.22 * S;
  const pivotY = barrelTopY + 0.155 * S;

  const cressetX = 0.44 * S;
  const cressetZ = 0.02 * S;
  const rCresset = 0.165 * S;
  const cressetH = 0.42 * S;

  const L = strictLayout({
    S, skidH, deckH, deckW, deckD, deckTopY,
    barrelH, rChime, rBelly, barrelX, barrelZ, barrelBaseY, barrelTopY,
    postSpanX, postZ, postH, pivotY,
    cressetX, cressetZ, rCresset, cressetH,
    hoopCount, hasCressetBrazier
  });

  const evalBarrelR = (u) => L.rChime + (L.rBelly - L.rChime) * Math.sin(u * Math.PI);

  const matOak = makeMat('mat_cooper_oak', 'wood_natural', {
    color: pal.oak, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matDeck = makeMat('mat_cooper_deck', 'wood_natural', {
    color: pal.deck, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_cooper_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_cooper_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGrip = makeMat('mat_cooper_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.66, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matRope = makeMat('mat_cooper_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.01, microTexture: true, microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8EEFA', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.36, depthWrite: false
  });
  const matEmber = makeMat('mat_cresset_ember', 'emissive_core', {
    color: emberHex, roughness: 0.28, metalness: 0.04,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.50 : 0.26,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.26,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_oak;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_cooper_oak) matByName.mat_cooper_oak.color.set(p.oak);
    if (matByName.mat_cooper_deck) matByName.mat_cooper_deck.color.set(p.deck);
    if (matByName.mat_cooper_iron) matByName.mat_cooper_iron.color.set(p.iron);
    if (matByName.mat_cooper_brass) matByName.mat_cooper_brass.color.set(p.brass);
    if (matByName.mat_cooper_grip) matByName.mat_cooper_grip.color.set(p.grip);
    if (matByName.mat_cooper_rope) matByName.mat_cooper_rope.color.set(p.rope);
    if (matByName.mat_cresset_ember) {
      matByName.mat_cresset_ember.color.set(eHex);
      setDayEmissive(matByName.mat_cresset_ember, eHex, 0.26);
      setNightEmissive(matByName.mat_cresset_ember, eHex, 1.50);
    }
  });

  // 1. Timber Hooping Plinth & Sleepers
  const skidGeo = makeRoundedBox(L.deckW * 0.94, L.skidH, 0.14 * S, 0.010 * S, 1, 2.6);
  for (const [si, sz] of [[1, L.deckD * 0.34], [2, -L.deckD * 0.34]]) {
    const skid = makeMesh(`deck_skid_${si}`, skidGeo, matDeck);
    skid.position.set(0, L.skidH * 0.5, sz);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const deckGeo = makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.018 * S, 2, 2.5);
  const deckMesh = markNamedPart(makeMesh('hooping_deck', deckGeo, matDeck));
  deckMesh.position.set(0, L.skidH + L.deckH * 0.5 - 0.006 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const cornerPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.deckH + 0.012 * S, 0.11 * S, 0.010 * S, 1, 3.0));
  const boltGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const plate = makeMesh(`deck_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPlateGeo, matIron);
      plate.position.set(sx * (L.deckW * 0.5 - 0.044 * S), L.skidH + L.deckH * 0.5 - 0.006 * S, sz * (L.deckD * 0.5 - 0.044 * S));
      animGroup.add(plate);

      const bolt = makeMesh(`deck_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.deckW * 0.5 - 0.048 * S), L.deckTopY + 0.006 * S, sz * (L.deckD * 0.5 - 0.048 * S));
      animGroup.add(bolt);
    }
  }
  cornerPlateGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_cooper_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5DCA0';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COOPERAGE NO. 4', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.25 });
  mountSurfaceDecal('deck_front_plaque', deckMesh, matPlaqueDecal, [0.34 * S, 0.062 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 2. Hero Coopered Oak Barrel (Watertight Hollow-Rim Lathe + Relief Staves + Interior Planks)
  const barrelProfile = [[0, 0], [L.rChime * 0.90, 0]];
  const profileSteps = 12;
  for (let i = 0; i <= profileSteps; i++) {
    const u = i / profileSteps;
    barrelProfile.push([evalBarrelR(u), u * L.barrelH]);
  }
  const wallT = 0.036 * S;
  barrelProfile.push([L.rChime - wallT * 0.45, L.barrelH + 0.004 * S]);
  barrelProfile.push([L.rChime - wallT, L.barrelH]);
  barrelProfile.push([L.rChime - wallT * 1.08, L.barrelH * 0.72]);
  barrelProfile.push([0, L.barrelH * 0.72]);

  const barrelGeo = makeLatheProfile(barrelProfile, 24, null, 42);
  const barrelMesh = markNamedPart(makeMesh('oak_barrel_body', barrelGeo, matOak));
  barrelMesh.position.set(L.barrelX, L.barrelBaseY, L.barrelZ);
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  // Sculpted stave relief seams around barrel circumference
  const stavePts = [];
  for (let i = 0; i <= 6; i++) {
    const u = 0.03 + (i / 6) * 0.94;
    stavePts.push([0, u * L.barrelH, evalBarrelR(u) - 0.002 * S]);
  }
  const staveRibGeo = makeTaperedTube(stavePts, 0.009 * S, 8, 5, { profile: 'd_trim', normalHint: [0, 0, 1], capEnds: true });
  const staveCount = 12;
  for (let i = 0; i < staveCount; i++) {
    const ang = (i / staveCount) * Math.PI * 2;
    const rib = makeMesh(`barrel_stave_rib_${i + 1}`, staveRibGeo, matDeck);
    rib.position.set(L.barrelX, L.barrelBaseY, L.barrelZ);
    rib.rotation.y = ang;
    animGroup.add(rib);
  }
  staveRibGeo.dispose();

  // Interior loose oak head planks visible from top-down view
  const plankGeo = makeRoundedBox(L.rChime * 1.25, 0.024 * S, 0.072 * S, 0.005 * S, 1, 2.5);
  for (const [pi, pz, py, ry] of [[1, -0.075, 0.735, 0.08], [2, 0.005, 0.738, -0.05], [3, 0.082, 0.762, 0.24]]) {
    const plank = makeMesh(`barrel_head_plank_${pi}`, plankGeo, matOak);
    plank.position.set(L.barrelX + (pi === 3 ? 0.015 * S : 0), L.barrelBaseY + L.barrelH * py, L.barrelZ + pz * S);
    plank.rotation.set(pi === 3 ? 0.14 : 0, ry, pi === 3 ? -0.08 : 0);
    animGroup.add(plank);
  }
  plankGeo.dispose();

  // Circular cooper's brand stamp on barrel front belly
  const matBrandDecal = makeCanvasDecal('mat_barrel_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#5E381A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B44F';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F5DCA0';
    ctx2d.font = 'bold 30px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OAK', w * 0.5, h * 0.40, w * 0.62);
    ctx2d.font = 'bold 24px Georgia, serif';
    ctx2d.fillText('1892', w * 0.5, h * 0.64, w * 0.58);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.52, metalness: 0.15 });
  mountSurfaceDecal('barrel_front_brand', barrelMesh, matBrandDecal, [0.16 * S, 0.16 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 3. Forged Iron Barrel Hoops (Parametric hoopCount: 2..6)
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.056 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const hoopThick = 0.013 * S;
  const hoopBandH = 0.044 * S;
  for (let i = 0; i < L.hoopCount; i++) {
    const frac = L.hoopCount === 1 ? 0.5 : i / (L.hoopCount - 1);
    const uCenter = 0.09 + frac * 0.80;
    const isActiveTop = i === L.hoopCount - 1;
    const uBot = Math.max(0.02, uCenter - (hoopBandH * 0.5) / L.barrelH);
    const uTop = Math.min(0.98, uCenter + (hoopBandH * 0.5) / L.barrelH);
    const rBotIn = evalBarrelR(uBot) - 0.004 * S;
    const rTopIn = evalBarrelR(uTop) - 0.004 * S;
    const extraFlare = isActiveTop ? 0.006 * S : 0;
    const rBotOut = evalBarrelR(uBot) + hoopThick + extraFlare;
    const rTopOut = evalBarrelR(uTop) + hoopThick + extraFlare;
    const yBot = uBot * L.barrelH;
    const yTop = uTop * L.barrelH;

    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rBotIn, yBot], [rBotOut, yBot], [rTopOut, yTop], [rTopIn, yTop], [rBotIn, yBot]
    ], 24, null, 35));
    const hoopMat = isActiveTop ? matBrass : matIron;
    const hoopMesh = markNamedPart(makeMesh(`barrel_hoop_${i + 1}`, hoopGeo, hoopMat));
    hoopMesh.position.set(L.barrelX, L.barrelBaseY + (isActiveTop ? 0.012 * S : 0), L.barrelZ);
    if (isActiveTop) hoopMesh.rotation.z = 0.032;
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    const claspAng = (i % 2 === 0 ? 0.48 : -0.48) + (rand() - 0.5) * 0.08;
    const rMid = (rBotOut + rTopOut) * 0.5;
    const yMid = L.barrelBaseY + uCenter * L.barrelH + (isActiveTop ? 0.012 * S : 0);
    const clasp = makeMesh(`hoop_clasp_${i + 1}`, claspGeo, isActiveTop ? matIron : matBrass);
    clasp.position.set(L.barrelX + Math.sin(claspAng) * rMid, yMid, L.barrelZ + Math.cos(claspAng) * rMid);
    clasp.rotation.y = claspAng;
    animGroup.add(clasp);

    for (const [ri, rxOff] of [[1, -0.014 * S], [2, 0.014 * S]]) {
      const rvt = makeMesh(`hoop_rivet_${i + 1}_${ri}`, boltGeo, matBrass);
      const rRvt = rMid + 0.011 * S;
      rvt.position.set(
        L.barrelX + Math.sin(claspAng) * rRvt + Math.cos(claspAng) * rxOff,
        yMid,
        L.barrelZ + Math.cos(claspAng) * rRvt - Math.sin(claspAng) * rxOff
      );
      animGroup.add(rvt);
    }
  }
  claspGeo.dispose();

  // 4. Rear Timber Stanchion Frame, Cross-Braces & Back-3/4 Windlass Drum
  const postW = 0.086 * S;
  const postGeo = makeRoundedBox(postW, L.postH, postW, 0.012 * S, 1, 2.6);
  for (const [side, sx] of [['l', -1], ['r', 1]]) {
    const px = L.barrelX + sx * L.postSpanX;
    const post = markNamedPart(makeMesh(`press_stanchion_${side}`, postGeo, matDeck));
    post.position.set(px, L.deckTopY + L.postH * 0.5 - 0.012 * S, L.postZ);
    animGroup.add(post);

    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(postW + 0.028 * S, 0.055 * S, postW + 0.028 * S, 0.008 * S, 1, 2.8));
    const shoe = makeMesh(`stanchion_shoe_${side}`, shoeGeo, matIron);
    shoe.position.set(px, L.deckTopY + 0.022 * S, L.postZ);
    animGroup.add(shoe);
    shoeGeo.dispose();

    makeStrutBetween(
      `stanchion_brace_${side}`,
      [px, L.deckTopY + 0.02 * S, L.postZ + 0.16 * S],
      [px, L.deckTopY + 0.34 * S, L.postZ],
      0.024 * S, matDeck, { embed: 0.018 * S, parent: animGroup }
    );
  }
  postGeo.dispose();

  // Upper cross-tie beam & diagonal back X-braces
  const tieW = L.postSpanX * 2 + postW + 0.08 * S;
  const tieGeo = makeRoundedBox(tieW, 0.076 * S, 0.095 * S, 0.012 * S, 1, 2.6);
  const topTie = markNamedPart(makeMesh('press_top_crossbeam', tieGeo, matDeck));
  topTie.position.set(L.barrelX, L.deckTopY + L.postH - 0.05 * S, L.postZ);
  animGroup.add(topTie);
  tieGeo.dispose();

  makeStrutBetween(
    'rear_x_brace_1',
    [L.barrelX - L.postSpanX, L.deckTopY + 0.12 * S, L.postZ - 0.022 * S],
    [L.barrelX + L.postSpanX, L.deckTopY + 0.64 * S, L.postZ - 0.022 * S],
    0.018 * S, matIron, { embed: 0.015 * S, parent: animGroup }
  );
  makeStrutBetween(
    'rear_x_brace_2',
    [L.barrelX + L.postSpanX, L.deckTopY + 0.12 * S, L.postZ - 0.022 * S],
    [L.barrelX - L.postSpanX, L.deckTopY + 0.64 * S, L.postZ - 0.022 * S],
    0.018 * S, matIron, { embed: 0.015 * S, parent: animGroup }
  );

  // Back-3/4 Stave-Pulling Windlass Drum & Crank
  const drumY = L.deckTopY + 0.42 * S;
  const drumZ = L.postZ - 0.072 * S;
  const drumGeo = makeLatheProfile([
    [0, -0.18 * S], [0.068 * S, -0.18 * S], [0.068 * S, -0.15 * S],
    [0.052 * S, -0.14 * S], [0.052 * S, 0.14 * S],
    [0.068 * S, 0.15 * S], [0.068 * S, 0.18 * S], [0, 0.18 * S]
  ], 16, null, 35);
  const windlassDrum = markNamedPart(makeMesh('rear_windlass_drum', drumGeo, matRope));
  windlassDrum.rotation.z = Math.PI * 0.5;
  windlassDrum.position.set(L.barrelX, drumY, drumZ);
  animGroup.add(windlassDrum);
  drumGeo.dispose();

  makeStrutBetween(
    'windlass_axle',
    [L.barrelX - L.postSpanX - 0.05 * S, drumY, drumZ],
    [L.barrelX + L.postSpanX + 0.09 * S, drumY, drumZ],
    0.016 * S, matIron, { embed: 0.01 * S, parent: animGroup }
  );
  makeStrutBetween(
    'windlass_crank_arm',
    [L.barrelX + L.postSpanX + 0.08 * S, drumY, drumZ],
    [L.barrelX + L.postSpanX + 0.08 * S, drumY + 0.14 * S, drumZ - 0.02 * S],
    0.015 * S, matIron, { embed: 0.012 * S, parent: animGroup }
  );
  makeStrutBetween(
    'windlass_crank_grip',
    [L.barrelX + L.postSpanX + 0.07 * S, drumY + 0.14 * S, drumZ - 0.02 * S],
    [L.barrelX + L.postSpanX + 0.17 * S, drumY + 0.14 * S, drumZ - 0.02 * S],
    0.020 * S, matGrip, { embed: 0.01 * S, parent: animGroup }
  );

  // 5. Articulated Hinged Hooping Lever Press (Zeroed Rest Pose + Offset Sink)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.barrelX, L.pivotY, L.postZ], {
    role: 'hoop_press_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-52, 12] },
    defaultOpenRatio: clampOpenAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-clampOpenAmount * 0.72, 0, 0] });

  const hingeCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.11 * S, 0.13 * S, 0.014 * S, 1, 2.8));
  const hingeCollar = makeMesh('lever_hinge_collar', hingeCollarGeo, matIron);
  hingeCollar.position.set(0, 0, 0);
  leverOffset.add(hingeCollar);
  hingeCollarGeo.dispose();

  const leverLen = (L.barrelZ - L.postZ) + L.rChime + 0.30 * S;
  const beamGeo = makeRoundedBox(0.088 * S, 0.078 * S, leverLen, 0.014 * S, 1, 2.6);
  const leverBeam = markNamedPart(makeMesh('press_lever_beam', beamGeo, matOak));
  leverBeam.position.set(0, 0, leverLen * 0.5 - 0.05 * S);
  leverOffset.add(leverBeam);
  beamGeo.dispose();

  // Forged iron hoop-driver ram & wedge shoe hanging down to top hoop rim
  const driverZ = (L.barrelZ - L.postZ) + L.rChime * 0.82;
  const ramDrop = (L.pivotY - L.barrelTopY) - 0.025 * S;
  const ramGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, ramDrop, 0.058 * S, 0.010 * S, 1, 2.8));
  const driverRam = markNamedPart(makeMesh('hoop_driver_ram', ramGeo, matIron));
  driverRam.position.set(0, -ramDrop * 0.5, driverZ);
  leverOffset.add(driverRam);
  ramGeo.dispose();

  const shoeWedgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.075 * S, 0.028 * S], [0.075 * S, 0.028 * S], [0.058 * S, -0.026 * S], [-0.058 * S, -0.026 * S]],
    0.054 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const driverShoe = makeMesh('hoop_driver_shoe', shoeWedgeGeo, matBrass);
  driverShoe.position.set(0, -ramDrop - 0.010 * S, driverZ);
  leverOffset.add(driverShoe);
  shoeWedgeGeo.dispose();

  // High-contrast leather-wrapped lever grip handle
  const gripGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.036 * S, 0.03 * S], [0.032 * S, 0.16 * S], [0.040 * S, 0.19 * S], [0, 0.21 * S]
  ], 14, null, 35);
  const leverGrip = markNamedPart(makeMesh('lever_grip_handle', gripGeo, matGrip));
  leverGrip.rotation.x = Math.PI * 0.5;
  leverGrip.position.set(0, 0, leverLen - 0.07 * S);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  // 6. Asymmetric Left Hanging Cooper's Oil Lantern (Day/Night Affordance)
  const lanX = L.barrelX - L.postSpanX - 0.16 * S;
  const lanHookY = L.deckTopY + L.postH - 0.16 * S;
  makeStrutBetween(
    'lantern_arm_h',
    [L.barrelX - L.postSpanX, lanHookY, L.postZ],
    [lanX, lanHookY, L.postZ],
    0.014 * S, matIron, { embed: 0.015 * S, parent: animGroup }
  );
  makeStrutBetween(
    'lantern_arm_brace',
    [L.barrelX - L.postSpanX, lanHookY - 0.14 * S, L.postZ],
    [lanX + 0.05 * S, lanHookY, L.postZ],
    0.011 * S, matIron, { embed: 0.012 * S, parent: animGroup }
  );
  makeStrutBetween(
    'lantern_chain',
    [lanX, lanHookY, L.postZ],
    [lanX, lanHookY - 0.09 * S, L.postZ],
    0.008 * S, matBrass, { embed: 0.010 * S, parent: animGroup }
  );

  const lanCenterY = lanHookY - 0.18 * S;
  const lanCapGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.056 * S, 0.032 * S], [0.022 * S, 0.065 * S], [0, 0.072 * S]
  ], 12, null, 35);
  const lanCap = makeMesh('lantern_cap', lanCapGeo, matBrass);
  lanCap.position.set(lanX, lanCenterY + 0.048 * S, L.postZ);
  animGroup.add(lanCap);
  lanCapGeo.dispose();

  const lanBaseGeo = makeLatheProfile([
    [0, 0], [0.062 * S, 0], [0.068 * S, 0.028 * S], [0, 0.028 * S]
  ], 12, null, 35);
  const lanBase = makeMesh('lantern_base', lanBaseGeo, matBrass);
  lanBase.position.set(lanX, lanCenterY - 0.072 * S, L.postZ);
  animGroup.add(lanBase);
  lanBaseGeo.dispose();

  const lanGlassGeo = new THREE.CylinderGeometry(0.050 * S, 0.048 * S, 0.098 * S, 12);
  const lanGlass = makeMesh('lantern_glass_globe', lanGlassGeo, matGlass, false);
  lanGlass.position.set(lanX, lanCenterY, L.postZ);
  animGroup.add(lanGlass);
  lanGlassGeo.dispose();

  const lanFlameGeo = makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.5, scaleX: 0.78, scaleY: 1.45, scaleZ: 0.78, seed: 3 });
  const lanFlame = markNamedPart(makeMesh('lantern_flame_core', lanFlameGeo, matEmber, false));
  lanFlame.position.set(lanX, lanCenterY - 0.006 * S, L.postZ);
  animGroup.add(lanFlame);
  lanFlameGeo.dispose();

  // 7. Structure Toggle: Side Iron Cresset Brazier & Spare Hoop Rack OR Compact Cooper Tool Block
  if (L.hasCressetBrazier) {
    const cressetFootGeo = makeLatheProfile([
      [0, 0], [L.rCresset * 0.92, 0], [L.rCresset * 0.84, 0.045 * S], [L.rCresset * 0.62, 0.055 * S], [0, 0.055 * S]
    ], 16, null, 35);
    const cressetFoot = markNamedPart(makeMesh('cresset_base_pan', cressetFootGeo, matIron));
    cressetFoot.position.set(L.cressetX, L.deckTopY - 0.006 * S, L.cressetZ);
    animGroup.add(cressetFoot);
    cressetFootGeo.dispose();

    const rRingBot = L.rCresset * 0.72;
    const rRingTop = L.rCresset * 0.98;
    const ringGeoTop = new THREE.TorusGeometry(rRingTop, 0.014 * S, 8, 20);
    const ringTop = makeMesh('cresset_top_ring', ringGeoTop, matIron);
    ringTop.rotation.x = Math.PI * 0.5;
    ringTop.position.set(L.cressetX, L.deckTopY + L.cressetH, L.cressetZ);
    animGroup.add(ringTop);
    ringGeoTop.dispose();

    const ringGeoMid = new THREE.TorusGeometry((rRingBot + rRingTop) * 0.5, 0.011 * S, 8, 20);
    const ringMid = makeMesh('cresset_mid_ring', ringGeoMid, matBrass);
    ringMid.rotation.x = Math.PI * 0.5;
    ringMid.position.set(L.cressetX, L.deckTopY + L.cressetH * 0.55, L.cressetZ);
    animGroup.add(ringMid);
    ringGeoMid.dispose();

    for (let bi = 0; bi < 6; bi++) {
      const a = (bi / 6) * Math.PI * 2;
      makeStrutBetween(
        `cresset_bar_${bi + 1}`,
        [L.cressetX + Math.cos(a) * rRingBot, L.deckTopY + 0.035 * S, L.cressetZ + Math.sin(a) * rRingBot],
        [L.cressetX + Math.cos(a) * rRingTop, L.deckTopY + L.cressetH, L.cressetZ + Math.sin(a) * rRingTop],
        0.011 * S, matIron, { embed: 0.012 * S, parent: animGroup }
      );
    }

    const emberGeo = makeSmoothBlob(L.rCresset * 0.64, {
      wSeg: 12, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.0, scaleY: 0.68, scaleZ: 1.0, seed: 11
    });
    const emberMesh = markNamedPart(makeMesh('cresset_ember_bed', emberGeo, matEmber, false));
    emberMesh.position.set(L.cressetX, L.deckTopY + L.cressetH * 0.54, L.cressetZ);
    animGroup.add(emberMesh);
    emberGeo.dispose();

    // Spare forged iron hoops hung on rear-right iron peg post
    const rackX = 0.52 * S;
    const rackZ = -0.34 * S;
    makeStrutBetween(
      'spare_hoop_post',
      [rackX, L.deckTopY - 0.010 * S, rackZ],
      [rackX, L.deckTopY + 0.56 * S, rackZ],
      0.022 * S, matIron, { embed: 0.010 * S, parent: animGroup }
    );
    makeStrutBetween(
      'spare_hoop_peg',
      [rackX, L.deckTopY + 0.48 * S, rackZ],
      [rackX, L.deckTopY + 0.52 * S, rackZ + 0.11 * S],
      0.013 * S, matBrass, { embed: 0.010 * S, parent: animGroup }
    );
    const spareHoopGeo = new THREE.TorusGeometry(0.18 * S, 0.012 * S, 8, 22);
    for (const [hi, hzOff, ry] of [[1, 0.045 * S, 0.08], [2, 0.082 * S, -0.06]]) {
      const sp = makeMesh(`spare_iron_hoop_${hi}`, spareHoopGeo, matIron);
      sp.position.set(rackX, L.deckTopY + 0.31 * S, rackZ + hzOff);
      sp.rotation.set(0, ry, 0);
      animGroup.add(sp);
    }
    spareHoopGeo.dispose();
  } else {
    // Compact mode: cooper's oak mallet & spare stave block on right deck
    const blockGeo = makeRoundedBox(0.24 * S, 0.075 * S, 0.34 * S, 0.010 * S, 1, 2.5);
    const staveBlock = markNamedPart(makeMesh('cooper_stave_block', blockGeo, matOak));
    staveBlock.position.set(0.46 * S, L.deckTopY + 0.032 * S, 0.04 * S);
    staveBlock.rotation.y = -0.14;
    animGroup.add(staveBlock);
    blockGeo.dispose();

    const malletHeadGeo = makeLatheProfile([
      [0, -0.085 * S], [0.048 * S, -0.085 * S], [0.056 * S, 0], [0.048 * S, 0.085 * S], [0, 0.085 * S]
    ], 14, null, 35);
    const malletHead = markNamedPart(makeMesh('cooper_mallet_head', malletHeadGeo, matDeck));
    malletHead.position.set(0.44 * S, L.deckTopY + 0.116 * S, 0.02 * S);
    malletHead.rotation.set(0, 0.35, Math.PI * 0.5);
    animGroup.add(malletHead);
    malletHeadGeo.dispose();

    makeStrutBetween(
      'cooper_mallet_handle',
      [0.44 * S, L.deckTopY + 0.116 * S, 0.02 * S],
      [0.54 * S, L.deckTopY + 0.092 * S, 0.28 * S],
      0.015 * S, matOak, { embed: 0.015 * S, parent: animGroup }
    );
  }

  boltGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [L.barrelX, L.barrelTopY, L.barrelZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [L.barrelX, L.barrelBaseY + L.barrelH * 0.76, L.barrelZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.barrelX - L.rBelly - 0.14 * S, L.deckTopY, L.deckD * 0.30], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(deckMesh, {
    name: 'col_hooping_deck',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(barrelMesh, {
    name: 'col_barrel_body',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
    layer: 'prop'
  });
  addAutoCollider(leverBeam, {
    name: 'col_press_lever',
    type: 'box',
    parentNode: leverOffset,
    layer: 'mechanism'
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