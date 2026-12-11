// Asset: camp_lantern_led | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: static_diorama | 1:1 Stylized Outdoor LED Lantern

export const meta = {
  id: 'camp_lantern_led',
  name: 'LED Camp Lantern',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.22,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'carryable_prop', 'customizable_colorway'],
  sceneTags: ['camping', 'lantern', 'led', 'outdoor', 'lighting', 'prop', 'campground'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    hang_hook: 'Top apex of the articulated bail handle for hanging from tent hooks or branches',
    light_emitter: 'Center of the LED emitter core for attaching warm halo or insect VFX',
    top_stack: 'Crown center of the lantern hood for mounting small camp charms or beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forest_ranger',
      options: ['forest_ranger', 'alpine_amber', 'midnight_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lanternHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.46,
      step: 0.02
    },
    cageStyle: {
      type: 'select',
      group: 'structure',
      default: 'ribbed_cage',
      options: ['ribbed_cage', 'open_globe', 'heavy_guard']
    },
    hasSolarCap: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ranger Ribbed Lantern',
      values: {
        colorway: 'forest_ranger',
        accentColor: '',
        lanternHeight: 0.36,
        cageStyle: 'ribbed_cage',
        hasSolarCap: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Open-Globe Mini',
      values: {
        colorway: 'alpine_amber',
        accentColor: '',
        lanternHeight: 0.28,
        cageStyle: 'open_globe',
        hasSolarCap: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Expedition Heavy Guard',
      values: {
        colorway: 'forest_ranger',
        accentColor: '',
        lanternHeight: 0.46,
        cageStyle: 'heavy_guard',
        hasSolarCap: true,
        nightMode: false,
        scale: 1.30
      }
    },
    night_or_state: {
      label: 'Night Camp Glow',
      values: {
        colorway: 'midnight_cobalt',
        accentColor: '#FF9E2C',
        lanternHeight: 0.38,
        cageStyle: 'ribbed_cage',
        hasSolarCap: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Armored Trail Beacon',
      values: {
        colorway: 'alpine_amber',
        accentColor: '#00E5FF',
        lanternHeight: 0.32,
        cageStyle: 'heavy_guard',
        hasSolarCap: false,
        nightMode: false,
        scale: 1.10
      }
    }
  },
  relatedAssets: [
    'camping_folding_chair',
    'portable_camp_stove',
    'insulated_camp_thermos',
    'canvas_dome_tent'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forest_ranger', 'alpine_amber', 'midnight_cobalt'], 'forest_ranger');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lanternHeight = clamp(options.lanternHeight, 0.28, 0.46, 0.36);
  const cageStyle = pick(options.cageStyle, ['ribbed_cage', 'open_globe', 'heavy_guard'], 'ribbed_cage');
  const hasSolarCap = options.hasSolarCap !== undefined ? Boolean(options.hasSolarCap) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, lanternHeight, cageStyle, hasSolarCap, nightMode, scale: scaleVal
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
    forest_ranger:   { body: '#3B7A57', rubber: '#2E343B', brass: '#D4A24C', iron: '#3A414A', grip: '#6E4726', led: '#FFB84D', status: '#4CD964' },
    alpine_amber:    { body: '#D96B27', rubber: '#2B2F36', brass: '#E2B45A', iron: '#3C434C', grip: '#5A3A22', led: '#FFE08A', status: '#FF9E2C' },
    midnight_cobalt: { body: '#2C5AA0', rubber: '#262B33', brass: '#B8C4D0', iron: '#343B45', grip: '#3A3F47', led: '#FF9E2C', status: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.forest_ranger;
  const ledHex = resolveHex(accentColor, pal.led);
  const statusHex = resolveHex(accentColor, pal.status);

  const S = scaleVal;
  const totalH = lanternHeight * S;
  const rBase = 0.098 * S;
  const rubberH = totalH * 0.078;
  const tankH = totalH * 0.265;
  const tankTopY = rubberH + tankH;
  const rTankBot = 0.092 * S;
  const rTankTop = 0.085 * S;
  const lowerCollarH = totalH * 0.052;
  const globeBotY = tankTopY + lowerCollarH;
  const rCollar = 0.089 * S;
  const globeH = totalH * 0.415;
  const globeTopY = globeBotY + globeH;
  const rGlobe = 0.074 * S;
  const rGlobeBelly = 0.081 * S;
  const upperCollarH = totalH * 0.052;
  const hoodBotY = globeTopY + upperCollarH;
  const hoodH = totalH * 0.138;
  const hoodTopY = hoodBotY + hoodH;
  const rHoodBot = 0.094 * S;
  const rHoodTop = 0.058 * S;
  const coreCenterY = globeBotY + globeH * 0.50;
  const rCore = 0.022 * S;
  const bailPivotY = hoodBotY + hoodH * 0.38;
  const rBailAnchor = rHoodBot * 0.90;
  const bailArchH = 0.128 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, totalH, rBase, rubberH, tankH, tankTopY, rTankBot, rTankTop,
    lowerCollarH, globeBotY, rCollar, globeH, globeTopY, rGlobe, rGlobeBelly,
    upperCollarH, hoodBotY, hoodH, hoodTopY, rHoodBot, rHoodTop,
    coreCenterY, rCore, bailPivotY, rBailAnchor, bailArchH, smooth
  });

  const matBody = makeMat('mat_lantern_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.42,
    metalness: 0.06,
    hdrClearcoat: 0.28,
    hdrClearcoatRoughness: 0.26,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matRubber = makeMat('mat_lantern_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.45
  });
  const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_lantern_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matReflector = makeMat('mat_lantern_reflector', 'metal_hardware', {
    color: '#DDE5EE',
    roughness: 0.16,
    metalness: 0.58,
    hdrMetalness: 0.94
  });
  const matGrip = makeMat('mat_lantern_grip', 'cloth_accent', {
    color: pal.grip,
    roughness: 0.78,
    metalness: 0.03,
    microTexture: true,
    microKind: 'knurled_grip',
    normalScale: 0.55
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF2FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.24,
    depthWrite: false,
    side: THREE.FrontSide,
    transparentLayer: 'outer'
  });
  const matLed = makeMat('mat_lantern_led', 'emissive_core', {
    color: '#FFF6E5',
    roughness: 0.18,
    metalness: 0.04,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.85 : 0.32,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matStatus = makeMat('mat_lantern_status', 'emissive_core', {
    color: statusHex,
    roughness: 0.16,
    metalness: 0.05,
    emissive: statusHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: statusHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: statusHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forest_ranger;
    const lHex = rHex(applied.accentColor, p.led);
    const sHex = rHex(applied.accentColor, p.status);
    if (matByName.mat_lantern_body) matByName.mat_lantern_body.color.set(p.body);
    if (matByName.mat_lantern_rubber) matByName.mat_lantern_rubber.color.set(p.rubber);
    if (matByName.mat_lantern_brass) matByName.mat_lantern_brass.color.set(p.brass);
    if (matByName.mat_lantern_iron) matByName.mat_lantern_iron.color.set(p.iron);
    if (matByName.mat_lantern_grip) matByName.mat_lantern_grip.color.set(p.grip);
    if (matByName.mat_lantern_led) {
      setDayEmissive(matByName.mat_lantern_led, lHex, 0.32);
      setNightEmissive(matByName.mat_lantern_led, lHex, 1.85);
    }
    if (matByName.mat_lantern_status) {
      matByName.mat_lantern_status.color.set(sHex);
      setDayEmissive(matByName.mat_lantern_status, sHex, 0.22);
      setNightEmissive(matByName.mat_lantern_status, sHex, 1.45);
    }
  });

  const radialSeg = lodSeg(24, 16);

  // 1. Rubber Base Shock-Bumper & Grip Pads
  const rubberBaseGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.90, 0],
    [L.rBase, L.rubberH * 0.22],
    [L.rBase * 1.02, L.rubberH * 0.65],
    [L.rBase * 0.96, L.rubberH],
    [0, L.rubberH]
  ], radialSeg);
  const rubberBase = markNamedPart(makeMesh('lantern_rubber_base', rubberBaseGeo, matRubber));
  animGroup.add(rubberBase);
  rubberBaseGeo.dispose();

  const padGeo = makeRoundedBox(0.036 * S, L.rubberH * 0.85, 0.022 * S, 0.006 * S, 1, L.smooth);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const pad = makeMesh(`lantern_grip_pad_${i + 1}`, padGeo, matIron);
    pad.position.set(Math.sin(ang) * (L.rBase * 0.94), L.rubberH * 0.52, Math.cos(ang) * (L.rBase * 0.94));
    pad.rotation.y = ang;
    animGroup.add(pad);
  }
  padGeo.dispose();

  // 2. Lower Battery Tank Housing
  const tankGeo = makeLatheProfile([
    [0, L.rubberH - 0.005 * S],
    [L.rTankBot * 0.96, L.rubberH - 0.005 * S],
    [L.rTankBot, L.rubberH + L.tankH * 0.16],
    [L.rTankBot * 0.99, L.rubberH + L.tankH * 0.62],
    [L.rTankTop * 1.01, L.rubberH + L.tankH * 0.86],
    [L.rTankTop * 0.94, L.tankTopY],
    [0, L.tankTopY]
  ], radialSeg);
  const tankMesh = markNamedPart(makeMesh('lantern_base_body', tankGeo, matBody));
  animGroup.add(tankMesh);
  tankGeo.dispose();

  // 3. Lower & Upper Metallic Collar Rings + Rim Rivets
  const lowerCollarGeo = makeLatheProfile([
    [0, L.tankTopY - 0.006 * S],
    [L.rCollar * 0.96, L.tankTopY - 0.006 * S],
    [L.rCollar * 1.03, L.tankTopY + L.lowerCollarH * 0.35],
    [L.rCollar * 1.01, L.tankTopY + L.lowerCollarH * 0.80],
    [L.rGlobe * 0.98, L.globeBotY],
    [0, L.globeBotY]
  ], radialSeg);
  const lowerCollar = markNamedPart(makeMesh('lantern_lower_collar', lowerCollarGeo, matBrass));
  animGroup.add(lowerCollar);
  lowerCollarGeo.dispose();

  const upperCollarGeo = makeLatheProfile([
    [0, L.globeTopY - 0.006 * S],
    [L.rGlobe * 0.98, L.globeTopY - 0.006 * S],
    [L.rCollar * 1.02, L.globeTopY + L.upperCollarH * 0.32],
    [L.rCollar * 1.04, L.globeTopY + L.upperCollarH * 0.78],
    [L.rHoodBot * 0.96, L.hoodBotY],
    [0, L.hoodBotY]
  ], radialSeg);
  const upperCollar = markNamedPart(makeMesh('lantern_upper_collar', upperCollarGeo, matBrass));
  animGroup.add(upperCollar);
  upperCollarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI * 2) / 6 + Math.PI / 6;
    const rx = Math.sin(ang) * (L.rCollar * 1.01);
    const rz = Math.cos(ang) * (L.rCollar * 1.01);
    const rLow = makeMesh(`lantern_lower_rivet_${i + 1}`, rivetGeo, matIron);
    rLow.position.set(rx, L.tankTopY + L.lowerCollarH * 0.50, rz);
    animGroup.add(rLow);
    const rHigh = makeMesh(`lantern_upper_rivet_${i + 1}`, rivetGeo, matIron);
    rHigh.position.set(rx, L.globeTopY + L.upperCollarH * 0.52, rz);
    animGroup.add(rHigh);
  }
  rivetGeo.dispose();

  // 4. Inner LED Emitter Core (under core_pivot) & Reflectors
  const botRefGeo = makeLatheProfile([
    [0, L.globeBotY - 0.003 * S],
    [L.rGlobe * 0.84, L.globeBotY - 0.003 * S],
    [L.rGlobe * 0.78, L.globeBotY + 0.012 * S],
    [L.rCore * 1.35, L.globeBotY + 0.022 * S],
    [0, L.globeBotY + 0.022 * S]
  ], lodSeg(18, 12));
  const botReflector = makeMesh('lantern_bot_reflector', botRefGeo, matReflector);
  animGroup.add(botReflector);
  botRefGeo.dispose();

  const topRefGeo = makeLatheProfile([
    [0, L.globeTopY - 0.026 * S],
    [L.rCore * 1.15, L.globeTopY - 0.020 * S],
    [L.rGlobe * 0.78, L.globeTopY - 0.008 * S],
    [L.rGlobe * 0.84, L.globeTopY + 0.004 * S],
    [0, L.globeTopY + 0.004 * S]
  ], lodSeg(18, 12));
  const topReflector = makeMesh('lantern_top_reflector', topRefGeo, matReflector);
  animGroup.add(topReflector);
  topRefGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y']
  }));

  const coreHalfH = L.globeH * 0.38;
  const heatsinkGeo = makeLatheProfile([
    [0, -coreHalfH - 0.014 * S],
    [L.rCore * 1.15, -coreHalfH - 0.014 * S],
    [L.rCore * 1.15, -coreHalfH + 0.006 * S],
    [L.rCore * 0.76, -coreHalfH + 0.010 * S],
    [L.rCore * 0.76, coreHalfH - 0.010 * S],
    [L.rCore * 1.10, coreHalfH - 0.006 * S],
    [L.rCore * 1.10, coreHalfH + 0.014 * S],
    [0, coreHalfH + 0.014 * S]
  ], lodSeg(14, 10));
  const heatsinkMesh = markNamedPart(makeMesh('lantern_led_heatsink', heatsinkGeo, matIron));
  corePivot.add(heatsinkMesh);
  heatsinkGeo.dispose();

  const cobGeo = makeRoundedBox(0.011 * S, coreHalfH * 1.56, 0.008 * S, 0.0025 * S, 1, 2.2);
  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3;
    const cob = makeMesh(`lantern_led_cob_${i + 1}`, cobGeo, matLed, false);
    cob.position.set(Math.sin(ang) * (L.rCore * 0.88), 0, Math.cos(ang) * (L.rCore * 0.88));
    cob.rotation.y = ang;
    corePivot.add(cob);
  }
  cobGeo.dispose();

  const coreDiffuserGeo = makeLatheProfile([
    [0, -coreHalfH * 0.82],
    [L.rCore * 0.92, -coreHalfH * 0.80],
    [L.rCore * 1.02, 0],
    [L.rCore * 0.92, coreHalfH * 0.80],
    [0, coreHalfH * 0.82]
  ], lodSeg(16, 12));
  const coreDiffuser = markNamedPart(makeMesh('lantern_led_core', coreDiffuserGeo, matLed, false));
  corePivot.add(coreDiffuser);
  coreDiffuserGeo.dispose();

  // 5. Clear Protective Glass Globe
  const globeGeo = makeLatheProfile([
    [0, L.globeBotY - 0.006 * S],
    [L.rGlobe * 0.95, L.globeBotY - 0.006 * S],
    [L.rGlobeBelly, L.globeBotY + L.globeH * 0.34],
    [L.rGlobeBelly, L.globeBotY + L.globeH * 0.68],
    [L.rGlobe * 0.95, L.globeTopY + 0.006 * S],
    [0, L.globeTopY + 0.006 * S]
  ], radialSeg);
  const globeMesh = markNamedPart(makeMesh('lantern_glass_globe', globeGeo, matGlass, false));
  animGroup.add(globeMesh);
  globeGeo.dispose();

  // 6. Upper Vent Collar & Flared Crown Hood
  const hoodGeo = makeLatheProfile([
    [0, L.hoodBotY - 0.005 * S],
    [L.rHoodBot * 0.96, L.hoodBotY - 0.005 * S],
    [L.rHoodBot * 1.02, L.hoodBotY + L.hoodH * 0.24],
    [L.rHoodBot * 0.94, L.hoodBotY + L.hoodH * 0.56],
    [L.rHoodTop * 1.08, L.hoodBotY + L.hoodH * 0.84],
    [L.rHoodTop, L.hoodTopY],
    [0, L.hoodTopY]
  ], radialSeg);
  const hoodMesh = markNamedPart(makeMesh('lantern_top_hood', hoodGeo, matBody));
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const ventBandGeo = makeLatheProfile([
    [0, L.hoodBotY + L.hoodH * 0.52],
    [L.rHoodBot * 0.95, L.hoodBotY + L.hoodH * 0.52],
    [L.rHoodBot * 0.92, L.hoodBotY + L.hoodH * 0.68],
    [0, L.hoodBotY + L.hoodH * 0.68]
  ], radialSeg);
  const ventBand = makeMesh('lantern_vent_ring', ventBandGeo, matIron);
  animGroup.add(ventBand);
  ventBandGeo.dispose();

  // 7. Structure Knob 1: Protective Cage / Tie-Rods
  const barCount = cageStyle === 'heavy_guard' ? 6 : cageStyle === 'ribbed_cage' ? 4 : 2;
  const barRad = (cageStyle === 'heavy_guard' ? 0.0062 : cageStyle === 'ribbed_cage' ? 0.0048 : 0.0042) * S;
  const barOffset = (cageStyle === 'open_globe' ? 0.006 : 0.013) * S;
  const barMat = cageStyle === 'heavy_guard' ? matIron : matBrass;

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.5));
  for (let i = 0; i < barCount; i++) {
    const ang = cageStyle === 'open_globe'
      ? (i === 0 ? Math.PI * 0.5 : -Math.PI * 0.5)
      : (i * Math.PI * 2) / barCount + Math.PI / barCount;
    const sx = Math.sin(ang);
    const sz = Math.cos(ang);
    const rLow = L.rCollar * 0.92;
    const rMid = L.rGlobeBelly + barOffset;
    const rHigh = L.rHoodBot * 0.88;
    const pts = [
      [sx * rLow, L.tankTopY + L.lowerCollarH * 0.42, sz * rLow],
      [sx * (rMid * 0.98), L.globeBotY + L.globeH * 0.14, sz * (rMid * 0.98)],
      [sx * rMid, L.globeBotY + L.globeH * 0.50, sz * rMid],
      [sx * (rMid * 0.98), L.globeBotY + L.globeH * 0.86, sz * (rMid * 0.98)],
      [sx * rHigh, L.hoodBotY + L.hoodH * 0.14, sz * rHigh]
    ];
    const barGeo = makeTaperedTube(pts, barRad, lodSeg(14, 10), 8, { capEnds: true });
    const barMesh = makeMesh(`lantern_cage_bar_${i + 1}`, barGeo, barMat);
    animGroup.add(barMesh);
    barGeo.dispose();

    const lugLow = makeMesh(`lantern_cage_lug_b_${i + 1}`, lugGeo, matIron);
    lugLow.position.set(sx * (L.rCollar * 0.99), L.tankTopY + L.lowerCollarH * 0.55, sz * (L.rCollar * 0.99));
    lugLow.rotation.y = ang;
    animGroup.add(lugLow);
  }
  lugGeo.dispose();

  if (cageStyle === 'ribbed_cage') {
    const midRing = markNamedPart(makeMesh(
      'lantern_cage_mid_ring',
      new THREE.TorusGeometry(L.rGlobeBelly + barOffset, 0.0046 * S, 8, radialSeg),
      matBrass
    ));
    midRing.rotation.x = Math.PI * 0.5;
    midRing.position.set(0, L.coreCenterY, 0);
    animGroup.add(midRing);
  } else if (cageStyle === 'heavy_guard') {
    for (const [rIdx, frac] of [[1, 0.30], [2, 0.70]]) {
      const guardRing = makeMesh(
        `lantern_heavy_ring_${rIdx}`,
        new THREE.TorusGeometry(L.rGlobeBelly + barOffset, 0.0056 * S, 8, radialSeg),
        matIron
      );
      guardRing.rotation.x = Math.PI * 0.5;
      guardRing.position.set(0, L.globeBotY + L.globeH * frac, 0);
      animGroup.add(guardRing);
    }
    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.tankH * 0.68, 0.024 * S, 0.008 * S, 1, L.smooth));
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const bumper = makeMesh(`lantern_tank_bumper_${i + 1}`, bumperGeo, matRubber);
      bumper.position.set(
        Math.sin(ang) * (L.rTankBot * 0.96),
        L.rubberH + L.tankH * 0.48,
        Math.cos(ang) * (L.rTankBot * 0.96)
      );
      bumper.rotation.y = ang;
      animGroup.add(bumper);
    }
    bumperGeo.dispose();
  }

  // 8. Structure Knob 2: Solar Charging Cap vs Finial Cap
  if (hasSolarCap) {
    const bezelH = 0.015 * S;
    const rBezel = L.rHoodTop * 0.88;
    const solarBezelGeo = makeLatheProfile([
      [0, L.hoodTopY - 0.004 * S],
      [rBezel, L.hoodTopY - 0.004 * S],
      [rBezel * 0.96, L.hoodTopY + bezelH],
      [0, L.hoodTopY + bezelH]
    ], radialSeg);
    const solarBezel = markNamedPart(makeMesh('lantern_solar_bezel', solarBezelGeo, matIron));
    animGroup.add(solarBezel);
    solarBezelGeo.dispose();

    const matSolarDecal = makeCanvasDecal('mat_lantern_solar_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#182A44';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#5B86B8';
      ctx2d.lineWidth = 3;
      const step = w / 6;
      for (let i = 1; i < 6; i++) {
        ctx2d.beginPath();
        ctx2d.moveTo(i * step, 0);
        ctx2d.lineTo(i * step, h);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(0, i * step);
        ctx2d.lineTo(w, i * step);
        ctx2d.stroke();
      }
      ctx2d.strokeStyle = '#9FC4EA';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
      ctx2d.stroke();
    }, { size: 256, roughness: 0.22, metalness: 0.35, clipCircle: true });

    const solarDia = rBezel * 1.72;
    mountSurfaceDecal('lantern_solar_cells', solarBezel, matSolarDecal, [solarDia, solarDia], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const chargeLed = makeMesh('lantern_solar_led', new THREE.SphereGeometry(0.0045 * S, 8, 6), matStatus, false);
    chargeLed.position.set(0, L.hoodTopY + bezelH + 0.001 * S, rBezel * 0.78);
    animGroup.add(chargeLed);
  } else {
    const finialGeo = makeLatheProfile([
      [0, L.hoodTopY - 0.004 * S],
      [L.rHoodTop * 0.52, L.hoodTopY - 0.004 * S],
      [L.rHoodTop * 0.46, L.hoodTopY + 0.012 * S],
      [L.rHoodTop * 0.28, L.hoodTopY + 0.022 * S],
      [0, L.hoodTopY + 0.026 * S]
    ], lodSeg(16, 12));
    const finial = markNamedPart(makeMesh('lantern_crown_finial', finialGeo, matBrass));
    animGroup.add(finial);
    finialGeo.dispose();

    const ribGeo = makeRoundedBox(0.007 * S, 0.008 * S, L.rHoodTop * 0.44, 0.002 * S, 1, 2.2);
    for (let i = 0; i < 6; i++) {
      const ang = (i * Math.PI * 2) / 6;
      const rib = makeMesh(`lantern_hood_rib_${i + 1}`, ribGeo, matIron);
      rib.position.set(Math.sin(ang) * (L.rHoodTop * 0.66), L.hoodTopY + 0.001 * S, Math.cos(ang) * (L.rHoodTop * 0.66));
      rib.rotation.y = ang;
      animGroup.add(rib);
    }
    ribGeo.dispose();
  }

  // 9. Front (+Z) Control Panel, Rotary Dimmer Dial & Brand Decal
  const ctrlW = 0.072 * S;
  const ctrlH = L.tankH * 0.66;
  const ctrlD = 0.026 * S;
  const ctrlY = L.rubberH + L.tankH * 0.52;
  const ctrlZ = L.rTankBot * 0.90;

  const ctrlPanelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(ctrlW, ctrlH, ctrlD, 0.009 * S, 0.006 * S, 0.004 * S, { upAxis: '+z' }));
  const ctrlPanel = markNamedPart(makeMesh('lantern_control_panel', ctrlPanelGeo, matIron));
  ctrlPanel.position.set(0, ctrlY, ctrlZ);
  animGroup.add(ctrlPanel);
  ctrlPanelGeo.dispose();

  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [-ctrlW * 0.16, ctrlY, ctrlZ + ctrlD * 0.42], {
    role: 'dimmer_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-135, 135] }
  }));
  const dialGeo = makeLatheProfile([
    [0, -0.006 * S],
    [0.015 * S, -0.006 * S],
    [0.016 * S, 0.008 * S],
    [0.013 * S, 0.012 * S],
    [0, 0.012 * S]
  ], lodSeg(14, 10));
  const dialMesh = makeMesh('lantern_dimmer_knob', dialGeo, matBrass);
  dialMesh.rotation.x = Math.PI * 0.5;
  dialPivot.add(dialMesh);
  dialGeo.dispose();

  const dialNotch = makeMesh('lantern_dial_notch', makeRoundedBox(0.003 * S, 0.009 * S, 0.003 * S, 0.001 * S, 1, 2.0), matRubber);
  dialNotch.position.set(0, 0.006 * S, 0.0115 * S);
  dialPivot.add(dialNotch);

  const pwrBtn = makeMesh('lantern_power_btn', makeRoundedBox(0.014 * S, 0.014 * S, 0.009 * S, 0.003 * S, 1, 2.2), matRubber);
  pwrBtn.position.set(ctrlW * 0.22, ctrlY + ctrlH * 0.12, ctrlZ + ctrlD * 0.46);
  animGroup.add(pwrBtn);

  const battLed = makeMesh('lantern_batt_led', new THREE.SphereGeometry(0.0042 * S, 8, 6), matStatus, false);
  battLed.position.set(ctrlW * 0.22, ctrlY - ctrlH * 0.16, ctrlZ + ctrlD * 0.46);
  animGroup.add(battLed);

  const matBadgeDecal = makeCanvasDecal('mat_lantern_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TRAIL LED 1200', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.20 });

  mountSurfaceDecal('lantern_front_badge', ctrlPanel, matBadgeDecal, [ctrlW * 0.86, 0.015 * S], {
    face: '+z',
    offsetUV: [0, ctrlH * 0.38],
    surfaceOffset: 0.0042 * S,
    parent: animGroup
  });

  // 10. Back (-Z) USB-C Power-Bank Port Flap & Side Carabiner D-Ring (Asymmetric 4-View Polish)
  const backBayGeo = makeRoundedBox(0.048 * S, ctrlH * 0.72, 0.022 * S, 0.005 * S, 1, L.smooth);
  const backBay = markNamedPart(makeMesh('lantern_usb_bay', backBayGeo, matIron));
  backBay.position.set(0, ctrlY, -ctrlZ);
  animGroup.add(backBay);
  backBayGeo.dispose();

  const usbFlap = makeMesh('lantern_usb_flap', makeRoundedBox(0.032 * S, ctrlH * 0.42, 0.008 * S, 0.003 * S, 1, 2.2), matRubber);
  usbFlap.position.set(0, ctrlY - 0.002 * S, -ctrlZ - 0.011 * S);
  animGroup.add(usbFlap);

  const matSpecDecal = makeCanvasDecal('mat_lantern_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2329';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8E99A8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IPX6  USB-C  5V', w * 0.5, h * 0.52, w - 24);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.15 });

  mountSurfaceDecal('lantern_rear_spec', backBay, matSpecDecal, [0.040 * S, 0.012 * S], {
    face: '-z',
    offsetUV: [0, ctrlH * 0.24],
    surfaceOffset: 0.0042 * S,
    parent: animGroup
  });

  const sideClipLug = makeMesh('lantern_side_clip_lug', makeRoundedBox(0.016 * S, 0.022 * S, 0.018 * S, 0.004 * S, 1, 2.4), matBrass);
  sideClipLug.position.set(L.rTankBot * 0.96, ctrlY + 0.004 * S, 0);
  animGroup.add(sideClipLug);

  const sideDRing = makeMesh('lantern_side_d_ring', new THREE.TorusGeometry(0.014 * S, 0.0034 * S, 8, 14), matIron);
  sideDRing.rotation.y = Math.PI * 0.5;
  sideDRing.position.set(L.rTankBot + 0.010 * S, ctrlY - 0.006 * S, 0);
  animGroup.add(sideDRing);

  // 11. Articulated Carry Bail Handle (handle_pivot) + Ribbed Grip Sleeve
  const trunnionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const trunnion = makeMesh(`lantern_bail_lug_${sx > 0 ? 'l' : 'r'}`, trunnionGeo, matIron);
    trunnion.position.set(sx * (L.rBailAnchor * 1.02), L.bailPivotY, 0);
    animGroup.add(trunnion);
  }
  trunnionGeo.dispose();

  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.bailPivotY, 0], {
    role: 'bail_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 95] }
  }));
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_tilt_offset', { rot: [0.10, 0, 0] });

  const bailX = L.rBailAnchor + 0.008 * S;
  const bailTopY = L.bailArchH;
  const bailPts = [
    [-L.rBailAnchor * 0.94, 0, 0],
    [-bailX, L.bailArchH * 0.14, 0],
    [-bailX * 0.96, L.bailArchH * 0.62, 0],
    [-bailX * 0.56, bailTopY, 0],
    [0, bailTopY + 0.006 * S, 0],
    [bailX * 0.56, bailTopY, 0],
    [bailX * 0.96, L.bailArchH * 0.62, 0],
    [bailX, L.bailArchH * 0.14, 0],
    [L.rBailAnchor * 0.94, 0, 0]
  ];
  const bailGeo = makeTaperedTube(bailPts, 0.0044 * S, lodSeg(24, 16), 8, { capEnds: true });
  const bailMesh = markNamedPart(makeMesh('lantern_bail_wire', bailGeo, matIron));
  handleOffset.add(bailMesh);
  bailGeo.dispose();

  const gripHalfL = bailX * 0.42;
  const gripGeo = makeLatheProfile([
    [0, -gripHalfL],
    [0.010 * S, -gripHalfL],
    [0.0135 * S, -gripHalfL * 0.65],
    [0.0145 * S, 0],
    [0.0135 * S, gripHalfL * 0.65],
    [0.010 * S, gripHalfL],
    [0, gripHalfL]
  ], lodSeg(14, 10));
  const gripMesh = markNamedPart(makeMesh('lantern_carry_grip', gripGeo, matGrip));
  gripMesh.rotation.z = Math.PI * 0.5;
  gripMesh.position.set(0, bailTopY + 0.005 * S, 0);
  handleOffset.add(gripMesh);
  gripGeo.dispose();

  const hookRing = makeMesh('lantern_hang_ring', new THREE.TorusGeometry(0.012 * S, 0.0032 * S, 8, 14), matBrass);
  hookRing.position.set(0, bailTopY + 0.022 * S, 0);
  handleOffset.add(hookRing);

  // 12. Sockets & Analytical Collider
  addSocket('hang_hook', handleOffset, [0, bailTopY + 0.032 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('light_emitter', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.hoodTopY + (hasSolarCap ? 0.016 * S : 0.026 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_lantern_body',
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