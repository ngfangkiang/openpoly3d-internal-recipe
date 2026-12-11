// Asset: acoustic_foam_panels | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Wall-mounted modular studio acoustic foam panel array with interchangeable foam profiles,
// optional flanking bass traps, rear French-cleat hardware, and day/night LED bias lighting.

export const meta = {
  id: 'acoustic_foam_panels',
  name: 'Acoustic Foam Panels',
  pack: 'creator_studio',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mountable', 'acoustic_treatment', 'customizable_colorway', 'ambient_lighting'],
  sceneTags: ['studio', 'acoustic', 'foam', 'panel', 'streaming', 'music', 'creator', 'wall'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear center mounting anchor flush against studio wall',
    top_stack: 'Top frame rail anchor for lightweight studio accents or LED bars'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'charcoal_cyan',
      options: ['charcoal_cyan', 'studio_crimson', 'nordic_walnut']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    foamPattern: {
      type: 'select',
      group: 'structure',
      default: 'wedge_alternating',
      options: ['wedge_alternating', 'pyramid_grid', 'hex_diffuser']
    },
    gridCols: {
      type: 'number',
      group: 'proportion',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasBassTraps: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pro Studio Wedge Array',
      values: {
        colorway: 'charcoal_cyan',
        accentColor: '',
        foamPattern: 'wedge_alternating',
        gridCols: 3,
        hasBassTraps: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Vocal Booth Quad',
      values: {
        colorway: 'nordic_walnut',
        accentColor: '',
        foamPattern: 'wedge_alternating',
        gridCols: 2,
        hasBassTraps: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Wide Mastering Pyramid Wall',
      values: {
        colorway: 'studio_crimson',
        accentColor: '',
        foamPattern: 'pyramid_grid',
        gridCols: 4,
        hasBassTraps: true,
        nightMode: false,
        scale: 1.20
      }
    },
    night_or_state: {
      label: 'Night Stream Hex Diffuser',
      values: {
        colorway: 'charcoal_cyan',
        accentColor: '#00E5FF',
        foamPattern: 'hex_diffuser',
        gridCols: 3,
        hasBassTraps: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Frameless Pyramid Trio',
      values: {
        colorway: 'studio_crimson',
        accentColor: '#FF9E2C',
        foamPattern: 'pyramid_grid',
        gridCols: 3,
        hasBassTraps: false,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'studio_condenser_mic_arm',
    'studio_monitor_speaker',
    'creator_streaming_desk',
    'rgb_studio_key_light'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['charcoal_cyan', 'studio_crimson', 'nordic_walnut'], 'charcoal_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const foamPattern = pick(options.foamPattern, ['wedge_alternating', 'pyramid_grid', 'hex_diffuser'], 'wedge_alternating');
  const gridCols = clampInt(options.gridCols, 2, 4, 3);
  const hasBassTraps = options.hasBassTraps !== undefined ? Boolean(options.hasBassTraps) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    foamPattern,
    gridCols,
    hasBassTraps,
    nightMode,
    scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'ergonomic_furniture',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    charcoal_cyan:  { foamA: '#333942', foamB: '#252A32', frame: '#454E5C', metal: '#B8C4D0', glow: '#00E5FF', badge: '#1E242C' },
    studio_crimson: { foamA: '#363A42', foamB: '#9E2F3D', frame: '#2A2E35', metal: '#C6CED8', glow: '#FF3B6B', badge: '#261C20' },
    nordic_walnut:  { foamA: '#4E545E', foamB: '#6E7580', frame: '#8A5D36', metal: '#D4A24C', glow: '#FF9E2C', badge: '#3B2818' }
  };
  const pal = PALETTES[colorway] || PALETTES.charcoal_cyan;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const gridRows = 2;
  const tileSize = 0.30 * S;
  const tileGap = 0.014 * S;
  const frameBorder = 0.036 * S;
  const framePad = 0.016 * S;
  const innerW = gridCols * tileSize + (gridCols - 1) * tileGap + framePad * 2;
  const innerH = gridRows * tileSize + (gridRows - 1) * tileGap + framePad * 2;
  const totalW = innerW + frameBorder * 2;
  const totalH = innerH + frameBorder * 2;
  const frameD = 0.052 * S;
  const recessDepth = 0.022 * S;
  const foamBaseD = 0.020 * S;
  const foamPeakD = 0.046 * S;
  const standoffD = 0.014 * S;
  const trapW = 0.095 * S;
  const trapD = 0.098 * S;
  const rBolt = 0.0085 * S;
  const rPad = 0.022 * S;
  const rHex = tileSize * 0.46;

  const L = strictLayout({
    S,
    gridCols,
    gridRows,
    tileSize,
    tileGap,
    frameBorder,
    framePad,
    innerW,
    innerH,
    totalW,
    totalH,
    frameD,
    recessDepth,
    foamBaseD,
    foamPeakD,
    standoffD,
    trapW,
    trapD,
    rBolt,
    rPad,
    rHex,
    hasBassTraps,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matFoamA = makeMat('mat_acoustic_foam_primary', 'primary_surface', {
    color: pal.foamA,
    roughness: 0.90,
    metalness: 0.01,
    microKind: 'cloth_fold'
  });
  const matFoamB = makeMat('mat_acoustic_foam_accent', 'cloth_accent', {
    color: pal.foamB,
    roughness: 0.88,
    metalness: 0.01,
    microKind: 'cloth_fold'
  });
  const matFrame = makeMat('mat_acoustic_frame', colorway === 'nordic_walnut' ? 'wood_natural' : 'secondary_trim', {
    color: pal.frame,
    roughness: colorway === 'nordic_walnut' ? 0.68 : 0.46,
    metalness: colorway === 'nordic_walnut' ? 0.03 : 0.14
  });
  const matMetal = makeMat('mat_acoustic_hardware', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_acoustic_rubber', 'secondary_trim', {
    color: '#23272E',
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matLed = makeMat('mat_acoustic_led', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHexFn, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.charcoal_cyan;
    const gHex = rHexFn(applied.accentColor, p.glow);
    if (matByName.mat_acoustic_foam_primary) matByName.mat_acoustic_foam_primary.color.set(p.foamA);
    if (matByName.mat_acoustic_foam_accent) matByName.mat_acoustic_foam_accent.color.set(p.foamB);
    if (matByName.mat_acoustic_frame) matByName.mat_acoustic_frame.color.set(p.frame);
    if (matByName.mat_acoustic_hardware) matByName.mat_acoustic_hardware.color.set(p.metal);
    if (matByName.mat_acoustic_led) {
      matByName.mat_acoustic_led.color.set(gHex);
      setDayEmissive(matByName.mat_acoustic_led, gHex, 0.22);
      setNightEmissive(matByName.mat_acoustic_led, gHex, 1.45);
    }
  });

  // 1. Primary Frame & Recessed Backing Core
  const frameCenterY = L.totalH * 0.5;
  const frameCenterZ = L.standoffD + L.frameD * 0.5;
  const recessBackZ = L.standoffD + L.frameD - L.recessDepth;

  const frameGeo = makeRecessedPanel(L.totalW, L.totalH, L.frameD, L.frameBorder, L.recessDepth, 0.008 * S, { upAxis: '+z' });
  const frameMesh = markNamedPart(makeMesh('panel_frame_base', frameGeo, matFrame));
  frameMesh.position.set(0, frameCenterY, frameCenterZ);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  const backingGeo = makeRoundedBox(L.innerW - 0.006 * S, L.innerH - 0.006 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  const backingMesh = markNamedPart(makeMesh('panel_felt_backing', backingGeo, matRubber));
  backingMesh.position.set(0, frameCenterY, recessBackZ + 0.004 * S);
  animGroup.add(backingMesh);
  backingGeo.dispose();

  // 2. Sculpted Acoustic Foam Tile Array
  const startX = -((L.gridCols - 1) * (L.tileSize + L.tileGap)) * 0.5;
  const startY = frameCenterY - ((L.gridRows - 1) * (L.tileSize + L.tileGap)) * 0.5;
  const tileMountZ = recessBackZ + 0.006 * S;

  let wedgeTileGeo = null;
  let pyBaseGeo = null;
  let pyConeGeo = null;
  let hexOuterGeo = null;
  let hexInnerGeo = null;

  if (foamPattern === 'wedge_alternating') {
    const ridges = 4;
    const halfT = L.tileSize * 0.5;
    const stepW = L.tileSize / ridges;
    const pts = [[-halfT, 0], [halfT, 0], [halfT, L.foamBaseD]];
    for (let i = ridges - 1; i >= 0; i--) {
      const xRight = -halfT + (i + 1) * stepW;
      const xMid = xRight - stepW * 0.5;
      const xLeft = xRight - stepW;
      pts.push([xRight - stepW * 0.08, L.foamBaseD]);
      pts.push([xMid + stepW * 0.06, L.foamBaseD + L.foamPeakD]);
      pts.push([xMid - stepW * 0.06, L.foamBaseD + L.foamPeakD]);
      pts.push([xLeft + stepW * 0.08, L.foamBaseD]);
    }
    pts.push([-halfT, L.foamBaseD]);
    wedgeTileGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, L.tileSize - 0.006 * S, 0.003 * S, {
      axis: 'z',
      cornerRadius: 0.004 * S,
      bevelSegments: 2
    }));
    wedgeTileGeo.rotateX(Math.PI * 0.5);
  } else if (foamPattern === 'pyramid_grid') {
    pyBaseGeo = makeRoundedBox(L.tileSize, L.tileSize, L.foamBaseD, 0.006 * S, 1, 2.4);
    const subW = L.tileSize * 0.455;
    pyConeGeo = bakeConvexEdgeHighlight(makeRoundedBox(subW, L.foamPeakD, subW, 0.008 * S, 1, 2.4, 0.14));
    pyConeGeo.rotateX(Math.PI * 0.5);
  } else {
    const hexPts = [];
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2 + Math.PI / 6;
      hexPts.push([Math.cos(a) * L.rHex, Math.sin(a) * L.rHex]);
    }
    const hexInPts = [];
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2 + Math.PI / 6;
      hexInPts.push([Math.cos(a) * L.rHex * 0.62, Math.sin(a) * L.rHex * 0.62]);
    }
    hexOuterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, L.foamBaseD + 0.012 * S, 0.005 * S, {
      axis: 'z',
      cornerRadius: 0.012 * S,
      bevelSegments: 2
    }));
    hexInnerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexInPts, L.foamPeakD * 0.72, 0.005 * S, {
      axis: 'z',
      cornerRadius: 0.009 * S,
      bevelSegments: 2
    }));
  }

  for (let r = 0; r < L.gridRows; r++) {
    for (let c = 0; c < L.gridCols; c++) {
      const tx = startX + c * (L.tileSize + L.tileGap);
      const ty = startY + r * (L.tileSize + L.tileGap);
      const isAlt = (r + c) % 2 === 1;
      const tileMat = isAlt ? matFoamB : matFoamA;
      const tag = `r${r + 1}_c${c + 1}`;

      if (foamPattern === 'wedge_alternating' && wedgeTileGeo) {
        const tile = markNamedPart(makeMesh(`foam_wedge_tile_${tag}`, wedgeTileGeo, tileMat));
        tile.position.set(tx, ty, tileMountZ);
        tile.rotation.z = isAlt ? Math.PI * 0.5 : 0;
        animGroup.add(tile);
      } else if (foamPattern === 'pyramid_grid' && pyBaseGeo && pyConeGeo) {
        const base = markNamedPart(makeMesh(`foam_pyramid_base_${tag}`, pyBaseGeo, tileMat));
        base.position.set(tx, ty, tileMountZ + L.foamBaseD * 0.5);
        animGroup.add(base);
        const subOff = L.tileSize * 0.245;
        for (const [pi, ox, oy] of [[1, -subOff, -subOff], [2, subOff, -subOff], [3, -subOff, subOff], [4, subOff, subOff]]) {
          const pyr = makeMesh(`foam_pyramid_${tag}_${pi}`, pyConeGeo, tileMat);
          pyr.position.set(tx + ox, ty + oy, tileMountZ + L.foamBaseD + L.foamPeakD * 0.5 - 0.004 * S);
          animGroup.add(pyr);
        }
      } else if (hexOuterGeo && hexInnerGeo) {
        const hexOuter = markNamedPart(makeMesh(`foam_hex_outer_${tag}`, hexOuterGeo, tileMat));
        hexOuter.position.set(tx, ty, tileMountZ + (L.foamBaseD + 0.012 * S) * 0.5);
        animGroup.add(hexOuter);

        const depthJitter = ((r * 3 + c) % 3) * 0.008 * S;
        const hexInner = makeMesh(`foam_hex_core_${tag}`, hexInnerGeo, isAlt ? matFoamA : matFoamB);
        hexInner.position.set(tx, ty, tileMountZ + L.foamBaseD + 0.014 * S + depthJitter);
        animGroup.add(hexInner);
      }
    }
  }

  if (wedgeTileGeo) wedgeTileGeo.dispose();
  if (pyBaseGeo) pyBaseGeo.dispose();
  if (pyConeGeo) pyConeGeo.dispose();
  if (hexOuterGeo) hexOuterGeo.dispose();
  if (hexInnerGeo) hexInnerGeo.dispose();

  // 3. Corner Clamping Brackets & 1.5x Hardware Bolts
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.062 * S, L.frameD + 0.014 * S, 0.008 * S, 2, 2.5));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.012 * S, 6);
  boltGeo.rotateX(Math.PI * 0.5);

  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cTag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const cx = sx * (L.totalW * 0.5 - 0.018 * S);
      const cy = frameCenterY + sy * (L.totalH * 0.5 - 0.018 * S);
      const bracket = markNamedPart(makeMesh(`panel_corner_bracket_${cTag}`, cornerGeo, matMetal));
      bracket.position.set(cx, cy, frameCenterZ);
      animGroup.add(bracket);

      const bolt = makeMesh(`panel_corner_bolt_${cTag}`, boltGeo, matMetal);
      bolt.position.set(cx, cy, L.standoffD + L.frameD + 0.007 * S);
      animGroup.add(bolt);
    }
  }
  cornerGeo.dispose();
  boltGeo.dispose();

  // 4. Localized Studio Bias-Lighting LED Strips (Top & Bottom Bevel)
  const ledBarW = L.innerW * 0.86;
  const ledHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(ledBarW + 0.024 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.5));
  const ledStripGeo = makeRoundedBox(ledBarW, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.4);

  for (const [lTag, sy] of [['top', 1], ['bot', -1]]) {
    const ly = frameCenterY + sy * (L.totalH * 0.5 - L.frameBorder * 0.48);
    const housing = markNamedPart(makeMesh(`panel_led_housing_${lTag}`, ledHousingGeo, matMetal));
    housing.position.set(0, ly, L.standoffD + L.frameD + 0.002 * S);
    const strip = markNamedPart(makeMesh(`panel_led_strip_${lTag}`, ledStripGeo, matLed, false));
    strip.position.set(0, ly, L.standoffD + L.frameD + 0.007 * S);
    animGroup.add(housing, strip);
  }
  ledHousingGeo.dispose();
  ledStripGeo.dispose();

  // 5. Optional Flanking Corner Bass Traps (Structure Toggle)
  if (L.hasBassTraps) {
    const trapPts = [
      [0, 0],
      [L.trapW, 0],
      [L.trapW, L.trapD * 0.36],
      [L.trapW * 0.52, L.trapD],
      [0, L.trapD * 0.82]
    ];
    const trapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(trapPts, L.totalH - 0.04 * S, 0.006 * S, {
      axis: 'y',
      cornerRadius: 0.008 * S,
      bevelSegments: 2
    }));
    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trapW * 0.55, 0.032 * S, 0.028 * S, 0.005 * S, 1, 2.6));

    for (const sx of [-1, 1]) {
      const sTag = sx > 0 ? 'l' : 'r';
      const trap = markNamedPart(makeMesh(`panel_bass_trap_${sTag}`, trapGeo, matFoamB));
      if (sx < 0) {
        trap.rotation.y = Math.PI;
        trap.position.set(-L.totalW * 0.5 + 0.008 * S, frameCenterY, L.standoffD + L.trapD);
      } else {
        trap.position.set(L.totalW * 0.5 - 0.008 * S, frameCenterY, L.standoffD);
      }
      animGroup.add(trap);

      for (const [ci, cyOff] of [['t', L.totalH * 0.30], ['b', -L.totalH * 0.30]]) {
        const clip = makeMesh(`panel_trap_clip_${sTag}_${ci}`, clipGeo, matMetal);
        clip.position.set(sx * (L.totalW * 0.5 + L.trapW * 0.22), frameCenterY + cyOff, L.standoffD + 0.016 * S);
        animGroup.add(clip);
      }
    }
    trapGeo.dispose();
    clipGeo.dispose();
  }

  // 6. Front NRC Studio Rating Plaque & Canvas Decal
  const badgeW = 0.145 * S;
  const badgeH = 0.032 * S;
  const badgeFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(badgeW, badgeH, 0.008 * S, 0.003 * S, 1, 2.5));
  const badgeFrame = markNamedPart(makeMesh('panel_nrc_plaque', badgeFrameGeo, matMetal));
  mountOnBounds(badgeFrame, frameMesh, '+z', 0.002 * S, [L.totalW * 0.5 - badgeW * 0.5 - 0.068 * S, -L.totalH * 0.5 + L.frameBorder * 0.48, 0], animGroup);
  badgeFrameGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_acoustic_nrc_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badge;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = pal.glow;
    ctx2d.fillRect(14, h * 0.5 - 8, 16, 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NRC 0.85 PRO', 42, h * 0.5 + 1, w - 54);
  }, { width: 256, height: 64, roughness: 0.28, metalness: 0.18, transparent: false });

  mountSurfaceDecal('panel_nrc_decal', badgeFrame, matBadgeDecal, [badgeW * 0.90, badgeH * 0.82], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Back-3/4 Polish: French-Cleat Rails, Rubber Isolation Standoffs & LED Power Box
  const cleatW = L.totalW * 0.72;
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(cleatW, 0.042 * S, L.standoffD + 0.008 * S, 0.005 * S, 1, 2.6));
  for (const [kTag, cyOff] of [['top', L.totalH * 0.30], ['bot', -L.totalH * 0.30]]) {
    const cleat = markNamedPart(makeMesh(`panel_rear_cleat_${kTag}`, cleatGeo, matMetal));
    cleat.position.set(0, frameCenterY + cyOff, (L.standoffD + 0.008 * S) * 0.5);
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  const padGeo = new THREE.CylinderGeometry(L.rPad, L.rPad * 1.08, L.standoffD + 0.006 * S, 10);
  padGeo.rotateX(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const pad = makeMesh(`panel_rear_standoff_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, padGeo, matRubber);
      pad.position.set(
        sx * (L.totalW * 0.5 - 0.075 * S),
        frameCenterY + sy * (L.totalH * 0.5 - 0.075 * S),
        (L.standoffD + 0.006 * S) * 0.5
      );
      animGroup.add(pad);
    }
  }
  padGeo.dispose();

  const powerBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.075 * S, 0.022 * S, 0.006 * S, 1, 2.5));
  const powerBox = markNamedPart(makeMesh('panel_rear_led_controller', powerBoxGeo, matRubber));
  powerBox.position.set(0, frameCenterY, L.standoffD + 0.002 * S);
  animGroup.add(powerBox);
  powerBoxGeo.dispose();

  // 8. Standard Sockets & Physics Collider
  addSocket('wall_mount', animGroup, [0, frameCenterY, 0], [0, Math.PI, 0], {
    provides: 'prop_small'
  });
  addSocket('top_stack', animGroup, [0, L.totalH, frameCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_acoustic_panel_main',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}