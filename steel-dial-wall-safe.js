// Asset: steel_dial_wall_safe | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Armored wall-mounted steel safe with hollow cavity, articulated door, rotary dial, and dual handle styles.
export const meta = {
  id: 'steel_dial_wall_safe',
  name: 'Steel Dial Wall Safe',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['safe', 'vault', 'wall_safe', 'dial', 'steel', 'security', 'heist', 'retro_tech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Lower interior vault floor for bullion, documents, or key pickups',
    slot_1: 'Upper steel shelf inside safe cavity for small valuables or security drives',
    top_stack: 'Top center of armored cabinet for placing small props or alarms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gunmetal_steel',
      options: ['gunmetal_steel', 'bank_brass', 'tactical_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    safeWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.50,
      min: 0.42,
      max: 0.64,
      step: 0.02
    },
    handleStyle: {
      type: 'select',
      group: 'structure',
      default: 'tri_spoke',
      options: ['tri_spoke', 'heavy_lever']
    },
    hasValuables: {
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
      label: 'Gunmetal Tri-Spoke Safe',
      values: { colorway: 'gunmetal_steel', accentColor: '', safeWidth: 0.50, handleStyle: 'tri_spoke', hasValuables: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Lockbox',
      values: { colorway: 'tactical_olive', accentColor: '', safeWidth: 0.42, handleStyle: 'heavy_lever', hasValuables: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Wide Bank Vault Safe',
      values: { colorway: 'bank_brass', accentColor: '', safeWidth: 0.64, handleStyle: 'tri_spoke', hasValuables: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Night Security Vault',
      values: { colorway: 'gunmetal_steel', accentColor: '#00E5FF', safeWidth: 0.52, handleStyle: 'tri_spoke', hasValuables: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Brass Lever Reserve Safe',
      values: { colorway: 'bank_brass', accentColor: '#FF9E2C', safeWidth: 0.58, handleStyle: 'heavy_lever', hasValuables: true, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'analog_wall_alarm_panel',
    'gold_bullion_stack',
    'brass_keycard_reader',
    'vintage_desk_safe'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gunmetal_steel', 'bank_brass', 'tactical_olive'], 'gunmetal_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const safeWidth = clamp(options.safeWidth, 0.42, 0.64, 0.50);
  const handleStyle = pick(options.handleStyle, ['tri_spoke', 'heavy_lever'], 'tri_spoke');
  const hasValuables = options.hasValuables !== undefined ? Boolean(options.hasValuables) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, safeWidth, handleStyle, hasValuables, openAmount, nightMode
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
    gunmetal_steel: { body: '#4A525D', trim: '#2F353E', steel: '#B8C4D0', brass: '#D4A24C', velvet: '#6B242E', glow: '#3FB950' },
    bank_brass:     { body: '#3B424C', trim: '#282E36', steel: '#C2CCD6', brass: '#E2B44F', velvet: '#1F4B3B', glow: '#FF9E2C' },
    tactical_olive: { body: '#4E5847', trim: '#32392E', steel: '#9BA5B0', brass: '#C89B48', velvet: '#3A3E45', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.gunmetal_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const safeW = safeWidth;
  const safeH = 0.46;
  const safeD = 0.26;
  const wallT = 0.044;
  const cavityW = safeW - wallT * 2;
  const cavityH = safeH - wallT * 2;
  const cavityD = safeD - 0.048;
  const frontZ = safeD * 0.5;
  const backZ = -safeD * 0.5;
  const doorW = cavityW + 0.028;
  const doorH = cavityH + 0.028;
  const doorT = 0.036;
  const doorHingeX = -doorW * 0.5 - 0.006;
  const doorPivotZ = frontZ + doorT * 0.5 + 0.005;
  const doorCenterX = doorW * 0.5 + 0.006;
  const rDial = Math.min(0.068, doorW * 0.155);
  const rHandle = Math.min(0.058, doorW * 0.135);
  const rHinge = 0.015;
  const rBolt = 0.012;
  const rRivet = 0.008;
  const smooth = clamp(roleProfile?.smoothness, 2.2, 2.65, 2.48);

  const L = strictLayout({
    safeW, safeH, safeD, wallT, cavityW, cavityH, cavityD,
    frontZ, backZ, doorW, doorH, doorT, doorHingeX, doorPivotZ, doorCenterX,
    rDial, rHandle, rHinge, rBolt, rRivet, smooth
  });

  const matBody = makeMat('mat_safe_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.64,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_safe_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.54, metalness: 0.28, hdrMetalness: 0.52,
    microKind: 'knurled_grip'
  });
  const matSteel = makeMat('mat_safe_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_safe_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matVelvet = makeMat('mat_safe_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth'
  });
  const matPaper = makeMat('mat_safe_paper', 'cloth_accent', {
    color: '#D8DEC8', roughness: 0.82, metalness: 0.02
  });
  const matGlow = makeMat('mat_safe_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gunmetal_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_safe_body) matByName.mat_safe_body.color.set(p.body);
    if (matByName.mat_safe_trim) matByName.mat_safe_trim.color.set(p.trim);
    if (matByName.mat_safe_steel) matByName.mat_safe_steel.color.set(p.steel);
    if (matByName.mat_safe_brass) matByName.mat_safe_brass.color.set(p.brass);
    if (matByName.mat_safe_velvet) matByName.mat_safe_velvet.color.set(p.velvet);
    if (matByName.mat_safe_glow) {
      matByName.mat_safe_glow.color.set(gHex);
      setDayEmissive(matByName.mat_safe_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_safe_glow, gHex, 1.35);
    }
  });

  // 1. Primary Armored Cabinet & Wall-Mount Rear Hardware
  const bodyGeo = makeRecessedPanel(L.safeW, L.safeH, L.safeD, L.wallT, L.cavityD, 0.014, { upAxis: '+z' });
  const bodyMesh = markNamedPart(makeMesh('safe_cabinet_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.safeW + 0.068, L.safeH + 0.068, 0.022, 0.010, 2, L.smooth));
  const flangeMesh = markNamedPart(makeMesh('safe_wall_flange', flangeGeo, matTrim));
  flangeMesh.position.set(0, 0, L.backZ + 0.003);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.safeW - 0.05, L.safeH - 0.05, 0.014, 0.008, 1, L.smooth));
  const backPlate = makeMesh('safe_back_armor_plate', backPlateGeo, matBody);
  backPlate.position.set(0, 0, L.backZ - 0.006);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const backRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, L.safeH - 0.09, 0.012, 0.005, 1, L.smooth));
  for (const [idx, rx] of [-L.safeW * 0.24, L.safeW * 0.24].entries()) {
    const rib = makeMesh(`safe_back_rib_${idx + 1}`, backRibGeo, matTrim);
    rib.position.set(rx, 0, L.backZ - 0.011);
    animGroup.add(rib);
  }
  backRibGeo.dispose();

  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046, 0.046, L.safeD - 0.024, 0.009, 1, L.smooth));
  const mountBoltGeo = makeLatheProfile([[0, 0], [0.014, 0], [0.014, 0.007], [0.009, 0.014], [0, 0.014]], 8);
  mountBoltGeo.rotateX(Math.PI * 0.5);

  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const guard = makeMesh(`safe_corner_guard_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, cornerGuardGeo, matTrim);
      guard.position.set(sx * (L.safeW * 0.5 - 0.016), sy * (L.safeH * 0.5 - 0.016), 0.006);
      animGroup.add(guard);

      const mBolt = makeMesh(`safe_wall_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, mountBoltGeo, matSteel);
      mBolt.position.set(sx * (L.safeW * 0.5 + 0.016), sy * (L.safeH * 0.5 + 0.016), L.backZ + 0.012);
      animGroup.add(mBolt);
    }
  }
  cornerGuardGeo.dispose();
  mountBoltGeo.dispose();

  const topPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.safeW * 0.44, 0.014, 0.072, 0.005, 1, L.smooth));
  const topPlate = makeMesh('safe_top_reinforce_plate', topPlateGeo, matTrim);
  topPlate.position.set(0, L.safeH * 0.5 + 0.004, 0.012);
  animGroup.add(topPlate);
  topPlateGeo.dispose();

  // 2. Interior Velvet Liner, Shelf, LED Bar & Optional Valuables
  const linerGeo = makeRoundedBox(L.cavityW - 0.012, 0.012, L.cavityD - 0.018, 0.004, 1, 2.4);
  const linerMesh = markNamedPart(makeMesh('safe_interior_liner', linerGeo, matVelvet));
  linerMesh.position.set(0, -L.cavityH * 0.5 + 0.007, L.frontZ - L.cavityD * 0.5 - 0.002);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const shelfY = 0.012;
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cavityW - 0.010, 0.014, L.cavityD - 0.028, 0.004, 1, 2.4));
  const shelfMesh = markNamedPart(makeMesh('safe_interior_shelf', shelfGeo, matTrim));
  shelfMesh.position.set(0, shelfY, L.frontZ - L.cavityD * 0.5 - 0.008);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  const ledBarGeo = makeRoundedBox(L.cavityW * 0.56, 0.008, 0.014, 0.003, 1, 2.2);
  const ledBar = makeMesh('safe_interior_led_bar', ledBarGeo, matGlow, false);
  ledBar.position.set(0, L.cavityH * 0.5 - 0.006, L.frontZ - 0.036);
  animGroup.add(ledBar);
  ledBarGeo.dispose();

  if (hasValuables) {
    const floorTopY = -L.cavityH * 0.5 + 0.013;
    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.026, 0.044, 0.005, 1, 2.5, 0.84));
    for (const [bi, bx, by, bz, ry] of [
      [1, -0.056, floorTopY + 0.013, -0.006, 0.04],
      [2,  0.048, floorTopY + 0.013, -0.010, -0.05],
      [3, -0.004, floorTopY + 0.039, -0.008, 0.02]
    ]) {
      const bar = makeMesh(`safe_gold_bar_${bi}`, barGeo, matBrass);
      bar.position.set(bx, by, bz);
      bar.rotation.y = ry;
      animGroup.add(bar);
    }
    barGeo.dispose();

    const cashGeo = makeRoundedBox(0.112, 0.024, 0.062, 0.005, 1, 2.3);
    const cashBundle = markNamedPart(makeMesh('safe_cash_bundle', cashGeo, matPaper));
    cashBundle.position.set(-L.cavityW * 0.20, shelfY + 0.019, -0.012);
    cashBundle.rotation.y = 0.08;
    animGroup.add(cashBundle);
    cashGeo.dispose();

    const bandGeo = makeRoundedBox(0.026, 0.027, 0.065, 0.003, 1, 2.2);
    const cashBand = makeMesh('safe_cash_band', bandGeo, matBrass);
    cashBand.position.set(-L.cavityW * 0.20, shelfY + 0.019, -0.012);
    cashBand.rotation.y = 0.08;
    animGroup.add(cashBand);
    bandGeo.dispose();

    const jewelBaseGeo = makeRoundedBox(0.064, 0.012, 0.064, 0.004, 1, 2.4);
    const jewelBase = makeMesh('safe_relic_tray', jewelBaseGeo, matVelvet);
    jewelBase.position.set(L.cavityW * 0.22, shelfY + 0.013, -0.010);
    animGroup.add(jewelBase);
    jewelBaseGeo.dispose();

    const jewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026, 0)));
    const jewel = markNamedPart(makeMesh('safe_vault_relic', jewelGeo, matGlow, false));
    jewel.position.set(L.cavityW * 0.22, shelfY + 0.042, -0.010);
    jewel.rotation.set(0.25, 0.55, 0.15);
    animGroup.add(jewel);
    jewelGeo.dispose();
  }

  // 3. Exposed Steel Barrel Hinges (Stationary Leaves on Left Edge)
  const hingeBarrelGeo = makeLatheProfile([
    [0, -0.028], [L.rHinge * 0.85, -0.028], [L.rHinge, -0.023],
    [L.rHinge, 0.023], [L.rHinge * 0.85, 0.028], [0, 0.028]
  ], 12);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.036, 0.018, 0.005, 1, L.smooth));
  for (const [hi, hy] of [-L.doorH * 0.30, L.doorH * 0.30].entries()) {
    const barrel = makeMesh(`safe_hinge_barrel_${hi + 1}`, hingeBarrelGeo, matSteel);
    barrel.position.set(L.doorHingeX, hy, L.doorPivotZ);
    animGroup.add(barrel);

    const strap = makeMesh(`safe_hinge_anchor_${hi + 1}`, hingeStrapGeo, matTrim);
    strap.position.set(L.doorHingeX - 0.006, hy, L.frontZ - 0.002);
    animGroup.add(strap);
  }
  hingeBarrelGeo.dispose();
  hingeStrapGeo.dispose();

  // 4. Articulated Armored Door (Zeroed Rest Pose Pivot -> Offset Group)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, 0, L.doorPivotZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const doorSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorT, 0.012, 2, L.smooth));
  const doorSlab = markNamedPart(makeMesh('safe_door_slab', doorSlabGeo, matBody));
  doorSlab.position.set(L.doorCenterX, 0, 0);
  doorOffset.add(doorSlab);
  doorSlabGeo.dispose();

  const doorPlugGeo = makeRoundedBox(L.cavityW - 0.018, L.cavityH - 0.018, 0.022, 0.006, 1, 2.4);
  const doorPlug = makeMesh('safe_door_inner_plug', doorPlugGeo, matTrim);
  doorPlug.position.set(L.doorCenterX, 0, -L.doorT * 0.5 - 0.008);
  doorOffset.add(doorPlug);
  doorPlugGeo.dispose();

  const doorTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.048, L.doorH - 0.048, 0.010, 0.008, 1, L.smooth));
  const doorTrim = makeMesh('safe_door_front_plate', doorTrimGeo, matTrim);
  doorTrim.position.set(L.doorCenterX, 0, L.doorT * 0.5 + 0.004);
  doorOffset.add(doorTrim);
  doorTrimGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rv = makeMesh(`safe_door_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matSteel);
      rv.position.set(L.doorCenterX + sx * (L.doorW * 0.5 - 0.044), sy * (L.doorH * 0.5 - 0.044), L.doorT * 0.5 + 0.009);
      doorOffset.add(rv);
    }
  }
  rivetGeo.dispose();

  const boltGeo = makeLatheProfile([
    [0, 0], [L.rBolt, 0], [L.rBolt, 0.028], [L.rBolt * 0.72, 0.034], [0, 0.034]
  ], 10);
  boltGeo.rotateZ(-Math.PI * 0.5);
  for (const [bi, by] of [-L.doorH * 0.24, L.doorH * 0.24].entries()) {
    const bolt = makeMesh(`safe_lock_bolt_${bi + 1}`, boltGeo, matSteel);
    bolt.position.set(L.doorCenterX + (L.cavityW - 0.018) * 0.5 - 0.004, by, -L.doorT * 0.5 - 0.008);
    doorOffset.add(bolt);
  }
  boltGeo.dispose();

  // Status Indicator LED & Nameplate Decal on Upper Door
  const doorFaceZ = L.doorT * 0.5 + 0.009;
  const statusBezelGeo = makeRoundedBox(0.042, 0.022, 0.012, 0.005, 1, 2.4);
  const statusBezel = makeMesh('safe_status_bezel', statusBezelGeo, matSteel);
  statusBezel.position.set(L.doorCenterX + L.doorW * 0.22, L.doorH * 0.30, doorFaceZ + 0.003);
  doorOffset.add(statusBezel);
  statusBezelGeo.dispose();

  const statusLedGeo = makeRoundedBox(0.026, 0.010, 0.008, 0.003, 1, 2.2);
  const statusLed = markNamedPart(makeMesh('safe_status_led', statusLedGeo, matGlow, false));
  statusLed.position.set(L.doorCenterX + L.doorW * 0.22, L.doorH * 0.30, doorFaceZ + 0.008);
  doorOffset.add(statusLed);
  statusLedGeo.dispose();

  const matPlateDecal = makeCanvasDecal('mat_safe_nameplate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6C275';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AEGIS VAULT', w * 0.5, h * 0.40, w - 34);
    ctx2d.fillStyle = '#A8B4C2';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('SERIES 409-M', w * 0.5, h * 0.72, w - 34);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.42 });

  mountSurfaceDecal('safe_brand_nameplate', doorTrim, matPlateDecal, [L.doorW * 0.38, 0.044], {
    face: '+z',
    offsetUV: [-L.doorW * 0.14, L.doorH * 0.30],
    surfaceOffset: 0.0045,
    parent: doorOffset
  });

  // 5. Mechanical Combination Dial Assembly (Rotary Z Pivot)
  const dialX = L.doorCenterX - L.doorW * 0.14;
  const dialY = -0.022;

  const dialBezelGeo = makeLatheProfile([
    [0, 0], [L.rDial * 1.16, 0], [L.rDial * 1.18, 0.008],
    [L.rDial * 1.08, 0.016], [L.rDial * 0.94, 0.016], [0, 0.014]
  ], 24);
  dialBezelGeo.rotateX(Math.PI * 0.5);
  const dialBezel = makeMesh('safe_dial_bezel', dialBezelGeo, matSteel);
  dialBezel.position.set(dialX, dialY, doorFaceZ - 0.002);
  doorOffset.add(dialBezel);
  dialBezelGeo.dispose();

  const dialIndexGeo = makeRoundedBox(0.010, 0.018, 0.012, 0.003, 1, 2.2);
  const dialIndex = makeMesh('safe_dial_index_mark', dialIndexGeo, matBrass);
  dialIndex.position.set(dialX, dialY + L.rDial * 1.08, doorFaceZ + 0.012);
  doorOffset.add(dialIndex);
  dialIndexGeo.dispose();

  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', doorOffset, [dialX, dialY, doorFaceZ + 0.014], {
    role: 'rotary_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const dialOffset = makeOffsetGroup(dialPivot, 'dial_spin_offset', { rot: [0, 0, openAmount * 1.8] });

  const dialWheelGeo = makeLatheProfile([
    [0, 0], [L.rDial * 0.96, 0], [L.rDial, 0.008],
    [L.rDial * 0.94, 0.018], [L.rDial * 0.88, 0.020], [0, 0.020]
  ], 24);
  dialWheelGeo.rotateX(Math.PI * 0.5);
  const dialWheel = markNamedPart(makeMesh('safe_combination_dial', dialWheelGeo, matTrim));
  dialOffset.add(dialWheel);
  dialWheelGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_safe_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#1B2028';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#C8D2DC';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 40; i++) {
      const a = (i / 40) * Math.PI * 2 - Math.PI * 0.5;
      const major = i % 4 === 0;
      const r0 = major ? rad * 0.72 : rad * 0.82;
      const r1 = rad * 0.92;
      ctx2d.strokeStyle = major ? '#F4F7FA' : '#8A96A4';
      ctx2d.lineWidth = major ? 5 : 2.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let n = 0; n < 10; n++) {
      const a = (n / 10) * Math.PI * 2 - Math.PI * 0.5;
      const rx = cx + Math.cos(a) * rad * 0.56;
      const ry = cy + Math.sin(a) * rad * 0.56;
      ctx2d.fillText(String(n * 10), rx, ry, 44);
    }
    ctx2d.fillStyle = '#E04848';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - rad * 0.93);
    ctx2d.lineTo(cx - 10, cy - rad * 0.76);
    ctx2d.lineTo(cx + 10, cy - rad * 0.76);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.20 });

  mountSurfaceDecal('safe_dial_face', dialWheel, matDialDecal, [L.rDial * 1.66, L.rDial * 1.66], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045,
    parent: dialOffset
  });

  const dialKnobGeo = makeLatheProfile([
    [0, 0.018], [L.rDial * 0.34, 0.018], [L.rDial * 0.38, 0.028],
    [L.rDial * 0.34, 0.038], [L.rDial * 0.22, 0.042], [0, 0.042]
  ], 16);
  dialKnobGeo.rotateX(Math.PI * 0.5);
  const dialKnob = makeMesh('safe_dial_grip_knob', dialKnobGeo, matSteel);
  dialOffset.add(dialKnob);
  dialKnobGeo.dispose();

  // 6. Vault Handle Assembly (Tri-Spoke Spinner vs Heavy Drop Lever)
  const handleX = L.doorCenterX + L.doorW * 0.24;
  const handleY = -0.022;

  const escutcheonGeo = makeLatheProfile([
    [0, 0], [0.028, 0], [0.028, 0.008], [0.022, 0.014], [0, 0.014]
  ], 16);
  escutcheonGeo.rotateX(Math.PI * 0.5);
  const escutcheon = makeMesh('safe_handle_escutcheon', escutcheonGeo, matBrass);
  escutcheon.position.set(handleX, handleY, doorFaceZ - 0.002);
  doorOffset.add(escutcheon);
  escutcheonGeo.dispose();

  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', doorOffset, [handleX, handleY, doorFaceZ + 0.012], {
    role: 'lock_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-90, 90] }
  }));
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_turn_offset', { rot: [0, 0, -openAmount * 0.85] });

  const hubGeo = makeLatheProfile([
    [0, 0], [0.016, 0], [0.018, 0.018], [0.020, 0.030], [0.014, 0.036], [0, 0.036]
  ], 14);
  hubGeo.rotateX(Math.PI * 0.5);
  const hubMesh = markNamedPart(makeMesh('safe_handle_hub', hubGeo, matSteel));
  handleOffset.add(hubMesh);
  hubGeo.dispose();

  if (handleStyle === 'tri_spoke') {
    const spokeGeo = makeLatheProfile([
      [0, 0], [0.007, 0], [0.006, L.rHandle * 0.85], [0, L.rHandle * 0.85]
    ], 10);
    const tipGeo = new THREE.SphereGeometry(0.013, 10, 8);
    for (let si = 0; si < 3; si++) {
      const ang = (si * Math.PI * 2) / 3 + Math.PI * 0.16;
      const spoke = makeMesh(`safe_handle_spoke_${si + 1}`, spokeGeo, matSteel);
      spoke.position.set(0, 0, 0.024);
      spoke.rotation.z = ang;
      handleOffset.add(spoke);

      const tip = makeMesh(`safe_handle_tip_${si + 1}`, tipGeo, matBrass);
      tip.position.set(-Math.sin(ang) * L.rHandle * 0.88, Math.cos(ang) * L.rHandle * 0.88, 0.024);
      handleOffset.add(tip);
    }
    spokeGeo.dispose();
    tipGeo.dispose();
  } else {
    const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, L.rHandle * 1.45, 0.016, 0.006, 1, L.smooth));
    const leverArm = markNamedPart(makeMesh('safe_handle_lever_arm', leverArmGeo, matSteel));
    leverArm.position.set(0, -L.rHandle * 0.62, 0.024);
    handleOffset.add(leverArm);
    leverArmGeo.dispose();

    const leverGripGeo = makeRoundedBox(0.028, L.rHandle * 0.72, 0.022, 0.008, 1, 2.3);
    const leverGrip = makeMesh('safe_handle_lever_grip', leverGripGeo, matTrim);
    leverGrip.position.set(0, -L.rHandle * 0.96, 0.024);
    handleOffset.add(leverGrip);
    leverGripGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, -L.cavityH * 0.5 + 0.022, L.frontZ - L.cavityD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, shelfY + 0.012, L.frontZ - L.cavityD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.safeH * 0.5 + 0.011, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(bodyMesh, {
    name: 'col_safe_cabinet',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorSlab, {
    name: 'col_safe_door',
    type: 'box',
    parentNode: doorOffset,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}