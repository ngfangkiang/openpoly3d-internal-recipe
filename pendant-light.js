// Asset: pendant_light | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Industrial brass & artisan ceramic ceiling pendant light with linked suspension chain,
// turned wood accent collar, rotary dimmer key, ST64 Edison filament bulb, and optional wire guard cage.

export const meta = {
  id: 'pendant_light',
  name: 'Stylized Pendant Light',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_ceiling', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['lighting', 'lamp', 'pendant', 'ceiling', 'interior', 'industrial', 'edison'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of ceiling rose canopy for ceiling beam or junction box attachment',
    interior_socket: 'Center of Edison bulb filament core for dynamic light or glow VFX attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_brass',
      options: ['warm_brass', 'matte_obsidian', 'sage_ceramic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dropLength: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.45,
      max: 1.35,
      step: 0.05
    },
    shadeWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.34,
      max: 0.68,
      step: 0.02
    },
    hasWireCage: {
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
      label: 'Warm Brass Workshop',
      values: { colorway: 'warm_brass', accentColor: '', dropLength: 0.78, shadeWidth: 0.46, hasWireCage: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sage Cafe',
      values: { colorway: 'sage_ceramic', accentColor: '', dropLength: 0.48, shadeWidth: 0.34, hasWireCage: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Industrial High-Bay',
      values: { colorway: 'matte_obsidian', accentColor: '', dropLength: 1.25, shadeWidth: 0.64, hasWireCage: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Warm Edison Night Glow',
      values: { colorway: 'warm_brass', accentColor: '#FF9E2C', dropLength: 0.85, shadeWidth: 0.50, hasWireCage: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Obsidian Shade',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', dropLength: 0.65, shadeWidth: 0.58, hasWireCage: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_wall_sconce',
    'industrial_floor_lamp',
    'edison_table_lantern',
    'vintage_ceiling_fan'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_brass', 'matte_obsidian', 'sage_ceramic'], 'warm_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dropLength = clamp(options.dropLength, 0.45, 1.35, 0.78);
  const shadeWidth = clamp(options.shadeWidth, 0.34, 0.68, 0.46);
  const hasWireCage = options.hasWireCage !== undefined ? Boolean(options.hasWireCage) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, dropLength, shadeWidth, hasWireCage, nightMode, scale: scaleVal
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
    warm_brass: {
      shade: '#C89643',
      shadeRough: 0.30,
      shadeMetal: 0.54,
      shadeHdrMetal: 0.88,
      inner: '#FFF3D6',
      brass: '#D8A84E',
      darkMetal: '#393E46',
      wood: '#7A4E2B',
      cord: '#2F2C2A',
      glow: '#FF9E2C'
    },
    matte_obsidian: {
      shade: '#343942',
      shadeRough: 0.44,
      shadeMetal: 0.36,
      shadeHdrMetal: 0.62,
      inner: '#E8B878',
      brass: '#CE964A',
      darkMetal: '#272B33',
      wood: '#5E3B22',
      cord: '#24262B',
      glow: '#FFB347'
    },
    sage_ceramic: {
      shade: '#6E8E78',
      shadeRough: 0.32,
      shadeMetal: 0.06,
      shadeHdrMetal: 0.12,
      inner: '#FFF8EC',
      brass: '#D4A24C',
      darkMetal: '#464C54',
      wood: '#9C6B3F',
      cord: '#4A433B',
      glow: '#FFD27A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rShade = shadeWidth * 0.5 * S;
  const shadeH = Math.max(0.18 * S, rShade * 1.04);
  const neckH = 0.095 * S;
  const cordLen = dropLength * S;
  const canopyH = 0.056 * S;
  const rCanopy = 0.086 * S;
  const cageDrop = hasWireCage ? 0.092 * S : 0;
  const shadeRimY = cageDrop + 0.014 * S;
  const shadeTopY = shadeRimY + shadeH;
  const neckTopY = shadeTopY + neckH;
  const swivelY = neckTopY + cordLen;
  const canopyTopY = swivelY + canopyH;
  const rBulb = Math.min(0.052 * S, rShade * 0.28);
  const bulbCenterY = shadeRimY + shadeH * 0.24;
  const rVent = Math.max(0.056 * S, rShade * 0.29);
  const chainLinkCount = clampInt(Math.round(cordLen / (0.048 * S)), 6, 22, 12);

  const L = strictLayout({
    S,
    rShade,
    shadeH,
    neckH,
    cordLen,
    canopyH,
    rCanopy,
    cageDrop,
    shadeRimY,
    shadeTopY,
    neckTopY,
    swivelY,
    canopyTopY,
    rBulb,
    bulbCenterY,
    rVent,
    chainLinkCount
  });

  const matShade = makeMat('mat_pendant_shade', 'primary_surface', {
    color: pal.shade,
    roughness: pal.shadeRough,
    metalness: pal.shadeMetal,
    hdrMetalness: pal.shadeHdrMetal,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matInner = makeMat('mat_pendant_inner', 'secondary_trim', {
    color: pal.inner,
    roughness: 0.64,
    metalness: 0.04,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.34 : 0.02,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.02,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.34,
    nightUseAccent: true
  });
  const matBrass = makeMat('mat_pendant_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_pendant_dark_metal', 'metal_hardware', {
    color: pal.darkMetal,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matWood = makeMat('mat_pendant_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood'
  });
  const matCord = makeMat('mat_pendant_cord', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_pendant_glass', 'glass_clear', {
    color: '#FFF9EC',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matFilament = makeMat('mat_pendant_filament', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 2.15 : 0.42,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 2.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pendant_shade) {
      matByName.mat_pendant_shade.color.set(p.shade);
      setBasePbr(matByName.mat_pendant_shade, {
        roughness: p.shadeRough,
        metalness: p.shadeMetal,
        hdrMetalness: p.shadeHdrMetal
      });
    }
    if (matByName.mat_pendant_inner) {
      matByName.mat_pendant_inner.color.set(p.inner);
      setDayEmissive(matByName.mat_pendant_inner, gHex, 0.02);
      setNightEmissive(matByName.mat_pendant_inner, gHex, 0.34);
    }
    if (matByName.mat_pendant_brass) matByName.mat_pendant_brass.color.set(p.brass);
    if (matByName.mat_pendant_dark_metal) matByName.mat_pendant_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_pendant_wood) matByName.mat_pendant_wood.color.set(p.wood);
    if (matByName.mat_pendant_cord) matByName.mat_pendant_cord.color.set(p.cord);
    if (matByName.mat_pendant_filament) {
      matByName.mat_pendant_filament.color.set(gHex);
      setDayEmissive(matByName.mat_pendant_filament, gHex, 0.42);
      setNightEmissive(matByName.mat_pendant_filament, gHex, 2.15);
    }
  });

  const radialMain = lodSeg(28, 18);
  const radialSmall = lodSeg(16, 10);

  // ---- 1. Ceiling Rose Canopy (Static at top of fixture) ----
  const canopyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCanopy * 0.24, 0],
    [L.rCanopy * 0.30, L.canopyH * 0.16],
    [L.rCanopy * 0.56, L.canopyH * 0.32],
    [L.rCanopy * 0.88, L.canopyH * 0.58],
    [L.rCanopy * 0.96, L.canopyH * 0.80],
    [L.rCanopy * 1.00, L.canopyH * 0.86],
    [L.rCanopy * 1.00, L.canopyH],
    [0, L.canopyH]
  ], radialMain));
  const canopyMesh = markNamedPart(makeMesh('pendant_canopy_rose', canopyGeo, matDarkMetal));
  canopyMesh.position.set(0, L.swivelY, 0);
  animGroup.add(canopyMesh);
  canopyGeo.dispose();

  const canopyTrimGeo = makeLatheProfile([
    [0, 0],
    [L.rCanopy * 1.06, 0],
    [L.rCanopy * 1.06, 0.010 * S],
    [L.rCanopy * 0.94, 0.014 * S],
    [0, 0.014 * S]
  ], radialMain);
  const canopyTrim = makeMesh('pendant_canopy_flange', canopyTrimGeo, matBrass);
  canopyTrim.position.set(0, L.canopyTopY - 0.013 * S, 0);
  animGroup.add(canopyTrim);
  canopyTrimGeo.dispose();

  const screwGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (let i = 0; i < 3; i++) {
    const ang = (i / 3) * Math.PI * 2 + Math.PI * 0.18;
    const screw = makeMesh(`pendant_canopy_screw_${i + 1}`, screwGeo, matBrass);
    screw.scale.set(1, 0.65, 1);
    screw.position.set(
      Math.cos(ang) * L.rCanopy * 0.78,
      L.swivelY + L.canopyH * 0.46,
      Math.sin(ang) * L.rCanopy * 0.78
    );
    animGroup.add(screw);
  }
  screwGeo.dispose();

  const swivelCollarGeo = makeLatheProfile([
    [0, -0.016 * S],
    [0.018 * S, -0.016 * S],
    [0.022 * S, -0.004 * S],
    [0.024 * S, 0.012 * S],
    [0, 0.012 * S]
  ], radialSmall);
  const swivelCollar = makeMesh('pendant_canopy_swivel', swivelCollarGeo, matBrass);
  swivelCollar.position.set(0, L.swivelY + 0.004 * S, 0);
  animGroup.add(swivelCollar);
  swivelCollarGeo.dispose();

  // ---- 2. Pendulum Pivot (Zeroed Rest Pose, subtle sway DOF) ----
  const pendulumPivot = markNamedPart(mountPivotAtLocal('pendulum_pivot', animGroup, [0, L.swivelY, 0], {
    role: 'pendulum_sway',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 18], z: [-18, 18] },
    idleMotion: { swayAmpDeg: 2.2, swayHz: 0.42 }
  }));

  const localNeckTopY = L.neckTopY - L.swivelY;
  const localShadeTopY = L.shadeTopY - L.swivelY;
  const localShadeRimY = L.shadeRimY - L.swivelY;
  const localBulbY = L.bulbCenterY - L.swivelY;

  // Suspension braided power cord (continuous physical bridge from canopy to shade neck)
  const cordPts = [
    [0, 0.012 * S, 0],
    [0.004 * S, -L.cordLen * 0.25, 0.003 * S],
    [-0.003 * S, -L.cordLen * 0.55, -0.003 * S],
    [0.002 * S, -L.cordLen * 0.80, 0.002 * S],
    [0, localNeckTopY - 0.024 * S, 0]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.0068 * S, lodSeg(20, 12), 8, { capEnds: true });
  const cordMesh = markNamedPart(makeMesh('pendant_power_cord', cordGeo, matCord));
  pendulumPivot.add(cordMesh);
  cordGeo.dispose();

  // Interlocking brass suspension chain links wrapping the cord
  const linkStep = (L.cordLen - 0.024 * S) / L.chainLinkCount;
  const linkMajorR = Math.max(0.012 * S, linkStep * 0.58);
  const linkTubeR = 0.0042 * S;
  const chainLinkGeo = new THREE.TorusGeometry(linkMajorR, linkTubeR, 6, 12);
  for (let i = 0; i < L.chainLinkCount; i++) {
    const ly = -0.012 * S - (i + 0.5) * linkStep;
    const link = makeMesh(`pendant_chain_link_${i + 1}`, chainLinkGeo, matBrass);
    link.scale.set(0.68, 1.12, 0.68);
    link.rotation.y = (i % 2 === 0) ? 0 : Math.PI * 0.5;
    link.position.set(0, ly, 0);
    pendulumPivot.add(link);
  }
  chainLinkGeo.dispose();

  // ---- 3. Upper Bail, Turned Wood Accent & Heat-Vent Housing ----
  const bailLoopGeo = new THREE.TorusGeometry(0.019 * S, 0.0052 * S, 8, 14);
  const bailLoop = makeMesh('pendant_bail_loop', bailLoopGeo, matBrass);
  bailLoop.position.set(0, localNeckTopY + 0.008 * S, 0);
  pendulumPivot.add(bailLoop);
  bailLoopGeo.dispose();

  const woodCollarH = L.neckH * 0.52;
  const woodGeo = makeLatheProfile([
    [0, 0],
    [L.rVent * 0.72, 0],
    [L.rVent * 0.86, woodCollarH * 0.28],
    [L.rVent * 0.82, woodCollarH * 0.72],
    [L.rVent * 0.56, woodCollarH * 0.94],
    [L.rVent * 0.42, woodCollarH],
    [0, woodCollarH]
  ], radialMain);
  const woodCollar = markNamedPart(makeMesh('pendant_wood_collar', woodGeo, matWood));
  woodCollar.position.set(0, localNeckTopY - woodCollarH, 0);
  pendulumPivot.add(woodCollar);
  woodGeo.dispose();

  const ventH = L.neckH * 0.62;
  const ventGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.014 * S],
    [L.rVent * 1.12, -0.014 * S],
    [L.rVent * 1.12, ventH * 0.16],
    [L.rVent * 1.00, ventH * 0.24],
    [L.rVent * 0.98, ventH * 0.84],
    [L.rVent * 1.05, ventH * 0.92],
    [L.rVent * 0.88, ventH],
    [0, ventH]
  ], radialMain));
  const ventHousing = markNamedPart(makeMesh('pendant_vent_housing', ventGeo, matBrass));
  ventHousing.position.set(0, localShadeTopY - 0.006 * S, 0);
  pendulumPivot.add(ventHousing);
  ventGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, ventH * 0.58, 0.022 * S, 0.003 * S, 1, 2.5));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const fin = makeMesh(`pendant_vent_fin_${i + 1}`, finGeo, matDarkMetal);
    fin.position.set(
      Math.sin(ang) * (L.rVent * 0.98),
      localShadeTopY + ventH * 0.48,
      Math.cos(ang) * (L.rVent * 0.98)
    );
    fin.rotation.y = ang;
    pendulumPivot.add(fin);
  }
  finGeo.dispose();

  // Front maker's spec plaque + canvas decal (visible in front_34)
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.028 * S, 0.012 * S, 0.003 * S, 1, 2.5));
  const specPlaque = markNamedPart(makeMesh('pendant_spec_plaque', plaqueGeo, matDarkMetal));
  mountOnBounds(specPlaque, ventHousing, '+z', 0.004 * S, [0, 0.004 * S, 0], pendulumPivot);
  plaqueGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_pendant_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8A84E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2CA6B';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LUX-04', w * 0.5, h * 0.42, w - 36);
    ctx2d.fillStyle = '#CFD8E3';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('220V · E27', w * 0.5, h * 0.74, w - 40);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('pendant_spec_label', specPlaque, matSpecDecal, [0.048 * S, 0.022 * S], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: pendulumPivot
  });

  // Asymmetric vintage rotary dimmer key on rear-right (rich back_34 focal detail)
  const switchAng = Math.PI * 0.78;
  const switchDirX = Math.sin(switchAng);
  const switchDirZ = Math.cos(switchAng);
  const switchY = localShadeTopY + ventH * 0.52;
  const switchStemGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.010 * S, -0.012 * S],
    [0.010 * S, 0.018 * S],
    [0.007 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 10);
  const switchStem = makeMesh('pendant_dimmer_stem', switchStemGeo, matBrass);
  switchStem.position.set(switchDirX * L.rVent, switchY, switchDirZ * L.rVent);
  switchStem.rotation.set(Math.PI * 0.5, 0, -switchAng);
  pendulumPivot.add(switchStem);
  switchStemGeo.dispose();

  const keyPaddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.016 * S, -0.008 * S],
    [0.016 * S, -0.008 * S],
    [0.020 * S, 0.008 * S],
    [-0.020 * S, 0.008 * S]
  ], 0.007 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }));
  const dimmerKey = markNamedPart(makeMesh('pendant_dimmer_key', keyPaddleGeo, matDarkMetal));
  dimmerKey.position.set(
    switchDirX * (L.rVent + 0.026 * S),
    switchY,
    switchDirZ * (L.rVent + 0.026 * S)
  );
  dimmerKey.rotation.set(0.22, switchAng, 0);
  pendulumPivot.add(dimmerKey);
  keyPaddleGeo.dispose();

  // ---- 4. Hero Double-Walled Lampshade Dome & Inner Reflector ----
  const wallT = 0.010 * S;
  const shadeOuterPts = [
    [0, L.shadeH],
    [L.rVent * 1.06, L.shadeH],
    [L.rShade * 0.44, L.shadeH * 0.94],
    [L.rShade * 0.62, L.shadeH * 0.78],
    [L.rShade * 0.68, L.shadeH * 0.68],
    [L.rShade * 0.84, L.shadeH * 0.44],
    [L.rShade * 0.96, L.shadeH * 0.16],
    [L.rShade * 1.02, L.shadeH * 0.05],
    [L.rShade * 1.00, 0],
    [L.rShade * 0.94, 0],
    [L.rShade * 0.92, L.shadeH * 0.07],
    [L.rShade * 0.92 - wallT, L.shadeH * 0.16],
    [L.rShade * 0.78 - wallT, L.shadeH * 0.44],
    [L.rShade * 0.56 - wallT, L.shadeH * 0.74],
    [L.rVent * 0.84, L.shadeH * 0.90],
    [0, L.shadeH * 0.90]
  ];
  const shadeOuterGeo = bakeConvexEdgeHighlight(makeLatheProfile(shadeOuterPts, radialMain));
  const shadeOuter = markNamedPart(makeMesh('pendant_shade_outer', shadeOuterGeo, matShade));
  shadeOuter.position.set(0, localShadeRimY, 0);
  pendulumPivot.add(shadeOuter);
  shadeOuterGeo.dispose();

  const innerInset = 0.008 * S;
  const shadeInnerPts = [
    [0, L.shadeH * 0.87],
    [L.rVent * 0.76, L.shadeH * 0.86],
    [L.rShade * 0.54 - wallT - innerInset, L.shadeH * 0.71],
    [L.rShade * 0.75 - wallT - innerInset, L.shadeH * 0.42],
    [L.rShade * 0.90 - wallT - innerInset, L.shadeH * 0.14],
    [L.rShade * 0.92 - wallT - innerInset, L.shadeH * 0.06],
    [L.rShade * 0.90 - wallT - innerInset * 1.6, L.shadeH * 0.06],
    [L.rShade * 0.72 - wallT - innerInset * 1.6, L.shadeH * 0.42],
    [L.rShade * 0.50 - wallT - innerInset * 1.6, L.shadeH * 0.70],
    [0, L.shadeH * 0.84]
  ];
  const shadeInnerGeo = makeLatheProfile(shadeInnerPts, radialMain);
  const shadeInner = markNamedPart(makeMesh('pendant_shade_reflector', shadeInnerGeo, matInner));
  shadeInner.position.set(0, localShadeRimY, 0);
  pendulumPivot.add(shadeInner);
  shadeInnerGeo.dispose();

  // Mid-shoulder brass accent band + 8 rivets (360-degree visual richness)
  const rShoulder = L.rShade * 0.675;
  const shoulderY = localShadeRimY + L.shadeH * 0.68;
  const bandGeo = new THREE.TorusGeometry(rShoulder, 0.0085 * S, 8, radialMain);
  const rimBand = markNamedPart(makeMesh('pendant_shoulder_band', bandGeo, matBrass));
  rimBand.rotation.x = Math.PI * 0.5;
  rimBand.position.set(0, shoulderY, 0);
  pendulumPivot.add(rimBand);
  bandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0072 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const rivet = makeMesh(`pendant_shoulder_rivet_${i + 1}`, rivetGeo, matDarkMetal);
    rivet.position.set(
      Math.cos(ang) * (rShoulder + 0.006 * S),
      shoulderY,
      Math.sin(ang) * (rShoulder + 0.006 * S)
    );
    pendulumPivot.add(rivet);
  }
  rivetGeo.dispose();

  // 4 bottom rim clasp brackets
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.020 * S, 0.004 * S, 1, 2.6));
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const clasp = makeMesh(`pendant_rim_clasp_${i + 1}`, claspGeo, matBrass);
    clasp.position.set(
      Math.sin(ang) * (L.rShade * 0.98),
      localShadeRimY + 0.008 * S,
      Math.cos(ang) * (L.rShade * 0.98)
    );
    clasp.rotation.y = ang;
    pendulumPivot.add(clasp);
  }
  claspGeo.dispose();

  // ---- 5. Edison Bulb & Glowing Filament (`core_pivot`) ----
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', pendulumPivot, [0, localBulbY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const bulbBaseTopY = (localShadeRimY + L.shadeH * 0.88) - localBulbY;
  const bulbNeckY = L.rBulb * 1.18;
  const e27Geo = makeLatheProfile([
    [0, bulbNeckY - 0.008 * S],
    [L.rBulb * 0.44, bulbNeckY - 0.008 * S],
    [L.rBulb * 0.46, bulbNeckY + 0.020 * S],
    [L.rBulb * 0.54, bulbBaseTopY - 0.010 * S],
    [L.rBulb * 0.54, bulbBaseTopY + 0.012 * S],
    [0, bulbBaseTopY + 0.012 * S]
  ], radialSmall);
  const bulbSocket = markNamedPart(makeMesh('pendant_bulb_socket', e27Geo, matBrass));
  corePivot.add(bulbSocket);
  e27Geo.dispose();

  const bulbGlassGeo = makeLatheProfile([
    [0, -L.rBulb * 1.25],
    [L.rBulb * 0.34, -L.rBulb * 1.18],
    [L.rBulb * 0.78, -L.rBulb * 0.85],
    [L.rBulb * 1.00, -L.rBulb * 0.25],
    [L.rBulb * 0.92, L.rBulb * 0.32],
    [L.rBulb * 0.62, L.rBulb * 0.80],
    [L.rBulb * 0.44, bulbNeckY],
    [0, bulbNeckY]
  ], radialMain);
  const bulbGlass = markNamedPart(makeMesh('pendant_bulb_glass', bulbGlassGeo, matGlass, false));
  bulbGlass.renderOrder = 10;
  corePivot.add(bulbGlass);
  bulbGlassGeo.dispose();

  const stemGeo = makeLatheProfile([
    [0, -L.rBulb * 0.55],
    [L.rBulb * 0.10, -L.rBulb * 0.55],
    [L.rBulb * 0.14, L.rBulb * 0.25],
    [L.rBulb * 0.24, bulbNeckY],
    [0, bulbNeckY]
  ], 10);
  const bulbStem = makeMesh('pendant_bulb_stem', stemGeo, matDarkMetal, false);
  corePivot.add(bulbStem);
  stemGeo.dispose();

  const filPts = [];
  const filSteps = 18;
  for (let i = 0; i <= filSteps; i++) {
    const t = i / filSteps;
    const ang = t * Math.PI * 4.0;
    const rf = L.rBulb * (0.24 + 0.14 * Math.sin(t * Math.PI));
    const fy = -L.rBulb * 0.65 + t * (L.rBulb * 1.12);
    filPts.push([Math.cos(ang) * rf, fy, Math.sin(ang) * rf]);
  }
  const filamentGeo = makeTaperedTube(filPts, 0.0036 * S, 24, 6, { capEnds: true });
  const filamentMesh = markNamedPart(makeMesh('pendant_bulb_filament', filamentGeo, matFilament, false));
  corePivot.add(filamentMesh);
  filamentGeo.dispose();

  const coreBeadGeo = new THREE.SphereGeometry(L.rBulb * 0.22, 10, 8);
  const coreBead = makeMesh('pendant_bulb_core', coreBeadGeo, matFilament, false);
  coreBead.position.set(0, -L.rBulb * 0.12, 0);
  corePivot.add(coreBead);
  coreBeadGeo.dispose();

  // ---- 6. Optional Protective Industrial Wire Guard Cage ----
  const shadeColliderTargets = [shadeOuter];
  if (hasWireCage) {
    const rCageTop = L.rShade * 0.94;
    const rCageMid = L.rShade * 0.72;
    const rCageBot = L.rShade * 0.28;
    const cageTopY = localShadeRimY + 0.004 * S;
    const cageMidY = localShadeRimY - L.cageDrop * 0.52;
    const cageBotY = localShadeRimY - L.cageDrop;

    const ringTopGeo = new THREE.TorusGeometry(rCageTop, 0.0055 * S, 6, radialMain);
    const cageRingTop = makeMesh('pendant_cage_ring_top', ringTopGeo, matBrass);
    cageRingTop.rotation.x = Math.PI * 0.5;
    cageRingTop.position.set(0, cageTopY, 0);
    pendulumPivot.add(cageRingTop);
    ringTopGeo.dispose();

    const ringMidGeo = new THREE.TorusGeometry(rCageMid, 0.0050 * S, 6, radialMain);
    const cageRingMid = markNamedPart(makeMesh('pendant_cage_ring_mid', ringMidGeo, matBrass));
    cageRingMid.rotation.x = Math.PI * 0.5;
    cageRingMid.position.set(0, cageMidY, 0);
    pendulumPivot.add(cageRingMid);
    ringMidGeo.dispose();

    const ringBotGeo = new THREE.TorusGeometry(rCageBot, 0.0055 * S, 6, radialSmall);
    const cageRingBot = markNamedPart(makeMesh('pendant_cage_ring_bot', ringBotGeo, matBrass));
    cageRingBot.rotation.x = Math.PI * 0.5;
    cageRingBot.position.set(0, cageBotY, 0);
    pendulumPivot.add(cageRingBot);
    ringBotGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, -0.016 * S],
      [0.012 * S, -0.008 * S],
      [0.018 * S, 0.002 * S],
      [0.014 * S, 0.012 * S],
      [0, 0.012 * S]
    ], radialSmall);
    const cageFinial = makeMesh('pendant_cage_finial', finialGeo, matBrass);
    cageFinial.position.set(0, cageBotY, 0);
    pendulumPivot.add(cageFinial);
    finialGeo.dispose();

    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2;
      const cx = Math.cos(ang);
      const cz = Math.sin(ang);
      const ribPts = [
        [cx * rCageTop, cageTopY + 0.006 * S, cz * rCageTop],
        [cx * (rCageTop * 0.90), cageTopY - L.cageDrop * 0.24, cz * (rCageTop * 0.90)],
        [cx * rCageMid, cageMidY, cz * rCageMid],
        [cx * (rCageBot * 1.45), cageBotY + L.cageDrop * 0.14, cz * (rCageBot * 1.45)],
        [cx * rCageBot, cageBotY, cz * rCageBot],
        [0, cageBotY, 0]
      ];
      const ribGeo = makeTaperedTube(ribPts, 0.0044 * S, 14, 6, { capEnds: true });
      const rib = makeMesh(`pendant_cage_rib_${i + 1}`, ribGeo, matBrass);
      pendulumPivot.add(rib);
      ribGeo.dispose();
    }
    shadeColliderTargets.push(cageRingBot, cageFinial);
  }

  // ---- 7. Sockets & Analytical Colliders ----
  addSocket('top_stack', animGroup, [0, L.canopyTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider([canopyMesh, canopyTrim], {
    name: 'col_pendant_canopy',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(shadeColliderTargets, {
    name: 'col_pendant_shade',
    type: 'capsule',
    parentNode: pendulumPivot,
    axis: 'y',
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