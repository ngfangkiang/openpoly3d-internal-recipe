// Asset: cyberpunk_trash_can | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'cyberpunk_trash_can',
  name: 'Cyberpunk Smart Trash Can',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'street_prop', 'customizable_colorway'],
  sceneTags: ['cyberpunk', 'trash_can', 'waste_bin', 'sci_fi', 'neon', 'street', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside bin cavity for discarded tech scrap, loot pickups, or status VFX',
    top_stack: 'Top center of closed lid for stacking small street props or canisters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'neo_tokyo_slate',
      options: ['neo_tokyo_slate', 'hazard_yellow', 'corp_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.78,
      max: 1.18,
      step: 0.05
    },
    hasHoloCompactor: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Neo-Tokyo Smart Bin',
      values: {
        colorway: 'neo_tokyo_slate',
        accentColor: '',
        binHeight: 0.96,
        hasHoloCompactor: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Alley Bin',
      values: {
        colorway: 'hazard_yellow',
        accentColor: '',
        binHeight: 0.78,
        hasHoloCompactor: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Heavy Compactor Unit',
      values: {
        colorway: 'hazard_yellow',
        accentColor: '#FF9E2C',
        binHeight: 1.18,
        hasHoloCompactor: true,
        openAmount: 0.6,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Neon Night Mode',
      values: {
        colorway: 'neo_tokyo_slate',
        accentColor: '#00E5FF',
        binHeight: 1.02,
        hasHoloCompactor: true,
        openAmount: 0.4,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Corp Clinic Minimal Bin',
      values: {
        colorway: 'corp_white',
        accentColor: '#00E5A0',
        binHeight: 0.92,
        hasHoloCompactor: false,
        openAmount: 0.3,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'cyberpunk_neon_vending_machine',
    'cyberpunk_street_lamp',
    'cyberpunk_holo_bollard',
    'cyberpunk_utility_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['neo_tokyo_slate', 'hazard_yellow', 'corp_white'], 'neo_tokyo_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binHeight = clamp(options.binHeight, 0.78, 1.18, 0.96);
  const hasHoloCompactor = options.hasHoloCompactor !== undefined ? Boolean(options.hasHoloCompactor) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, binHeight, hasHoloCompactor, openAmount, nightMode, scale: scaleVal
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
    neo_tokyo_slate: {
      hull: '#3B4252',
      chassis: '#252A34',
      trim: '#E5A93B',
      chrome: '#B8C4D0',
      liner: '#2C363F',
      led: '#00E5FF'
    },
    hazard_yellow: {
      hull: '#D99B26',
      chassis: '#2A2F38',
      trim: '#4A5462',
      chrome: '#BCC6D2',
      liner: '#252C34',
      led: '#FF3B6B'
    },
    corp_white: {
      hull: '#D6DEE6',
      chassis: '#2B313C',
      trim: '#8A96A6',
      chrome: '#C8D2DC',
      liner: '#2A343E',
      led: '#00E5A0'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.neo_tokyo_slate;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const totalH = binHeight * S;
  const footH = 0.028 * S;
  const plinthH = 0.068 * S;
  const plinthTopY = footH + plinthH;
  const lidH = 0.088 * S;
  const archH = 0.072 * S;
  const bodyW = 0.56 * S;
  const bodyD = 0.48 * S;
  const bodyH = Math.max(0.46 * S, totalH - plinthTopY - lidH - archH);
  const lidHingeY = plinthTopY + bodyH;
  const lidHingeZ = -bodyD * 0.5;
  const smoothness = clamp(roleProfile.smoothness, 2.25, 2.65, 2.48);

  const L = strictLayout({
    S, totalH, footH, plinthH, plinthTopY,
    lidH, archH, bodyW, bodyD, bodyH,
    lidHingeY, lidHingeZ, smoothness, hasHoloCompactor
  });

  const matHull = makeMat('mat_bin_hull', 'primary_surface', {
    color: pal.hull,
    roughness: 0.44,
    metalness: 0.28,
    hdrMetalness: 0.56,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matChassis = makeMat('mat_bin_chassis', 'secondary_trim', {
    color: pal.chassis,
    roughness: 0.62,
    metalness: 0.30,
    hdrMetalness: 0.58,
    microTexture: true,
    microKind: 'carbon_weave',
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_bin_rubber', 'secondary_trim', {
    color: '#22262E',
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matTrim = makeMat('mat_bin_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal'
  });
  const matChrome = makeMat('mat_bin_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matLiner = makeMat('mat_bin_liner', 'cloth_accent', {
    color: pal.liner,
    roughness: 0.78,
    metalness: 0.04,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_bin_glass', 'glass_clear', {
    color: '#8FD3F4',
    roughness: 0.12,
    metalness: 0.14,
    transparent: true,
    opacity: 0.38,
    depthWrite: false
  });
  const matLed = makeMat('mat_bin_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.neo_tokyo_slate;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_bin_hull) matByName.mat_bin_hull.color.set(p.hull);
    if (matByName.mat_bin_chassis) matByName.mat_bin_chassis.color.set(p.chassis);
    if (matByName.mat_bin_trim) matByName.mat_bin_trim.color.set(p.trim);
    if (matByName.mat_bin_chrome) matByName.mat_bin_chrome.color.set(p.chrome);
    if (matByName.mat_bin_liner) matByName.mat_bin_liner.color.set(p.liner);
    if (matByName.mat_bin_led) {
      matByName.mat_bin_led.color.set(gHex);
      setDayEmissive(matByName.mat_bin_led, gHex, 0.22);
      setNightEmissive(matByName.mat_bin_led, gHex, 1.45);
    }
  });

  // 1. Shock Base Plinth, Rubber Feet & Articulated Foot Pedal
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.footH, 0.095 * S, 0.010 * S, 2, L.smoothness));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`bin_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.045 * S), L.footH * 0.5, sz * (L.bodyD * 0.5 - 0.045 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.bodyW + 0.044 * S, L.plinthH, L.bodyD + 0.044 * S, 0.016 * S, {
      segments: 2,
      smoothness: L.smoothness,
      taper: 0.96,
      taperAnchor: 'bottom'
    })
  );
  const plinthMesh = markNamedPart(makeMesh('bin_plinth', plinthGeo, matChassis));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const pedalPivot = markNamedPart(mountPivotAtLocal('pedal_pivot', animGroup, [0, L.footH + L.plinthH * 0.42, L.bodyD * 0.5 + 0.012 * S], {
    role: 'foot_pedal',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 22] },
    defaultOpenRatio: openAmount
  }));
  const pedalOffset = makeOffsetGroup(pedalPivot, 'pedal_press_offset', { rot: [openAmount * 0.34, 0, 0] });

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `bin_pedal_arm_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.068 * S, 0, -0.022 * S],
      [sx * 0.068 * S, -0.008 * S, 0.068 * S],
      0.010 * S,
      matChrome,
      { parent: pedalOffset, embed: 0.008 * S }
    );
  }
  const pedalPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.185 * S, 0.024 * S, 0.068 * S, 0.008 * S, 2, L.smoothness));
  const pedalPad = markNamedPart(makeMesh('bin_foot_pedal', pedalPadGeo, matRubber));
  pedalPad.position.set(0, -0.006 * S, 0.072 * S);
  pedalOffset.add(pedalPad);
  pedalPadGeo.dispose();

  const pedalTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.010 * S, 0.036 * S, 0.003 * S, 1, 2.6));
  const pedalTrim = makeMesh('bin_pedal_grip', pedalTrimGeo, matTrim);
  pedalTrim.position.set(0, 0.008 * S, 0.072 * S);
  pedalOffset.add(pedalTrim);
  pedalTrimGeo.dispose();

  // 2. Main Hollow Body, Corner Bumpers, Rim Collar & Rivets
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, 0.048 * S, L.bodyH * 0.78, 0.018 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('bin_body', bodyGeo, matHull));
  bodyMesh.position.set(0, L.plinthTopY + L.bodyH * 0.5 - 0.006 * S, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const cornerRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.bodyH - 0.024 * S, 0.052 * S, 0.012 * S, 2, L.smoothness));
  const rivetGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rib = makeMesh(`bin_corner_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerRibGeo, matChassis);
      rib.position.set(
        sx * (L.bodyW * 0.5 - 0.012 * S),
        L.plinthTopY + L.bodyH * 0.5,
        sz * (L.bodyD * 0.5 - 0.012 * S)
      );
      animGroup.add(rib);

      for (const [rIdx, yFrac] of [[1, 0.16], [2, 0.84]]) {
        const rivet = makeMesh(`bin_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${rIdx}`, rivetGeo, matChrome);
        rivet.position.set(
          sx * (L.bodyW * 0.5 + 0.010 * S),
          L.plinthTopY + L.bodyH * yFrac,
          sz * (L.bodyD * 0.5 + 0.008 * S)
        );
        animGroup.add(rivet);
      }
    }
  }
  cornerRibGeo.dispose();
  rivetGeo.dispose();

  const rimThick = 0.036 * S;
  const rimH = 0.032 * S;
  const rimFrontBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.028 * S, rimH, rimThick, 0.008 * S, 2, L.smoothness));
  for (const [tag, sz] of [['front', 1], ['back', -1]]) {
    const rim = makeMesh(`bin_rim_${tag}`, rimFrontBackGeo, matTrim);
    rim.position.set(0, L.lidHingeY - rimH * 0.52, sz * (L.bodyD * 0.5 - rimThick * 0.25));
    animGroup.add(rim);
  }
  rimFrontBackGeo.dispose();

  const rimSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(rimThick, rimH - 0.004 * S, L.bodyD - rimThick * 1.15, 0.008 * S, 2, L.smoothness));
  for (const sx of [-1, 1]) {
    const rimSide = makeMesh(`bin_rim_${sx > 0 ? 'l' : 'r'}`, rimSideGeo, matTrim);
    rimSide.position.set(sx * (L.bodyW * 0.5 - rimThick * 0.25), L.lidHingeY - rimH * 0.52, 0);
    animGroup.add(rimSide);
  }
  rimSideGeo.dispose();

  // 3. Front Diagnostic Screen, Glass Lens, LED Bar & Hazard Decal
  const screenW = L.bodyW * 0.58;
  const screenH = L.bodyH * 0.30;
  const screenBezelD = 0.034 * S;
  const screenRecessD = 0.016 * S;
  const screenBezelGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(screenW, screenH, screenBezelD, 0.022 * S, screenRecessD, 0.007 * S, { upAxis: '+z' })
  );
  const screenBezel = markNamedPart(makeMesh('bin_front_screen_bezel', screenBezelGeo, matChassis));
  screenBezel.position.set(0, L.plinthTopY + L.bodyH * 0.64, L.bodyD * 0.5 + 0.008 * S);
  animGroup.add(screenBezel);
  screenBezelGeo.dispose();

  const matScreenDecal = makeCanvasDecal('mat_bin_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B131E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CYBER-BIN // 04', 26, 56, w - 52);

    ctx2d.fillStyle = '#E5A93B';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('AUTO-COMPACT READY', 26, 94, w - 52);

    for (let i = 0; i < 6; i++) {
      ctx2d.fillStyle = i < 4 ? '#00E5FF' : '#253545';
      ctx2d.fillRect(26 + i * 56, 118, 44, 24);
    }

    ctx2d.fillStyle = '#8FA6BD';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('CAP 68%  |  TEMP 24C', 26, 174, w - 52);
  }, {
    width: 384,
    height: 192,
    transparent: false,
    roughness: 0.24,
    metalness: 0.12,
    emissive: '#00E5FF',
    emissiveIntensity: nightMode ? 0.85 : 0.22,
    dayEmissive: '#00E5FF',
    dayEmissiveIntensity: 0.22,
    nightEmissive: '#00E5FF',
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  mountSurfaceDecal('bin_front_screen_decal', screenBezel, matScreenDecal, [screenW - 0.048 * S, screenH - 0.048 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: screenRecessD,
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const screenGlassGeo = makeRoundedBox(screenW - 0.044 * S, screenH - 0.044 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  const screenGlass = makeMesh('bin_front_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(0, L.plinthTopY + L.bodyH * 0.64, L.bodyD * 0.5 + 0.019 * S);
  animGroup.add(screenGlass);
  screenGlassGeo.dispose();

  const ledStripGeo = makeRoundedBox(L.bodyW * 0.56, 0.016 * S, 0.016 * S, 0.005 * S, 1, 2.4);
  const ledStrip = markNamedPart(makeMesh('bin_front_led_strip', ledStripGeo, matLed, false));
  ledStrip.position.set(0, L.lidHingeY - rimH - 0.022 * S, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_bin_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C212A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A93B';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 18, h);
      ctx2d.lineTo(x + 18 + h * 0.7, 0);
      ctx2d.lineTo(x + h * 0.7, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#14181F';
    ctx2d.fillRect(58, 12, w - 116, h - 24);
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BIO-WASTE', w * 0.5, h * 0.64, w - 132);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.16 });
  mountSurfaceDecal('bin_front_hazard_decal', bodyMesh, matHazardDecal, [L.bodyW * 0.62, 0.082 * S], {
    face: '+z',
    offsetUV: [0, -L.bodyH * 0.28],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Side Recessed Vent Bays, Grab Handles & Optional Hydraulic Compactor Units
  const sideVentGeoL = bakeConvexEdgeHighlight(makeRecessedPanel(0.032 * S, L.bodyH * 0.34, L.bodyD * 0.52, 0.020 * S, 0.014 * S, 0.006 * S, { upAxis: '+x' }));
  const sideVentGeoR = bakeConvexEdgeHighlight(makeRecessedPanel(0.032 * S, L.bodyH * 0.34, L.bodyD * 0.52, 0.020 * S, 0.014 * S, 0.006 * S, { upAxis: '-x' }));

  const compactorCylGeo = hasHoloCompactor
    ? bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.14 * S],
        [0.034 * S, -0.14 * S],
        [0.042 * S, -0.12 * S],
        [0.042 * S, 0.11 * S],
        [0.032 * S, 0.14 * S],
        [0, 0.14 * S]
      ], 14))
    : null;

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sideVent = makeMesh(`bin_side_vent_${tag}`, sx > 0 ? sideVentGeoL : sideVentGeoR, matChassis);
    sideVent.position.set(sx * (L.bodyW * 0.5 + 0.006 * S), L.plinthTopY + L.bodyH * 0.34, 0);
    animGroup.add(sideVent);

    const handlePts = [
      [sx * (L.bodyW * 0.5 - 0.010 * S), L.plinthTopY + L.bodyH * 0.72, -0.095 * S],
      [sx * (L.bodyW * 0.5 + 0.038 * S), L.plinthTopY + L.bodyH * 0.72, -0.082 * S],
      [sx * (L.bodyW * 0.5 + 0.038 * S), L.plinthTopY + L.bodyH * 0.72, 0.082 * S],
      [sx * (L.bodyW * 0.5 - 0.010 * S), L.plinthTopY + L.bodyH * 0.72, 0.095 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.011 * S, 16, 8);
    const handleMesh = makeMesh(`bin_side_handle_${tag}`, handleGeo, matChrome);
    animGroup.add(handleMesh);
    handleGeo.dispose();

    if (hasHoloCompactor && compactorCylGeo) {
      const cylX = sx * (L.bodyW * 0.5 + 0.042 * S);
      const cylY = L.plinthTopY + L.bodyH * 0.44;
      const cylZ = -L.bodyD * 0.24;

      const cylMesh = markNamedPart(makeMesh(`bin_compactor_cyl_${tag}`, compactorCylGeo, matTrim));
      cylMesh.position.set(cylX, cylY, cylZ);
      animGroup.add(cylMesh);

      makeStrutBetween(
        `bin_compactor_rod_${tag}`,
        [cylX, cylY + 0.12 * S, cylZ],
        [sx * (L.bodyW * 0.5 + 0.014 * S), L.lidHingeY - 0.025 * S, cylZ],
        0.012 * S,
        matChrome,
        { parent: animGroup, embed: 0.012 * S }
      );

      makeStrutBetween(
        `bin_compactor_mount_${tag}`,
        [sx * (L.bodyW * 0.5 - 0.012 * S), cylY - 0.08 * S, cylZ],
        [cylX, cylY - 0.08 * S, cylZ],
        0.016 * S,
        matChassis,
        { parent: animGroup, embed: 0.010 * S }
      );

      const hosePts = [
        [cylX, cylY - 0.12 * S, cylZ],
        [cylX + sx * 0.018 * S, L.plinthTopY + 0.05 * S, cylZ - 0.02 * S],
        [sx * (L.bodyW * 0.5 - 0.008 * S), L.plinthTopY + 0.02 * S, cylZ - 0.04 * S]
      ];
      const hoseGeo = makeTaperedTube(hosePts, 0.0095 * S, 12, 8);
      animGroup.add(makeMesh(`bin_compactor_hose_${tag}`, hoseGeo, matRubber));
      hoseGeo.dispose();
    }
  }
  sideVentGeoL.dispose();
  sideVentGeoR.dispose();
  if (compactorCylGeo) compactorCylGeo.dispose();

  // 5. Rear 3/4 Polish: Cooling Louvers, Power Cell, Hinge Knuckles & Stencil Decal
  const rearFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.64, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.4));
  for (let i = 0; i < 4; i++) {
    const fin = makeMesh(`bin_rear_fin_${i + 1}`, rearFinGeo, matChassis);
    fin.position.set(0, L.plinthTopY + L.bodyH * (0.48 + i * 0.09), -L.bodyD * 0.5 - 0.008 * S);
    animGroup.add(fin);
  }
  rearFinGeo.dispose();

  const batteryGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.44, 0.14 * S, 0.052 * S, 0.012 * S, 2, L.smoothness));
  const battery = markNamedPart(makeMesh('bin_rear_battery', batteryGeo, matChassis));
  battery.position.set(0, L.plinthTopY + 0.11 * S, -L.bodyD * 0.5 - 0.020 * S);
  animGroup.add(battery);
  batteryGeo.dispose();

  const batteryLedGeo = makeRoundedBox(0.068 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const batteryLed = makeMesh('bin_rear_battery_led', batteryLedGeo, matLed, false);
  batteryLed.position.set(0, L.plinthTopY + 0.145 * S, -L.bodyD * 0.5 - 0.044 * S);
  animGroup.add(batteryLed);
  batteryLedGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.046 * S, 0.042 * S, 0.010 * S, 2, L.smoothness));
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`bin_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matChrome);
    knuckle.position.set(sx * L.bodyW * 0.28, L.lidHingeY - 0.014 * S, L.lidHingeZ - 0.010 * S);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_bin_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8FA6BD';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#D6DEE6';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('UNIT-09 // 240V', w * 0.5, h * 0.62, w - 24);
  }, { width: 256, height: 64, roughness: 0.45, metalness: 0.18 });
  mountSurfaceDecal('bin_rear_service_decal', bodyMesh, matRearDecal, [L.bodyW * 0.56, 0.064 * S], {
    face: '-z',
    offsetUV: [0, L.bodyH * 0.34],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Interior Waste Liner & Discarded Cyber-Scrap (Strictly Below Lid Cavity)
  const wasteBagGeo = makeSmoothBlob(L.bodyW * 0.30, {
    wSeg: 12,
    hSeg: 8,
    amp: 0.10,
    freq: 3.2,
    scaleX: 1.12,
    scaleY: 0.72,
    scaleZ: 0.92,
    seed: 19
  });
  const wasteBag = markNamedPart(makeMesh('bin_interior_waste_bag', wasteBagGeo, matLiner));
  wasteBag.position.set(0, L.plinthTopY + L.bodyH * 0.56, 0);
  animGroup.add(wasteBag);
  wasteBagGeo.dispose();

  if (hasHoloCompactor) {
    const scrapCanGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.055 * S],
      [0.032 * S, -0.055 * S],
      [0.034 * S, 0.045 * S],
      [0.024 * S, 0.055 * S],
      [0, 0.055 * S]
    ], 10));
    const scrapCan = makeMesh('bin_interior_scrap_can', scrapCanGeo, matChrome);
    scrapCan.position.set(-0.085 * S, L.plinthTopY + L.bodyH * 0.74, 0.035 * S);
    scrapCan.rotation.set(0.45, 0.3, 0.85);
    animGroup.add(scrapCan);
    scrapCanGeo.dispose();

    const scrapCellGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
    const scrapCell = makeMesh('bin_interior_energy_cell', scrapCellGeo, matLed, false);
    scrapCell.position.set(0.095 * S, L.plinthTopY + L.bodyH * 0.76, -0.028 * S);
    scrapCell.rotation.set(0.5, 0.9, 0.25);
    animGroup.add(scrapCell);
    scrapCellGeo.dispose();
  }

  // 7. Articulated Hinged Cyber-Hood Lid (`lid_pivot` -> `lid_open_offset`)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidGeo = makeVaultedChestBox(
    L.bodyW + 0.024 * S,
    L.bodyW * 0.92,
    L.lidH,
    L.bodyD + 0.024 * S,
    L.bodyD * 0.90,
    L.archH,
    { hollow: true, wallThickness: 0.032 * S }
  );
  const lidMesh = markNamedPart(makeMesh('bin_lid_shell', lidGeo, matHull));
  lidMesh.position.set(0, L.lidH * 0.5, L.bodyD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(
    makeVaultedChestBox(
      0.056 * S,
      0.058 * S,
      L.lidH + 0.014 * S,
      L.bodyD + 0.040 * S,
      L.bodyD * 0.93,
      L.archH + 0.012 * S,
      { hollow: true, wallThickness: 0.024 * S }
    )
  );
  for (const [bIdx, bx] of [[1, -L.bodyW * 0.30], [2, L.bodyW * 0.30]]) {
    const band = makeMesh(`bin_lid_rib_${bIdx}`, lidBandGeo, matChassis);
    band.position.set(bx, L.lidH * 0.5, L.bodyD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  const lidHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.028 * S, 0.044 * S, 0.008 * S, 2, L.smoothness));
  const lidHandle = markNamedPart(makeMesh('bin_lid_handle', lidHandleGeo, matTrim));
  lidHandle.position.set(0, L.lidH * 0.42, L.bodyD + 0.022 * S);
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  // Energy Core Proximity Sensor (`core_pivot` on lid front/top)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lidOffset, [0, L.lidH * 0.78, L.bodyD + 0.012 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));
  const sensorBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.036 * S, 0.026 * S, 0.007 * S, 2, L.smoothness));
  const sensorBezel = makeMesh('bin_sensor_bezel', sensorBezelGeo, matChassis);
  corePivot.add(sensorBezel);
  sensorBezelGeo.dispose();

  const sensorCoreGeo = makeRoundedBox(0.072 * S, 0.016 * S, 0.014 * S, 0.005 * S, 1, 2.4);
  const sensorCore = markNamedPart(makeMesh('bin_sensor_core', sensorCoreGeo, matLed, false));
  sensorCore.position.set(0, 0, 0.010 * S);
  corePivot.add(sensorCore);
  sensorCoreGeo.dispose();

  // Top-Down Polish: Crown Plate, Top Decal & Optional Holo-Scanner Arch
  const topPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.46, 0.018 * S, L.bodyD * 0.46, 0.006 * S, 2, L.smoothness));
  const topPlate = markNamedPart(makeMesh('bin_lid_top_plate', topPlateGeo, matChassis));
  topPlate.position.set(0, L.lidH + L.archH - 0.002 * S, L.bodyD * 0.5);
  lidOffset.add(topPlate);
  topPlateGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_bin_top_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181E27';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5A93B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('RECYCLE', w * 0.5, h * 0.46, w - 40);
    ctx2d.fillStyle = '#E5A93B';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('PUSH / AUTO', w * 0.5, h * 0.74, w - 40);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('bin_lid_top_decal', topPlate, matTopDecal, [L.bodyW * 0.40, L.bodyD * 0.40], {
    face: '+y',
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  if (hasHoloCompactor) {
    const archY = L.lidH + L.archH;
    const archPts = [
      [-L.bodyW * 0.31, archY - 0.012 * S, L.bodyD * 0.5],
      [-L.bodyW * 0.24, archY + 0.072 * S, L.bodyD * 0.5],
      [0, archY + 0.086 * S, L.bodyD * 0.5],
      [L.bodyW * 0.24, archY + 0.072 * S, L.bodyD * 0.5],
      [L.bodyW * 0.31, archY - 0.012 * S, L.bodyD * 0.5]
    ];
    const archGeo = makeTaperedTube(archPts, 0.014 * S, 18, 8, { profile: 'rect', squareness: 0.65 });
    const archMesh = markNamedPart(makeMesh('bin_lid_scanner_arch', archGeo, matTrim));
    lidOffset.add(archMesh);
    archGeo.dispose();

    const beaconGeo = makeRoundedBox(0.088 * S, 0.022 * S, 0.032 * S, 0.006 * S, 1, 2.4);
    const beacon = makeMesh('bin_lid_scanner_beacon', beaconGeo, matLed, false);
    beacon.position.set(0, archY + 0.086 * S, L.bodyD * 0.5);
    lidOffset.add(beacon);
    beaconGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.plinthTopY + L.bodyH * 0.58, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + (hasHoloCompactor ? 0.098 * S : 0.012 * S), L.bodyD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_bin_body',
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