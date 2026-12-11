// Asset: pizzeria_neon_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Wall-mounted retro pizzeria neon marquee sign with 3D sculpted pizza slice, neon border tubes, rear conduit, optional marquee arrow & hanging OPEN sub-sign.

export const meta = {
  id: 'pizzeria_neon_sign',
  name: 'Pizzeria Neon Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'emissive_signage', 'day_night_lighting', 'customizable_colorway'],
  sceneTags: ['pizzeria', 'neon', 'sign', 'signage', 'billboard', 'restaurant', 'city', 'street', 'retro'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall-mounting anchor plate flush against storefront facade',
    top_stack: 'Top center of marquee rain hood for birds, snow, or small accent props',
    vfx_emitter: 'Front neon tube face for subtle electric spark or glow VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_napoli',
      options: ['classic_napoli', 'retro_brooklyn', 'midnight_cyber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.35,
      max: 2.40,
      step: 0.05
    },
    hasOpenSubSign: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMarqueeArrow: {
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
      label: 'Classic Napoli Marquee',
      values: { colorway: 'classic_napoli', accentColor: '', signWidth: 1.85, hasOpenSubSign: true, hasMarqueeArrow: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Alley Sign',
      values: { colorway: 'retro_brooklyn', accentColor: '', signWidth: 1.35, hasOpenSubSign: false, hasMarqueeArrow: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Boulevard Marquee',
      values: { colorway: 'classic_napoli', accentColor: '', signWidth: 2.35, hasOpenSubSign: true, hasMarqueeArrow: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Neon Glow',
      values: { colorway: 'midnight_cyber', accentColor: '#00E5FF', signWidth: 1.95, hasOpenSubSign: true, hasMarqueeArrow: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Arrow Banner',
      values: { colorway: 'retro_brooklyn', accentColor: '#FF9E2C', signWidth: 2.10, hasOpenSubSign: false, hasMarqueeArrow: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_diner_menu_board',
    'italian_bistro_awning',
    'street_corner_lamp_post',
    'retro_cafe_aframe_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_napoli', 'retro_brooklyn', 'midnight_cyber'], 'classic_napoli');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signWidth = clamp(options.signWidth, 1.35, 2.40, 1.85);
  const hasOpenSubSign = options.hasOpenSubSign !== undefined ? Boolean(options.hasOpenSubSign) : true;
  const hasMarqueeArrow = options.hasMarqueeArrow !== undefined ? Boolean(options.hasMarqueeArrow) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, signWidth, hasOpenSubSign, hasMarqueeArrow, nightMode, scale: scaleVal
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
    classic_napoli: {
      casing: '#B83238',
      backing: '#252A32',
      trim: '#D8DFE8',
      iron: '#3A414A',
      arrow: '#D4A24C',
      neonPrimary: '#FF3B4E',
      neonSecondary: '#4CE07A',
      neonOpen: '#FF9E2C',
      bulb: '#FFD27D',
      boardBg: '#1D222B',
      boardStripeA: '#2E8B57',
      boardStripeB: '#D6383E'
    },
    retro_brooklyn: {
      casing: '#2E5B88',
      backing: '#21262E',
      trim: '#D4A24C',
      iron: '#363C45',
      arrow: '#C93B4B',
      neonPrimary: '#FF6B35',
      neonSecondary: '#FFD166',
      neonOpen: '#00E5FF',
      bulb: '#FFE08A',
      boardBg: '#1B2028',
      boardStripeA: '#D4A24C',
      boardStripeB: '#C93B4B'
    },
    midnight_cyber: {
      casing: '#2E3446',
      backing: '#181C26',
      trim: '#A8B8CE',
      iron: '#282E3A',
      arrow: '#3B4863',
      neonPrimary: '#FF3B6B',
      neonSecondary: '#00E5FF',
      neonOpen: '#FF9E2C',
      bulb: '#7CEEFF',
      boardBg: '#141824',
      boardStripeA: '#00E5FF',
      boardStripeB: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_napoli;
  const neonPrimHex = resolveHex(accentColor, pal.neonPrimary);

  const S = scaleVal;
  const cabW = signWidth * S;
  const cabH = 0.86 * S;
  const cabD = 0.22 * S;
  const wallPlateD = 0.028 * S;
  const cabBackZ = 0.14 * S;
  const cabCenterZ = cabBackZ + cabD * 0.5;
  const cabFrontZ = cabBackZ + cabD;
  const recessBorder = 0.068 * S;
  const recessDepth = 0.048 * S;
  const facePlateD = 0.016 * S;
  const faceCenterZ = cabFrontZ - recessDepth + facePlateD * 0.5 + 0.002 * S;
  const faceFrontZ = faceCenterZ + facePlateD * 0.5;
  const subW = Math.min(cabW * 0.54, 1.02 * S);
  const subH = 0.27 * S;
  const subD = 0.11 * S;
  const subGap = 0.10 * S;
  const subCenterY = -cabH * 0.5 - subGap - subH * 0.5;
  const rTube = 0.014 * S;
  const rBulb = 0.022 * S;
  const L = strictLayout({
    S, cabW, cabH, cabD, wallPlateD, cabBackZ, cabCenterZ, cabFrontZ,
    recessBorder, recessDepth, facePlateD, faceCenterZ, faceFrontZ,
    subW, subH, subD, subGap, subCenterY, rTube, rBulb,
    hasOpenSubSign: hasOpenSubSign ? 1 : 0,
    hasMarqueeArrow: hasMarqueeArrow ? 1 : 0
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const weatherMode = roleProfile.weatheringPreset || 'subtle';

  const matCasing = makeMat('mat_sign_casing', 'primary_surface', {
    color: pal.casing, roughness: 0.44, metalness: 0.10, weathering: weatherMode
  });
  const matBacking = makeMat('mat_sign_backing', 'secondary_trim', {
    color: pal.backing, roughness: 0.86, metalness: 0.02
  });
  const matTrim = makeMat('mat_sign_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_sign_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.68, metalness: 0.36, hdrMetalness: 0.72, microTexture: true, microKind: 'metal'
  });
  const matArrow = makeMat('mat_sign_arrow', 'secondary_trim', {
    color: pal.arrow, roughness: 0.36, metalness: 0.34, hdrMetalness: 0.78
  });
  const matCrust = makeMat('mat_pizza_crust', 'primary_surface', {
    color: '#D69A52', roughness: 0.82, metalness: 0.02
  });
  const matCheese = makeMat('mat_pizza_cheese', 'primary_surface', {
    color: '#F6C647', roughness: 0.38, metalness: 0.04
  });
  const matPep = makeMat('mat_pizza_pep', 'cloth_accent', {
    color: '#B8332A', roughness: 0.48, metalness: 0.03
  });
  const matBasil = makeMat('mat_pizza_basil', 'cloth_accent', {
    color: '#3B8C4A', roughness: 0.60, metalness: 0.02
  });
  const matNeonPrimary = makeMat('mat_neon_primary', 'emissive_core', {
    color: neonPrimHex, roughness: 0.14, metalness: 0.08,
    emissive: neonPrimHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: neonPrimHex, dayEmissiveIntensity: 0.24,
    nightEmissive: neonPrimHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matNeonSecondary = makeMat('mat_neon_secondary', 'emissive_core', {
    color: pal.neonSecondary, roughness: 0.14, metalness: 0.08,
    emissive: pal.neonSecondary, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: pal.neonSecondary, dayEmissiveIntensity: 0.20,
    nightEmissive: pal.neonSecondary, nightEmissiveIntensity: 1.45
  });
  const matNeonOpen = makeMat('mat_neon_open', 'emissive_core', {
    color: pal.neonOpen, roughness: 0.14, metalness: 0.08,
    emissive: pal.neonOpen, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: pal.neonOpen, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.neonOpen, nightEmissiveIntensity: 1.55
  });
  const matBulb = makeMat('mat_marquee_bulb', 'emissive_core', {
    color: pal.bulb, roughness: 0.12, metalness: 0.06,
    emissive: pal.bulb, emissiveIntensity: nightMode ? 1.50 : 0.18,
    dayEmissive: pal.bulb, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.bulb, nightEmissiveIntensity: 1.50
  });

  const matMainDecal = makeCanvasDecal('mat_pizzeria_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.boardBg;
    ctx2d.fillRect(0, 0, w, h);

    // Retro Italian tricolor header & footer pinstripes
    ctx2d.fillStyle = pal.boardStripeA;
    ctx2d.fillRect(18, 16, w - 36, 8);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(18, 26, w - 36, 6);
    ctx2d.fillStyle = pal.boardStripeB;
    ctx2d.fillRect(18, 34, w - 36, 8);

    ctx2d.fillStyle = pal.boardStripeB;
    ctx2d.fillRect(18, h - 42, w - 36, 8);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(18, h - 32, w - 36, 6);
    ctx2d.fillStyle = pal.boardStripeA;
    ctx2d.fillRect(18, h - 24, w - 36, 8);

    // Subtle checkered left-right accent blocks
    ctx2d.fillStyle = '#2B323E';
    ctx2d.fillRect(18, 48, w - 36, h - 96);

    // Right-aligned hero typography leaving left room for 3D sculpted pizza slice
    const textCenterX = w * 0.61;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';

    ctx2d.font = '900 72px Georgia, serif';
    ctx2d.fillStyle = '#11141A';
    ctx2d.fillText('PIZZERIA', textCenterX + 4, h * 0.45 + 4, w * 0.62);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillText('PIZZERIA', textCenterX, h * 0.45, w * 0.62);

    ctx2d.font = '700 24px sans-serif';
    ctx2d.fillStyle = '#FFD166';
    ctx2d.fillText('WOOD-FIRED  ·  HOT & FRESH', textCenterX, h * 0.72, w * 0.60);
  }, {
    width: 512, height: 256,
    transparent: false,
    roughness: 0.42, metalness: 0.05,
    dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.06,
    nightEmissive: '#FFE8C8', nightEmissiveIntensity: 0.34
  });

  const matOpenDecal = makeCanvasDecal('mat_open_sub_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.boardBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.neonOpen;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = '900 68px sans-serif';
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillText('OPEN', w * 0.5, h * 0.50, w - 44);
  }, {
    width: 256, height: 128,
    transparent: false,
    roughness: 0.40, metalness: 0.05,
    dayEmissive: pal.neonOpen, dayEmissiveIntensity: 0.12,
    nightEmissive: pal.neonOpen, nightEmissiveIntensity: 0.65
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_napoli;
    const nPrim = rHex(applied.accentColor, p.neonPrimary);
    if (matByName.mat_sign_casing) matByName.mat_sign_casing.color.set(p.casing);
    if (matByName.mat_sign_backing) matByName.mat_sign_backing.color.set(p.backing);
    if (matByName.mat_sign_trim) matByName.mat_sign_trim.color.set(p.trim);
    if (matByName.mat_sign_iron) matByName.mat_sign_iron.color.set(p.iron);
    if (matByName.mat_sign_arrow) matByName.mat_sign_arrow.color.set(p.arrow);
    if (matByName.mat_neon_primary) {
      matByName.mat_neon_primary.color.set(nPrim);
      setDayEmissive(matByName.mat_neon_primary, nPrim, 0.24);
      setNightEmissive(matByName.mat_neon_primary, nPrim, 1.65);
    }
    if (matByName.mat_neon_secondary) {
      matByName.mat_neon_secondary.color.set(p.neonSecondary);
      setDayEmissive(matByName.mat_neon_secondary, p.neonSecondary, 0.20);
      setNightEmissive(matByName.mat_neon_secondary, p.neonSecondary, 1.45);
    }
    if (matByName.mat_neon_open) {
      matByName.mat_neon_open.color.set(p.neonOpen);
      setDayEmissive(matByName.mat_neon_open, p.neonOpen, 0.22);
      setNightEmissive(matByName.mat_neon_open, p.neonOpen, 1.55);
    }
    if (matByName.mat_marquee_bulb) {
      matByName.mat_marquee_bulb.color.set(p.bulb);
      setDayEmissive(matByName.mat_marquee_bulb, p.bulb, 0.18);
      setNightEmissive(matByName.mat_marquee_bulb, p.bulb, 1.50);
    }
    if (matByName.mat_pizzeria_decal) {
      setDayEmissive(matByName.mat_pizzeria_decal, '#FFF6E5', 0.06);
      setNightEmissive(matByName.mat_pizzeria_decal, '#FFE8C8', 0.34);
    }
    if (matByName.mat_open_sub_decal) {
      setDayEmissive(matByName.mat_open_sub_decal, p.neonOpen, 0.12);
      setNightEmissive(matByName.mat_open_sub_decal, p.neonOpen, 0.65);
    }
  });

  // 1. Wall Mounting Backplate, Heavy Brackets, Transformer & Conduit (Back-3/4 Polish)
  const wallPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.72, L.cabH * 0.56, L.wallPlateD, 0.012 * S, 2, smoothVal));
  const wallPlate = markNamedPart(makeMesh('sign_wall_plate', wallPlateGeo, matIron));
  wallPlate.position.set(0, 0, L.wallPlateD * 0.5);
  animGroup.add(wallPlate);
  wallPlateGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.018 * S, 8);
  boltGeo.rotateX(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`wall_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matTrim);
      bolt.position.set(sx * (L.cabW * 0.31), sy * (L.cabH * 0.21), L.wallPlateD + 0.005 * S);
      animGroup.add(bolt);
    }
    const armX = sx * (L.cabW * 0.28);
    const armTop = makeStrutBetween(
      `sign_mount_arm_top_${sx > 0 ? 'l' : 'r'}`,
      [armX, L.cabH * 0.18, L.wallPlateD * 0.6],
      [armX, L.cabH * 0.18, L.cabBackZ + 0.025 * S],
      [0.020 * S, 0.020 * S], matIron, { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
    const armBot = makeStrutBetween(
      `sign_mount_arm_bot_${sx > 0 ? 'l' : 'r'}`,
      [armX, -L.cabH * 0.18, L.wallPlateD * 0.6],
      [armX, -L.cabH * 0.18, L.cabBackZ + 0.025 * S],
      [0.020 * S, 0.020 * S], matIron, { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `sign_mount_brace_${sx > 0 ? 'l' : 'r'}`,
      [armX, -L.cabH * 0.16, L.wallPlateD * 0.8],
      [armX, L.cabH * 0.16, L.cabBackZ + 0.015 * S],
      [0.013 * S, 0.013 * S], matIron, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
    if (sx > 0) { markNamedPart(armTop); markNamedPart(armBot); }
  }
  boltGeo.dispose();

  // Rear high-voltage transformer box + conduit pipe + ventilation louvers
  const transW = 0.28 * S;
  const transH = 0.22 * S;
  const transD = 0.09 * S;
  const transGeo = bakeConvexEdgeHighlight(makeRoundedBox(transW, transH, transD, 0.014 * S, 2, smoothVal));
  const transBox = markNamedPart(makeMesh('sign_transformer_box', transGeo, matIron));
  transBox.position.set(L.cabW * 0.14, 0.02 * S, L.cabBackZ - transD * 0.5 + 0.015 * S);
  animGroup.add(transBox);
  transGeo.dispose();

  const conduitPts = [
    [L.cabW * 0.14, 0.02 * S, L.cabBackZ - transD * 0.45],
    [L.cabW * 0.06, -0.04 * S, L.cabBackZ - transD * 0.72],
    [0.0, -0.08 * S, L.wallPlateD + 0.025 * S],
    [0.0, -0.08 * S, L.wallPlateD * 0.5]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, 0.014 * S, lodSeg(14, 8), lodSeg(8, 6));
  const conduitMesh = markNamedPart(makeMesh('sign_power_conduit', conduitGeo, matTrim));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const louverGeo = makeRoundedBox(0.32 * S, 0.026 * S, 0.018 * S, 0.005 * S, 1, 2.4);
  for (const [li, ly] of [-0.08, 0.0, 0.08].entries()) {
    const louver = makeMesh(`sign_rear_louver_${li + 1}`, louverGeo, matTrim);
    louver.position.set(-L.cabW * 0.14, ly * S, L.cabBackZ - 0.006 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // 2. Primary Marquee Cabinet (Recessed Panel + Chrome Collar + Top Rain Hood)
  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.recessBorder, L.recessDepth, 0.024 * S, { face: '+z' });
  const cabMesh = markNamedPart(makeMesh('sign_cabinet', cabGeo, matCasing));
  cabMesh.position.set(0, 0, L.cabCenterZ);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.026 * S, L.cabH + 0.026 * S, 0.044 * S, 0.016 * S, 2, smoothVal));
  const collarMesh = markNamedPart(makeMesh('sign_chrome_collar', collarGeo, matTrim));
  collarMesh.position.set(0, 0, L.cabCenterZ);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // Protective top rain hood visor (adds top_down silhouette)
  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.06 * S, 0.032 * S, L.cabD + 0.08 * S, 0.010 * S, 2, smoothVal));
  const hoodMesh = markNamedPart(makeMesh('sign_rain_hood', hoodGeo, matCasing));
  hoodMesh.position.set(0, L.cabH * 0.5 + 0.022 * S, L.cabCenterZ + 0.025 * S);
  hoodMesh.rotation.x = 0.08;
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  // Corner decorative brass/chrome caps on front bezel
  const cornerCapGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cap = makeMesh(`sign_bezel_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, cornerCapGeo, matTrim);
      cap.position.set(sx * (L.cabW * 0.5 - 0.034 * S), sy * (L.cabH * 0.5 - 0.034 * S), L.cabFrontZ + 0.004 * S);
      animGroup.add(cap);
    }
  }
  cornerCapGeo.dispose();

  // Dedicated Recessed Inner Enamel Faceplate + 512px Sign Decal
  const faceW = L.cabW - L.recessBorder * 2 - 0.010 * S;
  const faceH = L.cabH - L.recessBorder * 2 - 0.010 * S;
  const faceGeo = makeRoundedBox(faceW, faceH, L.facePlateD, 0.008 * S, 1, 2.2);
  const faceMesh = markNamedPart(makeMesh('sign_faceplate', faceGeo, matBacking));
  faceMesh.position.set(0, 0, L.faceCenterZ);
  animGroup.add(faceMesh);
  faceGeo.dispose();

  mountSurfaceDecal('sign_main_graphics', faceMesh, matMainDecal, [faceW * 0.96, faceH * 0.94], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. 3D Neon Perimeter Border Tube + Standoff Insulators
  const nbX = faceW * 0.485;
  const nbY = faceH * 0.465;
  const nbZ = L.faceFrontZ + 0.032 * S;
  const cr = 0.055 * S;
  const borderPts = [
    [-nbX + cr, nbY, nbZ], [nbX - cr, nbY, nbZ],
    [nbX, nbY - cr, nbZ], [nbX, -nbY + cr, nbZ],
    [nbX - cr, -nbY, nbZ], [-nbX + cr, -nbY, nbZ],
    [-nbX, -nbY + cr, nbZ], [-nbX, nbY - cr, nbZ]
  ];
  const borderTubeGeo = makeTaperedTube(borderPts, L.rTube, lodSeg(40, 24), lodSeg(10, 6), { closed: true });
  const borderTubeMesh = markNamedPart(makeMesh('neon_border_tube', borderTubeGeo, matNeonPrimary, false));
  animGroup.add(borderTubeMesh);
  borderTubeGeo.dispose();

  const standoffPositions = [
    [-nbX * 0.62, nbY, nbZ], [0, nbY, nbZ], [nbX * 0.62, nbY, nbZ],
    [-nbX * 0.62, -nbY, nbZ], [0, -nbY, nbZ], [nbX * 0.62, -nbY, nbZ]
  ];
  for (const [si, sp] of standoffPositions.entries()) {
    makeStrutBetween(
      `neon_standoff_${si + 1}`,
      [sp[0], sp[1], L.faceFrontZ - 0.006 * S],
      [sp[0], sp[1], sp[2]],
      [0.008 * S, 0.007 * S], matIron, { embed: 0.004 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // 4. 3D Sculpted Hero Pizza Slice Emblem (Asymmetric Left-Side Focal Accent)
  const pizzaGroup = new THREE.Group();
  pizzaGroup.name = 'pizza_emblem_group';
  const px = -faceW * 0.30;
  const py = 0.01 * S;
  const pz = L.faceFrontZ + 0.018 * S;
  pizzaGroup.position.set(px, py, pz);
  pizzaGroup.rotation.z = -0.18;
  animGroup.add(pizzaGroup);

  // Anchor peg connecting pizza emblem cleanly into faceplate
  makeStrutBetween(
    'pizza_emblem_mount',
    [px, py, L.faceFrontZ - 0.008 * S],
    [px, py, pz + 0.012 * S],
    [0.026 * S, 0.026 * S], matIron, { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
  );

  const sliceH = 0.44 * S;
  const sliceW = 0.34 * S;
  const cheeseGeo = makeBeveledExtrude(
    [
      [0, -sliceH * 0.52],
      [sliceW * 0.52, sliceH * 0.36],
      [0, sliceH * 0.46],
      [-sliceW * 0.52, sliceH * 0.36]
    ],
    0.030 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.024 * S, bevelSegments: 2 }
  );
  const cheeseMesh = markNamedPart(makeMesh('pizza_slice_cheese', cheeseGeo, matCheese));
  pizzaGroup.add(cheeseMesh);
  cheeseGeo.dispose();

  const crustPts = [
    [-sliceW * 0.54, sliceH * 0.36, 0.004 * S],
    [-sliceW * 0.28, sliceH * 0.46, 0.006 * S],
    [0, sliceH * 0.50, 0.007 * S],
    [sliceW * 0.28, sliceH * 0.46, 0.006 * S],
    [sliceW * 0.54, sliceH * 0.36, 0.004 * S]
  ];
  const crustGeo = makeTaperedTube(crustPts, [0.024 * S, 0.032 * S, 0.034 * S, 0.032 * S, 0.024 * S], lodSeg(14, 8), lodSeg(10, 6));
  const crustMesh = markNamedPart(makeMesh('pizza_slice_crust', crustGeo, matCrust));
  pizzaGroup.add(crustMesh);
  crustGeo.dispose();

  const pepGeo = new THREE.CylinderGeometry(0.044 * S, 0.044 * S, 0.014 * S, 10);
  pepGeo.rotateX(Math.PI * 0.5);
  for (const [pi, ppos] of [[-0.065, 0.12], [0.072, 0.14], [0.005, -0.06]].entries()) {
    const pep = makeMesh(`pizza_pepperoni_${pi + 1}`, pepGeo, matPep);
    pep.position.set(ppos[0] * S, ppos[1] * S, 0.022 * S);
    pizzaGroup.add(pep);
  }
  pepGeo.dispose();

  const basilGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.5, scaleX: 1.45, scaleY: 0.85, scaleZ: 0.35, seed: 11 });
  for (const [bi, bpos] of [[-0.045, 0.24, 0.4], [0.055, 0.02, -0.5]].entries()) {
    const basil = makeMesh(`pizza_basil_${bi + 1}`, basilGeo, matBasil);
    basil.position.set(bpos[0] * S, bpos[1] * S, 0.024 * S);
    basil.rotation.z = bpos[2];
    pizzaGroup.add(basil);
  }
  basilGeo.dispose();

  // Glowing 3D neon outline tracing the pizza slice + standoff pins
  const neonSliceZ = 0.044 * S;
  const neonSlicePts = [
    [0, -sliceH * 0.56, neonSliceZ],
    [sliceW * 0.56, sliceH * 0.38, neonSliceZ],
    [0, sliceH * 0.54, neonSliceZ],
    [-sliceW * 0.56, sliceH * 0.38, neonSliceZ]
  ];
  const neonSliceGeo = makeTaperedTube(neonSlicePts, L.rTube * 0.86, lodSeg(28, 16), lodSeg(8, 6), { closed: true });
  const neonSliceMesh = markNamedPart(makeMesh('neon_pizza_outline', neonSliceGeo, matNeonSecondary, false));
  pizzaGroup.add(neonSliceMesh);
  neonSliceGeo.dispose();

  for (const [nsi, nsp] of [[0, -sliceH * 0.44], [sliceW * 0.44, sliceH * 0.32], [-sliceW * 0.44, sliceH * 0.32]].entries()) {
    makeStrutBetween(
      `pizza_neon_pin_${nsi + 1}`,
      [nsp[0], nsp[1], 0.010 * S],
      [nsp[0], nsp[1], neonSliceZ],
      [0.006 * S, 0.006 * S], matIron, { embed: 0.004 * S, radialSeg: 6, parent: pizzaGroup }
    );
  }

  // Twin glowing neon steam waves rising along top-left bezel
  for (const [wi, wx] of [-faceW * 0.35, -faceW * 0.25].entries()) {
    const wavePts = [
      [wx, L.cabH * 0.5 + 0.02 * S, L.cabFrontZ - 0.015 * S],
      [wx - 0.025 * S, L.cabH * 0.5 + 0.09 * S, L.cabFrontZ - 0.015 * S],
      [wx + 0.022 * S, L.cabH * 0.5 + 0.16 * S, L.cabFrontZ - 0.015 * S],
      [wx - 0.012 * S, L.cabH * 0.5 + 0.22 * S, L.cabFrontZ - 0.015 * S]
    ];
    const waveGeo = makeTaperedTube(wavePts, L.rTube * 0.78, lodSeg(14, 8), lodSeg(8, 6));
    const waveMesh = makeMesh(`neon_steam_wave_${wi + 1}`, waveGeo, matNeonPrimary, false);
    animGroup.add(waveMesh);
    waveGeo.dispose();
  }

  // 5. Optional Retro Marquee Arrow + Chasing Bulbs (`hasMarqueeArrow`)
  if (hasMarqueeArrow) {
    const arrowLen = Math.min(L.cabW * 0.58, 1.15 * S);
    const arrowH = 0.16 * S;
    const arrowD = 0.055 * S;
    const arrowX = L.cabW * 0.20;
    const arrowY = L.cabH * 0.5 + 0.115 * S;
    const arrowZ = L.cabCenterZ + 0.035 * S;

    const arrowGroup = new THREE.Group();
    arrowGroup.name = 'marquee_arrow_group';
    arrowGroup.position.set(arrowX, arrowY, arrowZ);
    arrowGroup.rotation.z = -0.10;
    animGroup.add(arrowGroup);

    const arrowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [-arrowLen * 0.52, -arrowH * 0.34],
        [arrowLen * 0.22, -arrowH * 0.34],
        [arrowLen * 0.22, -arrowH * 0.68],
        [arrowLen * 0.54, 0],
        [arrowLen * 0.22, arrowH * 0.68],
        [arrowLen * 0.22, arrowH * 0.34],
        [-arrowLen * 0.52, arrowH * 0.34],
        [-arrowLen * 0.42, 0]
      ],
      arrowD, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
    ));
    const arrowMesh = markNamedPart(makeMesh('marquee_arrow_blade', arrowGeo, matArrow));
    arrowGroup.add(arrowMesh);
    arrowGeo.dispose();

    const socketGeo = new THREE.CylinderGeometry(L.rBulb * 1.18, L.rBulb * 1.25, 0.016 * S, 8);
    socketGeo.rotateX(Math.PI * 0.5);
    const bulbGeo = new THREE.SphereGeometry(L.rBulb, 8, 6);
    for (let bi = 0; bi < 5; bi++) {
      const bx = -arrowLen * 0.36 + bi * (arrowLen * 0.18);
      const sock = makeMesh(`marquee_bulb_socket_${bi + 1}`, socketGeo, matTrim);
      sock.position.set(bx, 0, arrowD * 0.5 + 0.004 * S);
      arrowGroup.add(sock);

      const bulb = makeMesh(`marquee_bulb_${bi + 1}`, bulbGeo, matBulb, false);
      bulb.position.set(bx, 0, arrowD * 0.5 + 0.018 * S);
      arrowGroup.add(bulb);
    }
    socketGeo.dispose();
    bulbGeo.dispose();

    // Twin steel riser struts anchoring arrow to cabinet top
    for (const [ri, rx] of [-arrowLen * 0.24, arrowLen * 0.16].entries()) {
      makeStrutBetween(
        `marquee_arrow_riser_${ri + 1}`,
        [arrowX + rx, L.cabH * 0.5 - 0.01 * S, arrowZ],
        [arrowX + rx, arrowY - 0.02 * S, arrowZ],
        [0.014 * S, 0.014 * S], matIron, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }

  // 6. Optional Hanging "OPEN" Neon Sub-Sign + Twin Suspension Chains (`hasOpenSubSign`)
  if (hasOpenSubSign) {
    const subFrameGeo = makeRecessedPanel(L.subW, L.subH, L.subD, 0.036 * S, 0.026 * S, 0.012 * S, { face: '+z' });
    const subFrame = markNamedPart(makeMesh('open_sub_frame', subFrameGeo, matCasing));
    subFrame.position.set(0, L.subCenterY, L.cabCenterZ + 0.02 * S);
    animGroup.add(subFrame);
    subFrameGeo.dispose();

    const subFaceW = L.subW - 0.080 * S;
    const subFaceH = L.subH - 0.080 * S;
    const subFaceZ = L.cabCenterZ + 0.02 * S + L.subD * 0.5 - 0.026 * S + 0.007 * S;
    const subFaceGeo = makeRoundedBox(subFaceW, subFaceH, 0.012 * S, 0.005 * S, 1, 2.2);
    const subFace = markNamedPart(makeMesh('open_sub_faceplate', subFaceGeo, matBacking));
    subFace.position.set(0, L.subCenterY, subFaceZ);
    animGroup.add(subFace);
    subFaceGeo.dispose();

    mountSurfaceDecal('open_sub_graphics', subFace, matOpenDecal, [subFaceW * 0.96, subFaceH * 0.94], {
      face: '+z',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const openBarZ = subFaceZ + 0.026 * S;
    const openBarGeo = makeTaperedTube(
      [[-subFaceW * 0.42, L.subCenterY - subFaceH * 0.38, openBarZ], [subFaceW * 0.42, L.subCenterY - subFaceH * 0.38, openBarZ]],
      L.rTube * 0.80, lodSeg(12, 6), lodSeg(8, 6)
    );
    const openBar = markNamedPart(makeMesh('neon_open_underline', openBarGeo, matNeonOpen, false));
    animGroup.add(openBar);
    openBarGeo.dispose();

    const shackleGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
    for (const sx of [-1, 1]) {
      const cx = sx * (L.subW * 0.36);
      const cz = L.cabCenterZ + 0.02 * S;
      makeStrutBetween(
        `open_sub_chain_${sx > 0 ? 'l' : 'r'}`,
        [cx, -L.cabH * 0.5 + 0.012 * S, cz],
        [cx, L.subCenterY + L.subH * 0.5 - 0.012 * S, cz],
        [0.010 * S, 0.010 * S], matIron, { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
      );
      const topRing = makeMesh(`open_shackle_top_${sx > 0 ? 'l' : 'r'}`, shackleGeo, matTrim);
      topRing.position.set(cx, -L.cabH * 0.5 - 0.014 * S, cz);
      animGroup.add(topRing);

      const botRing = makeMesh(`open_shackle_bot_${sx > 0 ? 'l' : 'r'}`, shackleGeo, matTrim);
      botRing.position.set(cx, L.subCenterY + L.subH * 0.5 + 0.014 * S, cz);
      animGroup.add(botRing);

      makeStrutBetween(
        `open_neon_pin_${sx > 0 ? 'l' : 'r'}`,
        [sx * subFaceW * 0.34, L.subCenterY - subFaceH * 0.38, subFaceZ + 0.002 * S],
        [sx * subFaceW * 0.34, L.subCenterY - subFaceH * 0.38, openBarZ],
        [0.005 * S, 0.005 * S], matIron, { embed: 0.004 * S, radialSeg: 6, parent: animGroup }
      );
    }
    shackleGeo.dispose();
  }

  // 7. Sockets & Analytical Collider
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, Math.PI, 0], {
    provides: 'prop_small'
  });
  addSocket('top_stack', animGroup, [0, L.cabH * 0.5 + 0.042 * S, L.cabCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('vfx_emitter', animGroup, [0, 0, L.cabFrontZ + 0.055 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_pizzeria_neon_sign',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}