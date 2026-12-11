// Asset: wooden_training_pell | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized medieval wooden combat training pell with cross-timber plinth, rope strike wrap, hinged sparring arm, practice buckler & yard lantern.
// Rig: hinge_mechanism (lever_pivot Y-axis swinging sparring arm) | Zeroed Rest Pose | 4-view vinyl_chibi polish.

export const meta = {
  id: 'wooden_training_pell',
  name: 'Wooden Training Pell',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_target', 'interactive_mechanism', 'customizable_colorway'],
  sceneTags: ['dungeon', 'medieval', 'training', 'pell', 'dummy', 'combat', 'prop', 'wood'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the wooden pell post for mounting a practice helmet or small prop',
    slot_1: 'Outer strike pad of the hinged sparring arm for impact VFX or hanging targets',
    slot_2: 'Front target center of the pell for mounting shields or combat impact VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_oak',
      options: ['royal_oak', 'ironbound_crypt', 'nordic_pine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.30,
      max: 2.05,
      step: 0.05
    },
    hasPracticeShield: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWeaponRack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swingAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Garrison Pell',
      values: { colorway: 'royal_oak', accentColor: '', postHeight: 1.65, hasPracticeShield: true, hasWeaponRack: true, swingAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Bare Novice Post',
      values: { colorway: 'nordic_pine', accentColor: '', postHeight: 1.30, hasPracticeShield: false, hasWeaponRack: false, swingAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Knight Pell',
      values: { colorway: 'ironbound_crypt', accentColor: '', postHeight: 2.05, hasPracticeShield: true, hasWeaponRack: true, swingAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Night Watch Yard Pell',
      values: { colorway: 'ironbound_crypt', accentColor: '#00E5FF', postHeight: 1.75, hasPracticeShield: true, hasWeaponRack: false, swingAmount: -0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Sparring Yard Post',
      values: { colorway: 'nordic_pine', accentColor: '#FF9E2C', postHeight: 1.50, hasPracticeShield: false, hasWeaponRack: true, swingAmount: 0.7, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_weapon_rack',
    'straw_archery_target',
    'practice_wooden_sword',
    'garrison_iron_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_oak', 'ironbound_crypt', 'nordic_pine'], 'royal_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 1.30, 2.05, 1.65);
  const hasPracticeShield = options.hasPracticeShield !== undefined ? Boolean(options.hasPracticeShield) : true;
  const hasWeaponRack = options.hasWeaponRack !== undefined ? Boolean(options.hasWeaponRack) : true;
  const swingAmount = clamp(options.swingAmount, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasPracticeShield, hasWeaponRack, swingAmount, nightMode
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
    royal_oak:       { wood: '#9C6B3F', darkWood: '#6E4726', rope: '#D8BE8A', leather: '#5A3A22', iron: '#3A414A', brass: '#D4A24C', shield: '#C93B4B', flame: '#FF9E2C' },
    ironbound_crypt: { wood: '#6C5544', darkWood: '#47362B', rope: '#B8A88A', leather: '#3F2C22', iron: '#2F3540', brass: '#9CA8B8', shield: '#2F6FD6', flame: '#00E5FF' },
    nordic_pine:     { wood: '#B88450', darkWood: '#7F5631', rope: '#E2C992', leather: '#6B4428', iron: '#444B54', brass: '#DDA84E', shield: '#3B8C5A', flame: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_oak;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = 1.0;
  const footH = 0.036 * S;
  const beamH = 0.115 * S;
  const beamW = 0.155 * S;
  const baseSpan = 0.96 * S;
  const postBaseY = footH;
  const postH = postHeight * S;
  const postTopY = postBaseY + postH;
  const rPostBase = 0.125 * S;
  const rPostWaist = 0.102 * S;
  const rPostTop = 0.112 * S;
  const ropeY0 = postBaseY + postH * 0.30;
  const ropeY1 = postBaseY + postH * 0.64;
  const shieldY = postBaseY + postH * 0.50;
  const rShield = 0.22 * S;
  const shieldThick = 0.036 * S;
  const shieldCenterZ = rPostWaist + 0.022 * S + shieldThick * 0.5;
  const shieldFrontZ = shieldCenterZ + shieldThick * 0.5 + 0.035 * S;
  const armY = postBaseY + postH * 0.77;
  const armLen = 0.52 * S;
  const armBackLen = 0.26 * S;
  const rArmPad = 0.068 * S;
  const rCounterweight = 0.058 * S;
  const rLantern = 0.068 * S;
  const lanternTopY = postTopY + 0.14 * S;
  const lanternCenterY = postTopY - 0.01 * S;
  const lanternX = -0.22 * S;
  const lanternZ = -0.18 * S;

  const L = strictLayout({
    S, footH, beamH, beamW, baseSpan,
    postBaseY, postH, postTopY,
    rPostBase, rPostWaist, rPostTop,
    ropeY0, ropeY1,
    shieldY, rShield, shieldThick, shieldCenterZ, shieldFrontZ,
    armY, armLen, armBackLen, rArmPad, rCounterweight,
    rLantern, lanternTopY, lanternCenterY, lanternX, lanternZ,
    hasPracticeShield, hasWeaponRack
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matWood = makeMat('mat_pell_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_pell_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matRope = makeMat('mat_pell_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matLeather = makeMat('mat_pell_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matIron = makeMat('mat_pell_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_pell_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microTexture: true, microKind: 'metal'
  });
  const matShieldPaint = makeMat('mat_pell_shield_paint', 'primary_surface', {
    color: pal.shield, roughness: 0.48, metalness: 0.05, weathering: 'subtle'
  });
  const matGlass = makeMat('mat_pell_lantern_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false
  });
  const matFlame = makeMat('mat_pell_lantern_flame', 'emissive_core', {
    color: flameHex, roughness: 0.12, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.25,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_pell_wood) matByName.mat_pell_wood.color.set(p.wood);
    if (matByName.mat_pell_dark_wood) matByName.mat_pell_dark_wood.color.set(p.darkWood);
    if (matByName.mat_pell_rope) matByName.mat_pell_rope.color.set(p.rope);
    if (matByName.mat_pell_leather) matByName.mat_pell_leather.color.set(p.leather);
    if (matByName.mat_pell_iron) matByName.mat_pell_iron.color.set(p.iron);
    if (matByName.mat_pell_brass) matByName.mat_pell_brass.color.set(p.brass);
    if (matByName.mat_pell_shield_paint) matByName.mat_pell_shield_paint.color.set(p.shield);
    if (matByName.mat_pell_lantern_flame) {
      matByName.mat_pell_lantern_flame.color.set(fHex);
      setDayEmissive(matByName.mat_pell_lantern_flame, fHex, 0.25);
      setNightEmissive(matByName.mat_pell_lantern_flame, fHex, 1.65);
    }
  });

  // 1. Cross-Timber Base Plinth & Iron Foot Pads
  const baseGroup = makeGroup('pell_base_group');
  animGroup.add(baseGroup);

  const beamZGeo = makeRoundedBox(L.beamW, L.beamH, L.baseSpan, 0.016 * S, 2, smoothVal, 0.94);
  const beamZ = markNamedPart(makeMesh('pell_base_beam_z', beamZGeo, matDarkWood));
  beamZ.position.set(0, L.footH + L.beamH * 0.5, 0);
  baseGroup.add(beamZ);
  beamZGeo.dispose();

  const beamXGeo = makeRoundedBox(L.baseSpan, L.beamH - 0.014 * S, L.beamW - 0.014 * S, 0.014 * S, 2, smoothVal, 0.95);
  const beamX = markNamedPart(makeMesh('pell_base_beam_x', beamXGeo, matDarkWood));
  beamX.position.set(0, L.footH + (L.beamH - 0.014 * S) * 0.5, 0);
  baseGroup.add(beamX);
  beamXGeo.dispose();

  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW + 0.024 * S, L.footH, 0.145 * S, 0.010 * S, 1, 3.0));
  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW + 0.014 * S, L.beamH + 0.010 * S, 0.044 * S, 0.008 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

  const footEndOffset = L.baseSpan * 0.5 - 0.068 * S;
  for (const [idx, sx, sz, rotY] of [
    ['f', 0, footEndOffset, 0],
    ['b', 0, -footEndOffset, 0],
    ['l', footEndOffset, 0, Math.PI / 2],
    ['r', -footEndOffset, 0, Math.PI / 2]
  ]) {
    const pad = makeMesh(`pell_foot_pad_${idx}`, footPadGeo, matIron);
    pad.position.set(sx, L.footH * 0.5, sz);
    pad.rotation.y = rotY;
    baseGroup.add(pad);

    const cap = makeMesh(`pell_beam_cap_${idx}`, endCapGeo, matIron);
    cap.position.set(sx * 1.04, L.footH + L.beamH * 0.5, sz * 1.04);
    cap.rotation.y = rotY;
    baseGroup.add(cap);

    const bolt = makeMesh(`pell_beam_bolt_${idx}`, rivetGeo, matBrass);
    bolt.position.set(sx * 0.92, L.footH + L.beamH + 0.006 * S, sz * 0.92);
    baseGroup.add(bolt);
  }
  footPadGeo.dispose();
  endCapGeo.dispose();

  // Base front yard plaque decal
  const matPlaqueDecal = makeCanvasDecal('mat_pell_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3A2C1B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F5DFB0';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PELL-04', w * 0.5, h * 0.53, w - 28);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('pell_front_plaque', beamZ, matPlaqueDecal, [0.115 * S, 0.044 * S], {
    face: '+z',
    offsetUV: [0, 0.004 * S],
    surfaceOffset: 0.0045 * S,
    parent: baseGroup
  });

  // 2. Central Sculpted Oak Pell Post (Watertight Lathe Profile)
  const evalPostRadius = (yWorld) => {
    const t = Math.max(0, Math.min(1, (yWorld - L.postBaseY) / L.postH));
    const baseFlare = (1 - Math.min(1, t * 4.5)) * 0.018 * S;
    const waistCarve = Math.sin(Math.max(0, Math.min(1, (t - 0.26) / 0.42)) * Math.PI) * 0.014 * S;
    const linearR = L.rPostBase * (1 - t) + L.rPostTop * t;
    return linearR + baseFlare - waistCarve;
  };

  const postProfile = [[0, 0]];
  const postSteps = 16;
  for (let i = 0; i <= postSteps; i++) {
    const t = i / postSteps;
    const yLocal = t * L.postH;
    const r = evalPostRadius(L.postBaseY + yLocal);
    const bevel = i === postSteps ? -0.012 * S : 0;
    postProfile.push([Math.max(0.02 * S, r + bevel), yLocal]);
  }
  postProfile.push([0, L.postH]);

  const postGeo = makeLatheProfile(postProfile, 20, null, 38);
  const postMesh = markNamedPart(makeMesh('pell_post', postGeo, matWood));
  postMesh.position.set(0, L.postBaseY, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  // Top wood end-grain growth-ring decal
  const matEndgrainDecal = makeCanvasDecal('mat_pell_endgrain_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#B88754';
    ctx2d.fillRect(0, 0, w, h);
    for (let r = w * 0.44; r > 8; r -= 14) {
      ctx2d.strokeStyle = r % 28 < 14 ? '#7A5029' : '#9E6D3B';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#4B2E16';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + w * 0.34, cy - h * 0.14);
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx - w * 0.24, cy + h * 0.28);
    ctx2d.stroke();
  }, { width: 256, height: 256, roughness: 0.76, metalness: 0.02, clipCircle: true });
  mountSurfaceDecal('pell_top_endgrain', postMesh, matEndgrainDecal, [L.rPostTop * 1.62, L.rPostTop * 1.62], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4 Diagonal Timber Braces bridging Cross-Beams to Post
  const braceFootR = L.baseSpan * 0.38;
  const braceTopY = L.postBaseY + Math.min(0.46 * S, L.postH * 0.28);
  for (const [bTag, bx, bz] of [
    ['f', 0, braceFootR],
    ['b', 0, -braceFootR],
    ['l', braceFootR, 0],
    ['r', -braceFootR, 0]
  ]) {
    const brace = makeStrutBetween(
      `pell_brace_${bTag}`,
      [bx, L.footH + L.beamH * 0.72, bz],
      [bx * 0.18, braceTopY, bz * 0.18],
      [0.036 * S, 0.032 * S],
      matDarkWood,
      { embed: 0.024 * S, radialSeg: 8, parent: baseGroup }
    );
    brace.rotation.y += (rand() - 0.5) * 0.04;
  }

  // 3. Hemp Rope Wrapping around Strike Zone
  const ropeGeo = wrapRibbonOnSurface(
    (y) => evalPostRadius(y),
    L.ropeY0,
    L.ropeY1,
    { turns: 7.5, samples: 120, thickness: 0.019 * S, width: 0.022 * S, embed: 0.004 * S, profile: 'round' }
  );
  const ropeMesh = markNamedPart(makeMesh('pell_rope_wrap', ropeGeo, matRope));
  animGroup.add(ropeMesh);
  ropeGeo.dispose();

  // 4. Forged Iron Reinforcement Hoops & Domed Brass Rivets
  const hoopYs = [
    ['bot', L.ropeY0 - 0.032 * S, 0.042 * S],
    ['mid', L.ropeY1 + 0.032 * S, 0.042 * S],
    ['top', L.postTopY - 0.046 * S, 0.046 * S]
  ];
  for (const [hTag, hy, hh] of hoopYs) {
    const rHere = evalPostRadius(hy);
    const rIn = rHere - 0.006 * S;
    const rOut = rHere + 0.015 * S;
    const bandGeo = makeLatheProfile([
      [rIn, -hh * 0.5], [rOut, -hh * 0.42], [rOut, hh * 0.42], [rIn, hh * 0.5], [rIn, -hh * 0.5]
    ], 20, null, 40);
    const bandMesh = markNamedPart(makeMesh(`pell_iron_hoop_${hTag}`, bandGeo, matIron));
    bandMesh.position.set(0, hy, 0);
    animGroup.add(bandMesh);
    bandGeo.dispose();

    const rivetCount = 6;
    for (let ri = 0; ri < rivetCount; ri++) {
      const ang = (ri / rivetCount) * Math.PI * 2 + 0.25;
      const rv = makeMesh(`pell_hoop_rivet_${hTag}_${ri}`, rivetGeo, matBrass);
      rv.position.set(Math.sin(ang) * (rOut + 0.002 * S), hy, Math.cos(ang) * (rOut + 0.002 * S));
      animGroup.add(rv);
    }
  }

  // 5. Hinged Sparring Arm Mechanism (lever_pivot -> lever_swing_offset)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.armY, 0], {
    role: 'sparring_arm_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-75, 75] },
    defaultOpenRatio: swingAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_swing_offset', { rot: [0, swingAmount * 1.15, 0] });

  const rArmCollar = evalPostRadius(L.armY);
  const collarH = 0.095 * S;
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [rArmCollar - 0.005 * S, -collarH * 0.5],
    [rArmCollar + 0.024 * S, -collarH * 0.44],
    [rArmCollar + 0.024 * S, collarH * 0.44],
    [rArmCollar - 0.005 * S, collarH * 0.5],
    [rArmCollar - 0.005 * S, -collarH * 0.5]
  ], 20, null, 38));
  const collarMesh = markNamedPart(makeMesh('pell_arm_collar', collarGeo, matIron));
  leverOffset.add(collarMesh);
  collarGeo.dispose();

  const armBeamLen = L.armLen + L.armBackLen;
  const armBeamGeo = makeRoundedBox(armBeamLen, 0.062 * S, 0.062 * S, 0.012 * S, 2, smoothVal);
  const armBeam = markNamedPart(makeMesh('pell_sparring_arm_beam', armBeamGeo, matWood));
  armBeam.position.set((L.armLen - L.armBackLen) * 0.5, 0, 0);
  leverOffset.add(armBeam);
  armBeamGeo.dispose();

  // Padded leather strike bolster on +X end of sparring arm
  const padGeo = makeLatheProfile([
    [0, -0.11 * S],
    [L.rArmPad * 0.84, -0.105 * S],
    [L.rArmPad, -0.05 * S],
    [L.rArmPad, 0.05 * S],
    [L.rArmPad * 0.84, 0.105 * S],
    [0, 0.11 * S]
  ], 16, null, 35);
  const armPad = markNamedPart(makeMesh('pell_sparring_pad', padGeo, matLeather));
  armPad.rotation.z = -Math.PI * 0.5;
  armPad.position.set(L.armLen - 0.06 * S, 0, 0);
  leverOffset.add(armPad);
  padGeo.dispose();

  for (const [sIdx, sx] of [[1, L.armLen - 0.13 * S], [2, L.armLen + 0.01 * S]]) {
    const strap = makeMesh(`pell_pad_strap_${sIdx}`, new THREE.TorusGeometry(L.rArmPad * 0.96, 0.010 * S, 8, 16), matBrass);
    strap.rotation.y = Math.PI * 0.5;
    strap.position.set(sx, 0, 0);
    leverOffset.add(strap);
  }

  // Forged iron counterweight ball on -X end of sparring arm
  const cwGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCounterweight, 1)));
  const cwMesh = markNamedPart(makeMesh('pell_arm_counterweight', cwGeo, matIron));
  cwMesh.position.set(-L.armBackLen - 0.02 * S, 0, 0);
  leverOffset.add(cwMesh);
  cwGeo.dispose();

  // 6. Optional Front Practice Buckler Shield (Structure Knob 1)
  if (L.hasPracticeShield) {
    const shieldGroup = makeGroup('pell_shield_group');
    shieldGroup.position.set(0, L.shieldY, L.shieldCenterZ);
    animGroup.add(shieldGroup);

    const shieldDiskGeo = makeLatheProfile([
      [0, -L.shieldThick * 0.5],
      [L.rShield - 0.012 * S, -L.shieldThick * 0.5],
      [L.rShield, -L.shieldThick * 0.25],
      [L.rShield, L.shieldThick * 0.25],
      [L.rShield - 0.012 * S, L.shieldThick * 0.5],
      [0, L.shieldThick * 0.5]
    ], 24, null, 38);
    const shieldMesh = markNamedPart(makeMesh('pell_shield_body', shieldDiskGeo, matShieldPaint));
    shieldMesh.rotation.x = Math.PI * 0.5;
    shieldGroup.add(shieldMesh);
    shieldDiskGeo.dispose();

    const shieldRim = makeMesh('pell_shield_rim', new THREE.TorusGeometry(L.rShield, 0.016 * S, 10, 24), matIron);
    shieldGroup.add(shieldRim);

    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.056 * S, 0.004 * S], [0.044 * S, 0.028 * S], [0.018 * S, 0.044 * S], [0, 0.048 * S]
    ], 14, null, 35));
    const shieldBoss = markNamedPart(makeMesh('pell_shield_boss', bossGeo, matBrass));
    shieldBoss.rotation.x = Math.PI * 0.5;
    shieldBoss.position.set(0, 0, L.shieldThick * 0.45);
    shieldGroup.add(shieldBoss);
    bossGeo.dispose();

    // Mounting straps clamping shield back to post
    for (const [stTag, sy] of [['top', 0.11 * S], ['bot', -0.11 * S]]) {
      makeStrutBetween(
        `pell_shield_mount_${stTag}`,
        [0, sy, -L.shieldThick * 0.3],
        [0, sy, -L.shieldCenterZ + 0.02 * S],
        [0.020 * S, 0.022 * S],
        matLeather,
        { embed: 0.015 * S, radialSeg: 8, parent: shieldGroup }
      );
    }

    // Circular bullseye target decal on shield front face
    const matTargetDecal = makeCanvasDecal('mat_pell_target_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rings = [
        [0.48, '#FFF6E5'],
        [0.37, '#C93B4B'],
        [0.26, '#FFF6E5'],
        [0.15, '#2F6FD6']
      ];
      for (const [frac, col] of rings) {
        ctx2d.fillStyle = col;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * frac, 0, Math.PI * 2);
        ctx2d.fill();
      }
      ctx2d.strokeStyle = 'rgba(42, 28, 16, 0.55)';
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx - w * 0.28, cy - h * 0.18);
      ctx2d.lineTo(cx + w * 0.24, cy + h * 0.22);
      ctx2d.moveTo(cx + w * 0.22, cy - h * 0.24);
      ctx2d.lineTo(cx - w * 0.16, cy + h * 0.14);
      ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.54, metalness: 0.04, clipCircle: true });
    mountSurfaceDecal('pell_shield_target', shieldMesh, matTargetDecal, [L.rShield * 1.72, L.rShield * 1.72], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: shieldGroup
    });
  }

  // 7. Crown Swan-Neck Hook & Training-Yard Brass Lantern (Night Affordance + Back-3/4 Focal)
  const hookCurve = [
    [-0.02 * S, L.postTopY - 0.04 * S, -0.02 * S],
    [-0.07 * S, L.postTopY + 0.12 * S, -0.06 * S],
    [-0.17 * S, L.lanternTopY + 0.04 * S, -0.14 * S],
    [L.lanternX, L.lanternTopY - 0.01 * S, L.lanternZ]
  ];
  const hookGeo = makeTaperedTube(hookCurve, [0.018 * S, 0.015 * S, 0.013 * S, 0.011 * S], 14, 8, { capEnds: true });
  const hookMesh = markNamedPart(makeMesh('pell_lantern_hook', hookGeo, matIron));
  animGroup.add(hookMesh);
  hookGeo.dispose();

  const lanternGroup = makeGroup('pell_lantern_group');
  lanternGroup.position.set(L.lanternX, L.lanternCenterY, L.lanternZ);
  animGroup.add(lanternGroup);

  makeStrutBetween(
    'pell_lantern_chain',
    [0, L.lanternTopY - L.lanternCenterY - 0.01 * S, 0],
    [0, 0.085 * S, 0],
    0.008 * S,
    matIron,
    { embed: 0.012 * S, radialSeg: 6, parent: lanternGroup }
  );

  const lCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.095 * S], [0.028 * S, 0.088 * S], [L.rLantern * 1.15, 0.055 * S], [L.rLantern * 1.05, 0.042 * S], [0, 0.042 * S]
  ], 10, null, 35));
  const lCap = markNamedPart(makeMesh('pell_lantern_cap', lCapGeo, matBrass));
  lanternGroup.add(lCap);
  lCapGeo.dispose();

  const lBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.078 * S], [L.rLantern * 0.92, -0.076 * S], [L.rLantern * 1.05, -0.052 * S], [0, -0.052 * S]
  ], 10, null, 35));
  const lBase = makeMesh('pell_lantern_base', lBaseGeo, matBrass);
  lanternGroup.add(lBase);
  lBaseGeo.dispose();

  const lGlassGeo = makeLatheProfile([
    [0, -0.054 * S], [L.rLantern * 0.78, -0.052 * S], [L.rLantern * 0.84, 0.044 * S], [0, 0.046 * S]
  ], 12, null, 40);
  const lGlass = makeMesh('pell_lantern_glass', lGlassGeo, matGlass, false);
  lanternGroup.add(lGlass);
  lGlassGeo.dispose();

  const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0));
  const flameMesh = markNamedPart(makeMesh('pell_lantern_flame', flameGeo, matFlame, false));
  flameMesh.scale.set(0.85, 1.35, 0.85);
  flameMesh.position.set(0, -0.008 * S, 0);
  lanternGroup.add(flameMesh);
  flameGeo.dispose();

  // 8. Optional Side Practice-Sword Rack (Structure Knob 2, Asymmetric Rear-Right Story)
  if (L.hasWeaponRack) {
    const rackGroup = makeGroup('pell_weapon_rack_group');
    rackGroup.position.set(0.32 * S, L.footH + L.beamH * 0.82, -0.14 * S);
    rackGroup.rotation.y = -0.22;
    animGroup.add(rackGroup);

    const rackFootGeo = makeRoundedBox(0.16 * S, 0.06 * S, 0.24 * S, 0.010 * S, 1, smoothVal);
    const rackFoot = markNamedPart(makeMesh('pell_rack_cradle', rackFootGeo, matDarkWood));
    rackFoot.position.set(0, 0.02 * S, 0);
    rackGroup.add(rackFoot);
    rackFootGeo.dispose();

    const rackRailGeo = makeRoundedBox(0.045 * S, 0.34 * S, 0.045 * S, 0.008 * S, 1, smoothVal);
    const rackRail = makeMesh('pell_rack_post', rackRailGeo, matDarkWood);
    rackRail.position.set(0, 0.19 * S, -0.06 * S);
    rackGroup.add(rackRail);
    rackRailGeo.dispose();

    const rackArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.036 * S, 0.12 * S, 0.006 * S, 1, 3.0));
    const rackArm = makeMesh('pell_rack_bracket', rackArmGeo, matIron);
    rackArm.position.set(0, 0.32 * S, -0.01 * S);
    rackGroup.add(rackArm);
    rackArmGeo.dispose();

    // Carved Wooden Practice Waster Sword resting in the cradle
    const wasterGroup = makeGroup('pell_waster_sword');
    wasterGroup.position.set(0.015 * S, 0.05 * S, 0.02 * S);
    wasterGroup.rotation.set(-0.18, 0.12, -0.10);
    rackGroup.add(wasterGroup);

    const bladePts = [
      [-0.026 * S, 0], [0.026 * S, 0], [0.022 * S, 0.56 * S], [0, 0.65 * S], [-0.022 * S, 0.56 * S]
    ];
    const bladeGeo = makeBeveledExtrude(bladePts, 0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 });
    const wasterBlade = markNamedPart(makeMesh('pell_waster_blade', bladeGeo, matWood));
    wasterBlade.position.set(0, 0.18 * S, 0);
    wasterGroup.add(wasterBlade);
    bladeGeo.dispose();

    const guardGeo = makeRoundedBox(0.15 * S, 0.026 * S, 0.030 * S, 0.007 * S, 1, 2.8);
    const wasterGuard = makeMesh('pell_waster_guard', guardGeo, matDarkWood);
    wasterGuard.position.set(0, 0.18 * S, 0);
    wasterGroup.add(wasterGuard);
    guardGeo.dispose();

    const gripGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0.015 * S], [0.015 * S, 0.035 * S], [0.016 * S, 0.175 * S], [0, 0.18 * S]
    ], 10, null, 35);
    const wasterGrip = makeMesh('pell_waster_grip', gripGeo, matLeather);
    wasterGroup.add(wasterGrip);
    gripGeo.dispose();
  }

  rivetGeo.dispose();

  // 9. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.postTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'hat', 'helmet']
  });
  addSocket('slot_1', leverOffset, [L.armLen, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_impact']
  });
  addSocket('slot_2', animGroup, [0, L.shieldY, L.hasPracticeShield ? L.shieldFrontZ : L.rPostWaist + 0.02 * S], [0, 0, 0], {
    accepts: ['shield', 'vfx_impact']
  });

  addAutoCollider(baseGroup, {
    name: 'col_pell_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([postMesh, ropeMesh], {
    name: 'col_pell_post',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([armBeam, armPad, cwMesh], {
    name: 'col_sparring_arm',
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