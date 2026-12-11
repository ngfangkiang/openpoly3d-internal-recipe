// Asset: mech_practice_target | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Armored kinetic mech training target with zeroed knockdown hinge, hydraulic damper, bullseye gongs, and asymmetric range telemetry pod.
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'mech_practice_target',
  name: 'Mech Practice Target',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_target', 'hit_reactive', 'customizable_colorway'],
  sceneTags: ['mech', 'target', 'practice', 'training', 'shooting_range', 'trigger', 'sci_fi', 'military', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown anchor on mech target head for range beacon or status VFX',
    slot_1: 'Front center of chest bullseye gong for hit-spark or laser-lock VFX',
    slot_2: 'Rear base telemetry junction port for range power conduit or status marker'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_orange',
      options: ['hazard_orange', 'tactical_olive', 'cyber_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    targetHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.95,
      min: 1.50,
      max: 2.50,
      step: 0.05
    },
    hasShoulderPaddles: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    knockdownAmount: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Hazard Range Target',
      values: { colorway: 'hazard_orange', accentColor: '', targetHeight: 1.95, hasShoulderPaddles: true, knockdownAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Target',
      values: { colorway: 'tactical_olive', accentColor: '', targetHeight: 1.50, hasShoulderPaddles: false, knockdownAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Titan Calibration Rig',
      values: { colorway: 'cyber_cobalt', accentColor: '', targetHeight: 2.50, hasShoulderPaddles: true, knockdownAmount: 0.2, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Arena Knockdown',
      values: { colorway: 'cyber_cobalt', accentColor: '#00E5FF', targetHeight: 2.05, hasShoulderPaddles: true, knockdownAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Center-Mass Drill Frame',
      values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', targetHeight: 1.80, hasShoulderPaddles: false, knockdownAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'mech_weapon_calibration_rack',
    'range_blast_shield_barrier',
    'tactical_ammo_supply_crate',
    'arena_score_display_board'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, buildTelescopingPiston,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_orange', 'tactical_olive', 'cyber_cobalt'], 'hazard_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const targetHeight = clamp(options.targetHeight, 1.50, 2.50, 1.95);
  const hasShoulderPaddles = options.hasShoulderPaddles !== undefined ? Boolean(options.hasShoulderPaddles) : true;
  const knockdownAmount = clamp(options.knockdownAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, targetHeight, hasShoulderPaddles, knockdownAmount, nightMode, scale: scaleVal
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
    hazard_orange:  { armor: '#E07A2F', base: '#3C434D', trim: '#D4A24C', steel: '#9AA6B4', rubber: '#262A30', core: '#00E5FF', ring: '#FFF6E5' },
    tactical_olive: { armor: '#556B45', base: '#343B34', trim: '#C29B48', steel: '#8E99A6', rubber: '#23272B', core: '#FF9E2C', ring: '#F4EFE0' },
    cyber_cobalt:   { armor: '#2F6FD6', base: '#2B3342', trim: '#B8C4D0', steel: '#A8B6C8', rubber: '#1F242D', core: '#FF3B6B', ring: '#EEF5FB' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_orange;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const totalH = targetHeight * S;
  const footH = 0.045 * S;
  const baseW = 1.06 * S;
  const baseH = 0.19 * S;
  const baseD = 0.88 * S;
  const baseTopY = footH + baseH;
  const hingeY = baseTopY + 0.145 * S;
  const hingeZ = -0.04 * S;

  const armTotalH = Math.max(1.05 * S, totalH - hingeY);
  const torsoY = armTotalH * 0.56;
  const torsoW = 0.68 * S;
  const torsoH = Math.min(0.76 * S, armTotalH * 0.44);
  const torsoD = 0.072 * S;

  const headY = torsoY + torsoH * 0.5 + 0.20 * S;
  const headW = 0.36 * S;
  const headH = 0.30 * S;
  const headD = 0.064 * S;

  const rGong = torsoW * 0.29;
  const rGongFlat = rGong * 0.86;
  const rHeadDisc = headW * 0.25;
  const rPaddleDisc = 0.125 * S;
  const rAxle = 0.036 * S;
  const rBolt = 0.015 * S;

  const pistonBaseZ = -baseD * 0.27;
  const pistonArmY = torsoY - torsoH * 0.34;
  const podX = baseW * 0.36;
  const podZ = baseD * 0.26;

  const L = strictLayout({
    S, totalH, footH, baseW, baseH, baseD, baseTopY, hingeY, hingeZ,
    armTotalH, torsoY, torsoW, torsoH, torsoD,
    headY, headW, headH, headD,
    rGong, rGongFlat, rHeadDisc, rPaddleDisc, rAxle, rBolt,
    pistonBaseZ, pistonArmY, podX, podZ,
    hasShoulderPaddles
  });

  const smooth = roleProfile.smoothness || 2.55;
  const matArmor = makeMat('mat_target_armor', 'primary_surface', {
    color: pal.armor, roughness: 0.42, metalness: 0.18, hdrMetalness: 0.36,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matBaseDark = makeMat('mat_target_base', 'secondary_trim', {
    color: pal.base, roughness: 0.58, metalness: 0.32, hdrMetalness: 0.60,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_target_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matSteel = makeMat('mat_target_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matChrome = makeMat('mat_target_chrome', 'metal_hardware', {
    color: '#D6E0EA', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_target_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matCore = makeMat('mat_target_core', 'emissive_core', {
    color: coreHex, roughness: 0.14, metalness: 0.12,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.24,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_orange;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_target_armor) matByName.mat_target_armor.color.set(p.armor);
    if (matByName.mat_target_base) matByName.mat_target_base.color.set(p.base);
    if (matByName.mat_target_trim) matByName.mat_target_trim.color.set(p.trim);
    if (matByName.mat_target_steel) matByName.mat_target_steel.color.set(p.steel);
    if (matByName.mat_target_rubber) matByName.mat_target_rubber.color.set(p.rubber);
    if (matByName.mat_target_core) {
      matByName.mat_target_core.color.set(cHex);
      setDayEmissive(matByName.mat_target_core, cHex, 0.24);
      setNightEmissive(matByName.mat_target_core, cHex, 1.45);
    }
  });

  // ---- 1. Weighted Armored Base Plinth & Anchors ----
  const baseSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, smooth, 0.93));
  const baseSlab = markNamedPart(makeMesh('target_base_plinth', baseSlabGeo, matBaseDark));
  baseSlab.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseSlab);
  baseSlabGeo.dispose();

  const upperDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.82, 0.036 * S, L.baseD * 0.78, 0.012 * S, 1, 2.6));
  const upperDeck = makeMesh('target_base_deck_plate', upperDeckGeo, matSteel);
  upperDeck.position.set(0, L.baseTopY + 0.012 * S, -0.02 * S);
  animGroup.add(upperDeck);
  upperDeckGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.footH, 0.20 * S, 0.014 * S, 1, 2.8, 0.90));
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.024 * S, 0.14 * S, 0.008 * S, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.022 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.baseW * 0.41);
      const fz = sz * (L.baseD * 0.39);
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`base_foot_${tag}`, footGeo, matRubber);
      foot.position.set(fx, L.footH * 0.5, fz);
      animGroup.add(foot);

      const flange = makeMesh(`base_flange_${tag}`, flangeGeo, matSteel);
      flange.position.set(fx, L.footH + 0.012 * S, fz);
      animGroup.add(flange);

      const bolt = makeMesh(`base_anchor_bolt_${tag}`, boltGeo, matTrim);
      bolt.position.set(fx + sx * 0.03 * S, L.footH + 0.028 * S, fz + sz * 0.03 * S);
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  flangeGeo.dispose();
  boltGeo.dispose();

  // Sloped ballistic front deflector apron (axis: 'x' -> u=+Z, v=+Y)
  const apronPts = [
    [0, 0],
    [0.18 * S, 0],
    [0.15 * S, 0.045 * S],
    [0.02 * S, L.baseH * 0.92],
    [-0.03 * S, L.baseH * 0.92],
    [-0.03 * S, 0]
  ];
  const apronGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(apronPts, L.baseW * 0.72, 0.012 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const apronMesh = markNamedPart(makeMesh('base_front_deflector', apronGeo, matArmor));
  apronMesh.position.set(0, L.footH, L.baseD * 0.45);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  // Hazard stripe decal on front ballistic deflector
  const matHazardDecal = makeCanvasDecal('mat_target_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22262C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    for (let i = -h; i < w + h; i += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + 22, 0);
      ctx2d.lineTo(i - h + 22, h);
      ctx2d.lineTo(i - h, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1B1F24';
    ctx2d.fillRect(w * 0.24, h * 0.18, w * 0.52, h * 0.64);
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(w * 0.24, h * 0.18, w * 0.52, h * 0.64);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RANGE BAY 04', w * 0.5, h * 0.52, w * 0.46);
  }, { width: 256, height: 64, roughness: 0.46, metalness: 0.15 });
  mountSurfaceDecal('base_front_hazard_sign', baseSlab, matHazardDecal, [L.baseW * 0.56, 0.105 * S], {
    face: '+z',
    offsetUV: [0, 0.015 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear rubber knockdown bumper stops (low profile so target spine rests cleanly at -82 deg)
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.075 * S, 0.11 * S, 0.018 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const bumper = makeMesh(`rear_shock_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matRubber);
    bumper.position.set(sx * 0.18 * S, L.baseTopY + 0.052 * S, -L.baseD * 0.34);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  // Rear telemetry junction panel & ribbed cables (back_34 detail)
  const rearBoxGeo = makeRecessedPanel(0.32 * S, 0.13 * S, 0.055 * S, 0.026 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' });
  const rearBox = markNamedPart(makeMesh('rear_junction_box', rearBoxGeo, matBaseDark));
  rearBox.position.set(0, L.footH + L.baseH * 0.52, -L.baseD * 0.49);
  animGroup.add(rearBox);
  rearBoxGeo.dispose();

  const cablePtsL = [
    [0.09 * S, L.footH + L.baseH * 0.52, -L.baseD * 0.50],
    [0.16 * S, L.footH + L.baseH * 0.34, -L.baseD * 0.53],
    [0.24 * S, L.footH + 0.06 * S, -L.baseD * 0.46]
  ];
  const cablePtsR = [
    [-0.09 * S, L.footH + L.baseH * 0.52, -L.baseD * 0.50],
    [-0.16 * S, L.footH + L.baseH * 0.34, -L.baseD * 0.53],
    [-0.24 * S, L.footH + 0.06 * S, -L.baseD * 0.46]
  ];
  const cableGeoL = makeTaperedTube(cablePtsL, 0.014 * S, 10, 8);
  const cableGeoR = makeTaperedTube(cablePtsR, 0.014 * S, 10, 8);
  animGroup.add(makeMesh('rear_power_cable_l', cableGeoL, matRubber));
  animGroup.add(makeMesh('rear_power_cable_r', cableGeoR, matRubber));
  cableGeoL.dispose();
  cableGeoR.dispose();

  // Asymmetric Front-Left Range Telemetry Pod & Warning Beacon (Hero Asymmetry, forward of knockdown sweep)
  const podGeo = makeRecessedPanel(0.18 * S, 0.12 * S, 0.16 * S, 0.022 * S, 0.020 * S, 0.008 * S, { upAxis: '+z' });
  const podMesh = markNamedPart(makeMesh('range_telemetry_pod', podGeo, matArmor));
  podMesh.position.set(L.podX, L.baseTopY + 0.065 * S, L.podZ);
  animGroup.add(podMesh);
  podGeo.dispose();

  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.036 * S, 0.018 * S], [0.026 * S, 0.034 * S], [0, 0.034 * S]
  ], 12);
  const beaconBase = makeMesh('telemetry_beacon_base', beaconBaseGeo, matSteel);
  beaconBase.position.set(L.podX, L.baseTopY + 0.12 * S, L.podZ);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconDomeGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
  const beaconDome = markNamedPart(makeMesh('telemetry_beacon_led', beaconDomeGeo, matCore, false));
  beaconDome.position.set(L.podX, L.baseTopY + 0.164 * S, L.podZ);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  const whipPts = [
    [L.podX + 0.062 * S, L.baseTopY + 0.115 * S, L.podZ - 0.035 * S],
    [L.podX + 0.072 * S, L.baseTopY + 0.28 * S, L.podZ - 0.055 * S],
    [L.podX + 0.088 * S, L.baseTopY + 0.42 * S, L.podZ - 0.082 * S]
  ];
  const whipGeo = makeTaperedTube(whipPts, [0.008 * S, 0.005 * S, 0.003 * S], 8, 6);
  animGroup.add(makeMesh('telemetry_antenna_whip', whipGeo, matSteel));
  whipGeo.dispose();

  // ---- 2. Twin Hinge Trunnion Cheeks & Horizontal Axle ----
  const cheekPts = [
    [-0.15 * S, 0],
    [0.14 * S, 0],
    [0.095 * S, 0.18 * S],
    [0.035 * S, 0.215 * S],
    [-0.045 * S, 0.215 * S],
    [-0.115 * S, 0.165 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.048 * S, 0.010 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`hinge_trunnion_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matSteel);
    cheek.position.set(sx * 0.145 * S, L.baseTopY + 0.005 * S, L.hingeZ);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const axleHalfL = 0.205 * S;
  const axleGeo = makeLatheProfile([
    [0, -axleHalfL],
    [L.rAxle * 1.18, -axleHalfL],
    [L.rAxle * 1.18, -axleHalfL + 0.025 * S],
    [L.rAxle, -axleHalfL + 0.028 * S],
    [L.rAxle, axleHalfL - 0.028 * S],
    [L.rAxle * 1.18, axleHalfL - 0.025 * S],
    [L.rAxle * 1.18, axleHalfL],
    [0, axleHalfL]
  ], 14);
  const axleMesh = markNamedPart(makeMesh('hinge_main_axle', axleGeo, matChrome));
  axleMesh.rotation.z = Math.PI * 0.5;
  axleMesh.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  // Rear clevis bracket for hydraulic damper base
  const clevisBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.08 * S, 0.09 * S, 0.010 * S, 1, 2.8));
  const clevisBase = makeMesh('damper_base_clevis', clevisBaseGeo, matSteel);
  clevisBase.position.set(0, L.baseTopY + 0.045 * S, L.pistonBaseZ);
  animGroup.add(clevisBase);
  clevisBaseGeo.dispose();

  // ---- 3. Zeroed Knockdown Hinge Pivot & Target Assembly ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'target_knockdown_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: knockdownAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [-knockdownAmount * 1.42, 0, 0] });

  // Hinge knuckle collar wrapping the axle
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.13 * S, 0.13 * S, 0.022 * S, 2, 2.4));
  const knuckle = markNamedPart(makeMesh('target_hinge_knuckle', knuckleGeo, matArmor));
  knuckle.position.set(0, 0.01 * S, 0);
  leverOffset.add(knuckle);
  knuckleGeo.dispose();

  // Central reinforced spine pylon
  const spineH = L.torsoY + L.torsoH * 0.36;
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, spineH, 0.082 * S, 0.014 * S, 1, 2.6, 0.88));
  const spineMesh = markNamedPart(makeMesh('target_spine_mast', spineGeo, matBaseDark));
  spineMesh.position.set(0, spineH * 0.5 + 0.02 * S, 0);
  leverOffset.add(spineMesh);
  spineGeo.dispose();

  // Spine side stiffening ribs
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, spineH * 0.82, 0.105 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`target_spine_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matSteel);
    rib.position.set(sx * 0.072 * S, spineH * 0.48 + 0.02 * S, 0);
    leverOffset.add(rib);
  }
  ribGeo.dispose();

  // Armored Mech Torso Silhouette Plate (Hex-chevron armor shield)
  const hw = L.torsoW * 0.5;
  const hh = L.torsoH * 0.5;
  const torsoPts = [
    [-hw * 0.72, hh],
    [hw * 0.72, hh],
    [hw, hh * 0.42],
    [hw * 0.86, -hh * 0.58],
    [hw * 0.52, -hh],
    [-hw * 0.52, -hh],
    [-hw * 0.86, -hh * 0.58],
    [-hw, hh * 0.42]
  ];
  const torsoGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(torsoPts, L.torsoD, 0.016 * S, {
    axis: 'z', cornerRadius: 0.024 * S, bevelSegments: 2
  }));
  const torsoPlate = markNamedPart(makeMesh('mech_torso_armor_plate', torsoGeo, matArmor));
  torsoPlate.position.set(0, L.torsoY, 0.048 * S);
  leverOffset.add(torsoPlate);
  torsoGeo.dispose();

  // Rear armored X-brace & counterweight backing plate (back_34 detail)
  const backFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.68, L.torsoH * 0.66, 0.036 * S, 0.010 * S, 1, 2.8));
  const backFrame = makeMesh('torso_rear_backing_frame', backFrameGeo, matBaseDark);
  backFrame.position.set(0, L.torsoY, -0.016 * S);
  leverOffset.add(backFrame);
  backFrameGeo.dispose();

  makeStrutBetween('torso_rear_brace_a', [-hw * 0.58, L.torsoY - hh * 0.52, -0.022 * S], [hw * 0.58, L.torsoY + hh * 0.52, -0.022 * S], 0.016 * S, matSteel, { parent: leverOffset });
  makeStrutBetween('torso_rear_brace_b', [hw * 0.58, L.torsoY - hh * 0.52, -0.022 * S], [-hw * 0.58, L.torsoY + hh * 0.52, -0.022 * S], 0.016 * S, matSteel, { parent: leverOffset });

  // Upper chest recessed hit-sensor bar
  const sensorBarGeo = makeRecessedPanel(L.torsoW * 0.46, 0.072 * S, 0.032 * S, 0.014 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' });
  const sensorBar = makeMesh('chest_sensor_frame', sensorBarGeo, matBaseDark);
  sensorBar.position.set(0, L.torsoY + hh * 0.68, 0.088 * S);
  leverOffset.add(sensorBar);
  sensorBarGeo.dispose();

  const sensorLedGeo = makeRoundedBox(L.torsoW * 0.36, 0.026 * S, 0.014 * S, 0.006 * S, 1, 2.4);
  const sensorLed = markNamedPart(makeMesh('chest_hit_indicator_led', sensorLedGeo, matCore, false));
  sensorLed.position.set(0, L.torsoY + hh * 0.68, 0.098 * S);
  leverOffset.add(sensorLed);
  sensorLedGeo.dispose();

  // Circular Chest Bullseye Gong (watertight lathe rotated +90 deg X so flat cap faces +Z)
  const gongThick = 0.044 * S;
  const gongGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rGong * 0.94, 0],
    [L.rGong, 0.012 * S],
    [L.rGong, gongThick - 0.010 * S],
    [L.rGongFlat, gongThick],
    [0, gongThick]
  ], 24));
  const chestGong = markNamedPart(makeMesh('chest_bullseye_gong', gongGeo, matSteel));
  chestGong.rotation.x = Math.PI * 0.5;
  chestGong.position.set(0, L.torsoY - 0.035 * S, 0.078 * S);
  leverOffset.add(chestGong);
  gongGeo.dispose();

  // 512px Circular Bullseye Target Decal on Chest Gong
  const matChestBullseye = makeCanvasDecal('mat_chest_bullseye_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.48;
    const rings = [
      [1.0, '#1E232A'],
      [0.88, '#FFF6E5'],
      [0.68, '#2B3340'],
      [0.48, '#E04B3B'],
      [0.24, '#FFF6E5'],
      [0.11, '#E04B3B']
    ];
    for (const [frac, col] of rings) {
      ctx2d.fillStyle = col;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r * frac, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.strokeStyle = 'rgba(255, 246, 229, 0.65)';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - r * 0.92, cy);
    ctx2d.lineTo(cx + r * 0.92, cy);
    ctx2d.moveTo(cx, cy - r * 0.92);
    ctx2d.lineTo(cx, cy + r * 0.92);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('100', cx, cy - r * 0.57, w * 0.35);
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillText('UNIT-01', cx, cy + r * 0.77, w * 0.42);
  }, { size: 512, clipCircle: true, roughness: 0.42, metalness: 0.08 });
  mountSurfaceDecal('chest_bullseye_decal', chestGong, matChestBullseye, [L.rGongFlat * 1.80, L.rGongFlat * 1.80], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: leverOffset
  });

  // Chunky 1.5x corner armor bolts on torso plate
  const chestBoltGeo = new THREE.SphereGeometry(L.rBolt * 1.15, 8, 6);
  for (const [bx, by] of [
    [-hw * 0.68, hh * 0.68], [hw * 0.68, hh * 0.68],
    [-hw * 0.68, -hh * 0.55], [hw * 0.68, -hh * 0.55]
  ]) {
    const tag = `${bx > 0 ? 'l' : 'r'}_${by > 0 ? 't' : 'b'}`;
    const b = makeMesh(`torso_rivet_${tag}`, chestBoltGeo, matTrim);
    b.position.set(bx, L.torsoY + by, 0.088 * S);
    leverOffset.add(b);
  }
  chestBoltGeo.dispose();

  // ---- 4. Mech Head Critical-Hit Plate & V-Fin Ears ----
  makeStrutBetween('target_neck_strut_l', [-0.075 * S, L.torsoY + hh * 0.84, 0.015 * S], [-0.062 * S, L.headY - L.headH * 0.35, 0.025 * S], 0.024 * S, matSteel, { parent: leverOffset });
  makeStrutBetween('target_neck_strut_r', [0.075 * S, L.torsoY + hh * 0.84, 0.015 * S], [0.062 * S, L.headY - L.headH * 0.35, 0.025 * S], 0.024 * S, matSteel, { parent: leverOffset });

  const hhw = L.headW * 0.5;
  const hhh = L.headH * 0.5;
  const headPts = [
    [-hhw * 0.66, hhh],
    [hhw * 0.66, hhh],
    [hhw, hhh * 0.25],
    [hhw * 0.82, -hhh * 0.62],
    [hhw * 0.42, -hhh],
    [-hhw * 0.42, -hhh],
    [-hhw * 0.82, -hhh * 0.62],
    [-hhw, hhh * 0.25]
  ];
  const headGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(headPts, L.headD, 0.014 * S, {
    axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const headPlate = markNamedPart(makeMesh('mech_head_target_plate', headGeo, matArmor));
  headPlate.position.set(0, L.headY, 0.044 * S);
  leverOffset.add(headPlate);
  headGeo.dispose();

  // Stubby mecha ear-fin sensors on left & right of head plate
  const earPts = [[0, -0.04 * S], [0.075 * S, 0.02 * S], [0.055 * S, 0.13 * S], [-0.01 * S, 0.06 * S]];
  const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(earPts, 0.032 * S, 0.007 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    const ear = makeMesh(`mech_head_fin_${sx > 0 ? 'l' : 'r'}`, earGeo, matTrim);
    ear.position.set(sx * (hhw - 0.01 * S), L.headY + hhh * 0.28, 0.042 * S);
    if (sx < 0) ear.rotation.y = Math.PI;
    leverOffset.add(ear);
  }
  earGeo.dispose();

  // Head glowing optic slit + circular critical-hit gong
  const visorGeo = makeRoundedBox(L.headW * 0.58, 0.034 * S, 0.020 * S, 0.008 * S, 1, 2.4);
  const headVisor = markNamedPart(makeMesh('mech_head_optic_visor', visorGeo, matCore, false));
  headVisor.position.set(0, L.headY - hhh * 0.34, 0.082 * S);
  leverOffset.add(headVisor);
  visorGeo.dispose();

  const headDiscGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rHeadDisc, 0], [L.rHeadDisc, 0.018 * S], [L.rHeadDisc * 0.86, 0.026 * S], [0, 0.026 * S]
  ], 20));
  const headDisc = makeMesh('mech_head_crit_gong', headDiscGeo, matSteel);
  headDisc.rotation.x = Math.PI * 0.5;
  headDisc.position.set(0, L.headY + hhh * 0.24, 0.072 * S);
  leverOffset.add(headDisc);
  headDiscGeo.dispose();

  const matCritDecal = makeCanvasDecal('mat_head_crit_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.48;
    ctx2d.fillStyle = '#1E232A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.42, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#1E232A';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('2X', cx, cy + 2, w * 0.42);
  }, { size: 256, clipCircle: true, roughness: 0.40, metalness: 0.10 });
  mountSurfaceDecal('head_crit_bullseye', headDisc, matCritDecal, [L.rHeadDisc * 1.54, L.rHeadDisc * 1.54], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: leverOffset
  });

  // ---- 5. Optional Flanking Shoulder Target Paddles (Structure Knob) ----
  if (L.hasShoulderPaddles) {
    const padW = 0.26 * S;
    const padH = 0.34 * S;
    const padPts = [
      [-padW * 0.38, padH * 0.5],
      [padW * 0.44, padH * 0.44],
      [padW * 0.5, -padH * 0.32],
      [padW * 0.22, -padH * 0.5],
      [-padW * 0.46, -padH * 0.38],
      [-padW * 0.5, padH * 0.18]
    ];
    const padGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(padPts, 0.050 * S, 0.012 * S, {
      axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
    }));
    const padDiscGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rPaddleDisc, 0], [L.rPaddleDisc, 0.018 * S], [L.rPaddleDisc * 0.86, 0.026 * S], [0, 0.026 * S]
    ], 18));
    const matSideBullseye = makeCanvasDecal('mat_side_bullseye_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const r = w * 0.48;
      for (const [frac, col] of [[1.0, '#1E232A'], [0.82, '#F2B83B'], [0.54, '#1E232A'], [0.28, '#FFF6E5']]) {
        ctx2d.fillStyle = col;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * frac, 0, Math.PI * 2);
        ctx2d.fill();
      }
      ctx2d.fillStyle = '#1E232A';
      ctx2d.font = 'bold 34px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('50', cx, cy + 2, w * 0.36);
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.10 });

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const armOutX = sx * (hw + 0.16 * S);
      const armY = L.torsoY + hh * 0.26;
      makeStrutBetween(
        `shoulder_outrigger_${tag}`,
        [sx * (hw * 0.78), armY, 0.025 * S],
        [armOutX, armY + 0.02 * S, 0.042 * S],
        0.026 * S,
        matSteel,
        { parent: leverOffset }
      );

      const paddle = markNamedPart(makeMesh(`shoulder_paddle_${tag}`, padGeo, matBaseDark));
      paddle.position.set(armOutX + sx * 0.04 * S, armY + 0.02 * S, 0.056 * S);
      paddle.rotation.y = -sx * 0.18;
      leverOffset.add(paddle);

      const padDisc = makeMesh(`shoulder_gong_${tag}`, padDiscGeo, matSteel);
      padDisc.rotation.set(Math.PI * 0.5, 0, 0);
      padDisc.position.set(armOutX + sx * 0.04 * S, armY + 0.01 * S, 0.082 * S);
      leverOffset.add(padDisc);

      mountSurfaceDecal(`shoulder_bullseye_${tag}`, padDisc, matSideBullseye, [L.rPaddleDisc * 1.54, L.rPaddleDisc * 1.54], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: leverOffset
      });
    }
    padGeo.dispose();
    padDiscGeo.dispose();
  }

  // ---- 6. Coupled Hydraulic Return Damper Piston ----
  buildTelescopingPiston(
    'damper_piston',
    animGroup,
    [0, L.baseTopY + 0.055 * S, L.pistonBaseZ],
    leverOffset,
    [0, L.pistonArmY, -0.052 * S],
    [0.032 * S, 0.017 * S],
    { cylinder: matArmor, rod: matChrome },
    { embed: 0.016 * S, maxStrokeRatio: 1.9 }
  );

  // ---- 7. Sockets & Analytical Colliders ----
  addSocket('top_stack', leverOffset, [0, L.headY + hhh + 0.015 * S, 0.044 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', leverOffset, [0, L.torsoY - 0.035 * S, 0.132 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [0, L.footH + L.baseH * 0.52, -L.baseD * 0.54], [0, Math.PI, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([baseSlab, apronMesh, rearBox], {
    name: 'col_target_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([spineMesh, torsoPlate, headPlate], {
    name: 'col_target_plate',
    type: 'box',
    parentNode: leverOffset,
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