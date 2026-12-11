// Asset: hanging_bare_lightbulb_string | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Grounded dual-post festoon string light with catenary cable, bare ST64 Edison bulbs, glowing filaments, and dimmer junction box.

export const meta = {
  id: 'hanging_bare_lightbulb_string',
  name: 'Hanging Bare Lightbulb String',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.6,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_emitter', 'night_toggle', 'customizable_colorway'],
  sceneTags: ['lighting', 'bulb', 'string_lights', 'festoon', 'bistro', 'workshop', 'patio'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Center ground space beneath the overhead festoon light arch',
    snap_left: 'Left post anchor point for chaining adjacent string light spans',
    snap_right: 'Right post anchor point for chaining adjacent string light spans',
    center_hang: 'Lowest catenary midpoint for hanging pennants, lanterns, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_bistro',
      options: ['warm_bistro', 'industrial_workshop', 'festival_carnival']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spanWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.2,
      max: 3.6,
      step: 0.2
    },
    bulbCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasWireCages: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      label: 'Warm Bistro Bare String',
      values: { colorway: 'warm_bistro', accentColor: '', spanWidth: 2.8, bulbCount: 5, hasWireCages: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 3-Bulb Span',
      values: { colorway: 'industrial_workshop', accentColor: '', spanWidth: 2.2, bulbCount: 3, hasWireCages: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Festival 7-Bulb Caged',
      values: { colorway: 'festival_carnival', accentColor: '', spanWidth: 3.6, bulbCount: 7, hasWireCages: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Bistro Warm Glow',
      values: { colorway: 'warm_bistro', accentColor: '#FF9E2C', spanWidth: 3.0, bulbCount: 6, hasWireCages: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Workshop Caged 4-Bulb',
      values: { colorway: 'industrial_workshop', accentColor: '#00E5FF', spanWidth: 2.6, bulbCount: 4, hasWireCages: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_patio_lantern',
    'wall_mounted_cage_sconce',
    'wooden_bistro_cafe_table',
    'industrial_power_junction_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_bistro', 'industrial_workshop', 'festival_carnival'], 'warm_bistro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spanWidth = clamp(options.spanWidth, 2.2, 3.6, 2.8);
  const bulbCount = clampInt(options.bulbCount, 3, 7, 5);
  const hasWireCages = Boolean(options.hasWireCages);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, spanWidth, bulbCount, hasWireCages, nightMode, scale: scaleVal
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
    warm_bistro: {
      plinth: '#6D747E',
      post: '#8A5B36',
      iron: '#363D46',
      brass: '#D4A24C',
      cable: '#2B3038',
      glass: '#FFF4DC',
      filament: '#FFB347',
      box: '#48525E',
      led: '#3FB950'
    },
    industrial_workshop: {
      plinth: '#5B626B',
      post: '#47505A',
      iron: '#2C3138',
      brass: '#C68B3C',
      cable: '#23272E',
      glass: '#E6F4FA',
      filament: '#FFE08A',
      box: '#C87D28',
      led: '#00E5FF'
    },
    festival_carnival: {
      plinth: '#7A7D85',
      post: '#9B4138',
      iron: '#3A3E4A',
      brass: '#E2B44B',
      cable: '#2E323B',
      glass: '#FFF6E5',
      filament: '#FF9E2C',
      box: '#2F6FD6',
      led: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_bistro;
  const glowHex = resolveHex(accentColor, pal.filament);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const spanW = spanWidth * S;
  const halfSpan = spanW * 0.5;
  const postH = 2.52 * S;
  const plinthH = 0.22 * S;
  const plinthW = 0.34 * S;
  const rPostBot = 0.056 * S;
  const rPostTop = 0.044 * S;
  const armReach = 0.14 * S;
  const hookY = postH - 0.15 * S;
  const hookX = halfSpan - armReach;
  const cableSag = 0.36 * S;
  const rCable = 0.012 * S;
  const dropLen = 0.105 * S;
  const rSocket = 0.030 * S;
  const socketH = 0.058 * S;
  const rBulb = 0.062 * S;
  const bulbH = 0.142 * S;
  const junctionY = 1.16 * S;
  const boxW = 0.18 * S;
  const boxH = 0.23 * S;
  const boxD = 0.095 * S;

  const L = strictLayout({
    S, spanW, halfSpan, postH, plinthH, plinthW,
    rPostBot, rPostTop, armReach, hookY, hookX, cableSag,
    rCable, dropLen, rSocket, socketH, rBulb, bulbH,
    junctionY, boxW, boxH, boxD, bulbCount, hasWireCages
  });

  const matPlinth = makeMat('mat_light_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.02, microKind: 'stone'
  });
  const matPost = makeMat('mat_light_post', 'wood_natural', {
    color: pal.post, roughness: colorway === 'industrial_workshop' ? 0.56 : 0.74,
    metalness: colorway === 'industrial_workshop' ? 0.22 : 0.03,
    microKind: colorway === 'industrial_workshop' ? 'metal' : 'wood'
  });
  const matIron = makeMat('mat_light_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_light_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCable = makeMat('mat_light_cable', 'secondary_trim', {
    color: pal.cable, roughness: 0.68, metalness: 0.04, microKind: 'rubber'
  });
  const matBox = makeMat('mat_light_box', 'primary_surface', {
    color: pal.box, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.52,
    microKind: 'panel_lines'
  });
  const matGlass = makeMat('mat_light_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: nightMode ? 0.44 : 0.36,
    side: THREE.FrontSide,
    depthWrite: false,
    renderOrder: 6
  });
  const matFilament = makeMat('mat_light_filament', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.85 : 0.35,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_light_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.16,
    metalness: 0.08,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.50 : 0.25,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.25,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_bistro;
    const gHex = rHex(applied.accentColor, p.filament);
    const lHex = rHex(applied.accentColor, p.led);
    const isNight = Boolean(applied.nightMode);
    if (matByName.mat_light_plinth) matByName.mat_light_plinth.color.set(p.plinth);
    if (matByName.mat_light_post) matByName.mat_light_post.color.set(p.post);
    if (matByName.mat_light_iron) matByName.mat_light_iron.color.set(p.iron);
    if (matByName.mat_light_brass) matByName.mat_light_brass.color.set(p.brass);
    if (matByName.mat_light_cable) matByName.mat_light_cable.color.set(p.cable);
    if (matByName.mat_light_box) matByName.mat_light_box.color.set(p.box);
    if (matByName.mat_light_glass) {
      matByName.mat_light_glass.color.set(p.glass);
      matByName.mat_light_glass.opacity = isNight ? 0.44 : 0.36;
    }
    if (matByName.mat_light_filament) {
      matByName.mat_light_filament.color.set(gHex);
      setDayEmissive(matByName.mat_light_filament, gHex, 0.35);
      setNightEmissive(matByName.mat_light_filament, gHex, 1.85);
    }
    if (matByName.mat_light_led) {
      matByName.mat_light_led.color.set(lHex);
      setDayEmissive(matByName.mat_light_led, lHex, 0.25);
      setNightEmissive(matByName.mat_light_led, lHex, 1.50);
    }
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const segRing = lodSeg(14, 10);

  const plinthPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, 0.055 * S, L.plinthW, 0.014 * S, 2, smoothVal));
  const plinthCoreGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.145 * S, 0],
    [0.145 * S, 0.045 * S],
    [0.120 * S, 0.075 * S],
    [0.105 * S, 0.145 * S],
    [0.082 * S, 0.175 * S],
    [0, 0.175 * S]
  ], lodSeg(12, 8)));

  const postShaftGeo = makeLatheProfile([
    [0, 0],
    [L.rPostBot * 1.32, 0],
    [L.rPostBot * 1.32, 0.042 * S],
    [L.rPostBot * 1.06, 0.072 * S],
    [L.rPostBot, 0.14 * S],
    [L.rPostBot * 0.94, L.postH * 0.48],
    [L.rPostTop * 1.18, L.postH * 0.50],
    [L.rPostTop * 1.18, L.postH * 0.525],
    [L.rPostTop * 0.98, L.postH * 0.545],
    [L.rPostTop, L.postH - 0.24 * S],
    [L.rPostTop * 1.28, L.postH - 0.20 * S],
    [L.rPostTop * 1.28, L.postH - 0.16 * S],
    [L.rPostTop * 0.92, L.postH - 0.13 * S],
    [L.rPostTop * 0.85, L.postH - 0.06 * S],
    [L.rPostTop * 0.56, L.postH - 0.015 * S],
    [0, L.postH]
  ], segRing);

  const anchorBoltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.018 * S, 0.016 * S],
    [0.012 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 6));

  const bandCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPostTop * 1.40, 0],
    [L.rPostTop * 1.40, 0.055 * S],
    [0, 0.055 * S]
  ], segRing));

  const eyeBoltGeo = new THREE.TorusGeometry(0.026 * S, 0.0085 * S, 8, 14);
  const turnbuckleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.042 * S],
    [0.016 * S, -0.042 * S],
    [0.021 * S, -0.022 * S],
    [0.021 * S, 0.022 * S],
    [0.016 * S, 0.042 * S],
    [0, 0.042 * S]
  ], 8));

  const postGroups = [];
  for (const [sideIdx, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.halfSpan;
    const pGroup = markNamedPart(makeGroup(`support_post_${tag}`));
    pGroup.position.set(px, 0, 0);
    animGroup.add(pGroup);
    postGroups.push(pGroup);

    const pad = makeMesh(`post_plinth_pad_${tag}`, plinthPadGeo, matIron);
    pad.position.set(0, 0.0275 * S, 0);
    pGroup.add(pad);

    const plinth = makeMesh(`post_plinth_core_${tag}`, plinthCoreGeo, matPlinth);
    plinth.position.set(0, 0.045 * S, 0);
    pGroup.add(plinth);

    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`post_bolt_${tag}_${bx > 0 ? 'p' : 'n'}_${bz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matBrass);
        bolt.position.set(bx * 0.125 * S, 0.050 * S, bz * 0.125 * S);
        pGroup.add(bolt);
      }
    }

    const shaft = markNamedPart(makeMesh(`post_shaft_${tag}`, postShaftGeo, matPost));
    shaft.position.set(0, L.plinthH - 0.025 * S, 0);
    shaft.rotation.z = (rand() - 0.5) * 0.014 * (sideIdx === 0 ? 1 : -1);
    pGroup.add(shaft);

    const collar = makeMesh(`post_arm_collar_${tag}`, bandCollarGeo, matIron);
    collar.position.set(0, L.hookY - 0.022 * S, 0);
    pGroup.add(collar);

    const inward = -sx;
    makeStrutBetween(
      `post_bracket_arm_${tag}`,
      [0, L.hookY + 0.008 * S, 0],
      [inward * (L.armReach + 0.015 * S), L.hookY + 0.008 * S, 0],
      [0.018 * S, 0.015 * S],
      matIron,
      { embedA: 0.02 * S, embedB: 0.006 * S, radialSeg: 8, parent: pGroup }
    );

    const braceGeo = makeTaperedTube([
      [0, L.hookY - 0.19 * S, 0],
      [inward * L.armReach * 0.42, L.hookY - 0.11 * S, 0],
      [inward * L.armReach * 0.82, L.hookY - 0.01 * S, 0]
    ], [0.015 * S, 0.013 * S, 0.012 * S], 10, 8);
    const brace = makeMesh(`post_bracket_brace_${tag}`, braceGeo, matIron);
    pGroup.add(brace);
    braceGeo.dispose();

    const eyeBolt = makeMesh(`post_eyebolt_${tag}`, eyeBoltGeo, matBrass);
    eyeBolt.position.set(inward * L.armReach, L.hookY - 0.018 * S, 0);
    pGroup.add(eyeBolt);
  }

  plinthPadGeo.dispose();
  plinthCoreGeo.dispose();
  postShaftGeo.dispose();
  anchorBoltGeo.dispose();
  bandCollarGeo.dispose();
  eyeBoltGeo.dispose();

  // Hero asymmetric junction/dimmer box mounted on the left (+X) post
  const leftPostGroup = postGroups[1];
  const jBoxGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.022 * S, 0.018 * S, 0.009 * S, { upAxis: '+z' });
  const jBox = markNamedPart(makeMesh('dimmer_junction_box', jBoxGeo, matBox));
  jBox.position.set(0, L.junctionY, L.rPostBot + L.boxD * 0.42);
  leftPostGroup.add(jBox);
  jBoxGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPostBot * 2.45, 0.028 * S, L.rPostBot * 2.35, 0.008 * S, 1, 2.5));
  for (const [si, sy] of [-0.072 * S, 0.072 * S].entries()) {
    const strap = makeMesh(`junction_mount_strap_${si + 1}`, strapGeo, matIron);
    strap.position.set(0, L.junctionY + sy, 0);
    leftPostGroup.add(strap);
  }
  strapGeo.dispose();

  const matPanelDecal = makeCanvasDecal('mat_dimmer_panel_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FESTOON 24V', w * 0.5, 48, w - 40);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.56, 48, Math.PI * 0.75, Math.PI * 2.25);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6EEF8';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('DIMMER', w * 0.5, h - 26, w - 44);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.20, transparent: false });

  mountSurfaceDecal('dimmer_panel_face', jBox, matPanelDecal, [L.boxW * 0.72, L.boxH * 0.74], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.018 * S,
    surfaceOffset: 0.0045 * S,
    parent: leftPostGroup
  });

  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.026 * S, 0.020 * S],
    [0.020 * S, 0.028 * S],
    [0, 0.028 * S]
  ], 10));
  const dimmerKnob = makeMesh('dimmer_rotary_knob', knobGeo, matBrass);
  dimmerKnob.rotation.x = Math.PI * 0.5;
  dimmerKnob.position.set(0, L.junctionY - 0.015 * S, L.rPostBot + L.boxD * 0.82);
  leftPostGroup.add(dimmerKnob);
  knobGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  const pilotLed = makeMesh('dimmer_pilot_led', ledGeo, matLed, false);
  pilotLed.position.set(0.044 * S, L.junctionY + 0.064 * S, L.rPostBot + L.boxD * 0.80);
  leftPostGroup.add(pilotLed);
  ledGeo.dispose();

  // Conduit tube from dimmer box up to the left festoon anchor + coiled power cord at base
  const conduitGeo = makeTaperedTube([
    [0, L.junctionY + L.boxH * 0.45, L.rPostBot + 0.026 * S],
    [0, L.junctionY + L.boxH * 0.72, L.rPostBot + 0.016 * S],
    [-0.022 * S, L.hookY - 0.32 * S, L.rPostTop + 0.012 * S],
    [-L.armReach * 0.55, L.hookY - 0.04 * S, 0.012 * S],
    [-L.armReach, L.hookY - 0.02 * S, 0]
  ], [0.012 * S, 0.011 * S, 0.011 * S, 0.010 * S, 0.010 * S], 18, 8);
  const conduitMesh = markNamedPart(makeMesh('power_feed_conduit', conduitGeo, matCable));
  leftPostGroup.add(conduitMesh);
  conduitGeo.dispose();

  const lowerFeedGeo = makeTaperedTube([
    [0, L.junctionY - L.boxH * 0.45, L.rPostBot + 0.024 * S],
    [0.025 * S, 0.62 * S, L.rPostBot + 0.016 * S],
    [0.045 * S, 0.24 * S, L.rPostBot + 0.030 * S],
    [0.105 * S, 0.068 * S, 0.082 * S]
  ], [0.011 * S, 0.011 * S, 0.011 * S, 0.011 * S], 14, 8);
  leftPostGroup.add(makeMesh('lower_power_cord', lowerFeedGeo, matCable));
  lowerFeedGeo.dispose();

  const coilMesh = makeMesh('base_cord_coil', new THREE.TorusGeometry(0.052 * S, 0.011 * S, 8, 16), matCable);
  coilMesh.rotation.x = Math.PI * 0.5;
  coilMesh.position.set(0.115 * S, 0.066 * S, 0.092 * S);
  leftPostGroup.add(coilMesh);

  // Main catenary festoon cable between left and right eye-bolts
  const evalCablePoint = (t) => {
    const x = -L.hookX + 2 * L.hookX * t;
    const y = L.hookY - 0.022 * S - 4 * L.cableSag * t * (1 - t);
    return [x, y, 0];
  };

  const cableSamples = 20;
  const cablePts = [];
  for (let i = 0; i <= cableSamples; i++) {
    cablePts.push(evalCablePoint(i / cableSamples));
  }
  const mainCableGeo = makeTaperedTube(cablePts, L.rCable, lodSeg(28, 18), 8);
  const mainCable = markNamedPart(makeMesh('festoon_main_cable', mainCableGeo, matCable));
  animGroup.add(mainCable);
  mainCableGeo.dispose();

  // Twin tension turnbuckles near each post eye-bolt
  for (const [ti, tPos] of [0.045, 0.955].entries()) {
    const pA = evalCablePoint(tPos - 0.015);
    const pB = evalCablePoint(tPos + 0.015);
    const tb = makeMesh(`cable_turnbuckle_${ti === 0 ? 'r' : 'l'}`, turnbuckleGeo, matBrass);
    tb.position.set((pA[0] + pB[0]) * 0.5, (pA[1] + pB[1]) * 0.5, 0);
    tb.rotation.z = Math.atan2(pB[1] - pA[1], pB[0] - pA[0]) - Math.PI * 0.5;
    animGroup.add(tb);
  }
  turnbuckleGeo.dispose();

  // Shared geometries for bare lightbulb assemblies
  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.026 * S],
    [0.019 * S, -0.026 * S],
    [0.024 * S, -0.008 * S],
    [0.024 * S, 0.016 * S],
    [0.018 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 10));

  const socketGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.015 * S, 0],
    [0.022 * S, -0.010 * S],
    [L.rSocket * 0.92, -0.018 * S],
    [L.rSocket * 1.06, -0.028 * S],
    [L.rSocket * 0.95, -0.036 * S],
    [L.rSocket * 1.08, -0.046 * S],
    [L.rSocket * 1.02, -L.socketH],
    [0, -L.socketH]
  ], lodSeg(14, 10)));

  const bulbGlassGeo = makeLatheProfile([
    [0, 0.006 * S],
    [L.rSocket * 0.88, 0.006 * S],
    [L.rSocket * 0.94, -0.016 * S],
    [L.rBulb * 0.72, -0.042 * S],
    [L.rBulb * 0.98, -0.072 * S],
    [L.rBulb * 1.02, -0.098 * S],
    [L.rBulb * 0.84, -0.124 * S],
    [L.rBulb * 0.44, -0.138 * S],
    [0, -L.bulbH]
  ], lodSeg(16, 12));

  const stemGeo = makeLatheProfile([
    [0, 0.004 * S],
    [0.011 * S, 0.004 * S],
    [0.008 * S, -0.042 * S],
    [0.012 * S, -0.056 * S],
    [0, -0.058 * S]
  ], 8);

  const filamentGeo = makeTaperedTube([
    [-0.014 * S, -0.044 * S, 0],
    [-0.024 * S, -0.078 * S, 0.004 * S],
    [-0.012 * S, -0.108 * S, 0],
    [0, -0.114 * S, -0.004 * S],
    [0.012 * S, -0.108 * S, 0],
    [0.024 * S, -0.078 * S, 0.004 * S],
    [0.014 * S, -0.044 * S, 0]
  ], 0.0052 * S, 14, 6);

  const cageRingGeo = new THREE.TorusGeometry(L.rBulb * 1.18, 0.0055 * S, 6, 14);
  const cageRibGeo = makeTaperedTube([
    [L.rSocket * 1.04, 0.008 * S, 0],
    [L.rBulb * 1.24, -0.055 * S, 0],
    [L.rBulb * 1.22, -0.108 * S, 0],
    [L.rBulb * 0.65, -L.bulbH - 0.018 * S, 0],
    [0, -L.bulbH - 0.024 * S, 0]
  ], 0.0055 * S, 12, 6);

  const spanGroup = makeGroup('festoon_bulbs_span');
  animGroup.add(spanGroup);

  const tStart = 0.14;
  const tEnd = 0.86;
  for (let i = 0; i < L.bulbCount; i++) {
    const u = L.bulbCount > 1 ? i / (L.bulbCount - 1) : 0.5;
    const t = tStart + (tEnd - tStart) * u;
    const [cx, cy] = evalCablePoint(t);
    const bulbIndex = i + 1;
    const bGroup = makeGroup(`bulb_assembly_${bulbIndex}`);
    bGroup.position.set(cx, cy, 0);
    bGroup.rotation.z = (rand() - 0.5) * 0.05;
    spanGroup.add(bGroup);

    const ferrule = makeMesh(`bulb_ferrule_${bulbIndex}`, ferruleGeo, matCable);
    bGroup.add(ferrule);

    const cordLen = L.dropLen + (i % 2 === 0 ? 0.010 * S : -0.008 * S);
    const dropGeo = makeTaperedTube([
      [0, -0.014 * S, 0],
      [0, -cordLen * 0.5, 0],
      [0, -cordLen - 0.010 * S, 0]
    ], 0.0095 * S, 6, 8);
    bGroup.add(makeMesh(`bulb_drop_cord_${bulbIndex}`, dropGeo, matCable));
    dropGeo.dispose();

    const sockY = -cordLen;
    const sock = makeMesh(`bulb_socket_${bulbIndex}`, socketGeo, matBrass);
    sock.position.set(0, sockY, 0);
    bGroup.add(sock);

    const bulbTopY = sockY - L.socketH + 0.006 * S;
    const stem = makeMesh(`bulb_stem_${bulbIndex}`, stemGeo, matIron, false);
    stem.position.set(0, bulbTopY, 0);
    bGroup.add(stem);

    const filament = makeMesh(`bulb_filament_${bulbIndex}`, filamentGeo, matFilament, false);
    filament.position.set(0, bulbTopY, 0);
    filament.rotation.y = (i * 0.85) % Math.PI;
    bGroup.add(filament);

    const glass = makeMesh(`bulb_glass_${bulbIndex}`, bulbGlassGeo, matGlass, false);
    glass.position.set(0, bulbTopY, 0);
    bGroup.add(glass);

    if (L.hasWireCages) {
      const cageRing = makeMesh(`bulb_cage_ring_${bulbIndex}`, cageRingGeo, matIron);
      cageRing.rotation.x = Math.PI * 0.5;
      cageRing.position.set(0, bulbTopY - 0.088 * S, 0);
      bGroup.add(cageRing);

      for (let r = 0; r < 4; r++) {
        const rib = makeMesh(`bulb_cage_rib_${bulbIndex}_${r + 1}`, cageRibGeo, matIron);
        rib.position.set(0, bulbTopY, 0);
        rib.rotation.y = (r * Math.PI) * 0.5 + Math.PI * 0.25;
        bGroup.add(rib);
      }
    }
  }

  ferruleGeo.dispose();
  socketGeo.dispose();
  bulbGlassGeo.dispose();
  stemGeo.dispose();
  filamentGeo.dispose();
  cageRingGeo.dispose();
  cageRibGeo.dispose();

  const midCablePt = evalCablePoint(0.5);
  addSocket('front_entry', animGroup, [0, 0, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('snap_left', animGroup, [L.halfSpan, L.hookY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'prop_small']
  });
  addSocket('snap_right', animGroup, [-L.halfSpan, L.hookY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'prop_small']
  });
  addSocket('center_hang', animGroup, [midCablePt[0], midCablePt[1] - L.dropLen - L.bulbH - 0.05 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(postGroups[0], { name: 'col_post_r', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(postGroups[1], { name: 'col_post_l', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(spanGroup, { name: 'col_festoon_span', type: 'box', parentNode: animGroup, layer: 'prop' });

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