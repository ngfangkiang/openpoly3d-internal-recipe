// Asset: siege_assault_ladder | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Heavy iron-bound oak siege assault ladder
// Features: Leaning spiked rails, rope-lashed rungs, hinged grappling hooks, fold-out brace, ratchet lever, optional pavise & lantern

export const meta = {
  id: 'siege_assault_ladder',
  name: 'Siege Assault Ladder',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'climbable_assault_ladder', 'deployable_hooks', 'customizable_colorway'],
  sceneTags: ['medieval', 'siege', 'ladder', 'assault', 'dungeon', 'prop', 'fortification', 'wood', 'iron'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Upper assault landing plank between grappling hooks for banners, torches, or small props',
    interior_socket: 'Mid-ladder supply sling hook for rope coils, grappling gear, or status VFX',
    slot_1: 'Right-rail forged bracket for hanging signal lanterns or fire braziers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ironclad_oak',
      options: ['ironclad_oak', 'crimson_vanguard', 'ashwood_raider']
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
    hasPaviseShield: {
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
      label: 'Ironclad Siege Ladder',
      values: { colorway: 'ironclad_oak', accentColor: '', ladderHeight: 3.2, hasPaviseShield: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Raider Ladder',
      values: { colorway: 'ashwood_raider', accentColor: '', ladderHeight: 2.4, hasPaviseShield: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Vanguard Wall-Scaler',
      values: { colorway: 'crimson_vanguard', accentColor: '', ladderHeight: 4.2, hasPaviseShield: true, openAmount: 0.8, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Siege Brazier Ladder',
      values: { colorway: 'ironclad_oak', accentColor: '#FF9E2C', ladderHeight: 3.4, hasPaviseShield: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Deployed Open Assault Frame',
      values: { colorway: 'crimson_vanguard', accentColor: '#00E5FF', ladderHeight: 3.0, hasPaviseShield: false, openAmount: 1.0, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'iron_battering_ram',
    'wooden_siege_mantlet',
    'wall_mounted_torch',
    'dungeon_spike_barricade'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ironclad_oak', 'crimson_vanguard', 'ashwood_raider'], 'ironclad_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ladderHeight = clamp(options.ladderHeight, 2.4, 4.2, 3.2);
  const hasPaviseShield = options.hasPaviseShield !== undefined ? Boolean(options.hasPaviseShield) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, ladderHeight, hasPaviseShield, openAmount, nightMode, scale: scaleVal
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
    ironclad_oak: {
      wood: '#8B5E38', darkWood: '#5D3B20', iron: '#3B424D', brass: '#D4A24C',
      rope: '#C4A574', banner: '#B83642', glass: '#FFE2A8', ember: '#FF9E2C'
    },
    crimson_vanguard: {
      wood: '#7A4A2A', darkWood: '#4E2C18', iron: '#343A44', brass: '#E2B352',
      rope: '#BFA06E', banner: '#C93B4B', glass: '#FFD89A', ember: '#FF6B2C'
    },
    ashwood_raider: {
      wood: '#7D6E5C', darkWood: '#4F453A', iron: '#2F353F', brass: '#B69A64',
      rope: '#B59B72', banner: '#3B6E5C', glass: '#C6F2FF', ember: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ironclad_oak;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const leanRad = 0.22;
  const cosLean = Math.cos(leanRad);
  const sinLean = Math.sin(leanRad);
  const footH = 0.085 * S;
  const railLen = ladderHeight * S;
  const railSpan = 0.74 * S;
  const halfW = railSpan * 0.5;
  const railW = 0.095 * S;
  const railD = 0.135 * S;
  const rungCount = Math.max(6, Math.round(ladderHeight / 0.44));
  const topHookS = railLen - 0.075 * S;
  const topHookY = footH + topHookS * cosLean;
  const topHookZ = topHookS * sinLean;
  const braceAnchorS = railLen * 0.54;
  const braceAnchorY = footH + braceAnchorS * cosLean;
  const braceAnchorZ = braceAnchorS * sinLean - railD * 0.52;
  const braceLen = (braceAnchorY - 0.06 * S) * 0.94;
  const leverAnchorS = railLen * 0.34;
  const leverAnchorY = footH + leverAnchorS * cosLean;
  const leverAnchorZ = leverAnchorS * sinLean;
  const paviseBotS = railLen * 0.64;
  const paviseTopS = railLen * 0.89;
  const paviseH = paviseTopS - paviseBotS;
  const paviseW = railSpan + railW * 2.15;
  const paviseThick = 0.056 * S;
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, leanRad, cosLean, sinLean, footH, railLen, railSpan, halfW, railW, railD,
    rungCount, topHookS, topHookY, topHookZ, braceAnchorS, braceAnchorY, braceAnchorZ,
    braceLen, leverAnchorS, leverAnchorY, leverAnchorZ, paviseBotS, paviseTopS,
    paviseH, paviseW, paviseThick, smoothVal, hasPaviseShield: hasPaviseShield ? 1 : 0
  });

  const matWood = makeMat('mat_ladder_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.03, weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_ladder_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.03, weathering: 'subtle'
  });
  const matIron = makeMat('mat_ladder_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_ladder_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRope = makeMat('mat_ladder_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket'
  });
  const matBanner = makeMat('mat_ladder_banner', 'cloth_accent', {
    color: pal.banner, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_ladder_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matEmber = makeMat('mat_ladder_ember', 'emissive_core', {
    color: emberHex, roughness: 0.14, metalness: 0.10,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.22,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ironclad_oak;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_ladder_wood) matByName.mat_ladder_wood.color.set(p.wood);
    if (matByName.mat_ladder_dark_wood) matByName.mat_ladder_dark_wood.color.set(p.darkWood);
    if (matByName.mat_ladder_iron) matByName.mat_ladder_iron.color.set(p.iron);
    if (matByName.mat_ladder_brass) matByName.mat_ladder_brass.color.set(p.brass);
    if (matByName.mat_ladder_rope) matByName.mat_ladder_rope.color.set(p.rope);
    if (matByName.mat_ladder_banner) matByName.mat_ladder_banner.color.set(p.banner);
    if (matByName.mat_ladder_glass) matByName.mat_ladder_glass.color.set(p.glass);
    if (matByName.mat_ladder_ember) {
      matByName.mat_ladder_ember.color.set(eHex);
      setDayEmissive(matByName.mat_ladder_ember, eHex, 0.22);
      setNightEmissive(matByName.mat_ladder_ember, eHex, 1.45);
    }
  });

  // 1. Grounded Iron Footing Shoes & Base Sill Tie-Beam (y = 0 contact)
  const shoePadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.footH, 0.30 * S, 0.016 * S, 2, L.smoothVal, 0.90));
  const shoeCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW + 0.032 * S, 0.22 * S, L.railD + 0.032 * S, 0.014 * S, 2, L.smoothVal));
  const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.024 * S, 0.068 * S, 4)));
  const rRivet = 0.013 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const shoe = markNamedPart(makeMesh(`foot_shoe_${side}`, shoePadGeo, matIron));
    shoe.position.set(sx * L.halfW, L.footH * 0.5, 0.015 * S);
    animGroup.add(shoe);

    const collar = makeMesh(`foot_collar_${side}`, shoeCollarGeo, matIron);
    collar.position.set(sx * L.halfW, L.footH + 0.095 * S * L.cosLean, 0.095 * S * L.sinLean);
    collar.rotation.x = L.leanRad;
    animGroup.add(collar);

    for (const sz of [-1, 1]) {
      const cleat = makeMesh(`foot_cleat_${side}_${sz > 0 ? 'f' : 'b'}`, spikeGeo, matBrass);
      cleat.position.set(sx * L.halfW, L.footH * 0.52, 0.015 * S + sz * 0.142 * S);
      cleat.rotation.x = sz * 1.15;
      animGroup.add(cleat);
    }
  }
  shoePadGeo.dispose();
  shoeCollarGeo.dispose();
  spikeGeo.dispose();

  const sillBeamGeo = makeRoundedBox(L.railSpan - 0.02 * S, 0.072 * S, 0.095 * S, 0.012 * S, 2, L.smoothVal);
  const sillBeam = markNamedPart(makeMesh('base_sill_beam', sillBeamGeo, matDarkWood));
  sillBeam.position.set(0, L.footH * 0.62, -0.025 * S);
  animGroup.add(sillBeam);
  sillBeamGeo.dispose();

  // 2. Tilted Primary Ladder Frame (Rails, Iron Bands, Rungs, Rope Lashings, Rear Cross-Braces)
  const ladderFrame = makeGroup('ladder_frame');
  ladderFrame.position.set(0, L.footH, 0);
  ladderFrame.rotation.x = L.leanRad;
  animGroup.add(ladderFrame);

  const railGeo = makeRoundedBox(L.railW, L.railLen, L.railD, 0.018 * S, { segments: 2, smoothness: L.smoothVal, taper: 0.90 });
  const railBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW + 0.024 * S, 0.068 * S, L.railD + 0.024 * S, 0.010 * S, 1, 2.8));
  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW + 0.028 * S, 0.095 * S, L.railD + 0.028 * S, 0.014 * S, 2, 2.6));

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const rail = markNamedPart(makeMesh(`ladder_rail_${side}`, railGeo, matWood));
    rail.position.set(sx * L.halfW, L.railLen * 0.5, 0);
    ladderFrame.add(rail);

    const cap = makeMesh(`rail_top_cap_${side}`, topCapGeo, matIron);
    cap.position.set(sx * L.halfW, L.railLen - 0.035 * S, 0);
    ladderFrame.add(cap);

    for (const [bIdx, frac] of [[1, 0.24], [2, 0.54], [3, 0.84]]) {
      const bandY = L.railLen * frac;
      const band = makeMesh(`rail_band_${side}_${bIdx}`, railBandGeo, matIron);
      band.position.set(sx * L.halfW, bandY, 0);
      ladderFrame.add(band);

      for (const sz of [-1, 1]) {
        const riv = makeMesh(`rail_rivet_${side}_${bIdx}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(sx * L.halfW, bandY, sz * (L.railD * 0.5 + 0.015 * S));
        ladderFrame.add(riv);
      }
      const sideRiv = makeMesh(`rail_side_rivet_${side}_${bIdx}`, rivetGeo, matBrass);
      sideRiv.position.set(sx * (L.halfW + L.railW * 0.5 + 0.015 * S), bandY, 0);
      ladderFrame.add(sideRiv);
    }
  }
  railGeo.dispose();
  railBandGeo.dispose();
  topCapGeo.dispose();

  const rungSpan = L.railSpan - L.railW * 0.35;
  const rungGeo = makeRoundedBox(rungSpan, 0.056 * S, 0.068 * S, 0.014 * S, 2, 2.45);
  const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.070 * S, 0.082 * S, 0.010 * S, 1, 2.8));
  const ropeLoopPts = [];
  for (let k = 0; k < 10; k++) {
    const a = (k / 10) * Math.PI * 2;
    ropeLoopPts.push([Math.cos(a) * 0.052 * S, Math.sin(a) * 0.064 * S, Math.sin(a * 2) * 0.012 * S]);
  }
  const ropeLoopGeo = makeTaperedTube(ropeLoopPts, 0.015 * S, 12, 6, { closed: true, profile: 'round' });

  const rungStartS = 0.34 * S;
  const rungEndS = L.railLen - 0.24 * S;
  for (let i = 0; i < L.rungCount; i++) {
    const t = L.rungCount > 1 ? i / (L.rungCount - 1) : 0.5;
    const sY = rungStartS + t * (rungEndS - rungStartS);
    const rung = makeMesh(`ladder_rung_${i + 1}`, rungGeo, i % 2 === 0 ? matDarkWood : matWood);
    rung.position.set(0, sY, 0.012 * S);
    rung.rotation.z = (rand() - 0.5) * 0.045;
    rung.rotation.y = (rand() - 0.5) * 0.03;
    ladderFrame.add(rung);

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      if (i % 2 === 0) {
        const fer = makeMesh(`rung_ferrule_${i + 1}_${side}`, ferruleGeo, matIron);
        fer.position.set(sx * (L.halfW - L.railW * 0.52), sY, 0.012 * S);
        ladderFrame.add(fer);
      } else {
        const lash = makeMesh(`rung_lashing_${i + 1}_${side}`, ropeLoopGeo, matRope);
        lash.position.set(sx * (L.halfW - L.railW * 0.36), sY, 0.010 * S);
        lash.rotation.y = sx * 0.55;
        ladderFrame.add(lash);
      }
    }
  }
  rungGeo.dispose();
  ferruleGeo.dispose();
  ropeLoopGeo.dispose();

  // Top assault landing plank & iron crossbar (for top_stack socket)
  const topPlankGeo = makeRoundedBox(L.railSpan + L.railW * 0.6, 0.052 * S, 0.18 * S, 0.012 * S, 2, L.smoothVal);
  const topPlank = markNamedPart(makeMesh('top_landing_plank', topPlankGeo, matDarkWood));
  topPlank.position.set(0, L.railLen - 0.14 * S, 0.025 * S);
  ladderFrame.add(topPlank);
  topPlankGeo.dispose();

  // Rear diagonal cross-bracing for rich back_34 & top_down silhouette
  const braceLowS = L.railLen * 0.16;
  const braceHighS = L.railLen * 0.50;
  const rearZ = -L.railD * 0.5 - 0.026 * S;
  makeStrutBetween('rear_xbrace_a', [-L.halfW + 0.02 * S, braceLowS, rearZ], [L.halfW - 0.02 * S, braceHighS, rearZ], [0.026 * S, 0.026 * S], matDarkWood, { embed: 0.02 * S, radialSeg: 8, parent: ladderFrame });
  makeStrutBetween('rear_xbrace_b', [L.halfW - 0.02 * S, braceLowS, rearZ - 0.012 * S], [-L.halfW + 0.02 * S, braceHighS, rearZ - 0.012 * S], [0.026 * S, 0.026 * S], matDarkWood, { embed: 0.02 * S, radialSeg: 8, parent: ladderFrame });

  const hubPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, 0.032 * S, 0.012 * S, 1, 2.8));
  const hubPlate = makeMesh('rear_xbrace_hub', hubPlateGeo, matIron);
  hubPlate.position.set(0, (braceLowS + braceHighS) * 0.5, rearZ - 0.016 * S);
  hubPlate.rotation.z = Math.PI * 0.25;
  ladderFrame.add(hubPlate);
  hubPlateGeo.dispose();

  const hubBolt = makeMesh('rear_xbrace_bolt', rivetGeo, matBrass);
  hubBolt.position.set(0, (braceLowS + braceHighS) * 0.5, rearZ - 0.034 * S);
  ladderFrame.add(hubBolt);

  // Mid-ladder supply hook (interior_socket anchor)
  const supplyHookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.04 * S], [0.022 * S, 0.04 * S], [0.022 * S, -0.055 * S], [0.082 * S, -0.055 * S], [0.082 * S, -0.012 * S], [0.058 * S, -0.012 * S], [0.058 * S, -0.032 * S], [0, -0.032 * S]],
    0.024 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const supplyHook = makeMesh('mid_supply_hook', supplyHookGeo, matIron);
  supplyHook.position.set(0, L.railLen * 0.44, L.railD * 0.5 + 0.004 * S);
  ladderFrame.add(supplyHook);
  supplyHookGeo.dispose();

  // 3. Articulated Top Grappling Hooks (hook_l_pivot, hook_r_pivot — Zeroed Rest Pose)
  const hookProfile = [
    [-0.035 * S, -0.045 * S],
    [0.055 * S, -0.045 * S],
    [0.18 * S, 0.16 * S],
    [0.34 * S, 0.24 * S],
    [0.44 * S, 0.14 * S],
    [0.42 * S, -0.04 * S],
    [0.36 * S, 0.02 * S],
    [0.35 * S, 0.12 * S],
    [0.24 * S, 0.16 * S],
    [0.10 * S, 0.08 * S],
    [-0.035 * S, 0.045 * S]
  ];
  const hookBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hookProfile, 0.042 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const knuckleGeo = new THREE.CylinderGeometry(0.038 * S, 0.038 * S, 0.135 * S, 12);
  knuckleGeo.rotateZ(Math.PI * 0.5);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const hookPivot = markNamedPart(mountPivotAtLocal(`hook_${side}_pivot`, animGroup, [sx * L.halfW, L.topHookY, L.topHookZ], {
      role: 'grapple_hook_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-15, 70] },
      defaultOpenRatio: openAmount
    }));
    const hookOffset = makeOffsetGroup(hookPivot, `hook_${side}_offset`, { rot: [openAmount * 0.85, 0, 0] });

    const knuckle = makeMesh(`hook_knuckle_${side}`, knuckleGeo, matBrass);
    hookOffset.add(knuckle);

    const blade = markNamedPart(makeMesh(`grapple_hook_${side}`, hookBladeGeo, matIron));
    blade.position.set(0, 0.01 * S, 0.01 * S);
    hookOffset.add(blade);
  }
  hookBladeGeo.dispose();
  knuckleGeo.dispose();

  // 4. Articulated Fold-Out Rear Stabilizing Prop Brace (brace_pivot — Zeroed Rest Pose, zero floor lift)
  const bracePivot = markNamedPart(mountPivotAtLocal('brace_pivot', animGroup, [0, L.braceAnchorY, L.braceAnchorZ], {
    role: 'stabilizer_brace',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 40] },
    defaultOpenRatio: openAmount
  }));
  const braceAngleRad = 0.06 + openAmount * 0.50;
  const braceOffset = makeOffsetGroup(bracePivot, 'brace_open_offset', { rot: [braceAngleRad, 0, 0] });

  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.088 * S, 0.092 * S, 0.012 * S, 1, 2.8));
  const braceShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.055 * S, 0.14 * S, 0.012 * S, 2, L.smoothVal));
  const braceHalfW = L.halfW * 0.84;

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const clevis = makeMesh(`brace_clevis_${side}`, clevisGeo, matIron);
    clevis.position.set(sx * braceHalfW, 0, 0.012 * S);
    braceOffset.add(clevis);

    makeStrutBetween(`brace_leg_${side}`, [sx * braceHalfW, 0, 0], [sx * (braceHalfW + 0.06 * S), -L.braceLen, 0], [0.036 * S, 0.032 * S], matDarkWood, {
      embed: 0.02 * S, radialSeg: 8, parent: braceOffset
    });

    const bShoe = makeMesh(`brace_shoe_${side}`, braceShoeGeo, matIron);
    bShoe.position.set(sx * (braceHalfW + 0.06 * S), -L.braceLen, 0);
    braceOffset.add(bShoe);
  }
  clevisGeo.dispose();
  braceShoeGeo.dispose();

  makeStrutBetween('brace_crossbar_mid', [-braceHalfW - 0.03 * S, -L.braceLen * 0.55, 0], [braceHalfW + 0.03 * S, -L.braceLen * 0.55, 0], [0.026 * S, 0.026 * S], matWood, {
    embed: 0.02 * S, radialSeg: 8, parent: braceOffset
  });
  makeStrutBetween('brace_crossbar_low', [-braceHalfW - 0.05 * S, -L.braceLen * 0.86, 0], [braceHalfW + 0.05 * S, -L.braceLen * 0.86, 0], [0.024 * S, 0.024 * S], matIron, {
    embed: 0.02 * S, radialSeg: 8, parent: braceOffset
  });

  // 5. Side Ratchet Release Lever (lever_pivot — Canonical hinge_mechanism joint + focal affordance)
  const leverX = L.halfW + L.railW * 0.5 + 0.022 * S;
  const quadrantGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, -0.08 * S], [0.095 * S, -0.055 * S], [0.115 * S, 0.025 * S], [0.065 * S, 0.095 * S], [0, 0.08 * S]],
    0.022 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const quadrant = makeMesh('ratchet_quadrant', quadrantGeo, matIron);
  quadrant.position.set(leverX - 0.012 * S, L.leverAnchorY, L.leverAnchorZ);
  animGroup.add(quadrant);
  quadrantGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverX + 0.012 * S, L.leverAnchorY, L.leverAnchorZ], {
    role: 'lock_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 15] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 0.78, 0, 0] });

  const leverHubGeo = new THREE.CylinderGeometry(0.028 * S, 0.028 * S, 0.044 * S, 10);
  leverHubGeo.rotateZ(Math.PI * 0.5);
  leverOffset.add(makeMesh('lever_hub', leverHubGeo, matBrass));
  leverHubGeo.dispose();

  makeStrutBetween('lever_arm', [0.012 * S, 0, 0], [0.016 * S, 0.24 * S, 0.06 * S], [0.014 * S, 0.012 * S], matIron, {
    embed: 0.015 * S, radialSeg: 8, parent: leverOffset
  });

  const knobGeo = makeLatheProfile([
    [0, -0.042 * S], [0.026 * S, -0.036 * S], [0.032 * S, 0], [0.026 * S, 0.036 * S], [0, 0.042 * S]
  ], 12);
  const leverKnob = markNamedPart(makeMesh('lever_grip_knob', knobGeo, matBanner));
  leverKnob.position.set(0.016 * S, 0.255 * S, 0.064 * S);
  leverKnob.rotation.x = 0.24;
  leverOffset.add(leverKnob);
  knobGeo.dispose();

  const leverGem = makeMesh('lever_signal_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0))), matEmber, false);
  leverGem.position.set(0.016 * S, 0.298 * S, 0.074 * S);
  leverOffset.add(leverGem);

  // 6. Structure Knob Branch: Optional Assault Pavise Mantle Shield + Heraldic Decal + Hanging Siege Lantern
  if (hasPaviseShield) {
    const paviseCenterS = (L.paviseBotS + L.paviseTopS) * 0.5;
    const paviseZ = L.railD * 0.5 + L.paviseThick * 0.5 + 0.032 * S;

    const paviseBodyGeo = makeRoundedBox(L.paviseW, L.paviseH, L.paviseThick, 0.016 * S, {
      segments: 2, smoothness: L.smoothVal, taper: 0.94
    });
    const paviseMesh = markNamedPart(makeMesh('assault_pavise_shield', paviseBodyGeo, matDarkWood));
    paviseMesh.position.set(0, paviseCenterS, paviseZ);
    ladderFrame.add(paviseMesh);
    paviseBodyGeo.dispose();

    const hBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.paviseW + 0.018 * S, 0.048 * S, L.paviseThick + 0.014 * S, 0.008 * S, 1, 2.8));
    for (const [idx, oy] of [[1, -L.paviseH * 0.38], [2, L.paviseH * 0.38]]) {
      const band = makeMesh(`pavise_rim_band_${idx}`, hBandGeo, matIron);
      band.position.set(0, paviseCenterS + oy, paviseZ);
      ladderFrame.add(band);

      for (const sx of [-1, 0, 1]) {
        const riv = makeMesh(`pavise_rivet_${idx}_${sx + 2}`, rivetGeo, matBrass);
        riv.position.set(sx * L.paviseW * 0.36, paviseCenterS + oy, paviseZ + L.paviseThick * 0.5 + 0.011 * S);
        ladderFrame.add(riv);
      }
    }
    hBandGeo.dispose();

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      makeStrutBetween(`pavise_bracket_${side}_top`, [sx * L.halfW, paviseCenterS + L.paviseH * 0.28, L.railD * 0.25], [sx * L.halfW, paviseCenterS + L.paviseH * 0.28, paviseZ], [0.022 * S, 0.022 * S], matIron, {
        embed: 0.018 * S, radialSeg: 8, parent: ladderFrame
      });
      makeStrutBetween(`pavise_bracket_${side}_bot`, [sx * L.halfW, paviseCenterS - L.paviseH * 0.28, L.railD * 0.25], [sx * L.halfW, paviseCenterS - L.paviseH * 0.28, paviseZ], [0.022 * S, 0.022 * S], matIron, {
        embed: 0.018 * S, radialSeg: 8, parent: ladderFrame
      });
    }

    const matHeraldry = makeCanvasDecal('mat_siege_heraldry_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#522026';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 14;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, 42);
      ctx2d.lineTo(w - 48, h * 0.52);
      ctx2d.lineTo(w * 0.5, h - 42);
      ctx2d.lineTo(48, h * 0.52);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.strokeStyle = '#F2C96B';
      ctx2d.lineWidth = 8;
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFF2CC';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('VII', w * 0.5, h * 0.52, w - 96);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.16 });

    mountSurfaceDecal('pavise_heraldry_crest', paviseMesh, matHeraldry, [L.paviseW * 0.62, L.paviseH * 0.62], {
      face: '+z',
      surfaceOffset: 0.005 * S,
      parent: ladderFrame
    });

    // Asymmetric Hero Accent: Hanging Iron Siege Lantern on Right Rail (-X)
    const lanternS = L.railLen * 0.60;
    const lanternWorldY = L.footH + lanternS * L.cosLean;
    const lanternWorldZ = lanternS * L.sinLean;
    const armOutX = -(L.halfW + L.railW * 0.5 + 0.19 * S);

    makeStrutBetween('lantern_bracket_arm', [-(L.halfW + L.railW * 0.35), lanternWorldY + 0.09 * S, lanternWorldZ], [armOutX, lanternWorldY + 0.09 * S, lanternWorldZ], [0.016 * S, 0.014 * S], matIron, {
      embed: 0.016 * S, radialSeg: 8, parent: animGroup
    });
    makeStrutBetween('lantern_bracket_stay', [-(L.halfW + L.railW * 0.35), lanternWorldY - 0.06 * S, lanternWorldZ], [armOutX + 0.04 * S, lanternWorldY + 0.08 * S, lanternWorldZ], [0.013 * S, 0.013 * S], matIron, {
      embed: 0.016 * S, radialSeg: 8, parent: animGroup
    });
    makeStrutBetween('lantern_hang_chain', [armOutX, lanternWorldY + 0.09 * S, lanternWorldZ], [armOutX, lanternWorldY - 0.02 * S, lanternWorldZ], [0.010 * S, 0.010 * S], matBrass, {
      embed: 0.010 * S, radialSeg: 6, parent: animGroup
    });

    const lanternCapGeo = makeLatheProfile([
      [0, 0.11 * S], [0.032 * S, 0.095 * S], [0.088 * S, 0.055 * S], [0.092 * S, 0.040 * S],
      [0.068 * S, 0.038 * S], [0, 0.038 * S]
    ], 8);
    const lanternBaseGeo = makeLatheProfile([
      [0, -0.105 * S], [0.066 * S, -0.098 * S], [0.078 * S, -0.078 * S], [0, -0.078 * S]
    ], 8);
    const lanternGlassGeo = new THREE.CylinderGeometry(0.064 * S, 0.058 * S, 0.125 * S, 8);
    const emberCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));

    const lanternGrp = makeGroup('siege_lantern_assembly');
    lanternGrp.position.set(armOutX, lanternWorldY - 0.11 * S, lanternWorldZ);
    animGroup.add(lanternGrp);

    lanternGrp.add(markNamedPart(makeMesh('lantern_hood', lanternCapGeo, matIron)));
    lanternGrp.add(makeMesh('lantern_base', lanternBaseGeo, matIron));
    const lGlass = makeMesh('lantern_glass', lanternGlassGeo, matGlass, false);
    lGlass.position.set(0, -0.020 * S, 0);
    lanternGrp.add(lGlass);
    const lEmber = markNamedPart(makeMesh('lantern_ember_core', emberCoreGeo, matEmber, false));
    lEmber.position.set(0, -0.022 * S, 0);
    lanternGrp.add(lEmber);

    for (let k = 0; k < 4; k++) {
      const a = (k * Math.PI) * 0.5 + Math.PI * 0.25;
      makeStrutBetween(`lantern_rib_${k + 1}`, [Math.cos(a) * 0.068 * S, 0.042 * S, Math.sin(a) * 0.068 * S], [Math.cos(a) * 0.062 * S, -0.082 * S, Math.sin(a) * 0.062 * S], [0.008 * S, 0.008 * S], matIron, {
        embed: 0.010 * S, radialSeg: 6, parent: lanternGrp
      });
    }
    lanternCapGeo.dispose();
    lanternBaseGeo.dispose();
    lanternGlassGeo.dispose();
    emberCoreGeo.dispose();
  } else {
    // Compact Raider Silhouette: Coiled Grappling Rope hung on right-rail iron peg
    const pegS = L.railLen * 0.62;
    const pegX = -(L.halfW + L.railW * 0.5 + 0.045 * S);
    makeStrutBetween('rope_peg', [-(L.halfW + L.railW * 0.30), pegS, 0], [pegX - 0.04 * S, pegS, 0], [0.016 * S, 0.014 * S], matIron, {
      embed: 0.016 * S, radialSeg: 8, parent: ladderFrame
    });
    const coilGeo = new THREE.TorusGeometry(0.115 * S, 0.024 * S, 8, 16);
    coilGeo.rotateY(Math.PI * 0.5);
    const ropeCoil = markNamedPart(makeMesh('side_rope_coil', coilGeo, matRope));
    ropeCoil.position.set(pegX, pegS - 0.095 * S, 0);
    ladderFrame.add(ropeCoil);
    coilGeo.dispose();
  }
  rivetGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.footH + (L.railLen - 0.11 * S) * L.cosLean, (L.railLen - 0.11 * S) * L.sinLean + 0.025 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.footH + (L.railLen * 0.44) * L.cosLean, (L.railLen * 0.44) * L.sinLean + L.railD * 0.5 + 0.075 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-(L.halfW + L.railW * 0.5 + 0.19 * S), L.footH + (L.railLen * 0.60) * L.cosLean, (L.railLen * 0.60) * L.sinLean], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addCollider({
    name: 'col_ladder_frame',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.footH + (L.railLen * 0.5) * L.cosLean, (L.railLen * 0.5) * L.sinLean],
    rot: [L.leanRad, 0, 0],
    halfExtents: [L.halfW + L.railW * 0.65, L.railLen * 0.52, L.railD * 0.95],
    layer: 'prop'
  });
  addCollider({
    name: 'col_ladder_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.footH * 0.55, 0.01 * S],
    halfExtents: [L.halfW + 0.10 * S, L.footH * 0.6, 0.18 * S],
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