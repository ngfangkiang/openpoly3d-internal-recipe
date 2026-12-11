// Asset: retro_vcr_deck | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: #11 interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Motorized VHS cassette bay, hinged flap, VFD timecode display, jog dial & rear RCA I/O.

export const meta = {
  id: 'retro_vcr_deck',
  name: 'Retro VHS VCR Deck',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_prop', 'customizable_colorway'],
  sceneTags: ['retro', 'vcr', 'vhs', 'electronics', '80s', '90s', 'deck', 'media'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the motorized VHS cassette carriage for tape cartridges',
    top_stack: 'Top deck cover for stacking CRT TVs, VHS boxes, or remote controls',
    slot_1: 'Front A/V input cluster for camcorder or retro console cables'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'charcoal_hifi',
      options: ['charcoal_hifi', 'silver_champagne', 'woodgrain_80s']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deckWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.40,
      max: 0.60,
      step: 0.02
    },
    hasTapeInserted: {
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
      min: 0.75,
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Charcoal Hi-Fi Deck',
      values: { colorway: 'charcoal_hifi', accentColor: '', deckWidth: 0.48, hasTapeInserted: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Silver Empty Deck',
      values: { colorway: 'silver_champagne', accentColor: '', deckWidth: 0.40, hasTapeInserted: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: '80s Woodgrain Ejecting Tape',
      values: { colorway: 'woodgrain_80s', accentColor: '', deckWidth: 0.60, hasTapeInserted: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight VFD Glow Playback',
      values: { colorway: 'charcoal_hifi', accentColor: '#00E5FF', deckWidth: 0.50, hasTapeInserted: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Silver Open Bay',
      values: { colorway: 'silver_champagne', accentColor: '#FF9E2C', deckWidth: 0.54, hasTapeInserted: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vhs_cassette_tape',
    'retro_crt_television',
    'vcr_infrared_remote',
    'retro_cassette_boombox'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['charcoal_hifi', 'silver_champagne', 'woodgrain_80s'], 'charcoal_hifi');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deckWidth = clamp(options.deckWidth, 0.40, 0.60, 0.48);
  const hasTapeInserted = options.hasTapeInserted !== undefined ? Boolean(options.hasTapeInserted) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, deckWidth, hasTapeInserted, openAmount, nightMode, scale: scaleVal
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
    charcoal_hifi: {
      chassis: '#2F343D',
      fascia: '#252930',
      cheek: '#3B414D',
      metal: '#B8C4D0',
      knob: '#434A56',
      vfd: '#00E5C8',
      led: '#35F29E'
    },
    silver_champagne: {
      chassis: '#A8B0BA',
      fascia: '#8C949E',
      cheek: '#727A84',
      metal: '#D4DCE4',
      knob: '#525A66',
      vfd: '#2EE6FF',
      led: '#FF9E2C'
    },
    woodgrain_80s: {
      chassis: '#3A3D44',
      fascia: '#2B2E34',
      cheek: '#7D4E2B',
      metal: '#C8B282',
      knob: '#464952',
      vfd: '#4EFFA1',
      led: '#FF6B35'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.charcoal_hifi;
  const vfdHex = resolveHex(accentColor, pal.vfd);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = deckWidth * S;
  const bodyH = 0.112 * S;
  const bodyD = 0.32 * S;
  const footH = 0.018 * S;
  const rFoot = 0.026 * S;
  const cheekW = 0.016 * S;
  const topCapH = 0.010 * S;
  const fasciaD = 0.024 * S;
  const frontZ = bodyD * 0.5 + fasciaD;
  const rearZ = -bodyD * 0.5;
  const bodyBaseY = footH;
  const bodyCenterY = footH + bodyH * 0.5;
  const bodyTopY = footH + bodyH;
  const slotW = Math.min(bodyW * 0.46, 0.235 * S);
  const slotH = 0.038 * S;
  const slotBayD = 0.064 * S;
  const slotCenterX = -bodyW * 0.21;
  const slotCenterY = bodyBaseY + bodyH * 0.64;
  const vfdW = bodyW * 0.29;
  const vfdH = 0.036 * S;
  const vfdCenterX = bodyW * 0.16;
  const vfdCenterY = slotCenterY;
  const dialCenterX = bodyW * 0.39;
  const dialCenterY = bodyBaseY + bodyH * 0.44;
  const rDial = 0.023 * S;
  const tapeSlideMax = 0.072 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, rFoot, cheekW, topCapH, fasciaD,
    frontZ, rearZ, bodyBaseY, bodyCenterY, bodyTopY,
    slotW, slotH, slotBayD, slotCenterX, slotCenterY,
    vfdW, vfdH, vfdCenterX, vfdCenterY,
    dialCenterX, dialCenterY, rDial, tapeSlideMax
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matChassis = makeMat('mat_vcr_chassis', 'primary_surface', {
    color: pal.chassis,
    roughness: 0.44,
    metalness: 0.36,
    hdrMetalness: 0.72,
    weathering: 'subtle'
  });
  const matFascia = makeMat('mat_vcr_fascia', 'secondary_trim', {
    color: pal.fascia,
    roughness: 0.72,
    metalness: 0.06,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matCheek = makeMat('mat_vcr_cheek', 'wood_natural', {
    color: pal.cheek,
    roughness: colorway === 'woodgrain_80s' ? 0.70 : 0.48,
    metalness: colorway === 'woodgrain_80s' ? 0.02 : 0.24
  });
  const matRubber = makeMat('mat_vcr_rubber', 'secondary_trim', {
    color: '#22262C',
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_vcr_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matKnob = makeMat('mat_vcr_knob', 'secondary_trim', {
    color: pal.knob,
    roughness: 0.58,
    metalness: 0.14,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_vcr_glass', 'glass_clear', {
    color: '#A2D8F2',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.32,
    depthWrite: false
  });
  const matLed = makeMat('mat_vcr_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matRedAccent = makeMat('mat_vcr_red', 'cloth_accent', {
    color: '#D93B48',
    roughness: 0.38,
    metalness: 0.06
  });
  const matYellowAccent = makeMat('mat_vcr_yellow', 'cloth_accent', {
    color: '#E8B838',
    roughness: 0.38,
    metalness: 0.06
  });
  const matReelWhite = makeMat('mat_vcr_reel', 'secondary_trim', {
    color: '#ECE9E0',
    roughness: 0.46,
    metalness: 0.04
  });

  const matVfdDecal = makeCanvasDecal('mat_vcr_vfd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#091114';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1D3338';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);

    ctx2d.fillStyle = vfdHex;
    ctx2d.font = 'bold 58px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('12:00', 24, h * 0.46, w * 0.48);

    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('PLAY >   SP   HI-FI', 24, h * 0.80, w * 0.56);

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('STEREO', w - 22, h * 0.26, w * 0.28);

    for (let i = 0; i < 9; i++) {
      ctx2d.fillStyle = i < 6 ? vfdHex : (i < 8 ? '#FF9E2C' : '#FF3B6B');
      ctx2d.fillRect(w * 0.62 + i * 18, h * 0.44, 12, 16);
      ctx2d.fillRect(w * 0.62 + i * 18, h * 0.66, 12, 16);
    }
  }, {
    width: 512,
    height: 160,
    transparent: false,
    roughness: 0.20,
    metalness: 0.05,
    emissive: vfdHex,
    emissiveIntensity: nightMode ? 1.25 : 0.24,
    dayEmissive: vfdHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: vfdHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matFlapDecal = makeCanvasDecal('mat_vcr_flap_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B1F26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E7A8A';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VHS', 18, h * 0.50, 88);
    ctx2d.fillStyle = '#C9A24B';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('4-HEAD HI-FI', w - 18, h * 0.50, w - 126);
  }, { width: 256, height: 80, roughness: 0.36, metalness: 0.18 });

  const matRearPlateDecal = makeCanvasDecal('mat_vcr_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1F232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA5B4';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('VIDEO CASSETTE RECORDER', 14, 30, w - 28);
    ctx2d.font = '14px monospace';
    ctx2d.fillStyle = '#B4C0CE';
    ctx2d.fillText('MODEL VR-8800 HQ', 14, 58, w - 28);
    ctx2d.fillText('AC 240V ~ 50/60Hz 18W', 14, 82, w - 28);
    ctx2d.fillText('RF IN/OUT · AV STEREO', 14, 106, w - 28);
  }, { width: 256, height: 128, roughness: 0.45, metalness: 0.12 });

  const matTopBadgeDecal = makeCanvasDecal('mat_vcr_top_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SUPER VHS · HQ DECK', w * 0.5, h * 0.5, w - 20);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.22 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.charcoal_hifi;
    const nextVfd = rHex(applied.accentColor, p.vfd);
    const nextLed = rHex(applied.accentColor, p.led);
    if (matByName.mat_vcr_chassis) matByName.mat_vcr_chassis.color.set(p.chassis);
    if (matByName.mat_vcr_fascia) matByName.mat_vcr_fascia.color.set(p.fascia);
    if (matByName.mat_vcr_cheek) matByName.mat_vcr_cheek.color.set(p.cheek);
    if (matByName.mat_vcr_metal) matByName.mat_vcr_metal.color.set(p.metal);
    if (matByName.mat_vcr_knob) matByName.mat_vcr_knob.color.set(p.knob);
    if (matByName.mat_vcr_led) {
      matByName.mat_vcr_led.color.set(nextLed);
      setDayEmissive(matByName.mat_vcr_led, nextLed, 0.28);
      setNightEmissive(matByName.mat_vcr_led, nextLed, 1.45);
    }
    if (matByName.mat_vcr_vfd_decal) {
      setDayEmissive(matByName.mat_vcr_vfd_decal, nextVfd, 0.24);
      setNightEmissive(matByName.mat_vcr_vfd_decal, nextVfd, 1.25);
    }
  });

  // 1. Isolation Feet (watertight lathe profiles + brushed trim collars)
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.88, 0],
    [L.rFoot, L.footH * 0.22],
    [L.rFoot * 0.96, L.footH * 0.86],
    [L.rFoot * 0.82, L.footH],
    [0, L.footH]
  ], lodSeg(14, 10));
  const footRingGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 1.03, 0],
    [L.rFoot * 1.03, L.footH * 0.28],
    [0, L.footH * 0.28]
  ], lodSeg(14, 10));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.bodyW * 0.5 - 0.052 * S);
      const fz = sz * (L.bodyD * 0.5 - 0.048 * S);
      const foot = makeMesh(`vcr_foot_${tag}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);
      const ring = makeMesh(`vcr_foot_ring_${tag}`, footRingGeo, matMetal);
      ring.position.set(fx, L.footH * 0.42, fz);
      animGroup.add(ring);
    }
  }
  footGeo.dispose();
  footRingGeo.dispose();

  // 2. Main Chassis Body, Top Lid Cover & Side Wood/Trim Cheeks
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.010 * S, {
    segments: 2, smoothness: smoothVal
  }));
  const chassisMesh = markNamedPart(makeMesh('vcr_chassis_body', chassisGeo, matChassis));
  chassisMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.024 * S, L.topCapH, L.bodyD - 0.022 * S, 0.004 * S, {
    segments: 2, smoothness: 2.2
  }));
  const topCap = markNamedPart(makeMesh('vcr_top_cover', topCapGeo, matChassis));
  topCap.position.set(0, L.bodyTopY + L.topCapH * 0.35, -0.002 * S);
  animGroup.add(topCap);
  topCapGeo.dispose();

  mountSurfaceDecal('vcr_top_badge_decal', topCap, matTopBadgeDecal, [0.15 * S, 0.036 * S], {
    face: '+y',
    offsetUV: [-L.bodyW * 0.24, -L.bodyD * 0.26],
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // Top cooling louver ribs (detailed top-down view)
  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.78, 0.0045 * S, 0.010 * S, 0.0018 * S, 1, 2.5));
  for (let i = 0; i < 6; i++) {
    const louver = makeMesh(`vcr_top_louver_${i + 1}`, louverGeo, matRubber);
    louver.position.set(0, L.bodyTopY + L.topCapH * 0.85, -L.bodyD * 0.04 - i * 0.022 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // Side Cheeks + Chunky Side Screws
  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekW, L.bodyH * 0.92, L.bodyD + 0.014 * S, 0.006 * S, {
    segments: 2, smoothness: 2.3
  }));
  const screwGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`vcr_side_cheek_${sideTag}`, cheekGeo, matCheek));
    cheek.position.set(sx * (L.bodyW * 0.5 + L.cheekW * 0.28), L.bodyCenterY, 0.004 * S);
    animGroup.add(cheek);

    for (const sz of [-1, 1]) {
      const screw = makeMesh(`vcr_cheek_screw_${sideTag}_${sz > 0 ? 'f' : 'b'}`, screwGeo, matMetal);
      screw.position.set(sx * (L.bodyW * 0.5 + L.cheekW * 0.78), L.bodyCenterY, sz * (L.bodyD * 0.36));
      animGroup.add(screw);
    }
  }
  cheekGeo.dispose();
  screwGeo.dispose();

  // 3. Sculpted Front Fascia Faceplate + Metallic Horizontal Trim Strip
  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.012 * S, L.bodyH - 0.010 * S, L.fasciaD, 0.007 * S, {
    segments: 2, smoothness: 2.4
  }));
  const fasciaMesh = markNamedPart(makeMesh('vcr_front_fascia', fasciaGeo, matFascia));
  fasciaMesh.position.set(0, L.bodyCenterY, L.bodyD * 0.5 + L.fasciaD * 0.35);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  const trimBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.028 * S, 0.0065 * S, 0.010 * S, 0.0022 * S, 1, 2.8));
  const trimBar = makeMesh('vcr_front_trim_bar', trimBarGeo, matMetal);
  trimBar.position.set(0, L.bodyBaseY + L.bodyH * 0.35, L.frontZ + 0.001 * S);
  animGroup.add(trimBar);
  trimBarGeo.dispose();

  // 4. Recessed VHS Cassette Bay (True Hollow Cavity on +Z)
  const bayGeo = makeRecessedPanel(L.slotW, L.slotH, L.slotBayD, 0.008 * S, L.slotBayD * 0.80, 0.004 * S, { face: '+z' });
  const bayMesh = markNamedPart(makeMesh('vcr_cassette_bay', bayGeo, matRubber));
  bayMesh.position.set(L.slotCenterX, L.slotCenterY, L.frontZ - L.slotBayD * 0.42);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  // Motorized Prismatic Tape Carriage (`drawer_tape_pivot`)
  const drawerTapePivot = markNamedPart(mountPivotAtLocal(
    'drawer_tape_pivot',
    animGroup,
    [L.slotCenterX, L.slotCenterY, L.frontZ - L.slotBayD * 0.46],
    {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, L.tapeSlideMax] },
      defaultOpenRatio: openAmount
    }
  ));
  const drawerTapeOffset = makeOffsetGroup(drawerTapePivot, 'drawer_tape_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * L.tapeSlideMax]
  });

  // Metal loading cradle tray inside the bay
  const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slotW - 0.022 * S, 0.005 * S, 0.056 * S, 0.0015 * S, 1, 2.5));
  const trayMesh = makeMesh('vcr_tape_carriage', trayGeo, matMetal);
  trayMesh.position.set(0, -L.slotH * 0.24, 0.006 * S);
  drawerTapeOffset.add(trayMesh);
  trayGeo.dispose();

  // Optional Inserted VHS Cassette Cartridge (structure knob toggles meshes)
  if (hasTapeInserted) {
    const tapeW = L.slotW - 0.032 * S;
    const tapeH = 0.020 * S;
    const tapeD = 0.088 * S;
    const tapeGeo = bakeConvexEdgeHighlight(makeRoundedBox(tapeW, tapeH, tapeD, 0.003 * S, 1, 2.4));
    const tapeMesh = markNamedPart(makeMesh('vhs_cassette_body', tapeGeo, matRubber));
    tapeMesh.position.set(0, 0, -0.012 * S);
    drawerTapeOffset.add(tapeMesh);
    tapeGeo.dispose();

    const rReel = 0.014 * S;
    const reelGeo = makeLatheProfile([
      [0, 0],
      [rReel, 0],
      [rReel, 0.004 * S],
      [0, 0.004 * S]
    ], lodSeg(12, 8));
    for (const sx of [-1, 1]) {
      const reel = makeMesh(`vhs_reel_${sx > 0 ? 'l' : 'r'}`, reelGeo, matReelWhite);
      reel.position.set(sx * tapeW * 0.24, tapeH * 0.42, -0.014 * S);
      drawerTapeOffset.add(reel);
    }
    reelGeo.dispose();

    const matTapeLabel = makeCanvasDecal('mat_vhs_spine_label', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F2EFE6';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#D93B48';
      ctx2d.fillRect(0, 0, w, 12);
      ctx2d.fillStyle = '#1E242C';
      ctx2d.font = 'bold 24px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('T-120 · HOME VIDEO', w * 0.5, h * 0.62, w - 18);
    }, { width: 256, height: 64, roughness: 0.65, metalness: 0.02 });

    mountSurfaceDecal('vhs_tape_spine_decal', tapeMesh, matTapeLabel, [tapeW * 0.82, tapeH * 0.68], {
      face: '+z',
      surfaceOffset: 0.003 * S,
      parent: drawerTapeOffset
    });
  }

  // Hinged Cassette Flap (`cassette_flap_pivot`, swings upward/outward on -X)
  const flapHingeY = L.slotCenterY + L.slotH * 0.44;
  const flapHingeZ = L.frontZ + 0.004 * S;
  const cassetteFlapPivot = markNamedPart(mountPivotAtLocal('cassette_flap_pivot', animGroup, [L.slotCenterX, flapHingeY, flapHingeZ], {
    role: 'flap_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const cassetteFlapOffset = makeOffsetGroup(cassetteFlapPivot, 'cassette_flap_offset', {
    rot: [-openAmount * 1.18, 0, 0],
    pos: [0, 0, 0]
  });

  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slotW - 0.008 * S, L.slotH * 0.88, 0.008 * S, 0.0025 * S, 1, 2.5));
  const flapMesh = markNamedPart(makeMesh('vcr_cassette_flap', flapGeo, matChassis));
  flapMesh.position.set(0, -L.slotH * 0.44, 0.002 * S);
  cassetteFlapOffset.add(flapMesh);
  flapGeo.dispose();

  mountSurfaceDecal('vcr_flap_logo_decal', flapMesh, matFlapDecal, [L.slotW * 0.84, L.slotH * 0.62], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: cassetteFlapOffset
  });

  // 5. Recessed VFD Clock / Timecode Display + Glossy Acrylic Lens
  const vfdFrameGeo = makeRecessedPanel(L.vfdW, L.vfdH, 0.016 * S, 0.005 * S, 0.010 * S, 0.003 * S, { face: '+z' });
  const vfdFrame = markNamedPart(makeMesh('vcr_vfd_bezel', vfdFrameGeo, matRubber));
  vfdFrame.position.set(L.vfdCenterX, L.vfdCenterY, L.frontZ - 0.002 * S);
  animGroup.add(vfdFrame);
  vfdFrameGeo.dispose();

  const vfdScreenBackingGeo = makeRoundedBox(L.vfdW - 0.012 * S, L.vfdH - 0.012 * S, 0.004 * S, 0.001 * S, 1, 2.2);
  const vfdBacking = makeMesh('vcr_vfd_backing', vfdScreenBackingGeo, matRubber);
  vfdBacking.position.set(L.vfdCenterX, L.vfdCenterY, L.frontZ - 0.002 * S);
  animGroup.add(vfdBacking);
  vfdScreenBackingGeo.dispose();

  mountSurfaceDecal('vcr_vfd_screen', vfdBacking, matVfdDecal, [L.vfdW - 0.014 * S, L.vfdH - 0.014 * S], {
    face: '+z',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const vfdGlassGeo = makeRoundedBox(L.vfdW - 0.008 * S, L.vfdH - 0.008 * S, 0.003 * S, 0.0012 * S, 1, 2.2);
  const vfdGlass = makeMesh('vcr_vfd_glass', vfdGlassGeo, matGlass, false);
  vfdGlass.position.set(L.vfdCenterX, L.vfdCenterY, L.frontZ + 0.0065 * S);
  animGroup.add(vfdGlass);
  vfdGlassGeo.dispose();

  // 6. Tactile Rotary Jog/Shuttle Dial (`jog_dial_pivot`)
  const jogDialPivot = markNamedPart(mountPivotAtLocal('jog_dial_pivot', animGroup, [L.dialCenterX, L.dialCenterY, L.frontZ + 0.002 * S], {
    role: 'rotary_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));

  const dialOuterGeo = makeLatheProfile([
    [0, 0],
    [L.rDial, 0],
    [L.rDial, 0.013 * S],
    [L.rDial * 0.88, 0.016 * S],
    [0, 0.016 * S]
  ], lodSeg(18, 12));
  const dialOuter = markNamedPart(makeMesh('vcr_jog_wheel', dialOuterGeo, matKnob));
  dialOuter.rotation.x = Math.PI * 0.5;
  jogDialPivot.add(dialOuter);
  dialOuterGeo.dispose();

  const dialRingGeo = makeLatheProfile([
    [0, 0],
    [L.rDial * 1.08, 0],
    [L.rDial * 1.08, 0.005 * S],
    [0, 0.005 * S]
  ], lodSeg(18, 12));
  const dialRing = makeMesh('vcr_jog_collar', dialRingGeo, matMetal);
  dialRing.rotation.x = Math.PI * 0.5;
  jogDialPivot.add(dialRing);
  dialRingGeo.dispose();

  const dimpleGeo = new THREE.SphereGeometry(0.0048 * S, 8, 6);
  const dimple = makeMesh('vcr_jog_dimple', dimpleGeo, matMetal);
  dimple.position.set(L.rDial * 0.52, L.rDial * 0.30, 0.016 * S);
  jogDialPivot.add(dimple);
  dimpleGeo.dispose();

  // 7. Lower Front Controls: Power Button + LED, 5 Transport Keys, Front A/V Jacks
  const ctrlY = L.bodyBaseY + L.bodyH * 0.20;
  const pwrX = -L.bodyW * 0.42;

  const pwrBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.6));
  const pwrBtn = markNamedPart(makeMesh('vcr_power_button', pwrBtnGeo, matKnob));
  pwrBtn.position.set(pwrX, ctrlY, L.frontZ + 0.003 * S);
  animGroup.add(pwrBtn);
  pwrBtnGeo.dispose();

  const rLed = 0.0042 * S;
  const ledGeo = new THREE.SphereGeometry(rLed, 8, 6);
  const pwrLed = makeMesh('vcr_power_led', ledGeo, matLed, false);
  pwrLed.position.set(pwrX, ctrlY + 0.013 * S, L.frontZ + 0.005 * S);
  animGroup.add(pwrLed);

  const playLed = makeMesh('vcr_play_led', ledGeo, matLed, false);
  playLed.position.set(L.vfdCenterX - L.vfdW * 0.36, ctrlY + 0.011 * S, L.frontZ + 0.005 * S);
  animGroup.add(playLed);
  ledGeo.dispose();

  // 5 Chunky Transport Buttons (EJECT, REW, PLAY, FF, REC/STOP)
  const keyW = 0.026 * S;
  const keyH = 0.013 * S;
  const keyGap = 0.032 * S;
  const keyStartX = -L.bodyW * 0.26;
  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyW, keyH, 0.011 * S, 0.0028 * S, 1, 2.6));
  const keyNames = ['eject', 'rew', 'play', 'ff', 'rec'];
  for (let i = 0; i < keyNames.length; i++) {
    const kMat = keyNames[i] === 'rec' ? matRedAccent : matKnob;
    const keyMesh = makeMesh(`vcr_key_${keyNames[i]}`, keyGeo, kMat);
    keyMesh.position.set(keyStartX + i * keyGap, ctrlY, L.frontZ + 0.003 * S);
    animGroup.add(keyMesh);
  }
  keyGeo.dispose();

  // Front A/V Input Cluster (Yellow, White, Red RCA jacks)
  const rJack = 0.0055 * S;
  const jackCollarGeo = makeLatheProfile([
    [0, 0],
    [rJack, 0],
    [rJack, 0.009 * S],
    [0, 0.009 * S]
  ], lodSeg(10, 8));
  const frontAvBaseX = L.vfdCenterX - 0.010 * S;
  const frontAvMats = [matYellowAccent, matReelWhite, matRedAccent];
  for (let i = 0; i < 3; i++) {
    const jack = makeMesh(`vcr_front_av_${i + 1}`, jackCollarGeo, frontAvMats[i]);
    jack.rotation.x = Math.PI * 0.5;
    jack.position.set(frontAvBaseX + i * 0.018 * S, ctrlY, L.frontZ + 0.001 * S);
    animGroup.add(jack);
  }

  // 8. Rear I/O Panel (Detailed Back-3/4 View)
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.88, L.bodyH * 0.78, 0.008 * S, 0.003 * S, 1, 2.4));
  const rearPlate = markNamedPart(makeMesh('vcr_rear_io_plate', rearPlateGeo, matFascia));
  rearPlate.position.set(0, L.bodyCenterY, L.rearZ - 0.002 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  mountSurfaceDecal('vcr_rear_spec_label', rearPlate, matRearPlateDecal, [L.bodyW * 0.34, L.bodyH * 0.56], {
    face: '-z',
    offsetUV: [-L.bodyW * 0.24, 0],
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // Rear 2x3 RCA Bank (IN + OUT)
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 3; col++) {
      const rca = makeMesh(`vcr_rear_rca_${row + 1}_${col + 1}`, jackCollarGeo, frontAvMats[col]);
      rca.rotation.x = -Math.PI * 0.5;
      rca.position.set(
        L.bodyW * 0.04 + col * 0.022 * S,
        L.bodyCenterY + (row === 0 ? 0.014 : -0.014) * S,
        L.rearZ - 0.006 * S
      );
      animGroup.add(rca);
    }
  }
  jackCollarGeo.dispose();

  // Twin Rear RF Coaxial Antenna Terminals
  const coaxGeo = makeLatheProfile([
    [0, 0],
    [0.0085 * S, 0],
    [0.0085 * S, 0.008 * S],
    [0.0062 * S, 0.008 * S],
    [0.0062 * S, 0.018 * S],
    [0, 0.018 * S]
  ], lodSeg(10, 8));
  for (let i = 0; i < 2; i++) {
    const coax = makeMesh(`vcr_rear_coax_${i + 1}`, coaxGeo, matMetal);
    coax.rotation.x = -Math.PI * 0.5;
    coax.position.set(L.bodyW * 0.22 + i * 0.026 * S, L.bodyCenterY + 0.010 * S, L.rearZ - 0.005 * S);
    animGroup.add(coax);
  }
  coaxGeo.dispose();

  // Rear AC Power Cord Strain-Relief Grommet
  const acGrommetGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0],
    [0.010 * S, 0.014 * S],
    [0.006 * S, 0.024 * S],
    [0, 0.024 * S]
  ], lodSeg(10, 8));
  const acGrommet = makeMesh('vcr_rear_ac_grommet', acGrommetGeo, matRubber);
  acGrommet.rotation.x = -Math.PI * 0.5;
  acGrommet.position.set(L.bodyW * 0.36, L.bodyCenterY - 0.014 * S, L.rearZ - 0.005 * S);
  animGroup.add(acGrommet);
  acGrommetGeo.dispose();

  // 9. Sockets & Analytical Collider
  addSocket('interior_socket', drawerTapeOffset, [0, 0, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.bodyTopY + L.topCapH * 0.88, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [frontAvBaseX + 0.018 * S, ctrlY, L.frontZ + 0.010 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_vcr_chassis',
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