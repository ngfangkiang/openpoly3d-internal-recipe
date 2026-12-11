// Asset: tactical_landmine | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized vinyl-tactical ground pressure mine with prismatic depressible plate,
// articulated front arming lever, radial trigger prongs, rear carry handle, and localized beacon core.

export const meta = {
  id: 'tactical_landmine',
  name: 'Tactical Landmine',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'pressure_trigger', 'hazard_trap', 'customizable_colorway'],
  sceneTags: ['landmine', 'trap', 'trigger', 'tactical', 'hazard', 'prop', 'gameplay'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of pressure plate for sensor modules or status markers',
    interior_socket: 'Center body core for detonation or pulse VFX emitters',
    slot_1: 'Side fuse port (+X) for tripwire anchors or remote detonator relays'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_tactical',
      options: ['olive_tactical', 'hazard_industrial', 'cyber_pulse']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    casingRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.32,
      step: 0.02
    },
    prongCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 0,
      max: 6,
      step: 2
    },
    triggered: {
      type: 'boolean',
      group: 'state',
      default: false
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
      label: 'Olive Tactical Mine',
      values: { colorway: 'olive_tactical', accentColor: '', casingRadius: 0.24, prongCount: 4, triggered: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Smooth Disc',
      values: { colorway: 'olive_tactical', accentColor: '', casingRadius: 0.18, prongCount: 0, triggered: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy 6-Prong Hazard Mine',
      values: { colorway: 'hazard_industrial', accentColor: '', casingRadius: 0.32, prongCount: 6, triggered: false, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Armed Cyber Pulse Mine',
      values: { colorway: 'cyber_pulse', accentColor: '#FF3B6B', casingRadius: 0.26, prongCount: 4, triggered: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Triggered Twin-Prong Mine',
      values: { colorway: 'hazard_industrial', accentColor: '#FF9E2C', casingRadius: 0.28, prongCount: 2, triggered: true, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'tripwire_stake_pair',
    'tactical_detonator_box',
    'hazard_warning_cone',
    'armored_ammo_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_tactical', 'hazard_industrial', 'cyber_pulse'], 'olive_tactical');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const casingRadius = clamp(options.casingRadius, 0.18, 0.32, 0.24);
  const rawProngs = clampInt(options.prongCount, 0, 6, 4);
  const prongCount = rawProngs % 2 === 0 ? rawProngs : Math.max(0, rawProngs - 1);
  const triggered = Boolean(options.triggered);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, casingRadius, prongCount, triggered, nightMode, scale: scaleVal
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
    olive_tactical:    { body: '#4A5D44', rubber: '#2B3038', steel: '#5B6572', brass: '#D4A24C', beacon: '#FF3B4E', stripe: '#F0B429' },
    hazard_industrial: { body: '#D99B26', rubber: '#262A30', steel: '#4B535E', brass: '#C8923B', beacon: '#FF5722', stripe: '#1E2228' },
    cyber_pulse:       { body: '#3B4454', rubber: '#22262E', steel: '#8B98A8', brass: '#59C3E8', beacon: '#00E5FF', stripe: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_tactical;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const rOuter = casingRadius * S;
  const rFootPad = rOuter * 0.96;
  const rCollar = rOuter * 0.70;
  const rInner = rOuter * 0.60;
  const rBeacon = rOuter * 0.16;
  const rProng = 0.016 * S;
  const baseFootH = 0.018 * S;
  const bodyH = 0.088 * S;
  const collarH = 0.024 * S;
  const plateH = 0.032 * S;
  const plateRestY = baseFootH + bodyH - 0.004 * S;
  const plateSlideMax = 0.018 * S;
  const plateDropY = triggered ? -plateSlideMax : 0;
  const leverY = baseFootH + bodyH * 0.56;
  const leverZ = rOuter * 0.88;
  const fuseX = rOuter * 0.90;
  const handleZ = -rOuter * 0.90;

  const L = strictLayout({
    S, rOuter, rFootPad, rCollar, rInner, rBeacon, rProng,
    baseFootH, bodyH, collarH, plateH,
    plateRestY, plateSlideMax, plateDropY,
    leverY, leverZ, fuseX, handleZ, prongCount
  });

  const dayEmissiveInt = triggered ? 0.85 : 0.22;
  const nightEmissiveInt = triggered ? 1.85 : 1.15;

  const matBody = makeMat('mat_mine_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.48,
    metalness: 0.14,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matRubber = makeMat('mat_mine_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matSteel = makeMat('mat_mine_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_mine_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_mine_glass', 'glass_clear', {
    color: '#D8F2FF',
    roughness: 0.10,
    metalness: 0.15,
    transparent: true,
    opacity: 0.38,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matBeacon = makeMat('mat_mine_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? nightEmissiveInt : dayEmissiveInt,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: dayEmissiveInt,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: nightEmissiveInt,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_tactical;
    const bHex = rHex(applied.accentColor, p.beacon);
    const isTrig = Boolean(applied.triggered);
    const dInt = isTrig ? 0.85 : 0.22;
    const nInt = isTrig ? 1.85 : 1.15;
    if (matByName.mat_mine_body) matByName.mat_mine_body.color.set(p.body);
    if (matByName.mat_mine_rubber) matByName.mat_mine_rubber.color.set(p.rubber);
    if (matByName.mat_mine_steel) matByName.mat_mine_steel.color.set(p.steel);
    if (matByName.mat_mine_brass) matByName.mat_mine_brass.color.set(p.brass);
    if (matByName.mat_mine_beacon) {
      matByName.mat_mine_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_mine_beacon, bHex, dInt);
      setNightEmissive(matByName.mat_mine_beacon, bHex, nInt);
    }
  });

  // 1. Primary Base Skirt & Armored Casing (Watertight Lathe Profiles)
  const skirtGeo = makeLatheProfile([
    [0, 0],
    [L.rFootPad * 0.92, 0],
    [L.rFootPad, L.baseFootH * 0.35],
    [L.rFootPad * 0.99, L.baseFootH],
    [L.rOuter * 0.92, L.baseFootH + 0.012 * S],
    [0, L.baseFootH + 0.012 * S]
  ], 28, null, 38);
  const skirtMesh = markNamedPart(makeMesh('mine_base_skirt', skirtGeo, matRubber));
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const casingGeo = makeLatheProfile([
    [0, L.baseFootH * 0.70],
    [L.rOuter * 0.95, L.baseFootH * 0.70],
    [L.rOuter, L.baseFootH + L.bodyH * 0.22],
    [L.rOuter, L.baseFootH + L.bodyH * 0.56],
    [L.rOuter * 0.92, L.baseFootH + L.bodyH * 0.88],
    [L.rCollar * 1.08, L.baseFootH + L.bodyH],
    [L.rCollar * 0.95, L.baseFootH + L.bodyH],
    [L.rInner * 0.98, L.baseFootH + L.bodyH - 0.022 * S],
    [0, L.baseFootH + L.bodyH - 0.022 * S]
  ], 28, null, 36);
  const casingMesh = markNamedPart(makeMesh('mine_main_casing', casingGeo, matBody));
  animGroup.add(casingMesh);
  casingGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.baseFootH + L.bodyH - 0.018 * S],
    [L.rCollar * 1.02, L.baseFootH + L.bodyH - 0.018 * S],
    [L.rCollar * 1.04, L.baseFootH + L.bodyH + L.collarH * 0.30],
    [L.rCollar * 0.98, L.baseFootH + L.bodyH + L.collarH],
    [L.rInner + 0.012 * S, L.baseFootH + L.bodyH + L.collarH],
    [L.rInner + 0.008 * S, L.baseFootH + L.bodyH - 0.010 * S],
    [0, L.baseFootH + L.bodyH - 0.010 * S]
  ], 28, null, 35));
  const collarMesh = markNamedPart(makeMesh('mine_bezel_collar', collarGeo, matSteel));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 2. Perimeter Armor Bumpers & Chunky Glacis Rivets (6 radial stations)
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.bodyH * 0.52, 0.036 * S, 0.009 * S, 2, 2.4));
  const rivetGeo = new THREE.SphereGeometry(0.0105 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const cx = Math.sin(ang);
    const cz = Math.cos(ang);

    const bumper = makeMesh(`mine_bumper_${i + 1}`, bumperGeo, matRubber);
    bumper.position.set(cx * (L.rOuter * 0.95), L.baseFootH + L.bodyH * 0.42, cz * (L.rOuter * 0.95));
    bumper.rotation.y = ang;
    animGroup.add(bumper);

    const rivet = makeMesh(`mine_glacis_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(cx * (L.rOuter * 0.84), L.baseFootH + L.bodyH * 0.92, cz * (L.rOuter * 0.84));
    animGroup.add(rivet);
  }
  bumperGeo.dispose();
  rivetGeo.dispose();

  // 3. Depressible Pressure Plate (Prismatic Slide on Y)
  const platePivot = markNamedPart(mountPivotAtLocal('pressure_plate_pivot', animGroup, [0, L.plateRestY, 0], {
    role: 'pressure_plate',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [-L.plateSlideMax, 0] },
    defaultOpenRatio: triggered ? 1 : 0
  }));
  const plateOffset = makeOffsetGroup(platePivot, 'pressure_plate_offset', {
    rot: [0, 0, 0],
    pos: [0, L.plateDropY, 0]
  });

  const plateGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rInner * 0.92, -0.014 * S],
    [L.rInner, 0.004 * S],
    [L.rInner, L.plateH * 0.72],
    [L.rInner * 0.93, L.plateH],
    [L.rBeacon * 1.15, L.plateH],
    [L.rBeacon * 1.05, L.plateH * 0.82],
    [0, L.plateH * 0.82]
  ], 28, null, 36);
  const plateMesh = markNamedPart(makeMesh('mine_pressure_plate', plateGeo, matBody));
  plateOffset.add(plateMesh);
  plateGeo.dispose();

  const plateRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plateH * 0.68],
    [L.rInner * 0.97, L.plateH * 0.68],
    [L.rInner * 0.97, L.plateH * 0.88],
    [L.rInner * 0.86, L.plateH * 0.98],
    [L.rInner * 0.82, L.plateH * 0.82],
    [0, L.plateH * 0.82]
  ], 24, null, 34));
  const plateRim = makeMesh('mine_plate_rim_ring', plateRimGeo, matSteel);
  plateOffset.add(plateRim);
  plateRimGeo.dispose();

  // Top Circular Hazard Stencil Decal (clipCircle + shape: 'circle')
  const matTopDecal = makeCanvasDecal('mat_mine_hazard_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stripe;
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.setLineDash([18, 12]);
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.32, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    ctx2d.fillStyle = pal.stripe;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION', cx, cy - w * 0.22, w * 0.42);
    ctx2d.fillText('ARMED', cx, cy + w * 0.22, w * 0.36);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.08 });

  const decalDiam = L.rInner * 1.62;
  mountSurfaceDecal('mine_top_hazard_decal', plateMesh, matTopDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: plateOffset
  });

  // 4. Central Energy/Status Beacon Core (`core_pivot`)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', plateOffset, [0, L.plateH * 0.84, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const beaconRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.006 * S],
    [L.rBeacon * 1.18, -0.006 * S],
    [L.rBeacon * 1.18, 0.010 * S],
    [L.rBeacon * 0.96, 0.016 * S],
    [L.rBeacon * 0.80, 0.008 * S],
    [0, 0.008 * S]
  ], 18, null, 34));
  const beaconHousing = markNamedPart(makeMesh('mine_beacon_housing', beaconRingGeo, matBrass));
  corePivot.add(beaconHousing);
  beaconRingGeo.dispose();

  const beaconCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBeacon * 0.62, 0)));
  const beaconCore = markNamedPart(makeMesh('mine_beacon_core', beaconCoreGeo, matBeacon, false));
  beaconCore.position.set(0, 0.012 * S, 0);
  beaconCore.scale.set(1.0, 0.62, 1.0);
  corePivot.add(beaconCore);
  beaconCoreGeo.dispose();

  const lensGeo = makeLatheProfile([
    [0, 0.006 * S],
    [L.rBeacon * 0.90, 0.006 * S],
    [L.rBeacon * 0.88, 0.016 * S],
    [L.rBeacon * 0.68, 0.028 * S],
    [L.rBeacon * 0.36, 0.035 * S],
    [0, 0.037 * S]
  ], 18, null, 55);
  const beaconLens = makeMesh('mine_beacon_lens', lensGeo, matGlass, false);
  corePivot.add(beaconLens);
  lensGeo.dispose();

  // 5. Structural Knob: Radial Pressure Prongs & Matching Armor Ribs (`prongCount`)
  if (L.prongCount > 0) {
    const prongGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.010 * S],
      [L.rProng * 1.15, -0.010 * S],
      [L.rProng * 1.05, 0.014 * S],
      [L.rProng * 0.82, 0.034 * S],
      [L.rProng * 0.64, 0.044 * S],
      [0, 0.046 * S]
    ], 12, null, 36));
    const prongTipGeo = new THREE.SphereGeometry(L.rProng * 0.56, 8, 6);
    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.014 * S, 0], [0.014 * S, 0], [0.010 * S, 0.026 * S], [-0.010 * S, 0.026 * S]],
      L.rOuter * 0.28, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));

    for (let i = 0; i < L.prongCount; i++) {
      const ang = (i / L.prongCount) * Math.PI * 2 + Math.PI / 4;
      const px = Math.sin(ang);
      const pz = Math.cos(ang);

      const prong = makeMesh(`mine_pressure_prong_${i + 1}`, prongGeo, matSteel);
      prong.position.set(px * (L.rInner * 0.66), L.plateH * 0.92, pz * (L.rInner * 0.66));
      prong.rotation.set(pz * 0.14, 0, -px * 0.14);
      plateOffset.add(prong);

      const tip = makeMesh(`mine_prong_tip_${i + 1}`, prongTipGeo, matBrass);
      tip.position.set(px * (L.rInner * 0.66 + 0.006 * S), L.plateH * 0.92 + 0.044 * S, pz * (L.rInner * 0.66 + 0.006 * S));
      plateOffset.add(tip);

      const rib = makeMesh(`mine_armor_rib_${i + 1}`, ribGeo, matSteel);
      rib.position.set(px * (L.rOuter * 0.78), L.baseFootH + L.bodyH * 0.80, pz * (L.rOuter * 0.78));
      rib.rotation.y = ang;
      animGroup.add(rib);
    }
    prongGeo.dispose();
    prongTipGeo.dispose();
    ribGeo.dispose();
  }

  // 6. Front Articulated Arming Lever Assembly (+Z, `lever_pivot` for hinge_mechanism)
  const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.056 * S, 0.062 * S, 0.010 * S, 2, 2.4));
  const leverHousing = markNamedPart(makeMesh('mine_lever_housing', housingGeo, matSteel));
  leverHousing.position.set(0, L.leverY, L.leverZ - 0.008 * S);
  animGroup.add(leverHousing);
  housingGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.leverY + 0.008 * S, L.leverZ + 0.018 * S], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 0] },
    defaultOpenRatio: triggered ? 1 : 0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_state_offset', {
    rot: [triggered ? -0.82 : 0, 0, 0]
  });

  const leverArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.014 * S, -0.010 * S], [0.014 * S, -0.010 * S], [0.018 * S, 0.052 * S], [-0.018 * S, 0.052 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const leverArm = markNamedPart(makeMesh('mine_arming_lever', leverArmGeo, matBrass));
  leverArm.position.set(0, 0.004 * S, 0.008 * S);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.022 * S, 0.024 * S, 0.007 * S, 2, 2.3));
  const leverKnob = makeMesh('mine_lever_knob', leverKnobGeo, matBeacon, false);
  leverKnob.position.set(0, 0.056 * S, 0.012 * S);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  const pinRing = makeMesh('mine_safety_pin_ring', new THREE.TorusGeometry(0.022 * S, 0.0045 * S, 8, 14), matBrass);
  pinRing.rotation.y = Math.PI * 0.25;
  pinRing.position.set(0.056 * S, L.leverY, L.leverZ + 0.004 * S);
  animGroup.add(pinRing);

  // 7. Rear Steel Carry Handle (-Z Back-3/4 Polish)
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.036 * S, 0.044 * S, 0.006 * S, 1, 2.5));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const brk = makeMesh(`mine_handle_bracket_${tag}`, bracketGeo, matSteel);
    brk.position.set(sx * 0.068 * S, L.baseFootH + L.bodyH * 0.52, L.handleZ + 0.008 * S);
    animGroup.add(brk);
  }
  bracketGeo.dispose();

  const handlePts = [
    [-0.068 * S, L.baseFootH + L.bodyH * 0.52, L.handleZ + 0.006 * S],
    [-0.072 * S, L.baseFootH + L.bodyH * 0.50, L.handleZ - 0.038 * S],
    [0, L.baseFootH + L.bodyH * 0.48, L.handleZ - 0.054 * S],
    [0.072 * S, L.baseFootH + L.bodyH * 0.50, L.handleZ - 0.038 * S],
    [0.068 * S, L.baseFootH + L.bodyH * 0.52, L.handleZ + 0.006 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.0095 * S, 16, 10, { profile: 'round', capEnds: true });
  const handleMesh = markNamedPart(makeMesh('mine_carry_handle', handleGeo, matSteel));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  // 8. Asymmetric Side Details: +X Fuse Port with Guard & -X Calibration Gauge
  const fuseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.018 * S],
    [0.024 * S, -0.018 * S],
    [0.024 * S, 0.016 * S],
    [0.018 * S, 0.022 * S],
    [0.018 * S, 0.034 * S],
    [0.012 * S, 0.038 * S],
    [0, 0.038 * S]
  ], 14, null, 36));
  const fuseMesh = markNamedPart(makeMesh('mine_side_fuse_port', fuseGeo, matBrass));
  fuseMesh.rotation.z = -Math.PI * 0.5;
  fuseMesh.position.set(L.fuseX, L.baseFootH + L.bodyH * 0.52, 0);
  animGroup.add(fuseMesh);
  fuseGeo.dispose();

  const guardPts = [
    [L.fuseX - 0.010 * S, L.baseFootH + L.bodyH * 0.52, -0.034 * S],
    [L.fuseX + 0.044 * S, L.baseFootH + L.bodyH * 0.56, -0.024 * S],
    [L.fuseX + 0.044 * S, L.baseFootH + L.bodyH * 0.56, 0.024 * S],
    [L.fuseX - 0.010 * S, L.baseFootH + L.bodyH * 0.52, 0.034 * S]
  ];
  const guardGeo = makeTaperedTube(guardPts, 0.0065 * S, 12, 8, { profile: 'round', capEnds: true });
  const guardMesh = makeMesh('mine_fuse_guard', guardGeo, matSteel);
  animGroup.add(guardMesh);
  guardGeo.dispose();

  const dialBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.046 * S, 0.056 * S, 0.008 * S, 2, 2.4));
  const dialBox = markNamedPart(makeMesh('mine_calibration_box', dialBoxGeo, matSteel));
  dialBox.position.set(-L.fuseX + 0.006 * S, L.baseFootH + L.bodyH * 0.52, 0);
  animGroup.add(dialBox);
  dialBoxGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_mine_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1E242B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = pal.beacon;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + w * 0.26, cy - h * 0.18);
    ctx2d.stroke();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.25, metalness: 0.10 });
  mountSurfaceDecal('mine_side_dial_decal', dialBox, matDialDecal, [0.034 * S, 0.034 * S], {
    face: '-x',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 9. Sockets & Analytical Physics Collider
  addSocket('top_stack', plateOffset, [0, L.plateH + 0.038 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.baseFootH + L.bodyH * 0.5, 0], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.fuseX + 0.038 * S, L.baseFootH + L.bodyH * 0.52, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_landmine_body',
    type: 'box',
    parentNode: animGroup,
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