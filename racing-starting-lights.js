// Asset: racing_starting_lights | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Blueprint: Overhead motorsport starting-lights gantry with twin lattice pylons, modular recessed signal pods, race-control timing header, and trackside telemetry box.
// Target: interactive_prop / static_diorama | 4-view polish (front_34, back_34, top_down, night)

export const meta = {
  id: 'racing_starting_lights',
  name: 'Racing Starting Lights',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.6,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'drive_under_arch', 'day_night_emissive', 'customizable_colorway'],
  sceneTags: ['racing', 'motorsport', 'starting_lights', 'gantry', 'signal', 'trackside', 'lamp'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of overhead gantry header for roof beacons, flags, or sponsor toppers',
    slot_1: 'Right pylon trackside mount for marshal flags, speakers, or hazard beacons',
    slot_2: 'Left pylon trackside mount for pit-lane cameras or timing sensors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'apex_f1',
      options: ['apex_f1', 'night_gt', 'vintage_lemans']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gantrySpan: {
      type: 'number',
      group: 'proportion',
      default: 4.2,
      min: 3.4,
      max: 5.2,
      step: 0.2
    },
    lightPodCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 5,
      step: 1
    },
    hasTimingBoard: {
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
      min: 0.7,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Apex F1 5-Pod Gantry',
      values: { colorway: 'apex_f1', accentColor: '', gantrySpan: 4.2, lightPodCount: 5, hasTimingBoard: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 3-Pod Club Gantry',
      values: { colorway: 'vintage_lemans', accentColor: '', gantrySpan: 3.4, lightPodCount: 3, hasTimingBoard: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Prix Wide Gantry',
      values: { colorway: 'apex_f1', accentColor: '#FF2A3C', gantrySpan: 5.2, lightPodCount: 5, hasTimingBoard: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night GT Illuminated Grid',
      values: { colorway: 'night_gt', accentColor: '#00E5FF', gantrySpan: 4.4, lightPodCount: 5, hasTimingBoard: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Vintage 4-Pod Open Truss',
      values: { colorway: 'vintage_lemans', accentColor: '#FF9E2C', gantrySpan: 4.0, lightPodCount: 4, hasTimingBoard: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'pit_lane_timing_board',
    'motorsport_tire_barrier',
    'checkered_flag_marshal_stand',
    'trackside_floodlight_tower'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['apex_f1', 'night_gt', 'vintage_lemans'], 'apex_f1');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gantrySpan = clamp(options.gantrySpan, 3.4, 5.2, 4.2);
  const lightPodCount = clampInt(options.lightPodCount, 3, 5, 5);
  const hasTimingBoard = options.hasTimingBoard !== undefined ? Boolean(options.hasTimingBoard) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, gantrySpan, lightPodCount, hasTimingBoard, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    apex_f1: {
      plinth: '#6B727D', frame: '#2B3038', steel: '#B8C4D0', trim: '#D62839',
      signalMain: '#FF2A3C', signalAlt: '#22E58B', strobe: '#FF9E2C', boardBg: '#191D24'
    },
    night_gt: {
      plinth: '#3E4550', frame: '#1F2530', steel: '#9BA8B8', trim: '#2F6FD6',
      signalMain: '#FF2E54', signalAlt: '#00E5FF', strobe: '#00E5FF', boardBg: '#121824'
    },
    vintage_lemans: {
      plinth: '#8A8376', frame: '#244736', steel: '#D4A24C', trim: '#C93B4B',
      signalMain: '#FF5A2B', signalAlt: '#3FB950', strobe: '#FFB020', boardBg: '#1C2620'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.apex_f1;
  const mainLedHex = resolveHex(accentColor, pal.signalMain);
  const altLedHex = pal.signalAlt;
  const strobeHex = resolveHex(accentColor, pal.strobe);

  const S = scaleVal;
  const span = gantrySpan * S;
  const halfSpan = span * 0.5;
  const plinthW = 0.54 * S;
  const plinthH = 0.34 * S;
  const plinthD = 0.78 * S;
  const plateH = 0.045 * S;
  const towerBotY = plinthH + plateH;
  const beamBotY = 2.72 * S;
  const beamH = 0.44 * S;
  const beamTopY = beamBotY + beamH;
  const beamD = 0.42 * S;
  const pylonD = 0.46 * S;
  const chordThick = 0.068 * S;
  const podW = 0.34 * S;
  const podH = 0.58 * S;
  const podD = 0.22 * S;
  const podCenterY = beamBotY - 0.10 * S - podH * 0.5;
  const boardW = Math.min(span * 0.78, 3.30 * S);
  const boardH = 0.52 * S;
  const boardD = 0.18 * S;
  const boardCenterY = beamTopY + 0.14 * S + boardH * 0.5;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const L = strictLayout({
    S, span, halfSpan, plinthW, plinthH, plinthD, plateH, towerBotY,
    beamBotY, beamH, beamTopY, beamD, pylonD, chordThick,
    podW, podH, podD, podCenterY, boardW, boardH, boardD, boardCenterY,
    lightPodCount, hasTimingBoard, smooth
  });

  const matConcrete = makeMat('mat_gantry_concrete', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matFrame = makeMat('mat_gantry_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.46, metalness: 0.22, hdrMetalness: 0.48, microTexture: true, microKind: 'panel_lines'
  });
  const matSteel = makeMat('mat_gantry_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTrim = makeMat('mat_gantry_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.36, metalness: 0.12
  });
  const matDarkHousing = makeMat('mat_pod_housing', 'secondary_trim', {
    color: '#1C2026', roughness: 0.52, metalness: 0.14, microTexture: true, microKind: 'carbon_weave'
  });
  const matLedMain = makeMat('mat_led_main', 'emissive_core', {
    color: mainLedHex, roughness: 0.12, metalness: 0.10,
    emissive: mainLedHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: mainLedHex, dayEmissiveIntensity: 0.42,
    nightEmissive: mainLedHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLedAlt = makeMat('mat_led_alt', 'emissive_core', {
    color: altLedHex, roughness: 0.14, metalness: 0.10,
    emissive: altLedHex, emissiveIntensity: nightMode ? 0.95 : 0.18,
    dayEmissive: altLedHex, dayEmissiveIntensity: 0.18,
    nightEmissive: altLedHex, nightEmissiveIntensity: 0.95
  });
  const matStrobe = makeMat('mat_strobe_core', 'emissive_core', {
    color: strobeHex, roughness: 0.12, metalness: 0.12,
    emissive: strobeHex, emissiveIntensity: nightMode ? 1.40 : 0.26,
    dayEmissive: strobeHex, dayEmissiveIntensity: 0.26,
    nightEmissive: strobeHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_lens_glass', 'glass_clear', {
    color: '#C8E8FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.apex_f1;
    const mHex = rHex(applied.accentColor, p.signalMain);
    const sHex = rHex(applied.accentColor, p.strobe);
    if (matByName.mat_gantry_concrete) matByName.mat_gantry_concrete.color.set(p.plinth);
    if (matByName.mat_gantry_frame) matByName.mat_gantry_frame.color.set(p.frame);
    if (matByName.mat_gantry_steel) matByName.mat_gantry_steel.color.set(p.steel);
    if (matByName.mat_gantry_trim) matByName.mat_gantry_trim.color.set(p.trim);
    if (matByName.mat_led_main) {
      matByName.mat_led_main.color.set(mHex);
      setDayEmissive(matByName.mat_led_main, mHex, 0.42);
      setNightEmissive(matByName.mat_led_main, mHex, 1.55);
    }
    if (matByName.mat_led_alt) {
      matByName.mat_led_alt.color.set(p.signalAlt);
      setDayEmissive(matByName.mat_led_alt, p.signalAlt, 0.18);
      setNightEmissive(matByName.mat_led_alt, p.signalAlt, 0.95);
    }
    if (matByName.mat_strobe_core) {
      matByName.mat_strobe_core.color.set(sHex);
      setDayEmissive(matByName.mat_strobe_core, sHex, 0.26);
      setNightEmissive(matByName.mat_strobe_core, sHex, 1.40);
    }
  });

  const leftTowerGroup = makeGroup('gantry_tower_l');
  const rightTowerGroup = makeGroup('gantry_tower_r');
  const overheadGroup = makeGroup('gantry_overhead_bridge');
  animGroup.add(leftTowerGroup, rightTowerGroup, overheadGroup);

  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, { segments: 2, smoothness: L.smooth, taper: 0.88 });
  const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.86, L.plateH, L.plinthD * 0.86, 0.009 * S, 1, 2.8));
  const rBolt = 0.018 * S;
  const boltGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(rBolt, rBolt, 0.028 * S, 6)));
  const pylonColH = L.beamTopY - L.towerBotY + 0.04 * S;
  const pylonColGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chordThick, pylonColH, L.chordThick, 0.011 * S, 1, 2.6));
  const capBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.10 * S, L.pylonD + 0.10 * S, 0.016 * S, 2, L.smooth));
  const trimStripeGeo = makeRoundedBox(L.plinthW * 0.92, 0.048 * S, L.plinthD * 0.92, 0.010 * S, 1, 2.6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const host = sgn > 0 ? leftTowerGroup : rightTowerGroup;
    const px = sgn * L.halfSpan;

    const plinth = markNamedPart(makeMesh(`gantry_plinth_${tag}`, plinthGeo, matConcrete));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    host.add(plinth);

    const stripe = makeMesh(`gantry_plinth_stripe_${tag}`, trimStripeGeo, matTrim);
    stripe.position.set(px, L.plinthH * 0.54, 0);
    host.add(stripe);

    const basePlate = markNamedPart(makeMesh(`gantry_baseplate_${tag}`, basePlateGeo, matSteel));
    basePlate.position.set(px, L.plinthH + L.plateH * 0.5 - 0.004 * S, 0);
    host.add(basePlate);

    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`gantry_anchor_bolt_${tag}_${bx > 0 ? 'o' : 'i'}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
        bolt.position.set(px + bx * (L.plinthW * 0.34), L.plinthH + L.plateH + 0.008 * S, bz * (L.plinthD * 0.34));
        host.add(bolt);
      }
    }

    const zFront = L.pylonD * 0.5;
    const zRear = -L.pylonD * 0.5;
    const colCenterY = L.towerBotY + pylonColH * 0.5 - 0.015 * S;
    for (const [czTag, cz] of [['f', zFront], ['b', zRear]]) {
      const col = markNamedPart(makeMesh(`gantry_pylon_${tag}_${czTag}`, pylonColGeo, matFrame));
      col.position.set(px, colCenterY, cz);
      host.add(col);
    }

    const bays = 4;
    const bayH = (L.beamBotY - L.towerBotY) / bays;
    for (let i = 0; i < bays; i++) {
      const y0 = L.towerBotY + i * bayH;
      const y1 = y0 + bayH;
      const rBrace = 0.018 * S;
      makeStrutBetween(`pylon_tie_${tag}_${i + 1}`, [px, y1, zFront], [px, y1, zRear], rBrace * 1.05, matSteel, {
        embed: 0.016 * S, radialSeg: 6, parent: host
      });
      makeStrutBetween(`pylon_diag_a_${tag}_${i + 1}`, [px, y0, zFront], [px, y1, zRear], rBrace, matSteel, {
        embed: 0.018 * S, radialSeg: 6, parent: host
      });
      makeStrutBetween(`pylon_diag_b_${tag}_${i + 1}`, [px, y0, zRear], [px, y1, zFront], rBrace, matSteel, {
        embed: 0.018 * S, radialSeg: 6, parent: host
      });
    }

    const cap = markNamedPart(makeMesh(`gantry_pylon_cap_${tag}`, capBlockGeo, matTrim));
    cap.position.set(px, L.beamTopY + 0.045 * S, 0);
    host.add(cap);

    makeStrutBetween(
      `gantry_haunch_${tag}_f`,
      [px, L.beamBotY - 0.44 * S, L.beamD * 0.42],
      [px - sgn * 0.48 * S, L.beamBotY, L.beamD * 0.42],
      0.024 * S, matSteel, { embed: 0.022 * S, radialSeg: 7, parent: overheadGroup }
    );
    makeStrutBetween(
      `gantry_haunch_${tag}_b`,
      [px, L.beamBotY - 0.44 * S, -L.beamD * 0.42],
      [px - sgn * 0.48 * S, L.beamBotY, -L.beamD * 0.42],
      0.024 * S, matSteel, { embed: 0.022 * S, radialSeg: 7, parent: overheadGroup }
    );
  }
  plinthGeo.dispose(); basePlateGeo.dispose(); boltGeo.dispose(); pylonColGeo.dispose(); capBlockGeo.dispose(); trimStripeGeo.dispose();

  const beamChordLen = L.span + 0.14 * S;
  const beamChordGeo = bakeConvexEdgeHighlight(makeRoundedBox(beamChordLen, L.chordThick, L.chordThick, 0.010 * S, 1, 2.6));
  const beamFrontZ = L.beamD * 0.5;
  const beamRearZ = -L.beamD * 0.5;
  for (const [yTag, cy] of [['bot', L.beamBotY], ['top', L.beamTopY]]) {
    for (const [zTag, cz] of [['f', beamFrontZ], ['b', beamRearZ]]) {
      const chord = markNamedPart(makeMesh(`gantry_beam_chord_${yTag}_${zTag}`, beamChordGeo, matFrame));
      chord.position.set(0, cy, cz);
      overheadGroup.add(chord);
    }
  }
  beamChordGeo.dispose();

  const trussSegs = 6;
  const segW = L.span / trussSegs;
  const rWeb = 0.017 * S;
  for (let i = 0; i < trussSegs; i++) {
    const x0 = -L.halfSpan + i * segW;
    const x1 = x0 + segW;
    const xm = (x0 + x1) * 0.5;
    for (const [zTag, cz] of [['f', beamFrontZ], ['b', beamRearZ]]) {
      makeStrutBetween(`truss_w1_${zTag}_${i + 1}`, [x0, L.beamBotY, cz], [xm, L.beamTopY, cz], rWeb, matSteel, {
        embed: 0.018 * S, radialSeg: 6, parent: overheadGroup
      });
      makeStrutBetween(`truss_w2_${zTag}_${i + 1}`, [xm, L.beamTopY, cz], [x1, L.beamBotY, cz], rWeb, matSteel, {
        embed: 0.018 * S, radialSeg: 6, parent: overheadGroup
      });
    }
    if (i > 0) {
      makeStrutBetween(`truss_cross_top_${i}`, [x0, L.beamTopY, beamFrontZ], [x0, L.beamTopY, beamRearZ], rWeb, matSteel, {
        embed: 0.016 * S, radialSeg: 6, parent: overheadGroup
      });
      makeStrutBetween(`truss_cross_bot_${i}`, [x0, L.beamBotY, beamFrontZ], [x0, L.beamBotY, beamRearZ], rWeb, matSteel, {
        embed: 0.016 * S, radialSeg: 6, parent: overheadGroup
      });
    }
  }

  const rearCatwalkGeo = makeRoundedBox(L.span - 0.36 * S, 0.032 * S, 0.24 * S, 0.008 * S, 1, 2.6);
  const rearCatwalk = markNamedPart(makeMesh('gantry_service_catwalk', rearCatwalkGeo, matSteel));
  rearCatwalk.position.set(0, L.beamBotY - 0.01 * S, beamRearZ - 0.11 * S);
  overheadGroup.add(rearCatwalk);
  rearCatwalkGeo.dispose();

  const handrailBarGeo = makeRoundedBox(L.span - 0.42 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.6);
  const handrailBar = makeMesh('gantry_catwalk_handrail', handrailBarGeo, matTrim);
  handrailBar.position.set(0, L.beamBotY + 0.36 * S, beamRearZ - 0.21 * S);
  overheadGroup.add(handrailBar);
  handrailBarGeo.dispose();
  for (const hx of [-L.halfSpan * 0.72, 0, L.halfSpan * 0.72]) {
    makeStrutBetween(`catwalk_post_${hx.toFixed(2)}`, [hx, L.beamBotY - 0.01 * S, beamRearZ - 0.21 * S], [hx, L.beamBotY + 0.36 * S, beamRearZ - 0.21 * S], 0.012 * S, matSteel, {
      embed: 0.014 * S, radialSeg: 6, parent: overheadGroup
    });
  }

  const podHousingGeo = makeRecessedPanel(L.podW, L.podH, L.podD, 0.032 * S, 0.048 * S, 0.014 * S, { face: '+z' });
  const rLens = 0.082 * S;
  const rBezel = 0.102 * S;
  const segCircle = lodSeg(14, 10);
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [rBezel, 0], [rBezel, 0.028 * S], [rLens * 0.96, 0.036 * S], [0, 0.036 * S]
  ], segCircle));
  const lensDomeGeo = makeLatheProfile([
    [0, 0], [rLens, 0], [rLens * 0.94, 0.018 * S], [rLens * 0.68, 0.034 * S], [rLens * 0.32, 0.042 * S], [0, 0.044 * S]
  ], segCircle);
  const glassCapGeo = makeLatheProfile([
    [0, 0], [rLens * 1.02, 0], [rLens * 0.95, 0.022 * S], [rLens * 0.66, 0.040 * S], [0, 0.050 * S]
  ], segCircle);

  const hoodPts = [];
  const hoodSegs = 8;
  const rHoodOuter = rBezel * 1.08;
  const rHoodInner = rBezel * 0.90;
  for (let i = 0; i <= hoodSegs; i++) {
    const ang = -Math.PI * 0.12 + (Math.PI * 1.24) * (i / hoodSegs);
    hoodPts.push([Math.cos(ang) * rHoodOuter, Math.sin(ang) * rHoodOuter]);
  }
  for (let i = hoodSegs; i >= 0; i--) {
    const ang = -Math.PI * 0.12 + (Math.PI * 1.24) * (i / hoodSegs);
    hoodPts.push([Math.cos(ang) * rHoodInner, Math.sin(ang) * rHoodInner]);
  }
  const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, 0.11 * S, 0.005 * S, {
    axis: 'z', bevelSegments: 1, creaseDeg: 40
  }));
  const heatsinkGeo = makeRoundedBox(L.podW * 0.72, L.podH * 0.56, 0.028 * S, 0.006 * S, 1, 2.8);
  const podStripeGeo = makeRoundedBox(L.podW + 0.014 * S, 0.034 * S, L.podD * 0.76, 0.006 * S, 1, 2.8);

  const podSpanW = Math.min(L.span - 0.96 * S, Math.max(1.4 * S, (L.lightPodCount - 1) * 0.58 * S));
  const podFaceZ = L.podD * 0.5 - 0.048 * S;

  for (let i = 0; i < L.lightPodCount; i++) {
    const t = L.lightPodCount === 1 ? 0.5 : i / (L.lightPodCount - 1);
    const px = -podSpanW * 0.5 + t * podSpanW;
    const podGroup = makeGroup(`starting_pod_${i + 1}`);
    podGroup.position.set(px, L.podCenterY, 0.04 * S);
    overheadGroup.add(podGroup);

    const housing = markNamedPart(makeMesh(`light_pod_housing_${i + 1}`, podHousingGeo, matDarkHousing));
    podGroup.add(housing);

    const topAccent = makeMesh(`light_pod_stripe_${i + 1}`, podStripeGeo, matTrim);
    topAccent.position.set(0, L.podH * 0.42, 0);
    podGroup.add(topAccent);

    const heatsink = makeMesh(`light_pod_heatsink_${i + 1}`, heatsinkGeo, matSteel);
    heatsink.position.set(0, 0, -L.podD * 0.5 - 0.008 * S);
    podGroup.add(heatsink);

    for (const hx of [-L.podW * 0.28, L.podW * 0.28]) {
      makeStrutBetween(
        `pod_hanger_${i + 1}_${hx > 0 ? 'l' : 'r'}`,
        [px + hx, L.podCenterY + L.podH * 0.46, 0.04 * S],
        [px + hx, L.beamBotY, 0.04 * S],
        0.015 * S, matSteel, { embed: 0.018 * S, radialSeg: 6, parent: overheadGroup }
      );
    }

    const conduitGeo = makeTaperedTube([
      [px, L.podCenterY + L.podH * 0.14, 0.04 * S - L.podD * 0.5],
      [px, L.podCenterY + L.podH * 0.28, 0.04 * S - L.podD * 0.5 - 0.07 * S],
      [px, L.beamBotY - 0.02 * S, beamRearZ * 0.55]
    ], 0.012 * S, 8, 6);
    const conduit = makeMesh(`pod_conduit_${i + 1}`, conduitGeo, matFrame);
    overheadGroup.add(conduit);
    conduitGeo.dispose();

    const lampRows = [
      { key: 'upper', ly: L.podH * 0.21, mat: matLedMain },
      { key: 'lower', ly: -L.podH * 0.21, mat: matLedAlt }
    ];
    for (const row of lampRows) {
      const bezel = makeMesh(`pod_bezel_${i + 1}_${row.key}`, bezelGeo, matSteel);
      bezel.rotation.x = Math.PI * 0.5;
      bezel.position.set(0, row.ly, podFaceZ - 0.004 * S);
      podGroup.add(bezel);

      const led = markNamedPart(makeMesh(`pod_led_${i + 1}_${row.key}`, lensDomeGeo, row.mat, false));
      led.rotation.x = Math.PI * 0.5;
      led.position.set(0, row.ly, podFaceZ + 0.018 * S);
      podGroup.add(led);

      const glass = makeMesh(`pod_glass_${i + 1}_${row.key}`, glassCapGeo, matGlass, false);
      glass.rotation.x = Math.PI * 0.5;
      glass.position.set(0, row.ly, podFaceZ + 0.024 * S);
      podGroup.add(glass);

      const hood = makeMesh(`pod_visor_${i + 1}_${row.key}`, hoodGeo, matDarkHousing);
      hood.position.set(0, row.ly + 0.004 * S, podFaceZ + 0.056 * S);
      podGroup.add(hood);
    }
  }
  podHousingGeo.dispose(); bezelGeo.dispose(); lensDomeGeo.dispose(); glassCapGeo.dispose(); hoodGeo.dispose(); heatsinkGeo.dispose(); podStripeGeo.dispose();

  if (L.hasTimingBoard) {
    const boardFrameGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, 0.042 * S, 0.036 * S, 0.016 * S, { face: '+z' });
    const boardFrame = markNamedPart(makeMesh('gantry_timing_board', boardFrameGeo, matFrame));
    boardFrame.position.set(0, L.boardCenterY, 0.02 * S);
    overheadGroup.add(boardFrame);
    boardFrameGeo.dispose();

    const boardPlateGeo = makeRoundedBox(L.boardW - 0.095 * S, L.boardH - 0.095 * S, 0.022 * S, 0.004 * S, 1, 2.8);
    const boardPlate = makeMesh('gantry_timing_screen_plate', boardPlateGeo, matDarkHousing);
    boardPlate.position.set(0, L.boardCenterY, 0.02 * S + L.boardD * 0.5 - 0.024 * S);
    overheadGroup.add(boardPlate);
    boardPlateGeo.dispose();

    const matBoardDecal = makeCanvasDecal('mat_timing_board_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.boardBg;
      ctx2d.fillRect(0, 0, w, h);

      const sq = 16;
      for (const sideX of [0, w - sq * 3]) {
        for (let r = 0; r < Math.ceil(h / sq); r++) {
          for (let c = 0; c < 3; c++) {
            ctx2d.fillStyle = (r + c) % 2 === 0 ? '#F4F6FA' : '#181C22';
            ctx2d.fillRect(sideX + c * sq, r * sq, sq, sq);
          }
        }
      }

      ctx2d.strokeStyle = pal.trim;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(sq * 3 + 6, 8, w - sq * 6 - 12, h - 16);

      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('START / FINISH', w * 0.5, h * 0.36, w - sq * 6 - 36);

      ctx2d.fillStyle = mainLedHex;
      ctx2d.font = 'bold 32px monospace';
      ctx2d.fillText('GRID READY  00:00.000', w * 0.5, h * 0.72, w - sq * 6 - 36);
    }, {
      width: 512, height: 128, transparent: false, roughness: 0.24, metalness: 0.08,
      emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.55 : 0.14,
      dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.14,
      nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.55
    });
    mountSurfaceDecal('gantry_timing_decal', boardPlate, matBoardDecal, [L.boardW - 0.115 * S, L.boardH - 0.115 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: overheadGroup
    });

    for (const sx of [-L.boardW * 0.36, 0, L.boardW * 0.36]) {
      makeStrutBetween(`board_mount_${sx.toFixed(2)}`, [sx, L.beamTopY, 0.02 * S], [sx, L.boardCenterY - L.boardH * 0.44, 0.02 * S], 0.022 * S, matSteel, {
        embed: 0.02 * S, radialSeg: 7, parent: overheadGroup
      });
      const rib = makeMesh(`board_rear_rib_${sx.toFixed(2)}`, makeRoundedBox(0.045 * S, L.boardH * 0.82, 0.045 * S, 0.008 * S, 1, 2.6), matSteel);
      rib.position.set(sx, L.boardCenterY, 0.02 * S - L.boardD * 0.5 - 0.018 * S);
      overheadGroup.add(rib);
    }

    const rStrobe = 0.046 * S;
    const strobeBaseGeo = makeLatheProfile([
      [0, 0], [rStrobe * 1.15, 0], [rStrobe * 1.05, 0.036 * S], [rStrobe * 0.9, 0.042 * S], [0, 0.042 * S]
    ], 10);
    const strobeCapGeo = makeLatheProfile([
      [0, 0], [rStrobe * 0.9, 0], [rStrobe * 0.85, 0.055 * S], [rStrobe * 0.52, 0.088 * S], [0, 0.096 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
      const bx = sgn * (L.boardW * 0.44);
      const by = L.boardCenterY + L.boardH * 0.5 - 0.004 * S;
      const sb = makeMesh(`roof_strobe_base_${sgn > 0 ? 'l' : 'r'}`, strobeBaseGeo, matSteel);
      sb.position.set(bx, by, 0.02 * S);
      overheadGroup.add(sb);
      const sc = markNamedPart(makeMesh(`roof_strobe_beacon_${sgn > 0 ? 'l' : 'r'}`, strobeCapGeo, matStrobe, false));
      sc.position.set(bx, by + 0.038 * S, 0.02 * S);
      overheadGroup.add(sc);
    }
    strobeBaseGeo.dispose(); strobeCapGeo.dispose();
  }

  const ctrlBoxGeo = makeRecessedPanel(0.24 * S, 0.42 * S, 0.18 * S, 0.024 * S, 0.018 * S, 0.012 * S, { face: '+z' });
  const ctrlBox = markNamedPart(makeMesh('trackside_control_box', ctrlBoxGeo, matSteel));
  ctrlBox.position.set(-L.halfSpan - 0.14 * S, L.towerBotY + 0.72 * S, 0);
  rightTowerGroup.add(ctrlBox);
  ctrlBoxGeo.dispose();

  const statusLedGeo = makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0));
  const statusLed = makeMesh('control_box_status_led', statusLedGeo, matLedAlt, false);
  statusLed.position.set(-L.halfSpan - 0.14 * S, L.towerBotY + 0.82 * S, 0.086 * S);
  rightTowerGroup.add(statusLed);
  statusLedGeo.dispose();

  const ctrlConduitGeo = makeTaperedTube([
    [-L.halfSpan - 0.14 * S, L.towerBotY + 0.92 * S, 0],
    [-L.halfSpan - 0.06 * S, L.towerBotY + 1.05 * S, 0],
    [-L.halfSpan - 0.02 * S, L.beamBotY - 0.06 * S, 0]
  ], 0.016 * S, 10, 6);
  const ctrlConduit = makeMesh('control_box_conduit', ctrlConduitGeo, matFrame);
  rightTowerGroup.add(ctrlConduit);
  ctrlConduitGeo.dispose();

  const camPostX = L.halfSpan;
  const camBaseY = L.beamTopY + 0.09 * S;
  makeStrutBetween('telemetry_cam_mast', [camPostX, camBaseY - 0.02 * S, 0.04 * S], [camPostX, camBaseY + 0.36 * S, 0.04 * S], 0.018 * S, matSteel, {
    embed: 0.016 * S, radialSeg: 7, parent: leftTowerGroup
  });
  const camBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.11 * S, 0.22 * S, 0.016 * S, 2, L.smooth));
  const camBody = markNamedPart(makeMesh('finish_line_camera', camBodyGeo, matDarkHousing));
  camBody.position.set(camPostX, camBaseY + 0.38 * S, 0.07 * S);
  camBody.rotation.x = 0.22;
  leftTowerGroup.add(camBody);
  camBodyGeo.dispose();

  const camLensGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.042 * S, 0.055 * S], [0.034 * S, 0.062 * S], [0, 0.062 * S]
  ], 10);
  const camLens = makeMesh('finish_line_camera_lens', camLensGeo, matSteel);
  camLens.rotation.x = Math.PI * 0.5 + 0.22;
  camLens.position.set(camPostX, camBaseY + 0.36 * S, 0.17 * S);
  leftTowerGroup.add(camLens);
  camLensGeo.dispose();

  const topSocketY = L.hasTimingBoard ? (L.boardCenterY + L.boardH * 0.5) : (L.beamTopY + L.chordThick * 0.5);
  addSocket('top_stack', overheadGroup, [0, topSocketY, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', rightTowerGroup, [-L.halfSpan - 0.14 * S, L.towerBotY + 0.94 * S, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', leftTowerGroup, [L.halfSpan + 0.12 * S, L.beamBotY - 0.52 * S, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(leftTowerGroup, { name: 'col_gantry_tower_l', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(rightTowerGroup, { name: 'col_gantry_tower_r', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(overheadGroup, { name: 'col_gantry_overhead', type: 'box', parentNode: animGroup, layer: 'prop' });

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