// Asset: floor_cable_cover | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Heavy-duty modular floor cable protector ramp with hinged safety lid, anti-slip tread,
// interlocking dog-bone connectors, routed multi-channel cables, and night LED guide strips.

export const meta = {
  id: 'floor_cable_cover',
  name: 'Floor Cable Cover',
  pack: 'signage_billboard',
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
  affordances: ['placeable_floor', 'openable_container', 'hazard_signifier', 'modular_interlock', 'customizable_colorway'],
  sceneTags: ['cable', 'cover', 'ramp', 'safety', 'hazard', 'industrial', 'stage', 'office', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center cable channel cavity for routing power or signal lines',
    top_stack: 'Top center of closed safety lid for cones, signs, or small floor props',
    slot_1: 'Left interlocking dog-bone connector port for chaining adjacent cable covers',
    slot_2: 'Right interlocking receiver port for chaining adjacent cable covers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_yellow',
      options: ['safety_yellow', 'studio_slate', 'hazard_orange']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coverLength: {
      type: 'number',
      group: 'proportion',
      default: 1.00,
      min: 0.70,
      max: 1.35,
      step: 0.05
    },
    channelCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 5,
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
    }
  },
  presets: {
    default_hero: {
      label: 'Safety Yellow 3-Channel',
      values: { colorway: 'safety_yellow', accentColor: '', coverLength: 1.00, channelCount: 3, hasCables: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact 2-Channel Empty',
      values: { colorway: 'studio_slate', accentColor: '', coverLength: 0.70, channelCount: 2, hasCables: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Heavy 5-Channel Open',
      values: { colorway: 'hazard_orange', accentColor: '', coverLength: 1.35, channelCount: 5, hasCables: true, openAmount: 0.65, nightMode: false }
    },
    night_or_state: {
      label: 'Night LED Safety Ramp',
      values: { colorway: 'safety_yellow', accentColor: '#00E5FF', coverLength: 1.05, channelCount: 3, hasCables: true, openAmount: 0.45, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide 4-Channel Studio',
      values: { colorway: 'studio_slate', accentColor: '#FF9E2C', coverLength: 1.15, channelCount: 4, hasCables: false, openAmount: 0.25, nightMode: false }
    }
  },
  relatedAssets: [
    'traffic_safety_cone',
    'retractable_stanchion_post',
    'portable_power_distribution_box',
    'wet_floor_a_frame_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_yellow', 'studio_slate', 'hazard_orange'], 'safety_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coverLength = clamp(options.coverLength, 0.70, 1.35, 1.00);
  const channelCount = clampInt(options.channelCount, 2, 5, 3);
  const hasCables = options.hasCables !== undefined ? Boolean(options.hasCables) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, coverLength, channelCount, hasCables, openAmount, nightMode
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
    safety_yellow: { rubber: '#2B3038', lid: '#F2B824', steel: '#9BA6B2', led: '#FF9E2C' },
    studio_slate:  { rubber: '#262B33', lid: '#687382', steel: '#B0BCC8', led: '#00E5FF' },
    hazard_orange: { rubber: '#2D2A2E', lid: '#E86A24', steel: '#8E98A4', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_yellow;
  const ledHex = resolveHex(accentColor, pal.led);

  const len = coverLength;
  const halfLen = len * 0.5;
  const channelW = 0.052;
  const ribW = 0.024;
  const trayD = channelCount * channelW + (channelCount + 1) * ribW;
  const halfTrayD = trayD * 0.5;
  const rampSlopeD = 0.165;
  const totalD = trayD + rampSlopeD * 2;
  const halfTotalD = totalD * 0.5;
  const baseH = 0.088;
  const floorThick = 0.022;
  const toeH = floorThick + 0.012;
  const lidThick = 0.020;
  const lidSeatY = baseH - lidThick;
  const lidD = trayD - 0.008;
  const lidLen = len - 0.012;
  const hingeY = baseH - 0.008;
  const hingeZ = -halfTrayD + 0.006;
  const slopeAngle = Math.atan2(baseH - toeH, rampSlopeD);
  const rCable = 0.014;
  const rPin = 0.0065;
  const rRivet = 0.0055;

  const L = strictLayout({
    len, halfLen, channelCount, channelW, ribW, trayD, halfTrayD,
    rampSlopeD, totalD, halfTotalD, baseH, floorThick, toeH,
    lidThick, lidSeatY, lidD, lidLen, hingeY, hingeZ, slopeAngle,
    rCable, rPin, rRivet
  });

  const matRubber = makeMat('mat_ramp_rubber', 'primary_surface', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    weathering: roleProfile.weatheringPreset
  });
  const matLid = makeMat('mat_lid_safety', 'secondary_trim', {
    color: pal.lid,
    roughness: 0.44,
    metalness: 0.04,
    microTexture: true,
    microKind: 'knurled_grip',
    weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_hardware_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matCableBlack = makeMat('mat_cable_black', 'cloth_accent', {
    color: '#22262E',
    roughness: 0.56,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matCableBlue = makeMat('mat_cable_blue', 'cloth_accent', {
    color: '#2F6FD6',
    roughness: 0.46,
    metalness: 0.05
  });
  const matCableRed = makeMat('mat_cable_red', 'cloth_accent', {
    color: '#C93B4B',
    roughness: 0.46,
    metalness: 0.05
  });
  const matLed = makeMat('mat_led_safety', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_ramp_rubber) matByName.mat_ramp_rubber.color.set(p.rubber);
    if (matByName.mat_lid_safety) matByName.mat_lid_safety.color.set(p.lid);
    if (matByName.mat_hardware_steel) matByName.mat_hardware_steel.color.set(p.steel);
    if (matByName.mat_led_safety) {
      matByName.mat_led_safety.color.set(lHex);
      setDayEmissive(matByName.mat_led_safety, lHex, 0.16);
      setNightEmissive(matByName.mat_led_safety, lHex, 1.45);
    }
  });

  // --- Primary Base Plate & Front/Rear Sloped Ramps ---
  const soleGeo = makeRoundedBox(L.len, L.floorThick, L.totalD - 0.012, 0.006, 2, 2.4);
  const soleMesh = markNamedPart(makeMesh('cable_base_sole', soleGeo, matRubber));
  soleMesh.position.set(0, L.floorThick * 0.5, 0);
  animGroup.add(soleMesh);
  soleGeo.dispose();

  const frontRampPts = [
    [L.halfTrayD - 0.008, L.floorThick * 0.45],
    [L.halfTotalD, L.floorThick * 0.45],
    [L.halfTotalD, L.toeH],
    [L.halfTrayD, L.baseH],
    [L.halfTrayD - 0.008, L.baseH]
  ];
  const frontRampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frontRampPts, L.len, 0.006, {
    axis: 'x', cornerRadius: 0.005, bevelSegments: 2
  }));
  const frontRamp = markNamedPart(makeMesh('ramp_slope_front', frontRampGeo, matRubber));
  animGroup.add(frontRamp);
  frontRampGeo.dispose();

  const rearRampPts = [
    [-L.halfTotalD, L.floorThick * 0.45],
    [-L.halfTrayD + 0.008, L.floorThick * 0.45],
    [-L.halfTrayD + 0.008, L.baseH],
    [-L.halfTrayD, L.baseH],
    [-L.halfTotalD, L.toeH]
  ];
  const rearRampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rearRampPts, L.len, 0.006, {
    axis: 'x', cornerRadius: 0.005, bevelSegments: 2
  }));
  const rearRamp = markNamedPart(makeMesh('ramp_slope_rear', rearRampGeo, matRubber));
  animGroup.add(rearRamp);
  rearRampGeo.dispose();

  // --- Interior Channel Divider Ribs ---
  const ribH = (L.lidSeatY - L.floorThick) + 0.008;
  const ribGeo = makeRoundedBox(L.len - 0.014, ribH, L.ribW, 0.0045, 2, 2.4);
  for (let i = 1; i < L.channelCount; i++) {
    const rz = -L.halfTrayD + L.ribW * 0.5 + i * (L.channelW + L.ribW);
    const rib = makeMesh(`channel_rib_${i}`, ribGeo, matRubber);
    rib.position.set(0, L.floorThick - 0.006 + ribH * 0.5, rz);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // --- Anti-Slip Traction Treads on Both Slopes ---
  const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.len - 0.06, 0.009, 0.014, 0.003, 1, 2.6));
  for (const [ti, frac] of [0.24, 0.50, 0.76].entries()) {
    const dz = L.halfTrayD + L.rampSlopeD * frac;
    const ty = L.baseH - (L.baseH - L.toeH) * frac + 0.0015;
    const treadF = makeMesh(`ramp_tread_f_${ti + 1}`, treadGeo, matRubber);
    treadF.position.set(0, ty, dz);
    treadF.rotation.x = L.slopeAngle;
    animGroup.add(treadF);

    const treadB = makeMesh(`ramp_tread_b_${ti + 1}`, treadGeo, matRubber);
    treadB.position.set(0, ty, -dz);
    treadB.rotation.x = -L.slopeAngle;
    animGroup.add(treadB);
  }
  treadGeo.dispose();

  // --- Recessed LED Safety Guide Strips & Bezels (Front & Rear Shoulders) ---
  const ledLen = Math.min(L.len * 0.62, 0.68);
  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(ledLen + 0.022, 0.012, 0.022, 0.003, 1, 2.8));
  const ledGeo = makeRoundedBox(ledLen, 0.009, 0.012, 0.0025, 1, 2.4);
  const ledFrac = 0.14;
  const ledZ = L.halfTrayD + L.rampSlopeD * ledFrac;
  const ledY = L.baseH - (L.baseH - L.toeH) * ledFrac + 0.002;

  for (const [sideTag, sz] of [['f', 1], ['b', -1]]) {
    const bezel = markNamedPart(makeMesh(`led_bezel_${sideTag}`, bezelGeo, matSteel));
    bezel.position.set(0, ledY, sz * ledZ);
    bezel.rotation.x = sz * L.slopeAngle;
    animGroup.add(bezel);

    const strip = makeMesh(`led_strip_${sideTag}`, ledGeo, matLed, false);
    strip.position.set(0, ledY + 0.0032, sz * (ledZ + 0.001));
    strip.rotation.x = sz * L.slopeAngle;
    animGroup.add(strip);
  }
  bezelGeo.dispose();
  ledGeo.dispose();

  // --- Interlocking Dog-Bone Connectors (-X Male Lugs vs +X Female Receiver Jaws) ---
  const connZList = [-(L.halfTrayD + L.rampSlopeD * 0.42), L.halfTrayD + L.rampSlopeD * 0.42];
  const stemGeo = makeRoundedBox(0.056, 0.032, 0.032, 0.006, 2, 2.5);
  const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.034, 0.068, 0.007, 2, 2.5));
  const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038, 0.034, 0.022, 0.005, 2, 2.5));

  for (const [ci, cz] of connZList.entries()) {
    const stem = markNamedPart(makeMesh(`connector_stem_l_${ci + 1}`, stemGeo, matRubber));
    stem.position.set(-L.halfLen - 0.016, 0.018, cz);
    animGroup.add(stem);

    const head = makeMesh(`connector_head_l_${ci + 1}`, headGeo, matRubber);
    head.position.set(-L.halfLen - 0.044, 0.019, cz);
    animGroup.add(head);

    for (const [ji, jz] of [-0.032, 0.032].entries()) {
      const jaw = makeMesh(`receiver_jaw_r_${ci + 1}_${ji + 1}`, jawGeo, matRubber);
      jaw.position.set(L.halfLen + 0.010, 0.019, cz + jz);
      animGroup.add(jaw);
    }
  }
  stemGeo.dispose();
  headGeo.dispose();
  jawGeo.dispose();

  // --- Rear Hinge Knuckles, Continuous Steel Pin & Front Snap-Latch Catches ---
  const knuckleGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.058, lodSeg(12, 8));
  knuckleGeo.rotateZ(Math.PI * 0.5);
  const hingeXs = [-L.len * 0.34, 0, L.len * 0.34];
  for (const [hi, hx] of hingeXs.entries()) {
    const knuckle = makeMesh(`hinge_knuckle_${hi + 1}`, knuckleGeo, matSteel);
    knuckle.position.set(hx, L.hingeY, L.hingeZ);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, L.lidLen - 0.02, lodSeg(10, 8));
  pinGeo.rotateZ(Math.PI * 0.5);
  const hingePin = markNamedPart(makeMesh('hinge_pin', pinGeo, matSteel));
  hingePin.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(hingePin);
  pinGeo.dispose();

  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.016, 0.024, 0.004, 1, 2.8));
  for (const [si, sx] of [-L.len * 0.28, L.len * 0.28].entries()) {
    const catchStud = makeMesh(`latch_catch_${si === 0 ? 'l' : 'r'}`, catchGeo, matSteel);
    catchStud.position.set(sx, L.baseH - 0.008, L.halfTrayD + 0.008);
    animGroup.add(catchStud);
  }
  catchGeo.dispose();

  // --- Routed Multi-Channel Power & Signal Cables ---
  if (hasCables) {
    const cableMats = [matCableBlack, matCableBlue, matCableRed];
    const collarGeo = new THREE.CylinderGeometry(L.rCable + 0.004, L.rCable + 0.004, 0.018, lodSeg(10, 8));
    collarGeo.rotateZ(Math.PI * 0.5);

    for (let c = 0; c < L.channelCount; c++) {
      const cz = -L.halfTrayD + L.ribW + L.channelW * 0.5 + c * (L.channelW + L.ribW);
      const yIn = L.floorThick + L.rCable + 0.002;
      const yOut = L.rCable + 0.001;
      const waveZ = ((c % 2 === 0) ? 1 : -1) * 0.012;
      const pts = [
        [-L.halfLen - 0.11, yOut, cz + waveZ],
        [-L.halfLen - 0.04, yOut + 0.004, cz + waveZ * 0.35],
        [-L.halfLen + 0.04, yIn, cz],
        [0, yIn, cz],
        [L.halfLen - 0.04, yIn, cz],
        [L.halfLen + 0.04, yOut + 0.004, cz - waveZ * 0.35],
        [L.halfLen + 0.11, yOut, cz - waveZ]
      ];
      const cableGeo = makeTaperedTube(pts, L.rCable, lodSeg(22, 14), lodSeg(10, 8), {
        capEnds: true
      });
      const cableMat = cableMats[c % cableMats.length];
      const cableMesh = markNamedPart(makeMesh(`routed_cable_${c + 1}`, cableGeo, cableMat));
      animGroup.add(cableMesh);
      cableGeo.dispose();

      for (const [bi, bx] of [-L.len * 0.24, L.len * 0.24].entries()) {
        const collar = makeMesh(`cable_collar_${c + 1}_${bi + 1}`, collarGeo, matSteel);
        collar.position.set(bx, yIn, cz);
        animGroup.add(collar);
      }
    }
    collarGeo.dispose();
  }

  // --- Hinged Safety Lid Assembly (Zeroed Rest Pose) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidLen, L.lidThick, L.lidD, 0.006, 2, 2.4));
  const lidMesh = markNamedPart(makeMesh('cable_lid_panel', lidGeo, matLid));
  lidMesh.position.set(0, 0.004, L.lidD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Molded Anti-Slip Grip Bars Flanking Central Hazard Decal
  const sideZoneW = Math.max(0.11, (L.lidLen - 0.36) * 0.42);
  const lidTreadGeo = bakeConvexEdgeHighlight(makeRoundedBox(sideZoneW, 0.007, 0.022, 0.0025, 1, 2.5));
  const sideOffsetX = L.lidLen * 0.5 - sideZoneW * 0.5 - 0.025;
  for (const sx of [-1, 1]) {
    for (const [ti, zf] of [0.28, 0.72].entries()) {
      const bar = makeMesh(`lid_tread_${sx < 0 ? 'l' : 'r'}_${ti + 1}`, lidTreadGeo, matLid);
      bar.position.set(sx * sideOffsetX, 0.004 + L.lidThick * 0.5 + 0.001, L.lidD * zf);
      lidOffset.add(bar);
    }
  }
  lidTreadGeo.dispose();

  // Lid Hinge Reinforcement Straps & Domed Rivets (Back-3/4 & Top-Down Detail)
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038, 0.008, 0.052, 0.0025, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const [hi, hx] of hingeXs.entries()) {
    const strap = makeMesh(`lid_hinge_strap_${hi + 1}`, strapGeo, matSteel);
    strap.position.set(hx, 0.004 + L.lidThick * 0.5 + 0.001, 0.022);
    lidOffset.add(strap);

    for (const [ri, rz] of [0.016, 0.036].entries()) {
      const rivet = makeMesh(`lid_rivet_${hi + 1}_${ri + 1}`, rivetGeo, matSteel);
      rivet.position.set(hx, 0.004 + L.lidThick * 0.5 + 0.005, rz);
      lidOffset.add(rivet);
    }
  }
  strapGeo.dispose();
  rivetGeo.dispose();

  // Front Pull-Latch Tabs on Lid
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.012, 0.026, 0.0035, 1, 2.8));
  for (const [si, sx] of [-L.len * 0.28, L.len * 0.28].entries()) {
    const latch = markNamedPart(makeMesh(`lid_latch_${si === 0 ? 'l' : 'r'}`, latchGeo, matSteel));
    latch.position.set(sx, 0.004 + 0.002, L.lidD + 0.006);
    lidOffset.add(latch);
  }
  latchGeo.dispose();

  // Top Safety Hazard & Caution Stencil Decal (Unobstructed Center Zone)
  const matHazardDecal = makeCanvasDecal('mat_lid_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2229';
    ctx2d.fillRect(0, 0, w, h);

    // Top & bottom diagonal hazard stripes
    const bandH = 38;
    ctx2d.save();
    ctx2d.fillStyle = '#F2B824';
    ctx2d.fillRect(0, 0, w, bandH);
    ctx2d.fillRect(0, h - bandH, w, bandH);
    ctx2d.fillStyle = '#1E2229';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 24, 0);
      ctx2d.lineTo(x + 24 - bandH, bandH);
      ctx2d.lineTo(x - bandH, bandH);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.beginPath();
      ctx2d.moveTo(x, h - bandH);
      ctx2d.lineTo(x + 24, h - bandH);
      ctx2d.lineTo(x + 24 - bandH, h);
      ctx2d.lineTo(x - bandH, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.restore();

    // Yellow warning triangle + lightning bolt icon on left
    ctx2d.fillStyle = '#F2B824';
    ctx2d.beginPath();
    ctx2d.moveTo(104, 62);
    ctx2d.lineTo(156, 184);
    ctx2d.lineTo(52, 184);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#1E2229';
    ctx2d.beginPath();
    ctx2d.moveTo(108, 92);
    ctx2d.lineTo(92, 134);
    ctx2d.lineTo(106, 134);
    ctx2d.lineTo(96, 170);
    ctx2d.lineTo(122, 126);
    ctx2d.lineTo(107, 126);
    ctx2d.closePath();
    ctx2d.fill();

    // Bold stencil text with explicit maxWidth
    ctx2d.fillStyle = '#F2B824';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION', 178, 108, w - 204);
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('CABLE RAMP · 10T', 178, 158, w - 204);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.08 });

  const decalW = Math.min(0.32, L.lidLen * 0.44);
  const decalH = Math.min(0.16, L.lidD * 0.72);
  mountSurfaceDecal('lid_hazard_decal', lidMesh, matHazardDecal, [decalW, decalH], {
    face: '+y',
    surfaceOffset: 0.004,
    parent: lidOffset
  });

  // --- Standard Hardware Sockets & Physics Collider ---
  addSocket('interior_socket', animGroup, [0, L.floorThick + 0.020, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.004 + L.lidThick * 0.5 + 0.002, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.halfLen - 0.056, L.floorThick, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pipe_port']
  });
  addSocket('slot_2', animGroup, [L.halfLen + 0.024, L.floorThick, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_cable_cover_body',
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