// Asset: stasis_tube_vertical | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Vertical sci-fi cryo-stasis containment tube with hinged glass hatch, telemetry console, and optional rear coolant conduits.
// Rig: hinge_mechanism (door_l_pivot, lever_pivot, core_pivot) | Align: bottom-only

export const meta = {
  id: 'stasis_tube_vertical',
  name: 'Vertical Stasis Tube',
  pack: 'gameplay_trigger',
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
  affordances: ['placeable_floor', 'openable_container', 'status_indicator', 'customizable_colorway'],
  sceneTags: ['scifi', 'lab', 'stasis', 'cryo', 'tube', 'pod', 'trigger', 'containment'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of vertical stasis chamber for suspended specimens, relics, or status VFX',
    top_stack: 'Top crown manifold center for overhead conduits, beacons, or small props',
    slot_1: 'Front-right telemetry console tray for diagnostic tablets or keycards'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'hazard_amber', 'obsidian_bio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tubeHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.35,
      min: 1.95,
      max: 2.85,
      step: 0.05
    },
    hasCryoConduits: {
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
      label: 'Clinical Stasis Pod',
      values: { colorway: 'clinical_white', accentColor: '', tubeHeight: 2.35, hasCryoConduits: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Hazard Unit',
      values: { colorway: 'hazard_amber', accentColor: '', tubeHeight: 1.95, hasCryoConduits: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Bio-Containment',
      values: { colorway: 'obsidian_bio', accentColor: '#00E5FF', tubeHeight: 2.85, hasCryoConduits: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Cryo Cycle',
      values: { colorway: 'obsidian_bio', accentColor: '#00E5FF', tubeHeight: 2.40, hasCryoConduits: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Field Chamber',
      values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', tubeHeight: 2.55, hasCryoConduits: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cryo_control_console',
    'bio_specimen_canister',
    'lab_hazard_beacon',
    'coolant_pipe_manifold'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'hazard_amber', 'obsidian_bio'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tubeHeight = clamp(options.tubeHeight, 1.95, 2.85, 2.35);
  const hasCryoConduits = options.hasCryoConduits !== undefined ? Boolean(options.hasCryoConduits) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tubeHeight, hasCryoConduits, openAmount, nightMode, scale: scaleVal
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
    clinical_white: { hull: '#DCE4EC', frame: '#3A434F', metal: '#B8C4D0', accent: '#2F6FD6', glass: '#8FD3F4', glow: '#00E5FF' },
    hazard_amber:   { hull: '#D99B2B', frame: '#343940', metal: '#A6B2BE', accent: '#C93B4B', glass: '#A8E0F0', glow: '#FF9E2C' },
    obsidian_bio:   { hull: '#38414E', frame: '#242A33', metal: '#98A8B8', accent: '#3B8C5A', glass: '#7CE4D8', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = tubeHeight * S;
  const baseH = 0.36 * S;
  const capH = 0.30 * S;
  const chamberH = Math.max(1.05 * S, totalH - baseH - capH);
  const chamberBotY = baseH;
  const chamberTopY = baseH + chamberH;
  const chamberMidY = baseH + chamberH * 0.5;
  const rBase = 0.54 * S;
  const rGlass = 0.38 * S;
  const rCap = 0.49 * S;
  const doorHalfArc = 0.72;
  const rDoorHinge = rGlass + 0.032 * S;
  const hingeX = -Math.sin(doorHalfArc) * rDoorHinge;
  const hingeZ = Math.cos(doorHalfArc) * rDoorHinge;
  const rTank = 0.115 * S;
  const tankH = Math.min(chamberH * 0.78, 1.25 * S);
  const consoleX = 0.44 * S;
  const consoleZ = 0.34 * S;
  const consoleY = baseH + 0.56 * S;

  const L = strictLayout({
    S, totalH, baseH, capH, chamberH, chamberBotY, chamberTopY, chamberMidY,
    rBase, rGlass, rCap, doorHalfArc, rDoorHinge, hingeX, hingeZ,
    rTank, tankH, consoleX, consoleZ, consoleY
  });

  const matHull = makeMat('mat_stasis_hull', 'primary_surface', {
    color: pal.hull,
    roughness: 0.44,
    metalness: 0.06,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matFrame = makeMat('mat_stasis_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.78,
    metalness: 0.08,
    microTexture: true,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_stasis_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matAccent = makeMat('mat_stasis_accent', 'secondary_trim', {
    color: pal.accent,
    roughness: 0.34,
    metalness: 0.42,
    hdrMetalness: 0.78
  });
  const matGlass = makeMat('mat_stasis_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_stasis_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_stasis_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1926';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('CRYO-STASIS', 28, 56, w - 56);
    ctx2d.fillStyle = '#7CE4D8';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('TEMP: -196.4 C', 28, 98, w - 56);
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(28, 158);
    ctx2d.lineTo(110, 158);
    ctx2d.lineTo(138, 118);
    ctx2d.lineTo(168, 192);
    ctx2d.lineTo(198, 146);
    ctx2d.lineTo(235, 158);
    ctx2d.lineTo(w - 28, 158);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(28, 206, (w - 56) * 0.72, 18);
    ctx2d.strokeStyle = '#7CE4D8';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(28, 206, w - 56, 18);
  }, {
    width: 512,
    height: 256,
    transparent: false,
    roughness: 0.22,
    metalness: 0.05,
    emissive: '#00E5FF',
    emissiveIntensity: nightMode ? 0.85 : 0.20,
    dayEmissive: '#00E5FF',
    dayEmissiveIntensity: 0.20,
    nightEmissive: '#00E5FF',
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matStencilDecal = makeCanvasDecal('mat_stasis_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#FF9E2C';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 22, h);
      ctx2d.lineTo(x + 22 + h * 0.5, 0);
      ctx2d.lineTo(x + h * 0.5, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#141920';
    ctx2d.fillRect(26, 14, w - 52, h - 28);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('UNIT 04 // STASIS', w * 0.5, h * 0.64, w - 72);
  }, { width: 256, height: 64, transparent: false, roughness: 0.42, metalness: 0.08 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stasis_hull) matByName.mat_stasis_hull.color.set(p.hull);
    if (matByName.mat_stasis_frame) matByName.mat_stasis_frame.color.set(p.frame);
    if (matByName.mat_stasis_metal) matByName.mat_stasis_metal.color.set(p.metal);
    if (matByName.mat_stasis_accent) matByName.mat_stasis_accent.color.set(p.accent);
    if (matByName.mat_stasis_glass) matByName.mat_stasis_glass.color.set(p.glass);
    if (matByName.mat_stasis_glow) {
      matByName.mat_stasis_glow.color.set(gHex);
      setDayEmissive(matByName.mat_stasis_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_stasis_glow, gHex, 1.45);
    }
    if (matByName.mat_stasis_screen) {
      setDayEmissive(matByName.mat_stasis_screen, gHex, 0.20);
      setNightEmissive(matByName.mat_stasis_screen, gHex, 0.85);
    }
  });

  const radSeg = lodSeg(24, 16);

  // --- Primary Base Plinth ---
  const baseProfile = [
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase, 0.03 * S],
    [L.rBase, 0.11 * S],
    [L.rBase * 0.91, 0.16 * S],
    [L.rBase * 0.87, L.baseH - 0.05 * S],
    [L.rGlass + 0.065 * S, L.baseH],
    [L.rGlass - 0.02 * S, L.baseH],
    [L.rGlass - 0.035 * S, L.baseH - 0.04 * S],
    [0, L.baseH - 0.04 * S]
  ];
  const baseGeo = makeLatheProfile(baseProfile, radSeg);
  const baseMesh = markNamedPart(makeMesh('stasis_base_plinth', baseGeo, matHull));
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const skirtGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 1.02, 0],
    [L.rBase * 1.02, 0.055 * S],
    [L.rBase * 0.99, 0.072 * S],
    [0, 0.072 * S]
  ], radSeg);
  const skirtMesh = makeMesh('stasis_base_skirt', skirtGeo, matFrame);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.095 * S, 0.22 * S, 0.016 * S, 2, 2.5));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const foot = makeMesh(`stasis_foot_${i + 1}`, footGeo, matFrame);
    foot.position.set(Math.sin(ang) * (L.rBase * 0.92), 0.048 * S, Math.cos(ang) * (L.rBase * 0.92));
    foot.rotation.y = ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  const frontPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.12 * S, 0.055 * S, 0.012 * S, 2, 2.4));
  const frontPlate = makeMesh('stasis_front_plate', frontPlateGeo, matFrame);
  frontPlate.position.set(0, L.baseH * 0.52, L.rBase * 0.87);
  animGroup.add(frontPlate);
  frontPlateGeo.dispose();

  mountSurfaceDecal('stasis_front_stencil', frontPlate, matStencilDecal, [0.28 * S, 0.072 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Floor & Ceiling Cryo Emitter Rings
  const emitterRingGeo = new THREE.TorusGeometry(L.rGlass * 0.72, 0.018 * S, 10, radSeg);
  const botEmitter = makeMesh('stasis_emitter_ring_bot', emitterRingGeo, matGlow, false);
  botEmitter.rotation.x = Math.PI * 0.5;
  botEmitter.position.set(0, L.chamberBotY - 0.012 * S, 0);
  animGroup.add(botEmitter);

  const topEmitter = makeMesh('stasis_emitter_ring_top', emitterRingGeo, matGlow, false);
  topEmitter.rotation.x = Math.PI * 0.5;
  topEmitter.position.set(0, L.chamberTopY + 0.008 * S, 0);
  animGroup.add(topEmitter);
  emitterRingGeo.dispose();

  const spireGeo = makeLatheProfile([
    [0, 0],
    [0.095 * S, 0],
    [0.072 * S, 0.05 * S],
    [0.032 * S, 0.11 * S],
    [0, 0.13 * S]
  ], 14);
  const botSpire = makeMesh('stasis_spire_bot', spireGeo, matMetal);
  botSpire.position.set(0, L.chamberBotY - 0.045 * S, 0);
  animGroup.add(botSpire);

  const topSpire = makeMesh('stasis_spire_top', spireGeo, matMetal);
  topSpire.rotation.x = Math.PI;
  topSpire.position.set(0, L.chamberTopY + 0.045 * S, 0);
  animGroup.add(topSpire);
  spireGeo.dispose();

  // --- Upper Crown Canopy & Top-Down Detail ---
  const capProfile = [
    [0, L.chamberTopY + 0.04 * S],
    [L.rGlass - 0.03 * S, L.chamberTopY + 0.04 * S],
    [L.rGlass - 0.01 * S, L.chamberTopY],
    [L.rCap * 0.94, L.chamberTopY],
    [L.rCap, L.chamberTopY + 0.05 * S],
    [L.rCap, L.chamberTopY + L.capH * 0.55],
    [L.rCap * 0.86, L.chamberTopY + L.capH * 0.85],
    [L.rCap * 0.76, L.totalH],
    [0, L.totalH]
  ];
  const capGeo = makeLatheProfile(capProfile, radSeg);
  const capMesh = markNamedPart(makeMesh('stasis_upper_crown', capGeo, matHull));
  animGroup.add(capMesh);
  capGeo.dispose();

  const crownBandGeo = new THREE.TorusGeometry(L.rCap + 0.006 * S, 0.022 * S, 10, radSeg);
  const crownBand = makeMesh('stasis_crown_band', crownBandGeo, matAccent);
  crownBand.rotation.x = Math.PI * 0.5;
  crownBand.position.set(0, L.chamberTopY + L.capH * 0.36, 0);
  animGroup.add(crownBand);
  crownBandGeo.dispose();

  const topVentGeo = makeRecessedPanel(0.42 * S, 0.06 * S, 0.42 * S, 0.055 * S, 0.032 * S, 0.012 * S, { upAxis: '+y' });
  const topVent = markNamedPart(makeMesh('stasis_top_vent', topVentGeo, matFrame));
  topVent.position.set(0, L.totalH + 0.015 * S, 0);
  animGroup.add(topVent);
  topVentGeo.dispose();

  const valveGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.095 * S, 0.045 * S], [0.068 * S, 0.072 * S], [0, 0.078 * S]
  ], 16);
  const topValve = makeMesh('stasis_top_valve', valveGeo, matMetal);
  topValve.position.set(0, L.totalH + 0.008 * S, 0);
  animGroup.add(topValve);
  valveGeo.dispose();

  const topBeaconRingGeo = new THREE.TorusGeometry(0.115 * S, 0.014 * S, 8, 18);
  const topBeaconRing = makeMesh('stasis_top_beacon', topBeaconRingGeo, matGlow, false);
  topBeaconRing.rotation.x = Math.PI * 0.5;
  topBeaconRing.position.set(0, L.totalH + 0.048 * S, 0);
  animGroup.add(topBeaconRing);
  topBeaconRingGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.075 * S, 0.16 * S, 0.008 * S, 1, 2.6));
  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI * 0.5;
    const fin = makeMesh(`stasis_top_fin_${i + 1}`, finGeo, matMetal);
    fin.position.set(Math.sin(ang) * (L.rCap * 0.64), L.totalH - 0.005 * S, Math.cos(ang) * (L.rCap * 0.64));
    fin.rotation.y = ang;
    animGroup.add(fin);
  }
  finGeo.dispose();

  // --- Structural Rib Cage Columns ---
  const colAngles = [-L.doorHalfArc - 0.05, L.doorHalfArc + 0.05, -Math.PI * 0.75, Math.PI * 0.75];
  const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.chamberH + 0.08 * S, 0.072 * S, 0.014 * S, 2, 2.4));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.068 * S, 0.094 * S, 0.012 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (let ci = 0; ci < colAngles.length; ci++) {
    const a = colAngles[ci];
    const rCol = L.rGlass + 0.034 * S;
    const cx = Math.sin(a) * rCol;
    const cz = Math.cos(a) * rCol;
    const col = makeMesh(`stasis_column_${ci + 1}`, colGeo, matMetal);
    col.position.set(cx, L.chamberMidY, cz);
    col.rotation.y = a;
    animGroup.add(col);

    for (const [endTag, ey] of [['bot', L.chamberBotY + 0.025 * S], ['top', L.chamberTopY - 0.025 * S]]) {
      const collar = makeMesh(`stasis_col_collar_${ci + 1}_${endTag}`, collarGeo, matFrame);
      collar.position.set(cx, ey, cz);
      collar.rotation.y = a;
      animGroup.add(collar);

      const rivet = makeMesh(`stasis_col_rivet_${ci + 1}_${endTag}`, rivetGeo, matMetal);
      rivet.position.set(Math.sin(a) * (rCol + 0.044 * S), ey, Math.cos(a) * (rCol + 0.044 * S));
      animGroup.add(rivet);
    }
  }
  colGeo.dispose();
  collarGeo.dispose();
  rivetGeo.dispose();

  // --- Stationary Rear+Side Glass Wall (Open Front Bay for Door) ---
  const staticGlassGeo = new THREE.CylinderGeometry(
    L.rGlass, L.rGlass, L.chamberH + 0.02 * S,
    radSeg, 1, true,
    L.doorHalfArc, Math.PI * 2 - 2 * L.doorHalfArc
  );
  const staticGlass = markNamedPart(makeMesh('stasis_glass_wall', staticGlassGeo, matGlass, false));
  staticGlass.position.set(0, L.chamberMidY, 0);
  animGroup.add(staticGlass);
  staticGlassGeo.dispose();

  // --- Articulated Hinged Curved Front Hatch (`door_l_pivot`) ---
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.hingeX, L.chamberMidY, L.hingeZ], {
    role: 'chamber_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.55, 0] });

  const doorGlassGeo = new THREE.CylinderGeometry(
    L.rGlass + 0.012 * S, L.rGlass + 0.012 * S, L.chamberH - 0.04 * S,
    lodSeg(14, 10), 1, true,
    -L.doorHalfArc, 2 * L.doorHalfArc
  );
  doorGlassGeo.translate(-L.hingeX, 0, -L.hingeZ);
  const doorGlass = markNamedPart(makeMesh('stasis_door_glass', doorGlassGeo, matGlass, false));
  doorOffset.add(doorGlass);
  doorGlassGeo.dispose();

  const doorRailGeo = new THREE.CylinderGeometry(
    L.rGlass + 0.024 * S, L.rGlass + 0.024 * S, 0.056 * S,
    lodSeg(14, 10), 1, false,
    -L.doorHalfArc, 2 * L.doorHalfArc
  );
  doorRailGeo.translate(-L.hingeX, 0, -L.hingeZ);
  for (const [rTag, ry] of [['top', L.chamberH * 0.5 - 0.032 * S], ['bot', -L.chamberH * 0.5 + 0.032 * S]]) {
    const rail = makeMesh(`stasis_door_rail_${rTag}`, doorRailGeo, matFrame);
    rail.position.set(0, ry, 0);
    doorOffset.add(rail);
  }
  doorRailGeo.dispose();

  const latchEdgeX = Math.sin(L.doorHalfArc) * (L.rGlass + 0.022 * S) - L.hingeX;
  const latchEdgeZ = Math.cos(L.doorHalfArc) * (L.rGlass + 0.022 * S) - L.hingeZ;
  const doorStileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.chamberH - 0.02 * S, 0.044 * S, 0.010 * S, 1, 2.6));
  const doorLatchStile = makeMesh('stasis_door_latch_stile', doorStileGeo, matMetal);
  doorLatchStile.position.set(latchEdgeX, 0, latchEdgeZ);
  doorLatchStile.rotation.y = L.doorHalfArc;
  doorOffset.add(doorLatchStile);
  doorStileGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.24 * S, 0.028 * S, 0.008 * S, 1, 2.8));
  const doorHandle = markNamedPart(makeMesh('stasis_door_handle', handleBarGeo, matAccent));
  doorHandle.position.set(latchEdgeX + 0.032 * S, 0.02 * S, latchEdgeZ + 0.042 * S);
  doorHandle.rotation.y = L.doorHalfArc;
  doorOffset.add(doorHandle);
  handleBarGeo.dispose();

  for (const hy of [-0.08 * S, 0.12 * S]) {
    const standoff = makeStrutBetween(
      `stasis_handle_standoff_${hy > 0 ? 'top' : 'bot'}`,
      [latchEdgeX, hy, latchEdgeZ],
      [latchEdgeX + 0.032 * S, hy, latchEdgeZ + 0.042 * S],
      0.011 * S, matMetal, { embed: 0.012 * S, parent: doorOffset }
    );
    standoff.castShadow = true;
  }

  const latchLedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.065 * S, 0.018 * S, 0.005 * S, 1, 2.4));
  const latchLed = makeMesh('stasis_door_status_led', latchLedGeo, matGlow, false);
  latchLed.position.set(latchEdgeX + 0.012 * S, 0.22 * S, latchEdgeZ + 0.018 * S);
  latchLed.rotation.y = L.doorHalfArc;
  doorOffset.add(latchLed);
  latchLedGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.095 * S, 10);
  for (const [kTag, ky] of [['top', L.chamberH * 0.32], ['bot', -L.chamberH * 0.32]]) {
    const knuckle = makeMesh(`stasis_hinge_knuckle_${kTag}`, knuckleGeo, matAccent);
    knuckle.position.set(0, ky, 0);
    doorOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  // --- Suspended Bio-Stasis Core (`core_pivot`) ---
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.chamberMidY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 0.5 }
  }));

  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.145 * S, 1)));
  coreCrystalGeo.scale(0.88, 1.55, 0.88);
  const coreCrystal = markNamedPart(makeMesh('stasis_core_crystal', coreCrystalGeo, matGlow, false));
  coreCrystal.userData.allowFloat = true;
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const coreCapGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.092 * S, 0.035 * S], [0.045 * S, 0.075 * S], [0, 0.082 * S]
  ], 12);
  for (const [cTag, sy, rotX] of [['top', 0.21 * S, 0], ['bot', -0.21 * S, Math.PI]]) {
    const cCap = makeMesh(`stasis_core_cap_${cTag}`, coreCapGeo, matMetal);
    cCap.position.set(0, sy, 0);
    cCap.rotation.x = rotX;
    cCap.userData.allowFloat = true;
    corePivot.add(cCap);
  }
  coreCapGeo.dispose();

  const gyroRingGeo = new THREE.TorusGeometry(0.21 * S, 0.012 * S, 8, 22);
  const gyroA = makeMesh('stasis_core_gyro_a', gyroRingGeo, matMetal);
  gyroA.rotation.set(0.45, 0.2, 0.35);
  gyroA.userData.allowFloat = true;
  corePivot.add(gyroA);

  const gyroB = makeMesh('stasis_core_gyro_b', gyroRingGeo, matAccent);
  gyroB.rotation.set(-0.52, -0.3, 0.25);
  gyroB.userData.allowFloat = true;
  corePivot.add(gyroB);
  gyroRingGeo.dispose();

  const bubbleGeo = new THREE.SphereGeometry(0.026 * S, 8, 6);
  const bubbleCoords = [
    [-0.14, 0.34, 0.08, 1.0],
    [0.16, -0.28, -0.06, 0.85],
    [-0.08, -0.42, 0.14, 0.72],
    [0.12, 0.44, -0.11, 0.92],
    [0.04, 0.12, -0.18, 0.68]
  ];
  for (let bi = 0; bi < bubbleCoords.length; bi++) {
    const [bx, by, bz, bs] = bubbleCoords[bi];
    const bub = makeMesh(`stasis_bubble_${bi + 1}`, bubbleGeo, matGlass, false);
    bub.position.set(bx * S, by * S, bz * S);
    bub.scale.setScalar(bs);
    bub.userData.allowFloat = true;
    corePivot.add(bub);
  }
  bubbleGeo.dispose();

  // --- Front-Right Asymmetric Telemetry Console & Override Lever ---
  makeStrutBetween(
    'stasis_console_arm',
    [L.rBase * 0.56, L.baseH * 0.78, L.rBase * 0.42],
    [L.consoleX, L.consoleY - 0.12 * S, L.consoleZ],
    [0.048 * S, 0.036 * S], matFrame, { embed: 0.03 * S, parent: animGroup }
  );

  const consoleGroup = new THREE.Group();
  consoleGroup.name = 'stasis_console_head';
  consoleGroup.position.set(L.consoleX, L.consoleY, L.consoleZ);
  consoleGroup.rotation.set(-0.36, 0.52, 0);
  animGroup.add(consoleGroup);

  const consoleHousingGeo = makeRecessedPanel(0.32 * S, 0.22 * S, 0.075 * S, 0.026 * S, 0.022 * S, 0.012 * S, { upAxis: '+z' });
  const consoleHousing = markNamedPart(makeMesh('stasis_console_housing', consoleHousingGeo, matHull));
  consoleGroup.add(consoleHousing);
  consoleHousingGeo.dispose();

  mountSurfaceDecal('stasis_console_display', consoleHousing, matScreenDecal, [0.25 * S, 0.135 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.022 * S,
    surfaceOffset: 0.004 * S,
    offsetUV: [0, 0.012 * S],
    parent: consoleGroup
  });

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.020 * S, 0.018 * S, 0.005 * S, 1, 2.4));
  for (const [bIdx, bx, bMat] of [[1, -0.09 * S, matGlow], [2, -0.04 * S, matAccent], [3, 0.01 * S, matMetal]]) {
    const btn = makeMesh(`stasis_console_btn_${bIdx}`, btnGeo, bMat, false);
    btn.position.set(bx, -0.082 * S, 0.038 * S);
    consoleGroup.add(btn);
  }
  btnGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', consoleGroup, [0.105 * S, -0.078 * S, 0.036 * S], {
    role: 'override_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_state_offset', { rot: [(openAmount - 0.5) * 0.9, 0, 0] });
  const leverStemGeo = new THREE.CylinderGeometry(0.008 * S, 0.009 * S, 0.068 * S, 8);
  const leverStem = makeMesh('stasis_lever_stem', leverStemGeo, matMetal);
  leverStem.position.set(0, 0.028 * S, 0.018 * S);
  leverStem.rotation.x = 0.55;
  leverOffset.add(leverStem);
  leverStemGeo.dispose();

  const leverKnobGeo = new THREE.SphereGeometry(0.019 * S, 10, 8);
  const leverKnob = makeMesh('stasis_lever_knob', leverKnobGeo, matAccent);
  leverKnob.position.set(0, 0.056 * S, 0.036 * S);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // --- Conditional Rear Cryo Conduits & Pressure Tanks (`hasCryoConduits`) ---
  if (hasCryoConduits) {
    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.chamberH * 0.88, 0.14 * S, 0.020 * S, 2, 2.4));
    const rearSpine = markNamedPart(makeMesh('stasis_rear_spine', spineGeo, matFrame));
    rearSpine.position.set(0, L.chamberMidY, -(L.rGlass + 0.085 * S));
    animGroup.add(rearSpine);
    spineGeo.dispose();

    const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.026 * S, 0.036 * S, 0.006 * S, 1, 2.5));
    for (let li = 0; li < 5; li++) {
      const ly = L.chamberMidY - 0.24 * S + li * 0.12 * S;
      const louver = makeMesh(`stasis_rear_louver_${li + 1}`, louverGeo, matMetal);
      louver.position.set(0, ly, -(L.rGlass + 0.155 * S));
      louver.rotation.x = 0.28;
      animGroup.add(louver);
    }
    louverGeo.dispose();

    const tankGeo = makeLatheProfile([
      [0, 0],
      [L.rTank * 0.72, 0.018 * S],
      [L.rTank, 0.075 * S],
      [L.rTank, L.tankH - 0.075 * S],
      [L.rTank * 0.72, L.tankH - 0.018 * S],
      [0, L.tankH]
    ], 16);
    const tankBandGeo = new THREE.TorusGeometry(L.rTank + 0.008 * S, 0.014 * S, 8, 16);

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const tx = sx * 0.27 * S;
      const tz = -(L.rGlass + 0.175 * S);
      const ty0 = L.baseH + 0.06 * S;

      const tank = markNamedPart(makeMesh(`stasis_cryo_tank_${sideTag}`, tankGeo, matHull));
      tank.position.set(tx, ty0, tz);
      animGroup.add(tank);

      for (const [bTag, by] of [['low', ty0 + L.tankH * 0.25], ['high', ty0 + L.tankH * 0.75]]) {
        const tBand = makeMesh(`stasis_tank_band_${sideTag}_${bTag}`, tankBandGeo, matAccent);
        tBand.rotation.x = Math.PI * 0.5;
        tBand.position.set(tx, by, tz);
        animGroup.add(tBand);

        makeStrutBetween(
          `stasis_tank_brace_${sideTag}_${bTag}`,
          [sx * 0.11 * S, by, -(L.rGlass + 0.07 * S)],
          [tx, by, tz],
          0.022 * S, matFrame, { embed: 0.025 * S, parent: animGroup }
        );
      }

      const hosePts = [
        [tx, ty0 + L.tankH - 0.03 * S, tz],
        [tx, L.chamberTopY + 0.06 * S, tz - 0.02 * S],
        [tx * 0.82, L.chamberTopY + L.capH * 0.52, -(L.rCap * 0.84)],
        [tx * 0.58, L.chamberTopY + L.capH * 0.42, -(L.rCap * 0.62)]
      ];
      const hoseGeo = makeTaperedTube(hosePts, 0.034 * S, 16, 10, { capEnds: true });
      const hose = makeMesh(`stasis_cryo_hose_${sideTag}`, hoseGeo, matFrame);
      animGroup.add(hose);
      hoseGeo.dispose();

      makeStrutBetween(
        `stasis_tank_drain_${sideTag}`,
        [tx, ty0 + 0.03 * S, tz],
        [sx * 0.22 * S, L.baseH * 0.52, -(L.rBase * 0.76)],
        0.026 * S, matMetal, { embed: 0.03 * S, parent: animGroup }
      );
    }
    tankGeo.dispose();
    tankBandGeo.dispose();
  } else {
    const portCapGeo = makeLatheProfile([
      [0, 0], [0.065 * S, 0], [0.065 * S, 0.032 * S], [0.048 * S, 0.045 * S], [0, 0.048 * S]
    ], 12);
    for (const [pTag, py] of [['bot', L.baseH * 0.55], ['top', L.chamberTopY + L.capH * 0.45]]) {
      const portCap = makeMesh(`stasis_service_port_${pTag}`, portCapGeo, matMetal);
      portCap.rotation.x = -Math.PI * 0.5;
      portCap.position.set(0, py, -(L.rCap * 0.88));
      animGroup.add(portCap);
    }
    portCapGeo.dispose();
  }

  // --- Standard Sockets & Analytical Collider ---
  addSocket('interior_socket', animGroup, [0, L.chamberMidY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.totalH + 0.055 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'pipe_port']
  });
  addSocket('slot_1', consoleGroup, [0, 0.095 * S, 0.035 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_stasis_tube_body',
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