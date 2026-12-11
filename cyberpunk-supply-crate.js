// Asset: cyberpunk_supply_crate | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'cyberpunk_supply_crate',
  name: 'Cyberpunk Supply Crate',
  pack: 'retro_tech',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['cyberpunk', 'crate', 'scifi', 'supply', 'neon', 'prop', 'loot'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside shock-foam cavity for cyberware pickups, ammo packs, or energy cores',
    top_stack: 'Top center of closed armored lid for stacking secondary crates or beacons',
    slot_1: 'Front-left tactical rail mount for scanner beacons or status tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arasaka_carbon',
      options: ['arasaka_carbon', 'militech_olive', 'neon_hazard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.98,
      min: 0.76,
      max: 1.24,
      step: 0.04
    },
    hasCyberPayload: {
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
      label: 'Carbon Tactical Crate',
      values: { colorway: 'arasaka_carbon', accentColor: '', crateWidth: 0.98, hasCyberPayload: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Case',
      values: { colorway: 'militech_olive', accentColor: '', crateWidth: 0.76, hasCyberPayload: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Open Armory Crate',
      values: { colorway: 'neon_hazard', accentColor: '', crateWidth: 1.24, hasCyberPayload: true, openAmount: 0.6, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Neon Cache',
      values: { colorway: 'arasaka_carbon', accentColor: '#00E5FF', crateWidth: 1.02, hasCyberPayload: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Cargo Box',
      values: { colorway: 'militech_olive', accentColor: '#FF9E2C', crateWidth: 1.12, hasCyberPayload: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cyberpunk_data_terminal',
    'neon_street_barricade',
    'plasma_battery_cell',
    'cyber_holo_signpost'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arasaka_carbon', 'militech_olive', 'neon_hazard'], 'arasaka_carbon');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.76, 1.24, 0.98);
  const hasCyberPayload = options.hasCyberPayload !== undefined ? Boolean(options.hasCyberPayload) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasCyberPayload, openAmount, nightMode, scale: scaleVal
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
    arasaka_carbon: { body: '#2E343E', trim: '#1F242C', steel: '#8B97A6', foam: '#252930', neon: '#00E5FF', stripe: '#FF3B6B' },
    militech_olive: { body: '#495446', trim: '#2B312A', steel: '#9AA3A8', foam: '#262A27', neon: '#FF9E2C', stripe: '#D4A24C' },
    neon_hazard:    { body: '#D49A2A', trim: '#252930', steel: '#B2BDC9', foam: '#22262C', neon: '#FF3B6B', stripe: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.arasaka_carbon;
  const neonHex = resolveHex(accentColor, pal.neon);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.40 * S;
  const baseD = 0.58 * S;
  const skidH = 0.048 * S;
  const wallT = 0.056 * S;
  const cavityD = baseH * 0.74;
  const cavityFloorY = skidH + baseH - cavityD;
  const lidH = 0.11 * S;
  const archH = 0.068 * S;
  const lidHingeY = skidH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const smoothK = roleProfile.smoothness || 2.5;
  const L = strictLayout({
    S, baseW, baseH, baseD, skidH, wallT, cavityD, cavityFloorY,
    lidH, archH, lidHingeY, lidHingeZ, smoothK
  });

  const matPolymer = makeMat('mat_crate_polymer', 'primary_surface', {
    color: pal.body, roughness: 0.78, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matCarbon = makeMat('mat_crate_carbon', 'secondary_trim', {
    color: pal.trim, roughness: 0.62, metalness: 0.14,
    microTexture: true, microKind: 'carbon_weave', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_crate_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matFoam = makeMat('mat_crate_foam', 'cloth_accent', {
    color: pal.foam, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_crate_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matNeon = makeMat('mat_crate_neon', 'emissive_core', {
    color: neonHex, roughness: 0.14, metalness: 0.16,
    emissive: neonHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: neonHex, dayEmissiveIntensity: 0.22,
    nightEmissive: neonHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  const matFrontStencil = makeCanvasDecal('mat_crate_front_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#E5A924';
    for (let i = 0; i < 6; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(12 + i * 24, h - 18);
      ctx2d.lineTo(24 + i * 24, h - 18);
      ctx2d.lineTo(18 + i * 24, h - 8);
      ctx2d.lineTo(6 + i * 24, h - 8);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#8B97A6';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6EDF5';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CYBER-07', 16, 40, w - 32);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('SEC // CARGO UNIT', 16, 68, w - 32);
  }, { width: 256, height: 112, roughness: 0.42, metalness: 0.15 });

  const matScreenDecal = makeCanvasDecal('mat_crate_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B131B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LOCK: ARMED', w * 0.5, 48, w - 28);
    ctx2d.fillStyle = '#3FB950';
    for (let i = 0; i < 6; i++) {
      ctx2d.fillRect(24 + i * 34, 68, 24, 24);
    }
  }, {
    width: 256, height: 112, roughness: 0.18, metalness: 0.10, transparent: false,
    emissive: neonHex, emissiveIntensity: nightMode ? 1.05 : 0.25,
    dayEmissive: neonHex, dayEmissiveIntensity: 0.25,
    nightEmissive: neonHex, nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });

  const matTopStencil = makeCanvasDecal('mat_crate_top_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5A924';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6EDF5';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MIL-SPEC // A7', w * 0.5, 58, w - 36);
    ctx2d.fillStyle = '#E5A924';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('KEEP SEALED - HIGH VOLTAGE', w * 0.5, 92, w - 36);
  }, { width: 256, height: 112, roughness: 0.45, metalness: 0.12 });

  const matRearStencil = makeCanvasDecal('mat_crate_rear_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('240V // AUX PORT', w * 0.5, 54, w - 24);
  }, { width: 256, height: 84, roughness: 0.46, metalness: 0.10 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arasaka_carbon;
    const nHex = rHex(applied.accentColor, p.neon);
    if (matByName.mat_crate_polymer) matByName.mat_crate_polymer.color.set(p.body);
    if (matByName.mat_crate_carbon) matByName.mat_crate_carbon.color.set(p.trim);
    if (matByName.mat_crate_steel) matByName.mat_crate_steel.color.set(p.steel);
    if (matByName.mat_crate_foam) matByName.mat_crate_foam.color.set(p.foam);
    if (matByName.mat_crate_neon) {
      matByName.mat_crate_neon.color.set(nHex);
      setDayEmissive(matByName.mat_crate_neon, nHex, 0.22);
      setNightEmissive(matByName.mat_crate_neon, nHex, 1.40);
    }
    if (matByName.mat_crate_screen_decal) {
      setDayEmissive(matByName.mat_crate_screen_decal, nHex, 0.25);
      setNightEmissive(matByName.mat_crate_screen_decal, nHex, 1.05);
    }
  });

  // Primary hollow crate base shell
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityD, 0.018 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base_shell', baseGeo, matPolymer));
  baseMesh.position.set(0, L.skidH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Heavy bottom forklift skid runners
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, L.skidH, L.baseD - 0.03 * S, 0.012 * S, 2, L.smoothK));
  for (const sx of [-1, 1]) {
    const skid = markNamedPart(makeMesh(`crate_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matCarbon));
    skid.position.set(sx * (L.baseW * 0.5 - 0.095 * S), L.skidH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  // 4 armored corner bumpers + chunky hex bolts
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.baseH + 0.012 * S, 0.068 * S, 0.014 * S, 2, L.smoothK));
  const rBolt = 0.011 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.016 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bumper = makeMesh(`crate_corner_guard_${tag}`, cornerGeo, matCarbon);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.skidH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(bumper);

      for (const [bi, byFrac] of [[1, 0.24], [2, 0.78]]) {
        const bolt = makeMesh(`crate_bolt_${tag}_${bi}`, boltGeo, matSteel);
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.skidH + L.baseH * byFrac, sz * (L.baseD * 0.5 + 0.020 * S));
        animGroup.add(bolt);
      }
    }
  }
  cornerGeo.dispose();
  boltGeo.dispose();

  // Front & back vertical armor ribs (4-view silhouette depth)
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.baseH - 0.04 * S, 0.024 * S, 0.008 * S, 2, L.smoothK));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rib = makeMesh(`crate_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ribGeo, matCarbon);
      rib.position.set(sx * L.baseW * 0.27, L.skidH + L.baseH * 0.5, sz * (L.baseD * 0.5 + 0.008 * S));
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  // Sculpted side grab-rail loops & mounting brackets
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.044 * S, 0.042 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const xWall = sx * (L.baseW * 0.5);
    const yBar = L.skidH + L.baseH * 0.54;
    const zHalf = L.baseD * 0.22;
    const barPts = [
      [xWall - sx * 0.014 * S, yBar, -zHalf],
      [xWall + sx * 0.036 * S, yBar, -zHalf],
      [xWall + sx * 0.042 * S, yBar, 0],
      [xWall + sx * 0.036 * S, yBar, zHalf],
      [xWall - sx * 0.014 * S, yBar, zHalf]
    ];
    const railGeo = makeTaperedTube(barPts, 0.013 * S, 14, 8, { profile: 'round' });
    const railMesh = markNamedPart(makeMesh(`crate_side_rail_${sideTag}`, railGeo, matSteel));
    animGroup.add(railMesh);
    railGeo.dispose();

    for (const [bi, bz] of [[1, -zHalf], [2, zHalf]]) {
      const br = makeMesh(`crate_rail_bracket_${sideTag}_${bi}`, bracketGeo, matCarbon);
      br.position.set(xWall + sx * 0.004 * S, yBar, bz);
      animGroup.add(br);
    }
  }
  bracketGeo.dispose();

  // Front biometric keypad & telemetry lock pod (+Z face)
  const lockPodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.125 * S, 0.068 * S], [0.125 * S, 0.068 * S], [0.105 * S, -0.068 * S], [-0.105 * S, -0.068 * S]],
    0.032 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }
  ));
  const lockPod = markNamedPart(makeMesh('crate_lock_pod', lockPodGeo, matCarbon));
  lockPod.position.set(0, L.skidH + L.baseH * 0.72, L.baseD * 0.5 + 0.010 * S);
  animGroup.add(lockPod);
  lockPodGeo.dispose();

  const statusBarGeo = makeRoundedBox(0.15 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const statusBar = markNamedPart(makeMesh('crate_status_strip', statusBarGeo, matNeon, false));
  statusBar.position.set(0, L.skidH + L.baseH * 0.72 + 0.044 * S, L.baseD * 0.5 + 0.028 * S);
  animGroup.add(statusBar);
  statusBarGeo.dispose();

  mountSurfaceDecal('crate_lock_screen', lockPod, matScreenDecal, [0.16 * S, 0.070 * S], {
    face: '+z',
    offsetUV: [0, -0.010 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const visorGeo = makeRoundedBox(0.172 * S, 0.080 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const visorMesh = makeMesh('crate_scanner_glass', visorGeo, matGlass, false);
  visorMesh.position.set(0, L.skidH + L.baseH * 0.72 - 0.010 * S, L.baseD * 0.5 + 0.034 * S);
  animGroup.add(visorMesh);
  visorGeo.dispose();

  mountSurfaceDecal('crate_front_stencil', baseMesh, matFrontStencil, [0.24 * S, 0.095 * S], {
    face: '+z',
    offsetUV: [0, -0.105 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Rear cooling vent, auxiliary conduit (asymmetric focal), & rear decal (-Z face)
  const rearVentGeo = makeRecessedPanel(0.24 * S, 0.14 * S, 0.026 * S, 0.022 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' });
  const rearVent = markNamedPart(makeMesh('crate_rear_vent', rearVentGeo, matCarbon));
  rearVent.position.set(0, L.skidH + L.baseH * 0.52, -L.baseD * 0.5 - 0.006 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const louverGeo = makeRoundedBox(0.18 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  for (const [li, ly] of [[1, -0.034], [2, 0], [3, 0.034]]) {
    const lv = makeMesh(`crate_rear_louver_${li}`, louverGeo, matSteel);
    lv.position.set(0, L.skidH + L.baseH * 0.52 + ly * S, -L.baseD * 0.5 - 0.014 * S);
    animGroup.add(lv);
  }
  louverGeo.dispose();

  // Asymmetric rear-left auxiliary power conduit & port
  const auxPortGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.082 * S, 0.026 * S, 0.008 * S, 1, 2.6));
  const auxPort = markNamedPart(makeMesh('crate_aux_port', auxPortGeo, matSteel));
  auxPort.position.set(-L.baseW * 0.36, L.skidH + L.baseH * 0.44, -L.baseD * 0.5 - 0.008 * S);
  animGroup.add(auxPort);
  auxPortGeo.dispose();

  const cablePts = [
    [-L.baseW * 0.36, L.skidH + L.baseH * 0.44, -L.baseD * 0.5 - 0.016 * S],
    [-L.baseW * 0.38, L.skidH + L.baseH * 0.24, -L.baseD * 0.5 - 0.032 * S],
    [-L.baseW * 0.28, L.skidH + L.baseH * 0.16, -L.baseD * 0.5 - 0.022 * S],
    [-L.baseW * 0.24, L.skidH + L.baseH * 0.22, -L.baseD * 0.5 + 0.010 * S]
  ];
  const cableGeo = makeTaperedTube(cablePts, 0.010 * S, 12, 7, { profile: 'round' });
  animGroup.add(makeMesh('crate_aux_conduit', cableGeo, matCarbon));
  cableGeo.dispose();

  mountSurfaceDecal('crate_rear_stencil', baseMesh, matRearStencil, [0.22 * S, 0.072 * S], {
    face: '-z',
    offsetUV: [0, -0.115 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Heavy rear hinge knuckles bridging base to lid_pivot
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.042 * S, 0.010 * S, 1, 2.8));
  const rPin = 0.012 * S;
  const pinGeo = new THREE.CylinderGeometry(rPin, rPin, 0.088 * S, 8);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hx = sx * (L.baseW * 0.30);
    const knuckle = makeMesh(`crate_hinge_knuckle_${tag}`, knuckleGeo, matSteel);
    knuckle.position.set(hx, L.lidHingeY - 0.010 * S, L.lidHingeZ - 0.008 * S);
    animGroup.add(knuckle);

    const pin = makeMesh(`crate_hinge_pin_${tag}`, pinGeo, matCarbon);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.004 * S);
    animGroup.add(pin);
  }
  knuckleGeo.dispose();
  pinGeo.dispose();

  // Interior shock-absorbing foam bed
  const innerW = L.baseW - L.wallT * 2 - 0.016 * S;
  const innerD = L.baseD - L.wallT * 2 - 0.016 * S;
  const foamH = 0.036 * S;
  const foamGeo = makeRoundedBox(innerW, foamH, innerD, 0.008 * S, 1, 2.4);
  const foamMesh = markNamedPart(makeMesh('crate_foam_liner', foamGeo, matFoam));
  foamMesh.position.set(0, L.cavityFloorY + foamH * 0.5, 0);
  animGroup.add(foamMesh);
  foamGeo.dispose();

  // Modular interior cyber payload (structure toggle)
  if (hasCyberPayload) {
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.cavityFloorY + foamH + 0.056 * S, -0.02 * S], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-180, 180] }
    }));

    const rCell = 0.044 * S;
    const cellLen = Math.min(innerD * 0.56, 0.24 * S);
    const cellShellGeo = makeLatheProfile([
      [0, -cellLen * 0.5],
      [rCell * 0.92, -cellLen * 0.5],
      [rCell, -cellLen * 0.42],
      [rCell, -cellLen * 0.26],
      [rCell * 0.78, -cellLen * 0.22],
      [rCell * 0.78, cellLen * 0.22],
      [rCell, cellLen * 0.26],
      [rCell, cellLen * 0.42],
      [rCell * 0.92, cellLen * 0.5],
      [0, cellLen * 0.5]
    ], 14, null, 38);

    const cellCoreGeo = makeLatheProfile([
      [0, -cellLen * 0.21],
      [rCell * 0.85, -cellLen * 0.21],
      [rCell * 0.85, cellLen * 0.21],
      [0, cellLen * 0.21]
    ], 12, null, 35);

    const cellSpan = Math.min(innerW * 0.62, 0.44 * S);
    for (const [ci, cx] of [[1, -cellSpan * 0.5], [2, 0], [3, cellSpan * 0.5]]) {
      const shell = makeMesh(`crate_power_cell_${ci}`, cellShellGeo, matSteel);
      shell.rotation.x = Math.PI * 0.5;
      shell.position.set(cx, 0, 0);
      corePivot.add(shell);

      const coreGlow = makeMesh(`crate_cell_core_${ci}`, cellCoreGeo, matNeon, false);
      coreGlow.rotation.x = Math.PI * 0.5;
      coreGlow.position.set(cx, 0, 0);
      corePivot.add(coreGlow);
    }
    cellShellGeo.dispose();
    cellCoreGeo.dispose();

    // Encrypted data shards tucked cleanly in front bay
    const shardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.048 * S, 0.022 * S], [0.036 * S, 0.022 * S], [0.048 * S, 0.008 * S], [0.048 * S, -0.022 * S], [-0.048 * S, -0.022 * S]],
      0.018 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    for (const [si, sx] of [[1, -innerW * 0.22], [2, innerW * 0.22]]) {
      const shard = makeMesh(`crate_data_shard_${si}`, shardGeo, matCarbon);
      shard.position.set(sx, L.cavityFloorY + foamH + 0.014 * S, innerD * 0.34);
      shard.rotation.y = si === 1 ? 0.14 : -0.18;
      animGroup.add(shard);
    }
    shardGeo.dispose();
  }

  // Articulated hollow hinged lid (Zeroed Rest Pose -> offset group for preview)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.94, L.lidH, L.baseD, L.baseD * 0.94, L.archH, {
    hollow: true, wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('crate_lid_shell', lidGeo, matPolymer));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Hollow armored strapping bands over lid
  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.072 * S, 0.068 * S, L.lidH + 0.016 * S, L.baseD + 0.024 * S, L.baseD * 0.94 + 0.024 * S, L.archH + 0.014 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [bi, bx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const band = makeMesh(`crate_lid_band_${bi}`, bandGeo, matCarbon);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  // 4 top-deck stacking alignment lugs + twin flank neon strips (top-down & night polish)
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.024 * S, 0.082 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lug = makeMesh(`crate_stack_lug_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lugGeo, matSteel);
      lug.position.set(sx * (L.baseW * 0.38), L.lidH + L.archH * 0.55, L.baseD * 0.5 + sz * (L.baseD * 0.34));
      lidOffset.add(lug);
    }
  }
  lugGeo.dispose();

  const lidNeonGeo = makeRoundedBox(0.014 * S, 0.014 * S, L.baseD * 0.44, 0.004 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const strip = makeMesh(`crate_lid_neon_${sx > 0 ? 'l' : 'r'}`, lidNeonGeo, matNeon, false);
    strip.position.set(sx * (L.baseW * 0.488), L.lidH * 0.72, L.baseD * 0.5);
    lidOffset.add(strip);
  }
  lidNeonGeo.dispose();

  // Dual front mechanical snap-clasp latches on lid lip
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.084 * S, 0.026 * S, 0.008 * S, 2, 2.8));
  for (const sx of [-1, 1]) {
    const clasp = markNamedPart(makeMesh(`crate_lid_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matSteel));
    clasp.position.set(sx * (L.baseW * 0.27), -0.014 * S, L.baseD + 0.018 * S);
    lidOffset.add(clasp);
  }
  claspGeo.dispose();

  mountSurfaceDecal('crate_top_stencil', lidMesh, matTopStencil, [0.34 * S, 0.14 * S], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.006 * S,
    parent: lidOffset
  });

  // Strongly-bound sockets & physics collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + foamH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.baseW * 0.34, L.skidH + L.baseH * 0.72, L.baseD * 0.5 + 0.016 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_crate_body',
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