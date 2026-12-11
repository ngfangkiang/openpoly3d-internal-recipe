// Asset: camping_thermos | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'camping_thermos',
  name: 'Camping Thermos',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.16,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'thermos', 'flask', 'insulated', 'prop', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Pouring spout mouth for rising steam VFX or hot beverage cues',
    top_stack: 'Top center of hinged cup lid for stacking small trail tokens or charms',
    slot_1: 'Side brass carabiner loop for clipping a camp mug or miniature lantern'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pine_enamel',
      options: ['pine_enamel', 'camp_crimson', 'expedition_slate', 'sandstone_tan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.48,
      step: 0.02
    },
    hasSideHandle: {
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
      label: 'Pine Enamel Classic',
      values: { colorway: 'pine_enamel', accentColor: '', bodyHeight: 0.36, hasSideHandle: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Canteen',
      values: { colorway: 'sandstone_tan', accentColor: '', bodyHeight: 0.28, hasSideHandle: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Expedition Camp Flask',
      values: { colorway: 'camp_crimson', accentColor: '', bodyHeight: 0.48, hasSideHandle: true, openAmount: 0.5, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Fireside Thermal Glow',
      values: { colorway: 'expedition_slate', accentColor: '#FF9E2C', bodyHeight: 0.38, hasSideHandle: true, openAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Sleeved Flask',
      values: { colorway: 'camp_crimson', accentColor: '#00E5FF', bodyHeight: 0.42, hasSideHandle: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camp_enamel_mug',
    'vintage_camp_lantern',
    'portable_camp_stove',
    'canvas_trail_backpack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pine_enamel', 'camp_crimson', 'expedition_slate', 'sandstone_tan'], 'pine_enamel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyHeight = clamp(options.bodyHeight, 0.28, 0.48, 0.36);
  const hasSideHandle = options.hasSideHandle !== undefined ? Boolean(options.hasSideHandle) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyHeight, hasSideHandle, openAmount, nightMode, scale: scaleVal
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
    pine_enamel:      { body: '#2E6F40', rubber: '#2C3238', steel: '#C2CDD8', brass: '#D4A24C', leather: '#7A4B2A', led: '#FF9E2C', badgeBg: '#1F4D2C' },
    camp_crimson:     { body: '#C43B3B', rubber: '#2B2E34', steel: '#C8D2DC', brass: '#DEB052', leather: '#5E3820', led: '#FF9E2C', badgeBg: '#7E2222' },
    expedition_slate: { body: '#455464', rubber: '#252A30', steel: '#BCC8D4', brass: '#D6A64E', leather: '#6A4428', led: '#00E5FF', badgeBg: '#2B3642' },
    sandstone_tan:    { body: '#C9A46E', rubber: '#383430', steel: '#C4CDD6', brass: '#C8923E', leather: '#6D4325', led: '#FF9E2C', badgeBg: '#7D5E36' }
  };
  const pal = PALETTES[colorway] || PALETTES.pine_enamel;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const totalH = bodyHeight * S;
  const rBody = 0.068 * S;
  const rBase = rBody * 1.045;
  const footH = 0.030 * S;
  const capH = 0.082 * S;
  const shoulderH = 0.044 * S;
  const barrelH = Math.max(0.11 * S, totalH - footH - capH - shoulderH);
  const barrelBotY = footH;
  const barrelTopY = barrelBotY + barrelH;
  const shoulderTopY = barrelTopY + shoulderH;
  const rCap = rBody * 0.96;
  const rCapInner = rCap - 0.011 * S;
  const rNeck = rBody * 0.56;
  const lidHingeY = shoulderTopY;
  const lidHingeZ = -rCap;
  const stopperTopY = lidHingeY + capH * 0.52;
  const strapBotY = barrelBotY + barrelH * 0.10;
  const strapTopY = barrelBotY + barrelH * 0.42;
  const strapMidY = (strapBotY + strapTopY) * 0.5;
  const gripRingY = barrelTopY - 0.018 * S;
  const handleBotY = barrelBotY + barrelH * 0.20;
  const handleTopY = barrelBotY + barrelH * 0.84;
  const handleMidY = (handleBotY + handleTopY) * 0.5;
  const handleHalfSpan = (handleTopY - handleBotY) * 0.5;
  const handleOut = 0.056 * S;
  const rHandle = 0.0105 * S;

  const L = strictLayout({
    S, totalH, rBody, rBase, footH, capH, shoulderH, barrelH,
    barrelBotY, barrelTopY, shoulderTopY, rCap, rCapInner, rNeck,
    lidHingeY, lidHingeZ, stopperTopY, strapBotY, strapTopY, strapMidY,
    gripRingY, handleBotY, handleTopY, handleMidY, handleHalfSpan, handleOut, rHandle,
    hasSideHandle
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const weatherMode = roleProfile.weatheringPreset || 'subtle';

  const matBody = makeMat('mat_thermos_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.34,
    microTexture: true, microKind: 'metal', normalScale: 0.25, weathering: weatherMode
  });
  const matRubber = makeMat('mat_thermos_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.45
  });
  const matSteel = makeMat('mat_thermos_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', normalScale: 0.22
  });
  const matBrass = makeMat('mat_thermos_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_thermos_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'leather', normalScale: 0.55, weathering: weatherMode
  });
  const matStopper = makeMat('mat_thermos_stopper', 'secondary_trim', {
    color: '#343A42', roughness: 0.62, metalness: 0.04
  });
  const matLed = makeMat('mat_thermos_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pine_enamel;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_thermos_body) matByName.mat_thermos_body.color.set(p.body);
    if (matByName.mat_thermos_rubber) matByName.mat_thermos_rubber.color.set(p.rubber);
    if (matByName.mat_thermos_steel) matByName.mat_thermos_steel.color.set(p.steel);
    if (matByName.mat_thermos_brass) matByName.mat_thermos_brass.color.set(p.brass);
    if (matByName.mat_thermos_leather) matByName.mat_thermos_leather.color.set(p.leather);
    if (matByName.mat_thermos_led) {
      matByName.mat_thermos_led.color.set(lHex);
      setDayEmissive(matByName.mat_thermos_led, lHex, 0.22);
      setNightEmissive(matByName.mat_thermos_led, lHex, 1.45);
    }
  });

  const radialSeg = lodSeg(24, 14);

  // 1. Shock-absorber rubber base bumper + grip ribs
  const baseGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.90, 0],
    [L.rBase, 0.006 * S],
    [L.rBase, L.footH * 0.78],
    [L.rBody * 1.015, L.footH],
    [0, L.footH]
  ], radialSeg);
  const baseMesh = markNamedPart(makeMesh('thermos_rubber_base', baseGeo, matRubber));
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const baseRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.footH * 0.62, 0.010 * S, 0.003 * S, 1, smoothVal));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rib = makeMesh(`thermos_base_rib_${i + 1}`, baseRibGeo, matRubber);
    rib.position.set(Math.sin(ang) * (L.rBase - 0.001 * S), L.footH * 0.45, Math.cos(ang) * (L.rBase - 0.001 * S));
    rib.rotation.y = ang;
    animGroup.add(rib);
  }
  baseRibGeo.dispose();

  // 2. Main vacuum-insulated enamel barrel (watertight lathe)
  const bodyGeo = makeLatheProfile([
    [0, L.barrelBotY - 0.004 * S],
    [L.rBody * 0.985, L.barrelBotY - 0.004 * S],
    [L.rBody, L.barrelBotY + 0.012 * S],
    [L.rBody * 1.022, L.barrelBotY + L.barrelH * 0.50],
    [L.rBody, L.barrelTopY - 0.010 * S],
    [L.rBody * 0.975, L.barrelTopY + 0.004 * S],
    [0, L.barrelTopY + 0.004 * S]
  ], radialSeg);
  const bodyMesh = markNamedPart(makeMesh('thermos_main_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 3. Brushed stainless steel tapered shoulder & threaded neck
  const shoulderGeo = makeLatheProfile([
    [0, L.barrelTopY - 0.004 * S],
    [L.rBody * 0.99, L.barrelTopY - 0.004 * S],
    [L.rBody * 1.005, L.barrelTopY + 0.008 * S],
    [L.rCap * 0.97, L.barrelTopY + L.shoulderH * 0.52],
    [L.rCap * 0.93, L.shoulderTopY - 0.004 * S],
    [L.rNeck * 1.08, L.shoulderTopY],
    [L.rNeck * 1.02, L.shoulderTopY + 0.016 * S],
    [0, L.shoulderTopY + 0.016 * S]
  ], radialSeg);
  const shoulderMesh = markNamedPart(makeMesh('thermos_steel_shoulder', shoulderGeo, matSteel));
  animGroup.add(shoulderMesh);
  shoulderGeo.dispose();

  // 4. Recessed pour stopper + push-button spout + glowing thermal ring
  const stopperGeo = makeLatheProfile([
    [0, L.shoulderTopY + 0.006 * S],
    [L.rNeck, L.shoulderTopY + 0.006 * S],
    [L.rNeck * 0.98, L.stopperTopY - 0.010 * S],
    [L.rNeck * 0.84, L.stopperTopY],
    [0, L.stopperTopY]
  ], lodSeg(18, 12));
  const stopperMesh = markNamedPart(makeMesh('thermos_pour_stopper', stopperGeo, matStopper));
  animGroup.add(stopperMesh);
  stopperGeo.dispose();

  const pourBtnGeo = makeLatheProfile([
    [0, 0],
    [L.rNeck * 0.44, 0],
    [L.rNeck * 0.40, 0.010 * S],
    [0, 0.011 * S]
  ], lodSeg(14, 10));
  const pourBtn = makeMesh('thermos_pour_button', pourBtnGeo, matSteel);
  pourBtn.position.set(0, L.stopperTopY - 0.002 * S, 0);
  animGroup.add(pourBtn);
  pourBtnGeo.dispose();

  const neckLedRing = makeMesh(
    'thermos_neck_thermal_ring',
    new THREE.TorusGeometry(L.rNeck * 0.72, 0.0038 * S, 8, lodSeg(18, 12)),
    matLed,
    false
  );
  neckLedRing.rotation.x = Math.PI / 2;
  neckLedRing.position.set(0, L.stopperTopY + 0.001 * S, 0);
  animGroup.add(neckLedRing);

  // 5. Upper rubberized grip ring (stepped >= 7mm proud of barrel)
  const rGripRing = L.rBody + 0.0075 * S;
  const gripRingGeo = makeLatheProfile([
    [0, L.gripRingY - 0.011 * S],
    [L.rBody * 0.99, L.gripRingY - 0.011 * S],
    [rGripRing, L.gripRingY - 0.007 * S],
    [rGripRing, L.gripRingY + 0.007 * S],
    [L.rBody * 0.99, L.gripRingY + 0.011 * S],
    [0, L.gripRingY + 0.011 * S]
  ], radialSeg);
  const gripRing = markNamedPart(makeMesh('thermos_upper_grip_ring', gripRingGeo, matRubber));
  animGroup.add(gripRing);
  gripRingGeo.dispose();

  // 6. Stitched leather utility collar + brass buckle + chunky 1.5x rivets
  const rLeather = L.rBody + 0.0085 * S;
  const leatherGeo = makeLatheProfile([
    [0, L.strapBotY],
    [L.rBody * 0.99, L.strapBotY],
    [rLeather, L.strapBotY + 0.006 * S],
    [rLeather * 1.005, L.strapMidY],
    [rLeather, L.strapTopY - 0.006 * S],
    [L.rBody * 0.99, L.strapTopY],
    [0, L.strapTopY]
  ], radialSeg);
  const leatherCollar = markNamedPart(makeMesh('thermos_leather_collar', leatherGeo, matLeather));
  animGroup.add(leatherCollar);
  leatherGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.026 * S, 0.012 * S, 0.004 * S, 1, smoothVal));
  const buckle = makeMesh('thermos_collar_buckle', buckleGeo, matBrass);
  buckle.position.set(0, L.strapMidY, rLeather + 0.002 * S);
  animGroup.add(buckle);
  buckleGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0052 * S, 8, 6);
  for (const [idx, ang] of [[1, 0.42], [2, -0.42], [3, Math.PI - 0.36], [4, Math.PI + 0.36]]) {
    const rv = makeMesh(`thermos_collar_rivet_${idx}`, rivetGeo, matBrass);
    rv.position.set(Math.sin(ang) * (rLeather + 0.001 * S), L.strapMidY, Math.cos(ang) * (rLeather + 0.001 * S));
    animGroup.add(rv);
  }

  // 7. Front thermal status LED bezel + glowing pill + vintage trail crest decal
  const ledY = L.barrelBotY + L.barrelH * 0.80;
  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, smoothVal));
  const ledBezel = markNamedPart(makeMesh('thermos_thermal_bezel', bezelGeo, matSteel));
  ledBezel.position.set(0, ledY, L.rBody + 0.002 * S);
  animGroup.add(ledBezel);
  bezelGeo.dispose();

  const ledPillGeo = makeRoundedBox(0.022 * S, 0.007 * S, 0.008 * S, 0.003 * S, 1, 2.2);
  const ledPill = markNamedPart(makeMesh('thermos_thermal_led', ledPillGeo, matLed, false));
  ledPill.position.set(0, ledY, L.rBody + 0.008 * S);
  animGroup.add(ledPill);
  ledPillGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_thermos_badge', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.beginPath();
    ctx2d.roundRect(14, 18, w - 28, h - 36, 28);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E8C06A';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();

    ctx2d.fillStyle = '#F7E7C4';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.56);
    ctx2d.lineTo(w * 0.42, h * 0.28);
    ctx2d.lineTo(w * 0.56, h * 0.46);
    ctx2d.lineTo(w * 0.67, h * 0.34);
    ctx2d.lineTo(w * 0.78, h * 0.56);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#E8C06A';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TRAIL 1.0L', w * 0.5, h * 0.78, w - 56);
  }, { width: 256, height: 192, roughness: 0.34, metalness: 0.20 });

  const badgeY = (L.strapTopY + ledY - 0.012 * S) * 0.5;
  const bodyCenterY = (L.barrelBotY + L.barrelTopY) * 0.5;
  mountSurfaceDecal('thermos_front_badge', bodyMesh, matBadgeDecal, [0.072 * S, 0.054 * S], {
    face: '+z',
    offsetUV: [0, badgeY - bodyCenterY],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 8. Back-3/4 detail: rear stainless spine plate, rivets & capacity graduation ribs
  const spineH = L.barrelH * 0.44;
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, spineH, 0.012 * S, 0.004 * S, 1, smoothVal));
  const spinePlate = markNamedPart(makeMesh('thermos_rear_spine', spineGeo, matSteel));
  spinePlate.position.set(0, L.barrelTopY - spineH * 0.52, -(L.rBody + 0.0015 * S));
  animGroup.add(spinePlate);
  spineGeo.dispose();

  const ribMarkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.005 * S, 0.006 * S, 0.002 * S, 1, 2.2));
  for (let i = 0; i < 3; i++) {
    const ry = L.barrelTopY - spineH * (0.28 + i * 0.22);
    const rMark = makeMesh(`thermos_rear_grad_${i + 1}`, ribMarkGeo, matBrass);
    rMark.position.set(0, ry, -(L.rBody + 0.007 * S));
    animGroup.add(rMark);
  }
  ribMarkGeo.dispose();

  for (const [idx, sx, sy] of [[1, -0.009, 0.40], [2, 0.009, 0.40], [3, -0.009, -0.40], [4, 0.009, -0.40]]) {
    const bRv = makeMesh(`thermos_rear_rivet_${idx}`, rivetGeo, matBrass);
    bRv.position.set(sx * S, L.barrelTopY - spineH * 0.52 + sy * spineH, -(L.rBody + 0.0075 * S));
    animGroup.add(bRv);
  }
  rivetGeo.dispose();

  // 9. Left-side (-X) brass carabiner & paracord pull-tab (asymmetric outdoor detail)
  const lugX = -(rLeather + 0.002 * S);
  const clipLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.016 * S, 0.004 * S, 1, smoothVal));
  const clipLug = markNamedPart(makeMesh('thermos_carabiner_lug', clipLugGeo, matBrass));
  clipLug.position.set(lugX, L.strapMidY, 0);
  animGroup.add(clipLug);
  clipLugGeo.dispose();

  const caraPts = [
    [0, 0.018 * S, 0],
    [-0.016 * S, 0.012 * S, 0],
    [-0.018 * S, -0.014 * S, 0],
    [-0.006 * S, -0.024 * S, 0],
    [0.006 * S, -0.014 * S, 0],
    [0.005 * S, 0.012 * S, 0]
  ];
  const caraGeo = makeTaperedTube(caraPts, 0.0038 * S, lodSeg(16, 10), 8, { closed: true });
  const carabiner = markNamedPart(makeMesh('thermos_brass_carabiner', caraGeo, matBrass));
  carabiner.position.set(lugX - 0.010 * S, L.strapMidY - 0.016 * S, 0);
  carabiner.rotation.z = 0.16;
  animGroup.add(carabiner);
  caraGeo.dispose();

  const caraGate = makeStrutBetween(
    'thermos_carabiner_gate',
    [lugX - 0.004 * S, L.strapMidY - 0.006 * S, 0],
    [lugX - 0.007 * S, L.strapMidY - 0.028 * S, 0],
    0.0028 * S,
    matSteel,
    { embed: 0.003 * S, radialSeg: 6, parent: animGroup }
  );
  void caraGate;

  const cordPts = [
    [lugX - 0.018 * S, L.strapMidY - 0.036 * S, 0],
    [lugX - 0.022 * S, Math.max(0.032 * S, L.strapMidY - 0.056 * S), 0.005 * S],
    [lugX - 0.014 * S, Math.max(0.028 * S, L.strapMidY - 0.064 * S), 0.002 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, [0.0042 * S, 0.0054 * S, 0.0038 * S], 8, 6);
  const cordMesh = makeMesh('thermos_paracord_fob', cordGeo, matLeather);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 10. Articulated folding side D-handle (+X side, toggled by hasSideHandle)
  if (L.hasSideHandle) {
    const hLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.020 * S, 0.024 * S, 0.004 * S, 1, smoothVal));
    for (const [tag, ly] of [['top', L.handleTopY], ['bot', L.handleBotY]]) {
      const hLug = makeMesh(`thermos_handle_lug_${tag}`, hLugGeo, matSteel);
      hLug.position.set(L.rBody + 0.004 * S, ly, 0);
      animGroup.add(hLug);
    }
    hLugGeo.dispose();

    const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [L.rBody + 0.012 * S, L.handleMidY, 0], {
      role: 'handle_fold',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-85, 0] },
      defaultOpenRatio: 0
    }));
    const handleOffset = makeOffsetGroup(handlePivot, 'handle_rest_offset', { rot: [0, 0, 0] });

    const dPts = [
      [-0.004 * S, L.handleHalfSpan, 0],
      [L.handleOut * 0.82, L.handleHalfSpan * 0.96, 0],
      [L.handleOut, L.handleHalfSpan * 0.62, 0],
      [L.handleOut, -L.handleHalfSpan * 0.62, 0],
      [L.handleOut * 0.82, -L.handleHalfSpan * 0.96, 0],
      [-0.004 * S, -L.handleHalfSpan, 0]
    ];
    const dFrameGeo = makeTaperedTube(dPts, L.rHandle * 0.85, lodSeg(20, 12), 10, { profile: 'strap', aspect: 1.25 });
    const dFrame = markNamedPart(makeMesh('thermos_handle_frame', dFrameGeo, matSteel));
    handleOffset.add(dFrame);
    dFrameGeo.dispose();

    const sleeveH = L.handleHalfSpan * 1.15;
    const sleeveGeo = makeLatheProfile([
      [0, -sleeveH * 0.5],
      [L.rHandle * 1.12, -sleeveH * 0.5],
      [L.rHandle * 1.38, -sleeveH * 0.36],
      [L.rHandle * 1.44, 0],
      [L.rHandle * 1.38, sleeveH * 0.36],
      [L.rHandle * 1.12, sleeveH * 0.5],
      [0, sleeveH * 0.5]
    ], lodSeg(14, 10));
    const handleGrip = markNamedPart(makeMesh('thermos_handle_grip', sleeveGeo, matRubber));
    handleGrip.position.set(L.handleOut, 0, 0);
    handleOffset.add(handleGrip);
    sleeveGeo.dispose();

    const ferruleGeo = new THREE.CylinderGeometry(L.rHandle * 1.18, L.rHandle * 1.18, 0.009 * S, 12);
    for (const [tag, sy] of [['top', sleeveH * 0.52], ['bot', -sleeveH * 0.52]]) {
      const fer = makeMesh(`thermos_handle_ferrule_${tag}`, ferruleGeo, matBrass);
      fer.position.set(L.handleOut, sy, 0);
      handleOffset.add(fer);
    }
    ferruleGeo.dispose();
  }

  // 11. Rear hinge knuckle & pin bridging shoulder to hinged cup lid
  const lowerKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.020 * S, 0.020 * S, 0.004 * S, 1, smoothVal));
  const lowerKnuckle = makeMesh('thermos_hinge_knuckle_base', lowerKnuckleGeo, matSteel);
  lowerKnuckle.position.set(0, L.lidHingeY - 0.007 * S, L.lidHingeZ + 0.002 * S);
  animGroup.add(lowerKnuckle);
  lowerKnuckleGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.0048 * S, 0.0048 * S, 0.042 * S, 8);
  const hingePin = makeMesh('thermos_hinge_pin', hingePinGeo, matBrass);
  hingePin.rotation.z = Math.PI / 2;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  // 12. Hinged insulated cup lid (Zeroed Rest Pose lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const upperKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, smoothVal));
  const upperKnuckle = makeMesh('thermos_hinge_knuckle_lid', upperKnuckleGeo, matSteel);
  upperKnuckle.position.set(0, 0.007 * S, 0.002 * S);
  lidOffset.add(upperKnuckle);
  upperKnuckleGeo.dispose();

  // Hollow insulated cup shell (outer enamel wall -> rim -> hollow inner cavity)
  const cupOuterGeo = makeLatheProfile([
    [L.rCapInner, 0.002 * S],
    [L.rCap, 0.002 * S],
    [L.rCap * 1.015, L.capH * 0.25],
    [L.rCap * 0.99, L.capH * 0.82],
    [L.rCap * 0.88, L.capH],
    [0, L.capH],
    [0, L.capH * 0.82],
    [L.rCapInner, L.capH * 0.80],
    [L.rCapInner, 0.002 * S]
  ], radialSeg);
  const lidCupMesh = markNamedPart(makeMesh('thermos_cup_lid', cupOuterGeo, matBody));
  lidCupMesh.position.set(0, 0, L.rCap);
  lidOffset.add(lidCupMesh);
  cupOuterGeo.dispose();

  // Brushed stainless steel cup lip trim ring
  const cupRimGeo = makeLatheProfile([
    [L.rCapInner - 0.001 * S, 0],
    [L.rCap + 0.003 * S, 0],
    [L.rCap + 0.003 * S, 0.011 * S],
    [L.rCapInner - 0.001 * S, 0.011 * S],
    [L.rCapInner - 0.001 * S, 0]
  ], radialSeg);
  const cupRim = makeMesh('thermos_cup_rim', cupRimGeo, matSteel);
  cupRim.position.set(0, 0, L.rCap);
  lidOffset.add(cupRim);
  cupRimGeo.dispose();

  // Rubberized lid grip band (stepped >= 6mm proud of cup)
  const rCapBand = L.rCap + 0.0065 * S;
  const cupBandGeo = makeLatheProfile([
    [0, L.capH * 0.42],
    [L.rCap, L.capH * 0.42],
    [rCapBand, L.capH * 0.46],
    [rCapBand, L.capH * 0.66],
    [L.rCap, L.capH * 0.70],
    [0, L.capH * 0.70]
  ], radialSeg);
  const cupBand = makeMesh('thermos_cup_grip_band', cupBandGeo, matRubber);
  cupBand.position.set(0, 0, L.rCap);
  lidOffset.add(cupBand);
  cupBandGeo.dispose();

  // Front brass thumb latch clasp on lid
  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.016 * S, 0.014 * S], [0.016 * S, 0.014 * S], [0.012 * S, -0.014 * S], [0, -0.020 * S], [-0.012 * S, -0.014 * S]],
    0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const lidLatch = markNamedPart(makeMesh('thermos_lid_latch', latchGeo, matBrass));
  lidLatch.position.set(0, 0.012 * S, L.rCap * 2 + 0.005 * S);
  lidOffset.add(lidLatch);
  latchGeo.dispose();

  // Top cap circular mountain compass medallion decal
  const matCapCrest = makeCanvasDecal('mat_thermos_cap_crest', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#2B323A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();

    ctx2d.fillStyle = '#E8C06A';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - r * 0.68);
    ctx2d.lineTo(cx + r * 0.16, cy - r * 0.16);
    ctx2d.lineTo(cx + r * 0.68, cy);
    ctx2d.lineTo(cx + r * 0.16, cy + r * 0.16);
    ctx2d.lineTo(cx, cy + r * 0.68);
    ctx2d.lineTo(cx - r * 0.16, cy + r * 0.16);
    ctx2d.lineTo(cx - r * 0.68, cy);
    ctx2d.lineTo(cx - r * 0.16, cy - r * 0.16);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#2B323A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.24 });

  const capFlatDia = L.rCap * 0.88 * 2 * 0.86;
  mountSurfaceDecal('thermos_cap_crest', lidCupMesh, matCapCrest, [capFlatDia, capFlatDia], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  // 13. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.stopperTopY + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, L.capH, L.rCap], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [lugX - 0.022 * S, L.strapMidY - 0.020 * S, 0], [0, -Math.PI / 2, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_thermos_body',
    type: 'capsule',
    axis: 'y',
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