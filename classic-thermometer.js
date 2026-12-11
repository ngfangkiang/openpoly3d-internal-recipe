// Asset: classic_thermometer | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Stylized laboratory & weather showcase thermometer with graduated °C/°F scale,
// glass capillary reservoir, sliding meniscus indicator, and toggleable protective bulb cage.

export const meta = {
  id: 'classic_thermometer',
  name: 'Classic Laboratory Thermometer',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'scientific_instrument', 'temperature_gauge', 'customizable_colorway'],
  sceneTags: ['science', 'thermometer', 'temperature', 'lab', 'education', 'weather', 'instrument', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Top callout anchor above the thermometer crown for temperature HUD tags or floating annotations'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_lab',
      options: ['clinical_lab', 'vintage_brass', 'arctic_weather']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.85,
      max: 1.30,
      step: 0.05
    },
    hasProtectiveCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    temperatureLevel: {
      type: 'number',
      group: 'state',
      default: 0.62,
      min: 0.10,
      max: 0.95,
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Lab Standard',
      values: { colorway: 'clinical_lab', accentColor: '', bodyHeight: 1.05, hasProtectiveCage: true, temperatureLevel: 0.62, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Arctic Probe',
      values: { colorway: 'arctic_weather', accentColor: '', bodyHeight: 0.85, hasProtectiveCage: false, temperatureLevel: 0.20, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Brass Observatory',
      values: { colorway: 'vintage_brass', accentColor: '', bodyHeight: 1.30, hasProtectiveCage: true, temperatureLevel: 0.85, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night High-Temp Alert',
      values: { colorway: 'clinical_lab', accentColor: '#FF3B6B', bodyHeight: 1.10, hasProtectiveCage: true, temperatureLevel: 0.90, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Slim Vintage Wall Gauge',
      values: { colorway: 'vintage_brass', accentColor: '#FF9E2C', bodyHeight: 1.15, hasProtectiveCage: false, temperatureLevel: 0.45, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'lab_glass_beaker',
    'brass_barometer_dial',
    'optical_microscope_showcase',
    'digital_hygrometer_station'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
    bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_lab', 'vintage_brass', 'arctic_weather'], 'clinical_lab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyHeight = clamp(options.bodyHeight, 0.85, 1.30, 1.05);
  const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
  const temperatureLevel = clamp(options.temperatureLevel, 0.10, 0.95, 0.62);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyHeight, hasProtectiveCage, temperatureLevel, nightMode, scale: S
  });

  const PALETTES = {
    clinical_lab:   { board: '#EEF3F8', metal: '#B8C4D0', dark: '#2E3642', plinth: '#252B36', liquid: '#E63946', glass: '#B5E4FA', plaqueBg: '#111822' },
    vintage_brass:  { board: '#7D4E2D', metal: '#D4A24C', dark: '#3A2E25', plinth: '#2B211A', liquid: '#D93829', glass: '#CBEBF8', plaqueBg: '#1E1610' },
    arctic_weather: { board: '#DCE8F2', metal: '#7898B8', dark: '#243447', plinth: '#1E2A38', liquid: '#00B4D8', glass: '#C6F0FF', plaqueBg: '#0E1A26' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_lab;
  const liquidHex = resolveHex(accentColor, pal.liquid);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const footH = 0.024 * S;
  const plinthW = 0.56 * S;
  const plinthH = 0.11 * S;
  const plinthD = 0.42 * S;
  const cradleH = 0.10 * S;
  const boardW = 0.34 * S;
  const boardH = bodyHeight * S;
  const boardD = 0.095 * S;
  const boardBottomY = footH + plinthH + cradleH;
  const boardCenterY = boardBottomY + boardH * 0.5;
  const boardFrontZ = boardD * 0.5;
  const recessW = boardW * 0.76;
  const recessH = boardH * 0.78;
  const recessD = 0.036 * S;
  const recessDepth = 0.022 * S;
  const recessCenterY = boardBottomY + boardH * 0.52;
  const recessCenterZ = boardFrontZ + recessD * 0.5 - 0.008 * S;
  const rBulbOuter = 0.068 * S;
  const rBulbInner = 0.052 * S;
  const rTubeOuter = 0.024 * S;
  const rTubeInner = 0.013 * S;
  const bulbCenterY = boardBottomY + boardH * 0.14;
  const tubeTopY = boardBottomY + boardH * 0.90;
  const tubeZ = recessCenterZ + recessD * 0.5 + rTubeOuter * 0.85;
  const colBaseY = bulbCenterY + rBulbOuter * 0.72;
  const colSpanH = (tubeTopY - 0.04 * S) - colBaseY;
  const liquidH = colSpanH * temperatureLevel;
  const tempC = Math.round(-20 + temperatureLevel * 120);
  const tempF = Math.round(tempC * 1.8 + 32);

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, cradleH,
    boardW, boardH, boardD, boardBottomY, boardCenterY, boardFrontZ,
    recessW, recessH, recessD, recessDepth, recessCenterY, recessCenterZ,
    rBulbOuter, rBulbInner, rTubeOuter, rTubeInner,
    bulbCenterY, tubeTopY, tubeZ, colBaseY, colSpanH, liquidH, tempC, tempF,
    hasProtectiveCage
  });

  const isWood = colorway === 'vintage_brass';
  const matBoard = makeMat('mat_thermo_board', isWood ? 'wood_natural' : 'primary_surface', {
    color: pal.board,
    roughness: isWood ? 0.72 : 0.42,
    metalness: isWood ? 0.03 : 0.08,
    hdrClearcoat: isWood ? 0.25 : 0.55,
    microKind: isWood ? 'wood' : 'panel_lines'
  });
  const matMetal = makeMat('mat_thermo_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_thermo_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.58, metalness: 0.22
  });
  const matPlinth = makeMat('mat_thermo_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_thermo_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.09, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matLiquid = makeMat('mat_thermo_liquid', 'emissive_core', {
    color: liquidHex, roughness: 0.14, metalness: 0.10,
    emissive: liquidHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: liquidHex, dayEmissiveIntensity: 0.22,
    nightEmissive: liquidHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matScaleDecal = makeCanvasDecal('mat_thermo_scale_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7FAFC';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#CBD5E1';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    // Center thermal zone rail
    const grad = ctx2d.createLinearGradient(0, h * 0.90, 0, h * 0.10);
    grad.addColorStop(0.0, '#2F80ED');
    grad.addColorStop(0.45, '#27AE60');
    grad.addColorStop(0.75, '#F2994A');
    grad.addColorStop(1.0, '#EB5757');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(w * 0.45, h * 0.10, w * 0.10, h * 0.78);

    // Headers
    ctx2d.fillStyle = '#1E293B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('°C', w * 0.22, 46, w * 0.32);
    ctx2d.fillText('°F', w * 0.78, 46, w * 0.32);

    // Graduated ticks (-20°C to 100°C)
    ctx2d.font = 'bold 18px monospace';
    const steps = 12;
    for (let i = 0; i <= steps; i++) {
      const frac = i / steps;
      const y = h * 0.86 - frac * (h * 0.72);
      const isMajor = i % 2 === 0;
      const tickLen = isMajor ? 28 : 14;
      ctx2d.strokeStyle = isMajor ? '#1E293B' : '#64748B';
      ctx2d.lineWidth = isMajor ? 3 : 2;

      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.43, y);
      ctx2d.lineTo(w * 0.43 - tickLen, y);
      ctx2d.moveTo(w * 0.57, y);
      ctx2d.lineTo(w * 0.57 + tickLen, y);
      ctx2d.stroke();

      if (isMajor) {
        const cVal = -20 + i * 10;
        const fVal = Math.round(cVal * 1.8 + 32);
        ctx2d.fillStyle = cVal >= 60 ? '#C93B4B' : (cVal <= 0 ? '#2F6FD6' : '#1E293B');
        ctx2d.textAlign = 'right';
        ctx2d.fillText(`${cVal}`, w * 0.43 - tickLen - 6, y + 6, w * 0.28);
        ctx2d.textAlign = 'left';
        ctx2d.fillText(`${fVal}`, w * 0.57 + tickLen + 6, y + 6, w * 0.28);
      }
    }
  }, {
    width: 256, height: 512, roughness: 0.36, metalness: 0.04,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.04,
    nightEmissive: '#94D2FF', nightEmissiveIntensity: 0.35
  });

  const matPlaqueDecal = makeCanvasDecal('mat_thermo_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plaqueBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = liquidHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('THERMAL CALIBRATION', 30, 48, w - 60);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 54px monospace';
    ctx2d.fillText(`${L.tempC}°C  /  ${L.tempF}°F`, 30, 118, w - 60);
  }, {
    width: 512, height: 160, roughness: 0.22, metalness: 0.08,
    dayEmissive: liquidHex, dayEmissiveIntensity: 0.22,
    nightEmissive: liquidHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_lab;
    const liq = rHex(applied.accentColor, p.liquid);
    if (matByName.mat_thermo_board) matByName.mat_thermo_board.color.set(p.board);
    if (matByName.mat_thermo_metal) matByName.mat_thermo_metal.color.set(p.metal);
    if (matByName.mat_thermo_dark) matByName.mat_thermo_dark.color.set(p.dark);
    if (matByName.mat_thermo_plinth) matByName.mat_thermo_plinth.color.set(p.plinth);
    if (matByName.mat_thermo_glass) matByName.mat_thermo_glass.color.set(p.glass);
    if (matByName.mat_thermo_liquid) {
      matByName.mat_thermo_liquid.color.set(liq);
      setDayEmissive(matByName.mat_thermo_liquid, liq, 0.22);
      setNightEmissive(matByName.mat_thermo_liquid, liq, 1.35);
    }
    if (matByName.mat_thermo_plaque_decal) {
      setDayEmissive(matByName.mat_thermo_plaque_decal, liq, 0.22);
      setNightEmissive(matByName.mat_thermo_plaque_decal, liq, 1.25);
    }
    if (matByName.mat_thermo_scale_decal) {
      setDayEmissive(matByName.mat_thermo_scale_decal, '#FFFFFF', 0.04);
      setNightEmissive(matByName.mat_thermo_scale_decal, '#94D2FF', 0.35);
    }
  });

  // 1. Weighted Showcase Plinth & Spec Plaque
  const plinth = markNamedPart(makeMesh(
    'thermometer_plinth',
    makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
    matPlinth
  ));
  plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinth);

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.footH, 0.085 * S, 0.010 * S, 2, roleProfile.smoothness));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
      foot.position.set(sx * (L.plinthW * 0.38), L.footH * 0.5, sz * (L.plinthD * 0.36));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthCollar = markNamedPart(makeMesh(
    'plinth_collar',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.72, 0.028 * S, L.plinthD * 0.68, 0.012 * S, 2, roleProfile.smoothness)),
    matMetal
  ));
  plinthCollar.position.set(0, L.footH + L.plinthH + 0.012 * S, 0);
  animGroup.add(plinthCollar);

  const plaqueBezel = markNamedPart(makeMesh(
    'plinth_plaque_bezel',
    bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.082 * S, 0.032 * S, 0.010 * S, 2, roleProfile.smoothness)),
    matMetal
  ));
  mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
  mountSurfaceDecal('plinth_plaque_face', plaqueBezel, matPlaqueDecal, [0.24 * S, 0.062 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. Cradle Saddle, Support Struts & Main Sculpted Backplate
  const cradleSaddle = markNamedPart(makeMesh(
    'cradle_saddle',
    bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.74, L.cradleH + 0.025 * S, L.boardD * 1.45, 0.016 * S, 2, roleProfile.smoothness)),
    matDark
  ));
  cradleSaddle.position.set(0, L.footH + L.plinthH + L.cradleH * 0.5, 0);
  animGroup.add(cradleSaddle);

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `cradle_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.plinthW * 0.28, L.footH + L.plinthH + 0.014 * S, -L.plinthD * 0.16],
      [sx * L.boardW * 0.34, L.boardBottomY + L.boardH * 0.16, -L.boardD * 0.32],
      [0.016 * S, 0.013 * S],
      matMetal,
      { embed: 0.020 * S, radialSeg: 10, parent: animGroup }
    );
  }

  const backplate = markNamedPart(makeMesh(
    'thermometer_backplate',
    makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.044 * S, 3, roleProfile.smoothness, 0.96),
    matBoard
  ));
  backplate.position.set(0, L.boardCenterY, 0);
  animGroup.add(backplate);

  const scaleRecess = markNamedPart(makeMesh(
    'scale_recess_bay',
    makeRecessedPanel(L.recessW, L.recessH, L.recessD, 0.022 * S, L.recessDepth, 0.008 * S),
    matDark
  ));
  scaleRecess.position.set(0, L.recessCenterY, L.recessCenterZ);
  animGroup.add(scaleRecess);

  mountSurfaceDecal('scale_plate_face', scaleRecess, matScaleDecal, [L.recessW * 0.84, L.recessH * 0.88], {
    face: '+z', insideRecess: true, recessDepth: L.recessDepth, surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Top Crown Finial
  const crownCap = markNamedPart(makeMesh(
    'thermometer_crown_cap',
    bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.62, 0.046 * S, L.boardD * 1.12, 0.016 * S, 2, roleProfile.smoothness)),
    matMetal
  ));
  crownCap.position.set(0, L.boardBottomY + L.boardH + 0.010 * S, 0);
  animGroup.add(crownCap);

  // 3. Rear Calibration Module (4-View Back-3/4 Polish)
  const rearHousing = markNamedPart(makeMesh(
    'rear_calibration_box',
    makeRecessedPanel(L.boardW * 0.68, L.boardH * 0.42, 0.036 * S, 0.022 * S, 0.018 * S, 0.007 * S),
    matDark
  ));
  rearHousing.rotation.y = Math.PI;
  rearHousing.position.set(0, L.boardCenterY - L.boardH * 0.04, -L.boardD * 0.5 - 0.006 * S);
  animGroup.add(rearHousing);

  const rearDialGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.056 * S, 0.012 * S], [0.048 * S, 0.026 * S],
    [0.032 * S, 0.032 * S], [0, 0.032 * S]
  ], 18);
  const rearDial = markNamedPart(makeMesh('rear_calibration_dial', bakeConvexEdgeHighlight(rearDialGeo), matMetal));
  rearDial.rotation.x = -Math.PI * 0.5;
  rearDial.position.set(0, L.boardCenterY - L.boardH * 0.04, -L.boardD * 0.5 - 0.014 * S);
  animGroup.add(rearDial);
  rearDialGeo.dispose();

  const screwGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.014 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const screw = makeMesh(`rear_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matMetal);
      screw.rotation.x = Math.PI * 0.5;
      screw.position.set(sx * L.boardW * 0.26, L.boardCenterY - L.boardH * 0.04 + sy * L.boardH * 0.16, -L.boardD * 0.5 - 0.022 * S);
      animGroup.add(screw);
    }
  }
  screwGeo.dispose();

  // 4. Glass Capillary Tube, Bulb Reservoir & Dynamic Liquid Column
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bulbCenterY, L.tubeZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const bulbCoreGeo = makeLatheProfile([
    [0, -L.rBulbInner],
    [L.rBulbInner * 0.62, -L.rBulbInner * 0.80],
    [L.rBulbInner * 0.96, -L.rBulbInner * 0.30],
    [L.rBulbInner, 0],
    [L.rBulbInner * 0.92, L.rBulbInner * 0.42],
    [L.rBulbInner * 0.45, L.rBulbInner * 0.82],
    [L.rTubeInner, L.rBulbInner * 1.05],
    [0, L.rBulbInner * 1.05]
  ], 18);
  const bulbCore = markNamedPart(makeMesh('liquid_bulb_core', bulbCoreGeo, matLiquid, false));
  corePivot.add(bulbCore);
  bulbCoreGeo.dispose();

  const colGeo = makeLatheProfile([
    [0, 0],
    [L.rTubeInner, 0],
    [L.rTubeInner, Math.max(0.02 * S, L.liquidH - L.rTubeInner * 0.6)],
    [L.rTubeInner * 0.72, L.liquidH - L.rTubeInner * 0.15],
    [0, L.liquidH]
  ], 14);
  const liquidCol = markNamedPart(makeMesh('liquid_column', colGeo, matLiquid, false));
  liquidCol.position.set(0, L.colBaseY, L.tubeZ);
  animGroup.add(liquidCol);
  colGeo.dispose();

  const tubeLocalTop = L.tubeTopY - L.bulbCenterY;
  const glassTubeGeo = makeLatheProfile([
    [0, -L.rBulbOuter],
    [L.rBulbOuter * 0.64, -L.rBulbOuter * 0.80],
    [L.rBulbOuter * 0.98, -L.rBulbOuter * 0.28],
    [L.rBulbOuter, 0],
    [L.rBulbOuter * 0.92, L.rBulbOuter * 0.44],
    [L.rBulbOuter * 0.48, L.rBulbOuter * 0.84],
    [L.rTubeOuter, L.rBulbOuter * 1.08],
    [L.rTubeOuter, tubeLocalTop - L.rTubeOuter],
    [L.rTubeOuter * 0.72, tubeLocalTop - L.rTubeOuter * 0.25],
    [0, tubeLocalTop]
  ], 20);
  const glassTube = markNamedPart(makeMesh('glass_tube_outer', glassTubeGeo, matGlass, false));
  glassTube.position.set(0, L.bulbCenterY, L.tubeZ);
  animGroup.add(glassTube);
  glassTubeGeo.dispose();

  // 3 Metallic Capillary Retention Clamps + Rivets
  const clampRivGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const clampFracs = [0.24, 0.56, 0.86];
  for (let i = 0; i < clampFracs.length; i++) {
    const cy = L.colBaseY + L.colSpanH * clampFracs[i];
    const rClamp = L.rTubeOuter + 0.007 * S;
    const pts = [];
    for (let k = 0; k <= 8; k++) {
      const ang = -Math.PI * 0.62 + (k / 8) * Math.PI * 1.24;
      pts.push([Math.sin(ang) * rClamp, cy, L.tubeZ + Math.cos(ang) * rClamp]);
    }
    pts.unshift([-rClamp * 1.05, cy, L.recessCenterZ - 0.008 * S]);
    pts.push([rClamp * 1.05, cy, L.recessCenterZ - 0.008 * S]);
    const clampGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, 0.0075 * S, 16, 8, {
      profile: 'strap', aspect: 2.2, normalHint: [0, 1, 0], capEnds: true
    }));
    animGroup.add(makeMesh(`tube_clamp_${i + 1}`, clampGeo, matMetal));
    clampGeo.dispose();

    for (const sx of [-1, 1]) {
      const riv = makeMesh(`clamp_rivet_${i + 1}_${sx > 0 ? 'l' : 'r'}`, clampRivGeo, matMetal);
      riv.position.set(sx * (rClamp + 0.014 * S), cy, L.recessCenterZ + L.recessD * 0.5 - L.recessDepth + 0.008 * S);
      animGroup.add(riv);
    }
  }
  clampRivGeo.dispose();

  // 5. Articulated Sliding Set-Point Indicator (Zeroed Rest Pose Prismatic Slide)
  const indicatorPivot = markNamedPart(mountPivotAtLocal('indicator_pivot', animGroup, [0, L.colBaseY, L.tubeZ], {
    role: 'gauge_slider',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.colSpanH] },
    defaultOpenRatio: temperatureLevel
  }));
  const indicatorOffset = makeOffsetGroup(indicatorPivot, 'indicator_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, L.liquidH, 0]
  });

  const ringCollarGeo = new THREE.TorusGeometry(L.rTubeOuter + 0.010 * S, 0.007 * S, 8, 18);
  const ringCollar = makeMesh('indicator_ring', ringCollarGeo, matMetal);
  ringCollar.rotation.x = Math.PI * 0.5;
  indicatorOffset.add(ringCollar);
  ringCollarGeo.dispose();

  const ptrGeoL = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0.012 * S, 0], [0.068 * S, 0.020 * S], [0.068 * S, -0.020 * S]],
    0.014 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const ptrL = makeMesh('indicator_pointer_l', ptrGeoL, matLiquid);
  ptrL.position.set(L.rTubeOuter + 0.008 * S, 0, 0);
  const ptrR = makeMesh('indicator_pointer_r', ptrGeoL, matLiquid);
  ptrR.rotation.y = Math.PI;
  ptrR.position.set(-(L.rTubeOuter + 0.008 * S), 0, 0);
  indicatorOffset.add(ptrL, ptrR);
  ptrGeoL.dispose();

  // 6. Optional Protective Bulb Cage, Side Calibration Rails & Hanging Loop
  if (L.hasProtectiveCage) {
    const guardCollarGeo = new THREE.TorusGeometry(L.rBulbOuter + 0.018 * S, 0.009 * S, 8, 20);
    const guardCollar = markNamedPart(makeMesh('bulb_guard_ring', guardCollarGeo, matMetal));
    guardCollar.rotation.x = Math.PI * 0.5;
    guardCollar.position.set(0, L.bulbCenterY + L.rBulbOuter * 0.12, L.tubeZ);
    animGroup.add(guardCollar);
    guardCollarGeo.dispose();

    const rCage = L.rBulbOuter + 0.018 * S;
    const archAngles = [-0.55, 0, 0.55];
    for (let ai = 0; ai < archAngles.length; ai++) {
      const az = archAngles[ai];
      const sinA = Math.sin(az);
      const cosA = Math.cos(az);
      const archPts = [
        [sinA * rCage, L.bulbCenterY + L.rBulbOuter * 0.65, L.boardFrontZ - 0.010 * S],
        [sinA * rCage, L.bulbCenterY + L.rBulbOuter * 0.45, L.tubeZ + cosA * rCage],
        [sinA * rCage, L.bulbCenterY - L.rBulbOuter * 0.20, L.tubeZ + cosA * rCage * 1.05],
        [sinA * rCage * 0.65, L.bulbCenterY - L.rBulbOuter * 1.18, L.tubeZ + cosA * rCage * 0.42],
        [sinA * rCage * 0.35, L.bulbCenterY - L.rBulbOuter * 1.24, L.boardFrontZ - 0.012 * S]
      ];
      const archGeo = bakeConvexEdgeHighlight(makeTaperedTube(archPts, 0.008 * S, 16, 8, { capEnds: true }));
      animGroup.add(makeMesh(`bulb_guard_arch_${ai + 1}`, archGeo, matMetal));
      archGeo.dispose();
    }

    const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.boardH * 0.64, 0.044 * S, 0.009 * S, 2, roleProfile.smoothness));
    for (const sx of [-1, 1]) {
      const rail = makeMesh(`side_calibration_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matMetal);
      rail.position.set(sx * (L.boardW * 0.5 + 0.006 * S), L.boardCenterY + L.boardH * 0.04, 0);
      animGroup.add(rail);
    }
    sideRailGeo.dispose();

    const hangLoopGeo = new THREE.TorusGeometry(0.056 * S, 0.012 * S, 8, 20);
    const hangLoop = markNamedPart(makeMesh('crown_hang_ring', hangLoopGeo, matMetal));
    hangLoop.position.set(0, L.boardBottomY + L.boardH + 0.070 * S, 0);
    animGroup.add(hangLoop);
    hangLoopGeo.dispose();
  }

  const labelAnchorY = L.boardBottomY + L.boardH + (L.hasProtectiveCage ? 0.16 * S : 0.09 * S);
  addSocket('label_anchor', animGroup, [0, labelAnchorY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(plinth, {
    name: 'col_thermometer_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(backplate, {
    name: 'col_thermometer_body',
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