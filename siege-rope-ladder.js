// Asset: siege_rope_ladder | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'siege_rope_ladder',
  name: 'Siege Rope Ladder',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'climbable_prop', 'wall_grapple', 'customizable_colorway'],
  sceneTags: ['dungeon', 'siege', 'ladder', 'rope', 'medieval', 'grapple', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_anchor: 'Upper grappling hook crest for parapet attachment or banner snaps',
    climb_entry: 'Lower front climber entry point for IK foot alignment or ground markers',
    lantern_hook: 'Side iron bracket anchor for hanging lanterns or climbing gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'iron_oak',
      options: ['iron_oak', 'royal_siege', 'dwarven_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ladderHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.0,
      min: 2.2,
      max: 3.8,
      step: 0.2
    },
    rungCount: {
      type: 'integer',
      group: 'structure',
      default: 7,
      min: 5,
      max: 9,
      step: 1
    },
    hasSiegeGear: {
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
      values: { colorway: 'iron_oak', accentColor: '', ladderHeight: 3.0, rungCount: 7, hasSiegeGear: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Short Assault Ladder',
      values: { colorway: 'iron_oak', accentColor: '', ladderHeight: 2.2, rungCount: 5, hasSiegeGear: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Rampart Scaler',
      values: { colorway: 'royal_siege', accentColor: '', ladderHeight: 3.8, rungCount: 9, hasSiegeGear: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Raid Lantern Ladder',
      values: { colorway: 'dwarven_bronze', accentColor: '#FF9E2C', ladderHeight: 3.2, rungCount: 8, hasSiegeGear: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Stripped Scouts Ladder',
      values: { colorway: 'royal_siege', accentColor: '#00E5FF', ladderHeight: 2.6, rungCount: 6, hasSiegeGear: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'siege_battering_ram',
    'medieval_grappling_hook',
    'castle_wall_torch',
    'ironbound_supply_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['iron_oak', 'royal_siege', 'dwarven_bronze'], 'iron_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ladderHeight = clamp(options.ladderHeight, 2.2, 3.8, 3.0);
  const rungCount = clampInt(options.rungCount, 5, 9, 7);
  const hasSiegeGear = options.hasSiegeGear !== undefined ? Boolean(options.hasSiegeGear) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, ladderHeight, rungCount, hasSiegeGear, nightMode, scale: scaleVal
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
    iron_oak:       { wood: '#8B5E38', rope: '#C9A978', iron: '#3E4652', brass: '#D4A24C', cloth: '#B83846', glow: '#FF9E2C' },
    royal_siege:    { wood: '#70492B', rope: '#D6BE96', iron: '#4B5563', brass: '#E2B44F', cloth: '#2F6FD6', glow: '#00E5FF' },
    dwarven_bronze: { wood: '#5C3D26', rope: '#B89464', iron: '#353A44', brass: '#C88442', cloth: '#3B8C5A', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.iron_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = ladderHeight * S;
  const ropeHalfSpan = 0.25 * S;
  const rRope = 0.022 * S;
  const rungHalfW = 0.34 * S;
  const rungH = 0.056 * S;
  const rungD = 0.052 * S;
  const footBarW = 0.78 * S;
  const footBarH = 0.088 * S;
  const footBarD = 0.105 * S;
  const topBarW = 0.80 * S;
  const topBarH = 0.095 * S;
  const topBarD = 0.092 * S;
  const topBarY = totalH - 0.16 * S;
  const hookReach = 0.40 * S;
  const hookArchH = 0.20 * S;
  const hookDrop = 0.26 * S;
  const rHook = 0.024 * S;
  const standoffLen = 0.13 * S;
  const lanternOutX = 0.17 * S;
  const rLantern = 0.068 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, totalH, ropeHalfSpan, rRope, rungHalfW, rungH, rungD,
    footBarW, footBarH, footBarD, topBarW, topBarH, topBarD, topBarY,
    hookReach, hookArchH, hookDrop, rHook, standoffLen, lanternOutX, rLantern, smooth
  });

  const matWood = makeMat('mat_ladder_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matRope = makeMat('mat_ladder_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'woven_basket'
  });
  const matIron = makeMat('mat_ladder_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_ladder_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCloth = makeMat('mat_ladder_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.iron_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ladder_wood) matByName.mat_ladder_wood.color.set(p.wood);
    if (matByName.mat_ladder_rope) matByName.mat_ladder_rope.color.set(p.rope);
    if (matByName.mat_ladder_iron) matByName.mat_ladder_iron.color.set(p.iron);
    if (matByName.mat_ladder_brass) matByName.mat_ladder_brass.color.set(p.brass);
    if (matByName.mat_ladder_cloth) matByName.mat_ladder_cloth.color.set(p.cloth);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.45);
    }
  });

  // 1. Bottom Weighted Foot Beam & Iron End Caps (grounded at y = 0)
  const footBarGeo = makeRoundedBox(L.footBarW, L.footBarH, L.footBarD, 0.016 * S, 2, L.smooth);
  const footBar = markNamedPart(makeMesh('ladder_foot_beam', footBarGeo, matWood));
  footBar.position.set(0, L.footBarH * 0.5, 0);
  animGroup.add(footBar);
  footBarGeo.dispose();

  const footCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.footBarH + 0.012 * S, L.footBarD + 0.012 * S, 0.012 * S, 1, 2.5));
  const eyeRingGeo = new THREE.TorusGeometry(0.036 * S, 0.011 * S, 8, 14);
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cap = makeMesh(`foot_end_cap_${tag}`, footCapGeo, matIron);
    cap.position.set(sx * (L.footBarW * 0.5 - 0.032 * S), L.footBarH * 0.5 + 0.004 * S, 0);
    animGroup.add(cap);

    const botRing = makeMesh(`foot_anchor_ring_${tag}`, eyeRingGeo, matIron);
    botRing.position.set(sx * L.ropeHalfSpan, L.footBarH + 0.012 * S, 0);
    animGroup.add(botRing);

    const fRivet = makeMesh(`foot_cap_rivet_${tag}`, rivetGeo, matBrass);
    fRivet.position.set(sx * (L.footBarW * 0.5 - 0.032 * S), L.footBarH * 0.54, L.footBarD * 0.5 + 0.008 * S);
    animGroup.add(fRivet);
  }
  footCapGeo.dispose();

  // 2. Top Forged Iron Grappling Crossbar, Twin Curved Barbed Hooks & Heraldic Crest
  const topBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.topBarW, L.topBarH, L.topBarD, 0.016 * S, 2, L.smooth));
  const topBar = markNamedPart(makeMesh('grapple_crossbar', topBarGeo, matIron));
  topBar.position.set(0, L.topBarY, 0);
  animGroup.add(topBar);
  topBarGeo.dispose();

  const collarBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.topBarH + 0.014 * S, L.topBarD + 0.014 * S, 0.010 * S, 1, 2.5));
  const gussetPts = [[-0.03 * S, 0.08 * S], [0.03 * S, 0.08 * S], [0.045 * S, -0.05 * S], [-0.045 * S, -0.05 * S]];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.055 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hx = sx * L.ropeHalfSpan;

    const collar = makeMesh(`top_rope_collar_${tag}`, collarBandGeo, matBrass);
    collar.position.set(hx, L.topBarY, 0);
    animGroup.add(collar);

    const topRing = makeMesh(`top_rope_ring_${tag}`, eyeRingGeo, matIron);
    topRing.position.set(hx, L.topBarY - L.topBarH * 0.55, 0);
    animGroup.add(topRing);

    const gusset = makeMesh(`grapple_gusset_${tag}`, gussetGeo, matIron);
    gusset.position.set(hx, L.topBarY + L.topBarH * 0.52, -0.025 * S);
    animGroup.add(gusset);

    const hookPts = [
      [hx, L.topBarY, 0.01 * S],
      [hx, L.topBarY + L.hookArchH * 0.65, -L.hookReach * 0.14],
      [hx, L.topBarY + L.hookArchH, -L.hookReach * 0.48],
      [hx, L.topBarY + L.hookArchH * 0.72, -L.hookReach * 0.88],
      [hx, L.topBarY - L.hookDrop * 0.35, -L.hookReach],
      [hx, L.topBarY - L.hookDrop, -L.hookReach * 0.86],
      [hx, L.topBarY - L.hookDrop * 0.74, -L.hookReach * 0.64]
    ];
    const hookRadii = [
      L.rHook * 1.15, L.rHook * 1.10, L.rHook * 1.05, L.rHook * 0.96,
      L.rHook * 0.85, L.rHook * 0.55, L.rHook * 0.18
    ];
    const hookGeo = bakeConvexEdgeHighlight(makeTaperedTube(hookPts, hookRadii, 16, 8, {
      profile: 'rect', aspect: 1.35, capEnds: true, normalHint: [0, 1, 0]
    }));
    const hookMesh = markNamedPart(makeMesh(`grapple_hook_${tag}`, hookGeo, matIron));
    animGroup.add(hookMesh);
    hookGeo.dispose();

    const hRivet = makeMesh(`grapple_rivet_${tag}`, rivetGeo, matBrass);
    hRivet.position.set(hx, L.topBarY + 0.01 * S, L.topBarD * 0.5 + 0.010 * S);
    animGroup.add(hRivet);
  }
  collarBandGeo.dispose();
  gussetGeo.dispose();

  const shieldPts = [
    [-0.088 * S, 0.072 * S], [0.088 * S, 0.072 * S],
    [0.074 * S, -0.048 * S], [0, -0.098 * S], [-0.074 * S, -0.048 * S]
  ];
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.026 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const crestPlate = markNamedPart(makeMesh('grapple_crest_plate', crestGeo, matBrass));
  crestPlate.position.set(0, L.topBarY - 0.012 * S, L.topBarD * 0.5 + 0.006 * S);
  animGroup.add(crestPlate);
  crestGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_siege_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F38';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B44F';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E2B44F';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 28);
    ctx2d.lineTo(w * 0.72, h * 0.54);
    ctx2d.lineTo(w * 0.5, h * 0.78);
    ctx2d.lineTo(w * 0.28, h * 0.54);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IV', w * 0.5, h * 0.54, w * 0.65);
  }, { width: 128, height: 128, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('grapple_crest_decal', crestPlate, matCrestDecal, [0.115 * S, 0.115 * S], {
    face: '+z',
    offsetUV: [0, 0.006 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Twin Braided Side Ropes (continuous from foot beam to top crossbar)
  const ropeStartY = L.footBarH * 0.65;
  const ropeEndY = L.topBarY - L.topBarH * 0.35;
  const ropeSamples = 14;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const pts = [];
    for (let i = 0; i <= ropeSamples; i++) {
      const t = i / ropeSamples;
      const py = ropeStartY + (ropeEndY - ropeStartY) * t;
      const swayX = Math.sin(t * Math.PI * 2.0) * 0.007 * S * sx;
      const swayZ = Math.sin(t * Math.PI) * 0.012 * S;
      pts.push([sx * L.ropeHalfSpan + swayX, py, swayZ]);
    }
    const ropeGeo = makeTaperedTube(pts, L.rRope, 18, 8, { profile: 'round', capEnds: true });
    const ropeMesh = markNamedPart(makeMesh(`side_rope_${tag}`, ropeGeo, matRope));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();
  }

  // 4. Sculpted Wooden Rungs, Hemp Lashings, Iron End Ferrules & Rear Wall Standoffs
  const rungMinY = L.footBarH + 0.28 * S;
  const rungMaxY = L.topBarY - 0.28 * S;
  const rungSpanY = rungMaxY - rungMinY;
  const rungGeo = makeRoundedBox(L.rungHalfW * 2, L.rungH, L.rungD, 0.014 * S, 2, L.smooth);
  const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.rungH + 0.012 * S, L.rungD + 0.012 * S, 0.010 * S, 1, 2.4));
  const lashGeo = new THREE.TorusGeometry(L.rungH * 0.62, 0.015 * S, 8, 12);
  const standoffGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.024 * S, L.standoffLen * 0.72],
    [0.028 * S, L.standoffLen * 0.85], [0.018 * S, L.standoffLen], [0, L.standoffLen]
  ], 10);

  let midLeftRungY = rungMinY + rungSpanY * 0.5;
  for (let i = 0; i < rungCount; i++) {
    const t = rungCount > 1 ? i / (rungCount - 1) : 0.5;
    const ry = rungMinY + rungSpanY * t;
    const rz = Math.sin(t * Math.PI) * 0.012 * S;
    const tiltZ = (rand() - 0.5) * 0.048;
    const tiltY = (rand() - 0.5) * 0.032;

    if (i === Math.floor(rungCount * 0.65)) midLeftRungY = ry;

    const rung = makeMesh(`ladder_rung_${i + 1}`, rungGeo, matWood);
    rung.position.set(0, ry, rz);
    rung.rotation.set(0, tiltY, tiltZ);
    if (i === 0 || i === rungCount - 1) markNamedPart(rung);
    animGroup.add(rung);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const lash = makeMesh(`rung_lashing_${i + 1}_${tag}`, lashGeo, matRope);
      lash.position.set(sx * L.ropeHalfSpan, ry + sx * L.ropeHalfSpan * Math.sin(tiltZ), rz);
      lash.rotation.set(0.28 * sx, Math.PI * 0.5, 0.25);
      animGroup.add(lash);

      const ferrule = makeMesh(`rung_ferrule_${i + 1}_${tag}`, ferruleGeo, matIron);
      ferrule.position.set(sx * (L.rungHalfW - 0.022 * S), ry + sx * (L.rungHalfW - 0.022 * S) * Math.sin(tiltZ), rz);
      ferrule.rotation.set(0, tiltY, tiltZ);
      animGroup.add(ferrule);
    }

    // Rear wall-standoff bumpers on lower & upper-mid rungs for authentic -Z detail
    if (i === 1 || i === rungCount - 2) {
      for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const peg = makeMesh(`wall_standoff_${i + 1}_${tag}`, standoffGeo, matIron);
        peg.position.set(sx * (L.ropeHalfSpan * 0.88), ry, rz - L.rungD * 0.35);
        peg.rotation.x = -Math.PI * 0.5;
        animGroup.add(peg);
      }
    }
  }
  rungGeo.dispose();
  ferruleGeo.dispose();
  lashGeo.dispose();
  standoffGeo.dispose();

  // 5. Optional Siege Assault Gear (Hanging Lantern, Coiled Spare Rope, Heraldic Pennant, Anchor Stakes)
  if (hasSiegeGear) {
    // 5A. Driven Ground Anchor Stakes flanking bottom foot beam (grounded cleanly at y >= 0.004*S)
    const stakeGeo = makeLatheProfile([
      [0, 0], [0.004 * S, 0.04 * S], [0.019 * S, 0.20 * S],
      [0.026 * S, 0.22 * S], [0.024 * S, 0.25 * S], [0, 0.25 * S]
    ], 8);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const stake = makeMesh(`ground_anchor_stake_${tag}`, stakeGeo, matIron);
      stake.position.set(sx * (L.footBarW * 0.5 - 0.06 * S), 0.006 * S, L.footBarD * 0.5 + 0.032 * S);
      stake.rotation.set(-0.22, 0, -sx * 0.14);
      animGroup.add(stake);

      const strap = makeMesh(`stake_staple_${tag}`, eyeRingGeo, matBrass);
      strap.position.set(sx * (L.footBarW * 0.5 - 0.06 * S), L.footBarH * 0.62, L.footBarD * 0.5 + 0.014 * S);
      strap.rotation.x = Math.PI * 0.5;
      animGroup.add(strap);
    }
    stakeGeo.dispose();

    // 5B. Upper-Right Forged Iron Lantern Bracket & Glowing Siege Oil Lantern (localized nightMode emissive)
    const brkPts = [
      [-L.topBarW * 0.5 + 0.03 * S, L.topBarY, 0],
      [-L.topBarW * 0.5 - L.lanternOutX * 0.55, L.topBarY + 0.035 * S, 0.015 * S],
      [-L.topBarW * 0.5 - L.lanternOutX, L.topBarY + 0.010 * S, 0.020 * S],
      [-L.topBarW * 0.5 - L.lanternOutX, L.topBarY - 0.045 * S, 0.020 * S]
    ];
    const brkGeo = makeTaperedTube(brkPts, [0.016 * S, 0.014 * S, 0.013 * S, 0.011 * S], 12, 8, {
      profile: 'rect', aspect: 1.2, capEnds: true
    });
    const brkMesh = markNamedPart(makeMesh('lantern_bracket', brkGeo, matIron));
    animGroup.add(brkMesh);
    brkGeo.dispose();

    const lx = -L.topBarW * 0.5 - L.lanternOutX;
    const lyTop = L.topBarY - 0.070 * S;
    const lz = 0.020 * S;

    const bailRing = makeMesh('lantern_bail_ring', new THREE.TorusGeometry(0.026 * S, 0.007 * S, 8, 12), matBrass);
    bailRing.position.set(lx, lyTop + 0.016 * S, lz);
    animGroup.add(bailRing);

    const lanCapGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 1.18, 0], [L.rLantern * 0.92, 0.038 * S],
      [L.rLantern * 0.42, 0.068 * S], [L.rLantern * 0.36, 0.088 * S], [0, 0.088 * S]
    ], 10);
    const lanCap = markNamedPart(makeMesh('siege_lantern_cap', lanCapGeo, matIron));
    lanCap.position.set(lx, lyTop - 0.086 * S, lz);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const glassH = 0.125 * S;
    const lanGlassGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(L.rLantern * 0.72, L.rLantern * 0.62, glassH, 6)));
    const lanGlass = markNamedPart(makeMesh('siege_lantern_core', lanGlassGeo, matLanternGlow, false));
    lanGlass.position.set(lx, lyTop - 0.086 * S - glassH * 0.5, lz);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const lanBaseGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 0.68, 0], [L.rLantern * 1.08, 0.026 * S],
      [L.rLantern * 0.95, 0.052 * S], [0, 0.052 * S]
    ], 10);
    const lanBase = makeMesh('siege_lantern_base', lanBaseGeo, matIron);
    lanBase.position.set(lx, lyTop - 0.086 * S - glassH - 0.048 * S, lz);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    for (let k = 0; k < 3; k++) {
      const ang = (k / 3) * Math.PI * 2 + 0.4;
      const gx = lx + Math.cos(ang) * L.rLantern * 0.88;
      const gz = lz + Math.sin(ang) * L.rLantern * 0.88;
      makeStrutBetween(
        `lantern_guard_bar_${k + 1}`,
        [gx, lyTop - 0.082 * S, gz],
        [gx, lyTop - 0.086 * S - glassH - 0.012 * S, gz],
        0.0075 * S, matBrass, { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
      );
    }

    // 5C. Upper-Left Tattered Heraldic Siege Pennant (asymmetric hero silhouette accent)
    const pennantGeo = makeSubdividedSheet(0.16 * S, 0.44 * S, 0.012 * S, {
      segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.25,
      curveZ: 0.028 * S, pleatAmp: 0.012 * S, pleatCount: 2, centered: false
    });
    const pennant = markNamedPart(makeMesh('siege_heraldic_pennant', pennantGeo, matCloth));
    pennant.position.set(L.topBarW * 0.5 - 0.06 * S, L.topBarY - 0.02 * S, 0.032 * S);
    pennant.rotation.set(0.06, 0.14, 0.04);
    animGroup.add(pennant);
    pennantGeo.dispose();

    // 5D. Coiled Spare Climbing Rope slung on left mid-upper rung
    const coilPts = [];
    const coilSegs = 20;
    const rCoilX = 0.072 * S;
    const rCoilY = 0.115 * S;
    const coilCenterX = L.rungHalfW + 0.035 * S;
    for (let i = 0; i < coilSegs; i++) {
      const a = (i / coilSegs) * Math.PI * 2;
      coilPts.push([
        coilCenterX + Math.sin(a) * rCoilX * 0.45,
        midLeftRungY - 0.075 * S + Math.cos(a) * rCoilY,
        0.025 * S + Math.sin(a) * rCoilX
      ]);
    }
    const coilGeo = makeTaperedTube(coilPts, 0.018 * S, 20, 8, { closed: true, profile: 'round' });
    const coilMesh = markNamedPart(makeMesh('spare_rope_coil', coilGeo, matRope));
    animGroup.add(coilMesh);
    coilGeo.dispose();

    const coilTie = makeMesh('spare_rope_tie', new THREE.TorusGeometry(0.034 * S, 0.010 * S, 8, 12), matBrass);
    coilTie.position.set(L.rungHalfW - 0.005 * S, midLeftRungY + 0.012 * S, 0.022 * S);
    coilTie.rotation.y = Math.PI * 0.5;
    animGroup.add(coilTie);
  }

  eyeRingGeo.dispose();
  rivetGeo.dispose();

  // 6. Standard Sockets & Analytical Collider
  addSocket('top_anchor', animGroup, [0, L.topBarY + L.hookArchH * 0.35, -L.hookReach * 0.55], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('climb_entry', animGroup, [0, 0.12 * S, L.rungD * 0.5 + 0.18 * S], [0, 0, 0], {
    accepts: ['character_foot_ik', 'vfx_status']
  });
  addSocket('lantern_hook', animGroup, [-L.topBarW * 0.5 - L.lanternOutX, L.topBarY - 0.04 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_siege_ladder',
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