// Asset: insulated_thermos_flask | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'insulated_thermos_flask',
  name: 'Insulated Thermos Flask',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'pickup_prop', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'thermos', 'flask', 'insulated', 'beverage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside thermos neck opening for steam VFX or liquid pour effects',
    top_stack: 'Top center of closed cup lid for stacking small trail props or markers',
    slot_1: 'Side carabiner loop anchor for attaching camp mugs, keychains, or tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ranger_pine',
      options: ['ranger_pine', 'alpine_crimson', 'expedition_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    flaskHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.48,
      step: 0.02
    },
    hasCarryHandle: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ranger Pine Trail Flask',
      values: { colorway: 'ranger_pine', accentColor: '', flaskHeight: 0.36, hasCarryHandle: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Alpine Tumbler',
      values: { colorway: 'alpine_crimson', accentColor: '', flaskHeight: 0.28, hasCarryHandle: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Expedition 1.5L Open Flask',
      values: { colorway: 'expedition_slate', accentColor: '', flaskHeight: 0.48, hasCarryHandle: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Thermal Glow Flask',
      values: { colorway: 'expedition_slate', accentColor: '#FF9E2C', flaskHeight: 0.38, hasCarryHandle: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Sleek Bottle',
      values: { colorway: 'alpine_crimson', accentColor: '#00E5FF', flaskHeight: 0.42, hasCarryHandle: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'camping_enamel_mug',
    'camping_gas_lantern',
    'insulated_cooler_box',
    'folding_camp_stove'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ranger_pine', 'alpine_crimson', 'expedition_slate'], 'ranger_pine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const flaskHeight = clamp(options.flaskHeight, 0.28, 0.48, 0.36);
  const hasCarryHandle = options.hasCarryHandle !== undefined ? Boolean(options.hasCarryHandle) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, flaskHeight, hasCarryHandle, openAmount, nightMode, scale: scaleVal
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
    ranger_pine:      { body: '#2E6F40', grip: '#6E4726', rubber: '#2B313A', steel: '#C2CCD6', brass: '#D4A24C', glow: '#FF9E2C' },
    alpine_crimson:   { body: '#C93B4B', grip: '#5A3A22', rubber: '#282E36', steel: '#C8D2DC', brass: '#E0AE52', glow: '#00E5FF' },
    expedition_slate: { body: '#3B4856', grip: '#8A5D36', rubber: '#242930', steel: '#BCC6D0', brass: '#D4A24C', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.ranger_pine;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = flaskHeight * S;
  const baseH = 0.032 * S;
  const lidH = 0.088 * S;
  const shoulderH = 0.046 * S;
  const neckH = 0.024 * S;
  const bodyH = Math.max(0.11 * S, totalH - baseH - shoulderH - lidH);
  const shoulderY = baseH + bodyH;
  const neckBaseY = shoulderY + shoulderH;
  const neckTopY = neckBaseY + neckH;
  const stopperH = 0.034 * S;

  const rBody = 0.068 * S;
  const rBase = 0.072 * S;
  const rGrip = 0.074 * S;
  const rNeck = 0.044 * S;
  const rCupInner = 0.050 * S;
  const rLid = 0.062 * S;
  const rCrown = rLid * 0.74;
  const lidInnerTopY = 0.072 * S;
  const lidHingeY = neckBaseY;
  const lidHingeZ = -(rLid + 0.008 * S);

  const gripY0 = baseH + bodyH * 0.14;
  const gripY1 = baseH + bodyH * 0.56;
  const handleBotY = baseH + bodyH * 0.16;
  const handleTopY = baseH + bodyH * 0.86;
  const handleMidY = (handleBotY + handleTopY) * 0.5;
  const carabinerY = shoulderY + shoulderH * 0.42;

  const L = strictLayout({
    S, totalH, baseH, lidH, shoulderH, neckH, bodyH,
    shoulderY, neckBaseY, neckTopY, stopperH,
    rBody, rBase, rGrip, rNeck, rCupInner, rLid, rCrown,
    lidInnerTopY, lidHingeY, lidHingeZ,
    gripY0, gripY1, handleBotY, handleTopY, handleMidY, carabinerY,
    hasCarryHandle
  });

  const matBody = makeMat('mat_thermos_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.08, microKind: 'metal', normalScale: 0.22,
    weathering: roleProfile.weatheringPreset
  });
  const matGrip = makeMat('mat_thermos_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.78, metalness: 0.02, microKind: 'leather', normalScale: 0.55
  });
  const matRubber = makeMat('mat_thermos_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber', normalScale: 0.45
  });
  const matSteel = makeMat('mat_thermos_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, microKind: 'metal', normalScale: 0.18
  });
  const matBrass = makeMat('mat_thermos_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matEmissive = makeMat('mat_thermos_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ranger_pine;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_thermos_body) matByName.mat_thermos_body.color.set(p.body);
    if (matByName.mat_thermos_grip) matByName.mat_thermos_grip.color.set(p.grip);
    if (matByName.mat_thermos_rubber) matByName.mat_thermos_rubber.color.set(p.rubber);
    if (matByName.mat_thermos_steel) matByName.mat_thermos_steel.color.set(p.steel);
    if (matByName.mat_thermos_brass) matByName.mat_thermos_brass.color.set(p.brass);
    if (matByName.mat_thermos_glow) {
      matByName.mat_thermos_glow.color.set(gHex);
      setDayEmissive(matByName.mat_thermos_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_thermos_glow, gHex, 1.35);
    }
  });

  const segRad = lodSeg(28, 16);

  // 1. Rubberized Bumper Base + 6 Anti-Slip Ribs
  const baseGeo = makeLatheProfile([
    [0, 0],
    [L.rBase - 0.008 * S, 0],
    [L.rBase, 0.006 * S],
    [L.rBase, L.baseH - 0.005 * S],
    [L.rBody + 0.002 * S, L.baseH],
    [0, L.baseH]
  ], segRad);
  const baseMesh = markNamedPart(makeMesh('thermos_base_bumper', baseGeo, matRubber));
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const ribGeo = makeRoundedBox(0.014 * S, L.baseH * 0.64, 0.012 * S, 0.003 * S, 1, 2.5);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rib = makeMesh(`thermos_bumper_rib_${i + 1}`, ribGeo, matRubber);
    rib.position.set(Math.sin(ang) * (L.rBase - 0.001 * S), L.baseH * 0.50, Math.cos(ang) * (L.rBase - 0.001 * S));
    rib.rotation.y = ang;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 2. Main Vacuum-Insulated Flask Body
  const bodyGeo = makeLatheProfile([
    [0, L.baseH - 0.006 * S],
    [L.rBody, L.baseH - 0.006 * S],
    [L.rBody, L.shoulderY],
    [0, L.shoulderY]
  ], segRad);
  const bodyMesh = markNamedPart(makeMesh('thermos_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 3. Tactile Leather/Silicone Grip Sleeve
  const gSpan = L.gripY1 - L.gripY0;
  const gripGeo = makeLatheProfile([
    [0, L.gripY0],
    [L.rBody, L.gripY0],
    [L.rGrip, L.gripY0 + 0.005 * S],
    [L.rGrip, L.gripY0 + gSpan * 0.28],
    [L.rGrip - 0.0025 * S, L.gripY0 + gSpan * 0.34],
    [L.rGrip, L.gripY0 + gSpan * 0.40],
    [L.rGrip, L.gripY0 + gSpan * 0.60],
    [L.rGrip - 0.0025 * S, L.gripY0 + gSpan * 0.66],
    [L.rGrip, L.gripY0 + gSpan * 0.72],
    [L.rGrip, L.gripY1 - 0.005 * S],
    [L.rBody, L.gripY1],
    [0, L.gripY1]
  ], segRad);
  const gripMesh = markNamedPart(makeMesh('thermos_grip_sleeve', gripGeo, matGrip));
  animGroup.add(gripMesh);
  gripGeo.dispose();

  // 4. Brushed Stainless Steel Shoulder + Threaded Neck
  const shoulderGeo = makeLatheProfile([
    [0, L.shoulderY - 0.005 * S],
    [L.rBody + 0.003 * S, L.shoulderY - 0.005 * S],
    [L.rBody + 0.003 * S, L.shoulderY + 0.006 * S],
    [L.rBody * 0.94, L.shoulderY + L.shoulderH * 0.36],
    [L.rBody * 0.80, L.shoulderY + L.shoulderH * 0.72],
    [L.rNeck + 0.006 * S, L.neckBaseY],
    [0, L.neckBaseY]
  ], segRad);
  const shoulderMesh = markNamedPart(makeMesh('thermos_shoulder', shoulderGeo, matSteel));
  animGroup.add(shoulderMesh);
  shoulderGeo.dispose();

  const neckGeo = makeLatheProfile([
    [0, L.neckBaseY - 0.004 * S],
    [L.rNeck, L.neckBaseY - 0.004 * S],
    [L.rNeck, L.neckBaseY + L.neckH * 0.35],
    [L.rNeck + 0.0035 * S, L.neckBaseY + L.neckH * 0.48],
    [L.rNeck, L.neckBaseY + L.neckH * 0.62],
    [L.rNeck + 0.0035 * S, L.neckBaseY + L.neckH * 0.76],
    [L.rNeck, L.neckTopY],
    [0, L.neckTopY]
  ], segRad);
  const neckMesh = markNamedPart(makeMesh('thermos_neck', neckGeo, matSteel));
  animGroup.add(neckMesh);
  neckGeo.dispose();

  // 5. Inner Insulated Pour Stopper, Press Button & Thermal Glow Ring
  const stopperGeo = makeLatheProfile([
    [0, L.neckTopY - 0.008 * S],
    [L.rNeck - 0.004 * S, L.neckTopY - 0.008 * S],
    [L.rNeck - 0.002 * S, L.neckTopY + 0.006 * S],
    [L.rNeck * 0.82, L.neckTopY + L.stopperH * 0.45],
    [L.rNeck * 0.74, L.neckTopY + L.stopperH * 0.55],
    [0, L.neckTopY + L.stopperH * 0.55]
  ], lodSeg(22, 12));
  const stopperMesh = markNamedPart(makeMesh('thermos_stopper', stopperGeo, matRubber));
  animGroup.add(stopperMesh);
  stopperGeo.dispose();

  const pourBtnGeo = makeLatheProfile([
    [0, L.neckTopY + L.stopperH * 0.48],
    [L.rNeck * 0.44, L.neckTopY + L.stopperH * 0.48],
    [L.rNeck * 0.44, L.neckTopY + L.stopperH * 0.74],
    [L.rNeck * 0.38, L.neckTopY + L.stopperH * 0.82],
    [0, L.neckTopY + L.stopperH * 0.82]
  ], lodSeg(18, 12));
  const pourBtn = markNamedPart(makeMesh('thermos_pour_button', pourBtnGeo, matBrass));
  animGroup.add(pourBtn);
  pourBtnGeo.dispose();

  const tempRingGeo = new THREE.TorusGeometry(L.rNeck * 0.90, 0.0038 * S, 8, lodSeg(24, 14));
  const tempRing = markNamedPart(makeMesh('thermos_temp_ring', tempRingGeo, matEmissive, false));
  tempRing.rotation.x = Math.PI / 2;
  tempRing.position.set(0, L.neckTopY + 0.005 * S, 0);
  animGroup.add(tempRing);
  tempRingGeo.dispose();

  // 6. Front Thermal Indicator Jewel, Catch Nub & Side Carabiner Loop
  const ledBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.5));
  const ledBezel = markNamedPart(makeMesh('thermos_front_led_bezel', ledBezelGeo, matBrass));
  ledBezel.position.set(0, L.shoulderY + L.shoulderH * 0.22, L.rBody * 0.96);
  ledBezel.rotation.x = -0.35;
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.0055 * S, 10, 8);
  const frontLed = markNamedPart(makeMesh('thermos_front_led', ledGeo, matEmissive, false));
  frontLed.position.set(0, L.shoulderY + L.shoulderH * 0.22, L.rBody * 0.96 + 0.006 * S);
  animGroup.add(frontLed);
  ledGeo.dispose();

  const catchNubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.014 * S, 0.014 * S, 0.003 * S, 1, 2.5));
  const catchNub = makeMesh('thermos_catch_nub', catchNubGeo, matBrass);
  catchNub.position.set(0, L.neckBaseY - 0.008 * S, L.rLid - 0.004 * S);
  animGroup.add(catchNub);
  catchNubGeo.dispose();

  const caraLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, 0.018 * S, 0.004 * S, 1, 2.5));
  const caraLug = markNamedPart(makeMesh('thermos_carabiner_lug', caraLugGeo, matBrass));
  caraLug.position.set(-(L.rBody * 0.88), L.carabinerY, 0);
  animGroup.add(caraLug);
  caraLugGeo.dispose();

  const caraRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0038 * S, 8, 16);
  const caraRing = markNamedPart(makeMesh('thermos_carabiner_ring', caraRingGeo, matSteel));
  caraRing.position.set(-(L.rBody * 0.88 + 0.016 * S), L.carabinerY - 0.006 * S, 0);
  animGroup.add(caraRing);
  caraRingGeo.dispose();

  // 7. Rear Fixed Hinge Base + Pin
  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, 0.026 * S, 0.004 * S, 1, 2.5));
  const hingeBase = markNamedPart(makeMesh('thermos_hinge_base', hingeBaseGeo, matSteel));
  hingeBase.position.set(0, L.lidHingeY - 0.010 * S, L.lidHingeZ + 0.010 * S);
  animGroup.add(hingeBase);
  hingeBaseGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.044 * S, 10);
  const hingePin = makeMesh('thermos_hinge_pin', hingePinGeo, matBrass);
  hingePin.rotation.z = Math.PI / 2;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  // 8. Front Brand Badge & Back Graduation Scale Decals
  const badgeY = (L.gripY1 + L.shoulderY) * 0.5;
  const matBrandDecal = makeCanvasDecal('mat_thermos_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 28);
    ctx2d.lineTo(w * 0.64, 82);
    ctx2d.lineTo(w * 0.36, 82);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ALPINE PEAK', w * 0.5, 140, w - 48);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('VACUUM 24H HOT', w * 0.5, 186, w - 48);
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.22 });

  const badgeH = Math.min(0.052 * S, (L.shoulderY - L.gripY1) * 0.72);
  mountSurfaceDecal('thermos_brand_badge', bodyMesh, matBrandDecal, [badgeH * 1.9, badgeH], {
    face: '+z',
    offsetUV: [0, badgeY - (L.baseH + L.bodyH * 0.5)],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matScaleDecal = makeCanvasDecal('mat_thermos_scale_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8EEF5';
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.lineWidth = 6;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    const marks = ['1.0L', '0.75L', '0.5L'];
    for (let i = 0; i < marks.length; i++) {
      const yy = 46 + i * 74;
      ctx2d.beginPath();
      ctx2d.moveTo(28, yy);
      ctx2d.lineTo(96, yy);
      ctx2d.stroke();
      ctx2d.fillText(marks[i], 112, yy + 10, w - 128);
    }
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.15 });

  mountSurfaceDecal('thermos_back_scale', bodyMesh, matScaleDecal, [badgeH * 1.15, badgeH * 1.15], {
    face: '-z',
    offsetUV: [0, badgeY - (L.baseH + L.bodyH * 0.5)],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 9. Hinged Hollow Cup Lid Assembly (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.75, 0, 0] });

  const cupLocalZ = -L.lidHingeZ;
  const lidCupGeo = makeLatheProfile([
    [0, L.lidInnerTopY],
    [L.rCupInner, L.lidInnerTopY],
    [L.rCupInner, 0.005 * S],
    [(L.rCupInner + L.rLid) * 0.5, 0],
    [L.rLid, 0.005 * S],
    [L.rLid, L.lidH - 0.012 * S],
    [L.rLid * 0.90, L.lidH],
    [0, L.lidH]
  ], segRad);
  const lidCupMesh = markNamedPart(makeMesh('thermos_cup_lid', lidCupGeo, matBody));
  lidCupMesh.position.set(0, 0, cupLocalZ);
  lidOffset.add(lidCupMesh);
  lidCupGeo.dispose();

  const lidRimGeo = new THREE.TorusGeometry(L.rLid - 0.001 * S, 0.0045 * S, 8, segRad);
  const lidRim = makeMesh('thermos_lid_trim_ring', lidRimGeo, matSteel);
  lidRim.rotation.x = Math.PI / 2;
  lidRim.position.set(0, 0.009 * S, cupLocalZ);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  const lidCrownGeo = makeLatheProfile([
    [0, 0],
    [L.rCrown, 0],
    [L.rCrown, 0.006 * S],
    [L.rCrown * 0.92, 0.009 * S],
    [0, 0.009 * S]
  ], segRad);
  const lidCrown = markNamedPart(makeMesh('thermos_lid_crown', lidCrownGeo, matSteel));
  lidCrown.position.set(0, L.lidH - 0.002 * S, cupLocalZ);
  lidOffset.add(lidCrown);
  lidCrownGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_thermos_lid_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#20262E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('82°C', cx, cy + 16, w * 0.68);
    ctx2d.fillStyle = '#C8D2DC';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('THERMAL LOCK', cx, cy + 56, w * 0.68);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.20 });

  mountSurfaceDecal('thermos_lid_dial', lidCrown, matDialDecal, [L.rCrown * 1.66, L.rCrown * 1.66], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  const hingeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, 0.024 * S, 0.004 * S, 1, 2.5));
  const hingeArm = markNamedPart(makeMesh('thermos_lid_hinge_arm', hingeArmGeo, matSteel));
  hingeArm.position.set(0, 0.010 * S, 0.010 * S);
  lidOffset.add(hingeArm);
  hingeArmGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.032 * S, 0.014 * S, 0.004 * S, 1, 2.5));
  const lidLatch = markNamedPart(makeMesh('thermos_lid_latch', latchGeo, matBrass));
  lidLatch.position.set(0, 0.012 * S, cupLocalZ + L.rLid + 0.004 * S);
  lidOffset.add(lidLatch);
  latchGeo.dispose();

  // 10. Optional Hinged Side Carry Handle (Structure Knob)
  if (L.hasCarryHandle) {
    const collarGeo = new THREE.TorusGeometry(L.rBody + 0.0045 * S, 0.0055 * S, 8, segRad);
    const collarTop = markNamedPart(makeMesh('thermos_collar_upper', collarGeo, matSteel));
    collarTop.rotation.x = Math.PI / 2;
    collarTop.position.set(0, L.handleTopY, 0);
    animGroup.add(collarTop);

    const collarBot = markNamedPart(makeMesh('thermos_collar_lower', collarGeo, matSteel));
    collarBot.rotation.x = Math.PI / 2;
    collarBot.position.set(0, L.handleBotY, 0);
    animGroup.add(collarBot);
    collarGeo.dispose();

    const mountLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.020 * S, 0.022 * S, 0.004 * S, 1, 2.5));
    const lugTop = makeMesh('thermos_collar_lug_top', mountLugGeo, matSteel);
    lugTop.position.set(L.rBody + 0.008 * S, L.handleTopY, 0);
    animGroup.add(lugTop);

    const lugBot = makeMesh('thermos_collar_lug_bot', mountLugGeo, matSteel);
    lugBot.position.set(L.rBody + 0.008 * S, L.handleBotY, 0);
    animGroup.add(lugBot);
    mountLugGeo.dispose();

    const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [L.rBody + 0.014 * S, L.handleMidY, 0], {
      role: 'carry_handle',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-75, 75] },
      defaultOpenRatio: 0
    }));
    const handleOffset = makeOffsetGroup(handlePivot, 'handle_rest_offset', { rot: [0, 0, 0] });

    const halfSpanY = (L.handleTopY - L.handleBotY) * 0.5;
    const handleReachX = 0.046 * S;
    const spinePts = [
      [-0.004 * S, halfSpanY, 0],
      [handleReachX * 0.72, halfSpanY, 0],
      [handleReachX, halfSpanY * 0.72, 0],
      [handleReachX, -halfSpanY * 0.72, 0],
      [handleReachX * 0.72, -halfSpanY, 0],
      [-0.004 * S, -halfSpanY, 0]
    ];
    const spineGeo = makeTaperedTube(spinePts, 0.0085 * S, lodSeg(20, 12), lodSeg(10, 8), {
      profile: 'rect', aspect: 1.35, normalHint: [0, 0, 1], capEnds: true
    });
    const handleSpine = markNamedPart(makeMesh('thermos_handle_spine', spineGeo, matSteel));
    handleOffset.add(handleSpine);
    spineGeo.dispose();

    const handleGripGeo = makeRoundedBox(0.022 * S, halfSpanY * 1.24, 0.024 * S, 0.006 * S, 2, 2.5);
    const handleGrip = markNamedPart(makeMesh('thermos_handle_grip', handleGripGeo, matRubber));
    handleGrip.position.set(handleReachX, 0, 0);
    handleOffset.add(handleGrip);
    handleGripGeo.dispose();

    const pinGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.028 * S, 8);
    for (const [idx, py] of [[1, halfSpanY], [2, -halfSpanY]]) {
      const hPin = makeMesh(`thermos_handle_pin_${idx}`, pinGeo, matBrass);
      hPin.rotation.x = Math.PI / 2;
      hPin.position.set(0, py, 0);
      handleOffset.add(hPin);
    }
    pinGeo.dispose();
  }

  // 11. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.neckTopY + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.008 * S, cupLocalZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-(L.rBody * 0.88 + 0.032 * S), L.carabinerY - 0.006 * S, 0], [0, -Math.PI / 2, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_thermos_body',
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