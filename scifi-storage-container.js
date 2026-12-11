// Asset: scifi_storage_container | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'scifi_storage_container',
  name: 'Sci-Fi Storage Container',
  pack: 'destructible_debris',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway', 'stackable_top'],
  sceneTags: ['scifi', 'container', 'crate', 'storage', 'cargo', 'industrial', 'prop', 'loot'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow cargo bay for primary loot drops or relic modules',
    top_stack: 'Top center of armored lid for stacking secondary crates, beacons, or small props',
    slot_1: 'Left interior cargo bay cradle slot for modular supply canister',
    slot_2: 'Right interior cargo bay cradle slot for modular supply canister'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_white',
      options: ['orbital_white', 'hazard_amber', 'tactical_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    containerWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.80,
      max: 1.36,
      step: 0.04
    },
    hasCargoModules: {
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
      label: 'Orbital White Supply Crate',
      values: { colorway: 'orbital_white', accentColor: '', containerWidth: 1.04, hasCargoModules: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Lockbox',
      values: { colorway: 'tactical_slate', accentColor: '', containerWidth: 0.80, hasCargoModules: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Hazard Cargo Pod',
      values: { colorway: 'hazard_amber', accentColor: '', containerWidth: 1.32, hasCargoModules: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Telemetry Vault',
      values: { colorway: 'tactical_slate', accentColor: '#00E5FF', containerWidth: 1.08, hasCargoModules: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Industrial Case',
      values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', containerWidth: 1.20, hasCargoModules: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'scifi_energy_cell',
    'industrial_hazard_beacon',
    'magnetic_cargo_pallet',
    'wall_mounted_terminal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'hazard_amber', 'tactical_slate'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const containerWidth = clamp(options.containerWidth, 0.80, 1.36, 1.04);
  const hasCargoModules = options.hasCargoModules !== undefined ? Boolean(options.hasCargoModules) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, containerWidth, hasCargoModules, openAmount, nightMode, scale: scaleVal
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
    orbital_white:  { hull: '#DCE3EC', frame: '#3A4350', rubber: '#262B33', alloy: '#B8C4D0', foam: '#2E3540', accent: '#00E5FF', stripe: '#F2B83B' },
    hazard_amber:   { hull: '#D98A2B', frame: '#333942', rubber: '#22262D', alloy: '#C2CCD6', foam: '#292E36', accent: '#FF9E2C', stripe: '#22262D' },
    tactical_slate: { hull: '#505C6B', frame: '#2C333D', rubber: '#1F2329', alloy: '#9AA7B4', foam: '#252A32', accent: '#3FB950', stripe: '#E2A83B' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const baseW = containerWidth * S;
  const baseH = 0.44 * S;
  const baseD = 0.62 * S;
  const footH = 0.046 * S;
  const wallThick = 0.052 * S;
  const recessDepth = baseH * 0.78;
  const cavityFloorY = footH + baseH - recessDepth;
  const lidH = 0.135 * S;
  const archH = 0.072 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const smoothness = roleProfile.smoothness || 2.55;
  const bevelSeg = roleProfile.bevelSegments || 2;
  const rRivet = 0.011 * S;
  const rHinge = 0.022 * S;
  const rHandleBar = 0.013 * S;
  const rCell = 0.072 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallThick, recessDepth, cavityFloorY,
    lidH, archH, lidHingeY, lidHingeZ, smoothness, bevelSeg,
    rRivet, rHinge, rHandleBar, rCell
  });

  const matHull = makeMat('mat_container_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.44, metalness: 0.10, hdrMetalness: 0.22,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_container_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_container_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matAlloy = makeMat('mat_container_alloy', 'metal_hardware', {
    color: pal.alloy, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matFoam = makeMat('mat_container_foam', 'cloth_accent', {
    color: pal.foam, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_status_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_status_core', 'emissive_core', {
    color: accentHex, roughness: 0.12, metalness: 0.16,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.28,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_telemetry_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1722';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('SEC-04 LOCK', 22, 42, w - 44);
    ctx2d.fillStyle = '#7CEEFF';
    ctx2d.font = 'bold 17px monospace';
    ctx2d.fillText('PRESSURE: NOMINAL', 22, 70, w - 44);
    for (let i = 0; i < 6; i++) {
      ctx2d.fillStyle = i < 5 ? '#00E5FF' : '#264354';
      ctx2d.fillRect(22 + i * 34, 86, 26, 22);
    }
  }, {
    width: 256, height: 128, roughness: 0.18, metalness: 0.08,
    transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.22,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
  });

  const matHazardDecal = makeCanvasDecal('mat_hazard_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(6, 6, w - 12, h - 12);
    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.rect(12, 12, w - 24, 24);
    ctx2d.clip();
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(12, 12, w - 24, 24);
    ctx2d.fillStyle = '#1E2228';
    for (let x = -32; x < w + 32; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 36);
      ctx2d.lineTo(x + 18, 12);
      ctx2d.lineTo(x + 34, 12);
      ctx2d.lineTo(x + 16, 36);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.restore();
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CARGO UNIT 04', w * 0.5, 76, w - 36);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('MAG-SEAL // HANDLE CAREFULLY', w * 0.5, 104, w - 36);
  }, { width: 256, height: 128, roughness: 0.52, metalness: 0.08 });

  const matTopStencil = makeCanvasDecal('mat_lid_top_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A4350';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#2B323C';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('A-04 // 500KG', w * 0.5, 62, w - 40);
    ctx2d.fillStyle = '#D98A2B';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('STACK ALIGNMENT ZONE', w * 0.5, 98, w - 40);
  }, { width: 256, height: 128, roughness: 0.56, metalness: 0.05 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_container_hull) matByName.mat_container_hull.color.set(p.hull);
    if (matByName.mat_container_frame) matByName.mat_container_frame.color.set(p.frame);
    if (matByName.mat_container_rubber) matByName.mat_container_rubber.color.set(p.rubber);
    if (matByName.mat_container_alloy) matByName.mat_container_alloy.color.set(p.alloy);
    if (matByName.mat_container_foam) matByName.mat_container_foam.color.set(p.foam);
    if (matByName.mat_status_core) {
      matByName.mat_status_core.color.set(aHex);
      setDayEmissive(matByName.mat_status_core, aHex, 0.28);
      setNightEmissive(matByName.mat_status_core, aHex, 1.45);
    }
    if (matByName.mat_telemetry_screen) {
      setDayEmissive(matByName.mat_telemetry_screen, '#FFFFFF', 0.22);
      setNightEmissive(matByName.mat_telemetry_screen, '#FFFFFF', 0.95);
    }
  });

  // ---- Primary: Hollow Armored Container Base ----
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.recessDepth, 0.018 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('container_base', baseGeo, matHull));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const floorPadGeo = makeRoundedBox(L.baseW - L.wallThick * 2 - 0.024 * S, 0.018 * S, L.baseD - L.wallThick * 2 - 0.024 * S, 0.006 * S, 1, 2.4);
  const floorPad = makeMesh('interior_floor_pad', floorPadGeo, matFoam);
  floorPad.position.set(0, L.cavityFloorY + 0.009 * S, 0);
  animGroup.add(floorPad);
  floorPadGeo.dispose();

  // ---- Secondary: Heavy Anti-Vibration Skid Rails & Corner Armor Bumpers ----
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH, L.baseD * 0.94, 0.012 * S, L.bevelSeg, L.smoothness));
  for (const [idx, sx] of [-1, 1].entries()) {
    const skid = makeMesh(`container_skid_${idx === 0 ? 'r' : 'l'}`, skidGeo, matRubber);
    skid.position.set(sx * (L.baseW * 0.5 - 0.085 * S), L.footH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const skidTieGeo = makeRoundedBox(L.baseW - 0.24 * S, L.footH * 0.56, 0.075 * S, 0.008 * S, 1, 2.6);
  const skidTie = makeMesh('container_skid_crossbar', skidTieGeo, matFrame);
  skidTie.position.set(0, L.footH * 0.68, 0);
  animGroup.add(skidTie);
  skidTieGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.baseH + 0.016 * S, 0.068 * S, 0.012 * S, L.bevelSeg, L.smoothness));
  const cornerShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.072 * S, 0.082 * S, 0.014 * S, 1, 2.4));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pillar = makeMesh(`corner_armor_${tag}`, cornerGeo, matFrame);
      pillar.position.set(sx * (L.baseW * 0.5 - 0.018 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.018 * S));
      animGroup.add(pillar);

      const shoe = makeMesh(`corner_bumper_${tag}`, cornerShoeGeo, matRubber);
      shoe.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + 0.044 * S, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(shoe);

      const rivetTop = makeMesh(`corner_rivet_top_${tag}`, rivetGeo, matAlloy);
      rivetTop.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.footH + L.baseH * 0.84, sz * (L.baseD * 0.5 + 0.018 * S));
      animGroup.add(rivetTop);

      const rivetBot = makeMesh(`corner_rivet_bot_${tag}`, rivetGeo, matAlloy);
      rivetBot.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.footH + L.baseH * 0.24, sz * (L.baseD * 0.5 + 0.018 * S));
      animGroup.add(rivetBot);
    }

    // Side structural rib & sculpted grab handle on ±X
    const sideTag = sx > 0 ? 'l' : 'r';
    const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.baseH * 0.66, L.baseD * 0.62, 0.008 * S, 1, L.smoothness));
    const sidePlate = makeMesh(`side_armor_rib_${sideTag}`, sidePlateGeo, matFrame);
    sidePlate.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.52, 0);
    animGroup.add(sidePlate);
    sidePlateGeo.dispose();

    const handlePts = [
      [sx * (L.baseW * 0.5 - 0.006 * S), L.footH + L.baseH * 0.56, -0.11 * S],
      [sx * (L.baseW * 0.5 + 0.042 * S), L.footH + L.baseH * 0.56, -0.095 * S],
      [sx * (L.baseW * 0.5 + 0.042 * S), L.footH + L.baseH * 0.56,  0.095 * S],
      [sx * (L.baseW * 0.5 - 0.006 * S), L.footH + L.baseH * 0.56,  0.11 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, L.rHandleBar, 14, 8, { profile: 'round' });
    const handleMesh = markNamedPart(makeMesh(`side_handle_${sideTag}`, handleGeo, matAlloy));
    animGroup.add(handleMesh);
    handleGeo.dispose();
  }
  cornerGeo.dispose(); cornerShoeGeo.dispose(); rivetGeo.dispose();

  // ---- Secondary: Front Telemetry Console, Dual Mag-Latches & Energy Core ----
  const consoleW = 0.28 * S;
  const consoleH = 0.16 * S;
  const consoleD = 0.036 * S;
  const consoleGeo = makeRecessedPanel(consoleW, consoleH, consoleD, 0.022 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' });
  const consoleMesh = markNamedPart(makeMesh('front_telemetry_console', consoleGeo, matFrame));
  consoleMesh.position.set(0, L.footH + L.baseH * 0.68, L.baseD * 0.5 + consoleD * 0.5 - 0.006 * S);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  mountSurfaceDecal('telemetry_screen_decal', consoleMesh, matScreenDecal, [consoleW - 0.048 * S, consoleH - 0.048 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.014 * S,
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const screenGlassGeo = makeRoundedBox(consoleW - 0.042 * S, consoleH - 0.042 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  const screenGlass = makeMesh('telemetry_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(0, L.footH + L.baseH * 0.68, L.baseD * 0.5 + consoleD - 0.011 * S);
  animGroup.add(screenGlass);
  screenGlassGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.lidHingeY - 0.034 * S, L.baseD * 0.5 + 0.026 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const coreMesh = makeMesh('lock_status_core', coreGeo, matEmissive, false);
  coreMesh.scale.set(1.45, 0.72, 0.72);
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const latchHousingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032 * S, 0.065 * S], [0.032 * S, 0.065 * S], [0.026 * S, -0.055 * S], [-0.026 * S, -0.055 * S]],
    0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  for (const [idx, sx] of [-1, 1].entries()) {
    const latch = makeMesh(`front_mag_latch_${idx === 0 ? 'r' : 'l'}`, latchHousingGeo, matAlloy);
    latch.position.set(sx * (L.baseW * 0.27), L.lidHingeY - 0.056 * S, L.baseD * 0.5 + 0.008 * S);
    animGroup.add(latch);
  }
  latchHousingGeo.dispose();

  mountSurfaceDecal('front_hazard_stencil', baseMesh, matHazardDecal, [0.34 * S, 0.13 * S], {
    face: '+z',
    offsetUV: [0, -0.105 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- Back-3/4 Polish: Rear Umbilical Data Port, Coolant Vents & Hinge Knuckles ----
  const rearPortGeo = makeRecessedPanel(0.22 * S, 0.13 * S, 0.028 * S, 0.020 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' });
  const rearPort = markNamedPart(makeMesh('rear_data_port', rearPortGeo, matFrame));
  rearPort.position.set(0, L.footH + L.baseH * 0.52, -L.baseD * 0.5 - 0.008 * S);
  animGroup.add(rearPort);
  rearPortGeo.dispose();

  const rearLedGeo = makeRoundedBox(0.055 * S, 0.014 * S, 0.010 * S, 0.003 * S, 1, 2.2);
  const rearLed = makeMesh('rear_status_led', rearLedGeo, matEmissive, false);
  rearLed.position.set(0, L.footH + L.baseH * 0.52, -L.baseD * 0.5 - 0.014 * S);
  animGroup.add(rearLed);
  rearLedGeo.dispose();

  const ventGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.022 * S, 0.006 * S, 1, 2.5));
  const hingeBarrelGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.11 * S, 10);
  hingeBarrelGeo.rotateZ(Math.PI * 0.5);

  for (const [idx, sx] of [-1, 1].entries()) {
    const tag = idx === 0 ? 'r' : 'l';
    const vent = makeMesh(`rear_coolant_vent_${tag}`, ventGeo, matRubber);
    vent.position.set(sx * (L.baseW * 0.28), L.footH + L.baseH * 0.46, -L.baseD * 0.5 - 0.005 * S);
    animGroup.add(vent);

    const hingeBarrel = makeMesh(`rear_hinge_barrel_${tag}`, hingeBarrelGeo, matAlloy);
    hingeBarrel.position.set(sx * (L.baseW * 0.28), L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(hingeBarrel);
  }
  ventGeo.dispose(); hingeBarrelGeo.dispose();

  // ---- Structure Knob: Interior Modular Cargo Bay (Energy Canisters + Foam Cradle) ----
  if (hasCargoModules) {
    const dividerGeo = makeRoundedBox(0.044 * S, 0.14 * S, L.baseD - L.wallThick * 2 - 0.044 * S, 0.008 * S, 1, 2.4);
    const divider = markNamedPart(makeMesh('cargo_foam_divider', dividerGeo, matFoam));
    divider.position.set(0, L.cavityFloorY + 0.088 * S, 0);
    animGroup.add(divider);
    dividerGeo.dispose();

    const cellLen = Math.min(0.32 * S, (L.baseD - L.wallThick * 2 - 0.09 * S));
    const cellProfile = [
      [0, -cellLen * 0.5],
      [L.rCell * 0.78, -cellLen * 0.5],
      [L.rCell, -cellLen * 0.42],
      [L.rCell, -cellLen * 0.16],
      [L.rCell * 0.86, -cellLen * 0.12],
      [L.rCell * 0.86,  cellLen * 0.12],
      [L.rCell,  cellLen * 0.16],
      [L.rCell,  cellLen * 0.42],
      [L.rCell * 0.78,  cellLen * 0.5],
      [0, cellLen * 0.5]
    ];
    const cellBodyGeo = makeLatheProfile(cellProfile, 14);
    cellBodyGeo.rotateX(Math.PI * 0.5);

    const cellGlowGeo = new THREE.CylinderGeometry(L.rCell * 0.90, L.rCell * 0.90, cellLen * 0.22, 14);
    cellGlowGeo.rotateX(Math.PI * 0.5);

    const cellXOffset = Math.max(L.rCell + 0.048 * S, L.baseW * 0.22);
    const cellY = L.cavityFloorY + 0.018 * S + L.rCell;

    for (const [idx, sx] of [-1, 1].entries()) {
      const tag = idx === 0 ? 'r' : 'l';
      const cell = markNamedPart(makeMesh(`cargo_energy_cell_${tag}`, cellBodyGeo, matAlloy));
      cell.position.set(sx * cellXOffset, cellY, -0.01 * S);
      animGroup.add(cell);

      const cellGlow = makeMesh(`cargo_cell_core_${tag}`, cellGlowGeo, matEmissive, false);
      cellGlow.position.set(sx * cellXOffset, cellY, -0.01 * S);
      animGroup.add(cellGlow);
    }
    cellBodyGeo.dispose(); cellGlowGeo.dispose();
  }

  // ---- Hinged Armored Carapace Lid (Zeroed Rest Pose + Hollow Vault) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.94, L.lidH, L.baseD, L.baseD * 0.92, L.archH, {
    hollow: true, wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('container_lid', lidGeo, matHull));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRibGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.078 * S, 0.074 * S, L.lidH + 0.018 * S, L.baseD + 0.024 * S, L.baseD * 0.92 + 0.024 * S, L.archH + 0.016 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [idx, sx] of [-1, 1].entries()) {
    const tag = idx === 0 ? 'r' : 'l';
    const rib = makeMesh(`lid_armor_rib_${tag}`, lidRibGeo, matFrame);
    rib.position.set(sx * (L.baseW * 0.28), L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(rib);
  }
  lidRibGeo.dispose();

  // Top-Down Polish: Crown Stacking Guide Pad, Corner Lugs & Top Stencil Decal
  const topPadW = L.baseW * 0.44;
  const topPadD = L.baseD * 0.46;
  const topPadH = 0.024 * S;
  const topPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(topPadW, topPadH, topPadD, 0.008 * S, 1, L.smoothness));
  const topPad = markNamedPart(makeMesh('lid_top_stack_pad', topPadGeo, matHull));
  topPad.position.set(0, L.lidH + L.archH - 0.006 * S, L.baseD * 0.5);
  lidOffset.add(topPad);
  topPadGeo.dispose();

  mountSurfaceDecal('lid_top_stencil_decal', topPad, matTopStencil, [topPadW * 0.84, topPadD * 0.72], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.028 * S, 0.068 * S, 0.008 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lug = makeMesh(`lid_stack_lug_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lugGeo, matRubber);
      lug.position.set(sx * (L.baseW * 0.40), L.lidH + L.archH * 0.52, L.baseD * 0.5 + sz * (L.baseD * 0.36));
      lidOffset.add(lug);
    }
  }
  lugGeo.dispose();

  // Front Lid Clamping Hasps & Subtle Status Light Bar
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.072 * S, 0.026 * S, 0.007 * S, 1, 2.8));
  for (const [idx, sx] of [-1, 1].entries()) {
    const hasp = makeMesh(`lid_front_hasp_${idx === 0 ? 'r' : 'l'}`, haspGeo, matAlloy);
    hasp.position.set(sx * (L.baseW * 0.27), 0.008 * S, L.baseD + 0.012 * S);
    lidOffset.add(hasp);
  }
  haspGeo.dispose();

  const lidLedGeo = makeRoundedBox(0.18 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.2);
  const lidLed = makeMesh('lid_status_bar', lidLedGeo, matEmissive, false);
  lidLed.position.set(0, 0.056 * S, L.baseD + 0.004 * S);
  lidOffset.add(lidLed);
  lidLedGeo.dispose();

  // ---- Standard Strongly-Bound Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.baseW * 0.22, L.cavityFloorY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-L.baseW * 0.22, L.cavityFloorY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.008 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_container_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_container_lid',
    type: 'box',
    parentNode: lidOffset,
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