// Asset: concert_kettle_drum | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Parabolic orchestral timpani with 6 T-handle tension lugs, tripod caster stand,
// hinged foot tuning pedal (lever_pivot), pitch gauge decal, and optional felt mallet rack.

export const meta = {
  id: 'concert_kettle_drum',
  name: 'Concert Kettle Drum',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'musical_instrument', 'articulated_pedal', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'orchestra', 'timpani', 'kettle_drum', 'percussion', 'instrument'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the tensioned drumhead surface for mallets, damper pads, or impact VFX',
    slot_1: 'Side mallet rack cradle for resting percussion mallets or small stage accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hammered_copper',
      options: ['hammered_copper', 'royal_brass', 'ebony_stage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bowlDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.74,
      min: 0.58,
      max: 0.88,
      step: 0.05
    },
    hasMalletRack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pedalAmount: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Symphony Copper Timpani',
      values: { colorway: 'hammered_copper', accentColor: '', bowlDiameter: 0.74, hasMalletRack: true, pedalAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Piccolo Stage Timpani',
      values: { colorway: 'ebony_stage', accentColor: '', bowlDiameter: 0.58, hasMalletRack: false, pedalAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Bass Concert Timpani',
      values: { colorway: 'royal_brass', accentColor: '', bowlDiameter: 0.88, hasMalletRack: true, pedalAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Orchestra Pit Night',
      values: { colorway: 'ebony_stage', accentColor: '#FF9E2C', bowlDiameter: 0.78, hasMalletRack: true, pedalAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Brass Kettle',
      values: { colorway: 'royal_brass', accentColor: '#00E5FF', bowlDiameter: 0.68, hasMalletRack: false, pedalAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'orchestra_conductor_stand',
    'concert_snare_drum_stand',
    'grand_concert_harp',
    'stage_percussion_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeLatheProfile, makeStrutBetween, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hammered_copper', 'royal_brass', 'ebony_stage'], 'hammered_copper');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bowlDiameter = clamp(options.bowlDiameter, 0.58, 0.88, 0.74);
  const hasMalletRack = options.hasMalletRack !== undefined ? Boolean(options.hasMalletRack) : true;
  const pedalAmount = clamp(options.pedalAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, bowlDiameter, hasMalletRack, pedalAmount, nightMode, scale: S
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
    hammered_copper: { bowl: '#C46B3B', iron: '#353C46', brass: '#D9A74A', head: '#F4EBDC', wood: '#9E6D40', felt: '#FFF6E5', leather: '#5A3A22', glow: '#FF9E2C' },
    royal_brass:     { bowl: '#D4A24C', iron: '#2C323B', brass: '#E8BE62', head: '#F7F0E2', wood: '#7D4F2B', felt: '#F5EFE6', leather: '#6E3F24', glow: '#FFD166' },
    ebony_stage:     { bowl: '#2E343E', iron: '#1F242B', brass: '#C4CFD9', head: '#EFECE6', wood: '#B88958', felt: '#E64855', leather: '#3D3532', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.hammered_copper;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rBowl = bowlDiameter * 0.5 * S;
  const rHoop = rBowl + 0.026 * S;
  const rSusp = rBowl * 0.87;
  const rHub = 0.115 * S;
  const rWheel = 0.036 * S;
  const bowlBotY = 0.23 * S;
  const suspY = 0.44 * S;
  const bowlTopY = 0.785 * S;
  const headY = 0.808 * S;
  const hubTopY = 0.255 * S;
  const legSpreadR = rBowl * 0.94 + 0.05 * S;
  const pedalPivotY = 0.125 * S;
  const pedalPivotZ = rHub + 0.055 * S;
  const rackX = -(rSusp + 0.068 * S);
  const rackY = suspY + 0.05 * S;

  const L = strictLayout({
    S,
    rBowl,
    rHoop,
    rSusp,
    rHub,
    rWheel,
    bowlBotY,
    suspY,
    bowlTopY,
    headY,
    hubTopY,
    legSpreadR,
    pedalPivotY,
    pedalPivotZ,
    rackX,
    rackY
  });

  const matBowl = makeMat('mat_kettle_bowl', 'primary_surface', {
    color: pal.bowl,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matIron = makeMat('mat_kettle_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_kettle_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matHead = makeMat('mat_kettle_head', 'secondary_trim', {
    color: pal.head,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'leather'
  });
  const matRubber = makeMat('mat_kettle_rubber', 'secondary_trim', {
    color: '#262A30',
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matWood = makeMat('mat_mallet_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02
  });
  const matFelt = makeMat('mat_mallet_felt', 'cloth_accent', {
    color: pal.felt,
    roughness: 0.90,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_rack_leather', 'secondary_trim', {
    color: pal.leather,
    roughness: 0.76,
    metalness: 0.02,
    microKind: 'leather'
  });
  const matGlow = makeMat('mat_stage_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hammered_copper;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_kettle_bowl) matByName.mat_kettle_bowl.color.set(p.bowl);
    if (matByName.mat_kettle_iron) matByName.mat_kettle_iron.color.set(p.iron);
    if (matByName.mat_kettle_brass) matByName.mat_kettle_brass.color.set(p.brass);
    if (matByName.mat_kettle_head) matByName.mat_kettle_head.color.set(p.head);
    if (matByName.mat_mallet_wood) matByName.mat_mallet_wood.color.set(p.wood);
    if (matByName.mat_mallet_felt) matByName.mat_mallet_felt.color.set(p.felt);
    if (matByName.mat_rack_leather) matByName.mat_rack_leather.color.set(p.leather);
    if (matByName.mat_stage_glow) {
      matByName.mat_stage_glow.color.set(gHex);
      setDayEmissive(matByName.mat_stage_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_stage_glow, gHex, 1.45);
    }
  });

  // 1. Parabolic Copper/Brass Kettle Bowl (watertight closed lathe)
  const bowlPts = [
    [0, L.bowlBotY],
    [L.rBowl * 0.24, L.bowlBotY + 0.008 * S],
    [L.rBowl * 0.50, L.bowlBotY + 0.055 * S],
    [L.rBowl * 0.72, L.bowlBotY + 0.145 * S],
    [L.rBowl * 0.88, L.bowlBotY + 0.265 * S],
    [L.rBowl * 0.96, L.bowlBotY + 0.395 * S],
    [L.rBowl * 1.00, L.bowlTopY - 0.035 * S],
    [L.rBowl + 0.012 * S, L.bowlTopY],
    [L.rBowl - 0.008 * S, L.bowlTopY + 0.012 * S],
    [0, L.bowlTopY + 0.004 * S]
  ];
  const bowlGeo = makeLatheProfile(bowlPts, 28);
  const bowlMesh = markNamedPart(makeMesh('kettle_bowl', bowlGeo, matBowl));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  // 2. Tensioned Drumhead & Playing-Zone Decal
  const headGeo = makeLatheProfile([
    [0, L.bowlTopY + 0.002 * S],
    [L.rBowl + 0.004 * S, L.bowlTopY + 0.002 * S],
    [L.rBowl + 0.004 * S, L.headY - 0.005 * S],
    [L.rBowl - 0.008 * S, L.headY],
    [0, L.headY]
  ], 28);
  const headMesh = markNamedPart(makeMesh('kettle_drumhead', headGeo, matHead));
  animGroup.add(headMesh);
  headGeo.dispose();

  const matHeadDecal = makeCanvasDecal('mat_kettle_head_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(130, 102, 72, 0.42)';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = 'rgba(130, 102, 72, 0.22)';
    ctx2d.lineWidth = 2;
    ctx2d.setLineDash([8, 6]);
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.28, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.setLineDash([]);
    ctx2d.fillStyle = 'rgba(110, 82, 54, 0.55)';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CONCERT TIMPANI', cx, h * 0.80, w * 0.54);
  }, { size: 256, clipCircle: true, roughness: 0.78, metalness: 0.02 });
  mountSurfaceDecal('kettle_head_zone_decal', headMesh, matHeadDecal, [L.rBowl * 1.66, L.rBowl * 1.66], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Outer Counterhoop & Lower Suspension Ring
  const hoopGeo = new THREE.TorusGeometry(L.rHoop, 0.017 * S, 10, 32);
  const hoopMesh = markNamedPart(makeMesh('kettle_counterhoop', hoopGeo, matIron));
  hoopMesh.rotation.x = Math.PI * 0.5;
  hoopMesh.position.set(0, L.bowlTopY + 0.008 * S, 0);
  animGroup.add(hoopMesh);
  hoopGeo.dispose();

  const trimBandGeo = new THREE.TorusGeometry(L.rBowl + 0.014 * S, 0.0075 * S, 8, 32);
  const trimBand = makeMesh('kettle_rim_brass_band', trimBandGeo, matBrass);
  trimBand.rotation.x = Math.PI * 0.5;
  trimBand.position.set(0, L.bowlTopY - 0.018 * S, 0);
  animGroup.add(trimBand);
  trimBandGeo.dispose();

  const suspGeo = new THREE.TorusGeometry(L.rSusp, 0.019 * S, 10, 28);
  const suspMesh = markNamedPart(makeMesh('kettle_suspension_ring', suspGeo, matIron));
  suspMesh.rotation.x = Math.PI * 0.5;
  suspMesh.position.set(0, L.suspY, 0);
  animGroup.add(suspMesh);
  suspGeo.dispose();

  // 4. Cast-Iron Spider Base Hub & 3 Splayed Caster Legs
  const hubGeo = makeLatheProfile([
    [0, 0.075 * S],
    [L.rHub * 1.05, 0.082 * S],
    [L.rHub * 1.12, 0.135 * S],
    [L.rHub * 0.92, 0.195 * S],
    [L.rHub * 0.72, L.hubTopY],
    [0, L.hubTopY]
  ], 18);
  const hubMesh = markNamedPart(makeMesh('stand_base_hub', hubGeo, matIron));
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, L.hubTopY - 0.025 * S],
    [L.rHub * 0.80, L.hubTopY - 0.025 * S],
    [L.rHub * 0.82, L.hubTopY + 0.010 * S],
    [0, L.hubTopY + 0.010 * S]
  ], 16);
  const hubCollar = makeMesh('stand_hub_collar', collarGeo, matBrass);
  animGroup.add(hubCollar);
  collarGeo.dispose();

  const wheelGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rWheel, -0.014 * S],
    [L.rWheel, 0.014 * S],
    [0, 0.014 * S]
  ], 14);
  const wheelHubGeo = new THREE.CylinderGeometry(L.rWheel * 0.45, L.rWheel * 0.45, 0.032 * S, 10);
  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.054 * S, 0.008 * S, 1, 2.6));

  const legAnglesDeg = [62, 180, 298];
  for (const [idx, deg] of legAnglesDeg.entries()) {
    const rad = (deg * Math.PI) / 180;
    const dx = Math.sin(rad);
    const dz = Math.cos(rad);
    const kneeX = dx * (L.legSpreadR * 0.72);
    const kneeZ = dz * (L.legSpreadR * 0.72);
    const footX = dx * L.legSpreadR;
    const footZ = dz * L.legSpreadR;
    const ringX = dx * L.rSusp;
    const ringZ = dz * L.rSusp;

    makeStrutBetween(
      `stand_leg_${idx}`,
      [dx * (L.rHub * 0.72), 0.135 * S, dz * (L.rHub * 0.72)],
      [footX, L.rWheel * 2.0 + 0.014 * S, footZ],
      [0.024 * S, 0.018 * S],
      matIron,
      { parent: animGroup, embed: 0.018 * S, radialSeg: 10 }
    );

    makeStrutBetween(
      `stand_strut_${idx}`,
      [kneeX, 0.115 * S, kneeZ],
      [ringX, L.suspY, ringZ],
      [0.017 * S, 0.015 * S],
      matIron,
      { parent: animGroup, embed: 0.016 * S, radialSeg: 10 }
    );

    const fork = markNamedPart(makeMesh(`stand_caster_fork_${idx}`, forkGeo, matIron));
    fork.position.set(footX, L.rWheel * 1.45, footZ);
    fork.rotation.y = rad;
    animGroup.add(fork);

    const wheel = makeMesh(`stand_caster_wheel_${idx}`, wheelGeo, matRubber);
    wheel.position.set(footX, L.rWheel, footZ);
    wheel.rotation.set(0, rad, Math.PI * 0.5);
    animGroup.add(wheel);

    const wHub = makeMesh(`stand_caster_hub_${idx}`, wheelHubGeo, matBrass);
    wHub.position.set(footX, L.rWheel, footZ);
    wHub.rotation.set(0, rad, Math.PI * 0.5);
    animGroup.add(wHub);
  }
  wheelGeo.dispose();
  wheelHubGeo.dispose();
  forkGeo.dispose();

  // 5. Six Vertical Tension Struts & T-Handle Tuning Lugs
  const upperLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.044 * S, 0.008 * S, 1, 2.5));
  const lowerBrkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.042 * S, 0.042 * S, 0.008 * S, 1, 2.5));
  const tBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  const tStemGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.046 * S, 8);

  const lugAnglesDeg = [30, 90, 150, 210, 270, 330];
  for (const [idx, deg] of lugAnglesDeg.entries()) {
    const rad = (deg * Math.PI) / 180;
    const dx = Math.sin(rad);
    const dz = Math.cos(rad);
    const rRodTop = L.rHoop + 0.014 * S;
    const rRodBot = L.rSusp + 0.012 * S;

    makeStrutBetween(
      `tension_rod_${idx}`,
      [dx * rRodBot, L.suspY, dz * rRodBot],
      [dx * rRodTop, L.bowlTopY + 0.012 * S, dz * rRodTop],
      0.0085 * S,
      matBrass,
      { parent: animGroup, embed: 0.014 * S, radialSeg: 8 }
    );

    const lowerBrk = makeMesh(`lug_lower_${idx}`, lowerBrkGeo, matIron);
    lowerBrk.position.set(dx * (L.rSusp + 0.004 * S), L.suspY, dz * (L.rSusp + 0.004 * S));
    lowerBrk.rotation.y = rad;
    animGroup.add(lowerBrk);

    const upperLug = markNamedPart(makeMesh(`lug_upper_${idx}`, upperLugGeo, matIron));
    upperLug.position.set(dx * (L.rHoop + 0.006 * S), L.bowlTopY - 0.006 * S, dz * (L.rHoop + 0.006 * S));
    upperLug.rotation.y = rad;
    animGroup.add(upperLug);

    const stem = makeMesh(`t_handle_stem_${idx}`, tStemGeo, matBrass);
    stem.position.set(dx * rRodTop, L.bowlTopY + 0.032 * S, dz * rRodTop);
    animGroup.add(stem);

    const tBar = makeMesh(`t_handle_bar_${idx}`, tBarGeo, matBrass);
    tBar.position.set(dx * rRodTop, L.bowlTopY + 0.056 * S, dz * rRodTop);
    tBar.rotation.y = rad + (rand() - 0.5) * 0.28;
    animGroup.add(tBar);
  }
  upperLugGeo.dispose();
  lowerBrkGeo.dispose();
  tBarGeo.dispose();
  tStemGeo.dispose();

  // 6. Articulated Foot Tuning Pedal (lever_pivot -> lever_offset)
  const pedalBracket = makeMesh(
    'pedal_mount_bracket',
    bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.11 * S, 0.010 * S, 1, 2.6)),
    matIron
  );
  pedalBracket.position.set(0, L.pedalPivotY, L.rHub + 0.025 * S);
  animGroup.add(pedalBracket);

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.pedalPivotY, L.pedalPivotZ], {
    role: 'pedal_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 26] },
    defaultOpenRatio: pedalAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [pedalAmount * 0.36, 0, 0] });

  const pedalArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.026 * S, 0.25 * S, 0.008 * S, 2, 2.5));
  const pedalArm = markNamedPart(makeMesh('tuning_pedal_plate', pedalArmGeo, matIron));
  pedalArm.position.set(0, -0.014 * S, 0.105 * S);
  leverOffset.add(pedalArm);
  pedalArmGeo.dispose();

  const treadGeo = makeRoundedBox(0.078 * S, 0.012 * S, 0.21 * S, 0.004 * S, 1, 2.6);
  const pedalTread = makeMesh('tuning_pedal_tread', treadGeo, matRubber);
  pedalTread.position.set(0, 0.004 * S, 0.112 * S);
  leverOffset.add(pedalTread);
  treadGeo.dispose();

  const toeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.018 * S, 0.036 * S, 0.006 * S, 1, 2.5));
  const pedalToeCap = makeMesh('tuning_pedal_toecap', toeCapGeo, matBrass);
  pedalToeCap.position.set(0, -0.004 * S, 0.218 * S);
  leverOffset.add(pedalToeCap);
  toeCapGeo.dispose();

  makeStrutBetween(
    'pedal_linkage_rod',
    [0, -0.008 * S, 0.02 * S],
    [0, 0.095 * S, -0.042 * S],
    0.010 * S,
    matBrass,
    { parent: leverOffset, embed: 0.012 * S, radialSeg: 8 }
  );

  // 7. Pitch Tuning Gauge (Hero Asymmetric Accent on Front-Left +X/+Z)
  const gAng = (48 * Math.PI) / 180;
  const gMountX = Math.sin(gAng) * (L.rHoop + 0.01 * S);
  const gMountZ = Math.cos(gAng) * (L.rHoop + 0.01 * S);
  const gFaceX = Math.sin(gAng) * (L.rHoop + 0.095 * S);
  const gFaceZ = Math.cos(gAng) * (L.rHoop + 0.095 * S);
  const gY = L.bowlTopY - 0.045 * S;

  makeStrutBetween(
    'pitch_gauge_arm',
    [gMountX, L.bowlTopY - 0.01 * S, gMountZ],
    [gFaceX, gY, gFaceZ],
    0.011 * S,
    matBrass,
    { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
  );

  const gaugeBody = markNamedPart(makeMesh(
    'pitch_gauge_housing',
    bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.088 * S, 0.032 * S, 0.010 * S, 2, 2.5)),
    matIron
  ));
  gaugeBody.position.set(gFaceX, gY, gFaceZ);
  gaugeBody.rotation.set(-0.32, gAng, 0);
  animGroup.add(gaugeBody);

  const matGaugeDecal = makeCanvasDecal('mat_pitch_gauge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D9A74A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    const notes = ['F', 'G', 'A', 'B', 'C', 'D'];
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    for (let i = 0; i < notes.length; i++) {
      const nx = 34 + i * ((w - 68) / (notes.length - 1));
      ctx2d.fillText(notes[i], nx, h * 0.48, 30);
      ctx2d.fillStyle = '#D9A74A';
      ctx2d.fillRect(nx - 2, h * 0.58, 4, 20);
      ctx2d.fillStyle = '#FFF6E5';
    }
    const needleX = 34 + pedalAmount * (w - 68);
    ctx2d.fillStyle = '#FF5544';
    ctx2d.fillRect(needleX - 3, h * 0.52, 6, 38);
  }, {
    width: 256,
    height: 160,
    roughness: 0.24,
    metalness: 0.12,
    transparent: false,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });
  mountSurfaceDecal('pitch_gauge_face', gaugeBody, matGaugeDecal, [0.092 * S, 0.062 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const gaugeLed = makeMesh(
    'pitch_gauge_led_bar',
    makeRoundedBox(0.086 * S, 0.010 * S, 0.014 * S, 0.004 * S, 1, 2.5),
    matGlow,
    false
  );
  gaugeLed.position.set(gFaceX, gY + 0.044 * S, gFaceZ);
  gaugeLed.rotation.set(-0.32, gAng, 0);
  animGroup.add(gaugeLed);

  // 8. Rear (-Z) Orchestral Maker Plaque & Fine-Tuner Knob (Back 3/4 Polish)
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.068 * S, 0.018 * S, 0.006 * S, 1, 2.6));
  const rearPlaque = markNamedPart(makeMesh('kettle_rear_plaque', plaqueGeo, matBrass));
  rearPlaque.position.set(0, L.suspY + 0.145 * S, -(L.rBowl * 0.94));
  rearPlaque.rotation.set(-0.22, Math.PI, 0);
  animGroup.add(rearPlaque);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_kettle_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F7E7C4';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SYMPHONY NO. 29', w * 0.5, h * 0.48, w - 28);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('MASTER COPPER', w * 0.5, h * 0.76, w - 28);
  }, { width: 256, height: 112, roughness: 0.30, metalness: 0.22 });
  mountSurfaceDecal('kettle_rear_plaque_decal', rearPlaque, matPlaqueDecal, [0.132 * S, 0.052 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearTunerGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.014 * S, 0.028 * S],
    [0.026 * S, 0.032 * S],
    [0.024 * S, 0.054 * S],
    [0, 0.056 * S]
  ], 12);
  const rearTuner = makeMesh('kettle_rear_fine_tuner', rearTunerGeo, matBrass);
  rearTuner.position.set(0, L.suspY, -L.rSusp);
  rearTuner.rotation.x = -Math.PI * 0.5;
  animGroup.add(rearTuner);
  rearTunerGeo.dispose();

  // 9. Optional Side Mallet Rack & Pair of Sculpted Felt Timpani Mallets
  if (hasMalletRack) {
    makeStrutBetween(
      'mallet_rack_clamp_f',
      [-L.rSusp + 0.01 * S, L.suspY, 0.045 * S],
      [L.rackX + 0.015 * S, L.rackY - 0.04 * S, 0.045 * S],
      0.010 * S,
      matBrass,
      { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
    );
    makeStrutBetween(
      'mallet_rack_clamp_b',
      [-L.rSusp + 0.01 * S, L.suspY, -0.045 * S],
      [L.rackX + 0.015 * S, L.rackY - 0.04 * S, -0.045 * S],
      0.010 * S,
      matBrass,
      { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
    );

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.145 * S, 0.125 * S, 0.014 * S, 2, 2.4));
    const cradleMesh = markNamedPart(makeMesh('mallet_rack_cradle', cradleGeo, matLeather));
    cradleMesh.position.set(L.rackX, L.rackY, 0);
    animGroup.add(cradleMesh);
    cradleGeo.dispose();

    const cradleBandGeo = makeRoundedBox(0.074 * S, 0.018 * S, 0.131 * S, 0.005 * S, 1, 2.5);
    for (const [bIdx, by] of [[0, -0.042 * S], [1, 0.042 * S]]) {
      const band = makeMesh(`mallet_rack_band_${bIdx}`, cradleBandGeo, matBrass);
      band.position.set(L.rackX, L.rackY + by, 0);
      animGroup.add(band);
    }
    cradleBandGeo.dispose();

    const shaftGeo = makeLatheProfile([
      [0, 0],
      [0.0065 * S, 0.004 * S],
      [0.0055 * S, 0.34 * S],
      [0, 0.345 * S]
    ], 10);
    const feltGeo = makeSmoothBlob(0.026 * S, { wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.5, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.0, seed: 19 });
    const ferruleGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, 0.022 * S, 8);

    for (const [mIdx, mz] of [[0, -0.028 * S], [1, 0.028 * S]]) {
      const tiltX = (mIdx === 0 ? -0.06 : 0.07) + (rand() - 0.5) * 0.03;
      const tiltZ = 0.08 + (rand() - 0.5) * 0.03;
      const mBaseY = L.rackY - 0.045 * S;

      const malletGrp = new THREE.Group();
      malletGrp.name = `timpani_mallet_${mIdx}`;
      malletGrp.position.set(L.rackX, mBaseY, mz);
      malletGrp.rotation.set(tiltX, 0, tiltZ);

      const shaft = markNamedPart(makeMesh(`mallet_shaft_${mIdx}`, shaftGeo, matWood));
      const head = markNamedPart(makeMesh(`mallet_felt_head_${mIdx}`, feltGeo, matFelt));
      head.position.set(0, 0.345 * S, 0);
      const fer = makeMesh(`mallet_ferrule_${mIdx}`, ferruleGeo, matBrass);
      fer.position.set(0, 0.012 * S, 0);

      malletGrp.add(shaft, head, fer);
      animGroup.add(malletGrp);
    }
    shaftGeo.dispose();
    feltGeo.dispose();
    ferruleGeo.dispose();
  }

  // 10. Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.headY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.rackX, L.rackY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_kettle_drum_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_kettle_pedal',
    type: 'box',
    parentNode: leverOffset,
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