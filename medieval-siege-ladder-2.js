// Asset: medieval_siege_ladder | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: hinge_mechanism | Pivot: bottom-center
// Articulated medieval siege assault ladder with hinged parapet grappling hooks, optional mantlet shield, and hanging lantern.

export const meta = {
  id: 'medieval_siege_ladder',
  name: 'Medieval Siege Ladder',
  pack: 'dungeon_pack',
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
  affordances: ['placeable_floor', 'climbable_assault_ladder', 'hinged_grappling_hooks', 'customizable_colorway'],
  sceneTags: ['medieval', 'siege', 'ladder', 'dungeon', 'assault', 'castle', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top grappling rail perch for siege banners, fire pots, or small props',
    interior_socket: 'Upper-mid rail iron bracket for hanging oil lanterns or supply satchels',
    slot_1: 'Base timber crossbeam mount for coiled rope or siege tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ironbound_oak',
      options: ['ironbound_oak', 'royal_crusader', 'charred_raider']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ladderHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.6,
      min: 2.6,
      max: 4.8,
      step: 0.2
    },
    hasAssaultShield: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ironbound Assault Ladder',
      values: { colorway: 'ironbound_oak', accentColor: '', ladderHeight: 3.6, hasAssaultShield: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Light Raider Scaling Ladder',
      values: { colorway: 'charred_raider', accentColor: '', ladderHeight: 2.6, hasAssaultShield: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Crusader Wall-Breaker',
      values: { colorway: 'royal_crusader', accentColor: '', ladderHeight: 4.8, hasAssaultShield: true, openAmount: 0.7, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Siege Beacon Ladder',
      values: { colorway: 'charred_raider', accentColor: '#FF9E2C', ladderHeight: 3.8, hasAssaultShield: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Open-Top Hook Ladder',
      values: { colorway: 'royal_crusader', accentColor: '#00E5FF', ladderHeight: 4.2, hasAssaultShield: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'iron_battering_ram',
    'castle_wooden_mantlet',
    'siege_pitch_brazier',
    'wooden_dungeon_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ironbound_oak', 'royal_crusader', 'charred_raider'], 'ironbound_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ladderHeight = clamp(options.ladderHeight, 2.6, 4.8, 3.6);
  const hasAssaultShield = options.hasAssaultShield !== undefined ? Boolean(options.hasAssaultShield) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, ladderHeight, hasAssaultShield, openAmount, nightMode, scale: scaleVal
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
    ironbound_oak:  { wood: '#9C6B3F', woodDark: '#6E4726', iron: '#3A414A', brass: '#D4A24C', rope: '#C8B08A', flame: '#FF9E2C', crestBg: '#3E2B14' },
    royal_crusader: { wood: '#8B5A32', woodDark: '#5D3B1E', iron: '#4A5564', brass: '#E2B44F', rope: '#D8C6A2', flame: '#FF9E2C', crestBg: '#233D6E' },
    charred_raider: { wood: '#5A4332', woodDark: '#3A2B20', iron: '#2C3138', brass: '#B68A45', rope: '#9E8B6E', flame: '#FF5E2C', crestBg: '#542024' }
  };
  const pal = PALETTES[colorway] || PALETTES.ironbound_oak;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const leanRad = 0.14;
  const cosLean = Math.cos(leanRad);
  const sinLean = Math.sin(leanRad);
  const ladderH = ladderHeight * S;
  const railLen = ladderH / cosLean;
  const innerSpan = 0.76 * S;
  const railW = 0.095 * S;
  const railD = 0.125 * S;
  const halfSpan = innerSpan * 0.5 + railW * 0.5;
  const shoeW = 0.17 * S;
  const shoeH = 0.092 * S;
  const shoeD = 0.44 * S;
  const zBase = 0.22 * S;
  const topY = shoeH * 0.45 + railLen * cosLean;
  const topZ = zBase - railLen * sinLean;
  const topHingeY = topY - 0.04 * S;
  const topHingeZ = topZ - railD * 0.5;
  const rungCount = clampInt(Math.round(ladderHeight / 0.38), 6, 12, 9);
  const lanternU = 0.66;
  const lanternY = shoeH * 0.45 + railLen * lanternU * cosLean;
  const lanternZ = zBase - railLen * lanternU * sinLean;
  const rRivet = 0.011 * S;
  const rRope = 0.024 * S;
  const rBar = 0.022 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.15, 2.6, 2.35);

  const L = strictLayout({
    S, leanRad, cosLean, sinLean, ladderH, railLen, innerSpan, railW, railD,
    halfSpan, shoeW, shoeH, shoeD, zBase, topY, topZ, topHingeY, topHingeZ,
    rungCount, lanternU, lanternY, lanternZ, rRivet, rRope, rBar, smoothVal
  });

  const evalRailCenter = (u) => [
    L.shoeH * 0.45 + L.railLen * u * L.cosLean,
    L.zBase - L.railLen * u * L.sinLean
  ];

  const matWood = makeMat('mat_ladder_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.03, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_ladder_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_ladder_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_ladder_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRope = makeMat('mat_ladder_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.01, microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#A9DEF9', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.10,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.22,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ironbound_oak;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_ladder_wood) matByName.mat_ladder_wood.color.set(p.wood);
    if (matByName.mat_ladder_wood_dark) matByName.mat_ladder_wood_dark.color.set(p.woodDark);
    if (matByName.mat_ladder_iron) matByName.mat_ladder_iron.color.set(p.iron);
    if (matByName.mat_ladder_brass) matByName.mat_ladder_brass.color.set(p.brass);
    if (matByName.mat_ladder_rope) matByName.mat_ladder_rope.color.set(p.rope);
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(fHex);
      setDayEmissive(matByName.mat_lantern_flame, fHex, 0.22);
      setNightEmissive(matByName.mat_lantern_flame, fHex, 1.45);
    }
  });

  // 1. Grounded Timber Foot-Skids, Iron Cleats & Base Spreader
  const shoeGeo = makeRoundedBox(L.shoeW, L.shoeH, L.shoeD, 0.016 * S, 2, L.smoothVal);
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shoeW + 0.022 * S, L.shoeH * 0.56, 0.095 * S, 0.010 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const shoe = markNamedPart(makeMesh(`base_shoe_${side}`, shoeGeo, matWoodDark));
    shoe.position.set(sx * L.halfSpan, L.shoeH * 0.5, L.zBase - 0.04 * S);
    animGroup.add(shoe);

    const cleatFront = makeMesh(`base_cleat_f_${side}`, cleatGeo, matIron);
    cleatFront.position.set(sx * L.halfSpan, L.shoeH * 0.34, L.zBase + L.shoeD * 0.36);
    animGroup.add(cleatFront);

    const cleatRear = makeMesh(`base_cleat_b_${side}`, cleatGeo, matIron);
    cleatRear.position.set(sx * L.halfSpan, L.shoeH * 0.34, L.zBase - L.shoeD * 0.48);
    animGroup.add(cleatRear);

    const shoeRivet = makeMesh(`base_shoe_rivet_${side}`, rivetGeo, matBrass);
    shoeRivet.position.set(sx * L.halfSpan, L.shoeH * 0.64, L.zBase + L.shoeD * 0.36);
    animGroup.add(shoeRivet);
  }
  shoeGeo.dispose();
  cleatGeo.dispose();

  const spreaderGeo = makeRoundedBox(L.innerSpan + L.shoeW * 0.5, 0.072 * S, 0.088 * S, 0.012 * S, 2, L.smoothVal);
  const baseSpreader = markNamedPart(makeMesh('base_spreader_beam', spreaderGeo, matWoodDark));
  baseSpreader.position.set(0, L.shoeH * 0.52, L.zBase - L.shoeD * 0.36);
  animGroup.add(baseSpreader);
  spreaderGeo.dispose();

  // 2. Twin Chunky Oak Side Rails + Iron Reinforcement Straps
  const railGeo = makeRoundedBox(L.railW, L.railLen, L.railD, 0.015 * S, 2, L.smoothVal);
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW + 0.022 * S, 0.085 * S, L.railD + 0.022 * S, 0.008 * S, 1, 2.6));
  const [midY, midZ] = evalRailCenter(0.5);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const rail = markNamedPart(makeMesh(`ladder_rail_${side}`, railGeo, matWood));
    rail.position.set(sx * L.halfSpan, midY, midZ);
    rail.rotation.x = -L.leanRad;
    animGroup.add(rail);

    for (const [sIdx, su] of [0.10, 0.50, 0.90].entries()) {
      const [sy, sz] = evalRailCenter(su);
      const strap = makeMesh(`rail_strap_${side}_${sIdx + 1}`, strapGeo, matIron);
      strap.position.set(sx * L.halfSpan, sy, sz);
      strap.rotation.x = -L.leanRad;
      animGroup.add(strap);

      const bolt = makeMesh(`rail_bolt_${side}_${sIdx + 1}`, rivetGeo, matBrass);
      bolt.position.set(sx * (L.halfSpan + L.railW * 0.5 + 0.011 * S), sy, sz);
      animGroup.add(bolt);
    }
  }
  railGeo.dispose();
  strapGeo.dispose();

  // 3. Sculpted Oak Rungs with Iron Mortise Collars
  const rungGeo = makeRoundedBox(L.innerSpan + 0.05 * S, 0.056 * S, 0.068 * S, 0.014 * S, 2, 2.25);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.072 * S, 0.084 * S, 0.008 * S, 1, 2.5));

  for (let i = 0; i < L.rungCount; i++) {
    const u = 0.09 + (i / (L.rungCount - 1)) * 0.80;
    const [ry, rz] = evalRailCenter(u);
    const rung = makeMesh(`ladder_rung_${i + 1}`, rungGeo, i % 3 === 1 ? matWoodDark : matWood);
    rung.position.set(0, ry, rz + 0.006 * S);
    rung.rotation.set(-L.leanRad, 0, (rand() - 0.5) * 0.025);
    animGroup.add(rung);

    for (const sx of [-1, 1]) {
      const collar = makeMesh(`rung_collar_${i + 1}_${sx > 0 ? 'l' : 'r'}`, collarGeo, matIron);
      collar.position.set(sx * (L.innerSpan * 0.5 - 0.006 * S), ry, rz + 0.006 * S);
      collar.rotation.x = -L.leanRad;
      animGroup.add(collar);
    }
  }
  rungGeo.dispose();
  collarGeo.dispose();

  // 4. Rear Diagonal Tension X-Bracing (Back-3/4 Structural Detail, Zero Coplanar Crossing)
  const [bLowY, bLowZ] = evalRailCenter(0.16);
  const [bHighY, bHighZ] = evalRailCenter(0.56);
  const braceBackZ1 = -L.railD * 0.42;
  const braceBackZ2 = -L.railD * 0.42 - 0.024 * S;

  makeStrutBetween(
    'rear_brace_diag_1',
    [-L.halfSpan, bLowY, bLowZ + braceBackZ1],
    [L.halfSpan, bHighY, bHighZ + braceBackZ1],
    0.016 * S, matIron, { embed: 0.02 * S, parent: animGroup }
  );
  makeStrutBetween(
    'rear_brace_diag_2',
    [L.halfSpan, bLowY, bLowZ + braceBackZ2],
    [-L.halfSpan, bHighY, bHighZ + braceBackZ2],
    0.016 * S, matIron, { embed: 0.02 * S, parent: animGroup }
  );

  const [bMidY, bMidZ] = evalRailCenter(0.36);
  const braceBoss = makeMesh('rear_brace_boss', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.044 * S, 0.008 * S, 1, 2.5)), matBrass);
  braceBoss.position.set(0, bMidY, bMidZ + braceBackZ1 - 0.012 * S);
  braceBoss.rotation.x = -L.leanRad;
  animGroup.add(braceBoss);

  // 5. Hinged Parapet Grappling Hooks & Optional Assault Mantlet (Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.topHingeY, L.topHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const hingeBarGeo = new THREE.CylinderGeometry(L.rBar, L.rBar, L.innerSpan + L.railW * 2.5, 10);
  hingeBarGeo.rotateZ(Math.PI * 0.5);
  const hingeBar = markNamedPart(makeMesh('hook_axle_bar', hingeBarGeo, matIron));
  lidOffset.add(hingeBar);
  hingeBarGeo.dispose();

  const capGeo = new THREE.SphereGeometry(L.rBar * 1.45, 10, 8);
  const hookPts = [
    [0.04 * S, -0.04 * S],
    [0.03 * S, 0.11 * S],
    [-0.17 * S, 0.15 * S],
    [-0.34 * S, 0.06 * S],
    [-0.37 * S, -0.17 * S],
    [-0.27 * S, -0.13 * S],
    [-0.23 * S, 0.02 * S],
    [-0.05 * S, 0.01 * S],
    [-0.04 * S, -0.04 * S]
  ];
  const hookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hookPts, 0.042 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1
  }));

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const hook = markNamedPart(makeMesh(`grappling_hook_${side}`, hookGeo, matIron));
    hook.position.set(sx * L.halfSpan, 0, 0);
    lidOffset.add(hook);

    const endCap = makeMesh(`axle_cap_${side}`, capGeo, matBrass);
    endCap.position.set(sx * (L.halfSpan + L.railW * 0.78), 0, 0);
    lidOffset.add(endCap);
  }
  hookGeo.dispose();
  capGeo.dispose();

  if (hasAssaultShield) {
    const shieldW = L.innerSpan + L.railW * 2.1;
    const shieldH = 0.62 * S;
    const shieldD = 0.068 * S;
    const shieldGeo = makeRecessedPanel(shieldW, shieldH, shieldD, 0.075 * S, 0.022 * S, 0.012 * S, { upAxis: '+z' });
    const mantletPanel = markNamedPart(makeMesh('assault_mantlet_shield', shieldGeo, matWoodDark));
    mantletPanel.position.set(0, shieldH * 0.5 + 0.02 * S, L.railD * 0.55);
    lidOffset.add(mantletPanel);
    shieldGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, shieldH + 0.02 * S, 0.032 * S, 0.008 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
      const rib = makeMesh(`mantlet_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matIron);
      rib.position.set(sx * (shieldW * 0.34), shieldH * 0.5 + 0.02 * S, L.railD * 0.55 + shieldD * 0.34);
      lidOffset.add(rib);

      const shieldRivet = makeMesh(`mantlet_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      shieldRivet.position.set(sx * (shieldW * 0.34), shieldH * 0.84 + 0.02 * S, L.railD * 0.55 + shieldD * 0.56);
      lidOffset.add(shieldRivet);
    }
    ribGeo.dispose();

    const capRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(shieldW + 0.024 * S, 0.056 * S, shieldD + 0.018 * S, 0.008 * S, 1, 2.5));
    const capRail = makeMesh('mantlet_top_cap', capRailGeo, matBrass);
    capRail.position.set(0, shieldH + 0.02 * S, L.railD * 0.55);
    lidOffset.add(capRail);
    capRailGeo.dispose();

    const matCrestDecal = makeCanvasDecal('mat_mantlet_crest_decal', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
        bgColor: pal.crestBg,
        primaryColor: pal.brass,
        accentColor: '#FFF6E5'
      });
    }, { width: 256, height: 256, roughness: 0.38, metalness: 0.22 });
    mountSurfaceDecal('mantlet_heraldry_crest', mantletPanel, matCrestDecal, [0.32 * S, 0.32 * S], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      insideRecess: true,
      recessDepth: 0.022 * S,
      parent: lidOffset
    });

    // Twin Rear Ground Stabilizer Buttress Struts
    const [stabTopY, stabTopZ] = evalRailCenter(0.38);
    const stabPadGeo = makeRoundedBox(0.14 * S, 0.055 * S, 0.16 * S, 0.010 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const padX = sx * (L.halfSpan + 0.16 * S);
      const padZ = L.zBase - 0.72 * S;
      const pad = makeMesh(`stabilizer_pad_${side}`, stabPadGeo, matIron);
      pad.position.set(padX, 0.0275 * S, padZ);
      animGroup.add(pad);

      makeStrutBetween(
        `stabilizer_strut_${side}`,
        [padX, 0.032 * S, padZ],
        [sx * L.halfSpan, stabTopY, stabTopZ - L.railD * 0.35],
        [0.028 * S, 0.024 * S], matWoodDark, { embed: 0.022 * S, parent: animGroup }
      );
    }
    stabPadGeo.dispose();
  }

  // 6. Hero Asymmetry A: Right-Side Hanging Iron Siege Lantern (Night Mode Focal Point)
  const armOutX = -(L.halfSpan + 0.26 * S);
  const armTopY = L.lanternY + 0.12 * S;
  const armZ = L.lanternZ + 0.02 * S;
  makeStrutBetween(
    'lantern_crane_top',
    [-L.halfSpan, armTopY, armZ],
    [armOutX, armTopY, armZ],
    0.014 * S, matIron, { embed: 0.02 * S, parent: animGroup }
  );
  makeStrutBetween(
    'lantern_crane_brace',
    [-L.halfSpan, armTopY - 0.16 * S, armZ],
    [armOutX + 0.06 * S, armTopY, armZ],
    0.012 * S, matIron, { embed: 0.02 * S, parent: animGroup }
  );
  makeStrutBetween(
    'lantern_hang_chain',
    [armOutX, armTopY, armZ],
    [armOutX, armTopY - 0.10 * S, armZ],
    0.009 * S, matBrass, { embed: 0.012 * S, parent: animGroup }
  );

  const lanternRoofY = armTopY - 0.11 * S;
  const lanternBodyH = 0.17 * S;
  const lanternBodyW = 0.12 * S;
  const lanternRoofGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(lanternBodyW * 0.78, 0.075 * S, 4)));
  const lanternRoof = markNamedPart(makeMesh('siege_lantern_cap', lanternRoofGeo, matIron));
  lanternRoof.position.set(armOutX, lanternRoofY, armZ);
  lanternRoof.rotation.y = Math.PI * 0.25;
  animGroup.add(lanternRoof);
  lanternRoofGeo.dispose();

  const lanternBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(lanternBodyW * 1.08, 0.036 * S, lanternBodyW * 1.08, 0.008 * S, 1, 2.5));
  const lanternBase = makeMesh('siege_lantern_base', lanternBaseGeo, matIron);
  lanternBase.position.set(armOutX, lanternRoofY - 0.035 * S - lanternBodyH, armZ);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternGlassGeo = makeRoundedBox(lanternBodyW * 0.86, lanternBodyH, lanternBodyW * 0.86, 0.010 * S, 1, 2.4);
  const lanternGlass = makeMesh('siege_lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(armOutX, lanternRoofY - 0.035 * S - lanternBodyH * 0.5, armZ);
  animGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0));
  const lanternFlame = markNamedPart(makeMesh('siege_lantern_flame', flameGeo, matFlame, false));
  lanternFlame.position.set(armOutX, lanternRoofY - 0.035 * S - lanternBodyH * 0.52, armZ);
  lanternFlame.scale.set(0.85, 1.35, 0.85);
  animGroup.add(lanternFlame);
  flameGeo.dispose();

  // 7. Hero Asymmetry B: Left-Side Belaying Cleat & Coiled Siege Rope
  const [ropeY, ropeZ] = evalRailCenter(0.28);
  const cleatArm = makeMesh('left_rope_cleat', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.036 * S, 0.044 * S, 0.008 * S, 1, 2.5)), matIron);
  cleatArm.position.set(L.halfSpan + L.railW * 0.5 + 0.036 * S, ropeY, ropeZ);
  animGroup.add(cleatArm);

  const ropeLoopPts = [
    [0, 0.06 * S, 0.05 * S],
    [0, -0.02 * S, 0.11 * S],
    [0, -0.14 * S, 0.06 * S],
    [0, -0.16 * S, -0.05 * S],
    [0, -0.04 * S, -0.10 * S],
    [0, 0.06 * S, -0.04 * S]
  ];
  const ropeGeo = makeTaperedTube(ropeLoopPts, L.rRope, { closed: true, tubularSeg: 18, radialSeg: 7 });
  for (let c = 0; c < 2; c++) {
    const coil = makeMesh(`siege_rope_coil_${c + 1}`, ropeGeo, matRope);
    coil.position.set(L.halfSpan + L.railW * 0.5 + 0.038 * S + c * (L.rRope * 1.45), ropeY - 0.04 * S, ropeZ);
    coil.rotation.z = (c === 0 ? -0.08 : 0.06);
    animGroup.add(coil);
  }
  ropeGeo.dispose();
  rivetGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', lidOffset, [0, hasAssaultShield ? 0.68 * S : 0.16 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [armOutX, lanternRoofY - 0.035 * S - lanternBodyH * 0.5, armZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.shoeH, L.zBase - L.shoeD * 0.36], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_ladder_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.shoeH * 0.5, L.zBase - (hasAssaultShield ? 0.24 * S : 0.04 * S)],
    halfExtents: [L.halfSpan + L.shoeW * 0.55, L.shoeH * 0.55, hasAssaultShield ? 0.52 * S : L.shoeD * 0.55],
    layer: 'prop'
  });
  addCollider({
    name: 'col_ladder_spine',
    type: 'box',
    parentNode: animGroup,
    center: [0, midY, midZ],
    rot: [-L.leanRad, 0, 0],
    halfExtents: [L.halfSpan + L.railW * 0.6, L.railLen * 0.52, L.railD * 0.75],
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