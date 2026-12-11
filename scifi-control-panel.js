// Asset: scifi_control_panel | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'scifi_control_panel',
  name: 'Sci-Fi Control Panel',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'interactive_trigger',
    'hinged_cover',
    'emissive_screen',
    'customizable_colorway'
  ],
  sceneTags: ['scifi', 'control_panel', 'console', 'terminal', 'trigger', 'futuristic', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed keypad bay beneath the hinged blast cover for keycards or datapads',
    top_stack: 'Upper telemetry hood crown for status beacons or holo projectors',
    slot_1: 'Left side auxiliary dock for handheld scanners or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_white',
      options: ['orbital_white', 'tactical_slate', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    panelWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.76,
      max: 1.18,
      step: 0.06
    },
    hasHoloAntenna: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      label: 'Orbital Command Console',
      values: { colorway: 'orbital_white', accentColor: '', panelWidth: 0.94, hasHoloAntenna: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Airlock Terminal',
      values: { colorway: 'tactical_slate', accentColor: '', panelWidth: 0.76, hasHoloAntenna: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Reactor Override',
      values: { colorway: 'hazard_amber', accentColor: '', panelWidth: 1.18, hasHoloAntenna: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Ops Telemetry',
      values: { colorway: 'tactical_slate', accentColor: '#00E5FF', panelWidth: 1.00, hasHoloAntenna: true, openAmount: 0.60, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Industrial Override',
      values: { colorway: 'hazard_amber', accentColor: '#FF3B6B', panelWidth: 1.12, hasHoloAntenna: false, openAmount: 0.45, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'scifi_keycard_reader',
    'scifi_power_cell',
    'scifi_bulkhead_door',
    'scifi_holo_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'tactical_slate', 'hazard_amber'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const panelWidth = clamp(options.panelWidth, 0.76, 1.18, 0.94);
  const hasHoloAntenna = options.hasHoloAntenna !== undefined ? Boolean(options.hasHoloAntenna) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, panelWidth, hasHoloAntenna, openAmount, nightMode, scale: scaleVal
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
    orbital_white:  { hull: '#DCE4EE', frame: '#343D4B', metal: '#9AA8B8', trim: '#D4A24C', glow: '#00E5FF', alert: '#FF3B6B' },
    tactical_slate: { hull: '#4A5568', frame: '#252B36', metal: '#8896A6', trim: '#56A846', glow: '#00E5FF', alert: '#FF9E2C' },
    hazard_amber:   { hull: '#D99326', frame: '#2E333B', metal: '#7D8794', trim: '#E5B94C', glow: '#FF9E2C', alert: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const sm = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);
  const deskW = panelWidth * S;
  const deskH = 0.22 * S;
  const deskD = 0.44 * S;
  const plinthW = deskW * 0.88;
  const plinthH = 0.11 * S;
  const plinthD = 0.62 * S;
  const pedW = deskW * 0.58;
  const pedH = 0.70 * S;
  const pedD = 0.34 * S;
  const pedZ = -0.04 * S;
  const deskY = plinthH + pedH + deskH * 0.5 - 0.02 * S;
  const deskTopY = deskY + deskH * 0.5;
  const deskZ = 0.18 * S;
  const hoodW = deskW * 0.94;
  const hoodH = 0.54 * S;
  const hoodD = 0.26 * S;
  const hoodZ = -0.155 * S;
  const hoodBaseY = deskTopY - 0.04 * S;
  const hoodY = hoodBaseY + hoodH * 0.5;
  const hoodTopY = hoodBaseY + hoodH;
  const lidHingeY = deskTopY + 0.008 * S;
  const lidHingeZ = 0.015 * S;
  const lidW = deskW * 0.78;
  const lidD = 0.34 * S;
  const lidThick = 0.018 * S;
  const L = strictLayout({
    S, sm, deskW, deskH, deskD, plinthW, plinthH, plinthD,
    pedW, pedH, pedD, pedZ, deskY, deskTopY, deskZ,
    hoodW, hoodH, hoodD, hoodZ, hoodBaseY, hoodY, hoodTopY,
    lidHingeY, lidHingeZ, lidW, lidD, lidThick
  });

  const matHull = makeMat('mat_panel_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_panel_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.78, metalness: 0.04,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matMetal = makeMat('mat_panel_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTrim = makeMat('mat_panel_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGlass = makeMat('mat_panel_glass', 'glass_clear', {
    color: '#9EE8FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_panel_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matAlert = makeMat('mat_panel_alert', 'emissive_core', {
    color: pal.alert, roughness: 0.16, metalness: 0.12,
    emissive: pal.alert, emissiveIntensity: nightMode ? 1.20 : 0.22,
    dayEmissive: pal.alert, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.alert, nightEmissiveIntensity: 1.20
  });

  const matScreenDecal = makeCanvasDecal('mat_panel_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#081520';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.22)';
    ctx2d.lineWidth = 2;
    for (let gx = 32; gx < w; gx += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
    }
    for (let gy = 32; gy < h; gy += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(0, gy); ctx2d.lineTo(w, gy); ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('SYS // OVERRIDE MK-IV', 26, 44, w - 180);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(w - 138, 22, 112, 28);
    ctx2d.fillStyle = '#081520';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('ONLINE', w - 122, 42, 92);

    const cx = 118, cy = 152, rad = 64;
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, rad, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.beginPath(); ctx2d.arc(cx, cy, rad * 0.58, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.fillStyle = 'rgba(0, 229, 255, 0.30)';
    ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.arc(cx, cy, rad, -0.7, 0.25); ctx2d.closePath(); ctx2d.fill();

    const bars = [0.78, 0.92, 0.54, 0.85, 0.66, 0.95, 0.48];
    bars.forEach((val, bi) => {
      const bx = 224 + bi * 36;
      const bh = Math.round(108 * val);
      ctx2d.fillStyle = bi === 5 ? '#FF9E2C' : '#00E5FF';
      ctx2d.fillRect(bx, 198 - bh, 22, bh);
    });
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('FLUX 94.2%  |  LOCK READY', 224, 228, w - 250);
  }, {
    width: 512, height: 256,
    transparent: false, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.26,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matRearBadge = makeCanvasDecal('mat_panel_rear_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#D99326';
    for (let sx = -h; sx < w; sx += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0); ctx2d.lineTo(sx + 14, 0);
      ctx2d.lineTo(sx + 14 + h * 0.25, 22); ctx2d.lineTo(sx + h * 0.25, 22);
      ctx2d.closePath(); ctx2d.fill();
    }
    ctx2d.strokeStyle = '#9AA8B8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#DCE4EE';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('HV-400V SERVICE', 22, 64, w - 44);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 15px monospace';
    ctx2d.fillText('UNIT OP3D-CTRL-09', 22, 98, w - 44);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.18 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_panel_hull) matByName.mat_panel_hull.color.set(p.hull);
    if (matByName.mat_panel_frame) matByName.mat_panel_frame.color.set(p.frame);
    if (matByName.mat_panel_metal) matByName.mat_panel_metal.color.set(p.metal);
    if (matByName.mat_panel_trim) matByName.mat_panel_trim.color.set(p.trim);
    if (matByName.mat_panel_glow) {
      matByName.mat_panel_glow.color.set(gHex);
      setDayEmissive(matByName.mat_panel_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_panel_glow, gHex, 1.45);
    }
    if (matByName.mat_panel_alert) {
      matByName.mat_panel_alert.color.set(p.alert);
      setDayEmissive(matByName.mat_panel_alert, p.alert, 0.22);
      setNightEmissive(matByName.mat_panel_alert, p.alert, 1.20);
    }
    if (matByName.mat_panel_screen) {
      setDayEmissive(matByName.mat_panel_screen, gHex, 0.26);
      setNightEmissive(matByName.mat_panel_screen, gHex, 1.15);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, L.sm, 0.91));
  const plinthMesh = markNamedPart(makeMesh('console_plinth', plinthGeo, matFrame));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0.02 * S);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.048 * S, 0.11 * S, 0.012 * S, 1, 2.5));
  const boltGeo = new THREE.CylinderGeometry(0.012 * S, 0.014 * S, 0.018 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.plinthW * 0.5 - 0.04 * S);
      const fz = 0.02 * S + sz * (L.plinthD * 0.5 - 0.045 * S);
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
      foot.position.set(fx, 0.024 * S, fz);
      animGroup.add(foot);
      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matTrim);
      bolt.position.set(fx, 0.052 * S, fz);
      animGroup.add(bolt);
    }
  }
  footGeo.dispose(); boltGeo.dispose();

  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.026 * S, 2, L.sm, 0.90));
  const pedMesh = markNamedPart(makeMesh('console_pedestal', pedGeo, matHull));
  pedMesh.position.set(0, L.plinthH + L.pedH * 0.5 - 0.012 * S, L.pedZ);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const frontKickGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW * 0.72, L.pedH * 0.72, 0.045 * S, 0.012 * S, 1, 2.4));
  const frontKick = makeMesh('pedestal_front_plate', frontKickGeo, matFrame);
  frontKick.position.set(0, L.plinthH + L.pedH * 0.46, L.pedZ + L.pedD * 0.5 + 0.010 * S);
  animGroup.add(frontKick);
  frontKickGeo.dispose();

  const rearHatchGeo = makeRecessedPanel(L.pedW * 0.76, L.pedH * 0.66, 0.042 * S, 0.032 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' });
  const rearHatch = markNamedPart(makeMesh('pedestal_rear_hatch', rearHatchGeo, matFrame));
  rearHatch.position.set(0, L.plinthH + L.pedH * 0.48, L.pedZ - L.pedD * 0.5 - 0.014 * S);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  mountSurfaceDecal('rear_service_badge', rearHatch, matRearBadge, [L.pedW * 0.56, 0.14 * S], {
    face: '-z',
    offsetUV: [0, 0.06 * S],
    surfaceOffset: 0.005 * S,
    insideRecess: true,
    recessDepth: 0.020 * S,
    parent: animGroup
  });

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `pedestal_strut_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.plinthW * 0.40), L.plinthH * 0.75, 0.18 * S],
      [sx * (L.deskW * 0.36), L.deskY - L.deskH * 0.35, L.deskZ + 0.08 * S],
      [0.026 * S, 0.022 * S],
      matMetal,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const deskGeo = makeRecessedPanel(L.deskW, L.deskH, L.deskD, 0.048 * S, L.deskH * 0.36, 0.016 * S, { upAxis: '+y' });
  const deskMesh = markNamedPart(makeMesh('console_desk', deskGeo, matHull));
  deskMesh.position.set(0, L.deskY, L.deskZ);
  animGroup.add(deskMesh);
  deskGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.deskH * 0.86, L.deskD * 0.92, 0.016 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    const bumper = makeMesh(`desk_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matFrame);
    bumper.position.set(sx * (L.deskW * 0.5 + 0.012 * S), L.deskY, L.deskZ);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  const chinStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deskW * 0.78, 0.032 * S, 0.028 * S, 0.008 * S, 1, 2.4));
  const chinStrip = makeMesh('desk_front_trim', chinStripGeo, matTrim);
  chinStrip.position.set(0, L.deskY + 0.042 * S, L.deskZ + L.deskD * 0.5 + 0.006 * S);
  animGroup.add(chinStrip);
  chinStripGeo.dispose();

  const bayFloorY = L.deskTopY - L.deskH * 0.36;
  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.026 * S, 0.042 * S, 0.007 * S, 1, 2.5));
  const keyCols = 5;
  const keySpan = L.deskW * 0.44;
  for (let kr = 0; kr < 2; kr++) {
    for (let kc = 0; kc < keyCols; kc++) {
      const kx = -keySpan * 0.5 - 0.06 * S + (kc / (keyCols - 1)) * keySpan;
      const kz = L.deskZ + 0.01 * S + kr * 0.068 * S;
      const kMat = (kr === 0 && kc === 0) ? matGlow : (kr === 1 && kc === 4 ? matTrim : matFrame);
      const keyMesh = makeMesh(`keypad_key_${kr}_${kc}`, keyGeo, kMat);
      keyMesh.position.set(kx, bayFloorY + 0.012 * S, kz);
      animGroup.add(keyMesh);
    }
  }
  keyGeo.dispose();

  const eStopBaseGeo = makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.046 * S, 0.018 * S], [0.036 * S, 0.024 * S], [0, 0.024 * S]
  ], 14);
  const eStopBase = makeMesh('estop_collar', eStopBaseGeo, matTrim);
  eStopBase.position.set(L.deskW * 0.27, bayFloorY, L.deskZ + 0.055 * S);
  animGroup.add(eStopBase);
  eStopBaseGeo.dispose();

  const eStopCapGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.036 * S, 0.028 * S], [0.026 * S, 0.042 * S], [0, 0.044 * S]
  ], 14);
  const eStopCap = markNamedPart(makeMesh('estop_button', eStopCapGeo, matAlert));
  eStopCap.position.set(L.deskW * 0.27, bayFloorY + 0.016 * S, L.deskZ + 0.055 * S);
  animGroup.add(eStopCap);
  eStopCapGeo.dispose();

  const dialGeo = makeLatheProfile([
    [0, 0], [0.038 * S, 0], [0.034 * S, 0.028 * S], [0.028 * S, 0.034 * S], [0, 0.034 * S]
  ], 12);
  const dialMesh = makeMesh('tuner_dial', dialGeo, matMetal);
  dialMesh.position.set(L.deskW * 0.27, bayFloorY, L.deskZ - 0.045 * S);
  animGroup.add(dialMesh);
  dialGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.deskY - 0.032 * S, L.deskZ + L.deskD * 0.5 + 0.008 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y' }
  }));
  const coreRing = makeMesh('core_cage_ring', new THREE.TorusGeometry(0.038 * S, 0.009 * S, 8, 16), matMetal);
  coreRing.position.set(0, L.deskY - 0.032 * S, L.deskZ + L.deskD * 0.5 + 0.008 * S);
  animGroup.add(coreRing);

  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const coreCrystal = markNamedPart(makeMesh('core_energy_prism', coreGeo, matGlow, false));
  corePivot.add(coreCrystal);
  coreGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const hingeBarGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, L.lidW * 0.88, 10);
  hingeBarGeo.rotateZ(Math.PI / 2);
  const hingeBar = makeMesh('cover_hinge_pin', hingeBarGeo, matMetal);
  lidOffset.add(hingeBar);
  hingeBarGeo.dispose();

  const frameRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.lidThick * 1.35, L.lidD, 0.007 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`cover_rail_${sx > 0 ? 'l' : 'r'}`, frameRailGeo, matFrame);
    rail.position.set(sx * (L.lidW * 0.5 - 0.016 * S), L.lidThick * 0.45, L.lidD * 0.5);
    lidOffset.add(rail);
  }
  frameRailGeo.dispose();

  const frontLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidThick * 1.45, 0.034 * S, 0.008 * S, 1, 2.5));
  const frontLip = markNamedPart(makeMesh('cover_front_lip', frontLipGeo, matTrim));
  frontLip.position.set(0, L.lidThick * 0.45, L.lidD - 0.012 * S);
  lidOffset.add(frontLip);
  frontLipGeo.dispose();

  const glassGeo = makeRoundedBox(L.lidW - 0.056 * S, L.lidThick * 0.65, L.lidD - 0.044 * S, 0.005 * S, 1, 2.4);
  const glassMesh = markNamedPart(makeMesh('cover_blast_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.lidThick * 0.45, L.lidD * 0.5 - 0.006 * S);
  lidOffset.add(glassMesh);
  glassGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-(L.deskW * 0.5 + 0.042 * S), L.deskY + 0.015 * S, L.deskZ + 0.02 * S], {
    role: 'lever_switch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [(openAmount - 0.5) * 1.05, 0, 0] });

  const leverHubGeo = new THREE.CylinderGeometry(0.034 * S, 0.038 * S, 0.042 * S, 12);
  leverHubGeo.rotateZ(Math.PI / 2);
  const leverHub = makeMesh('lever_housing', leverHubGeo, matMetal);
  leverHub.position.set(0.012 * S, 0, 0);
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  makeStrutBetween('lever_arm', [-0.008 * S, 0, 0], [-0.022 * S, 0.16 * S, 0.035 * S], [0.014 * S, 0.012 * S], matMetal, {
    embed: 0.012 * S, radialSeg: 8, parent: leverOffset
  });

  const handleGeo = makeLatheProfile([
    [0, -0.048 * S], [0.022 * S, -0.048 * S], [0.026 * S, 0], [0.022 * S, 0.048 * S], [0, 0.048 * S]
  ], 12);
  handleGeo.rotateZ(Math.PI / 2);
  const leverHandle = markNamedPart(makeMesh('lever_grip', handleGeo, matAlert));
  leverHandle.position.set(-0.042 * S, 0.16 * S, 0.035 * S);
  leverOffset.add(leverHandle);
  handleGeo.dispose();

  const hoodGeo = makeRecessedPanel(L.hoodW, L.hoodH, L.hoodD, 0.052 * S, 0.052 * S, 0.018 * S, { upAxis: '+z' });
  const hoodMesh = markNamedPart(makeMesh('display_hood', hoodGeo, matHull));
  hoodMesh.position.set(0, L.hoodY, L.hoodZ);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const screenPlateGeo = makeRoundedBox(L.hoodW - 0.115 * S, L.hoodH - 0.115 * S, 0.018 * S, 0.006 * S, 1, 2.4);
  const screenPlate = markNamedPart(makeMesh('display_screen_plate', screenPlateGeo, matFrame));
  screenPlate.position.set(0, L.hoodY, L.hoodZ + L.hoodD * 0.5 - 0.042 * S);
  animGroup.add(screenPlate);
  screenPlateGeo.dispose();

  mountSurfaceDecal('telemetry_display_ui', screenPlate, matScreenDecal, [L.hoodW - 0.135 * S, L.hoodH - 0.135 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const cheekShape = [
    [-0.08 * S, -L.hoodH * 0.42],
    [0.10 * S, -L.hoodH * 0.42],
    [0.08 * S, L.hoodH * 0.36],
    [-0.06 * S, L.hoodH * 0.44]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekShape, 0.038 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`hood_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matFrame);
    cheek.position.set(sx * (L.hoodW * 0.5 + 0.012 * S), L.hoodY, L.hoodZ + 0.01 * S);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW * 0.68, 0.024 * S, 0.044 * S, 0.006 * S, 1, 2.4));
  for (let fi = 0; fi < 4; fi++) {
    const fin = makeMesh(`hood_rear_fin_${fi + 1}`, finGeo, matMetal);
    fin.position.set(0, L.hoodBaseY + 0.13 * S + fi * 0.085 * S, L.hoodZ - L.hoodD * 0.5 - 0.014 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  for (const sx of [-1, 1]) {
    const cablePts = [
      [sx * (L.pedW * 0.28), L.hoodBaseY + 0.08 * S, L.hoodZ - L.hoodD * 0.42],
      [sx * (L.pedW * 0.34), L.plinthH + L.pedH * 0.58, L.pedZ - L.pedD * 0.5 - 0.075 * S],
      [sx * (L.pedW * 0.32), L.plinthH + 0.16 * S, L.pedZ - L.pedD * 0.5 - 0.065 * S],
      [sx * (L.pedW * 0.26), L.plinthH * 0.65, L.pedZ - L.pedD * 0.38]
    ];
    const cableGeo = makeTaperedTube(cablePts, [0.022 * S, 0.020 * S, 0.020 * S, 0.024 * S], 14, 8);
    const cable = makeMesh(`rear_power_cable_${sx > 0 ? 'l' : 'r'}`, cableGeo, matFrame);
    animGroup.add(cable);
    cableGeo.dispose();
  }

  if (hasHoloAntenna) {
    const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW * 0.56, 0.042 * S, 0.09 * S, 0.012 * S, 1, 2.5));
    const brow = markNamedPart(makeMesh('hood_lightbar_brow', browGeo, matFrame));
    brow.position.set(0, L.hoodTopY + 0.016 * S, L.hoodZ + 0.035 * S);
    animGroup.add(brow);
    browGeo.dispose();

    const lightStripGeo = makeRoundedBox(L.hoodW * 0.44, 0.016 * S, 0.024 * S, 0.005 * S, 1, 2.4);
    const lightStrip = makeMesh('hood_status_strip', lightStripGeo, matGlow, false);
    lightStrip.position.set(0, L.hoodTopY + 0.018 * S, L.hoodZ + 0.075 * S);
    animGroup.add(lightStrip);
    lightStripGeo.dispose();

    const antX = -L.hoodW * 0.34;
    const antBaseGeo = makeLatheProfile([
      [0, 0], [0.042 * S, 0], [0.036 * S, 0.035 * S], [0.016 * S, 0.055 * S],
      [0.010 * S, 0.28 * S], [0.018 * S, 0.30 * S], [0, 0.31 * S]
    ], 12);
    const antMast = markNamedPart(makeMesh('comms_antenna_mast', antBaseGeo, matMetal));
    antMast.position.set(antX, L.hoodTopY - 0.01 * S, L.hoodZ - 0.02 * S);
    animGroup.add(antMast);
    antBaseGeo.dispose();

    const antTip = makeMesh('comms_antenna_beacon', new THREE.SphereGeometry(0.022 * S, 10, 8), matGlow, false);
    antTip.position.set(antX, L.hoodTopY + 0.305 * S, L.hoodZ - 0.02 * S);
    animGroup.add(antTip);

    const sidePipePts = [
      [L.hoodW * 0.48, L.hoodY + 0.04 * S, L.hoodZ],
      [L.hoodW * 0.56, L.deskY + 0.08 * S, L.hoodZ + 0.02 * S],
      [L.pedW * 0.62, L.plinthH + L.pedH * 0.45, L.pedZ + 0.02 * S],
      [L.pedW * 0.46, L.plinthH + 0.08 * S, L.pedZ + 0.02 * S]
    ];
    const sidePipeGeo = makeTaperedTube(sidePipePts, 0.024 * S, 14, 8);
    const sidePipe = markNamedPart(makeMesh('side_conduit_pipe', sidePipeGeo, matTrim));
    animGroup.add(sidePipe);
    sidePipeGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, bayFloorY + 0.02 * S, L.deskZ + 0.03 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.hoodTopY + (hasHoloAntenna ? 0.038 * S : 0), L.hoodZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.deskW * 0.5 + 0.042 * S, L.deskY + 0.02 * S, L.deskZ], [0, Math.PI / 2, 0], {
    accepts: ['tool', 'pickup', 'vfx_status']
  });

  addAutoCollider([plinthMesh, pedMesh, deskMesh], {
    name: 'col_console_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(hoodMesh, {
    name: 'col_display_hood',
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