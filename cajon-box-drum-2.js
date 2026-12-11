// Asset: cajon_box_drum | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Acoustic Cajón Box Drum with Birch/Walnut/Ebony Resonant Body, Rear Bass Port & Optional Stage Kit
export const meta = {
  id: 'cajon_box_drum',
  name: 'Acoustic Cajon Box Drum',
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
  affordances: ['placeable_floor', 'seated_instrument', 'acoustic_percussion', 'customizable_colorway'],
  sceneTags: ['cajon', 'box_drum', 'percussion', 'music', 'stage', 'acoustic', 'instrument', 'seating'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Top padded seat surface for a seated percussionist or small stage props',
    top_stack: 'Center of top cushion for resting sheet music, shakers, or handheld accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'birch_natural',
      options: ['birch_natural', 'walnut_studio', 'ebony_stage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.42,
      max: 0.54,
      step: 0.02
    },
    hasStageKit: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Natural Birch Stage Cajon',
      values: { colorway: 'birch_natural', accentColor: '', drumHeight: 0.48, hasStageKit: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Box Drum',
      values: { colorway: 'walnut_studio', accentColor: '', drumHeight: 0.42, hasStageKit: false, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Tall Ebony Pro Rig',
      values: { colorway: 'ebony_stage', accentColor: '', drumHeight: 0.54, hasStageKit: true, nightMode: false, scale: 1.10 }
    },
    night_or_state: {
      label: 'Live Night Stage Cajon',
      values: { colorway: 'ebony_stage', accentColor: '#00E5FF', drumHeight: 0.50, hasStageKit: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimal Walnut Acoustic',
      values: { colorway: 'walnut_studio', accentColor: '#FF9E2C', drumHeight: 0.46, hasStageKit: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'acoustic_stage_guitar',
    'studio_condenser_mic',
    'stage_monitor_wedge',
    'drum_throne_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['birch_natural', 'walnut_studio', 'ebony_stage'], 'birch_natural');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumHeight = clamp(options.drumHeight, 0.42, 0.54, 0.48);
  const hasStageKit = options.hasStageKit !== undefined ? Boolean(options.hasStageKit) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, drumHeight, hasStageKit, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    birch_natural: { body: '#A56D3B', tapa: '#DFBE8C', pad: '#2D323B', rubber: '#22262D', brass: '#D4A24C', steel: '#B8C4D0', block: '#C93B4B', glow: '#FF9E2C' },
    walnut_studio: { body: '#6B4226', tapa: '#B88450', pad: '#3E2B1E', rubber: '#24272C', brass: '#CFA052', steel: '#A8B5C2', block: '#2F6FD6', glow: '#FF9E2C' },
    ebony_stage:   { body: '#2E323A', tapa: '#8F5B34', pad: '#1E2229', rubber: '#181B20', brass: '#D9A74A', steel: '#C2CDD8', block: '#3B8C5A', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.birch_natural;
  const glowHex = resolveHex(accentColor, pal.glow);

  const footH = 0.024 * S;
  const seatPadH = 0.018 * S;
  const bodyH = (drumHeight - 0.042) * S;
  const bodyW = 0.315 * S;
  const bodyD = 0.315 * S;
  const tapaThick = 0.014 * S;
  const tapaFrontZ = bodyD * 0.5 + tapaThick - 0.004 * S;
  const bodyBackZ = -bodyD * 0.5;
  const bodyCenterY = footH + bodyH * 0.5;
  const seatY = footH + bodyH + seatPadH;
  const rPort = 0.064 * S;
  const rFoot = 0.022 * S;
  const smoothK = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);

  const L = strictLayout({
    S, footH, seatPadH, bodyH, bodyW, bodyD, tapaThick,
    tapaFrontZ, bodyBackZ, bodyCenterY, seatY, rPort, rFoot, hasStageKit
  });

  const matBody = makeMat('mat_cajon_body', 'wood_natural', { color: pal.body, roughness: 0.72, metalness: 0.02 });
  const matTapa = makeMat('mat_cajon_tapa', 'primary_surface', { color: pal.tapa, roughness: 0.64, metalness: 0.02, microKind: 'wood' });
  const matPad = makeMat('mat_cajon_pad', 'secondary_trim', { color: pal.pad, roughness: 0.84, metalness: 0.02, microKind: 'leather' });
  const matRubber = makeMat('mat_cajon_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.88, metalness: 0.01, microKind: 'rubber' });
  const matCavity = makeMat('mat_cajon_cavity', 'secondary_trim', { color: '#141210', roughness: 0.92, metalness: 0.0 });
  const matBrass = makeMat('mat_cajon_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
  const matSteel = makeMat('mat_cajon_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
  const matBlock = makeMat('mat_cajon_block', 'cloth_accent', { color: pal.block, roughness: 0.42, metalness: 0.04 });
  const matLed = makeMat('mat_cajon_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.birch_natural;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cajon_body) matByName.mat_cajon_body.color.set(p.body);
    if (matByName.mat_cajon_tapa) matByName.mat_cajon_tapa.color.set(p.tapa);
    if (matByName.mat_cajon_pad) matByName.mat_cajon_pad.color.set(p.pad);
    if (matByName.mat_cajon_rubber) matByName.mat_cajon_rubber.color.set(p.rubber);
    if (matByName.mat_cajon_brass) matByName.mat_cajon_brass.color.set(p.brass);
    if (matByName.mat_cajon_steel) matByName.mat_cajon_steel.color.set(p.steel);
    if (matByName.mat_cajon_block) matByName.mat_cajon_block.color.set(p.block);
    if (matByName.mat_cajon_led) {
      matByName.mat_cajon_led.color.set(g);
      setDayEmissive(matByName.mat_cajon_led, g, 0.22);
      setNightEmissive(matByName.mat_cajon_led, g, 1.45);
    }
  });

  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.016 * S, 2, smoothK));
  const bodyMesh = markNamedPart(makeMesh('cajon_body_shell', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const tapaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.014 * S, L.bodyH - 0.014 * S, L.tapaThick, 0.005 * S, 2, 2.5));
  const tapaMesh = markNamedPart(makeMesh('cajon_tapa_face', tapaGeo, matTapa));
  tapaMesh.position.set(0, L.bodyCenterY, L.tapaFrontZ - L.tapaThick * 0.5);
  animGroup.add(tapaMesh);
  tapaGeo.dispose();

  const matRosetteDecal = makeCanvasDecal('mat_cajon_rosette', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B2314';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3B2314';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(a) * r * 0.68, cy + Math.sin(a) * r * 0.68, 5, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#5C3820';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.46, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3B2314';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAJON', cx, cy - 10, w * 0.48);
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('PRO ACOUSTIC', cx, cy + 16, w * 0.48);
  }, { size: 256, clipCircle: true, roughness: 0.58, metalness: 0.08 });

  mountSurfaceDecal('cajon_front_rosette', tapaMesh, matRosetteDecal, [L.bodyW * 0.56, L.bodyW * 0.56], {
    face: '+z', shape: 'circle', offsetUV: [0, 0.02 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.034 * S, 0.032 * S, 0.007 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tag = `${sy > 0 ? 't' : 'b'}${sx > 0 ? 'l' : 'r'}`;
      const cap = makeMesh(`cajon_corner_guard_${tag}`, cornerGeo, matBrass);
      cap.position.set(
        sx * (L.bodyW * 0.5 - 0.010 * S),
        L.bodyCenterY + sy * (L.bodyH * 0.5 - 0.010 * S),
        L.tapaFrontZ - 0.010 * S
      );
      animGroup.add(cap);
    }
  }
  cornerGeo.dispose();

  const screwGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  screwGeo.scale(1, 1, 0.55);
  const screwX = L.bodyW * 0.5 - 0.024 * S;
  const screwTopY = L.footH + L.bodyH - 0.022 * S;
  const screwBotY = L.footH + 0.022 * S;
  const screwCoords = [
    [-0.075 * S, screwTopY], [0, screwTopY], [0.075 * S, screwTopY],
    [-0.075 * S, screwBotY], [0, screwBotY], [0.075 * S, screwBotY],
    [-screwX, L.bodyCenterY + 0.11 * S], [-screwX, L.bodyCenterY], [-screwX, L.bodyCenterY - 0.11 * S],
    [screwX, L.bodyCenterY + 0.11 * S], [screwX, L.bodyCenterY], [screwX, L.bodyCenterY - 0.11 * S]
  ];
  for (const [idx, [sx, sy]] of screwCoords.entries()) {
    const screw = makeMesh(`cajon_tapa_screw_${idx + 1}`, screwGeo, matBrass);
    screw.position.set(sx, sy, L.tapaFrontZ + 0.0015 * S);
    animGroup.add(screw);
  }
  screwGeo.dispose();

  const trimRingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.026 * S, 0.009 * S, L.bodyD - 0.026 * S, 0.004 * S, 1, 2.5));
  const trimRing = makeMesh('cajon_seat_piping', trimRingGeo, matBrass);
  trimRing.position.set(0, L.footH + L.bodyH + 0.002 * S, 0);
  animGroup.add(trimRing);
  trimRingGeo.dispose();

  const padGeo = makeRoundedBox(L.bodyW - 0.042 * S, L.seatPadH, L.bodyD - 0.042 * S, 0.009 * S, 2, 2.25);
  const seatPad = markNamedPart(makeMesh('cajon_seat_pad', padGeo, matPad));
  seatPad.position.set(0, L.footH + L.bodyH + L.seatPadH * 0.5, 0);
  animGroup.add(seatPad);
  padGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.82, 0], [L.rFoot, 0.006 * S],
    [L.rFoot * 0.94, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 12);
  const collarGeo = makeLatheProfile([
    [0, L.footH - 0.007 * S], [L.rFoot * 1.12, L.footH - 0.007 * S],
    [L.rFoot * 1.12, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sz > 0 ? 'f' : 'b'}${sx > 0 ? 'l' : 'r'}`;
      const fx = sx * (L.bodyW * 0.5 - 0.046 * S);
      const fz = sz * (L.bodyD * 0.5 - 0.046 * S);
      const foot = markNamedPart(makeMesh(`cajon_foot_${tag}`, footGeo, matRubber));
      foot.position.set(fx, 0, fz);
      const collar = makeMesh(`cajon_foot_collar_${tag}`, collarGeo, matBrass);
      collar.position.set(fx, 0, fz);
      animGroup.add(foot, collar);
    }
  }
  footGeo.dispose(); collarGeo.dispose();

  const portY = L.bodyCenterY - 0.015 * S;
  const cavityGeo = new THREE.CylinderGeometry(L.rPort * 0.94, L.rPort * 0.94, 0.014 * S, 18);
  const cavityMesh = markNamedPart(makeMesh('cajon_rear_port_cavity', cavityGeo, matCavity, false));
  cavityMesh.rotation.x = Math.PI * 0.5;
  cavityMesh.position.set(0, portY, L.bodyBackZ - 0.002 * S);
  animGroup.add(cavityMesh);
  cavityGeo.dispose();

  const portRingGeo = makeLatheProfile([
    [L.rPort * 0.90, 0], [L.rPort * 1.24, 0], [L.rPort * 1.26, 0.008 * S],
    [L.rPort * 1.10, 0.018 * S], [L.rPort * 0.92, 0.016 * S], [L.rPort * 0.90, 0]
  ], 18);
  const portRing = markNamedPart(makeMesh('cajon_rear_port_ring', portRingGeo, matRubber));
  portRing.rotation.x = -Math.PI * 0.5;
  portRing.position.set(0, portY, L.bodyBackZ + 0.004 * S);
  animGroup.add(portRing);
  portRingGeo.dispose();

  const braceGeo = makeRoundedBox(L.rPort * 1.75, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  for (const [bi, by] of [[1, 0.022 * S], [2, -0.022 * S]]) {
    const brace = makeMesh(`cajon_rear_brace_${bi}`, braceGeo, matSteel, false);
    brace.position.set(0, portY + by, L.bodyBackZ - 0.005 * S);
    animGroup.add(brace);
  }
  braceGeo.dispose();

  const matRearBadge = makeCanvasDecal('mat_cajon_rear_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#261C15';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F5DFB0';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SERIES IV · HANDCRAFT', w * 0.5, h * 0.5, w - 24);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.25 });

  mountSurfaceDecal('cajon_rear_badge', bodyMesh, matRearBadge, [0.16 * S, 0.042 * S], {
    face: '-z', offsetUV: [0, 0.135 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const preampPlate = markNamedPart(makeMesh('cajon_preamp_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.046 * S, 0.014 * S, 0.004 * S, 1, 2.5)), matSteel));
  preampPlate.position.set(0, L.footH + 0.056 * S, L.bodyBackZ - 0.004 * S);
  const jackGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.012 * S], [0.007 * S, 0.012 * S], [0.007 * S, 0.004 * S], [0, 0.004 * S]], 10);
  const preampJack = makeMesh('cajon_preamp_jack', jackGeo, matBrass);
  preampJack.rotation.x = -Math.PI * 0.5;
  preampJack.position.set(-0.022 * S, L.footH + 0.056 * S, L.bodyBackZ - 0.008 * S);
  const preampLed = makeMesh('cajon_preamp_led', new THREE.SphereGeometry(0.007 * S, 8, 6), matLed, false);
  preampLed.position.set(0.024 * S, L.footH + 0.056 * S, L.bodyBackZ - 0.011 * S);
  animGroup.add(preampPlate, preampJack, preampLed);
  jackGeo.dispose();

  const snarePlate = makeMesh('cajon_snare_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.064 * S, 0.064 * S, 0.005 * S, 1, 2.5)), matBrass);
  snarePlate.position.set(-L.bodyW * 0.5 - 0.003 * S, L.bodyCenterY + 0.06 * S, 0.04 * S);
  const knobGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.022 * S, 0.012 * S], [0.017 * S, 0.024 * S], [0, 0.024 * S]
  ], 12);
  const snareKnob = markNamedPart(makeMesh('cajon_snare_knob', knobGeo, matRubber));
  snareKnob.rotation.z = Math.PI * 0.5;
  snareKnob.position.set(-L.bodyW * 0.5 - 0.006 * S, L.bodyCenterY + 0.06 * S, 0.04 * S);
  animGroup.add(snarePlate, snareKnob);
  knobGeo.dispose();

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const gripGeo = makeTaperedTube([
      [0, -0.055 * S, 0], [sgn * 0.018 * S, -0.036 * S, 0],
      [sgn * 0.018 * S, 0.036 * S, 0], [0, 0.055 * S, 0]
    ], 0.008 * S, 10, 8, { profile: 'strap' });
    const grip = makeMesh(`cajon_side_handle_${tag}`, gripGeo, matSteel);
    grip.position.set(sgn * (L.bodyW * 0.5 - 0.006 * S), L.bodyCenterY - 0.045 * S, -0.015 * S);
    animGroup.add(grip);
    gripGeo.dispose();
  }

  if (L.hasStageKit) {
    const clampBlock = markNamedPart(makeMesh('cajon_jam_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.052 * S, 0.046 * S, 0.005 * S, 1, 2.5)), matSteel));
    clampBlock.position.set(L.bodyW * 0.5 + 0.005 * S, L.bodyCenterY + 0.095 * S, 0.02 * S);
    animGroup.add(clampBlock);

    makeStrutBetween('cajon_jam_lrod',
      [L.bodyW * 0.5 + 0.008 * S, L.bodyCenterY + 0.095 * S, 0.02 * S],
      [L.bodyW * 0.5 + 0.072 * S, L.bodyCenterY + 0.135 * S, 0.02 * S],
      0.0075 * S, matSteel, { parent: animGroup, embed: 0.010 * S }
    );

    const jamBlock = markNamedPart(makeMesh('cajon_jam_block', bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.042 * S, 0.115 * S, 0.009 * S, 2, 2.4)), matBlock));
    jamBlock.position.set(L.bodyW * 0.5 + 0.088 * S, L.bodyCenterY + 0.145 * S, 0.02 * S);
    const jamStripe = makeMesh('cajon_jam_striker', makeRoundedBox(0.056 * S, 0.010 * S, 0.092 * S, 0.003 * S, 1, 2.5), matBrass);
    jamStripe.position.set(L.bodyW * 0.5 + 0.088 * S, L.bodyCenterY + 0.168 * S, 0.02 * S);
    animGroup.add(jamBlock, jamStripe);

    const holster = markNamedPart(makeMesh('cajon_brush_holster', makeRoundedBox(0.026 * S, 0.145 * S, 0.072 * S, 0.007 * S, 2, 2.4), matPad));
    holster.position.set(-L.bodyW * 0.5 - 0.008 * S, L.bodyCenterY - 0.045 * S, 0.068 * S);
    animGroup.add(holster);

    const brushHandleGeo = makeLatheProfile([[0, 0], [0.0065 * S, 0], [0.0075 * S, 0.19 * S], [0, 0.19 * S]], 8);
    const brushFanGeo = makeLatheProfile([[0, 0], [0.006 * S, 0], [0.017 * S, 0.068 * S], [0, 0.074 * S]], 10);
    for (const [bi, bz, tilt] of [[1, 0.054 * S, -0.06], [2, 0.082 * S, 0.07]]) {
      const handle = makeMesh(`cajon_brush_handle_${bi}`, brushHandleGeo, matRubber);
      handle.position.set(-L.bodyW * 0.5 - 0.012 * S, L.bodyCenterY - 0.095 * S, bz);
      handle.rotation.x = tilt;
      const fan = makeMesh(`cajon_brush_fan_${bi}`, brushFanGeo, matSteel);
      fan.position.set(-L.bodyW * 0.5 - 0.012 * S, L.bodyCenterY + 0.090 * S, bz + tilt * 0.18 * S);
      fan.rotation.x = tilt;
      animGroup.add(handle, fan);
    }
    brushHandleGeo.dispose(); brushFanGeo.dispose();

    const micClamp = makeMesh('cajon_mic_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.030 * S, 0.032 * S, 0.005 * S, 1, 2.5)), matSteel);
    micClamp.position.set(L.rPort * 1.05, portY - L.rPort * 0.35, L.bodyBackZ - 0.012 * S);
    const neckGeo = makeTaperedTube([
      [L.rPort * 1.05, portY - L.rPort * 0.35, L.bodyBackZ - 0.014 * S],
      [L.rPort * 1.15, portY - 0.01 * S, L.bodyBackZ - 0.075 * S],
      [L.rPort * 0.45, portY + 0.01 * S, L.bodyBackZ - 0.085 * S],
      [0.005 * S, portY, L.bodyBackZ - 0.056 * S]
    ], 0.0055 * S, 12, 8);
    const micNeck = makeMesh('cajon_mic_gooseneck', neckGeo, matSteel);
    const micBodyGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.013 * S, 0.034 * S], [0, 0.034 * S]], 10);
    const micBody = markNamedPart(makeMesh('cajon_mic_capsule', micBodyGeo, matRubber));
    micBody.rotation.x = Math.PI * 0.5;
    micBody.position.set(0.005 * S, portY, L.bodyBackZ - 0.062 * S);
    const micGrille = makeMesh('cajon_mic_grille', new THREE.SphereGeometry(0.015 * S, 10, 8), matSteel);
    micGrille.position.set(0.005 * S, portY, L.bodyBackZ - 0.026 * S);
    const micLedRing = makeMesh('cajon_mic_led', new THREE.TorusGeometry(0.012 * S, 0.0025 * S, 6, 12), matLed, false);
    micLedRing.position.set(0.005 * S, portY, L.bodyBackZ - 0.044 * S);
    animGroup.add(micClamp, micNeck, micBody, micGrille, micLedRing);
    neckGeo.dispose(); micBodyGeo.dispose();
  }

  addSocket('seat_point', animGroup, [0, L.seatY, 0], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.seatY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_cajon_body',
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