// Asset: library_ceiling_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Sculpted brass-and-glass library ceiling chandelier with radial reading arms, chain bracing, and warm day/night glow.

export const meta = {
  id: 'library_ceiling_lamp',
  name: 'Library Ceiling Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.56,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['ceiling_mounted', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['library', 'lamp', 'ceiling', 'chandelier', 'lighting', 'study', 'vintage', 'brass'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of ceiling canopy rose for ceiling beam or junction box mounting',
    interior_socket: 'Center of main glass dome for light emitter or warm glow VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'emerald_brass',
      options: ['emerald_brass', 'amber_mahogany', 'ivory_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dropLength: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.32,
      max: 0.95,
      step: 0.05
    },
    armCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 0,
      max: 4,
      step: 1
    },
    hasPullChain: {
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
      label: 'Emerald Brass Library Lamp',
      values: { colorway: 'emerald_brass', accentColor: '', dropLength: 0.62, armCount: 3, hasPullChain: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Alabaster Pendant',
      values: { colorway: 'ivory_bronze', accentColor: '', dropLength: 0.35, armCount: 0, hasPullChain: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Reading Hall Chandelier',
      values: { colorway: 'amber_mahogany', accentColor: '', dropLength: 0.90, armCount: 4, hasPullChain: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Study Glow',
      values: { colorway: 'emerald_brass', accentColor: '#FF9E2C', dropLength: 0.65, armCount: 3, hasPullChain: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Twin-Arm Reading Table Lamp',
      values: { colorway: 'ivory_bronze', accentColor: '#FFD166', dropLength: 0.50, armCount: 2, hasPullChain: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'bankers_desk_lamp',
    'brass_reading_sconce',
    'stained_glass_floor_lamp',
    'library_study_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['emerald_brass', 'amber_mahogany', 'ivory_bronze'], 'emerald_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dropLength = clamp(options.dropLength, 0.32, 0.95, 0.62);
  const armCount = clampInt(options.armCount, 0, 4, 3);
  const hasPullChain = options.hasPullChain !== undefined ? Boolean(options.hasPullChain) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, dropLength, armCount, hasPullChain, nightMode, scale: scaleVal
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
    emerald_brass: {
      brass: '#D4A24C',
      iron: '#3A414A',
      wood: '#7A4F2B',
      glass: '#2E8B63',
      diffuser: '#FFF4DC',
      glow: '#FFAE42'
    },
    amber_mahogany: {
      brass: '#C98A42',
      iron: '#3E2E26',
      wood: '#5E3422',
      glass: '#D98A36',
      diffuser: '#FFF1D2',
      glow: '#FF9E2C'
    },
    ivory_bronze: {
      brass: '#B89552',
      iron: '#34383F',
      wood: '#664B36',
      glass: '#EFE6D2',
      diffuser: '#FFF9EC',
      glow: '#FFD166'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.emerald_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const pullDropH = hasPullChain ? 0.22 * S : 0;
  const finialBaseY = pullDropH;
  const finialH = 0.095 * S;
  const rimY = finialBaseY + finialH - 0.012 * S;
  const rDome = 0.275 * S;
  const domeH = 0.235 * S;
  const galleryY = rimY + domeH - 0.015 * S;
  const galleryH = 0.135 * S;
  const neckTopY = galleryY + galleryH;
  const rodH = dropLength * S;
  const canopyBaseY = neckTopY + rodH - 0.020 * S;
  const canopyH = 0.095 * S;
  const totalH = canopyBaseY + canopyH;
  const rCanopy = 0.145 * S;
  const rRod = 0.016 * S;
  const armSpanR = rDome + 0.155 * S;
  const armBaseY = galleryY + galleryH * 0.42;
  const rTulip = 0.088 * S;
  const tulipH = 0.105 * S;
  const rBulb = 0.046 * S;

  const L = strictLayout({
    S, pullDropH, finialBaseY, finialH, rimY, rDome, domeH,
    galleryY, galleryH, neckTopY, rodH, canopyBaseY, canopyH, totalH,
    rCanopy, rRod, armSpanR, armBaseY, rTulip, tulipH, rBulb,
    armCount, hasPullChain: hasPullChain ? 1 : 0
  });

  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: Math.min(0.30, Math.max(0.24, roleProfile.roughnessLadder.metal || 0.26)),
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_lamp_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.42,
    metalness: 0.50,
    hdrMetalness: 0.82,
    weathering: 'subtle'
  });
  const matWood = makeMat('mat_lamp_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood'
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.12,
    metalness: 0.10,
    transparent: true,
    opacity: 0.84,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matDiffuser = makeMat('mat_lamp_diffuser', 'primary_surface', {
    color: pal.diffuser,
    roughness: 0.48,
    metalness: 0.02,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.58 : 0.08,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.58,
    nightUseAccent: true
  });
  const matBulb = makeMat('mat_lamp_bulb', 'emissive_core', {
    color: '#FFF8E7',
    roughness: 0.14,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.75 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.emerald_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
    if (matByName.mat_lamp_iron) matByName.mat_lamp_iron.color.set(p.iron);
    if (matByName.mat_lamp_wood) matByName.mat_lamp_wood.color.set(p.wood);
    if (matByName.mat_lamp_glass) matByName.mat_lamp_glass.color.set(p.glass);
    if (matByName.mat_lamp_diffuser) {
      matByName.mat_lamp_diffuser.color.set(p.diffuser);
      setDayEmissive(matByName.mat_lamp_diffuser, gHex, 0.08);
      setNightEmissive(matByName.mat_lamp_diffuser, gHex, 0.58);
    }
    if (matByName.mat_lamp_bulb) {
      setDayEmissive(matByName.mat_lamp_bulb, gHex, 0.24);
      setNightEmissive(matByName.mat_lamp_bulb, gHex, 1.75);
    }
  });

  const segMain = lodSeg(24, 14);
  const segSmall = lodSeg(14, 8);

  // 1. Bottom Turned Brass Finial
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.012 * S, 0.008 * S],
    [0.024 * S, 0.026 * S],
    [0.018 * S, 0.048 * S],
    [0.036 * S, 0.068 * S],
    [0.052 * S, 0.082 * S],
    [0.056 * S, L.finialH],
    [0, L.finialH]
  ], segSmall));
  const finialMesh = markNamedPart(makeMesh('lamp_bottom_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.finialBaseY, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  // 2. Optional Library Brass Pull-Chain & Acorn Tassel (Asymmetric Focal Accent)
  if (hasPullChain) {
    const px = 0.044 * S;
    const pz = 0.044 * S;
    const tasselH = 0.056 * S;
    const tasselGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.011 * S, 0.008 * S],
      [0.021 * S, 0.024 * S],
      [0.022 * S, 0.038 * S],
      [0.014 * S, 0.048 * S],
      [0.010 * S, tasselH],
      [0, tasselH]
    ], segSmall));
    const tasselMesh = markNamedPart(makeMesh('lamp_pull_tassel', tasselGeo, matBrass));
    tasselMesh.position.set(px, 0, pz);
    animGroup.add(tasselMesh);
    tasselGeo.dispose();

    const chainTopY = L.rimY + 0.016 * S;
    const chainGeo = makeTaperedTube(
      [[px, tasselH - 0.006 * S, pz], [px * 0.96, (tasselH + chainTopY) * 0.5, pz * 1.04], [px * 0.88, chainTopY, pz * 0.88]],
      0.0045 * S, 10, 6
    );
    const chainMesh = markNamedPart(makeMesh('lamp_pull_chain', chainGeo, matBrass));
    animGroup.add(chainMesh);
    chainGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (let bi = 1; bi <= 5; bi++) {
      const t = bi / 6;
      const bead = makeMesh(`lamp_pull_bead_${bi}`, beadGeo, matBrass);
      bead.position.set(px * (1 - 0.10 * t), tasselH + (chainTopY - tasselH) * t, pz * (1 - 0.10 * t));
      animGroup.add(bead);
    }
    beadGeo.dispose();
  }

  // 3. Lower Brass Retaining Rim & Chunky Rivets
  const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rDome * 0.24, 0],
    [L.rDome * 0.92, 0.012 * S],
    [L.rDome * 1.03, 0.020 * S],
    [L.rDome * 1.04, 0.038 * S],
    [L.rDome * 0.98, 0.044 * S],
    [L.rDome * 0.90, 0.028 * S],
    [0, 0.022 * S]
  ], segMain));
  const rimMesh = markNamedPart(makeMesh('lamp_lower_rim', rimGeo, matBrass));
  rimMesh.position.set(0, L.rimY, 0);
  animGroup.add(rimMesh);
  rimGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (let ri = 0; ri < 8; ri++) {
    const ang = (ri / 8) * Math.PI * 2 + Math.PI / 8;
    const rivet = makeMesh(`lamp_rim_rivet_${ri + 1}`, rivetGeo, matIron);
    rivet.position.set(
      Math.cos(ang) * (L.rDome * 1.032),
      L.rimY + 0.029 * S,
      Math.sin(ang) * (L.rDome * 1.032)
    );
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // 4. Inner Warm Opal Diffuser Bowl (Opaque Core Glow)
  const diffuserGeo = makeLatheProfile([
    [0, 0.016 * S],
    [L.rDome * 0.62, 0.026 * S],
    [L.rDome * 0.84, L.domeH * 0.34],
    [L.rDome * 0.72, L.domeH * 0.72],
    [L.rDome * 0.36, L.domeH * 0.92],
    [0, L.domeH * 0.94]
  ], segMain);
  const diffuserMesh = markNamedPart(makeMesh('lamp_inner_diffuser', diffuserGeo, matDiffuser));
  diffuserMesh.position.set(0, L.rimY, 0);
  animGroup.add(diffuserMesh);
  diffuserGeo.dispose();

  // 5. Central Emissive Bulb Core (Mounted on Zeroed core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.rimY + L.domeH * 0.44, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));
  const bulbGeo = makeLatheProfile([
    [0, -L.rBulb * 1.15],
    [L.rBulb * 0.78, -L.rBulb * 0.85],
    [L.rBulb, -L.rBulb * 0.15],
    [L.rBulb * 0.82, L.rBulb * 0.55],
    [L.rBulb * 0.42, L.rBulb * 1.05],
    [0, L.rBulb * 1.15]
  ], segSmall);
  const bulbMesh = markNamedPart(makeMesh('lamp_center_bulb', bulbGeo, matBulb, false));
  corePivot.add(bulbMesh);
  bulbGeo.dispose();

  // 6. Primary Hero Library Glass Dome Shade (Watertight Closed Shell)
  const domeGeo = makeLatheProfile([
    [0, L.domeH * 0.96],
    [L.rDome * 0.38, L.domeH * 0.96],
    [L.rDome * 0.72, L.domeH * 0.80],
    [L.rDome * 0.94, L.domeH * 0.44],
    [L.rDome * 1.00, 0.028 * S],
    [L.rDome * 0.94, 0.024 * S],
    [L.rDome * 0.87, L.domeH * 0.42],
    [L.rDome * 0.66, L.domeH * 0.75],
    [L.rDome * 0.34, L.domeH * 0.90],
    [0, L.domeH * 0.90]
  ], segMain);
  const domeMesh = markNamedPart(makeMesh('lamp_main_dome', domeGeo, matGlass, false));
  domeMesh.position.set(0, L.rimY, 0);
  animGroup.add(domeMesh);
  domeGeo.dispose();

  // 7. Upper Wood Collar & Brass Crown Gallery
  const woodCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rDome * 0.44, 0],
    [L.rDome * 0.48, 0.018 * S],
    [L.rDome * 0.45, 0.042 * S],
    [L.rDome * 0.36, 0.052 * S],
    [0, 0.052 * S]
  ], segMain);
  const woodCollar = markNamedPart(makeMesh('lamp_wood_collar', woodCollarGeo, matWood));
  woodCollar.position.set(0, L.galleryY - 0.010 * S, 0);
  animGroup.add(woodCollar);
  woodCollarGeo.dispose();

  const galleryGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rDome * 0.38, 0],
    [L.rDome * 0.40, 0.022 * S],
    [L.rDome * 0.33, 0.046 * S],
    [L.rDome * 0.35, 0.072 * S],
    [L.rDome * 0.24, 0.098 * S],
    [L.rDome * 0.16, L.galleryH],
    [0, L.galleryH]
  ], segMain));
  const galleryMesh = markNamedPart(makeMesh('lamp_brass_gallery', galleryGeo, matBrass));
  galleryMesh.position.set(0, L.galleryY + 0.024 * S, 0);
  animGroup.add(galleryMesh);
  galleryGeo.dispose();

  // 8. Four Decorative Crown Arch Ribs (4-View Silhouette Detail)
  for (let vi = 0; vi < 4; vi++) {
    const ang = (vi / 4) * Math.PI * 2 + Math.PI / 4;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const ribPts = [
      [ca * L.rDome * 0.41, L.galleryY + 0.016 * S, sa * L.rDome * 0.41],
      [ca * L.rDome * 0.43, L.galleryY + 0.068 * S, sa * L.rDome * 0.43],
      [ca * L.rDome * 0.28, L.galleryY + 0.118 * S, sa * L.rDome * 0.28],
      [ca * L.rDome * 0.14, L.neckTopY + 0.014 * S, sa * L.rDome * 0.14]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.009 * S, 0.008 * S, 0.007 * S, 0.006 * S], 10, 6);
    const ribMesh = makeMesh(`lamp_crown_rib_${vi + 1}`, ribGeo, matIron);
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  // 9. Front Brass Library Heritage Plaque & Canvas Decal
  const plaqueW = 0.095 * S;
  const plaqueH = 0.044 * S;
  const plaqueD = 0.018 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.005 * S, 2, 2.4));
  const plaqueMesh = markNamedPart(makeMesh('lamp_front_plaque', plaqueGeo, matIron));
  plaqueMesh.position.set(0, L.galleryY + 0.056 * S, L.rDome * 0.365);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_lamp_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LIB · 1894', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.28, transparent: false });
  mountSurfaceDecal('lamp_front_crest', plaqueMesh, matCrestDecal, [plaqueW * 0.84, plaqueH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 10. Radial Candelabra Reading Arms (Structure Knob: 0..4)
  if (armCount > 0) {
    const startAng = armCount === 2 ? 0 : (armCount === 3 ? Math.PI / 6 : Math.PI / 4);
    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.024 * S, 0.012 * S], [0.016 * S, 0.028 * S], [0, 0.028 * S]
    ], segSmall));
    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.018 * S, 0],
      [0.044 * S, 0.016 * S],
      [0.052 * S, 0.032 * S],
      [0.038 * S, 0.044 * S],
      [0.024 * S, 0.052 * S],
      [0, 0.052 * S]
    ], segSmall));
    const tulipGeo = makeLatheProfile([
      [0, 0.014 * S],
      [0.026 * S, 0.014 * S],
      [L.rTulip * 0.72, L.tulipH * 0.38],
      [L.rTulip, L.tulipH * 0.86],
      [L.rTulip * 1.04, L.tulipH],
      [L.rTulip * 0.95, L.tulipH],
      [L.rTulip * 0.88, L.tulipH * 0.82],
      [L.rTulip * 0.62, L.tulipH * 0.38],
      [0.020 * S, 0.022 * S],
      [0, 0.022 * S]
    ], segSmall);
    const miniBulbGeo = makeLatheProfile([
      [0, 0],
      [0.018 * S, 0.012 * S],
      [0.024 * S, 0.034 * S],
      [0.018 * S, 0.054 * S],
      [0, 0.062 * S]
    ], segSmall);

    for (let ai = 0; ai < armCount; ai++) {
      const ang = startAng + (ai / armCount) * Math.PI * 2;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const hubR = L.rDome * 0.31;
      const tipR = L.armSpanR;
      const tipY = L.armBaseY + 0.052 * S;

      const boss = makeMesh(`lamp_arm_boss_${ai + 1}`, bossGeo, matBrass);
      boss.position.set(ca * hubR, L.armBaseY, sa * hubR);
      boss.rotation.set(0, -ang, -Math.PI * 0.5);
      animGroup.add(boss);

      const armPts = [
        [ca * (hubR - 0.012 * S), L.armBaseY, sa * (hubR - 0.012 * S)],
        [ca * (hubR + (tipR - hubR) * 0.38), L.armBaseY - 0.055 * S, sa * (hubR + (tipR - hubR) * 0.38)],
        [ca * (hubR + (tipR - hubR) * 0.82), L.armBaseY - 0.032 * S, sa * (hubR + (tipR - hubR) * 0.82)],
        [ca * tipR, tipY + 0.012 * S, sa * tipR]
      ];
      const armGeo = makeTaperedTube(armPts, [0.013 * S, 0.011 * S, 0.010 * S, 0.012 * S], 14, 8);
      const armMesh = markNamedPart(makeMesh(`lamp_reading_arm_${ai + 1}`, armGeo, matBrass));
      animGroup.add(armMesh);
      armGeo.dispose();

      const bracePts = [
        [ca * (L.rDome * 0.24), L.galleryY + 0.105 * S, sa * (L.rDome * 0.24)],
        [ca * (hubR + (tipR - hubR) * 0.52), L.armBaseY + 0.022 * S, sa * (hubR + (tipR - hubR) * 0.52)],
        [ca * (hubR + (tipR - hubR) * 0.72), L.armBaseY - 0.034 * S, sa * (hubR + (tipR - hubR) * 0.72)]
      ];
      const braceGeo = makeTaperedTube(bracePts, 0.0065 * S, 10, 6);
      const braceMesh = makeMesh(`lamp_arm_brace_${ai + 1}`, braceGeo, matIron);
      animGroup.add(braceMesh);
      braceGeo.dispose();

      const cup = markNamedPart(makeMesh(`lamp_arm_cup_${ai + 1}`, cupGeo, matBrass));
      cup.position.set(ca * tipR, tipY, sa * tipR);
      animGroup.add(cup);

      const tulip = markNamedPart(makeMesh(`lamp_arm_shade_${ai + 1}`, tulipGeo, matGlass, false));
      tulip.position.set(ca * tipR, tipY + 0.028 * S, sa * tipR);
      animGroup.add(tulip);

      const miniBulb = makeMesh(`lamp_arm_bulb_${ai + 1}`, miniBulbGeo, matBulb, false);
      miniBulb.position.set(ca * tipR, tipY + 0.044 * S, sa * tipR);
      animGroup.add(miniBulb);
    }
    bossGeo.dispose();
    cupGeo.dispose();
    tulipGeo.dispose();
    miniBulbGeo.dispose();
  }

  // 11. Central Suspension Downrod & Knurled Coupling Nut
  const rodGeo = makeLatheProfile([
    [0, 0],
    [L.rRod * 1.45, 0],
    [L.rRod * 1.45, 0.024 * S],
    [L.rRod, 0.032 * S],
    [L.rRod, L.rodH - 0.024 * S],
    [L.rRod * 1.40, L.rodH - 0.016 * S],
    [L.rRod * 1.40, L.rodH],
    [0, L.rodH]
  ], segSmall);
  const rodMesh = markNamedPart(makeMesh('lamp_downrod', rodGeo, matBrass));
  rodMesh.position.set(0, L.neckTopY - 0.012 * S, 0);
  animGroup.add(rodMesh);
  rodGeo.dispose();

  const couplingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rRod * 1.65, 0.006 * S],
    [L.rRod * 2.10, 0.022 * S],
    [L.rRod * 2.10, 0.046 * S],
    [L.rRod * 1.65, 0.062 * S],
    [0, 0.068 * S]
  ], segSmall));
  const couplingMesh = markNamedPart(makeMesh('lamp_rod_coupling', couplingGeo, matIron));
  couplingMesh.position.set(0, L.neckTopY + L.rodH * 0.48 - 0.034 * S, 0);
  animGroup.add(couplingMesh);
  couplingGeo.dispose();

  // 12. Twin Decorative Tension Chains Bridging Gallery to Canopy
  const linkGeo = new THREE.TorusGeometry(0.013 * S, 0.0042 * S, 6, 12);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const pBot = [sx * L.rDome * 0.30, L.galleryY + 0.088 * S, 0];
    const pTop = [sx * L.rCanopy * 0.62, L.canopyBaseY + 0.024 * S, 0];
    const chainStrut = markNamedPart(makeStrutBetween(`lamp_chain_${sideTag}`, pBot, pTop, 0.0055 * S, matIron, {
      embed: 0.014 * S, radialSeg: 8, parent: animGroup
    }));
    chainStrut.castShadow = true;

    for (let li = 1; li <= 3; li++) {
      const t = li / 4;
      const link = makeMesh(`lamp_chain_link_${sideTag}_${li}`, linkGeo, matBrass);
      link.position.set(
        pBot[0] + (pTop[0] - pBot[0]) * t,
        pBot[1] + (pTop[1] - pBot[1]) * t,
        0
      );
      link.rotation.y = li % 2 === 0 ? Math.PI * 0.5 : 0;
      animGroup.add(link);
    }
  }
  linkGeo.dispose();

  // 13. Ceiling Canopy Rose, Wood Trim Ring & Mounting Bolts (Top-Down Detail)
  const canopyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCanopy * 0.34, 0],
    [L.rCanopy * 0.56, 0.024 * S],
    [L.rCanopy * 0.88, 0.048 * S],
    [L.rCanopy, 0.068 * S],
    [L.rCanopy, L.canopyH - 0.016 * S],
    [L.rCanopy * 0.94, L.canopyH],
    [0, L.canopyH]
  ], segMain));
  const canopyMesh = markNamedPart(makeMesh('lamp_canopy_rose', canopyGeo, matBrass));
  canopyMesh.position.set(0, L.canopyBaseY, 0);
  animGroup.add(canopyMesh);
  canopyGeo.dispose();

  const canopyWoodGeo = makeLatheProfile([
    [0, 0],
    [L.rCanopy * 1.07, 0],
    [L.rCanopy * 1.09, 0.012 * S],
    [L.rCanopy * 1.05, 0.022 * S],
    [0, 0.022 * S]
  ], segMain);
  const canopyWood = markNamedPart(makeMesh('lamp_canopy_wood_ring', canopyWoodGeo, matWood));
  canopyWood.position.set(0, L.canopyBaseY + L.canopyH - 0.024 * S, 0);
  animGroup.add(canopyWood);
  canopyWoodGeo.dispose();

  const boltGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let ci = 0; ci < 4; ci++) {
    const ang = (ci / 4) * Math.PI * 2 + Math.PI / 4;
    const bolt = makeMesh(`lamp_canopy_bolt_${ci + 1}`, boltGeo, matIron);
    bolt.position.set(
      Math.cos(ang) * (L.rCanopy * 0.76),
      L.canopyBaseY + 0.044 * S,
      Math.sin(ang) * (L.rCanopy * 0.76)
    );
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 14. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_lamp_body',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}