// Asset: tall_floor_speaker | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Floor-standing hi-fi & stage tower speaker with sculpted lathe drivers, rear heatsink & binding posts, optional cloth grille, and day/night LED accents.

export const meta = {
  id: 'tall_floor_speaker',
  name: 'Tall Floor Speaker',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'audio_emitter', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['speaker', 'audio', 'tower_speaker', 'hifi', 'music', 'stage', 'studio', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top cap surface of the speaker cabinet for small props, vinyl figures, or accessories',
    audio_emitter: 'Front acoustic focal point between tweeter and woofers for spatial audio or soundwave VFX',
    rear_cable_port: 'Rear bi-wire binding post terminal for connecting amplifier cables'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_hifi',
      options: ['walnut_hifi', 'obsidian_stage', 'arctic_studio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    towerHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 0.95,
      max: 1.65,
      step: 0.05
    },
    wooferCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasAcousticGrille: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut Hi-Fi Tower',
      values: { colorway: 'walnut_hifi', accentColor: '', towerHeight: 1.28, wooferCount: 2, hasAcousticGrille: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Monitor',
      values: { colorway: 'arctic_studio', accentColor: '', towerHeight: 0.95, wooferCount: 1, hasAcousticGrille: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Stage Stack',
      values: { colorway: 'obsidian_stage', accentColor: '', towerHeight: 1.65, wooferCount: 3, hasAcousticGrille: false, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Club Monitor',
      values: { colorway: 'obsidian_stage', accentColor: '#00E5FF', towerHeight: 1.32, wooferCount: 2, hasAcousticGrille: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Grilled Living Room Tower',
      values: { colorway: 'walnut_hifi', accentColor: '#FF9E2C', towerHeight: 1.28, wooferCount: 2, hasAcousticGrille: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'studio_subwoofer_box',
    'vintage_vinyl_turntable',
    'stage_audio_mixer',
    'acoustic_foam_panel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_hifi', 'obsidian_stage', 'arctic_studio'], 'walnut_hifi');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const towerHeight = clamp(options.towerHeight, 0.95, 1.65, 1.28);
  const wooferCount = clampInt(options.wooferCount, 1, 3, 2);
  const hasAcousticGrille = options.hasAcousticGrille !== undefined ? Boolean(options.hasAcousticGrille) : false;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, towerHeight, wooferCount, hasAcousticGrille, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    walnut_hifi: {
      cabinet: '#85532E', baffle: '#2C313A', metal: '#D4A24C', darkMetal: '#383F49',
      cone: '#4A433B', cloth: '#3A3632', glow: '#FF9E2C'
    },
    obsidian_stage: {
      cabinet: '#2A2F38', baffle: '#1E2229', metal: '#B8C4D0', darkMetal: '#3E4652',
      cone: '#363C46', cloth: '#252930', glow: '#00E5FF'
    },
    arctic_studio: {
      cabinet: '#E8EDF2', baffle: '#3B424E', metal: '#C6D0DA', darkMetal: '#4B5360',
      cone: '#2D3440', cloth: '#6E7785', glow: '#2F6FD6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_hifi;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const footH = 0.042 * S;
  const plinthH = 0.046 * S;
  const topCapH = 0.022 * S;
  const cabBotY = footH + plinthH;
  const totalH = towerHeight * S;
  const cabH = totalH - cabBotY - topCapH;
  const cabW = (0.28 + (towerHeight - 0.95) * 0.075) * S;
  const cabD = (0.34 + (towerHeight - 0.95) * 0.085) * S;
  const plinthW = cabW + 0.044 * S;
  const plinthD = cabD + 0.044 * S;
  const baffleW = cabW * 0.84;
  const baffleH = cabH * 0.95;
  const baffleD = 0.036 * S;
  const baffleBotY = cabBotY + (cabH - baffleH) * 0.5;
  const baffleCenterY = cabBotY + cabH * 0.5;
  const baffleCenterZ = cabD * 0.5 - 0.004 * S;
  const baffleFrontZ = baffleCenterZ + baffleD * 0.5;
  const topY = cabBotY + cabH + topCapH;

  const tweeterY = cabBotY + cabH * 0.86;
  const rTweeter = Math.min(baffleW * 0.24, cabH * 0.068);
  const vuY = cabBotY + cabH * 0.072;
  const portY = cabBotY + cabH * 0.175;
  const rPort = Math.min(baffleW * 0.16, cabH * 0.044);
  const wooferZoneTop = tweeterY - rTweeter - 0.028 * S;
  const wooferZoneBot = portY + rPort + 0.028 * S;
  const wooferSpan = Math.max(0.20 * S, wooferZoneTop - wooferZoneBot);
  const wooferSlotH = wooferSpan / wooferCount;
  const rWoofer = Math.min(baffleW * 0.38, wooferSlotH * 0.43);

  const rearPlateW = cabW * 0.66;
  const rearPlateH = Math.min(0.36 * S, cabH * 0.36);
  const rearPlateY = cabBotY + cabH * 0.28;
  const rearPlateD = 0.028 * S;
  const rearPlateZ = -cabD * 0.5 + 0.002 * S;
  const rearPlateBackZ = rearPlateZ - rearPlateD * 0.5;

  const L = strictLayout({
    S, footH, plinthH, topCapH, cabBotY, totalH, cabH, cabW, cabD,
    plinthW, plinthD, baffleW, baffleH, baffleD, baffleBotY, baffleCenterY,
    baffleCenterZ, baffleFrontZ, topY, tweeterY, rTweeter, vuY, portY, rPort,
    wooferZoneTop, wooferZoneBot, wooferSpan, wooferSlotH, rWoofer,
    rearPlateW, rearPlateH, rearPlateY, rearPlateD, rearPlateZ, rearPlateBackZ,
    wooferCount, hasAcousticGrille
  });

  const isWood = colorway === 'walnut_hifi';
  const matCabinet = makeMat('mat_speaker_cabinet', isWood ? 'wood_natural' : 'primary_surface', {
    color: pal.cabinet,
    roughness: isWood ? 0.72 : 0.46,
    metalness: isWood ? 0.02 : 0.08,
    microKind: isWood ? 'wood' : 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matBaffle = makeMat('mat_speaker_baffle', 'secondary_trim', {
    color: pal.baffle, roughness: 0.64, metalness: 0.06, microKind: 'leather'
  });
  const matMetal = makeMat('mat_speaker_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_speaker_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_speaker_rubber', 'secondary_trim', {
    color: '#1E2126', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matCone = makeMat('mat_speaker_cone', 'primary_surface', {
    color: pal.cone, roughness: 0.50, metalness: 0.12, microKind: 'carbon_weave'
  });
  const matCloth = makeMat('mat_speaker_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_speaker_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matRedTerminal = makeMat('mat_speaker_term_red', 'secondary_trim', {
    color: '#C93B4B', roughness: 0.38, metalness: 0.12
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_hifi;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_speaker_cabinet) matByName.mat_speaker_cabinet.color.set(p.cabinet);
    if (matByName.mat_speaker_baffle) matByName.mat_speaker_baffle.color.set(p.baffle);
    if (matByName.mat_speaker_metal) matByName.mat_speaker_metal.color.set(p.metal);
    if (matByName.mat_speaker_dark_metal) matByName.mat_speaker_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_speaker_cone) matByName.mat_speaker_cone.color.set(p.cone);
    if (matByName.mat_speaker_cloth) matByName.mat_speaker_cloth.color.set(p.cloth);
    if (matByName.mat_speaker_glow) {
      matByName.mat_speaker_glow.color.set(gHex);
      setDayEmissive(matByName.mat_speaker_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_speaker_glow, gHex, 1.45);
    }
  });

  // 1. Isolation Spikes, Outrigger Stabilizers & Plinth
  const spikeGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.015 * S, 0.008 * S], [0.006 * S, 0.010 * S],
    [0.016 * S, L.footH - 0.006 * S], [0.020 * S, L.footH], [0, L.footH]
  ], 12);
  const outriggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.020 * S, 0.044 * S, 0.006 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.plinthW * 0.5 + 0.016 * S);
      const fz = sz * (L.plinthD * 0.5 - 0.022 * S);
      const spike = makeMesh(`speaker_spike_${tag}`, spikeGeo, matMetal);
      spike.position.set(fx, 0, fz);
      const arm = makeMesh(`speaker_outrigger_${tag}`, outriggerGeo, matDarkMetal);
      arm.position.set(sx * (L.plinthW * 0.5 - 0.010 * S), L.footH + 0.010 * S, fz);
      animGroup.add(spike, arm);
    }
  }
  spikeGeo.dispose();
  outriggerGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.012 * S, 2, 2.5));
  const plinthMesh = markNamedPart(makeMesh('speaker_plinth', plinthGeo, matDarkMetal));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Main Tapered Acoustic Cabinet & Top Cap
  const cabGeo = makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.026 * S, {
    segments: 2, smoothness: 2.45, taper: 0.95, taperAnchor: 'bottom'
  });
  const cabMesh = markNamedPart(makeMesh('speaker_cabinet', cabGeo, matCabinet));
  cabMesh.position.set(0, L.cabBotY + L.cabH * 0.5, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.90, L.topCapH, L.cabD * 0.90, 0.008 * S, 2, 2.5));
  const topCapMesh = markNamedPart(makeMesh('speaker_top_cap', topCapGeo, matDarkMetal));
  topCapMesh.position.set(0, L.cabBotY + L.cabH + L.topCapH * 0.5 - 0.004 * S, 0);
  animGroup.add(topCapMesh);
  topCapGeo.dispose();

  const topBadgeGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.034 * S, 0.006 * S], [0, 0.006 * S]
  ], 16);
  const topBadge = makeMesh('speaker_top_medallion', topBadgeGeo, matMetal);
  topBadge.position.set(0, L.topY - 0.004 * S, 0);
  animGroup.add(topBadge);
  topBadgeGeo.dispose();

  // 3. Front Vertical Acoustic Baffle
  const baffleGeo = makeRoundedBox(L.baffleW, L.baffleH, L.baffleD, 0.014 * S, 2, 2.5);
  const baffleMesh = markNamedPart(makeMesh('speaker_front_baffle', baffleGeo, matBaffle));
  baffleMesh.position.set(0, L.baffleCenterY, L.baffleCenterZ);
  animGroup.add(baffleMesh);
  baffleGeo.dispose();

  // 4. Horn-Loaded Dome Tweeter + Localized LED Ring
  const rTw = L.rTweeter;
  const twBezelGeo = makeLatheProfile([
    [0, -0.012 * S], [rTw * 0.54, -0.012 * S], [rTw * 0.62, 0.002 * S],
    [rTw * 0.88, 0.010 * S], [rTw, 0.008 * S], [rTw, -0.006 * S], [0, -0.006 * S]
  ], 20);
  const twBezel = markNamedPart(makeMesh('speaker_tweeter_bezel', twBezelGeo, matMetal));
  twBezel.rotation.x = Math.PI * 0.5;
  twBezel.position.set(0, L.tweeterY, L.baffleFrontZ);
  animGroup.add(twBezel);
  twBezelGeo.dispose();

  const twDomeGeo = makeLatheProfile([
    [0, -0.010 * S], [rTw * 0.46, -0.010 * S], [rTw * 0.44, -0.002 * S],
    [rTw * 0.28, 0.009 * S], [0, 0.013 * S]
  ], 16);
  const twDome = markNamedPart(makeMesh('speaker_tweeter_dome', twDomeGeo, matDarkMetal));
  twDome.rotation.x = Math.PI * 0.5;
  twDome.position.set(0, L.tweeterY, L.baffleFrontZ);
  animGroup.add(twDome);
  twDomeGeo.dispose();

  const twLedGeo = new THREE.TorusGeometry(rTw * 0.58, 0.0038 * S, 8, 20);
  const twLed = makeMesh('speaker_tweeter_led', twLedGeo, matGlow, false);
  twLed.position.set(0, L.tweeterY, L.baffleFrontZ + 0.005 * S);
  animGroup.add(twLed);
  twLedGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.006 * S, 6);
  for (let bi = 0; bi < 4; bi++) {
    const ang = (bi * Math.PI) * 0.5 + Math.PI * 0.25;
    const bolt = makeMesh(`speaker_tweeter_bolt_${bi + 1}`, boltGeo, matDarkMetal);
    bolt.rotation.x = Math.PI * 0.5;
    bolt.position.set(Math.cos(ang) * rTw * 0.84, L.tweeterY + Math.sin(ang) * rTw * 0.84, L.baffleFrontZ + 0.009 * S);
    animGroup.add(bolt);
  }

  // 5. Sculpted Woofer Array (1..3 Dynamic Drivers)
  const rW = L.rWoofer;
  const wfFlangeGeo = makeLatheProfile([
    [0, -0.016 * S], [rW * 0.78, -0.016 * S], [rW * 0.84, 0.008 * S],
    [rW, 0.010 * S], [rW, -0.006 * S], [0, -0.006 * S]
  ], 24);
  const wfSurroundGeo = new THREE.TorusGeometry(rW * 0.76, rW * 0.10, 10, 24);
  const wfConeGeo = makeLatheProfile([
    [0, -0.024 * S], [rW * 0.22, -0.022 * S], [rW * 0.68, -0.001 * S],
    [rW * 0.70, -0.007 * S], [rW * 0.22, -0.026 * S], [0, -0.026 * S]
  ], 24);
  const wfPlugGeo = makeLatheProfile([
    [0, -0.024 * S], [rW * 0.22, -0.022 * S], [rW * 0.20, -0.004 * S],
    [rW * 0.11, 0.010 * S], [0, 0.014 * S]
  ], 16);

  for (let wi = 0; wi < L.wooferCount; wi++) {
    const wy = L.wooferZoneTop - (wi + 0.5) * L.wooferSlotH;
    const idx = wi + 1;
    const flange = markNamedPart(makeMesh(`speaker_woofer_flange_${idx}`, wfFlangeGeo, matMetal));
    flange.rotation.x = Math.PI * 0.5;
    flange.position.set(0, wy, L.baffleFrontZ);

    const surround = makeMesh(`speaker_woofer_surround_${idx}`, wfSurroundGeo, matRubber);
    surround.position.set(0, wy, L.baffleFrontZ + 0.002 * S);

    const cone = markNamedPart(makeMesh(`speaker_woofer_cone_${idx}`, wfConeGeo, matCone));
    cone.rotation.x = Math.PI * 0.5;
    cone.position.set(0, wy, L.baffleFrontZ);

    const plug = makeMesh(`speaker_woofer_plug_${idx}`, wfPlugGeo, matMetal);
    plug.rotation.x = Math.PI * 0.5;
    plug.position.set(0, wy, L.baffleFrontZ);

    animGroup.add(flange, surround, cone, plug);

    for (let bi = 0; bi < 4; bi++) {
      const ang = (bi * Math.PI) * 0.5 + Math.PI * 0.25;
      const bolt = makeMesh(`speaker_woofer_${idx}_bolt_${bi + 1}`, boltGeo, matDarkMetal);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(Math.cos(ang) * rW * 0.90, wy + Math.sin(ang) * rW * 0.90, L.baffleFrontZ + 0.010 * S);
      animGroup.add(bolt);
    }
  }
  wfFlangeGeo.dispose();
  wfSurroundGeo.dispose();
  wfConeGeo.dispose();
  wfPlugGeo.dispose();
  boltGeo.dispose();

  // 6. Front Flared Bass-Reflex Port & Status Display
  const rP = L.rPort;
  const portGeo = makeLatheProfile([
    [0, -0.030 * S], [rP * 0.68, -0.030 * S], [rP * 0.72, -0.004 * S],
    [rP * 0.94, 0.008 * S], [rP, 0.006 * S], [rP, -0.006 * S], [0, -0.006 * S]
  ], 18);
  const portMesh = markNamedPart(makeMesh('speaker_bass_port', portGeo, matRubber));
  portMesh.rotation.x = Math.PI * 0.5;
  portMesh.position.set(0, L.portY, L.baffleFrontZ);
  animGroup.add(portMesh);
  portGeo.dispose();

  const vuBezelW = L.baffleW * 0.64;
  const vuBezelH = 0.036 * S;
  const vuBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(vuBezelW, vuBezelH, 0.012 * S, 0.004 * S, 1, 2.6));
  const vuBezel = markNamedPart(makeMesh('speaker_vu_bezel', vuBezelGeo, matDarkMetal));
  vuBezel.position.set(0, L.vuY, L.baffleFrontZ + 0.004 * S);
  animGroup.add(vuBezel);
  vuBezelGeo.dispose();

  const matVuDecal = makeCanvasDecal('mat_speaker_vu_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#11151C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B4656';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    const bars = 12;
    for (let i = 0; i < bars; i++) {
      ctx2d.fillStyle = i < 7 ? '#00E5FF' : (i < 10 ? '#FF9E2C' : '#FF3B6B');
      ctx2d.fillRect(16 + i * 12, 16, 8, h - 32);
    }
    ctx2d.fillStyle = '#E8EDF2';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HI-FI', w - 14, h * 0.5, 76);
  }, {
    width: 256, height: 64, transparent: false, roughness: 0.16, metalness: 0.10,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
  });
  mountSurfaceDecal('speaker_vu_screen', vuBezel, matVuDecal, [vuBezelW * 0.88, vuBezelH * 0.72], {
    face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
  });

  // 7. Optional Removable Acoustic Cloth Grille
  if (L.hasAcousticGrille) {
    const grilleW = L.baffleW * 0.92;
    const grilleH = L.wooferSpan + 0.036 * S;
    const grilleCenterY = (L.wooferZoneTop + L.wooferZoneBot) * 0.5;
    const grilleZ = L.baffleFrontZ + 0.022 * S;
    const grilleFrameGeo = makeRecessedPanel(grilleW, grilleH, 0.018 * S, 0.016 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' });
    const grilleFrame = markNamedPart(makeMesh('speaker_grille_frame', grilleFrameGeo, matDarkMetal));
    grilleFrame.position.set(0, grilleCenterY, grilleZ);
    animGroup.add(grilleFrame);
    grilleFrameGeo.dispose();

    const grilleClothGeo = makeRoundedBox(grilleW - 0.024 * S, grilleH - 0.024 * S, 0.010 * S, 0.004 * S, 1, 2.5);
    const grilleCloth = markNamedPart(makeMesh('speaker_grille_cloth', grilleClothGeo, matCloth));
    grilleCloth.position.set(0, grilleCenterY, grilleZ + 0.005 * S);
    animGroup.add(grilleCloth);
    grilleClothGeo.dispose();

    const grilleBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.016 * S, 0.006 * S, 0.002 * S, 1, 2.5));
    const grilleBadge = makeMesh('speaker_grille_badge', grilleBadgeGeo, matMetal);
    grilleBadge.position.set(0, grilleCenterY - grilleH * 0.5 + 0.022 * S, grilleZ + 0.013 * S);
    animGroup.add(grilleBadge);
    grilleBadgeGeo.dispose();

    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const px = sx * (grilleW * 0.5 - 0.018 * S);
        const py = grilleCenterY + sy * (grilleH * 0.5 - 0.020 * S);
        makeStrutBetween(
          `speaker_grille_pin_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`,
          [px, py, L.baffleFrontZ - 0.006 * S],
          [px, py, grilleZ + 0.002 * S],
          0.0045 * S, matMetal, { parent: animGroup, embed: 0.004 * S }
        );
      }
    }
  }

  // 8. Side Recessed Carry Handles (Left & Right Polish)
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const handleY = L.cabBotY + L.cabH * 0.70;
    const uH = (handleY - L.cabBotY) / L.cabH;
    const sideX = sgn * (L.cabW * 0.5 * (1 - 0.05 * uH) - 0.002 * S);
    const handleGeo = makeRecessedPanel(0.024 * S, 0.11 * S, 0.068 * S, 0.012 * S, 0.016 * S, 0.005 * S, {
      upAxis: sgn > 0 ? '+x' : '-x'
    });
    const handleMesh = makeMesh(`speaker_side_handle_${tag}`, handleGeo, matDarkMetal);
    handleMesh.position.set(sideX, handleY, -0.02 * S);
    animGroup.add(handleMesh);
    handleGeo.dispose();
  }

  // 9. Rear Amplifier Plate, Heatsink Fins, Binding Posts & Spec Decal (Back 3/4 Polish)
  const rearPlateGeo = makeRecessedPanel(L.rearPlateW, L.rearPlateH, L.rearPlateD, 0.016 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' });
  const rearPlate = markNamedPart(makeMesh('speaker_rear_amp_plate', rearPlateGeo, matDarkMetal));
  rearPlate.position.set(0, L.rearPlateY, L.rearPlateZ);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const finCount = 6;
  const finSpan = L.rearPlateW * 0.68;
  const finGeo = makeRoundedBox(0.008 * S, L.rearPlateH * 0.34, 0.018 * S, 0.002 * S, 1, 2.6);
  for (let fi = 0; fi < finCount; fi++) {
    const fx = -finSpan * 0.5 + (fi / (finCount - 1)) * finSpan;
    const fin = makeMesh(`speaker_heatsink_fin_${fi + 1}`, finGeo, matDarkMetal);
    fin.position.set(fx, L.rearPlateY + L.rearPlateH * 0.24, L.rearPlateBackZ - 0.004 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const postGeo = makeLatheProfile([
    [0, 0], [0.010 * S, 0], [0.010 * S, 0.010 * S],
    [0.007 * S, 0.012 * S], [0.008 * S, 0.022 * S], [0, 0.022 * S]
  ], 10);
  const postCoords = [
    [-0.042 * S, -0.036 * S, true],
    [-0.014 * S, -0.036 * S, false],
    [0.014 * S, -0.036 * S, true],
    [0.042 * S, -0.036 * S, false]
  ];
  for (const [pi, [px, pyOff, isRed]] of postCoords.entries()) {
    const post = makeMesh(`speaker_binding_post_${pi + 1}`, postGeo, isRed ? matRedTerminal : matMetal);
    post.rotation.x = -Math.PI * 0.5;
    post.position.set(px, L.rearPlateY + pyOff, L.rearPlateBackZ + 0.006 * S);
    animGroup.add(post);
  }
  postGeo.dispose();

  const iecGeo = makeRoundedBox(0.048 * S, 0.030 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  const iecSocket = makeMesh('speaker_rear_iec_inlet', iecGeo, matRubber);
  iecSocket.position.set(-0.028 * S, L.rearPlateY - L.rearPlateH * 0.30, L.rearPlateBackZ + 0.004 * S);
  const powerSwitch = makeMesh('speaker_rear_power_switch', makeRoundedBox(0.020 * S, 0.026 * S, 0.014 * S, 0.003 * S, 1, 2.5), matRedTerminal);
  powerSwitch.position.set(0.032 * S, L.rearPlateY - L.rearPlateH * 0.30, L.rearPlateBackZ + 0.004 * S);
  animGroup.add(iecSocket, powerSwitch);
  iecGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_speaker_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EDF2';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('OP-3D TOWER', w * 0.5, 42, w - 32);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = '14px sans-serif';
    ctx2d.fillText('8 OHM | 250W RMS', w * 0.5, 76, w - 32);
    ctx2d.fillText('32Hz - 28kHz', w * 0.5, 102, w - 32);
  }, { width: 256, height: 128, transparent: false, roughness: 0.38, metalness: 0.15 });
  mountSurfaceDecal('speaker_rear_spec_plate', cabMesh, matSpecDecal, [L.cabW * 0.56, 0.095 * S], {
    face: '-z',
    offsetUV: [0, L.cabH * 0.24],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 10. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.topY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('audio_emitter', animGroup, [0, L.tweeterY - 0.06 * S, L.baffleFrontZ + 0.03 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('rear_cable_port', animGroup, [0, L.rearPlateY - 0.036 * S, L.rearPlateBackZ - 0.016 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_tall_speaker_body',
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