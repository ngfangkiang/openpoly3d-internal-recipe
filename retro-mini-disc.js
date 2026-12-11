// Asset: retro_mini_disc | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Sliding brushed-steel shutter, spinning magneto-optical hub, and optional desktop display dock.

export const meta = {
  id: 'retro_mini_disc',
  name: 'Retro MiniDisc Cartridge',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.38,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_shutter', 'pickup_collectible', 'customizable_colorway'],
  sceneTags: ['retro', 'tech', 'minidisc', 'music', 'audio', 'y2k', 'prop', 'collectible'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Optical read-bay anchor for status FX or laser scan signifiers',
    top_stack: 'Top spine anchor for stacking small desk props or badges',
    pickup_center: 'Geometric center anchor for inventory pickup or player slot insertion'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'prism_cobalt',
      options: ['prism_cobalt', 'cyber_smoke', 'amber_crystal', 'mint_y2k']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    discWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.52,
      min: 0.44,
      max: 0.64,
      step: 0.02
    },
    hasDisplayStand: {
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
      label: 'Prism Cobalt MiniDisc',
      values: { colorway: 'prism_cobalt', accentColor: '', discWidth: 0.52, hasDisplayStand: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Standalone Smoke Cartridge',
      values: { colorway: 'cyber_smoke', accentColor: '', discWidth: 0.44, hasDisplayStand: false, openAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Amber Showcase',
      values: { colorway: 'amber_crystal', accentColor: '', discWidth: 0.62, hasDisplayStand: true, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cyber Neon Read Mode',
      values: { colorway: 'cyber_smoke', accentColor: '#00E5FF', discWidth: 0.54, hasDisplayStand: true, openAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Mint Y2K Open Shutter',
      values: { colorway: 'mint_y2k', accentColor: '#FF3B6B', discWidth: 0.58, hasDisplayStand: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'portable_minidisc_player',
    'retro_cassette_tape',
    'crt_desktop_monitor',
    'classic_floppy_disk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['prism_cobalt', 'cyber_smoke', 'amber_crystal', 'mint_y2k'], 'prism_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const discWidth = clamp(options.discWidth, 0.44, 0.64, 0.52);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, discWidth, hasDisplayStand, openAmount, nightMode, scale: scaleVal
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
    prism_cobalt:  { shell: '#2B6CE0', trim: '#2A313D', shutter: '#C8D3DF', disc: '#A9C4E8', dock: '#384150', lock: '#FF9E2C', glow: '#00E5FF', labelBg: '#F4F6FA', labelBand: '#2B6CE0' },
    cyber_smoke:   { shell: '#3C4352', trim: '#222730', shutter: '#B7C2CE', disc: '#94B2D8', dock: '#2B303B', lock: '#FF5A5F', glow: '#00E5FF', labelBg: '#EAEFF5', labelBand: '#3C4352' },
    amber_crystal: { shell: '#D97B24', trim: '#362B25', shutter: '#D5C9B6', disc: '#E3C78A', dock: '#40342D', lock: '#00D1B2', glow: '#FF9E2C', labelBg: '#FFF7E8', labelBand: '#D97B24' },
    mint_y2k:      { shell: '#35A88F', trim: '#293836', shutter: '#CDD8DD', disc: '#9DD6D2', dock: '#344745', lock: '#FF3B6B', glow: '#FF3B6B', labelBg: '#F2FBF8', labelBand: '#35A88F' }
  };
  const pal = PALETTES[colorway] || PALETTES.prism_cobalt;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const cartW = discWidth * S;
  const cartH = cartW * 0.945;
  const cartD = 0.060 * S;
  const cornerCut = cartW * 0.115;
  const dockFootH = 0.012 * S;
  const dockBaseH = 0.050 * S;
  const dockW = cartW * 1.12;
  const dockD = 0.21 * S;
  const cartBotY = hasDisplayStand ? (dockFootH + dockBaseH - 0.014 * S) : 0.010 * S;
  const cartCenterY = cartBotY + cartH * 0.5;
  const cartTopY = cartBotY + cartH;
  const winW = cartW * 0.34;
  const winH = cartH * 0.36;
  const winCenterX = cartW * 0.24;
  const winCenterY = cartTopY - winH * 0.5 - 0.022 * S;
  const shutterW = winW + 0.032 * S;
  const shutterH = winH + 0.030 * S;
  const shutterTravel = winW * 0.86;
  const rHubOuter = cartW * 0.21;
  const rHubInner = cartW * 0.135;
  const rPlatter = cartW * 0.42;
  const rScrew = 0.0085 * S;

  const L = strictLayout({
    S, cartW, cartH, cartD, cornerCut, dockFootH, dockBaseH, dockW, dockD,
    cartBotY, cartCenterY, cartTopY, winW, winH, winCenterX, winCenterY,
    shutterW, shutterH, shutterTravel, rHubOuter, rHubInner, rPlatter, rScrew,
    hasDisplayStand: hasDisplayStand ? 1 : 0
  });

  const matShell = makeMat('mat_md_shell', 'primary_surface', {
    color: pal.shell,
    roughness: 0.30,
    metalness: 0.05,
    clearcoat: 0.38,
    clearcoatRoughness: 0.18,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_md_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.76,
    metalness: 0.06,
    microTexture: true,
    microKind: 'rubber'
  });
  const matShutter = makeMat('mat_md_shutter', 'metal_hardware', {
    color: pal.shutter,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal'
  });
  const matDisc = makeMat('mat_md_disc', 'metal_hardware', {
    color: pal.disc,
    roughness: 0.14,
    metalness: 0.58,
    hdrMetalness: 0.94,
    clearcoat: 0.45,
    clearcoatRoughness: 0.12
  });
  const matDock = makeMat('mat_md_dock', 'secondary_trim', {
    color: pal.dock,
    roughness: 0.66,
    metalness: 0.14,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matLock = makeMat('mat_md_lock', 'cloth_accent', {
    color: pal.lock,
    roughness: 0.42,
    metalness: 0.04
  });
  const matGlass = makeMat('mat_md_glass', 'glass_clear', {
    color: '#AEE4FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_md_emissive', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.38 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.38,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.prism_cobalt;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_md_shell) matByName.mat_md_shell.color.set(p.shell);
    if (matByName.mat_md_trim) matByName.mat_md_trim.color.set(p.trim);
    if (matByName.mat_md_shutter) matByName.mat_md_shutter.color.set(p.shutter);
    if (matByName.mat_md_disc) matByName.mat_md_disc.color.set(p.disc);
    if (matByName.mat_md_dock) matByName.mat_md_dock.color.set(p.dock);
    if (matByName.mat_md_lock) matByName.mat_md_lock.color.set(p.lock);
    if (matByName.mat_md_emissive) {
      matByName.mat_md_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_md_emissive, gHex, 0.18);
      setNightEmissive(matByName.mat_md_emissive, gHex, 1.38);
    }
  });

  // 1. Primary Cartridge Shell (iconic chamfered top-left corner)
  const hw = L.cartW * 0.5;
  const hh = L.cartH * 0.5;
  const shellPts = [
    [-hw, -hh],
    [hw, -hh],
    [hw, hh],
    [-hw + L.cornerCut, hh],
    [-hw, hh - L.cornerCut]
  ];
  const shellGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shellPts, L.cartD - 0.012 * S, 0.006 * S, {
    axis: 'z',
    cornerRadius: 0.016 * S,
    cornerSegments: 3,
    bevelSegments: 2,
    smoothBevel: true
  }));
  const shellMesh = markNamedPart(makeMesh('md_shell_body', shellGeo, matShell));
  shellMesh.position.set(0, L.cartCenterY, 0);
  animGroup.add(shellMesh);
  shellGeo.dispose();

  // Tactile side grip rails & chunky ribs
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.cartH * 0.52, L.cartD * 0.72, 0.004 * S, 1, 2.5));
  const ribGeo = makeRoundedBox(0.012 * S, 0.014 * S, L.cartD * 0.56, 0.003 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const rail = makeMesh(`md_side_rail_${tag}`, railGeo, matTrim);
    rail.position.set(sx * (hw - 0.002 * S), L.cartCenterY - 0.06 * S, 0);
    animGroup.add(rail);

    for (let i = 0; i < 5; i++) {
      const rib = makeMesh(`md_grip_rib_${tag}_${i + 1}`, ribGeo, matShell);
      rib.position.set(sx * (hw + 0.004 * S), L.cartCenterY - 0.14 * S + i * 0.036 * S, 0);
      animGroup.add(rib);
    }
  }
  railGeo.dispose();
  ribGeo.dispose();

  // Bottom stabilizer pads when standalone (zero floor lift)
  if (!hasDisplayStand) {
    const padGeo = makeRoundedBox(0.095 * S, 0.014 * S, L.cartD * 0.88, 0.004 * S, 1, 2.5);
    for (const [idx, px] of [[-L.cartW * 0.28], [L.cartW * 0.28]].map((v, i) => [i + 1, v[0]])) {
      const pad = makeMesh(`md_bottom_pad_${idx}`, padGeo, matTrim);
      pad.position.set(px, 0.007 * S, 0);
      animGroup.add(pad);
    }
    padGeo.dispose();
  }

  // Corner assembly micro-screws (front & back)
  const screwGeo = makeLatheProfile(
    [[0, 0], [L.rScrew, 0], [L.rScrew, 0.004 * S], [L.rScrew * 0.65, 0.007 * S], [0, 0.007 * S]],
    10
  );
  const screwCorners = [
    ['bl', -hw + 0.032 * S, L.cartBotY + 0.032 * S],
    ['br', hw - 0.032 * S, L.cartBotY + 0.032 * S]
  ];
  for (const [cTag, sx, sy] of screwCorners) {
    for (const sz of [-1, 1]) {
      const sc = makeMesh(`md_screw_${cTag}_${sz > 0 ? 'f' : 'b'}`, screwGeo, matShutter);
      sc.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      sc.position.set(sx, sy, sz * (L.cartD * 0.5 - 0.001 * S));
      animGroup.add(sc);
    }
  }
  screwGeo.dispose();

  // Top-left directional insert chevron
  const arrowPts = [[0, 0.018 * S], [0.018 * S, -0.012 * S], [-0.018 * S, -0.012 * S]];
  const arrowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(arrowPts, 0.006 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }));
  const arrowFront = makeMesh('md_insert_arrow_front', arrowGeo, matShutter);
  arrowFront.position.set(-hw + 0.085 * S, L.cartTopY - 0.042 * S, L.cartD * 0.5 + 0.002 * S);
  animGroup.add(arrowFront);
  arrowGeo.dispose();

  // 2. Front & Back Recessed Optical Read Windows
  const winFrontGeo = makeRecessedPanel(L.winW, L.winH, 0.014 * S, 0.014 * S, 0.007 * S, 0.003 * S, { upAxis: '+z' });
  const winFront = markNamedPart(makeMesh('md_optical_window_front', winFrontGeo, matTrim));
  winFront.position.set(L.winCenterX, L.winCenterY, L.cartD * 0.5 + 0.007 * S);
  animGroup.add(winFront);
  winFrontGeo.dispose();

  const winBackGeo = makeRecessedPanel(L.winW, L.winH, 0.014 * S, 0.014 * S, 0.007 * S, 0.003 * S, { upAxis: '-z' });
  const winBack = markNamedPart(makeMesh('md_optical_window_back', winBackGeo, matTrim));
  winBack.position.set(L.winCenterX, L.winCenterY, -(L.cartD * 0.5 + 0.007 * S));
  animGroup.add(winBack);
  winBackGeo.dispose();

  // Exposed gleaming optical disc strips inside front & back read bays
  const stripGeo = makeRoundedBox(L.winW - 0.036 * S, L.winH - 0.036 * S, 0.005 * S, 0.002 * S, 1, 2.4);
  const laserArcGeo = makeRoundedBox(L.winW - 0.056 * S, 0.014 * S, 0.004 * S, 0.002 * S, 1, 2.2);
  for (const sz of [-1, 1]) {
    const faceTag = sz > 0 ? 'front' : 'back';
    const discStrip = makeMesh(`md_disc_read_strip_${faceTag}`, stripGeo, matDisc);
    discStrip.position.set(L.winCenterX, L.winCenterY, sz * (L.cartD * 0.5 + 0.0095 * S));
    animGroup.add(discStrip);

    const laserBar = makeMesh(`md_laser_track_${faceTag}`, laserArcGeo, matEmissive, false);
    laserBar.position.set(L.winCenterX, L.winCenterY - L.winH * 0.18, sz * (L.cartD * 0.5 + 0.0125 * S));
    animGroup.add(laserBar);
  }
  stripGeo.dispose();
  laserArcGeo.dispose();

  // 3. Spinning Internal Magneto-Optical Hub Core (`core_pivot`)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.cartCenterY - 0.015 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 18, spinAxis: 'z' }
  }));

  // Back magnetic clamping hub (visible on -Z back face)
  const backBezelGeo = new THREE.TorusGeometry(L.rHubOuter, 0.010 * S, 10, 28);
  const backBezel = makeMesh('md_back_hub_bezel', backBezelGeo, matTrim);
  backBezel.position.set(0, L.cartCenterY - 0.015 * S, -(L.cartD * 0.5 + 0.006 * S));
  animGroup.add(backBezel);
  backBezelGeo.dispose();

  const hubPlateGeo = makeLatheProfile([
    [0, 0],
    [L.rHubOuter - 0.008 * S, 0],
    [L.rHubOuter - 0.008 * S, 0.007 * S],
    [L.rHubInner, 0.009 * S],
    [L.rHubInner, 0.013 * S],
    [L.rHubInner * 0.36, 0.013 * S],
    [L.rHubInner * 0.32, 0.008 * S],
    [0, 0.008 * S]
  ], 24);
  const hubPlate = markNamedPart(makeMesh('md_back_clamping_hub', hubPlateGeo, matShutter));
  hubPlate.rotation.x = -Math.PI * 0.5;
  hubPlate.position.set(0, 0, -(L.cartD * 0.5 - 0.001 * S));
  corePivot.add(hubPlate);
  hubPlateGeo.dispose();

  const hubGlowRing = makeMesh('md_hub_optical_ring', new THREE.TorusGeometry(L.rHubInner * 0.72, 0.0045 * S, 8, 24), matEmissive, false);
  hubGlowRing.position.set(0, 0, -(L.cartD * 0.5 + 0.011 * S));
  corePivot.add(hubGlowRing);

  // Subtle front acrylic viewing porthole (upper-left beside shutter)
  const frontPortX = -L.cartW * 0.22;
  const frontPortY = L.winCenterY - 0.008 * S;
  const rPort = L.cartW * 0.115;
  const portBezel = makeMesh('md_front_port_bezel', new THREE.TorusGeometry(rPort, 0.0075 * S, 8, 22), matTrim);
  portBezel.position.set(frontPortX, frontPortY, L.cartD * 0.5 + 0.005 * S);
  animGroup.add(portBezel);

  const portDiscGeo = makeLatheProfile([[0, 0], [rPort - 0.005 * S, 0], [rPort - 0.005 * S, 0.004 * S], [0, 0.004 * S]], 20);
  const portDisc = makeMesh('md_front_port_disc', portDiscGeo, matDisc);
  portDisc.rotation.x = Math.PI * 0.5;
  portDisc.position.set(frontPortX, frontPortY, L.cartD * 0.5 + 0.0015 * S);
  animGroup.add(portDisc);
  portDiscGeo.dispose();

  const portGlassGeo = makeLatheProfile([[0, 0], [rPort - 0.004 * S, 0], [rPort - 0.004 * S, 0.003 * S], [0, 0.003 * S]], 20);
  const portGlass = makeMesh('md_front_port_glass', portGlassGeo, matGlass, false);
  portGlass.rotation.x = Math.PI * 0.5;
  portGlass.position.set(frontPortX, frontPortY, L.cartD * 0.5 + 0.008 * S);
  animGroup.add(portGlass);
  portGlassGeo.dispose();

  // 4. Sliding Brushed-Steel Shutter (`drawer_shutter_pivot`, prismatic_slide along -X)
  const shutterPivot = markNamedPart(mountPivotAtLocal('drawer_shutter_pivot', animGroup, [L.winCenterX, L.winCenterY, 0], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-L.shutterTravel, 0] },
    defaultOpenRatio: openAmount
  }));
  const shutterOffset = makeOffsetGroup(shutterPivot, 'shutter_slide_offset', {
    rot: [0, 0, 0],
    pos: [-openAmount * L.shutterTravel, 0, 0]
  });

  const shutterPlateZ = L.cartD * 0.5 + 0.019 * S;
  const shutterPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shutterW, L.shutterH, 0.006 * S, 0.0025 * S, 1, 2.6));
  const shutterFront = markNamedPart(makeMesh('md_shutter_front', shutterPlateGeo, matShutter));
  shutterFront.position.set(0, 0, shutterPlateZ);
  shutterOffset.add(shutterFront);

  const shutterBack = markNamedPart(makeMesh('md_shutter_back', shutterPlateGeo, matShutter));
  shutterBack.position.set(0, 0, -shutterPlateZ);
  shutterOffset.add(shutterBack);
  shutterPlateGeo.dispose();

  const spineLocalY = (L.cartTopY - L.winCenterY) + 0.006 * S;
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shutterW, 0.012 * S, shutterPlateZ * 2 + 0.006 * S, 0.003 * S, 1, 2.6));
  const shutterSpine = markNamedPart(makeMesh('md_shutter_spine', spineGeo, matShutter));
  shutterSpine.position.set(0, spineLocalY, 0);
  shutterOffset.add(shutterSpine);
  spineGeo.dispose();

  // Embossed grip grooves on shutter front & top spine
  const shutterRibGeo = makeRoundedBox(0.007 * S, L.shutterH * 0.56, 0.004 * S, 0.0015 * S, 1, 2.4);
  for (let i = 0; i < 3; i++) {
    const sRib = makeMesh(`md_shutter_grip_${i + 1}`, shutterRibGeo, matTrim);
    sRib.position.set(L.shutterW * 0.24 + i * 0.016 * S, -0.008 * S, shutterPlateZ + 0.0035 * S);
    shutterOffset.add(sRib);
  }
  shutterRibGeo.dispose();

  // 5. Write-Protect Lock Tab (`lever_pivot` on -X lower edge)
  const lockHousingGeo = makeRoundedBox(0.022 * S, 0.068 * S, L.cartD * 0.62, 0.004 * S, 1, 2.5);
  const lockHousing = makeMesh('md_write_protect_housing', lockHousingGeo, matTrim);
  lockHousing.position.set(-hw - 0.004 * S, L.cartBotY + 0.088 * S, 0);
  animGroup.add(lockHousing);
  lockHousingGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-hw - 0.012 * S, L.cartBotY + 0.088 * S, 0], {
    role: 'write_protect_switch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-24, 24] }
  }));
  const leverTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.036 * S, L.cartD * 0.44, 0.004 * S, 1, 2.4));
  const leverTab = markNamedPart(makeMesh('md_write_protect_tab', leverTabGeo, matLock));
  leverTab.position.set(-0.005 * S, 0.008 * S, 0);
  leverPivot.add(leverTab);
  leverTabGeo.dispose();

  const lockPip = makeMesh('md_lock_led_pip', new THREE.SphereGeometry(0.007 * S, 8, 6), matEmissive, false);
  lockPip.position.set(-hw + 0.036 * S, L.cartBotY + 0.088 * S, L.cartD * 0.5 + 0.003 * S);
  animGroup.add(lockPip);

  // 6. Crisp 512px Retro MiniDisc Front & Back Decals
  const matFrontLabel = makeCanvasDecal('mat_md_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);

    // Header color band
    ctx2d.fillStyle = pal.labelBand;
    ctx2d.fillRect(0, 0, w, h * 0.28);

    // Bold MD 74 header
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.fillText('MD 74', 28, 74, w * 0.52);

    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('HI-SPEED DIGITAL', w * 0.56, 68, w * 0.40);

    // Retro audio equalizer graphic
    const eqColors = ['#00C2FF', '#35C99A', '#FFB020', '#FF4D6D'];
    for (let i = 0; i < 12; i++) {
      const barH = 26 + ((i * 29 + 17) % 62);
      ctx2d.fillStyle = eqColors[i % eqColors.length];
      ctx2d.fillRect(28 + i * 38, h * 0.52 - barH, 24, barH);
    }

    // Writable track lines
    ctx2d.strokeStyle = '#9BA7B8';
    ctx2d.lineWidth = 4;
    for (let row = 0; row < 3; row++) {
      const ly = h * 0.65 + row * 48;
      ctx2d.beginPath();
      ctx2d.moveTo(28, ly);
      ctx2d.lineTo(w - 28, ly);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#2A313D';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('01. NEON SYNTHWAVE MIX', 34, h * 0.63, w - 68);
    ctx2d.fillText('02. TOKYO MIDNIGHT LO-FI', 34, h * 0.63 + 48, w - 68);

    // Bottom footer strip
    ctx2d.fillStyle = '#2A313D';
    ctx2d.fillRect(0, h - 42, w, 42);
    ctx2d.fillStyle = '#E5EDF5';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('REWRITABLE MAGNETO-OPTICAL  •  74 MIN', 28, h - 14, w - 56);
  }, { width: 512, height: 320, roughness: 0.52, metalness: 0.04 });

  mountSurfaceDecal('md_front_label_decal', shellMesh, matFrontLabel, [L.cartW * 0.78, L.cartH * 0.44], {
    face: '+z',
    offsetUV: [0, -L.cartH * 0.21],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackLabel = makeCanvasDecal('mat_md_back_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8FA0B5';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = '#E6EEF8';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('MD-74R • OPENPOLY', 28, 52, w - 56);
    ctx2d.fillStyle = '#9FB0C4';
    ctx2d.font = '22px monospace';
    ctx2d.fillText('SN 99-MD-4074 • 140MB', 28, 88, w - 56);

    // Stylized barcode
    ctx2d.fillStyle = '#E6EEF8';
    for (let i = 0; i < 24; i++) {
      const bw = (i % 3 === 0) ? 8 : 4;
      ctx2d.fillRect(28 + i * 18, 106, bw, 36);
    }
  }, { width: 512, height: 160, roughness: 0.56, metalness: 0.06 });

  mountSurfaceDecal('md_back_spec_decal', shellMesh, matBackLabel, [L.cartW * 0.66, L.cartH * 0.19], {
    face: '-z',
    offsetUV: [0, -L.cartH * 0.34],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Optional Chunky Desktop Display Stand (`hasDisplayStand`)
  if (hasDisplayStand) {
    const dockBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dockW, L.dockBaseH, L.dockD, 0.014 * S, 2, 2.4, 0.94));
    const dockBase = markNamedPart(makeMesh('md_display_dock_base', dockBaseGeo, matDock));
    dockBase.position.set(0, L.dockFootH + L.dockBaseH * 0.5, 0);
    animGroup.add(dockBase);
    dockBaseGeo.dispose();

    const footGeo = makeRoundedBox(0.068 * S, L.dockFootH, 0.056 * S, 0.004 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`md_dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
        foot.position.set(sx * (L.dockW * 0.5 - 0.052 * S), L.dockFootH * 0.5, sz * (L.dockD * 0.5 - 0.044 * S));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    // Side cradle cheeks gripping the lower cartridge walls
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.088 * S, L.cartD + 0.044 * S, 0.010 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
      const cheek = makeMesh(`md_dock_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matDock);
      cheek.position.set(sx * (hw + 0.014 * S), L.dockFootH + L.dockBaseH + 0.030 * S, 0);
      animGroup.add(cheek);
    }
    cheekGeo.dispose();

    // Front glowing status LED bar
    const ledBarGeo = makeRoundedBox(L.dockW * 0.42, 0.012 * S, 0.010 * S, 0.004 * S, 1, 2.4);
    const ledBar = markNamedPart(makeMesh('md_dock_led_bar', ledBarGeo, matEmissive, false));
    ledBar.position.set(0, L.dockFootH + L.dockBaseH * 0.54, L.dockD * 0.5 + 0.001 * S);
    animGroup.add(ledBar);
    ledBarGeo.dispose();

    // Rear machined audio/power jack port
    const portJackGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0], [0.018 * S, 0.012 * S], [0.010 * S, 0.012 * S], [0.010 * S, 0.004 * S], [0, 0.004 * S]
    ], 14);
    const portJack = makeMesh('md_dock_rear_port', portJackGeo, matShutter);
    portJack.rotation.x = -Math.PI * 0.5;
    portJack.position.set(L.dockW * 0.22, L.dockFootH + L.dockBaseH * 0.52, -(L.dockD * 0.5 - 0.002 * S));
    animGroup.add(portJack);
    portJackGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [L.winCenterX, L.winCenterY, L.cartD * 0.5 + 0.012 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.cartTopY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('pickup_center', animGroup, [0, L.cartCenterY, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_minidisc_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(shutterOffset, {
    name: 'col_minidisc_shutter',
    type: 'box',
    parentNode: shutterOffset,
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