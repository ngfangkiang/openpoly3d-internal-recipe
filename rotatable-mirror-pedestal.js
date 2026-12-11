// Asset: rotatable_mirror_pedestal | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Blueprint: Tiered octagonal temple stone pedestal with exposed brass indexing gear, 360-degree rotating yoke,
// recessed reflective mirror frame, rear sunburst backing, push-handles, and glowing crown focus crystal.

export const meta = {
  id: 'rotatable_mirror_pedestal',
  name: 'Rotatable Mirror Pedestal',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rotatable_puzzle_trigger', 'beam_reflector', 'customizable_colorway'],
  sceneTags: ['puzzle', 'mirror', 'pedestal', 'temple', 'dungeon', 'trigger', 'rotary', 'arcane'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    turret_muzzle: 'Front center of mirror glass where reflected light beams originate (+Z)',
    vfx_origin: 'Crown focus crystal center for arcane charge aura or beam-lock VFX',
    top_stack: 'Apex above crown crystal for optional floating quest signifier or small relic'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sun_temple',
      options: ['sun_temple', 'obsidian_crypt', 'emerald_sanctum']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedestalHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.85,
      max: 1.45,
      step: 0.05
    },
    hasSideSconces: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    yawAngleDeg: {
      type: 'number',
      group: 'state',
      default: 0,
      min: -180,
      max: 180,
      step: 15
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
      label: 'Sun Temple Reflector',
      values: { colorway: 'sun_temple', accentColor: '', pedestalHeight: 1.12, hasSideSconces: true, yawAngleDeg: 0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crypt Mirror',
      values: { colorway: 'obsidian_crypt', accentColor: '', pedestalHeight: 0.85, hasSideSconces: false, yawAngleDeg: -30, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Sanctum Beacon',
      values: { colorway: 'sun_temple', accentColor: '#FF9E2C', pedestalHeight: 1.45, hasSideSconces: true, yawAngleDeg: 45, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Arcane Mirror',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', pedestalHeight: 1.15, hasSideSconces: true, yawAngleDeg: 30, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Emerald Pillar',
      values: { colorway: 'emerald_sanctum', accentColor: '#FF9E2C', pedestalHeight: 1.30, hasSideSconces: false, yawAngleDeg: -45, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'sun_beam_emitter_pillar',
    'crystal_light_receiver_altar',
    'stone_pressure_plate_trigger',
    'temple_floor_gear_switch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeCogPoints, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sun_temple', 'obsidian_crypt', 'emerald_sanctum'], 'sun_temple');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalHeight = clamp(options.pedestalHeight, 0.85, 1.45, 1.12);
  const hasSideSconces = options.hasSideSconces !== undefined ? Boolean(options.hasSideSconces) : true;
  const yawAngleDeg = clamp(options.yawAngleDeg, -180, 180, 0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pedestalHeight, hasSideSconces, yawAngleDeg, nightMode, scale: scaleVal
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
    sun_temple: {
      stone: '#B8A382',
      darkStone: '#86745A',
      bronze: '#4E3F31',
      brass: '#D4A24C',
      mirror: '#BFEAFF',
      core: '#00E5FF'
    },
    obsidian_crypt: {
      stone: '#4D5562',
      darkStone: '#323842',
      bronze: '#2E343E',
      brass: '#A5B2C2',
      mirror: '#C8E0F4',
      core: '#FF3B6B'
    },
    emerald_sanctum: {
      stone: '#77857B',
      darkStone: '#505C55',
      bronze: '#36403C',
      brass: '#CFA049',
      mirror: '#B6F2E0',
      core: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sun_temple;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const colH = pedestalHeight * S;
  const plinthLowerH = 0.14 * S;
  const plinthUpperH = 0.12 * S;
  const plinthTopY = plinthLowerH + plinthUpperH;
  const rBase = 0.46 * S;
  const rUpperPlinth = 0.35 * S;
  const rColumnMid = 0.21 * S;
  const rCapital = 0.30 * S;
  const capitalTopY = plinthTopY + colH * 0.72;
  const gearH = 0.055 * S;
  const gearY = capitalTopY + gearH * 0.5 + 0.008 * S;
  const rGearOuter = 0.275 * S;
  const rGearInner = 0.225 * S;
  const turntableY = capitalTopY + gearH + 0.012 * S;
  const turntableH = 0.085 * S;
  const rTurntable = 0.25 * S;
  const mirrorW = 0.62 * S;
  const mirrorH = 0.76 * S;
  const mirrorD = 0.082 * S;
  const yokeHalfW = mirrorW * 0.5 + 0.068 * S;
  const trunnionLocalY = turntableH + mirrorH * 0.5 + 0.075 * S;
  const yawRad = (yawAngleDeg * Math.PI) / 180;

  const L = strictLayout({
    S, colH, plinthLowerH, plinthUpperH, plinthTopY,
    rBase, rUpperPlinth, rColumnMid, rCapital, capitalTopY,
    gearH, gearY, rGearOuter, rGearInner,
    turntableY, turntableH, rTurntable,
    mirrorW, mirrorH, mirrorD, yokeHalfW, trunnionLocalY, yawRad,
    hasSideSconces
  });

  const matStone = makeMat('mat_pedestal_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
  });
  const matDarkStone = makeMat('mat_pedestal_trim_stone', 'secondary_trim', {
    color: pal.darkStone,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone'
  });
  const matBronze = makeMat('mat_yoke_bronze', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_mirror_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal'
  });
  const matMirror = makeMat('mat_mirror_glass', 'glass_clear', {
    color: pal.mirror,
    roughness: 0.08,
    metalness: 0.45,
    hdrMetalness: 0.88,
    hdrClearcoat: 1.0,
    hdrClearcoatRoughness: 0.04,
    emissive: pal.mirror,
    emissiveIntensity: nightMode ? 0.32 : 0.08,
    dayEmissive: pal.mirror,
    dayEmissiveIntensity: 0.08,
    nightEmissive: pal.mirror,
    nightEmissiveIntensity: 0.32
  });
  const matRuneCore = makeMat('mat_focus_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.25,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sun_temple;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_pedestal_stone) matByName.mat_pedestal_stone.color.set(p.stone);
    if (matByName.mat_pedestal_trim_stone) matByName.mat_pedestal_trim_stone.color.set(p.darkStone);
    if (matByName.mat_yoke_bronze) matByName.mat_yoke_bronze.color.set(p.bronze);
    if (matByName.mat_mirror_brass) matByName.mat_mirror_brass.color.set(p.brass);
    if (matByName.mat_mirror_glass) {
      matByName.mat_mirror_glass.color.set(p.mirror);
      setDayEmissive(matByName.mat_mirror_glass, p.mirror, 0.08);
      setNightEmissive(matByName.mat_mirror_glass, p.mirror, 0.32);
    }
    if (matByName.mat_focus_core) {
      matByName.mat_focus_core.color.set(cHex);
      setDayEmissive(matByName.mat_focus_core, cHex, 0.25);
      setNightEmissive(matByName.mat_focus_core, cHex, 1.45);
    }
  });

  // ---- 1. Static Tiered Octagonal Stone Pedestal ----
  const plinthLowerGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rBase, 0],
    [L.rBase, L.plinthLowerH * 0.72],
    [L.rBase * 0.91, L.plinthLowerH],
    [0, L.plinthLowerH]
  ], 8, null, 35)));
  const plinthLower = markNamedPart(makeMesh('pedestal_plinth_lower', plinthLowerGeo, matDarkStone));
  plinthLower.rotation.y = Math.PI / 8;
  animGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthLowerH - 0.012 * S],
    [L.rUpperPlinth, L.plinthLowerH - 0.012 * S],
    [L.rUpperPlinth, L.plinthTopY - 0.024 * S],
    [L.rUpperPlinth * 0.89, L.plinthTopY],
    [0, L.plinthTopY]
  ], 8, null, 35)));
  const plinthUpper = markNamedPart(makeMesh('pedestal_plinth_upper', plinthUpperGeo, matStone));
  plinthUpper.rotation.y = Math.PI / 8;
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  const shaftSpan = L.capitalTopY - L.plinthTopY;
  const columnGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthTopY - 0.018 * S],
    [L.rColumnMid * 1.24, L.plinthTopY - 0.018 * S],
    [L.rColumnMid * 1.24, L.plinthTopY + shaftSpan * 0.12],
    [L.rColumnMid * 1.04, L.plinthTopY + shaftSpan * 0.22],
    [L.rColumnMid * 0.94, L.plinthTopY + shaftSpan * 0.56],
    [L.rColumnMid * 1.06, L.plinthTopY + shaftSpan * 0.78],
    [L.rCapital, L.plinthTopY + shaftSpan * 0.88],
    [L.rCapital, L.capitalTopY - 0.02 * S],
    [L.rCapital * 0.92, L.capitalTopY],
    [0, L.capitalTopY]
  ], 8, null, 35)));
  const columnShaft = markNamedPart(makeMesh('pedestal_column', columnGeo, matStone));
  columnShaft.rotation.y = Math.PI / 8;
  animGroup.add(columnShaft);
  columnGeo.dispose();

  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.24 * S, 0.15 * S, 0.014 * S, 1, 2.5, 0.76));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const buttress = makeMesh(`pedestal_buttress_${i}`, buttressGeo, matDarkStone);
    buttress.position.set(
      Math.cos(ang) * (L.rColumnMid * 1.15),
      L.plinthLowerH + 0.12 * S,
      Math.sin(ang) * (L.rColumnMid * 1.15)
    );
    buttress.rotation.y = -ang + Math.PI / 2;
    animGroup.add(buttress);
  }
  buttressGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, shaftSpan * 0.56, 0.026 * S, 0.006 * S, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const rib = makeMesh(`column_brass_rib_${i}`, ribGeo, matBrass);
    rib.position.set(
      Math.sin(ang) * (L.rColumnMid * 0.92),
      L.plinthTopY + shaftSpan * 0.50,
      Math.cos(ang) * (L.rColumnMid * 0.92)
    );
    rib.rotation.y = ang;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const plaquePts = [
    [-0.088 * S, 0.11 * S],
    [0.088 * S, 0.11 * S],
    [0.074 * S, -0.082 * S],
    [0, -0.125 * S],
    [-0.074 * S, -0.082 * S]
  ];
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaquePts, 0.028 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const plaqueFront = markNamedPart(makeMesh('pedestal_plaque_front', plaqueGeo, matBronze));
  plaqueFront.position.set(0, L.plinthTopY + shaftSpan * 0.50, L.rColumnMid * 0.94 + 0.012 * S);
  animGroup.add(plaqueFront);

  const plaqueBack = markNamedPart(makeMesh('pedestal_plaque_back', plaqueGeo, matBronze));
  plaqueBack.position.set(0, L.plinthTopY + shaftSpan * 0.50, -(L.rColumnMid * 0.94 + 0.012 * S));
  plaqueBack.rotation.y = Math.PI;
  animGroup.add(plaqueBack);
  plaqueGeo.dispose();

  const frontRuneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const frontRune = makeMesh('pedestal_front_rune', frontRuneGeo, matRuneCore, false);
  frontRune.scale.set(0.85, 1.25, 0.55);
  frontRune.position.set(0, L.plinthTopY + shaftSpan * 0.51, L.rColumnMid * 0.94 + 0.032 * S);
  animGroup.add(frontRune);
  frontRuneGeo.dispose();

  const matSunSealDecal = makeCanvasDecal('mat_pedestal_sun_seal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2B2218';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E5B85A';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F7D786';
    ctx2d.lineWidth = 5;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.18, cy + Math.sin(a) * h * 0.18);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.35, cy + Math.sin(a) * h * 0.35);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#E5B85A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.42 });

  mountSurfaceDecal('pedestal_back_sun_seal', plaqueBack, matSunSealDecal, [0.115 * S, 0.115 * S], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (L.hasSideSconces) {
    const markerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.068 * S, 0.088 * S, 0.010 * S, 1, 2.5, 0.82));
    const pointerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.022 * S, -0.024 * S], [0.022 * S, -0.024 * S], [0, 0.032 * S]],
      0.016 * S, 0.004 * S, { axis: 'y', bevelSegments: 1 }
    ));
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2;
      const dist = L.rBase * 0.85;
      const marker = makeMesh(`plinth_compass_stone_${i}`, markerGeo, matStone);
      marker.position.set(Math.sin(ang) * dist, L.plinthLowerH + 0.024 * S, Math.cos(ang) * dist);
      marker.rotation.y = ang;
      animGroup.add(marker);

      const ptr = makeMesh(`plinth_compass_ptr_${i}`, pointerGeo, matBrass);
      ptr.position.set(Math.sin(ang) * dist, L.plinthLowerH + 0.062 * S, Math.cos(ang) * dist);
      ptr.rotation.y = ang;
      animGroup.add(ptr);
    }
    markerGeo.dispose();
    pointerGeo.dispose();
  }

  // ---- 2. Exposed Brass Indexing Gear (gear_pivot) ----
  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.gearY, 0], {
    role: 'gear_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const gearOffset = makeOffsetGroup(gearPivot, 'gear_rot_offset', { rot: [0, L.yawRad, 0] });

  const gearPts = makeCogPoints(16, L.rGearOuter, L.rGearInner, 0.45);
  const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gearPts, L.gearH, 0.006 * S, {
    axis: 'y', bevelSegments: 1
  }));
  const gearMesh = markNamedPart(makeMesh('pedestal_indexing_gear', gearGeo, matBrass));
  gearOffset.add(gearMesh);
  gearGeo.dispose();

  // ---- 3. 360-Degree Rotating Turntable & Yoke (turret_yaw_pivot) ----
  const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.turntableY, 0], {
    role: 'turret_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const turretYawOffset = makeOffsetGroup(turretYawPivot, 'turret_yaw_offset', { rot: [0, L.yawRad, 0] });

  const spindleGeo = makeLatheProfile([
    [0, -0.075 * S],
    [0.095 * S, -0.075 * S],
    [0.095 * S, L.turntableH + 0.015 * S],
    [0, L.turntableH + 0.015 * S]
  ], 12, null, 40);
  const spindleMesh = makeMesh('turntable_spindle', spindleGeo, matBronze);
  turretYawOffset.add(spindleMesh);
  spindleGeo.dispose();

  const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rTurntable, 0],
    [L.rTurntable, L.turntableH * 0.74],
    [L.rTurntable * 0.90, L.turntableH],
    [0, L.turntableH]
  ], 16, null, 35));
  const turntableDrum = markNamedPart(makeMesh('turntable_drum', drumGeo, matBronze));
  turretYawOffset.add(turntableDrum);
  drumGeo.dispose();

  const aimArrowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.042 * S, -0.025 * S], [0.042 * S, -0.025 * S], [0, 0.068 * S]],
    0.022 * S, 0.005 * S, { axis: 'y', bevelSegments: 1 }
  ));
  const aimArrow = markNamedPart(makeMesh('turntable_aim_pointer', aimArrowGeo, matBrass));
  aimArrow.position.set(0, L.turntableH + 0.008 * S, L.rTurntable * 0.76);
  turretYawOffset.add(aimArrow);
  aimArrowGeo.dispose();

  const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.048 * S],
    [0.048 * S, -0.048 * S],
    [0.056 * S, -0.022 * S],
    [0.056 * S, 0.022 * S],
    [0.036 * S, 0.048 * S],
    [0, 0.048 * S]
  ], 12, null, 35));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const armPts = [
      [sgn * (L.rTurntable * 0.62), L.turntableH * 0.45, 0],
      [sgn * (L.rTurntable * 1.12), L.turntableH + 0.04 * S, 0],
      [sgn * (L.yokeHalfW + 0.022 * S), L.turntableH + L.mirrorH * 0.24, 0],
      [sgn * L.yokeHalfW, L.trunnionLocalY, 0]
    ];
    const armGeo = makeTaperedTube(armPts, [0.042 * S, 0.038 * S, 0.032 * S, 0.034 * S], 14, 8, {
      profile: 'rect', aspect: 1.15, normalHint: [0, 0, 1]
    });
    const armMesh = markNamedPart(makeMesh(`yoke_arm_${side}`, armGeo, matBronze));
    turretYawOffset.add(armMesh);
    armGeo.dispose();

    const hub = markNamedPart(makeMesh(`trunnion_hub_${side}`, hubGeo, matBrass));
    hub.position.set(sgn * L.yokeHalfW, L.trunnionLocalY, 0);
    hub.rotation.z = sgn > 0 ? -Math.PI / 2 : Math.PI / 2;
    turretYawOffset.add(hub);

    const rivet = makeMesh(`yoke_base_rivet_${side}`, rivetGeo, matBrass);
    rivet.position.set(sgn * (L.rTurntable * 0.84), L.turntableH + 0.015 * S, 0.036 * S);
    turretYawOffset.add(rivet);

    if (L.hasSideSconces) {
      const handlePts = [
        [sgn * (L.rTurntable * 0.72), L.turntableH * 0.52, -0.08 * S],
        [sgn * (L.rTurntable * 1.28), L.turntableH * 0.60, -0.15 * S],
        [sgn * (L.rTurntable * 1.48), L.turntableH * 0.56, -0.22 * S]
      ];
      const handleGeo = makeTaperedTube(handlePts, [0.018 * S, 0.016 * S, 0.020 * S], 10, 8, { profile: 'round' });
      const handleMesh = markNamedPart(makeMesh(`push_handle_${side}`, handleGeo, matBronze));
      turretYawOffset.add(handleMesh);
      handleGeo.dispose();

      const gripGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.038 * S],
        [0.026 * S, -0.032 * S],
        [0.030 * S, 0],
        [0.024 * S, 0.036 * S],
        [0, 0.042 * S]
      ], 10, null, 35));
      const gripMesh = makeMesh(`push_grip_${side}`, gripGeo, matBrass);
      gripMesh.position.set(sgn * (L.rTurntable * 1.48), L.turntableH * 0.56, -0.22 * S);
      gripMesh.rotation.z = sgn > 0 ? -Math.PI * 0.45 : Math.PI * 0.45;
      turretYawOffset.add(gripMesh);
      gripGeo.dispose();

      const finialStem = makeStrutBetween(
        `yoke_finial_stem_${side}`,
        [sgn * L.yokeHalfW, L.trunnionLocalY + 0.022 * S, 0],
        [sgn * L.yokeHalfW, L.trunnionLocalY + 0.115 * S, 0],
        [0.016 * S, 0.011 * S],
        matBrass,
        { embed: 0.012 * S, radialSeg: 8, parent: turretYawOffset }
      );
      markNamedPart(finialStem);

      const finialGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
      const finialGem = makeMesh(`yoke_finial_gem_${side}`, finialGemGeo, matRuneCore, false);
      finialGem.scale.set(0.85, 1.35, 0.85);
      finialGem.position.set(sgn * L.yokeHalfW, L.trunnionLocalY + 0.135 * S, 0);
      turretYawOffset.add(finialGem);
      finialGemGeo.dispose();
    }
  }
  hubGeo.dispose();
  rivetGeo.dispose();

  // ---- 4. Articulated Mirror Frame & Reflective Assembly (mirror_pitch_pivot) ----
  const mirrorPitchPivot = markNamedPart(mountPivotAtLocal('mirror_pitch_pivot', turretYawOffset, [0, L.trunnionLocalY, 0], {
    role: 'mirror_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-25, 25] }
  }));
  const mirrorPitchOffset = makeOffsetGroup(mirrorPitchPivot, 'mirror_pitch_offset', { rot: [0, 0, 0] });

  const hw = L.mirrorW * 0.5;
  const hh = L.mirrorH * 0.5;
  const cham = 0.095 * S;
  const framePts = [
    [-hw + cham, hh],
    [hw - cham, hh],
    [hw, hh - cham],
    [hw, -hh + cham],
    [hw - cham, -hh],
    [-hw + cham, -hh],
    [-hw, -hh + cham],
    [-hw, hh - cham]
  ];
  const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(framePts, L.mirrorD, 0.012 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const mirrorFrame = markNamedPart(makeMesh('mirror_outer_frame', frameGeo, matBronze));
  mirrorPitchOffset.add(mirrorFrame);
  frameGeo.dispose();

  const recessW = L.mirrorW * 0.82;
  const recessH = L.mirrorH * 0.82;
  const recessD = 0.044 * S;
  const mirrorRecessGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    recessW, recessH, recessD, 0.036 * S, 0.026 * S, 0.008 * S, { face: '+z' }
  ));
  const mirrorRecess = markNamedPart(makeMesh('mirror_front_bezel', mirrorRecessGeo, matBrass));
  mirrorRecess.position.set(0, 0, L.mirrorD * 0.5 - recessD * 0.28);
  mirrorPitchOffset.add(mirrorRecess);
  mirrorRecessGeo.dispose();

  const glassGeo = makeRoundedBox(recessW - 0.078 * S, recessH - 0.078 * S, 0.018 * S, 0.005 * S, 1, 2.6);
  const mirrorGlass = markNamedPart(makeMesh('mirror_glass_plate', glassGeo, matMirror));
  mirrorGlass.position.set(0, 0, L.mirrorD * 0.5 - 0.004 * S);
  mirrorPitchOffset.add(mirrorGlass);
  glassGeo.dispose();

  const matReticleDecal = makeCanvasDecal('mat_mirror_reticle_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.strokeStyle = 'rgba(235, 198, 108, 0.85)';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = 'rgba(235, 198, 108, 0.55)';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.30, cy + Math.sin(a) * h * 0.30);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.45, cy + Math.sin(a) * h * 0.45);
      ctx2d.stroke();
    }
  }, { width: 256, height: 256, clipCircle: true, transparent: true, roughness: 0.22, metalness: 0.52 });

  mountSurfaceDecal('mirror_focus_reticle', mirrorGlass, matReticleDecal, [recessW * 0.72, recessW * 0.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: mirrorPitchOffset
  });

  // Trunnion pins bridging mirror frame to yoke hubs
  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    makeStrutBetween(
      `mirror_trunnion_pin_${side}`,
      [sgn * (hw - 0.015 * S), 0, 0],
      [sgn * (L.yokeHalfW + 0.010 * S), 0, 0],
      0.022 * S,
      matBrass,
      { embed: 0.018 * S, radialSeg: 10, parent: mirrorPitchOffset }
    );
  }

  // 4 Corner brass clasps on front of mirror frame
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.026 * S, 0.009 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const clasp = makeMesh(`mirror_clasp_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, claspGeo, matBrass);
      clasp.position.set(sx * (hw - 0.072 * S), sy * (hh - 0.072 * S), L.mirrorD * 0.5 + 0.014 * S);
      clasp.rotation.z = Math.PI / 4;
      mirrorPitchOffset.add(clasp);
    }
  }
  claspGeo.dispose();

  // Rear backing relief plate & sunburst decal for back_34 polish
  const backMedallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.024 * S],
    [L.mirrorW * 0.30, -0.024 * S],
    [L.mirrorW * 0.34, 0],
    [0, 0]
  ], 8, null, 35));
  const backMedallion = markNamedPart(makeMesh('mirror_back_medallion', backMedallionGeo, matBrass));
  backMedallion.rotation.x = Math.PI / 2;
  backMedallion.position.set(0, 0, -L.mirrorD * 0.5 - 0.006 * S);
  mirrorPitchOffset.add(backMedallion);
  backMedallionGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    makeStrutBetween(
      `mirror_back_rib_${i}`,
      [Math.cos(a) * L.mirrorW * 0.24, Math.sin(a) * L.mirrorH * 0.24, -L.mirrorD * 0.5 - 0.010 * S],
      [Math.cos(a) * L.mirrorW * 0.44, Math.sin(a) * L.mirrorH * 0.44, -L.mirrorD * 0.5 - 0.004 * S],
      0.014 * S,
      matBrass,
      { embed: 0.012 * S, radialSeg: 8, parent: mirrorPitchOffset }
    );
  }

  mountSurfaceDecal('mirror_back_sun_seal', backMedallion, matSunSealDecal, [L.mirrorW * 0.52, L.mirrorW * 0.52], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: mirrorPitchOffset
  });

  // Crown crescent cradle & focus crystal (core_pivot)
  const cradlePts = [
    [-0.105 * S, hh + 0.068 * S, 0],
    [-0.062 * S, hh + 0.012 * S, 0],
    [0, hh - 0.008 * S, 0],
    [0.062 * S, hh + 0.012 * S, 0],
    [0.105 * S, hh + 0.068 * S, 0]
  ];
  const cradleGeo = makeTaperedTube(cradlePts, [0.014 * S, 0.020 * S, 0.024 * S, 0.020 * S, 0.014 * S], 12, 8, {
    profile: 'round'
  });
  const cradleMesh = markNamedPart(makeMesh('mirror_crown_cradle', cradleGeo, matBrass));
  mirrorPitchOffset.add(cradleMesh);
  cradleGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', mirrorPitchOffset, [0, hh + 0.075 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.015 * S, bobHz: 0.85 }
  }));

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0)));
  const focusCrystal = markNamedPart(makeMesh('focus_crystal_core', crystalGeo, matRuneCore, false));
  focusCrystal.scale.set(0.88, 1.32, 0.88);
  corePivot.add(focusCrystal);
  crystalGeo.dispose();

  const crystalRingGeo = new THREE.TorusGeometry(0.052 * S, 0.008 * S, 8, 16);
  const crystalRing = makeMesh('focus_crystal_ring', crystalRingGeo, matBrass);
  crystalRing.rotation.x = Math.PI / 2;
  corePivot.add(crystalRing);
  crystalRingGeo.dispose();

  // ---- 5. Standard Sockets & Analytical Colliders ----
  addSocket('turret_muzzle', mirrorPitchOffset, [0, 0, L.mirrorD * 0.5 + 0.018 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle']
  });
  addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('top_stack', mirrorPitchOffset, [0, hh + 0.16 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthLower, plinthUpper, columnShaft], {
    name: 'col_pedestal_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([mirrorFrame, mirrorRecess], {
    name: 'col_mirror_assembly',
    type: 'box',
    parentNode: mirrorPitchOffset,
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