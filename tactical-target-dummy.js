// Asset: tactical_target_dummy | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Spring-loaded reactive tactical range target dummy with modular plate carrier,
// dual side swinger gongs, flip-back headshot plate, and night hit-confirm telemetry.

export const meta = {
  id: 'tactical_target_dummy',
  name: 'Tactical Target Dummy',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'reactive_target', 'knockdown_hinge', 'customizable_colorway'],
  sceneTags: ['tactical', 'target', 'dummy', 'shooting_range', 'military', 'training', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Base sensor deck mount for range beacons, telemetry packs, or small props',
    top_stack: 'Top crown of headshot target plate for helmets, hats, or status markers',
    slot_1: 'Center-mass chest impact zone anchor for hit VFX or tactical patches'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_range',
      options: ['olive_range', 'urban_swat', 'hazard_test']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dummyHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.35,
      max: 1.95,
      step: 0.05
    },
    hasArmorVest: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSidePaddles: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    knockdownAmount: {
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
      label: 'Olive Tactical Range Dummy',
      values: { colorway: 'olive_range', accentColor: '', dummyHeight: 1.65, hasArmorVest: true, hasSidePaddles: true, knockdownAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Unarmored Silhouette',
      values: { colorway: 'urban_swat', accentColor: '', dummyHeight: 1.35, hasArmorVest: false, hasSidePaddles: false, knockdownAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Heavy Tall Hazard Target',
      values: { colorway: 'hazard_test', accentColor: '', dummyHeight: 1.95, hasArmorVest: true, hasSidePaddles: true, knockdownAmount: 0.2, nightMode: false }
    },
    night_or_state: {
      label: 'Night Ops Knockdown State',
      values: { colorway: 'urban_swat', accentColor: '#00E5FF', dummyHeight: 1.65, hasArmorVest: true, hasSidePaddles: false, knockdownAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Bare Steel Gong Trainer',
      values: { colorway: 'hazard_test', accentColor: '#FF9E2C', dummyHeight: 1.50, hasArmorVest: false, hasSidePaddles: true, knockdownAmount: 0.0, nightMode: false }
    }
  },
  relatedAssets: [
    'tactical_ammo_crate',
    'range_barrier_wall',
    'shooting_timer_console',
    'sandbag_bunker_cover'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_range', 'urban_swat', 'hazard_test'], 'olive_range');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dummyHeight = clamp(options.dummyHeight, 1.35, 1.95, 1.65);
  const hasArmorVest = options.hasArmorVest !== undefined ? Boolean(options.hasArmorVest) : true;
  const hasSidePaddles = options.hasSidePaddles !== undefined ? Boolean(options.hasSidePaddles) : true;
  const knockdownAmount = clamp(options.knockdownAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, dummyHeight, hasArmorVest, hasSidePaddles, knockdownAmount, nightMode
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
    olive_range: {
      steel: '#3B424A',
      trim: '#5A636E',
      board: '#C7A97E',
      vest: '#4A5D42',
      plate: '#2E3630',
      brass: '#D4A24C',
      rubber: '#23272C',
      emissive: '#FF5E2B',
      bullseye: '#D93829'
    },
    urban_swat: {
      steel: '#303742',
      trim: '#69778A',
      board: '#B8C2CC',
      vest: '#2A3648',
      plate: '#1E2530',
      brass: '#A5B4C4',
      rubber: '#1C2026',
      emissive: '#00E5FF',
      bullseye: '#2F6FD6'
    },
    hazard_test: {
      steel: '#3E4147',
      trim: '#D99B26',
      board: '#D8C9A8',
      vest: '#B84B28',
      plate: '#333840',
      brass: '#E2B34B',
      rubber: '#242629',
      emissive: '#FF9E2C',
      bullseye: '#E04826'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_range;
  const glowHex = resolveHex(accentColor, pal.emissive);

  const S = dummyHeight / 1.65;
  const footH = 0.026 * S;
  const baseW = 0.66 * S;
  const baseH = 0.056 * S;
  const baseD = 0.64 * S;
  const baseTopY = footH + baseH;
  const hingeY = baseTopY + 0.075 * S;
  const hingeZ = -0.02 * S;

  const spineH = 0.88 * S;
  const spineW = 0.078 * S;
  const spineD = 0.068 * S;
  const torsoCenterY = 0.84 * S;
  const torsoW = 0.46 * S;
  const torsoH = 0.58 * S;
  const torsoD = 0.056 * S;

  const neckHingeY = torsoCenterY + torsoH * 0.5 + 0.055 * S;
  const headW = 0.22 * S;
  const headH = 0.27 * S;
  const headD = 0.050 * S;
  const rGong = 0.095 * S;
  const rSpring = 0.036 * S;

  const L = strictLayout({
    S, footH, baseW, baseH, baseD, baseTopY, hingeY, hingeZ,
    spineH, spineW, spineD, torsoCenterY, torsoW, torsoH, torsoD,
    neckHingeY, headW, headH, headD, rGong, rSpring,
    hasArmorVest, hasSidePaddles
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const wPreset = roleProfile.weatheringPreset || 'subtle';

  const matSteel = makeMat('mat_target_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    microKind: 'metal', weathering: wPreset
  });
  const matTrim = makeMat('mat_target_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'panel_lines', weathering: wPreset
  });
  const matBoard = makeMat('mat_target_board', 'primary_surface', {
    color: pal.board, roughness: 0.72, metalness: 0.04,
    microKind: 'wood', weathering: wPreset
  });
  const matVest = makeMat('mat_target_vest', 'cloth_accent', {
    color: pal.vest, roughness: 0.84, metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matPlate = makeMat('mat_target_plate', 'primary_surface', {
    color: pal.plate, roughness: 0.44, metalness: 0.14,
    microKind: 'carbon_weave', weathering: wPreset
  });
  const matBrass = makeMat('mat_target_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_target_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microKind: 'rubber'
  });
  const matEmissive = makeMat('mat_target_led', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_target_visor_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.46, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_range;
    const gHex = rHex(applied.accentColor, p.emissive);
    if (matByName.mat_target_steel) matByName.mat_target_steel.color.set(p.steel);
    if (matByName.mat_target_trim) matByName.mat_target_trim.color.set(p.trim);
    if (matByName.mat_target_board) matByName.mat_target_board.color.set(p.board);
    if (matByName.mat_target_vest) matByName.mat_target_vest.color.set(p.vest);
    if (matByName.mat_target_plate) matByName.mat_target_plate.color.set(p.plate);
    if (matByName.mat_target_brass) matByName.mat_target_brass.color.set(p.brass);
    if (matByName.mat_target_rubber) matByName.mat_target_rubber.color.set(p.rubber);
    if (matByName.mat_target_led) {
      matByName.mat_target_led.color.set(gHex);
      setDayEmissive(matByName.mat_target_led, gHex, 0.22);
      setNightEmissive(matByName.mat_target_led, gHex, 1.45);
    }
  });

  // ---- 1. Static Weighted Sled Base & Telemetry Pods (animGroup) ----
  const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.016 * S, 2, smooth));
  const basePlate = markNamedPart(makeMesh('target_base_sled', basePlateGeo, matSteel));
  basePlate.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(basePlate);
  basePlateGeo.dispose();

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.baseH + 0.014 * S, L.baseD + 0.05 * S, 0.014 * S, 2, smooth));
  const footPadGeo = makeRoundedBox(0.105 * S, L.footH, 0.115 * S, 0.008 * S, 1, 2.4);
  const boltGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.016 * S, 6);

  for (const sx of [-1, 1]) {
    const skid = makeMesh(`base_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matTrim);
    skid.position.set(sx * (L.baseW * 0.5 - 0.028 * S), L.footH + L.baseH * 0.52, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const foot = makeMesh(`base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.036 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.045 * S));
      animGroup.add(foot);

      const bolt = makeMesh(`base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.baseW * 0.5 - 0.028 * S), L.baseTopY + 0.014 * S, sz * (L.baseD * 0.5 - 0.055 * S));
      animGroup.add(bolt);
    }
  }
  skidGeo.dispose();
  footPadGeo.dispose();
  boltGeo.dispose();

  // Front angled ballistic ricochet deflector shield
  const deflectorPts = [
    [-L.baseW * 0.36, 0],
    [L.baseW * 0.36, 0],
    [L.baseW * 0.32, 0.125 * S],
    [-L.baseW * 0.32, 0.125 * S]
  ];
  const deflectorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(deflectorPts, 0.026 * S, 0.007 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const deflector = markNamedPart(makeMesh('base_ricochet_shield', deflectorGeo, matTrim));
  deflector.position.set(0, L.baseTopY - 0.008 * S, L.baseD * 0.5 - 0.055 * S);
  deflector.rotation.x = -0.38;
  animGroup.add(deflector);
  deflectorGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_target_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#25292E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A924';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 18, h);
      ctx2d.lineTo(x + 18 + h * 0.7, 0);
      ctx2d.lineTo(x + h * 0.7, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1B1F24';
    ctx2d.fillRect(w * 0.22, h * 0.18, w * 0.56, h * 0.64);
    ctx2d.strokeStyle = '#E5A924';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(w * 0.22, h * 0.18, w * 0.56, h * 0.64);
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RANGE LIVE', w * 0.5, h * 0.52, w * 0.50);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.15 });
  mountSurfaceDecal('base_hazard_stencil', deflector, matHazardDecal, [0.36 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0, 0.004 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Twin side ballast / servo pods (clear of central knockdown sweep corridor)
  const podGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.115 * S, 0.092 * S, 0.22 * S, 0.016 * S, 0.018 * S, 0.008 * S, { upAxis: '+y' }));
  const podLedGeo = makeRoundedBox(0.064 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.2);
  for (const sx of [-1, 1]) {
    const pod = makeMesh(`base_ballast_pod_${sx > 0 ? 'l' : 'r'}`, podGeo, matSteel);
    pod.position.set(sx * (L.baseW * 0.34), L.baseTopY + 0.038 * S, -0.15 * S);
    animGroup.add(pod);

    const led = makeMesh(`base_status_led_${sx > 0 ? 'l' : 'r'}`, podLedGeo, matEmissive, false);
    led.position.set(sx * (L.baseW * 0.34), L.baseTopY + 0.056 * S, -0.262 * S);
    animGroup.add(led);
  }
  podGeo.dispose();
  podLedGeo.dispose();

  // Rear rubber stop-bumper pad catching the spine at max knockdown
  const stopPadGeo = makeRoundedBox(0.16 * S, 0.036 * S, 0.08 * S, 0.010 * S, 2, 2.3);
  const stopPad = makeMesh('base_rear_bumper', stopPadGeo, matRubber);
  stopPad.position.set(0, L.baseTopY + 0.012 * S, -L.baseD * 0.38);
  animGroup.add(stopPad);
  stopPadGeo.dispose();

  // Heavy hinge clevis cheeks & axle pin
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.118 * S, 0.118 * S, 0.010 * S, 2, smooth));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`hinge_clevis_${sx > 0 ? 'l' : 'r'}`, clevisGeo, matTrim);
    cheek.position.set(sx * (L.spineW * 0.5 + 0.022 * S), L.baseTopY + 0.052 * S, L.hingeZ);
    animGroup.add(cheek);
  }
  clevisGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, L.spineW + 0.105 * S, 10);
  pinGeo.rotateZ(Math.PI * 0.5);
  const hingePin = makeMesh('hinge_axle_pin', pinGeo, matBrass);
  hingePin.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(hingePin);
  pinGeo.dispose();

  // Ribbed coil return spring tucked under front of clevis
  const springPairs = [[0, 0]];
  const coils = 5;
  const springH = 0.085 * S;
  for (let i = 0; i <= coils * 2; i++) {
    const t = i / (coils * 2);
    const r = i % 2 === 0 ? L.rSpring * 0.72 : L.rSpring;
    springPairs.push([r, t * springH]);
  }
  springPairs.push([0, springH]);
  const springGeo = makeLatheProfile(springPairs, 12);
  const springMesh = makeMesh('hinge_return_spring', springGeo, matBrass);
  springMesh.position.set(0, L.baseTopY - 0.006 * S, L.hingeZ + 0.095 * S);
  animGroup.add(springMesh);
  springGeo.dispose();

  // ---- 2. Knockdown Articulated Pivot (lever_pivot -> target_tilt_offset) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'target_knockdown_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: knockdownAmount
  }));
  const targetTiltOffset = makeOffsetGroup(leverPivot, 'target_tilt_offset', {
    rot: [-knockdownAmount * 1.42, 0, 0]
  });

  // Main upright steel spine post
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spineW, L.spineH, L.spineD, 0.012 * S, 2, smooth));
  const spineMesh = markNamedPart(makeMesh('target_spine_post', spineGeo, matSteel));
  spineMesh.position.set(0, L.spineH * 0.5 - 0.025 * S, 0);
  targetTiltOffset.add(spineMesh);
  spineGeo.dispose();

  // Rear structural gusset rib & telemetry conduit (back_34 detail)
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, L.spineH * 0.72, 0.044 * S, 0.008 * S, 1, 2.5));
  const rearRib = makeMesh('spine_rear_gusset', ribGeo, matTrim);
  rearRib.position.set(0, L.spineH * 0.44, -L.spineD * 0.5 - 0.014 * S);
  targetTiltOffset.add(rearRib);
  ribGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spineW + 0.024 * S, 0.042 * S, L.spineD + 0.024 * S, 0.009 * S, 1, 2.5));
  for (const [ci, cy] of [[1, 0.24 * S], [2, 0.52 * S]]) {
    const collar = makeMesh(`spine_clamp_collar_${ci}`, collarGeo, matTrim);
    collar.position.set(0, cy, 0);
    targetTiltOffset.add(collar);
  }
  collarGeo.dispose();

  // ---- 3. Stylized Tactical Torso Silhouette ----
  const torsoPts = [
    [-L.torsoW * 0.34, -L.torsoH * 0.50],
    [L.torsoW * 0.34, -L.torsoH * 0.50],
    [L.torsoW * 0.40, -L.torsoH * 0.16],
    [L.torsoW * 0.50, L.torsoH * 0.20],
    [L.torsoW * 0.44, L.torsoH * 0.42],
    [L.torsoW * 0.20, L.torsoH * 0.50],
    [-L.torsoW * 0.20, L.torsoH * 0.50],
    [-L.torsoW * 0.44, L.torsoH * 0.42],
    [-L.torsoW * 0.50, L.torsoH * 0.20],
    [-L.torsoW * 0.40, -L.torsoH * 0.16]
  ];
  const torsoGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(torsoPts, L.torsoD, 0.014 * S, {
    axis: 'z', cornerRadius: 0.026 * S, bevelSegments: 2
  }));
  const torsoMesh = markNamedPart(makeMesh('target_torso_plate', torsoGeo, matBoard));
  torsoMesh.position.set(0, L.torsoCenterY, 0.028 * S);
  targetTiltOffset.add(torsoMesh);
  torsoGeo.dispose();

  // Rear mounting cross-bracket holding torso plate to spine
  const backCrossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.68, 0.068 * S, 0.028 * S, 0.008 * S, 1, 2.5));
  const backCross = makeMesh('torso_rear_bracket', backCrossGeo, matSteel);
  backCross.position.set(0, L.torsoCenterY + 0.06 * S, -0.006 * S);
  targetTiltOffset.add(backCross);
  backCrossGeo.dispose();

  // Scoring bullseye canvas decal (mounted on front-most unobstructed chest face)
  const matTorsoDecal = makeCanvasDecal('mat_torso_scoring_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.48;
    const rings = [
      { r: w * 0.44, fill: '#2A3038', stroke: '#E8EDF2' },
      { r: w * 0.34, fill: '#E8EDF2', stroke: '#2A3038' },
      { r: w * 0.23, fill: '#2A3038', stroke: '#E8EDF2' },
      { r: w * 0.13, fill: pal.bullseye, stroke: '#FFF6E5' }
    ];
    for (const rg of rings) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rg.r, 0, Math.PI * 2);
      ctx2d.fillStyle = rg.fill;
      ctx2d.fill();
      ctx2d.lineWidth = 4;
      ctx2d.strokeStyle = rg.stroke;
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = 'rgba(255,246,229,0.85)';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - w * 0.42, cy);
    ctx2d.lineTo(cx + w * 0.42, cy);
    ctx2d.moveTo(cx, cy - w * 0.42);
    ctx2d.lineTo(cx, cy + w * 0.42);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TGT-04', cx, h * 0.91, w * 0.72);
  }, { width: 256, height: 256, roughness: 0.46, metalness: 0.08 });

  let chestDecalHost = torsoMesh;
  let chestDecalSize = [L.torsoW * 0.66, L.torsoW * 0.66];
  let chestDecalOffsetY = 0.02 * S;

  // ---- 4. Optional Tactical Plate Carrier Armor Rig (hasArmorVest structure knob) ----
  if (L.hasArmorVest) {
    const vestBaseGeo = makeRoundedBox(L.torsoW * 0.78, L.torsoH * 0.72, L.torsoD + 0.032 * S, 0.018 * S, 2, smooth);
    const vestBase = markNamedPart(makeMesh('tactical_vest_carrier', vestBaseGeo, matVest));
    vestBase.position.set(0, L.torsoCenterY + 0.015 * S, 0.028 * S);
    targetTiltOffset.add(vestBase);
    vestBaseGeo.dispose();

    const platePts = [
      [-L.torsoW * 0.27, -L.torsoH * 0.28],
      [L.torsoW * 0.27, -L.torsoH * 0.28],
      [L.torsoW * 0.27, L.torsoH * 0.14],
      [L.torsoW * 0.16, L.torsoH * 0.29],
      [-L.torsoW * 0.16, L.torsoH * 0.29],
      [-L.torsoW * 0.27, L.torsoH * 0.14]
    ];
    const armorPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(platePts, 0.028 * S, 0.008 * S, {
      axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
    }));
    const frontPlate = markNamedPart(makeMesh('vest_front_ballistic_plate', armorPlateGeo, matPlate));
    frontPlate.position.set(0, L.torsoCenterY + 0.04 * S, 0.028 * S + (L.torsoD + 0.032 * S) * 0.5 + 0.008 * S);
    targetTiltOffset.add(frontPlate);

    const rearPlate = makeMesh('vest_rear_ballistic_plate', armorPlateGeo, matPlate);
    rearPlate.position.set(0, L.torsoCenterY + 0.04 * S, 0.028 * S - (L.torsoD + 0.032 * S) * 0.5 - 0.008 * S);
    targetTiltOffset.add(rearPlate);
    armorPlateGeo.dispose();

    // Shoulder straps & modular tactical shoulder pauldrons
    const strapGeo = makeRoundedBox(0.068 * S, 0.14 * S, L.torsoD + 0.056 * S, 0.010 * S, 2, 2.4);
    const pauldronGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.145 * S, 0.088 * S, 0.022 * S, 2, smooth));
    const pouchGeo = makeRoundedBox(0.072 * S, 0.112 * S, 0.046 * S, 0.012 * S, 2, 2.4);
    const buckleGeo = makeRoundedBox(0.036 * S, 0.026 * S, 0.018 * S, 0.005 * S, 1, 2.4);

    for (const sx of [-1, 1]) {
      const strap = makeMesh(`vest_shoulder_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matVest);
      strap.position.set(sx * (L.torsoW * 0.25), L.torsoCenterY + L.torsoH * 0.42, 0.028 * S);
      targetTiltOffset.add(strap);

      const pauldron = makeMesh(`vest_pauldron_${sx > 0 ? 'l' : 'r'}`, pauldronGeo, matPlate);
      pauldron.position.set(sx * (L.torsoW * 0.47), L.torsoCenterY + L.torsoH * 0.25, 0.026 * S);
      pauldron.rotation.z = -sx * 0.18;
      targetTiltOffset.add(pauldron);

      const pouch = makeMesh(`vest_mag_pouch_${sx > 0 ? 'l' : 'r'}`, pouchGeo, matVest);
      pouch.position.set(sx * (L.torsoW * 0.18), L.torsoCenterY - L.torsoH * 0.24, 0.028 * S + (L.torsoD + 0.032 * S) * 0.5 + 0.024 * S);
      targetTiltOffset.add(pouch);

      const buckle = makeMesh(`vest_buckle_${sx > 0 ? 'l' : 'r'}`, buckleGeo, matBrass);
      buckle.position.set(sx * (L.torsoW * 0.25), L.torsoCenterY + L.torsoH * 0.34, 0.028 * S + (L.torsoD + 0.056 * S) * 0.5 + 0.004 * S);
      targetTiltOffset.add(buckle);
    }
    strapGeo.dispose();
    pauldronGeo.dispose();
    pouchGeo.dispose();
    buckleGeo.dispose();

    // Asymmetric tactical radio pouch on left side & rear sensor pack
    const radioGeo = makeRoundedBox(0.058 * S, 0.118 * S, 0.044 * S, 0.010 * S, 2, 2.4);
    const radio = makeMesh('vest_side_radio', radioGeo, matSteel);
    radio.position.set(L.torsoW * 0.41, L.torsoCenterY - 0.08 * S, 0.028 * S);
    targetTiltOffset.add(radio);
    radioGeo.dispose();

    const antenna = makeStrutBetween(
      'vest_radio_antenna',
      [L.torsoW * 0.41, L.torsoCenterY - 0.03 * S, 0.028 * S],
      [L.torsoW * 0.43, L.torsoCenterY + 0.16 * S, 0.020 * S],
      [0.008 * S, 0.004 * S],
      matRubber,
      { embed: 0.010 * S, radialSeg: 8, parent: targetTiltOffset }
    );
    antenna.castShadow = true;

    chestDecalHost = frontPlate;
    chestDecalSize = [L.torsoW * 0.46, L.torsoW * 0.46];
    chestDecalOffsetY = 0.005 * S;
  }

  mountSurfaceDecal('torso_bullseye_decal', chestDecalHost, matTorsoDecal, chestDecalSize, {
    face: '+z',
    offsetUV: [0, chestDecalOffsetY],
    surfaceOffset: 0.0045 * S,
    parent: targetTiltOffset
  });

  // ---- 5. Optional Side Reactive Gong Paddles (hasSidePaddles structure knob) ----
  if (L.hasSidePaddles) {
    const gongGeo = makeLatheProfile([
      [0, -0.014 * S],
      [L.rGong * 0.92, -0.014 * S],
      [L.rGong, -0.006 * S],
      [L.rGong, 0.006 * S],
      [L.rGong * 0.92, 0.014 * S],
      [0, 0.014 * S]
    ], 18);
    gongGeo.rotateX(Math.PI * 0.5);

    const matGongDecal = makeCanvasDecal('mat_gong_bullseye_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#F5F7FA';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = pal.bullseye;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.30, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.12, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.38, metalness: 0.12 });

    const armY = L.torsoCenterY - 0.03 * S;
    const gongX = L.torsoW * 0.5 + L.rGong + 0.085 * S;
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      makeStrutBetween(
        `paddle_arm_${sideTag}`,
        [sx * (L.torsoW * 0.32), armY, 0.010 * S],
        [sx * gongX, armY, 0.028 * S],
        [0.016 * S, 0.013 * S],
        matSteel,
        { embed: 0.018 * S, radialSeg: 8, parent: targetTiltOffset }
      );

      const gongMesh = markNamedPart(makeMesh(`side_gong_paddle_${sideTag}`, gongGeo, matTrim));
      gongMesh.position.set(sx * gongX, armY, 0.028 * S);
      targetTiltOffset.add(gongMesh);

      mountSurfaceDecal(`side_gong_decal_${sideTag}`, gongMesh, matGongDecal, [L.rGong * 1.66, L.rGong * 1.66], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: targetTiltOffset
      });
    }
    gongGeo.dispose();
  }

  // ---- 6. Autonomous Flip-Back Headshot Plate (head_plate_pivot) ----
  const neckMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, 0.095 * S, 0.068 * S, 0.012 * S, 2, smooth));
  const neckMount = makeMesh('target_neck_bracket', neckMountGeo, matSteel);
  neckMount.position.set(0, L.neckHingeY - 0.018 * S, 0.010 * S);
  targetTiltOffset.add(neckMount);
  neckMountGeo.dispose();

  const headPlatePivot = markNamedPart(mountPivotAtLocal('head_plate_pivot', targetTiltOffset, [0, L.neckHingeY, 0.002 * S], {
    role: 'headshot_flip_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: knockdownAmount * 0.4
  }));
  const headPlateOffset = makeOffsetGroup(headPlatePivot, 'head_plate_offset', {
    rot: [-knockdownAmount * 0.35, 0, 0]
  });

  const headPts = [
    [-L.headW * 0.36, 0],
    [L.headW * 0.36, 0],
    [L.headW * 0.50, L.headH * 0.34],
    [L.headW * 0.46, L.headH * 0.78],
    [L.headW * 0.24, L.headH],
    [-L.headW * 0.24, L.headH],
    [-L.headW * 0.46, L.headH * 0.78],
    [-L.headW * 0.50, L.headH * 0.34]
  ];
  const headPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(headPts, L.headD, 0.012 * S, {
    axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2
  }));
  const headPlateMesh = markNamedPart(makeMesh('target_head_plate', headPlateGeo, matBoard));
  headPlateMesh.position.set(0, 0.015 * S, 0.024 * S);
  headPlateOffset.add(headPlateMesh);
  headPlateGeo.dispose();

  // Tactical helmet brow visor & hit-confirm LED strip
  const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.96, 0.068 * S, L.headD + 0.036 * S, 0.014 * S, 2, smooth));
  const browMesh = makeMesh('head_helmet_brow', browGeo, matPlate);
  browMesh.position.set(0, L.headH * 0.86, 0.026 * S);
  headPlateOffset.add(browMesh);
  browGeo.dispose();

  const visorLedGeo = makeRoundedBox(L.headW * 0.64, 0.022 * S, 0.014 * S, 0.005 * S, 1, 2.2);
  const visorLed = makeMesh('head_hit_sensor_led', visorLedGeo, matEmissive, false);
  visorLed.position.set(0, L.headH * 0.85, 0.026 * S + (L.headD + 0.036 * S) * 0.5 + 0.004 * S);
  headPlateOffset.add(visorLed);
  visorLedGeo.dispose();

  const visorCoverGeo = makeRoundedBox(L.headW * 0.72, 0.034 * S, 0.010 * S, 0.004 * S, 1, 2.2);
  const visorCover = makeMesh('head_visor_glass', visorCoverGeo, matGlass, false);
  visorCover.position.set(0, L.headH * 0.85, 0.026 * S + (L.headD + 0.036 * S) * 0.5 + 0.013 * S);
  headPlateOffset.add(visorCover);
  visorCoverGeo.dispose();

  // Side tactical ear-cup pods
  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.082 * S, 0.062 * S, 0.012 * S, 2, smooth));
  for (const sx of [-1, 1]) {
    const ear = makeMesh(`head_ear_pod_${sx > 0 ? 'l' : 'r'}`, earGeo, matSteel);
    ear.position.set(sx * (L.headW * 0.50 + 0.010 * S), L.headH * 0.52, 0.024 * S);
    headPlateOffset.add(ear);
  }
  earGeo.dispose();

  // Circular headshot bullseye decal
  const matHeadDecal = makeCanvasDecal('mat_head_bullseye_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2A3038';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.30, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = pal.bullseye;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.16, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.44, metalness: 0.08 });
  mountSurfaceDecal('head_bullseye_decal', headPlateMesh, matHeadDecal, [L.headW * 0.64, L.headW * 0.64], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -0.026 * S],
    surfaceOffset: 0.0045 * S,
    parent: headPlateOffset
  });

  // ---- 7. Standard Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.baseTopY + 0.005 * S, 0.14 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', headPlateOffset, [0, L.headH + 0.025 * S, 0.024 * S], [0, 0, 0], {
    accepts: ['hat', 'helmet', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', targetTiltOffset, [0, L.torsoCenterY + 0.04 * S, 0.028 * S + L.torsoD * 0.5 + (L.hasArmorVest ? 0.056 * S : 0.012 * S)], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status', 'prop_small']
  });

  addAutoCollider(basePlate, {
    name: 'col_base_sled',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(torsoMesh, {
    name: 'col_torso_target',
    type: 'box',
    parentNode: targetTiltOffset,
    layer: 'prop'
  });
  addAutoCollider(headPlateMesh, {
    name: 'col_head_target',
    type: 'box',
    parentNode: headPlateOffset,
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