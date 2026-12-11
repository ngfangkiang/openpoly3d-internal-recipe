// Asset: carved_wolf_totem | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Sculpted tribal carved wolf totem with stone cairn plinth, side wing reliefs, bone charms & glowing spirit runes.

export const meta = {
  id: 'carved_wolf_totem',
  name: 'Carved Wolf Totem',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_shrine', 'ward_totem', 'customizable_colorway'],
  sceneTags: ['totem', 'wolf', 'carved', 'wood', 'tribal', 'shrine', 'rune', 'gameplay_trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown perch atop the carved wolf head for spirit orbs, birds, or status VFX',
    slot_1: 'Front stone offering ledge for tribute pickups, candles, or potion vessels',
    slot_2: 'Wolf spirit rune emitter at the snout/brow for ward activation VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_spirit',
      options: ['cedar_spirit', 'frost_birch', 'charred_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    totemHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.35,
      min: 1.80,
      max: 3.00,
      step: 0.10
    },
    hasSideWings: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasOfferingCairn: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cedar Spirit Totem',
      values: { colorway: 'cedar_spirit', accentColor: '', totemHeight: 2.35, hasSideWings: true, hasOfferingCairn: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Trail Marker Post',
      values: { colorway: 'frost_birch', accentColor: '', totemHeight: 1.80, hasSideWings: false, hasOfferingCairn: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Elder Alpha Monolith',
      values: { colorway: 'charred_obsidian', accentColor: '#FF9E2C', totemHeight: 3.00, hasSideWings: true, hasOfferingCairn: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Moon Ward',
      values: { colorway: 'frost_birch', accentColor: '#00E5FF', totemHeight: 2.45, hasSideWings: true, hasOfferingCairn: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wingless Cairn Shrine',
      values: { colorway: 'charred_obsidian', accentColor: '#FF3B6B', totemHeight: 2.20, hasSideWings: false, hasOfferingCairn: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'carved_bear_totem',
    'stone_rune_brazier',
    'tribal_bone_chime',
    'spirit_wolf_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeCreatureHeadLoft,
    wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_spirit', 'frost_birch', 'charred_obsidian'], 'cedar_spirit');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const totemHeight = clamp(options.totemHeight, 1.80, 3.00, 2.35);
  const hasSideWings = options.hasSideWings !== undefined ? Boolean(options.hasSideWings) : true;
  const hasOfferingCairn = options.hasOfferingCairn !== undefined ? Boolean(options.hasOfferingCairn) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, totemHeight, hasSideWings, hasOfferingCairn, nightMode, scale: scaleVal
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
    cedar_spirit:     { wood: '#8E5A36', woodDark: '#57351E', woodTrim: '#C58E5A', stone: '#6E7682', leather: '#5E3822', bone: '#EAE0CC', iron: '#3A414A', rune: '#00E5FF', decalBg: '#4A2B16' },
    frost_birch:      { wood: '#A59B8E', woodDark: '#635C54', woodTrim: '#D6CEC2', stone: '#7C8794', leather: '#4D3B32', bone: '#F3EFE6', iron: '#4B5563', rune: '#38BDF8', decalBg: '#4A4642' },
    charred_obsidian: { wood: '#463C38', woodDark: '#2A2321', woodTrim: '#8A6951', stone: '#535963', leather: '#3D261A', bone: '#DDD2BC', iron: '#2D323A', rune: '#FF9E2C', decalBg: '#261F1D' }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_spirit;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const totalH = totemHeight * S;
  const plinthH = 0.28 * S;
  const rPlinth = 0.44 * S;
  const shaftBotY = plinthH - 0.05 * S;
  const headH = 0.50 * S;
  const earH = 0.24 * S;
  const headCenterY = totalH - earH - headH * 0.42;
  const shaftTopY = headCenterY - headH * 0.28;
  const shaftH = Math.max(0.75 * S, shaftTopY - shaftBotY);
  const rShaftBot = 0.23 * S;
  const rShaftMid = 0.195 * S;
  const rShaftTop = 0.215 * S;
  const wingMountY = shaftBotY + shaftH * 0.68;
  const offeringY = plinthH + 0.055 * S;
  const offeringZ = rPlinth * 0.68;
  const crownTopY = headCenterY + headH * 0.56 + earH * 0.72;
  const headFrontZ = 0.44 * S;

  const L = strictLayout({
    S, totalH, plinthH, rPlinth, shaftBotY, shaftTopY, shaftH,
    rShaftBot, rShaftMid, rShaftTop, headH, earH, headCenterY,
    wingMountY, offeringY, offeringZ, crownTopY, headFrontZ,
    hasSideWings: hasSideWings ? 1 : 0,
    hasOfferingCairn: hasOfferingCairn ? 1 : 0
  });

  const matStone = makeMat('mat_totem_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matWoodMain = makeMat('mat_totem_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'bark', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_totem_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodTrim = makeMat('mat_totem_wood_trim', 'secondary_trim', {
    color: pal.woodTrim, roughness: 0.64, metalness: 0.04, microKind: 'wood'
  });
  const matLeather = makeMat('mat_totem_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.70, metalness: 0.03, microKind: 'leather'
  });
  const matBone = makeMat('mat_totem_bone', 'organic_skin', {
    color: pal.bone, roughness: 0.46, metalness: 0.04, microKind: 'horn_bone'
  });
  const matIron = makeMat('mat_totem_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matRuneGlow = makeMat('mat_totem_rune_glow', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.18,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.24,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matRuneDecal = makeCanvasDecal('mat_totem_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.06);
    ctx2d.lineTo(w * 0.90, h * 0.34);
    ctx2d.lineTo(w * 0.76, h * 0.92);
    ctx2d.lineTo(w * 0.5, h * 0.98);
    ctx2d.lineTo(w * 0.24, h * 0.92);
    ctx2d.lineTo(w * 0.10, h * 0.34);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.strokeStyle = pal.woodTrim;
    ctx2d.lineWidth = 8;
    ctx2d.stroke();

    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.68, h * 0.42);
    ctx2d.lineTo(w * 0.5, h * 0.82);
    ctx2d.lineTo(w * 0.32, h * 0.42);
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.24, h * 0.52);
    ctx2d.lineTo(w * 0.76, h * 0.52);
    ctx2d.moveTo(w * 0.34, h * 0.68);
    ctx2d.lineTo(w * 0.66, h * 0.68);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.bone;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FANG', w * 0.5, h * 0.44, w * 0.52);
  }, {
    width: 256, height: 256, roughness: 0.42, metalness: 0.12,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.08,
    nightEmissive: runeHex, nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_spirit;
    const rCol = rHex(applied.accentColor, p.rune);
    if (matByName.mat_totem_stone) matByName.mat_totem_stone.color.set(p.stone);
    if (matByName.mat_totem_wood) matByName.mat_totem_wood.color.set(p.wood);
    if (matByName.mat_totem_wood_dark) matByName.mat_totem_wood_dark.color.set(p.woodDark);
    if (matByName.mat_totem_wood_trim) matByName.mat_totem_wood_trim.color.set(p.woodTrim);
    if (matByName.mat_totem_leather) matByName.mat_totem_leather.color.set(p.leather);
    if (matByName.mat_totem_bone) matByName.mat_totem_bone.color.set(p.bone);
    if (matByName.mat_totem_iron) matByName.mat_totem_iron.color.set(p.iron);
    if (matByName.mat_totem_rune_glow) {
      matByName.mat_totem_rune_glow.color.set(rCol);
      setDayEmissive(matByName.mat_totem_rune_glow, rCol, 0.24);
      setNightEmissive(matByName.mat_totem_rune_glow, rCol, 1.55);
    }
    if (matByName.mat_totem_rune_decal) {
      setDayEmissive(matByName.mat_totem_rune_decal, rCol, 0.08);
      setNightEmissive(matByName.mat_totem_rune_decal, rCol, 0.55);
    }
  });

  // ---- Tier 0: Faceted Stone Cairn Plinth ----
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth * 1.06, 0],
    [L.rPlinth * 1.02, L.plinthH * 0.42],
    [L.rPlinth * 0.88, L.plinthH * 0.52],
    [L.rPlinth * 0.84, L.plinthH * 0.92],
    [L.rPlinth * 0.74, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('totem_stone_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const cairnAngles = [0.52, 1.55, 2.55, -2.50, -1.50, -0.58];
  const stoneRocks = [];
  for (let i = 0; i < cairnAngles.length; i++) {
    const ang = cairnAngles[i];
    const rRock = (0.095 + (i % 3) * 0.022) * S;
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rRock, {
      wSeg: 7, hSeg: 5, amp: 0.18, freq: 2.4, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.08, seed: 13 + i * 7
    })));
    const rock = makeMesh(`cairn_stone_${i + 1}`, rockGeo, matStone);
    const dist = L.rPlinth * (0.94 + (i % 2) * 0.08);
    rock.position.set(Math.sin(ang) * dist, rRock * 0.54, Math.cos(ang) * dist);
    rock.rotation.set((rand() - 0.5) * 0.14, ang + (rand() - 0.5) * 0.4, (rand() - 0.5) * 0.14);
    animGroup.add(rock);
    stoneRocks.push(rock);
    rockGeo.dispose();
  }

  if (hasOfferingCairn) {
    const bowlH = 0.095 * S;
    const rBowl = 0.125 * S;
    const bowlGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0],
      [rBowl * 0.66, 0],
      [rBowl * 0.92, bowlH * 0.52],
      [rBowl, bowlH],
      [rBowl * 0.78, bowlH],
      [rBowl * 0.62, bowlH * 0.36],
      [0, bowlH * 0.32]
    ], 10)));
    const bowlMesh = markNamedPart(makeMesh('offering_stone_bowl', bowlGeo, matStone));
    bowlMesh.position.set(0, L.plinthH * 0.44, L.offeringZ);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    const rimGeo = new THREE.TorusGeometry(rBowl * 0.94, 0.011 * S, 6, 12);
    const rimMesh = makeMesh('offering_bowl_rim', rimGeo, matIron);
    rimMesh.rotation.x = Math.PI / 2;
    rimMesh.position.set(0, L.plinthH * 0.44 + bowlH * 0.88, L.offeringZ);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    const emberOffsets = [[0, 0.048, 0], [-0.032, 0.036, 0.018], [0.030, 0.038, -0.015]];
    for (let e = 0; e < emberOffsets.length; e++) {
      const [ex, ey, ez] = emberOffsets[e];
      const ember = makeMesh(`offering_ember_${e + 1}`, emberGeo, matRuneGlow, false);
      ember.position.set(ex * S, L.plinthH * 0.44 + ey * S, L.offeringZ + ez * S);
      ember.rotation.set(0.4 * e, 0.9 * e, 0.3 * e);
      ember.scale.set(1.0, 1.35 - e * 0.15, 1.0);
      animGroup.add(ember);
    }
    emberGeo.dispose();
  }

  // ---- Tier 1: Carved Timber Totem Shaft ----
  const shaftPairs = [
    [0, 0],
    [L.rShaftBot * 1.16, 0],
    [L.rShaftBot * 1.08, L.shaftH * 0.12],
    [L.rShaftBot * 0.96, L.shaftH * 0.24],
    [L.rShaftMid * 0.95, L.shaftH * 0.46],
    [L.rShaftMid * 1.04, L.shaftH * 0.68],
    [L.rShaftTop * 1.08, L.shaftH * 0.88],
    [L.rShaftTop * 0.94, L.shaftH],
    [0, L.shaftH]
  ];
  const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile(shaftPairs, 12));
  const shaftMesh = markNamedPart(makeMesh('totem_carved_shaft', shaftGeo, matWoodMain));
  shaftMesh.position.set(0, L.shaftBotY, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const evalShaftRadius = (yWorld) => {
    const t = clamp((yWorld - L.shaftBotY) / L.shaftH, 0, 1, 0.5);
    return L.rShaftBot * (1 - t) + L.rShaftTop * t - Math.sin(t * Math.PI) * 0.022 * S;
  };

  // Iron binding hoops + rivets
  const hoopFracs = [0.16, 0.54, 0.86];
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (let hi = 0; hi < hoopFracs.length; hi++) {
    const yHoop = L.shaftBotY + L.shaftH * hoopFracs[hi];
    const rHoop = evalShaftRadius(yHoop) + 0.016 * S;
    const hBand = 0.052 * S;
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rHoop - 0.018 * S, -hBand * 0.5],
      [rHoop, -hBand * 0.42],
      [rHoop + 0.006 * S, 0],
      [rHoop, hBand * 0.42],
      [rHoop - 0.018 * S, hBand * 0.5],
      [rHoop - 0.018 * S, -hBand * 0.5]
    ], 12));
    const hoopMesh = makeMesh(`totem_iron_hoop_${hi + 1}`, hoopGeo, matIron);
    hoopMesh.position.set(0, yHoop, 0);
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    for (let ri = 0; ri < 8; ri++) {
      const a = (ri / 8) * Math.PI * 2 + Math.PI / 8;
      const riv = makeMesh(`totem_hoop_rivet_${hi + 1}_${ri + 1}`, rivetGeo, matIron);
      riv.position.set(Math.sin(a) * (rHoop + 0.006 * S), yHoop, Math.cos(a) * (rHoop + 0.006 * S));
      animGroup.add(riv);
    }
  }
  rivetGeo.dispose();

  // Diagonal leather lashing wrap around lower-mid shaft
  const wrapGeo = wrapRibbonOnSurface(
    (y) => evalShaftRadius(y) + 0.010 * S,
    L.shaftBotY + L.shaftH * 0.22,
    L.shaftBotY + L.shaftH * 0.48,
    { turns: 2.5, samples: 40, thickness: 0.012 * S, width: 0.024 * S, embed: 0.004 * S, profile: 'strap' }
  );
  const wrapMesh = markNamedPart(makeMesh('totem_leather_wrap', wrapGeo, matLeather));
  animGroup.add(wrapMesh);
  wrapGeo.dispose();

  // Front carved tribal shield plaque + rune decal + glowing rune gem
  const plaqueY = L.shaftBotY + L.shaftH * 0.36;
  const plaqueZ = evalShaftRadius(plaqueY) + 0.016 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0.17 * S],
    [0.135 * S, 0.08 * S],
    [0.105 * S, -0.13 * S],
    [0, -0.19 * S],
    [-0.105 * S, -0.13 * S],
    [-0.135 * S, 0.08 * S]
  ], 0.042 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));
  const plaqueMesh = markNamedPart(makeMesh('totem_front_plaque', plaqueGeo, matWoodDark));
  plaqueMesh.position.set(0, plaqueY, plaqueZ);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  mountSurfaceDecal('totem_front_rune_decal', plaqueMesh, matRuneDecal, [0.21 * S, 0.27 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const shaftGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const shaftGem = markNamedPart(makeMesh('totem_chest_rune_gem', shaftGemGeo, matRuneGlow, false));
  shaftGem.position.set(0, plaqueY + 0.065 * S, plaqueZ + 0.028 * S);
  shaftGem.scale.set(0.75, 1.45, 0.55);
  animGroup.add(shaftGem);
  shaftGemGeo.dispose();

  // Front carved wolf forepaws clasping the upper-mid shaft
  const pawY = L.shaftBotY + L.shaftH * 0.68;
  const pawBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.145 * S, 0.085 * S, 0.022 * S, 2, 2.35, 0.92));
  const clawGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    [[0, 0.025 * S, 0], [0, -0.025 * S, 0.032 * S], [0, -0.068 * S, 0.016 * S]],
    [0.018 * S, 0.013 * S, 0.004 * S], 8, 6
  ));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const paw = markNamedPart(makeMesh(`totem_carved_paw_${tag}`, pawBaseGeo, matWoodTrim));
    paw.position.set(sx * 0.125 * S, pawY, evalShaftRadius(pawY) - 0.012 * S);
    paw.rotation.set(0.12, sx * 0.36, -sx * 0.14);
    animGroup.add(paw);

    for (let ci = -1; ci <= 1; ci++) {
      const claw = makeMesh(`totem_paw_claw_${tag}_${ci + 2}`, clawGeo, matBone);
      claw.position.set(sx * (0.125 + ci * 0.026) * S, pawY - 0.048 * S, evalShaftRadius(pawY) + 0.024 * S);
      claw.rotation.set(0.15, sx * 0.25, 0);
      animGroup.add(claw);
    }
  }
  pawBaseGeo.dispose();
  clawGeo.dispose();

  // Back-3/4 sculpted dorsal spine chevrons + rear iron tether ring
  const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0.095 * S],
    [0.065 * S, -0.055 * S],
    [0, -0.095 * S],
    [-0.065 * S, -0.055 * S]
  ], 0.055 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  for (let si = 0; si < 4; si++) {
    const ySp = L.shaftBotY + L.shaftH * (0.24 + si * 0.18);
    const sp = makeMesh(`totem_back_spine_${si + 1}`, spineGeo, si % 2 === 0 ? matWoodTrim : matWoodDark);
    sp.position.set(0, ySp, -(evalShaftRadius(ySp) + 0.006 * S));
    sp.rotation.x = -0.14;
    animGroup.add(sp);
  }
  spineGeo.dispose();

  const backRingY = L.shaftBotY + L.shaftH * 0.54;
  const backRing = makeMesh('totem_back_tether_ring', new THREE.TorusGeometry(0.058 * S, 0.013 * S, 8, 14), matIron);
  backRing.position.set(0, backRingY - 0.036 * S, -(evalShaftRadius(backRingY) + 0.026 * S));
  backRing.rotation.x = 0.22;
  animGroup.add(backRing);

  // ---- Tier 2: Sculpted Carved Wolf Head Crown ----
  const headGroup = new THREE.Group();
  headGroup.name = 'wolf_head_cluster';
  headGroup.position.set(0, L.headCenterY, 0.04 * S);
  headGroup.rotation.x = -0.08;
  animGroup.add(headGroup);

  const wolfHeadGeo = bakeConvexEdgeHighlight(makeCreatureHeadLoft({
    headProfile: 'canine_fox',
    headLen: 0.52 * S,
    craniumW: 0.34 * S,
    craniumH: 0.32 * S,
    snoutW: 0.17 * S,
    snoutH: 0.155 * S,
    snoutDrop: 0.045 * S,
    browRidge: 0.038 * S,
    orbitIndent: 0.024 * S,
    cheekboneFlare: 0.055 * S,
    tubularSeg: 14,
    radialSeg: 12
  }));
  const wolfHeadMesh = markNamedPart(makeMesh('wolf_carved_cranium', wolfHeadGeo, matWoodMain));
  wolfHeadMesh.position.set(0, 0, -0.04 * S);
  headGroup.add(wolfHeadMesh);
  wolfHeadGeo.dispose();

  // Chiseled snout bridge & dark carved nose tip
  const snoutBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.085 * S, 0.24 * S, 0.018 * S, 2, 2.4, 0.84));
  const snoutBridge = makeMesh('wolf_snout_bridge', snoutBridgeGeo, matWoodDark);
  snoutBridge.position.set(0, 0.012 * S, 0.22 * S);
  snoutBridge.rotation.x = 0.14;
  headGroup.add(snoutBridge);
  snoutBridgeGeo.dispose();

  const noseGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.056 * S, {
    wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.2, scaleX: 1.25, scaleY: 0.82, scaleZ: 0.92, seed: 31
  })));
  const noseMesh = markNamedPart(makeMesh('wolf_carved_nose', noseGeo, matIron));
  noseMesh.position.set(0, -0.018 * S, 0.385 * S);
  headGroup.add(noseMesh);
  noseGeo.dispose();

  // Carved lower jaw + chin ruff + 4 bone fangs
  const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.075 * S, 0.26 * S, 0.018 * S, 2, 2.4, 0.88));
  const jawMesh = markNamedPart(makeMesh('wolf_lower_jaw', jawGeo, matWoodDark));
  jawMesh.position.set(0, -0.125 * S, 0.165 * S);
  jawMesh.rotation.x = 0.22;
  headGroup.add(jawMesh);
  jawGeo.dispose();

  const chinRuffGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0.04 * S],
    [0.095 * S, 0.01 * S],
    [0.055 * S, -0.105 * S],
    [0, -0.145 * S],
    [-0.055 * S, -0.105 * S],
    [-0.095 * S, 0.01 * S]
  ], 0.055 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const chinRuff = makeMesh('wolf_chin_ruff', chinRuffGeo, matWoodTrim);
  chinRuff.position.set(0, -0.165 * S, 0.12 * S);
  chinRuff.rotation.x = -0.18;
  headGroup.add(chinRuff);
  chinRuffGeo.dispose();

  const fangGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    [[0, 0.012 * S, 0], [0, -0.032 * S, 0.008 * S], [0, -0.064 * S, 0.002 * S]],
    [0.014 * S, 0.009 * S, 0.003 * S], 6, 6
  ));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const upperFang = makeMesh(`wolf_fang_upper_${tag}`, fangGeo, matBone);
    upperFang.position.set(sx * 0.056 * S, -0.055 * S, 0.285 * S);
    headGroup.add(upperFang);

    const lowerFang = makeMesh(`wolf_fang_lower_${tag}`, fangGeo, matBone);
    lowerFang.position.set(sx * 0.044 * S, -0.115 * S, 0.255 * S);
    lowerFang.rotation.x = Math.PI;
    lowerFang.scale.set(0.82, 0.78, 0.82);
    headGroup.add(lowerFang);
  }
  fangGeo.dispose();

  // Fierce carved brow arches + recessed glowing spirit eyes
  const eyeSocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.044 * S, 0.045 * S, 0.012 * S, 1, 2.5));
  const eyeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const browPts = [
      [sx * 0.032 * S, 0.075 * S, 0.165 * S],
      [sx * 0.112 * S, 0.112 * S, 0.145 * S],
      [sx * 0.175 * S, 0.092 * S, 0.085 * S]
    ];
    const browGeo = bakeConvexEdgeHighlight(makeTaperedTube(browPts, [0.024 * S, 0.030 * S, 0.018 * S], 8, 6));
    const browMesh = makeMesh(`wolf_brow_ridge_${tag}`, browGeo, matWoodDark);
    headGroup.add(browMesh);
    browGeo.dispose();

    const socket = makeMesh(`wolf_eye_socket_${tag}`, eyeSocketGeo, matWoodDark);
    socket.position.set(sx * 0.105 * S, 0.048 * S, 0.155 * S);
    socket.rotation.set(0.05, sx * 0.42, -sx * 0.22);
    headGroup.add(socket);

    const eyeGem = markNamedPart(makeMesh(`wolf_spirit_eye_${tag}`, eyeGemGeo, matRuneGlow, false));
    eyeGem.position.set(sx * 0.108 * S, 0.048 * S, 0.174 * S);
    eyeGem.rotation.set(0, sx * 0.42, -sx * 0.22);
    eyeGem.scale.set(1.25, 0.68, 0.65);
    headGroup.add(eyeGem);
  }
  eyeSocketGeo.dispose();
  eyeGemGeo.dispose();

  // Forehead spirit rune diamond & carved crown medallion
  const browMedGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0.078 * S], [0.052 * S, 0], [0, -0.078 * S], [-0.052 * S, 0]
  ], 0.026 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const browMed = makeMesh('wolf_forehead_medallion', browMedGeo, matWoodTrim);
  browMed.position.set(0, 0.125 * S, 0.152 * S);
  browMed.rotation.x = -0.34;
  headGroup.add(browMed);
  browMedGeo.dispose();

  const browGem = markNamedPart(makeMesh('wolf_forehead_rune_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0))), matRuneGlow, false));
  browGem.position.set(0, 0.128 * S, 0.168 * S);
  browGem.rotation.x = -0.34;
  browGem.scale.set(0.72, 1.35, 0.55);
  headGroup.add(browGem);

  // Swept wooden cheek fur tufts & back-of-head carved mane
  const cheekTuftGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0.095 * S],
    [0.145 * S, 0.035 * S],
    [0.185 * S, -0.045 * S],
    [0.095 * S, -0.105 * S],
    [0, -0.085 * S]
  ], 0.052 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`wolf_cheek_ruff_${tag}`, cheekTuftGeo, matWoodTrim));
    cheek.position.set(sx * 0.135 * S, -0.035 * S, 0.01 * S);
    cheek.rotation.set(0.08, sx > 0 ? -0.32 : Math.PI + 0.32, -sx * 0.12);
    headGroup.add(cheek);
  }
  cheekTuftGeo.dispose();

  const manePlumeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0.18 * S],
    [0.155 * S, 0.06 * S],
    [0.185 * S, -0.12 * S],
    [0, -0.22 * S],
    [-0.185 * S, -0.12 * S],
    [-0.155 * S, 0.06 * S]
  ], 0.075 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1 }));
  const manePlume = markNamedPart(makeMesh('wolf_back_mane_crest', manePlumeGeo, matWoodDark));
  manePlume.position.set(0, -0.02 * S, -0.165 * S);
  manePlume.rotation.x = 0.16;
  headGroup.add(manePlume);
  manePlumeGeo.dispose();

  // Tall pointed carved wolf ears
  const earOuterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.068 * S, 0],
    [0.068 * S, 0],
    [0.042 * S, L.earH * 0.68],
    [0, L.earH],
    [-0.048 * S, L.earH * 0.62]
  ], 0.052 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }));
  const earInnerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.036 * S, 0.02 * S],
    [0.036 * S, 0.02 * S],
    [0, L.earH * 0.72]
  ], 0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const earOuter = markNamedPart(makeMesh(`wolf_ear_${tag}`, earOuterGeo, matWoodMain));
    earOuter.position.set(sx * 0.115 * S, 0.125 * S, -0.025 * S);
    earOuter.rotation.set(0.14, sx * 0.24, -sx * 0.20);
    headGroup.add(earOuter);

    const earInner = makeMesh(`wolf_ear_inner_${tag}`, earInnerGeo, matWoodDark);
    earInner.position.set(sx * 0.118 * S, 0.128 * S, -0.002 * S);
    earInner.rotation.set(0.14, sx * 0.24, -sx * 0.20);
    headGroup.add(earInner);
  }
  earOuterGeo.dispose();
  earInnerGeo.dispose();

  // Hero asymmetry: braided leather crown cord & hanging bone fang amulet on the right ear base
  const cordPts = [
    [0.14 * S, 0.15 * S, 0.02 * S],
    [0.0, 0.185 * S, 0.07 * S],
    [-0.145 * S, 0.145 * S, 0.02 * S],
    [-0.215 * S, 0.02 * S, 0.05 * S],
    [-0.225 * S, -0.10 * S, 0.06 * S]
  ];
  const crownCordGeo = makeTaperedTube(cordPts, [0.012 * S, 0.014 * S, 0.014 * S, 0.011 * S, 0.009 * S], 14, 6);
  const crownCord = makeMesh('wolf_asymmetric_crown_cord', crownCordGeo, matLeather);
  headGroup.add(crownCord);
  crownCordGeo.dispose();

  const amuletGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    [[0, 0.02 * S, 0], [0.012 * S, -0.045 * S, 0.01 * S], [0.004 * S, -0.105 * S, 0.005 * S]],
    [0.018 * S, 0.013 * S, 0.004 * S], 8, 6
  ));
  const amuletMesh = makeMesh('wolf_bone_amulet', amuletGeo, matBone);
  amuletMesh.position.set(-0.225 * S, -0.10 * S, 0.06 * S);
  headGroup.add(amuletMesh);
  amuletGeo.dispose();

  // ---- Tier 3: Carved Tribal Side Wings & Hanging Bone/Feather Talismans ----
  if (hasSideWings) {
    const wingPrimaryGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, 0.125 * S],
      [0.44 * S, 0.195 * S],
      [0.54 * S, 0.095 * S],
      [0.41 * S, -0.045 * S],
      [0.24 * S, -0.115 * S],
      [0, -0.095 * S]
    ], 0.048 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));

    const wingAccentGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0.06 * S, 0.085 * S],
      [0.39 * S, 0.135 * S],
      [0.44 * S, 0.055 * S],
      [0.26 * S, -0.045 * S],
      [0.06 * S, -0.045 * S]
    ], 0.064 * S, 0.009 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.19 * S, 0.092 * S, 0.014 * S, 1, 2.8));
    const charmFeatherGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, 0.01 * S],
      [0.032 * S, -0.045 * S],
      [0.022 * S, -0.145 * S],
      [0, -0.195 * S],
      [-0.022 * S, -0.145 * S],
      [-0.032 * S, -0.045 * S]
    ], 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
    const beadGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const rHost = evalShaftRadius(L.wingMountY);

      const bracket = makeMesh(`totem_wing_bracket_${tag}`, bracketGeo, matIron);
      bracket.position.set(sx * (rHost + 0.012 * S), L.wingMountY, -0.01 * S);
      animGroup.add(bracket);

      const wingMain = markNamedPart(makeMesh(`totem_carved_wing_${tag}`, wingPrimaryGeo, matWoodMain));
      wingMain.position.set(sx * (rHost - 0.018 * S), L.wingMountY, -0.01 * S);
      wingMain.rotation.set(0.06, sx > 0 ? -0.18 : Math.PI + 0.18, sx * 0.04);
      animGroup.add(wingMain);

      const wingTrim = makeMesh(`totem_wing_relief_${tag}`, wingAccentGeo, matWoodTrim);
      wingTrim.position.set(sx * (rHost - 0.015 * S), L.wingMountY, -0.01 * S);
      wingTrim.rotation.set(0.06, sx > 0 ? -0.18 : Math.PI + 0.18, sx * 0.04);
      animGroup.add(wingTrim);

      // Hanging bone bead & carved feather talismans under each wing
      const charmXs = [0.22, 0.36];
      for (let ci = 0; ci < charmXs.length; ci++) {
        const cx = sx * (rHost + charmXs[ci] * S);
        const cz = -0.01 * S - charmXs[ci] * S * 0.16;
        const yTop = L.wingMountY - 0.06 * S + ci * 0.03 * S;
        const yBot = yTop - (0.14 + ci * 0.05) * S;

        makeStrutBetween(
          `totem_charm_cord_${tag}_${ci + 1}`,
          [cx, yTop, cz],
          [cx, yBot, cz],
          0.006 * S,
          matLeather,
          { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
        );

        const bead = makeMesh(`totem_charm_bead_${tag}_${ci + 1}`, beadGeo, matBone);
        bead.position.set(cx, (yTop + yBot) * 0.5, cz);
        animGroup.add(bead);

        const feather = makeMesh(`totem_charm_feather_${tag}_${ci + 1}`, charmFeatherGeo, ci === 0 ? matWoodTrim : matBone);
        feather.position.set(cx, yBot, cz);
        feather.rotation.set((rand() - 0.5) * 0.12, sx * 0.25 + (rand() - 0.5) * 0.3, (rand() - 0.5) * 0.10);
        animGroup.add(feather);
      }
    }

    // Asymmetric spirit ring talisman under the left wing
    const spiritRingX = evalShaftRadius(L.wingMountY) + 0.45 * S;
    const spiritRingY = L.wingMountY - 0.04 * S;
    const spiritRingZ = -0.085 * S;
    makeStrutBetween(
      'totem_spirit_ring_cord',
      [spiritRingX, spiritRingY + 0.08 * S, spiritRingZ],
      [spiritRingX, spiritRingY - 0.01 * S, spiritRingZ],
      0.007 * S,
      matLeather,
      { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
    );
    const spiritRing = makeMesh('totem_spirit_ring', new THREE.TorusGeometry(0.055 * S, 0.010 * S, 8, 14), matIron);
    spiritRing.position.set(spiritRingX, spiritRingY - 0.058 * S, spiritRingZ);
    spiritRing.rotation.y = -0.24;
    animGroup.add(spiritRing);

    const spiritRingGem = makeMesh('totem_spirit_ring_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0))), matRuneGlow, false);
    spiritRingGem.position.set(spiritRingX, spiritRingY - 0.058 * S, spiritRingZ);
    animGroup.add(spiritRingGem);

    wingPrimaryGeo.dispose();
    wingAccentGeo.dispose();
    bracketGeo.dispose();
    charmFeatherGeo.dispose();
    beadGeo.dispose();
  }

  // ---- Sockets & Analytical Colliders ----
  addSocket('top_stack', animGroup, [0, L.crownTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.offeringY, L.offeringZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [0, L.headCenterY + 0.04 * S, L.headFrontZ], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_breath']
  });

  addAutoCollider([plinthMesh, ...stoneRocks], {
    name: 'col_totem_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([shaftMesh, headGroup], {
    name: 'col_totem_body',
    type: 'capsule',
    axis: 'y',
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