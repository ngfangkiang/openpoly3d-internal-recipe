// Asset: heavy_duty_cable_ramp | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy-duty modular cable protector ramp with hollow multi-channel trough, hinged safety lid, dog-bone interlocks, tread ribs, optional cables, and night LED markers.

export const meta = {
  id: 'heavy_duty_cable_ramp',
  name: 'Heavy-Duty Cable Ramp',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'hazard_marker', 'modular_interlock', 'customizable_colorway'],
  sceneTags: ['cable', 'ramp', 'hazard', 'industrial', 'safety', 'stage', 'construction', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside central cable trough for routing cables or status pickups',
    top_stack: 'Top center of hinged safety lid for stacking cones or small props',
    pipe_port_l: 'Left-side cable pass-through and modular interlock port (+X)',
    pipe_port_r: 'Right-side cable pass-through and modular interlock port (-X)'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'stage_stealth', 'high_vis_orange']
    },
    rampLength: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    channelCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasCables: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Hazard Yellow 3-Channel',
      values: { colorway: 'hazard_yellow', rampLength: 1.0, channelCount: 3, hasCables: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Stage Stealth Empty',
      values: { colorway: 'stage_stealth', rampLength: 0.75, channelCount: 2, hasCables: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy 4-Channel Open Inspection',
      values: { colorway: 'high_vis_orange', rampLength: 1.35, channelCount: 4, hasCables: true, openAmount: 0.7, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night LED Event Ramp',
      values: { colorway: 'hazard_yellow', rampLength: 1.15, channelCount: 3, hasCables: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide 4-Channel Empty Deck',
      values: { colorway: 'high_vis_orange', rampLength: 1.25, channelCount: 4, hasCables: false, openAmount: 0.25, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'reflective_traffic_cone',
    'portable_power_distro_box',
    'foldable_hazard_barricade',
    'heavy_cable_reel_drum'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'stage_stealth', 'high_vis_orange'], 'hazard_yellow');
  const rampLength = clamp(options.rampLength, 0.75, 1.35, 1.0);
  const channelCount = clampInt(options.channelCount, 2, 4, 3);
  const hasCables = options.hasCables !== undefined ? Boolean(options.hasCables) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, rampLength, channelCount, hasCables, openAmount, nightMode, scale: scaleVal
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
    hazard_yellow:   { rubber: '#262A30', lid: '#EAB308', metal: '#B4BFC9', bezel: '#3A414A', glow: '#FF9E2C', cableA: '#C93B4B', cableB: '#2F6FD6', cableC: '#3B8C5A' },
    stage_stealth:   { rubber: '#20242A', lid: '#454D59', metal: '#9AA5B2', bezel: '#2C313A', glow: '#00E5FF', cableA: '#D4A24C', cableB: '#2F6FD6', cableC: '#C93B4B' },
    high_vis_orange: { rubber: '#282C33', lid: '#EA580C', metal: '#BCC6D1', bezel: '#383F49', glow: '#FF9E2C', cableA: '#2F6FD6', cableB: '#EAB308', cableC: '#3B8C5A' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;

  const S = scaleVal;
  const lenX = rampLength * S;
  const halfX = lenX * 0.5;
  const rampD = 0.58 * S;
  const rampHalfD = rampD * 0.5;
  const deckY = 0.078 * S;
  const toeH = 0.016 * S;
  const baseFloorH = 0.024 * S;
  const troughD = (0.20 + (channelCount - 2) * 0.036) * S;
  const troughHalfD = troughD * 0.5;
  const shoulderFlat = 0.028 * S;
  const slopeStartZ = troughHalfD + shoulderFlat;
  const slopeRunZ = rampHalfD - slopeStartZ;
  const slopeRiseY = deckY - toeH;
  const slopeRad = Math.atan2(slopeRiseY, slopeRunZ);
  const slopeLen = Math.hypot(slopeRunZ, slopeRiseY);
  const lidThick = 0.020 * S;
  const lidW = lenX - 0.036 * S;
  const lidD = troughD + 0.016 * S;
  const rHinge = 0.013 * S;
  const rPin = 0.006 * S;
  const rBolt = 0.011 * S;
  const channelH = deckY - baseFloorH;
  const dividerThick = 0.014 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const weatherMode = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');

  const L = strictLayout({
    S, lenX, halfX, rampD, rampHalfD, deckY, toeH, baseFloorH,
    troughD, troughHalfD, shoulderFlat, slopeStartZ, slopeRunZ, slopeRiseY,
    slopeRad, slopeLen, lidThick, lidW, lidD, rHinge, rPin, rBolt,
    channelH, dividerThick, smoothVal
  });

  const matRubber = makeMat('mat_ramp_rubber', 'primary_surface', {
    color: pal.rubber,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    weathering: weatherMode
  });
  const matLid = makeMat('mat_ramp_lid', 'secondary_trim', {
    color: pal.lid,
    roughness: 0.44,
    metalness: 0.04,
    microTexture: true,
    microKind: 'knurled_grip',
    weathering: weatherMode
  });
  const matSteel = makeMat('mat_ramp_steel', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal'
  });
  const matBezel = makeMat('mat_ramp_bezel', 'metal_hardware', {
    color: pal.bezel,
    roughness: 0.36,
    metalness: 0.48,
    hdrMetalness: 0.78
  });
  const matLed = makeMat('mat_ramp_led', 'emissive_core', {
    color: pal.glow,
    roughness: 0.12,
    metalness: 0.15,
    emissive: pal.glow,
    emissiveIntensity: nightMode ? 1.45 : 0.15,
    dayEmissive: pal.glow,
    dayEmissiveIntensity: 0.15,
    nightEmissive: pal.glow,
    nightEmissiveIntensity: 1.45
  });
  const matCableA = makeMat('mat_cable_a', 'cloth_accent', { color: pal.cableA, roughness: 0.36, metalness: 0.05 });
  const matCableB = makeMat('mat_cable_b', 'cloth_accent', { color: pal.cableB, roughness: 0.36, metalness: 0.05 });
  const matCableC = makeMat('mat_cable_c', 'cloth_accent', { color: pal.cableC, roughness: 0.36, metalness: 0.05 });
  const cableMats = [matCableA, matCableB, matCableC, matCableA];

  const matWarningDecal = makeCanvasDecal('mat_ramp_warning_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D2128';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#FACC15';
    const stripeW = 28;
    for (let sx = -h; sx < w + h; sx += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0);
      ctx2d.lineTo(sx + stripeW, 0);
      ctx2d.lineTo(sx + stripeW - 22, 24);
      ctx2d.lineTo(sx - 22, 24);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.beginPath();
      ctx2d.moveTo(sx, h - 24);
      ctx2d.lineTo(sx + stripeW, h - 24);
      ctx2d.lineTo(sx + stripeW - 22, h);
      ctx2d.lineTo(sx - 22, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#FACC15';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 28, w - 20, h - 56);

    ctx2d.fillStyle = '#FACC15';
    ctx2d.beginPath();
    ctx2d.moveTo(64, 38);
    ctx2d.lineTo(44, 72);
    ctx2d.lineTo(58, 72);
    ctx2d.lineTo(48, 98);
    ctx2d.lineTo(78, 62);
    ctx2d.lineTo(62, 62);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION · CABLE RAMP', w * 0.56, h * 0.52, w - 110);
  }, { width: 512, height: 128, roughness: 0.38, metalness: 0.08 });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    if (matByName.mat_ramp_rubber) matByName.mat_ramp_rubber.color.set(p.rubber);
    if (matByName.mat_ramp_lid) matByName.mat_ramp_lid.color.set(p.lid);
    if (matByName.mat_ramp_steel) matByName.mat_ramp_steel.color.set(p.metal);
    if (matByName.mat_ramp_bezel) matByName.mat_ramp_bezel.color.set(p.bezel);
    if (matByName.mat_cable_a) matByName.mat_cable_a.color.set(p.cableA);
    if (matByName.mat_cable_b) matByName.mat_cable_b.color.set(p.cableB);
    if (matByName.mat_cable_c) matByName.mat_cable_c.color.set(p.cableC);
    if (matByName.mat_ramp_led) {
      matByName.mat_ramp_led.color.set(p.glow);
      setDayEmissive(matByName.mat_ramp_led, p.glow, 0.15);
      setNightEmissive(matByName.mat_ramp_led, p.glow, 1.45);
    }
  });

  // 1. Primary sculpted base body with true hollow central cable trough
  const baseProfile2D = [
    [-L.rampHalfD, 0],
    [L.rampHalfD, 0],
    [L.rampHalfD, L.toeH],
    [L.slopeStartZ, L.deckY],
    [L.troughHalfD, L.deckY],
    [L.troughHalfD, L.baseFloorH],
    [-L.troughHalfD, L.baseFloorH],
    [-L.troughHalfD, L.deckY],
    [-L.slopeStartZ, L.deckY],
    [-L.rampHalfD, L.toeH]
  ];
  const baseGeo = makeBeveledExtrude(baseProfile2D, L.lenX, 0.006 * S, {
    axis: 'x',
    cornerRadius: 0.006 * S,
    bevelSegments: 2,
    bevelHighlight: 0.12
  });
  const baseMesh = markNamedPart(makeMesh('ramp_rubber_base', baseGeo, matRubber));
  baseMesh.userData.aoOccluder = false;
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 2. Internal channel divider ribs inside the trough
  const divH = L.channelH - 0.008 * S;
  const divGeo = makeRoundedBox(L.lenX - 0.016 * S, divH + 0.006 * S, L.dividerThick, 0.004 * S, 1, L.smoothVal);
  const slotPitch = L.troughD / channelCount;
  for (let i = 1; i < channelCount; i++) {
    const zDiv = -L.troughHalfD + i * slotPitch;
    const divMesh = makeMesh(`channel_divider_${i}`, divGeo, matRubber);
    divMesh.position.set(0, L.baseFloorH + divH * 0.5 - 0.003 * S, zDiv);
    animGroup.add(divMesh);
  }
  divGeo.dispose();

  // 3. Anti-slip traction tread ribs on both front (+Z) and rear (-Z) slopes
  const ribCount = 6;
  const ribW = (L.lenX - 0.14 * S) / ribCount * 0.62;
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(ribW, 0.009 * S, L.slopeLen * 0.72, 0.003 * S, 1, L.smoothVal));
  const midSlopeZ = (L.slopeStartZ + L.rampHalfD) * 0.5;
  const midSlopeY = (L.deckY + L.toeH) * 0.5;
  for (const [sideIdx, sz] of [[0, 1], [1, -1]]) {
    const sideTag = sz > 0 ? 'f' : 'b';
    for (let r = 0; r < ribCount; r++) {
      const u = (r + 0.5) / ribCount - 0.5;
      const rx = u * (L.lenX - 0.14 * S);
      const rib = makeMesh(`slope_tread_${sideTag}_${r + 1}`, ribGeo, matRubber);
      rib.position.set(rx, midSlopeY + 0.001 * S, sz * midSlopeZ);
      rib.rotation.x = sz * L.slopeRad;
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  // 4. Interlocking modular dog-bone T-connectors (-X male lugs, +X reinforced female collars)
  const lugStemGeo = makeRoundedBox(0.048 * S, 0.024 * S, 0.032 * S, 0.005 * S, 1, L.smoothVal);
  const lugHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.026 * S, 0.068 * S, 0.006 * S, 1, L.smoothVal));
  const collarGeo = makeRoundedBox(0.036 * S, 0.028 * S, 0.022 * S, 0.005 * S, 1, L.smoothVal);
  const lockZs = [-L.troughHalfD - 0.058 * S, L.troughHalfD + 0.058 * S];

  for (const [li, lz] of lockZs.entries()) {
    const stem = makeMesh(`interlock_male_stem_${li + 1}`, lugStemGeo, matRubber);
    stem.position.set(-L.halfX - 0.016 * S, 0.015 * S, lz);
    animGroup.add(stem);

    const head = markNamedPart(makeMesh(`interlock_male_head_${li + 1}`, lugHeadGeo, matRubber));
    head.position.set(-L.halfX - 0.044 * S, 0.015 * S, lz);
    animGroup.add(head);

    for (const [ci, czOff] of [[-1, -0.024 * S], [1, 0.024 * S]]) {
      const jaw = makeMesh(`interlock_female_jaw_${li + 1}_${ci > 0 ? 'a' : 'b'}`, collarGeo, matBezel);
      jaw.position.set(L.halfX - 0.004 * S, 0.016 * S, lz + czOff);
      animGroup.add(jaw);
    }
  }
  lugStemGeo.dispose(); lugHeadGeo.dispose(); collarGeo.dispose();

  // 5. Corner anchor bolt pads, hex bolts & side LED safety reflector bezels
  const padGeo = makeRoundedBox(0.056 * S, 0.010 * S, 0.056 * S, 0.004 * S, 1, L.smoothVal);
  const boltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.014 * S, 6));
  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.012 * S, 0.026 * S, 0.004 * S, 1, 2.8));
  const ledGeo = makeRoundedBox(0.054 * S, 0.009 * S, 0.014 * S, 0.003 * S, 1, 2.2);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pad = makeMesh(`corner_anchor_pad_${tag}`, padGeo, matBezel);
      pad.position.set(sx * (L.halfX - 0.048 * S), L.toeH + 0.006 * S, sz * (L.rampHalfD - 0.036 * S));
      pad.rotation.x = sz * L.slopeRad;
      animGroup.add(pad);

      const bolt = makeMesh(`corner_hex_bolt_${tag}`, boltGeo, matSteel);
      bolt.position.set(sx * (L.halfX - 0.048 * S), L.toeH + 0.011 * S, sz * (L.rampHalfD - 0.036 * S));
      bolt.rotation.x = sz * L.slopeRad;
      animGroup.add(bolt);

      const bx = sx * (L.halfX * 0.56);
      const bezel = makeMesh(`led_bezel_${tag}`, bezelGeo, matBezel);
      bezel.position.set(bx, L.deckY - 0.008 * S, sz * (L.slopeStartZ + 0.024 * S));
      bezel.rotation.x = sz * L.slopeRad;
      animGroup.add(bezel);

      const led = markNamedPart(makeMesh(`safety_led_${tag}`, ledGeo, matLed, false));
      led.position.set(bx, L.deckY - 0.005 * S, sz * (L.slopeStartZ + 0.024 * S));
      led.rotation.x = sz * L.slopeRad;
      animGroup.add(led);
    }
  }
  padGeo.dispose(); boltGeo.dispose(); bezelGeo.dispose(); ledGeo.dispose();

  // 6. Optional internal cables running through each channel
  if (hasCables) {
    const rCable = Math.min(0.016 * S, slotPitch * 0.28);
    const collarRingGeo = new THREE.CylinderGeometry(rCable * 1.38, rCable * 1.48, 0.034 * S, 10);
    collarRingGeo.rotateZ(Math.PI * 0.5);

    for (let c = 0; c < channelCount; c++) {
      const zSlot = -L.troughHalfD + (c + 0.5) * slotPitch;
      const yCable = L.baseFloorH + rCable + 0.002 * S;
      const sgn = c % 2 === 0 ? 1 : -1;
      const pts = [
        [-L.halfX - 0.095 * S, yCable - 0.006 * S, zSlot + sgn * 0.014 * S],
        [-L.halfX - 0.015 * S, yCable, zSlot + sgn * 0.004 * S],
        [0, yCable, zSlot],
        [L.halfX + 0.015 * S, yCable, zSlot - sgn * 0.004 * S],
        [L.halfX + 0.095 * S, yCable - 0.006 * S, zSlot - sgn * 0.014 * S]
      ];
      const cableGeo = makeTaperedTube(pts, rCable, { tubularSeg: 18, radialSeg: 10, capEnds: true });
      const cableMesh = markNamedPart(makeMesh(`channel_cable_${c + 1}`, cableGeo, cableMats[c % cableMats.length]));
      animGroup.add(cableMesh);
      cableGeo.dispose();

      if (c === 0) {
        const strainCollar = makeMesh('cable_strain_collar_1', collarRingGeo, matBezel);
        strainCollar.position.set(L.halfX + 0.048 * S, yCable - 0.003 * S, zSlot - 0.008 * S);
        animGroup.add(strainCollar);
      }
    }
    collarRingGeo.dispose();
  }

  // 7. Rear hinge lugs & continuous steel hinge pin on base
  const baseLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.022 * S, 0.026 * S, 0.005 * S, 1, 2.8));
  const baseLugXs = [-L.halfX * 0.72, -L.halfX * 0.24, L.halfX * 0.24, L.halfX * 0.72];
  for (const [bi, bx] of baseLugXs.entries()) {
    const lug = makeMesh(`base_hinge_lug_${bi + 1}`, baseLugGeo, matRubber);
    lug.position.set(bx, L.deckY - 0.002 * S, -L.troughHalfD - 0.008 * S);
    animGroup.add(lug);
  }
  baseLugGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, L.lidW + 0.012 * S, 10);
  pinGeo.rotateZ(Math.PI * 0.5);
  const hingePin = markNamedPart(makeMesh('hinge_steel_pin', pinGeo, matSteel));
  hingePin.position.set(0, L.deckY, -L.troughHalfD);
  animGroup.add(hingePin);
  pinGeo.dispose();

  // 8. Articulated Hinged Safety Lid (Zeroed Rest Pose on lid_pivot, preview via lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.deckY, -L.troughHalfD], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidThick, L.lidD, 0.006 * S, 2, L.smoothVal));
  const lidMesh = markNamedPart(makeMesh('ramp_safety_lid', lidGeo, matLid));
  lidMesh.position.set(0, L.lidThick * 0.5, L.troughHalfD);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.064 * S, 10);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  for (const [ki, kx] of [[-L.halfX * 0.48], [0], [L.halfX * 0.48]].map(([x], idx) => [idx, x])) {
    const kn = makeMesh(`lid_hinge_knuckle_${ki + 1}`, knuckleGeo, matLid);
    kn.position.set(kx, 0, 0);
    lidOffset.add(kn);
  }
  knuckleGeo.dispose();

  // Lid top anti-slip ribs flanking the central warning decal (zero decal occlusion)
  const lidRibGeo = makeRoundedBox(0.022 * S, 0.006 * S, L.lidD * 0.72, 0.002 * S, 1, 2.4);
  const decalW = Math.min(L.lidW * 0.54, 0.48 * S);
  const decalH = Math.min(L.lidD * 0.62, 0.13 * S);
  const flankStart = decalW * 0.5 + 0.032 * S;
  const flankEnd = L.lidW * 0.5 - 0.028 * S;
  if (flankEnd > flankStart) {
    for (const sx of [-1, 1]) {
      for (let t = 0; t < 3; t++) {
        const tx = sx * (flankStart + (flankEnd - flankStart) * (t / 2));
        const lRib = makeMesh(`lid_tread_bar_${sx > 0 ? 'l' : 'r'}_${t + 1}`, lidRibGeo, matLid);
        lRib.position.set(tx, L.lidThick + 0.001 * S, L.troughHalfD);
        lidOffset.add(lRib);
      }
    }
  }
  lidRibGeo.dispose();

  // Front snap-latch clasps on lid + matching catch recesses on base
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.024 * S, 0.018 * S, 0.004 * S, 1, 2.8));
  const catchGeo = makeRoundedBox(0.064 * S, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.6);
  for (const [li, lx] of [[-L.halfX * 0.55], [L.halfX * 0.55]].map(([x], idx) => [idx, x])) {
    const latch = makeMesh(`lid_front_latch_${li + 1}`, latchGeo, matSteel);
    latch.position.set(lx, 0.004 * S, L.troughD + 0.008 * S);
    lidOffset.add(latch);

    const catchBar = makeMesh(`base_latch_catch_${li + 1}`, catchGeo, matBezel);
    catchBar.position.set(lx, L.deckY - 0.004 * S, L.troughHalfD + 0.014 * S);
    animGroup.add(catchBar);
  }
  latchGeo.dispose(); catchGeo.dispose();

  // Mounted high-contrast hazard warning decal on lid top
  mountSurfaceDecal('lid_warning_decal', lidMesh, matWarningDecal, [decalW, decalH], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 9. Standard Sockets & Analytical OBB Colliders
  addSocket('interior_socket', animGroup, [0, L.baseFloorH + L.channelH * 0.45, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick, L.troughHalfD], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('pipe_port_l', animGroup, [L.halfX, L.baseFloorH + L.channelH * 0.5, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port'],
    provides: 'pipe_port'
  });
  addSocket('pipe_port_r', animGroup, [-L.halfX, L.baseFloorH + L.channelH * 0.5, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port'],
    provides: 'pipe_port'
  });

  addCollider({
    name: 'col_ramp_center_deck',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.deckY + L.lidThick) * 0.5, 0],
    halfExtents: [L.halfX, (L.deckY + L.lidThick) * 0.5, L.slopeStartZ],
    layer: 'prop'
  });
  addCollider({
    name: 'col_ramp_slope_front',
    type: 'box',
    parentNode: animGroup,
    center: [0, midSlopeY * 0.55, midSlopeZ],
    rot: [L.slopeRad, 0, 0],
    halfExtents: [L.halfX, L.toeH * 1.1, L.slopeLen * 0.52],
    layer: 'prop'
  });
  addCollider({
    name: 'col_ramp_slope_rear',
    type: 'box',
    parentNode: animGroup,
    center: [0, midSlopeY * 0.55, -midSlopeZ],
    rot: [-L.slopeRad, 0, 0],
    halfExtents: [L.halfX, L.toeH * 1.1, L.slopeLen * 0.52],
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