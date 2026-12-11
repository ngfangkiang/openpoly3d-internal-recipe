// Asset: video_wall_panel | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Role: Modular Broadcast & Studio LED Video Wall Panel (4-View Polished, Day/Night Decoupled)

export const meta = {
  id: 'video_wall_panel',
  name: 'Video Wall Panel',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'emissive_display', 'modular_signage', 'customizable_colorway'],
  sceneTags: ['signage', 'billboard', 'video_wall', 'led', 'display', 'broadcast', 'screen', 'tech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top header mount for status beacons, broadcast cameras, or stage spotlights',
    slot_1: 'Left bezel rail mount for auxiliary speaker pods or telemetry sensors',
    slot_2: 'Right bezel rail mount for auxiliary speaker pods or telemetry sensors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_slate',
      options: ['studio_slate', 'broadcast_titanium', 'cyber_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    panelWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.2,
      min: 1.6,
      max: 3.0,
      step: 0.2
    },
    tileColumns: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasTrussRig: {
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
      label: 'Studio Broadcast Wall',
      values: { colorway: 'studio_slate', accentColor: '', panelWidth: 2.2, tileColumns: 3, hasTrussRig: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Dual-Bay Display',
      values: { colorway: 'broadcast_titanium', accentColor: '', panelWidth: 1.6, tileColumns: 2, hasTrussRig: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Arena 4-Bay Rig',
      values: { colorway: 'broadcast_titanium', accentColor: '', panelWidth: 3.0, tileColumns: 4, hasTrussRig: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Cyber Telemetry Wall',
      values: { colorway: 'cyber_obsidian', accentColor: '#00E5FF', panelWidth: 2.4, tileColumns: 3, hasTrussRig: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Low-Profile Kiosk Wall',
      values: { colorway: 'cyber_obsidian', accentColor: '#FF9E2C', panelWidth: 2.6, tileColumns: 4, hasTrussRig: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stage_truss_spotlight',
    'broadcast_control_console',
    'modular_cable_ramp',
    'portable_audio_monitor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_slate', 'broadcast_titanium', 'cyber_obsidian'], 'studio_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const panelWidth = clamp(options.panelWidth, 1.6, 3.0, 2.2);
  const tileColumns = clampInt(options.tileColumns, 2, 4, 3);
  const hasTrussRig = options.hasTrussRig !== undefined ? Boolean(options.hasTrussRig) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, panelWidth, tileColumns, hasTrussRig, nightMode, scale: scaleVal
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
    studio_slate: {
      chassis: '#3D4552',
      rubber: '#252A32',
      metal: '#B2BECB',
      hardware: '#D4A24C',
      accent: '#00E5FF',
      screenBg: '#0B1628',
      screenBar: '#1D7AFC'
    },
    broadcast_titanium: {
      chassis: '#5C6573',
      rubber: '#2C313A',
      metal: '#C8D2DC',
      hardware: '#E0AE52',
      accent: '#FF9E2C',
      screenBg: '#121A26',
      screenBar: '#F29F3D'
    },
    cyber_obsidian: {
      chassis: '#2A2F3B',
      rubber: '#1A1D24',
      metal: '#8A96A8',
      hardware: '#C99642',
      accent: '#FF3B6B',
      screenBg: '#120D1E',
      screenBar: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_slate;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const panelW = panelWidth * S;
  const panelH = clamp(panelWidth * 0.62, 1.18, 1.68, 1.36) * S;
  const cabinetD = 0.19 * S;
  const bezelW = 0.068 * S;
  const recessD = 0.048 * S;
  const footPadH = 0.026 * S;
  const sledH = 0.072 * S;
  const sledW = 0.16 * S;
  const sledD = 0.92 * S;
  const standSpanX = panelW * 0.34;
  const colW = 0.105 * S;
  const colD = 0.105 * S;
  const cabinetBottomY = 0.96 * S;
  const cabinetCenterY = cabinetBottomY + panelH * 0.5;
  const cabinetTopY = cabinetBottomY + panelH;
  const cabinetCenterZ = 0.04 * S;
  const cabinetFrontZ = cabinetCenterZ + cabinetD * 0.5;
  const cabinetBackZ = cabinetCenterZ - cabinetD * 0.5;
  const colZ = cabinetBackZ - colD * 0.5 + 0.014 * S;
  const innerW = panelW - bezelW * 2;
  const innerH = panelH - bezelW * 2;
  const trussH = 0.24 * S;
  const trussD = 0.22 * S;
  const trussY = cabinetTopY + 0.18 * S;

  const L = strictLayout({
    S, smooth, panelW, panelH, cabinetD, bezelW, recessD,
    footPadH, sledH, sledW, sledD, standSpanX, colW, colD,
    cabinetBottomY, cabinetCenterY, cabinetTopY,
    cabinetCenterZ, cabinetFrontZ, cabinetBackZ, colZ,
    innerW, innerH, trussH, trussD, trussY,
    tileColumns, hasTrussRig
  });

  const matChassis = makeMat('mat_vw_chassis', 'primary_surface', {
    color: pal.chassis,
    roughness: 0.48,
    metalness: 0.14,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_vw_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.03,
    microTexture: true,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_vw_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matHardware = makeMat('mat_vw_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_vw_glass', 'glass_clear', {
    color: '#A8DDF5',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.20,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_vw_emissive', 'emissive_core', {
    color: accentHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 1.42 : 0.26,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.26,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 1.42,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_vw_screen_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, pal.screenBg);
    grad.addColorStop(0.55, '#132642');
    grad.addColorStop(1, '#09111E');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(143, 211, 244, 0.14)';
    ctx2d.lineWidth = 1;
    for (let gx = 32; gx < w; gx += 32) {
      ctx2d.beginPath();
      ctx2d.moveTo(gx, 0);
      ctx2d.lineTo(gx, h);
      ctx2d.stroke();
    }
    for (let gy = 32; gy < h; gy += 32) {
      ctx2d.beginPath();
      ctx2d.moveTo(0, gy);
      ctx2d.lineTo(w, gy);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = 'rgba(10, 20, 36, 0.86)';
    ctx2d.fillRect(20, 18, w - 40, 36);
    ctx2d.fillStyle = accentHex;
    ctx2d.fillRect(20, 18, 8, 36);

    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LIVE BROADCAST MATRIX', 40, 36, w - 190);

    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.beginPath();
    ctx2d.arc(w - 118, 36, 6, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('ON AIR 4K', w - 104, 36, 76);

    // Left telemetry waveform bay
    ctx2d.strokeStyle = 'rgba(238, 245, 251, 0.25)';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(24, 68, w * 0.56, h - 102);

    ctx2d.strokeStyle = accentHex;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    const waveX0 = 36;
    const waveW = w * 0.56 - 24;
    const waveY = 68 + (h - 102) * 0.52;
    for (let i = 0; i <= 36; i++) {
      const t = i / 36;
      const px = waveX0 + t * waveW;
      const py = waveY - Math.sin(t * Math.PI * 5.0) * 28 * Math.sin(t * Math.PI) - Math.cos(t * Math.PI * 11.0) * 8;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();

    // Right equalizer bar bay
    const eqX = w * 0.56 + 40;
    const eqW = w - eqX - 24;
    ctx2d.strokeStyle = 'rgba(238, 245, 251, 0.25)';
    ctx2d.strokeRect(eqX, 68, eqW, h - 102);

    const barHeights = [0.42, 0.76, 0.61, 0.88, 0.54, 0.72, 0.36];
    const barGap = 8;
    const barW = (eqW - 24 - barGap * (barHeights.length - 1)) / barHeights.length;
    const barBaseY = h - 46;
    const maxBarH = h - 134;
    for (let i = 0; i < barHeights.length; i++) {
      const bh = maxBarH * barHeights[i];
      ctx2d.fillStyle = i % 2 === 0 ? accentHex : pal.screenBar;
      ctx2d.fillRect(eqX + 12 + i * (barW + barGap), barBaseY - bh, barW, bh);
    }

    ctx2d.fillStyle = 'rgba(238, 245, 251, 0.72)';
    ctx2d.font = 'bold 12px monospace';
    ctx2d.fillText('CH-01 SYNC OK   |   60.0 FPS   |   HDR10', 26, h - 18, w - 52);
  }, {
    width: 512,
    height: 256,
    transparent: false,
    roughness: 0.28,
    metalness: 0.08,
    emissive: '#FFFFFF',
    emissiveIntensity: nightMode ? 0.90 : 0.22,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.22,
    nightEmissive: '#FFFFFF',
    nightEmissiveIntensity: 0.90
  });

  const matRearDecal = makeCanvasDecal('mat_vw_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242933';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(16, 16, w - 32, 26);
    ctx2d.fillStyle = '#1A1D24';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MODULAR LED ARRAY', w * 0.5, 29, w - 40);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 13px monospace';
    ctx2d.fillText('240V AC / FIBER SYNC', w * 0.5, 68, w - 36);
    ctx2d.fillStyle = '#B2BECB';
    ctx2d.font = '12px monospace';
    ctx2d.fillText('SERVICE PANEL · IP54', w * 0.5, 98, w - 36);
  }, {
    width: 256,
    height: 128,
    roughness: 0.42,
    metalness: 0.16
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_slate;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_vw_chassis) matByName.mat_vw_chassis.color.set(p.chassis);
    if (matByName.mat_vw_rubber) matByName.mat_vw_rubber.color.set(p.rubber);
    if (matByName.mat_vw_metal) matByName.mat_vw_metal.color.set(p.metal);
    if (matByName.mat_vw_hardware) matByName.mat_vw_hardware.color.set(p.hardware);
    if (matByName.mat_vw_emissive) {
      matByName.mat_vw_emissive.color.set(aHex);
      setDayEmissive(matByName.mat_vw_emissive, aHex, 0.26);
      setNightEmissive(matByName.mat_vw_emissive, aHex, 1.42);
    }
    if (matByName.mat_vw_screen_decal) {
      setDayEmissive(matByName.mat_vw_screen_decal, '#FFFFFF', 0.22);
      setNightEmissive(matByName.mat_vw_screen_decal, '#FFFFFF', 0.90);
    }
  });

  // ---- 1. Floor Stabilizer Sleds, Rubber Pads & Support Columns ----
  const baseGroupMeshes = [];
  const footPadGeo = makeRoundedBox(L.sledW * 1.06, L.footPadH, 0.22 * S, 0.008 * S, 2, L.smooth);
  const sledGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sledW, L.sledH, L.sledD, 0.016 * S, 2, L.smooth));
  const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, L.cabinetTopY - L.footPadH - L.sledH - 0.04 * S, L.colD, 0.014 * S, 2, L.smooth));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW * 1.38, 0.068 * S, L.colD * 1.38, 0.012 * S, 2, L.smooth));

  for (const [sideIdx, sx] of [-1, 1].entries()) {
    const tag = sideIdx === 0 ? 'r' : 'l';
    const xPos = sx * L.standSpanX;

    for (const [endIdx, sz] of [-1, 1].entries()) {
      const pad = makeMesh(`stand_foot_pad_${tag}_${endIdx === 0 ? 'b' : 'f'}`, footPadGeo, matRubber);
      pad.position.set(xPos, L.footPadH * 0.5, sz * (L.sledD * 0.5 - 0.12 * S));
      animGroup.add(pad);
      baseGroupMeshes.push(pad);
    }

    const sled = markNamedPart(makeMesh(`stand_sled_${tag}`, sledGeo, matChassis));
    sled.position.set(xPos, L.footPadH + L.sledH * 0.5, -0.02 * S);
    animGroup.add(sled);
    baseGroupMeshes.push(sled);

    const colH = L.cabinetTopY - L.footPadH - L.sledH - 0.04 * S;
    const col = markNamedPart(makeMesh(`stand_column_${tag}`, colGeo, matMetal));
    col.position.set(xPos, L.footPadH + L.sledH + colH * 0.5 - 0.01 * S, L.colZ);
    animGroup.add(col);

    const baseCollar = makeMesh(`stand_base_collar_${tag}`, collarGeo, matRubber);
    baseCollar.position.set(xPos, L.footPadH + L.sledH + 0.03 * S, L.colZ);
    animGroup.add(baseCollar);
    baseGroupMeshes.push(baseCollar);

    makeStrutBetween(
      `stand_front_gusset_${tag}`,
      [xPos, L.footPadH + L.sledH * 0.65, L.sledD * 0.34],
      [xPos, L.cabinetBottomY - 0.14 * S, L.colZ],
      [0.022 * S, 0.020 * S],
      matMetal,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `stand_rear_gusset_${tag}`,
      [xPos, L.footPadH + L.sledH * 0.65, -L.sledD * 0.38],
      [xPos, L.cabinetBottomY - 0.08 * S, L.colZ],
      [0.022 * S, 0.020 * S],
      matMetal,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
  }
  footPadGeo.dispose();
  sledGeo.dispose();
  colGeo.dispose();
  collarGeo.dispose();

  const ballastGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standSpanX * 2.0 - L.sledW * 0.4, 0.068 * S, 0.16 * S, 0.012 * S, 2, L.smooth));
  const ballastBeam = markNamedPart(makeMesh('base_ballast_beam', ballastGeo, matChassis));
  ballastBeam.position.set(0, L.footPadH + L.sledH * 0.52, L.colZ);
  animGroup.add(ballastBeam);
  baseGroupMeshes.push(ballastBeam);
  ballastGeo.dispose();

  const lowerCrossbarGeo = makeRoundedBox(L.standSpanX * 2.0 + L.colW * 0.5, 0.056 * S, 0.068 * S, 0.010 * S, 2, L.smooth);
  const lowerCrossbar = makeMesh('stand_lower_crossbar', lowerCrossbarGeo, matRubber);
  lowerCrossbar.position.set(0, L.cabinetBottomY * 0.54, L.colZ);
  animGroup.add(lowerCrossbar);
  lowerCrossbarGeo.dispose();

  // ---- 2. Primary Recessed Display Cabinet, Screen & Front Glass ----
  const cabinetGeo = makeRecessedPanel(L.panelW, L.panelH, L.cabinetD, L.bezelW, L.recessD, 0.018 * S, { upAxis: '+z' });
  const cabinetMesh = markNamedPart(makeMesh('screen_cabinet', cabinetGeo, matChassis));
  cabinetMesh.position.set(0, L.cabinetCenterY, L.cabinetCenterZ);
  animGroup.add(cabinetMesh);
  cabinetGeo.dispose();

  const screenBackingD = 0.016 * S;
  const screenBackingGeo = makeRoundedBox(L.innerW - 0.008 * S, L.innerH - 0.008 * S, screenBackingD, 0.004 * S, 1, 2.5);
  const screenBacking = markNamedPart(makeMesh('screen_backing', screenBackingGeo, matRubber, false));
  const recessFloorZ = L.cabinetFrontZ - L.recessD;
  screenBacking.position.set(0, L.cabinetCenterY, recessFloorZ + screenBackingD * 0.5 + 0.004 * S);
  animGroup.add(screenBacking);
  screenBackingGeo.dispose();

  mountSurfaceDecal('screen_display_decal', screenBacking, matScreenDecal, [L.innerW * 0.96, L.innerH * 0.96], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // Modular LED tile mullion seams inside recess
  const mullionZ = recessFloorZ + screenBackingD + 0.012 * S;
  const vMullionGeo = makeRoundedBox(0.010 * S, L.innerH - 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  for (let c = 1; c < L.tileColumns; c++) {
    const mx = -L.innerW * 0.5 + (L.innerW * c) / L.tileColumns;
    const vBar = makeMesh(`screen_mullion_v_${c}`, vMullionGeo, matRubber, false);
    vBar.position.set(mx, L.cabinetCenterY, mullionZ);
    animGroup.add(vBar);
  }
  vMullionGeo.dispose();

  const hMullionGeo = makeRoundedBox(L.innerW - 0.008 * S, 0.010 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  const hBar = makeMesh('screen_mullion_h_1', hMullionGeo, matRubber, false);
  hBar.position.set(0, L.cabinetCenterY, mullionZ + 0.002 * S);
  animGroup.add(hBar);
  hMullionGeo.dispose();

  const glassGeo = makeRoundedBox(L.innerW - 0.004 * S, L.innerH - 0.004 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const frontGlass = markNamedPart(makeMesh('screen_front_glass', glassGeo, matGlass, false));
  frontGlass.position.set(0, L.cabinetCenterY, L.cabinetFrontZ - 0.010 * S);
  animGroup.add(frontGlass);
  glassGeo.dispose();

  // Corner bumper guards + chunky hex bolts + side emissive accent strips
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, L.cabinetD + 0.022 * S, 0.018 * S, 2, L.smooth));
  const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.014 * S, 6);
  const sideLedGeo = makeRoundedBox(0.018 * S, L.panelH * 0.62, 0.024 * S, 0.006 * S, 1, 2.4);

  for (const [sxIdx, sx] of [-1, 1].entries()) {
    const sTag = sxIdx === 0 ? 'r' : 'l';
    for (const [syIdx, sy] of [-1, 1].entries()) {
      const yTag = syIdx === 0 ? 'bot' : 'top';
      const bx = sx * (L.panelW * 0.5 - 0.032 * S);
      const by = L.cabinetCenterY + sy * (L.panelH * 0.5 - 0.032 * S);
      const bumper = makeMesh(`corner_bumper_${sTag}_${yTag}`, bumperGeo, matRubber);
      bumper.position.set(bx, by, L.cabinetCenterZ);
      animGroup.add(bumper);

      const bolt = makeMesh(`corner_bolt_${sTag}_${yTag}`, boltGeo, matHardware);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(bx, by, L.cabinetFrontZ + 0.012 * S);
      animGroup.add(bolt);
    }

    const sideLed = markNamedPart(makeMesh(`side_accent_led_${sTag}`, sideLedGeo, matEmissive, false));
    sideLed.position.set(sx * (L.panelW * 0.5 + 0.008 * S), L.cabinetCenterY, L.cabinetCenterZ + 0.024 * S);
    animGroup.add(sideLed);
  }
  bumperGeo.dispose();
  boltGeo.dispose();
  sideLedGeo.dispose();

  // Bottom control chin bar with 3 status LEDs & rotary dimmer knob
  const chinW = Math.min(L.panelW * 0.42, 0.86 * S);
  const chinH = 0.078 * S;
  const chinD = 0.11 * S;
  const chinGeo = bakeConvexEdgeHighlight(makeRoundedBox(chinW, chinH, chinD, 0.014 * S, 2, L.smooth));
  const chinBar = markNamedPart(makeMesh('control_chin_bar', chinGeo, matMetal));
  chinBar.position.set(0, L.cabinetBottomY - chinH * 0.42, L.cabinetCenterZ + 0.032 * S);
  animGroup.add(chinBar);
  chinGeo.dispose();

  const statusLedGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (let i = 0; i < 3; i++) {
    const led = makeMesh(`status_led_${i + 1}`, statusLedGeo, matEmissive, false);
    led.position.set((-0.06 + i * 0.035) * S, L.cabinetBottomY - chinH * 0.42, L.cabinetCenterZ + 0.032 * S + chinD * 0.5 + 0.004 * S);
    animGroup.add(led);
  }
  statusLedGeo.dispose();

  const dialGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.024 * S, 0.016 * S], [0.019 * S, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const controlDial = makeMesh('control_dimmer_dial', dialGeo, matHardware);
  controlDial.rotation.x = Math.PI * 0.5;
  controlDial.position.set(chinW * 0.34, L.cabinetBottomY - chinH * 0.42, L.cabinetCenterZ + 0.032 * S + chinD * 0.5 - 0.004 * S);
  animGroup.add(controlDial);
  dialGeo.dispose();

  // ---- 3. Back-3/4 Industrial Broadcast Rear Architecture ----
  const tileBayW = (L.panelW - 0.18 * S) / L.tileColumns;
  const rearModW = tileBayW - 0.036 * S;
  const rearModH = (L.panelH - 0.22 * S) * 0.46;
  const rearModD = 0.046 * S;
  const rearModGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearModW, rearModH, rearModD, 0.012 * S, 2, L.smooth));
  const finGeo = makeRoundedBox(rearModW * 0.72, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.072 * S, 0.026 * S, 0.006 * S, 1, 2.5));

  for (let c = 0; c < L.tileColumns; c++) {
    const cx = -L.panelW * 0.5 + 0.09 * S + tileBayW * (c + 0.5);
    for (const [rIdx, sy] of [-1, 1].entries()) {
      const cy = L.cabinetCenterY + sy * (rearModH * 0.54 + 0.018 * S);
      const rMod = makeMesh(`rear_tile_module_${c + 1}_${rIdx + 1}`, rearModGeo, matRubber);
      rMod.position.set(cx, cy, L.cabinetBackZ - rearModD * 0.42);
      animGroup.add(rMod);

      for (const fy of [-0.048 * S, 0, 0.048 * S]) {
        const fin = makeMesh(`rear_cooling_fin_${c + 1}_${rIdx + 1}_${fy > 0 ? 't' : (fy < 0 ? 'b' : 'm')}`, finGeo, matMetal);
        fin.position.set(cx, cy + fy, L.cabinetBackZ - rearModD * 0.88);
        animGroup.add(fin);
      }
    }

    if (c < L.tileColumns - 1) {
      const seamX = -L.panelW * 0.5 + 0.09 * S + tileBayW * (c + 1);
      const latch = makeMesh(`rear_quick_latch_${c + 1}`, latchGeo, matHardware);
      latch.position.set(seamX, L.cabinetCenterY, L.cabinetBackZ - 0.018 * S);
      animGroup.add(latch);
    }
  }
  rearModGeo.dispose();
  finGeo.dispose();
  latchGeo.dispose();

  // Central rear Power & Signal Controller Hub + Rear Decal + Cables
  const hubW = Math.min(L.panelW * 0.34, 0.64 * S);
  const hubH = 0.34 * S;
  const hubD = 0.095 * S;
  const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(hubW, hubH, hubD, 0.016 * S, 2, L.smooth));
  const rearHub = markNamedPart(makeMesh('rear_controller_hub', hubGeo, matChassis));
  rearHub.position.set(0, L.cabinetCenterY, L.cabinetBackZ - hubD * 0.48 - 0.028 * S);
  animGroup.add(rearHub);
  hubGeo.dispose();

  mountSurfaceDecal('rear_spec_decal', rearHub, matRearDecal, [hubW * 0.72, hubH * 0.54], {
    face: '-z',
    offsetUV: [0, 0.03 * S],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const handlePts = [
    [-0.08 * S, 0, 0],
    [-0.08 * S, 0, -0.055 * S],
    [0.08 * S, 0, -0.055 * S],
    [0.08 * S, 0, 0]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.011 * S, 14, 8, { profile: 'round' });
  const rearHandle = makeMesh('rear_service_handle', handleGeo, matMetal);
  rearHandle.position.set(0, L.cabinetCenterY - hubH * 0.32, L.cabinetBackZ - hubD - 0.016 * S);
  animGroup.add(rearHandle);
  handleGeo.dispose();

  for (const [sIdx, sx] of [-1, 1].entries()) {
    const tag = sIdx === 0 ? 'r' : 'l';
    const cablePts = [
      [sx * (hubW * 0.44), L.cabinetCenterY - hubH * 0.20, L.cabinetBackZ - hubD * 0.55],
      [sx * (L.standSpanX * 0.62), L.cabinetCenterY - hubH * 0.52, L.colZ - 0.045 * S],
      [sx * L.standSpanX, L.cabinetBottomY + 0.14 * S, L.colZ]
    ];
    const cableGeo = makeTaperedTube(cablePts, 0.014 * S, 16, 8, { profile: 'round' });
    const cable = makeMesh(`rear_power_cable_${tag}`, cableGeo, matRubber);
    animGroup.add(cable);
    cableGeo.dispose();
  }

  // ---- 4. Top-Down Polish & Optional Overhead Aluminum Truss Rig ----
  const topHeaderGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.panelW * 0.94, 0.054 * S, L.cabinetD * 0.86, 0.012 * S, 2, L.smooth));
  const topHeader = markNamedPart(makeMesh('top_header_rail', topHeaderGeo, matMetal));
  topHeader.position.set(0, L.cabinetTopY + 0.022 * S, L.cabinetCenterZ);
  animGroup.add(topHeader);
  topHeaderGeo.dispose();

  let topSocketY = L.cabinetTopY + 0.05 * S;

  if (L.hasTrussRig) {
    const trussW = L.panelW + 0.18 * S;
    const chordR = 0.016 * S;
    const trussTopY = L.trussY + L.trussH * 0.5;
    const trussBotY = L.trussY - L.trussH * 0.5;
    topSocketY = trussTopY + chordR;

    const chordGeo = makeRoundedBox(trussW, chordR * 2, chordR * 2, chordR * 0.45, 1, 2.2);
    for (const [yIdx, ty] of [trussBotY, trussTopY].entries()) {
      for (const [zIdx, tz] of [L.cabinetCenterZ - L.trussD * 0.42, L.cabinetCenterZ + L.trussD * 0.42].entries()) {
        const chord = makeMesh(`truss_chord_${yIdx}_${zIdx}`, chordGeo, matMetal);
        chord.position.set(0, ty, tz);
        animGroup.add(chord);
      }
    }
    chordGeo.dispose();

    const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.trussH + 0.03 * S, L.trussD + 0.02 * S, 0.010 * S, 2, L.smooth));
    for (const [sIdx, sx] of [-1, 1].entries()) {
      const tag = sIdx === 0 ? 'r' : 'l';
      const cap = makeMesh(`truss_end_cap_${tag}`, endCapGeo, matRubber);
      cap.position.set(sx * (trussW * 0.5), L.trussY, L.cabinetCenterZ);
      animGroup.add(cap);

      makeStrutBetween(
        `truss_riser_${tag}`,
        [sx * L.standSpanX, L.cabinetTopY - 0.01 * S, L.cabinetCenterZ],
        [sx * L.standSpanX, trussBotY + 0.01 * S, L.cabinetCenterZ],
        [0.024 * S, 0.024 * S],
        matMetal,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );

      makeStrutBetween(
        `rear_stabilizer_rod_${tag}`,
        [sx * L.standSpanX, L.footPadH + L.sledH * 0.72, -L.sledD * 0.44],
        [sx * L.standSpanX, L.cabinetTopY - 0.16 * S, L.colZ],
        [0.016 * S, 0.016 * S],
        matMetal,
        { embed: 0.020 * S, radialSeg: 8, parent: animGroup }
      );
    }
    endCapGeo.dispose();

    const bayCount = L.tileColumns + 1;
    const bayW = trussW / bayCount;
    for (let b = 0; b < bayCount; b++) {
      const x0 = -trussW * 0.5 + b * bayW;
      const x1 = x0 + bayW;
      const yA = b % 2 === 0 ? trussBotY : trussTopY;
      const yB = b % 2 === 0 ? trussTopY : trussBotY;
      makeStrutBetween(
        `truss_diag_f_${b + 1}`,
        [x0, yA, L.cabinetCenterZ + L.trussD * 0.42],
        [x1, yB, L.cabinetCenterZ + L.trussD * 0.42],
        0.010 * S,
        matMetal,
        { embed: 0.01 * S, radialSeg: 6, parent: animGroup }
      );
      makeStrutBetween(
        `truss_diag_b_${b + 1}`,
        [x0, yB, L.cabinetCenterZ - L.trussD * 0.42],
        [x1, yA, L.cabinetCenterZ - L.trussD * 0.42],
        0.010 * S,
        matMetal,
        { embed: 0.01 * S, radialSeg: 6, parent: animGroup }
      );
    }

    // Twin overhead broadcast floodlight pods
    const podBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.075 * S, -0.048 * S], [0.075 * S, -0.048 * S], [0.062 * S, 0.048 * S], [-0.062 * S, 0.048 * S]],
      0.095 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }
    ));
    const podLensGeo = makeRoundedBox(0.11 * S, 0.056 * S, 0.018 * S, 0.005 * S, 1, 2.2);

    for (const [sIdx, sx] of [-1, 1].entries()) {
      const tag = sIdx === 0 ? 'r' : 'l';
      const px = sx * (L.panelW * 0.30);
      const podY = trussTopY + 0.068 * S;
      const podZ = L.cabinetCenterZ + L.trussD * 0.36;
      const pod = markNamedPart(makeMesh(`top_flood_pod_${tag}`, podBodyGeo, matRubber));
      pod.position.set(px, podY, podZ);
      pod.rotation.x = 0.24;
      animGroup.add(pod);

      const lens = makeMesh(`top_flood_lens_${tag}`, podLensGeo, matEmissive, false);
      lens.position.set(px, podY - 0.010 * S, podZ + 0.048 * S);
      lens.rotation.x = 0.24;
      animGroup.add(lens);
    }
    podBodyGeo.dispose();
    podLensGeo.dispose();
  } else {
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.042 * S, L.cabinetD * 0.72, 0.010 * S, 2, L.smooth));
    for (const [sIdx, sx] of [-1, 1].entries()) {
      const cap = makeMesh(`top_lowprofile_cap_${sIdx === 0 ? 'r' : 'l'}`, capGeo, matRubber);
      cap.position.set(sx * L.standSpanX, L.cabinetTopY + 0.056 * S, L.cabinetCenterZ);
      animGroup.add(cap);
    }
    capGeo.dispose();
    topSocketY = L.cabinetTopY + 0.078 * S;
  }

  // ---- 5. Standard Sockets & Analytical Colliders ----
  addSocket('top_stack', animGroup, [0, topSocketY, L.cabinetCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.panelW * 0.5 + 0.025 * S, L.cabinetCenterY, L.cabinetCenterZ], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-L.panelW * 0.5 - 0.025 * S, L.cabinetCenterY, L.cabinetCenterZ], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(baseGroupMeshes, {
    name: 'col_video_wall_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(cabinetMesh, {
    name: 'col_video_wall_screen',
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