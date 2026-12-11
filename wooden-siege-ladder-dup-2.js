// Asset: wooden_siege_ladder | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized medieval siege ladder with ground-anchor iron shoes, hand-hewn rungs,
// rear diagonal bracing, articulated wall-grappling hooks, heraldic buckler, lantern, and skinned pennant.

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
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'climbable_prop', 'siege_equipment', 'customizable_colorway'],
  sceneTags: ['dungeon', 'medieval', 'siege', 'ladder', 'wood', 'fortress', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top parapet crossbar anchor for banners, grappling lines, or climb-off markers',
    slot_1: 'Upper right rail jib mount for hanging lanterns, torches, or signal bells',
    slot_2: 'Lower front brace anchor for supply packs, coils of rope, or siege satchels'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ironbound_oak',
      options: ['ironbound_oak', 'charred_siege', 'royal_vanguard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ladderHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.4,
      min: 2.6,
      max: 4.4,
      step: 0.2
    },
    hasGrapplingHooks: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasShieldAndLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Ironbound Siege Ladder',
      values: { colorway: 'ironbound_oak', accentColor: '', ladderHeight: 3.4, hasGrapplingHooks: true, hasShieldAndLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Short Stripped Assault Ladder',
      values: { colorway: 'charred_siege', accentColor: '', ladderHeight: 2.6, hasGrapplingHooks: false, hasShieldAndLantern: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Vanguard Wall-Scaler',
      values: { colorway: 'royal_vanguard', accentColor: '', ladderHeight: 4.4, hasGrapplingHooks: true, hasShieldAndLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Raid Ember Ladder',
      values: { colorway: 'charred_siege', accentColor: '#FF9E2C', ladderHeight: 3.6, hasGrapplingHooks: true, hasShieldAndLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Hooked Vanguard Ladder',
      values: { colorway: 'royal_vanguard', accentColor: '#C93B4B', ladderHeight: 3.8, hasGrapplingHooks: true, hasShieldAndLantern: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'battering_ram_cart',
    'castle_wood_barricade',
    'iron_brazier_stand',
    'wooden_supply_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeLatheProfile, makeSubdividedSheet,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    bindAutoSkinByAxis,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ironbound_oak', 'charred_siege', 'royal_vanguard'], 'ironbound_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ladderHeight = clamp(options.ladderHeight, 2.6, 4.4, 3.4);
  const hasGrapplingHooks = options.hasGrapplingHooks !== undefined ? Boolean(options.hasGrapplingHooks) : true;
  const hasShieldAndLantern = options.hasShieldAndLantern !== undefined ? Boolean(options.hasShieldAndLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, ladderHeight, hasGrapplingHooks, hasShieldAndLantern, nightMode, scale: scaleVal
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
    ironbound_oak:  { wood: '#8E5E36', rung: '#A67549', iron: '#3B424D', brass: '#D4A24C', rope: '#C9AE7E', cloth: '#B8333E', glow: '#FF9E2C' },
    charred_siege:  { wood: '#5A4030', rung: '#73543E', iron: '#2C313A', brass: '#B68942', rope: '#A68E68', cloth: '#52433B', glow: '#FF7A1A' },
    royal_vanguard: { wood: '#7C4F2B', rung: '#9B6C43', iron: '#444D5B', brass: '#E2B44F', rope: '#D4BC8E', cloth: '#2F5EB8', glow: '#FFB833' }
  };
  const pal = PALETTES[colorway] || PALETTES.ironbound_oak;
  const clothHex = resolveHex(accentColor, pal.cloth);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const leanRad = 0.21;
  const ladderLen = ladderHeight * S;
  const ladderW = 0.68 * S;
  const railHalfX = ladderW * 0.5;
  const railW = 0.082 * S;
  const railD = 0.115 * S;
  const shoeH = 0.052 * S;
  const shoeD = 0.22 * S;
  const shoeW = railW + 0.044 * S;
  const leanBaseZ = ladderLen * Math.sin(leanRad) * 0.5;
  const topY = shoeH * 0.6 + ladderLen * Math.cos(leanRad);
  const rungCount = Math.max(6, Math.round(ladderHeight / 0.36));
  const rRung = 0.025 * S;
  const rRivet = 0.011 * S;
  const rRope = 0.011 * S;
  const rHookBar = 0.022 * S;
  const rLantern = 0.072 * S;
  const rCore = 0.032 * S;

  const L = strictLayout({
    S, leanRad, ladderLen, ladderW, railHalfX, railW, railD,
    shoeH, shoeD, shoeW, leanBaseZ, topY, rungCount,
    rRung, rRivet, rRope, rHookBar, rLantern, rCore,
    hasGrapplingHooks, hasShieldAndLantern
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matWood = makeMat('mat_ladder_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matRung = makeMat('mat_ladder_rung', 'wood_natural', {
    color: pal.rung, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_ladder_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.55, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_ladder_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRope = makeMat('mat_ladder_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.0, microKind: 'woven_basket'
  });
  const matBanner = makeMat('mat_ladder_banner', 'cloth_accent', {
    color: clothHex, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFE9C2', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ironbound_oak;
    const cHex = rHex(applied.accentColor, p.cloth);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ladder_wood) matByName.mat_ladder_wood.color.set(p.wood);
    if (matByName.mat_ladder_rung) matByName.mat_ladder_rung.color.set(p.rung);
    if (matByName.mat_ladder_iron) matByName.mat_ladder_iron.color.set(p.iron);
    if (matByName.mat_ladder_brass) matByName.mat_ladder_brass.color.set(p.brass);
    if (matByName.mat_ladder_rope) matByName.mat_ladder_rope.color.set(p.rope);
    if (matByName.mat_ladder_banner) matByName.mat_ladder_banner.color.set(cHex);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.24);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.65);
    }
  });

  // Ground-planted iron anchor shoes (world-level, flat on y = 0)
  const shoeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shoeW, L.shoeH, L.shoeD, 0.012 * S, 2, smoothVal));
  const shoeCradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shoeW - 0.008 * S, 0.13 * S, L.railD + 0.036 * S, 0.012 * S, 2, smoothVal));
  const spurGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0.0, 0.0], [-0.105 * S, 0.0], [-0.075 * S, 0.045 * S], [0.0, 0.078 * S]],
    0.028 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const shoeBase = markNamedPart(makeMesh(`base_shoe_${tag}`, shoeBaseGeo, matIron));
    shoeBase.position.set(sx * L.railHalfX, L.shoeH * 0.5, L.leanBaseZ);
    animGroup.add(shoeBase);

    const cradle = makeMesh(`base_cradle_${tag}`, shoeCradleGeo, matIron);
    cradle.position.set(sx * L.railHalfX, L.shoeH + 0.048 * S, L.leanBaseZ - 0.012 * S);
    cradle.rotation.x = -L.leanRad;
    animGroup.add(cradle);

    const spur = makeMesh(`base_spur_${tag}`, spurGeo, matIron);
    spur.position.set(sx * L.railHalfX, 0.002 * S, L.leanBaseZ - L.shoeD * 0.42);
    animGroup.add(spur);
  }
  shoeBaseGeo.dispose();
  shoeCradleGeo.dispose();
  spurGeo.dispose();

  // Ground iron tie-bar linking the two base shoes
  const tieBar = makeStrutBetween(
    'base_tie_bar',
    [-L.railHalfX, L.shoeH * 0.55, L.leanBaseZ],
    [L.railHalfX, L.shoeH * 0.55, L.leanBaseZ],
    [0.018 * S, 0.018 * S],
    matIron,
    { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(tieBar);

  // Tilted ladder structural frame anchored inside the iron shoes
  const ladderFrame = makeOffsetGroup(animGroup, 'ladder_lean_frame', {
    rot: [-L.leanRad, 0, 0],
    pos: [0, L.shoeH * 0.6, L.leanBaseZ]
  });

  // Primary twin tapered oak side rails
  const railGeo = makeRoundedBox(L.railW, L.ladderLen, L.railD, 0.018 * S, 2, smoothVal, 0.91);
  for (const sx of [-1, 1]) {
    const rail = markNamedPart(makeMesh(`side_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matWood));
    rail.position.set(sx * L.railHalfX, L.ladderLen * 0.5, 0);
    ladderFrame.add(rail);
  }
  railGeo.dispose();

  // Hand-hewn wooden rungs with subtle micro-tilts & alternating rope lashings
  const rungSpan = L.ladderW - L.railW * 0.55;
  const rungStartY = 0.28 * S;
  const rungEndY = L.ladderLen - 0.26 * S;
  const rungStepY = (rungEndY - rungStartY) / Math.max(1, L.rungCount - 1);
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  const lashPts = [];
  const lashSegs = 12;
  for (let k = 0; k < lashSegs; k++) {
    const ang = (k / lashSegs) * Math.PI * 2;
    lashPts.push([
      0,
      Math.cos(ang) * (L.railD * 0.54 + L.rRope * 0.5),
      Math.sin(ang) * (L.railD * 0.54 + L.rRope * 0.5)
    ]);
  }
  const ropeCollarGeo = makeTaperedTube(lashPts, L.rRope, 14, 6, { closed: true, profile: 'round' });

  for (let i = 0; i < L.rungCount; i++) {
    const ry = rungStartY + i * rungStepY;
    const rungPts = [
      [-rungSpan * 0.52, 0, 0],
      [-rungSpan * 0.22, 0.003 * S, 0],
      [0, 0.004 * S, 0],
      [rungSpan * 0.22, 0.003 * S, 0],
      [rungSpan * 0.52, 0, 0]
    ];
    const rungRadii = [L.rRung * 0.92, L.rRung * 1.06, L.rRung * 1.12, L.rRung * 1.06, L.rRung * 0.92];
    const rungGeo = makeTaperedTube(rungPts, rungRadii, 10, 8, { capEnds: true });
    const rungMesh = makeMesh(`ladder_rung_${i + 1}`, rungGeo, matRung);
    rungMesh.position.set(0, ry, 0.006 * S);
    rungMesh.rotation.z = (rand() - 0.5) * 0.032;
    rungMesh.rotation.y = (rand() - 0.5) * 0.025;
    ladderFrame.add(rungMesh);
    rungGeo.dispose();

    // Alternate rope lashings and iron dowel pins along the rails
    if (i % 2 === 1 && i < L.rungCount - 1) {
      for (const sx of [-1, 1]) {
        const lash = makeMesh(`rung_lashing_${i + 1}_${sx > 0 ? 'l' : 'r'}`, ropeCollarGeo, matRope);
        lash.position.set(sx * (L.railHalfX - L.railW * 0.44), ry, 0);
        lash.rotation.y = sx * 0.14;
        ladderFrame.add(lash);
      }
    } else {
      for (const sx of [-1, 1]) {
        const pin = makeMesh(`rung_pin_${i + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matIron);
        pin.position.set(sx * (L.railHalfX + L.railW * 0.48), ry, 0.006 * S);
        ladderFrame.add(pin);
      }
    }
  }
  ropeCollarGeo.dispose();

  // Iron reinforcement bands along both side rails (bottom, mid, upper)
  const strapFracList = [0.16, 0.50, 0.86];
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW + 0.024 * S, 0.072 * S, L.railD + 0.024 * S, 0.010 * S, 1, 2.8));
  for (const [sIdx, frac] of strapFracList.entries()) {
    const sy = L.ladderLen * frac;
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const strap = makeMesh(`rail_strap_${sIdx + 1}_${tag}`, strapGeo, matIron);
      strap.position.set(sx * L.railHalfX, sy, 0);
      ladderFrame.add(strap);

      const frontStud = makeMesh(`strap_rivet_f_${sIdx + 1}_${tag}`, rivetGeo, matBrass);
      frontStud.position.set(sx * L.railHalfX, sy, L.railD * 0.5 + 0.014 * S);
      ladderFrame.add(frontStud);

      const backStud = makeMesh(`strap_rivet_b_${sIdx + 1}_${tag}`, rivetGeo, matBrass);
      backStud.position.set(sx * L.railHalfX, sy, -(L.railD * 0.5 + 0.014 * S));
      ladderFrame.add(backStud);
    }
  }
  strapGeo.dispose();

  // Lower front timber strengthening plaque + stenciled siege company decal
  const plaqueW = L.ladderW - L.railW * 0.85;
  const plaqueH = 0.22 * S;
  const plaqueD = 0.032 * S;
  const plaqueGeo = makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.008 * S, 1, 2.5);
  const plaqueMesh = markNamedPart(makeMesh('lower_siege_plaque', plaqueGeo, matWood));
  plaqueMesh.position.set(0, L.ladderLen * 0.16, L.railD * 0.34);
  ladderFrame.add(plaqueMesh);
  plaqueGeo.dispose();

  const matUnitDecal = makeCanvasDecal('mat_siege_unit_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B1F16';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#F2D28B';
    ctx2d.font = 'bold 54px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VII LEGION', w * 0.5, h * 0.52, w - 48);
  }, { width: 256, height: 128, roughness: 0.45, metalness: 0.15 });
  mountSurfaceDecal('siege_unit_stencil', plaqueMesh, matUnitDecal, [plaqueW * 0.78, plaqueH * 0.72], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: ladderFrame
  });

  // Back-3/4 structural detail: staggered diagonal timber X-braces (zero Z-fighting)
  const braceLowY = L.ladderLen * 0.18;
  const braceMidY = L.ladderLen * 0.50;
  const braceHighY = L.ladderLen * 0.82;
  const braceZ1 = -(L.railD * 0.34);
  const braceZ2 = -(L.railD * 0.48);

  makeStrutBetween(
    'rear_brace_low_a',
    [-L.railHalfX + L.railW * 0.25, braceLowY, braceZ1],
    [L.railHalfX - L.railW * 0.25, braceMidY, braceZ1],
    [0.019 * S, 0.019 * S],
    matRung,
    { embed: 0.022 * S, radialSeg: 6, parent: ladderFrame }
  );
  makeStrutBetween(
    'rear_brace_low_b',
    [L.railHalfX - L.railW * 0.25, braceLowY, braceZ2],
    [-L.railHalfX + L.railW * 0.25, braceMidY, braceZ2],
    [0.019 * S, 0.019 * S],
    matRung,
    { embed: 0.022 * S, radialSeg: 6, parent: ladderFrame }
  );
  makeStrutBetween(
    'rear_brace_high_a',
    [-L.railHalfX + L.railW * 0.25, braceMidY, braceZ1],
    [L.railHalfX - L.railW * 0.25, braceHighY, braceZ1],
    [0.018 * S, 0.018 * S],
    matRung,
    { embed: 0.022 * S, radialSeg: 6, parent: ladderFrame }
  );

  // Center iron cross-bolt tying the lower X-brace intersection
  const crossBolt = makeMesh('rear_brace_bolt', rivetGeo, matIron);
  crossBolt.position.set(0, (braceLowY + braceMidY) * 0.5, braceZ2 - 0.018 * S);
  ladderFrame.add(crossBolt);

  // Top rail protective iron caps
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW + 0.016 * S, 0.065 * S, L.railD + 0.016 * S, 0.012 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`rail_top_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matIron);
    cap.position.set(sx * L.railHalfX, L.ladderLen + 0.012 * S, 0);
    ladderFrame.add(cap);
  }
  capGeo.dispose();

  // Structure Knob 1: Articulated Forged-Iron Wall-Grappling Hooks
  let hooksPivot = null;
  if (L.hasGrapplingHooks) {
    hooksPivot = markNamedPart(mountPivotAtLocal('hooks_pivot', ladderFrame, [0, L.ladderLen - 0.04 * S, -L.railD * 0.35], {
      role: 'grappling_hook_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-85, 20] }
    }));
    const hooksOffset = makeOffsetGroup(hooksPivot, 'hooks_rest_offset', { rot: [L.leanRad, 0, 0] });

    const axleBar = makeStrutBetween(
      'hook_axle_bar',
      [-(L.railHalfX + 0.06 * S), 0, 0],
      [L.railHalfX + 0.06 * S, 0, 0],
      [L.rHookBar, L.rHookBar],
      matIron,
      { embed: 0.0, radialSeg: 10, parent: hooksOffset }
    );
    markNamedPart(axleBar);

    const hookPts = [
      [0.02 * S, -0.028 * S],
      [0.02 * S, 0.036 * S],
      [-0.08 * S, 0.145 * S],
      [-0.26 * S, 0.165 * S],
      [-0.37 * S, 0.075 * S],
      [-0.39 * S, -0.095 * S],
      [-0.34 * S, -0.145 * S],
      [-0.315 * S, -0.065 * S],
      [-0.315 * S, 0.045 * S],
      [-0.23 * S, 0.105 * S],
      [-0.10 * S, 0.092 * S],
      [-0.028 * S, -0.028 * S]
    ];
    const hookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      hookPts, 0.036 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.078 * S, 0.078 * S, 0.012 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const hook = markNamedPart(makeMesh(`grappling_hook_${tag}`, hookGeo, matIron));
      hook.position.set(sx * (L.railHalfX - 0.01 * S), 0, 0);
      hooksOffset.add(hook);

      const collar = makeMesh(`hook_collar_${tag}`, collarGeo, matBrass);
      collar.position.set(sx * (L.railHalfX - 0.01 * S), 0, 0);
      hooksOffset.add(collar);
    }
    hookGeo.dispose();
    collarGeo.dispose();
  }

  // Structure Knob 2: Asymmetric Hero Focal Accents (Heraldic Shield + Hanging Siege Lantern + Skinned Pennant)
  if (L.hasShieldAndLantern) {
    // Upper-left (+X) mounted wooden & brass heraldic siege buckler
    const shieldY = L.ladderLen * 0.72;
    const shieldHostX = L.railHalfX + L.railW * 0.55;
    const shieldPts = [
      [-0.18 * S, 0.22 * S],
      [0.18 * S, 0.22 * S],
      [0.19 * S, 0.02 * S],
      [0.12 * S, -0.15 * S],
      [0, -0.25 * S],
      [-0.12 * S, -0.15 * S],
      [-0.19 * S, 0.02 * S]
    ];
    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      shieldPts, 0.036 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }
    ));
    const shieldMesh = markNamedPart(makeMesh('siege_heraldic_shield', shieldGeo, matWood));
    shieldMesh.position.set(shieldHostX + 0.035 * S, shieldY, 0.02 * S);
    shieldMesh.rotation.y = Math.PI * 0.5;
    ladderFrame.add(shieldMesh);
    shieldGeo.dispose();

    const bossGeo = makeLatheProfile([
      [0, 0], [0.058 * S, 0], [0.055 * S, 0.012 * S], [0.036 * S, 0.036 * S], [0.014 * S, 0.048 * S], [0, 0.052 * S]
    ], 14);
    const bossMesh = makeMesh('shield_center_boss', bossGeo, matBrass);
    bossMesh.rotation.z = -Math.PI * 0.5;
    bossMesh.position.set(shieldHostX + 0.054 * S, shieldY, 0.02 * S);
    ladderFrame.add(bossMesh);
    bossGeo.dispose();

    const matShieldDecal = makeCanvasDecal('mat_shield_crest_decal', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
        bgColor: '#2B1D14',
        primaryColor: clothHex,
        accentColor: pal.brass,
        transparentBg: false
      });
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.18 });
    mountSurfaceDecal('shield_front_heraldry', shieldMesh, matShieldDecal, [0.24 * S, 0.28 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: ladderFrame
    });

    makeStrutBetween(
      'shield_bracket_top',
      [L.railHalfX, shieldY + 0.09 * S, 0],
      [shieldHostX + 0.028 * S, shieldY + 0.09 * S, 0.02 * S],
      [0.014 * S, 0.014 * S],
      matIron,
      { embed: 0.018 * S, radialSeg: 6, parent: ladderFrame }
    );
    makeStrutBetween(
      'shield_bracket_bot',
      [L.railHalfX, shieldY - 0.09 * S, 0],
      [shieldHostX + 0.028 * S, shieldY - 0.09 * S, 0.02 * S],
      [0.014 * S, 0.014 * S],
      matIron,
      { embed: 0.018 * S, radialSeg: 6, parent: ladderFrame }
    );

    // Skinned war pennant hanging from upper-left spear rod
    const rodY = L.ladderLen * 0.90;
    const rodEndX = L.railHalfX + 0.34 * S;
    makeStrutBetween(
      'pennant_spear_rod',
      [L.railHalfX - 0.02 * S, rodY, 0.01 * S],
      [rodEndX, rodY, 0.01 * S],
      [0.014 * S, 0.011 * S],
      matIron,
      { embed: 0.015 * S, radialSeg: 8, parent: ladderFrame }
    );
    const finialGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0.018 * S], [0.014 * S, 0.055 * S], [0, 0.095 * S]
    ], 10);
    const finialMesh = makeMesh('pennant_finial', finialGeo, matBrass);
    finialMesh.rotation.z = -Math.PI * 0.5;
    finialMesh.position.set(rodEndX - 0.005 * S, rodY, 0.01 * S);
    ladderFrame.add(finialMesh);
    finialGeo.dispose();

    const flagW = 0.24 * S;
    const flagH = 0.48 * S;
    const flagGeo = makeSubdividedSheet(flagW, flagH, 0.006 * S, {
      segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.35,
      curveZ: 0.04 * S, pleatAmp: 0.014 * S, pleatCount: 2, centered: false
    });
    const flagRig = bindAutoSkinByAxis('siege_pennant', flagGeo, matBanner, {
      boneCount: 3, bonePrefix: 'flag_', axis: 'y', invert: true, pinRoot: true, parent: ladderFrame, shadow: true
    });
    flagRig.group.position.set(L.railHalfX + 0.17 * S, rodY - 0.006 * S, 0.01 * S);
    flagRig.mesh.receiveShadow = false;
    markNamedPart(flagRig.group);
    flagGeo.dispose();

    // Upper-right (-X) wrought-iron jib arm + hanging siege lantern
    const jibY = L.ladderLen * 0.80;
    const jibArmPts = [
      [-L.railHalfX, jibY, 0],
      [-(L.railHalfX + 0.14 * S), jibY + 0.05 * S, 0.03 * S],
      [-(L.railHalfX + 0.28 * S), jibY + 0.02 * S, 0.04 * S]
    ];
    const jibGeo = makeTaperedTube(jibArmPts, [0.016 * S, 0.014 * S, 0.012 * S], 10, 8, { capEnds: true });
    const jibMesh = markNamedPart(makeMesh('lantern_jib_arm', jibGeo, matIron));
    ladderFrame.add(jibMesh);
    jibGeo.dispose();

    makeStrutBetween(
      'lantern_jib_brace',
      [-L.railHalfX, jibY - 0.14 * S, 0],
      [-(L.railHalfX + 0.15 * S), jibY + 0.035 * S, 0.03 * S],
      [0.011 * S, 0.011 * S],
      matIron,
      { embed: 0.015 * S, radialSeg: 6, parent: ladderFrame }
    );

    const lanternHookX = -(L.railHalfX + 0.27 * S);
    const lanternHookY = jibY + 0.015 * S;
    const lanternHang = makeOffsetGroup(ladderFrame, 'siege_lantern_hang', {
      rot: [L.leanRad, 0, 0],
      pos: [lanternHookX, lanternHookY, 0.04 * S]
    });

    makeStrutBetween(
      'lantern_chain_link',
      [0, 0.01 * S, 0],
      [0, -0.075 * S, 0],
      [0.008 * S, 0.008 * S],
      matIron,
      { embed: 0.008 * S, radialSeg: 6, parent: lanternHang }
    );

    const capProfile = [
      [0, 0.078 * S], [0.022 * S, 0.068 * S], [0.055 * S, 0.032 * S],
      [L.rLantern * 1.15, 0.008 * S], [L.rLantern * 1.15, 0], [0, 0]
    ];
    const lanternCapGeo = makeLatheProfile(capProfile, 12);
    const lanternCap = markNamedPart(makeMesh('siege_lantern_cap', lanternCapGeo, matIron));
    lanternCap.position.set(0, -0.145 * S, 0);
    lanternHang.add(lanternCap);
    lanternCapGeo.dispose();

    const baseProfile = [
      [0, 0], [L.rLantern * 1.05, 0], [L.rLantern * 0.92, -0.036 * S],
      [0.032 * S, -0.052 * S], [0, -0.056 * S]
    ];
    const lanternBaseGeo = makeLatheProfile(baseProfile, 12);
    const lanternBase = makeMesh('siege_lantern_base', lanternBaseGeo, matIron);
    lanternBase.position.set(0, -0.285 * S, 0);
    lanternHang.add(lanternBase);
    lanternBaseGeo.dispose();

    // Glowing flame core inside translucent glass cylinder
    const coreGeo = makeLatheProfile([
      [0, -0.038 * S], [L.rCore * 0.85, -0.028 * S], [L.rCore, 0.002 * S],
      [L.rCore * 0.58, 0.036 * S], [0, 0.056 * S]
    ], 10);
    const coreMesh = markNamedPart(makeMesh('siege_lantern_core', coreGeo, matCore, false));
    coreMesh.position.set(0, -0.228 * S, 0);
    lanternHang.add(coreMesh);
    coreGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, -0.068 * S], [L.rLantern * 0.82, -0.068 * S],
      [L.rLantern * 0.88, 0], [L.rLantern * 0.82, 0.068 * S], [0, 0.068 * S]
    ], 12);
    const glassMesh = makeMesh('siege_lantern_glass', glassGeo, matGlass, false);
    glassMesh.position.set(0, -0.215 * S, 0);
    lanternHang.add(glassMesh);
    glassGeo.dispose();

    for (let c = 0; c < 4; c++) {
      const ang = (c / 4) * Math.PI * 2 + Math.PI * 0.25;
      const cx = Math.cos(ang) * L.rLantern * 0.96;
      const cz = Math.sin(ang) * L.rLantern * 0.96;
      makeStrutBetween(
        `lantern_cage_bar_${c + 1}`,
        [cx, -0.145 * S, cz],
        [cx, -0.285 * S, cz],
        [0.007 * S, 0.007 * S],
        matIron,
        { embed: 0.010 * S, radialSeg: 6, parent: lanternHang }
      );
    }
  }
  rivetGeo.dispose();

  // Sockets
  addSocket('top_stack', hooksPivot || ladderFrame, [0, hooksPivot ? 0.08 * S : L.ladderLen, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', ladderFrame, [-(L.railHalfX + 0.27 * S), L.ladderLen * 0.80, 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_2', ladderFrame, [0, L.ladderLen * 0.26, L.railD * 0.55], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  // Low-poly analytical OBB colliders (angled frame + flat ground shoes)
  addCollider({
    name: 'col_ladder_frame',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.topY * 0.5, 0],
    rot: [-L.leanRad, 0, 0],
    halfExtents: [L.ladderW * 0.55, L.ladderLen * 0.5, L.railD * 0.85],
    layer: 'prop'
  });
  addCollider({
    name: 'col_ladder_base_shoes',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.shoeH * 0.75, L.leanBaseZ],
    halfExtents: [L.ladderW * 0.60, L.shoeH * 0.75, L.shoeD * 0.55],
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