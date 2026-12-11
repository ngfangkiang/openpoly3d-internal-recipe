// Asset: counterweighted_tonearm | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Audiophile gimbaled tonearm with knurled counterweight, anti-skate dial, cueing lever, headshell & optional target lamp.
// Rig: hinge_mechanism (gimbal_yaw_pivot -> arm_pitch_pivot -> counterweight_pivot, lever_pivot, antiskate_dial_pivot).

export const meta = {
  id: 'counterweighted_tonearm',
  name: 'Counterweighted Tonearm',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'audiophile_hardware', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'turntable', 'tonearm', 'audio', 'vinyl', 'mechanism', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Front plinth deck bay for stylus brush, record weight, or tracking force gauge',
    top_stack: 'Headshell top mount for auxiliary cartridge weight or calibration bubble',
    slot_1: 'Rear RCA phono interconnect and ground terminal port'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_silver',
      options: ['studio_silver', 'walnut_brass', 'obsidian_dj']
    },
    armLength: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 0.96,
      step: 0.02
    },
    armProfile: {
      type: 'select',
      group: 'structure',
      default: 's_curved',
      options: ['s_curved', 'straight_dj']
    },
    hasCueLight: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    cueLift: {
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
      label: 'Studio Silver S-Arm',
      values: { colorway: 'studio_silver', armLength: 0.78, armProfile: 's_curved', hasCueLight: true, cueLift: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact DJ Straight Arm',
      values: { colorway: 'obsidian_dj', armLength: 0.62, armProfile: 'straight_dj', hasCueLight: false, cueLift: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Walnut Transcription',
      values: { colorway: 'walnut_brass', armLength: 0.96, armProfile: 's_curved', hasCueLight: true, cueLift: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Booth Cue-Lit Deck',
      values: { colorway: 'obsidian_dj', armLength: 0.80, armProfile: 's_curved', hasCueLight: true, cueLift: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Walnut Straight Broadcast',
      values: { colorway: 'walnut_brass', armLength: 0.74, armProfile: 'straight_dj', hasCueLight: true, cueLift: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vinyl_turntable_platter',
    'retro_tube_preamp',
    'studio_monitor_speaker',
    'vinyl_record_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeRecessedPanel, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_silver', 'walnut_brass', 'obsidian_dj'], 'studio_silver');
  const armLength = clamp(options.armLength, 0.62, 0.96, 0.78);
  const armProfile = pick(options.armProfile, ['s_curved', 'straight_dj'], 's_curved');
  const hasCueLight = options.hasCueLight !== undefined ? Boolean(options.hasCueLight) : true;
  const cueLift = clamp(options.cueLift, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, armLength, armProfile, hasCueLight, cueLift, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    studio_silver: {
      plinth: '#3C424D',
      plinthTrim: '#B8C4D0',
      metal: '#C4CFD9',
      darkMetal: '#2D333C',
      brass: '#D4A24C',
      rubber: '#23272E',
      cartridge: '#C93B4B',
      emissive: '#00E5FF',
      plinthRough: 0.44
    },
    walnut_brass: {
      plinth: '#7C4E2B',
      plinthTrim: '#D8A955',
      metal: '#C9B58C',
      darkMetal: '#382C24',
      brass: '#E2B454',
      rubber: '#26221F',
      cartridge: '#2E6F40',
      emissive: '#FF9E2C',
      plinthRough: 0.72
    },
    obsidian_dj: {
      plinth: '#262B33',
      plinthTrim: '#4E5766',
      metal: '#96A3B3',
      darkMetal: '#1C2026',
      brass: '#CFA049',
      rubber: '#191C21',
      cartridge: '#2F6FD6',
      emissive: '#00E5FF',
      plinthRough: 0.48
    }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_silver;

  const S = scaleVal;
  const footH = 0.032 * S;
  const plinthW = 0.44 * S;
  const plinthH = 0.068 * S;
  const plinthD = 0.56 * S;
  const plinthTopY = footH + plinthH;
  const gimbalZ = -0.08 * S;
  const baseCollarH = 0.070 * S;
  const gimbalY = plinthTopY + baseCollarH;
  const yokeH = 0.140 * S;
  const yokeHalfW = 0.068 * S;
  const armPitchLocalY = yokeH * 0.56;
  const armPitchWorldY = gimbalY + armPitchLocalY;
  const rBase = 0.116 * S;
  const rVta = 0.092 * S;
  const rWand = 0.0135 * S;
  const rCw = 0.044 * S;
  const cwZ = -0.172 * S;
  const wandEndZ = armLength * S;
  const headshellX = armProfile === 's_curved' ? 0.042 * S : 0.0;
  const headshellYaw = armProfile === 's_curved' ? 0.34 : 0.22;
  const antiSkateX = 0.145 * S;
  const antiSkateZ = gimbalZ + 0.058 * S;
  const rDial = 0.036 * S;
  const leverX = -0.128 * S;
  const leverY = plinthTopY + 0.072 * S;
  const leverZ = gimbalZ + 0.132 * S;
  const restX = armProfile === 's_curved' ? -0.008 * S : 0.0;
  const restZ = gimbalZ + 0.215 * S;
  const cueLampX = -0.156 * S;
  const cueLampZ = 0.195 * S;
  const rFoot = 0.042 * S;
  const rJack = 0.014 * S;

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, plinthTopY,
    gimbalZ, baseCollarH, gimbalY, yokeH, yokeHalfW, armPitchLocalY, armPitchWorldY,
    rBase, rVta, rWand, rCw, cwZ, wandEndZ, headshellX, headshellYaw,
    antiSkateX, antiSkateZ, rDial, leverX, leverY, leverZ, restX, restZ,
    cueLampX, cueLampZ, rFoot, rJack
  });

  const matPlinth = makeMat('mat_tonearm_plinth', colorway === 'walnut_brass' ? 'wood_natural' : 'primary_surface', {
    color: pal.plinth,
    roughness: pal.plinthRough,
    metalness: colorway === 'walnut_brass' ? 0.04 : 0.26,
    microTexture: true,
    microKind: colorway === 'walnut_brass' ? 'wood' : 'panel_lines'
  });
  const matTrim = makeMat('mat_tonearm_trim', 'secondary_trim', {
    color: pal.plinthTrim,
    roughness: 0.30,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matMetal = makeMat('mat_tonearm_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_tonearm_dark_metal', 'secondary_trim', {
    color: pal.darkMetal,
    roughness: 0.38,
    metalness: 0.46,
    hdrMetalness: 0.78
  });
  const matBrass = makeMat('mat_tonearm_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'knurled_grip'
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
    roughness: 0.34,
    metalness: 0.14
  });
  const matGlass = makeMat('mat_tonearm_glass', 'glass_clear', {
    color: '#AEE6FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.52,
    depthWrite: false
  });
  const matEmissive = makeMat('mat_tonearm_emissive', 'emissive_core', {
    color: pal.emissive,
    roughness: 0.14,
    metalness: 0.10,
    emissive: pal.emissive,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: pal.emissive,
    dayEmissiveIntensity: 0.22,
    nightEmissive: pal.emissive,
    nightEmissiveIntensity: 1.55
  });
  const matRcaWhite = makeMat('mat_rca_white', 'primary_surface', { color: '#EEF2F6', roughness: 0.42, metalness: 0.04 });
  const matRcaRed = makeMat('mat_rca_red', 'cloth_accent', { color: '#D63B48', roughness: 0.42, metalness: 0.04 });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_silver;
    if (matByName.mat_tonearm_plinth) {
      matByName.mat_tonearm_plinth.color.set(p.plinth);
      matByName.mat_tonearm_plinth.roughness = p.plinthRough;
    }
    if (matByName.mat_tonearm_trim) matByName.mat_tonearm_trim.color.set(p.plinthTrim);
    if (matByName.mat_tonearm_metal) matByName.mat_tonearm_metal.color.set(p.metal);
    if (matByName.mat_tonearm_dark_metal) matByName.mat_tonearm_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_tonearm_brass) matByName.mat_tonearm_brass.color.set(p.brass);
    if (matByName.mat_tonearm_rubber) matByName.mat_tonearm_rubber.color.set(p.rubber);
    if (matByName.mat_tonearm_cartridge) matByName.mat_tonearm_cartridge.color.set(p.cartridge);
    if (matByName.mat_tonearm_emissive) {
      matByName.mat_tonearm_emissive.color.set(p.emissive);
      setDayEmissive(matByName.mat_tonearm_emissive, p.emissive, 0.22);
      setNightEmissive(matByName.mat_tonearm_emissive, p.emissive, 1.55);
    }
  });

  // 1. Primary Mounting Plinth & Isolation Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014 * S, 2, roleProfile.smoothness));
  const plinthMesh = markNamedPart(makeMesh('tonearm_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const trimBandGeo = makeRoundedBox(L.plinthW - 0.016 * S, 0.012 * S, L.plinthD - 0.016 * S, 0.004 * S, 1, 2.6);
  const trimBand = makeMesh('plinth_top_trim', trimBandGeo, matTrim);
  trimBand.position.set(0, L.plinthTopY + 0.002 * S, 0);
  animGroup.add(trimBand);
  trimBandGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.84, 0],
    [L.rFoot, L.footH * 0.22],
    [L.rFoot * 0.94, L.footH * 0.72],
    [L.rFoot * 0.78, L.footH + 0.010 * S],
    [0, L.footH + 0.010 * S]
  ], 16);
  const footRingGeo = new THREE.TorusGeometry(L.rFoot * 0.96, 0.0045 * S, 8, 16);
  footRingGeo.rotateX(Math.PI / 2);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.plinthW * 0.5 - 0.068 * S);
      const fz = sz * (L.plinthD * 0.5 - 0.072 * S);
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);

      const fRing = makeMesh(`plinth_foot_ring_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footRingGeo, matBrass);
      fRing.position.set(fx, L.footH * 0.56, fz);
      animGroup.add(fRing);
    }
  }
  footGeo.dispose();
  footRingGeo.dispose();

  // Front engraved spec plate decal on +Z face of plinth
  const matSpecDecal = makeCanvasDecal('mat_tonearm_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MK-VII TONEARM', w * 0.5, 38, w - 28);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = '14px monospace';
    ctx2d.fillText('GIMBAL · 0.0-3.5g TRACK', w * 0.5, 68, w - 28);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.25 });
  mountSurfaceDecal('plinth_spec_plate', plinthMesh, matSpecDecal, [0.22 * S, 0.044 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear RCA Phono Output Block & Ground Post (BACK 3/4 detail)
  const rcaPlateGeo = makeRecessedPanel(0.18 * S, 0.046 * S, 0.020 * S, 0.010 * S, 0.008 * S, 0.004 * S, { upAxis: '-z' });
  const rcaPlate = markNamedPart(makeMesh('rear_rca_plate', rcaPlateGeo, matDarkMetal));
  rcaPlate.position.set(0, L.footH + L.plinthH * 0.50, -L.plinthD * 0.5 - 0.004 * S);
  animGroup.add(rcaPlate);
  rcaPlateGeo.dispose();

  const jackGeo = makeLatheProfile([
    [0, 0],
    [L.rJack, 0],
    [L.rJack, 0.018 * S],
    [L.rJack * 0.68, 0.020 * S],
    [L.rJack * 0.68, 0.032 * S],
    [0, 0.032 * S]
  ], 12);
  jackGeo.rotateX(-Math.PI / 2);
  const collarRingGeo = new THREE.TorusGeometry(L.rJack * 0.86, 0.0036 * S, 8, 12);

  for (const [jIdx, jx, jMat] of [[1, -0.048 * S, matRcaWhite], [2, 0.008 * S, matRcaRed]]) {
    const jack = makeMesh(`rear_rca_jack_${jIdx}`, jackGeo, matBrass);
    jack.position.set(jx, L.footH + L.plinthH * 0.50, -L.plinthD * 0.5 - 0.006 * S);
    animGroup.add(jack);

    const ring = makeMesh(`rear_rca_ring_${jIdx}`, collarRingGeo, jMat);
    ring.position.set(jx, L.footH + L.plinthH * 0.50, -L.plinthD * 0.5 - 0.016 * S);
    animGroup.add(ring);
  }
  const gndPost = makeMesh('rear_gnd_thumbscrew', jackGeo, matBrass);
  gndPost.scale.set(0.75, 0.75, 0.88);
  gndPost.position.set(0.058 * S, L.footH + L.plinthH * 0.50, -L.plinthD * 0.5 - 0.006 * S);
  animGroup.add(gndPost);
  jackGeo.dispose();
  collarRingGeo.dispose();

  // 2. VTA Mounting Base Collar & Gimbal Pedestal
  const baseCollarGeo = makeLatheProfile([
    [0, -0.010 * S],
    [L.rBase, -0.010 * S],
    [L.rBase, 0.016 * S],
    [L.rBase * 0.90, 0.024 * S],
    [L.rVta, 0.026 * S],
    [L.rVta, L.baseCollarH * 0.74],
    [L.rVta * 0.82, L.baseCollarH * 0.82],
    [L.rVta * 0.72, L.baseCollarH + 0.006 * S],
    [0, L.baseCollarH + 0.006 * S]
  ], 24);
  const baseCollar = markNamedPart(makeMesh('vta_base_collar', baseCollarGeo, matDarkMetal));
  baseCollar.position.set(0, L.plinthTopY, L.gimbalZ);
  animGroup.add(baseCollar);
  baseCollarGeo.dispose();

  const vtaRingGeo = makeLatheProfile([
    [0, 0],
    [L.rVta * 1.05, 0],
    [L.rVta * 1.05, 0.022 * S],
    [L.rVta * 0.96, 0.026 * S],
    [0, 0.026 * S]
  ], 24);
  const vtaRing = makeMesh('vta_adjust_ring', vtaRingGeo, matBrass);
  vtaRing.position.set(0, L.plinthTopY + 0.028 * S, L.gimbalZ);
  animGroup.add(vtaRing);
  vtaRingGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.010 * S, 8);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const bolt = makeMesh(`base_mount_bolt_${i + 1}`, boltGeo, matMetal);
    bolt.position.set(Math.cos(ang) * L.rBase * 0.84, L.plinthTopY + 0.018 * S, L.gimbalZ + Math.sin(ang) * L.rBase * 0.84);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 3. Gimbal Azimuth Pivot -> Elevation Pitch Pivot -> Tonearm Wand, Counterweight & Headshell
  const gimbalYawPivot = markNamedPart(mountPivotAtLocal('gimbal_yaw_pivot', animGroup, [0, L.gimbalY, L.gimbalZ], {
    role: 'azimuth_hinge',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-38, 12] }
  }));

  const yokeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2.28, 0.026 * S, 0.072 * S, 0.008 * S, 1, 2.8));
  const yokeBase = makeMesh('gimbal_yoke_base', yokeBaseGeo, matMetal);
  yokeBase.position.set(0, 0.010 * S, 0);
  gimbalYawPivot.add(yokeBase);
  yokeBaseGeo.dispose();

  const yokeCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.yokeH, 0.056 * S, 0.008 * S, 1, 2.8));
  const bearingCapGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.018 * S, 0.012 * S],
    [0.012 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 14);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const cheek = makeMesh(`gimbal_yoke_${side}`, yokeCheekGeo, matMetal);
    cheek.position.set(sx * L.yokeHalfW, L.yokeH * 0.50, 0);
    gimbalYawPivot.add(cheek);

    const cap = makeMesh(`gimbal_trunnion_cap_${side}`, bearingCapGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
    cap.position.set(sx * (L.yokeHalfW + 0.010 * S), L.armPitchLocalY, 0);
    gimbalYawPivot.add(cap);
  }
  yokeCheekGeo.dispose();

  const yokeCrownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2.24, 0.022 * S, 0.054 * S, 0.008 * S, 1, 2.8));
  const yokeCrown = makeMesh('gimbal_yoke_crown', yokeCrownGeo, matMetal);
  yokeCrown.position.set(0, L.yokeH - 0.006 * S, 0);
  gimbalYawPivot.add(yokeCrown);
  yokeCrownGeo.dispose();

  const topBearingCap = makeMesh('gimbal_top_bearing_cap', bearingCapGeo, matBrass);
  topBearingCap.position.set(0, L.yokeH + 0.003 * S, 0);
  gimbalYawPivot.add(topBearingCap);
  bearingCapGeo.dispose();

  const armPitchPivot = markNamedPart(mountPivotAtLocal('arm_pitch_pivot', gimbalYawPivot, [0, L.armPitchLocalY, 0], {
    role: 'elevation_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-22, 10] },
    defaultOpenRatio: cueLift
  }));
  const armPitchOffset = makeOffsetGroup(armPitchPivot, 'arm_pitch_offset', { rot: [-cueLift * 0.24, 0, 0] });

  const innerBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.056 * S, 0.084 * S, 0.012 * S, 2, 2.6));
  const innerBlock = markNamedPart(makeMesh('gimbal_inner_block', innerBlockGeo, matDarkMetal));
  armPitchOffset.add(innerBlock);
  innerBlockGeo.dispose();

  makeStrutBetween('gimbal_axle_pin', [-L.yokeHalfW, 0, 0], [L.yokeHalfW, 0, 0], 0.009 * S, matMetal, {
    embed: 0.008 * S, radialSeg: 10, parent: armPitchOffset
  });

  // Rear counterweight stub shaft & rotating counterweight pivot
  makeStrutBetween('counterweight_stub', [0, 0, -0.028 * S], [0, 0, L.cwZ - 0.068 * S], [0.014 * S, 0.012 * S], matMetal, {
    embed: 0.010 * S, radialSeg: 12, parent: armPitchOffset
  });

  const counterweightPivot = markNamedPart(mountPivotAtLocal('counterweight_pivot', armPitchOffset, [0, 0, L.cwZ], {
    role: 'counterweight_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));

  const cwGeo = makeLatheProfile([
    [0, -0.048 * S],
    [L.rCw * 0.88, -0.048 * S],
    [L.rCw, -0.038 * S],
    [L.rCw, 0.034 * S],
    [L.rCw * 0.90, 0.044 * S],
    [L.rCw * 0.72, 0.046 * S],
    [0, 0.046 * S]
  ], 24);
  cwGeo.rotateX(Math.PI / 2);
  const cwMesh = markNamedPart(makeMesh('tonearm_counterweight', cwGeo, matBrass));
  counterweightPivot.add(cwMesh);
  cwGeo.dispose();

  const cwDialGeo = makeLatheProfile([
    [0, 0.040 * S],
    [L.rCw * 0.96, 0.040 * S],
    [L.rCw * 0.96, 0.056 * S],
    [L.rCw * 0.78, 0.058 * S],
    [0, 0.058 * S]
  ], 24);
  cwDialGeo.rotateX(Math.PI / 2);
  const cwDialMesh = makeMesh('counterweight_vernier_ring', cwDialGeo, matDarkMetal);
  counterweightPivot.add(cwDialMesh);
  cwDialGeo.dispose();

  const cwBandGeo = new THREE.TorusGeometry(L.rCw * 1.005, 0.004 * S, 8, 24);
  const cwBand = makeMesh('counterweight_damper_band', cwBandGeo, matRubber);
  cwBand.position.set(0, 0, -0.022 * S);
  counterweightPivot.add(cwBand);
  cwBandGeo.dispose();

  // Tonearm Wand Tube (S-Curved Audiophile vs Straight DJ)
  const wandPts = armProfile === 's_curved'
    ? [
      [0, 0, 0.024 * S],
      [0.010 * S, 0, L.wandEndZ * 0.22],
      [-0.040 * S, 0, L.wandEndZ * 0.56],
      [-0.016 * S, 0, L.wandEndZ * 0.84],
      [L.headshellX, 0, L.wandEndZ]
    ]
    : [
      [0, 0, 0.024 * S],
      [0, 0, L.wandEndZ * 0.50],
      [L.headshellX, 0, L.wandEndZ]
    ];
  const wandRadii = armProfile === 's_curved'
    ? [L.rWand * 1.15, L.rWand * 1.05, L.rWand, L.rWand * 0.96, L.rWand * 0.94]
    : [L.rWand * 1.24, L.rWand * 1.05, L.rWand * 0.90];
  const wandGeo = makeTaperedTube(wandPts, wandRadii, 24, 14, { capEnds: true });
  const wandMesh = markNamedPart(makeMesh('tonearm_wand', wandGeo, matMetal));
  armPitchOffset.add(wandMesh);
  wandGeo.dispose();

  // Headshell Assembly, Finger Lift & Phono Cartridge
  const headshellGroup = new THREE.Group();
  headshellGroup.name = 'headshell_assembly';
  headshellGroup.position.set(L.headshellX, 0, L.wandEndZ);
  headshellGroup.rotation.y = L.headshellYaw;
  armPitchOffset.add(headshellGroup);

  const collarGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rWand * 1.48, -0.022 * S],
    [L.rWand * 1.48, 0.014 * S],
    [L.rWand * 1.22, 0.018 * S],
    [0, 0.018 * S]
  ], 16);
  collarGeo.rotateX(Math.PI / 2);
  const bayonetCollar = markNamedPart(makeMesh('headshell_bayonet_collar', collarGeo, matBrass));
  headshellGroup.add(bayonetCollar);
  collarGeo.dispose();

  const shellPts = [
    [-0.026 * S, 0.008 * S],
    [0.026 * S, 0.008 * S],
    [0.036 * S, 0.042 * S],
    [0.032 * S, 0.118 * S],
    [-0.032 * S, 0.118 * S],
    [-0.036 * S, 0.042 * S]
  ];
  const shellGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shellPts, 0.016 * S, 0.004 * S, {
    axis: 'y', cornerRadius: 0.007 * S, bevelSegments: 2
  }));
  const headshellMesh = markNamedPart(makeMesh('headshell_body', shellGeo, matDarkMetal));
  headshellMesh.position.set(0, 0.006 * S, 0);
  headshellGroup.add(headshellMesh);
  shellGeo.dispose();

  // Curved metallic finger lift sweeping outward to -X
  const liftPts = [
    [-0.024 * S, 0.008 * S, 0.056 * S],
    [-0.068 * S, 0.010 * S, 0.058 * S],
    [-0.094 * S, 0.024 * S, 0.072 * S],
    [-0.098 * S, 0.036 * S, 0.088 * S]
  ];
  const liftGeo = makeTaperedTube(liftPts, [0.0045 * S, 0.0042 * S, 0.0040 * S, 0.0036 * S], 12, 8, { capEnds: true });
  const fingerLift = markNamedPart(makeMesh('headshell_finger_lift', liftGeo, matMetal));
  headshellGroup.add(fingerLift);
  liftGeo.dispose();

  // Phono Cartridge & Diamond Stylus
  const cartGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.038 * S, 0.076 * S, 0.007 * S, 2, 2.5));
  const cartMesh = markNamedPart(makeMesh('phono_cartridge', cartGeo, matCartridge));
  cartMesh.position.set(0, -0.016 * S, 0.068 * S);
  headshellGroup.add(cartMesh);
  cartGeo.dispose();

  const stylusGuardGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.028 * S, 0.004 * S, 1, 2.6);
  const stylusGuard = makeMesh('cartridge_stylus_housing', stylusGuardGeo, matDarkMetal);
  stylusGuard.position.set(0, -0.034 * S, 0.092 * S);
  headshellGroup.add(stylusGuard);
  stylusGuardGeo.dispose();

  makeStrutBetween('stylus_cantilever', [0, -0.038 * S, 0.092 * S], [0, -0.056 * S, 0.114 * S], [0.0032 * S, 0.0018 * S], matMetal, {
    embed: 0.004 * S, radialSeg: 8, parent: headshellGroup
  });

  const stylusTipGeo = new THREE.ConeGeometry(0.0045 * S, 0.012 * S, 6);
  stylusTipGeo.rotateX(Math.PI);
  const stylusTip = makeMesh('stylus_diamond_tip', stylusTipGeo, matEmissive, false);
  stylusTip.position.set(0, -0.060 * S, 0.114 * S);
  headshellGroup.add(stylusTip);
  stylusTipGeo.dispose();

  // 4. Anti-Skate Rotary Dial Pivot & Circular Scale Decal
  const dialBaseGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rDial * 1.18, -0.008 * S],
    [L.rDial * 1.18, 0.018 * S],
    [L.rDial * 1.04, 0.022 * S],
    [0, 0.022 * S]
  ], 18);
  const dialBase = makeMesh('antiskate_collar', dialBaseGeo, matDarkMetal);
  dialBase.position.set(L.antiSkateX, L.plinthTopY, L.antiSkateZ);
  animGroup.add(dialBase);
  dialBaseGeo.dispose();

  const antiSkatePivot = markNamedPart(mountPivotAtLocal('antiskate_dial_pivot', animGroup, [L.antiSkateX, L.plinthTopY + 0.020 * S, L.antiSkateZ], {
    role: 'tension_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));
  const dialKnobGeo = makeLatheProfile([
    [0, 0],
    [L.rDial, 0],
    [L.rDial, 0.024 * S],
    [L.rDial * 0.90, 0.028 * S],
    [0, 0.028 * S]
  ], 20);
  const dialKnob = makeMesh('antiskate_knob', dialKnobGeo, matBrass);
  antiSkatePivot.add(dialKnob);
  dialKnobGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_antiskate_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#1E232B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E2B454';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const labels = ['0', '1', '2', '3'];
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2 - Math.PI / 2;
      ctx2d.fillText(labels[i], cx + Math.cos(a) * rad * 0.64, cy + Math.sin(a) * rad * 0.64, 48);
    }
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.18 });
  mountSurfaceDecal('antiskate_dial_scale', dialKnob, matDialDecal, [L.rDial * 1.56, L.rDial * 1.56], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: antiSkatePivot
  });

  // 5. Hydraulic Cueing Lift Rail & Hinged Cue Lever Pivot
  const liftPostH = L.armPitchWorldY - L.plinthTopY - 0.028 * S;
  const liftHousingGeo = makeLatheProfile([
    [0, -0.008 * S],
    [0.024 * S, -0.008 * S],
    [0.024 * S, liftPostH * 0.68],
    [0.016 * S, liftPostH * 0.72],
    [0.016 * S, liftPostH],
    [0, liftPostH]
  ], 14);
  const liftHousing = markNamedPart(makeMesh('cue_lift_pedestal', liftHousingGeo, matDarkMetal));
  liftHousing.position.set(-0.098 * S, L.plinthTopY, L.leverZ);
  animGroup.add(liftHousing);
  liftHousingGeo.dispose();

  const liftRailPts = [
    [-0.104 * S, L.armPitchWorldY - 0.024 * S, L.leverZ],
    [-0.032 * S, L.armPitchWorldY - 0.022 * S, L.leverZ + 0.014 * S],
    [0.048 * S, L.armPitchWorldY - 0.024 * S, L.leverZ + 0.004 * S]
  ];
  const liftRailGeo = makeTaperedTube(liftRailPts, 0.0085 * S, 12, 8, { capEnds: true });
  const liftRail = makeMesh('cue_lift_rail', liftRailGeo, matRubber);
  animGroup.add(liftRail);
  liftRailGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX, L.leverY, L.leverZ], {
    role: 'cue_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 0] },
    defaultOpenRatio: cueLift
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [-cueLift * 0.85, 0, 0] });

  makeStrutBetween('cue_lever_hub', [0, 0, 0], [0.032 * S, 0, 0], 0.010 * S, matMetal, {
    embed: 0.008 * S, radialSeg: 10, parent: leverOffset
  });
  makeStrutBetween('cue_lever_shaft', [0, 0, 0], [-0.010 * S, 0.018 * S, 0.095 * S], 0.0065 * S, matMetal, {
    embed: 0.006 * S, radialSeg: 10, parent: leverOffset
  });
  const leverGripGeo = makeRoundedBox(0.022 * S, 0.016 * S, 0.042 * S, 0.006 * S, 2, 2.5);
  const leverGrip = makeMesh('cue_lever_grip', leverGripGeo, matRubber);
  leverGrip.position.set(-0.010 * S, 0.020 * S, 0.106 * S);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // 6. Arm Rest Post & Locking Cradle
  const restH = L.armPitchWorldY - L.plinthTopY - L.rWand - 0.008 * S;
  const restPostGeo = makeLatheProfile([
    [0, -0.008 * S],
    [0.022 * S, -0.008 * S],
    [0.015 * S, 0.014 * S],
    [0.012 * S, restH],
    [0, restH]
  ], 12);
  const restPost = markNamedPart(makeMesh('arm_rest_post', restPostGeo, matDarkMetal));
  restPost.position.set(L.restX, L.plinthTopY, L.restZ);
  animGroup.add(restPost);
  restPostGeo.dispose();

  const cradlePts = [
    [-0.022 * S, 0.018 * S],
    [-0.014 * S, 0.018 * S],
    [-0.012 * S, 0.002 * S],
    [0.012 * S, 0.002 * S],
    [0.014 * S, 0.018 * S],
    [0.022 * S, 0.018 * S],
    [0.020 * S, -0.010 * S],
    [-0.020 * S, -0.010 * S]
  ];
  const cradleGeo = makeBeveledExtrude(cradlePts, 0.024 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 });
  const restCradle = makeMesh('arm_rest_cradle', cradleGeo, matRubber);
  restCradle.position.set(L.restX, L.plinthTopY + restH + 0.002 * S, L.restZ);
  animGroup.add(restCradle);
  cradleGeo.dispose();

  // 7. Optional Stylus Target Illuminator Tower (Structure Knob)
  if (hasCueLight) {
    const lampH = 0.135 * S;
    const lampBaseGeo = makeLatheProfile([
      [0, -0.008 * S],
      [0.032 * S, -0.008 * S],
      [0.032 * S, 0.018 * S],
      [0.022 * S, 0.024 * S],
      [0.018 * S, lampH],
      [0, lampH]
    ], 16);
    const lampPost = markNamedPart(makeMesh('cue_light_tower', lampBaseGeo, matMetal));
    lampPost.position.set(L.cueLampX, L.plinthTopY, L.cueLampZ);
    animGroup.add(lampPost);
    lampBaseGeo.dispose();

    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.034 * S, 0.056 * S, 0.008 * S, 2, 2.5));
    const lampHood = makeMesh('cue_light_hood', hoodGeo, matDarkMetal);
    lampHood.position.set(L.cueLampX + 0.010 * S, L.plinthTopY + lampH + 0.008 * S, L.cueLampZ + 0.010 * S);
    lampHood.rotation.y = 0.42;
    animGroup.add(lampHood);
    hoodGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);
    const lampLed = makeMesh('cue_light_emitter', ledGeo, matEmissive, false);
    lampLed.position.set(L.cueLampX + 0.020 * S, L.plinthTopY + lampH + 0.006 * S, L.cueLampZ + 0.028 * S);
    animGroup.add(lampLed);
    ledGeo.dispose();

    const lensGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
    const lampLens = makeMesh('cue_light_lens', lensGeo, matGlass, false);
    lampLens.position.set(L.cueLampX + 0.021 * S, L.plinthTopY + lampH + 0.006 * S, L.cueLampZ + 0.030 * S);
    animGroup.add(lampLens);
    lensGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0.115 * S, L.plinthTopY + 0.006 * S, 0.165 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', headshellGroup, [0, 0.018 * S, 0.068 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.footH + L.plinthH * 0.50, -L.plinthD * 0.5 - 0.024 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_tonearm_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(gimbalYawPivot, {
    name: 'col_tonearm_gimbal',
    type: 'box',
    parentNode: gimbalYawPivot,
    layer: 'mechanism'
  });
  addAutoCollider(armPitchOffset, {
    name: 'col_tonearm_wand',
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