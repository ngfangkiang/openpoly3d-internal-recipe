// Asset: museum_spotlight_track | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Architectural gallery ceiling track with recessed busbar rail, DMX power feed, and articulated spotlight canisters.
// Features 2-4 individually pivoted canisters, optional 4-leaf barn doors, and day/night warm halogen emissive optics.

export const meta = {
  id: 'museum_spotlight_track',
  name: 'Museum Spotlight Track',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['ceiling_mounted', 'adjustable_spotlights', 'emissive_night_light', 'customizable_colorway'],
  sceneTags: ['museum', 'gallery', 'spotlight', 'track_light', 'lighting', 'lamp', 'exhibit', 'interior'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Upper ceiling mount reference center between suspension canopies',
    slot_1: 'Front optic beam anchor on spotlight head 1 for volumetric cone VFX',
    slot_2: 'Front optic beam anchor on spotlight head 2 for volumetric cone VFX',
    slot_3: 'Front optic beam anchor on spotlight head 3 for volumetric cone VFX',
    slot_4: 'Front optic beam anchor on spotlight head 4 for volumetric cone VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gallery_matte_black',
      options: ['gallery_matte_black', 'brass_curator', 'architectural_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trackLength: {
      type: 'number',
      group: 'proportion',
      default: 1.80,
      min: 1.20,
      max: 2.60,
      step: 0.20
    },
    spotCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasBarnDoors: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Gallery Matte Black Track',
      values: { colorway: 'gallery_matte_black', accentColor: '', trackLength: 1.80, spotCount: 3, hasBarnDoors: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Dual Alcove Track',
      values: { colorway: 'architectural_white', accentColor: '', trackLength: 1.20, spotCount: 2, hasBarnDoors: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Curator Quad Track',
      values: { colorway: 'brass_curator', accentColor: '', trackLength: 2.60, spotCount: 4, hasBarnDoors: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'After-Hours Exhibit Glow',
      values: { colorway: 'gallery_matte_black', accentColor: '#FF9E2C', trackLength: 2.00, spotCount: 3, hasBarnDoors: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Gallery Rail',
      values: { colorway: 'architectural_white', accentColor: '#00E5FF', trackLength: 1.60, spotCount: 4, hasBarnDoors: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'museum_glass_vitrine',
    'velvet_stanchion_post',
    'gallery_wall_plaque',
    'curator_info_kiosk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gallery_matte_black', 'brass_curator', 'architectural_white'], 'gallery_matte_black');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trackLength = clamp(options.trackLength, 1.20, 2.60, 1.80);
  const spotCount = clampInt(options.spotCount, 2, 4, 3);
  const hasBarnDoors = options.hasBarnDoors !== undefined ? Boolean(options.hasBarnDoors) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, trackLength, spotCount, hasBarnDoors, nightMode, scale: scaleVal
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
    gallery_matte_black: {
      body: '#2C323A',
      housing: '#38404A',
      trim: '#1E2228',
      metal: '#D4A24C',
      steel: '#B4C0CC',
      lens: '#FFE6B0',
      led: '#00E5FF'
    },
    brass_curator: {
      body: '#4A3A2C',
      housing: '#5B4634',
      trim: '#2B221B',
      metal: '#E2B454',
      steel: '#C8B89A',
      lens: '#FFD894',
      led: '#FF9E2C'
    },
    architectural_white: {
      body: '#E6EAEF',
      housing: '#D8DFE7',
      trim: '#464E58',
      metal: '#B8C4D0',
      steel: '#8D99A8',
      lens: '#FFF2D6',
      led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.gallery_matte_black;
  const lensHex = resolveHex(accentColor, pal.lens);

  const S = scaleVal;
  const trackLen = trackLength * S;
  const railH = 0.068 * S;
  const railD = 0.074 * S;
  const suspDrop = 0.42 * S;
  const canopyH = 0.036 * S;
  const rCanopy = 0.068 * S;
  const rRod = 0.011 * S;
  const rodInset = Math.min(trackLen * 0.34, Math.max(0.24 * S, trackLen * 0.5 - 0.24 * S));
  const adapterH = 0.052 * S;
  const stemH = 0.056 * S;
  const yokeH = 0.145 * S;
  const rCanister = 0.066 * S;
  const canisterLen = 0.215 * S;
  const trunnionY = 0.24 * S;
  const railY = trunnionY + yokeH + stemH + adapterH + railH * 0.5 - 0.022 * S;
  const canopyY = railY + railH * 0.5 + suspDrop;
  const powerBoxW = 0.18 * S;
  const powerBoxH = 0.092 * S;
  const powerBoxD = 0.104 * S;
  const powerBoxX = -trackLen * 0.5 + powerBoxW * 0.5 + 0.035 * S;
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, trackLen, railH, railD, suspDrop, canopyH, rCanopy, rRod, rodInset,
    adapterH, stemH, yokeH, rCanister, canisterLen, trunnionY, railY, canopyY,
    powerBoxW, powerBoxH, powerBoxD, powerBoxX, spotCount, hasBarnDoors, smoothVal
  });

  const matBody = makeMat('mat_track_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.52,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matHousing = makeMat('mat_track_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.40, metalness: 0.32, hdrMetalness: 0.56,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_track_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.80, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_track_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_track_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGlass = makeMat('mat_track_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLens = makeMat('mat_track_lens', 'emissive_core', {
    color: lensHex, roughness: 0.14, metalness: 0.10,
    emissive: lensHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: lensHex, dayEmissiveIntensity: 0.22,
    nightEmissive: lensHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_track_led', 'emissive_core', {
    color: pal.led, roughness: 0.16, metalness: 0.08,
    emissive: pal.led, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: pal.led, dayEmissiveIntensity: 0.32,
    nightEmissive: pal.led, nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gallery_matte_black;
    const lHex = rHex(applied.accentColor, p.lens);
    if (matByName.mat_track_body) matByName.mat_track_body.color.set(p.body);
    if (matByName.mat_track_housing) matByName.mat_track_housing.color.set(p.housing);
    if (matByName.mat_track_trim) matByName.mat_track_trim.color.set(p.trim);
    if (matByName.mat_track_metal) matByName.mat_track_metal.color.set(p.metal);
    if (matByName.mat_track_steel) matByName.mat_track_steel.color.set(p.steel);
    if (matByName.mat_track_lens) {
      matByName.mat_track_lens.color.set(lHex);
      setDayEmissive(matByName.mat_track_lens, lHex, 0.22);
      setNightEmissive(matByName.mat_track_lens, lHex, 1.55);
    }
    if (matByName.mat_track_led) {
      matByName.mat_track_led.color.set(p.led);
      setDayEmissive(matByName.mat_track_led, p.led, 0.32);
      setNightEmissive(matByName.mat_track_led, p.led, 1.45);
    }
  });

  // --- Primary Track Rail with Recessed Underside Busbar Channel ---
  const railGeo = makeRecessedPanel(
    L.trackLen, L.railH, L.railD,
    0.014 * S, L.railH * 0.44, 0.006 * S,
    { upAxis: '-y' }
  );
  const railMesh = markNamedPart(makeMesh('track_rail_main', railGeo, matBody));
  railMesh.position.set(0, L.railY, 0);
  animGroup.add(railMesh);
  railGeo.dispose();

  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trackLen - 0.05 * S, 0.018 * S, L.railD * 0.62, 0.005 * S, 2, L.smoothVal));
  const spineMesh = markNamedPart(makeMesh('track_top_spine', spineGeo, matHousing));
  spineMesh.position.set(0, L.railY + L.railH * 0.5 + 0.006 * S, 0);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const busbarGeo = makeRoundedBox(L.trackLen - 0.04 * S, 0.008 * S, 0.009 * S, 0.002 * S, 1, 2.4);
  for (const [bTag, bz] of [['f', 0.014 * S], ['b', -0.014 * S]]) {
    const bus = makeMesh(`track_busbar_${bTag}`, busbarGeo, matMetal, false);
    bus.position.set(0, L.railY - L.railH * 0.16, bz);
    animGroup.add(bus);
  }
  busbarGeo.dispose();

  const endcapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.railH + 0.012 * S, L.railD + 0.012 * S, 0.009 * S, 2, L.smoothVal));
  const boltGeo = makeLatheProfile(
    [[0, -0.006 * S], [0.008 * S, -0.006 * S], [0.009 * S, 0.004 * S], [0.005 * S, 0.008 * S], [0, 0.008 * S]],
    8
  );
  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const cap = markNamedPart(makeMesh(`track_endcap_${sideTag}`, endcapGeo, matTrim));
    cap.position.set(sx * (L.trackLen * 0.5 + 0.010 * S), L.railY, 0);
    animGroup.add(cap);

    for (const [bIdx, bz] of [[1, 0.018 * S], [2, -0.018 * S]]) {
      const bolt = makeMesh(`track_endbolt_${sideTag}_${bIdx}`, boltGeo, matSteel, false);
      bolt.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      bolt.position.set(sx * (L.trackLen * 0.5 + 0.028 * S), L.railY, bz);
      animGroup.add(bolt);
    }
  }
  endcapGeo.dispose();
  boltGeo.dispose();

  // --- Ceiling Canopies & Twin Suspension Rods ---
  const canopyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCanopy * 0.34, 0],
    [L.rCanopy * 0.44, L.canopyH * 0.30],
    [L.rCanopy * 0.88, L.canopyH * 0.48],
    [L.rCanopy, L.canopyH * 0.68],
    [L.rCanopy, L.canopyH],
    [0, L.canopyH]
  ], lodSeg(16, 12)));
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.028 * S, 0.014 * S],
    [0.020 * S, 0.028 * S],
    [0.018 * S, 0.040 * S],
    [0, 0.040 * S]
  ], lodSeg(12, 10)));

  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const rx = sx * L.rodInset;
    const canopy = markNamedPart(makeMesh(`ceiling_canopy_${sideTag}`, canopyGeo, matBody));
    canopy.position.set(rx, L.canopyY - L.canopyH, 0);
    animGroup.add(canopy);

    const railCollar = makeMesh(`susp_collar_${sideTag}`, collarGeo, matMetal);
    railCollar.position.set(rx, L.railY + L.railH * 0.5 + 0.002 * S, 0);
    animGroup.add(railCollar);

    makeStrutBetween(
      `susp_rod_${sideTag}`,
      [rx, L.railY + L.railH * 0.5 + 0.018 * S, 0],
      [rx, L.canopyY - L.canopyH * 0.55, 0],
      L.rRod,
      matSteel,
      { embed: 0.016 * S, radialSeg: lodSeg(10, 8), parent: animGroup }
    );
  }
  canopyGeo.dispose();
  collarGeo.dispose();

  // --- Asymmetric Hero Focal Accent: Live-End DMX Power Feed Box & Braided Conduit ---
  const pwrBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.powerBoxW, L.powerBoxH, L.powerBoxD, 0.012 * S, 2, L.smoothVal));
  const pwrBox = markNamedPart(makeMesh('power_feed_box', pwrBoxGeo, matHousing));
  pwrBox.position.set(L.powerBoxX, L.railY + 0.010 * S, 0);
  animGroup.add(pwrBox);
  pwrBoxGeo.dispose();

  const dmxBezelGeo = makeRecessedPanel(L.powerBoxW * 0.62, L.powerBoxH * 0.58, 0.016 * S, 0.008 * S, 0.008 * S, 0.004 * S, { upAxis: '+z' });
  const dmxBezel = makeMesh('power_dmx_bezel', dmxBezelGeo, matTrim);
  dmxBezel.position.set(L.powerBoxX - L.powerBoxW * 0.12, L.railY + 0.010 * S, L.powerBoxD * 0.5 + 0.004 * S);
  animGroup.add(dmxBezel);
  dmxBezelGeo.dispose();

  const matDmxDecal = makeCanvasDecal('mat_dmx_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DMX-01  3000K', w * 0.5, h * 0.44, w - 24);
    ctx2d.fillStyle = '#FFE6B0';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('GALLERY TRACK', w * 0.5, h * 0.78, w - 24);
  }, {
    width: 256, height: 128, roughness: 0.24, metalness: 0.10,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.16,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.85
  });
  mountSurfaceDecal('power_dmx_decal', dmxBezel, matDmxDecal, [L.powerBoxW * 0.50, L.powerBoxH * 0.42], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.016 * S, 0.012 * S], [0.013 * S, 0.018 * S], [0, 0.018 * S]
  ], 10));
  const dimmerKnob = markNamedPart(makeMesh('power_dimmer_knob', knobGeo, matMetal));
  dimmerKnob.rotation.x = Math.PI * 0.5;
  dimmerKnob.position.set(L.powerBoxX + L.powerBoxW * 0.30, L.railY - 0.004 * S, L.powerBoxD * 0.5 + 0.002 * S);
  animGroup.add(dimmerKnob);
  knobGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  const statusLed = makeMesh('power_status_led', ledGeo, matLed, false);
  statusLed.position.set(L.powerBoxX + L.powerBoxW * 0.30, L.railY + 0.026 * S, L.powerBoxD * 0.5 + 0.004 * S);
  animGroup.add(statusLed);
  ledGeo.dispose();

  // Rear cooling vent louvers on power box for Back-3/4 detail
  const ventGeo = makeRoundedBox(L.powerBoxW * 0.66, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.2);
  for (const [vIdx, vy] of [[1, -0.020 * S], [2, 0], [3, 0.020 * S]]) {
    const vent = makeMesh(`power_rear_vent_${vIdx}`, ventGeo, matTrim, false);
    vent.position.set(L.powerBoxX, L.railY + 0.010 * S + vy, -L.powerBoxD * 0.5 - 0.004 * S);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  // Curved braided power conduit bridging power box to left ceiling canopy
  const conduitPts = [
    [L.powerBoxX, L.railY + L.powerBoxH * 0.5 + 0.002 * S, -0.012 * S],
    [L.powerBoxX - 0.015 * S, L.railY + L.suspDrop * 0.42, -0.036 * S],
    [(-L.rodInset + L.powerBoxX) * 0.5, L.railY + L.suspDrop * 0.78, -0.028 * S],
    [-L.rodInset, L.canopyY - L.canopyH * 0.45, -0.012 * S]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, 0.0085 * S, lodSeg(14, 10), lodSeg(8, 6), { capEnds: true });
  const conduitMesh = markNamedPart(makeMesh('power_conduit_cable', conduitGeo, matTrim));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // --- Shared Spotlight Head Geometries ---
  const adapterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, L.adapterH, 0.056 * S, 0.009 * S, 2, L.smoothVal));
  const latchGeo = makeRoundedBox(0.016 * S, 0.022 * S, 0.068 * S, 0.004 * S, 1, 2.4);
  const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.018 * S, 0.012 * S],
    [0.012 * S, 0.016 * S],
    [0.012 * S, L.stemH - 0.010 * S],
    [0.020 * S, L.stemH - 0.006 * S],
    [0.020 * S, L.stemH],
    [0, L.stemH]
  ], lodSeg(12, 8)));

  const yokeSpan = L.rCanister * 2 + 0.044 * S;
  const yokeTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(yokeSpan + 0.024 * S, 0.020 * S, 0.028 * S, 0.006 * S, 2, L.smoothVal));
  const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.yokeH + 0.016 * S, 0.028 * S, 0.006 * S, 2, L.smoothVal));
  const thumbKnobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.008 * S],
    [0.012 * S, -0.008 * S],
    [0.012 * S, 0.006 * S],
    [0.019 * S, 0.010 * S],
    [0.019 * S, 0.022 * S],
    [0.014 * S, 0.026 * S],
    [0, 0.026 * S]
  ], lodSeg(12, 8)));

  // Closed watertight spotlight canister profile along +Y (rotated +PI/2 on X -> aims +Z)
  const zBack = -L.canisterLen * 0.48;
  const zFront = L.canisterLen * 0.52;
  const canisterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, zBack],
    [L.rCanister * 0.64, zBack],
    [L.rCanister * 0.78, zBack + 0.014 * S],
    [L.rCanister * 0.78, zBack + 0.042 * S],
    [L.rCanister * 0.94, zBack + 0.056 * S],
    [L.rCanister, zBack + 0.072 * S],
    [L.rCanister, zFront - 0.032 * S],
    [L.rCanister * 1.07, zFront - 0.018 * S],
    [L.rCanister * 1.07, zFront],
    [L.rCanister * 0.88, zFront],
    [L.rCanister * 0.84, zFront - 0.028 * S],
    [0, zFront - 0.028 * S]
  ], lodSeg(18, 12)));

  const finRingGeo = makeLatheProfile([
    [0, -0.004 * S],
    [L.rCanister * 0.92, -0.004 * S],
    [L.rCanister * 0.92, 0.004 * S],
    [0, 0.004 * S]
  ], lodSeg(16, 10));

  const rearHandleGeo = makeTaperedTube([
    [-L.rCanister * 0.42, 0, zBack + 0.010 * S],
    [-L.rCanister * 0.42, 0, zBack - 0.026 * S],
    [L.rCanister * 0.42, 0, zBack - 0.026 * S],
    [L.rCanister * 0.42, 0, zBack + 0.010 * S]
  ], 0.0075 * S, lodSeg(12, 8), lodSeg(8, 6), { capEnds: true });

  const baffleGeo = makeLatheProfile([
    [0, zFront - 0.032 * S],
    [L.rCanister * 0.86, zFront - 0.032 * S],
    [L.rCanister * 0.86, zFront - 0.010 * S],
    [L.rCanister * 0.78, zFront - 0.010 * S],
    [L.rCanister * 0.72, zFront - 0.026 * S],
    [0, zFront - 0.026 * S]
  ], lodSeg(16, 10));

  const lensCoreGeo = makeLatheProfile([
    [0, zFront - 0.027 * S],
    [L.rCanister * 0.68, zFront - 0.027 * S],
    [L.rCanister * 0.66, zFront - 0.018 * S],
    [L.rCanister * 0.42, zFront - 0.011 * S],
    [0, zFront - 0.009 * S]
  ], lodSeg(16, 10));

  const glassGeo = makeLatheProfile([
    [0, zFront - 0.007 * S],
    [L.rCanister * 0.82, zFront - 0.007 * S],
    [L.rCanister * 0.82, zFront - 0.002 * S],
    [L.rCanister * 0.45, zFront + 0.002 * S],
    [0, zFront + 0.003 * S]
  ], lodSeg(16, 10));

  let snootRingGeo = null;
  let barnDoorGeo = null;
  if (L.hasBarnDoors) {
    snootRingGeo = new THREE.TorusGeometry(L.rCanister * 1.03, 0.009 * S, 8, lodSeg(16, 12));
    const bdWBot = L.rCanister * 1.18;
    const bdWTop = L.rCanister * 1.62;
    const bdLen = 0.072 * S;
    barnDoorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-bdWBot * 0.5, 0],
      [bdWBot * 0.5, 0],
      [bdWTop * 0.5, bdLen],
      [-bdWTop * 0.5, bdLen]
    ], 0.008 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  }

  // --- Instantiate Evenly Spaced Articulated Spotlight Assemblies ---
  const usableSpan = Math.max(0.45 * S, L.trackLen - L.powerBoxW - 0.34 * S);
  const startX = L.powerBoxX + L.powerBoxW * 0.5 + 0.14 * S;
  const stepX = L.spotCount > 1 ? usableSpan / (L.spotCount - 1) : 0;

  for (let i = 0; i < L.spotCount; i++) {
    const idx = i + 1;
    const sx = L.spotCount === 1 ? 0.08 * S : startX + i * stepX;

    // Track adapter + locking latches
    const adapter = markNamedPart(makeMesh(`spot_${idx}_adapter`, adapterGeo, matTrim));
    adapter.position.set(sx, L.railY - L.railH * 0.5 - L.adapterH * 0.5 + 0.016 * S, 0);
    animGroup.add(adapter);

    for (const [lTag, lSign] of [['l', -1], ['r', 1]]) {
      const latch = makeMesh(`spot_${idx}_latch_${lTag}`, latchGeo, matMetal, false);
      latch.position.set(sx + lSign * 0.032 * S, L.railY - L.railH * 0.5 - L.adapterH * 0.45 + 0.014 * S, 0);
      animGroup.add(latch);
    }

    // Swivel stem + U-shaped stirrup yoke
    const yokeTopY = L.trunnionY + L.yokeH;
    const stem = makeMesh(`spot_${idx}_stem`, stemGeo, matSteel);
    stem.position.set(sx, yokeTopY + 0.004 * S, 0);
    animGroup.add(stem);

    const yokeTop = makeMesh(`spot_${idx}_yoke_top`, yokeTopGeo, matBody);
    yokeTop.position.set(sx, yokeTopY, 0);
    animGroup.add(yokeTop);

    for (const [yTag, ySign] of [['l', -1], ['r', 1]]) {
      const armX = sx + ySign * (yokeSpan * 0.5);
      const arm = makeMesh(`spot_${idx}_yoke_arm_${yTag}`, yokeArmGeo, matBody);
      arm.position.set(armX, L.trunnionY + L.yokeH * 0.5, 0);
      animGroup.add(arm);

      const tKnob = makeMesh(`spot_${idx}_knob_${yTag}`, thumbKnobGeo, matMetal);
      tKnob.rotation.z = ySign > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      tKnob.position.set(armX + ySign * 0.009 * S, L.trunnionY, 0);
      animGroup.add(tKnob);
    }

    // Zeroed Tilt Pivot + Staggered Gallery Aim Offset
    const spotPivot = markNamedPart(mountPivotAtLocal(`spot_${idx}_pivot`, animGroup, [sx, L.trunnionY, 0], {
      role: 'spotlight_tilt',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-65, 65] }
    }));
    const aimTilt = 0.52 + (i % 2 === 0 ? 0.10 : -0.08);
    const spotOffset = makeOffsetGroup(spotPivot, `spot_${idx}_tilt_offset`, { rot: [aimTilt, 0, 0] });

    const canister = markNamedPart(makeMesh(`spot_${idx}_housing`, canisterGeo, matHousing));
    canister.rotation.x = Math.PI * 0.5;
    spotOffset.add(canister);

    for (const [fIdx, fz] of [[1, zBack + 0.022 * S], [2, zBack + 0.036 * S]]) {
      const fin = makeMesh(`spot_${idx}_fin_${fIdx}`, finRingGeo, matTrim, false);
      fin.rotation.x = Math.PI * 0.5;
      fin.position.set(0, 0, fz);
      spotOffset.add(fin);
    }

    const rearHandle = makeMesh(`spot_${idx}_handle`, rearHandleGeo, matMetal);
    spotOffset.add(rearHandle);

    const baffle = makeMesh(`spot_${idx}_baffle`, baffleGeo, matTrim, false);
    baffle.rotation.x = Math.PI * 0.5;
    spotOffset.add(baffle);

    const lensCore = makeMesh(`spot_${idx}_lens_core`, lensCoreGeo, matLens, false);
    lensCore.rotation.x = Math.PI * 0.5;
    spotOffset.add(lensCore);

    const glassCover = makeMesh(`spot_${idx}_glass`, glassGeo, matGlass, false);
    glassCover.rotation.x = Math.PI * 0.5;
    spotOffset.add(glassCover);

    if (L.hasBarnDoors && snootRingGeo && barnDoorGeo) {
      const snoot = makeMesh(`spot_${idx}_snoot_ring`, snootRingGeo, matTrim);
      snoot.position.set(0, 0, zFront - 0.004 * S);
      spotOffset.add(snoot);

      const leafAngles = [
        ['t', 0],
        ['b', Math.PI],
        ['l', Math.PI * 0.5],
        ['r', -Math.PI * 0.5]
      ];
      for (const [bTag, rollAng] of leafAngles) {
        const leafHolder = new THREE.Group();
        leafHolder.name = `spot_${idx}_barn_holder_${bTag}`;
        leafHolder.position.set(0, 0, zFront - 0.002 * S);
        leafHolder.rotation.z = rollAng;
        const leaf = makeMesh(`spot_${idx}_barn_${bTag}`, barnDoorGeo, matBody);
        leaf.position.set(0, L.rCanister * 0.96, 0);
        leaf.rotation.x = 0.96;
        leafHolder.add(leaf);
        spotOffset.add(leafHolder);
      }
    }

    addSocket(`slot_${idx}`, spotOffset, [0, 0, zFront + 0.010 * S], [0, 0, 0], {
      accepts: ['vfx_status']
    });
  }

  adapterGeo.dispose();
  latchGeo.dispose();
  stemGeo.dispose();
  yokeTopGeo.dispose();
  yokeArmGeo.dispose();
  thumbKnobGeo.dispose();
  canisterGeo.dispose();
  finRingGeo.dispose();
  rearHandleGeo.dispose();
  baffleGeo.dispose();
  lensCoreGeo.dispose();
  glassGeo.dispose();
  if (snootRingGeo) snootRingGeo.dispose();
  if (barnDoorGeo) barnDoorGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.canopyY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_spotlight_track',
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