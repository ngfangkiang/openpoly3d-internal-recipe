// Asset: breakaway_fire_hydrant | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Industrial breakaway street fire hydrant with shear-flange hinge, brass nozzles, chains & optional guard bollards.
export const meta = {
  id: 'breakaway_fire_hydrant',
  name: 'Breakaway Fire Hydrant',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_breakaway', 'pipe_outlet', 'customizable_colorway'],
  sceneTags: ['city', 'street', 'hydrant', 'breakaway', 'destructible', 'hazard', 'industrial', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Exposed pressurized standpipe core inside shear flange for water geyser VFX',
    top_stack: 'Top crown of bonnet for small props or warning beacons',
    slot_1: 'Front pumper hose outlet port for fire hose or spray VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'municipal_red',
      options: ['municipal_red', 'highvis_yellow', 'industrial_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hydrantHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.78,
      max: 1.08,
      step: 0.05
    },
    hasGuardBollards: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFlowFlag: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    breakawayAmount: {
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
      label: 'Municipal Red Hero',
      values: { colorway: 'municipal_red', accentColor: '', hydrantHeight: 0.92, hasGuardBollards: true, hasFlowFlag: true, breakawayAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Bare Curb',
      values: { colorway: 'municipal_red', accentColor: '', hydrantHeight: 0.78, hasGuardBollards: false, hasFlowFlag: false, breakawayAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall High-Vis Guarded',
      values: { colorway: 'highvis_yellow', accentColor: '', hydrantHeight: 1.08, hasGuardBollards: true, hasFlowFlag: true, breakawayAmount: 0.2, nightMode: false }
    },
    night_or_state: {
      label: 'Night Sheared Geyser',
      values: { colorway: 'municipal_red', accentColor: '#00E5FF', hydrantHeight: 0.92, hasGuardBollards: true, hasFlowFlag: false, breakawayAmount: 0.7, nightMode: true }
    },
    alt_silhouette: {
      label: 'Teal Flagged Impact',
      values: { colorway: 'industrial_teal', accentColor: '#FF9E2C', hydrantHeight: 0.86, hasGuardBollards: false, hasFlowFlag: true, breakawayAmount: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'breakaway_parking_meter',
    'striped_traffic_bollard',
    'street_utility_junction_box',
    'curbside_fire_hose_reel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['municipal_red', 'highvis_yellow', 'industrial_teal'], 'municipal_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hydrantHeight = clamp(options.hydrantHeight, 0.78, 1.08, 0.92);
  const hasGuardBollards = options.hasGuardBollards !== undefined ? Boolean(options.hasGuardBollards) : true;
  const hasFlowFlag = options.hasFlowFlag !== undefined ? Boolean(options.hasFlowFlag) : true;
  const breakawayAmount = clamp(options.breakawayAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, hydrantHeight, hasGuardBollards, hasFlowFlag, breakawayAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    municipal_red:   { body: '#C93B4B', bonnet: '#E6B84C', iron: '#3A414A', brass: '#D4A24C', stone: '#7A828E', rubber: '#2B3038', glow: '#00E5FF', bollard: '#E6B84C' },
    highvis_yellow:  { body: '#E0A82E', bonnet: '#383F4B', iron: '#2E343D', brass: '#B8C4D0', stone: '#767E8A', rubber: '#262B33', glow: '#FF9E2C', bollard: '#C93B4B' },
    industrial_teal: { body: '#2C7A7B', bonnet: '#E06D3B', iron: '#363D47', brass: '#D4A24C', stone: '#7D8590', rubber: '#292E36', glow: '#00E5FF', bollard: '#E06D3B' }
  };
  const pal = PALETTES[colorway] || PALETTES.municipal_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = hydrantHeight / 0.92;
  const plinthH = 0.055 * S;
  const rPlinth = 0.235 * S;
  const flangeY = 0.215 * S;
  const rStandpipe = 0.132 * S;
  const rFlange = 0.172 * S;
  const upperH = hydrantHeight - flangeY;
  const rBarrel = 0.138 * S;
  const rBonnet = 0.162 * S;
  const nozzleLocalY = upperH * 0.56;
  const rPumper = 0.068 * S;
  const pumperLen = 0.095 * S;
  const rSideNozzle = 0.048 * S;
  const sideNozzleLen = 0.088 * S;
  const rBollard = 0.046 * S;
  const bollardH = 0.62 * S;
  const bollardX = rPlinth + 0.115 * S;
  const bollardZ = 0.125 * S;

  const L = strictLayout({
    S, hydrantHeight, plinthH, rPlinth, flangeY, rStandpipe, rFlange,
    upperH, rBarrel, rBonnet, nozzleLocalY, rPumper, pumperLen,
    rSideNozzle, sideNozzleLen, rBollard, bollardH, bollardX, bollardZ,
    hasGuardBollards, hasFlowFlag, breakawayAmount
  });

  const matStone = makeMat('mat_hydrant_plinth', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_hydrant_rubber', 'cloth_accent', {
    color: pal.rubber, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matBody = makeMat('mat_hydrant_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.14, microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matBonnet = makeMat('mat_hydrant_bonnet', 'secondary_trim', {
    color: pal.bonnet, roughness: 0.42, metalness: 0.12, weathering: 'subtle'
  });
  const matBollard = makeMat('mat_hydrant_bollard', 'secondary_trim', {
    color: pal.bollard, roughness: 0.46, metalness: 0.10, weathering: 'subtle'
  });
  const matIron = makeMat('mat_hydrant_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_hydrant_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlow = makeMat('mat_hydrant_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.municipal_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hydrant_body) matByName.mat_hydrant_body.color.set(p.body);
    if (matByName.mat_hydrant_bonnet) matByName.mat_hydrant_bonnet.color.set(p.bonnet);
    if (matByName.mat_hydrant_bollard) matByName.mat_hydrant_bollard.color.set(p.bollard);
    if (matByName.mat_hydrant_iron) matByName.mat_hydrant_iron.color.set(p.iron);
    if (matByName.mat_hydrant_brass) matByName.mat_hydrant_brass.color.set(p.brass);
    if (matByName.mat_hydrant_plinth) matByName.mat_hydrant_plinth.color.set(p.stone);
    if (matByName.mat_hydrant_rubber) matByName.mat_hydrant_rubber.color.set(p.rubber);
    if (matByName.mat_hydrant_glow) {
      matByName.mat_hydrant_glow.color.set(gHex);
      setDayEmissive(matByName.mat_hydrant_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_hydrant_glow, gHex, 1.35);
    }
  });

  const segLathe = lodSeg(18, 12);

  // --- Lower Ground Assembly (Fixed Base + Shear Flange + Exposed Standpipe Core) ---
  const plinthPts = [];
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    plinthPts.push([Math.cos(ang) * L.rPlinth, Math.sin(ang) * L.rPlinth]);
  }
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plinthPts, L.plinthH, 0.012 * S, {
    axis: 'y', cornerRadius: 0.020 * S, bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('hydrant_base_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const lowerStandpipeGeo = makeLatheProfile([
    [0, 0],
    [L.rFlange * 1.04, 0],
    [L.rFlange * 1.04, 0.024 * S],
    [L.rStandpipe * 1.08, 0.042 * S],
    [L.rStandpipe, L.flangeY - L.plinthH - 0.036 * S],
    [L.rFlange, L.flangeY - L.plinthH - 0.024 * S],
    [L.rFlange, L.flangeY - L.plinthH],
    [0, L.flangeY - L.plinthH]
  ], segLathe);
  const lowerStandpipe = markNamedPart(makeMesh('hydrant_lower_standpipe', lowerStandpipeGeo, matIron));
  lowerStandpipe.position.set(0, L.plinthH - 0.008 * S, 0);
  animGroup.add(lowerStandpipe);
  lowerStandpipeGeo.dispose();

  const gasketGeo = makeLatheProfile([
    [0, 0],
    [L.rFlange * 0.95, 0],
    [L.rFlange * 0.95, 0.014 * S],
    [0, 0.014 * S]
  ], segLathe);
  const gasketMesh = markNamedPart(makeMesh('hydrant_shear_gasket', gasketGeo, matRubber));
  gasketMesh.position.set(0, L.flangeY - 0.010 * S, 0);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const valveCoreGeo = makeLatheProfile([
    [0, 0],
    [L.rStandpipe * 0.58, 0],
    [L.rStandpipe * 0.58, 0.020 * S],
    [L.rStandpipe * 0.42, 0.028 * S],
    [L.rStandpipe * 0.42, 0.036 * S],
    [0, 0.036 * S]
  ], lodSeg(14, 10));
  const valveCore = markNamedPart(makeMesh('hydrant_water_core', valveCoreGeo, matGlow, false));
  valveCore.position.set(0, L.flangeY - 0.004 * S, 0);
  animGroup.add(valveCore);
  valveCoreGeo.dispose();

  const innerStemGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.026 * S, 0.055 * S],
    [0.034 * S, 0.062 * S],
    [0.034 * S, 0.076 * S],
    [0.018 * S, 0.082 * S],
    [0, 0.082 * S]
  ], 10);
  const innerStem = markNamedPart(makeMesh('hydrant_valve_stem', innerStemGeo, matBrass));
  innerStem.position.set(0, L.flangeY - 0.008 * S, 0);
  animGroup.add(innerStem);
  innerStemGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.026 * S, 6));
  const boltRingR = L.rFlange * 0.84;
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const bolt = makeMesh(`hydrant_shear_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(ang) * boltRingR, L.flangeY - 0.014 * S, Math.sin(ang) * boltRingR);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // --- Upper Breakaway Barrel Assembly (Hinged at Rear Shear-Flange Edge) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.flangeY, -L.rFlange], {
    role: 'breakaway_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: breakawayAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-breakawayAmount * 1.08, 0, 0] });

  const barrelTopY = L.upperH * 0.76;
  const upperBarrelGeo = makeLatheProfile([
    [0, 0],
    [L.rFlange * 0.99, 0],
    [L.rFlange * 0.99, 0.026 * S],
    [L.rBarrel * 1.05, 0.048 * S],
    [L.rBarrel * 0.92, barrelTopY * 0.25],
    [L.rBarrel * 0.95, barrelTopY * 0.55],
    [L.rBarrel * 1.06, barrelTopY * 0.84],
    [L.rBarrel * 1.15, barrelTopY * 0.92],
    [L.rBarrel * 1.15, barrelTopY],
    [0, barrelTopY]
  ], segLathe);
  const upperBarrel = markNamedPart(makeMesh('hydrant_upper_barrel', upperBarrelGeo, matBody));
  upperBarrel.position.set(0, 0, L.rFlange);
  lidOffset.add(upperBarrel);
  upperBarrelGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, barrelTopY * 0.44, 0.032 * S, 0.008 * S, 1, 2.4));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rib = makeMesh(`hydrant_barrel_rib_${i + 1}`, ribGeo, matBody);
    rib.position.set(
      Math.cos(ang) * (L.rBarrel * 0.93),
      barrelTopY * 0.34,
      L.rFlange + Math.sin(ang) * (L.rBarrel * 0.93)
    );
    rib.rotation.y = -ang + Math.PI * 0.5;
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  // Reflective safety collar band (localized night emissive <= 8% surface area)
  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rBarrel * 1.11, 0],
    [L.rBarrel * 1.11, 0.032 * S],
    [0, 0.032 * S]
  ], segLathe);
  const collarMesh = markNamedPart(makeMesh('hydrant_reflective_band', collarGeo, matGlow, false));
  collarMesh.position.set(0, barrelTopY * 0.82, L.rFlange);
  lidOffset.add(collarMesh);
  collarGeo.dispose();

  // Domed Bonnet Crown + Rivets
  const bonnetH = L.upperH - barrelTopY;
  const bonnetGeo = makeLatheProfile([
    [0, 0],
    [L.rBonnet * 1.04, 0],
    [L.rBonnet * 1.04, bonnetH * 0.22],
    [L.rBonnet * 0.96, bonnetH * 0.32],
    [L.rBonnet * 0.86, bonnetH * 0.62],
    [L.rBonnet * 0.60, bonnetH * 0.86],
    [L.rBonnet * 0.36, bonnetH * 0.98],
    [0, bonnetH]
  ], segLathe);
  const bonnetMesh = markNamedPart(makeMesh('hydrant_bonnet_dome', bonnetGeo, matBonnet));
  bonnetMesh.position.set(0, barrelTopY - 0.008 * S, L.rFlange);
  lidOffset.add(bonnetMesh);
  bonnetGeo.dispose();

  const domeRivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const rv = makeMesh(`hydrant_bonnet_rivet_${i + 1}`, domeRivetGeo, matIron);
    rv.position.set(
      Math.cos(ang) * (L.rBonnet * 0.92),
      barrelTopY + bonnetH * 0.16,
      L.rFlange + Math.sin(ang) * (L.rBonnet * 0.92)
    );
    lidOffset.add(rv);
  }
  domeRivetGeo.dispose();

  // Top Pentagon Operating Nut (Rotary Valve Pivot)
  const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', lidOffset, [0, L.upperH - 0.006 * S, L.rFlange], {
    role: 'valve_nut',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const nutPts = [];
  for (let i = 0; i < 5; i++) {
    const ang = (i / 5) * Math.PI * 2;
    nutPts.push([Math.cos(ang) * 0.042 * S, Math.sin(ang) * 0.042 * S]);
  }
  const nutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(nutPts, 0.052 * S, 0.007 * S, {
    axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const nutMesh = markNamedPart(makeMesh('hydrant_operating_nut', nutGeo, matBrass));
  nutMesh.position.set(0, 0.026 * S, 0);
  valvePivot.add(nutMesh);
  nutGeo.dispose();

  // Front Pumper Nozzle (+Z) + Brass Cap + Retaining Chain
  const pumperGeo = makeLatheProfile([
    [0, 0],
    [L.rPumper * 1.18, 0],
    [L.rPumper * 1.14, L.pumperLen * 0.35],
    [L.rPumper * 1.02, L.pumperLen * 0.45],
    [L.rPumper * 1.02, L.pumperLen * 0.85],
    [L.rPumper * 0.90, L.pumperLen],
    [0, L.pumperLen]
  ], lodSeg(16, 12));
  const pumperNozzle = markNamedPart(makeMesh('hydrant_pumper_nozzle', pumperGeo, matBrass));
  pumperNozzle.rotation.x = Math.PI * 0.5;
  pumperNozzle.position.set(0, L.nozzleLocalY, L.rFlange + L.rBarrel * 0.82);
  lidOffset.add(pumperNozzle);
  pumperGeo.dispose();

  const pumperCapGeo = makeLatheProfile([
    [0, 0],
    [L.rPumper * 1.14, 0],
    [L.rPumper * 1.14, 0.032 * S],
    [L.rPumper * 0.96, 0.046 * S],
    [0, 0.048 * S]
  ], 8);
  const pumperCap = markNamedPart(makeMesh('hydrant_pumper_cap', pumperCapGeo, matBonnet));
  pumperCap.rotation.x = Math.PI * 0.5;
  pumperCap.position.set(0, L.nozzleLocalY, L.rFlange + L.rBarrel * 0.82 + L.pumperLen * 0.68);
  lidOffset.add(pumperCap);
  pumperCapGeo.dispose();

  const pumperLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.032 * S, 0.030 * S, 0.006 * S, 1, 2.4));
  const pumperLug = makeMesh('hydrant_pumper_lug', pumperLugGeo, matBrass);
  pumperLug.position.set(0, L.nozzleLocalY, L.rFlange + L.rBarrel * 0.82 + L.pumperLen + 0.018 * S);
  lidOffset.add(pumperLug);
  pumperLugGeo.dispose();

  const frontChainGeo = makeTaperedTube([
    [0.055 * S, barrelTopY * 0.84, L.rFlange + L.rBarrel * 1.05],
    [0.072 * S, L.nozzleLocalY + 0.035 * S, L.rFlange + L.rBarrel * 1.18],
    [0.052 * S, L.nozzleLocalY - 0.048 * S, L.rFlange + L.rBarrel * 1.24],
    [0.012 * S, L.nozzleLocalY - 0.010 * S, L.rFlange + L.rBarrel * 0.82 + L.pumperLen + 0.012 * S]
  ], 0.0075 * S, 14, 6);
  const frontChain = makeMesh('hydrant_pumper_chain', frontChainGeo, matBrass);
  lidOffset.add(frontChain);
  frontChainGeo.dispose();

  // Twin Side Hose Nozzles (±X) + Caps + Retaining Chains
  const sideNozzleGeo = makeLatheProfile([
    [0, 0],
    [L.rSideNozzle * 1.16, 0],
    [L.rSideNozzle * 1.04, L.sideNozzleLen * 0.45],
    [L.rSideNozzle * 1.04, L.sideNozzleLen * 0.86],
    [L.rSideNozzle * 0.88, L.sideNozzleLen],
    [0, L.sideNozzleLen]
  ], lodSeg(14, 10));
  const sideCapGeo = makeLatheProfile([
    [0, 0],
    [L.rSideNozzle * 1.15, 0],
    [L.rSideNozzle * 1.15, 0.026 * S],
    [L.rSideNozzle * 0.92, 0.038 * S],
    [0, 0.040 * S]
  ], 8);
  const sideLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.024 * S, 0.024 * S, 0.005 * S, 1, 2.4));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const nozzle = markNamedPart(makeMesh(`hydrant_nozzle_${tag}`, sideNozzleGeo, matBrass));
    nozzle.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    nozzle.position.set(sx * (L.rBarrel * 0.82), L.nozzleLocalY + 0.018 * S, L.rFlange);
    lidOffset.add(nozzle);

    const cap = markNamedPart(makeMesh(`hydrant_cap_${tag}`, sideCapGeo, matBonnet));
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (L.rBarrel * 0.82 + L.sideNozzleLen * 0.65), L.nozzleLocalY + 0.018 * S, L.rFlange);
    lidOffset.add(cap);

    const lug = makeMesh(`hydrant_cap_lug_${tag}`, sideLugGeo, matBrass);
    lug.position.set(sx * (L.rBarrel * 0.82 + L.sideNozzleLen + 0.012 * S), L.nozzleLocalY + 0.018 * S, L.rFlange);
    lidOffset.add(lug);

    const chainGeo = makeTaperedTube([
      [sx * (L.rBarrel * 1.04), barrelTopY * 0.85, L.rFlange + 0.032 * S],
      [sx * (L.rBarrel * 1.24), L.nozzleLocalY + 0.055 * S, L.rFlange + 0.052 * S],
      [sx * (L.rBarrel * 1.32), L.nozzleLocalY - 0.032 * S, L.rFlange + 0.038 * S],
      [sx * (L.rBarrel * 0.82 + L.sideNozzleLen + 0.008 * S), L.nozzleLocalY + 0.012 * S, L.rFlange + 0.004 * S]
    ], 0.0068 * S, 14, 6);
    const chain = makeMesh(`hydrant_chain_${tag}`, chainGeo, matBrass);
    lidOffset.add(chain);
    chainGeo.dispose();
  }
  sideNozzleGeo.dispose(); sideCapGeo.dispose(); sideLugGeo.dispose();

  // Rear Cast-Iron Spec Plate & Decal (Back-3/4 Detail)
  const rearBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, 0.095 * S, 0.032 * S, 0.008 * S, 1, 2.5));
  const rearBoss = markNamedPart(makeMesh('hydrant_rear_plate', rearBossGeo, matIron));
  rearBoss.position.set(0, L.nozzleLocalY, L.rFlange - L.rBarrel * 0.94);
  lidOffset.add(rearBoss);
  rearBossGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_hydrant_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PSI 150', w * 0.5, h * 0.36, w - 44);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('SHEAR FLANGE', w * 0.5, h * 0.68, w - 44);
  }, { width: 256, height: 160, roughness: 0.38, metalness: 0.20 });

  mountSurfaceDecal('hydrant_rear_spec_decal', rearBoss, matRearDecal, [0.105 * S, 0.072 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Optional Hero-Asymmetry Snow/Flow Locator Flag (Structure Knob #1)
  if (L.hasFlowFlag) {
    const flagBaseX = -L.rBonnet * 0.68;
    const flagBaseY = barrelTopY + bonnetH * 0.24;
    const flagBaseZ = L.rFlange - L.rBonnet * 0.52;

    const springGeo = makeLatheProfile([
      [0, 0],
      [0.018 * S, 0],
      [0.018 * S, 0.048 * S],
      [0.012 * S, 0.056 * S],
      [0, 0.056 * S]
    ], 10);
    const springBase = markNamedPart(makeMesh('hydrant_flag_spring', springGeo, matBrass));
    springBase.position.set(flagBaseX, flagBaseY, flagBaseZ);
    lidOffset.add(springBase);
    springGeo.dispose();

    const mastTopY = flagBaseY + 0.44 * S;
    makeStrutBetween(
      'hydrant_flag_mast',
      [flagBaseX, flagBaseY + 0.04 * S, flagBaseZ],
      [flagBaseX - 0.025 * S, mastTopY, flagBaseZ - 0.018 * S],
      [0.007 * S, 0.0055 * S],
      matIron,
      { embed: 0.012 * S, radialSeg: 8, parent: lidOffset }
    );

    const pennantGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, 0.048 * S],
      [0.145 * S, 0.022 * S],
      [0.125 * S, 0],
      [0.145 * S, -0.022 * S],
      [0, -0.048 * S]
    ], 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
    const pennant = markNamedPart(makeMesh('hydrant_locator_flag', pennantGeo, matBonnet));
    pennant.position.set(flagBaseX - 0.022 * S, mastTopY - 0.055 * S, flagBaseZ - 0.018 * S);
    pennant.rotation.y = 0.22;
    lidOffset.add(pennant);
    pennantGeo.dispose();

    const flagStripGeo = makeRoundedBox(0.036 * S, 0.056 * S, 0.014 * S, 0.003 * S, 1, 2.2);
    const flagStrip = makeMesh('hydrant_flag_reflector', flagStripGeo, matGlow, false);
    flagStrip.position.set(flagBaseX + 0.032 * S, mastTopY - 0.055 * S, flagBaseZ - 0.030 * S);
    flagStrip.rotation.y = 0.22;
    lidOffset.add(flagStrip);
    flagStripGeo.dispose();
  }

  // Optional Twin Corner Guard Bollards (Structure Knob #2)
  const bollardNodes = [];
  if (L.hasGuardBollards) {
    const bolFootGeo = makeLatheProfile([
      [0, 0],
      [L.rBollard * 1.65, 0],
      [L.rBollard * 1.65, 0.026 * S],
      [L.rBollard * 1.25, 0.038 * S],
      [0, 0.038 * S]
    ], 12);
    const bolPostGeo = makeLatheProfile([
      [0, 0],
      [L.rBollard, 0],
      [L.rBollard, L.bollardH - L.rBollard * 0.85],
      [L.rBollard * 0.85, L.bollardH - L.rBollard * 0.35],
      [L.rBollard * 0.45, L.bollardH - L.rBollard * 0.08],
      [0, L.bollardH]
    ], 14);
    const bolBandGeo = makeLatheProfile([
      [0, 0],
      [L.rBollard * 1.07, 0],
      [L.rBollard * 1.07, 0.052 * S],
      [0, 0.052 * S]
    ], 14);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const bx = sx * L.bollardX;
      const bz = L.bollardZ;

      const foot = makeMesh(`hydrant_bollard_foot_${tag}`, bolFootGeo, matIron);
      foot.position.set(bx, 0, bz);
      animGroup.add(foot);

      const post = markNamedPart(makeMesh(`hydrant_bollard_${tag}`, bolPostGeo, matBollard));
      post.position.set(bx, 0.020 * S, bz);
      animGroup.add(post);
      bollardNodes.push(post);

      const band = makeMesh(`hydrant_bollard_band_${tag}`, bolBandGeo, matGlow, false);
      band.position.set(bx, L.bollardH * 0.72, bz);
      animGroup.add(band);
    }
    bolFootGeo.dispose(); bolPostGeo.dispose(); bolBandGeo.dispose();
  }

  // --- Standard Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, L.flangeY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact', 'pipe_port']
  });
  addSocket('top_stack', lidOffset, [0, L.upperH + 0.055 * S, L.rFlange], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', lidOffset, [0, L.nozzleLocalY, L.rFlange + L.rBarrel * 0.82 + L.pumperLen + 0.03 * S], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_muzzle']
  });

  addAutoCollider([plinthMesh, lowerStandpipe], {
    name: 'col_hydrant_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([upperBarrel, bonnetMesh], {
    name: 'col_hydrant_barrel',
    type: 'capsule',
    parentNode: lidOffset,
    layer: 'prop'
  });
  if (bollardNodes.length === 2) {
    addAutoCollider(bollardNodes[0], { name: 'col_bollard_r', type: 'capsule', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(bollardNodes[1], { name: 'col_bollard_l', type: 'capsule', parentNode: animGroup, layer: 'prop' });
  }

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