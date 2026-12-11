// Asset: tactical_holographic_globe | Pack: dataviz_3d | OpenPoly3D V1.0 Recipe
// Blueprint: Tactical Holographic Globe (web3d_showcase / handheld_showcase)
// Hierarchy: anim_root -> core_pivot (spinning globe) + ring_1..3_pivot (tilted orbital telemetry rings)

export const meta = {
  id: 'tactical_holographic_globe',
  name: 'Tactical Holographic Globe',
  pack: 'dataviz_3d',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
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
  affordances: ['web3d_showcase', 'orbital_icon', 'tactical_telemetry', 'customizable_colorway'],
  sceneTags: ['dataviz', 'tactical', 'hologram', 'globe', 'telemetry', 'scifi', 'command'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Top center above holographic globe for floating sector callout or status indicator'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tactical_cyan',
      options: ['tactical_cyan', 'command_amber', 'stealth_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    globeRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.44,
      step: 0.04
    },
    orbitCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasCommandPedestal: {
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
      min: 0.85,
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tactical Cyan Command',
      values: {
        colorway: 'tactical_cyan',
        accentColor: '',
        globeRadius: 0.36,
        orbitCount: 2,
        hasCommandPedestal: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Field Projector',
      values: {
        colorway: 'stealth_crimson',
        accentColor: '',
        globeRadius: 0.28,
        orbitCount: 1,
        hasCommandPedestal: false,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand Strategic Array',
      values: {
        colorway: 'command_amber',
        accentColor: '',
        globeRadius: 0.44,
        orbitCount: 3,
        hasCommandPedestal: true,
        nightMode: false,
        scale: 1.18
      }
    },
    night_or_state: {
      label: 'Night Ops Telemetry',
      values: {
        colorway: 'tactical_cyan',
        accentColor: '#00E5FF',
        globeRadius: 0.36,
        orbitCount: 3,
        hasCommandPedestal: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Low-Deck Orbital Emitter',
      values: {
        colorway: 'command_amber',
        accentColor: '#FF9E2C',
        globeRadius: 0.40,
        orbitCount: 2,
        hasCommandPedestal: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'tactical_radar_table',
    'holographic_bar_chart',
    'orbital_telemetry_kiosk',
    'command_sector_display'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
    mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tactical_cyan', 'command_amber', 'stealth_crimson'], 'tactical_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const globeRadius = clamp(options.globeRadius, 0.28, 0.44, 0.36);
  const orbitCount = clampInt(options.orbitCount, 1, 3, 2);
  const hasCommandPedestal = options.hasCommandPedestal !== undefined ? Boolean(options.hasCommandPedestal) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, globeRadius, orbitCount, hasCommandPedestal, nightMode, scale: S
  });

  const PALETTES = {
    tactical_cyan:   { frame: '#3A4352', trim: '#B8C4D0', chassis: '#212630', ocean: '#13263A', land: '#1F5C78', holo: '#00E5FF', alert: '#FF9E2C' },
    command_amber:   { frame: '#443E38', trim: '#D4A24C', chassis: '#242220', ocean: '#241E16', land: '#6B4C24', holo: '#FF9E2C', alert: '#00E5FF' },
    stealth_crimson: { frame: '#323640', trim: '#8F9AA8', chassis: '#1C1E26', ocean: '#24141C', land: '#692438', holo: '#FF3B6B', alert: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.tactical_cyan;
  const holoHex = resolveHex(accentColor, pal.holo);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const rGlobe = globeRadius * S;
  const plinthW = (hasCommandPedestal ? 0.82 : 0.68) * S;
  const plinthH = (hasCommandPedestal ? 0.14 : 0.10) * S;
  const plinthD = (hasCommandPedestal ? 0.72 : 0.62) * S;
  const colH = (hasCommandPedestal ? 0.34 : 0.08) * S;
  const emitterY = plinthH + colH;
  const rEmitter = 0.25 * S;
  const globeCenterY = emitterY + 0.16 * S + rGlobe;
  const rRing1 = rGlobe + 0.10 * S;
  const rRing2 = rGlobe + 0.18 * S;
  const rRing3 = rGlobe + 0.24 * S;

  const L = strictLayout({
    S, rGlobe, plinthW, plinthH, plinthD, colH, emitterY, rEmitter,
    globeCenterY, rRing1, rRing2, rRing3, orbitCount, hasCommandPedestal
  });

  const matChassis = makeMat('mat_globe_chassis', 'secondary_trim', {
    color: pal.chassis, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
  });
  const matFrame = makeMat('mat_globe_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.34, metalness: 0.46, hdrMetalness: 0.82, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_globe_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matOcean = makeMat('mat_globe_ocean', 'primary_surface', {
    color: pal.ocean, roughness: 0.42, metalness: 0.18, aoAxis: 'radial_y'
  });
  const matLand = makeMat('mat_globe_land', 'secondary_trim', {
    color: pal.land, roughness: 0.54, metalness: 0.12, aoAxis: 'radial_y'
  });
  const matHoloGlass = makeMat('mat_globe_glass', 'glass_clear', {
    color: holoHex, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matHoloCore = makeMat('mat_globe_holo', 'emissive_core', {
    color: holoHex, roughness: 0.14, metalness: 0.08, aoAxis: 'radial_y',
    emissive: holoHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
    dayEmissive: holoHex, dayEmissiveIntensity: 0.45,
    nightEmissive: holoHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matAlert = makeMat('mat_globe_alert', 'emissive_core', {
    color: pal.alert, roughness: 0.12, metalness: 0.10, aoAxis: 'radial_y',
    emissive: pal.alert, emissiveIntensity: nightMode ? 1.45 : 0.40,
    dayEmissive: pal.alert, dayEmissiveIntensity: 0.40,
    nightEmissive: pal.alert, nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tactical_cyan;
    const hHex = rHex(applied.accentColor, p.holo);
    if (matByName.mat_globe_chassis) matByName.mat_globe_chassis.color.set(p.chassis);
    if (matByName.mat_globe_frame) matByName.mat_globe_frame.color.set(p.frame);
    if (matByName.mat_globe_trim) matByName.mat_globe_trim.color.set(p.trim);
    if (matByName.mat_globe_ocean) matByName.mat_globe_ocean.color.set(p.ocean);
    if (matByName.mat_globe_land) matByName.mat_globe_land.color.set(p.land);
    if (matByName.mat_globe_glass) matByName.mat_globe_glass.color.set(hHex);
    if (matByName.mat_globe_holo) {
      matByName.mat_globe_holo.color.set(hHex);
      setDayEmissive(matByName.mat_globe_holo, hHex, 0.45);
      setNightEmissive(matByName.mat_globe_holo, hHex, 1.55);
    }
    if (matByName.mat_globe_alert) {
      matByName.mat_globe_alert.color.set(p.alert);
      setDayEmissive(matByName.mat_globe_alert, p.alert, 0.40);
      setNightEmissive(matByName.mat_globe_alert, p.alert, 1.45);
    }
  });

  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness);
  const plinth = markNamedPart(makeMesh('globe_base_plinth', plinthGeo, matChassis));
  plinth.position.set(0, L.plinthH * 0.5 + 0.018 * S, 0);
  animGroup.add(plinth);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.036 * S, 0.12 * S, 0.010 * S, 2, 2.5));
  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, L.plinthH * 0.72, 0.08 * S, 0.012 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`globe_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.plinthW * 0.40), 0.018 * S, sz * (L.plinthD * 0.38));
      animGroup.add(foot);

      const cap = makeMesh(`globe_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerCapGeo, matFrame);
      cap.position.set(sx * (L.plinthW * 0.45), L.plinthH * 0.55 + 0.018 * S, sz * (L.plinthD * 0.44));
      animGroup.add(cap);
    }
  }
  footGeo.dispose();
  cornerCapGeo.dispose();

  const consoleW = (L.hasCommandPedestal ? 0.42 : 0.32) * S;
  const consoleH = (L.hasCommandPedestal ? 0.14 : 0.085) * S;
  const consoleHousing = markNamedPart(makeMesh(
    'globe_console_bezel',
    bakeConvexEdgeHighlight(makeRoundedBox(consoleW, consoleH, 0.056 * S, 0.012 * S, 2, 2.5)),
    matFrame
  ));
  mountOnBounds(consoleHousing, plinth, '+z', 0.010 * S, [0, 0.012 * S, 0], animGroup);

  const matConsoleDecal = makeCanvasDecal('mat_globe_console_ui', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B121C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = holoHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = pal.alert;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.20, h * 0.50, h * 0.30, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = holoHex;
    ctx2d.fillRect(w * 0.36, h * 0.24, w * 0.54, h * 0.10);
    ctx2d.fillStyle = '#DCE8F5';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('SECTOR 07 // LOCK', w * 0.36, h * 0.60, w * 0.56);
    for (let b = 0; b < 6; b++) {
      ctx2d.fillStyle = b === 4 ? pal.alert : holoHex;
      ctx2d.fillRect(w * 0.36 + b * 44, h * 0.72, 30, 20);
    }
  }, {
    width: 512, height: 192, transparent: false, roughness: 0.22, metalness: 0.10,
    dayEmissive: holoHex, dayEmissiveIntensity: 0.35,
    nightEmissive: holoHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
  });
  mountSurfaceDecal('globe_console_screen', consoleHousing, matConsoleDecal, [consoleW * 0.86, consoleH * 0.74], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  if (L.hasCommandPedestal) {
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, L.colH + 0.03 * S, 0.42 * S, 0.038 * S, 2, 2.55, 0.88));
    const column = markNamedPart(makeMesh('globe_pedestal_column', colGeo, matFrame));
    column.position.set(0, L.plinthH + L.colH * 0.5 + 0.01 * S, 0);
    animGroup.add(column);
    colGeo.dispose();

    const frontBay = makeMesh('globe_front_bay', makeRecessedPanel(0.30 * S, L.colH * 0.64, 0.048 * S, 0.026 * S, 0.026 * S, 0.006 * S), matChassis);
    frontBay.position.set(0, L.plinthH + L.colH * 0.52 + 0.01 * S, 0.205 * S);
    animGroup.add(frontBay);

    const statusStrip = makeMesh('globe_front_led_bar', makeRoundedBox(0.20 * S, 0.024 * S, 0.018 * S, 0.006 * S, 1, 2.4), matHoloCore, false);
    statusStrip.position.set(0, L.plinthH + L.colH * 0.52 + 0.01 * S, 0.214 * S);
    animGroup.add(statusStrip);

    const rearVent = makeMesh('globe_rear_vent', makeRecessedPanel(0.32 * S, L.colH * 0.66, 0.048 * S, 0.026 * S, 0.028 * S, 0.006 * S), matChassis);
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, L.plinthH + L.colH * 0.52 + 0.01 * S, -0.205 * S);
    animGroup.add(rearVent);

    const finGeo = makeRoundedBox(0.24 * S, 0.018 * S, 0.028 * S, 0.004 * S, 1, 2.4);
    for (let f = 0; f < 3; f++) {
      const fin = makeMesh(`globe_rear_fin_${f + 1}`, finGeo, matTrim);
      fin.position.set(0, L.plinthH + L.colH * 0.36 + f * 0.055 * S, -0.218 * S);
      animGroup.add(fin);
    }
    finGeo.dispose();

    for (const sgn of [-1, 1]) {
      makeStrutBetween(
        `globe_side_strut_${sgn > 0 ? 'l' : 'r'}`,
        [sgn * (L.plinthW * 0.36), L.plinthH + 0.01 * S, 0],
        [sgn * 0.21 * S, L.emitterY - 0.01 * S, 0],
        [0.024 * S, 0.018 * S],
        matTrim,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const commsBox = markNamedPart(makeMesh('globe_comms_module', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.11 * S, 0.014 * S, 2, 2.5)), matFrame));
    commsBox.position.set(-0.28 * S, L.plinthH + 0.08 * S, -0.22 * S);
    animGroup.add(commsBox);
    makeStrutBetween(
      'globe_comms_antenna',
      [-0.28 * S, L.plinthH + 0.14 * S, -0.22 * S],
      [-0.31 * S, L.plinthH + 0.36 * S, -0.25 * S],
      [0.012 * S, 0.006 * S],
      matTrim,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
    const antTip = makeMesh('globe_comms_tip', new THREE.SphereGeometry(0.018 * S, 8, 6), matAlert, false);
    antTip.position.set(-0.31 * S, L.plinthH + 0.365 * S, -0.25 * S);
    animGroup.add(antTip);
  } else {
    const deckGeo = makeLatheProfile([
      [0, 0], [0.30 * S, 0], [0.30 * S, 0.04 * S], [0.26 * S, 0.09 * S], [0, 0.09 * S]
    ], 16);
    const lowDeck = markNamedPart(makeMesh('globe_field_deck', deckGeo, matFrame));
    lowDeck.position.set(0, L.plinthH + 0.01 * S, 0);
    animGroup.add(lowDeck);
    deckGeo.dispose();

    const rearBlock = makeMesh('globe_rear_heatsink', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.07 * S, 0.08 * S, 0.012 * S, 2, 2.5)), matTrim);
    rearBlock.position.set(0, L.plinthH * 0.55 + 0.018 * S, -L.plinthD * 0.5 - 0.018 * S);
    animGroup.add(rearBlock);
  }

  const emitterGeo = makeLatheProfile([
    [0, 0], [L.rEmitter * 1.12, 0], [L.rEmitter * 1.16, 0.036 * S],
    [L.rEmitter * 0.94, 0.086 * S], [L.rEmitter * 0.66, 0.086 * S],
    [L.rEmitter * 0.56, 0.045 * S], [0, 0.045 * S]
  ], 20);
  const emitterDish = markNamedPart(makeMesh('globe_emitter_dish', emitterGeo, matTrim));
  emitterDish.position.set(0, L.emitterY, 0);
  animGroup.add(emitterDish);
  emitterGeo.dispose();

  const emitterGlowRing = makeMesh('globe_emitter_ring', new THREE.TorusGeometry(L.rEmitter * 0.64, 0.016 * S, 8, 24), matHoloCore, false);
  emitterGlowRing.rotation.x = Math.PI * 0.5;
  emitterGlowRing.position.set(0, L.emitterY + 0.072 * S, 0);
  animGroup.add(emitterGlowRing);

  const lensGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.042 * S, 0.034 * S], [0.024 * S, 0.056 * S], [0, 0.056 * S]], 10);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const lens = makeMesh(`globe_projector_lens_${i + 1}`, lensGeo, matFrame);
    lens.position.set(Math.cos(ang) * L.rEmitter * 0.88, L.emitterY + 0.072 * S, Math.sin(ang) * L.rEmitter * 0.88);
    lens.lookAt(0, L.globeCenterY, 0);
    lens.rotateX(Math.PI * 0.5);
    animGroup.add(lens);
  }
  lensGeo.dispose();

  const arcPts = [];
  const arcSteps = 14;
  const rArc = L.rGlobe + 0.075 * S;
  for (let k = 0; k <= arcSteps; k++) {
    const theta = -Math.PI * 0.52 + (k / arcSteps) * Math.PI * 0.96;
    arcPts.push([0, L.globeCenterY + Math.sin(theta) * rArc, -Math.cos(theta) * rArc]);
  }
  const gimbalGeo = makeTaperedTube(arcPts, [0.024 * S, 0.018 * S, 0.014 * S], 18, 8, {
    profile: 'rect', aspect: 1.4, normalHint: [0, 0, -1]
  });
  const gimbalArc = markNamedPart(makeMesh('globe_meridian_gimbal', gimbalGeo, matTrim));
  animGroup.add(gimbalArc);
  gimbalGeo.dispose();
  makeStrutBetween(
    'globe_gimbal_stem',
    [0, L.emitterY + 0.03 * S, -L.rEmitter * 0.45],
    [0, L.globeCenterY - rArc * 0.98, -0.02 * S],
    [0.026 * S, 0.022 * S],
    matFrame,
    { embed: 0.020 * S, radialSeg: 8, parent: animGroup }
  );

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.globeCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.65 }
  }));

  const oceanMesh = markNamedPart(makeMesh('globe_planet_core', new THREE.SphereGeometry(L.rGlobe * 0.88, 20, 14), matOcean));
  oceanMesh.userData.allowFloat = true;
  corePivot.add(oceanMesh);

  const landSpecs = [
    [1, 0.35, 0.42, 0.26, 1.35, 0.72, 1.05, 11],
    [2, -0.45, 0.25, 0.24, 1.15, 0.92, 0.85, 23],
    [3, 0.15, -0.35, 0.22, 1.25, 0.68, 0.95, 37],
    [4, -0.25, -0.28, 0.20, 0.95, 0.80, 1.10, 53]
  ];
  for (const [idx, az, el, radFrac, sx, sy, sz, seedVal] of landSpecs) {
    const landGeo = makeSmoothBlob(L.rGlobe * radFrac, {
      wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.8, scaleX: sx, scaleY: sy, scaleZ: sz, seed: seedVal
    });
    const landMesh = makeMesh(`globe_continent_${idx}`, landGeo, matLand);
    const phi = az * Math.PI;
    const theta = el * Math.PI * 0.5;
    const rPos = L.rGlobe * 0.74;
    landMesh.position.set(
      Math.cos(theta) * Math.sin(phi) * rPos,
      Math.sin(theta) * rPos,
      Math.cos(theta) * Math.cos(phi) * rPos
    );
    landMesh.userData.allowFloat = true;
    corePivot.add(landMesh);
    landGeo.dispose();
  }

  const eqGridGeo = new THREE.TorusGeometry(L.rGlobe * 0.95, 0.008 * S, 6, 28);
  const eqRing = makeMesh('globe_holo_equator', eqGridGeo, matHoloCore, false);
  eqRing.rotation.x = Math.PI * 0.5;
  eqRing.userData.allowFloat = true;
  const merRing1 = makeMesh('globe_holo_meridian_1', eqGridGeo, matHoloCore, false);
  merRing1.userData.allowFloat = true;
  const merRing2 = makeMesh('globe_holo_meridian_2', eqGridGeo, matHoloCore, false);
  merRing2.rotation.y = Math.PI * 0.5;
  merRing2.userData.allowFloat = true;
  corePivot.add(eqRing, merRing1, merRing2);
  eqGridGeo.dispose();

  const pingGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const pingCoords = [[1, 0.28, 0.45], [2, -0.58, 0.22], [3, 0.76, -0.32]];
  for (const [pIdx, azFrac, elFrac] of pingCoords) {
    const phi = azFrac * Math.PI;
    const theta = elFrac * Math.PI * 0.5;
    const rPin = L.rGlobe * 0.98;
    const ping = makeMesh(`globe_target_ping_${pIdx}`, pingGeo, matAlert, false);
    ping.position.set(
      Math.cos(theta) * Math.sin(phi) * rPin,
      Math.sin(theta) * rPin,
      Math.cos(theta) * Math.cos(phi) * rPin
    );
    ping.userData.allowFloat = true;
    corePivot.add(ping);
  }
  pingGeo.dispose();

  const glassShell = markNamedPart(makeMesh('globe_holo_shell', new THREE.SphereGeometry(L.rGlobe, 24, 16), matHoloGlass, false));
  glassShell.userData.allowFloat = true;
  corePivot.add(glassShell);

  const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.globeCenterY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const ring1Tilt = makeOffsetGroup(ring1Pivot, 'ring_1_tilt_offset', { rot: [0.38, 0, 0.22] });
  const r1Geo = new THREE.TorusGeometry(L.rRing1, 0.012 * S, 8, 32);
  r1Geo.rotateX(Math.PI * 0.5);
  const r1Mesh = makeMesh('globe_orbit_ring_1', r1Geo, matTrim);
  r1Mesh.userData.allowFloat = true;
  ring1Tilt.add(r1Mesh);
  r1Geo.dispose();

  const satGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.028 * S, 0.036 * S, 0.008 * S, 1, 2.4));
  for (const [sIdx, sgn] of [[1, 1], [2, -1]]) {
    const sat = makeMesh(`globe_sat_node_${sIdx}`, satGeo, matHoloCore, false);
    sat.position.set(sgn * L.rRing1, 0, 0);
    sat.userData.allowFloat = true;
    ring1Tilt.add(sat);
  }
  satGeo.dispose();

  if (L.orbitCount >= 2) {
    const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.globeCenterY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: -10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ring2Tilt = makeOffsetGroup(ring2Pivot, 'ring_2_tilt_offset', { rot: [-0.46, 0, -0.30] });
    const r2Geo = new THREE.TorusGeometry(L.rRing2, 0.009 * S, 6, 36);
    r2Geo.rotateX(Math.PI * 0.5);
    const r2Mesh = makeMesh('globe_orbit_ring_2', r2Geo, matHoloCore, false);
    r2Mesh.userData.allowFloat = true;
    ring2Tilt.add(r2Mesh);
    r2Geo.dispose();

    const tickGeo = makeRoundedBox(0.032 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.4);
    for (let t = 0; t < 4; t++) {
      const a = t * Math.PI * 0.5;
      const tick = makeMesh(`globe_ring2_tick_${t + 1}`, tickGeo, matTrim);
      tick.position.set(Math.cos(a) * L.rRing2, 0, Math.sin(a) * L.rRing2);
      tick.rotation.y = -a;
      tick.userData.allowFloat = true;
      ring2Tilt.add(tick);
    }
    tickGeo.dispose();
  }

  if (L.orbitCount >= 3) {
    const ring3Pivot = markNamedPart(mountPivotAtLocal('ring_3_pivot', animGroup, [0, L.globeCenterY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ring3Tilt = makeOffsetGroup(ring3Pivot, 'ring_3_tilt_offset', { rot: [0.18, 0, -0.58] });
    const r3Geo = new THREE.TorusGeometry(L.rRing3, 0.008 * S, 6, 36);
    r3Geo.rotateX(Math.PI * 0.5);
    const r3Mesh = makeMesh('globe_orbit_ring_3', r3Geo, matTrim);
    r3Mesh.userData.allowFloat = true;
    ring3Tilt.add(r3Mesh);
    r3Geo.dispose();

    const droneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    for (const [dIdx, sgn] of [[1, 1], [2, -1]]) {
      const drone = makeMesh(`globe_recon_blip_${dIdx}`, droneGeo, matAlert, false);
      drone.position.set(0, 0, sgn * L.rRing3);
      drone.userData.allowFloat = true;
      ring3Tilt.add(drone);
    }
    droneGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.globeCenterY + L.rGlobe + 0.18 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_holo_globe_main',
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