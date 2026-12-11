// Asset: herb_mortar_pestle | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized apothecary stone mortar & articulated pestle with crushed glowing herbs,
// brass collar/crest medallion, and optional oak chopping tray, tied herb bundle, scoop, and vials.

export const meta = {
  id: 'herb_mortar_pestle',
  name: 'Herb Mortar & Pestle',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.38,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['crafting', 'alchemy', 'herb', 'mortar', 'pestle', 'apothecary', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside mortar bowl cavity for crushed herbs, alchemy paste, or glowing dust',
    slot_1: 'Side apothecary tray anchor for small herb vials, dried sprigs, or measuring spoon'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'granite_apothecary',
      options: ['granite_apothecary', 'jade_alchemist', 'terracotta_hearth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bowlRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.20,
      min: 0.15,
      max: 0.26,
      step: 0.01
    },
    hasHerbTrayAndVials: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    grindAngle: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Granite Apothecary Set',
      values: { colorway: 'granite_apothecary', accentColor: '', bowlRadius: 0.20, hasHerbTrayAndVials: true, grindAngle: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Hearth Mortar',
      values: { colorway: 'terracotta_hearth', accentColor: '', bowlRadius: 0.15, hasHerbTrayAndVials: false, grindAngle: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Jade Alchemist',
      values: { colorway: 'jade_alchemist', accentColor: '', bowlRadius: 0.26, hasHerbTrayAndVials: true, grindAngle: 0.75, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Glowing Essence Brew',
      values: { colorway: 'jade_alchemist', accentColor: '#00E5FF', bowlRadius: 0.21, hasHerbTrayAndVials: true, grindAngle: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Solo Terracotta Bowl',
      values: { colorway: 'terracotta_hearth', accentColor: '#FF9E2C', bowlRadius: 0.24, hasHerbTrayAndVials: false, grindAngle: 0.85, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'apothecary_potion_rack',
    'dried_herb_bundle',
    'alchemy_brewing_cauldron',
    'brass_balance_scale'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeSmoothBlob, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['granite_apothecary', 'jade_alchemist', 'terracotta_hearth'], 'granite_apothecary');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bowlRadius = clamp(options.bowlRadius, 0.15, 0.26, 0.20);
  const hasHerbTrayAndVials = options.hasHerbTrayAndVials !== undefined ? Boolean(options.hasHerbTrayAndVials) : true;
  const grindAngle = clamp(options.grindAngle, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bowlRadius, hasHerbTrayAndVials, grindAngle, nightMode, scale: scaleVal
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
    granite_apothecary: {
      stone: '#7A828E',
      stoneDark: '#565E6A',
      wood: '#9C6B3F',
      cork: '#B88D5E',
      leather: '#5A3A22',
      brass: '#D4A24C',
      herb: '#3B8C5A',
      paste: '#4CC26B',
      essence: '#5CE68A'
    },
    jade_alchemist: {
      stone: '#4F7A6A',
      stoneDark: '#36584C',
      wood: '#6E4726',
      cork: '#B08556',
      leather: '#4B3224',
      brass: '#E2B659',
      herb: '#2E6F40',
      paste: '#3AD4A8',
      essence: '#00E5FF'
    },
    terracotta_hearth: {
      stone: '#B66346',
      stoneDark: '#8A4630',
      wood: '#8D5B34',
      cork: '#C49A6C',
      leather: '#5E3824',
      brass: '#C99342',
      herb: '#56A846',
      paste: '#74C44B',
      essence: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.granite_apothecary;
  const essenceHex = resolveHex(accentColor, pal.essence);

  const S = scaleVal;
  const rBowl = bowlRadius * S;
  const rFoot = rBowl * 0.74;
  const rBelly = rBowl * 1.05;
  const rInnerTop = rBowl * 0.78;
  const rInnerBot = rBowl * 0.48;
  const bowlH = rBowl * 1.18;
  const yCavityBot = bowlH * 0.30;
  const trayH = 0.032 * S;
  const trayW = rBowl * 3.35;
  const trayD = rBowl * 2.55;
  const mortarX = hasHerbTrayAndVials ? -rBowl * 0.56 : 0;
  const mortarZ = hasHerbTrayAndVials ? -0.01 * S : 0;
  const mortarBaseY = hasHerbTrayAndVials ? trayH - 0.004 * S : 0;
  const pestleLen = bowlH * 1.62;
  const pestlePivotY = mortarBaseY + yCavityBot + 0.042 * S;
  const rPestleTip = rBowl * 0.21;
  const rPestleShaft = rBowl * 0.125;
  const rPestleTop = rBowl * 0.175;

  const L = strictLayout({
    S, rBowl, rFoot, rBelly, rInnerTop, rInnerBot, bowlH, yCavityBot,
    trayW, trayH, trayD, mortarX, mortarZ, mortarBaseY,
    pestleLen, pestlePivotY, rPestleTip, rPestleShaft, rPestleTop,
    hasHerbTrayAndVials, grindAngle, nightMode
  });

  const matStone = makeMat('mat_mortar_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_mortar_stone_dark', 'stone_mineral', {
    color: pal.stoneDark,
    roughness: 0.84,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone'
  });
  const matWood = makeMat('mat_tray_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matCork = makeMat('mat_vial_cork', 'wood_natural', {
    color: pal.cork,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cork'
  });
  const matLeather = makeMat('mat_pestle_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.70,
    metalness: 0.04,
    microTexture: true,
    microKind: 'leather'
  });
  const matBrass = makeMat('mat_apothecary_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matHerb = makeMat('mat_herb_leaf', 'organic_skin', {
    color: pal.herb,
    roughness: 0.56,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matPaste = makeMat('mat_herb_paste', 'emissive_core', {
    color: pal.paste,
    roughness: 0.42,
    metalness: 0.04,
    emissive: pal.paste,
    emissiveIntensity: nightMode ? 0.45 : 0.05,
    dayEmissive: pal.paste,
    dayEmissiveIntensity: 0.05,
    nightEmissive: pal.paste,
    nightEmissiveIntensity: 0.45
  });
  const matEssence = makeMat('mat_herb_essence', 'emissive_core', {
    color: essenceHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: essenceHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: essenceHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: essenceHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_vial_glass', 'glass_clear', {
    color: '#D8F1FA',
    roughness: 0.10,
    metalness: 0.15,
    transparent: true,
    opacity: 0.38,
    depthWrite: false,
    side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.granite_apothecary;
    const eHex = rHex(applied.accentColor, p.essence);
    if (matByName.mat_mortar_stone) matByName.mat_mortar_stone.color.set(p.stone);
    if (matByName.mat_mortar_stone_dark) matByName.mat_mortar_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
    if (matByName.mat_vial_cork) matByName.mat_vial_cork.color.set(p.cork);
    if (matByName.mat_pestle_leather) matByName.mat_pestle_leather.color.set(p.leather);
    if (matByName.mat_apothecary_brass) matByName.mat_apothecary_brass.color.set(p.brass);
    if (matByName.mat_herb_leaf) matByName.mat_herb_leaf.color.set(p.herb);
    if (matByName.mat_herb_paste) {
      matByName.mat_herb_paste.color.set(p.paste);
      setDayEmissive(matByName.mat_herb_paste, p.paste, 0.05);
      setNightEmissive(matByName.mat_herb_paste, p.paste, 0.45);
    }
    if (matByName.mat_herb_essence) {
      matByName.mat_herb_essence.color.set(eHex);
      setDayEmissive(matByName.mat_herb_essence, eHex, 0.22);
      setNightEmissive(matByName.mat_herb_essence, eHex, 1.45);
    }
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  // --- Primary: Hollow Sculpted Stone Mortar Bowl ---
  const mortarProfile = [
    [0, 0],
    [L.rFoot * 0.94, 0],
    [L.rFoot, L.bowlH * 0.05],
    [L.rFoot * 0.96, L.bowlH * 0.14],
    [L.rFoot * 0.88, L.bowlH * 0.20],
    [L.rBelly * 0.94, L.bowlH * 0.36],
    [L.rBelly, L.bowlH * 0.56],
    [L.rBelly * 0.98, L.bowlH * 0.78],
    [L.rBowl * 1.03, L.bowlH * 0.91],
    [L.rBowl * 1.01, L.bowlH * 0.98],
    [L.rBowl * 0.91, L.bowlH],
    [L.rInnerTop, L.bowlH * 0.97],
    [L.rInnerTop * 0.93, L.bowlH * 0.76],
    [L.rInnerTop * 0.76, L.bowlH * 0.50],
    [L.rInnerBot, L.bowlH * 0.35],
    [L.rInnerBot * 0.52, L.yCavityBot + 0.006 * S],
    [0, L.yCavityBot]
  ];
  const mortarGeo = makeLatheProfile(mortarProfile, lodSeg(28, 16));
  const mortarMesh = markNamedPart(makeMesh('mortar_bowl', mortarGeo, matStone));
  mortarMesh.position.set(L.mortarX, L.mortarBaseY, L.mortarZ);
  animGroup.add(mortarMesh);
  mortarGeo.dispose();

  // --- Secondary: Pouring Spout Lip (+Z Front Anchor) ---
  const spoutPts = [
    [-0.042 * S, 0],
    [0.042 * S, 0],
    [0.024 * S, 0.052 * S],
    [-0.024 * S, 0.052 * S]
  ];
  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spoutPts, 0.036 * S, 0.008 * S, {
    axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const spoutMesh = markNamedPart(makeMesh('mortar_spout', spoutGeo, matStoneDark));
  spoutMesh.position.set(L.mortarX, L.mortarBaseY + L.bowlH * 0.89, L.mortarZ + L.rBowl * 0.86);
  spoutMesh.rotation.x = 0.24;
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  // --- Secondary: Brass Collar Ring & 6 Chunky Domed Rivets ---
  const collarGeo = new THREE.TorusGeometry(L.rBelly * 0.995, 0.012 * S, 8, lodSeg(28, 16));
  const collarMesh = markNamedPart(makeMesh('mortar_collar_band', collarGeo, matBrass));
  collarMesh.rotation.x = Math.PI / 2;
  collarMesh.position.set(L.mortarX, L.mortarBaseY + L.bowlH * 0.52, L.mortarZ);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rx = L.mortarX + Math.sin(ang) * (L.rBelly + 0.008 * S);
    const rz = L.mortarZ + Math.cos(ang) * (L.rBelly + 0.008 * S);
    const rivet = makeMesh(`mortar_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(rx, L.mortarBaseY + L.bowlH * 0.52, rz);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // --- Secondary: 4 Carved Stone Grip Lugs (360° & Back-3/4 Detail) ---
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.bowlH * 0.34, 0.028 * S, 0.009 * S, 2, smoothVal));
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const lug = makeMesh(`mortar_grip_lug_${i + 1}`, lugGeo, matStoneDark);
    lug.position.set(
      L.mortarX + Math.sin(ang) * (L.rBelly * 0.95),
      L.mortarBaseY + L.bowlH * 0.64,
      L.mortarZ + Math.cos(ang) * (L.rBelly * 0.95)
    );
    lug.rotation.y = ang;
    animGroup.add(lug);
  }
  lugGeo.dispose();

  // --- Tertiary: Front Apothecary Crest Medallion & Circular Decal (+Z) ---
  const rMedallion = 0.036 * S;
  const medGeo = new THREE.CylinderGeometry(rMedallion, rMedallion * 1.06, 0.018 * S, lodSeg(18, 12));
  const crestPlate = markNamedPart(makeMesh('mortar_crest_plate', medGeo, matBrass));
  crestPlate.rotation.x = Math.PI / 2;
  crestPlate.position.set(L.mortarX, L.mortarBaseY + L.bowlH * 0.52, L.mortarZ + L.rBelly + 0.006 * S);
  animGroup.add(crestPlate);
  medGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_mortar_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#5CE68A';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.46, w * 0.14, h * 0.24, -0.35, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.42, h * 0.68);
    ctx2d.quadraticCurveTo(w * 0.50, h * 0.46, w * 0.58, h * 0.26);
    ctx2d.stroke();
  }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.25 });

  mountSurfaceDecal('mortar_crest_decal', crestPlate, matCrestDecal, [rMedallion * 1.72, rMedallion * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // --- Tertiary: Back Carved Rune Stamp (-Z Detail) ---
  const backStampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.018 * S, 0.010 * S, 2, smoothVal));
  const backStamp = makeMesh('mortar_back_seal', backStampGeo, matBrass);
  backStamp.position.set(L.mortarX, L.mortarBaseY + L.bowlH * 0.52, L.mortarZ - L.rBelly - 0.004 * S);
  backStamp.rotation.z = Math.PI / 4;
  animGroup.add(backStamp);
  backStampGeo.dispose();

  // --- Interior: Crushed Herb Paste Mound, Leaves & Glowing Essence Crystals ---
  const pasteGeo = makeSmoothBlob(L.rInnerBot * 1.15, {
    wSeg: 12, hSeg: 8, amp: 0.10, freq: 3.2, scaleX: 1.05, scaleY: 0.36, scaleZ: 1.02, seed: 19
  });
  const pasteMesh = markNamedPart(makeMesh('herb_paste_mound', pasteGeo, matPaste));
  pasteMesh.position.set(L.mortarX, L.mortarBaseY + L.yCavityBot + 0.022 * S, L.mortarZ);
  animGroup.add(pasteMesh);
  pasteGeo.dispose();

  const leafPts = [
    [0, 0],
    [0.018 * S, 0.018 * S],
    [0.020 * S, 0.048 * S],
    [0, 0.072 * S],
    [-0.020 * S, 0.048 * S],
    [-0.018 * S, 0.018 * S]
  ];
  const leafGeo = makeBeveledExtrude(leafPts, 0.006 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 });
  const bowlLeafCfg = [
    [-0.042, 0.024, 0.032, 0.25, 0.5, 0.3],
    [0.038, 0.028, -0.028, -0.32, 2.2, -0.25],
    [-0.018, 0.026, -0.042, -0.22, 3.8, 0.2],
    [0.044, 0.022, 0.026, 0.35, -0.9, -0.3]
  ];
  for (const [idx, [lx, ly, lz, rx, ry, rz]] of bowlLeafCfg.entries()) {
    const lf = makeMesh(`bowl_herb_leaf_${idx + 1}`, leafGeo, matHerb);
    lf.position.set(L.mortarX + lx * S, L.mortarBaseY + L.yCavityBot + ly * S, L.mortarZ + lz * S);
    lf.rotation.set(rx + (rand() - 0.5) * 0.08, ry, rz + (rand() - 0.5) * 0.08);
    animGroup.add(lf);
  }

  // Asymmetric draping sprig peeking over the front-left rim
  const rimLeaf = makeMesh('mortar_rim_herb_sprig', leafGeo, matHerb);
  rimLeaf.position.set(L.mortarX - L.rBowl * 0.72, L.mortarBaseY + L.bowlH * 0.94, L.mortarZ + L.rBowl * 0.42);
  rimLeaf.rotation.set(0.62, -0.55, 0.48);
  animGroup.add(rimLeaf);

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const crystalPts = [
    [-0.028, 0.036, 0.018],
    [0.032, 0.034, -0.015],
    [0.004, 0.040, 0.036]
  ];
  for (const [ci, [cx, cy, cz]] of crystalPts.entries()) {
    const crys = makeMesh(`essence_crystal_${ci + 1}`, crystalGeo, matEssence, false);
    crys.position.set(L.mortarX + cx * S, L.mortarBaseY + L.yCavityBot + cy * S, L.mortarZ + cz * S);
    crys.rotation.set(0.4 * (ci + 1), 0.9 * (ci + 1), 0.3 * (ci + 1));
    animGroup.add(crys);
  }
  crystalGeo.dispose();

  // --- Articulated Pestle (Zeroed Rest Pose + Offset Group for Grinding Tilt) ---
  const dyRim = L.bowlH - (L.yCavityBot + 0.042 * S);
  const maxSafeTilt = Math.atan2(Math.max(0.02 * S, L.rInnerTop - L.rPestleShaft - 0.014 * S), Math.max(0.05 * S, dyRim));
  const tiltMag = maxSafeTilt * (0.46 + L.grindAngle * 0.42);
  const grindAz = -0.52 + L.grindAngle * 1.15;

  const pestlePivot = markNamedPart(mountPivotAtLocal('pestle_pivot', animGroup, [L.mortarX, L.pestlePivotY, L.mortarZ], {
    role: 'grinding_pestle',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-28, 28], y: [-180, 180], z: [-28, 28] }
  }));
  const pestleOffset = makeOffsetGroup(pestlePivot, 'pestle_grind_offset', {
    rot: [Math.cos(grindAz) * tiltMag, 0, Math.sin(grindAz) * tiltMag]
  });

  const pestleProfile = [
    [0, -0.036 * S],
    [L.rPestleTip * 0.72, -0.030 * S],
    [L.rPestleTip, -0.008 * S],
    [L.rPestleTip * 0.92, L.pestleLen * 0.14],
    [L.rPestleShaft * 1.08, L.pestleLen * 0.34],
    [L.rPestleShaft, L.pestleLen * 0.56],
    [L.rPestleTop * 0.88, L.pestleLen * 0.78],
    [L.rPestleTop, L.pestleLen * 0.91],
    [L.rPestleTop * 0.78, L.pestleLen * 0.98],
    [0, L.pestleLen]
  ];
  const pestleGeo = makeLatheProfile(pestleProfile, lodSeg(20, 12));
  const pestleMesh = markNamedPart(makeMesh('pestle_body', pestleGeo, matStoneDark));
  pestleOffset.add(pestleMesh);
  pestleGeo.dispose();

  // Herb-stained grinding bulb cap
  const tipPasteGeo = makeSmoothBlob(L.rPestleTip * 0.88, {
    wSeg: 10, hSeg: 6, amp: 0.06, freq: 3.0, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.0, seed: 31
  });
  const tipPaste = makeMesh('pestle_tip_paste', tipPasteGeo, matPaste);
  tipPaste.position.set(0, -0.022 * S, 0);
  pestleOffset.add(tipPaste);
  tipPasteGeo.dispose();

  // Brass neck ring on pestle handle
  const pRingGeo = new THREE.TorusGeometry(L.rPestleShaft * 1.18, 0.007 * S, 8, 16);
  const pRing = makeMesh('pestle_brass_collar', pRingGeo, matBrass);
  pRing.rotation.x = Math.PI / 2;
  pRing.position.set(0, L.pestleLen * 0.68, 0);
  pestleOffset.add(pRing);
  pRingGeo.dispose();

  // Spiral leather grip wrap around pestle shaft
  const gripWrapGeo = wrapRibbonOnSurface(
    (y, t) => L.rPestleShaft * (1.02 + 0.18 * t),
    L.pestleLen * 0.38,
    L.pestleLen * 0.64,
    { turns: 3.5, samples: 28, thickness: 0.005 * S, width: 0.015 * S, embed: 0.002 * S, profile: 'strap' }
  );
  const gripWrap = markNamedPart(makeMesh('pestle_leather_grip', gripWrapGeo, matLeather));
  pestleOffset.add(gripWrap);
  gripWrapGeo.dispose();

  // --- Structure Knob: Optional Apothecary Oak Tray, Herb Bundle, Vials & Brass Scoop ---
  if (L.hasHerbTrayAndVials) {
    const trayGeo = makeRoundedBox(L.trayW, L.trayH, L.trayD, 0.014 * S, 2, smoothVal, 0.96);
    const trayMesh = markNamedPart(makeMesh('apothecary_tray', trayGeo, matWood));
    trayMesh.position.set(0, L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    // 4 Brass Corner Guards on Tray
    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.trayH + 0.006 * S, 0.044 * S, 0.008 * S, 1, 3.0));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const g = makeMesh(`tray_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, guardGeo, matBrass);
        g.position.set(sx * (L.trayW * 0.5 - 0.020 * S), L.trayH * 0.5 + 0.001 * S, sz * (L.trayD * 0.5 - 0.020 * S));
        animGroup.add(g);
      }
    }
    guardGeo.dispose();

    // Tied Fresh Herb Bundle on Front-Right of Tray (+X, +Z), clear of mortar belly
    const bundleX = L.mortarX + L.rBelly + 0.115 * S;
    const bundleZ = L.trayD * 0.24;
    const bundleY = L.trayH + 0.014 * S;
    const bundleGroup = new THREE.Group();
    bundleGroup.position.set(bundleX, bundleY, bundleZ);
    bundleGroup.rotation.y = -0.35 + (rand() - 0.5) * 0.08;
    animGroup.add(bundleGroup);

    const stemOffsets = [[-0.010, 0.000], [0.010, 0.002], [0.000, 0.014]];
    for (const [si, [ox, oy]] of stemOffsets.entries()) {
      const stemGeo = makeTaperedTube(
        [[ox * S, oy * S, -0.075 * S], [ox * S * 0.8, oy * S + 0.004 * S, 0], [ox * S * 1.4, oy * S + 0.008 * S, 0.075 * S]],
        [0.007 * S, 0.006 * S, 0.004 * S],
        8, 6
      );
      bundleGroup.add(makeMesh(`herb_bundle_stem_${si + 1}`, stemGeo, matHerb));
      stemGeo.dispose();
    }
    for (let li = 0; li < 3; li++) {
      const bLeaf = makeMesh(`herb_bundle_leaf_${li + 1}`, leafGeo, matHerb);
      bLeaf.position.set((li - 1) * 0.018 * S, 0.012 * S, 0.032 * S + li * 0.008 * S);
      bLeaf.rotation.set(0.18, (li - 1) * 0.42, (li - 1) * 0.25);
      bundleGroup.add(bLeaf);
    }
    const twinePts = [];
    for (let k = 0; k < 10; k++) {
      const a = (k / 10) * Math.PI * 2;
      twinePts.push([Math.cos(a) * 0.022 * S, 0.006 * S + Math.sin(a) * 0.018 * S, -0.012 * S]);
    }
    const twineGeo = makeTaperedTube(twinePts, 0.005 * S, 12, 6, { closed: true, profile: 'strap' });
    bundleGroup.add(makeMesh('herb_bundle_twine', twineGeo, matLeather));
    twineGeo.dispose();

    // Twin Glass Essence Vials on Back-Right of Tray (+X, -Z), Sum-of-Radii Spaced
    const vialConfigs = [
      { id: 1, x: L.mortarX + L.rBelly + 0.095 * S, z: -L.trayD * 0.22, r: 0.034 * S, h: 0.125 * S },
      { id: 2, x: L.mortarX + L.rBelly + 0.185 * S, z: -L.trayD * 0.12, r: 0.028 * S, h: 0.098 * S }
    ];
    for (const v of vialConfigs) {
      const vGlassProfile = [
        [0, 0],
        [v.r * 0.92, 0],
        [v.r, v.h * 0.12],
        [v.r * 0.96, v.h * 0.56],
        [v.r * 0.48, v.h * 0.76],
        [v.r * 0.48, v.h * 0.94],
        [v.r * 0.62, v.h],
        [0, v.h]
      ];
      const vgGeo = makeLatheProfile(vGlassProfile, lodSeg(16, 10));
      const vgMesh = markNamedPart(makeMesh(`essence_vial_${v.id}_glass`, vgGeo, matGlass, false));
      vgMesh.position.set(v.x, L.trayH - 0.003 * S, v.z);
      animGroup.add(vgMesh);
      vgGeo.dispose();

      const liqProfile = [
        [0, v.h * 0.06],
        [v.r * 0.78, v.h * 0.08],
        [v.r * 0.80, v.h * 0.46],
        [v.r * 0.66, v.h * 0.54],
        [0, v.h * 0.54]
      ];
      const liqGeo = makeLatheProfile(liqProfile, lodSeg(14, 8));
      const liqMesh = makeMesh(`essence_vial_${v.id}_liquid`, liqGeo, matEssence, false);
      liqMesh.position.set(v.x, L.trayH - 0.003 * S, v.z);
      animGroup.add(liqMesh);
      liqGeo.dispose();

      const corkGeo = makeLatheProfile([
        [0, 0],
        [v.r * 0.40, 0],
        [v.r * 0.48, v.h * 0.24],
        [0, v.h * 0.26]
      ], 10);
      const corkMesh = makeMesh(`essence_vial_${v.id}_cork`, corkGeo, matCork);
      corkMesh.position.set(v.x, L.trayH + v.h * 0.90, v.z);
      animGroup.add(corkMesh);
      corkGeo.dispose();
    }

    // Brass Apothecary Measuring Scoop on Front-Center Edge of Tray
    const scoopGroup = new THREE.Group();
    scoopGroup.position.set(L.mortarX + L.rBelly * 0.45, L.trayH + 0.010 * S, L.trayD * 0.36);
    scoopGroup.rotation.y = 0.22;
    animGroup.add(scoopGroup);

    const scoopBowlGeo = makeLatheProfile([
      [0, 0],
      [0.022 * S, 0.004 * S],
      [0.026 * S, 0.016 * S],
      [0.020 * S, 0.016 * S],
      [0.016 * S, 0.007 * S],
      [0, 0.005 * S]
    ], 14);
    scoopGroup.add(makeMesh('brass_scoop_bowl', scoopBowlGeo, matBrass));
    scoopBowlGeo.dispose();

    const scoopHandleGeo = makeTaperedTube(
      [[0.022 * S, 0.010 * S, 0], [0.068 * S, 0.013 * S, 0], [0.112 * S, 0.010 * S, 0]],
      [0.006 * S, 0.005 * S, 0.008 * S],
      8, 8, { profile: 'strap' }
    );
    scoopGroup.add(makeMesh('brass_scoop_handle', scoopHandleGeo, matBrass));
    scoopHandleGeo.dispose();
  }

  leafGeo.dispose();

  // --- Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [L.mortarX, L.mortarBaseY + L.yCavityBot + 0.045 * S, L.mortarZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [
    L.hasHerbTrayAndVials ? L.trayW * 0.28 : L.rBowl + 0.08 * S,
    L.hasHerbTrayAndVials ? L.trayH : 0,
    L.mortarZ + 0.05 * S
  ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_mortar_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(pestleOffset, {
    name: 'col_pestle_handle',
    type: 'capsule',
    parentNode: pestleOffset,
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