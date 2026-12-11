// Asset: card_safe_box | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Electronic keycard security safe box with hollow vault cavity, hinged armored door, RFID reader & card organizer tray.
// Rig: hinge_mechanism (door_l_pivot, lever_pivot) | Sockets: interior_socket, slot_1, top_stack.

export const meta = {
  id: 'card_safe_box',
  name: 'Card Safe Box',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'keycard_lock', 'customizable_colorway'],
  sceneTags: ['safe', 'vault', 'keycard', 'security', 'container', 'prop', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower vault compartment for card packs, cash stacks, or quest pickups',
    slot_1: 'Upper interior divider shelf slot for small collectibles or security chips',
    top_stack: 'Top surface of the safe box for stacking scanners, keycards, or desk props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'slate_vault',
      options: ['slate_vault', 'arctic_bank', 'obsidian_tac']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    safeWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.86,
      step: 0.04
    },
    hasCardTray: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Slate Keycard Vault',
      values: { colorway: 'slate_vault', accentColor: '', safeWidth: 0.62, hasCardTray: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Safe',
      values: { colorway: 'arctic_bank', accentColor: '', safeWidth: 0.48, hasCardTray: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Tactical Vault',
      values: { colorway: 'obsidian_tac', accentColor: '#FF9E2C', safeWidth: 0.86, hasCardTray: true, openAmount: 0.6, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Active Scanner',
      values: { colorway: 'obsidian_tac', accentColor: '#00E5FF', safeWidth: 0.66, hasCardTray: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Bank Strongbox',
      values: { colorway: 'arctic_bank', accentColor: '#3FB950', safeWidth: 0.78, hasCardTray: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'security_keycard_pass',
    'biometric_wall_terminal',
    'portable_cash_case',
    'laser_tripwire_emitter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['slate_vault', 'arctic_bank', 'obsidian_tac'], 'slate_vault');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const safeWidth = clamp(options.safeWidth, 0.48, 0.86, 0.62);
  const hasCardTray = options.hasCardTray !== undefined ? Boolean(options.hasCardTray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, safeWidth, hasCardTray, openAmount, nightMode, scale: scaleVal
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
    slate_vault:  { body: '#495464', trim: '#2A3038', metal: '#B8C4D0', brass: '#D4A24C', velvet: '#2E435B', card: '#F4F7FA', led: '#00E5FF' },
    arctic_bank:  { body: '#DCE3EC', trim: '#3D4856', metal: '#9AA8B8', brass: '#D9A74A', velvet: '#274E42', card: '#2F6FD6', led: '#3FB950' },
    obsidian_tac: { body: '#2E333B', trim: '#1E2228', metal: '#8E99A8', brass: '#E09B38', velvet: '#522B35', card: '#FFF6E5', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.slate_vault;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const safeW = safeWidth * S;
  const safeH = 0.56 * S;
  const safeD = 0.48 * S;
  const footH = 0.036 * S;
  const wallT = 0.048 * S;
  const recessDepth = safeD - wallT;
  const capH = 0.024 * S;
  const doorW = safeW - wallT * 1.50;
  const doorH = safeH - wallT * 1.50;
  const doorD = 0.054 * S;
  const hingeX = -doorW * 0.5 - 0.004 * S;
  const hingeY = footH + safeH * 0.5;
  const hingeZ = safeD * 0.5 + 0.006 * S;
  const innerW = safeW - wallT * 2.0 - 0.016 * S;
  const innerH = safeH - wallT * 2.0 - 0.016 * S;
  const innerD = recessDepth - 0.024 * S;
  const shelfY = footH + safeH * 0.52;
  const rHinge = 0.018 * S;
  const rBolt = 0.014 * S;
  const rRivet = 0.009 * S;

  const L = strictLayout({
    S, safeW, safeH, safeD, footH, wallT, recessDepth, capH,
    doorW, doorH, doorD, hingeX, hingeY, hingeZ,
    innerW, innerH, innerD, shelfY, rHinge, rBolt, rRivet
  });

  const smoothVal = clamp(roleProfile?.smoothness, 2.2, 2.55, 2.38);

  const matBody = makeMat('mat_safe_body', 'primary_surface', {
    color: pal.body, roughness: 0.48, metalness: 0.22, hdrMetalness: 0.50,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_safe_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.04,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_safe_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_safe_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matVelvet = makeMat('mat_safe_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matCard = makeMat('mat_safe_card', 'secondary_trim', {
    color: pal.card, roughness: 0.34, metalness: 0.06
  });
  const matGlass = makeMat('mat_reader_glass', 'glass_clear', {
    color: '#AEE4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matLed = makeMat('mat_safe_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.slate_vault;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_safe_body) matByName.mat_safe_body.color.set(p.body);
    if (matByName.mat_safe_trim) matByName.mat_safe_trim.color.set(p.trim);
    if (matByName.mat_safe_metal) matByName.mat_safe_metal.color.set(p.metal);
    if (matByName.mat_safe_brass) matByName.mat_safe_brass.color.set(p.brass);
    if (matByName.mat_safe_velvet) matByName.mat_safe_velvet.color.set(p.velvet);
    if (matByName.mat_safe_card) matByName.mat_safe_card.color.set(p.card);
    if (matByName.mat_safe_led) {
      matByName.mat_safe_led.color.set(lHex);
      setDayEmissive(matByName.mat_safe_led, lHex, 0.28);
      setNightEmissive(matByName.mat_safe_led, lHex, 1.45);
    }
  });

  // ---- Primary Vault Body (True Hollow Cavity Opening +Z) ----
  const bodyGeo = makeRecessedPanel(L.safeW, L.safeH, L.safeD, L.wallT, L.recessDepth, 0.022 * S, { upAxis: '+z' });
  const bodyMesh = markNamedPart(makeMesh('safe_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.footH + L.safeH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Top stepped armor cap & recessed top tray frame (top-down detail)
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.safeW - 0.036 * S, L.capH, L.safeD - 0.036 * S, 0.010 * S, 2, smoothVal));
  const capMesh = markNamedPart(makeMesh('safe_top_cap', capGeo, matBody));
  capMesh.position.set(0, L.footH + L.safeH + L.capH * 0.42, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const topTrimGeo = makeRecessedPanel(L.safeW * 0.72, 0.016 * S, L.safeD * 0.68, 0.024 * S, 0.010 * S, 0.005 * S, { upAxis: '+y' });
  const topTrim = makeMesh('safe_top_tray_bezel', topTrimGeo, matTrim);
  topTrim.position.set(0, L.footH + L.safeH + L.capH - 0.002 * S, -0.010 * S);
  animGroup.add(topTrim);
  topTrimGeo.dispose();

  const matTopBadge = makeCanvasDecal('mat_safe_top_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VAULT-X // RFID CLASS-4', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('safe_top_serial_badge', capMesh, matTopBadge, [L.safeW * 0.46, 0.072 * S], {
    face: '+y',
    offsetUV: [0, -L.safeD * 0.34],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Leveling feet, protective corner bumper guards, side grip ribs, and rivets
  const footGeo = makeLatheProfile([
    [0, 0], [0.046 * S, 0], [0.048 * S, 0.014 * S],
    [0.036 * S, 0.026 * S], [0.038 * S, L.footH + 0.010 * S], [0, L.footH + 0.010 * S]
  ], 12);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.safeH - 0.024 * S, 0.042 * S, 0.010 * S, 2, smoothVal));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`safe_foot_${tag}`, footGeo, matTrim);
      foot.position.set(sx * (L.safeW * 0.5 - 0.076 * S), 0, sz * (L.safeD * 0.5 - 0.076 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`safe_corner_guard_${tag}`, bumperGeo, matTrim);
      bumper.position.set(sx * (L.safeW * 0.5 - 0.010 * S), L.footH + L.safeH * 0.5, sz * (L.safeD * 0.5 - 0.010 * S));
      animGroup.add(bumper);

      for (const ry of [0.16, 0.84]) {
        const rivet = makeMesh(`safe_rivet_${tag}_${ry > 0.5 ? 't' : 'b'}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.safeW * 0.5 + 0.008 * S), L.footH + L.safeH * ry, sz * (L.safeD * 0.5 - 0.014 * S));
        animGroup.add(rivet);
      }
    }

    const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, L.safeH * 0.54, L.safeD * 0.54, 0.007 * S, 1, 2.5));
    const sideRib = makeMesh(`safe_side_rib_${sx > 0 ? 'l' : 'r'}`, sideRibGeo, matMetal);
    sideRib.position.set(sx * (L.safeW * 0.5 + 0.002 * S), L.footH + L.safeH * 0.5, -0.010 * S);
    animGroup.add(sideRib);
    sideRibGeo.dispose();
  }
  footGeo.dispose();
  bumperGeo.dispose();
  rivetGeo.dispose();

  // Rear service vent bay & anti-theft cable anchor (back-3/4 detail)
  const rearPanelGeo = makeRecessedPanel(L.safeW * 0.58, L.safeH * 0.44, 0.026 * S, 0.022 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('safe_rear_service_bay', rearPanelGeo, matTrim));
  rearPanel.position.set(0, L.footH + L.safeH * 0.52, -L.safeD * 0.5 - 0.008 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const louverGeo = makeRoundedBox(L.safeW * 0.44, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`safe_rear_louver_${i + 1}`, louverGeo, matMetal);
    louver.position.set(0, L.footH + L.safeH * (0.40 + i * 0.075), -L.safeD * 0.5 - 0.014 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const anchorLoop = makeMesh('safe_rear_cable_anchor', new THREE.TorusGeometry(0.026 * S, 0.008 * S, 8, 14), matMetal);
  anchorLoop.position.set(L.safeW * 0.28, L.footH + L.safeH * 0.20, -L.safeD * 0.5 - 0.016 * S);
  animGroup.add(anchorLoop);

  // ---- Interior Velvet Lining & Structure Knob (hasCardTray) ----
  const innerFloorGeo = makeRoundedBox(L.innerW, 0.014 * S, L.innerD, 0.004 * S, 1, 2.4);
  const innerFloor = makeMesh('safe_inner_velvet_floor', innerFloorGeo, matVelvet);
  innerFloor.position.set(0, L.footH + L.wallT + 0.008 * S, -0.012 * S);
  animGroup.add(innerFloor);
  innerFloorGeo.dispose();

  const innerBackGeo = makeRoundedBox(L.innerW, L.innerH, 0.012 * S, 0.004 * S, 1, 2.4);
  const innerBack = makeMesh('safe_inner_velvet_back', innerBackGeo, matVelvet);
  innerBack.position.set(0, L.footH + L.safeH * 0.5, -L.safeD * 0.5 + L.wallT + 0.008 * S);
  animGroup.add(innerBack);
  innerBackGeo.dispose();

  if (hasCardTray) {
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.008 * S, 0.018 * S, L.innerD * 0.88, 0.005 * S, 1, 2.5));
    const shelfMesh = markNamedPart(makeMesh('safe_inner_shelf', shelfGeo, matMetal));
    shelfMesh.position.set(0, L.shelfY, -0.026 * S);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    const trayGeo = makeRecessedPanel(L.innerW * 0.88, 0.036 * S, L.innerD * 0.78, 0.016 * S, 0.024 * S, 0.005 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('safe_card_organizer_tray', trayGeo, matVelvet));
    trayMesh.position.set(0, L.footH + L.wallT + 0.030 * S, -0.018 * S);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const stackGeo = makeRoundedBox(0.088 * S, 0.044 * S, 0.128 * S, 0.006 * S, 1, 2.4);
    const bandGeo = makeRoundedBox(0.094 * S, 0.048 * S, 0.022 * S, 0.004 * S, 1, 2.4);
    for (const [idx, sx] of [[1, -L.innerW * 0.22], [2, L.innerW * 0.22]]) {
      const stack = makeMesh(`safe_card_stack_${idx}`, stackGeo, matCard);
      stack.position.set(sx, L.footH + L.wallT + 0.046 * S, -0.018 * S);
      animGroup.add(stack);

      const band = makeMesh(`safe_card_band_${idx}`, bandGeo, matBrass);
      band.position.set(sx, L.footH + L.wallT + 0.046 * S, -0.018 * S);
      animGroup.add(band);
    }
    stackGeo.dispose();
    bandGeo.dispose();

    const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.150 * S, 0.018 * S, 0.006 * S, 1, 2.5));
    const slabMesh = makeMesh('safe_hero_card_slab', slabGeo, matCard);
    slabMesh.position.set(-L.innerW * 0.14, L.shelfY + 0.080 * S, -0.040 * S);
    slabMesh.rotation.x = -0.22;
    animGroup.add(slabMesh);
    slabGeo.dispose();

    const chipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.018 * S, 0.086 * S, 0.005 * S, 1, 2.5));
    const chipMesh = makeMesh('safe_gold_data_module', chipGeo, matBrass);
    chipMesh.position.set(L.innerW * 0.20, L.shelfY + 0.018 * S, -0.022 * S);
    animGroup.add(chipMesh);
    chipGeo.dispose();
  }

  // ---- Articulated Armored Door (door_l_pivot -> door_open_offset) ----
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.hingeX, L.hingeY, L.hingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  // Machined barrel hinge knuckles centered on the hinge axis
  const knuckleGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.072 * S, 12);
  for (const [kIdx, ky] of [[1, L.doorH * 0.30], [2, -L.doorH * 0.30]]) {
    const knuckle = makeMesh(`door_hinge_knuckle_${kIdx}`, knuckleGeo, matMetal);
    knuckle.position.set(0, ky, 0);
    doorOffset.add(knuckle);

    const strap = makeStrutBetween(`door_hinge_strap_${kIdx}`, [0, ky, 0], [0.036 * S, ky, 0.006 * S], 0.012 * S, matMetal, {
      embed: 0.006 * S, radialSeg: 8, parent: doorOffset
    });
    strap.castShadow = true;
  }
  knuckleGeo.dispose();

  // Main armored door slab (mounted local X in [0.004*S, doorW + 0.004*S])
  const doorCenterX = L.doorW * 0.5 + 0.004 * S;
  const doorSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorD, 0.014 * S, 2, smoothVal));
  const doorSlab = markNamedPart(makeMesh('safe_door_slab', doorSlabGeo, matBody));
  doorSlab.position.set(doorCenterX, 0, 0);
  doorOffset.add(doorSlab);
  doorSlabGeo.dispose();

  // Inner backing step plate (seals cleanly inside cavity mouth)
  const doorInnerGeo = makeRoundedBox(L.doorW - 0.048 * S, L.doorH - 0.048 * S, 0.022 * S, 0.008 * S, 1, 2.4);
  const doorInner = makeMesh('safe_door_inner_plate', doorInnerGeo, matTrim);
  doorInner.position.set(doorCenterX, 0, -L.doorD * 0.5 - 0.008 * S);
  doorOffset.add(doorInner);
  doorInnerGeo.dispose();

  // 3 solid chrome locking bolts on the right (+X) latch edge
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.056 * S, 10);
  boltGeo.rotateZ(Math.PI / 2);
  for (const [bIdx, by] of [[1, L.doorH * 0.28], [2, 0], [3, -L.doorH * 0.28]]) {
    const bolt = makeMesh(`door_locking_bolt_${bIdx}`, boltGeo, matMetal);
    bolt.position.set(L.doorW + 0.012 * S, by, -L.doorD * 0.35);
    doorOffset.add(bolt);
  }
  boltGeo.dispose();

  // ---- Keycard RFID Reader Module (Upper-Right Door Face) ----
  const readerX = doorCenterX + L.doorW * 0.18;
  const readerY = L.doorH * 0.14;
  const readerW = L.doorW * 0.44;
  const readerH = L.doorH * 0.44;
  const readerD = 0.026 * S;
  const doorFrontZ = L.doorD * 0.5;

  const readerGeo = makeRecessedPanel(readerW, readerH, readerD, 0.016 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' });
  const readerMesh = markNamedPart(makeMesh('card_reader_housing', readerGeo, matTrim));
  readerMesh.position.set(readerX, readerY, doorFrontZ + readerD * 0.38);
  doorOffset.add(readerMesh);
  readerGeo.dispose();

  const matScreenDecal = makeCanvasDecal('mat_reader_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1724';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CARD LOCK', w * 0.5, h * 0.32, w - 44);
    ctx2d.fillStyle = '#E8F7FF';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('TAP OR INSERT', w * 0.5, h * 0.62, w - 44);
    for (let k = 0; k < 4; k++) {
      ctx2d.fillStyle = k < 3 ? '#3FB950' : '#00E5FF';
      ctx2d.fillRect(w * 0.24 + k * 46, h * 0.78, 30, 12);
    }
  }, {
    width: 256, height: 160, roughness: 0.20, metalness: 0.05, transparent: false,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.16,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.78
  });
  mountSurfaceDecal('reader_screen_display', readerMesh, matScreenDecal, [readerW - 0.036 * S, readerH - 0.036 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.011 * S,
    surfaceOffset: 0.003 * S,
    parent: doorOffset
  });

  const glassGeo = makeRoundedBox(readerW - 0.034 * S, readerH - 0.034 * S, 0.004 * S, 0.002 * S, 1, 2.2);
  const glassMesh = makeMesh('reader_scanner_glass', glassGeo, matGlass, false);
  glassMesh.position.set(readerX, readerY, doorFrontZ + readerD * 0.76);
  doorOffset.add(glassMesh);
  glassGeo.dispose();

  // Status LED strip right above the scanner
  const ledGeo = makeRoundedBox(readerW * 0.68, 0.014 * S, 0.014 * S, 0.005 * S, 1, 2.4);
  const ledBar = markNamedPart(makeMesh('reader_status_led', ledGeo, matLed, false));
  ledBar.position.set(readerX, readerY + readerH * 0.5 + 0.014 * S, doorFrontZ + 0.008 * S);
  doorOffset.add(ledBar);
  ledGeo.dispose();

  // Physical card insertion slot housing directly below the reader
  const slotW = readerW * 0.92;
  const slotH = 0.044 * S;
  const slotY = readerY - readerH * 0.5 - 0.036 * S;
  const slotGeo = makeRecessedPanel(slotW, slotH, 0.024 * S, 0.012 * S, 0.016 * S, 0.005 * S, { upAxis: '+z' });
  const slotMesh = markNamedPart(makeMesh('card_insert_slot', slotGeo, matMetal));
  slotMesh.position.set(readerX, slotY, doorFrontZ + 0.008 * S);
  doorOffset.add(slotMesh);
  slotGeo.dispose();

  // Inserted Hero Smart Keycard when hasCardTray is enabled
  if (hasCardTray) {
    const keycardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.007 * S, 0.068 * S, 0.002 * S, 1, 2.4));
    const keycardMesh = markNamedPart(makeMesh('inserted_keycard', keycardGeo, matCard));
    keycardMesh.position.set(readerX, slotY, doorFrontZ + 0.040 * S);
    doorOffset.add(keycardMesh);
    keycardGeo.dispose();

    const emvGeo = makeRoundedBox(0.018 * S, 0.009 * S, 0.014 * S, 0.002 * S, 1, 2.2);
    const emvChip = makeMesh('keycard_emv_chip', emvGeo, matBrass);
    emvChip.position.set(readerX - 0.018 * S, slotY, doorFrontZ + 0.052 * S);
    doorOffset.add(emvChip);
    emvGeo.dispose();
  }

  // ---- Articulated Vault Lever Handle (Left-Center Door Face) ----
  const handleX = doorCenterX - L.doorW * 0.24;
  const handleY = 0.012 * S;
  const collarGeo = makeLatheProfile([
    [0, 0], [0.054 * S, 0], [0.052 * S, 0.014 * S], [0.036 * S, 0.022 * S], [0, 0.022 * S]
  ], 16);
  collarGeo.rotateX(Math.PI / 2);
  const collarMesh = makeMesh('handle_escutcheon', collarGeo, matMetal);
  collarMesh.position.set(handleX, handleY, doorFrontZ - 0.004 * S);
  doorOffset.add(collarMesh);
  collarGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', doorOffset, [handleX, handleY, doorFrontZ + 0.022 * S], {
    role: 'lever_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-45, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_turn_offset', { rot: [0, 0, -openAmount * 0.55] });

  const hubGeo = new THREE.CylinderGeometry(0.022 * S, 0.024 * S, 0.032 * S, 12);
  hubGeo.rotateX(Math.PI / 2);
  const hubMesh = makeMesh('handle_hub', hubGeo, matBrass);
  hubMesh.position.set(0, 0, 0.010 * S);
  leverOffset.add(hubMesh);
  hubGeo.dispose();

  const gripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.016 * S, 0.018 * S], [0.115 * S, 0.014 * S], [0.122 * S, -0.014 * S], [-0.016 * S, -0.018 * S]],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const gripMesh = markNamedPart(makeMesh('handle_lever_grip', gripGeo, matBrass));
  gripMesh.position.set(0, 0, 0.026 * S);
  leverOffset.add(gripMesh);
  gripGeo.dispose();

  // Front crest / vault plate decal on lower-left door face
  const matFrontBadge = makeCanvasDecal('mat_door_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SECURE CARD', w * 0.5, h * 0.5, w - 32);
  }, { width: 256, height: 72, roughness: 0.34, metalness: 0.30 });
  mountSurfaceDecal('door_brand_plate', doorSlab, matFrontBadge, [L.doorW * 0.42, 0.068 * S], {
    face: '+z',
    offsetUV: [-L.doorW * 0.18, -L.doorH * 0.30],
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  // ---- Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.footH + L.wallT + 0.036 * S, -0.012 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.shelfY + 0.014 * S, -0.026 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.footH + L.safeH + L.capH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(bodyMesh, {
    name: 'col_safe_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorSlab, {
    name: 'col_safe_door',
    type: 'box',
    parentNode: doorOffset,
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