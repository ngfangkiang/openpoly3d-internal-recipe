// Asset: wall_mounted_manacles | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: wall-back

export const meta = {
  id: 'wall_mounted_manacles',
  name: 'Wall-Mounted Manacles',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'hinged_mechanism', 'dungeon_restraint', 'customizable_colorway'],
  sceneTags: ['dungeon', 'manacles', 'shackles', 'chains', 'wall_prop', 'medieval', 'prison', 'trap'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Inside left iron manacle cuff for wrist anchor, prop, or arcane status VFX',
    slot_2: 'Inside right iron manacle cuff for wrist anchor, prop, or arcane status VFX',
    interior_socket: 'Center front ward escutcheon for hanging lantern, placard, or arcane seal'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'rusted_crypt', 'gilded_inquisitor']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chainLength: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.26,
      max: 0.62,
      step: 0.04
    },
    hasStoneBackplate: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    cuffOpenAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      label: 'Dungeon Forged Manacles',
      values: { colorway: 'forged_iron', accentColor: '', chainLength: 0.42, hasStoneBackplate: true, cuffOpenAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crypt Shackles',
      values: { colorway: 'rusted_crypt', accentColor: '', chainLength: 0.26, hasStoneBackplate: false, cuffOpenAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Inquisitor Restraints',
      values: { colorway: 'gilded_inquisitor', accentColor: '', chainLength: 0.62, hasStoneBackplate: true, cuffOpenAmount: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Ward Manacles',
      values: { colorway: 'forged_iron', accentColor: '#00E5FF', chainLength: 0.46, hasStoneBackplate: true, cuffOpenAmount: 0.45, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Iron Wall Chains',
      values: { colorway: 'gilded_inquisitor', accentColor: '#FF3B6B', chainLength: 0.34, hasStoneBackplate: false, cuffOpenAmount: 0.9, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'wall_mounted_torch',
    'dungeon_iron_key',
    'iron_cell_door',
    'hanging_prison_cage'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'rusted_crypt', 'gilded_inquisitor'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chainLength = clamp(options.chainLength, 0.26, 0.62, 0.42);
  const hasStoneBackplate = options.hasStoneBackplate !== undefined ? Boolean(options.hasStoneBackplate) : true;
  const cuffOpenAmount = clamp(options.cuffOpenAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chainLength, hasStoneBackplate, cuffOpenAmount, nightMode, scale: scaleVal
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
    forged_iron:       { iron: '#434B56', ironDark: '#2E343D', brass: '#C89B4B', stone: '#767E8A', leather: '#5E3D26', rune: '#FF9E2C' },
    rusted_crypt:      { iron: '#5B4A42', ironDark: '#3B2F2A', brass: '#9E7442', stone: '#686E74', leather: '#4B3224', rune: '#FF3B6B' },
    gilded_inquisitor: { iron: '#3A404B', ironDark: '#262B34', brass: '#DFB04E', stone: '#868C96', leather: '#6C2E35', rune: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const stoneW = 0.78 * S;
  const stoneH = 0.28 * S;
  const stoneD = hasStoneBackplate ? 0.068 * S : 0.0;
  const barW = 0.68 * S;
  const barH = 0.135 * S;
  const barD = 0.036 * S;
  const barZ = stoneD + barD * 0.5;
  const mountSpanX = 0.255 * S;
  const rWallRing = 0.044 * S;
  const rWallRingTube = 0.012 * S;
  const ringCenterZ = stoneD + barD + 0.034 * S;
  const ringBottomY = -rWallRing + rWallRingTube * 0.45;
  const chainDrop = chainLength * S;
  const linkCount = clampInt(Math.round(chainLength / 0.068), 4, 9, 6);
  const linkOuterH = 0.078 * S;
  const linkOuterW = 0.046 * S;
  const rLinkTube = 0.0105 * S;
  const linkPitch = chainDrop / linkCount;
  const rCuffInner = 0.064 * S;
  const cuffThick = 0.022 * S;
  const cuffBandD = 0.056 * S;
  const rCuffMid = rCuffInner + cuffThick * 0.5;
  const rCuffOuter = rCuffInner + cuffThick;
  const swivelLen = 0.048 * S;
  const cuffCenterLocalY = -(chainDrop + swivelLen + rCuffOuter);
  const rPin = 0.016 * S;
  const rBolt = 0.018 * S;
  const rGem = 0.024 * S;
  const shieldFrontZ = stoneD + barD + 0.026 * S;

  const L = strictLayout({
    S, stoneW, stoneH, stoneD, barW, barH, barD, barZ,
    mountSpanX, rWallRing, rWallRingTube, ringCenterZ, ringBottomY,
    chainDrop, linkCount, linkOuterH, linkOuterW, rLinkTube, linkPitch,
    rCuffInner, cuffThick, cuffBandD, rCuffMid, rCuffOuter,
    swivelLen, cuffCenterLocalY, rPin, rBolt, rGem, shieldFrontZ
  });

  const matStone = makeMat('mat_manacle_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matIron = makeMat('mat_manacle_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matIronDark = makeMat('mat_manacle_iron_dark', 'secondary_trim', {
    color: pal.ironDark,
    roughness: 0.44,
    metalness: 0.48,
    hdrMetalness: 0.78,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_manacle_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_manacle_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather'
  });
  const matRune = makeMat('mat_manacle_rune', 'emissive_core', {
    color: runeHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.40 : 0.18,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_manacle_stone) matByName.mat_manacle_stone.color.set(p.stone);
    if (matByName.mat_manacle_iron) matByName.mat_manacle_iron.color.set(p.iron);
    if (matByName.mat_manacle_iron_dark) matByName.mat_manacle_iron_dark.color.set(p.ironDark);
    if (matByName.mat_manacle_brass) matByName.mat_manacle_brass.color.set(p.brass);
    if (matByName.mat_manacle_leather) matByName.mat_manacle_leather.color.set(p.leather);
    if (matByName.mat_manacle_rune) {
      matByName.mat_manacle_rune.color.set(rColor);
      setDayEmissive(matByName.mat_manacle_rune, rColor, 0.18);
      setNightEmissive(matByName.mat_manacle_rune, rColor, 1.40);
    }
  });

  const mountGroup = makeGroup('wall_mount_assembly');
  animGroup.add(mountGroup);

  if (hasStoneBackplate) {
    const hw = L.stoneW * 0.5;
    const hh = L.stoneH * 0.5;
    const ch = 0.048 * S;
    const stonePts = [
      [-hw + ch, hh], [hw - ch, hh], [hw, hh - ch],
      [hw, -hh + ch], [hw - ch, -hh], [-hw + ch, -hh],
      [-hw, -hh + ch], [-hw, hh - ch]
    ];
    const stoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stonePts, L.stoneD, 0.012 * S, {
      axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
    }));
    const stoneMesh = markNamedPart(makeMesh('stone_backplate', stoneGeo, matStone));
    stoneMesh.position.set(0, 0, L.stoneD * 0.5);
    mountGroup.add(stoneMesh);
    stoneGeo.dispose();

    const trimStoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.stoneW - 0.09 * S, L.stoneH - 0.065 * S, 0.016 * S, 0.008 * S,
      { segments: 2, smoothness: 2.4 }
    ));
    const trimStone = makeMesh('stone_inner_relief', trimStoneGeo, matStone);
    trimStone.position.set(0, 0, L.stoneD + 0.002 * S);
    mountGroup.add(trimStone);
    trimStoneGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.stoneH + 0.018 * S, L.stoneD + 0.022 * S, 0.008 * S, 1, 2.5));
    for (const [idx, sx] of [-1, 1].entries()) {
      const clampStrap = makeMesh(`stone_iron_strap_${idx === 0 ? 'l' : 'r'}`, clampGeo, matIronDark);
      clampStrap.position.set(sx * (L.stoneW * 0.39), 0, L.stoneD * 0.5 + 0.004 * S);
      clampStrap.rotation.z = (rand() - 0.5) * 0.035;
      mountGroup.add(clampStrap);
    }
    clampGeo.dispose();
  }

  const bw = L.barW * 0.5;
  const bh = L.barH * 0.5;
  const barPts = [
    [-bw + 0.03 * S, bh], [bw - 0.03 * S, bh], [bw, bh * 0.45],
    [bw, -bh * 0.45], [bw - 0.03 * S, -bh], [-bw + 0.03 * S, -bh],
    [-bw, -bh * 0.45], [-bw, bh * 0.45]
  ];
  const barGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(barPts, L.barD, 0.008 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const barMesh = markNamedPart(makeMesh('iron_crossbar', barGeo, matIron));
  barMesh.position.set(0, 0, L.barZ);
  mountGroup.add(barMesh);
  barGeo.dispose();

  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barW * 0.86, L.barH * 0.68, 0.014 * S, 0.005 * S, 1, 2.5));
  const backPlate = makeMesh('rear_anchor_plate', backPlateGeo, matIronDark);
  backPlate.position.set(0, 0, 0.007 * S);
  mountGroup.add(backPlate);
  backPlateGeo.dispose();

  const shieldPts = [
    [-0.072 * S, 0.088 * S], [0.072 * S, 0.088 * S],
    [0.082 * S, 0.022 * S], [0.056 * S, -0.074 * S],
    [0, -0.106 * S], [-0.056 * S, -0.074 * S], [-0.082 * S, 0.022 * S]
  ];
  const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.030 * S, 0.007 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const shieldMesh = markNamedPart(makeMesh('center_ward_shield', shieldGeo, matIronDark));
  shieldMesh.position.set(0, -0.004 * S, L.stoneD + L.barD + 0.011 * S);
  mountGroup.add(shieldMesh);
  shieldGeo.dispose();

  const recessGeo = makeRecessedPanel(0.098 * S, 0.112 * S, 0.018 * S, 0.014 * S, 0.009 * S, 0.004 * S, { upAxis: '+z' });
  const recessMesh = makeMesh('ward_recess_frame', recessGeo, matBrass);
  recessMesh.position.set(0, 0.004 * S, L.shieldFrontZ - 0.004 * S);
  mountGroup.add(recessMesh);
  recessGeo.dispose();

  const matWardDecal = makeCanvasDecal('mat_manacle_ward_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242932';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C89B4B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#8F9AA8';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.48, w * 0.25, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.26, h * 0.26);
    ctx2d.lineTo(w * 0.74, h * 0.70);
    ctx2d.moveTo(w * 0.74, h * 0.26);
    ctx2d.lineTo(w * 0.26, h * 0.70);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('WARD IV', w * 0.5, h * 0.87, w - 44);
  }, { width: 256, height: 256, roughness: 0.38, metalness: 0.25 });

  mountSurfaceDecal('ward_shield_decal', recessMesh, matWardDecal, [0.068 * S, 0.080 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    insideRecess: true,
    recessDepth: 0.008 * S,
    parent: mountGroup
  });

  const centerGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
  const centerGem = markNamedPart(makeMesh('ward_rune_gem', centerGemGeo, matRune, false));
  centerGem.position.set(0, 0.006 * S, L.shieldFrontZ + 0.012 * S);
  centerGem.scale.set(0.85, 1.15, 0.65);
  mountGroup.add(centerGem);
  centerGemGeo.dispose();

  const boltGeo = makeLatheProfile([
    [0, 0], [L.rBolt * 1.18, 0], [L.rBolt * 1.18, 0.010 * S],
    [L.rBolt * 0.92, 0.016 * S], [L.rBolt * 0.78, 0.028 * S], [0, 0.032 * S]
  ], 6);
  boltGeo.rotateX(Math.PI * 0.5);
  const boltCoords = [
    [-L.barW * 0.44, L.barH * 0.26], [L.barW * 0.44, L.barH * 0.26],
    [-L.barW * 0.44, -L.barH * 0.26], [L.barW * 0.44, -L.barH * 0.26]
  ];
  for (const [bi, [bx, by]] of boltCoords.entries()) {
    const bolt = makeMesh(`wall_anchor_bolt_${bi + 1}`, boltGeo, matBrass);
    bolt.position.set(bx, by, L.stoneD + L.barD - 0.004 * S);
    bolt.rotation.z = (rand() - 0.5) * 0.35;
    mountGroup.add(bolt);
  }
  boltGeo.dispose();

  const tagRingGeo = new THREE.TorusGeometry(0.019 * S, 0.005 * S, 6, 12);
  const tagRing = makeMesh('jailer_tag_ring', tagRingGeo, matBrass);
  tagRing.position.set(-L.barW * 0.20, -L.barH * 0.52, L.barZ + 0.006 * S);
  tagRing.rotation.y = 0.28;
  mountGroup.add(tagRing);
  tagRingGeo.dispose();

  const tagPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.048 * S, 0.008 * S, 0.003 * S, 1, 2.5));
  const tagPlate = makeMesh('jailer_cell_tag', tagPlateGeo, matBrass);
  tagPlate.position.set(-L.barW * 0.20, -L.barH * 0.52 - 0.036 * S, L.barZ + 0.008 * S);
  tagPlate.rotation.z = 0.14;
  mountGroup.add(tagPlate);
  tagPlateGeo.dispose();

  const bossGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.052 * S, 0.012 * S],
    [0.040 * S, 0.022 * S], [0.034 * S, 0.036 * S], [0, 0.040 * S]
  ], lodSeg(12, 8));
  bossGeo.rotateX(Math.PI * 0.5);

  const wallRingGeo = new THREE.TorusGeometry(L.rWallRing, L.rWallRingTube, lodSeg(10, 6), lodSeg(18, 12));

  const linkPts = [];
  const halfStraight = (L.linkOuterH - L.linkOuterW) * 0.5;
  const rxLink = L.linkOuterW * 0.5 - L.rLinkTube;
  const linkSamples = 14;
  for (let i = 0; i < linkSamples; i++) {
    const a = (i / linkSamples) * Math.PI * 2;
    const sx = Math.cos(a) * rxLink;
    const sy = Math.sin(a) * rxLink + (Math.sin(a) >= 0 ? halfStraight : -halfStraight);
    linkPts.push([sx, sy, 0]);
  }
  const chainLinkGeo = makeTaperedTube(linkPts, L.rLinkTube, {
    closed: true,
    tubularSeg: lodSeg(20, 12),
    radialSeg: lodSeg(8, 6),
    profile: 'round'
  });

  const swivelGeo = makeLatheProfile([
    [0, 0], [0.017 * S, 0], [0.022 * S, 0.010 * S],
    [0.015 * S, 0.020 * S], [0.024 * S, 0.032 * S],
    [0.028 * S, L.swivelLen], [0, L.swivelLen]
  ], lodSeg(10, 8));

  const hingeBarrelGeo = makeLatheProfile([
    [0, -L.cuffBandD * 0.56], [L.rPin * 1.18, -L.cuffBandD * 0.56],
    [L.rPin * 1.24, -L.cuffBandD * 0.42], [L.rPin * 1.24, L.cuffBandD * 0.42],
    [L.rPin * 1.18, L.cuffBandD * 0.56], [0, L.cuffBandD * 0.56]
  ], lodSeg(10, 6));
  hingeBarrelGeo.rotateX(Math.PI * 0.5);

  const hingePinCapGeo = makeLatheProfile([
    [0, -L.cuffBandD * 0.66], [L.rPin * 0.72, -L.cuffBandD * 0.66],
    [L.rPin * 0.72, L.cuffBandD * 0.66], [0, L.cuffBandD * 0.66]
  ], lodSeg(8, 6));
  hingePinCapGeo.rotateX(Math.PI * 0.5);

  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  const smallGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));

  const buildArcPts = (rArc, aStart, aEnd, steps, offsetX = 0, offsetY = 0) => {
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const a = aStart + (aEnd - aStart) * (i / steps);
      pts.push([Math.cos(a) * rArc + offsetX, Math.sin(a) * rArc + offsetY, 0]);
    }
    return pts;
  };

  const upperArcGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    buildArcPts(L.rCuffMid, Math.PI, 0, 12),
    L.cuffThick * 0.52,
    { tubularSeg: lodSeg(18, 12), radialSeg: 8, profile: 'rect', aspect: L.cuffBandD / (L.cuffThick * 1.04), normalHint: [0, 0, 1], capEnds: true }
  ));

  const upperLinerGeo = makeTaperedTube(
    buildArcPts(L.rCuffInner + 0.003 * S, Math.PI * 0.94, Math.PI * 0.06, 10),
    0.006 * S,
    { tubularSeg: lodSeg(14, 10), radialSeg: 6, profile: 'rect', aspect: (L.cuffBandD * 0.72) / (0.012 * S), normalHint: [0, 0, 1], capEnds: true }
  );

  const lockBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, L.cuffBandD * 1.08, 0.009 * S, 1, 2.6));
  const claspLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.034 * S, L.cuffBandD * 0.64, 0.006 * S, 1, 2.5));

  const chainPivots = {};
  const openRad = cuffOpenAmount * 1.42;

  for (const [idx, side] of ['l', 'r'].entries()) {
    const sgn = side === 'l' ? -1 : 1;
    const anchorX = sgn * L.mountSpanX;

    const boss = makeMesh(`anchor_boss_${side}`, bossGeo, matIronDark);
    boss.position.set(anchorX, 0, L.stoneD + L.barD - 0.005 * S);
    mountGroup.add(boss);

    const wallRing = markNamedPart(makeMesh(`wall_ring_${side}`, wallRingGeo, matIron));
    wallRing.position.set(anchorX, 0, L.ringCenterZ);
    wallRing.rotation.x = 0.22;
    mountGroup.add(wallRing);

    const staple = makeStrutBetween(
      `anchor_staple_${side}`,
      [anchorX, 0, L.stoneD + L.barD - 0.008 * S],
      [anchorX, 0.012 * S, L.ringCenterZ + 0.008 * S],
      0.013 * S,
      matIronDark,
      { embed: 0.008 * S, radialSeg: 8, parent: mountGroup }
    );
    staple.castShadow = true;

    const chainPivot = markNamedPart(mountPivotAtLocal(
      `chain_${side}_pivot`,
      animGroup,
      [anchorX, L.ringBottomY, L.ringCenterZ],
      {
        role: 'chain_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-25, 35], z: [-25, 25] }
      }
    ));
    chainPivots[side] = chainPivot;

    for (let li = 0; li < L.linkCount; li++) {
      const linkMesh = makeMesh(`chain_${side}_link_${li + 1}`, chainLinkGeo, li % 2 === 0 ? matIron : matIronDark);
      const yPos = -(li + 0.5) * L.linkPitch;
      linkMesh.position.set(0, yPos, 0);
      linkMesh.rotation.y = (li % 2 === 0 ? 0 : Math.PI * 0.5) + (rand() - 0.5) * 0.08;
      linkMesh.rotation.z = (rand() - 0.5) * 0.05;
      chainPivot.add(linkMesh);
    }

    const swivelMesh = makeMesh(`cuff_swivel_${side}`, swivelGeo, matBrass);
    swivelMesh.position.set(0, -(L.chainDrop + L.swivelLen + 0.004 * S), 0);
    chainPivot.add(swivelMesh);

    const upperJaw = markNamedPart(makeMesh(`manacle_upper_${side}`, upperArcGeo, matIron));
    upperJaw.position.set(0, L.cuffCenterLocalY, 0);
    chainPivot.add(upperJaw);

    const upperLiner = makeMesh(`manacle_upper_liner_${side}`, upperLinerGeo, matLeather);
    upperLiner.position.set(0, L.cuffCenterLocalY, 0);
    chainPivot.add(upperLiner);

    for (const [ri, rAng] of [Math.PI * 0.24, Math.PI * 0.5, Math.PI * 0.76].entries()) {
      const rv = makeMesh(`manacle_rivet_${side}_${ri + 1}`, rivetGeo, matBrass);
      rv.position.set(
        Math.cos(rAng) * (L.rCuffOuter + 0.002 * S),
        L.cuffCenterLocalY + Math.sin(rAng) * (L.rCuffOuter + 0.002 * S),
        0
      );
      chainPivot.add(rv);
    }

    const hingeX = sgn * L.rCuffMid;
    const claspX = -sgn * L.rCuffMid;

    const hingeBarrel = makeMesh(`cuff_hinge_barrel_${side}`, hingeBarrelGeo, matIronDark);
    hingeBarrel.position.set(hingeX, L.cuffCenterLocalY, 0);
    chainPivot.add(hingeBarrel);

    const hingePin = makeMesh(`cuff_hinge_pin_${side}`, hingePinCapGeo, matBrass);
    hingePin.position.set(hingeX, L.cuffCenterLocalY, 0);
    chainPivot.add(hingePin);

    const lockBody = markNamedPart(makeMesh(`cuff_lock_housing_${side}`, lockBodyGeo, matIronDark));
    lockBody.position.set(claspX - sgn * 0.012 * S, L.cuffCenterLocalY + 0.006 * S, 0);
    chainPivot.add(lockBody);

    const lockGem = makeMesh(`cuff_lock_gem_${side}`, smallGemGeo, matRune, false);
    lockGem.position.set(claspX - sgn * 0.012 * S, L.cuffCenterLocalY + 0.006 * S, L.cuffBandD * 0.56);
    chainPivot.add(lockGem);

    const doorPivot = markNamedPart(mountPivotAtLocal(
      `door_${side}_pivot`,
      chainPivot,
      [hingeX, L.cuffCenterLocalY, 0],
      {
        role: 'cuff_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: side === 'l' ? { z: [-95, 0] } : { z: [0, 95] },
        defaultOpenRatio: cuffOpenAmount
      }
    ));

    const openAngleZ = side === 'l' ? -openRad : openRad;
    const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_open_offset`, { rot: [0, 0, openAngleZ] });

    const lowerArcPts = side === 'l'
      ? buildArcPts(L.rCuffMid, Math.PI, Math.PI * 2, 12, L.rCuffMid, 0)
      : buildArcPts(L.rCuffMid, 0, -Math.PI, 12, -L.rCuffMid, 0);
    const lowerArcGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      lowerArcPts,
      L.cuffThick * 0.52,
      { tubularSeg: lodSeg(18, 12), radialSeg: 8, profile: 'rect', aspect: L.cuffBandD / (L.cuffThick * 1.04), normalHint: [0, 0, 1], capEnds: true }
    ));
    const lowerJaw = markNamedPart(makeMesh(`manacle_lower_${side}`, lowerArcGeo, matIron));
    doorOffset.add(lowerJaw);
    lowerArcGeo.dispose();

    const lowerLinerPts = side === 'l'
      ? buildArcPts(L.rCuffInner + 0.003 * S, Math.PI * 1.06, Math.PI * 1.94, 10, L.rCuffMid, 0)
      : buildArcPts(L.rCuffInner + 0.003 * S, -Math.PI * 0.06, -Math.PI * 0.94, 10, -L.rCuffMid, 0);
    const lowerLinerGeo = makeTaperedTube(
      lowerLinerPts,
      0.006 * S,
      { tubularSeg: lodSeg(14, 10), radialSeg: 6, profile: 'rect', aspect: (L.cuffBandD * 0.72) / (0.012 * S), normalHint: [0, 0, 1], capEnds: true }
    );
    const lowerLiner = makeMesh(`manacle_lower_liner_${side}`, lowerLinerGeo, matLeather);
    doorOffset.add(lowerLiner);
    lowerLinerGeo.dispose();

    const claspLug = makeMesh(`cuff_clasp_lug_${side}`, claspLugGeo, matBrass);
    claspLug.position.set(-sgn * (L.rCuffMid * 2 + 0.010 * S), -0.004 * S, 0);
    doorOffset.add(claspLug);

    const botRivet = makeMesh(`manacle_lower_rivet_${side}`, rivetGeo, matBrass);
    botRivet.position.set(-sgn * L.rCuffMid, -(L.rCuffOuter + 0.002 * S), 0);
    doorOffset.add(botRivet);

    addSocket(`slot_${idx + 1}`, chainPivot, [0, L.cuffCenterLocalY, 0], [0, 0, 0], {
      accepts: ['pickup', 'prop_small', 'vfx_status']
    });
  }

  bossGeo.dispose();
  wallRingGeo.dispose();
  chainLinkGeo.dispose();
  swivelGeo.dispose();
  hingeBarrelGeo.dispose();
  hingePinCapGeo.dispose();
  rivetGeo.dispose();
  smallGemGeo.dispose();
  upperArcGeo.dispose();
  upperLinerGeo.dispose();
  lockBodyGeo.dispose();
  claspLugGeo.dispose();

  addSocket('interior_socket', animGroup, [0, 0, L.shieldFrontZ + 0.022 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(mountGroup, {
    name: 'col_wall_plate',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(chainPivots.l, {
    name: 'col_shackle_l',
    type: 'box',
    parentNode: chainPivots.l,
    layer: 'mechanism'
  });
  addAutoCollider(chainPivots.r, {
    name: 'col_shackle_r',
    type: 'box',
    parentNode: chainPivots.r,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}