// Asset: urban_snack_machine | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'urban_snack_machine',
  name: 'Urban Snack Machine',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_dispenser', 'illuminated_night', 'customizable_colorway'],
  sceneTags: ['urban', 'street', 'vending', 'snack', 'machine', 'retro', 'prop', 'retail'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower recessed pickup chute for spawned snack or drink pickups',
    top_stack: 'Top roof deck of the vending cabinet for signage, boxes, or rooftop props',
    slot_1: 'Right-side street utility mount for a recycling bin or flyer rack'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_red',
      options: ['metro_red', 'mint_retro', 'midnight_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.86,
      max: 1.26,
      step: 0.04
    },
    hasTopSignboard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Red Snack Machine',
      values: { colorway: 'metro_red', accentColor: '', cabinetWidth: 1.04, hasTopSignboard: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Alley Unit',
      values: { colorway: 'midnight_steel', accentColor: '', cabinetWidth: 0.86, hasTopSignboard: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Mint Corner Vendor',
      values: { colorway: 'mint_retro', accentColor: '', cabinetWidth: 1.24, hasTopSignboard: true, openAmount: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Neon Midnight Vendor',
      values: { colorway: 'metro_red', accentColor: '#00E5FF', cabinetWidth: 1.08, hasTopSignboard: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Service Open Unit',
      values: { colorway: 'mint_retro', accentColor: '#FF9E2C', cabinetWidth: 1.18, hasTopSignboard: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'street_recycling_bin',
    'retro_drink_cooler',
    'metro_ticket_kiosk',
    'corner_neon_signpost'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
    makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_red', 'mint_retro', 'midnight_steel'], 'metro_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.86, 1.26, 1.04);
  const hasTopSignboard = options.hasTopSignboard !== undefined ? Boolean(options.hasTopSignboard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasTopSignboard, openAmount, nightMode, scale: scaleVal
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
    metro_red:      { body: '#C93B4B', trim: '#2E3440', interior: '#ECEFF4', chrome: '#B8C4D0', glow: '#FF9E2C', screen: '#00E5FF', snackA: '#F59E0B', snackB: '#3B82F6', snackC: '#10B981' },
    mint_retro:     { body: '#49A692', trim: '#343D46', interior: '#F7F3E8', chrome: '#C4CFD9', glow: '#FF7B54', screen: '#38BDF8', snackA: '#EF4444', snackB: '#FBBF24', snackC: '#8B5CF6' },
    midnight_steel: { body: '#3B4859', trim: '#232830', interior: '#E2E8F0', chrome: '#A8B5C4', glow: '#00E5FF', screen: '#22D3EE', snackA: '#F97316', snackB: '#EC4899', snackC: '#84CC16' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_red;
  const glowHex = resolveHex(accentColor, pal.glow);
  const screenHex = resolveHex(accentColor, pal.screen);

  const S = scaleVal;
  const footH = 0.052 * S;
  const plinthH = 0.11 * S;
  const bodyW = cabinetWidth * S;
  const bodyH = 1.66 * S;
  const bodyD = 0.76 * S;
  const sideWallThick = 0.044 * S;
  const roofH = 0.064 * S;
  const bayDepth = 0.28 * S;
  const rearD = bodyD - bayDepth;
  const bodyBotY = footH + plinthH;
  const bodyTopY = bodyBotY + bodyH;
  const bodyCenterY = bodyBotY + bodyH * 0.5;
  const bayBackZ = -bodyD * 0.5 + rearD;
  const bayCenterZ = bayBackZ + bayDepth * 0.5;
  const frontZ = bodyD * 0.5;
  const innerW = bodyW - sideWallThick * 2;
  const bayGap = 0.014 * S;
  const bayW = innerW * 0.665;
  const ctrlW = innerW - bayW - bayGap;
  const bayCenterX = -innerW * 0.5 + bayW * 0.5;
  const ctrlCenterX = innerW * 0.5 - ctrlW * 0.5;
  const chuteH = 0.34 * S;
  const dividerH = 0.056 * S;
  const dispH = bodyH - chuteH - dividerH - 0.036 * S;
  const chuteCenterY = bodyBotY + 0.018 * S + chuteH * 0.5;
  const dividerCenterY = chuteCenterY + chuteH * 0.5 + dividerH * 0.5;
  const dispCenterY = dividerCenterY + dividerH * 0.5 + dispH * 0.5;
  const signH = 0.24 * S;
  const signW = bodyW * 0.84;
  const signD = 0.14 * S;
  const signBaseY = bodyTopY + roofH + 0.055 * S;

  const L = strictLayout({
    S, footH, plinthH, bodyW, bodyH, bodyD, sideWallThick, roofH,
    bayDepth, rearD, bodyBotY, bodyTopY, bodyCenterY, bayBackZ, bayCenterZ,
    frontZ, innerW, bayGap, bayW, ctrlW, bayCenterX, ctrlCenterX,
    chuteH, dividerH, dispH, chuteCenterY, dividerCenterY, dispCenterY,
    signH, signW, signD, signBaseY
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);
  const matBody = makeMat('mat_vendor_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_vendor_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.66, metalness: 0.18,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_vendor_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matInterior = makeMat('mat_vendor_interior', 'primary_surface', {
    color: pal.interior, roughness: 0.54, metalness: 0.04
  });
  const matChrome = makeMat('mat_vendor_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_vendor_dark_metal', 'metal_hardware', {
    color: '#3A414A', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_vendor_glass', 'glass_clear', {
    color: '#B8E8FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_vendor_glow', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matInteriorLight = makeMat('mat_vendor_interior_light', 'emissive_core', {
    color: '#FFF6E5', roughness: 0.20, metalness: 0.04,
    emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.30 : 0.28,
    dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.28,
    nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.30
  });
  const matSnackA = makeMat('mat_snack_a', 'cloth_accent', { color: pal.snackA, roughness: 0.42, metalness: 0.06 });
  const matSnackB = makeMat('mat_snack_b', 'cloth_accent', { color: pal.snackB, roughness: 0.36, metalness: 0.14 });
  const matSnackC = makeMat('mat_snack_c', 'cloth_accent', { color: pal.snackC, roughness: 0.46, metalness: 0.05 });

  const matLedDecal = makeCanvasDecal('mat_vendor_led_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1724';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#38BDF8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('A1  $2.50', w * 0.5, h * 0.42, w - 32);
    ctx2d.fillStyle = '#7DD3FC';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('TAP OR INSERT', w * 0.5, h * 0.76, w - 32);
  }, {
    width: 256, height: 128, roughness: 0.16, metalness: 0.08, transparent: false,
    emissive: screenHex, emissiveIntensity: nightMode ? 1.25 : 0.35,
    dayEmissive: screenHex, dayEmissiveIntensity: 0.35,
    nightEmissive: screenHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matMarqueeDecal = makeCanvasDecal('mat_vendor_marquee_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2430';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#1A1F2C';
    ctx2d.fillRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 74px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SNACK 24H', w * 0.5, h * 0.52, w - 56);
  }, {
    width: 512, height: 128, roughness: 0.22, metalness: 0.06, transparent: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matPushDecal = makeCanvasDecal('mat_vendor_push_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(12, 16, w - 24, h - 32);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(18, 22, w - 36, h - 44);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 36px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PUSH', w * 0.5, h * 0.52, w - 48);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.12 });

  const matSideDecal = makeCanvasDecal('mat_vendor_side_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(24, 32, w - 48, 36);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(24, 80, w - 48, 22);
    ctx2d.fillStyle = '#1E2430';
    ctx2d.fillRect(24, 122, w - 48, 120);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FRESH', w * 0.5, 162, w - 72);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('SNACKS', w * 0.5, 208, w - 72);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.08 });

  const matRearSpecDecal = makeCanvasDecal('mat_vendor_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#CBD5E1';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#334155';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#0F172A';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MODEL UVM-24', w * 0.5, h * 0.34, w - 28);
    ctx2d.fillStyle = '#DC2626';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('240V SERVICE', w * 0.5, h * 0.70, w - 28);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.28, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_red;
    const gHex = rHex(applied.accentColor, p.glow);
    const sHex = rHex(applied.accentColor, p.screen);
    if (matByName.mat_vendor_body) matByName.mat_vendor_body.color.set(p.body);
    if (matByName.mat_vendor_trim) matByName.mat_vendor_trim.color.set(p.trim);
    if (matByName.mat_vendor_interior) matByName.mat_vendor_interior.color.set(p.interior);
    if (matByName.mat_vendor_chrome) matByName.mat_vendor_chrome.color.set(p.chrome);
    if (matByName.mat_snack_a) matByName.mat_snack_a.color.set(p.snackA);
    if (matByName.mat_snack_b) matByName.mat_snack_b.color.set(p.snackB);
    if (matByName.mat_snack_c) matByName.mat_snack_c.color.set(p.snackC);
    if (matByName.mat_vendor_glow) {
      matByName.mat_vendor_glow.color.set(gHex);
      setDayEmissive(matByName.mat_vendor_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_vendor_glow, gHex, 1.45);
    }
    if (matByName.mat_vendor_interior_light) {
      setDayEmissive(matByName.mat_vendor_interior_light, '#FFF6E5', 0.28);
      setNightEmissive(matByName.mat_vendor_interior_light, '#FFF6E5', 1.30);
    }
    if (matByName.mat_vendor_led_decal) {
      setDayEmissive(matByName.mat_vendor_led_decal, sHex, 0.35);
      setNightEmissive(matByName.mat_vendor_led_decal, sHex, 1.25);
    }
    if (matByName.mat_vendor_marquee_decal) {
      setDayEmissive(matByName.mat_vendor_marquee_decal, gHex, 0.20);
      setNightEmissive(matByName.mat_vendor_marquee_decal, gHex, 1.15);
    }
  });

  // 1. Feet & Plinth Base
  const rFoot = 0.048 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot, 0], [rFoot, 0.018 * S], [rFoot * 0.62, 0.024 * S], [rFoot * 0.62, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`vendor_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.095 * S), 0, sz * (L.bodyD * 0.5 - 0.095 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRoundedBox(L.bodyW - 0.032 * S, L.plinthH + 0.012 * S, L.bodyD - 0.032 * S, 0.014 * S, 2, smoothVal);
  const plinthMesh = markNamedPart(makeMesh('vendor_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const kickVentGeo = makeRecessedPanel(L.bodyW * 0.56, L.plinthH * 0.52, 0.026 * S, 0.012 * S, 0.016 * S, 0.004 * S, { face: '+z' });
  const kickVent = makeMesh('vendor_kick_vent', kickVentGeo, matDarkMetal);
  kickVent.position.set(0, L.footH + L.plinthH * 0.48, (L.bodyD - 0.032 * S) * 0.5 + 0.004 * S);
  animGroup.add(kickVent);
  kickVentGeo.dispose();

  // 2. Main Cabinet Shell (Non-overlapping Rear Core + Full-Depth Side Walls + Overhanging Roof Cap)
  const rearCoreGeo = makeRoundedBox(L.innerW + 0.016 * S, L.bodyH, L.rearD, 0.018 * S, 2, smoothVal);
  const rearCoreMesh = markNamedPart(makeMesh('vendor_rear_core', rearCoreGeo, matBody));
  rearCoreMesh.position.set(0, L.bodyCenterY, -L.bodyD * 0.5 + L.rearD * 0.5);
  animGroup.add(rearCoreMesh);
  rearCoreGeo.dispose();

  const sideWallGeo = makeRoundedBox(L.sideWallThick, L.bodyH, L.bodyD, 0.014 * S, 2, smoothVal);
  const sideWallL = markNamedPart(makeMesh('vendor_side_wall_l', sideWallGeo, matBody));
  sideWallL.position.set(-L.bodyW * 0.5 + L.sideWallThick * 0.5, L.bodyCenterY, 0);
  animGroup.add(sideWallL);

  const sideWallR = markNamedPart(makeMesh('vendor_side_wall_r', sideWallGeo, matBody));
  sideWallR.position.set(L.bodyW * 0.5 - L.sideWallThick * 0.5, L.bodyCenterY, 0);
  animGroup.add(sideWallR);
  sideWallGeo.dispose();

  mountSurfaceDecal('vendor_side_graphic_l', sideWallL, matSideDecal, [0.44 * S, 0.44 * S], {
    face: '-x', offsetUV: [0, 0.16 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('vendor_side_graphic_r', sideWallR, matSideDecal, [0.44 * S, 0.44 * S], {
    face: '+x', offsetUV: [0, 0.16 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const sideBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.14 * S, 0.16 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const bumper = makeMesh(`vendor_corner_bumper_${sx > 0 ? 'r' : 'l'}`, sideBumperGeo, matRubber);
    bumper.position.set(sx * (L.bodyW * 0.5 + 0.006 * S), L.bodyBotY + 0.11 * S, L.frontZ - 0.11 * S);
    animGroup.add(bumper);
  }
  sideBumperGeo.dispose();

  const roofCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.028 * S, L.roofH, L.bodyD + 0.028 * S, 0.018 * S, 2, smoothVal));
  const roofCapMesh = markNamedPart(makeMesh('vendor_roof_cap', roofCapGeo, matTrim));
  roofCapMesh.position.set(0, L.bodyTopY + L.roofH * 0.5, 0);
  animGroup.add(roofCapMesh);
  roofCapGeo.dispose();

  // Top-down mechanical cooling fan box
  const roofUnitGeo = makeRecessedPanel(L.bodyW * 0.44, 0.044 * S, L.bodyD * 0.42, 0.032 * S, 0.024 * S, 0.008 * S, { upAxis: '+y' });
  const roofUnit = makeMesh('vendor_roof_cooler', roofUnitGeo, matDarkMetal);
  roofUnit.position.set(-L.bodyW * 0.16, L.bodyTopY + L.roofH + 0.018 * S, -L.bodyD * 0.14);
  animGroup.add(roofUnit);
  roofUnitGeo.dispose();

  // 3. Recessed Showcase Bay, Shelves, Spiral Coils & Snacks
  const showcaseBayGeo = makeRecessedPanel(L.bayW, L.dispH, L.bayDepth, 0.034 * S, L.bayDepth - 0.024 * S, 0.010 * S, { face: '+z' });
  const showcaseBayMesh = markNamedPart(makeMesh('vendor_showcase_bay', showcaseBayGeo, matInterior));
  showcaseBayMesh.position.set(L.bayCenterX, L.dispCenterY, L.bayCenterZ);
  animGroup.add(showcaseBayMesh);
  showcaseBayGeo.dispose();

  const lightBarGeo = makeRoundedBox(L.bayW - 0.10 * S, 0.024 * S, 0.036 * S, 0.006 * S, 1, 2.4);
  const lightBar = makeMesh('vendor_showcase_light_bar', lightBarGeo, matInteriorLight, false);
  lightBar.position.set(L.bayCenterX, L.dispCenterY + L.dispH * 0.5 - 0.048 * S, L.bayCenterZ + 0.03 * S);
  animGroup.add(lightBar);
  lightBarGeo.dispose();

  const shelfW = L.bayW - 0.088 * S;
  const shelfD = L.bayDepth - 0.058 * S;
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(shelfW, 0.018 * S, shelfD, 0.004 * S, 1, 2.8));
  const labelStripGeo = makeRoundedBox(shelfW - 0.016 * S, 0.024 * S, 0.012 * S, 0.003 * S, 1, 2.6);
  const chipBagGeo = makeRoundedBox(0.086 * S, 0.135 * S, 0.046 * S, 0.016 * S, 2, 2.2);
  const rCan = 0.028 * S;
  const canGeo = makeLatheProfile([
    [0, 0], [rCan * 0.88, 0], [rCan, 0.012 * S], [rCan, 0.098 * S], [rCan * 0.86, 0.112 * S], [0, 0.112 * S]
  ], 10);
  const barBoxGeo = makeRoundedBox(0.078 * S, 0.112 * S, 0.038 * S, 0.008 * S, 1, 2.4);
  const rCoil = 0.022 * S;
  const coilGeo = new THREE.TorusGeometry(rCoil, 0.0045 * S, 6, 12);

  const snackMats = [matSnackA, matSnackB, matSnackC];
  const shelfCount = 3;
  const cols = cabinetWidth >= 1.12 ? 4 : 3;
  const colStep = (shelfW - 0.06 * S) / cols;

  for (let row = 0; row < shelfCount; row++) {
    const shelfY = L.dispCenterY - L.dispH * 0.34 + row * (L.dispH * 0.31);
    const shelf = makeMesh(`vendor_shelf_${row + 1}`, shelfGeo, matDarkMetal);
    shelf.position.set(L.bayCenterX, shelfY, L.bayCenterZ - 0.006 * S);
    animGroup.add(shelf);

    const strip = makeMesh(`vendor_shelf_strip_${row + 1}`, labelStripGeo, matTrim);
    strip.position.set(L.bayCenterX, shelfY - 0.004 * S, L.bayCenterZ + shelfD * 0.5 - 0.004 * S);
    animGroup.add(strip);

    for (let c = 0; c < cols; c++) {
      const itemX = L.bayCenterX - (cols - 1) * 0.5 * colStep + c * colStep;
      const coil = makeMesh(`vendor_coil_${row + 1}_${c + 1}`, coilGeo, matChrome, false);
      coil.position.set(itemX, shelfY + 0.032 * S, L.bayCenterZ + shelfD * 0.32);
      animGroup.add(coil);

      const sMat = snackMats[(row + c) % snackMats.length];
      if (row === 0) {
        const can = makeMesh(`vendor_can_${row + 1}_${c + 1}`, canGeo, sMat);
        can.position.set(itemX, shelfY + 0.009 * S, L.bayCenterZ - 0.004 * S);
        animGroup.add(can);
      } else if (row === 1) {
        const bar = makeMesh(`vendor_bar_${row + 1}_${c + 1}`, barBoxGeo, sMat);
        bar.position.set(itemX, shelfY + 0.066 * S, L.bayCenterZ - 0.008 * S);
        bar.rotation.x = -0.08;
        animGroup.add(bar);
      } else {
        const bag = makeMesh(`vendor_bag_${row + 1}_${c + 1}`, chipBagGeo, sMat);
        bag.position.set(itemX, shelfY + 0.076 * S, L.bayCenterZ - 0.010 * S);
        bag.rotation.x = -0.10;
        animGroup.add(bag);
      }
    }
  }
  shelfGeo.dispose(); labelStripGeo.dispose(); chipBagGeo.dispose(); canGeo.dispose(); barBoxGeo.dispose(); coilGeo.dispose();

  // Mid divider + Recessed Lower Pickup Chute
  const midDivGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW, L.dividerH, L.bayDepth - 0.012 * S, 0.008 * S, 1, 2.6));
  const midDiv = makeMesh('vendor_mid_divider', midDivGeo, matBody);
  midDiv.position.set(L.bayCenterX, L.dividerCenterY, L.bayCenterZ - 0.006 * S);
  animGroup.add(midDiv);
  midDivGeo.dispose();

  const chuteBayGeo = makeRecessedPanel(L.bayW, L.chuteH, L.bayDepth, 0.036 * S, L.bayDepth - 0.026 * S, 0.010 * S, { face: '+z' });
  const chuteBayMesh = markNamedPart(makeMesh('vendor_pickup_chute', chuteBayGeo, matTrim));
  chuteBayMesh.position.set(L.bayCenterX, L.chuteCenterY, L.bayCenterZ);
  animGroup.add(chuteBayMesh);
  chuteBayGeo.dispose();

  // Hinged Lower Dispenser Push-Flap (swings inward +X into hollow chute)
  const flapW = L.bayW - 0.092 * S;
  const flapH = L.chuteH - 0.096 * S;
  const flapHingeY = L.chuteCenterY + flapH * 0.5;
  const flapPivot = markNamedPart(mountPivotAtLocal('dispenser_flap_pivot', animGroup, [L.bayCenterX, flapHingeY, L.frontZ - 0.022 * S], {
    role: 'dispenser_flap',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 58] },
    defaultOpenRatio: openAmount * 0.5
  }));
  const flapOffset = makeOffsetGroup(flapPivot, 'dispenser_flap_offset', { rot: [openAmount * 0.45, 0, 0] });
  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(flapW, flapH, 0.020 * S, 0.006 * S, 1, 2.6));
  const flapMesh = makeMesh('vendor_dispenser_flap', flapGeo, matChrome);
  flapMesh.position.set(0, -flapH * 0.5, 0);
  flapOffset.add(flapMesh);
  flapGeo.dispose();

  mountSurfaceDecal('vendor_push_label', flapMesh, matPushDecal, [flapW * 0.58, flapH * 0.46], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: flapOffset
  });

  // 4. Hinged Front Showcase Glass Door (door_l_pivot on viewer-left edge, swings outward -Y)
  const doorHingeX = L.bayCenterX - L.bayW * 0.5 + 0.006 * S;
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, L.dispCenterY, L.frontZ + 0.008 * S], {
    role: 'service_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.15, 0] });

  const frameRailW = 0.036 * S;
  const frameDepth = 0.028 * S;
  const doorW = L.bayW - 0.012 * S;
  const doorH = L.dispH - 0.012 * S;
  const vRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameRailW, doorH, frameDepth, 0.007 * S, 1, 2.8));
  const hRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW - frameRailW * 2 + 0.004 * S, frameRailW, frameDepth, 0.007 * S, 1, 2.8));

  const railL = makeMesh('vendor_door_rail_l', vRailGeo, matChrome);
  railL.position.set(frameRailW * 0.5, 0, frameDepth * 0.5);
  doorOffset.add(railL);
  const railR = makeMesh('vendor_door_rail_r', vRailGeo, matChrome);
  railR.position.set(doorW - frameRailW * 0.5, 0, frameDepth * 0.5);
  doorOffset.add(railR);
  const railT = makeMesh('vendor_door_rail_t', hRailGeo, matChrome);
  railT.position.set(doorW * 0.5, doorH * 0.5 - frameRailW * 0.5, frameDepth * 0.5);
  doorOffset.add(railT);
  const railB = makeMesh('vendor_door_rail_b', hRailGeo, matChrome);
  railB.position.set(doorW * 0.5, -doorH * 0.5 + frameRailW * 0.5, frameDepth * 0.5);
  doorOffset.add(railB);
  vRailGeo.dispose(); hRailGeo.dispose();

  const glassGeo = makeRoundedBox(doorW - frameRailW * 1.85, doorH - frameRailW * 1.85, 0.010 * S, 0.003 * S, 1, 2.4);
  const glassMesh = markNamedPart(makeMesh('vendor_door_glass', glassGeo, matGlass, false));
  glassMesh.position.set(doorW * 0.5, 0, frameDepth * 0.48);
  doorOffset.add(glassMesh);
  glassGeo.dispose();

  const handleBar = makeMesh('vendor_door_handle', makeTaperedTube([
    [doorW - 0.018 * S, 0.095 * S, frameDepth - 0.006 * S],
    [doorW - 0.018 * S, 0.095 * S, frameDepth + 0.036 * S],
    [doorW - 0.018 * S, -0.095 * S, frameDepth + 0.036 * S],
    [doorW - 0.018 * S, -0.095 * S, frameDepth - 0.006 * S]
  ], 0.010 * S, 16, 8), matDarkMetal);
  doorOffset.add(handleBar);

  const rLock = 0.016 * S;
  const lockGeo = makeLatheProfile([[0, 0], [rLock, 0], [rLock, 0.018 * S], [rLock * 0.72, 0.022 * S], [0, 0.022 * S]], 10);
  const doorLock = makeMesh('vendor_door_lock', lockGeo, matChrome);
  doorLock.rotation.x = Math.PI / 2;
  doorLock.position.set(doorW - 0.018 * S, -0.155 * S, frameDepth - 0.002 * S);
  doorOffset.add(doorLock);
  lockGeo.dispose();

  // 5. Right Control Column (Digital Screen, Bill Acceptor, Keypad, Coin Slot, Return Cup)
  const ctrlColGeo = makeRoundedBox(L.ctrlW, L.bodyH - 0.024 * S, L.bayDepth - 0.012 * S, 0.016 * S, 2, smoothVal);
  const ctrlColMesh = markNamedPart(makeMesh('vendor_control_column', ctrlColGeo, matTrim));
  ctrlColMesh.position.set(L.ctrlCenterX, L.bodyCenterY, L.bayCenterZ - 0.006 * S);
  animGroup.add(ctrlColMesh);
  ctrlColGeo.dispose();

  const ctrlFrontZ = L.bayCenterZ - 0.006 * S + (L.bayDepth - 0.012 * S) * 0.5;
  const screenBezelW = L.ctrlW * 0.78;
  const screenBezelH = 0.13 * S;
  const screenBezelGeo = makeRecessedPanel(screenBezelW, screenBezelH, 0.024 * S, 0.014 * S, 0.012 * S, 0.005 * S, { face: '+z' });
  const screenBezel = markNamedPart(makeMesh('vendor_led_bezel', screenBezelGeo, matDarkMetal));
  screenBezel.position.set(L.ctrlCenterX, L.bodyTopY - 0.24 * S, ctrlFrontZ + 0.008 * S);
  animGroup.add(screenBezel);
  screenBezelGeo.dispose();

  mountSurfaceDecal('vendor_led_screen', screenBezel, matLedDecal, [screenBezelW - 0.034 * S, screenBezelH - 0.034 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.010 * S, surfaceOffset: 0.004 * S, parent: animGroup
  });

  // Bill Validator + Glowing Intake Strip
  const billW = L.ctrlW * 0.66;
  const billH = 0.11 * S;
  const billGeo = bakeConvexEdgeHighlight(makeRoundedBox(billW, billH, 0.026 * S, 0.007 * S, 1, 2.6));
  const billMesh = makeMesh('vendor_bill_validator', billGeo, matDarkMetal);
  billMesh.position.set(L.ctrlCenterX, L.bodyTopY - 0.42 * S, ctrlFrontZ + 0.010 * S);
  animGroup.add(billMesh);
  billGeo.dispose();

  const billGlowGeo = makeRoundedBox(billW * 0.64, 0.014 * S, 0.010 * S, 0.003 * S, 1, 2.2);
  const billGlow = makeMesh('vendor_bill_led', billGlowGeo, matGlow, false);
  billGlow.position.set(L.ctrlCenterX, L.bodyTopY - 0.42 * S, ctrlFrontZ + 0.023 * S);
  animGroup.add(billGlow);
  billGlowGeo.dispose();

  // Tactile 3x4 Keypad
  const padW = L.ctrlW * 0.72;
  const padH = 0.22 * S;
  const padY = L.bodyTopY - 0.64 * S;
  const padPlateGeo = makeRoundedBox(padW, padH, 0.018 * S, 0.006 * S, 1, 2.6);
  const padPlate = markNamedPart(makeMesh('vendor_keypad_plate', padPlateGeo, matDarkMetal));
  padPlate.position.set(L.ctrlCenterX, padY, ctrlFrontZ + 0.006 * S);
  animGroup.add(padPlate);
  padPlateGeo.dispose();

  const btnGeo = makeRoundedBox(0.026 * S, 0.024 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  for (let kr = 0; kr < 4; kr++) {
    for (let kc = 0; kc < 3; kc++) {
      const btn = makeMesh(`vendor_key_${kr}_${kc}`, btnGeo, (kr === 3 && kc === 2) ? matGlow : matChrome, false);
      btn.position.set(
        L.ctrlCenterX + (kc - 1) * (padW * 0.26),
        padY + (1.5 - kr) * (padH * 0.21),
        ctrlFrontZ + 0.016 * S
      );
      animGroup.add(btn);
    }
  }
  btnGeo.dispose();

  // Coin Slot + Coin Return Cup
  const coinPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ctrlW * 0.56, 0.088 * S, 0.020 * S, 0.006 * S, 1, 2.6));
  const coinPlate = makeMesh('vendor_coin_plate', coinPlateGeo, matChrome);
  coinPlate.position.set(L.ctrlCenterX, L.bodyTopY - 0.85 * S, ctrlFrontZ + 0.008 * S);
  animGroup.add(coinPlate);
  coinPlateGeo.dispose();

  const coinCupGeo = makeRecessedPanel(L.ctrlW * 0.52, 0.115 * S, 0.044 * S, 0.016 * S, 0.030 * S, 0.006 * S, { face: '+z' });
  const coinCup = makeMesh('vendor_coin_return_cup', coinCupGeo, matDarkMetal);
  coinCup.position.set(L.ctrlCenterX, L.bodyTopY - 1.02 * S, ctrlFrontZ + 0.006 * S);
  animGroup.add(coinCup);
  coinCupGeo.dispose();

  // Lower accent status strip on control column
  const ctrlAccentGeo = makeRoundedBox(L.ctrlW * 0.72, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.2);
  const ctrlAccent = makeMesh('vendor_status_strip', ctrlAccentGeo, matGlow, false);
  ctrlAccent.position.set(L.ctrlCenterX, L.chuteCenterY, ctrlFrontZ + 0.006 * S);
  animGroup.add(ctrlAccent);
  ctrlAccentGeo.dispose();

  // 6. Optional Illuminated Rooftop Marquee Sign + Side Utility Pocket (Structure Knob)
  if (hasTopSignboard) {
    const signBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.020 * S, 2, smoothVal));
    const signBox = markNamedPart(makeMesh('vendor_top_signboard', signBoxGeo, matTrim));
    signBox.position.set(0, L.signBaseY + L.signH * 0.5, L.frontZ - L.signD * 0.5 - 0.06 * S);
    animGroup.add(signBox);
    signBoxGeo.dispose();

    mountSurfaceDecal('vendor_marquee_front', signBox, matMarqueeDecal, [L.signW - 0.056 * S, L.signH - 0.046 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const signRimGeo = makeRoundedBox(L.signW + 0.012 * S, 0.018 * S, L.signD + 0.012 * S, 0.005 * S, 1, 2.4);
    const signRim = makeMesh('vendor_marquee_rim', signRimGeo, matGlow, false);
    signRim.position.set(0, L.signBaseY + L.signH + 0.004 * S, L.frontZ - L.signD * 0.5 - 0.06 * S);
    animGroup.add(signRim);
    signRimGeo.dispose();

    for (const sx of [-1, 1]) {
      const px = sx * (L.signW * 0.34);
      const pz = L.frontZ - L.signD * 0.5 - 0.06 * S;
      makeStrutBetween(`vendor_sign_strut_${sx > 0 ? 'r' : 'l'}`,
        [px, L.bodyTopY + L.roofH - 0.012 * S, pz],
        [px, L.signBaseY + 0.018 * S, pz],
        0.018 * S, matDarkMetal, { embed: 0.010 * S, parent: animGroup }
      );
    }

    // Asymmetric side cup/flyer holder pocket on +X wall
    const pocketGeo = makeRecessedPanel(0.088 * S, 0.24 * S, 0.22 * S, 0.018 * S, 0.064 * S, 0.008 * S, { upAxis: '+y' });
    const pocket = markNamedPart(makeMesh('vendor_side_flyer_pocket', pocketGeo, matDarkMetal));
    pocket.position.set(L.bodyW * 0.5 + 0.040 * S, L.bodyBotY + 0.58 * S, 0.10 * S);
    animGroup.add(pocket);
    pocketGeo.dispose();
  }

  // 7. Back-3/4 Mechanical Detail (Recessed Compressor Grille, Condenser Coils, Power Box & Cord)
  const rearGrilleW = L.innerW * 0.72;
  const rearGrilleH = 0.54 * S;
  const rearGrilleGeo = makeRecessedPanel(rearGrilleW, rearGrilleH, 0.036 * S, 0.028 * S, 0.024 * S, 0.008 * S, { face: '-z' });
  const rearGrille = markNamedPart(makeMesh('vendor_rear_grille', rearGrilleGeo, matTrim));
  rearGrille.position.set(0, L.bodyBotY + 0.36 * S, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(rearGrille);
  rearGrilleGeo.dispose();

  const coilBarGeo = makeRoundedBox(rearGrilleW - 0.08 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 6; i++) {
    const bar = makeMesh(`vendor_rear_louver_${i + 1}`, coilBarGeo, matDarkMetal, false);
    bar.position.set(0, L.bodyBotY + 0.18 * S + i * 0.072 * S, -L.bodyD * 0.5 - 0.010 * S);
    animGroup.add(bar);
  }
  coilBarGeo.dispose();

  const pwrBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.14 * S, 0.048 * S, 0.008 * S, 1, 2.6));
  const pwrBox = makeMesh('vendor_rear_power_box', pwrBoxGeo, matDarkMetal);
  pwrBox.position.set(L.innerW * 0.24, L.bodyBotY + 0.84 * S, -L.bodyD * 0.5 - 0.016 * S);
  animGroup.add(pwrBox);
  pwrBoxGeo.dispose();

  const cordGeo = makeTaperedTube([
    [L.innerW * 0.24, L.bodyBotY + 0.78 * S, -L.bodyD * 0.5 - 0.026 * S],
    [L.innerW * 0.26, L.bodyBotY + 0.56 * S, -L.bodyD * 0.5 - 0.048 * S],
    [L.innerW * 0.20, L.bodyBotY + 0.34 * S, -L.bodyD * 0.5 - 0.036 * S],
    [L.innerW * 0.22, L.bodyBotY + 0.14 * S, -L.bodyD * 0.5 - 0.022 * S]
  ], 0.011 * S, 14, 8);
  const pwrCord = makeMesh('vendor_rear_power_cord', cordGeo, matRubber, false);
  animGroup.add(pwrCord);
  cordGeo.dispose();

  mountSurfaceDecal('vendor_rear_spec_plate', rearCoreMesh, matRearSpecDecal, [0.24 * S, 0.12 * S], {
    face: '-z', offsetUV: [-0.16 * S, 0.36 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 8. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [L.bayCenterX, L.chuteCenterY - L.chuteH * 0.22, L.bayCenterZ + 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.bodyTopY + L.roofH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.bodyW * 0.5 + 0.04 * S, 0, 0], [0, Math.PI / 2, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_vendor_cabinet',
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