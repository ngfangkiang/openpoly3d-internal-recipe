// Asset: hi_fi_tonearm | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'hi_fi_tonearm',
  name: 'Hi-Fi Turntable Tonearm',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'customizable_colorway', 'audio_hardware'],
  sceneTags: ['retro', 'audio', 'turntable', 'vinyl', 'tonearm', 'hi_fi', 'studio', 'mechanism'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Cartridge mount point under headshell for swappable stylus or audio FX',
    top_stack: 'Front plinth deck mount for record weight, brush, or small studio accessory',
    slot_1: 'Rear RCA phono output port for audio interconnect cables'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_silver',
      options: ['brushed_silver', 'obsidian_dj', 'walnut_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armLength: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.46,
      step: 0.02
    },
    hasCueingDeck: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    cueLiftAmount: {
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
      label: 'Studio Brushed Silver',
      values: { colorway: 'brushed_silver', accentColor: '', armLength: 0.36, hasCueingDeck: true, cueLiftAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Club Arm',
      values: { colorway: 'obsidian_dj', accentColor: '', armLength: 0.28, hasCueingDeck: false, cueLiftAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Long Broadcast Walnut',
      values: { colorway: 'walnut_brass', accentColor: '', armLength: 0.46, hasCueingDeck: true, cueLiftAmount: 0.6, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Night Cueing Booth',
      values: { colorway: 'obsidian_dj', accentColor: '#00E5FF', armLength: 0.38, hasCueingDeck: true, cueLiftAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimal Audiophile Arm',
      values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', armLength: 0.42, hasCueingDeck: false, cueLiftAmount: 0.3, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'vintage_vinyl_record_crate',
    'studio_tube_preamp',
    'direct_drive_turntable_platter',
    'retro_headphone_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_silver', 'obsidian_dj', 'walnut_brass'], 'brushed_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armLength = clamp(options.armLength, 0.28, 0.46, 0.36);
  const hasCueingDeck = options.hasCueingDeck !== undefined ? Boolean(options.hasCueingDeck) : true;
  const cueLiftAmount = clamp(options.cueLiftAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, armLength, hasCueingDeck, cueLiftAmount, nightMode, scale: scaleVal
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
    brushed_silver: {
      plinth: '#4B525E',
      deck: '#323741',
      metal: '#C4CDD8',
      brass: '#D4A24C',
      cartridge: '#C93B4B',
      rubber: '#252930',
      led: '#00E5FF'
    },
    obsidian_dj: {
      plinth: '#2A2F38',
      deck: '#1D2128',
      metal: '#7D8794',
      brass: '#C99B48',
      cartridge: '#2F6FD6',
      rubber: '#191C22',
      led: '#FF3B6B'
    },
    walnut_brass: {
      plinth: '#7A4E2D',
      deck: '#3B281B',
      metal: '#B8C2CC',
      brass: '#E2B24C',
      cartridge: '#3B8C5A',
      rubber: '#292421',
      led: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_silver;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const footH = 0.022 * S;
  const plinthW = 0.24 * S;
  const plinthH = 0.044 * S;
  const plinthD = 0.26 * S;
  const recessDepth = 0.010 * S;
  const deckFloorY = footH + plinthH - recessDepth;
  const gimbalZ = -0.026 * S;
  const rVtaCollar = 0.056 * S;
  const vtaH = 0.042 * S;
  const vtaTopY = deckFloorY + vtaH - 0.004 * S;
  const yokeHalfW = 0.036 * S;
  const yokeH = 0.068 * S;
  const yokeBearingOffsetY = 0.042 * S;
  const armLen = armLength * S;
  const stubLen = 0.116 * S;
  const rWeight = 0.024 * S;
  const rTube = 0.0072 * S;
  const headX = -0.026 * S;
  const headYaw = Math.atan2(-0.030 * S, armLen * 0.22);

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, recessDepth, deckFloorY,
    gimbalZ, rVtaCollar, vtaH, vtaTopY, yokeHalfW, yokeH, yokeBearingOffsetY,
    armLen, stubLen, rWeight, rTube, headX, headYaw, hasCueingDeck
  });

  const isWood = colorway === 'walnut_brass';
  const matPlinth = makeMat('mat_tonearm_plinth', isWood ? 'wood_natural' : 'primary_surface', {
    color: pal.plinth,
    roughness: isWood ? 0.72 : 0.62,
    metalness: isWood ? 0.03 : 0.12,
    microTexture: true,
    microKind: isWood ? 'wood' : 'panel_lines'
  });
  const matDeck = makeMat('mat_tonearm_deck', 'secondary_trim', {
    color: pal.deck,
    roughness: 0.48,
    metalness: 0.24,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matMetal = makeMat('mat_tonearm_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matKnurl = makeMat('mat_tonearm_knurl', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matBrass = makeMat('mat_tonearm_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_tonearm_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matCartridge = makeMat('mat_tonearm_cartridge', 'cloth_accent', {
    color: pal.cartridge,
    roughness: 0.38,
    metalness: 0.10
  });
  const matLed = makeMat('mat_tonearm_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_silver;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_tonearm_plinth) matByName.mat_tonearm_plinth.color.set(p.plinth);
    if (matByName.mat_tonearm_deck) matByName.mat_tonearm_deck.color.set(p.deck);
    if (matByName.mat_tonearm_metal) matByName.mat_tonearm_metal.color.set(p.metal);
    if (matByName.mat_tonearm_knurl) matByName.mat_tonearm_knurl.color.set(p.metal);
    if (matByName.mat_tonearm_brass) matByName.mat_tonearm_brass.color.set(p.brass);
    if (matByName.mat_tonearm_rubber) matByName.mat_tonearm_rubber.color.set(p.rubber);
    if (matByName.mat_tonearm_cartridge) matByName.mat_tonearm_cartridge.color.set(p.cartridge);
    if (matByName.mat_tonearm_led) {
      matByName.mat_tonearm_led.color.set(lHex);
      setDayEmissive(matByName.mat_tonearm_led, lHex, 0.20);
      setNightEmissive(matByName.mat_tonearm_led, lHex, 1.45);
    }
  });

  const plinthGeo = makeRecessedPanel(L.plinthW, L.plinthH, L.plinthD, 0.020 * S, L.recessDepth, 0.008 * S, { upAxis: '+y' });
  const plinthMesh = markNamedPart(makeMesh('tonearm_plinth_base', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const innerDeckGeo = makeRoundedBox(L.plinthW - 0.044 * S, 0.008 * S, L.plinthD - 0.044 * S, 0.003 * S, 1, roleProfile.smoothness);
  const innerDeck = markNamedPart(makeMesh('tonearm_deck_plate', innerDeckGeo, matDeck));
  innerDeck.position.set(0, L.deckFloorY + 0.002 * S, 0);
  animGroup.add(innerDeck);
  innerDeckGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.024 * S, 0.006 * S],
    [0.020 * S, L.footH + 0.005 * S],
    [0, L.footH + 0.005 * S]
  ], 16);
  const footRingGeo = makeLatheProfile([
    [0, 0.007 * S],
    [0.025 * S, 0.007 * S],
    [0.025 * S, 0.014 * S],
    [0, 0.014 * S]
  ], 16);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.plinthW * 0.5 - 0.036 * S);
      const fz = sz * (L.plinthD * 0.5 - 0.036 * S);
      const foot = makeMesh(`isolation_foot_${tag}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);

      const ring = makeMesh(`isolation_ring_${tag}`, footRingGeo, matBrass);
      ring.position.set(fx, 0, fz);
      animGroup.add(ring);
    }
  }
  footGeo.dispose();
  footRingGeo.dispose();

  const rcaBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.024 * S, 0.016 * S, 0.004 * S, 1, 2.4));
  const rcaBlock = markNamedPart(makeMesh('rca_terminal_block', rcaBlockGeo, matDeck));
  rcaBlock.position.set(0, L.footH + L.plinthH * 0.48, -L.plinthD * 0.5 - 0.004 * S);
  animGroup.add(rcaBlock);
  rcaBlockGeo.dispose();

  const rcaJackGeo = makeLatheProfile([
    [0, 0],
    [0.0075 * S, 0],
    [0.0075 * S, 0.012 * S],
    [0.0055 * S, 0.014 * S],
    [0.0055 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 12);
  for (const [ji, jx] of [[1, -0.024 * S], [2, 0.002 * S]]) {
    const jack = makeMesh(`rca_phono_jack_${ji}`, rcaJackGeo, matBrass);
    jack.rotation.x = -Math.PI / 2;
    jack.position.set(jx, L.footH + L.plinthH * 0.48, -L.plinthD * 0.5 - 0.008 * S);
    animGroup.add(jack);
  }
  rcaJackGeo.dispose();

  const gndPostGeo = makeLatheProfile([
    [0, 0],
    [0.0055 * S, 0],
    [0.0065 * S, 0.009 * S],
    [0.0065 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 10);
  const gndPost = makeMesh('ground_thumb_screw', gndPostGeo, matKnurl);
  gndPost.rotation.x = -Math.PI / 2;
  gndPost.position.set(0.028 * S, L.footH + L.plinthH * 0.48, -L.plinthD * 0.5 - 0.008 * S);
  animGroup.add(gndPost);
  gndPostGeo.dispose();

  const matNameplate = makeCanvasDecal('mat_tonearm_nameplate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E222A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('OP-3D MKII', w * 0.5, h * 0.46, w - 24);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('PRECISION GIMBAL ARM', w * 0.5, h * 0.78, w - 24);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('tonearm_front_nameplate', plinthMesh, matNameplate, [0.115 * S, 0.026 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const vtaCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rVtaCollar * 1.08, 0],
    [L.rVtaCollar * 1.08, 0.010 * S],
    [L.rVtaCollar, 0.013 * S],
    [L.rVtaCollar, L.vtaH - 0.006 * S],
    [L.rVtaCollar * 0.88, L.vtaH],
    [0, L.vtaH]
  ], 24);
  const vtaCollar = markNamedPart(makeMesh('vta_base_collar', vtaCollarGeo, matKnurl));
  vtaCollar.position.set(0, L.deckFloorY - 0.004 * S, L.gimbalZ);
  animGroup.add(vtaCollar);
  vtaCollarGeo.dispose();

  const vtaBezelGeo = makeLatheProfile([
    [0, 0],
    [L.rVtaCollar * 1.13, 0],
    [L.rVtaCollar * 1.13, 0.007 * S],
    [L.rVtaCollar * 1.04, 0.009 * S],
    [0, 0.009 * S]
  ], 24);
  const vtaBezel = makeMesh('vta_brass_trim', vtaBezelGeo, matBrass);
  vtaBezel.position.set(0, L.deckFloorY + 0.006 * S, L.gimbalZ);
  animGroup.add(vtaBezel);
  vtaBezelGeo.dispose();

  const powerLedGeo = makeRoundedBox(0.018 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  const powerLed = markNamedPart(makeMesh('plinth_status_led', powerLedGeo, matLed, false));
  powerLed.position.set(-0.072 * S, L.deckFloorY + 0.008 * S, L.plinthD * 0.34);
  animGroup.add(powerLed);
  powerLedGeo.dispose();

  const armYawPivot = markNamedPart(mountPivotAtLocal('arm_yaw_pivot', animGroup, [0, L.vtaTopY, L.gimbalZ], {
    role: 'gimbal_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-35, 20] },
    defaultOpenRatio: cueLiftAmount
  }));
  const armYawOffset = makeOffsetGroup(armYawPivot, 'arm_yaw_offset', { rot: [0, cueLiftAmount * 0.22, 0] });

  const yokeBaseGeo = makeLatheProfile([
    [0, -0.006 * S],
    [L.yokeHalfW * 1.18, -0.006 * S],
    [L.yokeHalfW * 1.18, 0.012 * S],
    [L.yokeHalfW * 1.06, 0.015 * S],
    [0, 0.015 * S]
  ], 20);
  const yokeBase = markNamedPart(makeMesh('gimbal_yoke_base', yokeBaseGeo, matMetal));
  armYawOffset.add(yokeBase);
  yokeBaseGeo.dispose();

  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.yokeH, 0.026 * S, 0.004 * S, 1, 2.4));
  const screwGeo = makeLatheProfile([
    [0, 0],
    [0.009 * S, 0],
    [0.009 * S, 0.006 * S],
    [0.006 * S, 0.008 * S],
    [0, 0.008 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const pillar = makeMesh(`gimbal_yoke_pillar_${sideTag}`, pillarGeo, matMetal);
    pillar.position.set(sx * L.yokeHalfW, L.yokeH * 0.5 + 0.004 * S, 0);
    armYawOffset.add(pillar);

    const screw = makeMesh(`gimbal_bearing_screw_${sideTag}`, screwGeo, matBrass);
    screw.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
    screw.position.set(sx * (L.yokeHalfW + 0.005 * S), L.yokeBearingOffsetY, 0);
    armYawOffset.add(screw);
  }
  pillarGeo.dispose();
  screwGeo.dispose();

  const yokeArchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2.0 + 0.014 * S, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.4));
  const yokeArch = markNamedPart(makeMesh('gimbal_yoke_arch', yokeArchGeo, matMetal));
  yokeArch.position.set(0, L.yokeH + 0.005 * S, 0);
  armYawOffset.add(yokeArch);
  yokeArchGeo.dispose();

  const topCapScrew = makeMesh('gimbal_top_pivot_screw', new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.010 * S, 10), matBrass);
  topCapScrew.position.set(0, L.yokeH + 0.012 * S, 0);
  armYawOffset.add(topCapScrew);

  const armPitchPivot = markNamedPart(mountPivotAtLocal('arm_pitch_pivot', armYawOffset, [0, L.yokeBearingOffsetY, 0], {
    role: 'arm_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-24, 8] },
    defaultOpenRatio: cueLiftAmount
  }));
  const armPitchOffset = makeOffsetGroup(armPitchPivot, 'arm_pitch_offset', { rot: [-cueLiftAmount * 0.24, 0, 0] });

  const hubBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 1.46, 0.028 * S, 0.036 * S, 0.006 * S, 1, 2.3));
  const hubBlock = markNamedPart(makeMesh('gimbal_bearing_hub', hubBlockGeo, matDeck));
  armPitchOffset.add(hubBlock);
  hubBlockGeo.dispose();

  const hubAxle = makeStrutBetween('gimbal_pitch_axle', [-L.yokeHalfW, 0, 0], [L.yokeHalfW, 0, 0], 0.005 * S, matBrass, {
    embed: 0.004 * S,
    radialSeg: 10,
    parent: armPitchOffset
  });
  markNamedPart(hubAxle);

  const stubGeo = makeLatheProfile([
    [0, 0],
    [L.rTube * 1.15, 0],
    [L.rTube * 1.05, L.stubLen - 0.006 * S],
    [L.rTube * 0.82, L.stubLen],
    [0, L.stubLen]
  ], 14);
  const stubMesh = markNamedPart(makeMesh('counterweight_stub', stubGeo, matMetal));
  stubMesh.rotation.x = -Math.PI / 2;
  stubMesh.position.set(0, 0, -0.010 * S);
  armPitchOffset.add(stubMesh);
  stubGeo.dispose();

  const weightLen = 0.044 * S;
  const weightGeo = makeLatheProfile([
    [0, 0],
    [L.rWeight * 0.90, 0],
    [L.rWeight, 0.004 * S],
    [L.rWeight, weightLen - 0.004 * S],
    [L.rWeight * 0.90, weightLen],
    [0, weightLen]
  ], 20);
  const weightMesh = markNamedPart(makeMesh('counterweight_cylinder', weightGeo, matKnurl));
  weightMesh.rotation.x = -Math.PI / 2;
  weightMesh.position.set(0, 0, -0.056 * S);
  armPitchOffset.add(weightMesh);
  weightGeo.dispose();

  const forceRingGeo = makeLatheProfile([
    [0, 0],
    [L.rWeight * 0.94, 0],
    [L.rWeight * 0.94, 0.012 * S],
    [0, 0.012 * S]
  ], 20);
  const forceRing = makeMesh('tracking_force_ring', forceRingGeo, matBrass);
  forceRing.rotation.x = -Math.PI / 2;
  forceRing.position.set(0, 0, -0.042 * S);
  armPitchOffset.add(forceRing);
  forceRingGeo.dispose();

  const matWeightCap = makeCanvasDecal('mat_weight_cap_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242932';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('2.0g', w * 0.5, h * 0.58, w * 0.65);
  }, { size: 128, clipCircle: true, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('counterweight_rear_dial', weightMesh, matWeightCap, [L.rWeight * 1.55, L.rWeight * 1.55], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: armPitchOffset
  });

  const armTubePts = [
    [0, 0, 0.008 * S],
    [0, 0, L.armLen * 0.28],
    [0.015 * S, 0, L.armLen * 0.54],
    [0.004 * S, 0, L.armLen * 0.78],
    [L.headX, 0, L.armLen]
  ];
  const armTubeGeo = makeTaperedTube(
    armTubePts,
    [L.rTube * 1.12, L.rTube * 1.04, L.rTube * 0.98, L.rTube * 0.92, L.rTube * 0.88],
    28,
    14,
    { capEnds: true }
  );
  const armTube = markNamedPart(makeMesh('tonearm_s_tube', armTubeGeo, matMetal));
  armPitchOffset.add(armTube);
  armTubeGeo.dispose();

  const headshellGroup = makeGroup('headshell_assembly');
  headshellGroup.position.set(L.headX, 0, L.armLen);
  headshellGroup.rotation.y = L.headYaw;
  armPitchOffset.add(headshellGroup);

  const collarGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rTube * 1.48, -0.008 * S],
    [L.rTube * 1.56, 0.002 * S],
    [L.rTube * 1.56, 0.014 * S],
    [L.rTube * 1.25, 0.018 * S],
    [0, 0.018 * S]
  ], 16);
  const smeCollar = markNamedPart(makeMesh('sme_bayonet_collar', collarGeo, matKnurl));
  smeCollar.rotation.x = Math.PI / 2;
  headshellGroup.add(smeCollar);
  collarGeo.dispose();

  const hsPoints = [
    [-0.010 * S, 0.012 * S],
    [0.010 * S, 0.012 * S],
    [0.016 * S, 0.032 * S],
    [0.015 * S, 0.068 * S],
    [0.008 * S, 0.074 * S],
    [-0.008 * S, 0.074 * S],
    [-0.015 * S, 0.068 * S],
    [-0.016 * S, 0.032 * S]
  ];
  const hsGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hsPoints, 0.0085 * S, 0.0022 * S, {
    axis: 'y',
    cornerRadius: 0.003 * S,
    bevelSegments: 2
  }));
  const headshellMesh = markNamedPart(makeMesh('headshell_body', hsGeo, matDeck));
  headshellMesh.position.set(0, 0.002 * S, 0);
  headshellGroup.add(headshellMesh);
  hsGeo.dispose();

  const fingerLiftGeo = makeTaperedTube([
    [0.012 * S, 0.003 * S, 0.036 * S],
    [0.026 * S, 0.006 * S, 0.042 * S],
    [0.036 * S, 0.013 * S, 0.049 * S]
  ], [0.0028 * S, 0.0026 * S, 0.0022 * S], 12, 8, { capEnds: true });
  const fingerLift = markNamedPart(makeMesh('headshell_finger_lift', fingerLiftGeo, matMetal));
  headshellGroup.add(fingerLift);
  fingerLiftGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.0028 * S, 0.0028 * S, 0.006 * S, 8);
  for (const bx of [-0.0075 * S, 0.0075 * S]) {
    const bolt = makeMesh(`headshell_bolt_${bx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
    bolt.position.set(bx, 0.0095 * S, 0.044 * S);
    headshellGroup.add(bolt);
  }
  boltGeo.dispose();

  const cartGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.020 * S, 0.034 * S, 0.003 * S, 1, 2.3));
  const cartMesh = markNamedPart(makeMesh('phono_cartridge', cartGeo, matCartridge));
  cartMesh.position.set(0, -0.010 * S, 0.045 * S);
  headshellGroup.add(cartMesh);
  cartGeo.dispose();

  const guardGeo = makeRoundedBox(0.018 * S, 0.012 * S, 0.014 * S, 0.0025 * S, 1, 2.4);
  const stylusGuard = makeMesh('stylus_housing', guardGeo, matMetal);
  stylusGuard.position.set(0, -0.014 * S, 0.062 * S);
  headshellGroup.add(stylusGuard);
  guardGeo.dispose();

  makeStrutBetween('stylus_cantilever', [0, -0.018 * S, 0.056 * S], [0, -0.028 * S, 0.068 * S], 0.0014 * S, matMetal, {
    embed: 0.002 * S,
    radialSeg: 6,
    parent: headshellGroup
  });

  const stylusTipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0032 * S, 0)));
  const stylusTip = markNamedPart(makeMesh('diamond_stylus_tip', stylusTipGeo, matBrass, false));
  stylusTip.position.set(0, -0.029 * S, 0.068 * S);
  headshellGroup.add(stylusTip);
  stylusTipGeo.dispose();

  const trackLedGeo = makeRoundedBox(0.008 * S, 0.004 * S, 0.005 * S, 0.0012 * S, 1, 2.0);
  const trackLed = makeMesh('headshell_tracking_led', trackLedGeo, matLed, false);
  trackLed.position.set(0, 0.001 * S, 0.075 * S);
  headshellGroup.add(trackLed);
  trackLedGeo.dispose();

  if (L.hasCueingDeck) {
    const dialBaseGeo = makeLatheProfile([
      [0, 0],
      [0.022 * S, 0],
      [0.022 * S, 0.018 * S],
      [0.019 * S, 0.022 * S],
      [0, 0.022 * S]
    ], 18);
    const antiSkateBase = markNamedPart(makeMesh('antiskate_dial_base', dialBaseGeo, matKnurl));
    antiSkateBase.position.set(-0.074 * S, L.deckFloorY - 0.004 * S, L.gimbalZ + 0.024 * S);
    animGroup.add(antiSkateBase);
    dialBaseGeo.dispose();

    const matAntiSkateDial = makeCanvasDecal('mat_antiskate_dial', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1D222A';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#E8EEF5';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('0 1 2 3', w * 0.5, h * 0.58, w * 0.72);
    }, { size: 128, clipCircle: true, roughness: 0.30, metalness: 0.20 });
    mountSurfaceDecal('antiskate_scale_decal', antiSkateBase, matAntiSkateDial, [0.032 * S, 0.032 * S], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0035 * S,
      parent: animGroup
    });

    const lifterY = L.vtaTopY + L.yokeBearingOffsetY - 0.014 * S;
    const lifterH = lifterY - (L.deckFloorY - 0.004 * S);
    const lifterPostGeo = makeLatheProfile([
      [0, 0],
      [0.012 * S, 0],
      [0.010 * S, lifterH * 0.65],
      [0.007 * S, lifterH],
      [0, lifterH]
    ], 14);
    const lifterPost = markNamedPart(makeMesh('cue_lifter_post', lifterPostGeo, matMetal));
    lifterPost.position.set(0.018 * S, L.deckFloorY - 0.004 * S, L.gimbalZ + 0.088 * S);
    animGroup.add(lifterPost);
    lifterPostGeo.dispose();

    const liftArcGeo = makeTaperedTube([
      [-0.022 * S, lifterY, L.gimbalZ + 0.088 * S],
      [0.004 * S, lifterY + 0.002 * S, L.gimbalZ + 0.092 * S],
      [0.036 * S, lifterY, L.gimbalZ + 0.082 * S]
    ], 0.0042 * S, 16, 10, { capEnds: true });
    const liftArc = markNamedPart(makeMesh('cue_lifter_arc', liftArcGeo, matRubber));
    animGroup.add(liftArc);
    liftArcGeo.dispose();

    const restH = lifterH + 0.004 * S;
    const restPostGeo = makeLatheProfile([
      [0, 0],
      [0.010 * S, 0],
      [0.008 * S, restH],
      [0, restH]
    ], 12);
    const restPost = markNamedPart(makeMesh('arm_rest_post', restPostGeo, matMetal));
    restPost.position.set(0.072 * S, L.deckFloorY - 0.004 * S, L.gimbalZ + 0.112 * S);
    animGroup.add(restPost);
    restPostGeo.dispose();

    const restCradleGeo = makeTaperedTube([
      [0.060 * S, lifterY + 0.008 * S, L.gimbalZ + 0.112 * S],
      [0.072 * S, lifterY - 0.002 * S, L.gimbalZ + 0.112 * S],
      [0.084 * S, lifterY + 0.008 * S, L.gimbalZ + 0.112 * S]
    ], 0.0038 * S, 12, 8, { capEnds: true });
    const restCradle = makeMesh('arm_rest_cradle', restCradleGeo, matRubber);
    animGroup.add(restCradle);
    restCradleGeo.dispose();

    const leverBaseGeo = makeLatheProfile([
      [0, 0],
      [0.016 * S, 0],
      [0.016 * S, 0.024 * S],
      [0, 0.024 * S]
    ], 14);
    const leverBase = makeMesh('cue_lever_housing', leverBaseGeo, matDeck);
    leverBase.position.set(0.072 * S, L.deckFloorY - 0.004 * S, L.gimbalZ + 0.044 * S);
    animGroup.add(leverBase);
    leverBaseGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0.072 * S, L.deckFloorY + 0.016 * S, L.gimbalZ + 0.044 * S], {
      role: 'cue_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-55, 0] },
      defaultOpenRatio: cueLiftAmount
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [-cueLiftAmount * 0.78, 0, 0] });

    makeStrutBetween('cue_lever_shaft', [0, 0, 0], [0.014 * S, 0.006 * S, 0.044 * S], 0.0035 * S, matMetal, {
      embed: 0.003 * S,
      radialSeg: 8,
      parent: leverOffset
    });
    const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.009 * S, 0.024 * S, 0.003 * S, 1, 2.4));
    const leverGrip = markNamedPart(makeMesh('cue_lever_grip', gripGeo, matBrass));
    leverGrip.position.set(0.016 * S, 0.007 * S, 0.052 * S);
    leverOffset.add(leverGrip);
    gripGeo.dispose();
  } else {
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.rVtaCollar * 0.94, L.deckFloorY + L.vtaH * 0.55, L.gimbalZ], {
      role: 'vta_lock_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-45, 0] },
      defaultOpenRatio: cueLiftAmount
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [-cueLiftAmount * 0.65, 0, 0] });

    makeStrutBetween('vta_lock_shaft', [0, 0, 0], [0.026 * S, 0.002 * S, 0.016 * S], 0.0032 * S, matMetal, {
      embed: 0.003 * S,
      radialSeg: 8,
      parent: leverOffset
    });
    const vtaKnobGeo = makeRoundedBox(0.014 * S, 0.009 * S, 0.014 * S, 0.003 * S, 1, 2.4);
    const vtaKnob = markNamedPart(makeMesh('vta_lock_knob', vtaKnobGeo, matBrass));
    vtaKnob.position.set(0.028 * S, 0.002 * S, 0.018 * S);
    leverOffset.add(vtaKnob);
    vtaKnobGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.deckFloorY + 0.006 * S, L.plinthD * 0.28], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', headshellGroup, [0, -0.028 * S, 0.068 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.footH + L.plinthH * 0.48, -L.plinthD * 0.5 - 0.022 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_tonearm_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(armPitchOffset, {
    name: 'col_tonearm_assembly',
    type: 'box',
    parentNode: armPitchOffset,
    layer: 'mechanism'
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