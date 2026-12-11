// Asset: pirate_compass | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Hinged brass pirate pocket compass with windrose dial, spinning needle, skull medallion lid, and optional chain lanyard.

export const meta = {
  id: 'pirate_compass',
  name: 'Pirate Compass',
  pack: 'dungeon_pack',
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
  affordances: ['placeable_floor', 'openable_container', 'collectible_relic', 'customizable_colorway'],
  sceneTags: ['pirate', 'compass', 'nautical', 'treasure', 'brass', 'relic', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the open compass dial for arcane glow VFX or tiny relic markers',
    top_stack: 'Top crown of the hinged lid for stacking small tokens or status effects'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_brass',
      options: ['weathered_brass', 'cursed_obsidian', 'captain_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.56,
      step: 0.04
    },
    hasChainLanyard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.68,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Captain Brass Compass',
      values: { colorway: 'weathered_brass', accentColor: '', caseDiameter: 0.42, hasChainLanyard: true, openAmount: 0.68, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Pocket Compass',
      values: { colorway: 'weathered_brass', accentColor: '', caseDiameter: 0.32, hasChainLanyard: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Admiral Chronometer',
      values: { colorway: 'captain_gold', accentColor: '', caseDiameter: 0.56, hasChainLanyard: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cursed Ghost Compass',
      values: { colorway: 'cursed_obsidian', accentColor: '#00E5FF', caseDiameter: 0.44, hasChainLanyard: true, openAmount: 0.75, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Navigator Dial',
      values: { colorway: 'captain_gold', accentColor: '#FF9E2C', caseDiameter: 0.48, hasChainLanyard: false, openAmount: 0.50, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'stylized_treasure_chest',
    'pirate_spyglass',
    'rolled_treasure_map',
    'gold_doubloon_pouch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_brass', 'cursed_obsidian', 'captain_gold'], 'weathered_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseDiameter = clamp(options.caseDiameter, 0.32, 0.56, 0.42);
  const hasChainLanyard = options.hasChainLanyard !== undefined ? Boolean(options.hasChainLanyard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.68);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseDiameter, hasChainLanyard, openAmount, nightMode, scale: scaleVal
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
    weathered_brass: { brass: '#C89B45', bronze: '#8F6432', dark: '#39404A', leather: '#5E3B22', velvet: '#7A2430', glow: '#FF3B6B', bone: '#EDE3CE' },
    cursed_obsidian: { brass: '#5D6B7A', bronze: '#3B4654', dark: '#242A32', leather: '#3A2E2B', velvet: '#273A4A', glow: '#00E5FF', bone: '#C9D6DE' },
    captain_gold:    { brass: '#E2B44A', bronze: '#A8742C', dark: '#3E362E', leather: '#6E4224', velvet: '#1F4B7A', glow: '#FF9E2C', bone: '#FFF6E5' }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rCase = caseDiameter * 0.5 * S;
  const footPadH = 0.012 * S;
  const baseH = 0.088 * S;
  const rDial = rCase * 0.78;
  const dialFloorY = footPadH + baseH * 0.46;
  const rimTopY = footPadH + baseH;
  const lidThick = 0.026 * S;
  const lidDomeH = 0.044 * S;
  const hingeOffsetZ = rCase * 0.98;
  const hingeY = rimTopY + 0.004 * S;
  const hingeZ = -hingeOffsetZ;
  const L = strictLayout({
    S, rCase, footPadH, baseH, rDial, dialFloorY, rimTopY,
    lidThick, lidDomeH, hingeOffsetZ, hingeY, hingeZ,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matBrass = makeMat('mat_compass_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
  });
  const matBronze = makeMat('mat_compass_bronze', 'secondary_trim', {
    color: pal.bronze, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.85, weathering: 'subtle'
  });
  const matDark = makeMat('mat_compass_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82
  });
  const matLeather = makeMat('mat_compass_leather', 'wood_natural', {
    color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather'
  });
  const matVelvet = makeMat('mat_compass_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBone = makeMat('mat_compass_bone', 'stone_mineral', {
    color: pal.bone, roughness: 0.54, metalness: 0.04, microKind: 'horn_bone'
  });
  const matGlass = makeMat('mat_compass_glass', 'glass_clear', {
    color: '#D8F3FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.32, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_compass_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_compass_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.48;
    const grad = ctx2d.createRadialGradient(cx, cy, rad * 0.12, cx, cy, rad);
    grad.addColorStop(0, '#F6E8C8');
    grad.addColorStop(0.75, '#DEC393');
    grad.addColorStop(1, '#B68E52');
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#4B321A';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.94, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      const isMajor = i % 3 === 0;
      const r0 = rad * (isMajor ? 0.78 : 0.85);
      const r1 = rad * 0.93;
      ctx2d.strokeStyle = isMajor ? '#3A2310' : '#6A4A28';
      ctx2d.lineWidth = isMajor ? 4 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx2d.stroke();
    }

    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 - Math.PI * 0.5;
      const isCard = i % 2 === 0;
      const tipR = rad * (isCard ? 0.66 : 0.46);
      const sideR = rad * 0.14;
      const aL = a - Math.PI / 8;
      const aR = a + Math.PI / 8;

      ctx2d.fillStyle = isCard ? '#2B1B0E' : '#7A542A';
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(a) * tipR, cy + Math.sin(a) * tipR);
      ctx2d.lineTo(cx + Math.cos(aR) * sideR, cy + Math.sin(aR) * sideR);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.fillStyle = isCard ? '#C89B45' : '#A97F42';
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(a) * tipR, cy + Math.sin(a) * tipR);
      ctx2d.lineTo(cx + Math.cos(aL) * sideR, cy + Math.sin(aL) * sideR);
      ctx2d.closePath();
      ctx2d.fill();
    }

    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const labels = [
      ['N', 0, 1, '#9E1E2A'],
      ['S', 0, -1, '#2D1D10'],
      ['E', -1, 0, '#2D1D10'],
      ['W', 1, 0, '#2D1D10']
    ];
    for (const [txt, dx, dy, col] of labels) {
      ctx2d.fillStyle = col;
      ctx2d.fillText(txt, cx + dx * rad * 0.70, cy + dy * rad * 0.70, 52);
    }
  }, {
    width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.12
  });

  const matInnerLidDecal = makeCanvasDecal('mat_compass_inner_lid_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#3B2818';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.90, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#B8893C';
    ctx2d.lineWidth = 2;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.35, cy + Math.sin(a) * rad * 0.35);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.84, cy + Math.sin(a) * rad * 0.84);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.24, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#3B2818';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('XVII', cx, cy, 72);
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.28
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_compass_brass) matByName.mat_compass_brass.color.set(p.brass);
    if (matByName.mat_compass_bronze) matByName.mat_compass_bronze.color.set(p.bronze);
    if (matByName.mat_compass_dark) matByName.mat_compass_dark.color.set(p.dark);
    if (matByName.mat_compass_leather) matByName.mat_compass_leather.color.set(p.leather);
    if (matByName.mat_compass_velvet) matByName.mat_compass_velvet.color.set(p.velvet);
    if (matByName.mat_compass_bone) matByName.mat_compass_bone.color.set(p.bone);
    if (matByName.mat_compass_glow) {
      matByName.mat_compass_glow.color.set(gHex);
      setDayEmissive(matByName.mat_compass_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_compass_glow, gHex, 1.45);
    }
  });

  // --- Primary Lower Case & Leather Base Pad ---
  const padGeo = makeLatheProfile([
    [0, 0], [L.rCase * 0.78, 0], [L.rCase * 0.84, L.footPadH * 0.65],
    [L.rCase * 0.82, L.footPadH + 0.006 * S], [0, L.footPadH + 0.006 * S]
  ], 18);
  animGroup.add(markNamedPart(makeMesh('compass_leather_pad', padGeo, matLeather)));
  padGeo.dispose();

  const caseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.footPadH],
    [L.rCase * 0.86, L.footPadH],
    [L.rCase * 0.98, L.footPadH + L.baseH * 0.22],
    [L.rCase * 1.02, L.footPadH + L.baseH * 0.50],
    [L.rCase * 0.96, L.footPadH + L.baseH * 0.62],
    [L.rCase * 1.01, L.footPadH + L.baseH * 0.82],
    [L.rCase * 0.95, L.rimTopY],
    [L.rDial * 1.04, L.rimTopY],
    [L.rDial * 1.01, L.dialFloorY + 0.004 * S],
    [0, L.dialFloorY + 0.004 * S]
  ], 22));
  animGroup.add(markNamedPart(makeMesh('compass_lower_case', caseGeo, matBrass)));
  caseGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rDial * 0.99, L.rimTopY - 0.006 * S],
    [L.rCase * 0.95, L.rimTopY - 0.004 * S],
    [L.rCase * 0.96, L.rimTopY + 0.008 * S],
    [L.rDial * 1.02, L.rimTopY + 0.010 * S],
    [L.rDial * 0.98, L.rimTopY - 0.002 * S]
  ], 22));
  animGroup.add(markNamedPart(makeMesh('compass_bezel_ring', bezelGeo, matBronze)));
  bezelGeo.dispose();

  const gasketGeo = makeLatheProfile([
    [L.rDial * 0.95, L.dialFloorY + 0.005 * S],
    [L.rDial * 1.01, L.dialFloorY + 0.005 * S],
    [L.rDial * 1.01, L.dialFloorY + 0.016 * S],
    [L.rDial * 0.95, L.dialFloorY + 0.016 * S]
  ], 18);
  animGroup.add(makeMesh('compass_inner_gasket', gasketGeo, matVelvet));
  gasketGeo.dispose();

  const dialPlateGeo = makeLatheProfile([
    [0, L.dialFloorY],
    [L.rDial * 0.96, L.dialFloorY],
    [L.rDial * 0.96, L.dialFloorY + 0.006 * S],
    [0, L.dialFloorY + 0.006 * S]
  ], 20);
  const dialPlate = markNamedPart(makeMesh('compass_dial_plate', dialPlateGeo, matDark));
  animGroup.add(dialPlate);
  dialPlateGeo.dispose();

  mountSurfaceDecal('compass_windrose_decal', dialPlate, matDialDecal, [L.rDial * 1.74, L.rDial * 1.74], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  // Cardinal pips around inner rim
  const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0)));
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI * 0.5;
    const isNorth = i === 0;
    const pip = makeMesh(`compass_cardinal_pip_${i + 1}`, pipGeo, isNorth ? matGlow : matBrass, false);
    pip.position.set(Math.sin(a) * L.rDial * 1.08, L.rimTopY + 0.009 * S, Math.cos(a) * L.rDial * 1.08);
    pip.scale.set(1.0, 0.55, 1.0);
    animGroup.add(pip);
  }
  pipGeo.dispose();

  // Outer case nautical grip ribs & rivets (avoiding front clasp, rear hinge, and +X crown)
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.baseH * 0.62, 0.028 * S, 0.005 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  const ribAnglesDeg = [35, 130, 155, 205, 235, 270, 305, 325];
  for (const [idx, deg] of ribAnglesDeg.entries()) {
    const rad = (deg * Math.PI) / 180;
    const sx = Math.sin(rad);
    const sz = Math.cos(rad);
    const rib = makeMesh(`compass_side_rib_${idx + 1}`, ribGeo, matBronze);
    rib.position.set(sx * (L.rCase * 0.99), L.footPadH + L.baseH * 0.52, sz * (L.rCase * 0.99));
    rib.rotation.y = rad;
    animGroup.add(rib);

    const rv = makeMesh(`compass_side_rivet_${idx + 1}`, rivetGeo, matBrass);
    rv.position.set(sx * (L.rCase * 1.03), L.footPadH + L.baseH * 0.52, sz * (L.rCase * 1.03));
    animGroup.add(rv);
  }
  ribGeo.dispose();
  rivetGeo.dispose();

  // Front thumb-clasp + glowing jewel button (+Z)
  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032 * S, 0.022 * S], [0.032 * S, 0.022 * S], [0.026 * S, -0.026 * S], [0, -0.036 * S], [-0.026 * S, -0.026 * S]],
    0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const claspMesh = markNamedPart(makeMesh('compass_front_clasp', claspGeo, matBronze));
  claspMesh.position.set(0, L.footPadH + L.baseH * 0.58, L.rCase * 0.99);
  animGroup.add(claspMesh);
  claspGeo.dispose();

  const claspGem = makeMesh('compass_clasp_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0))), matGlow, false);
  claspGem.position.set(0, L.footPadH + L.baseH * 0.58, L.rCase + 0.022 * S);
  claspGem.scale.set(1.1, 0.9, 0.65);
  animGroup.add(claspGem);

  // Rear hinge base knuckles & pin (-Z)
  const knuckleGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.028 * S, 10);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  for (const [kTag, kx] of [['l', 0.034 * S], ['r', -0.034 * S]]) {
    const kn = makeMesh(`compass_hinge_knuckle_${kTag}`, knuckleGeo, matBronze);
    kn.position.set(kx, L.hingeY, L.hingeZ);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.108 * S, 8);
  pinGeo.rotateZ(Math.PI * 0.5);
  const hingePin = makeMesh('compass_hinge_pin', pinGeo, matDark);
  hingePin.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(hingePin);
  pinGeo.dispose();

  // Asymmetric +X crown stem & pendant bail ring
  const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.028 * S, 0.016 * S], [0.016 * S, 0.030 * S],
    [0.024 * S, 0.044 * S], [0, 0.048 * S]
  ], 12));
  crownGeo.rotateZ(-Math.PI * 0.5);
  const crownStem = markNamedPart(makeMesh('compass_crown_stem', crownGeo, matBrass));
  crownStem.position.set(L.rCase * 0.94, L.footPadH + L.baseH * 0.52, 0);
  animGroup.add(crownStem);
  crownGeo.dispose();

  const bailRingGeo = new THREE.TorusGeometry(0.034 * S, 0.0075 * S, 8, 16);
  bailRingGeo.rotateX(Math.PI * 0.5);
  const bailRing = markNamedPart(makeMesh('compass_bail_ring', bailRingGeo, matBronze));
  bailRing.position.set(L.rCase + 0.052 * S, L.footPadH + L.baseH * 0.52, 0);
  animGroup.add(bailRing);
  bailRingGeo.dispose();

  // --- Spinning Compass Needle (Zeroed Pivot + Heading Offset) ---
  const needlePivot = markNamedPart(mountPivotAtLocal('needle_pivot', animGroup, [0, L.dialFloorY + 0.017 * S, 0], {
    role: 'compass_needle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 2.5, spinAxis: 'y' }
  }));
  const needleOffset = makeOffsetGroup(needlePivot, 'needle_heading_offset', { rot: [0, 0.38, 0] });

  const northLen = L.rDial * 0.80;
  const northGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.018 * S, 0.018 * S], [0, northLen], [-0.018 * S, 0.018 * S]],
    0.008 * S, 0.0025 * S, { axis: 'y', bevelSegments: 1 }
  ));
  needleOffset.add(markNamedPart(makeMesh('compass_needle_north', northGeo, matGlow, false)));
  northGeo.dispose();

  const southGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.016 * S, -0.016 * S], [0.010 * S, -northLen * 0.86], [0, -northLen * 0.72], [-0.010 * S, -northLen * 0.86], [-0.016 * S, -0.016 * S]],
    0.007 * S, 0.002 * S, { axis: 'y', bevelSegments: 1 }
  ));
  needleOffset.add(markNamedPart(makeMesh('compass_needle_south', southGeo, matDark)));
  southGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.008 * S], [0.016 * S, -0.006 * S], [0.018 * S, 0.006 * S],
    [0.010 * S, 0.015 * S], [0, 0.017 * S]
  ], 12));
  needleOffset.add(makeMesh('compass_needle_cap', capGeo, matBrass));
  capGeo.dispose();

  // Domed crystal glass cover over dial (clear of needle cap)
  const glassY0 = L.rimTopY + 0.002 * S;
  const glassGeo = makeLatheProfile([
    [L.rDial * 0.99, glassY0],
    [L.rDial * 0.82, glassY0 + 0.012 * S],
    [L.rDial * 0.48, glassY0 + 0.019 * S],
    [0, glassY0 + 0.022 * S]
  ], 20);
  animGroup.add(markNamedPart(makeMesh('compass_glass_lens', glassGeo, matGlass, false)));
  glassGeo.dispose();

  // --- Hinged Domed Lid Assembly (Zeroed Pivot + Open Offset) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.82, 0, 0] });

  const centerKnuckleGeo = new THREE.CylinderGeometry(0.0145 * S, 0.0145 * S, 0.036 * S, 10);
  centerKnuckleGeo.rotateZ(Math.PI * 0.5);
  lidOffset.add(makeMesh('compass_lid_hinge_center', centerKnuckleGeo, matBrass));
  centerKnuckleGeo.dispose();

  const lidShellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rDial * 0.96, 0.002 * S],
    [L.rCase * 0.98, 0.002 * S],
    [L.rCase * 1.01, L.lidThick * 0.55],
    [L.rCase * 0.92, L.lidThick],
    [L.rCase * 0.62, L.lidThick + L.lidDomeH * 0.72],
    [0, L.lidThick + L.lidDomeH],
    [0, L.lidThick + L.lidDomeH * 0.42],
    [L.rDial * 0.82, L.lidThick * 0.82],
    [L.rDial * 0.96, 0.002 * S]
  ], 22));
  const lidShell = markNamedPart(makeMesh('compass_lid_shell', lidShellGeo, matBrass));
  lidShell.position.set(0, 0, L.hingeOffsetZ);
  lidOffset.add(lidShell);
  lidShellGeo.dispose();

  const lidRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rCase * 0.93, 0.001 * S],
    [L.rCase * 1.03, 0.004 * S],
    [L.rCase * 1.03, L.lidThick * 0.68],
    [L.rCase * 0.93, L.lidThick * 0.74]
  ], 22));
  const lidRim = makeMesh('compass_lid_rim', lidRimGeo, matBronze);
  lidRim.position.set(0, 0, L.hingeOffsetZ);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  const innerPlateGeo = makeLatheProfile([
    [0, L.lidThick * 0.80],
    [L.rDial * 0.78, L.lidThick * 0.80],
    [L.rDial * 0.78, L.lidThick * 0.95],
    [0, L.lidThick * 0.95]
  ], 18);
  const innerPlate = makeMesh('compass_lid_inner_plate', innerPlateGeo, matBronze);
  innerPlate.position.set(0, 0, L.hingeOffsetZ);
  lidOffset.add(innerPlate);
  innerPlateGeo.dispose();

  mountSurfaceDecal('compass_lid_inner_decal', innerPlate, matInnerLidDecal, [L.rDial * 1.38, L.rDial * 1.38], {
    face: '-y',
    shape: 'circle',
    surfaceOffset: 0.0025 * S,
    parent: lidOffset
  });

  // Top-of-lid pirate skull & crossbones medallion
  const medY = L.lidThick + L.lidDomeH - 0.006 * S;
  const medBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rCase * 0.44, 0], [L.rCase * 0.46, 0.010 * S],
    [L.rCase * 0.40, 0.016 * S], [0, 0.016 * S]
  ], 16));
  const medBase = markNamedPart(makeMesh('compass_lid_medallion', medBaseGeo, matBronze));
  medBase.position.set(0, medY, L.hingeOffsetZ);
  lidOffset.add(medBase);
  medBaseGeo.dispose();

  for (const sgn of [-1, 1]) {
    const bonePts = [
      [-L.rCase * 0.34, medY + 0.015 * S, L.hingeOffsetZ - sgn * L.rCase * 0.24],
      [0, medY + 0.019 * S, L.hingeOffsetZ],
      [L.rCase * 0.34, medY + 0.015 * S, L.hingeOffsetZ + sgn * L.rCase * 0.24]
    ];
    const boneGeo = makeTaperedTube(bonePts, [0.011 * S, 0.008 * S, 0.011 * S], 8, 6);
    lidOffset.add(makeMesh(`compass_medallion_bone_${sgn > 0 ? 'a' : 'b'}`, boneGeo, matBone));
    boneGeo.dispose();
  }

  const skullGeo = makeSmoothBlob(L.rCase * 0.19, {
    wSeg: 12, hSeg: 10, amp: 0.05, freq: 2.6, scaleX: 0.94, scaleY: 0.62, scaleZ: 1.08, seed: 11
  });
  const skull = markNamedPart(makeMesh('compass_medallion_skull', skullGeo, matBone));
  skull.position.set(0, medY + 0.026 * S, L.hingeOffsetZ - 0.008 * S);
  lidOffset.add(skull);
  skullGeo.dispose();

  const eyeSocketGeo = new THREE.SphereGeometry(L.rCase * 0.042, 8, 6);
  for (const [eTag, ex] of [['l', L.rCase * 0.066], ['r', -L.rCase * 0.066]]) {
    const eye = makeMesh(`compass_skull_eye_${eTag}`, eyeSocketGeo, matDark);
    eye.position.set(ex, medY + 0.036 * S, L.hingeOffsetZ + L.rCase * 0.045);
    eye.scale.set(1.0, 0.55, 1.0);
    lidOffset.add(eye);
  }
  eyeSocketGeo.dispose();

  const lidLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.022 * S, 0.018 * S, 0.004 * S, 1, 2.6));
  const lidLatch = makeMesh('compass_lid_latch', lidLatchGeo, matBronze);
  lidLatch.position.set(0, 0.004 * S, L.hingeOffsetZ * 2 + 0.004 * S);
  lidOffset.add(lidLatch);
  lidLatchGeo.dispose();

  // --- Optional Structure Knob: Braided Chain Lanyard & Pirate Anchor Charm ---
  if (hasChainLanyard) {
    const chainPts = [
      [L.rCase + 0.072 * S, L.footPadH + L.baseH * 0.52, 0],
      [L.rCase + 0.105 * S, 0.024 * S, 0.045 * S],
      [L.rCase + 0.095 * S, 0.014 * S, 0.135 * S],
      [L.rCase + 0.025 * S, 0.014 * S, 0.215 * S],
      [L.rCase - 0.065 * S, 0.014 * S, 0.255 * S]
    ];
    const cordGeo = makeTaperedTube(chainPts, 0.0065 * S, 16, 6);
    animGroup.add(markNamedPart(makeMesh('compass_chain_cord', cordGeo, matBronze)));
    cordGeo.dispose();

    const linkGeo = new THREE.TorusGeometry(0.014 * S, 0.0045 * S, 6, 10);
    const curve = new THREE.CatmullRomCurve3(chainPts.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
    for (let i = 1; i <= 8; i++) {
      const t = i / 9;
      const pt = curve.getPoint(t);
      const tan = curve.getTangent(t);
      const lk = makeMesh(`compass_chain_link_${i}`, linkGeo, i % 2 === 0 ? matBrass : matBronze);
      lk.position.copy(pt);
      lk.lookAt(pt.clone().add(tan));
      if (i % 2 === 0) lk.rotateZ(Math.PI * 0.5);
      animGroup.add(lk);
    }
    linkGeo.dispose();

    // Miniature pirate anchor charm resting flat on the floor at chain end
    const anchorX = L.rCase - 0.095 * S;
    const anchorZ = 0.268 * S;
    const anchorY = 0.012 * S;
    const shankGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.014 * S, 0.088 * S, 0.004 * S, 1, 2.5));
    const shank = markNamedPart(makeMesh('compass_anchor_shank', shankGeo, matBrass));
    shank.position.set(anchorX, anchorY, anchorZ);
    shank.rotation.y = 0.65;
    animGroup.add(shank);
    shankGeo.dispose();

    const stockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.5));
    const stock = makeMesh('compass_anchor_stock', stockGeo, matBronze);
    stock.position.set(anchorX + 0.018 * S, anchorY, anchorZ - 0.018 * S);
    stock.rotation.y = 0.65;
    animGroup.add(stock);
    stockGeo.dispose();

    const flukePts = [
      [anchorX - 0.048 * S, anchorY, anchorZ + 0.008 * S],
      [anchorX - 0.026 * S, anchorY, anchorZ + 0.036 * S],
      [anchorX + 0.004 * S, anchorY, anchorZ + 0.048 * S]
    ];
    const flukeGeo = makeTaperedTube(flukePts, [0.005 * S, 0.009 * S, 0.005 * S], 10, 6);
    animGroup.add(makeMesh('compass_anchor_fluke', flukeGeo, matBrass));
    flukeGeo.dispose();

    const fobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.010 * S, 0.052 * S, 0.004 * S, 1, 2.6));
    const fob = makeMesh('compass_leather_fob', fobGeo, matLeather);
    fob.position.set(anchorX + 0.038 * S, anchorY - 0.002 * S, anchorZ - 0.032 * S);
    fob.rotation.y = 0.65;
    animGroup.add(fob);
    fobGeo.dispose();
  }

  // --- Strongly-Bound Sockets & Analytical Collider ---
  addSocket('interior_socket', animGroup, [0, L.rimTopY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + L.lidDomeH + 0.016 * S, L.hingeOffsetZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_compass_body',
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