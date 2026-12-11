// Asset: folding_sniper_bipod | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Tactical folding sniper bipod with Picatinny QD clamp, cant saddle, and articulated legs.

export const meta = {
  id: 'folding_sniper_bipod',
  name: 'Folding Sniper Bipod',
  pack: 'loot_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['pickup_item', 'tactical_attachment', 'articulated_folding', 'customizable_colorway'],
  sceneTags: ['tactical', 'military', 'sniper', 'bipod', 'attachment', 'scifi_trooper', 'loot'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center-of-mass pickup anchor for inventory or ground loot interaction',
    underbarrel_slot: 'Top Picatinny quick-detach rail clamp interface for rifle mounting'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'matte_black',
      options: ['matte_black', 'flat_dark_earth', 'olive_drab']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    legLength: {
      type: 'number',
      group: 'proportion',
      default: 0.32,
      min: 0.24,
      max: 0.42,
      step: 0.02
    },
    hasSpikedFeet: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    foldAmount: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tactical Matte Black',
      values: { colorway: 'matte_black', accentColor: '', legLength: 0.32, hasSpikedFeet: false, foldAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Recon Stand',
      values: { colorway: 'olive_drab', accentColor: '', legLength: 0.24, hasSpikedFeet: false, foldAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Desert Talon',
      values: { colorway: 'flat_dark_earth', accentColor: '', legLength: 0.42, hasSpikedFeet: true, foldAmount: 0.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Stowed Night Ops',
      values: { colorway: 'matte_black', accentColor: '#00E5FF', legLength: 0.34, hasSpikedFeet: true, foldAmount: 0.85, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Canted Spiked Bipod',
      values: { colorway: 'flat_dark_earth', accentColor: '#FF9E2C', legLength: 0.38, hasSpikedFeet: true, foldAmount: 0.25, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tactical_sniper_scope',
    'rifle_suppressor_module',
    'ammo_box_50cal',
    'rangefinder_monocular'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferPropVfxRoleProfile, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['matte_black', 'flat_dark_earth', 'olive_drab'], 'matte_black');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const legLength = clamp(options.legLength, 0.24, 0.42, 0.32);
  const hasSpikedFeet = options.hasSpikedFeet !== undefined ? Boolean(options.hasSpikedFeet) : false;
  const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, legLength, hasSpikedFeet, foldAmount, nightMode, scale: S
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'loot_pickup',
    sceneTags: meta.sceneTags,
    rarity: 'rare',
    hostRoleTrack: 'scifi_trooper'
  });

  const PALETTES = {
    matte_black:     { body: '#363D47', steel: '#A8B4C2', accentMetal: '#C99A45', rubber: '#22262C', knurl: '#464F5C', glow: '#39FF88' },
    flat_dark_earth: { body: '#9B8260', steel: '#9CA6B2', accentMetal: '#6B5740', rubber: '#2C2824', knurl: '#5C4D3C', glow: '#FF9E2C' },
    olive_drab:      { body: '#52604A', steel: '#A2AEB8', accentMetal: '#B89548', rubber: '#242924', knurl: '#3C4738', glow: '#39FF88' }
  };
  const pal = PALETTES[colorway] || PALETTES.matte_black;
  const glowHex = resolveHex(accentColor, pal.glow);

  const splayRad = 0.46;
  const foldRad = foldAmount * 1.48;
  const totalLegLen = legLength * S;
  const upperLen = totalLegLen * 0.56;
  const lowerLen = totalLegLen * 0.48;
  const footH = (hasSpikedFeet ? 0.048 : 0.036) * S;
  const pivotY = Math.cos(splayRad) * (upperLen + lowerLen * 0.88 + footH);

  const L = strictLayout({
    S,
    splayRad,
    foldRad,
    totalLegLen,
    upperLen,
    lowerLen,
    footH,
    pivotY,
    yokeHalfW: 0.048 * S,
    yokeH: 0.036 * S,
    yokeD: 0.068 * S,
    hubY: pivotY + 0.036 * S,
    railW: 0.068 * S,
    railH: 0.034 * S,
    railD: 0.148 * S,
    railSlotH: 0.018 * S,
    rUpper: 0.0155 * S,
    rLower: 0.0105 * S,
    rFoot: 0.022 * S,
    rKnob: 0.021 * S,
    rPin: 0.0085 * S,
    rSpring: 0.0068 * S,
    maxSlide: 0.08 * S
  });

  const matBody = makeMat('mat_bipod_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.44, hdrMetalness: 0.78, microKind: 'panel_lines'
  });
  const matSteel = makeMat('mat_bipod_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matAccentMetal = makeMat('mat_bipod_accent', 'secondary_trim', {
    color: pal.accentMetal, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86
  });
  const matRubber = makeMat('mat_bipod_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matKnurl = makeMat('mat_bipod_knurl', 'secondary_trim', {
    color: pal.knurl, roughness: 0.68, metalness: 0.18, microKind: 'knurled_grip'
  });
  const matTritium = makeMat('mat_bipod_tritium', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matVialGlass = makeMat('mat_bipod_vial_glass', 'glass_clear', {
    color: '#D8F4FF', roughness: 0.08, metalness: 0.10,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.matte_black;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bipod_body) matByName.mat_bipod_body.color.set(p.body);
    if (matByName.mat_bipod_steel) matByName.mat_bipod_steel.color.set(p.steel);
    if (matByName.mat_bipod_accent) matByName.mat_bipod_accent.color.set(p.accentMetal);
    if (matByName.mat_bipod_rubber) matByName.mat_bipod_rubber.color.set(p.rubber);
    if (matByName.mat_bipod_knurl) matByName.mat_bipod_knurl.color.set(p.knurl);
    if (matByName.mat_bipod_tritium) {
      matByName.mat_bipod_tritium.color.set(gHex);
      setDayEmissive(matByName.mat_bipod_tritium, gHex, 0.28);
      setNightEmissive(matByName.mat_bipod_tritium, gHex, 1.55);
    }
  });

  // 1. Central Yoke Hub & Trunnion Ears
  const yokeProfile = [
    [-L.yokeHalfW - 0.014 * S, -L.yokeH * 0.45],
    [L.yokeHalfW + 0.014 * S, -L.yokeH * 0.45],
    [L.yokeHalfW * 0.78, L.yokeH * 0.55],
    [-L.yokeHalfW * 0.78, L.yokeH * 0.55]
  ];
  const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokeProfile, L.yokeD, 0.006 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }), 0.14);
  const yokeMesh = markNamedPart(makeMesh('bipod_yoke_hub', yokeGeo, matBody));
  yokeMesh.position.set(0, L.pivotY + 0.008 * S, 0);
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  const swivelPostGeo = makeLatheProfile([
    [0, -0.012 * S], [0.016 * S, -0.012 * S], [0.018 * S, 0.006 * S],
    [0.014 * S, 0.022 * S], [0.016 * S, 0.032 * S], [0, 0.032 * S]
  ], 16);
  const swivelPost = makeMesh('bipod_swivel_post', swivelPostGeo, matSteel);
  swivelPost.position.set(0, L.pivotY + 0.016 * S, 0);
  animGroup.add(swivelPost);
  swivelPostGeo.dispose();

  const trunnionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.032 * S, 0.056 * S, 0.006 * S, 2, 2.5));
  const pinGeo = makeLatheProfile([
    [0, -0.024 * S], [L.rPin * 1.25, -0.024 * S], [L.rPin * 1.25, -0.018 * S],
    [L.rPin, -0.016 * S], [L.rPin, 0.016 * S], [L.rPin * 1.25, 0.018 * S],
    [L.rPin * 1.25, 0.024 * S], [0, 0.024 * S]
  ], 12);
  const studGeo = makeLatheProfile([
    [0, 0], [0.006 * S, 0], [0.006 * S, 0.014 * S], [0.0085 * S, 0.017 * S], [0, 0.019 * S]
  ], 10);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const ear = makeMesh(`trunnion_ear_${sideTag}`, trunnionGeo, matBody);
    ear.position.set(sx * (L.yokeHalfW - 0.004 * S), L.pivotY + 0.004 * S, 0);
    animGroup.add(ear);

    const pin = makeMesh(`trunnion_pin_${sideTag}`, pinGeo, matSteel);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(sx * L.yokeHalfW, L.pivotY, 0);
    animGroup.add(pin);

    const stud = makeMesh(`yoke_spring_stud_${sideTag}`, studGeo, matAccentMetal);
    stud.rotation.x = Math.PI * 0.5;
    stud.position.set(sx * (L.yokeHalfW * 0.68), L.pivotY + 0.012 * S, L.yokeD * 0.45);
    animGroup.add(stud);
  }
  trunnionGeo.dispose();
  pinGeo.dispose();
  studGeo.dispose();

  // 2. Cant Saddle & Top Picatinny Quick-Detach Rail Clamp
  const cantPivot = markNamedPart(mountPivotAtLocal('cant_pivot', animGroup, [0, L.hubY, 0], {
    role: 'cant_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-18, 18] }
  }));

  const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, L.railD, 0.007 * S, 2, 2.5));
  const railBase = markNamedPart(makeMesh('bipod_rail_base', railBaseGeo, matBody));
  railBase.position.set(0, L.railH * 0.5 + 0.004 * S, 0.006 * S);
  cantPivot.add(railBase);
  railBaseGeo.dispose();

  const channelGeo = makeRecessedPanel(L.railW * 0.80, L.railSlotH, L.railD * 0.90, 0.010 * S, L.railSlotH * 0.65, 0.004 * S, { upAxis: '+y' });
  const channelMesh = markNamedPart(makeMesh('bipod_picatinny_channel', channelGeo, matSteel));
  channelMesh.position.set(0, L.railH + L.railSlotH * 0.5 + 0.001 * S, 0.006 * S);
  cantPivot.add(channelMesh);
  channelGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW * 0.54, 0.009 * S, 0.014 * S, 0.002 * S, 1, 3.0));
  for (const [idx, lz] of [[1, -0.040 * S], [2, 0.006 * S], [3, 0.052 * S]]) {
    const lug = makeMesh(`rail_recoil_lug_${idx}`, lugGeo, matAccentMetal);
    lug.position.set(0, L.railH + L.railSlotH * 0.42 + 0.002 * S, lz);
    cantPivot.add(lug);
  }
  lugGeo.dispose();

  // Left-side (+X) Asymmetric Quick-Detach Throw Lever
  const camGeo = makeLatheProfile([
    [0, -0.012 * S], [0.013 * S, -0.012 * S], [0.014 * S, 0.012 * S], [0, 0.012 * S]
  ], 12);
  const qdCam = makeMesh('qd_lever_cam', camGeo, matSteel);
  qdCam.rotation.z = Math.PI * 0.5;
  qdCam.position.set(L.railW * 0.5 + 0.005 * S, L.railH * 0.58 + 0.004 * S, 0.018 * S);
  cantPivot.add(qdCam);
  camGeo.dispose();

  const leverPts = [
    [-0.010 * S, -0.009 * S], [0.068 * S, -0.012 * S], [0.078 * S, 0.0],
    [0.068 * S, 0.014 * S], [-0.010 * S, 0.010 * S]
  ];
  const leverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leverPts, 0.014 * S, 0.003 * S, {
    axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2
  }), 0.14);
  const qdLever = markNamedPart(makeMesh('qd_throw_lever', leverGeo, matAccentMetal));
  qdLever.position.set(L.railW * 0.5 + 0.015 * S, L.railH * 0.58 + 0.004 * S, -0.012 * S);
  qdLever.rotation.y = Math.PI;
  cantPivot.add(qdLever);
  leverGeo.dispose();

  const thumbPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.026 * S, 0.005 * S, 2, 2.4));
  const qdThumb = makeMesh('qd_lever_pad', thumbPadGeo, matRubber);
  qdThumb.position.set(L.railW * 0.5 + 0.018 * S, L.railH * 0.58 + 0.004 * S, -0.072 * S);
  cantPivot.add(qdThumb);
  thumbPadGeo.dispose();

  // Right-side (-X) Clamping Jaw, Dual Hex Bolts & Spec Plate Decal
  const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.railH * 0.86, L.railD * 0.78, 0.004 * S, 2, 2.6));
  const clampJaw = makeMesh('rail_clamp_jaw', jawGeo, matSteel);
  clampJaw.position.set(-L.railW * 0.5 - 0.004 * S, L.railH * 0.56 + 0.004 * S, 0.006 * S);
  cantPivot.add(clampJaw);
  jawGeo.dispose();

  const hexBoltGeo = makeFaceted(new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, 0.010 * S, 6));
  for (const [bIdx, bz] of [[1, -0.032 * S], [2, 0.044 * S]]) {
    const bolt = makeMesh(`clamp_hex_bolt_${bIdx}`, hexBoltGeo, matAccentMetal);
    bolt.rotation.z = Math.PI * 0.5;
    bolt.position.set(-L.railW * 0.5 - 0.012 * S, L.railH * 0.56 + 0.004 * S, bz);
    cantPivot.add(bolt);
  }
  hexBoltGeo.dispose();

  const specDecalMat = makeCanvasDecal('mat_bipod_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.accentMetal;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MK7 BIPOD', w * 0.5, h * 0.38, w - 32);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(28, h * 0.66, w - 56, 12);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.20 });
  mountSurfaceDecal('bipod_spec_plate', clampJaw, specDecalMat, [0.072 * S, 0.020 * S], {
    face: '-x',
    surfaceOffset: 0.0045 * S,
    parent: cantPivot
  });

  // Rear (-Z) Cant Tension Wheel & Tritium Bubble Level (Back 3/4 + Top-Down Focal Detail)
  makeStrutBetween('cant_tension_shaft',
    [0, L.railH * 0.45 + 0.004 * S, -L.railD * 0.44],
    [0, L.railH * 0.45 + 0.004 * S, -L.railD * 0.5 - 0.036 * S],
    0.008 * S, matSteel, { parent: cantPivot, embed: 0.006 * S, radialSeg: 10 }
  );

  const knobGeo = makeLatheProfile([
    [0, -0.016 * S], [L.rKnob * 0.72, -0.016 * S], [L.rKnob, -0.010 * S],
    [L.rKnob * 0.94, 0], [L.rKnob, 0.010 * S], [L.rKnob * 0.72, 0.016 * S], [0, 0.016 * S]
  ], 16);
  const cantKnob = markNamedPart(makeMesh('cant_tension_knob', knobGeo, matKnurl));
  cantKnob.rotation.x = Math.PI * 0.5;
  cantKnob.position.set(0, L.railH * 0.45 + 0.004 * S, -L.railD * 0.5 - 0.034 * S);
  cantPivot.add(cantKnob);
  knobGeo.dispose();

  const levelBoxGeo = makeRecessedPanel(0.036 * S, 0.014 * S, 0.018 * S, 0.004 * S, 0.008 * S, 0.002 * S, { upAxis: '+y' });
  const levelHousing = markNamedPart(makeMesh('bubble_level_housing', levelBoxGeo, matBody));
  levelHousing.position.set(0, L.railH + 0.006 * S, -L.railD * 0.48);
  cantPivot.add(levelHousing);
  levelBoxGeo.dispose();

  const tritiumGeo = makeRoundedBox(0.024 * S, 0.006 * S, 0.007 * S, 0.002 * S, 1, 2.4);
  const tritiumCore = makeMesh('bubble_level_tritium', tritiumGeo, matTritium, false);
  tritiumCore.position.set(0, L.railH + 0.008 * S, -L.railD * 0.48);
  cantPivot.add(tritiumCore);
  tritiumGeo.dispose();

  const vialGlassGeo = makeRoundedBox(0.028 * S, 0.004 * S, 0.010 * S, 0.0015 * S, 1, 2.4);
  const vialGlass = makeMesh('bubble_level_glass', vialGlassGeo, matVialGlass, false);
  vialGlass.position.set(0, L.railH + 0.013 * S, -L.railD * 0.48);
  cantPivot.add(vialGlass);
  vialGlassGeo.dispose();

  // 3. Articulated Folding & Telescoping Legs (Left +X / Right -X)
  const upperTubeGeo = makeLatheProfile([
    [0, 0.016 * S], [L.rUpper * 1.18, 0.016 * S], [L.rUpper * 1.24, 0.006 * S],
    [L.rUpper * 1.04, -0.014 * S], [L.rUpper, -0.026 * S],
    [L.rUpper, -L.upperLen + 0.020 * S], [L.rUpper * 1.18, -L.upperLen + 0.014 * S],
    [L.rUpper * 1.18, -L.upperLen], [0, -L.upperLen]
  ], 16);

  const gripSleeveGeo = makeLatheProfile([
    [0, -L.upperLen * 0.24], [L.rUpper * 1.14, -L.upperLen * 0.24],
    [L.rUpper * 1.18, -L.upperLen * 0.34], [L.rUpper * 1.12, -L.upperLen * 0.46],
    [L.rUpper * 1.18, -L.upperLen * 0.58], [L.rUpper * 1.14, -L.upperLen * 0.68],
    [0, -L.upperLen * 0.68]
  ], 16);

  const lockCollarGeo = makeLatheProfile([
    [0, -L.upperLen + 0.024 * S], [L.rUpper * 1.28, -L.upperLen + 0.024 * S],
    [L.rUpper * 1.32, -L.upperLen + 0.012 * S], [L.rUpper * 1.26, -L.upperLen - 0.004 * S],
    [0, -L.upperLen - 0.004 * S]
  ], 16);

  const springPts = [[0, 0.010 * S]];
  const springCoils = 7;
  const springSpan = L.upperLen * 0.48;
  for (let ci = 0; ci <= springCoils * 2; ci++) {
    const t = ci / (springCoils * 2);
    const y = 0.008 * S - t * springSpan;
    const r = ci % 2 === 0 ? L.rSpring : L.rSpring * 0.64;
    springPts.push([r, y]);
  }
  springPts.push([0, 0.008 * S - springSpan - 0.004 * S]);
  const springGeo = makeLatheProfile(springPts, 10);

  const lowerShaftPts = [[0, 0.016 * S], [L.rLower, 0.016 * S]];
  for (let ni = 1; ni <= 4; ni++) {
    const ny = -L.lowerLen * (0.16 * ni);
    lowerShaftPts.push([L.rLower, ny + 0.004 * S]);
    lowerShaftPts.push([L.rLower * 0.78, ny]);
    lowerShaftPts.push([L.rLower, ny - 0.004 * S]);
  }
  lowerShaftPts.push([L.rLower, -L.lowerLen], [0, -L.lowerLen]);
  const lowerShaftGeo = makeLatheProfile(lowerShaftPts, 14);

  const rubberFootGeo = makeLatheProfile([
    [0, 0.006 * S], [L.rLower * 1.35, 0.006 * S], [L.rFoot * 0.88, -0.008 * S],
    [L.rFoot, -0.018 * S], [L.rFoot * 0.92, -0.026 * S], [L.rFoot * 1.02, -0.032 * S],
    [L.rFoot * 0.86, -L.footH], [0, -L.footH]
  ], 16);

  const spikeBaseGeo = makeLatheProfile([
    [0, 0.008 * S], [L.rLower * 1.35, 0.008 * S], [L.rFoot * 1.08, -0.008 * S],
    [L.rFoot * 1.08, -0.016 * S], [L.rLower * 0.90, -0.020 * S],
    [0.003 * S, -L.footH], [0, -L.footH]
  ], 14);

  const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0], [0.016 * S, -0.006 * S], [0.022 * S, -0.028 * S], [0.010 * S, -0.020 * S], [0, -0.012 * S]
  ], 0.006 * S, 0.0015 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }), 0.14);

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.016 * S, 0.014 * S, 0.003 * S, 1, 2.5));
  const lugBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.014 * S, 0.022 * S, 0.003 * S, 1, 2.5));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';

    const legPivot = markNamedPart(mountPivotAtLocal(`leg_${sideTag}_pivot`, animGroup, [sx * L.yokeHalfW, L.pivotY, 0], {
      role: 'leg_fold_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-86, 0] },
      defaultOpenRatio: foldAmount
    }));

    const legOffset = makeOffsetGroup(legPivot, `leg_${sideTag}_fold_offset`, {
      rot: [-L.foldRad, 0, sx * L.splayRad]
    });

    const upperMesh = markNamedPart(makeMesh(`leg_upper_${sideTag}`, upperTubeGeo, matBody));
    legOffset.add(upperMesh);

    const sleeveMesh = makeMesh(`leg_grip_sleeve_${sideTag}`, gripSleeveGeo, matRubber);
    legOffset.add(sleeveMesh);

    const collarMesh = makeMesh(`leg_lock_collar_${sideTag}`, lockCollarGeo, matAccentMetal);
    legOffset.add(collarMesh);

    const releaseBtn = makeMesh(`leg_release_btn_${sideTag}`, btnGeo, matSteel);
    releaseBtn.position.set(sx * (L.rUpper * 1.15), -L.upperLen + 0.008 * S, 0);
    legOffset.add(releaseBtn);

    const springLug = makeMesh(`leg_spring_lug_${sideTag}`, lugBracketGeo, matAccentMetal);
    springLug.position.set(0, -L.upperLen * 0.48, L.rUpper + 0.005 * S);
    legOffset.add(springLug);

    const springMesh = markNamedPart(makeMesh(`leg_return_spring_${sideTag}`, springGeo, matSteel));
    springMesh.position.set(0, -0.004 * S, L.rUpper + 0.009 * S);
    legOffset.add(springMesh);

    const extPivot = markNamedPart(mountPivotAtLocal(`leg_ext_${sideTag}_pivot`, legOffset, [0, -L.upperLen * 0.88, 0], {
      role: 'leg_extension',
      kind: 'prismatic_slide',
      axes: ['y'],
      limitsMeters: { y: [-L.maxSlide, 0] },
      defaultOpenRatio: 0
    }));

    const lowerMesh = markNamedPart(makeMesh(`leg_lower_${sideTag}`, lowerShaftGeo, matSteel));
    extPivot.add(lowerMesh);

    if (hasSpikedFeet) {
      const spikeBase = markNamedPart(makeMesh(`leg_spike_foot_${sideTag}`, spikeBaseGeo, matSteel));
      spikeBase.position.set(0, -L.lowerLen, 0);
      extPivot.add(spikeBase);

      for (let ti = 0; ti < 3; ti++) {
        const ang = (ti * Math.PI * 2) / 3 + (sx > 0 ? 0.35 : -0.35);
        const talon = makeMesh(`leg_claw_${sideTag}_${ti + 1}`, clawGeo, matBody);
        talon.position.set(Math.cos(ang) * L.rLower * 0.9, -L.lowerLen - 0.010 * S, Math.sin(ang) * L.rLower * 0.9);
        talon.rotation.y = -ang;
        extPivot.add(talon);
      }
    } else {
      const podFoot = markNamedPart(makeMesh(`leg_rubber_foot_${sideTag}`, rubberFootGeo, matRubber));
      podFoot.position.set(0, -L.lowerLen, 0);
      extPivot.add(podFoot);
    }
  }

  upperTubeGeo.dispose();
  gripSleeveGeo.dispose();
  lockCollarGeo.dispose();
  springGeo.dispose();
  lowerShaftGeo.dispose();
  rubberFootGeo.dispose();
  spikeBaseGeo.dispose();
  clawGeo.dispose();
  btnGeo.dispose();
  lugBracketGeo.dispose();

  // 4. Sockets & Analytical Colliders
  addSocket('pickup_center', animGroup, [0, L.pivotY * 0.65, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('underbarrel_slot', cantPivot, [0, L.railH + L.railSlotH, 0.006 * S], [0, 0, 0], {
    accepts: ['weapon_ranged']
  });

  addAutoCollider(animGroup, {
    name: 'col_bipod_bounds',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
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