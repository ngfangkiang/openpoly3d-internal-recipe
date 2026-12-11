// Asset: laboratory_eye_wash_station | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Combination pedestal eyewash basin, hinged push paddle, flip-open dust caps, foot treadle & optional overhead drench shower.
// Clinical Lab Pro stylized proportions with rear pressure gauge, P-trap plumbing & day/night emergency beacon.

export const meta = {
  id: 'laboratory_eye_wash_station',
  name: 'Laboratory Eye Wash Station',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_safety_fixture', 'hinged_lever', 'customizable_colorway'],
  sceneTags: ['laboratory', 'eyewash', 'safety', 'clinical', 'hospital', 'plumbing', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    basin_center: 'Center of the eyewash basin for water spray VFX or inspection props',
    top_stack: 'Upper column or shower riser cap for strobe beacons or overhead signage',
    pipe_inlet: 'Rear supply line port for laboratory wall or floor plumbing connections'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_yellow',
      options: ['safety_yellow', 'clinical_steel', 'hazard_emerald']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stationHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.90,
      max: 1.20,
      step: 0.05
    },
    hasOverheadShower: {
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
      step: 0.2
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Safety Yellow Combo Tower',
      values: { colorway: 'safety_yellow', accentColor: '', stationHeight: 1.05, hasOverheadShower: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Clinical Pedestal',
      values: { colorway: 'clinical_steel', accentColor: '', stationHeight: 0.90, hasOverheadShower: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Active Emerald Shower Station',
      values: { colorway: 'hazard_emerald', accentColor: '', stationHeight: 1.20, hasOverheadShower: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Emergency Night Beacon',
      values: { colorway: 'safety_yellow', accentColor: '#00E5FF', stationHeight: 1.08, hasOverheadShower: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Emerald Pedestal Eyewash',
      values: { colorway: 'hazard_emerald', accentColor: '#3FB950', stationHeight: 1.00, hasOverheadShower: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'clinical_lab_workbench',
    'laboratory_fume_hood',
    'emergency_first_aid_cabinet',
    'biohazard_waste_bin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_yellow', 'clinical_steel', 'hazard_emerald'], 'safety_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stationHeight = clamp(options.stationHeight, 0.90, 1.20, 1.05);
  const hasOverheadShower = options.hasOverheadShower !== undefined ? Boolean(options.hasOverheadShower) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, stationHeight, hasOverheadShower, openAmount, nightMode, scale: S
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
    safety_yellow:  { primary: '#E8B923', trim: '#1F8A4C', steel: '#C4CFD9', iron: '#363E48', rubber: '#262B31', brass: '#D4A24C', glow: '#3FB950', valve: '#C93B4B' },
    clinical_steel: { primary: '#DCE4EC', trim: '#2F6FD6', steel: '#B8C4D0', iron: '#3A434E', rubber: '#282E35', brass: '#C99E4E', glow: '#00E5FF', valve: '#C93B4B' },
    hazard_emerald: { primary: '#258F56', trim: '#E8B923', steel: '#C2CDD8', iron: '#2F3740', rubber: '#24292E', brass: '#D4A24C', glow: '#FF9E2C', valve: '#D94848' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const bowlY = stationHeight * S;
  const colZ = -0.11 * S;
  const bowlZ = 0.13 * S;
  const rCol = 0.030 * S;
  const rFlange = 0.145 * S;
  const flangeH = 0.032 * S;
  const rBowl = 0.180 * S;
  const bowlH = 0.115 * S;
  const valveY = bowlY - 0.13 * S;
  const pedalY = 0.068 * S;
  const showerTopY = hasOverheadShower ? (bowlY + 1.06 * S) : (bowlY + 0.34 * S);
  const showerHeadZ = 0.24 * S;
  const rShower = 0.125 * S;
  const signY = hasOverheadShower ? (bowlY + 0.56 * S) : (bowlY + 0.24 * S);
  const rGauge = 0.044 * S;

  const L = strictLayout({
    S, bowlY, colZ, bowlZ, rCol, rFlange, flangeH, rBowl, bowlH,
    valveY, pedalY, showerTopY, showerHeadZ, rShower, signY, rGauge,
    hasOverheadShower
  });

  const smooth = roleProfile ? roleProfile.smoothness : 2.5;
  const matPrimary = makeMat('mat_eyewash_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.42, metalness: 0.08, clearcoat: 0.25, clearcoatRoughness: 0.30
  });
  const matTrim = makeMat('mat_eyewash_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.46, metalness: 0.06
  });
  const matSteel = makeMat('mat_eyewash_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_eyewash_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.80
  });
  const matBrass = makeMat('mat_eyewash_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_eyewash_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matValve = makeMat('mat_eyewash_valve', 'cloth_accent', {
    color: pal.valve, roughness: 0.48, metalness: 0.04
  });
  const matGlass = makeMat('mat_eyewash_glass', 'glass_clear', {
    color: '#A8E6FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_eyewash_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_eyewash_primary) matByName.mat_eyewash_primary.color.set(p.primary);
    if (matByName.mat_eyewash_trim) matByName.mat_eyewash_trim.color.set(p.trim);
    if (matByName.mat_eyewash_steel) matByName.mat_eyewash_steel.color.set(p.steel);
    if (matByName.mat_eyewash_iron) matByName.mat_eyewash_iron.color.set(p.iron);
    if (matByName.mat_eyewash_brass) matByName.mat_eyewash_brass.color.set(p.brass);
    if (matByName.mat_eyewash_valve) matByName.mat_eyewash_valve.color.set(p.valve);
    if (matByName.mat_eyewash_glow) {
      matByName.mat_eyewash_glow.color.set(gHex);
      setDayEmissive(matByName.mat_eyewash_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_eyewash_glow, gHex, 1.55);
    }
  });

  // 1. Floor Anchor Flange & Hex Bolts
  const flangeGeo = makeLatheProfile([
    [0, 0], [L.rFlange, 0], [L.rFlange, L.flangeH * 0.55],
    [L.rFlange * 0.88, L.flangeH], [L.rCol * 1.95, L.flangeH],
    [L.rCol * 1.70, L.flangeH + 0.045 * S], [L.rCol * 1.32, L.flangeH + 0.068 * S], [0, L.flangeH + 0.068 * S]
  ], 18);
  const floorFlange = markNamedPart(makeMesh('station_floor_flange', flangeGeo, matIron));
  floorFlange.position.set(0, 0, L.colZ);
  animGroup.add(floorFlange);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.022 * S, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const bolt = makeMesh(`station_anchor_bolt_${i + 1}`, boltGeo, matSteel);
    bolt.position.set(
      Math.cos(ang) * L.rFlange * 0.72,
      L.flangeH + 0.008 * S,
      L.colZ + Math.sin(ang) * L.rFlange * 0.72
    );
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 2. Main Vertical Riser Column & Hazard Collars
  const colGeo = makeLatheProfile([
    [0, 0], [L.rCol, 0], [L.rCol, L.showerTopY - 0.02 * S], [0, L.showerTopY - 0.02 * S]
  ], 14);
  const mainColumn = markNamedPart(makeMesh('station_main_column', colGeo, matPrimary));
  mainColumn.position.set(0, 0.015 * S, L.colZ);
  animGroup.add(mainColumn);
  colGeo.dispose();

  const bandGeo = makeLatheProfile([
    [0, 0], [L.rCol * 1.18, 0], [L.rCol * 1.18, 0.048 * S], [0, 0.048 * S]
  ], 14);
  for (const [bIdx, by] of [[1, 0.28 * S], [2, 0.56 * S], [3, L.valveY - 0.14 * S]]) {
    const band = makeMesh(`station_hazard_band_${bIdx}`, bandGeo, bIdx === 2 ? matTrim : matRubber);
    band.position.set(0, by, L.colZ);
    animGroup.add(band);
  }
  bandGeo.dispose();

  // 3. T-Junction Valve Hub & Horizontal Support Arm
  const teeHub = markNamedPart(makeMesh(
    'station_valve_hub',
    bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.115 * S, 0.115 * S, 0.018 * S, 2, smooth)),
    matIron
  ));
  teeHub.position.set(0, L.valveY, L.colZ);
  animGroup.add(teeHub);

  makeStrutBetween(
    'station_bowl_arm',
    [0, L.valveY, L.colZ],
    [0, L.valveY, L.bowlZ],
    0.026 * S,
    matSteel,
    { parent: animGroup, embed: 0.015 * S }
  );

  // 4. Sculpted Watertight Eyewash Basin + Inner Drain Strainer + P-Trap
  const bowlGeo = makeLatheProfile([
    [0, -0.022 * S],
    [0.052 * S, -0.022 * S],
    [0.088 * S, 0.008 * S],
    [L.rBowl * 0.88, L.bowlH * 0.42],
    [L.rBowl, L.bowlH * 0.86],
    [L.rBowl * 1.03, L.bowlH],
    [L.rBowl * 0.94, L.bowlH + 0.012 * S],
    [L.rBowl * 0.86, L.bowlH * 0.92],
    [L.rBowl * 0.74, L.bowlH * 0.34],
    [0.046 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 22);
  const bowlMesh = markNamedPart(makeMesh('eyewash_basin', bowlGeo, matPrimary));
  bowlMesh.position.set(0, L.bowlY - L.bowlH, L.bowlZ);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const bowlRim = makeMesh(
    'eyewash_basin_rim',
    new THREE.TorusGeometry(L.rBowl * 0.96, 0.014 * S, 8, 22),
    matSteel
  );
  bowlRim.rotation.x = Math.PI * 0.5;
  bowlRim.position.set(0, L.bowlY + 0.004 * S, L.bowlZ);
  animGroup.add(bowlRim);

  const drainStrainerGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.048 * S, 0.012 * S], [0.036 * S, 0.016 * S], [0, 0.016 * S]
  ], 14);
  const drainStrainer = markNamedPart(makeMesh('eyewash_drain_strainer', drainStrainerGeo, matBrass));
  drainStrainer.position.set(0, L.bowlY - L.bowlH + 0.012 * S, L.bowlZ);
  animGroup.add(drainStrainer);
  drainStrainerGeo.dispose();

  const drainNeck = makeMesh(
    'eyewash_drain_neck',
    makeLatheProfile([[0, 0], [0.034 * S, 0], [0.040 * S, 0.045 * S], [0.032 * S, 0.115 * S], [0, 0.115 * S]], 12),
    matSteel
  );
  drainNeck.position.set(0, L.valveY - 0.015 * S, L.bowlZ);
  animGroup.add(drainNeck);

  const pTrapGeo = makeTaperedTube([
    [0, L.valveY - 0.008 * S, L.bowlZ],
    [0, L.valveY - 0.115 * S, L.bowlZ],
    [0, L.valveY - 0.155 * S, L.bowlZ - 0.075 * S],
    [0, L.valveY - 0.115 * S, L.colZ + 0.025 * S],
    [0, L.valveY - 0.115 * S, L.colZ - 0.015 * S]
  ], 0.022 * S, 18, 10);
  const pTrap = markNamedPart(makeMesh('eyewash_p_trap', pTrapGeo, matSteel));
  animGroup.add(pTrap);
  pTrapGeo.dispose();

  // 5. Dual Aerator Spray Nozzles & Hinged Flip-Open Dust Caps
  const nozzleGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.024 * S, 0.022 * S], [0.028 * S, 0.042 * S], [0.022 * S, 0.048 * S], [0, 0.048 * S]
  ], 12);
  const capGeo = makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.031 * S, 0.016 * S], [0.024 * S, 0.024 * S], [0, 0.026 * S]
  ], 12);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const nx = sgn * 0.076 * S;
    const ny = L.bowlY - 0.045 * S;
    const nz = L.bowlZ - 0.012 * S;

    const pipeGeo = makeTaperedTube([
      [0, L.bowlY - L.bowlH + 0.018 * S, L.bowlZ - 0.035 * S],
      [sgn * 0.055 * S, L.bowlY - L.bowlH + 0.035 * S, L.bowlZ - 0.028 * S],
      [nx, ny - 0.012 * S, nz]
    ], 0.011 * S, 10, 8);
    const pipe = makeMesh(`eyewash_nozzle_pipe_${tag}`, pipeGeo, matSteel);
    animGroup.add(pipe);
    pipeGeo.dispose();

    const nozzle = markNamedPart(makeMesh(`eyewash_nozzle_${tag}`, nozzleGeo, matTrim));
    nozzle.position.set(nx, ny - 0.016 * S, nz);
    nozzle.rotation.set(0.18, 0, -sgn * 0.14);
    animGroup.add(nozzle);

    const capPivot = markNamedPart(mountPivotAtLocal(`cap_${tag}_pivot`, animGroup, [nx, ny + 0.030 * S, nz - 0.024 * S], {
      role: 'dust_cap_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-110, 0] },
      defaultOpenRatio: openAmount
    }));
    const capOff = makeOffsetGroup(capPivot, `cap_${tag}_open_offset`, { rot: [-openAmount * 1.65, 0, 0] });
    const capMesh = makeMesh(`eyewash_dust_cap_${tag}`, capGeo, matPrimary);
    capMesh.position.set(0, -0.004 * S, 0.024 * S);
    capOff.add(capMesh);
  }
  nozzleGeo.dispose();
  capGeo.dispose();

  // 6. Hinged Push-Paddle Actuator (`lever_pivot`) + PUSH Graphic Decal
  const valveBlockX = -0.155 * S;
  const valveBlock = markNamedPart(makeMesh(
    'eyewash_side_valve',
    bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.088 * S, 0.012 * S, 2, smooth)),
    matBrass
  ));
  valveBlock.position.set(valveBlockX, L.valveY + 0.025 * S, L.bowlZ - 0.045 * S);
  animGroup.add(valveBlock);

  makeStrutBetween(
    'eyewash_valve_feed',
    [0, L.valveY + 0.020 * S, L.bowlZ - 0.045 * S],
    [valveBlockX, L.valveY + 0.025 * S, L.bowlZ - 0.045 * S],
    0.016 * S,
    matSteel,
    { parent: animGroup, embed: 0.012 * S }
  );

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [valveBlockX - 0.042 * S, L.valveY + 0.028 * S, L.bowlZ - 0.045 * S], {
    role: 'push_paddle_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOff = makeOffsetGroup(leverPivot, 'lever_push_offset', { rot: [-openAmount * 0.52, 0, 0] });

  const paddleStem = makeMesh(
    'push_paddle_stem',
    bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.13 * S, 0.022 * S, 0.006 * S, 1, smooth)),
    matSteel
  );
  paddleStem.position.set(0, 0.060 * S, 0);
  const paddlePlate = markNamedPart(makeMesh(
    'push_paddle_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.145 * S, 0.022 * S, 0.014 * S, 2, smooth)),
    matPrimary
  ));
  paddlePlate.position.set(-0.008 * S, 0.175 * S, 0.006 * S);
  leverOff.add(paddleStem, paddlePlate);

  const matPushDecal = makeCanvasDecal('mat_eyewash_push_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1F8A4C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PUSH', w * 0.5, h * 0.34, w - 24);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.80);
    ctx2d.lineTo(w * 0.28, h * 0.56);
    ctx2d.lineTo(w * 0.42, h * 0.56);
    ctx2d.lineTo(w * 0.42, h * 0.46);
    ctx2d.lineTo(w * 0.58, h * 0.46);
    ctx2d.lineTo(w * 0.58, h * 0.56);
    ctx2d.lineTo(w * 0.72, h * 0.56);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 128, height: 128, roughness: 0.36, metalness: 0.04 });
  mountSurfaceDecal('push_paddle_decal', paddlePlate, matPushDecal, [0.095 * S, 0.122 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: leverOff
  });

  // 7. Hinged Foot Treadle (`pedal_pivot`) & Vertical Valve Linkage Rod
  const pedalBracket = makeMesh(
    'foot_pedal_bracket',
    bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.056 * S, 0.092 * S, 0.010 * S, 2, smooth)),
    matIron
  );
  pedalBracket.position.set(0, L.pedalY, L.colZ + 0.042 * S);
  animGroup.add(pedalBracket);

  const pedalPivot = markNamedPart(mountPivotAtLocal('pedal_pivot', animGroup, [0, L.pedalY, L.colZ + 0.072 * S], {
    role: 'foot_treadle_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 22] },
    defaultOpenRatio: openAmount
  }));
  const pedalOff = makeOffsetGroup(pedalPivot, 'pedal_step_offset', { rot: [openAmount * 0.32, 0, 0] });

  const pedalPlate = markNamedPart(makeMesh(
    'foot_treadle_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.022 * S, 0.175 * S, 0.010 * S, 2, smooth)),
    matPrimary
  ));
  pedalPlate.position.set(0, 0, 0.092 * S);
  const pedalPad = makeMesh(
    'foot_treadle_pad',
    makeRoundedBox(0.118 * S, 0.012 * S, 0.140 * S, 0.005 * S, 1, smooth),
    matRubber
  );
  pedalPad.position.set(0, 0.014 * S, 0.096 * S);
  pedalOff.add(pedalPlate, pedalPad);

  makeStrutBetween(
    'pedal_linkage_rod',
    [-0.088 * S, L.pedalY + 0.012 * S, L.colZ + 0.095 * S],
    [valveBlockX + 0.018 * S, L.valveY + 0.005 * S, L.bowlZ - 0.045 * S],
    0.008 * S,
    matSteel,
    { parent: animGroup, embed: 0.012 * S }
  );

  // 8. High-Visibility Safety Signboard & Crisp Canvas Graphic Decal
  const signClamp = makeMesh(
    'safety_sign_clamp',
    makeLatheProfile([[0, 0], [L.rCol * 1.45, 0], [L.rCol * 1.45, 0.068 * S], [0, 0.068 * S]], 12),
    matIron
  );
  signClamp.position.set(0, L.signY - 0.034 * S, L.colZ);
  animGroup.add(signClamp);

  const signBoard = markNamedPart(makeMesh(
    'safety_sign_board',
    bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.22 * S, 0.022 * S, 0.014 * S, 2, smooth)),
    matTrim
  ));
  signBoard.position.set(0.155 * S, L.signY, L.colZ + 0.032 * S);
  animGroup.add(signBoard);

  makeStrutBetween(
    'safety_sign_arm',
    [0, L.signY, L.colZ],
    [0.095 * S, L.signY, L.colZ + 0.028 * S],
    0.012 * S,
    matIron,
    { parent: animGroup, embed: 0.012 * S }
  );

  const matSignDecal = makeCanvasDecal('mat_eyewash_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#197A42';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(w * 0.14, h * 0.18, 44, 16);
    ctx2d.fillRect(w * 0.14 + 14, h * 0.18 - 14, 16, 44);
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.62, h * 0.30, 52, 26, 0, 0, Math.PI * 2);
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.62, h * 0.30, 14, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EYE WASH', w * 0.5, h * 0.65, w - 36);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('EMERGENCY STATION', w * 0.5, h * 0.82, w - 36);
  }, { width: 256, height: 192, roughness: 0.34, metalness: 0.04 });
  mountSurfaceDecal('safety_sign_decal', signBoard, matSignDecal, [0.275 * S, 0.195 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 9. Rear (-Z) Plumbing Details: Wall Bracket, Shutoff Valve, Pressure Gauge & Dial
  const wallBracket = markNamedPart(makeMesh(
    'rear_wall_bracket',
    bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.085 * S, 0.026 * S, 0.010 * S, 2, smooth)),
    matIron
  ));
  wallBracket.position.set(0, L.valveY + 0.18 * S, L.colZ - 0.068 * S);
  animGroup.add(wallBracket);
  makeStrutBetween(
    'rear_wall_brace',
    [0, L.valveY + 0.18 * S, L.colZ],
    [0, L.valveY + 0.18 * S, L.colZ - 0.065 * S],
    0.016 * S,
    matIron,
    { parent: animGroup, embed: 0.012 * S }
  );

  const rearInlet = makeMesh(
    'rear_supply_inlet',
    makeLatheProfile([[0, 0], [0.024 * S, 0], [0.028 * S, 0.020 * S], [0.022 * S, 0.075 * S], [0, 0.075 * S]], 12),
    matBrass
  );
  rearInlet.rotation.x = -Math.PI * 0.5;
  rearInlet.position.set(0, L.valveY, L.colZ - 0.040 * S);
  animGroup.add(rearInlet);

  const shutoffHandle = makeMesh(
    'rear_shutoff_handle',
    bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.018 * S, 0.022 * S, 0.006 * S, 1, smooth)),
    matValve
  );
  shutoffHandle.position.set(0.032 * S, L.valveY + 0.044 * S, L.colZ - 0.075 * S);
  animGroup.add(shutoffHandle);

  const gaugeBody = markNamedPart(makeMesh(
    'rear_pressure_gauge',
    makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.028 * S], [L.rGauge * 0.88, 0.032 * S], [0, 0.032 * S]], 16),
    matSteel
  ));
  gaugeBody.rotation.x = -Math.PI * 0.5;
  gaugeBody.position.set(-0.072 * S, L.valveY + 0.088 * S, L.colZ - 0.032 * S);
  animGroup.add(gaugeBody);

  makeStrutBetween(
    'rear_gauge_stem',
    [0, L.valveY + 0.025 * S, L.colZ - 0.022 * S],
    [-0.072 * S, L.valveY + 0.088 * S, L.colZ - 0.040 * S],
    0.009 * S,
    matBrass,
    { parent: animGroup, embed: 0.010 * S }
  );

  const matGaugeDecal = makeCanvasDecal('mat_eyewash_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#1F8A4C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.72, Math.PI * 0.9, Math.PI * 1.85);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.52, cy - r * 0.35);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2B323B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.22, metalness: 0.05 });
  mountSurfaceDecal('rear_gauge_dial', gaugeBody, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 10. Optional Overhead Drench Shower Tower, Hinged Pull-Rod & Emergency Beacon
  if (L.hasOverheadShower) {
    const showerArmGeo = makeTaperedTube([
      [0, L.showerTopY - 0.04 * S, L.colZ],
      [0, L.showerTopY + 0.06 * S, L.colZ + 0.02 * S],
      [0, L.showerTopY + 0.08 * S, L.showerHeadZ - 0.04 * S],
      [0, L.showerTopY + 0.02 * S, L.showerHeadZ]
    ], 0.024 * S, 16, 10);
    const showerArm = markNamedPart(makeMesh('overhead_shower_arm', showerArmGeo, matPrimary));
    animGroup.add(showerArm);
    showerArmGeo.dispose();

    const showerBellGeo = makeLatheProfile([
      [0, 0], [L.rShower * 0.92, 0], [L.rShower, 0.018 * S],
      [L.rShower * 0.78, 0.082 * S], [0.036 * S, 0.145 * S], [0, 0.145 * S]
    ], 20);
    const showerBell = markNamedPart(makeMesh('overhead_shower_head', showerBellGeo, matPrimary));
    showerBell.position.set(0, L.showerTopY - 0.125 * S, L.showerHeadZ);
    animGroup.add(showerBell);
    showerBellGeo.dispose();

    const showerNozzlePlate = makeMesh(
      'overhead_shower_plate',
      makeLatheProfile([[0, 0], [L.rShower * 0.84, 0], [L.rShower * 0.84, 0.012 * S], [0, 0.012 * S]], 16),
      matSteel
    );
    showerNozzlePlate.position.set(0, L.showerTopY - 0.130 * S, L.showerHeadZ);
    animGroup.add(showerNozzlePlate);

    const upperValve = makeMesh(
      'overhead_shower_valve',
      bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.072 * S, 0.082 * S, 0.012 * S, 2, smooth)),
      matBrass
    );
    upperValve.position.set(0, L.showerTopY + 0.065 * S, L.colZ + 0.11 * S);
    animGroup.add(upperValve);

    const pullRodPivot = markNamedPart(mountPivotAtLocal('pull_rod_pivot', animGroup, [-0.048 * S, L.showerTopY + 0.065 * S, L.colZ + 0.11 * S], {
      role: 'shower_pull_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [0, 35] },
      defaultOpenRatio: openAmount
    }));
    const pullOff = makeOffsetGroup(pullRodPivot, 'pull_rod_offset', { rot: [openAmount * 0.45, 0, 0] });

    const leverBar = makeMesh(
      'shower_lever_bar',
      bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.022 * S, 0.18 * S, 0.005 * S, 1, smooth)),
      matSteel
    );
    leverBar.position.set(-0.012 * S, 0, 0.075 * S);
    const pullRod = makeMesh(
      'shower_pull_rod',
      makeLatheProfile([[0, 0], [0.007 * S, 0], [0.007 * S, 0.56 * S], [0, 0.56 * S]], 8),
      matSteel
    );
    pullRod.position.set(-0.012 * S, -0.56 * S, 0.155 * S);
    const triHandleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0.075 * S], [0.068 * S, -0.045 * S], [-0.068 * S, -0.045 * S]],
      0.016 * S, 0.005 * S,
      { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1, holes: [[[0, 0.036 * S], [0.038 * S, -0.024 * S], [-0.038 * S, -0.024 * S]]] }
    ));
    const triHandle = markNamedPart(makeMesh('shower_pull_handle', triHandleGeo, matPrimary));
    triHandle.position.set(-0.012 * S, -0.625 * S, 0.155 * S);
    pullOff.add(leverBar, pullRod, triHandle);
    triHandleGeo.dispose();

    const beaconBase = makeMesh(
      'emergency_beacon_base',
      makeLatheProfile([[0, 0], [0.048 * S, 0], [0.050 * S, 0.026 * S], [0.042 * S, 0.038 * S], [0, 0.038 * S]], 14),
      matIron
    );
    beaconBase.position.set(0, L.showerTopY + 0.072 * S, L.colZ + 0.015 * S);
    const beaconCore = markNamedPart(makeMesh(
      'emergency_beacon_core',
      makeLatheProfile([[0, 0], [0.026 * S, 0], [0.024 * S, 0.046 * S], [0.014 * S, 0.060 * S], [0, 0.062 * S]], 12),
      matGlow,
      false
    ));
    beaconCore.position.set(0, L.showerTopY + 0.105 * S, L.colZ + 0.015 * S);
    const beaconDome = makeMesh(
      'emergency_beacon_dome',
      makeLatheProfile([[0, 0], [0.040 * S, 0], [0.040 * S, 0.052 * S], [0.030 * S, 0.076 * S], [0.012 * S, 0.088 * S], [0, 0.090 * S]], 14),
      matGlass,
      false
    );
    beaconDome.position.set(0, L.showerTopY + 0.105 * S, L.colZ + 0.015 * S);
    animGroup.add(beaconBase, beaconCore, beaconDome);
  } else {
    const topCap = makeMesh(
      'station_column_cap',
      makeLatheProfile([[0, 0], [L.rCol * 1.28, 0], [L.rCol * 1.28, 0.028 * S], [L.rCol * 0.95, 0.046 * S], [0, 0.048 * S]], 14),
      matIron
    );
    topCap.position.set(0, L.showerTopY - 0.025 * S, L.colZ);
    const miniCore = markNamedPart(makeMesh(
      'station_status_beacon',
      makeLatheProfile([[0, 0], [0.020 * S, 0], [0.018 * S, 0.032 * S], [0, 0.040 * S]], 12),
      matGlow,
      false
    ));
    miniCore.position.set(0, L.showerTopY + 0.018 * S, L.colZ);
    const miniDome = makeMesh(
      'station_status_dome',
      makeLatheProfile([[0, 0], [0.030 * S, 0], [0.030 * S, 0.036 * S], [0.016 * S, 0.054 * S], [0, 0.058 * S]], 12),
      matGlass,
      false
    );
    miniDome.position.set(0, L.showerTopY + 0.018 * S, L.colZ);
    animGroup.add(topCap, miniCore, miniDome);
  }

  // 11. Sockets & Analytical Colliders
  addSocket('basin_center', animGroup, [0, L.bowlY - 0.02 * S, L.bowlZ], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.showerTopY + (L.hasOverheadShower ? 0.195 * S : 0.076 * S), L.colZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('pipe_inlet', animGroup, [0, L.valveY, L.colZ - 0.115 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_eyewash_station',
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