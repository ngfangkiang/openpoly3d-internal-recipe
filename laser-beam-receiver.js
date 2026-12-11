// Asset: laser_beam_receiver | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Role: Interactive sci-fi laser collector & puzzle trigger with hinged prism bay, core pivot & calibration lever.

export const meta = {
  id: 'laser_beam_receiver',
  name: 'Laser Beam Receiver',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'laser_trigger', 'openable_hatch', 'customizable_colorway'],
  sceneTags: ['scifi', 'laser', 'receiver', 'puzzle', 'trigger', 'gameplay', 'lab', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top prism capacitor chamber for relic cores or status VFX',
    top_stack: 'Top center of hinged armored hood for stacking small props or beacons',
    custom_beam_target: 'Front optical collector lens center for incoming laser beam impact VFX',
    custom_power_out: 'Rear industrial conduit port for outgoing power cables or pipes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aperture_white',
      options: ['aperture_white', 'hazard_amber', 'stealth_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedestalHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.55,
      min: 0.35,
      max: 0.95,
      step: 0.05
    },
    hasStabilizerFins: {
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
      label: 'Aperture Test Receiver',
      values: { colorway: 'aperture_white', accentColor: '', pedestalHeight: 0.55, hasStabilizerFins: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Floor Relay',
      values: { colorway: 'stealth_obsidian', accentColor: '', pedestalHeight: 0.35, hasStabilizerFins: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Industrial Pylon',
      values: { colorway: 'hazard_amber', accentColor: '', pedestalHeight: 0.90, hasStabilizerFins: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Energized Beam Lock',
      values: { colorway: 'stealth_obsidian', accentColor: '#00E5FF', pedestalHeight: 0.60, hasStabilizerFins: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stripped Lab Sensor',
      values: { colorway: 'hazard_amber', accentColor: '#FF3B6B', pedestalHeight: 0.75, hasStabilizerFins: false, openAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'laser_beam_emitter',
    'optical_prism_cube',
    'weighted_floor_button',
    'security_barrier_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aperture_white', 'hazard_amber', 'stealth_obsidian'], 'aperture_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalHeight = clamp(options.pedestalHeight, 0.35, 0.95, 0.55);
  const hasStabilizerFins = options.hasStabilizerFins !== undefined ? Boolean(options.hasStabilizerFins) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pedestalHeight, hasStabilizerFins, openAmount, nightMode, scale: scaleVal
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
    aperture_white:   { shell: '#E2E7EE', chassis: '#3A424E', steel: '#A8B6C6', brass: '#D4A24C', core: '#00E5FF', beacon: '#FF3B6B' },
    hazard_amber:     { shell: '#D9932B', chassis: '#343A44', steel: '#B4C0CC', brass: '#687382', core: '#FF9E2C', beacon: '#FF3B6B' },
    stealth_obsidian: { shell: '#3F4754', chassis: '#232830', steel: '#8A96A6', brass: '#C79A4B', core: '#FF3B6B', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.aperture_white;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const plinthW = 0.64 * S;
  const plinthD = 0.64 * S;
  const plinthH = 0.082 * S;
  const collarH = 0.044 * S;
  const colH = pedestalHeight * S;
  const colBaseY = plinthH + collarH - 0.014 * S;
  const headW = 0.52 * S;
  const headH = 0.42 * S;
  const headD = 0.48 * S;
  const headBaseY = colBaseY + colH - 0.016 * S;
  const headCenterY = headBaseY + headH * 0.5;
  const lidH = 0.064 * S;
  const archH = 0.052 * S;
  const lidHingeY = headBaseY + headH;
  const lidHingeZ = -headD * 0.5;
  const rBezel = 0.165 * S;
  const rLens = 0.105 * S;
  const rDial = 0.066 * S;
  const rCanister = 0.052 * S;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);

  const L = strictLayout({
    S, plinthW, plinthD, plinthH, collarH, colH, colBaseY,
    headW, headH, headD, headBaseY, headCenterY,
    lidH, archH, lidHingeY, lidHingeZ,
    rBezel, rLens, rDial, rCanister, smooth, hasStabilizerFins
  });

  const matShell = makeMat('mat_receiver_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.46, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matChassis = makeMat('mat_receiver_chassis', 'secondary_trim', {
    color: pal.chassis, roughness: 0.78, metalness: 0.05,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_receiver_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_receiver_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_receiver_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.16,
    transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
  });
  const matCore = makeMat('mat_receiver_core', 'emissive_core', {
    color: coreHex, roughness: 0.14, metalness: 0.12,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });
  const matBeacon = makeMat('mat_receiver_beacon', 'emissive_core', {
    color: pal.beacon, roughness: 0.16, metalness: 0.10,
    emissive: pal.beacon, emissiveIntensity: nightMode ? 1.25 : 0.14,
    dayEmissive: pal.beacon, dayEmissiveIntensity: 0.14,
    nightEmissive: pal.beacon, nightEmissiveIntensity: 1.25
  });

  const matGaugeDecal = makeCanvasDecal('mat_receiver_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#18202A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#9BA8B8';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.72, Math.PI * 0.75, Math.PI * 1.85);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.72, Math.PI * 1.85, Math.PI * 2.25);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.54, cy - r * 0.32);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#E2E7EE';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MW-90', cx, cy + r * 0.58, r * 1.2);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.10 });

  const matStatusDecal = makeCanvasDecal('mat_receiver_status_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141B24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    for (let i = 0; i < 6; i++) {
      ctx2d.fillRect(24 + i * 34, 62, 24, 38);
    }
    ctx2d.fillStyle = '#E2E7EE';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('BEAM LOCK', 24, 44, w - 48);
  }, {
    width: 256, height: 128, transparent: false, roughness: 0.20, metalness: 0.08,
    emissive: coreHex, emissiveIntensity: nightMode ? 0.95 : 0.16,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.16,
    nightEmissive: coreHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matHazardDecal = makeCanvasDecal('mat_receiver_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x - 10, 26);
      ctx2d.lineTo(x - 28, 26);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CLASS 4 LASER', w * 0.5, 76, w - 28);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('RX-04 HIGH VOLTAGE', w * 0.5, 108, w - 28);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.06 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aperture_white;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_receiver_shell) matByName.mat_receiver_shell.color.set(p.shell);
    if (matByName.mat_receiver_chassis) matByName.mat_receiver_chassis.color.set(p.chassis);
    if (matByName.mat_receiver_steel) matByName.mat_receiver_steel.color.set(p.steel);
    if (matByName.mat_receiver_brass) matByName.mat_receiver_brass.color.set(p.brass);
    if (matByName.mat_receiver_core) {
      matByName.mat_receiver_core.color.set(cHex);
      setDayEmissive(matByName.mat_receiver_core, cHex, 0.22);
      setNightEmissive(matByName.mat_receiver_core, cHex, 1.40);
    }
    if (matByName.mat_receiver_beacon) {
      matByName.mat_receiver_beacon.color.set(p.beacon);
      setDayEmissive(matByName.mat_receiver_beacon, p.beacon, 0.14);
      setNightEmissive(matByName.mat_receiver_beacon, p.beacon, 1.25);
    }
    if (matByName.mat_receiver_status_decal) {
      setDayEmissive(matByName.mat_receiver_status_decal, cHex, 0.16);
      setNightEmissive(matByName.mat_receiver_status_decal, cHex, 0.95);
    }
  });

  // 1. Primary Base Plinth & Floor Anchors
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, 2, L.smooth, 0.92));
  const plinthMesh = markNamedPart(makeMesh('receiver_base_plinth', plinthGeo, matChassis));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.72, L.collarH, L.plinthD * 0.72, 0.016 * S, 2, L.smooth, 0.94));
  const collarMesh = makeMesh('receiver_plinth_collar', collarGeo, matShell);
  collarMesh.position.set(0, L.plinthH + L.collarH * 0.5 - 0.008 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.048 * S, 0.12 * S, 0.014 * S, 1, 2.5));
  const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.022 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.plinthW * 0.5 - 0.036 * S);
      const fz = sz * (L.plinthD * 0.5 - 0.036 * S);
      const foot = makeMesh(`receiver_anchor_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSteel);
      foot.position.set(fx, 0.024 * S, fz);
      animGroup.add(foot);
      const bolt = makeMesh(`receiver_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(fx, 0.052 * S, fz);
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  boltGeo.dispose();

  // 2. Pedestal Pylon, Ribs, Support Struts & Rear Conduit
  const colGeo = makeRoundedBox(0.28 * S, L.colH, 0.30 * S, 0.028 * S, 2, L.smooth, 0.90);
  const colMesh = markNamedPart(makeMesh('receiver_pedestal_column', colGeo, matChassis));
  colMesh.position.set(0, L.colBaseY + L.colH * 0.5, 0);
  animGroup.add(colMesh);
  colGeo.dispose();

  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.colH * 0.86, 0.036 * S, 0.010 * S, 1, 2.5));
  for (const sz of [-1, 1]) {
    const spine = makeMesh(`receiver_column_rib_${sz > 0 ? 'f' : 'b'}`, spineGeo, matShell);
    spine.position.set(0, L.colBaseY + L.colH * 0.5, sz * 0.148 * S);
    animGroup.add(spine);
  }
  spineGeo.dispose();

  const upperCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.054 * S, 0.36 * S, 0.014 * S, 1, 2.5));
  const upperCollar = makeMesh('receiver_head_mount_collar', upperCollarGeo, matSteel);
  upperCollar.position.set(0, L.headBaseY - 0.008 * S, 0);
  animGroup.add(upperCollar);
  upperCollarGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `receiver_pedestal_strut_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.24 * S, L.plinthH * 0.72, 0],
      [sx * 0.12 * S, L.colBaseY + L.colH * 0.68, 0],
      [0.024 * S, 0.020 * S],
      matSteel,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const cablePts = [
    [0, L.plinthH * 0.65, -L.plinthD * 0.34],
    [0, L.colBaseY + L.colH * 0.35, -0.22 * S],
    [0, L.colBaseY + L.colH * 0.78, -0.21 * S],
    [0, L.headBaseY + 0.09 * S, -L.headD * 0.44]
  ];
  const cableGeo = makeTaperedTube(cablePts, [0.024 * S, 0.022 * S, 0.022 * S, 0.024 * S], 14, 8, { profile: 'round' });
  const cableMesh = makeMesh('receiver_rear_conduit', cableGeo, matBrass);
  animGroup.add(cableMesh);
  cableGeo.dispose();

  // 3. Receiver Main Head Housing (True Hollow Top Chamber)
  const headGeo = makeRecessedPanel(L.headW, L.headH, L.headD, 0.058 * S, L.headH * 0.56, 0.018 * S, { upAxis: '+y' });
  const headMesh = markNamedPart(makeMesh('receiver_head_housing', headGeo, matShell));
  headMesh.position.set(0, L.headCenterY, 0);
  animGroup.add(headMesh);
  headGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, L.headH * 0.94, 0.054 * S, 0.012 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`receiver_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matChassis);
      bumper.position.set(sx * (L.headW * 0.5 - 0.014 * S), L.headCenterY, sz * (L.headD * 0.5 - 0.014 * S));
      animGroup.add(bumper);
      const rivet = makeMesh(`receiver_head_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.headW * 0.5 - 0.010 * S), L.headCenterY + L.headH * 0.34, sz * (L.headD * 0.5 + 0.012 * S));
      animGroup.add(rivet);
    }
  }
  bumperGeo.dispose();
  rivetGeo.dispose();

  // 4. Front Optical Laser Collector & Core Pivot (+Z)
  const bezelSegs = lodSeg(20, 12);
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S],
    [L.rBezel, -0.022 * S],
    [L.rBezel * 1.04, 0.012 * S],
    [L.rBezel * 0.96, 0.058 * S],
    [L.rBezel * 0.76, 0.058 * S],
    [L.rBezel * 0.68, 0.024 * S],
    [0, 0.024 * S]
  ], bezelSegs));
  const bezelMesh = markNamedPart(makeMesh('receiver_collector_bezel', bezelGeo, matSteel));
  bezelMesh.rotation.x = Math.PI * 0.5;
  bezelMesh.position.set(0, L.headCenterY, L.headD * 0.5);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const dishGeo = makeLatheProfile([
    [0, 0],
    [L.rLens * 1.12, 0],
    [L.rLens * 1.08, 0.018 * S],
    [L.rLens * 0.86, 0.024 * S],
    [L.rLens * 0.62, 0.012 * S],
    [0, 0.008 * S]
  ], bezelSegs);
  const dishMesh = makeMesh('receiver_collector_dish', dishGeo, matChassis);
  dishMesh.rotation.x = Math.PI * 0.5;
  dishMesh.position.set(0, L.headCenterY, L.headD * 0.5 + 0.020 * S);
  animGroup.add(dishMesh);
  dishGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headCenterY, L.headD * 0.5 + 0.036 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    idleMotion: { spinRpm: 16, spinAxis: 'z' }
  }));

  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  const coreCrystal = markNamedPart(makeMesh('receiver_collector_core', coreCrystalGeo, matCore, false));
  coreCrystal.scale.set(1.0, 1.0, 0.65);
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const coreRingGeo = new THREE.TorusGeometry(L.rLens * 0.84, 0.012 * S, 8, lodSeg(18, 12));
  const coreRing = makeMesh('receiver_collector_ring', coreRingGeo, matCore, false);
  coreRing.position.set(0, 0, 0.006 * S);
  corePivot.add(coreRing);
  coreRingGeo.dispose();

  const lensGeo = makeLatheProfile([
    [0, 0],
    [L.rLens, 0],
    [L.rLens * 0.92, 0.016 * S],
    [L.rLens * 0.68, 0.034 * S],
    [L.rLens * 0.32, 0.044 * S],
    [0, 0.048 * S]
  ], bezelSegs);
  const lensMesh = markNamedPart(makeMesh('receiver_collector_lens', lensGeo, matGlass, false));
  lensMesh.rotation.x = Math.PI * 0.5;
  lensMesh.position.set(0, L.headCenterY, L.headD * 0.5 + 0.034 * S);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  // 3 Cantilevered Optical Alignment Prongs around Aperture
  const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, -0.018 * S], [0.095 * S, -0.012 * S], [0.105 * S, 0.012 * S], [0.022 * S, 0.024 * S], [0, 0.020 * S]],
    0.024 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const tipPinGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.028 * S, 8);
  const prongAngles = [Math.PI / 6, (5 * Math.PI) / 6, -Math.PI / 2];
  for (const [pIdx, ang] of prongAngles.entries()) {
    const px = Math.cos(ang) * (L.rBezel * 0.92);
    const py = Math.sin(ang) * (L.rBezel * 0.92);
    const prongHolder = new THREE.Group();
    prongHolder.name = `receiver_prong_holder_${pIdx + 1}`;
    prongHolder.position.set(px, L.headCenterY + py, L.headD * 0.5 + 0.024 * S);
    prongHolder.rotation.z = ang - Math.PI * 0.5;
    const prong = makeMesh(`receiver_alignment_prong_${pIdx + 1}`, prongGeo, matShell);
    prongHolder.add(prong);
    const tipPin = makeMesh(`receiver_prong_pin_${pIdx + 1}`, tipPinGeo, matBrass);
    tipPin.rotation.x = Math.PI * 0.5;
    tipPin.position.set(0, 0, 0.092 * S);
    prongHolder.add(tipPin);
    animGroup.add(prongHolder);
  }
  prongGeo.dispose();
  tipPinGeo.dispose();

  // 5. Interior Top Capacitor Prism & Induction Coils (Revealed when Lid Opens)
  const innerFloorY = L.headBaseY + L.headH * 0.44;
  const prismGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
  const prismMesh = markNamedPart(makeMesh('receiver_interior_prism', prismGeo, matCore, false));
  prismMesh.position.set(0, innerFloorY + 0.072 * S, 0);
  prismMesh.rotation.y = Math.PI * 0.25;
  animGroup.add(prismMesh);
  prismGeo.dispose();

  const coilGeo = makeLatheProfile([
    [0, 0],
    [0.044 * S, 0],
    [0.044 * S, 0.014 * S],
    [0.032 * S, 0.018 * S],
    [0.032 * S, 0.078 * S],
    [0.044 * S, 0.082 * S],
    [0.044 * S, 0.096 * S],
    [0, 0.096 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const coil = makeMesh(`receiver_induction_coil_${sx > 0 ? 'l' : 'r'}`, coilGeo, matBrass);
    coil.position.set(sx * 0.125 * S, innerFloorY - 0.008 * S, 0);
    animGroup.add(coil);
  }
  coilGeo.dispose();

  // 6. Hinged Top Armored Shutter / Maintenance Hood (lid_pivot at upper-rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.headW * 0.98, L.headW * 0.86, L.lidH, L.headD * 0.98, L.headD * 0.86, L.archH, {
    hollow: true, wallThickness: 0.024 * S
  });
  const lidMesh = markNamedPart(makeMesh('receiver_top_hood', lidGeo, matShell));
  lidMesh.position.set(0, L.lidH * 0.5, L.headD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRibGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(0.052 * S, 0.048 * S, L.lidH + 0.012 * S, L.headD + 0.016 * S, L.headD * 0.88 + 0.016 * S, L.archH + 0.010 * S, {
    hollow: true, wallThickness: 0.018 * S
  }));
  for (const [rIdx, rx] of [[1, -L.headW * 0.28], [2, L.headW * 0.28]]) {
    const rib = makeMesh(`receiver_hood_rib_${rIdx}`, lidRibGeo, matChassis);
    rib.position.set(rx, L.lidH * 0.5, L.headD * 0.5);
    lidOffset.add(rib);
  }
  lidRibGeo.dispose();

  const screenPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.026 * S, 0.125 * S, 0.006 * S, 1, 2.4));
  const screenPad = markNamedPart(makeMesh('receiver_top_display_pad', screenPadGeo, matChassis));
  screenPad.position.set(0, L.lidH + L.archH - 0.004 * S, L.headD * 0.5);
  lidOffset.add(screenPad);
  screenPadGeo.dispose();

  mountSurfaceDecal('receiver_top_status_decal', screenPad, matStatusDecal, [0.18 * S, 0.092 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const beaconBaseGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.032 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 12);
  const beaconBase = makeMesh('receiver_beacon_base', beaconBaseGeo, matSteel);
  beaconBase.position.set(0.14 * S, L.lidH + L.archH - 0.016 * S, L.headD * 0.24);
  lidOffset.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.024 * S, 0.018 * S],
    [0.014 * S, 0.032 * S],
    [0, 0.036 * S]
  ], 12);
  const beaconDome = markNamedPart(makeMesh('receiver_status_beacon', beaconDomeGeo, matBeacon, false));
  beaconDome.position.set(0.14 * S, L.lidH + L.archH + 0.002 * S, L.headD * 0.24);
  lidOffset.add(beaconDome);
  beaconDomeGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.064 * S, 0.026 * S, 0.008 * S, 1, 2.5));
  const latch = makeMesh('receiver_hood_latch', latchGeo, matBrass);
  latch.position.set(0, -0.004 * S, L.headD + 0.006 * S);
  lidOffset.add(latch);
  latchGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.072 * S, 8);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`receiver_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingePinGeo, matSteel);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * L.headW * 0.28, L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  hingePinGeo.dispose();

  // 7. Right Side (-X) Calibration Lever (Asymmetric Hero Affordance)
  const leverHubGeo = makeLatheProfile([
    [0, -0.018 * S],
    [0.056 * S, -0.018 * S],
    [0.052 * S, 0.028 * S],
    [0, 0.028 * S]
  ], 12);
  const leverHub = makeMesh('receiver_lever_hub', leverHubGeo, matSteel);
  leverHub.rotation.z = Math.PI * 0.5;
  leverHub.position.set(-L.headW * 0.5, L.headCenterY, 0);
  animGroup.add(leverHub);
  leverHubGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.headW * 0.5 - 0.022 * S, L.headCenterY, 0], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [-(openAmount - 0.5) * 0.72, 0, 0] });

  makeStrutBetween('receiver_lever_arm', [0, 0, 0], [-0.036 * S, 0.14 * S, 0.02 * S], [0.014 * S, 0.012 * S], matSteel, {
    embed: 0.012 * S, radialSeg: 8, parent: leverOffset
  });
  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.036 * S, 0.036 * S, 0.012 * S, 1, 2.4));
  const gripMesh = markNamedPart(makeMesh('receiver_lever_grip', gripGeo, matBrass));
  gripMesh.position.set(-0.044 * S, 0.145 * S, 0.022 * S);
  leverOffset.add(gripMesh);
  gripGeo.dispose();

  // 8. Left Side (+X) Recessed Diagnostic Panel & Circular Power Gauge
  const sidePanelGeo = makeRecessedPanel(0.042 * S, 0.22 * S, 0.26 * S, 0.022 * S, 0.020 * S, 0.007 * S, { upAxis: '+x' });
  const sidePanel = markNamedPart(makeMesh('receiver_side_panel', sidePanelGeo, matChassis));
  sidePanel.position.set(L.headW * 0.5 + 0.012 * S, L.headCenterY, 0);
  animGroup.add(sidePanel);
  sidePanelGeo.dispose();

  const dialBezelGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rDial * 1.12, -0.012 * S],
    [L.rDial * 1.12, 0.018 * S],
    [L.rDial, 0.022 * S],
    [0, 0.022 * S]
  ], 16);
  const dialBezel = makeMesh('receiver_side_dial', dialBezelGeo, matSteel);
  dialBezel.rotation.z = -Math.PI * 0.5;
  dialBezel.position.set(L.headW * 0.5 + 0.016 * S, L.headCenterY, 0);
  animGroup.add(dialBezel);
  dialBezelGeo.dispose();

  mountSurfaceDecal('receiver_dial_face', dialBezel, matGaugeDecal, [L.rDial * 1.80, L.rDial * 1.80], {
    face: '+x',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 9. Rear (-Z) Junction Box, Louvers, Hazard Decal & Power Coupler
  const rearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.28 * S, 0.072 * S, 0.014 * S, 1, 2.5));
  const rearBox = markNamedPart(makeMesh('receiver_rear_junction', rearBoxGeo, matChassis));
  rearBox.position.set(0, L.headCenterY, -L.headD * 0.5 - 0.026 * S);
  animGroup.add(rearBox);
  rearBoxGeo.dispose();

  mountSurfaceDecal('receiver_rear_hazard_decal', rearBox, matHazardDecal, [0.24 * S, 0.11 * S], {
    face: '-z',
    offsetUV: [0, 0.048 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const couplerGeo = makeLatheProfile([
    [0, -0.018 * S],
    [0.048 * S, -0.018 * S],
    [0.048 * S, 0.018 * S],
    [0.036 * S, 0.022 * S],
    [0.036 * S, 0.056 * S],
    [0.044 * S, 0.062 * S],
    [0, 0.062 * S]
  ], 12);
  const couplerMesh = markNamedPart(makeMesh('receiver_power_coupler', couplerGeo, matBrass));
  couplerMesh.rotation.x = -Math.PI * 0.5;
  couplerMesh.position.set(0, L.headCenterY - 0.068 * S, -L.headD * 0.5 - 0.056 * S);
  animGroup.add(couplerMesh);
  couplerGeo.dispose();

  // 10. Conditional Structure: Stabilizer Cooling Fins & Rear Capacitor Cells
  if (L.hasStabilizerFins) {
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, -0.012 * S], [0.095 * S, -0.008 * S], [0.082 * S, 0.014 * S], [0, 0.016 * S]],
      0.24 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
    ));
    for (const sx of [-1, 1]) {
      for (const [fIdx, fy] of [[1, -0.115], [2, -0.065], [3, -0.015]]) {
        const fin = makeMesh(`receiver_cooling_fin_${sx > 0 ? 'l' : 'r'}_${fIdx}`, finGeo, matSteel);
        fin.position.set(sx * (L.headW * 0.5 - 0.012 * S), L.headCenterY + fy * S, 0);
        if (sx < 0) fin.rotation.y = Math.PI;
        animGroup.add(fin);
      }
    }
    finGeo.dispose();

    const canGeo = makeLatheProfile([
      [0, 0],
      [L.rCanister * 0.92, 0],
      [L.rCanister, 0.016 * S],
      [L.rCanister, 0.21 * S],
      [L.rCanister * 0.86, 0.24 * S],
      [0, 0.24 * S]
    ], 14);
    const canRingGeo = new THREE.TorusGeometry(L.rCanister * 1.02, 0.009 * S, 6, 14);
    for (const sx of [-1, 1]) {
      const cx = sx * 0.215 * S;
      const cz = -L.headD * 0.5 - 0.058 * S;
      const cy = L.headCenterY - 0.12 * S;
      const can = makeMesh(`receiver_capacitor_${sx > 0 ? 'l' : 'r'}`, canGeo, matSteel);
      can.position.set(cx, cy, cz);
      animGroup.add(can);

      const glowRing = makeMesh(`receiver_capacitor_ring_${sx > 0 ? 'l' : 'r'}`, canRingGeo, matCore, false);
      glowRing.rotation.x = Math.PI * 0.5;
      glowRing.position.set(cx, cy + 0.16 * S, cz);
      animGroup.add(glowRing);

      makeStrutBetween(
        `receiver_cap_clamp_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.14 * S, L.headCenterY, -L.headD * 0.5 + 0.01 * S],
        [cx, L.headCenterY, cz],
        [0.016 * S, 0.016 * S],
        matChassis,
        { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
      );
    }
    canGeo.dispose();
    canRingGeo.dispose();
  }

  // 11. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, innerFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.016 * S, L.headD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('custom_beam_target', animGroup, [0, L.headCenterY, L.headD * 0.5 + 0.084 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('custom_power_out', animGroup, [0, L.headCenterY - 0.068 * S, -L.headD * 0.5 - 0.118 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_receiver_body',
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