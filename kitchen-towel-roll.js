// Asset: kitchen_towel_roll | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Countertop paper towel roll with weighted plinth, concentric spiral ply top, loose sheet & tension arm.

export const meta = {
  id: 'kitchen_towel_roll',
  name: 'Kitchen Paper Towel Roll',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'placeable_countertop', 'rotary_dispenser', 'customizable_colorway'],
  sceneTags: ['kitchen', 'towel', 'paper_towel', 'roll', 'holder', 'household', 'ecommerce', 'product'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating UI callout or price-tag anchor above the finial cap',
    top_stack: 'Top center of the finial cap for status markers or small indicator badges'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nordic_walnut',
      options: ['nordic_walnut', 'matte_obsidian', 'sage_ceramic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rollFullness: {
      type: 'number',
      group: 'proportion',
      default: 0.85,
      min: 0.45,
      max: 1.0,
      step: 0.05
    },
    hasTensionArm: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLooseSheet: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Nordic Walnut Countertop Roll',
      values: { colorway: 'nordic_walnut', accentColor: '', rollFullness: 0.85, hasTensionArm: true, hasLooseSheet: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim Half-Used Roll',
      values: { colorway: 'sage_ceramic', accentColor: '', rollFullness: 0.45, hasTensionArm: false, hasLooseSheet: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Jumbo Obsidian Dispenser',
      values: { colorway: 'matte_obsidian', accentColor: '', rollFullness: 1.0, hasTensionArm: true, hasLooseSheet: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Studio Showcase',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', rollFullness: 0.80, hasTensionArm: true, hasLooseSheet: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimal Sage Open Holder',
      values: { colorway: 'sage_ceramic', accentColor: '#FF9E2C', rollFullness: 0.90, hasTensionArm: false, hasLooseSheet: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ceramic_soap_dispenser',
    'wooden_cutting_board',
    'countertop_spice_rack',
    'stainless_electric_kettle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nordic_walnut', 'matte_obsidian', 'sage_ceramic'], 'nordic_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rollFullness = clamp(options.rollFullness, 0.45, 1.0, 0.85);
  const hasTensionArm = options.hasTensionArm !== undefined ? Boolean(options.hasTensionArm) : true;
  const hasLooseSheet = options.hasLooseSheet !== undefined ? Boolean(options.hasLooseSheet) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, rollFullness, hasTensionArm, hasLooseSheet, nightMode, scale: S
  });

  const PALETTES = {
    nordic_walnut: {
      base: '#8D5E38', metal: '#D4A24C', paper: '#FBF7EE', band: '#3B6E5C',
      core: '#A67C52', rubber: '#2D323A', glow: '#FF9E2C'
    },
    matte_obsidian: {
      base: '#2C313A', metal: '#B8C4D0', paper: '#F7F8FA', band: '#2F6FD6',
      core: '#9C734B', rubber: '#1D2128', glow: '#00E5FF'
    },
    sage_ceramic: {
      base: '#7F9E8C', metal: '#C8A96E', paper: '#FFF8EE', band: '#C96F4B',
      core: '#A98158', rubber: '#323B38', glow: '#3FB950'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.nordic_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const rBase = 0.29 * S;
  const padH = 0.018 * S;
  const plinthH = 0.095 * S;
  const seatY = padH + plinthH - 0.012 * S;
  const rSpindle = 0.025 * S;
  const rCoreInner = 0.044 * S;
  const rCoreOuter = 0.056 * S;
  const rRoll = (0.115 + rollFullness * 0.105) * S;
  const rollBotY = seatY + 0.002 * S;
  const rollH = 0.72 * S;
  const rollTopY = rollBotY + rollH;
  const spindleTopY = rollTopY + 0.068 * S;
  const finialTopY = spindleTopY + 0.102 * S;
  const angArm = -2.28;

  const L = strictLayout({
    S, rBase, padH, plinthH, seatY,
    rSpindle, rCoreInner, rCoreOuter, rRoll,
    rollBotY, rollH, rollTopY, spindleTopY, finialTopY, angArm
  });

  const matBase = makeMat('mat_holder_base', 'primary_surface', {
    color: pal.base,
    roughness: colorway === 'nordic_walnut' ? 0.66 : 0.44,
    metalness: 0.06,
    hdrClearcoat: colorway === 'sage_ceramic' ? 0.55 : 0.28,
    microKind: colorway === 'nordic_walnut' ? 'wood' : 'panel_lines'
  });
  const matMetal = makeMat('mat_holder_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_holder_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_towel_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.89, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBand = makeMat('mat_towel_band', 'secondary_trim', {
    color: pal.band, roughness: 0.58, metalness: 0.04
  });
  const matCore = makeMat('mat_cardboard_core', 'wood_natural', {
    color: pal.core, roughness: 0.84, metalness: 0.0, microKind: 'cork'
  });
  const matGlow = makeMat('mat_accent_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nordic_walnut;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_holder_base) matByName.mat_holder_base.color.set(p.base);
    if (matByName.mat_holder_metal) matByName.mat_holder_metal.color.set(p.metal);
    if (matByName.mat_holder_rubber) matByName.mat_holder_rubber.color.set(p.rubber);
    if (matByName.mat_towel_paper) matByName.mat_towel_paper.color.set(p.paper);
    if (matByName.mat_towel_band) matByName.mat_towel_band.color.set(p.band);
    if (matByName.mat_cardboard_core) matByName.mat_cardboard_core.color.set(p.core);
    if (matByName.mat_accent_glow) {
      matByName.mat_accent_glow.color.set(g);
      setDayEmissive(matByName.mat_accent_glow, g, 0.24);
      setNightEmissive(matByName.mat_accent_glow, g, 1.45);
    }
  });

  // 1. Weighted Countertop Base & Non-Slip Feet
  const padGeo = makeLatheProfile([
    [0, 0.004 * S], [L.rBase * 0.94, 0.004 * S], [L.rBase * 0.97, 0.009 * S],
    [L.rBase * 0.97, L.padH], [0, L.padH]
  ], 28);
  const padMesh = markNamedPart(makeMesh('holder_rubber_pad', padGeo, matRubber));
  animGroup.add(padMesh);
  padGeo.dispose();

  const footGeo = makeRoundedBox(0.056 * S, 0.012 * S, 0.056 * S, 0.004 * S, 2, roleProfile.smoothness);
  for (const [fi, angDeg] of [45, 135, 225, 315].entries()) {
    const rad = (angDeg * Math.PI) / 180;
    const foot = makeMesh(`holder_foot_${fi + 1}`, footGeo, matRubber);
    foot.position.set(Math.sin(rad) * L.rBase * 0.78, 0.006 * S, Math.cos(rad) * L.rBase * 0.78);
    foot.rotation.y = rad;
    animGroup.add(foot);
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.padH - 0.003 * S],
    [L.rBase * 0.99, L.padH - 0.003 * S],
    [L.rBase, L.padH + 0.012 * S],
    [L.rBase * 0.985, L.padH + L.plinthH * 0.72],
    [L.rBase * 0.94, L.padH + L.plinthH],
    [L.rBase * 0.85, L.padH + L.plinthH],
    [L.rBase * 0.82, L.seatY],
    [0, L.seatY]
  ], 32));
  const plinthMesh = markNamedPart(makeMesh('holder_base_plinth', plinthGeo, matBase));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const rimRingGeo = makeLatheProfile([
    [0, L.padH + L.plinthH * 0.24],
    [L.rBase + 0.007 * S, L.padH + L.plinthH * 0.24],
    [L.rBase + 0.009 * S, L.padH + L.plinthH * 0.34],
    [L.rBase + 0.007 * S, L.padH + L.plinthH * 0.44],
    [0, L.padH + L.plinthH * 0.44]
  ], 32);
  const rimRingMesh = markNamedPart(makeMesh('holder_base_rim_ring', rimRingGeo, matMetal));
  animGroup.add(rimRingMesh);
  rimRingGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const [ri, angDeg] of [35, 145, 215, 325].entries()) {
    const rad = (angDeg * Math.PI) / 180;
    const rivet = makeMesh(`holder_base_rivet_${ri + 1}`, rivetGeo, matMetal);
    rivet.position.set(Math.sin(rad) * (L.rBase * 0.90), L.padH + L.plinthH + 0.002 * S, Math.cos(rad) * (L.rBase * 0.90));
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // Front Spec Plaque (Zero Burial via mountOnBounds + mountSurfaceDecal)
  const plaqueHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.185 * S, 0.056 * S, 0.028 * S, 0.008 * S, 2, 2.5));
  const plaqueHousing = markNamedPart(makeMesh('holder_plaque_bezel', plaqueHousingGeo, matMetal));
  mountOnBounds(plaqueHousing, plinthMesh, '+z', 0.012 * S, [0, -0.004 * S, 0], animGroup);
  plaqueHousingGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_holder_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PURE PLY STUDIO', w * 0.5, h * 0.42, w - 48);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(w * 0.28, h * 0.72, w * 0.44, 10);
  }, {
    width: 512, height: 160, roughness: 0.28, metalness: 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });
  mountSurfaceDecal('holder_plaque_face', plaqueHousing, matPlaqueDecal, [0.155 * S, 0.042 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Rear Counterweight Plate (Back 3/4 Detail)
  const rearBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.048 * S, 0.024 * S, 0.008 * S, 2, 2.5));
  const rearBadge = markNamedPart(makeMesh('holder_rear_badge', rearBadgeGeo, matMetal));
  mountOnBounds(rearBadge, plinthMesh, '-z', 0.010 * S, [0, -0.004 * S, 0], animGroup);
  rearBadgeGeo.dispose();

  // 2. Central Spindle Post & Ergonomic Finial Cap
  const seatCollarGeo = makeLatheProfile([
    [0, L.seatY - 0.008 * S], [L.rCoreInner * 0.90, L.seatY - 0.008 * S],
    [L.rCoreInner * 0.86, L.seatY + 0.022 * S], [L.rSpindle * 1.35, L.seatY + 0.030 * S],
    [0, L.seatY + 0.030 * S]
  ], 22);
  const seatCollar = markNamedPart(makeMesh('holder_base_seat_collar', seatCollarGeo, matMetal));
  animGroup.add(seatCollar);
  seatCollarGeo.dispose();

  const spindleGeo = makeLatheProfile([
    [0, L.seatY], [L.rSpindle, L.seatY], [L.rSpindle, L.spindleTopY], [0, L.spindleTopY]
  ], 20);
  const spindleMesh = markNamedPart(makeMesh('holder_spindle_rod', spindleGeo, matMetal));
  animGroup.add(spindleMesh);
  spindleGeo.dispose();

  const neckRingGeo = makeLatheProfile([
    [0, L.rollTopY + 0.008 * S], [L.rSpindle * 1.48, L.rollTopY + 0.008 * S],
    [L.rSpindle * 1.48, L.rollTopY + 0.028 * S], [L.rSpindle * 1.15, L.rollTopY + 0.036 * S],
    [0, L.rollTopY + 0.036 * S]
  ], 22);
  const neckRing = makeMesh('holder_spindle_neck_ring', neckRingGeo, matMetal);
  animGroup.add(neckRing);
  neckRingGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.spindleTopY - 0.010 * S],
    [L.rSpindle * 1.25, L.spindleTopY - 0.010 * S],
    [0.048 * S, L.spindleTopY + 0.024 * S],
    [0.052 * S, L.spindleTopY + 0.056 * S],
    [0.044 * S, L.spindleTopY + 0.082 * S],
    [0.034 * S, L.spindleTopY + 0.092 * S],
    [0, L.spindleTopY + 0.092 * S]
  ], 24));
  const finialMesh = markNamedPart(makeMesh('holder_finial_cap', finialGeo, matMetal));
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const finialGlowGeo = new THREE.TorusGeometry(0.036 * S, 0.0075 * S, 8, 24);
  const finialGlow = markNamedPart(makeMesh('holder_finial_glow_ring', finialGlowGeo, matGlow, false));
  finialGlow.rotation.x = Math.PI * 0.5;
  finialGlow.position.set(0, L.spindleTopY + 0.006 * S, 0);
  animGroup.add(finialGlow);
  finialGlowGeo.dispose();

  const inlayGeo = makeLatheProfile([
    [0, L.spindleTopY + 0.086 * S],
    [0.031 * S, L.spindleTopY + 0.086 * S],
    [0.028 * S, L.finialTopY],
    [0, L.finialTopY]
  ], 20);
  const inlayMesh = makeMesh('holder_finial_inlay', inlayGeo, matBase);
  animGroup.add(inlayMesh);
  inlayGeo.dispose();

  // 3. Articulated Spinning Paper Towel Roll
  const rollPivot = markNamedPart(mountPivotAtLocal('roll_pivot', animGroup, [0, L.rollBotY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  // Inner Cardboard Core Tube (Watertight recessed top bore for Top-Down realism)
  const coreGeo = makeLatheProfile([
    [0, 0],
    [L.rCoreOuter, 0],
    [L.rCoreOuter, L.rollH + 0.007 * S],
    [L.rCoreInner, L.rollH + 0.007 * S],
    [L.rCoreInner, L.rollH - 0.036 * S],
    [0, L.rollH - 0.036 * S]
  ], 24);
  const coreMesh = markNamedPart(makeMesh('towel_cardboard_core', coreGeo, matCore));
  rollPivot.add(coreMesh);
  coreGeo.dispose();

  // Main Sculpted Paper Towel Cylinder
  const rollGeo = makeLatheProfile([
    [0, 0.002 * S],
    [L.rRoll - 0.012 * S, 0.002 * S],
    [L.rRoll, 0.016 * S],
    [L.rRoll + 0.002 * S, L.rollH * 0.25],
    [L.rRoll, L.rollH * 0.50],
    [L.rRoll + 0.002 * S, L.rollH * 0.75],
    [L.rRoll, L.rollH - 0.016 * S],
    [L.rRoll - 0.012 * S, L.rollH],
    [L.rCoreOuter + 0.003 * S, L.rollH],
    [L.rCoreOuter + 0.003 * S, L.rollH - 0.018 * S],
    [0, L.rollH - 0.018 * S]
  ], 32);
  const rollMesh = markNamedPart(makeMesh('towel_roll_body', rollGeo, matPaper));
  rollPivot.add(rollMesh);
  rollGeo.dispose();

  // Concentric Spiral Ply Rings on Top Face (Top-Down Readability)
  for (const [si, frac] of [0.26, 0.54, 0.80].entries()) {
    const rSpiral = L.rCoreOuter + (L.rRoll - L.rCoreOuter - 0.014 * S) * frac;
    const spiralGeo = new THREE.TorusGeometry(rSpiral, 0.0036 * S, 8, 28);
    const spiralMesh = makeMesh(`towel_spiral_ring_${si + 1}`, spiralGeo, matPaper);
    spiralMesh.rotation.x = Math.PI * 0.5;
    spiralMesh.position.set(0, L.rollH - 0.0005 * S, 0);
    rollPivot.add(spiralMesh);
    spiralGeo.dispose();
  }

  // Printed Brand Belly Band + 512px Conformal Label Decal
  const bandY0 = L.rollH * 0.16;
  const bandY1 = L.rollH * 0.42;
  const bandGeo = makeLatheProfile([
    [0, bandY0],
    [L.rRoll + 0.006 * S, bandY0],
    [L.rRoll + 0.007 * S, (bandY0 + bandY1) * 0.5],
    [L.rRoll + 0.006 * S, bandY1],
    [0, bandY1]
  ], 32);
  const bandMesh = markNamedPart(makeMesh('towel_brand_band', bandGeo, matBand));
  rollPivot.add(bandMesh);
  bandGeo.dispose();

  const matBrandLabel = makeCanvasDecal('mat_towel_brand_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFFDF8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.band;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = pal.band;
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.26, 26, 12, -0.35, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#232830';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PURE PLY', w * 0.5, h * 0.55, w - 64);
    ctx2d.fillStyle = '#5D6673';
    ctx2d.font = '600 26px sans-serif';
    ctx2d.fillText('ULTRA ABSORBENT · 2-PLY', w * 0.5, h * 0.78, w - 64);
  }, { width: 512, height: 256, roughness: 0.52, metalness: 0.02 });
  mountSurfaceDecal('towel_brand_label', bandMesh, matBrandLabel, [L.rRoll * 0.92, (bandY1 - bandY0) * 0.78], {
    face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: rollPivot
  });

  // 4. Optional Unfurled Tear-Off Towel Sheet + Perforation Seam
  if (hasLooseSheet) {
    const yMid = L.rollH * 0.50;
    const sheetHalfH = L.rollH * 0.46;
    const sheetHalfT = 0.0042 * S;
    const sheetProfile = [
      [-sheetHalfH, -sheetHalfT],
      [sheetHalfH, -sheetHalfT],
      [sheetHalfH, sheetHalfT],
      [-sheetHalfH, sheetHalfT]
    ];
    const rStart = L.rRoll - 0.004 * S;
    const rWrap = L.rRoll + 0.006 * S;
    const sheetPath = [
      [Math.sin(0.32) * rStart, yMid, Math.cos(0.32) * rStart],
      [Math.sin(0.68) * rWrap, yMid, Math.cos(0.68) * rWrap],
      [Math.sin(0.95) * (rWrap + 0.018 * S), yMid, Math.cos(0.95) * (rWrap + 0.018 * S)],
      [Math.sin(1.06) * (rWrap + 0.072 * S), yMid, Math.cos(1.06) * (rWrap + 0.072 * S)],
      [Math.sin(1.02) * (rWrap + 0.125 * S), yMid, Math.cos(1.02) * (rWrap + 0.125 * S)]
    ];
    const sheetGeo = makeLoftSurface(sheetPath, [
      { t: 0.0, profile: sheetProfile, scale: 1.0 },
      { t: 0.5, profile: sheetProfile, scale: 1.0 },
      { t: 1.0, profile: sheetProfile, scale: 1.0 }
    ], { tubularSeg: 18, radialSeg: 4, normalHint: [0, 1, 0], smoothStep: false });
    const sheetMesh = markNamedPart(makeMesh('towel_loose_sheet', sheetGeo, matPaper));
    rollPivot.add(sheetMesh);
    sheetGeo.dispose();

    const perfGeo = makeRoundedBox(0.006 * S, 0.028 * S, 0.006 * S, 0.002 * S, 1, 2.2);
    const rPerf = rWrap + 0.012 * S;
    const perfX = Math.sin(0.92) * rPerf;
    const perfZ = Math.cos(0.92) * rPerf;
    for (const [pi, pyFrac] of [0.16, 0.33, 0.50, 0.67, 0.84].entries()) {
      const perf = makeMesh(`towel_perf_dash_${pi + 1}`, perfGeo, matBand);
      perf.position.set(perfX, L.rollH * pyFrac, perfZ);
      perf.rotation.y = 0.92;
      rollPivot.add(perf);
    }
    perfGeo.dispose();
  }

  // 5. Optional Spring-Tension Tear Arm (Analytically Spaced to rRoll)
  if (hasTensionArm) {
    const sinA = Math.sin(L.angArm);
    const cosA = Math.cos(L.angArm);
    const rBrk = L.rBase * 0.84;
    const rBarOuter = Math.max(L.rRoll + 0.032 * S, L.rBase * 0.82);
    const rTip = L.rRoll + 0.017 * S;

    const brkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.062 * S, 0.010 * S, 2, 2.5));
    const brkMesh = markNamedPart(makeMesh('tension_arm_bracket', brkGeo, matMetal));
    brkMesh.position.set(sinA * rBrk, L.seatY + 0.016 * S, cosA * rBrk);
    brkMesh.rotation.y = L.angArm;
    animGroup.add(brkMesh);
    brkGeo.dispose();

    const boltGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    const perpX = cosA * 0.020 * S;
    const perpZ = -sinA * 0.020 * S;
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
      const bolt = makeMesh(`tension_arm_bolt_${tag}`, boltGeo, matRubber);
      bolt.position.set(sinA * rBrk + perpX * sgn, L.seatY + 0.038 * S, cosA * rBrk + perpZ * sgn);
      animGroup.add(bolt);
    }
    boltGeo.dispose();

    const armPts = [
      [sinA * rBrk, L.seatY + 0.022 * S, cosA * rBrk],
      [sinA * (rBarOuter + 0.010 * S), L.rollBotY + L.rollH * 0.18, cosA * (rBarOuter + 0.010 * S)],
      [sinA * rBarOuter, L.rollBotY + L.rollH * 0.54, cosA * rBarOuter],
      [sinA * (rTip + 0.004 * S), L.rollBotY + L.rollH * 0.72, cosA * (rTip + 0.004 * S)],
      [sinA * rTip, L.rollBotY + L.rollH * 0.62, cosA * rTip]
    ];
    const armGeo = makeTaperedTube(armPts, [0.012 * S, 0.011 * S, 0.010 * S, 0.0095 * S, 0.009 * S], 18, 10, {
      capEnds: true
    });
    const armMesh = markNamedPart(makeMesh('tension_arm_bar', armGeo, matMetal));
    animGroup.add(armMesh);
    armGeo.dispose();

    const rollerY = L.rollBotY + L.rollH * 0.64;
    const rollerH = 0.145 * S;
    const rollerGeo = makeLatheProfile([
      [0, -rollerH * 0.5], [0.014 * S, -rollerH * 0.5],
      [0.015 * S, 0], [0.014 * S, rollerH * 0.5], [0, rollerH * 0.5]
    ], 16);
    const rollerMesh = markNamedPart(makeMesh('tension_arm_roller', rollerGeo, matRubber));
    rollerMesh.position.set(sinA * rTip, rollerY, cosA * rTip);
    animGroup.add(rollerMesh);
    rollerGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, -0.008 * S], [0.016 * S, -0.008 * S], [0.015 * S, 0.008 * S], [0, 0.008 * S]
    ], 14);
    const capTop = makeMesh('tension_arm_endcap_top', capGeo, matMetal);
    capTop.position.set(sinA * rTip, rollerY + rollerH * 0.5 + 0.005 * S, cosA * rTip);
    const capBot = makeMesh('tension_arm_endcap_bot', capGeo, matMetal);
    capBot.position.set(sinA * rTip, rollerY - rollerH * 0.5 - 0.005 * S, cosA * rTip);
    animGroup.add(capTop, capBot);
    capGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.finialTopY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.finialTopY + 0.005 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_towel_roll_main',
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