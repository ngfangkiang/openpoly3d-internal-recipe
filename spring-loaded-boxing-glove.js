// Asset: spring_loaded_boxing_glove | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Kinetic spring-loaded boxing glove puncher obstacle with recessed launcher cabinet, helical coil spring,
// prismatic punch slide, side trigger lever, pressure gauge, and optional top warning beacon.

export const meta = {
  id: 'spring_loaded_boxing_glove',
  name: 'Spring-Loaded Boxing Glove',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap', 'knockback_obstacle', 'customizable_colorway'],
  sceneTags: ['minigame', 'obstacle', 'trap', 'boxing_glove', 'spring', 'party_game', 'puncher'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of launcher housing for warning cones, beacons, or mini props',
    slot_1: 'Front knuckle impact face for cartoon star burst or punch impact VFX',
    interior_socket: 'Inside launcher muzzle bay for charge effects or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcade_red',
      options: ['arcade_red', 'hazard_gold', 'cyber_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    springLength: {
      type: 'number',
      group: 'proportion',
      default: 0.75,
      min: 0.45,
      max: 1.15,
      step: 0.05
    },
    hasWarningBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    extendAmount: {
      type: 'number',
      group: 'state',
      default: 0.45,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Arcade Red Puncher',
      values: {
        colorway: 'arcade_red',
        accentColor: '',
        springLength: 0.75,
        hasWarningBeacon: true,
        extendAmount: 0.45,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Cocked Trap',
      values: {
        colorway: 'hazard_gold',
        accentColor: '',
        springLength: 0.45,
        hasWarningBeacon: false,
        extendAmount: 0.15,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Full-Extension Knockout',
      values: {
        colorway: 'arcade_red',
        accentColor: '',
        springLength: 1.15,
        hasWarningBeacon: true,
        extendAmount: 0.95,
        nightMode: false,
        scale: 1.3
      }
    },
    night_or_state: {
      label: 'Neon Night Arena',
      values: {
        colorway: 'cyber_cobalt',
        accentColor: '#00E5FF',
        springLength: 0.85,
        hasWarningBeacon: true,
        extendAmount: 0.75,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Industrial Stripped Unit',
      values: {
        colorway: 'hazard_gold',
        accentColor: '#FF9E2C',
        springLength: 0.95,
        hasWarningBeacon: false,
        extendAmount: 0.60,
        nightMode: false,
        scale: 1.1
      }
    }
  },
  relatedAssets: [
    'spinning_bumper_post',
    'tilting_seesaw_platform',
    'arcade_launch_pad',
    'giant_pendulum_mallet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeImplicitBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcade_red', 'hazard_gold', 'cyber_cobalt'], 'arcade_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const springLength = clamp(options.springLength, 0.45, 1.15, 0.75);
  const hasWarningBeacon = options.hasWarningBeacon !== undefined ? Boolean(options.hasWarningBeacon) : true;
  const extendAmount = clamp(options.extendAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, springLength, hasWarningBeacon, extendAmount, nightMode, scale: scaleVal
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
    arcade_red: {
      glove: '#D6323F',
      cuff: '#FFF6E5',
      housing: '#2F6FD6',
      iron: '#3A414A',
      trim: '#D4A24C',
      steel: '#B8C4D0',
      rubber: '#2B3038',
      glow: '#FF9E2C'
    },
    hazard_gold: {
      glove: '#E09F24',
      cuff: '#2E333B',
      housing: '#4B5360',
      iron: '#2E333B',
      trim: '#F2B83B',
      steel: '#BCC6D1',
      rubber: '#23272E',
      glow: '#FF3B6B'
    },
    cyber_cobalt: {
      glove: '#2F6FD6',
      cuff: '#EEF5FB',
      housing: '#3A414A',
      iron: '#272C34',
      trim: '#8E99A8',
      steel: '#C8D4E0',
      rubber: '#22262E',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.arcade_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const padH = 0.032 * S;
  const plinthW = 0.68 * S;
  const plinthH = 0.095 * S;
  const plinthD = 0.66 * S;
  const plinthTopY = padH + plinthH;

  const legH = 0.29 * S;
  const cabW = 0.56 * S;
  const cabH = 0.52 * S;
  const cabD = 0.54 * S;
  const cabBotY = plinthTopY + legH - 0.015 * S;
  const barrelY = cabBotY + cabH * 0.5;
  const cabTopY = cabBotY + cabH;
  const cabFrontZ = cabD * 0.5;
  const cabRearZ = -cabD * 0.5;

  const maxStroke = springLength * S;
  const slideOffset = extendAmount * maxStroke;
  const gloveRestWristZ = cabFrontZ + 0.14 * S;
  const springStartZ = cabFrontZ - 0.095 * S;
  const springEndZ = gloveRestWristZ + slideOffset + 0.025 * S;
  const rSpringCoil = 0.098 * S;
  const rSpringWire = 0.016 * S;
  const gloveTipZ = 0.56 * S;
  const topSocketY = hasWarningBeacon ? cabTopY + 0.205 * S : cabTopY + 0.085 * S;

  const L = strictLayout({
    S, padH, plinthW, plinthH, plinthD, plinthTopY,
    legH, cabW, cabH, cabD, cabBotY, barrelY, cabTopY, cabFrontZ, cabRearZ,
    maxStroke, slideOffset, gloveRestWristZ, springStartZ, springEndZ,
    rSpringCoil, rSpringWire, gloveTipZ, topSocketY, hasWarningBeacon
  });

  const smoothN = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const matGlove = makeMat('mat_glove_leather', 'primary_surface', {
    color: pal.glove,
    roughness: 0.42,
    metalness: 0.04,
    clearcoat: 0.22,
    clearcoatRoughness: 0.36,
    microTexture: true,
    microKind: 'leather',
    aoMode: 'warm'
  });
  const matCuff = makeMat('mat_glove_cuff', 'cloth_accent', {
    color: pal.cuff,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    aoMode: 'warm'
  });
  const matHousing = makeMat('mat_housing_body', 'secondary_trim', {
    color: pal.housing,
    roughness: 0.48,
    metalness: 0.14,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matTrim = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_spring_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.94
  });
  const matRubber = makeMat('mat_rubber_pad', 'stone_mineral', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#D8F1FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const matGlow = makeMat('mat_glow_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcade_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_glove_leather) matByName.mat_glove_leather.color.set(p.glove);
    if (matByName.mat_glove_cuff) matByName.mat_glove_cuff.color.set(p.cuff);
    if (matByName.mat_housing_body) matByName.mat_housing_body.color.set(p.housing);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.trim);
    if (matByName.mat_spring_steel) matByName.mat_spring_steel.color.set(p.steel);
    if (matByName.mat_rubber_pad) matByName.mat_rubber_pad.color.set(p.rubber);
    if (matByName.mat_glow_core) {
      matByName.mat_glow_core.color.set(gHex);
      setDayEmissive(matByName.mat_glow_core, gHex, 0.22);
      setNightEmissive(matByName.mat_glow_core, gHex, 1.45);
    }
  });

  const baseGroup = markNamedPart(K.makeGroup('launcher_stand'));
  animGroup.add(baseGroup);

  const padGeo = makeRoundedBox(0.14 * S, L.padH + 0.008 * S, 0.14 * S, 0.012 * S, 2, smoothN);
  const boltGeo = new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.022 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pad = makeMesh(`base_foot_${tag}`, padGeo, matRubber);
      pad.position.set(sx * (L.plinthW * 0.40), L.padH * 0.5, sz * (L.plinthD * 0.39));
      baseGroup.add(pad);

      const bolt = makeMesh(`plinth_bolt_${tag}`, boltGeo, matTrim);
      bolt.position.set(sx * (L.plinthW * 0.42), L.plinthTopY + 0.006 * S, sz * (L.plinthD * 0.41));
      baseGroup.add(bolt);
    }
  }
  padGeo.dispose();
  boltGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.020 * S, 2, smoothN, 0.95)
  );
  const plinthMesh = markNamedPart(makeMesh('base_plinth', plinthGeo, matIron));
  plinthMesh.position.set(0, L.padH + L.plinthH * 0.5 - 0.004 * S, 0);
  baseGroup.add(plinthMesh);
  plinthGeo.dispose();

  const cheekPts = [
    [-0.22 * S, 0],
    [0.22 * S, 0],
    [0.16 * S, L.legH + 0.03 * S],
    [-0.16 * S, L.legH + 0.03 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(cheekPts, 0.068 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 })
  );
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`stand_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matIron);
    cheek.position.set(sx * (L.cabW * 0.35), L.plinthTopY - 0.015 * S, 0);
    baseGroup.add(cheek);
  }
  cheekGeo.dispose();

  const coreColGeo = makeRoundedBox(L.cabW * 0.42, L.legH + 0.03 * S, 0.24 * S, 0.018 * S, 2, smoothN);
  const coreCol = makeMesh('stand_center_column', coreColGeo, matHousing);
  coreCol.position.set(0, L.plinthTopY + L.legH * 0.5 - 0.01 * S, -0.02 * S);
  baseGroup.add(coreCol);
  coreColGeo.dispose();

  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, 0.072 * S, 0.145 * S, 0.024 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('launcher_cabinet', cabGeo, matHousing));
  cabMesh.position.set(0, L.barrelY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const cornerRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.cabH + 0.014 * S, 0.052 * S, 0.012 * S, 2, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const rib = makeMesh(`cabinet_corner_${tag}`, cornerRibGeo, matIron);
      rib.position.set(sx * (L.cabW * 0.5 - 0.016 * S), L.barrelY, sz * (L.cabD * 0.5 - 0.016 * S));
      animGroup.add(rib);

      for (const ry of [-0.18 * S, 0.18 * S]) {
        const riv = makeMesh(`cabinet_rivet_${tag}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matTrim);
        riv.position.set(sx * (L.cabW * 0.5 + 0.008 * S), L.barrelY + ry, sz * (L.cabD * 0.5 - 0.020 * S));
        animGroup.add(riv);
      }
    }
  }
  cornerRibGeo.dispose();
  rivetGeo.dispose();

  const muzzleProfile = [
    [0.145 * S, -0.025 * S],
    [0.215 * S, -0.025 * S],
    [0.220 * S, 0.018 * S],
    [0.195 * S, 0.036 * S],
    [0.150 * S, 0.036 * S],
    [0.142 * S, 0.015 * S],
    [0.145 * S, -0.025 * S]
  ];
  const muzzleGeo = bakeConvexEdgeHighlight(makeLatheProfile(muzzleProfile, lodSeg(24, 14)));
  const muzzleMesh = markNamedPart(makeMesh('launcher_muzzle_collar', muzzleGeo, matIron));
  muzzleMesh.rotation.x = Math.PI * 0.5;
  muzzleMesh.position.set(0, L.barrelY, L.cabFrontZ + 0.004 * S);
  animGroup.add(muzzleMesh);
  muzzleGeo.dispose();

  const muzzleBoltGeo = new THREE.CylinderGeometry(0.011 * S, 0.012 * S, 0.018 * S, 6);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const mb = makeMesh(`muzzle_bolt_${i + 1}`, muzzleBoltGeo, matTrim);
    mb.rotation.x = Math.PI * 0.5;
    mb.position.set(Math.cos(a) * 0.184 * S, L.barrelY + Math.sin(a) * 0.184 * S, L.cabFrontZ + 0.036 * S);
    animGroup.add(mb);
  }
  muzzleBoltGeo.dispose();

  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.72, L.cabH * 0.72, 0.028 * S, 0.010 * S, 2, 2.8));
  const hatchMesh = markNamedPart(makeMesh('rear_service_hatch', hatchGeo, matIron));
  hatchMesh.position.set(0, L.barrelY, L.cabRearZ - 0.010 * S);
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  const louverGeo = makeRoundedBox(L.cabW * 0.44, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.5);
  for (let i = 0; i < 3; i++) {
    const lv = makeMesh(`rear_louver_${i + 1}`, louverGeo, matTrim);
    lv.position.set(0, L.barrelY - 0.115 * S + i * 0.032 * S, L.cabRearZ - 0.025 * S);
    lv.rotation.x = 0.25;
    animGroup.add(lv);
  }
  louverGeo.dispose();

  const rearLedGeo = makeRoundedBox(L.cabW * 0.36, 0.022 * S, 0.016 * S, 0.006 * S, 1, 2.4);
  const rearLed = makeMesh('rear_status_led', rearLedGeo, matGlow, false);
  rearLed.position.set(0, L.barrelY + 0.135 * S, L.cabRearZ - 0.024 * S);
  animGroup.add(rearLed);
  rearLedGeo.dispose();

  const gaugeBezelGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.072 * S, -0.012 * S],
    [0.074 * S, 0.014 * S],
    [0.060 * S, 0.020 * S],
    [0.056 * S, 0.012 * S],
    [0, 0.012 * S]
  ], lodSeg(20, 12));
  const gaugeBezel = markNamedPart(makeMesh('rear_pressure_gauge', gaugeBezelGeo, matTrim));
  gaugeBezel.rotation.x = -Math.PI * 0.5;
  gaugeBezel.position.set(0, L.barrelY + 0.028 * S, L.cabRearZ - 0.026 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_pressure_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#F7F3E8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.lineWidth = 10;
    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, Math.PI * 0.75, Math.PI * 1.45);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E09F24';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, Math.PI * 1.45, Math.PI * 1.85);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D6323F';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, Math.PI * 1.85, Math.PI * 2.25);
    ctx2d.stroke();
    ctx2d.fillStyle = '#262B33';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PSI', cx, cy + r * 0.52, w * 0.55);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.58, cy - r * 0.34);
    ctx2d.stroke();
    ctx2d.fillStyle = '#262B33';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 256, clipCircle: true, roughness: 0.25, metalness: 0.1 });
  mountSurfaceDecal('rear_gauge_face', gaugeBezel, matGaugeDecal, [0.105 * S, 0.105 * S], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const matHazardDecal = makeCanvasDecal('mat_hazard_side_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#242830';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x + 18 - h * 0.45, h);
      ctx2d.lineTo(x - h * 0.45, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#242830';
    ctx2d.fillRect(28, 30, w - 56, h - 60);
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(32, 34, w - 64, h - 68);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KO-500', w * 0.5, h * 0.52, w - 84);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.08 });

  mountSurfaceDecal('hazard_plate_l', cabMesh, matHazardDecal, [0.30 * S, 0.13 * S], {
    face: '+x',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('hazard_plate_r', cabMesh, matHazardDecal, [0.30 * S, 0.13 * S], {
    face: '-x',
    offsetUV: [0, 0.11 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const topPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.78, 0.028 * S, L.cabD * 0.76, 0.008 * S, 2, 2.8));
  const topPlate = markNamedPart(makeMesh('cabinet_top_plate', topPlateGeo, matIron));
  topPlate.position.set(0, L.cabTopY + 0.010 * S, 0);
  animGroup.add(topPlate);
  topPlateGeo.dispose();

  if (L.hasWarningBeacon) {
    const beaconBaseGeo = makeLatheProfile([
      [0, 0],
      [0.088 * S, 0],
      [0.084 * S, 0.030 * S],
      [0.068 * S, 0.044 * S],
      [0, 0.044 * S]
    ], lodSeg(18, 10));
    const beaconBase = markNamedPart(makeMesh('warning_beacon_base', beaconBaseGeo, matIron));
    beaconBase.position.set(0, L.cabTopY + 0.018 * S, 0);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconCoreGeo = makeLatheProfile([
      [0, 0],
      [0.036 * S, 0],
      [0.040 * S, 0.055 * S],
      [0.026 * S, 0.095 * S],
      [0, 0.105 * S]
    ], lodSeg(14, 10));
    const beaconCore = makeMesh('warning_beacon_core', beaconCoreGeo, matGlow, false);
    beaconCore.position.set(0, L.cabTopY + 0.052 * S, 0);
    animGroup.add(beaconCore);
    beaconCoreGeo.dispose();

    const beaconDomeGeo = makeLatheProfile([
      [0, 0],
      [0.064 * S, 0],
      [0.066 * S, 0.065 * S],
      [0.054 * S, 0.112 * S],
      [0.028 * S, 0.132 * S],
      [0, 0.138 * S]
    ], lodSeg(20, 12));
    const beaconDome = markNamedPart(makeMesh('warning_beacon_dome', beaconDomeGeo, matGlass, false));
    beaconDome.position.set(0, L.cabTopY + 0.056 * S, 0);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    for (const [ci, rotY] of [[1, 0], [2, Math.PI * 0.5]]) {
      const cagePts = [];
      for (let k = 0; k <= 12; k++) {
        const t = k / 12;
        const ang = -Math.PI * 0.48 + t * Math.PI * 0.96;
        cagePts.push([Math.sin(ang) * 0.076 * S, Math.cos(ang) * 0.105 * S + 0.055 * S, 0]);
      }
      const cageGeo = makeTaperedTube(cagePts, 0.008 * S, 16, 6, { capEnds: true });
      const cage = makeMesh(`beacon_guard_${ci}`, cageGeo, matTrim);
      cage.position.set(0, L.cabTopY + 0.042 * S, 0);
      cage.rotation.y = rotY;
      animGroup.add(cage);
      cageGeo.dispose();
    }

    const bumperPts = [
      [0, -0.14 * S, -0.16 * S],
      [0.046 * S, -0.14 * S, -0.14 * S],
      [0.046 * S, -0.14 * S, 0.14 * S],
      [0, -0.14 * S, 0.16 * S]
    ];
    const bumperGeo = makeTaperedTube(bumperPts, 0.015 * S, 18, 8, { capEnds: true });
    for (const sx of [-1, 1]) {
      const bmp = makeMesh(`side_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matRubber);
      bmp.position.set(sx * (L.cabW * 0.5 - 0.008 * S), L.barrelY, 0);
      if (sx < 0) bmp.rotation.y = Math.PI;
      animGroup.add(bmp);
    }
    bumperGeo.dispose();
  } else {
    const handlePts = [
      [-0.14 * S, 0, 0],
      [-0.14 * S, 0.062 * S, 0],
      [0.14 * S, 0.062 * S, 0],
      [0.14 * S, 0, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.015 * S, 16, 8, { capEnds: true });
    const handleMesh = markNamedPart(makeMesh('top_carry_handle', handleGeo, matTrim));
    handleMesh.position.set(0, L.cabTopY + 0.016 * S, 0);
    animGroup.add(handleMesh);
    handleGeo.dispose();
  }

  const leverBossGeo = makeRoundedBox(0.038 * S, 0.14 * S, 0.16 * S, 0.010 * S, 2, 2.6);
  const leverBoss = makeMesh('lever_mount_boss', leverBossGeo, matIron);
  leverBoss.position.set(-L.cabW * 0.5 - 0.010 * S, L.barrelY - 0.08 * S, -0.02 * S);
  animGroup.add(leverBoss);
  leverBossGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [
    -L.cabW * 0.5 - 0.024 * S,
    L.barrelY - 0.08 * S,
    -0.02 * S
  ], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 36] },
    defaultOpenRatio: extendAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', {
    rot: [(-0.55 + extendAmount * 1.05), 0, 0]
  });

  const leverArmGeo = makeTaperedTube(
    [[0, 0, 0], [-0.024 * S, 0.08 * S, 0], [-0.032 * S, 0.21 * S, 0]],
    [0.016 * S, 0.013 * S, 0.011 * S],
    12, 8, { capEnds: true }
  );
  const leverArm = makeMesh('trigger_lever_arm', leverArmGeo, matSteel);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverKnobGeo = new THREE.SphereGeometry(0.036 * S, 12, 10);
  const leverKnob = markNamedPart(makeMesh('trigger_lever_knob', leverKnobGeo, matGlove));
  leverKnob.position.set(-0.032 * S, 0.222 * S, 0);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  const guideSleeveGeo = makeLatheProfile([
    [0, 0],
    [0.044 * S, 0],
    [0.044 * S, 0.16 * S],
    [0.036 * S, 0.165 * S],
    [0, 0.165 * S]
  ], lodSeg(16, 10));
  const guideSleeve = makeMesh('spring_guide_sleeve', guideSleeveGeo, matIron);
  guideSleeve.rotation.x = Math.PI * 0.5;
  guideSleeve.position.set(0, L.barrelY, L.springStartZ - 0.02 * S);
  animGroup.add(guideSleeve);
  guideSleeveGeo.dispose();

  const springPts = [];
  const coilTurns = 5.5;
  const totalSamples = lodSeg(76, 44);
  const spanZ = Math.max(0.14 * S, L.springEndZ - L.springStartZ);
  springPts.push([0, L.barrelY, L.springStartZ - 0.015 * S]);
  for (let i = 0; i <= totalSamples; i++) {
    const t = i / totalSamples;
    const ang = t * coilTurns * Math.PI * 2;
    const endEase = Math.sin(Math.min(1, t * 8) * Math.PI * 0.5) * Math.sin(Math.min(1, (1 - t) * 8) * Math.PI * 0.5);
    const r = L.rSpringCoil * (0.28 + 0.72 * endEase);
    springPts.push([
      Math.cos(ang) * r,
      L.barrelY + Math.sin(ang) * r,
      L.springStartZ + t * spanZ
    ]);
  }
  springPts.push([0, L.barrelY, L.springEndZ + 0.015 * S]);
  const springGeo = makeTaperedTube(springPts, L.rSpringWire, lodSeg(72, 40), lodSeg(8, 6), {
    profile: 'round',
    capEnds: true
  });
  const springMesh = markNamedPart(makeMesh('helical_coil_spring', springGeo, matSteel));
  animGroup.add(springMesh);
  springGeo.dispose();

  const punchSlidePivot = markNamedPart(mountPivotAtLocal('punch_slide_pivot', animGroup, [
    0,
    L.barrelY,
    L.gloveRestWristZ
  ], {
    role: 'piston_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.maxStroke] },
    slideAxis: [0, 0, 1],
    defaultOpenRatio: extendAmount
  }));
  const punchOffset = makeOffsetGroup(punchSlidePivot, 'punch_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, L.slideOffset]
  });

  const rodLen = L.maxStroke + 0.24 * S;
  const rodGeo = makeLatheProfile([
    [0, -rodLen],
    [0.024 * S, -rodLen],
    [0.024 * S, 0.03 * S],
    [0, 0.03 * S]
  ], lodSeg(12, 8));
  const guideRod = makeMesh('spring_guide_rod', rodGeo, matSteel);
  guideRod.rotation.x = Math.PI * 0.5;
  punchOffset.add(guideRod);
  rodGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, -0.018 * S],
    [0.105 * S, -0.018 * S],
    [0.112 * S, 0.010 * S],
    [0.095 * S, 0.026 * S],
    [0, 0.026 * S]
  ], lodSeg(18, 12));
  const wristFlange = markNamedPart(makeMesh('glove_wrist_flange', flangeGeo, matIron));
  wristFlange.rotation.x = Math.PI * 0.5;
  punchOffset.add(wristFlange);
  flangeGeo.dispose();

  const cuffGeo = makeLatheProfile([
    [0, 0.012 * S],
    [0.108 * S, 0.012 * S],
    [0.122 * S, 0.035 * S],
    [0.114 * S, 0.115 * S],
    [0.128 * S, 0.155 * S],
    [0, 0.155 * S]
  ], lodSeg(22, 14), [1.08, 1.0, 0.94]);
  const cuffMesh = markNamedPart(makeMesh('boxing_glove_cuff', cuffGeo, matCuff));
  cuffMesh.rotation.x = Math.PI * 0.5;
  punchOffset.add(cuffMesh);
  cuffGeo.dispose();

  const strapGeo = makeLatheProfile([
    [0, 0.048 * S],
    [0.128 * S, 0.048 * S],
    [0.132 * S, 0.072 * S],
    [0.128 * S, 0.096 * S],
    [0, 0.096 * S]
  ], lodSeg(20, 12), [1.08, 1.0, 0.94]);
  const strapMesh = makeMesh('glove_wrist_strap', strapGeo, matGlove);
  strapMesh.rotation.x = Math.PI * 0.5;
  punchOffset.add(strapMesh);
  strapGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const lz = (0.042 + i * 0.036) * S;
    const laceGeo = makeTaperedTube([
      [-0.038 * S, -0.116 * S, lz],
      [0, -0.124 * S, lz + 0.014 * S],
      [0.038 * S, -0.116 * S, lz]
    ], 0.007 * S, 8, 6, { capEnds: true });
    const lace = makeMesh(`glove_lace_${i + 1}`, laceGeo, matTrim);
    punchOffset.add(lace);
    laceGeo.dispose();
  }

  const pipingPts = [];
  for (let i = 0; i <= 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    pipingPts.push([Math.cos(a) * 0.136 * S, Math.sin(a) * 0.122 * S, 0.152 * S]);
  }
  const pipingGeo = makeTaperedTube(pipingPts, 0.011 * S, 24, 6, { closed: true });
  const pipingMesh = makeMesh('glove_cuff_piping', pipingGeo, matCuff);
  punchOffset.add(pipingMesh);
  pipingGeo.dispose();

  const fistGeo = makeImplicitBlob([
    { pos: [0, 0.008 * S, 0.23 * S], rx: 0.158 * S, ry: 0.145 * S, rz: 0.125 * S, k: 0.06 * S },
    { pos: [-0.015 * S, 0.038 * S, 0.36 * S], rx: 0.192 * S, ry: 0.165 * S, rz: 0.155 * S, k: 0.07 * S },
    { pos: [-0.012 * S, 0.025 * S, 0.445 * S], rx: 0.175 * S, ry: 0.148 * S, rz: 0.118 * S, k: 0.065 * S },
    { pos: [-0.010 * S, -0.072 * S, 0.355 * S], rx: 0.155 * S, ry: 0.105 * S, rz: 0.125 * S, k: 0.055 * S }
  ], { resolution: lodSeg(26, 18), blend: 0.055 * S, creaseAO: 0.14 });
  const fistMesh = markNamedPart(makeMesh('boxing_glove_fist', fistGeo, matGlove));
  punchOffset.add(fistMesh);
  fistGeo.dispose();

  const thumbGeo = makeImplicitBlob([
    { pos: [0.155 * S, -0.038 * S, 0.275 * S], rx: 0.074 * S, ry: 0.078 * S, rz: 0.088 * S, k: 0.04 * S },
    { pos: [0.172 * S, -0.026 * S, 0.372 * S], rx: 0.068 * S, ry: 0.074 * S, rz: 0.082 * S, k: 0.04 * S },
    { pos: [0.122 * S, -0.035 * S, 0.422 * S], rx: 0.062 * S, ry: 0.064 * S, rz: 0.064 * S, k: 0.04 * S }
  ], { resolution: lodSeg(20, 14), blend: 0.042 * S, creaseAO: 0.12 });
  const thumbMesh = markNamedPart(makeMesh('boxing_glove_thumb', thumbGeo, matGlove));
  punchOffset.add(thumbMesh);
  thumbGeo.dispose();

  const thumbWebGeo = makeTaperedTube([
    [0.148 * S, 0.010 * S, 0.365 * S],
    [0.128 * S, 0.028 * S, 0.410 * S],
    [0.082 * S, 0.020 * S, 0.435 * S]
  ], [0.024 * S, 0.020 * S, 0.018 * S], 10, 8, { capEnds: true });
  const thumbWeb = makeMesh('glove_thumb_bridge', thumbWebGeo, matGlove);
  punchOffset.add(thumbWeb);
  thumbWebGeo.dispose();

  const starPts = [];
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 - Math.PI * 0.5;
    const rad = (i % 2 === 0 ? 0.056 : 0.025) * S;
    starPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
  }
  const starGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(starPts, 0.016 * S, 0.004 * S, { axis: 'y', bevelSegments: 1 })
  );
  const starBadge = markNamedPart(makeMesh('glove_dorsal_star', starGeo, matCuff));
  starBadge.position.set(-0.012 * S, 0.188 * S, 0.355 * S);
  starBadge.rotation.x = 0.08;
  punchOffset.add(starBadge);
  starGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', punchOffset, [0, 0.02 * S, L.gloveTipZ], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.barrelY, L.cabFrontZ - 0.06 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider([baseGroup, cabMesh], {
    name: 'col_launcher_housing',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider([fistMesh, thumbMesh, cuffMesh], {
    name: 'col_boxing_glove',
    type: 'sphere',
    parentNode: punchOffset,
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