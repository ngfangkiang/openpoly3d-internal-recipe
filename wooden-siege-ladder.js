// Asset: wooden_siege_ladder | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Stylized medieval wooden siege assault ladder with iron-shod spiked feet, rope-lashed rungs,
// articulated grappling hooks, optional top arrow-shield mantlet, and side-mounted oil lantern.

export const meta = {
  id: 'wooden_siege_ladder',
  name: 'Wooden Siege Ladder',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'climbable_siege', 'deployable_hooks', 'customizable_colorway'],
  sceneTags: ['dungeon', 'medieval', 'siege', 'ladder', 'wood', 'castle', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center between rails for banner finials, grappling ropes, or beacon props',
    slot_1: 'Mid-ladder front rung anchor for climber IK or hanging gear',
    wall_mount: 'Upper rear battlement contact anchor facing -Z for wall impact VFX or latch props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'oak_iron',
      options: ['oak_iron', 'nordic_ash', 'charred_siege']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ladderHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.4,
      max: 4.2,
      step: 0.2
    },
    hasSiegeShield: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hookDeploy: {
      type: 'number',
      group: 'state',
      default: 1.0,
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
      label: 'Oak & Iron Siege Ladder',
      values: { colorway: 'oak_iron', accentColor: '', ladderHeight: 3.2, hasSiegeShield: true, hookDeploy: 1.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Scaling Ladder',
      values: { colorway: 'nordic_ash', accentColor: '', ladderHeight: 2.4, hasSiegeShield: false, hookDeploy: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Rampart Assault Ladder',
      values: { colorway: 'charred_siege', accentColor: '', ladderHeight: 4.2, hasSiegeShield: true, hookDeploy: 1.0, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Raid Siege Ladder',
      values: { colorway: 'charred_siege', accentColor: '#FF9E2C', ladderHeight: 3.4, hasSiegeShield: true, hookDeploy: 1.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Unshielded Scout Ladder',
      values: { colorway: 'nordic_ash', accentColor: '#00E5FF', ladderHeight: 3.8, hasSiegeShield: false, hookDeploy: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_battering_ram',
    'medieval_wooden_barricade',
    'iron_wall_brazier',
    'wooden_dungeon_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['oak_iron', 'nordic_ash', 'charred_siege'], 'oak_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ladderHeight = clamp(options.ladderHeight, 2.4, 4.2, 3.2);
  const hasSiegeShield = options.hasSiegeShield !== undefined ? Boolean(options.hasSiegeShield) : true;
  const hookDeploy = clamp(options.hookDeploy, 0.0, 1.0, 1.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, ladderHeight, hasSiegeShield, hookDeploy, nightMode, scale: scaleVal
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
    oak_iron: {
      wood: '#946239', woodDark: '#684223', rope: '#C8A977',
      iron: '#3C434E', brass: '#D4A24C', crestBg: '#7A262E', flame: '#FF9E2C'
    },
    nordic_ash: {
      wood: '#A68966', woodDark: '#755D43', rope: '#D5C39C',
      iron: '#4C5663', brass: '#C9B176', crestBg: '#2A4E73', flame: '#FFC857'
    },
    charred_siege: {
      wood: '#5E4636', woodDark: '#3E2D22', rope: '#9E8562',
      iron: '#2E333B', brass: '#C48E3F', crestBg: '#3D222B', flame: '#FF7B29'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.oak_iron;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const totalH = ladderHeight * S;
  const leanRad = 11 * Math.PI / 180;
  const leanSpanZ = totalH * Math.tan(leanRad);
  const shoeH = 0.068 * S;
  const yBot = shoeH * 0.55;
  const yTop = totalH;
  const zBot = leanSpanZ * 0.44;
  const zTop = -leanSpanZ * 0.56;
  const baseHalfW = 0.34 * S;
  const topHalfW = 0.28 * S;
  const rRail = 0.044 * S;
  const rRung = 0.025 * S;
  const rRope = 0.013 * S;
  const rRivet = 0.011 * S;
  const rRing = 0.044 * S;
  const rungCount = clampInt(Math.round(ladderHeight / 0.39), 6, 10, 8);
  const railSpanLen = Math.hypot(yTop - yBot, zTop - zBot);
  const shieldT = 0.84;
  const shieldW = (topHalfW * 2 + 0.16 * S);
  const shieldH = 0.58 * S;
  const shieldD = 0.052 * S;
  const lanternT = 0.68;

  const L = strictLayout({
    S, totalH, leanRad, leanSpanZ, shoeH, yBot, yTop, zBot, zTop,
    baseHalfW, topHalfW, rRail, rRung, rRope, rRivet, rRing,
    rungCount, railSpanLen, shieldT, shieldW, shieldH, shieldD, lanternT
  });

  const evalRailPos = (side, t) => [
    side * (L.baseHalfW + (L.topHalfW - L.baseHalfW) * t),
    L.yBot + (L.yTop - L.yBot) * t,
    L.zBot + (L.zTop - L.zBot) * t
  ];

  const matWood = makeMat('mat_ladder_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_ladder_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matRope = makeMat('mat_ladder_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
  });
  const matIron = makeMat('mat_ladder_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_ladder_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matFlame = makeMat('mat_ladder_flame', 'emissive_core', {
    color: flameHex, roughness: 0.12, metalness: 0.04,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.24,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.oak_iron;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_ladder_wood) matByName.mat_ladder_wood.color.set(p.wood);
    if (matByName.mat_ladder_wood_dark) matByName.mat_ladder_wood_dark.color.set(p.woodDark);
    if (matByName.mat_ladder_rope) matByName.mat_ladder_rope.color.set(p.rope);
    if (matByName.mat_ladder_iron) matByName.mat_ladder_iron.color.set(p.iron);
    if (matByName.mat_ladder_brass) matByName.mat_ladder_brass.color.set(p.brass);
    if (matByName.mat_ladder_flame) {
      matByName.mat_ladder_flame.color.set(fHex);
      setDayEmissive(matByName.mat_ladder_flame, fHex, 0.24);
      setNightEmissive(matByName.mat_ladder_flame, fHex, 1.65);
    }
  });

  // 1. Primary Side Timber Rails + Iron-Shod Spiked Feet + Top Iron Caps
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rRail * 2.55, L.shoeH, L.rRail * 2.95, 0.012 * S, 1, 2.4));
  const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032 * S, 0.0], [0.032 * S, 0.0], [0.012 * S, 0.072 * S], [-0.012 * S, 0.072 * S]],
    0.024 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 }
  ));
  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rRail * 2.38, 0.072 * S, L.rRail * 2.48, 0.012 * S, 1, 2.5));
  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rRail * 2.34, 0.056 * S, L.rRail * 2.44, 0.009 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const footNodes = [];

  for (const side of [-1, 1]) {
    const tag = side > 0 ? 'l' : 'r';
    const railPts = [];
    const railRadii = [];
    for (let i = 0; i <= 5; i++) {
      const t = i / 5;
      const p = evalRailPos(side, t);
      const bow = Math.sin(t * Math.PI) * 0.008 * S * side;
      railPts.push([p[0] + bow, p[1], p[2]]);
      railRadii.push(L.rRail * (1.06 - 0.14 * t));
    }
    const railGeo = makeTaperedTube(railPts, railRadii, 12, 8, {
      profile: 'rect', aspect: 1.18, squareness: 0.62, normalHint: [0, 0, 1]
    });
    const railMesh = markNamedPart(makeMesh(`ladder_rail_${tag}`, railGeo, matWood));
    animGroup.add(railMesh);
    railGeo.dispose();

    const pBot = evalRailPos(side, 0);
    const shoe = markNamedPart(makeMesh(`ladder_foot_shoe_${tag}`, shoeGeo, matIron));
    shoe.position.set(pBot[0], L.shoeH * 0.5, pBot[2]);
    animGroup.add(shoe);
    footNodes.push(shoe);

    const spur = makeMesh(`ladder_foot_spur_${tag}`, spikeGeo, matIron);
    spur.position.set(pBot[0], L.shoeH * 0.24, pBot[2] + L.rRail * 1.38);
    spur.rotation.x = Math.PI * 0.68;
    animGroup.add(spur);

    const pTop = evalRailPos(side, 1);
    const topCap = makeMesh(`ladder_top_cap_${tag}`, topCapGeo, matIron);
    topCap.position.set(pTop[0], pTop[1] - 0.015 * S, pTop[2]);
    topCap.rotation.x = -L.leanRad;
    animGroup.add(topCap);

    for (const [bi, bt] of [[1, 0.14], [2, 0.50], [3, 0.88]]) {
      const bp = evalRailPos(side, bt);
      const band = makeMesh(`ladder_iron_band_${tag}_${bi}`, bandGeo, matIron);
      band.position.set(bp[0], bp[1], bp[2]);
      band.rotation.x = -L.leanRad;
      animGroup.add(band);

      const rv = makeMesh(`ladder_band_rivet_${tag}_${bi}`, rivetGeo, matBrass);
      rv.position.set(bp[0], bp[1], bp[2] + L.rRail * 1.24);
      animGroup.add(rv);
    }

    const pHandle = evalRailPos(side, 0.28);
    const handlePlate = makeMesh(`ladder_handle_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.075 * S, 0.052 * S, 0.006 * S, 1, 2.5)), matIron);
    handlePlate.position.set(pHandle[0] + side * (L.rRail * 1.12), pHandle[1], pHandle[2]);
    handlePlate.rotation.x = -L.leanRad;
    animGroup.add(handlePlate);

    const handleRing = makeMesh(`ladder_carry_ring_${tag}`, new THREE.TorusGeometry(L.rRing, 0.010 * S, 7, 12), matIron);
    handleRing.rotation.y = Math.PI * 0.5;
    handleRing.position.set(pHandle[0] + side * (L.rRail * 1.34), pHandle[1] - 0.028 * S, pHandle[2]);
    animGroup.add(handleRing);
  }
  shoeGeo.dispose();
  spikeGeo.dispose();
  topCapGeo.dispose();

  // 2. Timber Rungs + Hemp Rope Lashings
  const ropeGeo = new THREE.TorusGeometry(L.rRail * 1.16, L.rRope, 6, 12);
  for (let i = 0; i < L.rungCount; i++) {
    const t = 0.09 + (i / (L.rungCount - 1)) * 0.81;
    const pL = evalRailPos(1, t);
    const pR = evalRailPos(-1, t);
    const microTilt = (rand() - 0.5) * 0.012 * S;
    const midY = (pL[1] + pR[1]) * 0.5 + microTilt;
    const midZ = (pL[2] + pR[2]) * 0.5 + L.rRail * 0.22;

    const rungGeo = makeTaperedTube(
      [[pR[0] + 0.015 * S, pR[1] - microTilt, midZ], [0, midY, midZ + 0.004 * S], [pL[0] - 0.015 * S, pL[1] + microTilt, midZ]],
      [L.rRung * 0.94, L.rRung * 1.06, L.rRung * 0.94],
      6, 8,
      { profile: 'rect', aspect: 0.78, squareness: 0.45, normalHint: [0, 1, 0] }
    );
    const rung = markNamedPart(makeMesh(`ladder_rung_${i + 1}`, rungGeo, matWoodDark));
    animGroup.add(rung);
    rungGeo.dispose();

    for (const [side, pt] of [[-1, pR], [1, pL]]) {
      const rope = makeMesh(`ladder_lashing_${i + 1}_${side > 0 ? 'l' : 'r'}`, ropeGeo, matRope);
      rope.position.set(pt[0] - side * 0.006 * S, pt[1], pt[2] + 0.004 * S);
      rope.rotation.set(Math.PI * 0.42 - L.leanRad, side * 0.28, side * 0.36);
      animGroup.add(rope);
    }
  }
  ropeGeo.dispose();

  // 3. Rear Structural Timber X-Bracing (Back-3/4 Polish)
  const brBotL = evalRailPos(1, 0.16);
  const brBotR = evalRailPos(-1, 0.16);
  const brMidL = evalRailPos(1, 0.56);
  const brMidR = evalRailPos(-1, 0.56);
  const rearZOff = -L.rRail * 0.92;

  const braceA = markNamedPart(makeStrutBetween(
    'ladder_rear_brace_a',
    [brBotL[0], brBotL[1], brBotL[2] + rearZOff],
    [brMidR[0], brMidR[1], brMidR[2] + rearZOff],
    0.022 * S, matWoodDark, { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
  ));
  const braceB = makeStrutBetween(
    'ladder_rear_brace_b',
    [brBotR[0], brBotR[1], brBotR[2] + rearZOff - 0.022 * S],
    [brMidL[0], brMidL[1], brMidL[2] + rearZOff - 0.022 * S],
    0.022 * S, matWoodDark, { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
  );
  const pCross = evalRailPos(0, 0.36);
  const crossPlate = makeMesh('ladder_rear_brace_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, 0.026 * S, 0.008 * S, 1, 2.6)), matIron);
  crossPlate.position.set(0, pCross[1], pCross[2] + rearZOff - 0.016 * S);
  crossPlate.rotation.set(-L.leanRad, 0, Math.PI * 0.25);
  animGroup.add(crossPlate);
  const crossRivet = makeMesh('ladder_rear_brace_rivet', rivetGeo, matBrass);
  crossRivet.position.set(0, pCross[1], pCross[2] + rearZOff - 0.032 * S);
  animGroup.add(crossRivet);
  void braceA;
  void braceB;

  // 4. Articulated Top Iron Grappling Hooks (Zeroed Rest Pose)
  const hookPts = [
    [0.035 * S, -0.025 * S],
    [0.035 * S, 0.065 * S],
    [-0.08 * S, 0.145 * S],
    [-0.25 * S, 0.155 * S],
    [-0.36 * S, 0.065 * S],
    [-0.33 * S, -0.145 * S],
    [-0.27 * S, -0.065 * S],
    [-0.28 * S, 0.045 * S],
    [-0.20 * S, 0.095 * S],
    [-0.08 * S, 0.085 * S],
    [-0.028 * S, 0.018 * S],
    [-0.028 * S, -0.025 * S]
  ];
  const hookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hookPts, 0.036 * S, 0.007 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, L.rRail * 2.65, 8);
  boltGeo.rotateZ(Math.PI * 0.5);

  for (const side of [-1, 1]) {
    const tag = side > 0 ? 'l' : 'r';
    const pTop = evalRailPos(side, 1.0);
    const hookPivot = markNamedPart(mountPivotAtLocal(`hook_${tag}_pivot`, animGroup, [pTop[0], pTop[1] + 0.01 * S, pTop[2]], {
      role: 'grappling_hook',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-95, 15] },
      defaultOpenRatio: hookDeploy
    }));
    const hookOffset = makeOffsetGroup(hookPivot, `hook_${tag}_offset`, {
      rot: [-(1.0 - hookDeploy) * 1.42, 0, 0]
    });
    const hookMesh = markNamedPart(makeMesh(`grappling_hook_${tag}`, hookGeo, matIron));
    hookMesh.position.set(0, 0.015 * S, 0);
    hookOffset.add(hookMesh);

    const bolt = makeMesh(`hook_pivot_bolt_${tag}`, boltGeo, matBrass);
    hookPivot.add(bolt);
  }
  hookGeo.dispose();
  boltGeo.dispose();

  // 5. Optional Top Siege Arrow-Shield Mantlet + Heraldry Decal
  if (hasSiegeShield) {
    const pShield = evalRailPos(0, L.shieldT);
    const shieldGroup = makeGroup('siege_shield_group');
    shieldGroup.position.set(0, pShield[1], pShield[2] + L.rRail * 1.25);
    shieldGroup.rotation.x = -L.leanRad;
    animGroup.add(shieldGroup);

    const shieldGeo = makeRoundedBox(L.shieldW, L.shieldH, L.shieldD, 0.016 * S, {
      segments: 2, smoothness: 2.35, taper: 0.92, taperAnchor: 'bottom'
    });
    const shieldMesh = markNamedPart(makeMesh('siege_arrow_shield', shieldGeo, matWood));
    shieldMesh.position.set(0, 0, L.shieldD * 0.5);
    shieldGroup.add(shieldMesh);
    shieldGeo.dispose();

    const rimHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shieldW + 0.024 * S, 0.044 * S, L.shieldD + 0.016 * S, 0.009 * S, 1, 2.5));
    for (const [ri, ry] of [[1, L.shieldH * 0.44], [2, -L.shieldH * 0.44]]) {
      const rim = makeMesh(`shield_iron_rim_${ri}`, rimHGeo, matIron);
      rim.position.set(0, ry, L.shieldD * 0.5);
      shieldGroup.add(rim);
    }
    rimHGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 1)));
    bossGeo.scale(1.0, 1.0, 0.45);
    const boss = markNamedPart(makeMesh('shield_center_boss', bossGeo, matBrass));
    boss.position.set(0, 0, L.shieldD + 0.012 * S);
    shieldGroup.add(boss);
    bossGeo.dispose();

    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const sr = makeMesh(`shield_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
        sr.position.set(sx * (L.shieldW * 0.42), sy * (L.shieldH * 0.44), L.shieldD + 0.012 * S);
        shieldGroup.add(sr);
      }
      const pRailMount = evalRailPos(sx, L.shieldT);
      makeStrutBetween(
        `shield_bracket_${sx > 0 ? 'l' : 'r'}`,
        [pRailMount[0], pRailMount[1], pRailMount[2]],
        [pRailMount[0], pRailMount[1], pRailMount[2] + L.rRail * 1.45],
        0.016 * S, matIron, { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const matHeraldry = makeCanvasDecal('mat_shield_heraldry', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
        bgColor: pal.crestBg,
        primaryColor: pal.brass,
        accentColor: '#FFF6E5'
      });
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.18 });
    mountSurfaceDecal('shield_heraldry_decal', shieldMesh, matHeraldry, [L.shieldW * 0.62, L.shieldH * 0.64], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: shieldGroup
    });
  }

  // 6. Asymmetric Upper-Left Iron Siege Lantern (Night Mode + Focal Affordance)
  const pLanternRail = evalRailPos(1, L.lanternT);
  const lanternX = pLanternRail[0] + 0.16 * S;
  const lanternY = pLanternRail[1] - 0.02 * S;
  const lanternZ = pLanternRail[2] + 0.04 * S;

  const bracketGeo = makeTaperedTube(
    [
      [pLanternRail[0], pLanternRail[1] - 0.04 * S, pLanternRail[2]],
      [pLanternRail[0] + 0.09 * S, pLanternRail[1] + 0.08 * S, lanternZ],
      [lanternX, pLanternRail[1] + 0.12 * S, lanternZ],
      [lanternX, lanternY + 0.10 * S, lanternZ]
    ],
    [0.014 * S, 0.012 * S, 0.011 * S, 0.009 * S],
    10, 6, { profile: 'round' }
  );
  const bracketMesh = markNamedPart(makeMesh('lantern_iron_bracket', bracketGeo, matIron));
  animGroup.add(bracketMesh);
  bracketGeo.dispose();

  const lanternGroup = makeGroup('siege_lantern_group');
  lanternGroup.position.set(lanternX, lanternY, lanternZ);
  animGroup.add(lanternGroup);

  const lCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.036 * S, 0.115 * S, 0.012 * S, { segments: 1, taper: 0.58 }));
  const lCap = markNamedPart(makeMesh('lantern_cap', lCapGeo, matIron));
  lCap.position.set(0, 0.075 * S, 0);
  lanternGroup.add(lCap);
  lCapGeo.dispose();

  const lBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.028 * S, 0.105 * S, 0.009 * S, 1, 2.4));
  const lBase = makeMesh('lantern_base', lBaseGeo, matIron);
  lBase.position.set(0, -0.075 * S, 0);
  lanternGroup.add(lBase);
  lBaseGeo.dispose();

  const lGlassGeo = new THREE.CylinderGeometry(0.036 * S, 0.034 * S, 0.125 * S, 10);
  const lGlass = makeMesh('lantern_glass', lGlassGeo, matGlass, false);
  lanternGroup.add(lGlass);
  lGlassGeo.dispose();

  const lFlameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  lFlameGeo.scale(0.85, 1.45, 0.85);
  const lFlame = markNamedPart(makeMesh('lantern_flame_core', lFlameGeo, matFlame, false));
  lanternGroup.add(lFlame);
  lFlameGeo.dispose();

  for (const [ci, cx, cz] of [[1, 0.044, 0.044], [2, -0.044, 0.044], [3, 0.044, -0.044], [4, -0.044, -0.044]]) {
    makeStrutBetween(
      `lantern_cage_bar_${ci}`,
      [cx * S, -0.068 * S, cz * S],
      [cx * S, 0.068 * S, cz * S],
      0.0055 * S, matIron, { embed: 0.008 * S, radialSeg: 6, parent: lanternGroup }
    );
  }

  bandGeo.dispose();
  rivetGeo.dispose();

  // 7. Standard Sockets & OBB Colliders
  const pMid = evalRailPos(0, 0.50);
  const pTopCenter = evalRailPos(0, 1.0);
  addSocket('top_stack', animGroup, [0, pTopCenter[1] + 0.04 * S, pTopCenter[2]], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, pMid[1], pMid[2] + L.rRail * 1.4], [0, 0, 0], {
    accepts: ['character_foot_ik', 'prop_small']
  });
  addSocket('wall_mount', animGroup, [0, pTopCenter[1] - 0.14 * S, pTopCenter[2] - L.rRail * 1.2], [0, Math.PI, 0], {
    accepts: ['vfx_impact', 'prop_small']
  });

  addCollider({
    name: 'col_ladder_frame',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.yBot + L.yTop) * 0.5, (L.zBot + L.zTop) * 0.5],
    rot: [-L.leanRad, 0, 0],
    halfExtents: [L.baseHalfW + L.rRail * 1.4, L.railSpanLen * 0.5, L.rRail * 1.8],
    layer: 'prop'
  });
  addAutoCollider(footNodes, {
    name: 'col_ladder_base_feet',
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