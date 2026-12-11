// Asset: graduated_glass_beaker | Pack: science_edu | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'graduated_glass_beaker',
  name: 'Graduated Glass Beaker',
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
  affordances: ['web3d_showcase', 'science_prop', 'customizable_colorway', 'illuminated_state'],
  sceneTags: ['science', 'lab', 'chemistry', 'beaker', 'glassware', 'education', 'clinical'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above beaker rim for floating telemetry callouts or chemical formula tags',
    interior_socket: 'Centered at liquid surface for vapor, bubble, or reaction VFX emitters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_cyan',
      options: ['clinical_cyan', 'amber_reagent', 'emerald_bio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fillLevel: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.20,
      max: 0.85,
      step: 0.05
    },
    hasStirrerBase: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStirRod: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Cyan Stirrer Set',
      values: { colorway: 'clinical_cyan', accentColor: '', fillLevel: 0.62, hasStirrerBase: true, hasStirRod: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Standalone Beaker',
      values: { colorway: 'emerald_bio', accentColor: '', fillLevel: 0.35, hasStirrerBase: false, hasStirRod: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Full Amber Lab Station',
      values: { colorway: 'amber_reagent', accentColor: '', fillLevel: 0.80, hasStirrerBase: true, hasStirRod: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Fluorescent Night Assay',
      values: { colorway: 'clinical_cyan', accentColor: '#00E5FF', fillLevel: 0.70, hasStirrerBase: true, hasStirRod: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Benchtop Amber w/ Stir Rod',
      values: { colorway: 'amber_reagent', accentColor: '#FF9E2C', fillLevel: 0.50, hasStirrerBase: false, hasStirRod: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'erlenmeyer_conical_flask',
    'laboratory_microscope',
    'test_tube_rack_set',
    'digital_analytical_balance'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_cyan', 'amber_reagent', 'emerald_bio'], 'clinical_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fillLevel = clamp(options.fillLevel, 0.20, 0.85, 0.62);
  const hasStirrerBase = options.hasStirrerBase !== undefined ? Boolean(options.hasStirrerBase) : true;
  const hasStirRod = options.hasStirRod !== undefined ? Boolean(options.hasStirRod) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, fillLevel, hasStirrerBase, hasStirRod, nightMode, scale: S
  });

  const PALETTES = {
    clinical_cyan: { enamel: '#EEF3F7', steel: '#B8C4D0', rubber: '#333B46', glass: '#AEE4FA', liquid: '#1FC8E8', led: '#00E5FF', band: '#2F6FD6' },
    amber_reagent: { enamel: '#F4F0E8', steel: '#C2C8CE', rubber: '#3A3532', glass: '#B8E2F4', liquid: '#E88B28', led: '#FF9E2C', band: '#C96A2B' },
    emerald_bio:   { enamel: '#ECF4F1', steel: '#B6C4C0', rubber: '#2E3A36', glass: '#A8E6DC', liquid: '#2EC47A', led: '#3FB950', band: '#2E7D5B' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_cyan;
  const ledHex = resolveHex(accentColor, pal.led);
  const liquidHex = resolveHex(accentColor, pal.liquid);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const footH = 0.024 * S;
  const plinthW = 0.70 * S;
  const plinthH = 0.175 * S;
  const plinthD = 0.62 * S;
  const plateH = 0.026 * S;
  const rPlate = 0.275 * S;
  const beakerBaseY = hasStirrerBase ? (footH + plinthH + plateH - 0.008 * S) : 0.0;
  const coasterH = 0.030 * S;
  const rCoaster = 0.244 * S;
  const beakerH = 0.78 * S;
  const rBeaker = 0.224 * S;
  const wallThick = 0.014 * S;
  const rInner = rBeaker - wallThick;
  const rLiquid = rInner - 0.007 * S;
  const glassFloorY = beakerBaseY + coasterH + 0.032 * S;
  const liquidH = (beakerH - 0.15 * S) * fillLevel;
  const rimY = beakerBaseY + coasterH + beakerH;

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, plateH, rPlate,
    beakerBaseY, coasterH, rCoaster, beakerH, rBeaker, wallThick,
    rInner, rLiquid, glassFloorY, liquidH, rimY
  });

  const matEnamel = makeMat('mat_beaker_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.42, metalness: 0.06, hdrClearcoat: 0.45
  });
  const matSteel = makeMat('mat_beaker_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_beaker_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matBand = makeMat('mat_beaker_band', 'cloth_accent', {
    color: pal.band, roughness: 0.68, metalness: 0.04, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_beaker_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide,
    transparentLayer: 'outer', hdrClearcoat: 0.90
  });
  const matLiquid = makeMat('mat_beaker_liquid', 'emissive_core', {
    color: liquidHex, roughness: 0.12, metalness: 0.08,
    emissive: liquidHex, emissiveIntensity: nightMode ? 0.82 : 0.12,
    dayEmissive: liquidHex, dayEmissiveIntensity: 0.12,
    nightEmissive: liquidHex, nightEmissiveIntensity: 0.82,
    nightUseAccent: true
  });
  const matBubble = makeMat('mat_beaker_bubble', 'primary_surface', {
    color: '#F2FCFF', roughness: 0.10, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 0.65 : 0.08,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.08,
    nightEmissive: ledHex, nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_beaker_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matPtfe = makeMat('mat_beaker_ptfe', 'primary_surface', {
    color: '#F8FAFC', roughness: 0.32, metalness: 0.02
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_cyan;
    const gLed = rHex(applied.accentColor, p.led);
    const gLiq = rHex(applied.accentColor, p.liquid);
    if (matByName.mat_beaker_enamel) matByName.mat_beaker_enamel.color.set(p.enamel);
    if (matByName.mat_beaker_steel) matByName.mat_beaker_steel.color.set(p.steel);
    if (matByName.mat_beaker_rubber) matByName.mat_beaker_rubber.color.set(p.rubber);
    if (matByName.mat_beaker_band) matByName.mat_beaker_band.color.set(p.band);
    if (matByName.mat_beaker_glass) matByName.mat_beaker_glass.color.set(p.glass);
    if (matByName.mat_beaker_liquid) {
      matByName.mat_beaker_liquid.color.set(gLiq);
      setDayEmissive(matByName.mat_beaker_liquid, gLiq, 0.12);
      setNightEmissive(matByName.mat_beaker_liquid, gLiq, 0.82);
    }
    if (matByName.mat_beaker_bubble) {
      setDayEmissive(matByName.mat_beaker_bubble, gLed, 0.08);
      setNightEmissive(matByName.mat_beaker_bubble, gLed, 0.65);
    }
    if (matByName.mat_beaker_led) {
      matByName.mat_beaker_led.color.set(gLed);
      setDayEmissive(matByName.mat_beaker_led, gLed, 0.28);
      setNightEmissive(matByName.mat_beaker_led, gLed, 1.45);
    }
    if (matByName.mat_beaker_lcd_decal) {
      setDayEmissive(matByName.mat_beaker_lcd_decal, gLed, 0.22);
      setNightEmissive(matByName.mat_beaker_lcd_decal, gLed, 1.15);
    }
  });

  if (hasStirrerBase) {
    const housingGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, roleProfile.smoothness);
    const stirrerHousing = markNamedPart(makeMesh('stirrer_housing', housingGeo, matEnamel));
    stirrerHousing.position.set(0, L.footH + L.plinthH * 0.5 - 0.004 * S, 0);
    animGroup.add(stirrerHousing);
    housingGeo.dispose();

    const footGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.048 * S, 0.006 * S],
      [0.042 * S, L.footH], [0, L.footH]
    ], 14);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`stirrer_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        foot.position.set(sx * (L.plinthW * 0.37), 0, sz * (L.plinthD * 0.36));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const plateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rPlate, 0], [L.rPlate, L.plateH * 0.72],
      [L.rPlate - 0.010 * S, L.plateH], [0, L.plateH]
    ], 28));
    const hotPlate = markNamedPart(makeMesh('stirrer_hot_plate', plateGeo, matSteel));
    hotPlate.position.set(0, L.footH + L.plinthH - 0.008 * S, 0);
    animGroup.add(hotPlate);
    plateGeo.dispose();

    const ledRingGeo = new THREE.TorusGeometry(L.rPlate + 0.008 * S, 0.009 * S, 8, 32);
    const ledRing = markNamedPart(makeMesh('stirrer_status_ring', ledRingGeo, matLed, false));
    ledRing.rotation.x = Math.PI * 0.5;
    ledRing.position.set(0, L.footH + L.plinthH - 0.002 * S, 0);
    animGroup.add(ledRing);
    ledRingGeo.dispose();

    const consoleGeo = makeRoundedBox(0.32 * S, 0.105 * S, 0.042 * S, 0.012 * S, 2, roleProfile.smoothness);
    const consoleBezel = markNamedPart(makeMesh('stirrer_console_bezel', consoleGeo, matRubber));
    mountOnBounds(consoleBezel, stirrerHousing, '+z', 0.012 * S, [0, -0.006 * S, 0], animGroup);
    consoleGeo.dispose();

    const matLcd = makeCanvasDecal('mat_beaker_lcd_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0B131E';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = ledHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = ledHex;
      ctx2d.font = 'bold 44px monospace';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('650 RPM', 28, 72, w * 0.50);
      ctx2d.fillStyle = '#E8F4FA';
      ctx2d.font = 'bold 34px monospace';
      ctx2d.fillText('37.5 C  pH 7.0', 28, 128, w - 56);
      ctx2d.fillStyle = '#3FB950';
      ctx2d.fillRect(w - 92, 34, 58, 22);
    }, {
      width: 512, height: 168, roughness: 0.14, metalness: 0.05, transparent: false,
      dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
      nightEmissive: ledHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('stirrer_lcd_screen', consoleBezel, matLcd, [0.265 * S, 0.078 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.036 * S, 0.022 * S],
      [0.030 * S, 0.032 * S], [0, 0.032 * S]
    ], 16));
    const tickGeo = makeRoundedBox(0.008 * S, 0.006 * S, 0.020 * S, 0.002 * S, 1, 2.2);
    for (const [tag, kx] of [['temp', -0.24 * S], ['rpm', 0.24 * S]]) {
      const knob = markNamedPart(makeMesh(`stirrer_knob_${tag}`, knobGeo, matSteel));
      knob.rotation.x = Math.PI * 0.5;
      knob.position.set(kx, L.footH + L.plinthH * 0.5 - 0.006 * S, L.plinthD * 0.5 - 0.004 * S);
      animGroup.add(knob);
      const tick = makeMesh(`stirrer_knob_tick_${tag}`, tickGeo, matLed, false);
      tick.position.set(kx, L.footH + L.plinthH * 0.5 + 0.012 * S, L.plinthD * 0.5 + 0.024 * S);
      animGroup.add(tick);
    }
    knobGeo.dispose(); tickGeo.dispose();

    const rearBayGeo = makeRecessedPanel(0.36 * S, 0.088 * S, 0.036 * S, 0.020 * S, 0.022 * S, 0.006 * S);
    const rearBay = markNamedPart(makeMesh('stirrer_rear_port_bay', rearBayGeo, matRubber));
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, L.footH + L.plinthH * 0.5 - 0.004 * S, -L.plinthD * 0.5 + 0.010 * S);
    animGroup.add(rearBay);
    rearBayGeo.dispose();

    const ventBarGeo = makeRoundedBox(0.16 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.2);
    for (let vi = 0; vi < 3; vi++) {
      const bar = makeMesh(`stirrer_rear_vent_${vi + 1}`, ventBarGeo, matSteel);
      bar.position.set(0.06 * S, L.footH + L.plinthH * 0.5 - 0.022 * S + vi * 0.018 * S, -L.plinthD * 0.5 - 0.002 * S);
      animGroup.add(bar);
    }
    ventBarGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.028 * S, 0], [0.028 * S, 0.036 * S], [0.022 * S, 0.042 * S], [0, 0.042 * S]
    ], 14));
    const retortBoss = makeMesh('stirrer_retort_boss', bossGeo, matSteel);
    retortBoss.rotation.z = Math.PI * 0.5;
    retortBoss.position.set(-L.plinthW * 0.5 + 0.010 * S, L.footH + L.plinthH * 0.56, -0.10 * S);
    animGroup.add(retortBoss);
    bossGeo.dispose();
  }

  const coasterGeo = makeLatheProfile([
    [0, 0], [L.rCoaster, 0], [L.rCoaster + 0.006 * S, L.coasterH * 0.45],
    [L.rCoaster, L.coasterH], [L.rBeaker - 0.012 * S, L.coasterH],
    [L.rBeaker - 0.012 * S, L.coasterH * 0.45], [0, L.coasterH * 0.45]
  ], 28);
  const coasterMesh = markNamedPart(makeMesh('beaker_silicone_coaster', coasterGeo, matRubber));
  coasterMesh.position.set(0, L.beakerBaseY + (hasStirrerBase ? 0 : 0.010 * S), 0);
  animGroup.add(coasterMesh);
  coasterGeo.dispose();

  const padGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.034 * S, 0.014 * S], [0, 0.014 * S]
  ], 10);
  for (let pi = 0; pi < 4; pi++) {
    const ang = (pi * Math.PI * 0.5) + Math.PI * 0.25;
    const pad = makeMesh(`beaker_coaster_pad_${pi + 1}`, padGeo, matBand);
    pad.position.set(
      Math.cos(ang) * (L.rCoaster * 0.72),
      L.beakerBaseY,
      Math.sin(ang) * (L.rCoaster * 0.72)
    );
    animGroup.add(pad);
  }
  padGeo.dispose();

  const basePuckGeo = makeLatheProfile([
    [0, 0], [L.rBeaker - 0.018 * S, 0], [L.rBeaker - 0.008 * S, 0.024 * S],
    [L.rBeaker - 0.014 * S, 0.034 * S], [0, 0.034 * S]
  ], 24);
  const basePuck = makeMesh('beaker_glass_base_puck', basePuckGeo, matGlass, false);
  basePuck.position.set(0, L.beakerBaseY + L.coasterH - 0.006 * S, 0);
  animGroup.add(basePuck);
  basePuckGeo.dispose();

  const rTopOuter = L.rBeaker * 1.025;
  const rLipOuter = L.rBeaker * 1.105;
  const rTopInner = rTopOuter - L.wallThick;
  const glassGeo = makeLatheProfile([
    [0, 0],
    [L.rBeaker - 0.022 * S, 0],
    [L.rBeaker - 0.004 * S, 0.014 * S],
    [L.rBeaker, 0.040 * S],
    [rTopOuter, L.beakerH - 0.048 * S],
    [rLipOuter, L.beakerH - 0.014 * S],
    [rLipOuter - 0.008 * S, L.beakerH],
    [rTopInner + 0.014 * S, L.beakerH],
    [rTopInner, L.beakerH - 0.024 * S],
    [L.rInner, 0.044 * S],
    [L.rInner - 0.014 * S, 0.034 * S],
    [0, 0.034 * S]
  ], 32);
  const beakerGlass = markNamedPart(makeMesh('beaker_glass_shell', glassGeo, matGlass, false));
  beakerGlass.position.set(0, L.beakerBaseY + L.coasterH - 0.004 * S, 0);
  animGroup.add(beakerGlass);
  glassGeo.dispose();

  const spoutPts = [
    [rTopOuter - 0.018 * S, L.rimY - 0.024 * S, 0],
    [rLipOuter + 0.012 * S, L.rimY - 0.012 * S, 0],
    [rLipOuter + 0.044 * S, L.rimY + 0.004 * S, 0]
  ];
  const spoutGeo = makeTaperedTube(spoutPts, [0.026 * S, 0.022 * S, 0.011 * S], 10, 10, {
    profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0]
  });
  const spoutMesh = markNamedPart(makeMesh('beaker_pour_spout', spoutGeo, matGlass, false));
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const gripBandY = L.beakerBaseY + L.coasterH + 0.065 * S;
  const gripBandH = 0.088 * S;
  const gripBandGeo = makeLatheProfile([
    [L.rBeaker + 0.002 * S, 0],
    [L.rBeaker + 0.014 * S, 0.008 * S],
    [L.rBeaker + 0.016 * S, gripBandH - 0.008 * S],
    [L.rBeaker + 0.003 * S, gripBandH],
    [L.rBeaker + 0.001 * S, gripBandH],
    [L.rBeaker + 0.001 * S, 0]
  ], 28);
  const gripBand = markNamedPart(makeMesh('beaker_heat_grip_band', gripBandGeo, matBand));
  gripBand.position.set(0, gripBandY, 0);
  animGroup.add(gripBand);
  gripBandGeo.dispose();

  const ribGeo = makeRoundedBox(0.016 * S, gripBandH * 0.72, 0.028 * S, 0.005 * S, 2, 2.4);
  for (let ri = 0; ri < 4; ri++) {
    const ang = (ri * Math.PI * 0.5) + Math.PI * 0.25;
    const rib = makeMesh(`beaker_grip_rib_${ri + 1}`, ribGeo, matRubber);
    rib.position.set(
      Math.cos(ang) * (L.rBeaker + 0.016 * S),
      gripBandY + gripBandH * 0.5,
      Math.sin(ang) * (L.rBeaker + 0.016 * S)
    );
    rib.rotation.y = -ang;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const liquidGeo = makeLatheProfile([
    [0, 0],
    [L.rLiquid - 0.014 * S, 0],
    [L.rLiquid, 0.016 * S],
    [L.rLiquid * 1.01, L.liquidH + 0.014 * S],
    [L.rLiquid * 0.86, L.liquidH + 0.003 * S],
    [L.rLiquid * 0.50, L.liquidH],
    [0, L.liquidH]
  ], 28);
  const liquidMesh = markNamedPart(makeMesh('beaker_reagent_liquid', liquidGeo, matLiquid));
  liquidMesh.position.set(0, L.glassFloorY, 0);
  animGroup.add(liquidMesh);
  liquidGeo.dispose();

  const meniscusGeo = new THREE.TorusGeometry(L.rLiquid * 0.96, 0.008 * S, 8, 28);
  const meniscusMesh = makeMesh('beaker_meniscus_ring', meniscusGeo, matBubble, false);
  meniscusMesh.rotation.x = Math.PI * 0.5;
  meniscusMesh.position.set(0, L.glassFloorY + L.liquidH + 0.010 * S, 0);
  animGroup.add(meniscusMesh);
  meniscusGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.glassFloorY + L.liquidH * 0.5, 0], {
    role: 'energy_core', order: 'XYZ', axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.75 }
  }));
  const bubbleSpecs = [
    [0.068, -0.32, 0.042, 0.018],
    [-0.075, -0.14, 0.055, 0.015],
    [0.032, 0.06, -0.078, 0.020],
    [-0.048, 0.18, -0.046, 0.014],
    [0.082, 0.24, -0.020, 0.013],
    [-0.018, -0.02, 0.082, 0.016]
  ];
  for (let bi = 0; bi < bubbleSpecs.length; bi++) {
    const [bx, byFrac, bz, rBub] = bubbleSpecs[bi];
    const bGeo = new THREE.SphereGeometry(rBub * S, 10, 8);
    const bubble = makeMesh(`beaker_bubble_${bi + 1}`, bGeo, matBubble, false);
    bubble.position.set(bx * S, byFrac * L.liquidH * 0.72, bz * S);
    corePivot.add(bubble);
    bGeo.dispose();
  }

  if (hasStirRod) {
    const stirBarPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.glassFloorY + 0.018 * S, 0], {
      role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
      idleMotion: { spinRpm: 48, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const barGeo = makeLatheProfile([
      [0, -0.072 * S], [0.014 * S, -0.066 * S], [0.016 * S, -0.050 * S],
      [0.016 * S, 0.050 * S], [0.014 * S, 0.066 * S], [0, 0.072 * S]
    ], 14);
    const stirBar = markNamedPart(makeMesh('beaker_magnetic_stir_bar', barGeo, matPtfe));
    stirBar.rotation.z = Math.PI * 0.5;
    stirBarPivot.add(stirBar);
    barGeo.dispose();

    const rodPts = [
      [0.045 * S, L.glassFloorY + 0.028 * S, -0.020 * S],
      [-0.085 * S, L.glassFloorY + L.beakerH * 0.48, -0.032 * S],
      [-0.220 * S, L.rimY - 0.010 * S, -0.042 * S],
      [-0.298 * S, L.rimY + 0.210 * S, -0.048 * S]
    ];
    const rodGeo = makeTaperedTube(rodPts, [0.012 * S, 0.012 * S, 0.012 * S, 0.012 * S], 14, 10, {
      profile: 'round', capEnds: true
    });
    const stirRod = markNamedPart(makeMesh('beaker_stir_rod', rodGeo, matSteel));
    animGroup.add(stirRod);
    rodGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0], [0.020 * S, 0.038 * S], [0.014 * S, 0.056 * S], [0, 0.058 * S]
    ], 12);
    const rodTip = makeMesh('beaker_stir_rod_tip', capGeo, matBand);
    rodTip.position.set(-0.292 * S, L.rimY + 0.194 * S, -0.048 * S);
    rodTip.rotation.z = 0.34;
    animGroup.add(rodTip);
    capGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.034 * S, 0.042 * S, 0.008 * S, 2, 2.4));
    const rimClip = markNamedPart(makeMesh('beaker_rod_rim_clip', clipGeo, matSteel));
    rimClip.position.set(-rTopOuter - 0.004 * S, L.rimY - 0.010 * S, -0.042 * S);
    animGroup.add(rimClip);
    clipGeo.dispose();
  }

  const matScaleDecal = makeCanvasDecal('mat_beaker_scale_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 6;
    const xLine = Math.round(w * 0.42);
    ctx2d.beginPath();
    ctx2d.moveTo(xLine, 44);
    ctx2d.lineTo(xLine, h - 44);
    ctx2d.stroke();
    const labels = ['1000', '800', '600', '400', '200'];
    for (let i = 0; i < 9; i++) {
      const y = 64 + i * ((h - 128) / 8);
      const isMajor = i % 2 === 0;
      ctx2d.lineWidth = isMajor ? 7 : 4;
      ctx2d.beginPath();
      ctx2d.moveTo(xLine - (isMajor ? 58 : 34), y);
      ctx2d.lineTo(xLine + 16, y);
      ctx2d.stroke();
      if (isMajor) {
        const lbl = labels[i / 2];
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText(lbl, xLine + 28, y + 14, w - xLine - 44);
      }
    }
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('1000 mL', w * 0.50, 38, w - 40);
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('BORO 3.3', w * 0.50, h - 14, w - 40);
  }, { width: 384, height: 512, roughness: 0.28, metalness: 0.05 });

  mountSurfaceDecal('beaker_graduation_scale', beakerGlass, matScaleDecal, [0.23 * S, 0.44 * S], {
    face: '+z',
    offsetUV: [0, 0.075 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBackStamp = makeCanvasDecal('mat_beaker_back_stamp', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LAB 3.3', w * 0.5, 112, w - 64);
    ctx2d.font = 'bold 32px monospace';
    ctx2d.fillText('ISO 3819', w * 0.5, 168, w - 64);
    ctx2d.fillText('±5% 20°C', w * 0.5, 218, w - 64);
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.05 });

  mountSurfaceDecal('beaker_rear_spec_stamp', beakerGlass, matBackStamp, [0.16 * S, 0.16 * S], {
    face: '-z',
    offsetUV: [0, 0.08 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  addSocket('label_anchor', animGroup, [0, L.rimY + 0.16 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.glassFloorY + L.liquidH, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_beaker_main',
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