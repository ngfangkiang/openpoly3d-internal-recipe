// Asset: self_destruct_terminal | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Interactive sci-fi self-destruct control pedestal with hinged polycarbonate blast shield,
// arming override lever, countdown display hood, dual keylocks, and rotating warning beacon.

export const meta = {
  id: 'self_destruct_terminal',
  name: 'Self-Destruct Terminal',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'openable_cover', 'customizable_colorway'],
  sceneTags: ['scifi', 'terminal', 'console', 'self_destruct', 'trigger', 'hazard', 'button'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed button bay for status VFX or detonator core trigger',
    top_stack: 'Top center of upper monitor hood for stacking small props or status beacons',
    slot_1: 'Left console tray for placing access keycards or handheld tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'bunker_slate', 'crimson_alert']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    consoleWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.56,
      max: 0.94,
      step: 0.04
    },
    hasWarningBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      label: 'Hazard Yellow Terminal',
      values: { colorway: 'hazard_yellow', accentColor: '', consoleWidth: 0.72, hasWarningBeacon: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bunker Trigger',
      values: { colorway: 'bunker_slate', accentColor: '', consoleWidth: 0.56, hasWarningBeacon: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Crimson Command Desk',
      values: { colorway: 'crimson_alert', accentColor: '', consoleWidth: 0.94, hasWarningBeacon: true, openAmount: 0.9, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Armed Red-Alert Countdown',
      values: { colorway: 'crimson_alert', accentColor: '#FF3B30', consoleWidth: 0.76, hasWarningBeacon: true, openAmount: 1.0, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Stealth Override Desk',
      values: { colorway: 'bunker_slate', accentColor: '#00E5FF', consoleWidth: 0.86, hasWarningBeacon: false, openAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'security_keycard_reader',
    'emergency_blast_door',
    'wall_alarm_klaxon',
    'reactor_coolant_lever'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'bunker_slate', 'crimson_alert'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const consoleWidth = clamp(options.consoleWidth, 0.56, 0.94, 0.72);
  const hasWarningBeacon = options.hasWarningBeacon !== undefined ? Boolean(options.hasWarningBeacon) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, consoleWidth, hasWarningBeacon, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    hazard_yellow: { body: '#525B68', trim: '#2A3038', hazard: '#E8B32E', metal: '#B8C4D0', brass: '#D4A24C', button: '#D92B3A', glow: '#FF453A' },
    bunker_slate:  { body: '#46525E', trim: '#252B33', hazard: '#6E8296', metal: '#A8B6C4', brass: '#C49A48', button: '#C93B4B', glow: '#00E5FF' },
    crimson_alert: { body: '#4A363B', trim: '#282226', hazard: '#C93B4B', metal: '#BCC4CE', brass: '#D9A74A', button: '#E52E3B', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const consoleW = consoleWidth * S;
  const footH = 0.036 * S;
  const plinthW = consoleW * 1.04;
  const plinthH = 0.095 * S;
  const plinthD = 0.58 * S;
  const pedestalW = consoleW * 0.80;
  const pedestalH = 0.66 * S;
  const pedestalD = 0.44 * S;
  const deckW = consoleW;
  const deckH = 0.16 * S;
  const deckD = 0.56 * S;
  const deckTopY = footH + plinthH + pedestalH + deckH;
  const wellW = 0.24 * S;
  const wellH = 0.056 * S;
  const wellD = 0.22 * S;
  const wellZ = 0.05 * S;
  const lidHingeY = deckTopY + wellH - 0.012 * S;
  const lidHingeZ = wellZ - wellD * 0.5;
  const coverW = wellW - 0.024 * S;
  const coverH = 0.058 * S;
  const coverD = wellD - 0.018 * S;
  const coverArch = 0.038 * S;
  const rButton = 0.064 * S;
  const hoodW = consoleW * 0.90;
  const hoodH = 0.34 * S;
  const hoodD = 0.20 * S;
  const hoodZ = lidHingeZ - 0.058 * S - hoodD * 0.5;
  const hoodTopY = deckTopY + hoodH;
  const leverY = footH + plinthH + pedestalH + deckH * 0.52;
  const leverZ = 0.03 * S;
  const beaconX = hoodW * 0.30;
  const beaconBaseY = hoodTopY - 0.008 * S;
  const beaconZ = hoodZ;
  const rBeacon = 0.058 * S;

  const L = strictLayout({
    S, consoleW, footH, plinthW, plinthH, plinthD,
    pedestalW, pedestalH, pedestalD,
    deckW, deckH, deckD, deckTopY,
    wellW, wellH, wellD, wellZ,
    lidHingeY, lidHingeZ, coverW, coverH, coverD, coverArch, rButton,
    hoodW, hoodH, hoodD, hoodZ, hoodTopY,
    leverY, leverZ, beaconX, beaconBaseY, beaconZ, rBeacon
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_terminal_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.24, hdrMetalness: 0.48,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_terminal_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.82, metalness: 0.04,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matHazard = makeMat('mat_terminal_hazard', 'secondary_trim', {
    color: pal.hazard, roughness: 0.50, metalness: 0.10, weathering: 'subtle'
  });
  const matMetal = makeMat('mat_terminal_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_terminal_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matButton = makeMat('mat_destruct_button', 'primary_surface', {
    color: pal.button, roughness: 0.18, metalness: 0.08,
    emissive: pal.button, emissiveIntensity: nightMode ? 0.78 : 0.16,
    dayEmissive: pal.button, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.button, nightEmissiveIntensity: 0.78
  });
  const matEmissive = makeMat('mat_terminal_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.34,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.34,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_blast_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matBeaconGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: glowHex, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_countdown_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FF453A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#3A1418';
    ctx2d.fillRect(22, 22, w - 44, 46);
    ctx2d.fillStyle = '#FF5A52';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SELF-DESTRUCT ARMED', w * 0.5, 46, w - 64);
    ctx2d.fillStyle = '#FFCC33';
    ctx2d.font = 'bold 74px monospace';
    ctx2d.fillText('00:30', w * 0.5, 134, w - 64);
    ctx2d.fillStyle = '#1E2A36';
    ctx2d.fillRect(36, 192, w - 72, 28);
    ctx2d.fillStyle = '#FF453A';
    ctx2d.fillRect(42, 198, (w - 84) * 0.72, 16);
  }, {
    width: 512, height: 256, roughness: 0.22, metalness: 0.08, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.85 : 0.28,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.28,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
  });

  const matHazardDecal = makeCanvasDecal('mat_hazard_stripe_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8B32E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2228';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 24, 0);
      ctx2d.lineTo(x - 16, h);
      ctx2d.lineTo(x - 40, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(w * 0.16, h * 0.22, w * 0.68, h * 0.56);
    ctx2d.strokeStyle = '#E8B32E';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(w * 0.16, h * 0.22, w * 0.68, h * 0.56);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION: OVERRIDE', w * 0.5, h * 0.52, w * 0.62);
  }, { width: 512, height: 128, roughness: 0.46, metalness: 0.06, transparent: false });

  const matBackPlateDecal = makeCanvasDecal('mat_rear_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8B32E';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UNIT MK-IV // HV-480V', w * 0.5, h * 0.36, w - 36);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('FAILSAFE INTERLOCK ACTIVE', w * 0.5, h * 0.70, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.24, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_terminal_body) matByName.mat_terminal_body.color.set(p.body);
    if (matByName.mat_terminal_trim) matByName.mat_terminal_trim.color.set(p.trim);
    if (matByName.mat_terminal_hazard) matByName.mat_terminal_hazard.color.set(p.hazard);
    if (matByName.mat_terminal_metal) matByName.mat_terminal_metal.color.set(p.metal);
    if (matByName.mat_terminal_brass) matByName.mat_terminal_brass.color.set(p.brass);
    if (matByName.mat_destruct_button) {
      matByName.mat_destruct_button.color.set(p.button);
      setDayEmissive(matByName.mat_destruct_button, p.button, 0.16);
      setNightEmissive(matByName.mat_destruct_button, p.button, 0.78);
    }
    if (matByName.mat_terminal_glow) {
      matByName.mat_terminal_glow.color.set(gHex);
      setDayEmissive(matByName.mat_terminal_glow, gHex, 0.34);
      setNightEmissive(matByName.mat_terminal_glow, gHex, 1.55);
    }
    if (matByName.mat_beacon_glass) {
      matByName.mat_beacon_glass.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_glass, gHex, 0.12);
      setNightEmissive(matByName.mat_beacon_glass, gHex, 0.55);
    }
    if (matByName.mat_countdown_screen) {
      setDayEmissive(matByName.mat_countdown_screen, '#FFFFFF', 0.28);
      setNightEmissive(matByName.mat_countdown_screen, '#FFFFFF', 0.85);
    }
  });

  // 1. Primary Base Plinth & Leveling Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, 2, smooth, 0.94));
  const plinthMesh = markNamedPart(makeMesh('terminal_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeRoundedBox(0.11 * S, L.footH + 0.012 * S, 0.11 * S, 0.012 * S, 2, smooth);
  const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.018 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.075 * S), (L.footH + 0.012 * S) * 0.5, sz * (L.plinthD * 0.5 - 0.075 * S));
      animGroup.add(foot);

      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.plinthW * 0.5 - 0.052 * S), L.footH + L.plinthH + 0.004 * S, sz * (L.plinthD * 0.5 - 0.052 * S));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  boltGeo.dispose();

  // 2. Pedestal Column + Side Louvers + Rear Service Hatch & Conduits
  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW, L.pedestalH + 0.02 * S, L.pedestalD, 0.022 * S, 2, smooth, 0.96));
  const pedMesh = markNamedPart(makeMesh('terminal_pedestal', pedGeo, matBody));
  pedMesh.position.set(0, L.footH + L.plinthH + L.pedestalH * 0.5, -0.01 * S);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const frontSkirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW * 0.88, 0.14 * S, 0.036 * S, 0.008 * S, 2, smooth));
  const frontSkirt = markNamedPart(makeMesh('pedestal_hazard_skirt', frontSkirtGeo, matHazard));
  frontSkirt.position.set(0, L.footH + L.plinthH + L.pedestalH * 0.72, L.pedestalD * 0.5 - 0.01 * S + 0.012 * S);
  animGroup.add(frontSkirt);
  frontSkirtGeo.dispose();

  mountSurfaceDecal('terminal_hazard_decal', frontSkirt, matHazardDecal, [L.pedestalW * 0.82, 0.115 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const sideVentGeoL = makeRecessedPanel(0.036 * S, 0.24 * S, 0.22 * S, 0.022 * S, 0.020 * S, 0.006 * S, { upAxis: '+x' });
  const sideVentL = makeMesh('pedestal_vent_l', sideVentGeoL, matTrim);
  sideVentL.position.set(L.pedestalW * 0.5 + 0.004 * S, L.footH + L.plinthH + L.pedestalH * 0.48, -0.01 * S);
  animGroup.add(sideVentL);
  sideVentGeoL.dispose();

  const sideVentGeoR = makeRecessedPanel(0.036 * S, 0.24 * S, 0.22 * S, 0.022 * S, 0.020 * S, 0.006 * S, { upAxis: '-x' });
  const sideVentR = makeMesh('pedestal_vent_r', sideVentGeoR, matTrim);
  sideVentR.position.set(-L.pedestalW * 0.5 - 0.004 * S, L.footH + L.plinthH + L.pedestalH * 0.48, -0.01 * S);
  animGroup.add(sideVentR);
  sideVentGeoR.dispose();

  const rearHatchGeo = makeRecessedPanel(L.pedestalW * 0.74, L.pedestalH * 0.56, 0.038 * S, 0.026 * S, 0.018 * S, 0.007 * S, { upAxis: '-z' });
  const rearHatch = markNamedPart(makeMesh('rear_service_hatch', rearHatchGeo, matTrim));
  rearHatch.position.set(0, L.footH + L.plinthH + L.pedestalH * 0.44, -L.pedestalD * 0.5 - 0.012 * S);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  mountSurfaceDecal('rear_spec_decal', rearHatch, matBackPlateDecal, [L.pedestalW * 0.48, 0.11 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.04 * S], parent: animGroup
  });

  // 3. Upper Console Control Deck + Bumper Rails + Twin Rear Power Cables
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.020 * S, 2, smooth));
  const deckMesh = markNamedPart(makeMesh('console_deck', deckGeo, matBody));
  deckMesh.position.set(0, L.deckTopY - L.deckH * 0.5, 0.02 * S);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.deckH * 0.86, L.deckD * 0.94, 0.012 * S, 2, smooth));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const bumper = makeMesh(`deck_bumper_${sideTag}`, bumperGeo, matHazard);
    bumper.position.set(sx * (L.deckW * 0.5 + 0.008 * S), L.deckTopY - L.deckH * 0.5, 0.02 * S);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  const frontLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW * 0.94, 0.042 * S, 0.048 * S, 0.010 * S, 2, smooth));
  const frontLip = makeMesh('deck_front_wrist_rest', frontLipGeo, matTrim);
  frontLip.position.set(0, L.deckTopY - 0.028 * S, 0.02 * S + L.deckD * 0.5 + 0.010 * S);
  animGroup.add(frontLip);
  frontLipGeo.dispose();

  const junctionGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW * 0.54, 0.11 * S, 0.08 * S, 0.012 * S, 2, smooth));
  const junctionBox = makeMesh('rear_power_junction', junctionGeo, matMetal);
  junctionBox.position.set(0, L.footH + L.plinthH + 0.065 * S, -L.pedestalD * 0.5 - 0.036 * S);
  animGroup.add(junctionBox);
  junctionGeo.dispose();

  for (const [cIdx, cx] of [[1, -0.10 * S], [2, 0.10 * S]]) {
    const cablePts = [
      [cx, L.deckTopY - 0.04 * S, -L.deckD * 0.5 + 0.03 * S],
      [cx * 1.18, L.deckTopY - 0.22 * S, -L.pedestalD * 0.5 - 0.11 * S],
      [cx * 1.12, L.footH + L.plinthH + 0.24 * S, -L.pedestalD * 0.5 - 0.12 * S],
      [cx, L.footH + L.plinthH + 0.075 * S, -L.pedestalD * 0.5 - 0.042 * S]
    ];
    const cableGeo = makeTaperedTube(cablePts, 0.018 * S, 14, 8, { capEnds: true });
    const cable = makeMesh(`rear_power_cable_${cIdx}`, cableGeo, matTrim);
    animGroup.add(cable);
    cableGeo.dispose();
  }

  // 4. Recessed Big Red Self-Destruct Button Bay (True Hollow Cavity)
  const wellGeo = makeRecessedPanel(L.wellW, L.wellH, L.wellD, 0.026 * S, L.wellH * 0.72, 0.008 * S, { upAxis: '+y' });
  const wellMesh = markNamedPart(makeMesh('button_recess_well', wellGeo, matTrim));
  wellMesh.position.set(0, L.deckTopY + L.wellH * 0.5 - 0.012 * S, L.wellZ);
  animGroup.add(wellMesh);
  wellGeo.dispose();

  const collarGeo = new THREE.TorusGeometry(L.rButton * 1.06, 0.010 * S, 8, 20);
  const glowRing = markNamedPart(makeMesh('button_glow_ring', collarGeo, matEmissive, false));
  glowRing.rotation.x = Math.PI * 0.5;
  glowRing.position.set(0, L.deckTopY + 0.008 * S, L.wellZ);
  animGroup.add(glowRing);
  collarGeo.dispose();

  const btnGeo = makeLatheProfile([
    [0, 0],
    [L.rButton * 0.62, 0],
    [L.rButton * 0.62, 0.024 * S],
    [L.rButton, 0.032 * S],
    [L.rButton * 1.02, 0.050 * S],
    [L.rButton * 0.84, 0.072 * S],
    [L.rButton * 0.46, 0.084 * S],
    [0, 0.088 * S]
  ], 20);
  const btnMesh = markNamedPart(makeMesh('self_destruct_button', btnGeo, matButton));
  btnMesh.position.set(0, L.deckTopY + 0.002 * S, L.wellZ);
  animGroup.add(btnMesh);
  btnGeo.dispose();

  // 5. Hinged Transparent Safety Blast Shield (lid_pivot at upper-rear rim Z <= 0)
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.034 * S, 10);
  for (const [hTag, hx] of [['l', L.coverW * 0.32], ['r', -L.coverW * 0.32]]) {
    const knuckle = makeMesh(`lid_hinge_knuckle_${hTag}`, hingeKnuckleGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const coverGeo = makeVaultedChestBox(L.coverW, L.coverW * 0.96, L.coverH, L.coverD, L.coverD * 0.96, L.coverArch, {
    hollow: true, wallThickness: 0.016 * S
  });
  const coverMesh = markNamedPart(makeMesh('safety_blast_cover', coverGeo, matGlass, false));
  coverMesh.position.set(0, L.coverH * 0.5, L.coverD * 0.5 + 0.006 * S);
  lidOffset.add(coverMesh);
  coverGeo.dispose();

  const coverBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.022 * S, 0.022 * S, L.coverH + 0.008 * S, L.coverD + 0.012 * S, L.coverD + 0.012 * S, L.coverArch + 0.008 * S,
    { hollow: true, wallThickness: 0.014 * S }
  ));
  for (const [bTag, bx] of [['l', L.coverW * 0.45], ['r', -L.coverW * 0.45]]) {
    const band = makeMesh(`safety_cover_frame_${bTag}`, coverBandGeo, matHazard);
    band.position.set(bx, L.coverH * 0.5, L.coverD * 0.5 + 0.006 * S);
    lidOffset.add(band);
  }
  coverBandGeo.dispose();

  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.016 * S, 0.032 * S, 0.005 * S, 1, smooth));
  const liftTab = makeMesh('safety_cover_lift_tab', tabGeo, matHazard);
  liftTab.position.set(0, 0.014 * S, L.coverD + 0.018 * S);
  lidOffset.add(liftTab);
  tabGeo.dispose();

  // 6. Left-Side Keypad + Dual Arming Keylocks & Right-Side Status LED Bank
  const leftZoneX = L.deckW * 0.33;
  const keypadBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.024 * S, 0.16 * S, 0.006 * S, 1, smooth));
  const keypadBase = markNamedPart(makeMesh('console_keypad_base', keypadBaseGeo, matTrim));
  keypadBase.position.set(leftZoneX, L.deckTopY + 0.006 * S, 0.09 * S);
  animGroup.add(keypadBase);
  keypadBaseGeo.dispose();

  const keyCapGeo = makeRoundedBox(0.030 * S, 0.016 * S, 0.030 * S, 0.004 * S, 1, 2.8);
  for (let kr = 0; kr < 3; kr++) {
    for (let kc = 0; kc < 3; kc++) {
      const cap = makeMesh(`keypad_btn_${kr}_${kc}`, keyCapGeo, (kr === 2 && kc === 2) ? matHazard : matMetal);
      cap.position.set(leftZoneX + (kc - 1) * 0.039 * S, L.deckTopY + 0.020 * S, 0.09 * S + (kr - 1) * 0.039 * S);
      animGroup.add(cap);
    }
  }
  keyCapGeo.dispose();

  const keyBowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, 0], [0.018 * S, 0], [0.024 * S, 0.026 * S], [0, 0.042 * S], [-0.024 * S, 0.026 * S]],
    0.008 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const lockCylGeo = new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.022 * S, 12);
  for (const [kIdx, kx] of [[1, -L.deckW * 0.30], [2, -L.deckW * 0.40]]) {
    const cyl = makeMesh(`arming_keylock_${kIdx}`, lockCylGeo, matMetal);
    cyl.position.set(kx, L.deckTopY + 0.006 * S, 0.10 * S);
    animGroup.add(cyl);

    const key = makeMesh(`arming_key_${kIdx}`, keyBowGeo, matBrass);
    key.position.set(kx, L.deckTopY + 0.014 * S, 0.10 * S);
    key.rotation.y = kIdx === 1 ? 0.35 : -0.45;
    animGroup.add(key);
  }
  keyBowGeo.dispose();
  lockCylGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (let li = 0; li < 3; li++) {
    const led = makeMesh(`status_led_${li + 1}`, ledGeo, li === 0 ? matEmissive : matHazard, false);
    led.position.set(-L.deckW * 0.34 + (li - 1) * 0.042 * S, L.deckTopY + 0.008 * S, 0.21 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  // 7. Autonomous Right-Side Arming Override Lever (lever_pivot)
  const leverBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.13 * S, 0.13 * S, 0.010 * S, 2, smooth));
  const leverBox = makeMesh('lever_housing_box', leverBoxGeo, matTrim);
  leverBox.position.set(-L.deckW * 0.5 - 0.032 * S, L.leverY, L.leverZ);
  animGroup.add(leverBox);
  leverBoxGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.deckW * 0.5 - 0.056 * S, L.leverY, L.leverZ], {
    role: 'arming_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 48] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_arm_offset', { rot: [(0.5 - openAmount) * 1.45, 0, 0] });

  const leverHub = makeMesh('lever_pivot_hub', new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.036 * S, 12), matMetal);
  leverHub.rotation.z = Math.PI * 0.5;
  leverOffset.add(leverHub);

  const leverShaft = makeStrutBetween('lever_arm_shaft', [0, 0, 0], [-0.036 * S, 0.17 * S, 0], [0.012 * S, 0.011 * S], matMetal, {
    embed: 0.012 * S, parent: leverOffset
  });
  markNamedPart(leverShaft);

  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.036 * S, 0.036 * S, 0.012 * S, 2, smooth));
  const leverGrip = markNamedPart(makeMesh('lever_t_grip', gripGeo, matButton));
  leverGrip.position.set(-0.042 * S, 0.175 * S, 0);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  // 8. Upper Recessed Countdown Monitor Hood + Front Glass + Rear Vents
  const hoodGeo = makeRecessedPanel(L.hoodW, L.hoodH, L.hoodD, 0.038 * S, 0.044 * S, 0.012 * S, { upAxis: '+z' });
  const hoodMesh = markNamedPart(makeMesh('monitor_display_hood', hoodGeo, matBody));
  hoodMesh.position.set(0, L.deckTopY + L.hoodH * 0.5 - 0.010 * S, L.hoodZ);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  mountSurfaceDecal('countdown_screen_decal', hoodMesh, matScreenDecal, [L.hoodW - 0.088 * S, L.hoodH - 0.088 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.040 * S, surfaceOffset: 0.004 * S, parent: animGroup
  });

  const screenGlassGeo = makeRoundedBox(L.hoodW - 0.076 * S, L.hoodH - 0.076 * S, 0.008 * S, 0.002 * S, 1, 2.5);
  const screenGlass = makeMesh('monitor_front_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(0, L.deckTopY + L.hoodH * 0.5 - 0.010 * S, L.hoodZ + L.hoodD * 0.5 - 0.014 * S);
  animGroup.add(screenGlass);
  screenGlassGeo.dispose();

  const visorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW + 0.024 * S, 0.028 * S, 0.082 * S, 0.008 * S, 2, smooth));
  const sunVisor = makeMesh('monitor_glare_visor', visorGeo, matHazard);
  sunVisor.position.set(0, L.hoodTopY - 0.012 * S, L.hoodZ + L.hoodD * 0.5 + 0.018 * S);
  animGroup.add(sunVisor);
  visorGeo.dispose();

  // 9. Optional Asymmetric Emergency Siren Beacon + Rotating Core (structure knob)
  if (hasWarningBeacon) {
    const mastGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 1.18, 0],
      [L.rBeacon * 1.12, 0.032 * S],
      [L.rBeacon * 0.94, 0.046 * S],
      [0, 0.046 * S]
    ], 16);
    const beaconBase = markNamedPart(makeMesh('beacon_mount_collar', mastGeo, matTrim));
    beaconBase.position.set(L.beaconX, L.beaconBaseY, L.beaconZ);
    animGroup.add(beaconBase);
    mastGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.beaconX, L.beaconBaseY + 0.056 * S, L.beaconZ], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 36, spinAxis: 'y' }
    }));

    const reflectorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBeacon * 0.62, 0.068 * S, L.rBeacon * 0.42, 0.008 * S, 1, 2.5));
    const reflector = makeMesh('beacon_rotary_core', reflectorGeo, matEmissive, false);
    reflector.position.set(0, 0.024 * S, 0);
    corePivot.add(reflector);
    reflectorGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 0.94, 0],
      [L.rBeacon * 0.96, 0.068 * S],
      [L.rBeacon * 0.78, 0.114 * S],
      [L.rBeacon * 0.36, 0.134 * S],
      [0, 0.138 * S]
    ], 18);
    const domeMesh = markNamedPart(makeMesh('beacon_glass_dome', domeGeo, matBeaconGlass, false));
    domeMesh.position.set(L.beaconX, L.beaconBaseY + 0.038 * S, L.beaconZ);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(L.rBeacon * 1.06, 0.006 * S, 6, 18);
    const cageRing = makeMesh('beacon_guard_ring', cageRingGeo, matMetal);
    cageRing.rotation.x = Math.PI * 0.5;
    cageRing.position.set(L.beaconX, L.beaconBaseY + 0.112 * S, L.beaconZ);
    animGroup.add(cageRing);
    cageRingGeo.dispose();

    for (let ci = 0; ci < 3; ci++) {
      const ang = (ci * Math.PI * 2) / 3;
      const px = L.beaconX + Math.cos(ang) * L.rBeacon * 1.06;
      const pz = L.beaconZ + Math.sin(ang) * L.rBeacon * 1.06;
      makeStrutBetween(`beacon_guard_post_${ci + 1}`, [px, L.beaconBaseY + 0.026 * S, pz], [px, L.beaconBaseY + 0.114 * S, pz], 0.0055 * S, matMetal, {
        embed: 0.008 * S, parent: animGroup
      });
    }
  }

  // 10. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.deckTopY + 0.05 * S, L.wellZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [-L.hoodW * 0.16, L.hoodTopY, L.hoodZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [leftZoneX, L.deckTopY + 0.01 * S, -0.05 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_terminal_body',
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