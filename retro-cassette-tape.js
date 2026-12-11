// Asset: retro_cassette_tape | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Compact audio cassette with see-through window, dual spinning 6-tooth reels,
// dual-sided Side A/B labels, head-access trapezoid bridge, and optional studio display stand.

export const meta = {
  id: 'retro_cassette_tape',
  name: 'Retro Compact Cassette Tape',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'retro_collectible', 'spinning_reels', 'customizable_colorway'],
  sceneTags: ['retro', 'cassette', 'tape', 'audio', 'music', '80s', 'mixtape', 'tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center rim of cassette shell for stacking small retro props or stickers',
    slot_1: 'Front tape window center for playback status or musical note VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_mixtape',
      options: ['classic_mixtape', 'chrome_studio', 'neon_synthwave']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tapeThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.16,
      min: 0.13,
      max: 0.21,
      step: 0.02
    },
    reelBalance: {
      type: 'number',
      group: 'proportion',
      default: 0.35,
      min: 0.20,
      max: 0.80,
      step: 0.15
    },
    hasDisplayStand: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic 80s Mixtape',
      values: { colorway: 'classic_mixtape', accentColor: '', tapeThickness: 0.16, reelBalance: 0.35, hasDisplayStand: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Chrome Tape',
      values: { colorway: 'chrome_studio', accentColor: '', tapeThickness: 0.13, reelBalance: 0.50, hasDisplayStand: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Collector Studio Edition',
      values: { colorway: 'classic_mixtape', accentColor: '#FF9E2C', tapeThickness: 0.21, reelBalance: 0.75, hasDisplayStand: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Synthwave Deck',
      values: { colorway: 'neon_synthwave', accentColor: '#00E5FF', tapeThickness: 0.17, reelBalance: 0.25, hasDisplayStand: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Standalone Chrome Master',
      values: { colorway: 'chrome_studio', accentColor: '#FF3B6B', tapeThickness: 0.19, reelBalance: 0.80, hasDisplayStand: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_boombox_player',
    'walkman_pocket_player',
    'crt_desk_monitor',
    'floppy_disk_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeRecessedPanel, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_mixtape', 'chrome_studio', 'neon_synthwave'], 'classic_mixtape');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tapeThickness = clamp(options.tapeThickness, 0.13, 0.21, 0.16);
  const reelBalance = clamp(options.reelBalance, 0.20, 0.80, 0.35);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, tapeThickness, reelBalance, hasDisplayStand, nightMode, scale: scaleVal
  });

  const PALETTES = {
    classic_mixtape: {
      shell: '#2E333B',
      bridge: '#232830',
      paper: '#F6EEDB',
      stripeA: '#E86A33',
      stripeB: '#D4A24C',
      hub: '#FFF6E5',
      metal: '#B8C4D0',
      stand: '#3A414A',
      glow: '#FF9E2C'
    },
    chrome_studio: {
      shell: '#4B5563',
      bridge: '#323A45',
      paper: '#E9EEF4',
      stripeA: '#2F6FD6',
      stripeB: '#5A6778',
      hub: '#F3F6FA',
      metal: '#CFD8E3',
      stand: '#272D36',
      glow: '#3FB950'
    },
    neon_synthwave: {
      shell: '#262038',
      bridge: '#1B162B',
      paper: '#F7EFFF',
      stripeA: '#FF3B6B',
      stripeB: '#2F6FD6',
      hub: '#FFEBF2',
      metal: '#B8C4D0',
      stand: '#1E1A2C',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_mixtape;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const bodyW = 0.96 * S;
  const bodyH = 0.62 * S;
  const bodyD = tapeThickness * S;
  const halfW = bodyW * 0.5;
  const halfH = bodyH * 0.5;
  const halfD = bodyD * 0.5;
  const standH = hasDisplayStand ? 0.095 * S : 0;
  const tapeCenterY = (hasDisplayStand ? 0.075 * S : 0) + halfH;
  const winW = 0.56 * S;
  const winH = 0.165 * S;
  const winOffsetY = 0.030 * S;
  const reelOffsetX = 0.205 * S;
  const reelY = tapeCenterY + winOffsetY;
  const rHub = 0.066 * S;
  const rSpoolL = (0.092 + reelBalance * 0.076) * S;
  const rSpoolR = (0.092 + (1.0 - reelBalance) * 0.076) * S;
  const rScrew = 0.015 * S;
  const rCapstan = 0.022 * S;
  const bridgeH = 0.145 * S;
  const bridgeD = 0.022 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, halfW, halfH, halfD,
    standH, tapeCenterY, winW, winH, winOffsetY,
    reelOffsetX, reelY, rHub, rSpoolL, rSpoolR, rScrew, rCapstan,
    bridgeH, bridgeD
  });

  const matShell = makeMat('mat_cassette_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.56, metalness: 0.06, microKind: 'panel_lines'
  });
  const matBridge = makeMat('mat_cassette_bridge', 'secondary_trim', {
    color: pal.bridge, roughness: 0.68, metalness: 0.05
  });
  const matPaper = makeMat('mat_cassette_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.82, metalness: 0.02
  });
  const matHub = makeMat('mat_cassette_hub', 'secondary_trim', {
    color: pal.hub, roughness: 0.42, metalness: 0.04
  });
  const matTapePack = makeMat('mat_cassette_tape_pack', 'secondary_trim', {
    color: '#3B261C', roughness: 0.34, metalness: 0.14
  });
  const matMetal = makeMat('mat_cassette_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCopper = makeMat('mat_cassette_copper', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_cassette_glass', 'glass_clear', {
    color: '#C8E6F5', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.30, depthWrite: false
  });
  const matStand = makeMat('mat_cassette_stand', 'secondary_trim', {
    color: pal.stand, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_cassette_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const drawHeaderDecal = (sideLabel, subtitle) => (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.paper;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripeA;
    ctx2d.fillRect(0, h * 0.62, w, h * 0.20);
    ctx2d.fillStyle = pal.stripeB;
    ctx2d.fillRect(0, h * 0.82, w, h * 0.18);
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(22, 18, 86, 56);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 38px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(sideLabel, 65, 47, 74);
    ctx2d.fillStyle = '#252B36';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText(subtitle, 126, 40, w - 150);
    ctx2d.fillStyle = '#6A7382';
    ctx2d.fillRect(126, 62, w - 154, 4);
  };

  const matLabelDecalA = makeCanvasDecal('mat_cassette_decal_a', drawHeaderDecal('A', "SUMMER MIX '88 · C-90"), {
    width: 512, height: 128, roughness: 0.76, metalness: 0.02
  });
  const matLabelDecalB = makeCanvasDecal('mat_cassette_decal_b', drawHeaderDecal('B', 'NIGHT DRIVE · TYPE II'), {
    width: 512, height: 128, roughness: 0.76, metalness: 0.02
  });
  const matVuDecal = makeCanvasDecal('mat_cassette_vu_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    for (let i = 0; i < 8; i++) {
      ctx2d.fillStyle = i < 5 ? '#3FB950' : (i < 7 ? '#FF9E2C' : '#FF3B6B');
      ctx2d.fillRect(28 + i * 32, h * 0.26, 22, h * 0.48);
    }
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HI-FI ▶', w - 28, h * 0.52, 160);
  }, {
    width: 512, height: 112, roughness: 0.24, metalness: 0.10,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_mixtape;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cassette_shell) matByName.mat_cassette_shell.color.set(p.shell);
    if (matByName.mat_cassette_bridge) matByName.mat_cassette_bridge.color.set(p.bridge);
    if (matByName.mat_cassette_paper) matByName.mat_cassette_paper.color.set(p.paper);
    if (matByName.mat_cassette_hub) matByName.mat_cassette_hub.color.set(p.hub);
    if (matByName.mat_cassette_metal) matByName.mat_cassette_metal.color.set(p.metal);
    if (matByName.mat_cassette_stand) matByName.mat_cassette_stand.color.set(p.stand);
    if (matByName.mat_cassette_glow) {
      matByName.mat_cassette_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cassette_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_cassette_glow, gHex, 1.45);
    }
    if (matByName.mat_cassette_vu_decal) {
      setDayEmissive(matByName.mat_cassette_vu_decal, gHex, 0.24);
      setNightEmissive(matByName.mat_cassette_vu_decal, gHex, 1.25);
    }
  });

  // 1. Primary Shell with True See-Through Window Hole
  const shellOuter = [
    [-L.halfW, -L.halfH], [L.halfW, -L.halfH],
    [L.halfW, L.halfH], [-L.halfW, L.halfH]
  ];
  const shellWinHole = [
    [-L.winW * 0.5, L.winOffsetY - L.winH * 0.5],
    [-L.winW * 0.5, L.winOffsetY + L.winH * 0.5],
    [L.winW * 0.5, L.winOffsetY + L.winH * 0.5],
    [L.winW * 0.5, L.winOffsetY - L.winH * 0.5]
  ];
  const shellGeo = makeBeveledExtrude(shellOuter, L.bodyD, 0.012 * S, {
    axis: 'z', cornerRadius: 0.024 * S, bevelSegments: 2, holes: [shellWinHole]
  });
  const shellMesh = markNamedPart(makeMesh('cassette_shell_main', shellGeo, matShell));
  shellMesh.position.set(0, L.tapeCenterY, 0);
  animGroup.add(shellMesh);
  shellGeo.dispose();

  // Molded Side Grip Ridges & Top Write-Protect Tabs (Top-Down & Profile Detail)
  const gripGeo = makeRoundedBox(0.018 * S, L.bodyH * 0.56, L.bodyD * 0.58, 0.005 * S, 2, roleProfile.smoothness);
  for (const [tag, sx] of [['l', -1], ['r', 1]]) {
    const grip = makeMesh(`cassette_side_grip_${tag}`, gripGeo, matBridge);
    grip.position.set(sx * (L.halfW + 0.003 * S), L.tapeCenterY + 0.02 * S, 0);
    animGroup.add(grip);

    const tab = makeMesh(`cassette_write_tab_${tag}`, makeRoundedBox(0.068 * S, 0.018 * S, L.bodyD * 0.42, 0.004 * S, 1, 2.5), matBridge);
    tab.position.set(sx * (L.halfW - 0.11 * S), L.tapeCenterY + L.halfH + 0.003 * S, 0);
    animGroup.add(tab);
  }
  gripGeo.dispose();

  const topRibGeo = makeRoundedBox(0.28 * S, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.5);
  for (const [ri, rz] of [[1, -0.028 * S], [2, 0], [3, 0.028 * S]]) {
    const rib = makeMesh(`cassette_top_rib_${ri}`, topRibGeo, matBridge);
    rib.position.set(0, L.tapeCenterY + L.halfH + 0.002 * S, rz);
    animGroup.add(rib);
  }
  topRibGeo.dispose();

  // 2. Iconic Front & Rear Raised Head-Access Trapezoid Bridges
  const bridgePts = [
    [-0.31 * S, -L.bridgeH * 0.5], [0.31 * S, -L.bridgeH * 0.5],
    [0.25 * S, L.bridgeH * 0.5], [-0.25 * S, L.bridgeH * 0.5]
  ];
  const bridgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bridgePts, L.bridgeD, 0.005 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1
  }));
  const capstanRingGeo = new THREE.TorusGeometry(L.rCapstan, 0.006 * S, 8, 16);
  const guidePinGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.018 * S, 12);

  for (const [faceTag, sz] of [['f', 1], ['b', -1]]) {
    const bridge = markNamedPart(makeMesh(`cassette_head_bridge_${faceTag}`, bridgeGeo, matBridge));
    bridge.position.set(0, L.tapeCenterY - L.halfH + L.bridgeH * 0.5 + 0.006 * S, sz * (L.halfD + L.bridgeD * 0.35));
    animGroup.add(bridge);

    for (const [sTag, sx] of [['l', -1], ['r', 1]]) {
      const cap = makeMesh(`cassette_capstan_${faceTag}_${sTag}`, capstanRingGeo, matMetal);
      cap.position.set(sx * 0.145 * S, L.tapeCenterY - L.halfH + 0.068 * S, sz * (L.halfD + L.bridgeD * 0.85));
      animGroup.add(cap);

      const pin = makeMesh(`cassette_guide_pin_${faceTag}_${sTag}`, guidePinGeo, matShell);
      pin.rotation.x = Math.PI / 2;
      pin.position.set(sx * 0.215 * S, L.tapeCenterY - L.halfH + 0.056 * S, sz * (L.halfD + L.bridgeD * 0.52));
      animGroup.add(pin);
    }
  }
  bridgeGeo.dispose();
  capstanRingGeo.dispose();
  guidePinGeo.dispose();

  // Bottom Head-Bridge Copper Spring, Felt Pressure Pad & Exposed Magnetic Tape Ribbon
  const tapeStrip = makeMesh('cassette_bottom_tape_strip', makeRoundedBox(0.46 * S, 0.014 * S, 0.026 * S, 0.003 * S, 1, 2.5), matTapePack);
  tapeStrip.position.set(0, L.tapeCenterY - L.halfH + 0.004 * S, 0);
  const copperPad = makeMesh('cassette_pressure_pad', makeRoundedBox(0.068 * S, 0.016 * S, 0.036 * S, 0.003 * S, 1, 2.5), matCopper);
  copperPad.position.set(0, L.tapeCenterY - L.halfH + 0.008 * S, 0);
  animGroup.add(tapeStrip, copperPad);

  // 3. Front & Back Die-Cut Labels, Header Decals, Window Bezels & Clear Glass
  const labelW = 0.82 * S;
  const labelH = 0.35 * S;
  const labelCenterY = L.tapeCenterY + 0.068 * S;
  const labelHeaderH = 0.115 * S;
  const headerBarGeo = makeRoundedBox(labelW, labelHeaderH, 0.014 * S, 0.004 * S, 1, 2.5);
  const labelFlankGeo = makeRoundedBox(0.115 * S, labelH - labelHeaderH, 0.012 * S, 0.003 * S, 1, 2.5);
  const winBezelGeo = makeRecessedPanel(L.winW + 0.042 * S, L.winH + 0.042 * S, 0.024 * S, 0.021 * S, 0.016 * S, 0.005 * S, { omitBack: true });
  const winGlassGeo = makeRoundedBox(L.winW - 0.008 * S, L.winH - 0.008 * S, 0.005 * S, 0.002 * S, 1, 2.4);
  const winBarGeo = makeRoundedBox(0.18 * S, 0.018 * S, 0.010 * S, 0.003 * S, 1, 2.5);

  for (const [faceTag, sz, decalMat] of [['f', 1, matLabelDecalA], ['b', -1, matLabelDecalB]]) {
    const headerBar = markNamedPart(makeMesh(`cassette_label_header_${faceTag}`, headerBarGeo, matPaper));
    headerBar.position.set(0, labelCenterY + labelH * 0.5 - labelHeaderH * 0.5, sz * (L.halfD + 0.002 * S));
    animGroup.add(headerBar);

    mountSurfaceDecal(`cassette_label_decal_${faceTag}`, headerBar, decalMat, [labelW * 0.94, labelHeaderH * 0.88], {
      face: sz > 0 ? '+z' : '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    for (const [sTag, sx] of [['l', -1], ['r', 1]]) {
      const flank = makeMesh(`cassette_label_flank_${faceTag}_${sTag}`, labelFlankGeo, matPaper);
      flank.position.set(sx * (labelW * 0.5 - 0.0575 * S), labelCenterY - labelHeaderH * 0.5, sz * (L.halfD + 0.001 * S));
      animGroup.add(flank);
    }

    const bezel = makeMesh(`cassette_window_bezel_${faceTag}`, winBezelGeo, matBridge);
    if (sz < 0) bezel.rotation.y = Math.PI;
    bezel.position.set(0, L.reelY, sz * (L.halfD + 0.003 * S));
    animGroup.add(bezel);

    const glass = makeMesh(`cassette_window_glass_${faceTag}`, winGlassGeo, matGlass, false);
    glass.position.set(0, L.reelY, sz * (L.halfD - 0.006 * S));
    animGroup.add(glass);

    const winBar = makeMesh(`cassette_window_scale_${faceTag}`, winBarGeo, matGlow, false);
    winBar.position.set(0, L.reelY + L.winH * 0.34, sz * (L.halfD + 0.006 * S));
    animGroup.add(winBar);
  }
  headerBarGeo.dispose();
  labelFlankGeo.dispose();
  winBezelGeo.dispose();
  winGlassGeo.dispose();
  winBarGeo.dispose();

  // 4. Dual Spinning 6-Tooth Tape Reels & Wound Magnetic Tape Spools
  const hubGeo = makeBeveledExtrude(makeCogPoints(6, L.rHub, L.rHub * 0.68, 0.42), L.bodyD * 0.82, 0.004 * S, {
    axis: 'z', bevelSegments: 1
  });
  const hubRingGeo = new THREE.TorusGeometry(L.rHub * 0.54, 0.007 * S, 8, 16);

  for (const [sideTag, sx, rSpool] of [['l', -1, L.rSpoolL], ['r', 1, L.rSpoolR]]) {
    const reelPivot = markNamedPart(mountPivotAtLocal(`reel_${sideTag}_pivot`, animGroup, [sx * L.reelOffsetX, L.reelY, 0], {
      role: 'reel_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] },
      idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const spoolGeo = new THREE.CylinderGeometry(rSpool, rSpool, L.bodyD * 0.54, 22);
    const spoolMesh = makeMesh(`cassette_spool_${sideTag}`, spoolGeo, matTapePack);
    spoolMesh.rotation.x = Math.PI / 2;
    reelPivot.add(spoolMesh);
    spoolGeo.dispose();

    const hubMesh = makeMesh(`cassette_hub_${sideTag}`, hubGeo, matHub);
    reelPivot.add(hubMesh);

    for (const [fTag, sz] of [['f', 1], ['b', -1]]) {
      const hRing = makeMesh(`cassette_hub_ring_${sideTag}_${fTag}`, hubRingGeo, matMetal);
      hRing.position.set(0, 0, sz * (L.bodyD * 0.41));
      reelPivot.add(hRing);
    }
  }
  hubGeo.dispose();
  hubRingGeo.dispose();

  // 5. Classic 5-Point Recessed Shell Screws (Front & Back)
  const screwGeo = new THREE.CylinderGeometry(L.rScrew, L.rScrew, 0.012 * S, 10);
  const screwCoords = [
    [-0.43 * S, L.tapeCenterY + 0.255 * S],
    [0.43 * S, L.tapeCenterY + 0.255 * S],
    [-0.43 * S, L.tapeCenterY - 0.255 * S],
    [0.43 * S, L.tapeCenterY - 0.255 * S],
    [0, L.tapeCenterY - 0.245 * S]
  ];
  for (const [fTag, sz] of [['f', 1], ['b', -1]]) {
    for (const [idx, [scx, scy]] of screwCoords.entries()) {
      const zFace = idx === 4 ? (L.halfD + L.bridgeD * 0.72) : (L.halfD + 0.002 * S);
      const screw = makeMesh(`cassette_screw_${fTag}_${idx + 1}`, screwGeo, matMetal);
      screw.rotation.x = Math.PI / 2;
      screw.position.set(scx, scy, sz * zFace);
      animGroup.add(screw);
    }
  }
  screwGeo.dispose();

  // 6. Optional Chunky Retro Studio Display Cradle with VU Meter & Rear Audio Jack
  if (hasDisplayStand) {
    const standW = L.bodyW * 0.88;
    const standD = L.bodyD * 2.25;
    const standBase = markNamedPart(makeMesh('cassette_stand_base', makeRoundedBox(standW, L.standH, standD, 0.020 * S, 2, roleProfile.smoothness), matStand));
    standBase.position.set(0, L.standH * 0.5 + 0.014 * S, 0);
    animGroup.add(standBase);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.145 * S, standD * 0.72, 0.014 * S, 2, roleProfile.smoothness));
    for (const [sTag, sx] of [['l', -1], ['r', 1]]) {
      const cheek = makeMesh(`cassette_stand_cheek_${sTag}`, cheekGeo, matMetal);
      cheek.position.set(sx * (standW * 0.44), L.standH + 0.052 * S, 0);
      animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const footGeo = new THREE.CylinderGeometry(0.036 * S, 0.042 * S, 0.022 * S, 12);
    for (const [xTag, sx] of [['l', -1], ['r', 1]]) {
      for (const [zTag, sz] of [['f', 1], ['b', -1]]) {
        const foot = makeMesh(`cassette_stand_foot_${xTag}_${zTag}`, footGeo, matMetal);
        foot.position.set(sx * (standW * 0.39), 0.011 * S, sz * (standD * 0.36));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const vuBezel = markNamedPart(makeMesh('cassette_stand_vu_bezel', makeRoundedBox(0.36 * S, 0.072 * S, 0.032 * S, 0.008 * S, 2, 2.5), matMetal));
    mountOnBounds(vuBezel, standBase, '+z', 0.010 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('cassette_stand_vu_face', vuBezel, matVuDecal, [0.32 * S, 0.054 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const rearJack = makeMesh('cassette_stand_jack_rear', new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.024 * S, 12), matCopper);
    rearJack.rotation.x = Math.PI / 2;
    rearJack.position.set(-0.18 * S, L.standH * 0.56 + 0.014 * S, -(standD * 0.5 + 0.004 * S));
    const rearSwitch = makeMesh('cassette_stand_switch_rear', makeRoundedBox(0.085 * S, 0.038 * S, 0.022 * S, 0.006 * S, 1, 2.5), matBridge);
    rearSwitch.position.set(0.16 * S, L.standH * 0.56 + 0.014 * S, -(standD * 0.5 + 0.004 * S));
    animGroup.add(rearJack, rearSwitch);
  }

  addSocket('top_stack', animGroup, [0, L.tapeCenterY + L.halfH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.reelY, L.halfD + 0.025 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_cassette_main',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}