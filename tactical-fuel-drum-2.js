// Asset: tactical_fuel_drum | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'tactical_fuel_drum',
  name: 'Tactical Fuel Drum',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'hazard_explosive', 'customizable_colorway'],
  sceneTags: ['tactical', 'military', 'fuel', 'drum', 'barrel', 'hazard', 'industrial', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed top filler neck cavity for fuel nozzle or hazard VFX core',
    top_stack: 'Top center of armored valve hatch for stacking small tactical props',
    slot_1: 'Rear manifold coupling port for fuel lines or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_red',
      options: ['hazard_red', 'olive_drab', 'arctic_fuel', 'desert_sand']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.78,
      max: 1.12,
      step: 0.04
    },
    hasRollCage: {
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
      label: 'Hazard Red Tactical Drum',
      values: { colorway: 'hazard_red', accentColor: '', drumHeight: 0.94, hasRollCage: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Olive Field Drum',
      values: { colorway: 'olive_drab', accentColor: '', drumHeight: 0.78, hasRollCage: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Desert Fuel Reserve',
      values: { colorway: 'desert_sand', accentColor: '', drumHeight: 1.12, hasRollCage: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arctic Night Fuel Beacon',
      values: { colorway: 'arctic_fuel', accentColor: '#00E5FF', drumHeight: 0.96, hasRollCage: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Uncaged Surplus Drum',
      values: { colorway: 'olive_drab', accentColor: '#FF9E2C', drumHeight: 1.04, hasRollCage: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tactical_ammo_crate',
    'portable_fuel_jerrycan',
    'hazard_blast_barricade',
    'field_generator_unit'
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

  const colorway = pick(options.colorway, ['hazard_red', 'olive_drab', 'arctic_fuel', 'desert_sand'], 'hazard_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumHeight = clamp(options.drumHeight, 0.78, 1.12, 0.94);
  const hasRollCage = options.hasRollCage !== undefined ? Boolean(options.hasRollCage) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, drumHeight, hasRollCage, openAmount, nightMode, scale: scaleVal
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
    hazard_red:  { body: '#B8342B', steel: '#363D47', rubber: '#262A30', brass: '#D4A24C', core: '#FF9E2C', stripe: '#F2B83B' },
    olive_drab:  { body: '#4C5C3D', steel: '#333A3E', rubber: '#232729', brass: '#C99B49', core: '#56E39F', stripe: '#E5B842' },
    arctic_fuel: { body: '#C8D4DF', steel: '#3E4A59', rubber: '#28303B', brass: '#C49A4A', core: '#00E5FF', stripe: '#FF6B35' },
    desert_sand: { body: '#C5A068', steel: '#443F3A', rubber: '#2C2824', brass: '#D6A44B', core: '#FF9E2C', stripe: '#3A352F' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_red;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const drumH = drumHeight * S;
  const rDrum = 0.295 * S;
  const deckY = drumH - 0.036 * S;
  const hoopLowY = drumH * 0.30;
  const hoopHighY = drumH * 0.70;
  const rCage = rDrum + 0.044 * S;
  const hatchW = 0.175 * S;
  const hatchH = 0.038 * S;
  const hatchD = 0.215 * S;
  const lidHingeY = deckY + 0.042 * S;
  const lidHingeZ = -rDrum * 0.24;
  const bungZ = lidHingeZ + hatchD * 0.52;
  const rBung = 0.056 * S;
  const rGauge = 0.046 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.8, 2.55);

  const L = strictLayout({
    S, drumH, rDrum, deckY, hoopLowY, hoopHighY, rCage,
    hatchW, hatchH, hatchD, lidHingeY, lidHingeZ, bungZ, rBung, rGauge, smooth
  });

  const matBody = makeMat('mat_drum_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.56,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_drum_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_drum_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_drum_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_drum_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
  });
  const matCore = makeMat('mat_drum_core', 'emissive_core', {
    color: coreHex, roughness: 0.14, metalness: 0.10,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.24,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_red;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_drum_body) matByName.mat_drum_body.color.set(p.body);
    if (matByName.mat_drum_steel) matByName.mat_drum_steel.color.set(p.steel);
    if (matByName.mat_drum_rubber) matByName.mat_drum_rubber.color.set(p.rubber);
    if (matByName.mat_drum_brass) matByName.mat_drum_brass.color.set(p.brass);
    if (matByName.mat_drum_core) {
      matByName.mat_drum_core.color.set(cHex);
      setDayEmissive(matByName.mat_drum_core, cHex, 0.24);
      setNightEmissive(matByName.mat_drum_core, cHex, 1.45);
    }
  });

  const drumProfile = [
    [0, 0],
    [L.rDrum * 0.90, 0],
    [L.rDrum * 0.96, 0.014 * S],
    [L.rDrum * 1.02, 0.032 * S],
    [L.rDrum * 0.99, 0.056 * S],
    [L.rDrum, L.hoopLowY - 0.032 * S],
    [L.rDrum + 0.018 * S, L.hoopLowY - 0.012 * S],
    [L.rDrum + 0.018 * S, L.hoopLowY + 0.012 * S],
    [L.rDrum, L.hoopLowY + 0.032 * S],
    [L.rDrum, L.hoopHighY - 0.032 * S],
    [L.rDrum + 0.018 * S, L.hoopHighY - 0.012 * S],
    [L.rDrum + 0.018 * S, L.hoopHighY + 0.012 * S],
    [L.rDrum, L.hoopHighY + 0.032 * S],
    [L.rDrum * 0.99, L.drumH - 0.052 * S],
    [L.rDrum * 1.03, L.drumH - 0.024 * S],
    [L.rDrum * 1.03, L.drumH - 0.006 * S],
    [L.rDrum * 0.95, L.drumH],
    [L.rDrum * 0.91, L.deckY],
    [0, L.deckY]
  ];
  const drumGeo = makeLatheProfile(drumProfile, lodSeg(28, 16), null, 38);
  const drumBody = markNamedPart(makeMesh('drum_body', drumGeo, matBody));
  animGroup.add(drumBody);
  drumGeo.dispose();

  const hoopGeo = new THREE.TorusGeometry(L.rDrum + 0.019 * S, 0.014 * S, lodSeg(8, 6), lodSeg(28, 16));
  for (const [hTag, hY] of [['lower', L.hoopLowY], ['upper', L.hoopHighY]]) {
    const hoop = markNamedPart(makeMesh(`drum_hoop_${hTag}`, hoopGeo, matSteel));
    hoop.rotation.x = Math.PI / 2;
    hoop.position.set(0, hY, 0);
    animGroup.add(hoop);
  }
  hoopGeo.dispose();

  const bumperGeo = new THREE.TorusGeometry(L.rDrum * 1.028, 0.017 * S, lodSeg(8, 6), lodSeg(28, 16));
  for (const [bTag, bY] of [['bot', 0.026 * S], ['top', L.drumH - 0.016 * S]]) {
    const bumper = markNamedPart(makeMesh(`drum_bumper_${bTag}`, bumperGeo, matRubber));
    bumper.rotation.x = Math.PI / 2;
    bumper.position.set(0, bY, 0);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 7, 5);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rx = Math.sin(ang) * (L.rDrum + 0.016 * S);
    const rz = Math.cos(ang) * (L.rDrum + 0.016 * S);
    const rivTop = makeMesh(`drum_rivet_top_${i + 1}`, rivetGeo, matBrass);
    rivTop.position.set(rx, L.drumH - 0.056 * S, rz);
    animGroup.add(rivTop);
  }
  rivetGeo.dispose();

  const bungCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rBung * 1.28, 0],
    [L.rBung * 1.28, 0.024 * S],
    [L.rBung * 1.08, 0.044 * S],
    [L.rBung * 0.86, 0.044 * S],
    [L.rBung * 0.82, 0.012 * S],
    [0, 0.012 * S]
  ], lodSeg(18, 12), null, 35);
  const bungCollar = markNamedPart(makeMesh('drum_bung_collar', bungCollarGeo, matBrass));
  bungCollar.position.set(0, L.deckY - 0.008 * S, L.bungZ);
  animGroup.add(bungCollar);
  bungCollarGeo.dispose();

  const fuelPoolGeo = new THREE.CylinderGeometry(L.rBung * 0.78, L.rBung * 0.78, 0.012 * S, lodSeg(14, 10));
  const fuelPool = markNamedPart(makeMesh('drum_fuel_core_pool', fuelPoolGeo, matCore, false));
  fuelPool.position.set(0, L.deckY + 0.012 * S, L.bungZ);
  animGroup.add(fuelPool);
  fuelPoolGeo.dispose();

  const ventGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.036 * S, 0.022 * S], [0.026 * S, 0.036 * S], [0, 0.036 * S]
  ], lodSeg(12, 8), null, 30);
  const ventBung = markNamedPart(makeMesh('drum_vent_bung', ventGeo, matBrass));
  ventBung.position.set(-L.rDrum * 0.46, L.deckY - 0.008 * S, -L.rDrum * 0.28);
  animGroup.add(ventBung);
  ventGeo.dispose();

  const ventHexGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.018 * S, 6);
  const ventHex = makeMesh('drum_vent_hex', ventHexGeo, matSteel);
  ventHex.position.set(-L.rDrum * 0.46, L.deckY + 0.032 * S, -L.rDrum * 0.28);
  animGroup.add(ventHex);
  ventHexGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.036 * S, 0.036 * S, 0.007 * S, 1, L.smooth));
  for (const [hSide, hx] of [['l', 0.052 * S], ['r', -0.052 * S]]) {
    const knuckle = makeMesh(`lid_hinge_${hSide}`, hingeKnuckleGeo, matSteel);
    knuckle.position.set(hx, L.deckY + 0.024 * S, L.lidHingeZ - 0.010 * S);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const hatchPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW, L.hatchH, L.hatchD, 0.011 * S, 2, L.smooth));
  const hatchPlate = markNamedPart(makeMesh('lid_hatch_plate', hatchPlateGeo, matSteel));
  hatchPlate.position.set(0, L.hatchH * 0.5, L.hatchD * 0.5);
  lidOffset.add(hatchPlate);
  hatchPlateGeo.dispose();

  const hatchRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW * 0.62, 0.018 * S, L.hatchD * 0.66, 0.006 * S, 1, L.smooth));
  const hatchRib = makeMesh('lid_hatch_rib', hatchRibGeo, matBody);
  hatchRib.position.set(0, L.hatchH + 0.006 * S, L.hatchD * 0.5);
  lidOffset.add(hatchRib);
  hatchRibGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032 * S, 0.022 * S], [0.032 * S, 0.022 * S], [0.024 * S, -0.036 * S], [-0.024 * S, -0.036 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const latchBar = markNamedPart(makeMesh('lid_latch_bar', latchGeo, matBrass));
  latchBar.position.set(0, 0.008 * S, L.hatchD + 0.006 * S);
  lidOffset.add(latchBar);
  latchGeo.dispose();

  const beaconGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);
  const beacon = markNamedPart(makeMesh('lid_status_beacon', beaconGeo, matCore, false));
  beacon.position.set(0, L.hatchH + 0.016 * S, L.hatchD * 0.82);
  lidOffset.add(beacon);
  beaconGeo.dispose();

  const sightX = L.rDrum + 0.006 * S;
  const sightY = L.drumH * 0.50;
  const sightH = L.drumH * 0.28;
  const sightHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, sightH + 0.056 * S, 0.068 * S, 0.008 * S, 1, L.smooth));
  const sightHousing = markNamedPart(makeMesh('sight_housing', sightHousingGeo, matSteel));
  sightHousing.position.set(sightX - 0.008 * S, sightY, 0);
  animGroup.add(sightHousing);
  sightHousingGeo.dispose();

  const sightGlassGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, sightH, lodSeg(12, 8));
  const sightGlass = markNamedPart(makeMesh('sight_glass', sightGlassGeo, matGlass, false));
  sightGlass.position.set(sightX + 0.016 * S, sightY, 0);
  animGroup.add(sightGlass);
  sightGlassGeo.dispose();

  const sightCoreGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, sightH * 0.72, lodSeg(10, 8));
  const sightCore = markNamedPart(makeMesh('sight_liquid_core', sightCoreGeo, matCore, false));
  sightCore.position.set(sightX + 0.016 * S, sightY - sightH * 0.10, 0);
  animGroup.add(sightCore);
  sightCoreGeo.dispose();

  const nutGeo = new THREE.CylinderGeometry(0.023 * S, 0.023 * S, 0.022 * S, 6);
  for (const [nTag, ny] of [['top', sightY + sightH * 0.5], ['bot', sightY - sightH * 0.5]]) {
    const nut = makeMesh(`sight_nut_${nTag}`, nutGeo, matBrass);
    nut.position.set(sightX + 0.016 * S, ny, 0);
    animGroup.add(nut);
  }
  nutGeo.dispose();

  for (const [gTag, gz] of [['f', 0.028 * S], ['b', -0.028 * S]]) {
    makeStrutBetween(
      `sight_guard_${gTag}`,
      [sightX + 0.026 * S, sightY - sightH * 0.5, gz],
      [sightX + 0.026 * S, sightY + sightH * 0.5, gz],
      0.0055 * S, matSteel, { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
    );
  }

  const rearZ = -L.rDrum - 0.004 * S;
  const rearBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.135 * S, 0.056 * S, 0.010 * S, 1, L.smooth));
  const rearBlock = markNamedPart(makeMesh('rear_manifold_block', rearBlockGeo, matSteel));
  rearBlock.position.set(0, L.drumH * 0.50, rearZ - 0.008 * S);
  animGroup.add(rearBlock);
  rearBlockGeo.dispose();

  const gaugeGeo = new THREE.CylinderGeometry(L.rGauge, L.rGauge, 0.030 * S, lodSeg(16, 12));
  const gaugeMesh = markNamedPart(makeMesh('rear_gauge_body', gaugeGeo, matBrass));
  gaugeMesh.rotation.x = Math.PI / 2;
  gaugeMesh.position.set(0.024 * S, L.drumH * 0.52, rearZ - 0.042 * S);
  animGroup.add(gaugeMesh);
  gaugeGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_drum_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#F5F2E8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#262A30';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D93829';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, -Math.PI * 0.15, Math.PI * 0.35);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#1E2228';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.55, cy - r * 0.32);
    ctx2d.stroke();
    ctx2d.fillStyle = '#1E2228';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, cy + r * 0.48, w * 0.65);
  }, { size: 256, clipCircle: true, roughness: 0.26, metalness: 0.08 });
  mountSurfaceDecal('rear_gauge_decal', gaugeMesh, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '-z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
  });

  makeStrutBetween(
    'rear_valve_stem',
    [-0.036 * S, L.drumH * 0.48, rearZ - 0.026 * S],
    [-0.036 * S, L.drumH * 0.48, rearZ - 0.068 * S],
    0.009 * S, matBrass, { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
  );
  const valveWheelGeo = new THREE.TorusGeometry(0.032 * S, 0.007 * S, 6, 12);
  const valveWheel = markNamedPart(makeMesh('rear_valve_wheel', valveWheelGeo, matBody));
  valveWheel.position.set(-0.036 * S, L.drumH * 0.48, rearZ - 0.068 * S);
  animGroup.add(valveWheel);
  valveWheelGeo.dispose();

  const wirePts = [
    [0.055 * S, L.drumH * 0.44, rearZ - 0.014 * S],
    [0.082 * S, L.drumH * 0.35, rearZ - 0.032 * S],
    [0.068 * S, L.drumH * 0.24, rearZ - 0.022 * S],
    [0.036 * S, L.drumH * 0.16, rearZ + 0.004 * S]
  ];
  const wireGeo = makeTaperedTube(wirePts, 0.0065 * S, lodSeg(14, 8), 6, { profile: 'round' });
  const groundWire = makeMesh('rear_ground_wire', wireGeo, matRubber);
  animGroup.add(groundWire);
  wireGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_drum_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D2126';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    const stripeW = 28;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + stripeW, 0);
      ctx2d.lineTo(x + stripeW - 22, 26);
      ctx2d.lineTo(x - 22, 26);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 26);
      ctx2d.lineTo(x + stripeW, h - 26);
      ctx2d.lineTo(x + stripeW - 22, h);
      ctx2d.lineTo(x - 22, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#D93829';
    ctx2d.beginPath();
    ctx2d.moveTo(96, 48);
    ctx2d.lineTo(156, 128);
    ctx2d.lineTo(96, 208);
    ctx2d.lineTo(36, 128);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('JP-8 FUEL', 182, 118, w - 210);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('FLAMMABLE · UN1202', 182, 168, w - 210);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('CAP 200L · TAC-SPEC', 182, 206, w - 210);
  }, { width: 512, height: 256, roughness: 0.46, metalness: 0.08 });

  mountSurfaceDecal('drum_hazard_decal', drumBody, matHazardDecal, [L.rDrum * 1.18, L.drumH * 0.24], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (hasRollCage) {
    const cageRingGeo = new THREE.TorusGeometry(L.rCage, 0.015 * S, lodSeg(8, 6), lodSeg(24, 16));
    const cageBotY = 0.055 * S;
    const cageTopY = L.drumH + 0.022 * S;
    for (const [cTag, cy] of [['bot', cageBotY], ['top', cageTopY]]) {
      const cRing = markNamedPart(makeMesh(`cage_ring_${cTag}`, cageRingGeo, matSteel));
      cRing.rotation.x = Math.PI / 2;
      cRing.position.set(0, cy, 0);
      animGroup.add(cRing);
    }
    cageRingGeo.dispose();

    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.036 * S, 0.007 * S, 1, L.smooth));
    const postAngles = [
      ['fl', Math.PI * 0.25],
      ['fr', -Math.PI * 0.25],
      ['bl', Math.PI * 0.75],
      ['br', -Math.PI * 0.75]
    ];
    for (const [pTag, pAng] of postAngles) {
      const px = Math.sin(pAng) * L.rCage;
      const pz = Math.cos(pAng) * L.rCage;
      makeStrutBetween(
        `cage_post_${pTag}`,
        [px, cageBotY, pz],
        [px, cageTopY, pz],
        0.014 * S, matSteel, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );
      const bx = Math.sin(pAng) * (L.rDrum + 0.014 * S);
      const bz = Math.cos(pAng) * (L.rDrum + 0.014 * S);
      makeStrutBetween(
        `cage_brace_bot_${pTag}`,
        [bx, cageBotY, bz],
        [px, cageBotY, pz],
        0.011 * S, matSteel, { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
      );
      makeStrutBetween(
        `cage_brace_top_${pTag}`,
        [bx, L.drumH - 0.022 * S, bz],
        [px, cageTopY, pz],
        0.011 * S, matSteel, { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
      );
      const gus = makeMesh(`cage_gusset_${pTag}`, gussetGeo, matRubber);
      gus.position.set(px, L.drumH * 0.50, pz);
      gus.rotation.y = pAng;
      animGroup.add(gus);
    }
    gussetGeo.dispose();

    for (const [hSide, sgn] of [['l', 1], ['r', -1]]) {
      const hx = sgn * L.rCage * 0.86;
      const handlePts = [
        [hx, cageTopY - 0.006 * S, -0.095 * S],
        [hx, cageTopY + 0.048 * S, -0.068 * S],
        [hx, cageTopY + 0.048 * S, 0.068 * S],
        [hx, cageTopY - 0.006 * S, 0.095 * S]
      ];
      const handleGeo = makeTaperedTube(handlePts, 0.011 * S, lodSeg(14, 8), 8, { profile: 'round' });
      const handle = markNamedPart(makeMesh(`cage_handle_${hSide}`, handleGeo, matRubber));
      animGroup.add(handle);
      handleGeo.dispose();
    }
  }

  addSocket('interior_socket', animGroup, [0, L.deckY + 0.018 * S, L.bungZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.hatchH + 0.016 * S, L.hatchD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.drumH * 0.50, rearZ - 0.048 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_tactical_fuel_drum',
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