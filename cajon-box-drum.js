// Asset: cajon_box_drum | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'cajon_box_drum',
  name: 'Cajon Box Drum',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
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
  affordances: ['seating_stool', 'percussion_instrument', 'snare_throw_off', 'customizable_colorway'],
  sceneTags: ['cajon', 'drum', 'percussion', 'music', 'stage', 'stool', 'acoustic', 'wood'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Top ergonomic seat cushion for a seated percussionist',
    top_stack: 'Top surface for resting drumsticks, shakers, or small stage props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'natural_birch',
      options: ['natural_birch', 'ebony_walnut', 'flamenco_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.32,
      min: 0.28,
      max: 0.38,
      step: 0.02
    },
    hasStageMic: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.2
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
      max: 1.12,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Natural Birch Concert',
      values: { colorway: 'natural_birch', accentColor: '', boxWidth: 0.32, hasStageMic: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ebony Busker',
      values: { colorway: 'ebony_walnut', accentColor: '', boxWidth: 0.28, hasStageMic: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Flamenco Studio',
      values: { colorway: 'flamenco_crimson', accentColor: '', boxWidth: 0.38, hasStageMic: true, openAmount: 0.8, nightMode: false, scale: 1.12 }
    },
    night_or_state: {
      label: 'Night Stage Unplugged',
      values: { colorway: 'ebony_walnut', accentColor: '#00E5FF', boxWidth: 0.34, hasStageMic: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Acoustic Crimson Box',
      values: { colorway: 'flamenco_crimson', accentColor: '#FF9E2C', boxWidth: 0.36, hasStageMic: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'acoustic_stage_guitar',
    'studio_condenser_mic_stand',
    'stage_wedge_monitor',
    'wooden_percussion_shaker_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['natural_birch', 'ebony_walnut', 'flamenco_crimson'], 'natural_birch');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.28, 0.38, 0.32);
  const hasStageMic = options.hasStageMic !== undefined ? Boolean(options.hasStageMic) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.12, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasStageMic, openAmount, nightMode, scale: scaleVal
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
    natural_birch:    { body: '#8C5E36', tapa: '#D8B482', trimWood: '#5E3A1E', pad: '#2E343E', brass: '#D4A24C', iron: '#383F49', led: '#FF9E2C' },
    ebony_walnut:     { body: '#4A3324', tapa: '#9C6B3F', trimWood: '#2A1D16', pad: '#232830', brass: '#E2B45A', iron: '#2C313A', led: '#00E5FF' },
    flamenco_crimson: { body: '#7D2C35', tapa: '#CFA06A', trimWood: '#461C22', pad: '#2B2528', brass: '#DCA84E', iron: '#363A42', led: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.natural_birch;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const footH = 0.024 * S;
  const bodyW = boxWidth * S;
  const bodyD = 0.31 * S;
  const bodyH = 0.42 * S;
  const padH = 0.018 * S;
  const seatTopY = footH + bodyH + padH;
  const bodyCenterY = footH + bodyH * 0.5;
  const tapaThick = 0.014 * S;
  const rPort = 0.064 * S;
  const portY = footH + bodyH * 0.44;
  const leverY = footH + bodyH * 0.62;
  const rFoot = 0.022 * S;

  const L = strictLayout({
    S, footH, bodyW, bodyD, bodyH, padH, seatTopY, bodyCenterY,
    tapaThick, rPort, portY, leverY, rFoot
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matBody = makeMat('mat_cajon_body', 'wood_natural', {
    color: pal.body, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matTapa = makeMat('mat_cajon_tapa', 'wood_natural', {
    color: pal.tapa, roughness: 0.66, metalness: 0.02, microKind: 'wood'
  });
  const matTrimWood = makeMat('mat_cajon_trim_wood', 'wood_natural', {
    color: pal.trimWood, roughness: 0.76, metalness: 0.02, microKind: 'wood'
  });
  const matPad = makeMat('mat_cajon_pad', 'secondary_trim', {
    color: pal.pad, roughness: 0.84, metalness: 0.02, microKind: 'leather'
  });
  const matRubber = makeMat('mat_cajon_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matInterior = makeMat('mat_cajon_interior', 'primary_surface', {
    color: '#1C1815', roughness: 0.90, metalness: 0.02
  });
  const matBrass = makeMat('mat_cajon_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_cajon_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matLed = makeMat('mat_cajon_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.natural_birch;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_cajon_body) matByName.mat_cajon_body.color.set(p.body);
    if (matByName.mat_cajon_tapa) matByName.mat_cajon_tapa.color.set(p.tapa);
    if (matByName.mat_cajon_trim_wood) matByName.mat_cajon_trim_wood.color.set(p.trimWood);
    if (matByName.mat_cajon_pad) matByName.mat_cajon_pad.color.set(p.pad);
    if (matByName.mat_cajon_brass) matByName.mat_cajon_brass.color.set(p.brass);
    if (matByName.mat_cajon_iron) matByName.mat_cajon_iron.color.set(p.iron);
    if (matByName.mat_cajon_led) {
      matByName.mat_cajon_led.color.set(gHex);
      setDayEmissive(matByName.mat_cajon_led, gHex, 0.22);
      setNightEmissive(matByName.mat_cajon_led, gHex, 1.45);
    }
  });

  const bodyGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.020 * S, 2, smoothVal);
  const bodyMesh = markNamedPart(makeMesh('cajon_resonator_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const rimBandGeo = makeRoundedBox(L.bodyW + 0.012 * S, 0.026 * S, L.bodyD + 0.012 * S, 0.010 * S, 2, 2.4);
  const topRim = markNamedPart(makeMesh('cajon_top_rim', rimBandGeo, matTrimWood));
  topRim.position.set(0, L.footH + L.bodyH - 0.014 * S, 0);
  const botRim = markNamedPart(makeMesh('cajon_bottom_rim', rimBandGeo, matTrimWood));
  botRim.position.set(0, L.footH + 0.014 * S, 0);
  animGroup.add(topRim, botRim);
  rimBandGeo.dispose();

  const tapaW = L.bodyW - 0.024 * S;
  const tapaH = L.bodyH - 0.036 * S;
  const tapaGeo = makeRoundedBox(tapaW, tapaH, L.tapaThick, 0.008 * S, 2, 2.5);
  const tapaMesh = markNamedPart(makeMesh('cajon_tapa_front', tapaGeo, matTapa));
  tapaMesh.position.set(0, L.bodyCenterY, L.bodyD * 0.5 + L.tapaThick * 0.5 - 0.004 * S);
  animGroup.add(tapaMesh);
  tapaGeo.dispose();

  const matTapaDecal = makeCanvasDecal('mat_cajon_tapa_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(62, 34, 16, 0.85)';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.lineWidth = 2.5;
    ctx2d.strokeRect(36, 36, w - 72, h - 72);

    const cx = w * 0.5;
    const cy = h * 0.42;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 78, 0, Math.PI * 2);
    ctx2d.strokeStyle = 'rgba(72, 40, 18, 0.82)';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 58, 0, Math.PI * 2);
    ctx2d.strokeStyle = 'rgba(212, 162, 76, 0.92)';
    ctx2d.lineWidth = 5;
    ctx2d.stroke();

    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * 32, cy + Math.sin(a) * 32);
      ctx2d.lineTo(cx + Math.cos(a) * 52, cy + Math.sin(a) * 52);
      ctx2d.strokeStyle = 'rgba(72, 40, 18, 0.75)';
      ctx2d.lineWidth = 3;
      ctx2d.stroke();
    }

    ctx2d.fillStyle = 'rgba(54, 28, 12, 0.92)';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RITMO', cx, h * 0.74, w - 110);
    ctx2d.font = '600 18px sans-serif';
    ctx2d.fillStyle = 'rgba(92, 52, 24, 0.85)';
    ctx2d.fillText('CONCERT CAJON', cx, h * 0.82, w - 110);
  }, { width: 512, height: 512, roughness: 0.62, metalness: 0.05 });

  mountSurfaceDecal('cajon_tapa_artwork', tapaMesh, matTapaDecal, [tapaW * 0.82, tapaH * 0.84], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const screwGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  const tapaFrontZ = L.bodyD * 0.5 + L.tapaThick - 0.003 * S;
  const screwCoords = [
    [-tapaW * 0.42, L.bodyCenterY + tapaH * 0.43],
    [0, L.bodyCenterY + tapaH * 0.43],
    [tapaW * 0.42, L.bodyCenterY + tapaH * 0.43],
    [-tapaW * 0.42, L.bodyCenterY + tapaH * 0.14],
    [tapaW * 0.42, L.bodyCenterY + tapaH * 0.14],
    [-tapaW * 0.42, L.bodyCenterY - tapaH * 0.14],
    [tapaW * 0.42, L.bodyCenterY - tapaH * 0.14],
    [-tapaW * 0.42, L.bodyCenterY - tapaH * 0.43],
    [0, L.bodyCenterY - tapaH * 0.43],
    [tapaW * 0.42, L.bodyCenterY - tapaH * 0.43]
  ];
  for (const [idx, [sx, sy]] of screwCoords.entries()) {
    const screw = makeMesh(`cajon_tapa_screw_${idx + 1}`, screwGeo, matBrass, false);
    screw.scale.set(1, 1, 0.55);
    screw.position.set(sx, sy, tapaFrontZ);
    animGroup.add(screw);
  }
  screwGeo.dispose();

  const seatPadGeo = makeRoundedBox(L.bodyW - 0.032 * S, L.padH, L.bodyD - 0.032 * S, 0.011 * S, 2, 2.2);
  const seatPad = markNamedPart(makeMesh('cajon_seat_cushion', seatPadGeo, matPad));
  seatPad.position.set(0, L.footH + L.bodyH + L.padH * 0.5 - 0.002 * S, 0);
  animGroup.add(seatPad);
  seatPadGeo.dispose();

  const seatWeltGeo = makeRoundedBox(L.bodyW - 0.056 * S, 0.006 * S, L.bodyD - 0.056 * S, 0.004 * S, 1, 2.4);
  const seatWelt = makeMesh('cajon_seat_welt', seatWeltGeo, matTrimWood);
  seatWelt.position.set(0, L.seatTopY - 0.003 * S, 0);
  animGroup.add(seatWelt);
  seatWeltGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.92, 0],
    [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.86, L.footH],
    [0, L.footH]
  ], 12);
  const ferruleGeo = makeLatheProfile([
    [0, L.footH * 0.58],
    [L.rFoot * 0.98, L.footH * 0.58],
    [L.rFoot * 0.94, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 12);
  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.038 * S, 0.038 * S, 0.008 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.bodyW * 0.5 - 0.044 * S);
      const fz = sz * (L.bodyD * 0.5 - 0.044 * S);
      const foot = markNamedPart(makeMesh(`cajon_foot_${tag}`, footGeo, matRubber));
      foot.position.set(fx, 0, fz);
      const fer = makeMesh(`cajon_foot_collar_${tag}`, ferruleGeo, matBrass);
      fer.position.set(fx, 0, fz);
      animGroup.add(foot, fer);

      const botCorner = makeMesh(`cajon_corner_bot_${tag}`, cornerCapGeo, matBrass);
      botCorner.position.set(sx * (L.bodyW * 0.5 - 0.006 * S), L.footH + 0.016 * S, sz * (L.bodyD * 0.5 - 0.006 * S));
      animGroup.add(botCorner);
    }
  }
  footGeo.dispose();
  ferruleGeo.dispose();
  cornerCapGeo.dispose();

  const portRingGeo = makeLatheProfile([
    [L.rPort * 0.86, 0],
    [L.rPort * 1.18, 0],
    [L.rPort * 1.16, 0.014 * S],
    [L.rPort * 0.94, 0.018 * S],
    [L.rPort * 0.86, 0.010 * S],
    [L.rPort * 0.86, 0]
  ], 18);
  const portRing = markNamedPart(makeMesh('cajon_rear_sound_port_ring', portRingGeo, matTrimWood));
  portRing.rotation.x = -Math.PI / 2;
  portRing.position.set(0, L.portY, -L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(portRing);
  portRingGeo.dispose();

  const portCupGeo = makeLatheProfile([
    [0, 0],
    [L.rPort * 0.87, 0],
    [L.rPort * 0.87, 0.012 * S],
    [0, 0.012 * S]
  ], 16);
  const portCup = markNamedPart(makeMesh('cajon_rear_port_cavity', portCupGeo, matInterior));
  portCup.rotation.x = -Math.PI / 2;
  portCup.position.set(0, L.portY, -L.bodyD * 0.5 + 0.001 * S);
  animGroup.add(portCup);
  portCupGeo.dispose();

  for (const [wIdx, wx] of [-0.022 * S, 0, 0.022 * S].entries()) {
    makeStrutBetween(
      `cajon_internal_snare_wire_${wIdx + 1}`,
      [wx, L.portY - L.rPort * 0.66, -L.bodyD * 0.5 - 0.006 * S],
      [wx, L.portY + L.rPort * 0.66, -L.bodyD * 0.5 - 0.006 * S],
      0.0022 * S,
      matBrass,
      { parent: animGroup, embed: 0.004 * S, radialSeg: 6, shadow: false }
    );
  }

  const rearBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.042 * S, 0.010 * S, 0.004 * S, 1, 2.8));
  const rearBadge = markNamedPart(makeMesh('cajon_rear_maker_plate', rearBadgeGeo, matBrass));
  rearBadge.position.set(0, L.footH + 0.072 * S, -L.bodyD * 0.5 - 0.003 * S);
  animGroup.add(rearBadge);
  rearBadgeGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_cajon_rear_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F6D98B';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STAGE SERIES', w * 0.5, h * 0.5, w - 24);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.35 });

  mountSurfaceDecal('cajon_rear_badge_label', rearBadge, matRearDecal, [0.094 * S, 0.032 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const leverPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.088 * S, 0.056 * S, 0.005 * S, 1, 2.6));
  const leverPlate = markNamedPart(makeMesh('cajon_snare_lever_plate', leverPlateGeo, matIron));
  leverPlate.position.set(-L.bodyW * 0.5 - 0.004 * S, L.leverY, 0.02 * S);
  animGroup.add(leverPlate);
  leverPlateGeo.dispose();

  const ledBezelGeo = makeLatheProfile([
    [0, 0],
    [0.009 * S, 0],
    [0.009 * S, 0.008 * S],
    [0, 0.008 * S]
  ], 10);
  const ledBezel = makeMesh('cajon_snare_led_bezel', ledBezelGeo, matBrass, false);
  ledBezel.rotation.z = Math.PI / 2;
  ledBezel.position.set(-L.bodyW * 0.5 - 0.008 * S, L.leverY + 0.026 * S, 0.02 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledLens = makeMesh('cajon_snare_status_led', new THREE.SphereGeometry(0.0065 * S, 8, 6), matLed, false);
  ledLens.position.set(-L.bodyW * 0.5 - 0.015 * S, L.leverY + 0.026 * S, 0.02 * S);
  animGroup.add(ledLens);

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.bodyW * 0.5 - 0.012 * S, L.leverY - 0.008 * S, 0.02 * S], {
    role: 'snare_throw_off',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 0.95, 0, 0] });

  const leverHubGeo = makeLatheProfile([
    [0, 0],
    [0.013 * S, 0],
    [0.011 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 10);
  const leverHub = makeMesh('cajon_lever_hub', leverHubGeo, matBrass);
  leverHub.rotation.z = Math.PI / 2;
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.072 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const leverArm = markNamedPart(makeMesh('cajon_snare_lever_arm', leverArmGeo, matBrass));
  leverArm.position.set(-0.014 * S, -0.032 * S, 0);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverKnobGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0.004 * S],
    [0.015 * S, 0.016 * S],
    [0.011 * S, 0.028 * S],
    [0, 0.030 * S]
  ], 12);
  const leverKnob = makeMesh('cajon_snare_lever_knob', leverKnobGeo, matTrimWood);
  leverKnob.position.set(-0.014 * S, -0.088 * S, 0);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  const jackPanelGeo = makeRecessedPanel(0.020 * S, 0.088 * S, 0.068 * S, 0.010 * S, 0.010 * S, 0.004 * S, { upAxis: '+x' });
  const jackPanel = markNamedPart(makeMesh('cajon_piezo_jack_plate', jackPanelGeo, matIron));
  jackPanel.position.set(L.bodyW * 0.5 + 0.002 * S, L.footH + 0.11 * S, -0.04 * S);
  animGroup.add(jackPanel);
  jackPanelGeo.dispose();

  const jackNutGeo = makeLatheProfile([
    [0, 0],
    [0.011 * S, 0],
    [0.011 * S, 0.012 * S],
    [0.006 * S, 0.012 * S],
    [0.006 * S, 0.004 * S],
    [0, 0.004 * S]
  ], 8);
  const jackNut = makeMesh('cajon_output_jack', jackNutGeo, matBrass);
  jackNut.rotation.z = -Math.PI / 2;
  jackNut.position.set(L.bodyW * 0.5 + 0.004 * S, L.footH + 0.092 * S, -0.04 * S);
  animGroup.add(jackNut);
  jackNutGeo.dispose();

  const dialGeo = makeLatheProfile([
    [0, 0],
    [0.013 * S, 0],
    [0.012 * S, 0.014 * S],
    [0.010 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 12);
  const toneDial = makeMesh('cajon_piezo_tone_dial', dialGeo, matBrass);
  toneDial.rotation.z = -Math.PI / 2;
  toneDial.position.set(L.bodyW * 0.5 + 0.004 * S, L.footH + 0.128 * S, -0.04 * S);
  animGroup.add(toneDial);
  dialGeo.dispose();

  const tapBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.044 * S, 0.125 * S, 0.007 * S, 1, 2.5));
  const tapBlock = markNamedPart(makeMesh('cajon_side_jingle_block', tapBlockGeo, matTrimWood));
  tapBlock.position.set(L.bodyW * 0.5 + 0.008 * S, L.footH + L.bodyH * 0.72, 0.03 * S);
  animGroup.add(tapBlock);
  tapBlockGeo.dispose();

  const jingleGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.016 * S, 0.004 * S],
    [0, 0.004 * S]
  ], 12);
  for (const [jIdx, jz] of [-0.004 * S, 0.064 * S].entries()) {
    const jingle = makeMesh(`cajon_side_jingle_${jIdx + 1}`, jingleGeo, matBrass);
    jingle.rotation.z = -Math.PI / 2;
    jingle.position.set(L.bodyW * 0.5 + 0.018 * S, L.footH + L.bodyH * 0.72, jz);
    animGroup.add(jingle);
  }
  jingleGeo.dispose();

  if (hasStageMic) {
    const clampX = 0.088 * S;
    const clampY = L.footH + 0.036 * S;
    const clampZ = -L.bodyD * 0.5 - 0.008 * S;

    const micClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.026 * S, 0.006 * S, 1, 2.6));
    const micClamp = markNamedPart(makeMesh('cajon_mic_clamp', micClampGeo, matIron));
    micClamp.position.set(clampX, clampY, clampZ);
    animGroup.add(micClamp);
    micClampGeo.dispose();

    const elbowPt = [clampX + 0.024 * S, L.portY - 0.042 * S, clampZ - 0.078 * S];
    const micHeadPt = [0.018 * S, L.portY - 0.008 * S, -L.bodyD * 0.5 - 0.092 * S];

    makeStrutBetween('cajon_mic_boom_lower', [clampX, clampY, clampZ], elbowPt, 0.0065 * S, matIron, {
      parent: animGroup, embed: 0.010 * S, radialSeg: 8
    });
    makeStrutBetween('cajon_mic_boom_upper', elbowPt, micHeadPt, 0.0055 * S, matBrass, {
      parent: animGroup, embed: 0.010 * S, radialSeg: 8
    });

    const micJointGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    const micJoint = makeMesh('cajon_mic_boom_joint', micJointGeo, matBrass);
    micJoint.position.set(elbowPt[0], elbowPt[1], elbowPt[2]);
    animGroup.add(micJoint);
    micJointGeo.dispose();

    const micBodyGeo = makeLatheProfile([
      [0, -0.032 * S],
      [0.014 * S, -0.030 * S],
      [0.018 * S, 0.012 * S],
      [0.016 * S, 0.032 * S],
      [0, 0.036 * S]
    ], 14);
    const micBody = markNamedPart(makeMesh('cajon_stage_mic_capsule', micBodyGeo, matIron));
    micBody.position.set(micHeadPt[0], micHeadPt[1], micHeadPt[2]);
    micBody.rotation.set(Math.PI / 2 - 0.10, 0.16, 0);
    animGroup.add(micBody);
    micBodyGeo.dispose();

    const micRingGeo = new THREE.TorusGeometry(0.0175 * S, 0.0032 * S, 8, 16);
    const micRing = makeMesh('cajon_stage_mic_led_ring', micRingGeo, matLed, false);
    micRing.position.set(micHeadPt[0] - 0.002 * S, micHeadPt[1] + 0.001 * S, micHeadPt[2] + 0.014 * S);
    micRing.rotation.set(0.10, 0.16, 0);
    animGroup.add(micRing);
    micRingGeo.dispose();
  }

  addSocket('seat_point', animGroup, [0, L.seatTopY, 0], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.seatTopY, 0], [0, 0, 0], {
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