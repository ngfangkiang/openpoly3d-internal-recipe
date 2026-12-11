// Asset: wedge_acoustic_foam | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Modular studio wedge acoustic foam panel array with alternating directional ridges,
// optional anodized aluminum LED diffuser frame, and rear French-cleat wall-mount hardware.

export const meta = {
  id: 'wedge_acoustic_foam',
  name: 'Wedge Acoustic Foam',
  pack: 'creator_studio',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mountable', 'modular_tiling', 'ambient_lighting', 'customizable_colorway'],
  sceneTags: ['studio', 'acoustic', 'foam', 'soundproofing', 'podcast', 'music', 'creator', 'wall_panel'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear French-cleat mounting plane for flush studio wall attachment',
    snap_left: 'Left modular edge snap anchor for tiling adjacent acoustic panels',
    snap_right: 'Right modular edge snap anchor for tiling adjacent acoustic panels',
    top_stack: 'Top frame center mount for studio status lights or signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'charcoal_crimson',
      options: ['charcoal_crimson', 'studio_cobalt', 'nordic_ash']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gridCols: {
      type: 'number',
      group: 'proportion',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    wedgeDepth: {
      type: 'number',
      group: 'proportion',
      default: 0.065,
      min: 0.04,
      max: 0.10,
      step: 0.01
    },
    hasLedFrame: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Studio 2x2 Panel',
      values: { colorway: 'charcoal_crimson', accentColor: '', gridCols: 2, wedgeDepth: 0.065, hasLedFrame: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Frameless 1x2 Tile',
      values: { colorway: 'nordic_ash', accentColor: '', gridCols: 1, wedgeDepth: 0.04, hasLedFrame: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Cobalt 3x2 Deep Trap',
      values: { colorway: 'studio_cobalt', accentColor: '', gridCols: 3, wedgeDepth: 0.10, hasLedFrame: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Broadcast Night Panel',
      values: { colorway: 'studio_cobalt', accentColor: '#00E5FF', gridCols: 2, wedgeDepth: 0.075, hasLedFrame: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Frameless Nordic 3x2',
      values: { colorway: 'nordic_ash', accentColor: '#FF9E2C', gridCols: 3, wedgeDepth: 0.05, hasLedFrame: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'studio_bass_trap_corner',
    'broadcast_condenser_mic_arm',
    'wood_slat_acoustic_diffuser',
    'studio_on_air_led_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['charcoal_crimson', 'studio_cobalt', 'nordic_ash'], 'charcoal_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gridCols = clampInt(options.gridCols, 1, 3, 2);
  const wedgeDepth = clamp(options.wedgeDepth, 0.04, 0.10, 0.065);
  const hasLedFrame = options.hasLedFrame !== undefined ? Boolean(options.hasLedFrame) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, gridCols, wedgeDepth, hasLedFrame, nightMode, scale: S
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
    charcoal_crimson: {
      foamA: '#353A44', foamB: '#B83646', back: '#2A2F38',
      frame: '#434B58', hardware: '#B8C4D0', rubber: '#22262E', glow: '#FF3B6B'
    },
    studio_cobalt: {
      foamA: '#303642', foamB: '#2F6FD6', back: '#252B34',
      frame: '#7E8A9B', hardware: '#D0D9E2', rubber: '#1F232B', glow: '#00E5FF'
    },
    nordic_ash: {
      foamA: '#646C78', foamB: '#D4C3A3', back: '#6E4A2E',
      frame: '#8A603B', hardware: '#D4A24C', rubber: '#2E2B28', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.charcoal_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const gridRows = 2;
  const ridgesPerTile = 5;
  const tileSize = 0.30 * S;
  const tileGap = 0.008 * S;
  const panelW = gridCols * tileSize + (gridCols - 1) * tileGap;
  const panelH = gridRows * tileSize + (gridRows - 1) * tileGap;
  const backThick = 0.018 * S;
  const foamBaseThick = 0.022 * S;
  const wedgeD = wedgeDepth * S;
  const frameThick = hasLedFrame ? 0.028 * S : 0.0;
  const outerW = panelW + frameThick * 2;
  const outerH = panelH + frameThick * 2;
  const panelCenterY = outerH * 0.5;
  const foamBaseZ = backThick * 0.5 + foamBaseThick * 0.5 - 0.004 * S;
  const wedgeStartZ = foamBaseZ + foamBaseThick * 0.5 - 0.004 * S;
  const rearFaceZ = -backThick * 0.5;
  const rearMountZ = rearFaceZ - 0.016 * S;
  const rPuck = 0.024 * S;
  const rBolt = 0.009 * S;

  const L = strictLayout({
    S, gridCols, gridRows, ridgesPerTile, tileSize, tileGap,
    panelW, panelH, backThick, foamBaseThick, wedgeD, frameThick,
    outerW, outerH, panelCenterY, foamBaseZ, wedgeStartZ, rearFaceZ, rearMountZ,
    rPuck, rBolt
  });

  const matFoamA = makeMat('mat_foam_primary', 'primary_surface', {
    color: pal.foamA, roughness: 0.90, metalness: 0.02,
    microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matFoamB = makeMat('mat_foam_accent', 'cloth_accent', {
    color: pal.foamB, roughness: 0.88, metalness: 0.02,
    microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matBack = makeMat('mat_panel_back', 'wood_natural', {
    color: pal.back, roughness: 0.72, metalness: 0.04, microKind: 'wood'
  });
  const matFrame = makeMat('mat_frame_metal', 'metal_hardware', {
    color: pal.frame, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matHardware = makeMat('mat_hardware_bolt', 'metal_hardware', {
    color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_rubber_pad', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matLed = makeMat('mat_led_strip', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.charcoal_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_foam_primary) matByName.mat_foam_primary.color.set(p.foamA);
    if (matByName.mat_foam_accent) matByName.mat_foam_accent.color.set(p.foamB);
    if (matByName.mat_panel_back) matByName.mat_panel_back.color.set(p.back);
    if (matByName.mat_frame_metal) matByName.mat_frame_metal.color.set(p.frame);
    if (matByName.mat_hardware_bolt) matByName.mat_hardware_bolt.color.set(p.hardware);
    if (matByName.mat_rubber_pad) matByName.mat_rubber_pad.color.set(p.rubber);
    if (matByName.mat_led_strip) {
      matByName.mat_led_strip.color.set(gHex);
      setDayEmissive(matByName.mat_led_strip, gHex, 0.22);
      setNightEmissive(matByName.mat_led_strip, gHex, 1.45);
    }
  });

  // 1. Primary Rigid Acoustic Backing Board
  const backW = L.panelW + (hasLedFrame ? 0.012 * S : 0.008 * S);
  const backH = L.panelH + (hasLedFrame ? 0.012 * S : 0.008 * S);
  const backGeo = makeRoundedBox(backW, backH, L.backThick, 0.006 * S, 2, 2.4);
  const backMesh = markNamedPart(makeMesh('acoustic_backing_board', backGeo, matBack));
  backMesh.position.set(0, L.panelCenterY, 0);
  animGroup.add(backMesh);
  backGeo.dispose();

  // 2. Alternating Directional Wedge Acoustic Foam Tiles
  const tileBaseGeo = makeRoundedBox(L.tileSize, L.tileSize, L.foamBaseThick, 0.005 * S, 1, 2.35);
  const pitch = (L.tileSize - 0.010 * S) / L.ridgesPerTile;
  const halfPitch = pitch * 0.47;
  const tipHalfW = pitch * 0.11;
  const ridgeLen = L.tileSize - 0.010 * S;
  const wedgeGeo = makeBeveledExtrude(
    [
      [-halfPitch, 0],
      [halfPitch, 0],
      [tipHalfW, L.wedgeD],
      [-tipHalfW, L.wedgeD]
    ],
    ridgeLen,
    0.0028 * S,
    { axis: 'z', cornerRadius: 0.0038 * S, cornerSegments: 2, bevelSegments: 1, smoothBevel: true }
  );

  for (let row = 0; row < L.gridRows; row++) {
    for (let col = 0; col < L.gridCols; col++) {
      const isAlt = (row + col) % 2 === 1;
      const tileMat = isAlt ? matFoamB : matFoamA;
      const cx = (col - (L.gridCols - 1) * 0.5) * (L.tileSize + L.tileGap);
      const cy = L.panelCenterY + (row - (L.gridRows - 1) * 0.5) * (L.tileSize + L.tileGap);

      const tileBase = markNamedPart(makeMesh(`foam_tile_base_${row + 1}_${col + 1}`, tileBaseGeo, tileMat));
      tileBase.position.set(cx, cy, L.foamBaseZ);
      animGroup.add(tileBase);

      for (let ri = 0; ri < L.ridgesPerTile; ri++) {
        const offset = (ri - (L.ridgesPerTile - 1) * 0.5) * pitch;
        const ridge = makeMesh(`foam_wedge_${row + 1}_${col + 1}_${ri + 1}`, wedgeGeo, tileMat);
        if (isAlt) {
          // Vertical wedges arrayed along X, pointing outward toward +Z
          ridge.rotation.set(Math.PI * 0.5, 0, 0);
          ridge.position.set(cx + offset, cy, L.wedgeStartZ);
        } else {
          // Horizontal wedges arrayed along Y, pointing outward toward +Z
          ridge.rotation.set(Math.PI * 0.5, 0, Math.PI * 0.5);
          ridge.position.set(cx, cy + offset, L.wedgeStartZ);
        }
        animGroup.add(ridge);
      }
    }
  }
  tileBaseGeo.dispose();
  wedgeGeo.dispose();

  // 3. Optional Perimeter Anodized Aluminum Frame + Recessed LED Diffuser + Corner Clamps
  if (hasLedFrame) {
    const railDepth = L.backThick + L.foamBaseThick + 0.016 * S;
    const railCenterZ = L.backThick * 0.5 + L.foamBaseThick * 0.5 - 0.002 * S;
    const hRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.outerW, L.frameThick, railDepth, 0.006 * S, 2, 2.5));
    const vRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameThick, L.panelH + 0.008 * S, railDepth, 0.006 * S, 2, 2.5));

    const topRail = markNamedPart(makeMesh('frame_rail_top', hRailGeo, matFrame));
    topRail.position.set(0, L.panelCenterY + L.panelH * 0.5 + L.frameThick * 0.5, railCenterZ);
    const botRail = markNamedPart(makeMesh('frame_rail_bottom', hRailGeo, matFrame));
    botRail.position.set(0, L.panelCenterY - L.panelH * 0.5 - L.frameThick * 0.5, railCenterZ);
    const leftRail = markNamedPart(makeMesh('frame_rail_left', vRailGeo, matFrame));
    leftRail.position.set(-L.panelW * 0.5 - L.frameThick * 0.5, L.panelCenterY, railCenterZ);
    const rightRail = markNamedPart(makeMesh('frame_rail_right', vRailGeo, matFrame));
    rightRail.position.set(L.panelW * 0.5 + L.frameThick * 0.5, L.panelCenterY, railCenterZ);
    animGroup.add(topRail, botRail, leftRail, rightRail);
    hRailGeo.dispose();
    vRailGeo.dispose();

    const ledThick = 0.009 * S;
    const ledDepth = 0.012 * S;
    const ledZ = railCenterZ + railDepth * 0.5 - ledDepth * 0.35;
    const hLedGeo = makeRoundedBox(L.panelW + 0.008 * S, ledThick, ledDepth, 0.003 * S, 1, 2.6);
    const vLedGeo = makeRoundedBox(ledThick, L.panelH + 0.008 * S, ledDepth, 0.003 * S, 1, 2.6);

    const ledTop = makeMesh('led_strip_top', hLedGeo, matLed, false);
    ledTop.position.set(0, L.panelCenterY + L.panelH * 0.5 + 0.003 * S, ledZ);
    const ledBot = makeMesh('led_strip_bottom', hLedGeo, matLed, false);
    ledBot.position.set(0, L.panelCenterY - L.panelH * 0.5 - 0.003 * S, ledZ);
    const ledLeft = makeMesh('led_strip_left', vLedGeo, matLed, false);
    ledLeft.position.set(-L.panelW * 0.5 - 0.003 * S, L.panelCenterY, ledZ);
    const ledRight = makeMesh('led_strip_right', vLedGeo, matLed, false);
    ledRight.position.set(L.panelW * 0.5 + 0.003 * S, L.panelCenterY, ledZ);
    animGroup.add(ledTop, ledBot, ledLeft, ledRight);
    hLedGeo.dispose();
    vLedGeo.dispose();

    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameThick + 0.014 * S, L.frameThick + 0.014 * S, railDepth + 0.010 * S, 0.007 * S, 2, 2.4));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.010 * S, 6);
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
        const cx = sx * (L.panelW * 0.5 + L.frameThick * 0.5);
        const cy = L.panelCenterY + sy * (L.panelH * 0.5 + L.frameThick * 0.5);
        const clampMesh = makeMesh(`frame_corner_clamp_${tag}`, cornerGeo, matHardware);
        clampMesh.position.set(cx, cy, railCenterZ);
        const bolt = makeMesh(`frame_corner_bolt_${tag}`, boltGeo, matFrame);
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(cx, cy, railCenterZ + railDepth * 0.5 + 0.006 * S);
        animGroup.add(clampMesh, bolt);
      }
    }
    cornerGeo.dispose();
    boltGeo.dispose();
  }

  // 4. Top Acoustic Specification Badge + Front Decal
  const badgeW = 0.14 * S;
  const badgeH = 0.032 * S;
  const badgeD = 0.018 * S;
  const badgeY = hasLedFrame
    ? L.panelCenterY + L.panelH * 0.5 + L.frameThick * 0.5
    : L.panelCenterY + L.panelH * 0.5 - badgeH * 0.35;
  const badgeZ = hasLedFrame
    ? L.backThick * 0.5 + L.foamBaseThick + 0.012 * S
    : L.foamBaseZ + L.foamBaseThick * 0.5 + 0.004 * S;
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(badgeW, badgeH, badgeD, 0.004 * S, 1, 2.5));
  const badgeMesh = markNamedPart(makeMesh('studio_nrc_badge', badgeGeo, matHardware));
  badgeMesh.position.set(0, badgeY, badgeZ);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matFrontBadgeDecal = makeCanvasDecal('mat_acoustic_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NRC 0.85 · STUDIO', w * 0.5, h * 0.52, w - 24);
  }, {
    width: 256, height: 64, roughness: 0.28, metalness: 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });
  mountSurfaceDecal('studio_nrc_badge_decal', badgeMesh, matFrontBadgeDecal, [badgeW * 0.88, badgeH * 0.78], {
    face: '+z', surfaceOffset: 0.003 * S, parent: animGroup
  });

  // 5. Rear (-Z) French-Cleat Wall Mounts, Rubber Acoustic Isolators, Cable Clips & Spec Plate
  const cleatW = Math.max(0.18 * S, L.panelW * 0.72);
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(cleatW, 0.036 * S, 0.016 * S, 0.004 * S, 1, 2.5));
  for (const [ci, cyOff] of [[1, L.panelH * 0.28], [2, -L.panelH * 0.28]]) {
    const cleat = markNamedPart(makeMesh(`rear_french_cleat_${ci}`, cleatGeo, matFrame));
    cleat.position.set(0, L.panelCenterY + cyOff, L.rearFaceZ - 0.005 * S);
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  const puckGeo = makeLatheProfile([
    [0, 0], [L.rPuck, 0], [L.rPuck, 0.012 * S], [L.rPuck * 0.86, 0.018 * S], [0, 0.018 * S]
  ], 10);
  const screwGeo = new THREE.CylinderGeometry(L.rBolt * 0.85, L.rBolt * 0.85, 0.008 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const px = sx * (L.panelW * 0.5 - 0.048 * S);
      const py = L.panelCenterY + sy * (L.panelH * 0.5 - 0.048 * S);
      const puck = makeMesh(`rear_isolator_puck_${tag}`, puckGeo, matRubber);
      puck.rotation.x = -Math.PI * 0.5;
      puck.position.set(px, py, L.rearFaceZ + 0.003 * S);
      const screw = makeMesh(`rear_mount_screw_${tag}`, screwGeo, matHardware);
      screw.rotation.x = Math.PI * 0.5;
      screw.position.set(px * 0.65, L.panelCenterY + sy * L.panelH * 0.28, L.rearFaceZ - 0.012 * S);
      animGroup.add(puck, screw);
    }
  }
  puckGeo.dispose();
  screwGeo.dispose();

  const clipGeo = makeRoundedBox(0.032 * S, 0.020 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  for (const [ci, cxOff] of [[1, -L.panelW * 0.18], [2, L.panelW * 0.18]]) {
    const clip = makeMesh(`rear_cable_clip_${ci}`, clipGeo, matRubber);
    clip.position.set(cxOff, L.panelCenterY - L.panelH * 0.40, L.rearFaceZ - 0.005 * S);
    animGroup.add(clip);
  }
  clipGeo.dispose();

  const rearPlateW = 0.16 * S;
  const rearPlateH = 0.095 * S;
  const rearPlateGeo = makeRoundedBox(rearPlateW, rearPlateH, 0.008 * S, 0.003 * S, 1, 2.5);
  const rearPlate = markNamedPart(makeMesh('rear_acoustic_spec_plate', rearPlateGeo, matHardware));
  rearPlate.position.set(0, L.panelCenterY, L.rearFaceZ - 0.002 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const matRearSpecDecal = makeCanvasDecal('mat_acoustic_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232832';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ACOUSTIC WEDGE', w * 0.5, 42, w - 24);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = '16px sans-serif';
    ctx2d.fillText('NRC 0.85 · 250Hz-4kHz', w * 0.5, 76, w - 24);
    ctx2d.fillText('CLASS-A STUDIO FOAM', w * 0.5, 102, w - 24);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('rear_acoustic_spec_decal', rearPlate, matRearSpecDecal, [rearPlateW * 0.90, rearPlateH * 0.86], {
    face: '-z', surfaceOffset: 0.003 * S, parent: animGroup
  });

  // 6. Standard Sockets & Analytical Collider
  addSocket('wall_mount', animGroup, [0, L.panelCenterY, L.rearMountZ], [0, Math.PI, 0], {
    accepts: ['prop_small'],
    provides: 'prop_small'
  });
  addSocket('snap_left', animGroup, [-L.outerW * 0.5, L.panelCenterY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });
  addSocket('snap_right', animGroup, [L.outerW * 0.5, L.panelCenterY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.outerH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_acoustic_panel',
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