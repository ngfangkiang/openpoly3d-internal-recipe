// Asset: movie_clapperboard | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Hinged cinema director's slate with optional digital LED timecode module, studio cradle stand, and dry-erase marker tray.

export const meta = {
  id: 'movie_clapperboard',
  name: 'Movie Clapperboard',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.44,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'customizable_colorway', 'illuminated_display'],
  sceneTags: ['cinema', 'film', 'clapperboard', 'slate', 'studio', 'retro_tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front cradle utility slot for spare markers, props, or studio pickups',
    top_stack: 'Top center of hinged clapper stick for stacking miniature props or indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_noir',
      options: ['classic_noir', 'hollywood_color', 'vintage_oak']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.64,
      min: 0.50,
      max: 0.82,
      step: 0.04
    },
    hasTimecodeModule: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.45,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Classic Noir Smart Slate',
      values: { colorway: 'classic_noir', accentColor: '', boardWidth: 0.64, hasTimecodeModule: true, openAmount: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Vintage Analog Slate',
      values: { colorway: 'vintage_oak', accentColor: '', boardWidth: 0.50, hasTimecodeModule: false, openAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Hollywood Color Slate',
      values: { colorway: 'hollywood_color', accentColor: '', boardWidth: 0.82, hasTimecodeModule: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shoot Timecode Slate',
      values: { colorway: 'classic_noir', accentColor: '#FF3B30', boardWidth: 0.68, hasTimecodeModule: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Studio Analog Slate',
      values: { colorway: 'hollywood_color', accentColor: '#00E5FF', boardWidth: 0.74, hasTimecodeModule: false, openAmount: 0.30, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'studio_camera_dolly',
    'director_folding_chair',
    'studio_fresnel_spotlight',
    'retro_boom_microphone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_noir', 'hollywood_color', 'vintage_oak'], 'classic_noir');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.50, 0.82, 0.64);
  const hasTimecodeModule = options.hasTimecodeModule !== undefined ? Boolean(options.hasTimecodeModule) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasTimecodeModule, openAmount, nightMode, scale: scaleVal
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
    classic_noir: {
      slate: '#262A33',
      barBase: '#F2EFE9',
      stand: '#7A4E2D',
      metal: '#B8C4D0',
      brass: '#D4A24C',
      rubber: '#2F343D',
      marker: '#C93B4B',
      felt: '#484E5A',
      led: '#FF3B30',
      stripeColors: ['#1E222B', '#F2EFE9']
    },
    hollywood_color: {
      slate: '#1F2530',
      barBase: '#FFF6E5',
      stand: '#394B61',
      metal: '#C2CEDB',
      brass: '#E2B454',
      rubber: '#29303B',
      marker: '#2F6FD6',
      felt: '#3E4B5C',
      led: '#00E5FF',
      stripeColors: ['#E63946', '#F4A261', '#E9C46A', '#2A9D8F', '#2F6FD6', '#7B4AE2']
    },
    vintage_oak: {
      slate: '#26342D',
      barBase: '#F4EBD9',
      stand: '#9C6B3F',
      metal: '#8E99A8',
      brass: '#D4A24C',
      rubber: '#3C322A',
      marker: '#3B8C5A',
      felt: '#5A4A3A',
      led: '#FF9E2C',
      stripeColors: ['#4E321D', '#F4EBD9']
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_noir;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const boardW = boardWidth * S;
  const boardH = boardW * 0.72;
  const boardD = 0.044 * S;
  const barH = 0.072 * S;
  const barD = 0.050 * S;
  const footH = 0.014 * S;
  const standH = 0.052 * S;
  const standW = boardW * 0.84;
  const standD = 0.23 * S;
  const boardCenterY = footH + standH + boardH * 0.5 - 0.014 * S;
  const boardTopY = boardCenterY + boardH * 0.5;
  const lowerBarCenterY = boardTopY + barH * 0.5 - 0.006 * S;
  const hingeX = -boardW * 0.5 + 0.028 * S;
  const hingeY = lowerBarCenterY + barH * 0.5;
  const hingePlateW = 0.092 * S;
  const tcW = boardW * 0.76;
  const tcH = 0.088 * S;
  const tcD = 0.028 * S;
  const tcCenterY = boardTopY - tcH * 0.5 - 0.018 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const L = strictLayout({
    S, boardW, boardH, boardD, barH, barD, footH, standH, standW, standD,
    boardCenterY, boardTopY, lowerBarCenterY, hingeX, hingeY, hingePlateW,
    tcW, tcH, tcD, tcCenterY, smooth, hasTimecodeModule
  });

  const matSlate = makeMat('mat_slate_body', 'primary_surface', {
    color: pal.slate, roughness: 0.48, metalness: 0.04, microKind: 'panel_lines'
  });
  const matBar = makeMat('mat_clap_bar', 'secondary_trim', {
    color: pal.barBase, roughness: 0.44, metalness: 0.03
  });
  const matStand = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.stand, roughness: 0.74, metalness: 0.03
  });
  const matMetal = makeMat('mat_hinge_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_rubber_trim', 'cloth_accent', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matMarker = makeMat('mat_marker_body', 'secondary_trim', {
    color: pal.marker, roughness: 0.36, metalness: 0.06
  });
  const matFelt = makeMat('mat_eraser_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_led_glass', 'glass_clear', {
    color: '#9ED8F5', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matTally = makeMat('mat_tally_glow', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.14,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.25,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const drawStripeCanvas = (ctx2d, w, h, invertDir) => {
    ctx2d.fillStyle = pal.barBase;
    ctx2d.fillRect(0, 0, w, h);
    const cols = pal.stripeColors;
    const stripeCount = 7;
    const step = w / stripeCount;
    const skew = invertDir ? -h * 0.72 : h * 0.72;
    for (let i = -2; i < stripeCount + 2; i++) {
      const col = cols[((i % cols.length) + cols.length) % cols.length];
      if (col === pal.barBase) continue;
      const x0 = i * step;
      const bandW = cols.length > 2 ? step * 0.92 : step * 0.52;
      ctx2d.fillStyle = col;
      ctx2d.beginPath();
      ctx2d.moveTo(x0, 0);
      ctx2d.lineTo(x0 + bandW, 0);
      ctx2d.lineTo(x0 + bandW + skew, h);
      ctx2d.lineTo(x0 + skew, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = 'rgba(20, 24, 30, 0.35)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(2, 2, w - 4, h - 4);
  };

  const matLowerStripeDecal = makeCanvasDecal('mat_lower_stripe_decal', (ctx2d, w, h) => {
    drawStripeCanvas(ctx2d, w, h, false);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.04 });

  const matUpperStripeDecal = makeCanvasDecal('mat_upper_stripe_decal', (ctx2d, w, h) => {
    drawStripeCanvas(ctx2d, w, h, true);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.04 });

  const matSlateDecal = makeCanvasDecal('mat_slate_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.slate;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#EAE6DC';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    const row1 = Math.round(h * 0.24);
    const row2 = Math.round(h * 0.56);
    const row3 = Math.round(h * 0.78);
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(14, row1); ctx2d.lineTo(w - 14, row1);
    ctx2d.moveTo(14, row2); ctx2d.lineTo(w - 14, row2);
    ctx2d.moveTo(14, row3); ctx2d.lineTo(w - 14, row3);
    ctx2d.moveTo(Math.round(w * 0.34), row1); ctx2d.lineTo(Math.round(w * 0.34), row2);
    ctx2d.moveTo(Math.round(w * 0.67), row1); ctx2d.lineTo(Math.round(w * 0.67), row2);
    ctx2d.moveTo(Math.round(w * 0.50), row2); ctx2d.lineTo(Math.round(w * 0.50), h - 14);
    ctx2d.stroke();

    ctx2d.fillStyle = '#B8C2CE';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('PRODUCTION', 26, 38, 160);
    ctx2d.fillText('ROLL', 26, row1 + 24, 110);
    ctx2d.fillText('SCENE', Math.round(w * 0.34) + 14, row1 + 24, 120);
    ctx2d.fillText('TAKE', Math.round(w * 0.67) + 14, row1 + 24, 120);
    ctx2d.fillText('DIRECTOR', 26, row2 + 24, 160);
    ctx2d.fillText('CAMERA', Math.round(w * 0.50) + 14, row2 + 24, 160);
    ctx2d.fillText('DATE', 26, row3 + 24, 120);
    ctx2d.fillText('FILTER / SYNC', Math.round(w * 0.50) + 14, row3 + 24, 180);

    ctx2d.fillStyle = '#FFF9EE';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('NEON HORIZON', 28, row1 - 14, w - 56);
    ctx2d.font = 'bold 46px monospace';
    ctx2d.fillText('A04', 32, row2 - 18, 120);
    ctx2d.fillText('24B', Math.round(w * 0.34) + 18, row2 - 18, 130);
    ctx2d.fillText('03', Math.round(w * 0.67) + 28, row2 - 18, 110);

    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('A. CHEN', 28, row3 - 14, 190);
    ctx2d.fillText('CAM A · 35MM', Math.round(w * 0.50) + 16, row3 - 14, 200);
    ctx2d.fillText('12 / 08 / 26', 28, h - 24, 190);
    ctx2d.fillText('INT · NIGHT', Math.round(w * 0.50) + 16, h - 24, 200);
  }, { width: 512, height: 384, roughness: 0.46, metalness: 0.04 });

  const matRearSpecDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A303A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('OPENPOLY STUDIO', 20, 42, w - 40);
    ctx2d.fillStyle = '#9FB0C4';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('SLATE MK-IV · 24.000 FPS', 20, 74, w - 40);
    ctx2d.fillText('SN: OP3D-0428-KL', 20, 102, w - 40);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.35 });

  let matTimecodeDecal = null;
  if (L.hasTimecodeModule) {
    matTimecodeDecal = makeCanvasDecal('mat_timecode_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0C1016';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#232B38';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = ledHex;
      ctx2d.font = 'bold 64px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('01:24:18:09', w * 0.5, h * 0.48, w - 36);
      ctx2d.font = 'bold 16px monospace';
      ctx2d.fillStyle = '#9AD8FF';
      ctx2d.fillText('SMPTE 24FPS · GENLOCK', w * 0.5, h * 0.84, w - 40);
    }, {
      width: 512, height: 128, roughness: 0.16, metalness: 0.08, transparent: false,
      emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
      dayEmissive: ledHex, dayEmissiveIntensity: 0.42,
      nightEmissive: ledHex, nightEmissiveIntensity: 1.65,
      nightUseAccent: true
    });
  }

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_noir;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_slate_body) matByName.mat_slate_body.color.set(p.slate);
    if (matByName.mat_clap_bar) matByName.mat_clap_bar.color.set(p.barBase);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.stand);
    if (matByName.mat_hinge_metal) matByName.mat_hinge_metal.color.set(p.metal);
    if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
    if (matByName.mat_rubber_trim) matByName.mat_rubber_trim.color.set(p.rubber);
    if (matByName.mat_marker_body) matByName.mat_marker_body.color.set(p.marker);
    if (matByName.mat_eraser_felt) matByName.mat_eraser_felt.color.set(p.felt);
    if (matByName.mat_tally_glow) {
      matByName.mat_tally_glow.color.set(lHex);
      setDayEmissive(matByName.mat_tally_glow, lHex, 0.25);
      setNightEmissive(matByName.mat_tally_glow, lHex, 1.55);
    }
    if (matByName.mat_timecode_decal) {
      setDayEmissive(matByName.mat_timecode_decal, lHex, 0.42);
      setNightEmissive(matByName.mat_timecode_decal, lHex, 1.65);
    }
  });

  // 1. Weighted Studio Display Stand & Marker Tray
  const standGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW, L.standH, L.standD, 0.014 * S, 2, L.smooth, 0.94));
  const standBase = markNamedPart(makeMesh('stand_base', standGeo, matStand));
  standBase.position.set(0, L.footH + L.standH * 0.5, 0.015 * S);
  animGroup.add(standBase);
  standGeo.dispose();

  const footGeo = makeRoundedBox(0.064 * S, L.footH + 0.004 * S, 0.056 * S, 0.006 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.standW * 0.42), L.footH * 0.5, 0.015 * S + sz * (L.standD * 0.36));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.068 * S, 0], [0.068 * S, 0], [0.044 * S, 0.088 * S], [-0.044 * S, 0.088 * S]],
    0.032 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const cheek = markNamedPart(makeMesh(`stand_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matStand));
    cheek.position.set(sx * (L.standW * 0.36), L.footH + L.standH - 0.010 * S, 0);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const trayLipGeo = makeRoundedBox(L.standW * 0.86, 0.014 * S, 0.016 * S, 0.005 * S, 1, 2.3);
  const trayLip = makeMesh('stand_tray_lip', trayLipGeo, matMetal);
  trayLip.position.set(0, L.footH + L.standH + 0.004 * S, L.standD * 0.5 + 0.004 * S);
  animGroup.add(trayLip);
  trayLipGeo.dispose();

  // Dry-Erase Studio Marker Pen resting in front tray (left side)
  const rMarker = 0.013 * S;
  const markerLen = 0.165 * S;
  const markerBarrelGeo = makeLatheProfile([
    [0, -markerLen * 0.5],
    [rMarker * 0.85, -markerLen * 0.5],
    [rMarker, -markerLen * 0.44],
    [rMarker, markerLen * 0.22],
    [rMarker * 0.88, markerLen * 0.26],
    [0, markerLen * 0.26]
  ], 12);
  const markerCapGeo = makeLatheProfile([
    [0, markerLen * 0.22],
    [rMarker * 1.08, markerLen * 0.22],
    [rMarker * 1.08, markerLen * 0.48],
    [rMarker * 0.90, markerLen * 0.52],
    [0, markerLen * 0.52]
  ], 12);
  const markerYaw = (rand() - 0.5) * 0.07;
  const markerY = L.footH + L.standH + rMarker * 0.86;
  const markerZ = L.boardD * 0.5 + 0.044 * S;
  const markerX = -L.standW * 0.18;

  const markerBarrel = markNamedPart(makeMesh('marker_barrel', markerBarrelGeo, matBar));
  markerBarrel.rotation.set(0, markerYaw, -Math.PI * 0.5);
  markerBarrel.position.set(markerX, markerY, markerZ);
  animGroup.add(markerBarrel);

  const markerCap = makeMesh('marker_cap', markerCapGeo, matMarker);
  markerCap.rotation.set(0, markerYaw, -Math.PI * 0.5);
  markerCap.position.set(markerX, markerY, markerZ);
  animGroup.add(markerCap);

  const clipGeo = makeRoundedBox(0.042 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  const markerClip = makeMesh('marker_clip', clipGeo, matMetal);
  markerClip.position.set(markerX + markerLen * 0.34, markerY + rMarker * 1.04, markerZ);
  animGroup.add(markerClip);
  markerBarrelGeo.dispose(); markerCapGeo.dispose(); clipGeo.dispose();

  // Studio Felt Eraser resting on right side of front tray (spaced cleanly from marker)
  const eraserW = 0.092 * S;
  const eraserH = 0.026 * S;
  const eraserD = 0.044 * S;
  const eraserX = L.standW * 0.25;
  const eraserYaw = (rand() - 0.5) * 0.08;
  const eraserFeltGeo = makeRoundedBox(eraserW, eraserH * 0.48, eraserD, 0.004 * S, 1, 2.2);
  const eraserFelt = makeMesh('eraser_felt', eraserFeltGeo, matFelt);
  eraserFelt.position.set(eraserX, L.footH + L.standH + eraserH * 0.20, markerZ + 0.002 * S);
  eraserFelt.rotation.y = eraserYaw;
  animGroup.add(eraserFelt);

  const eraserWoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(eraserW + 0.006 * S, eraserH * 0.56, eraserD + 0.006 * S, 0.006 * S, 1, 2.4));
  const eraserWood = markNamedPart(makeMesh('eraser_handle', eraserWoodGeo, matStand));
  eraserWood.position.set(eraserX, L.footH + L.standH + eraserH * 0.64, markerZ + 0.002 * S);
  eraserWood.rotation.y = eraserYaw;
  animGroup.add(eraserWood);
  eraserFeltGeo.dispose(); eraserWoodGeo.dispose();

  // 2. Main Slate Body, Corner Bumpers & Front/Rear Decals
  const slateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.012 * S, 2, L.smooth));
  const slateBody = markNamedPart(makeMesh('slate_body', slateGeo, matSlate));
  slateBody.position.set(0, L.boardCenterY, 0);
  animGroup.add(slateBody);
  slateGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, L.boardD + 0.012 * S, 0.009 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const bumper = makeMesh(`slate_corner_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matRubber);
    bumper.position.set(sx * (L.boardW * 0.5 - 0.016 * S), L.boardCenterY - L.boardH * 0.5 + 0.016 * S, 0);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  const decalH = L.hasTimecodeModule ? L.boardH - L.tcH - 0.068 * S : L.boardH - 0.052 * S;
  const decalOffsetV = L.hasTimecodeModule ? -(L.tcH * 0.5 + 0.014 * S) : 0;
  mountSurfaceDecal('slate_front_decal', slateBody, matSlateDecal, [L.boardW - 0.056 * S, decalH], {
    face: '+z',
    offsetUV: [0, decalOffsetV],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear Reinforcement Ribs, Ergonomic Grip Handle & Studio Asset Tag (Back-3/4 Polish)
  const ribGeo = makeRoundedBox(0.028 * S, L.boardH * 0.78, 0.014 * S, 0.005 * S, 1, 2.3);
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`rear_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matRubber);
    rib.position.set(sx * (L.boardW * 0.34), L.boardCenterY, -(L.boardD * 0.5 + 0.004 * S));
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const handlePts = [
    [L.boardW * 0.34, L.boardCenterY + 0.075 * S, -(L.boardD * 0.5 - 0.006 * S)],
    [L.boardW * 0.34, L.boardCenterY + 0.062 * S, -(L.boardD * 0.5 + 0.044 * S)],
    [L.boardW * 0.34, L.boardCenterY - 0.062 * S, -(L.boardD * 0.5 + 0.044 * S)],
    [L.boardW * 0.34, L.boardCenterY - 0.075 * S, -(L.boardD * 0.5 - 0.006 * S)]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.012 * S, 14, 8, { profile: 'round' });
  const rearHandle = markNamedPart(makeMesh('rear_grip_handle', handleGeo, matMetal));
  animGroup.add(rearHandle);
  handleGeo.dispose();

  mountSurfaceDecal('rear_spec_decal', slateBody, matRearSpecDecal, [L.boardW * 0.42, 0.095 * S], {
    face: '-z',
    offsetUV: [-0.02 * S, -L.boardH * 0.22],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Optional Digital LED Timecode Module & Rear Battery/Sync Pack
  if (L.hasTimecodeModule && matTimecodeDecal) {
    const tcHousingGeo = makeRecessedPanel(L.tcW, L.tcH, L.tcD, 0.014 * S, 0.010 * S, 0.006 * S, { upAxis: '+z' });
    const tcHousing = markNamedPart(makeMesh('timecode_housing', tcHousingGeo, matRubber));
    tcHousing.position.set(0, L.tcCenterY, L.boardD * 0.5 + L.tcD * 0.5 - 0.008 * S);
    animGroup.add(tcHousing);
    tcHousingGeo.dispose();

    const tcPlateGeo = makeRoundedBox(L.tcW - 0.032 * S, L.tcH - 0.030 * S, 0.006 * S, 0.002 * S, 1, 2.2);
    const tcPlate = makeMesh('timecode_led_plate', tcPlateGeo, matSlate);
    tcPlate.position.set(0, L.tcCenterY, L.boardD * 0.5 + L.tcD - 0.018 * S);
    animGroup.add(tcPlate);
    tcPlateGeo.dispose();

    mountSurfaceDecal('timecode_led_decal', tcPlate, matTimecodeDecal, [L.tcW - 0.036 * S, L.tcH - 0.034 * S], {
      face: '+z',
      surfaceOffset: 0.0042 * S,
      parent: animGroup
    });

    const tcGlassGeo = makeRoundedBox(L.tcW - 0.026 * S, L.tcH - 0.024 * S, 0.004 * S, 0.002 * S, 1, 2.1);
    const tcGlass = makeMesh('timecode_glass', tcGlassGeo, matGlass, false);
    tcGlass.position.set(0, L.tcCenterY, L.boardD * 0.5 + L.tcD - 0.009 * S);
    animGroup.add(tcGlass);
    tcGlassGeo.dispose();

    const tallyBezelGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.014 * S, 10);
    const tallyBezel = makeMesh('tally_bezel', tallyBezelGeo, matMetal);
    tallyBezel.rotation.x = Math.PI * 0.5;
    tallyBezel.position.set(L.tcW * 0.5 + 0.024 * S, L.tcCenterY, L.boardD * 0.5 + 0.004 * S);
    animGroup.add(tallyBezel);
    tallyBezelGeo.dispose();

    const tallyGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
    const tallyLed = markNamedPart(makeMesh('tally_led', tallyGemGeo, matTally, false));
    tallyLed.position.set(L.tcW * 0.5 + 0.024 * S, L.tcCenterY, L.boardD * 0.5 + 0.013 * S);
    animGroup.add(tallyLed);
    tallyGemGeo.dispose();

    // Rear Battery Compartment, BNC Sync Jack & Rotary FPS Dial
    const battGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.34, 0.115 * S, 0.032 * S, 0.008 * S, 1, 2.4));
    const rearBatt = markNamedPart(makeMesh('rear_battery_pack', battGeo, matRubber));
    rearBatt.position.set(-0.04 * S, L.tcCenterY - 0.01 * S, -(L.boardD * 0.5 + 0.012 * S));
    animGroup.add(rearBatt);
    battGeo.dispose();

    const rBnc = 0.011 * S;
    const bncGeo = makeLatheProfile([
      [0, 0], [rBnc * 1.15, 0], [rBnc * 1.15, 0.014 * S],
      [rBnc * 0.85, 0.016 * S], [rBnc * 0.85, 0.026 * S], [0, 0.026 * S]
    ], 10);
    const rearBnc = makeMesh('rear_bnc_jack', bncGeo, matMetal);
    rearBnc.rotation.x = -Math.PI * 0.5;
    rearBnc.position.set(L.boardW * 0.19, L.tcCenterY + 0.016 * S, -(L.boardD * 0.5 + 0.002 * S));
    animGroup.add(rearBnc);
    bncGeo.dispose();

    const rDial = 0.018 * S;
    const dialGeo = makeLatheProfile([
      [0, 0], [rDial, 0], [rDial, 0.014 * S], [rDial * 0.82, 0.018 * S], [0, 0.018 * S]
    ], 12);
    const rearDial = makeMesh('rear_fps_dial', dialGeo, matBrass);
    rearDial.rotation.x = -Math.PI * 0.5;
    rearDial.position.set(L.boardW * 0.19, L.tcCenterY - 0.032 * S, -(L.boardD * 0.5 + 0.002 * S));
    animGroup.add(rearDial);
    dialGeo.dispose();
  }

  // 4. Fixed Lower Clapper Bar & Left Hinge Hardware
  const lowerBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.barH, L.barD, 0.010 * S, 2, L.smooth));
  const lowerBar = markNamedPart(makeMesh('lower_clapper_bar', lowerBarGeo, matBar));
  lowerBar.position.set(0, L.lowerBarCenterY, 0);
  animGroup.add(lowerBar);
  lowerBarGeo.dispose();

  const stripeDecalW = L.boardW - L.hingePlateW - 0.024 * S;
  const stripeDecalH = L.barH * 0.84;
  const stripeOffsetU = L.hingePlateW * 0.5 + 0.004 * S;

  mountSurfaceDecal('lower_stripe_front', lowerBar, matLowerStripeDecal, [stripeDecalW, stripeDecalH], {
    face: '+z',
    offsetUV: [stripeOffsetU, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('lower_stripe_back', lowerBar, matLowerStripeDecal, [stripeDecalW, stripeDecalH], {
    face: '-z',
    offsetUV: [-stripeOffsetU, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const hingePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.030 * S, -0.044 * S],
      [L.hingePlateW - 0.030 * S, -0.044 * S],
      [L.hingePlateW - 0.044 * S, 0.028 * S],
      [-0.030 * S, 0.032 * S]
    ],
    0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const rBolt = 0.0095 * S;
  const boltGeo = new THREE.SphereGeometry(rBolt, 8, 6);
  for (const sz of [-1, 1]) {
    const plate = makeMesh(`hinge_plate_${sz > 0 ? 'f' : 'b'}`, hingePlateGeo, matMetal);
    plate.position.set(L.hingeX, L.lowerBarCenterY, sz * (L.barD * 0.5 + 0.004 * S));
    animGroup.add(plate);

    for (const [bi, bx, by] of [[1, 0.002 * S, -0.016 * S], [2, 0.040 * S, -0.016 * S]]) {
      const bolt = makeMesh(`hinge_bolt_${sz > 0 ? 'f' : 'b'}_${bi}`, boltGeo, matBrass);
      bolt.position.set(L.hingeX + bx, L.lowerBarCenterY + by, sz * (L.barD * 0.5 + 0.011 * S));
      animGroup.add(bolt);
    }
  }
  hingePlateGeo.dispose();

  const rPin = 0.015 * S;
  const pinGeo = new THREE.CylinderGeometry(rPin, rPin, L.barD + 0.030 * S, 12);
  const hingePin = markNamedPart(makeMesh('hinge_pivot_pin', pinGeo, matBrass));
  hingePin.rotation.x = Math.PI * 0.5;
  hingePin.position.set(L.hingeX, L.hingeY, 0);
  animGroup.add(hingePin);
  pinGeo.dispose();

  // 5. Hinged Upper Clapper Stick (Zeroed Rest Pose + Offset Sink)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.hingeX, L.hingeY, 0], {
    role: 'clapstick_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 48] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, 0, openAmount * 0.72] });

  const upperBarCenterX = -L.hingeX;
  const upperBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.barH, L.barD, 0.010 * S, 2, L.smooth));
  const upperBar = markNamedPart(makeMesh('upper_clapper_bar', upperBarGeo, matBar));
  upperBar.position.set(upperBarCenterX, L.barH * 0.5, 0);
  leverOffset.add(upperBar);
  upperBarGeo.dispose();

  mountSurfaceDecal('upper_stripe_front', upperBar, matUpperStripeDecal, [stripeDecalW, stripeDecalH], {
    face: '+z',
    offsetUV: [stripeOffsetU, 0],
    surfaceOffset: 0.0045 * S,
    parent: leverOffset
  });
  mountSurfaceDecal('upper_stripe_back', upperBar, matUpperStripeDecal, [stripeDecalW, stripeDecalH], {
    face: '-z',
    offsetUV: [-stripeOffsetU, 0],
    surfaceOffset: 0.0045 * S,
    parent: leverOffset
  });

  const upperStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hingePlateW * 0.88, L.barH * 0.76, 0.010 * S, 0.004 * S, 1, 2.3));
  for (const sz of [-1, 1]) {
    const strap = makeMesh(`upper_hinge_strap_${sz > 0 ? 'f' : 'b'}`, upperStrapGeo, matMetal);
    strap.position.set(L.hingePlateW * 0.24, L.barH * 0.44, sz * (L.barD * 0.5 + 0.004 * S));
    leverOffset.add(strap);

    const bolt = makeMesh(`upper_hinge_bolt_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
    bolt.position.set(L.hingePlateW * 0.44, L.barH * 0.46, sz * (L.barD * 0.5 + 0.011 * S));
    leverOffset.add(bolt);
  }
  upperStrapGeo.dispose(); boltGeo.dispose();

  const tipGeo = makeRoundedBox(0.034 * S, L.barH + 0.008 * S, L.barD + 0.008 * S, 0.008 * S, 1, 2.4);
  const clapTip = markNamedPart(makeMesh('clap_grip_tip', tipGeo, matRubber));
  clapTip.position.set(upperBarCenterX + L.boardW * 0.5 - 0.012 * S, L.barH * 0.5, 0);
  leverOffset.add(clapTip);
  tipGeo.dispose();

  const magnetGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.010 * S, 8);
  const magnetPin = makeMesh('clap_magnet_pin', magnetGeo, matBrass);
  magnetPin.position.set(upperBarCenterX + L.boardW * 0.40, 0.004 * S, 0);
  leverOffset.add(magnetPin);
  magnetGeo.dispose();

  // 6. Standard Sockets & Analytical Collider
  addSocket('slot_1', animGroup, [0, L.footH + L.standH + 0.012 * S, L.boardD * 0.5 + 0.048 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('top_stack', leverOffset, [upperBarCenterX, L.barH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_clapperboard_body',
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