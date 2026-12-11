// Asset: isometric_cottage_window | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Isometric cottage casement window prop with hinged louvered shutters, recessed glass bay, and optional flower box.

export const meta = {
  id: 'isometric_cottage_window',
  name: 'Isometric Cottage Window Prop',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'openable_shutters', 'day_night_glow', 'customizable_colorway'],
  sceneTags: ['isometric', 'window', 'prop', 'cozy', 'cottage', 'shutter', 'interior'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    window_sill: 'Center of the protruding window sill ledge for placing potted plants, candles, or small props',
    top_stack: 'Top center of the upper window cornice lintel for hanging vines or bunting'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_oak',
      options: ['warm_oak', 'coastal_sage', 'midnight_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    windowWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.10,
      min: 0.85,
      max: 1.45,
      step: 0.05
    },
    hasFlowerBox: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
      label: 'Warm Oak Cottage Window',
      values: { colorway: 'warm_oak', accentColor: '', windowWidth: 1.10, hasFlowerBox: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Coastal Casement',
      values: { colorway: 'coastal_sage', accentColor: '', windowWidth: 0.85, hasFlowerBox: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Open Garden Window',
      values: { colorway: 'warm_oak', accentColor: '', windowWidth: 1.45, hasFlowerBox: true, openAmount: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Hearthlit Window',
      values: { colorway: 'midnight_slate', accentColor: '#FF9E2C', windowWidth: 1.15, hasFlowerBox: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Sunlit Veranda Window',
      values: { colorway: 'coastal_sage', accentColor: '#00E5FF', windowWidth: 1.30, hasFlowerBox: false, openAmount: 0.85, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'isometric_potted_monstera',
    'isometric_wooden_bookshelf',
    'isometric_brass_wall_lantern',
    'isometric_cozy_window_seat'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_oak', 'coastal_sage', 'midnight_slate'], 'warm_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const windowWidth = clamp(options.windowWidth, 0.85, 1.45, 1.10);
  const hasFlowerBox = options.hasFlowerBox !== undefined ? Boolean(options.hasFlowerBox) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, windowWidth, hasFlowerBox, openAmount, nightMode, scale: scaleVal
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
    warm_oak: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      shutter: '#3B8C5A',
      trim: '#E8DAC2',
      iron: '#3A414A',
      brass: '#D4A24C',
      dayPane: '#7EC8E3',
      nightGlow: '#FF9E2C',
      bloom: '#FF6B7A',
      foliage: '#4C9A4A'
    },
    coastal_sage: {
      wood: '#C8B89E',
      woodDark: '#8E7B60',
      shutter: '#4D8B9A',
      trim: '#F4EFE6',
      iron: '#48525E',
      brass: '#D9AE5F',
      dayPane: '#8FD3F4',
      nightGlow: '#FFB44C',
      bloom: '#FFD166',
      foliage: '#56A846'
    },
    midnight_slate: {
      wood: '#6A5646',
      woodDark: '#47382D',
      shutter: '#3C5472',
      trim: '#B8C2CC',
      iron: '#2F3540',
      brass: '#D4A24C',
      dayPane: '#6BA7CC',
      nightGlow: '#FF9E2C',
      bloom: '#FF8A80',
      foliage: '#3D7D4E'
    }
  };

  const pal = PALETTES[colorway] || PALETTES.warm_oak;
  const glowHex = resolveHex(accentColor, pal.nightGlow);

  const S = scaleVal;
  const smooth = roleProfile ? roleProfile.smoothness : 2.35;
  const winW = windowWidth * S;
  const winH = 1.24 * S;
  const frameD = 0.16 * S;
  const frameBorder = 0.088 * S;
  const recessDepth = 0.105 * S;
  const recessFloorZ = frameD - recessDepth;
  const innerW = winW - frameBorder * 2;
  const innerH = winH - frameBorder * 2;
  const sillY = 0.26 * S;
  const winCenterY = sillY + winH * 0.5;
  const sillW = winW + 0.18 * S;
  const sillH = 0.068 * S;
  const sillD = frameD + 0.16 * S;
  const lintelW = winW + 0.14 * S;
  const lintelH = 0.084 * S;
  const lintelD = frameD + 0.072 * S;
  const crownW = lintelW + 0.064 * S;
  const crownH = 0.044 * S;
  const crownD = lintelD + 0.036 * S;
  const shutterW = winW * 0.485;
  const shutterH = winH - 0.048 * S;
  const shutterD = 0.046 * S;
  const hingeX = winW * 0.5 + 0.014 * S;
  const hingeZ = frameD + 0.012 * S;
  const openRad = openAmount * 2.35;
  const boxW = Math.min(winW * 0.84, sillW - 0.14 * S);
  const boxH = 0.175 * S;
  const boxD = 0.185 * S;

  const L = strictLayout({
    S, smooth, winW, winH, frameD, frameBorder, recessDepth, recessFloorZ,
    innerW, innerH, sillY, winCenterY, sillW, sillH, sillD,
    lintelW, lintelH, lintelD, crownW, crownH, crownD,
    shutterW, shutterH, shutterD, hingeX, hingeZ, openRad,
    boxW, boxH, boxD
  });

  const matWood = makeMat('mat_window_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_window_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.03
  });
  const matShutter = makeMat('mat_window_shutter', 'primary_surface', {
    color: pal.shutter, roughness: 0.62, metalness: 0.04, microTexture: true, microKind: 'wood'
  });
  const matTrim = makeMat('mat_window_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.72, metalness: 0.02
  });
  const matIron = makeMat('mat_window_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_window_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_window_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_window_glow', 'emissive_core', {
    color: nightMode ? glowHex : pal.dayPane,
    roughness: 0.16, metalness: 0.08,
    emissive: nightMode ? glowHex : pal.dayPane,
    emissiveIntensity: nightMode ? 1.25 : 0.14,
    dayEmissive: pal.dayPane, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  const matSoil = makeMat('mat_window_soil', 'stone_mineral', {
    color: '#4B3626', roughness: 0.90, metalness: 0.01
  });
  const matFoliage = makeMat('mat_window_foliage', 'cloth_accent', {
    color: pal.foliage, roughness: 0.54, metalness: 0.02
  });
  const matBloom = makeMat('mat_window_bloom', 'organic_skin', {
    color: pal.bloom, roughness: 0.44, metalness: 0.02
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
    const gHex = rHex(applied.accentColor, p.nightGlow);
    if (matByName.mat_window_wood) matByName.mat_window_wood.color.set(p.wood);
    if (matByName.mat_window_wood_dark) matByName.mat_window_wood_dark.color.set(p.woodDark);
    if (matByName.mat_window_shutter) matByName.mat_window_shutter.color.set(p.shutter);
    if (matByName.mat_window_trim) matByName.mat_window_trim.color.set(p.trim);
    if (matByName.mat_window_iron) matByName.mat_window_iron.color.set(p.iron);
    if (matByName.mat_window_brass) matByName.mat_window_brass.color.set(p.brass);
    if (matByName.mat_window_foliage) matByName.mat_window_foliage.color.set(p.foliage);
    if (matByName.mat_window_bloom) matByName.mat_window_bloom.color.set(p.bloom);
    if (matByName.mat_window_glow) {
      matByName.mat_window_glow.color.set(applied.nightMode ? gHex : p.dayPane);
      setDayEmissive(matByName.mat_window_glow, p.dayPane, 0.14);
      setNightEmissive(matByName.mat_window_glow, gHex, 1.25);
    }
  });

  // 1. Recessed Main Window Frame & Rear Wall Detail
  const frameGeo = makeRecessedPanel(L.winW, L.winH, L.frameD, L.frameBorder, L.recessDepth, 0.014 * S, { upAxis: '+z' });
  const frameMesh = markNamedPart(makeMesh('window_frame', frameGeo, matWood));
  frameMesh.position.set(0, L.winCenterY, L.frameD * 0.5);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  const rearPlateGeo = makeRecessedPanel(L.winW - 0.04 * S, L.winH - 0.04 * S, 0.018 * S, 0.055 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' });
  const rearPlate = makeMesh('window_rear_backing', rearPlateGeo, matWoodDark);
  rearPlate.position.set(0, L.winCenterY, 0.011 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  // 2. Interior Lit Backdrop Pane, Outer Clear Glass & Stepped Mullions
  const glowPaneGeo = makeRoundedBox(L.innerW + 0.016 * S, L.innerH + 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.5);
  const glowPane = markNamedPart(makeMesh('window_glow_pane', glowPaneGeo, matGlow, false));
  glowPane.position.set(0, L.winCenterY, L.recessFloorZ + 0.012 * S);
  animGroup.add(glowPane);
  glowPaneGeo.dispose();

  const glassGeo = makeRoundedBox(L.innerW + 0.010 * S, L.innerH + 0.010 * S, 0.008 * S, 0.002 * S, 1, 2.5);
  const glassMesh = markNamedPart(makeMesh('window_glass_outer', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.winCenterY, L.recessFloorZ + 0.028 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const mulVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.innerH + 0.020 * S, 0.024 * S, 0.006 * S, 2, L.smooth));
  const mulV = markNamedPart(makeMesh('window_mullion_v', mulVGeo, matTrim));
  mulV.position.set(0, L.winCenterY, L.recessFloorZ + 0.048 * S);
  animGroup.add(mulV);
  mulVGeo.dispose();

  const mulHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.020 * S, 0.036 * S, 0.020 * S, 0.006 * S, 2, L.smooth));
  const mulH = markNamedPart(makeMesh('window_mullion_h', mulHGeo, matTrim));
  mulH.position.set(0, L.winCenterY + 0.04 * S, L.recessFloorZ + 0.056 * S);
  animGroup.add(mulH);
  mulHGeo.dispose();

  const rBoss = 0.026 * S;
  const bossGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rBoss, 0)));
  const bossMesh = makeMesh('window_mullion_boss', bossGeo, matBrass);
  bossMesh.scale.set(1.0, 1.0, 0.55);
  bossMesh.position.set(0, L.winCenterY + 0.04 * S, L.recessFloorZ + 0.072 * S);
  animGroup.add(bossMesh);
  bossGeo.dispose();

  // 3. Upper Cornice Lintel, Stepped Crown & Keystone
  const lintelY = L.sillY + L.winH + L.lintelH * 0.5 - 0.008 * S;
  const lintelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lintelW, L.lintelH, L.lintelD, 0.014 * S, 2, L.smooth));
  const lintelMesh = markNamedPart(makeMesh('window_lintel', lintelGeo, matWood));
  lintelMesh.position.set(0, lintelY, L.lintelD * 0.5);
  animGroup.add(lintelMesh);
  lintelGeo.dispose();

  const crownY = lintelY + L.lintelH * 0.5 + L.crownH * 0.5 - 0.008 * S;
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownW, L.crownH, L.crownD, 0.010 * S, 2, L.smooth));
  const crownMesh = markNamedPart(makeMesh('window_crown', crownGeo, matWoodDark));
  crownMesh.position.set(0, crownY, L.crownD * 0.5);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.068 * S, 0.052 * S], [0.068 * S, 0.052 * S], [0.048 * S, -0.052 * S], [-0.048 * S, -0.052 * S]],
    0.030 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const keystone = makeMesh('window_keystone', keystoneGeo, matTrim);
  keystone.position.set(0, lintelY, L.lintelD + 0.006 * S);
  animGroup.add(keystone);
  keystoneGeo.dispose();

  const rRivet = 0.012 * S;
  const studGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    const stud = makeMesh(`lintel_stud_${sx > 0 ? 'l' : 'r'}`, studGeo, matBrass);
    stud.position.set(sx * (L.lintelW * 0.42), lintelY, L.lintelD + 0.004 * S);
    animGroup.add(stud);
  }

  // 4. Protruding Window Sill & Twin Sculpted Corbel Brackets
  const sillCenterY = L.sillY - L.sillH * 0.5 + 0.008 * S;
  const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sillW, L.sillH, L.sillD, 0.014 * S, 2, L.smooth));
  const sillMesh = markNamedPart(makeMesh('window_sill', sillGeo, matWood));
  sillMesh.position.set(0, sillCenterY, L.sillD * 0.5);
  animGroup.add(sillMesh);
  sillGeo.dispose();

  const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.22 * S, 0], [0.22 * S, -0.045 * S], [0.12 * S, -0.11 * S], [0.055 * S, -0.19 * S], [0, -0.19 * S]],
    0.064 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const corbel = markNamedPart(makeMesh(`sill_corbel_${sx > 0 ? 'l' : 'r'}`, corbelGeo, matWoodDark));
    corbel.position.set(sx * (L.winW * 0.36), sillCenterY - L.sillH * 0.5 + 0.010 * S, 0.008 * S);
    animGroup.add(corbel);
  }
  corbelGeo.dispose();

  // 5. Front Sill Cottage Emblem Decal
  const matPlaqueDecal = makeCanvasDecal('mat_window_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A3423';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8DAC2';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.18, h * 0.5);
    ctx2d.lineTo(w * 0.36, h * 0.5);
    ctx2d.moveTo(w * 0.64, h * 0.5);
    ctx2d.lineTo(w * 0.82, h * 0.5);
    ctx2d.stroke();
  }, { width: 256, height: 96, roughness: 0.38, metalness: 0.20 });

  mountSurfaceDecal('window_sill_plaque', sillMesh, matPlaqueDecal, [0.22 * S, 0.044 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Articulated Twin Louvered Shutters (Zeroed Rest Pose + Hinge Sweep Clearance)
  const rHinge = 0.015 * S;
  const hingeBarrelGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.088 * S, 10);
  const shutterFrameGeo = makeRecessedPanel(L.shutterW, L.shutterH, L.shutterD, 0.056 * S, 0.024 * S, 0.008 * S, { upAxis: '+z' });
  const slatGeo = makeRoundedBox(L.shutterW - 0.10 * S, 0.052 * S, 0.016 * S, 0.004 * S, 1, 2.5);
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shutterW * 0.56, 0.042 * S, 0.014 * S, 0.004 * S, 1, 3.0));
  const latchGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 12);

  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const pivotName = `door_${side}_pivot`;
    const limitsY = side === 'l' ? [0, 145] : [-145, 0];

    // Stationary frame-side hinge knuckles
    for (const hy of [-L.shutterH * 0.32, L.shutterH * 0.32]) {
      const barrel = makeMesh(`shutter_hinge_${side}_${hy > 0 ? 'top' : 'bot'}`, hingeBarrelGeo, matIron);
      barrel.position.set(sgn * L.hingeX, L.winCenterY + hy, L.hingeZ);
      animGroup.add(barrel);
    }

    const shutterPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * L.hingeX, L.winCenterY, L.hingeZ], {
      role: 'shutter_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: limitsY },
      defaultOpenRatio: openAmount
    }));

    const shutterOffset = makeOffsetGroup(shutterPivot, `door_${side}_open_offset`, {
      rot: [0, sgn * L.openRad, 0]
    });

    const panelCenterX = -sgn * (L.shutterW * 0.5 + 0.006 * S);
    const panelZ = L.shutterD * 0.5;
    const panel = markNamedPart(makeMesh(`shutter_panel_${side}`, shutterFrameGeo, matShutter));
    panel.position.set(panelCenterX, 0, panelZ);
    shutterOffset.add(panel);

    const slatCount = 4;
    for (let i = 0; i < slatCount; i++) {
      const u = (i / (slatCount - 1)) * 2 - 1;
      const slat = makeMesh(`shutter_slat_${side}_${i + 1}`, slatGeo, matShutter);
      slat.position.set(panelCenterX, u * (L.shutterH * 0.30), L.shutterD * 0.55);
      slat.rotation.x = 0.28;
      shutterOffset.add(slat);
    }

    for (const [hIdx, hy] of [[1, -L.shutterH * 0.32], [2, L.shutterH * 0.32]]) {
      const strap = makeMesh(`shutter_strap_${side}_${hIdx}`, strapGeo, matIron);
      strap.position.set(-sgn * (L.shutterW * 0.28), hy, L.shutterD + 0.006 * S);
      shutterOffset.add(strap);

      const rivet = makeMesh(`shutter_rivet_${side}_${hIdx}`, studGeo, matBrass);
      rivet.position.set(-sgn * (L.shutterW * 0.46), hy, L.shutterD + 0.013 * S);
      shutterOffset.add(rivet);
    }

    const latch = makeMesh(`shutter_latch_${side}`, latchGeo, matBrass);
    latch.position.set(-sgn * (L.shutterW - 0.048 * S), -0.02 * S, L.shutterD + 0.012 * S);
    shutterOffset.add(latch);
  }

  hingeBarrelGeo.dispose();
  shutterFrameGeo.dispose();
  slatGeo.dispose();
  strapGeo.dispose();
  latchGeo.dispose();
  studGeo.dispose();

  // 7. Optional Cozy Window Flower Box (Structure Knob Toggle)
  if (hasFlowerBox) {
    const boxCenterY = sillCenterY + L.sillH * 0.5 + L.boxH * 0.5 - 0.010 * S;
    const boxCenterZ = L.sillD - L.boxD * 0.5 - 0.016 * S;

    const planterGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.024 * S, L.boxH * 0.65, 0.008 * S, { upAxis: '+y' });
    const planterMesh = markNamedPart(makeMesh('window_flower_box', planterGeo, matWoodDark));
    planterMesh.position.set(0, boxCenterY, boxCenterZ);
    animGroup.add(planterMesh);
    planterGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, L.boxH + 0.010 * S, L.boxD + 0.014 * S, 0.005 * S, 1, 3.0));
    for (const sx of [-1, 1]) {
      const band = makeMesh(`flower_box_band_${sx > 0 ? 'l' : 'r'}`, bandGeo, matIron);
      band.position.set(sx * (L.boxW * 0.34), boxCenterY, boxCenterZ);
      animGroup.add(band);
    }
    bandGeo.dispose();

    const soilGeo = makeSmoothBlob(L.boxD * 0.42, {
      wSeg: 10, hSeg: 8, amp: 0.06, freq: 3.2,
      scaleX: (L.boxW * 0.44) / (L.boxD * 0.42), scaleY: 0.42, scaleZ: 0.85, seed: 11
    });
    const soilMesh = makeMesh('flower_box_soil', soilGeo, matSoil);
    soilMesh.position.set(0, boxCenterY + L.boxH * 0.24, boxCenterZ);
    animGroup.add(soilMesh);
    soilGeo.dispose();

    const bushGeo = makeSmoothBlob(0.088 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.5, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.0, seed: 23 });
    const rBloom = 0.032 * S;
    const bloomGeo = makeFaceted(new THREE.DodecahedronGeometry(rBloom, 0));

    const bushCount = 6;
    for (let i = 0; i < bushCount; i++) {
      const t = (i / (bushCount - 1)) * 2 - 1;
      const bx = t * (L.boxW * 0.38);
      const bz = boxCenterZ + (i % 2 === 0 ? 0.018 : -0.016) * S;
      const by = boxCenterY + L.boxH * 0.48 + (i === 1 || i === 4 ? 0.022 : 0.0) * S;
      const bush = makeMesh(`flower_foliage_${i + 1}`, bushGeo, matFoliage);
      bush.position.set(bx, by, bz);
      bush.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
      animGroup.add(bush);
    }

    // Asymmetric floral cluster & trailing accent
    const bloomOffsets = [
      [-0.36, 0.065, 0.038],
      [-0.14, 0.082, -0.012],
      [0.06, 0.070, 0.042],
      [0.24, 0.088, 0.010],
      [0.38, 0.056, 0.032]
    ];
    for (const [idx, [fx, fy, fz]] of bloomOffsets.entries()) {
      const bloom = makeMesh(`flower_bloom_${idx + 1}`, bloomGeo, matBloom);
      bloom.position.set(fx * L.boxW, boxCenterY + L.boxH * 0.48 + fy * S, boxCenterZ + fz * S);
      bloom.rotation.set(rand() * 0.5, rand() * Math.PI, rand() * 0.5);
      animGroup.add(bloom);
    }

    // Hero asymmetry: trailing vine tuft spilling slightly over the left (+X) box corner
    const vine = makeMesh('flower_trailing_vine', bushGeo, matFoliage);
    vine.scale.set(0.68, 1.15, 0.68);
    vine.position.set(L.boxW * 0.44, boxCenterY + 0.01 * S, boxCenterZ + L.boxD * 0.48);
    vine.rotation.set(0.22, 0.4, -0.25);
    animGroup.add(vine);

    bushGeo.dispose();
    bloomGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('window_sill', animGroup, [0, sillCenterY + L.sillH * 0.5 + (hasFlowerBox ? L.boxH : 0), L.sillD * 0.65], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, crownY + L.crownH * 0.5, L.crownD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_window_body',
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