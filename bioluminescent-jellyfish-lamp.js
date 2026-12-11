// Asset: bioluminescent_jellyfish_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Sculptural seaside bioluminescent jellyfish lamp with Nautilus-scroll bronze post,
// double-walled translucent bell, glowing core ribs, trailing tentacles, and optional mini bud lantern.

export const meta = {
  id: 'bioluminescent_jellyfish_lamp',
  name: 'Bioluminescent Jellyfish Lamp',
  pack: 'lighting_lamps',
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
  affordances: ['placeable_floor', 'light_source', 'day_night_glow', 'customizable_colorway'],
  sceneTags: ['lamp', 'jellyfish', 'bioluminescent', 'underwater', 'lighting', 'fantasy', 'coastal'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Base pedestal front floor anchor for coastal scatter or tidepool props',
    top_stack: 'Upper Nautilus finial crest for small perched props or ambient VFX',
    slot_1: 'Beneath the primary jellyfish bell for floating bioluminescent spore VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'abyssal_cyan',
      options: ['abyssal_cyan', 'coral_magenta', 'amber_tide']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lampHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.55,
      min: 2.10,
      max: 3.15,
      step: 0.15
    },
    bellRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.48,
      step: 0.02
    },
    hasMiniJelly: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCoralBase: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Abyssal Cyan Lamp',
      values: { colorway: 'abyssal_cyan', accentColor: '', lampHeight: 2.55, bellRadius: 0.36, hasMiniJelly: true, hasCoralBase: true, nightMode: false }
    },
    compact_min: {
      label: 'Compact Pier Lantern',
      values: { colorway: 'amber_tide', accentColor: '', lampHeight: 2.10, bellRadius: 0.28, hasMiniJelly: false, hasCoralBase: false, nightMode: false }
    },
    grand_max: {
      label: 'Grand Reef Luminaire',
      values: { colorway: 'coral_magenta', accentColor: '', lampHeight: 3.15, bellRadius: 0.48, hasMiniJelly: true, hasCoralBase: true, nightMode: false }
    },
    night_or_state: {
      label: 'Midnight Biolume Glow',
      values: { colorway: 'abyssal_cyan', accentColor: '#00E5FF', lampHeight: 2.70, bellRadius: 0.40, hasMiniJelly: true, hasCoralBase: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Single Amber Beacon',
      values: { colorway: 'amber_tide', accentColor: '#FF9E2C', lampHeight: 2.85, bellRadius: 0.44, hasMiniJelly: false, hasCoralBase: true, nightMode: false }
    }
  },
  relatedAssets: [
    'coral_reef_lantern_post',
    'abyssal_pearl_table_lamp',
    'nautilus_wall_sconce',
    'deep_sea_tide_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['abyssal_cyan', 'coral_magenta', 'amber_tide'], 'abyssal_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lampHeight = clamp(options.lampHeight, 2.10, 3.15, 2.55);
  const bellRadius = clamp(options.bellRadius, 0.28, 0.48, 0.36);
  const hasMiniJelly = options.hasMiniJelly !== undefined ? Boolean(options.hasMiniJelly) : true;
  const hasCoralBase = options.hasCoralBase !== undefined ? Boolean(options.hasCoralBase) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, lampHeight, bellRadius, hasMiniJelly, hasCoralBase, nightMode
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
    abyssal_cyan: {
      stone: '#525C68',
      iron: '#2F3B47',
      brass: '#D4A24C',
      coral: '#C95B6B',
      bellGlass: '#8FD3F4',
      bioCore: '#00E5FF',
      bioTentacle: '#5CE6FF'
    },
    coral_magenta: {
      stone: '#5E5666',
      iron: '#393244',
      brass: '#DFA957',
      coral: '#E07A5F',
      bellGlass: '#F4A6D7',
      bioCore: '#FF3B6B',
      bioTentacle: '#FF7EB3'
    },
    amber_tide: {
      stone: '#665E54',
      iron: '#3B3630',
      brass: '#D9A045',
      coral: '#3B8C75',
      bellGlass: '#F7D294',
      bioCore: '#FF9E2C',
      bioTentacle: '#FFC56E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.abyssal_cyan;
  const bioHex = resolveHex(accentColor, pal.bioCore);
  const bellTintHex = resolveHex(accentColor, pal.bellGlass);

  const S = lampHeight / 2.55;
  const rBase = 0.34 * S;
  const baseH = 0.36 * S;
  const rStemBot = 0.068 * S;
  const rStemTop = 0.036 * S;
  const crookReachZ = 0.52 * S + (bellRadius - 0.36) * 0.65;
  const crookPeakY = lampHeight;
  const hookY = lampHeight - 0.14 * S;
  const chainLen = 0.13 * S;
  const bellTopY = hookY - chainLen;
  const rBell = bellRadius;
  const bellH = bellRadius * 0.92;
  const rCore = bellRadius * 0.36;
  const miniHookX = -0.34 * S;
  const miniHookY = lampHeight * 0.62;
  const miniHookZ = -0.10 * S;
  const rMiniBell = bellRadius * 0.50;
  const miniBellH = rMiniBell * 0.94;
  const miniChainLen = 0.09 * S;

  const L = strictLayout({
    S, lampHeight, rBase, baseH, rStemBot, rStemTop,
    crookReachZ, crookPeakY, hookY, chainLen, bellTopY,
    rBell, bellH, rCore,
    miniHookX, miniHookY, miniHookZ, rMiniBell, miniBellH, miniChainLen,
    hasMiniJelly, hasCoralBase
  });

  const matStone = makeMat('mat_lamp_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.03,
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_lamp_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.85,
    microKind: 'panel_lines'
  });
  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCoral = makeMat('mat_lamp_coral', 'organic_skin', {
    color: pal.coral,
    roughness: 0.54,
    metalness: 0.04,
    microKind: 'hide_wrinkle'
  });
  const matBellGlass = makeMat('mat_jelly_bell', 'glass_clear', {
    color: bellTintHex,
    roughness: 0.12,
    metalness: 0.10,
    transparent: true,
    opacity: 0.56,
    side: THREE.FrontSide,
    depthWrite: false,
    transparentLayer: 'outer',
    emissive: bioHex,
    emissiveIntensity: nightMode ? 0.55 : 0.10,
    dayEmissive: bioHex,
    dayEmissiveIntensity: 0.10,
    nightEmissive: bioHex,
    nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });
  const matBioCore = makeMat('mat_jelly_core', 'emissive_core', {
    color: bioHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: bioHex,
    emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: bioHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: bioHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matTentacle = makeMat('mat_jelly_tentacle', 'cloth_accent', {
    color: pal.bioTentacle,
    roughness: 0.42,
    metalness: 0.05,
    emissive: bioHex,
    emissiveIntensity: nightMode ? 0.72 : 0.12,
    dayEmissive: bioHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: bioHex,
    nightEmissiveIntensity: 0.72,
    nightUseAccent: true
  });

  registerMaterialEffect(matBioCore, { pulseHz: 0.65, pulseAmpRange: [0.84, 1.16] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.abyssal_cyan;
    const bHex = rHex(applied.accentColor, p.bioCore);
    const gHex = rHex(applied.accentColor, p.bellGlass);
    if (matByName.mat_lamp_stone) matByName.mat_lamp_stone.color.set(p.stone);
    if (matByName.mat_lamp_iron) matByName.mat_lamp_iron.color.set(p.iron);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
    if (matByName.mat_lamp_coral) matByName.mat_lamp_coral.color.set(p.coral);
    if (matByName.mat_jelly_bell) {
      matByName.mat_jelly_bell.color.set(gHex);
      setDayEmissive(matByName.mat_jelly_bell, bHex, 0.10);
      setNightEmissive(matByName.mat_jelly_bell, bHex, 0.55);
    }
    if (matByName.mat_jelly_core) {
      matByName.mat_jelly_core.color.set(bHex);
      setDayEmissive(matByName.mat_jelly_core, bHex, 0.24);
      setNightEmissive(matByName.mat_jelly_core, bHex, 1.65);
    }
    if (matByName.mat_jelly_tentacle) {
      matByName.mat_jelly_tentacle.color.set(p.bioTentacle);
      setDayEmissive(matByName.mat_jelly_tentacle, bHex, 0.12);
      setNightEmissive(matByName.mat_jelly_tentacle, bHex, 0.72);
    }
  });

  // 1. Stepped Tidepool Stone & Bronze Pedestal Base
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBase, 0],
    [L.rBase * 1.02, 0.055 * S],
    [L.rBase * 0.90, 0.085 * S],
    [L.rBase * 0.84, 0.14 * S],
    [L.rBase * 0.66, 0.20 * S],
    [L.rBase * 0.54, L.baseH * 0.88],
    [L.rBase * 0.42, L.baseH],
    [0, L.baseH]
  ], 12, null, 28));
  const plinthMesh = markNamedPart(makeMesh('lamp_plinth_base', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.baseH - 0.03 * S],
    [L.rBase * 0.46, L.baseH - 0.03 * S],
    [L.rBase * 0.50, L.baseH + 0.02 * S],
    [L.rBase * 0.34, L.baseH + 0.075 * S],
    [L.rStemBot * 1.25, L.baseH + 0.11 * S],
    [0, L.baseH + 0.11 * S]
  ], 16));
  const collarBaseMesh = markNamedPart(makeMesh('lamp_base_collar', collarBaseGeo, matBrass));
  animGroup.add(collarBaseMesh);
  collarBaseGeo.dispose();

  const buttressPts = [
    [0, 0],
    [0.13 * S, 0],
    [0.12 * S, 0.07 * S],
    [0.055 * S, 0.24 * S],
    [0, 0.28 * S]
  ];
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.044 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const fin = makeMesh(`base_buttress_${i + 1}`, buttressGeo, matIron);
    fin.position.set(Math.cos(ang) * (L.rBase * 0.52), 0.02 * S, Math.sin(ang) * (L.rBase * 0.52));
    fin.rotation.y = -ang;
    animGroup.add(fin);

    const riv = makeMesh(`base_rivet_${i + 1}`, rivetGeo, matBrass);
    riv.position.set(Math.cos(ang) * (L.rBase * 0.47), L.baseH + 0.02 * S, Math.sin(ang) * (L.rBase * 0.47));
    animGroup.add(riv);
  }
  buttressGeo.dispose();

  // Front Brass Dimmer Dial + Nautical Plaque & Back Inspection Hatch
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.075 * S, 0.036 * S, 0.008 * S, 2, 2.4));
  const frontPlaque = markNamedPart(makeMesh('lamp_front_plaque', plaqueGeo, matBrass));
  frontPlaque.position.set(0, 0.145 * S, L.rBase * 0.72);
  frontPlaque.rotation.x = -0.18;
  animGroup.add(frontPlaque);

  const matPlaqueDecal = makeCanvasDecal('mat_lamp_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#24303B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D388';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LUMINA VII', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('lamp_plaque_label', frontPlaque, matPlaqueDecal, [0.132 * S, 0.056 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: frontPlaque
  });

  const rearHatch = makeMesh('lamp_rear_service_hatch', plaqueGeo, matIron);
  rearHatch.position.set(0, 0.145 * S, -L.rBase * 0.72);
  rearHatch.rotation.x = 0.18;
  animGroup.add(rearHatch);
  plaqueGeo.dispose();

  const dialCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.042 * S, 0],
    [0.044 * S, 0.022 * S],
    [0.038 * S, 0.028 * S],
    [0, 0.028 * S]
  ], 16));
  const dimmerDial = markNamedPart(makeMesh('lamp_dimmer_dial', dialCapGeo, matBrass));
  dimmerDial.position.set(0, L.baseH * 0.80, L.rBase * 0.56);
  dimmerDial.rotation.x = Math.PI * 0.5 - 0.18;
  animGroup.add(dimmerDial);
  dialCapGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_lamp_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#1E2A33';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.74, Math.PI * 0.75, Math.PI * 2.1);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F2D388';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.55, cy - r * 0.35);
    ctx2d.stroke();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.25, metalness: 0.20 });
  mountSurfaceDecal('lamp_dial_face', dimmerDial, matDialDecal, [0.066 * S, 0.066 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: dimmerDial
  });

  // Optional Sculpted Coral & Sea-Crystal Base Accents (structure knob)
  if (L.hasCoralBase) {
    const coralSpecs = [
      { id: 1, x: -0.20 * S, z: 0.15 * S, h: 0.22 * S, r: 0.032 * S, leanX: -0.05 * S, leanZ: 0.04 * S },
      { id: 2, x: 0.21 * S, z: 0.11 * S, h: 0.18 * S, r: 0.028 * S, leanX: 0.05 * S, leanZ: 0.03 * S },
      { id: 3, x: 0.16 * S, z: -0.20 * S, h: 0.20 * S, r: 0.030 * S, leanX: 0.04 * S, leanZ: -0.05 * S }
    ];
    for (const c of coralSpecs) {
      const branchGeo = makeTaperedTube([
        [c.x, 0.04 * S, c.z],
        [c.x + c.leanX * 0.5, 0.04 * S + c.h * 0.55, c.z + c.leanZ * 0.5],
        [c.x + c.leanX, 0.04 * S + c.h, c.z + c.leanZ]
      ], [c.r, c.r * 0.72, c.r * 0.36], 10, 8);
      const branch = makeMesh(`base_coral_branch_${c.id}`, branchGeo, matCoral);
      animGroup.add(branch);
      branchGeo.dispose();

      const forkGeo = makeTaperedTube([
        [c.x + c.leanX * 0.45, 0.04 * S + c.h * 0.45, c.z + c.leanZ * 0.45],
        [c.x + c.leanX * 1.15 + 0.03 * S, 0.04 * S + c.h * 0.85, c.z + c.leanZ * 0.85]
      ], [c.r * 0.65, c.r * 0.28], 8, 7);
      const fork = makeMesh(`base_coral_fork_${c.id}`, forkGeo, matCoral);
      animGroup.add(fork);
      forkGeo.dispose();
    }

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
    for (const [ci, cx, cy, cz, ry] of [
      [1, -0.15 * S, 0.11 * S, 0.21 * S, 0.4],
      [2, 0.18 * S, 0.10 * S, 0.17 * S, 1.3]
    ]) {
      const crys = makeMesh(`base_bio_crystal_${ci}`, crystalGeo, matBioCore, false);
      crys.position.set(cx, cy, cz);
      crys.scale.set(0.75, 1.45, 0.75);
      crys.rotation.set(0.18 * (ci === 1 ? 1 : -1), ry, 0.16 * (ci === 1 ? 1 : -1));
      animGroup.add(crys);
    }
    crystalGeo.dispose();
  }

  // 2. Sweeping Nautilus-Scroll Cast-Iron Lamp Post & Brass Finial Rings
  const stemPts = [
    [0, L.baseH + 0.04 * S, 0],
    [0, L.lampHeight * 0.36, -0.04 * S],
    [0, L.lampHeight * 0.68, -0.06 * S],
    [0, L.lampHeight * 0.88, 0.04 * S],
    [0, L.crookPeakY, L.crookReachZ * 0.56],
    [0, L.crookPeakY - 0.04 * S, L.crookReachZ * 0.94],
    [0, L.hookY + 0.02 * S, L.crookReachZ]
  ];
  const stemGeo = makeTaperedTube(stemPts, [
    L.rStemBot, L.rStemBot * 0.86, L.rStemBot * 0.72, L.rStemBot * 0.62,
    L.rStemTop * 1.15, L.rStemTop * 0.96, L.rStemTop * 0.82
  ], 28, 12);
  const stemMesh = markNamedPart(makeMesh('lamp_crook_post', stemGeo, matIron));
  animGroup.add(stemMesh);
  stemGeo.dispose();

  // Mid-stem brass bands + ornate scroll brace
  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.028 * S],
    [L.rStemBot * 1.12, -0.028 * S],
    [L.rStemBot * 1.28, 0],
    [L.rStemBot * 1.12, 0.028 * S],
    [0, 0.028 * S]
  ], 14));
  for (const [bi, by, bz, sc] of [
    [1, L.lampHeight * 0.36, -0.04 * S, 0.92],
    [2, L.lampHeight * 0.68, -0.06 * S, 0.80]
  ]) {
    const band = makeMesh(`stem_brass_band_${bi}`, bandGeo, matBrass);
    band.position.set(0, by, bz);
    band.scale.set(sc, 1, sc);
    animGroup.add(band);
  }
  bandGeo.dispose();

  const scrollBraceGeo = makeTaperedTube([
    [0, L.lampHeight * 0.76, -0.04 * S],
    [0, L.lampHeight * 0.82, 0.14 * S],
    [0, L.lampHeight * 0.91, L.crookReachZ * 0.52],
    [0, L.crookPeakY - 0.03 * S, L.crookReachZ * 0.68]
  ], [0.022 * S, 0.020 * S, 0.018 * S, 0.015 * S], 18, 8);
  const scrollBrace = markNamedPart(makeMesh('lamp_scroll_brace', scrollBraceGeo, matBrass));
  animGroup.add(scrollBrace);
  scrollBraceGeo.dispose();

  const curlAccentGeo = makeTaperedTube([
    [0, L.lampHeight * 0.82, 0.14 * S],
    [0, L.lampHeight * 0.77, 0.24 * S],
    [0, L.lampHeight * 0.79, 0.30 * S],
    [0, L.lampHeight * 0.84, 0.25 * S]
  ], [0.016 * S, 0.014 * S, 0.012 * S, 0.009 * S], 14, 7);
  const curlAccent = makeMesh('lamp_nautilus_curl', curlAccentGeo, matBrass);
  animGroup.add(curlAccent);
  curlAccentGeo.dispose();

  // Top finial spire on crook peak
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.046 * S, 0.026 * S],
    [0.026 * S, 0.068 * S],
    [0.010 * S, 0.125 * S],
    [0, 0.145 * S]
  ], 12));
  const topFinial = markNamedPart(makeMesh('lamp_top_finial', finialGeo, matBrass));
  topFinial.position.set(0, L.crookPeakY + 0.018 * S, L.crookReachZ * 0.56);
  animGroup.add(topFinial);
  finialGeo.dispose();

  // Suspension ring & chain bridge connecting crook tip to jellyfish crown (zero floating)
  const hookRing = makeMesh('lamp_hook_ring', new THREE.TorusGeometry(0.032 * S, 0.009 * S, 8, 14), matBrass);
  hookRing.position.set(0, L.hookY, L.crookReachZ);
  animGroup.add(hookRing);

  makeStrutBetween(
    'lamp_suspension_rod',
    [0, L.hookY, L.crookReachZ],
    [0, L.bellTopY - 0.02 * S, L.crookReachZ],
    [0.012 * S, 0.012 * S],
    matBrass,
    { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
  );

  // Helper: Build a Bioluminescent Jellyfish Bell Assembly under a pivot
  const buildJellyfishAssembly = (prefix, parentPivot, rB, hB, isMain) => {
    // Brass crown cap
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.035 * S],
      [rB * 0.24, 0.030 * S],
      [rB * 0.42, 0.004 * S],
      [rB * 0.46, -0.024 * S],
      [rB * 0.30, -0.036 * S],
      [0, -0.036 * S]
    ], 16));
    const capMesh = markNamedPart(makeMesh(`${prefix}_crown_cap`, capGeo, matBrass));
    parentPivot.add(capMesh);
    capGeo.dispose();

    // Crown rivets (1.5x chunky vinyl hardware)
    const nRivets = isMain ? 6 : 4;
    for (let i = 0; i < nRivets; i++) {
      const a = (i / nRivets) * Math.PI * 2;
      const rv = makeMesh(`${prefix}_crown_rivet_${i + 1}`, rivetGeo, matBrass);
      rv.position.set(Math.cos(a) * rB * 0.42, -0.010 * S, Math.sin(a) * rB * 0.42);
      if (!isMain) rv.scale.setScalar(0.75);
      parentPivot.add(rv);
    }

    // Double-walled watertight translucent jellyfish umbrella bell
    const bellProfile = [
      [0, 0.005 * S],
      [rB * 0.36, -hB * 0.04],
      [rB * 0.74, -hB * 0.22],
      [rB * 0.96, -hB * 0.52],
      [rB * 1.04, -hB * 0.80],
      [rB * 0.98, -hB * 0.98],
      [rB * 0.90, -hB * 1.00],
      [rB * 0.88, -hB * 0.78],
      [rB * 0.78, -hB * 0.46],
      [rB * 0.56, -hB * 0.22],
      [0, -hB * 0.14]
    ];
    const bellGeo = makeLatheProfile(bellProfile, isMain ? 24 : 18);
    const bellMesh = markNamedPart(makeMesh(`${prefix}_bell_dome`, bellGeo, matBellGlass, false));
    parentPivot.add(bellMesh);
    bellGeo.dispose();

    // Inner glowing bioluminescent core (4-lobe sculpted lantern heart)
    const coreGeo = makeSmoothBlob(rB * 0.36, {
      wSeg: 14, hSeg: 10, amp: 0.12, freq: 3.5, scaleX: 1.0, scaleY: 1.12, scaleZ: 1.0, seed: isMain ? 11 : 23
    });
    const coreMesh = markNamedPart(makeMesh(`${prefix}_bio_core`, coreGeo, matBioCore, false));
    coreMesh.position.set(0, -hB * 0.46, 0);
    parentPivot.add(coreMesh);
    coreGeo.dispose();

    // Brass internal stem anchoring core to crown cap
    makeStrutBetween(
      `${prefix}_core_stem`,
      [0, -0.01 * S, 0],
      [0, -hB * 0.46, 0],
      [0.011 * S, 0.009 * S],
      matBrass,
      { embed: 0.015 * S, radialSeg: 8, parent: parentPivot }
    );

    // Radial bioluminescent dome ribs hugging inside the bell
    const ribCount = isMain ? 6 : 4;
    for (let i = 0; i < ribCount; i++) {
      const a = (i / ribCount) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const ribGeo = makeTaperedTube([
        [ca * rB * 0.24, -hB * 0.06, sa * rB * 0.24],
        [ca * rB * 0.64, -hB * 0.28, sa * rB * 0.64],
        [ca * rB * 0.86, -hB * 0.62, sa * rB * 0.86],
        [ca * rB * 0.90, -hB * 0.94, sa * rB * 0.90]
      ], [0.014 * S, 0.012 * S, 0.010 * S, 0.008 * S], 10, 6);
      const ribMesh = makeMesh(`${prefix}_bio_rib_${i + 1}`, ribGeo, matBioCore, false);
      parentPivot.add(ribMesh);
      ribGeo.dispose();
    }

    // Lush central ruffled oral arms (ribbon profile)
    const armCount = isMain ? 4 : 3;
    const armLen = hB * (isMain ? 2.15 : 1.85);
    for (let i = 0; i < armCount; i++) {
      const a = (i / armCount) * Math.PI * 2 + 0.35;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const rOff = rB * 0.22;
      const sway = (rand() - 0.5) * 0.04 * S;
      const armGeo = makeTaperedTube([
        [ca * rOff, -hB * 0.52, sa * rOff],
        [ca * (rOff + 0.035 * S) + sway, -hB * 0.52 - armLen * 0.35, sa * (rOff + 0.035 * S)],
        [ca * (rOff - 0.025 * S) - sway, -hB * 0.52 - armLen * 0.70, sa * (rOff - 0.025 * S)],
        [ca * (rOff + 0.015 * S), -hB * 0.52 - armLen, sa * (rOff + 0.015 * S)]
      ], [0.026 * S, 0.022 * S, 0.015 * S, 0.006 * S], 14, 6, {
        profile: 'ribbon',
        aspect: 0.38,
        normalHint: [ca, 0, sa]
      });
      const armMesh = makeMesh(`${prefix}_oral_arm_${i + 1}`, armGeo, matTentacle, false);
      parentPivot.add(armMesh);
      armGeo.dispose();
    }

    // Outer trailing tentacles with glowing tip beads
    const tentCount = isMain ? 6 : 4;
    const tentLen = hB * (isMain ? 1.85 : 1.55);
    const beadGeo = new THREE.SphereGeometry(isMain ? 0.016 * S : 0.012 * S, 8, 6);
    for (let i = 0; i < tentCount; i++) {
      const a = (i / tentCount) * Math.PI * 2 + Math.PI / tentCount;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const rStart = rB * 0.80;
      const waveOut = (i % 2 === 0 ? 1 : -1) * 0.045 * S;
      const tipX = ca * (rStart * 0.65) + waveOut * 0.5;
      const tipY = -hB * 0.88 - tentLen * (0.86 + 0.14 * (i % 2));
      const tipZ = sa * (rStart * 0.65) - waveOut * 0.5;

      const tentGeo = makeTaperedTube([
        [ca * rStart, -hB * 0.84, sa * rStart],
        [ca * (rStart * 0.90) + waveOut, -hB * 0.88 - tentLen * 0.35, sa * (rStart * 0.90)],
        [ca * (rStart * 0.76) - waveOut * 0.6, -hB * 0.88 - tentLen * 0.68, sa * (rStart * 0.76) + waveOut * 0.5],
        [tipX, tipY, tipZ]
      ], [0.010 * S, 0.008 * S, 0.006 * S, 0.004 * S], 12, 6);
      const tentMesh = makeMesh(`${prefix}_tentacle_${i + 1}`, tentGeo, matTentacle, false);
      parentPivot.add(tentMesh);
      tentGeo.dispose();

      const bead = makeMesh(`${prefix}_tentacle_bead_${i + 1}`, beadGeo, matBioCore, false);
      bead.position.set(tipX, tipY, tipZ);
      parentPivot.add(bead);
    }
    beadGeo.dispose();
  };

  // 3. Primary Jellyfish Bell Pivot (beacon_core)
  const beaconCore = markNamedPart(mountPivotAtLocal('beacon_core', animGroup, [0, L.bellTopY, L.crookReachZ], {
    role: 'lantern_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-12, 12], z: [-12, 12] },
    idleMotion: { swayAmpDeg: 3.5, swayHz: 0.45 }
  }));
  buildJellyfishAssembly('jelly_main', beaconCore, L.rBell, L.bellH, true);

  // 4. Optional Secondary Side Scroll Arm & Mini Jellyfish Bud Lantern (structure knob)
  if (L.hasMiniJelly) {
    const miniArmGeo = makeTaperedTube([
      [0, L.lampHeight * 0.54, -0.05 * S],
      [L.miniHookX * 0.48, L.miniHookY + 0.06 * S, L.miniHookZ * 0.6],
      [L.miniHookX * 0.92, L.miniHookY + 0.04 * S, L.miniHookZ],
      [L.miniHookX, L.miniHookY, L.miniHookZ]
    ], [0.026 * S, 0.022 * S, 0.018 * S, 0.014 * S], 16, 8);
    const miniArmMesh = markNamedPart(makeMesh('lamp_mini_arm', miniArmGeo, matIron));
    animGroup.add(miniArmMesh);
    miniArmGeo.dispose();

    const miniRing = makeMesh('lamp_mini_hook_ring', new THREE.TorusGeometry(0.022 * S, 0.007 * S, 8, 12), matBrass);
    miniRing.position.set(L.miniHookX, L.miniHookY - 0.012 * S, L.miniHookZ);
    animGroup.add(miniRing);

    const miniTopY = L.miniHookY - L.miniChainLen;
    makeStrutBetween(
      'lamp_mini_suspension_rod',
      [L.miniHookX, L.miniHookY - 0.01 * S, L.miniHookZ],
      [L.miniHookX, miniTopY - 0.015 * S, L.miniHookZ],
      [0.008 * S, 0.008 * S],
      matBrass,
      { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );

    const miniPivot = markNamedPart(mountPivotAtLocal('mini_beacon_pivot', animGroup, [L.miniHookX, miniTopY, L.miniHookZ], {
      role: 'lantern_sway',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-15, 15], z: [-15, 15] },
      idleMotion: { swayAmpDeg: 4.5, swayHz: 0.58 }
    }));
    buildJellyfishAssembly('jelly_mini', miniPivot, L.rMiniBell, L.miniBellH, false);
  }

  rivetGeo.dispose();

  // 5. Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.rBase + 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.crookPeakY + 0.16 * S, L.crookReachZ * 0.56], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', beaconCore, [0, -L.bellH * 1.15, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addAutoCollider([plinthMesh, collarBaseMesh], {
    name: 'col_lamp_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([stemMesh, beaconCore], {
    name: 'col_lamp_upper',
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