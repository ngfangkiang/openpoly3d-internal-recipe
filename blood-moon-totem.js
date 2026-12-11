// Asset: blood_moon_totem | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'blood_moon_totem',
  name: 'Blood Moon Totem',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'ritual_shrine', 'night_light_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'totem', 'blood_moon', 'shrine', 'arcane', 'ritual', 'monolith'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_origin: 'Center of the levitating Blood Moon orb for arcane aura or eclipse VFX',
    offering_slot: 'Front altar ledge on the plinth for ritual offerings or relic pickups',
    top_stack: 'Crown apex above the lunar rings for floating status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_obsidian',
      options: ['crimson_obsidian', 'bone_eclipse', 'void_amethyst']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    totemHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.30,
      min: 1.90,
      max: 2.80,
      step: 0.10
    },
    hasTotemWings: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRitualBraziers: {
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
      label: 'Crimson Obsidian Totem',
      values: { colorway: 'crimson_obsidian', accentColor: '', totemHeight: 2.30, hasTotemWings: true, hasRitualBraziers: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Weathered Wayshrine',
      values: { colorway: 'bone_eclipse', accentColor: '', totemHeight: 1.90, hasTotemWings: false, hasRitualBraziers: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Eclipse Monolith',
      values: { colorway: 'crimson_obsidian', accentColor: '#FF2A55', totemHeight: 2.80, hasTotemWings: true, hasRitualBraziers: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Blood Moon Awakening',
      values: { colorway: 'void_amethyst', accentColor: '#FF3B6B', totemHeight: 2.40, hasTotemWings: true, hasRitualBraziers: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wingless Ritual Obelisk',
      values: { colorway: 'bone_eclipse', accentColor: '#FF9E2C', totemHeight: 2.50, hasTotemWings: false, hasRitualBraziers: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'obsidian_ritual_altar',
    'crimson_lantern_brazier',
    'carved_rune_waystone',
    'lunar_relic_chalice'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_obsidian', 'bone_eclipse', 'void_amethyst'], 'crimson_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const totemHeight = clamp(options.totemHeight, 1.90, 2.80, 2.30);
  const hasTotemWings = options.hasTotemWings !== undefined ? Boolean(options.hasTotemWings) : true;
  const hasRitualBraziers = options.hasRitualBraziers !== undefined ? Boolean(options.hasRitualBraziers) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, totemHeight, hasTotemWings, hasRitualBraziers, nightMode, scale: scaleVal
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
    crimson_obsidian: {
      stone: '#3D424D',
      trim: '#58606E',
      bronze: '#C89448',
      iron: '#303640',
      cloth: '#8F2638',
      glow: '#E62E4D'
    },
    bone_eclipse: {
      stone: '#C6BDA6',
      trim: '#8A7E6A',
      bronze: '#D4A24C',
      iron: '#363A42',
      cloth: '#732432',
      glow: '#FF4D2E'
    },
    void_amethyst: {
      stone: '#383B52',
      trim: '#545878',
      bronze: '#A6B2C4',
      iron: '#262938',
      cloth: '#5E2D73',
      glow: '#D93BFF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_obsidian;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = totemHeight * S;
  const plinthH = 0.28 * S;
  const rPlinth = 0.56 * S;
  const plinthTopY = plinthH;
  const shaftW = 0.44 * S;
  const shaftD = 0.40 * S;
  const shaftH = Math.max(0.95 * S, totalH - plinthH - 0.62 * S);
  const shaftTopY = plinthTopY + shaftH;
  const collarH = 0.11 * S;
  const rOrb = 0.17 * S;
  const orbY = shaftTopY + collarH + rOrb * 1.48;
  const rOuterRing = rOrb * 1.52;
  const rInnerRing = rOrb * 1.24;
  const rBrazier = 0.13 * S;
  const brazierX = rPlinth * 0.78 + rBrazier * 0.72;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.38);

  const L = strictLayout({
    S, totalH, plinthH, rPlinth, plinthTopY,
    shaftW, shaftD, shaftH, shaftTopY, collarH,
    rOrb, orbY, rOuterRing, rInnerRing, rBrazier, brazierX, smoothVal
  });

  const matStone = makeMat('mat_totem_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.03,
    microTexture: true, microKind: 'stone', weathering: 'subtle', aoMode: 'cool'
  });
  const matTrim = makeMat('mat_totem_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.76, metalness: 0.06,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matBronze = makeMat('mat_totem_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matIron = makeMat('mat_totem_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matCloth = makeMat('mat_totem_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matMoonCore = makeMat('mat_blood_moon_core', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.16,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matRuneGlow = makeMat('mat_totem_rune_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_obsidian;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_totem_stone) matByName.mat_totem_stone.color.set(p.stone);
    if (matByName.mat_totem_trim) matByName.mat_totem_trim.color.set(p.trim);
    if (matByName.mat_totem_bronze) matByName.mat_totem_bronze.color.set(p.bronze);
    if (matByName.mat_totem_iron) matByName.mat_totem_iron.color.set(p.iron);
    if (matByName.mat_totem_cloth) matByName.mat_totem_cloth.color.set(p.cloth);
    if (matByName.mat_blood_moon_core) {
      matByName.mat_blood_moon_core.color.set(gHex);
      setDayEmissive(matByName.mat_blood_moon_core, gHex, 0.32);
      setNightEmissive(matByName.mat_blood_moon_core, gHex, 1.45);
    }
    if (matByName.mat_totem_rune_glow) {
      matByName.mat_totem_rune_glow.color.set(gHex);
      setDayEmissive(matByName.mat_totem_rune_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_totem_rune_glow, gHex, 1.35);
    }
  });

  const plinthBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth * 0.98, L.plinthH * 0.42],
    [L.rPlinth * 0.86, L.plinthH * 0.56],
    [L.rPlinth * 0.82, L.plinthH * 0.92],
    [L.rPlinth * 0.74, L.plinthH],
    [0, L.plinthH]
  ], 8, null, 32));
  const plinthMesh = markNamedPart(makeMesh('totem_plinth_base', plinthBaseGeo, matStone));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthBaseGeo.dispose();

  const altarSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.shaftW * 1.36, 0.065 * S, L.shaftD * 1.38, 0.016 * S, 2, L.smoothVal, 0.94
  ));
  const altarSlab = makeMesh('totem_altar_slab', altarSlabGeo, matTrim);
  altarSlab.position.set(0, L.plinthTopY + 0.022 * S, 0);
  animGroup.add(altarSlab);
  altarSlabGeo.dispose();

  const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.048 * S, 0],
    [0.048 * S, 0],
    [0.036 * S, L.plinthH * 0.92],
    [0, L.plinthH * 1.08],
    [-0.036 * S, L.plinthH * 0.92]
  ], 0.065 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    const cx = Math.cos(ang) * L.rPlinth * 0.82;
    const cz = Math.sin(ang) * L.rPlinth * 0.82;
    const claw = makeMesh(`plinth_claw_${i + 1}`, clawGeo, matIron);
    claw.position.set(cx, 0.01 * S, cz);
    claw.rotation.y = Math.atan2(cx, cz);
    animGroup.add(claw);

    const rev = makeMesh(`plinth_rivet_${i + 1}`, rivetGeo, matBronze);
    rev.position.set(Math.cos(ang) * L.rPlinth * 0.87, L.plinthH * 0.72, Math.sin(ang) * L.rPlinth * 0.87);
    animGroup.add(rev);
  }
  clawGeo.dispose();

  const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.shaftW, L.shaftH, L.shaftD, 0.034 * S, 2, L.smoothVal, 0.84
  ));
  const shaftMesh = markNamedPart(makeMesh('totem_monolith_shaft', shaftGeo, matStone));
  shaftMesh.position.set(0, L.plinthTopY + L.shaftH * 0.5 + 0.02 * S, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  for (const [bIdx, yFrac] of [[1, 0.24], [2, 0.74]]) {
    const tW = L.shaftW * (1.0 - 0.16 * yFrac) + 0.044 * S;
    const tD = L.shaftD * (1.0 - 0.16 * yFrac) + 0.044 * S;
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(tW, 0.058 * S, tD, 0.012 * S, 2, 2.5));
    const band = makeMesh(`totem_iron_band_${bIdx}`, bandGeo, matIron);
    band.position.set(0, L.plinthTopY + L.shaftH * yFrac + 0.02 * S, 0);
    animGroup.add(band);
    bandGeo.dispose();

    for (const sx of [-1, 1]) {
      const stud = makeMesh(`totem_band_stud_${bIdx}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBronze);
      stud.position.set(sx * (tW * 0.34), L.plinthTopY + L.shaftH * yFrac + 0.02 * S, tD * 0.5 + 0.004 * S);
      animGroup.add(stud);
    }
  }

  const maskY = L.plinthTopY + L.shaftH * 0.56 + 0.02 * S;
  const maskZ = L.shaftD * 0.455 + 0.016 * S;
  const maskPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.145 * S, 0.185 * S],
    [0.145 * S, 0.185 * S],
    [0.165 * S, 0.03 * S],
    [0.115 * S, -0.155 * S],
    [0, -0.215 * S],
    [-0.115 * S, -0.155 * S],
    [-0.165 * S, 0.03 * S]
  ], 0.056 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2 }));
  const maskPlate = markNamedPart(makeMesh('totem_spirit_mask', maskPlateGeo, matTrim));
  maskPlate.position.set(0, maskY, maskZ);
  animGroup.add(maskPlate);
  maskPlateGeo.dispose();

  const browGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.165 * S, 0.045 * S],
    [0, -0.025 * S],
    [0.165 * S, 0.045 * S],
    [0.145 * S, 0.095 * S],
    [0, 0.035 * S],
    [-0.145 * S, 0.095 * S]
  ], 0.042 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }));
  const maskBrow = makeMesh('totem_mask_brow', browGeo, matBronze);
  maskBrow.position.set(0, maskY + 0.072 * S, maskZ + 0.028 * S);
  animGroup.add(maskBrow);
  browGeo.dispose();

  const noseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.13 * S, 0.046 * S, 0.011 * S, 2, 2.4, 0.72));
  const maskNose = makeMesh('totem_mask_nose', noseGeo, matBronze);
  maskNose.position.set(0, maskY - 0.012 * S, maskZ + 0.036 * S);
  animGroup.add(maskNose);
  noseGeo.dispose();

  const eyeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  for (const sx of [-1, 1]) {
    const eye = makeMesh(`totem_mask_eye_${sx > 0 ? 'l' : 'r'}`, eyeGeo, matRuneGlow, false);
    eye.scale.set(1.45, 0.62, 0.72);
    eye.rotation.z = sx * 0.24;
    eye.position.set(sx * 0.068 * S, maskY + 0.028 * S, maskZ + 0.038 * S);
    animGroup.add(eye);

    const fangGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.018 * S, 0.068 * S, 5)));
    const fang = makeMesh(`totem_mask_fang_${sx > 0 ? 'l' : 'r'}`, fangGeo, matBronze);
    fang.rotation.x = Math.PI;
    fang.position.set(sx * 0.056 * S, maskY - 0.135 * S, maskZ + 0.032 * S);
    animGroup.add(fang);
    fangGeo.dispose();
  }
  eyeGeo.dispose();

  const backWardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.105 * S, 0.135 * S],
    [0.105 * S, 0.135 * S],
    [0.088 * S, -0.115 * S],
    [0, -0.155 * S],
    [-0.088 * S, -0.115 * S]
  ], 0.042 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));
  const backWard = markNamedPart(makeMesh('totem_back_ward_plate', backWardGeo, matTrim));
  backWard.position.set(0, maskY - 0.02 * S, -(L.shaftD * 0.455 + 0.014 * S));
  animGroup.add(backWard);
  backWardGeo.dispose();

  const backGem = makeMesh('totem_back_ward_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0))), matRuneGlow, false);
  backGem.position.set(0, maskY - 0.01 * S, -(L.shaftD * 0.455 + 0.044 * S));
  animGroup.add(backGem);

  const spineFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.shaftH * 0.34, 0.056 * S, 0.012 * S, 2, 2.4, 0.78));
  const spineFin = makeMesh('totem_back_spine_cleat', spineFinGeo, matIron);
  spineFin.position.set(0, L.plinthTopY + L.shaftH * 0.25, -(L.shaftD * 0.48 + 0.014 * S));
  animGroup.add(spineFin);
  spineFinGeo.dispose();

  const matRuneTabletDecal = makeCanvasDecal('mat_totem_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#241B22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C89448';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#E62E4D';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.40, 44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E62E4D';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.40, 22, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#F2D08A';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LUNA SANGUIS', w * 0.5, h * 0.84, w - 36);
  }, {
    width: 256, height: 256, roughness: 0.42, metalness: 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  mountSurfaceDecal('totem_front_rune_tablet', shaftMesh, matRuneTabletDecal, [0.22 * S, 0.22 * S], {
    face: '+z',
    offsetUV: [0, -L.shaftH * 0.28],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matEclipseSeal = makeCanvasDecal('mat_totem_eclipse_seal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E1A24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E62E4D';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.24, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#1E1A24';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.58, h * 0.46, w * 0.18, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.78,
    nightUseAccent: true
  });
  mountSurfaceDecal('totem_altar_eclipse_seal', altarSlab, matEclipseSeal, [0.22 * S, 0.22 * S], {
    face: '+y',
    shape: 'circle',
    offsetUV: [0, -L.shaftD * 0.42],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const crownCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.shaftW * 0.56, 0],
    [L.shaftW * 0.62, L.collarH * 0.48],
    [L.shaftW * 0.52, L.collarH],
    [0, L.collarH]
  ], 8, null, 30));
  const crownCollar = markNamedPart(makeMesh('totem_crown_collar', crownCollarGeo, matBronze));
  crownCollar.position.set(0, L.shaftTopY + 0.01 * S, 0);
  crownCollar.rotation.y = Math.PI / 8;
  animGroup.add(crownCollar);
  crownCollarGeo.dispose();

  for (const sx of [-1, 1]) {
    const hornPts = [
      [sx * 0.12 * S, L.shaftTopY + L.collarH * 0.55, 0],
      [sx * 0.29 * S, L.shaftTopY + L.collarH + 0.08 * S, 0],
      [sx * 0.36 * S, L.orbY - 0.02 * S, 0],
      [sx * 0.32 * S, L.orbY + L.rOrb * 1.18, 0],
      [sx * 0.18 * S, L.orbY + L.rOrb * 1.62, 0]
    ];
    const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      hornPts,
      [0.044 * S, 0.042 * S, 0.036 * S, 0.026 * S, 0.010 * S],
      18, 10, { profile: 'd_trim', aspect: 1.18, capEnds: true }
    ));
    const horn = markNamedPart(makeMesh(`totem_crescent_horn_${sx > 0 ? 'l' : 'r'}`, hornGeo, matIron));
    animGroup.add(horn);
    hornGeo.dispose();

    const brace = makeStrutBetween(
      `totem_horn_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.14 * S, L.shaftTopY - 0.04 * S, 0],
      [sx * 0.28 * S, L.shaftTopY + L.collarH + 0.07 * S, 0],
      [0.018 * S, 0.015 * S],
      matBronze,
      { embed: 0.018 * S, parent: animGroup }
    );
    brace.castShadow = true;
  }

  if (hasTotemWings) {
    const wingY = L.plinthTopY + L.shaftH * 0.72 + 0.02 * S;
    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, 0.095 * S],
      [0.34 * S, 0.165 * S],
      [0.44 * S, 0.055 * S],
      [0.36 * S, -0.045 * S],
      [0.24 * S, -0.145 * S],
      [0, -0.115 * S]
    ], 0.054 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));

    const wingRuneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.026 * S, 0.068 * S, 0.007 * S, 1, 2.4));

    for (const sx of [-1, 1]) {
      const wing = markNamedPart(makeMesh(`totem_wing_fin_${sx > 0 ? 'l' : 'r'}`, wingGeo, matTrim));
      wing.position.set(sx * (L.shaftW * 0.40), wingY, 0);
      if (sx < 0) wing.rotation.y = Math.PI;
      animGroup.add(wing);

      const wingRune = makeMesh(`totem_wing_rune_${sx > 0 ? 'l' : 'r'}`, wingRuneGeo, matRuneGlow, false);
      wingRune.position.set(sx * (L.shaftW * 0.40 + 0.21 * S), wingY + 0.025 * S, 0);
      wingRune.rotation.z = sx * 0.18;
      animGroup.add(wingRune);
    }
    wingGeo.dispose();
    wingRuneGeo.dispose();

    const talismanGeo = makeRoundedBox(0.068 * S, 0.22 * S, 0.016 * S, 0.005 * S, 1, 2.2);
    const talisman = markNamedPart(makeMesh('totem_hanging_talisman', talismanGeo, matCloth));
    talisman.position.set(-L.shaftW * 0.40 - 0.24 * S, wingY - 0.24 * S, 0.012 * S);
    talisman.rotation.z = -0.06 + (rand() - 0.5) * 0.04;
    animGroup.add(talisman);
    talismanGeo.dispose();

    makeStrutBetween(
      'totem_talisman_cord',
      [-L.shaftW * 0.40 - 0.23 * S, wingY - 0.11 * S, 0.006 * S],
      [-L.shaftW * 0.40 - 0.24 * S, wingY - 0.14 * S, 0.012 * S],
      0.009 * S,
      matBronze,
      { embed: 0.014 * S, parent: animGroup }
    );
  }

  if (hasRitualBraziers) {
    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rBrazier * 0.58, 0],
      [L.rBrazier * 0.44, 0.08 * S],
      [L.rBrazier, 0.16 * S],
      [L.rBrazier * 0.94, 0.20 * S],
      [L.rBrazier * 0.72, 0.17 * S],
      [0, 0.15 * S]
    ], 10, null, 28));
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(L.rBrazier * 0.52, 0)));

    for (const sx of [-1, 1]) {
      const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBrazier * 1.9, L.plinthH * 0.68, L.rBrazier * 1.9, 0.018 * S, 2, L.smoothVal, 0.88));
      const ped = makeMesh(`brazier_pedestal_${sx > 0 ? 'l' : 'r'}`, pedGeo, matStone);
      ped.position.set(sx * L.brazierX, L.plinthH * 0.34, 0.08 * S);
      animGroup.add(ped);
      pedGeo.dispose();

      makeStrutBetween(
        `brazier_bridge_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.rPlinth * 0.72), L.plinthH * 0.34, 0.08 * S],
        [sx * L.brazierX, L.plinthH * 0.34, 0.08 * S],
        0.036 * S,
        matIron,
        { embed: 0.02 * S, parent: animGroup }
      );

      const bowl = markNamedPart(makeMesh(`ritual_brazier_${sx > 0 ? 'l' : 'r'}`, bowlGeo, matIron));
      bowl.position.set(sx * L.brazierX, L.plinthH * 0.66, 0.08 * S);
      animGroup.add(bowl);

      const ember = makeMesh(`brazier_ember_${sx > 0 ? 'l' : 'r'}`, emberGeo, matMoonCore, false);
      ember.scale.set(1.0, 0.72, 1.0);
      ember.position.set(sx * L.brazierX, L.plinthH * 0.66 + 0.17 * S, 0.08 * S);
      ember.rotation.set(0.3, sx * 0.8, 0.2);
      animGroup.add(ember);
    }
    bowlGeo.dispose();
    emberGeo.dispose();
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.orbY, 0], {
    role: 'energy_core',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [-0.06 * S, 0.06 * S] },
    idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.045 * S, bobHz: 0.65 }
  }));

  const orbGeo = bakeConvexEdgeHighlight(makeSmoothBlob(L.rOrb, {
    wSeg: 16, hSeg: 12, amp: 0.045, freq: 3.4, scaleX: 1.0, scaleY: 1.0, scaleZ: 1.0, seed: 19
  }));
  const orbMesh = markNamedPart(makeMesh('blood_moon_orb', orbGeo, matMoonCore, false));
  orbMesh.userData.allowFloat = true;
  corePivot.add(orbMesh);
  orbGeo.dispose();

  const equatorGeo = new THREE.TorusGeometry(L.rOrb * 1.03, 0.013 * S, 8, 24);
  const equatorBand = makeMesh('blood_moon_equator_band', equatorGeo, matBronze, false);
  equatorBand.rotation.x = Math.PI * 0.5;
  equatorBand.userData.allowFloat = true;
  corePivot.add(equatorBand);
  equatorGeo.dispose();

  const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.orbY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y' }
  }));
  const outerRingGeo = new THREE.TorusGeometry(L.rOuterRing, 0.015 * S, 8, 28);
  const outerRingMesh = markNamedPart(makeMesh('lunar_ring_outer', outerRingGeo, matBronze, false));
  outerRingMesh.rotation.x = Math.PI * 0.5;
  outerRingMesh.userData.allowFloat = true;
  ringOuterPivot.add(outerRingMesh);
  outerRingGeo.dispose();

  const nodeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI * 0.5;
    const phaseNode = makeMesh(`lunar_phase_node_${i + 1}`, nodeGemGeo, i % 2 === 0 ? matMoonCore : matBronze, false);
    phaseNode.position.set(Math.cos(a) * L.rOuterRing, 0, Math.sin(a) * L.rOuterRing);
    phaseNode.userData.allowFloat = true;
    ringOuterPivot.add(phaseNode);
  }
  nodeGemGeo.dispose();

  const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.orbY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: -22, spinAxis: 'x' }
  }));
  const ringInnerTilt = makeOffsetGroup(ringInnerPivot, 'ring_inner_tilt_offset', { rot: [0.38, 0, 0.26] });
  const innerRingGeo = new THREE.TorusGeometry(L.rInnerRing, 0.011 * S, 8, 24);
  const innerRingMesh = markNamedPart(makeMesh('lunar_ring_inner', innerRingGeo, matIron, false));
  innerRingMesh.userData.allowFloat = true;
  ringInnerTilt.add(innerRingMesh);
  innerRingGeo.dispose();

  rivetGeo.dispose();

  addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('offering_slot', animGroup, [0, L.plinthTopY + 0.055 * S, L.shaftD * 0.62], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.orbY + L.rOrb + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([plinthMesh, altarSlab], {
    name: 'col_totem_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([shaftMesh, crownCollar], {
    name: 'col_totem_pillar',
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