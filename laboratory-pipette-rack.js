// Asset: laboratory_pipette_rack | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Clinical UV-C benchtop micropipette rack with color-coded pipettes, OLED telemetry, and optional tip caddy.

export const meta = {
  id: 'laboratory_pipette_rack',
  name: 'Laboratory Pipette Rack',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'placeable_surface', 'customizable_colorway'],
  sceneTags: ['science', 'laboratory', 'pipette', 'rack', 'chemistry', 'clinical', 'edu'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating UI callout anchor above the UV-C calibration bridge',
    slot_1: 'Front drip tray anchor for small vials, cuvettes, or calibration weights'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'cobalt_biotech', 'obsidian_cleanroom']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.72,
      max: 1.18,
      step: 0.06
    },
    pipetteCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 6,
      step: 1
    },
    hasTipCaddy: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical 5-Slot Rack',
      values: { colorway: 'clinical_white', accentColor: '', rackWidth: 0.94, pipetteCount: 5, hasTipCaddy: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 3-Slot Stand',
      values: { colorway: 'cobalt_biotech', accentColor: '', rackWidth: 0.72, pipetteCount: 3, hasTipCaddy: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Full 6-Slot Lab Station',
      values: { colorway: 'clinical_white', accentColor: '', rackWidth: 1.18, pipetteCount: 6, hasTipCaddy: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'UV-C Sterilization Mode',
      values: { colorway: 'obsidian_cleanroom', accentColor: '#00E5FF', rackWidth: 1.00, pipetteCount: 4, hasTipCaddy: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Cobalt Carousel',
      values: { colorway: 'cobalt_biotech', accentColor: '#3FB950', rackWidth: 1.06, pipetteCount: 6, hasTipCaddy: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'laboratory_microscope_pro',
    'laboratory_centrifuge_unit',
    'glass_beaker_flask_set',
    'digital_analytical_balance'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
    mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'cobalt_biotech', 'obsidian_cleanroom'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.72, 1.18, 0.94);
  const pipetteCount = clampInt(options.pipetteCount, 3, 6, 5);
  const hasTipCaddy = options.hasTipCaddy !== undefined ? Boolean(options.hasTipCaddy) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, pipetteCount, hasTipCaddy, nightMode, scale: S
  });

  const PALETTES = {
    clinical_white:     { housing: '#EEF3F7', metal: '#B8C4D0', trim: '#3D4654', rubber: '#262B34', glow: '#00E5FF', glass: '#B8E8FA' },
    cobalt_biotech:     { housing: '#D8E6F5', metal: '#9EB4CE', trim: '#254D8A', rubber: '#1F2733', glow: '#3FB950', glass: '#A8E6F0' },
    obsidian_cleanroom: { housing: '#343B46', metal: '#A6B2C0', trim: '#232832', rubber: '#181C22', glow: '#00E5FF', glass: '#8FD3F4' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const footH = 0.028 * S;
  const baseW = rackWidth * S;
  const baseH = 0.135 * S;
  const baseD = 0.50 * S;
  const plinthTopY = footH + baseH;
  const colThickX = 0.068 * S;
  const colSpanX = baseW * 0.42;
  const bridgeY = plinthTopY + 0.66 * S;
  const bridgeZ = 0.065 * S;
  const bridgeW = colSpanX * 2 + colThickX * 0.6;
  const bridgeH = 0.072 * S;
  const bridgeD = 0.105 * S;
  const lowerRailY = plinthTopY + 0.25 * S;
  const lowerRailZ = 0.042 * S;
  const caddyW = 0.26 * S;
  const caddyH = 0.19 * S;
  const caddyD = 0.34 * S;
  const caddyX = baseW * 0.5 + caddyW * 0.5 + 0.024 * S;

  const L = strictLayout({
    S, footH, baseW, baseH, baseD, plinthTopY, colThickX, colSpanX,
    bridgeY, bridgeZ, bridgeW, bridgeH, bridgeD, lowerRailY, lowerRailZ,
    caddyW, caddyH, caddyD, caddyX, pipetteCount, hasTipCaddy
  });

  const smooth = roleProfile.smoothness || 2.55;

  const matHousing = makeMat('mat_rack_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.55
  });
  const matMetal = makeMat('mat_rack_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTrim = makeMat('mat_rack_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.62, metalness: 0.12, microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_rack_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const PIPETTE_CAP_HEX = ['#D94452', '#E89C31', '#3B8C5A', '#2F6FD6', '#7C5CD6', '#1CA3A3'];
  const capMats = PIPETTE_CAP_HEX.map((hex, idx) =>
    makeMat(`mat_pipette_cap_${idx + 1}`, 'secondary_trim', {
      color: hex, roughness: 0.30, metalness: 0.06, hdrClearcoat: 0.50
    })
  );

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_housing) matByName.mat_rack_housing.color.set(p.housing);
    if (matByName.mat_rack_metal) matByName.mat_rack_metal.color.set(p.metal);
    if (matByName.mat_rack_trim) matByName.mat_rack_trim.color.set(p.trim);
    if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
    if (matByName.mat_rack_glass) matByName.mat_rack_glass.color.set(p.glass);
    if (matByName.mat_rack_glow) {
      matByName.mat_rack_glow.color.set(gHex);
      setDayEmissive(matByName.mat_rack_glow, gHex, 0.32);
      setNightEmissive(matByName.mat_rack_glow, gHex, 1.45);
    }
  });

  // 1. Weighted Base Plinth + Rubber Feet + Recessed Drip Tray
  const plinthGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 3, smooth);
  const plinthMesh = markNamedPart(makeMesh('rack_base_plinth', plinthGeo, matHousing));
  plinthMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeRoundedBox(0.095 * S, L.footH + 0.012 * S, 0.095 * S, 0.014 * S, 2, smooth);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`rack_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.40), (L.footH + 0.012 * S) * 0.5, sz * (L.baseD * 0.36));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const trayW = L.baseW * 0.80;
  const trayH = 0.034 * S;
  const trayD = L.baseD * 0.56;
  const trayGeo = makeRecessedPanel(trayW, trayH, trayD, 0.024 * S, 0.020 * S, 0.006 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('rack_drip_tray', trayGeo, matTrim));
  trayMesh.position.set(0, L.plinthTopY + trayH * 0.5 - 0.008 * S, 0.045 * S);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const matPadGeo = makeRoundedBox(trayW - 0.064 * S, 0.010 * S, trayD - 0.064 * S, 0.004 * S, 2, smooth);
  const dripMat = makeMesh('rack_drip_mat', matPadGeo, matRubber);
  dripMat.position.set(0, L.plinthTopY + 0.006 * S, 0.045 * S);
  animGroup.add(dripMat);
  matPadGeo.dispose();

  // Front Telemetry Console Bezel & 512px OLED Readout
  const consoleBezelGeo = makeRoundedBox(0.36 * S, 0.088 * S, 0.044 * S, 0.012 * S, 2, smooth);
  const consoleBezel = markNamedPart(makeMesh('rack_console_bezel', consoleBezelGeo, matTrim));
  mountOnBounds(consoleBezel, plinthMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);
  consoleBezelGeo.dispose();

  const matConsoleDecal = makeCanvasDecal('mat_rack_console_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('ISO 8655 · UV-C READY', 28, 56, w - 56);
    ctx2d.fillStyle = '#DCE8F5';
    ctx2d.font = '22px monospace';
    ctx2d.fillText(`SLOTS: ${L.pipetteCount}   0.5-1000 uL`, 28, 102, w - 56);
    for (let i = 0; i < 6; i++) {
      ctx2d.fillStyle = i < L.pipetteCount ? PIPETTE_CAP_HEX[i] : '#2A3342';
      ctx2d.fillRect(28 + i * 74, 120, 58, 18);
    }
  }, {
    width: 512, height: 160, transparent: false, roughness: 0.16, metalness: 0.10,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
  });
  mountSurfaceDecal('rack_console_screen', consoleBezel, matConsoleDecal, [0.31 * S, 0.066 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Front LED status strip flanking console
  const ledBarGeo = makeRoundedBox(0.11 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const ledBar = makeMesh(`rack_status_led_${sx > 0 ? 'l' : 'r'}`, ledBarGeo, matGlow, false);
    ledBar.position.set(sx * (L.baseW * 0.34), L.footH + L.baseH * 0.52, L.baseD * 0.5 + 0.003 * S);
    animGroup.add(ledBar);
  }
  ledBarGeo.dispose();

  // Rear Calibration Bay & Cooling Grille (BACK 3/4 polish)
  const rearBayGeo = makeRecessedPanel(L.baseW * 0.52, L.baseH * 0.64, 0.036 * S, 0.018 * S, 0.020 * S, 0.005 * S);
  const rearBay = markNamedPart(makeMesh('rack_rear_service_bay', rearBayGeo, matTrim));
  rearBay.rotation.y = Math.PI;
  rearBay.position.set(0, L.footH + L.baseH * 0.5, -L.baseD * 0.5 + 0.008 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const portGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.024 * S, 10);
  portGeo.rotateX(Math.PI / 2);
  const powerPort = makeMesh('rack_rear_power_port', portGeo, matMetal);
  powerPort.position.set(-L.baseW * 0.16, L.footH + L.baseH * 0.5, -L.baseD * 0.5 - 0.004 * S);
  animGroup.add(powerPort);
  portGeo.dispose();

  const matRearSpec = makeCanvasDecal('mat_rack_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B222C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9EB4CE';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6EEF7';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('LAB-PR-2026 · 24V DC', 20, 44, w - 40);
    ctx2d.fillStyle = '#8FA4BC';
    for (let i = 0; i < 18; i++) {
      ctx2d.fillRect(22 + i * 14, 62, (i % 3 === 0) ? 8 : 4, 34);
    }
  }, { width: 320, height: 112, transparent: false, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('rack_rear_spec_plate', plinthMesh, matRearSpec, [0.17 * S, 0.056 * S], {
    face: '-z', offsetUV: [-0.07 * S, 0], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. Sculpted C-Arm Upright Columns & Structural Tie-Rods
  const colPts = [
    [-0.175 * S, 0.0],
    [-0.025 * S, 0.0],
    [-0.068 * S, 0.34 * S],
    [-0.035 * S, 0.62 * S],
    [0.105 * S, 0.62 * S],
    [0.105 * S, 0.705 * S],
    [-0.115 * S, 0.705 * S],
    [-0.175 * S, 0.36 * S]
  ];
  const colGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(colPts, L.colThickX, 0.010 * S, {
    axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const flangeGeo = makeRoundedBox(L.colThickX + 0.044 * S, 0.032 * S, 0.21 * S, 0.010 * S, 2, smooth);
  const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.018 * S, 6);
  boltGeo.rotateZ(Math.PI / 2);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const col = markNamedPart(makeMesh(`rack_column_${tag}`, colGeo, matHousing));
    col.position.set(sx * L.colSpanX, L.plinthTopY - 0.012 * S, 0);
    animGroup.add(col);

    const flange = makeMesh(`rack_col_flange_${tag}`, flangeGeo, matMetal);
    flange.position.set(sx * L.colSpanX, L.plinthTopY + 0.008 * S, -0.10 * S);
    animGroup.add(flange);

    for (const by of [L.plinthTopY + 0.28 * S, L.bridgeY]) {
      const bolt = makeMesh(`rack_col_bolt_${tag}_${by > L.lowerRailY + 0.1 * S ? 'top' : 'mid'}`, boltGeo, matMetal);
      bolt.position.set(sx * (L.colSpanX + L.colThickX * 0.5 + 0.006 * S), by, by > L.lowerRailY + 0.1 * S ? L.bridgeZ : -0.115 * S);
      animGroup.add(bolt);
    }
  }
  colGeo.dispose(); flangeGeo.dispose(); boltGeo.dispose();

  // Rear structural tie-rods & lower pipette shaft guide rail
  makeStrutBetween('rack_rear_tie_mid', [-L.colSpanX, L.plinthTopY + 0.30 * S, -0.118 * S], [L.colSpanX, L.plinthTopY + 0.30 * S, -0.118 * S], 0.018 * S, matMetal, { embed: 0.02 * S, radialSeg: lodSeg(12, 8), parent: animGroup });
  makeStrutBetween('rack_rear_tie_top', [-L.colSpanX, L.bridgeY + 0.012 * S, -0.072 * S], [L.colSpanX, L.bridgeY + 0.012 * S, -0.072 * S], 0.016 * S, matMetal, { embed: 0.02 * S, radialSeg: lodSeg(12, 8), parent: animGroup });

  const lowerRailGeo = makeRoundedBox(L.bridgeW * 0.94, 0.028 * S, 0.044 * S, 0.008 * S, 2, smooth);
  const lowerRail = markNamedPart(makeMesh('rack_lower_guide_rail', lowerRailGeo, matTrim));
  lowerRail.position.set(0, L.lowerRailY, L.lowerRailZ);
  animGroup.add(lowerRail);
  lowerRailGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `rack_lower_arm_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.colSpanX, L.lowerRailY, -0.105 * S],
      [sx * (L.bridgeW * 0.44), L.lowerRailY, L.lowerRailZ],
      0.012 * S, matMetal, { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 3. Upper Cradle Bridge + Top Index Decal Strip (TOP_DOWN polish)
  const bridgeGeo = makeRoundedBox(L.bridgeW, L.bridgeH, L.bridgeD, 0.018 * S, 3, smooth);
  const bridgeMesh = markNamedPart(makeMesh('rack_cradle_bridge', bridgeGeo, matHousing));
  bridgeMesh.position.set(0, L.bridgeY, L.bridgeZ);
  animGroup.add(bridgeMesh);
  bridgeGeo.dispose();

  const frontTrimGeo = makeRoundedBox(L.bridgeW * 0.94, 0.022 * S, 0.018 * S, 0.005 * S, 2, smooth);
  const frontTrim = makeMesh('rack_bridge_front_trim', frontTrimGeo, matMetal);
  frontTrim.position.set(0, L.bridgeY, L.bridgeZ + L.bridgeD * 0.5 + 0.003 * S);
  animGroup.add(frontTrim);
  frontTrimGeo.dispose();

  const matIndexDecal = makeCanvasDecal('mat_rack_top_index', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2530';
    ctx2d.fillRect(0, 0, w, h);
    const labels = ['P2', 'P10', 'P20', 'P200', 'P1000', 'P5000'];
    const stepW = w / L.pipetteCount;
    for (let i = 0; i < L.pipetteCount; i++) {
      const cx = stepW * (i + 0.5);
      ctx2d.fillStyle = PIPETTE_CAP_HEX[i % PIPETTE_CAP_HEX.length];
      ctx2d.fillRect(cx - stepW * 0.34, 10, stepW * 0.68, 18);
      ctx2d.fillStyle = '#F2F6FA';
      ctx2d.font = 'bold 28px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(labels[i] || `P${i + 1}`, cx, 66, stepW * 0.85);
    }
  }, { width: 512, height: 84, transparent: false, roughness: 0.32, metalness: 0.10 });
  mountSurfaceDecal('rack_bridge_index_strip', bridgeMesh, matIndexDecal, [L.bridgeW * 0.84, L.bridgeD * 0.56], {
    face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4. UV-C Sterilization Emitter Finial (`core_pivot` + `ring_1_pivot` with idleMotion)
  const finialBaseGeo = makeLatheProfile([
    [0, 0], [0.072 * S, 0], [0.064 * S, 0.022 * S], [0.044 * S, 0.044 * S], [0, 0.044 * S]
  ], lodSeg(16, 10));
  const finialBase = markNamedPart(makeMesh('rack_uvc_emitter_base', finialBaseGeo, matMetal));
  finialBase.position.set(0, L.bridgeY + L.bridgeH * 0.5 - 0.008 * S, L.bridgeZ - 0.048 * S);
  animGroup.add(finialBase);
  finialBaseGeo.dispose();

  const uvcCenterY = L.bridgeY + L.bridgeH * 0.5 + 0.088 * S;
  const uvcCenterZ = L.bridgeZ - 0.048 * S;

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, uvcCenterY, uvcCenterZ], {
    role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.75 }
  }));
  const rEmitter = 0.034 * S;
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rEmitter, 0)));
  corePivot.add(makeMesh('rack_uvc_core_crystal', coreGeo, matGlow, false));
  coreGeo.dispose();

  const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, uvcCenterY, uvcCenterZ], {
    role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const rRing = 0.068 * S;
  const ringGeo = new THREE.TorusGeometry(rRing, 0.009 * S, 8, lodSeg(20, 12));
  const ringMesh = makeMesh('rack_uvc_orbit_ring', ringGeo, matMetal);
  ringMesh.rotation.set(0.55, 0, 0.25);
  ringPivot.add(ringMesh);
  ringGeo.dispose();

  // 5. Precision Color-Coded Micropipettes (Driven by `pipetteCount`)
  const pSeg = lodSeg(12, 8);
  const handleGeo = makeLatheProfile([
    [0, -0.22 * S], [0.015 * S, -0.22 * S], [0.022 * S, -0.14 * S],
    [0.026 * S, 0.0], [0.030 * S, 0.09 * S], [0.024 * S, 0.14 * S],
    [0.022 * S, 0.175 * S], [0, 0.175 * S]
  ], pSeg);
  const shaftGeo = makeLatheProfile([
    [0, -0.45 * S], [0.006 * S, -0.45 * S], [0.013 * S, -0.28 * S],
    [0.017 * S, -0.21 * S], [0, -0.21 * S]
  ], pSeg);
  const tipGeo = makeLatheProfile([
    [0, -0.58 * S], [0.0022 * S, -0.58 * S], [0.0095 * S, -0.44 * S], [0, -0.44 * S]
  ], pSeg);
  const liquidGeo = makeLatheProfile([
    [0, -0.565 * S], [0.0018 * S, -0.565 * S], [0.0062 * S, -0.495 * S], [0, -0.495 * S]
  ], 8);
  const rPlunger = 0.018 * S;
  const plungerGeo = makeLatheProfile([
    [0, 0.170 * S], [0.014 * S, 0.170 * S], [0.014 * S, 0.205 * S],
    [rPlunger, 0.212 * S], [rPlunger, 0.236 * S], [0.012 * S, 0.244 * S], [0, 0.244 * S]
  ], pSeg);
  const collarGeo = makeLatheProfile([
    [0, 0.068 * S], [0.031 * S, 0.068 * S], [0.032 * S, 0.098 * S], [0, 0.098 * S]
  ], pSeg);
  const hookGeo = makeRoundedBox(0.022 * S, 0.020 * S, 0.068 * S, 0.006 * S, 2, smooth);
  const saddleGeo = makeRoundedBox(0.052 * S, 0.028 * S, 0.056 * S, 0.008 * S, 2, smooth);
  const guideRingGeo = new THREE.TorusGeometry(0.019 * S, 0.005 * S, 6, 12);
  guideRingGeo.rotateX(Math.PI / 2);

  const usableSpan = L.bridgeW * 0.76;
  const pipZ = L.bridgeZ + L.bridgeD * 0.5 + 0.030 * S;
  const pipHookY = L.bridgeY + 0.028 * S;

  for (let i = 0; i < L.pipetteCount; i++) {
    const frac = L.pipetteCount === 1 ? 0.5 : i / (L.pipetteCount - 1);
    const px = -usableSpan * 0.5 + frac * usableSpan;
    const capMat = capMats[i % capMats.length];

    const saddle = makeMesh(`pipette_saddle_${i + 1}`, saddleGeo, matTrim);
    saddle.position.set(px, L.bridgeY + 0.006 * S, L.bridgeZ + L.bridgeD * 0.5 + 0.012 * S);
    animGroup.add(saddle);

    const guideRing = makeMesh(`pipette_guide_ring_${i + 1}`, guideRingGeo, matMetal);
    guideRing.position.set(px, L.lowerRailY, pipZ);
    animGroup.add(guideRing);

    const handle = markNamedPart(makeMesh(`pipette_body_${i + 1}`, handleGeo, matHousing));
    handle.position.set(px, pipHookY - 0.08 * S, pipZ);
    animGroup.add(handle);

    const collar = makeMesh(`pipette_collar_${i + 1}`, collarGeo, capMat);
    collar.position.set(px, pipHookY - 0.08 * S, pipZ);
    animGroup.add(collar);

    const plunger = makeMesh(`pipette_plunger_${i + 1}`, plungerGeo, capMat);
    plunger.position.set(px, pipHookY - 0.08 * S, pipZ);
    animGroup.add(plunger);

    const hook = makeMesh(`pipette_hook_${i + 1}`, hookGeo, matTrim);
    hook.position.set(px, pipHookY + 0.018 * S, pipZ - 0.032 * S);
    animGroup.add(hook);

    const shaft = makeMesh(`pipette_shaft_${i + 1}`, shaftGeo, matMetal);
    shaft.position.set(px, pipHookY - 0.08 * S, pipZ);
    animGroup.add(shaft);

    const tip = makeMesh(`pipette_tip_${i + 1}`, tipGeo, matGlass, false);
    tip.position.set(px, pipHookY - 0.08 * S, pipZ);
    animGroup.add(tip);

    const reagent = makeMesh(`pipette_reagent_${i + 1}`, liquidGeo, capMat, false);
    reagent.position.set(px, pipHookY - 0.08 * S, pipZ);
    animGroup.add(reagent);
  }
  handleGeo.dispose(); shaftGeo.dispose(); tipGeo.dispose(); liquidGeo.dispose();
  plungerGeo.dispose(); collarGeo.dispose(); hookGeo.dispose(); saddleGeo.dispose(); guideRingGeo.dispose();

  // 6. Optional Side Autoclavable Tip Box Caddy (`hasTipCaddy`)
  if (L.hasTipCaddy) {
    const dockRailGeo = makeRoundedBox(0.068 * S, 0.036 * S, 0.16 * S, 0.008 * S, 2, smooth);
    const dockRail = makeMesh('rack_caddy_dock_rail', dockRailGeo, matMetal);
    dockRail.position.set(L.baseW * 0.5 + 0.012 * S, L.footH + L.baseH * 0.48, 0);
    animGroup.add(dockRail);
    dockRailGeo.dispose();

    const caddyBodyGeo = makeRecessedPanel(L.caddyW, L.caddyH, L.caddyD, 0.020 * S, 0.045 * S, 0.008 * S, { upAxis: '+y' });
    const caddyBody = markNamedPart(makeMesh('tip_caddy_box', caddyBodyGeo, matHousing));
    caddyBody.position.set(L.caddyX, L.footH + L.caddyH * 0.5, 0);
    animGroup.add(caddyBody);
    caddyBodyGeo.dispose();

    const caddyFootGeo = makeRoundedBox(0.056 * S, L.footH + 0.010 * S, 0.056 * S, 0.008 * S, 1, smooth);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const cf = makeMesh(`caddy_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, caddyFootGeo, matRubber);
        cf.position.set(L.caddyX + sx * (L.caddyW * 0.36), (L.footH + 0.010 * S) * 0.5, sz * (L.caddyD * 0.36));
        animGroup.add(cf);
      }
    }
    caddyFootGeo.dispose();

    const waferGeo = makeRoundedBox(L.caddyW - 0.048 * S, 0.016 * S, L.caddyD - 0.048 * S, 0.004 * S, 1, smooth);
    const wafer = makeMesh('tip_caddy_wafer', waferGeo, matTrim);
    wafer.position.set(L.caddyX, L.footH + L.caddyH - 0.032 * S, 0);
    animGroup.add(wafer);
    waferGeo.dispose();

    const rTip = 0.011 * S;
    const miniTipGeo = new THREE.CylinderGeometry(rTip, rTip * 0.55, 0.032 * S, 6);
    for (let ix = 0; ix < 3; ix++) {
      for (let iz = 0; iz < 4; iz++) {
        const tx = L.caddyX + (ix - 1) * 0.056 * S;
        const tz = (iz - 1.5) * 0.062 * S;
        const tipHead = makeMesh(`caddy_tip_${ix}_${iz}`, miniTipGeo, capMats[(ix + iz) % capMats.length], false);
        tipHead.position.set(tx, L.footH + L.caddyH - 0.016 * S, tz);
        animGroup.add(tipHead);
      }
    }
    miniTipGeo.dispose();

    const lidGeo = makeRoundedBox(L.caddyW + 0.008 * S, 0.038 * S, L.caddyD + 0.008 * S, 0.010 * S, 2, smooth);
    const caddyLid = markNamedPart(makeMesh('tip_caddy_lid', lidGeo, matGlass, false));
    caddyLid.position.set(L.caddyX, L.footH + L.caddyH + 0.018 * S, 0);
    animGroup.add(caddyLid);
    lidGeo.dispose();

    const latchGeo = makeRoundedBox(0.068 * S, 0.024 * S, 0.016 * S, 0.004 * S, 1, smooth);
    const caddyLatch = makeMesh('tip_caddy_latch', latchGeo, matMetal);
    caddyLatch.position.set(L.caddyX, L.footH + L.caddyH + 0.004 * S, L.caddyD * 0.5 + 0.006 * S);
    animGroup.add(caddyLatch);
    latchGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('label_anchor', animGroup, [0, uvcCenterY + 0.14 * S, uvcCenterZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.plinthTopY + 0.014 * S, 0.045 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_pipette_rack_main',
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