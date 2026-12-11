// Asset: siege_sling_pouch | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy medieval trebuchet leather sling pouch on an ironbound oak loading cradle
// Rig: hinge_mechanism (lid_pivot retaining harness + lever_pivot release latch, zeroed rest pose)

export const meta = {
  id: 'siege_sling_pouch',
  name: 'Siege Sling Pouch',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'siege_ordnance_cradle', 'customizable_colorway'],
  sceneTags: ['dungeon', 'siege', 'trebuchet', 'sling', 'pouch', 'medieval', 'prop', 'warfare'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the leather sling pouch cradle for heavy siege boulders or incendiary pots',
    top_stack: 'Top crown of the hinged retaining harness for stacking small tactical props',
    slot_1: 'Side oak cleat anchor on the left skid for hanging lanterns or spare siege tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ironbound_oak',
      options: ['ironbound_oak', 'royal_siege', 'ashen_firebrand']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pouchWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.82,
      min: 0.64,
      max: 1.04,
      step: 0.04
    },
    hasLoadedBoulder: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ironbound Siege Pouch',
      values: { colorway: 'ironbound_oak', accentColor: '', pouchWidth: 0.82, hasLoadedBoulder: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Sling',
      values: { colorway: 'royal_siege', accentColor: '', pouchWidth: 0.64, hasLoadedBoulder: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Bastion Sling',
      values: { colorway: 'royal_siege', accentColor: '', pouchWidth: 1.04, hasLoadedBoulder: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Firebrand Ember Sling',
      values: { colorway: 'ashen_firebrand', accentColor: '#FF6B2C', pouchWidth: 0.86, hasLoadedBoulder: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Unloaded Cradle',
      values: { colorway: 'ashen_firebrand', accentColor: '#00E5FF', pouchWidth: 0.96, hasLoadedBoulder: false, openAmount: 0.8, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'siege_boulder_stack',
    'trebuchet_counterweight_box',
    'medieval_ammo_crate',
    'iron_fire_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeLatheProfile,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ironbound_oak', 'royal_siege', 'ashen_firebrand'], 'ironbound_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pouchWidth = clamp(options.pouchWidth, 0.64, 1.04, 0.82);
  const hasLoadedBoulder = options.hasLoadedBoulder !== undefined ? Boolean(options.hasLoadedBoulder) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pouchWidth, hasLoadedBoulder, openAmount, nightMode, scale: scaleVal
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
    ironbound_oak:   { leather: '#6B4226', liner: '#4B2D1A', wood: '#8C5E36', rope: '#C8A977', iron: '#3A424D', brass: '#D4A24C', stone: '#78808C', ember: '#FF9E2C' },
    royal_siege:     { leather: '#7D302E', liner: '#542022', wood: '#7A4F2C', rope: '#D6BC8B', iron: '#434B58', brass: '#E3B34C', stone: '#838A94', ember: '#00E5FF' },
    ashen_firebrand: { leather: '#47362E', liner: '#2E231F', wood: '#594234', rope: '#B0966C', iron: '#2D333C', brass: '#C48A3E', stone: '#5E636B', ember: '#FF5A2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.ironbound_oak;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const pouchW = pouchWidth * S;
  const pouchD = 0.56 * S;
  const pouchThick = 0.036 * S;
  const skidW = 0.105 * S;
  const skidH = 0.092 * S;
  const skidL = pouchD + 0.26 * S;
  const skidX = pouchW * 0.44;
  const crossH = 0.074 * S;
  const crossD = 0.088 * S;
  const crossZ = skidL * 0.5 - 0.105 * S;
  const deckTopY = skidH + crossH - 0.014 * S;
  const postW = 0.072 * S;
  const postH = 0.29 * S;
  const postZ = pouchD * 0.34;
  const postTopY = skidH - 0.012 * S + postH;
  const pouchFloorY = deckTopY + 0.048 * S;
  const rBoulder = Math.min(pouchW * 0.24, pouchD * 0.32);
  const boulderCenterY = pouchFloorY + pouchThick + rBoulder * 0.84;
  const boulderTopY = boulderCenterY + rBoulder * 0.94;
  const hingeY = postTopY + 0.015 * S;
  const hingeZ = -pouchD * 0.46;
  const archRise = Math.max(0.18 * S, boulderTopY - hingeY + 0.055 * S);
  const leverX = skidX + postW * 0.5 + 0.022 * S;
  const leverY = deckTopY + 0.14 * S;
  const leverZ = postZ;
  const rRing = 0.056 * S;
  const rRope = 0.018 * S;
  const rRivet = 0.011 * S;

  const L = strictLayout({
    S, pouchW, pouchD, pouchThick, skidW, skidH, skidL, skidX,
    crossH, crossD, crossZ, deckTopY, postW, postH, postZ, postTopY,
    pouchFloorY, rBoulder, boulderCenterY, boulderTopY,
    hingeY, hingeZ, archRise, leverX, leverY, leverZ, rRing, rRope, rRivet
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const weatherVal = roleProfile.weatheringPreset || 'subtle';

  const matLeather = makeMat('mat_pouch_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.68, metalness: 0.04,
    microTexture: true, microKind: 'leather', weathering: weatherVal
  });
  const matLiner = makeMat('mat_pouch_liner', 'cloth_accent', {
    color: pal.liner, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_sled_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: weatherVal
  });
  const matRope = makeMat('mat_rope_hemp', 'cloth_accent', {
    color: pal.rope, roughness: 0.90, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket'
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88, weathering: weatherVal
  });
  const matBrass = makeMat('mat_brass_trim', 'secondary_trim', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matStone = makeMat('mat_siege_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.03, weathering: weatherVal
  });
  const matEmber = makeMat('mat_ember_rune', 'emissive_core', {
    color: emberHex, roughness: 0.14, metalness: 0.18,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.22,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ironbound_oak;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_pouch_leather) matByName.mat_pouch_leather.color.set(p.leather);
    if (matByName.mat_pouch_liner) matByName.mat_pouch_liner.color.set(p.liner);
    if (matByName.mat_sled_wood) matByName.mat_sled_wood.color.set(p.wood);
    if (matByName.mat_rope_hemp) matByName.mat_rope_hemp.color.set(p.rope);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_siege_stone) matByName.mat_siege_stone.color.set(p.stone);
    if (matByName.mat_ember_rune) {
      matByName.mat_ember_rune.color.set(eHex);
      setDayEmissive(matByName.mat_ember_rune, eHex, 0.22);
      setNightEmissive(matByName.mat_ember_rune, eHex, 1.45);
    }
  });

  // 1. Primary Timber Loading Sled & Cradle Frame
  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.skidL, 0.016 * S, 2, smoothVal, 0.94);
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.012 * S, L.skidH * 0.86, 0.085 * S, 0.010 * S, 2, 2.6));
  const postGeo = makeRoundedBox(L.postW, L.postH, L.postW, 0.012 * S, 2, smoothVal, 0.92);
  const railGeo = makeRoundedBox(L.postW * 0.92, 0.056 * S, L.postZ * 2 + L.postW * 0.85, 0.010 * S, 2, smoothVal);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.016 * S, 0.044 * S, L.postW + 0.016 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const skid = markNamedPart(makeMesh(`sled_skid_${tag}`, skidGeo, matWood));
    skid.position.set(sx * L.skidX, L.skidH * 0.5, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const shoe = makeMesh(`sled_shoe_${tag}_${zTag}`, shoeGeo, matIron);
      shoe.position.set(sx * L.skidX, L.skidH * 0.44, sz * (L.skidL * 0.5 - 0.025 * S));
      animGroup.add(shoe);

      const post = makeMesh(`cradle_post_${tag}_${zTag}`, postGeo, matWood);
      post.position.set(sx * L.skidX, L.skidH - 0.012 * S + L.postH * 0.5, sz * L.postZ);
      post.rotation.z = sx * 0.03 * (rand() - 0.5);
      animGroup.add(post);

      const footBracket = makeMesh(`post_bracket_${tag}_${zTag}`, bracketGeo, matIron);
      footBracket.position.set(sx * L.skidX, L.skidH + 0.022 * S, sz * L.postZ);
      animGroup.add(footBracket);

      const capRiv = makeMesh(`post_rivet_${tag}_${zTag}`, rivetGeo, matBrass);
      capRiv.position.set(sx * (L.skidX + L.postW * 0.5 + 0.006 * S), L.postTopY - 0.026 * S, sz * L.postZ);
      animGroup.add(capRiv);
    }

    const rail = markNamedPart(makeMesh(`cradle_rail_${tag}`, railGeo, matWood));
    rail.position.set(sx * L.skidX, L.postTopY - 0.024 * S, 0);
    animGroup.add(rail);
  }
  skidGeo.dispose(); shoeGeo.dispose(); postGeo.dispose(); railGeo.dispose(); bracketGeo.dispose();

  const crossW = L.skidX * 2 + L.skidW * 0.65;
  const crossGeo = makeRoundedBox(crossW, L.crossH, L.crossD, 0.012 * S, 2, smoothVal);
  const crossFront = markNamedPart(makeMesh('sled_cross_f', crossGeo, matWood));
  crossFront.position.set(0, L.skidH + L.crossH * 0.5 - 0.014 * S, L.crossZ);
  animGroup.add(crossFront);

  const crossRear = markNamedPart(makeMesh('sled_cross_b', crossGeo, matWood));
  crossRear.position.set(0, L.skidH + L.crossH * 0.5 - 0.014 * S, -L.crossZ);
  animGroup.add(crossRear);
  crossGeo.dispose();

  // Center longitudinal spine plank & rear iron counterweight anchor
  const spineGeo = makeRoundedBox(0.14 * S, 0.044 * S, L.crossZ * 2 - L.crossD * 0.4, 0.009 * S, 2, smoothVal);
  const spineMesh = makeMesh('sled_center_spine', spineGeo, matWood);
  spineMesh.position.set(0, L.deckTopY - 0.028 * S, 0);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const rearLoopGeo = new THREE.TorusGeometry(0.048 * S, 0.012 * S, 8, 16);
  const rearLoop = markNamedPart(makeMesh('rear_counterweight_ring', rearLoopGeo, matIron));
  rearLoop.rotation.x = Math.PI * 0.5;
  rearLoop.position.set(0, L.skidH + L.crossH * 0.42 - 0.014 * S, -L.crossZ - L.crossD * 0.5 - 0.022 * S);
  animGroup.add(rearLoop);
  rearLoopGeo.dispose();

  makeStrutBetween('rear_brace_l', [-L.skidX * 0.86, L.postTopY - 0.04 * S, -L.postZ], [0, L.deckTopY - 0.01 * S, -L.crossZ], [0.014 * S, 0.014 * S], matIron, { embed: 0.018 * S, parent: animGroup });
  makeStrutBetween('rear_brace_r', [L.skidX * 0.86, L.postTopY - 0.04 * S, -L.postZ], [0, L.deckTopY - 0.01 * S, -L.crossZ], [0.014 * S, 0.014 * S], matIron, { embed: 0.018 * S, parent: animGroup });

  // 2. Sculpted Heavy Leather Siege Sling Pouch (U-Hammock Profile)
  const halfSpanX = L.skidX + 0.024 * S;
  const earTopY = L.postTopY + 0.018 * S;
  const sagH = earTopY - L.pouchFloorY;
  const evalPouchY = (u) => L.pouchFloorY + sagH * Math.pow(Math.abs(u), 1.85);

  const pouchPts = [];
  const segU = 14;
  for (let i = 0; i <= segU; i++) {
    const u = -1 + (2 * i) / segU;
    pouchPts.push([u * halfSpanX, evalPouchY(u)]);
  }
  for (let i = segU; i >= 0; i--) {
    const u = -1 + (2 * i) / segU;
    const insetX = u * (halfSpanX - L.pouchThick * 0.92);
    const liftY = evalPouchY(u) + L.pouchThick * (1.0 - 0.15 * Math.abs(u));
    pouchPts.push([insetX, liftY]);
  }
  const pouchGeo = makeBeveledExtrude(pouchPts, L.pouchD, 0.012 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  });
  const pouchMesh = markNamedPart(makeMesh('sling_pouch_body', pouchGeo, matLeather));
  pouchMesh.position.set(0, 0, 0);
  animGroup.add(pouchMesh);
  pouchGeo.dispose();

  // Inner suede quilted liner pad (stepped cleanly above inner pouch surface)
  const linerPts = [];
  const linerSeg = 10;
  for (let i = 0; i <= linerSeg; i++) {
    const u = -0.78 + (1.56 * i) / linerSeg;
    linerPts.push([u * (halfSpanX - L.pouchThick), evalPouchY(u) + L.pouchThick + 0.004 * S]);
  }
  for (let i = linerSeg; i >= 0; i--) {
    const u = -0.78 + (1.56 * i) / linerSeg;
    linerPts.push([u * (halfSpanX - L.pouchThick - 0.012 * S), evalPouchY(u) + L.pouchThick + 0.018 * S]);
  }
  const linerGeo = makeBeveledExtrude(linerPts, L.pouchD * 0.78, 0.006 * S, {
    axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1
  });
  const linerMesh = markNamedPart(makeMesh('sling_inner_pad', linerGeo, matLiner));
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // Front & rear lower leather retention lips curving along the belly
  const lipPts = [];
  for (let i = 0; i <= 8; i++) {
    const u = -0.58 + (1.16 * i) / 8;
    const x = u * (halfSpanX - L.pouchThick * 0.5);
    const y = evalPouchY(u) + L.pouchThick * 0.5;
    lipPts.push([x, y, 0]);
  }
  const lipGeo = makeTaperedTube(lipPts, 0.022 * S, 14, 8, { profile: 'd_trim', aspect: 1.35, normalHint: [0, 1, 0] });
  for (const sz of [-1, 1]) {
    const lip = makeMesh(`pouch_lip_${sz > 0 ? 'f' : 'b'}`, lipGeo, matLeather);
    lip.position.set(0, 0.018 * S, sz * (L.pouchD * 0.5 - 0.012 * S));
    animGroup.add(lip);
  }
  lipGeo.dispose();

  // 3. Belly Reinforcement Straps & Brass Studs
  for (const [sIdx, szOff] of [[1, -L.pouchD * 0.28], [2, 0], [3, L.pouchD * 0.28]]) {
    const strapCurve = [];
    for (let i = 0; i <= 12; i++) {
      const u = -0.96 + (1.92 * i) / 12;
      strapCurve.push([u * (halfSpanX + 0.007 * S), evalPouchY(u) - 0.007 * S, szOff]);
    }
    const strapGeo = makeTaperedTube(strapCurve, 0.024 * S, 16, 8, { profile: 'strap', aspect: 0.34, normalHint: [0, 1, 0] });
    const strap = makeMesh(`sling_belly_strap_${sIdx}`, strapGeo, sIdx === 2 ? matIron : matBrass);
    animGroup.add(strap);
    strapGeo.dispose();

    for (const uRiv of [-0.62, 0, 0.62]) {
      const riv = makeMesh(`strap_rivet_${sIdx}_${uRiv < 0 ? 'r' : uRiv > 0 ? 'l' : 'c'}`, rivetGeo, matBrass);
      riv.position.set(uRiv * (halfSpanX + 0.008 * S), evalPouchY(uRiv) - 0.014 * S, szOff);
      animGroup.add(riv);
    }
  }

  // 4. Forged Iron Side Clevis Clamps, D-Rings & Braided Suspension Ropes
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.058 * S, L.pouchD * 0.42, 0.010 * S, 2, 2.8));
  const dRingGeo = new THREE.TorusGeometry(L.rRing, 0.013 * S, 8, 18);
  const cleatGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.022 * S, 0.018 * S], [0.015 * S, 0.036 * S],
    [0.030 * S, 0.052 * S], [0.024 * S, 0.064 * S], [0, 0.066 * S]
  ], 12);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const clevis = markNamedPart(makeMesh(`shackle_clevis_${tag}`, clevisGeo, matIron));
    clevis.position.set(sx * (halfSpanX - 0.012 * S), earTopY - 0.012 * S, 0);
    animGroup.add(clevis);

    const dRing = markNamedPart(makeMesh(`shackle_ring_${tag}`, dRingGeo, matIron));
    dRing.rotation.y = Math.PI * 0.5;
    dRing.position.set(sx * (halfSpanX + 0.026 * S), earTopY + 0.018 * S, 0);
    animGroup.add(dRing);

    const cleat = makeMesh(`rope_cleat_${tag}`, cleatGeo, matBrass);
    cleat.position.set(sx * L.skidX, L.skidH - 0.008 * S, 0);
    animGroup.add(cleat);

    // Braided suspension ropes looping from D-ring down to front/rear stanchion bollards
    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const ropePts = [
        [sx * (halfSpanX + 0.028 * S), earTopY + 0.008 * S, sz * 0.018 * S],
        [sx * (halfSpanX + 0.058 * S), L.postTopY - 0.09 * S, sz * (L.postZ * 0.58)],
        [sx * (L.skidX + L.postW * 0.42), L.skidH + 0.058 * S, sz * (L.postZ * 0.88)],
        [sx * (L.skidX + 0.008 * S), L.skidH + 0.028 * S, sz * (L.postZ * 0.35)]
      ];
      const ropeGeo = makeTaperedTube(ropePts, L.rRope, 14, 8, { profile: 'round' });
      const rope = makeMesh(`sling_rope_${tag}_${zTag}`, ropeGeo, matRope);
      animGroup.add(rope);
      ropeGeo.dispose();
    }

    // Coiled spare rope donut resting flush on the side skid deck
    const coilGeo = new THREE.TorusGeometry(0.052 * S, 0.015 * S, 8, 16);
    const coil = makeMesh(`rope_coil_${tag}`, coilGeo, matRope);
    coil.rotation.x = Math.PI * 0.5;
    coil.position.set(sx * (L.skidX + 0.004 * S), L.skidH + 0.014 * S, 0);
    animGroup.add(coil);
    coilGeo.dispose();
  }
  clevisGeo.dispose(); dRingGeo.dispose(); cleatGeo.dispose();

  // Hero Asymmetric Detail: Left-side hanging brass counterweight plumb / tension tag
  makeStrutBetween('tension_chain_l', [-L.skidX - L.postW * 0.45, L.postTopY - 0.03 * S, L.postZ * 0.55], [-L.skidX - L.postW * 0.62, L.skidH + 0.095 * S, L.postZ * 0.55], [0.009 * S, 0.009 * S], matIron, { embed: 0.012 * S, parent: animGroup });
  const plumbGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0.018 * S], [0.028 * S, 0.048 * S], [0.020 * S, 0.072 * S], [0, 0.078 * S]
  ], 10);
  const plumbMesh = markNamedPart(makeMesh('tension_plumb_weight', plumbGeo, matBrass));
  plumbMesh.position.set(-L.skidX - L.postW * 0.62, L.skidH + 0.022 * S, L.postZ * 0.55);
  animGroup.add(plumbMesh);
  plumbGeo.dispose();

  // 5. Front Heraldic Siege Stencil Decal (Unobstructed Front Crossbeam)
  const matStencil = makeCanvasDecal('mat_siege_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A1D12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6C27A';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SIEGE IV', w * 0.5, h * 0.52, w - 40);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.18 });
  mountSurfaceDecal('sled_front_stencil', crossFront, matStencil, [0.24 * S, 0.062 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Optional Heavy Chiseled Siege Boulder & Incendiary Iron Cage (Structure Knob)
  if (hasLoadedBoulder) {
    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rBoulder, {
      wSeg: 12, hSeg: 9, amp: 0.11, freq: 2.8, scaleX: 1.06, scaleY: 0.94, scaleZ: 1.02, seed: 19
    })));
    const boulderMesh = markNamedPart(makeMesh('siege_boulder', boulderGeo, matStone));
    boulderMesh.position.set(0, L.boulderCenterY, 0);
    animGroup.add(boulderMesh);
    boulderGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(L.rBoulder * 0.98, 0.015 * S, 8, 20);
    const cageA = makeMesh('boulder_iron_band_1', cageRingGeo, matIron);
    cageA.position.set(0, L.boulderCenterY, 0);
    cageA.rotation.set(0.18, 0.35, 0);
    animGroup.add(cageA);

    const cageB = makeMesh('boulder_iron_band_2', cageRingGeo, matIron);
    cageB.position.set(0, L.boulderCenterY, 0);
    cageB.rotation.set(Math.PI * 0.5, 0.25, 0.32);
    animGroup.add(cageB);
    cageRingGeo.dispose();

    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    const emberOffsets = [
      [0, L.rBoulder * 0.88, L.rBoulder * 0.36],
      [-L.rBoulder * 0.62, L.rBoulder * 0.46, L.rBoulder * 0.62],
      [L.rBoulder * 0.58, L.rBoulder * 0.42, -L.rBoulder * 0.58]
    ];
    for (const [idx, [ex, ey, ez]] of emberOffsets.entries()) {
      const ember = makeMesh(`boulder_ember_core_${idx + 1}`, emberGeo, matEmber, false);
      ember.position.set(ex, L.boulderCenterY + ey, ez);
      ember.rotation.set(0.4 * idx, 0.8 * idx, 0.3 * idx);
      animGroup.add(ember);
    }
    emberGeo.dispose();
  }

  // 7. Articulated Hinged Retaining Harness (lid_pivot at upper-rear rim Z <= baseCenter.z)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  // Rear hinge barrel bridging onto the rear cradle rim
  const hingeBarrelGeo = makeLatheProfile([
    [0, -0.075 * S], [0.022 * S, -0.075 * S], [0.022 * S, 0.075 * S], [0, 0.075 * S]
  ], 10);
  const hingeBarrel = makeMesh('harness_hinge_barrel', hingeBarrelGeo, matIron);
  hingeBarrel.rotation.z = Math.PI * 0.5;
  lidOffset.add(hingeBarrel);
  hingeBarrelGeo.dispose();

  const archSpanZ = L.pouchD * 0.92;
  const archPts = [];
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    const zLoc = t * archSpanZ;
    const yLoc = Math.sin(t * Math.PI) * L.archRise;
    archPts.push([0, yLoc, zLoc]);
  }
  const archStrapGeo = makeTaperedTube(archPts, 0.044 * S, 18, 8, { profile: 'strap', aspect: 0.34, normalHint: [0, 1, 0] });
  const archStrap = markNamedPart(makeMesh('retaining_strap_arch', archStrapGeo, matLeather));
  lidOffset.add(archStrap);
  archStrapGeo.dispose();

  const archRibGeo = makeTaperedTube(archPts, 0.018 * S, 18, 8, { profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0] });
  const archRib = makeMesh('retaining_iron_rib', archRibGeo, matBrass);
  archRib.position.set(0, 0.014 * S, 0);
  lidOffset.add(archRib);
  archRibGeo.dispose();

  const claspTongueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.088 * S, 0.024 * S, 0.008 * S, 1, 2.8));
  const claspTongue = markNamedPart(makeMesh('retaining_clasp_tongue', claspTongueGeo, matBrass));
  claspTongue.position.set(0, -0.024 * S, archSpanZ + 0.006 * S);
  lidOffset.add(claspTongue);
  claspTongueGeo.dispose();

  // Front clasp keeper catch on the pouch front edge
  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.064 * S, 0.032 * S, 0.008 * S, 1, 2.8));
  const frontCatch = makeMesh('pouch_front_catch', catchGeo, matIron);
  frontCatch.position.set(0, L.hingeY - 0.032 * S, L.pouchD * 0.48);
  animGroup.add(frontCatch);
  catchGeo.dispose();

  // 8. Articulated Iron Release Latch (lever_pivot on front-right stanchion)
  const leverBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.072 * S, 0.072 * S, 0.008 * S, 1, 2.8));
  const leverBoss = makeMesh('release_lever_boss', leverBossGeo, matIron);
  leverBoss.position.set(L.leverX - 0.016 * S, L.leverY, L.leverZ);
  animGroup.add(leverBoss);
  leverBossGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX, L.leverY, L.leverZ], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 15] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [-openAmount * 0.78, 0, 0] });

  makeStrutBetween('release_lever_arm', [0, 0, 0], [0.018 * S, 0.145 * S, 0.048 * S], [0.013 * S, 0.011 * S], matIron, { embed: 0.012 * S, parent: leverOffset });

  const gripGeo = makeLatheProfile([
    [0, -0.028 * S], [0.018 * S, -0.026 * S], [0.022 * S, 0], [0.018 * S, 0.026 * S], [0, 0.028 * S]
  ], 10);
  const leverGrip = markNamedPart(makeMesh('release_lever_grip', gripGeo, matLeather));
  leverGrip.rotation.z = Math.PI * 0.5;
  leverGrip.position.set(0.022 * S, 0.152 * S, 0.052 * S);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  const pinGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const pinGem = markNamedPart(makeMesh('release_pin_gem', pinGemGeo, matEmber, false));
  pinGem.position.set(0.054 * S, 0.152 * S, 0.052 * S);
  leverOffset.add(pinGem);
  pinGemGeo.dispose();

  rivetGeo.dispose();

  // 9. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.pouchFloorY + L.pouchThick + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['projectile', 'pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.archRise + 0.024 * S, archSpanZ * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.skidX, L.skidH + 0.068 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_siege_sling_cradle',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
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