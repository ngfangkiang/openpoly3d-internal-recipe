// Asset: soft_pastel_chalk_box | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'soft_pastel_chalk_box',
  name: 'Soft Pastel Chalk Box',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'art_supply', 'customizable_colorway'],
  sceneTags: ['art', 'pastel', 'chalk', 'box', 'stationery', 'crafting', 'studio', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the pastel tray cavity for placing extra art tools or glowing status icons',
    slot_1: 'Front-right tray bay for swapping a blending stump, eraser, or loose chalk stick',
    top_stack: 'Top center of the hinged wooden lid for stacking sketchbooks or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_beech',
      options: ['artisan_beech', 'walnut_atelier', 'studio_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.64,
      step: 0.04
    },
    hasBlendingTools: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.65,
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Beech Pastel Box',
      values: { colorway: 'artisan_beech', accentColor: '', boxWidth: 0.48, hasBlendingTools: true, openAmount: 0.65, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Pocket Pastel Set',
      values: { colorway: 'studio_cream', accentColor: '', boxWidth: 0.36, hasBlendingTools: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Walnut Atelier Case',
      values: { colorway: 'walnut_atelier', accentColor: '', boxWidth: 0.64, hasBlendingTools: true, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Studio Pastel Case',
      values: { colorway: 'walnut_atelier', accentColor: '#FF9E2C', boxWidth: 0.52, hasBlendingTools: true, openAmount: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Full-Spectrum Display',
      values: { colorway: 'studio_cream', accentColor: '#FF3B6B', boxWidth: 0.56, hasBlendingTools: false, openAmount: 0.9, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_tabletop_easel',
    'ceramic_paint_brush_jar',
    'spiral_pastel_sketchbook',
    'brass_sharpening_knife'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_beech', 'walnut_atelier', 'studio_cream'], 'artisan_beech');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.36, 0.64, 0.48);
  const hasBlendingTools = options.hasBlendingTools !== undefined ? Boolean(options.hasBlendingTools) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasBlendingTools, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    artisan_beech:  { wood: '#C89666', trim: '#8F5D34', brass: '#D4A24C', foam: '#3B3942', gem: '#FF8A80' },
    walnut_atelier: { wood: '#6E4726', trim: '#472B15', brass: '#E0B45C', foam: '#4B2832', gem: '#FF9E2C' },
    studio_cream:   { wood: '#E5D5BC', trim: '#B39874', brass: '#C7A058', foam: '#4A5D57', gem: '#4FC3F7' }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_beech;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseD = 0.34 * S;
  const baseH = 0.078 * S;
  const footH = 0.012 * S;
  const lidH = 0.032 * S;
  const wallT = 0.020 * S;
  const cavityDepth = baseH * 0.72;
  const cavityFloorY = footH + baseH - cavityDepth;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const foamH = 0.012 * S;
  const trayTopY = cavityFloorY + 0.002 * S + foamH;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const chalkW = 0.021 * S;
  const chalkH = 0.021 * S;
  const chalkPitch = 0.032 * S;
  const halfBayD = (innerD - 0.014 * S) * 0.5;
  const chalkLen = halfBayD * 0.78;
  const rRivet = 0.0055 * S;
  const rPin = 0.0075 * S;
  const rGem = 0.0115 * S;
  const rStump = 0.0085 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, baseW, baseD, baseH, footH, lidH, wallT, cavityDepth, cavityFloorY,
    innerW, innerD, foamH, trayTopY, lidHingeY, lidHingeZ,
    chalkW, chalkH, chalkPitch, halfBayD, chalkLen,
    rRivet, rPin, rGem, rStump, smoothness
  });

  const matWood = makeMat('mat_box_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_box_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.66, metalness: 0.03,
    microTexture: true, microKind: 'wood'
  });
  const matBrass = makeMat('mat_box_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_box_dark_metal', 'metal_hardware', {
    color: '#3A414A', roughness: 0.42, metalness: 0.48, hdrMetalness: 0.78
  });
  const matFoam = makeMat('mat_tray_foam', 'cloth_accent', {
    color: pal.foam, roughness: 0.90, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matPaper = makeMat('mat_chalk_paper', 'primary_surface', {
    color: '#FFF6E5', roughness: 0.84, metalness: 0.0
  });
  const matEraser = makeMat('mat_kneaded_eraser', 'cloth_accent', {
    color: '#9BA2AD', roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'rubber'
  });
  const matClaspGem = makeMat('mat_clasp_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.14,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.14,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const PASTEL_HEXES = [
    '#F48FB1', '#FFAB91', '#FFCC80', '#FFE082',
    '#C5E1A5', '#80CBC4', '#81D4FA', '#9FA8DA',
    '#B39DDB', '#CE93D8', '#EF9A9A', '#BCAAA4'
  ];
  const pastelMats = PASTEL_HEXES.map((hex, i) => makeMat(`mat_pastel_chalk_${i + 1}`, 'stone_mineral', {
    color: hex, roughness: 0.91, metalness: 0.0,
    microTexture: true, microKind: 'stone'
  }));

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_beech;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_box_wood) matByName.mat_box_wood.color.set(p.wood);
    if (matByName.mat_box_trim) matByName.mat_box_trim.color.set(p.trim);
    if (matByName.mat_box_brass) matByName.mat_box_brass.color.set(p.brass);
    if (matByName.mat_tray_foam) matByName.mat_tray_foam.color.set(p.foam);
    if (matByName.mat_clasp_gem) {
      matByName.mat_clasp_gem.color.set(gHex);
      setDayEmissive(matByName.mat_clasp_gem, gHex, 0.14);
      setNightEmissive(matByName.mat_clasp_gem, gHex, 1.35);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.008 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chalk_box_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.footH + 0.004 * S, 0.044 * S, 0.006 * S, 1, 2.4));
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.baseH + 0.006 * S, 0.026 * S, 0.005 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`box_foot_${tag}`, footGeo, matDarkMetal);
      foot.position.set(sx * (L.baseW * 0.5 - 0.032 * S), L.footH * 0.5 + 0.002 * S, sz * (L.baseD * 0.5 - 0.032 * S));
      animGroup.add(foot);

      const guard = makeMesh(`box_corner_guard_${tag}`, cornerGuardGeo, matBrass);
      guard.position.set(sx * (L.baseW * 0.5 - 0.007 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.007 * S));
      animGroup.add(guard);

      const rivet = makeMesh(`box_corner_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.006 * S), L.footH + L.baseH * 0.78, sz * (L.baseD * 0.5 + 0.005 * S));
      animGroup.add(rivet);
    }

    const sidePullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.016 * S, 0.088 * S, 0.004 * S, 1, 2.4));
    const sidePull = makeMesh(`box_side_trim_${sx > 0 ? 'l' : 'r'}`, sidePullGeo, matTrim);
    sidePull.position.set(sx * (L.baseW * 0.5 + 0.003 * S), L.footH + L.baseH * 0.5, 0);
    animGroup.add(sidePull);
    sidePullGeo.dispose();
  }
  footGeo.dispose();
  cornerGuardGeo.dispose();

  const catchPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.034 * S, 0.022 * S], [0.034 * S, 0.022 * S], [0.028 * S, -0.026 * S], [0, -0.036 * S], [-0.028 * S, -0.026 * S]],
    0.012 * S, 0.0035 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const catchPlate = markNamedPart(makeMesh('box_clasp_plate', catchPlateGeo, matBrass));
  catchPlate.position.set(0, L.lidHingeY - 0.026 * S, L.baseD * 0.5 + 0.004 * S);
  animGroup.add(catchPlate);
  catchPlateGeo.dispose();

  const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
  const claspGem = markNamedPart(makeMesh('box_clasp_gem', claspGemGeo, matClaspGem, false));
  claspGem.position.set(0, L.lidHingeY - 0.025 * S, L.baseD * 0.5 + 0.013 * S);
  animGroup.add(claspGem);
  claspGemGeo.dispose();

  const trayFoamGeo = makeRoundedBox(L.innerW - 0.006 * S, L.foamH, L.innerD - 0.006 * S, 0.003 * S, 1, 2.4);
  const trayFoam = markNamedPart(makeMesh('tray_foam_bed', trayFoamGeo, matFoam));
  trayFoam.position.set(0, L.cavityFloorY + 0.002 * S + L.foamH * 0.5, 0);
  animGroup.add(trayFoam);
  trayFoamGeo.dispose();

  const dividerGeo = makeRoundedBox(L.innerW - 0.008 * S, 0.028 * S, 0.009 * S, 0.0025 * S, 1, 2.4);
  const dividerRail = markNamedPart(makeMesh('tray_center_divider', dividerGeo, matTrim));
  dividerRail.position.set(0, L.trayTopY + 0.011 * S, 0);
  animGroup.add(dividerRail);
  dividerGeo.dispose();

  const usableW = L.innerW - 0.024 * S;
  const cols = Math.max(6, Math.min(12, Math.floor(usableW / L.chalkPitch)));
  const spanX = (cols - 1) * L.chalkPitch;
  const chalkGeo = makeRoundedBox(L.chalkW, L.chalkH, L.chalkLen, 0.004 * S, 1, L.smoothness);
  const bandGeo = makeRoundedBox(L.chalkW + 0.003 * S, L.chalkH + 0.003 * S, L.chalkLen * 0.42, 0.0025 * S, 1, 2.4);

  const rearRowZ = -L.innerD * 0.25 - 0.003 * S;
  const frontRowZ = L.innerD * 0.25 + 0.003 * S;
  const chalkY = L.trayTopY + L.chalkH * 0.5 - 0.002 * S;

  for (let i = 0; i < cols; i++) {
    const xPos = -spanX * 0.5 + i * L.chalkPitch;
    const matIdx = i % pastelMats.length;
    const microYaw = (rand() - 0.5) * 0.055;

    const rearStick = makeMesh(`pastel_rear_${i + 1}`, chalkGeo, pastelMats[matIdx]);
    rearStick.position.set(xPos, chalkY, rearRowZ);
    rearStick.rotation.y = microYaw;
    animGroup.add(rearStick);

    const rearBand = makeMesh(`pastel_rear_wrap_${i + 1}`, bandGeo, matPaper);
    rearBand.position.set(xPos, chalkY, rearRowZ);
    rearBand.rotation.y = microYaw;
    animGroup.add(rearBand);
  }

  const frontChalkCount = hasBlendingTools ? Math.max(3, cols - 3) : cols;
  for (let i = 0; i < frontChalkCount; i++) {
    const xPos = -spanX * 0.5 + i * L.chalkPitch;
    const matIdx = (cols - 1 - i + 4) % pastelMats.length;
    const microYaw = (rand() - 0.5) * 0.065;

    const frontStick = makeMesh(`pastel_front_${i + 1}`, chalkGeo, pastelMats[matIdx]);
    frontStick.position.set(xPos, chalkY, frontRowZ);
    frontStick.rotation.y = microYaw;
    animGroup.add(frontStick);

    const frontBand = makeMesh(`pastel_front_wrap_${i + 1}`, bandGeo, matPaper);
    frontBand.position.set(xPos, chalkY, frontRowZ);
    frontBand.rotation.y = microYaw;
    animGroup.add(frontBand);
  }
  chalkGeo.dispose();
  bandGeo.dispose();

  if (hasBlendingTools) {
    const toolBayDivX = -spanX * 0.5 + (frontChalkCount - 0.5) * L.chalkPitch + 0.004 * S;
    const sideDivGeo = makeRoundedBox(0.008 * S, 0.026 * S, L.halfBayD - 0.008 * S, 0.002 * S, 1, 2.4);
    const sideDiv = makeMesh('tray_tool_divider', sideDivGeo, matTrim);
    sideDiv.position.set(toolBayDivX, L.trayTopY + 0.010 * S, frontRowZ);
    animGroup.add(sideDiv);
    sideDivGeo.dispose();

    const bayCenterX = (toolBayDivX + L.innerW * 0.5 - 0.008 * S) * 0.5;
    const stumpLen = L.chalkLen * 0.92;
    const stumpGeo = makeLatheProfile([
      [0, -stumpLen * 0.5],
      [L.rStump * 0.85, -stumpLen * 0.46],
      [L.rStump, -stumpLen * 0.15],
      [L.rStump * 0.92, stumpLen * 0.22],
      [L.rStump * 0.28, stumpLen * 0.48],
      [0, stumpLen * 0.5]
    ], 12);
    const stump = markNamedPart(makeMesh('blending_stump', stumpGeo, matPaper));
    stump.rotation.x = Math.PI * 0.5;
    stump.rotation.z = 0.08;
    stump.position.set(bayCenterX - 0.016 * S, L.trayTopY + L.rStump - 0.0015 * S, frontRowZ);
    animGroup.add(stump);
    stumpGeo.dispose();

    const eraserGeo = makeSmoothBlob(0.018 * S, {
      wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.6, scaleX: 1.15, scaleY: 0.62, scaleZ: 1.45, seed: 19
    });
    const eraser = markNamedPart(makeMesh('kneaded_eraser', eraserGeo, matEraser));
    eraser.position.set(bayCenterX + 0.018 * S, L.trayTopY + 0.009 * S, frontRowZ + 0.006 * S);
    eraser.rotation.y = -0.22;
    animGroup.add(eraser);
    eraserGeo.dispose();
  }

  const hingePinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.048 * S, 10);
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.024 * S, 0.008 * S, 0.002 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const hx = sx * L.baseW * 0.30;
    const pin = makeMesh(`rear_hinge_pin_${sx > 0 ? 'l' : 'r'}`, hingePinGeo, matBrass);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.005 * S);
    animGroup.add(pin);

    const leafBot = makeMesh(`rear_hinge_leaf_bot_${sx > 0 ? 'l' : 'r'}`, hingeLeafGeo, matBrass);
    leafBot.position.set(hx, L.lidHingeY - 0.016 * S, L.lidHingeZ - 0.003 * S);
    animGroup.add(leafBot);

    const hRivet = makeMesh(`rear_hinge_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matDarkMetal);
    hRivet.position.set(hx, L.lidHingeY - 0.016 * S, L.lidHingeZ - 0.007 * S);
    animGroup.add(hRivet);
  }
  hingePinGeo.dispose();
  rivetGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.62, 0, 0] });

  const lidGeo = makeRecessedPanel(L.baseW, L.lidH, L.baseD, L.wallT, L.lidH * 0.62, 0.008 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('chalk_box_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  for (const sx of [-1, 1]) {
    const leafTop = makeMesh(`rear_hinge_leaf_top_${sx > 0 ? 'l' : 'r'}`, hingeLeafGeo, matBrass);
    leafTop.position.set(sx * L.baseW * 0.30, 0.014 * S, -0.003 * S);
    lidOffset.add(leafTop);
  }
  hingeLeafGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, 0.012 * S, 0.0035 * S, 1, 2.5));
  const hasp = markNamedPart(makeMesh('lid_clasp_hasp', haspGeo, matBrass));
  hasp.position.set(0, 0.006 * S, L.baseD + 0.005 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  if (hasBlendingTools) {
    const lidPadGeo = makeRoundedBox(L.innerW - 0.012 * S, 0.009 * S, L.innerD - 0.012 * S, 0.003 * S, 1, 2.4);
    const lidPad = markNamedPart(makeMesh('lid_foam_cushion', lidPadGeo, matFoam));
    lidPad.position.set(0, L.lidH * 0.52, L.baseD * 0.5);
    lidOffset.add(lidPad);
    lidPadGeo.dispose();
  }

  const matLidLabel = makeCanvasDecal('mat_lid_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8F5D34';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    ctx2d.fillStyle = '#4A2E19';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ATELIER PASTEL', w * 0.5, 92, w - 72);

    ctx2d.fillStyle = '#7A5436';
    ctx2d.font = '600 20px sans-serif';
    ctx2d.fillText('ARTIST SOFT CHALK COLLECTION', w * 0.5, 128, w - 72);

    const swatches = ['#F48FB1', '#FFAB91', '#FFE082', '#A5D6A7', '#81D4FA', '#B39DDB', '#CE93D8'];
    const swW = 38;
    const swGap = 12;
    const totalW = swatches.length * swW + (swatches.length - 1) * swGap;
    const startX = (w - totalW) * 0.5;
    swatches.forEach((c, idx) => {
      ctx2d.fillStyle = c;
      ctx2d.fillRect(startX + idx * (swW + swGap), 156, swW, 56);
    });
  }, { width: 512, height: 256, roughness: 0.78, metalness: 0.04 });

  mountSurfaceDecal('lid_brand_label', lidMesh, matLidLabel, [L.baseW * 0.62, L.baseD * 0.48], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  addSocket('interior_socket', animGroup, [0, L.trayTopY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.innerW * 0.30, L.trayTopY + 0.015 * S, frontRowZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_chalk_box_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_chalk_box_lid',
    type: 'box',
    parentNode: lidOffset,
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