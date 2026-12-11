// Asset: subway_ventilation_grate | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Street-level metro ventilation shaft with concrete curb, hinged steel grate, and recessed exhaust turbine.
// Rig: hinge_mechanism (lid_pivot + optional rotary fan_rotor_pivot) | Sockets: interior_socket, top_stack

export const meta = {
  id: 'subway_ventilation_grate',
  name: 'Subway Ventilation Grate',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_hatch', 'updraft_trigger', 'customizable_colorway'],
  sceneTags: ['subway', 'metro', 'ventilation', 'grate', 'urban', 'industrial', 'trigger', 'hatch'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside ventilation shaft for updraft steam VFX, hidden loot, or maintenance triggers',
    top_stack: 'Top center of the hinged steel grate for small street props, cones, or crates'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_steel',
      options: ['metro_steel', 'hazard_yellow', 'weathered_cast_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    grateWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.36,
      min: 1.05,
      max: 1.75,
      step: 0.05
    },
    hasExhaustFan: {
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
      label: 'Metro Steel Grate',
      values: { colorway: 'metro_steel', accentColor: '', grateWidth: 1.36, hasExhaustFan: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Passive Vent',
      values: { colorway: 'weathered_cast_iron', accentColor: '', grateWidth: 1.05, hasExhaustFan: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Hazard Exhaust',
      values: { colorway: 'hazard_yellow', accentColor: '', grateWidth: 1.75, hasExhaustFan: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Tunnel Updraft',
      values: { colorway: 'metro_steel', accentColor: '#FF9E2C', grateWidth: 1.45, hasExhaustFan: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Service Hatch',
      values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', grateWidth: 1.60, hasExhaustFan: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'subway_entrance_railing',
    'street_steam_pipe_vent',
    'metro_warning_bollard',
    'utility_manhole_cover'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_steel', 'hazard_yellow', 'weathered_cast_iron'], 'metro_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const grateWidth = clamp(options.grateWidth, 1.05, 1.75, 1.36);
  const hasExhaustFan = options.hasExhaustFan !== undefined ? Boolean(options.hasExhaustFan) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, grateWidth, hasExhaustFan, openAmount, nightMode, scale: scaleVal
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
    metro_steel: {
      concrete: '#7D848D',
      steel: '#5A6470',
      trim: '#3D5A73',
      hardware: '#B4C0CC',
      shaft: '#262B32',
      rubber: '#31363E',
      glow: '#FF9E2C'
    },
    hazard_yellow: {
      concrete: '#787E86',
      steel: '#4E5660',
      trim: '#D9A426',
      hardware: '#A8B3BE',
      shaft: '#242930',
      rubber: '#2E3238',
      glow: '#00E5FF'
    },
    weathered_cast_iron: {
      concrete: '#6E7176',
      steel: '#3E434A',
      trim: '#5C4636',
      hardware: '#8E98A4',
      shaft: '#1F2329',
      rubber: '#2A2D32',
      glow: '#FF8C3B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const grateW = grateWidth * S;
  const grateD = 0.86 * S;
  const curbWall = 0.13 * S;
  const curbW = grateW + curbWall * 2;
  const curbD = grateD + curbWall * 2;
  const curbH = 0.26 * S;
  const shaftDepth = 0.21 * S;
  const floorY = curbH - shaftDepth;
  const frameRailW = 0.052 * S;
  const grateH = 0.046 * S;
  const lidHingeY = curbH + 0.012 * S;
  const lidHingeZ = -grateD * 0.5;
  const barCount = Math.max(7, Math.round(grateWidth / 0.145));
  const rFanShroud = Math.min(grateW * 0.34, grateD * 0.40);
  const rFanHub = rFanShroud * 0.24;
  const rBolt = 0.016 * S;
  const smoothVal = roleProfile.smoothness || 2.55;

  const L = strictLayout({
    S, grateW, grateD, curbWall, curbW, curbD, curbH, shaftDepth, floorY,
    frameRailW, grateH, lidHingeY, lidHingeZ, barCount,
    rFanShroud, rFanHub, rBolt, smoothVal, hasExhaustFan
  });

  const matConcrete = makeMat('mat_vent_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02,
    microKind: 'stone', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_vent_steel', 'primary_surface', {
    color: pal.steel, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microKind: 'metal', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_vent_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.52,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matHardware = makeMat('mat_vent_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matShaft = makeMat('mat_vent_shaft', 'stone_mineral', {
    color: pal.shaft, roughness: 0.90, metalness: 0.04,
    microKind: 'stone'
  });
  const matRubber = makeMat('mat_vent_rubber', 'cloth_accent', {
    color: pal.rubber, roughness: 0.78, metalness: 0.02,
    microKind: 'rubber'
  });
  const matGlow = makeMat('mat_vent_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_vent_concrete) matByName.mat_vent_concrete.color.set(p.concrete);
    if (matByName.mat_vent_steel) matByName.mat_vent_steel.color.set(p.steel);
    if (matByName.mat_vent_trim) matByName.mat_vent_trim.color.set(p.trim);
    if (matByName.mat_vent_hardware) matByName.mat_vent_hardware.color.set(p.hardware);
    if (matByName.mat_vent_shaft) matByName.mat_vent_shaft.color.set(p.shaft);
    if (matByName.mat_vent_rubber) matByName.mat_vent_rubber.color.set(p.rubber);
    if (matByName.mat_vent_glow) {
      matByName.mat_vent_glow.color.set(gHex);
      setDayEmissive(matByName.mat_vent_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_vent_glow, gHex, 1.45);
    }
  });

  // 1. Primary Massing: Concrete Sidewalk Curb with Hollow Recessed Shaft
  const curbGeo = makeRecessedPanel(
    L.curbW, L.curbH, L.curbD, L.curbWall, L.shaftDepth, 0.016 * S, { upAxis: '+y' }
  );
  const curbMesh = markNamedPart(makeMesh('vent_concrete_curb', curbGeo, matConcrete));
  curbMesh.position.set(0, L.curbH * 0.5, 0);
  animGroup.add(curbMesh);
  curbGeo.dispose();

  // Inner dark shaft floor liner (offset +0.008*S above cavity floor to avoid Z-fighting)
  const floorGeo = makeRoundedBox(L.grateW - 0.024 * S, 0.016 * S, L.grateD - 0.024 * S, 0.004 * S, 1, 2.8);
  const floorMesh = makeMesh('vent_shaft_floor', floorGeo, matShaft);
  floorMesh.position.set(0, L.floorY + 0.008 * S, 0);
  animGroup.add(floorMesh);
  floorGeo.dispose();

  // Stepped steel seat collar around the shaft opening
  const collarH = 0.018 * S;
  const collarThick = 0.044 * S;
  const collarFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.grateW + collarThick * 2, collarH, collarThick, 0.006 * S, 1, L.smoothVal));
  for (const [tag, sz] of [['front', 1], ['rear', -1]]) {
    const strip = makeMesh(`vent_seat_collar_${tag}`, collarFBGeo, matTrim);
    strip.position.set(0, L.curbH + collarH * 0.5 - 0.004 * S, sz * (L.grateD * 0.5 + collarThick * 0.5));
    animGroup.add(strip);
  }
  collarFBGeo.dispose();

  const collarLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(collarThick, collarH, L.grateD - 0.004 * S, 0.006 * S, 1, L.smoothVal));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const strip = makeMesh(`vent_seat_collar_${tag}`, collarLRGeo, matTrim);
    strip.position.set(sx * (L.grateW * 0.5 + collarThick * 0.5), L.curbH + collarH * 0.5 - 0.004 * S, 0);
    animGroup.add(strip);
  }
  collarLRGeo.dispose();

  // 4 Corner steel anchor plates + chunky hex bolts
  const cornerPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.024 * S, 0.115 * S, 0.008 * S, 1, L.smoothVal));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.022 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cx = sx * (L.curbW * 0.5 - 0.068 * S);
      const cz = sz * (L.curbD * 0.5 - 0.068 * S);
      const plate = makeMesh(`vent_corner_plate_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPlateGeo, matSteel);
      plate.position.set(cx, L.curbH + 0.006 * S, cz);
      animGroup.add(plate);

      const bolt = makeMesh(`vent_corner_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
      bolt.position.set(cx, L.curbH + 0.022 * S, cz);
      animGroup.add(bolt);
    }
  }
  cornerPlateGeo.dispose();

  // Mid-side anchor bolts on front and rear curb rims
  for (const sz of [-1, 1]) {
    for (const sx of [-0.32, 0.32]) {
      const bolt = makeMesh(`vent_rim_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
      bolt.position.set(sx * L.grateW, L.curbH + 0.014 * S, sz * (L.curbD * 0.5 - 0.042 * S));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // Front industrial hazard stencil decal on concrete curb (+Z face)
  const matStencilDecal = makeCanvasDecal('mat_vent_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5B22C';
    for (let x = -h; x < w + h; x += 40) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 20, 0);
      ctx2d.lineTo(x, 22);
      ctx2d.lineTo(x - 20, 22);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 22);
      ctx2d.lineTo(x + 20, h - 22);
      ctx2d.lineTo(x, h);
      ctx2d.lineTo(x - 20, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#9AA6B2';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('METRO VENT-04 // UPDRAFT', w * 0.5, h * 0.52, w - 48);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.18 });
  mountSurfaceDecal('vent_front_stencil', curbMesh, matStencilDecal, [Math.min(0.68 * S, L.grateW * 0.58), 0.14 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Back-3/4 Polish: Heavy rear hinge knuckles + power conduit along rear curb (-Z)
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.044 * S, 0.068 * S, 0.010 * S, 1, L.smoothVal));
  const pinGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.105 * S, 8);
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const hx = sx * (L.grateW * 0.34);
    const knuckle = makeMesh(`vent_hinge_knuckle_${tag}`, knuckleGeo, matHardware);
    knuckle.position.set(hx, L.curbH + 0.008 * S, L.lidHingeZ - 0.024 * S);
    animGroup.add(knuckle);

    const pin = makeMesh(`vent_hinge_pin_${tag}`, pinGeo, matSteel);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(pin);
  }
  knuckleGeo.dispose();
  pinGeo.dispose();

  const conduitPts = [
    [-L.curbW * 0.5 + 0.02 * S, L.curbH * 0.52, -L.curbD * 0.32],
    [-L.curbW * 0.5 - 0.024 * S, L.curbH * 0.52, -L.curbD * 0.32],
    [-L.curbW * 0.5 - 0.024 * S, L.curbH * 0.52, -L.curbD * 0.5 - 0.022 * S],
    [L.curbW * 0.22, L.curbH * 0.52, -L.curbD * 0.5 - 0.022 * S],
    [L.curbW * 0.22, L.curbH * 0.52, -L.curbD * 0.5 + 0.02 * S]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, 0.015 * S, 18, 8);
  const conduitMesh = makeMesh('vent_rear_conduit', conduitGeo, matRubber);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const junctionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.09 * S, 0.052 * S, 0.010 * S, 1, L.smoothVal));
  const junctionBox = makeMesh('vent_rear_junction_box', junctionGeo, matSteel);
  junctionBox.position.set(L.curbW * 0.22, L.curbH * 0.52, -L.curbD * 0.5 - 0.018 * S);
  animGroup.add(junctionBox);
  junctionGeo.dispose();

  // Asymmetric Side Service Control Box (-X side) with localized status beacon
  const ctrlX = -L.curbW * 0.5 - 0.052 * S;
  const ctrlBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.16 * S, 0.18 * S, 0.014 * S, 1, L.smoothVal));
  const ctrlBox = markNamedPart(makeMesh('vent_control_box', ctrlBoxGeo, matTrim));
  ctrlBox.position.set(ctrlX, L.curbH * 0.56, 0.06 * S);
  animGroup.add(ctrlBox);
  ctrlBoxGeo.dispose();

  const ctrlFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.036 * S, 0.19 * S, 0.008 * S, 1, L.smoothVal));
  const ctrlFoot = makeMesh('vent_control_plinth', ctrlFootGeo, matSteel);
  ctrlFoot.position.set(ctrlX, 0.018 * S, 0.06 * S);
  animGroup.add(ctrlFoot);
  ctrlFootGeo.dispose();

  const beaconCapGeo = makeLatheProfile(
    [[0, 0], [0.026 * S, 0], [0.028 * S, 0.012 * S], [0.020 * S, 0.014 * S], [0, 0.014 * S]],
    12
  );
  const beaconBase = makeMesh('vent_beacon_collar', beaconCapGeo, matHardware);
  beaconBase.position.set(ctrlX, L.curbH * 0.56 + 0.078 * S, 0.06 * S);
  animGroup.add(beaconBase);
  beaconCapGeo.dispose();

  const beaconLensGeo = makeLatheProfile(
    [[0, 0], [0.020 * S, 0], [0.020 * S, 0.024 * S], [0.014 * S, 0.036 * S], [0, 0.040 * S]],
    12
  );
  const beaconLens = markNamedPart(makeMesh('vent_status_beacon', beaconLensGeo, matGlow, false));
  beaconLens.position.set(ctrlX, L.curbH * 0.56 + 0.088 * S, 0.06 * S);
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  // 2. Interior Shaft Detail: Localized Tunnel Glow Bars + Exhaust Fan or Louver Baffles
  const lightBarGeo = makeRoundedBox(L.grateW * 0.52, 0.022 * S, 0.018 * S, 0.004 * S, 1, 2.6);
  for (const [tag, sz] of [['front', 1], ['rear', -1]]) {
    const bar = makeMesh(`vent_tunnel_glow_${tag}`, lightBarGeo, matGlow, false);
    bar.position.set(0, L.floorY + 0.048 * S, sz * (L.grateD * 0.5 - 0.026 * S));
    animGroup.add(bar);
  }
  lightBarGeo.dispose();

  if (L.hasExhaustFan) {
    const shroudGeo = new THREE.TorusGeometry(L.rFanShroud, 0.024 * S, 8, 24);
    const shroudMesh = markNamedPart(makeMesh('vent_fan_shroud', shroudGeo, matSteel));
    shroudMesh.rotation.x = Math.PI * 0.5;
    shroudMesh.position.set(0, L.floorY + 0.056 * S, 0);
    animGroup.add(shroudMesh);
    shroudGeo.dispose();

    const motorBaseGeo = makeLatheProfile(
      [[0, 0], [L.rFanHub * 1.15, 0], [L.rFanHub * 1.05, 0.052 * S], [0, 0.052 * S]],
      14
    );
    const motorBase = makeMesh('vent_motor_stator', motorBaseGeo, matShaft);
    motorBase.position.set(0, L.floorY + 0.010 * S, 0);
    animGroup.add(motorBase);
    motorBaseGeo.dispose();

    for (let sIdx = 0; sIdx < 4; sIdx++) {
      const ang = (sIdx / 4) * Math.PI * 2 + Math.PI * 0.25;
      const pA = [Math.cos(ang) * L.rFanHub * 0.85, L.floorY + 0.040 * S, Math.sin(ang) * L.rFanHub * 0.85];
      const pB = [Math.cos(ang) * (L.rFanShroud + 0.018 * S), L.floorY + 0.054 * S, Math.sin(ang) * (L.rFanShroud + 0.018 * S)];
      makeStrutBetween(`vent_fan_strut_${sIdx + 1}`, pA, pB, 0.012 * S, matHardware, {
        embed: 0.012 * S, radialSeg: 6, parent: animGroup
      });
    }

    const fanPivot = markNamedPart(mountPivotAtLocal('fan_rotor_pivot', animGroup, [0, L.floorY + 0.072 * S, 0], {
      role: 'exhaust_fan',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 42, spinAxis: 'y' }
    }));

    const hubCapGeo = makeLatheProfile(
      [[0, -0.018 * S], [L.rFanHub, -0.018 * S], [L.rFanHub * 0.92, 0.018 * S], [L.rFanHub * 0.55, 0.036 * S], [0, 0.042 * S]],
      14
    );
    const hubCap = makeMesh('vent_fan_hub', hubCapGeo, matHardware);
    fanPivot.add(hubCap);
    hubCapGeo.dispose();

    const bladeLen = L.rFanShroud - L.rFanHub - 0.022 * S;
    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(bladeLen, 0.012 * S, 0.078 * S, 0.004 * S, 1, 2.4));
    for (let bIdx = 0; bIdx < 6; bIdx++) {
      const ang = (bIdx / 6) * Math.PI * 2;
      const bladeHolder = new THREE.Group();
      bladeHolder.name = `vent_blade_arm_${bIdx + 1}`;
      bladeHolder.rotation.y = ang;
      const blade = makeMesh(`vent_fan_blade_${bIdx + 1}`, bladeGeo, matTrim);
      blade.position.set(L.rFanHub + bladeLen * 0.48, 0.004 * S, 0);
      blade.rotation.x = 0.42;
      bladeHolder.add(blade);
      fanPivot.add(bladeHolder);
    }
    bladeGeo.dispose();
  } else {
    const baffleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.grateW - 0.08 * S, 0.016 * S, 0.14 * S, 0.004 * S, 1, 2.6));
    for (const [bIdx, bz] of [[1, -0.24 * S], [2, 0], [3, 0.24 * S]]) {
      const baffle = makeMesh(`vent_shaft_baffle_${bIdx}`, baffleGeo, matSteel);
      baffle.position.set(0, L.floorY + 0.072 * S, bz);
      baffle.rotation.x = 0.48;
      animGroup.add(baffle);
    }
    baffleGeo.dispose();
  }

  // 3. Hinged Steel Grate Lid (Zeroed lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  // Outer perimeter steel frame (non-overlapping corner joints)
  const frameFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.grateW, L.grateH, L.frameRailW, 0.007 * S, 1, L.smoothVal));
  const rearRail = markNamedPart(makeMesh('grate_frame_rear', frameFBGeo, matSteel));
  rearRail.position.set(0, L.grateH * 0.5, L.frameRailW * 0.5);
  lidOffset.add(rearRail);

  const frontRail = markNamedPart(makeMesh('grate_frame_front', frameFBGeo, matSteel));
  frontRail.position.set(0, L.grateH * 0.5, L.grateD - L.frameRailW * 0.5);
  lidOffset.add(frontRail);
  frameFBGeo.dispose();

  const innerSpanD = L.grateD - L.frameRailW * 2;
  const frameLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameRailW, L.grateH, innerSpanD - 0.004 * S, 0.007 * S, 1, L.smoothVal));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const sideRail = makeMesh(`grate_frame_${tag}`, frameLRGeo, matSteel);
    sideRail.position.set(sx * (L.grateW * 0.5 - L.frameRailW * 0.5), L.grateH * 0.5, L.grateD * 0.5);
    lidOffset.add(sideRail);
  }
  frameLRGeo.dispose();

  // Longitudinal bearing bars running front-to-back
  const innerSpanW = L.grateW - L.frameRailW * 2;
  const barThick = 0.018 * S;
  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(barThick, L.grateH - 0.006 * S, innerSpanD + 0.012 * S, 0.004 * S, 1, L.smoothVal));
  for (let i = 0; i < L.barCount; i++) {
    const t = (i + 1) / (L.barCount + 1);
    const bx = -innerSpanW * 0.5 + t * innerSpanW;
    const bar = makeMesh(`grate_bar_${i + 1}`, barGeo, matSteel);
    bar.position.set(bx, L.grateH * 0.5 - 0.001 * S, L.grateD * 0.5);
    lidOffset.add(bar);
  }
  barGeo.dispose();

  // Transverse tie-rods (stepped -0.008*S below bar top to guarantee zero Z-fighting)
  const crossRodGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW + 0.012 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.6));
  for (const [cIdx, frac] of [[1, 0.25], [2, 0.50], [3, 0.75]]) {
    const rod = makeMesh(`grate_cross_rod_${cIdx}`, crossRodGeo, matHardware);
    rod.position.set(0, L.grateH * 0.42, L.frameRailW + innerSpanD * frac);
    lidOffset.add(rod);
  }
  crossRodGeo.dispose();

  // Stepped corner grip tabs on grate top for top-down silhouette crispness
  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.010 * S, 0.064 * S, 0.004 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const [tagZ, tz] of [['b', L.frameRailW * 0.65], ['f', L.grateD - L.frameRailW * 0.65]]) {
      const tab = makeMesh(`grate_corner_tab_${sx > 0 ? 'l' : 'r'}_${tagZ}`, tabGeo, matTrim);
      tab.position.set(sx * (L.grateW * 0.5 - L.frameRailW * 0.65), L.grateH + 0.004 * S, tz);
      lidOffset.add(tab);
    }
  }
  tabGeo.dispose();

  // Front service lock hasp & curved pull handle on lid front edge
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.032 * S, 0.056 * S, 0.008 * S, 1, L.smoothVal));
  const latchMesh = markNamedPart(makeMesh('grate_front_latch', latchGeo, matTrim));
  latchMesh.position.set(0, L.grateH * 0.55, L.grateD + 0.006 * S);
  lidOffset.add(latchMesh);
  latchGeo.dispose();

  const handlePts = [
    [-0.085 * S, L.grateH - 0.004 * S, L.grateD - 0.022 * S],
    [-0.085 * S, L.grateH + 0.036 * S, L.grateD - 0.022 * S],
    [0.085 * S, L.grateH + 0.036 * S, L.grateD - 0.022 * S],
    [0.085 * S, L.grateH - 0.004 * S, L.grateD - 0.022 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.011 * S, 16, 8);
  const handleMesh = markNamedPart(makeMesh('grate_lift_handle', handleGeo, matHardware));
  lidOffset.add(handleMesh);
  handleGeo.dispose();

  // 4. Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.floorY + 0.11 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.grateH + 0.006 * S, L.grateD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(curbMesh, {
    name: 'col_vent_curb',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_vent_grate_lid',
    type: 'box',
    parentNode: lidOffset,
    layer: 'mechanism'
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