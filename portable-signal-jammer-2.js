// Asset: portable_signal_jammer | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Tactical ruggedized RF signal jammer field case with hinged lid, glowing spectrum deck, RF core, and deployable whip antennas.
// Rig: hinge_mechanism (lid_pivot, core_pivot, dial_pivot) | Archetype: interactive_prop

export const meta = {
  id: 'portable_signal_jammer',
  name: 'Portable Signal Jammer',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_trigger', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'jammer', 'signal', 'electronic', 'tactical', 'prop', 'field_case'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside control deck bay for modular RF chips or diagnostic probes',
    top_stack: 'Top center of closed protective lid for stacking small field gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tactical_olive',
      options: ['tactical_olive', 'hazard_amber', 'stealth_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.82,
      step: 0.04
    },
    antennaCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.6,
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
      label: 'Tactical Field Jammer',
      values: { colorway: 'tactical_olive', accentColor: '', caseWidth: 0.62, antennaCount: 3, openAmount: 0.6, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Transit Unit',
      values: { colorway: 'stealth_slate', accentColor: '', caseWidth: 0.48, antennaCount: 2, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy 4-Whip Jammer',
      values: { colorway: 'hazard_amber', accentColor: '', caseWidth: 0.82, antennaCount: 4, openAmount: 0.8, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Ops Active Mode',
      values: { colorway: 'stealth_slate', accentColor: '#00E5FF', caseWidth: 0.66, antennaCount: 4, openAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Twin-Band Unit',
      values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', caseWidth: 0.74, antennaCount: 2, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'field_spectrum_analyzer',
    'tactical_relay_beacon',
    'rugged_battery_pack',
    'portable_radar_dish'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tactical_olive', 'hazard_amber', 'stealth_slate'], 'tactical_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseWidth = clamp(options.caseWidth, 0.48, 0.82, 0.62);
  const antennaCount = clampInt(options.antennaCount, 2, 4, 3);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.6);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseWidth, antennaCount, openAmount, nightMode, scale: scaleVal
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
    tactical_olive: {
      body: '#4B5B45',
      rubber: '#262B30',
      metal: '#A8B3BE',
      brass: '#D4A24C',
      deck: '#323840',
      switchAccent: '#D9433B',
      emissive: '#00E5FF'
    },
    hazard_amber: {
      body: '#C98A2B',
      rubber: '#24272C',
      metal: '#B4BFC9',
      brass: '#E2B454',
      deck: '#2E333B',
      switchAccent: '#E0483E',
      emissive: '#FF9E2C'
    },
    stealth_slate: {
      body: '#3C4552',
      rubber: '#1F2329',
      metal: '#8F9AA6',
      brass: '#C49A48',
      deck: '#262C34',
      switchAccent: '#E03E5A',
      emissive: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tactical_olive;
  const glowHex = resolveHex(accentColor, pal.emissive);

  const S = scaleVal;
  const baseW = caseWidth * S;
  const baseH = 0.22 * S;
  const baseD = 0.44 * S;
  const footH = 0.028 * S;
  const wallThick = 0.036 * S;
  const recessDepth = 0.068 * S;
  const deckY = footH + baseH - recessDepth;
  const lidH = 0.095 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const innerW = baseW - wallThick * 2 - 0.016 * S;
  const innerD = baseD - wallThick * 2 - 0.016 * S;
  const rCore = 0.036 * S;
  const rDial = 0.032 * S;
  const rAntBase = 0.018 * S;
  const smooth = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallThick, recessDepth, deckY,
    lidH, lidHingeY, lidHingeZ, innerW, innerD, rCore, rDial, rAntBase,
    antennaCount, smooth
  });

  const matCase = makeMat('mat_jammer_case', 'primary_surface', {
    color: pal.body, roughness: 0.62, metalness: 0.08, microTexture: true, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_jammer_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_jammer_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_jammer_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matDeck = makeMat('mat_jammer_deck', 'secondary_trim', {
    color: pal.deck, roughness: 0.46, metalness: 0.26, microTexture: true, microKind: 'panel_lines'
  });
  const matSwitch = makeMat('mat_jammer_switch', 'cloth_accent', {
    color: pal.switchAccent, roughness: 0.42, metalness: 0.04
  });
  const matGlass = makeMat('mat_jammer_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.28, depthWrite: false
  });
  const matCore = makeMat('mat_jammer_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_jammer_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#09151E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.24)';
    ctx2d.lineWidth = 2;
    for (let gx = 32; gx < w; gx += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 16); ctx2d.lineTo(gx, h - 16); ctx2d.stroke();
    }
    for (let gy = 32; gy < h; gy += 36) {
      ctx2d.beginPath(); ctx2d.moveTo(16, gy); ctx2d.lineTo(w - 16, gy); ctx2d.stroke();
    }
    const barHeights = [0.28, 0.46, 0.82, 0.95, 0.64, 0.40, 0.78, 0.92, 0.55, 0.34, 0.68, 0.86, 0.52, 0.30];
    const barW = (w - 64) / barHeights.length;
    for (let i = 0; i < barHeights.length; i++) {
      const bh = barHeights[i] * (h - 92);
      const bx = 32 + i * barW + 4;
      ctx2d.fillStyle = barHeights[i] > 0.75 ? '#FF9E2C' : '#00E5FF';
      ctx2d.fillRect(bx, h - 42 - bh, barW - 8, bh);
    }
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8FAFF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('RF JAMMER // ACTIVE', 24, 42, w - 48);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('2.4 / 5.8 GHz  LOCK', 24, h - 16, w - 48);
  }, {
    width: 512, height: 256, roughness: 0.22, metalness: 0.06, transparent: false,
    emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.95 : 0.22,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matLidDecal = makeCanvasDecal('mat_jammer_lid_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(26, 30, 36, 0.88)';
    ctx2d.fillRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#D4A24C';
    for (let sx = 24; sx < w - 36; sx += 38) {
      ctx2d.fillRect(sx, 22, 20, 14);
      ctx2d.fillRect(sx, h - 36, 20, 14);
    }
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('RF-XJ40 JAMMER', w * 0.5, h * 0.50, w - 56);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('CAUTION // HIGH EMI OUTPUT', w * 0.5, h * 0.72, w - 56);
  }, { width: 512, height: 256, roughness: 0.48, metalness: 0.12 });

  const matRearDecal = makeCanvasDecal('mat_jammer_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22272E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EEF4';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('PWR 24V DC // AUX CELL', 20, 44, w - 40);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('SN-8842-RF // IP67', 20, 78, w - 40);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.30, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
    const gHex = rHex(applied.accentColor, p.emissive);
    if (matByName.mat_jammer_case) matByName.mat_jammer_case.color.set(p.body);
    if (matByName.mat_jammer_rubber) matByName.mat_jammer_rubber.color.set(p.rubber);
    if (matByName.mat_jammer_metal) matByName.mat_jammer_metal.color.set(p.metal);
    if (matByName.mat_jammer_brass) matByName.mat_jammer_brass.color.set(p.brass);
    if (matByName.mat_jammer_deck) matByName.mat_jammer_deck.color.set(p.deck);
    if (matByName.mat_jammer_switch) matByName.mat_jammer_switch.color.set(p.switchAccent);
    if (matByName.mat_jammer_core) {
      matByName.mat_jammer_core.color.set(gHex);
      setDayEmissive(matByName.mat_jammer_core, gHex, 0.24);
      setNightEmissive(matByName.mat_jammer_core, gHex, 1.45);
    }
    if (matByName.mat_jammer_screen) {
      setDayEmissive(matByName.mat_jammer_screen, gHex, 0.22);
      setNightEmissive(matByName.mat_jammer_screen, gHex, 0.95);
    }
  });

  // ---- 1. Primary Base Housing (Hollow Top-Opening Field Case) ----
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.recessDepth, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('jammer_base_housing', baseGeo, matCase));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Rubber feet & chunky corner bumpers
  const footGeo = makeRoundedBox(0.085 * S, L.footH + 0.008 * S, 0.085 * S, 0.010 * S, 2, L.smooth);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH + 0.014 * S, 0.056 * S, 0.014 * S, 2, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`jammer_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.058 * S), L.footH * 0.5 + 0.002 * S, sz * (L.baseD * 0.5 - 0.058 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`jammer_bumper_${tag}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(bumper);

      const rivet = makeMesh(`jammer_corner_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.footH + L.baseH * 0.84, sz * (L.baseD * 0.5 + 0.014 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose(); bumperGeo.dispose(); rivetGeo.dispose();

  // Side recessed cooling louvers (stepped cleanly outside case walls)
  for (const [sideTag, sx, axis] of [['l', 1, '+x'], ['r', -1, '-x']]) {
    const ventGeo = makeRecessedPanel(0.022 * S, L.baseH * 0.52, L.baseD * 0.34, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: axis });
    const vent = makeMesh(`jammer_side_vent_${sideTag}`, ventGeo, matMetal);
    vent.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.44, 0.055 * S);
    animGroup.add(vent);
    ventGeo.dispose();
  }

  // Front ergonomic carry handle & twin rugged latches
  const handlePts = [
    [-0.105 * S, L.footH + L.baseH * 0.48, L.baseD * 0.5 - 0.012 * S],
    [-0.105 * S, L.footH + L.baseH * 0.48, L.baseD * 0.5 + 0.056 * S],
    [0.105 * S, L.footH + L.baseH * 0.48, L.baseD * 0.5 + 0.056 * S],
    [0.105 * S, L.footH + L.baseH * 0.48, L.baseD * 0.5 - 0.012 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.015 * S, 18, 10, { profile: 'round' });
  const handleMesh = markNamedPart(makeMesh('jammer_carry_handle', handleGeo, matRubber));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const handleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.052 * S, 0.028 * S, 0.006 * S, 1, L.smooth));
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.082 * S, 0.026 * S, 0.007 * S, 1, L.smooth));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const hMount = makeMesh(`jammer_handle_mount_${sideTag}`, handleMountGeo, matMetal);
    hMount.position.set(sx * 0.105 * S, L.footH + L.baseH * 0.48, L.baseD * 0.5 + 0.004 * S);
    animGroup.add(hMount);

    const latch = markNamedPart(makeMesh(`jammer_front_latch_${sideTag}`, latchGeo, matBrass));
    latch.position.set(sx * (L.baseW * 0.34), L.footH + L.baseH * 0.72, L.baseD * 0.5 + 0.008 * S);
    animGroup.add(latch);
  }
  handleMountGeo.dispose(); latchGeo.dispose();

  // Rear auxiliary battery module & cooling fins (back_34 detail)
  const batW = L.baseW * 0.44;
  const batH = L.baseH * 0.62;
  const batD = 0.052 * S;
  const batGeo = bakeConvexEdgeHighlight(makeRoundedBox(batW, batH, batD, 0.010 * S, 2, L.smooth));
  const batMesh = markNamedPart(makeMesh('jammer_rear_battery', batGeo, matDeck));
  batMesh.position.set(0, L.footH + L.baseH * 0.44, -L.baseD * 0.5 - batD * 0.36);
  animGroup.add(batMesh);
  batGeo.dispose();

  const finGeo = makeRoundedBox(0.010 * S, batH * 0.78, 0.022 * S, 0.003 * S, 1, 2.2);
  for (let fi = -2; fi <= 2; fi++) {
    const fin = makeMesh(`jammer_heatsink_fin_${fi + 3}`, finGeo, matMetal);
    fin.position.set(fi * 0.024 * S + batW * 0.32, L.footH + L.baseH * 0.44, -L.baseD * 0.5 - batD * 0.84);
    animGroup.add(fin);
  }
  finGeo.dispose();

  mountSurfaceDecal('jammer_rear_serial_plate', batMesh, matRearDecal, [batW * 0.54, batH * 0.46], {
    face: '-z',
    offsetUV: [-batW * 0.16, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear hinge knuckles
  const knuckleGeo = makeLatheProfile([
    [0, -0.028 * S], [0.016 * S, -0.028 * S], [0.018 * S, 0], [0.016 * S, 0.028 * S], [0, 0.028 * S]
  ], 12);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const knuckle = makeMesh(`jammer_hinge_knuckle_${sideTag}`, knuckleGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * (L.baseW * 0.32), L.lidHingeY, L.lidHingeZ - 0.004 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // ---- 2. Interior Control Deck (Inside Hollow Base Cavity) ----
  const deckGeo = makeRoundedBox(L.innerW, 0.018 * S, L.innerD, 0.004 * S, 1, 2.4);
  const deckMesh = markNamedPart(makeMesh('jammer_control_deck', deckGeo, matDeck));
  deckMesh.position.set(0, L.deckY + 0.008 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const deckTopY = L.deckY + 0.017 * S;

  // Spectrum analyzer screen bezel + 512px opaque screen decal + protective glass
  const scrW = L.innerW * 0.46;
  const scrD = L.innerD * 0.56;
  const scrH = 0.024 * S;
  const scrBezelGeo = makeRecessedPanel(scrW, scrH, scrD, 0.014 * S, 0.008 * S, 0.004 * S, { upAxis: '+y' });
  const scrBezel = markNamedPart(makeMesh('jammer_screen_bezel', scrBezelGeo, matMetal));
  scrBezel.position.set(-L.innerW * 0.22, deckTopY + scrH * 0.45, -L.innerD * 0.14);
  animGroup.add(scrBezel);
  scrBezelGeo.dispose();

  const scrPlateGeo = makeRoundedBox(scrW - 0.032 * S, 0.008 * S, scrD - 0.032 * S, 0.002 * S, 1, 2.2);
  const scrPlate = makeMesh('jammer_screen_plate', scrPlateGeo, matDeck);
  scrPlate.position.set(-L.innerW * 0.22, deckTopY + scrH * 0.62, -L.innerD * 0.14);
  animGroup.add(scrPlate);
  scrPlateGeo.dispose();

  mountSurfaceDecal('jammer_screen_display', scrPlate, matScreenDecal, [scrW - 0.038 * S, scrD - 0.038 * S], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const scrGlassGeo = makeRoundedBox(scrW - 0.030 * S, 0.004 * S, scrD - 0.030 * S, 0.001 * S, 1, 2.0);
  const scrGlass = makeMesh('jammer_screen_glass', scrGlassGeo, matGlass, false);
  scrGlass.position.set(-L.innerW * 0.22, deckTopY + scrH * 0.90, -L.innerD * 0.14);
  animGroup.add(scrGlass);
  scrGlassGeo.dispose();

  // RF Energy Emitter Core (Standard core_pivot contract)
  const coreX = L.innerW * 0.26;
  const coreZ = -L.innerD * 0.16;
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [coreX, deckTopY + 0.006 * S, coreZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'y' }
  }));

  const coreBaseGeo = makeLatheProfile([
    [0, 0], [L.rCore * 1.25, 0], [L.rCore * 1.18, 0.016 * S], [L.rCore * 0.92, 0.020 * S], [0, 0.020 * S]
  ], 16);
  const coreBase = makeMesh('jammer_core_base', coreBaseGeo, matBrass);
  corePivot.add(coreBase);
  coreBaseGeo.dispose();

  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.78, 0)));
  const coreCrystal = markNamedPart(makeMesh('jammer_rf_core', coreCrystalGeo, matCore, false));
  coreCrystal.position.set(0, 0.044 * S, 0);
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const coilGeo = new THREE.TorusGeometry(L.rCore * 0.98, 0.0055 * S, 8, 16);
  for (let ci = 0; ci < 2; ci++) {
    const coil = makeMesh(`jammer_rf_coil_${ci + 1}`, coilGeo, matBrass);
    coil.rotation.x = Math.PI * 0.5;
    coil.position.set(0, (0.032 + ci * 0.022) * S, 0);
    corePivot.add(coil);
  }
  coilGeo.dispose();

  // Rotary frequency tuning dial (dial_pivot)
  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [L.innerW * 0.26, deckTopY + 0.004 * S, L.innerD * 0.24], {
    role: 'frequency_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-150, 150] }
  }));
  const dialGeo = makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial, 0.022 * S], [L.rDial * 0.86, 0.028 * S], [0, 0.028 * S]
  ], 16);
  const dialMesh = markNamedPart(makeMesh('jammer_freq_dial', dialGeo, matMetal));
  dialPivot.add(dialMesh);
  dialGeo.dispose();

  const dialPtrGeo = makeRoundedBox(0.007 * S, 0.008 * S, L.rDial * 0.78, 0.002 * S, 1, 2.0);
  const dialPtr = makeMesh('jammer_dial_pointer', dialPtrGeo, matSwitch);
  dialPtr.position.set(0, 0.028 * S, L.rDial * 0.34);
  dialPivot.add(dialPtr);
  dialPtrGeo.dispose();

  // Bank of 3 tactile toggle switches + safety guard + 3 status LEDs
  const swBaseGeo = makeRoundedBox(0.026 * S, 0.012 * S, 0.042 * S, 0.003 * S, 1, 2.2);
  const swLeverGeo = makeRoundedBox(0.012 * S, 0.026 * S, 0.012 * S, 0.003 * S, 1, 2.2);
  const ledGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (let si = 0; si < 3; si++) {
    const swX = -L.innerW * 0.34 + si * 0.056 * S;
    const swZ = L.innerD * 0.28;
    const swBase = makeMesh(`jammer_switch_base_${si + 1}`, swBaseGeo, matMetal);
    swBase.position.set(swX, deckTopY + 0.006 * S, swZ);
    animGroup.add(swBase);

    const swLever = makeMesh(`jammer_switch_lever_${si + 1}`, swLeverGeo, si === 2 ? matSwitch : matBrass);
    swLever.position.set(swX, deckTopY + 0.020 * S, swZ);
    swLever.rotation.x = si === 2 ? -0.35 : 0.32;
    animGroup.add(swLever);

    const led = makeMesh(`jammer_status_led_${si + 1}`, ledGeo, matCore, false);
    led.position.set(swX, deckTopY + 0.008 * S, swZ - 0.036 * S);
    animGroup.add(led);
  }
  swBaseGeo.dispose(); swLeverGeo.dispose(); ledGeo.dispose();

  // ---- 3. Side-Mounted Deployable Whip Antenna Array (Zero Lid-Sweep Collision) ----
  const antSpecs = [];
  if (L.antennaCount === 2) {
    antSpecs.push({ side: 'l', sx: 1, z: -L.baseD * 0.18, len: 0.44 * S, tiltZ: -0.10 });
    antSpecs.push({ side: 'r', sx: -1, z: -L.baseD * 0.18, len: 0.44 * S, tiltZ: 0.10 });
  } else if (L.antennaCount === 3) {
    antSpecs.push({ side: 'l', sx: 1, z: -L.baseD * 0.18, len: 0.46 * S, tiltZ: -0.10 });
    antSpecs.push({ side: 'r', sx: -1, z: -L.baseD * 0.24, len: 0.48 * S, tiltZ: 0.11 });
    antSpecs.push({ side: 'r', sx: -1, z: L.baseD * 0.16, len: 0.36 * S, tiltZ: 0.09 });
  } else {
    antSpecs.push({ side: 'l', sx: 1, z: -L.baseD * 0.24, len: 0.48 * S, tiltZ: -0.11 });
    antSpecs.push({ side: 'l', sx: 1, z: L.baseD * 0.16, len: 0.38 * S, tiltZ: -0.09 });
    antSpecs.push({ side: 'r', sx: -1, z: -L.baseD * 0.24, len: 0.48 * S, tiltZ: 0.11 });
    antSpecs.push({ side: 'r', sx: -1, z: L.baseD * 0.16, len: 0.38 * S, tiltZ: 0.09 });
  }

  const antBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.068 * S, 0.056 * S, 0.008 * S, 1, L.smooth));
  const antCollarGeo = makeLatheProfile([
    [0, 0], [L.rAntBase * 1.15, 0], [L.rAntBase * 1.15, 0.024 * S],
    [L.rAntBase * 0.85, 0.032 * S], [L.rAntBase * 1.05, 0.052 * S],
    [L.rAntBase * 0.72, 0.072 * S], [0, 0.072 * S]
  ], 12);
  const antTipGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);

  antSpecs.forEach((spec, idx) => {
    const num = idx + 1;
    const mountX = spec.sx * (L.baseW * 0.5 + 0.016 * S);
    const mountY = L.footH + L.baseH * 0.68;

    const bracket = makeMesh(`jammer_ant_bracket_${num}`, antBracketGeo, matRubber);
    bracket.position.set(mountX - spec.sx * 0.012 * S, mountY, spec.z);
    animGroup.add(bracket);

    const antGroup = new THREE.Group();
    antGroup.name = `jammer_antenna_${num}_grp`;
    antGroup.position.set(mountX + spec.sx * 0.014 * S, mountY + 0.024 * S, spec.z);
    antGroup.rotation.z = spec.tiltZ;
    animGroup.add(antGroup);

    const collar = makeMesh(`jammer_ant_collar_${num}`, antCollarGeo, matBrass);
    antGroup.add(collar);

    const whipGeo = makeLatheProfile([
      [0, 0.066 * S], [0.011 * S, 0.066 * S], [0.009 * S, spec.len * 0.45],
      [0.013 * S, spec.len * 0.48], [0.013 * S, spec.len * 0.54],
      [0.007 * S, spec.len * 0.56], [0.005 * S, spec.len], [0, spec.len]
    ], 10);
    const whip = markNamedPart(makeMesh(`jammer_ant_whip_${num}`, whipGeo, matMetal));
    antGroup.add(whip);
    whipGeo.dispose();

    const tip = makeMesh(`jammer_ant_tip_${num}`, antTipGeo, matCore, false);
    tip.position.set(0, spec.len + 0.006 * S, 0);
    antGroup.add(tip);
  });
  antBracketGeo.dispose(); antCollarGeo.dispose(); antTipGeo.dispose();

  // ---- 4. Hinged Protective Top Lid (Zeroed Rest Pose via lid_pivot -> lid_open_offset) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidGeo = makeRecessedPanel(L.baseW, L.lidH, L.baseD, L.wallThick, L.lidH * 0.66, 0.014 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('jammer_lid_shell', lidGeo, matCase));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Lid side reinforcing ribs (placed outside central decal zone)
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, L.baseD * 0.78, 0.005 * S, 1, L.smooth));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const rib = makeMesh(`jammer_lid_rib_${sideTag}`, ribGeo, matRubber);
    rib.position.set(sx * (L.baseW * 0.39), L.lidH + 0.006 * S, L.baseD * 0.5);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  // Lid top stencil decal (unobstructed center panel)
  mountSurfaceDecal('jammer_lid_stencil', lidMesh, matLidDecal, [L.baseW * 0.56, L.baseD * 0.44], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Lid interior acoustic foam liner pad
  const foamGeo = makeBeveledExtrude(
    [
      [-L.innerW * 0.44, -L.innerD * 0.40],
      [L.innerW * 0.44, -L.innerD * 0.40],
      [L.innerW * 0.44, L.innerD * 0.40],
      [-L.innerW * 0.44, L.innerD * 0.40]
    ],
    0.014 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 1 }
  );
  const foamPad = makeMesh('jammer_lid_foam_liner', foamGeo, matRubber);
  foamPad.position.set(0, L.lidH * 0.66, L.baseD * 0.5);
  lidOffset.add(foamPad);
  foamGeo.dispose();

  // ---- 5. Standard Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, deckTopY + 0.020 * S, L.innerD * 0.04], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.016 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_jammer_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_jammer_lid',
    type: 'box',
    parentNode: lidOffset,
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