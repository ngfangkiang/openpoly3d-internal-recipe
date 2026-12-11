// Asset: siege_throwing_arm | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Medieval torsion siege throwing arm with articulated lever_pivot, ratchet winch, stop crossbar, and optional mantlet shield.

export const meta = {
  id: 'siege_throwing_arm',
  name: 'Siege Throwing Arm',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_mechanism', 'launch_projectile', 'customizable_colorway'],
  sceneTags: ['siege', 'catapult', 'throwing_arm', 'medieval', 'trap', 'trigger', 'artillery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside throwing cup bowl for loading boulders, fire pots, or custom projectiles',
    top_stack: 'Top center of the front stop crossbar for mounting banners, lanterns, or range markers',
    slot_1: 'Rear ballast deck supply slot beside the winch for spare ammunition or powder kegs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_oak',
      options: ['royal_oak', 'ironbound_siege', 'obsidian_runic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armLength: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.25,
      max: 1.95,
      step: 0.05
    },
    hasFrontMantlet: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    cockAmount: {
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
      label: 'Royal Oak Siege Arm',
      values: { colorway: 'royal_oak', accentColor: '', armLength: 1.55, hasFrontMantlet: true, cockAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Light Field Onager',
      values: { colorway: 'ironbound_siege', accentColor: '', armLength: 1.25, hasFrontMantlet: false, cockAmount: 0.10, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Fortress Mangonel',
      values: { colorway: 'royal_oak', accentColor: '#FF9E2C', armLength: 1.95, hasFrontMantlet: true, cockAmount: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Runic Night Bombard',
      values: { colorway: 'obsidian_runic', accentColor: '#00E5FF', armLength: 1.60, hasFrontMantlet: true, cockAmount: 0.85, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long-Arm Stripped Frame',
      values: { colorway: 'ironbound_siege', accentColor: '#FF3B6B', armLength: 1.80, hasFrontMantlet: false, cockAmount: 0.45, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'flaming_siege_boulder',
    'wooden_ammo_crate',
    'fortress_barricade_shield',
    'medieval_signal_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_oak', 'ironbound_siege', 'obsidian_runic'], 'royal_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armLengthVal = clamp(options.armLength, 1.25, 1.95, 1.55);
  const hasFrontMantlet = options.hasFrontMantlet !== undefined ? Boolean(options.hasFrontMantlet) : true;
  const cockAmount = clamp(options.cockAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, armLength: armLengthVal, hasFrontMantlet, cockAmount, nightMode, scale: scaleVal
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
    royal_oak: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      iron: '#3A414A',
      brass: '#D4A24C',
      stone: '#7A828E',
      leather: '#5A3A22',
      rope: '#C8A978',
      rune: '#FF9E2C'
    },
    ironbound_siege: {
      wood: '#6B4E35',
      woodDark: '#473323',
      iron: '#2F3640',
      brass: '#A5B2C0',
      stone: '#666E78',
      leather: '#483020',
      rope: '#B49A70',
      rune: '#FF3B6B'
    },
    obsidian_runic: {
      wood: '#4B4554',
      woodDark: '#302C38',
      iron: '#262B36',
      brass: '#C99E4E',
      stone: '#505666',
      leather: '#3B2838',
      rope: '#9B8FA8',
      rune: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_oak;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const frameW = 1.08 * S;
  const frameL = 1.92 * S;
  const skidW = 0.16 * S;
  const skidH = 0.16 * S;
  const skidHalfX = frameW * 0.5 - skidW * 0.5;
  const crossH = 0.132 * S;
  const crossD = 0.15 * S;
  const uprightW = 0.15 * S;
  const uprightD = 0.16 * S;
  const uprightH = 1.18 * S;
  const uprightZ = 0.30 * S;
  const stopBarY = skidH + uprightH - 0.14 * S;
  const torsionY = skidH + 0.24 * S;
  const torsionZ = 0.08 * S;
  const armLen = armLengthVal * S;
  const armRootW = 0.13 * S;
  const armRootD = 0.14 * S;
  const rAxle = 0.052 * S;
  const rDrum = 0.135 * S;
  const rCup = 0.185 * S;
  const rBoulder = 0.132 * S;
  const rWinch = 0.072 * S;
  const winchY = skidH + 0.20 * S;
  const winchZ = -frameL * 0.5 + 0.26 * S;
  const deckH = 0.075 * S;
  const deckY = skidH * 0.5 + crossH * 0.5 + deckH * 0.5 - 0.015 * S;

  const L = strictLayout({
    S, frameW, frameL, skidW, skidH, skidHalfX,
    crossH, crossD, uprightW, uprightD, uprightH, uprightZ,
    stopBarY, torsionY, torsionZ, armLen, armRootW, armRootD,
    rAxle, rDrum, rCup, rBoulder, rWinch, winchY, winchZ,
    deckH, deckY
  });

  const smooth = roleProfile.smoothness || 2.35;

  const matWood = makeMat('mat_siege_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_siege_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_siege_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matIronRadial = makeMat('mat_siege_iron_radial', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.55, hdrMetalness: 0.88, aoAxis: 'radial_x'
  });
  const matBrass = makeMat('mat_siege_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matStone = makeMat('mat_siege_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matLeather = makeMat('mat_siege_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather'
  });
  const matRope = makeMat('mat_siege_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.84, metalness: 0.01, microKind: 'woven_basket', aoAxis: 'radial_x'
  });
  const matRune = makeMat('mat_siege_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_siege_wood) matByName.mat_siege_wood.color.set(p.wood);
    if (matByName.mat_siege_wood_dark) matByName.mat_siege_wood_dark.color.set(p.woodDark);
    if (matByName.mat_siege_iron) matByName.mat_siege_iron.color.set(p.iron);
    if (matByName.mat_siege_iron_radial) matByName.mat_siege_iron_radial.color.set(p.iron);
    if (matByName.mat_siege_brass) matByName.mat_siege_brass.color.set(p.brass);
    if (matByName.mat_siege_stone) matByName.mat_siege_stone.color.set(p.stone);
    if (matByName.mat_siege_leather) matByName.mat_siege_leather.color.set(p.leather);
    if (matByName.mat_siege_rope) matByName.mat_siege_rope.color.set(p.rope);
    if (matByName.mat_siege_rune) {
      matByName.mat_siege_rune.color.set(rColor);
      setDayEmissive(matByName.mat_siege_rune, rColor, 0.22);
      setNightEmissive(matByName.mat_siege_rune, rColor, 1.45);
    }
  });

  const frameGroup = [];

  // 1. Primary Timber Chassis Skids & Crossbeams
  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.frameL, 0.018 * S, 2, smooth);
  const skidCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.018 * S, L.skidH + 0.016 * S, 0.11 * S, 0.014 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

  for (const [si, sx] of [[-1, -1], [1, 1]]) {
    const tag = sx > 0 ? 'l' : 'r';
    const skid = markNamedPart(makeMesh(`siege_skid_${tag}`, skidGeo, matWood));
    skid.position.set(sx * L.skidHalfX, L.skidH * 0.5, 0);
    animGroup.add(skid);
    frameGroup.push(skid);

    for (const sz of [-1, 1]) {
      const cap = makeMesh(`skid_cap_${tag}_${sz > 0 ? 'f' : 'b'}`, skidCapGeo, matIron);
      cap.position.set(sx * L.skidHalfX, L.skidH * 0.5 + 0.004 * S, sz * (L.frameL * 0.5 - 0.045 * S));
      animGroup.add(cap);

      const rv = makeMesh(`skid_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.skidHalfX + L.skidW * 0.5 + 0.010 * S), L.skidH * 0.55, sz * (L.frameL * 0.5 - 0.045 * S));
      animGroup.add(rv);
    }
  }
  skidGeo.dispose();
  skidCapGeo.dispose();

  const innerSpanX = L.frameW - L.skidW * 1.6;
  const crossGeo = makeRoundedBox(innerSpanX, L.crossH, L.crossD, 0.016 * S, 2, smooth);
  const crossZPositions = [L.frameL * 0.5 - 0.22 * S, L.torsionZ, -L.frameL * 0.5 + 0.22 * S];
  for (const [ci, cz] of crossZPositions.entries()) {
    const beam = makeMesh(`siege_crossbeam_${ci + 1}`, crossGeo, matWoodDark);
    beam.position.set(0, L.skidH * 0.52, cz);
    animGroup.add(beam);
    frameGroup.push(beam);
  }
  crossGeo.dispose();

  // Rear stone ballast deck for grounded stability and top-down visual weight
  const deckGeo = makeFaceted(makeRoundedBox(L.frameW - L.skidW * 2.1, L.deckH, L.frameL * 0.36, 0.012 * S, 1, 2.8));
  bakeConvexEdgeHighlight(deckGeo);
  const deckMesh = markNamedPart(makeMesh('siege_ballast_deck', deckGeo, matStone));
  deckMesh.position.set(0, L.deckY, -L.frameL * 0.26);
  animGroup.add(deckMesh);
  frameGroup.push(deckMesh);
  deckGeo.dispose();

  // 2. Twin Vertical Uprights, Bracing Struts & Padded Stop Crossbar
  const uprightGeo = makeRoundedBox(L.uprightW, L.uprightH, L.uprightD, 0.016 * S, 2, smooth);
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.uprightW + 0.028 * S, 0.14 * S, L.uprightD + 0.028 * S, 0.012 * S, 1, 2.8));
  let uprightLMesh = null;

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const upright = markNamedPart(makeMesh(`siege_upright_${tag}`, uprightGeo, matWood));
    upright.position.set(sx * L.skidHalfX, L.skidH + L.uprightH * 0.5 - 0.02 * S, L.uprightZ);
    animGroup.add(upright);
    frameGroup.push(upright);
    if (sx > 0) uprightLMesh = upright;

    const shoe = makeMesh(`upright_shoe_${tag}`, shoeGeo, matIron);
    shoe.position.set(sx * L.skidHalfX, L.skidH + 0.05 * S, L.uprightZ);
    animGroup.add(shoe);

    // Fore and aft diagonal timber struts
    const fwdStrut = makeStrutBetween(
      `strut_fwd_${tag}`,
      [sx * L.skidHalfX, L.skidH * 0.85, L.frameL * 0.5 - 0.18 * S],
      [sx * L.skidHalfX, L.skidH + L.uprightH * 0.72, L.uprightZ + 0.04 * S],
      [0.052 * S, 0.046 * S],
      matWoodDark,
      { embed: 0.028 * S, radialSeg: 8, parent: animGroup }
    );
    frameGroup.push(fwdStrut);

    const aftStrut = makeStrutBetween(
      `strut_aft_${tag}`,
      [sx * L.skidHalfX, L.skidH * 0.85, -L.frameL * 0.5 + 0.34 * S],
      [sx * L.skidHalfX, L.skidH + L.uprightH * 0.82, L.uprightZ - 0.04 * S],
      [0.056 * S, 0.048 * S],
      matWoodDark,
      { embed: 0.028 * S, radialSeg: 8, parent: animGroup }
    );
    frameGroup.push(aftStrut);

    // Top iron finial cap on uprights
    const finial = makeMesh(`upright_cap_${tag}`, shoeGeo, matIron);
    finial.scale.set(1.0, 0.45, 1.0);
    finial.position.set(sx * L.skidHalfX, L.skidH + L.uprightH - 0.015 * S, L.uprightZ);
    animGroup.add(finial);
  }
  uprightGeo.dispose();
  shoeGeo.dispose();

  // Upper stop crossbar & stitched leather impact buffer
  const stopBarGeo = makeRoundedBox(L.frameW + 0.10 * S, 0.16 * S, 0.17 * S, 0.018 * S, 2, smooth);
  const stopBarMesh = markNamedPart(makeMesh('siege_stop_crossbar', stopBarGeo, matWoodDark));
  stopBarMesh.position.set(0, L.stopBarY, L.uprightZ);
  animGroup.add(stopBarMesh);
  frameGroup.push(stopBarMesh);
  stopBarGeo.dispose();

  const cushionGeo = makeRoundedBox(L.frameW - L.uprightW * 2.2, 0.195 * S, 0.21 * S, 0.038 * S, 2, 2.25);
  const cushionMesh = markNamedPart(makeMesh('siege_stop_cushion', cushionGeo, matLeather));
  cushionMesh.position.set(0, L.stopBarY, L.uprightZ - 0.012 * S);
  animGroup.add(cushionMesh);
  cushionGeo.dispose();

  const stopStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.215 * S, 0.228 * S, 0.010 * S, 1, 2.8));
  for (const [si, sx] of [[1, -0.22 * S], [2, 0.22 * S]]) {
    const strap = makeMesh(`stop_strap_${si}`, stopStrapGeo, matBrass);
    strap.position.set(sx, L.stopBarY, L.uprightZ - 0.012 * S);
    animGroup.add(strap);
  }
  stopStrapGeo.dispose();

  // Side calibration gauge decal on left upright (+X outer face)
  const matRangeDecal = makeCanvasDecal('mat_siege_range_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B231C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#F2C14E';
    ctx2d.lineWidth = 4;
    for (let i = 0; i < 6; i++) {
      const y = 34 + i * 36;
      const len = i % 2 === 0 ? 52 : 30;
      ctx2d.beginPath();
      ctx2d.moveTo(22, y);
      ctx2d.lineTo(22 + len, y);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#F2E6D0';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ARC', w * 0.56, 62, w * 0.6);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('MAX', w * 0.56, 212, w * 0.6);
  }, { width: 128, height: 256, roughness: 0.36, metalness: 0.22 });

  if (uprightLMesh) {
    mountSurfaceDecal('siege_range_plaque', uprightLMesh, matRangeDecal, [0.115 * S, 0.28 * S], {
      face: '+x',
      offsetUV: [0, 0.14 * S],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  // 3. Torsion Rope Skein, Axle Shaft & Side Tension Ratchet Capstans
  const axleGeo = makeLatheProfile([
    [0, -(L.frameW * 0.5 + 0.14 * S)],
    [L.rAxle, -(L.frameW * 0.5 + 0.14 * S)],
    [L.rAxle, (L.frameW * 0.5 + 0.14 * S)],
    [0, (L.frameW * 0.5 + 0.14 * S)]
  ], 14);
  const axleMesh = markNamedPart(makeMesh('torsion_axle_shaft', axleGeo, matIronRadial));
  axleMesh.rotation.z = -Math.PI * 0.5;
  axleMesh.position.set(0, L.torsionY, L.torsionZ);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  const skeinHalfSpan = L.skidHalfX - L.skidW * 0.45;
  const skeinLen = skeinHalfSpan - L.armRootW * 0.55;
  const skeinGeo = makeLatheProfile([
    [0, -skeinLen * 0.5],
    [0.095 * S, -skeinLen * 0.5],
    [0.118 * S, -skeinLen * 0.25],
    [0.125 * S, 0],
    [0.118 * S, skeinLen * 0.25],
    [0.095 * S, skeinLen * 0.5],
    [0, skeinLen * 0.5]
  ], 14);
  const cogPts = makeCogPoints(10, L.rDrum, L.rDrum * 0.78, 0.46);
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.055 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  }));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const skein = markNamedPart(makeMesh(`torsion_skein_${tag}`, skeinGeo, matRope));
    skein.rotation.z = -Math.PI * 0.5;
    skein.position.set(sx * (L.armRootW * 0.55 + skeinLen * 0.5), L.torsionY, L.torsionZ);
    animGroup.add(skein);

    // Side torsion bearing cheek on skid
    const cheek = makeMesh(`torsion_cheek_${tag}`, makeRoundedBox(L.skidW * 0.92, 0.30 * S, 0.26 * S, 0.016 * S, 1, smooth), matWoodDark);
    cheek.position.set(sx * L.skidHalfX, L.skidH + 0.13 * S, L.torsionZ);
    animGroup.add(cheek);

    // Outer toothed tension capstan gear
    const capstan = markNamedPart(makeMesh(`torsion_capstan_${tag}`, cogGeo, matIronRadial));
    capstan.position.set(sx * (L.skidHalfX + L.skidW * 0.5 + 0.032 * S), L.torsionY, L.torsionZ);
    animGroup.add(capstan);

    const capBoss = makeMesh(`torsion_boss_${tag}`, rivetGeo, matBrass);
    capBoss.scale.set(2.4, 2.4, 2.4);
    capBoss.position.set(sx * (L.skidHalfX + L.skidW * 0.5 + 0.068 * S), L.torsionY, L.torsionZ);
    animGroup.add(capBoss);
  }
  skeinGeo.dispose();
  cogGeo.dispose();

  // 4. Optional Front Siege Mantlet Shield & Heraldic Crest Decal (Structure Knob)
  const matCrestDecal = makeCanvasDecal('mat_siege_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1F16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 22);
    ctx2d.lineTo(w * 0.68, 42);
    ctx2d.lineTo(w * 0.62, 92);
    ctx2d.lineTo(w * 0.5, 108);
    ctx2d.lineTo(w * 0.38, 92);
    ctx2d.lineTo(w * 0.32, 42);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('VII', w * 0.5, 76, w * 0.45);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.24 });

  if (hasFrontMantlet) {
    const mantletW = L.frameW + 0.16 * S;
    const mantletH = 0.62 * S;
    const mantletD = 0.068 * S;
    const mantletGeo = makeRoundedBox(mantletW, mantletH, mantletD, 0.014 * S, 2, smooth, 0.92);
    const mantletMesh = markNamedPart(makeMesh('siege_front_mantlet', mantletGeo, matWood));
    mantletMesh.position.set(0, L.skidH + mantletH * 0.46, L.frameL * 0.5 - 0.10 * S);
    mantletMesh.rotation.x = -0.18;
    animGroup.add(mantletMesh);
    frameGroup.push(mantletMesh);
    mantletGeo.dispose();

    const trimBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(mantletW + 0.02 * S, 0.055 * S, mantletD + 0.022 * S, 0.010 * S, 1, 2.8));
    for (const [ti, ty] of [[1, mantletH * 0.34], [2, -mantletH * 0.34]]) {
      const tBar = makeMesh(`mantlet_band_${ti}`, trimBarGeo, matIron);
      tBar.position.set(0, L.skidH + mantletH * 0.46 + ty * Math.cos(0.18), L.frameL * 0.5 - 0.10 * S - ty * Math.sin(0.18));
      tBar.rotation.x = -0.18;
      animGroup.add(tBar);
    }
    trimBarGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `mantlet_brace_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.skidHalfX - 0.02 * S), L.skidH * 0.9, L.frameL * 0.5 - 0.32 * S],
        [sx * (L.skidHalfX - 0.02 * S), L.skidH + mantletH * 0.58, L.frameL * 0.5 - 0.14 * S],
        [0.032 * S, 0.032 * S],
        matIron,
        { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
      );
    }

    mountSurfaceDecal('siege_mantlet_crest', mantletMesh, matCrestDecal, [0.36 * S, 0.18 * S], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  } else {
    mountSurfaceDecal('siege_bar_crest', stopBarMesh, matCrestDecal, [0.28 * S, 0.12 * S], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  // 5. Rear Windlass Winch Assembly (Autonomous Secondary Rotary Joint)
  const winchCheekGeo = makeRoundedBox(0.08 * S, 0.28 * S, 0.20 * S, 0.014 * S, 1, smooth);
  for (const sx of [-1, 1]) {
    const wc = makeMesh(`winch_cheek_${sx > 0 ? 'l' : 'r'}`, winchCheekGeo, matWoodDark);
    wc.position.set(sx * L.skidHalfX, L.skidH + 0.11 * S, L.winchZ);
    animGroup.add(wc);
  }
  winchCheekGeo.dispose();

  const winchPivot = markNamedPart(mountPivotAtLocal('winch_pivot', animGroup, [0, L.winchY, L.winchZ], {
    role: 'winch_drum',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  const drumHalfW = L.skidHalfX - 0.06 * S;
  const drumGeo = makeLatheProfile([
    [0, -drumHalfW],
    [L.rWinch * 1.35, -drumHalfW],
    [L.rWinch * 1.35, -drumHalfW + 0.035 * S],
    [L.rWinch, -drumHalfW + 0.045 * S],
    [L.rWinch, drumHalfW - 0.045 * S],
    [L.rWinch * 1.35, drumHalfW - 0.035 * S],
    [L.rWinch * 1.35, drumHalfW],
    [0, drumHalfW]
  ], 14);
  const drumMesh = markNamedPart(makeMesh('winch_rope_drum', drumGeo, matRope));
  drumMesh.rotation.z = -Math.PI * 0.5;
  winchPivot.add(drumMesh);
  drumGeo.dispose();

  const ratchetPts = makeCogPoints(12, L.rWinch * 1.65, L.rWinch * 1.32, 0.45);
  const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ratchetPts, 0.036 * S, 0.006 * S, {
    axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const ratchetMesh = makeMesh('winch_ratchet_wheel', ratchetGeo, matIronRadial);
  ratchetMesh.position.set(-L.skidHalfX - 0.065 * S, 0, 0);
  winchPivot.add(ratchetMesh);
  ratchetGeo.dispose();

  // Left-side asymmetric crank handle
  const crankX = L.skidHalfX + 0.065 * S;
  const crankArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.22 * S, 0.042 * S, 0.008 * S, 1, 2.8));
  const crankArm = makeMesh('winch_crank_arm', crankArmGeo, matIron);
  crankArm.position.set(crankX, 0.08 * S, 0);
  winchPivot.add(crankArm);
  crankArmGeo.dispose();

  const crankHandleGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.026 * S, 0.14 * S], [0.020 * S, 0.15 * S], [0, 0.15 * S]
  ], 10);
  const crankHandle = makeMesh('winch_crank_handle', crankHandleGeo, matWood);
  crankHandle.rotation.z = -Math.PI * 0.5;
  crankHandle.position.set(crankX + 0.01 * S, 0.17 * S, 0);
  winchPivot.add(crankHandle);
  crankHandleGeo.dispose();

  // 6. Side Kinetic Trigger Release Lever (Asymmetric Focal Affordance)
  const triggerPivot = markNamedPart(mountPivotAtLocal('release_lever_pivot', animGroup, [
    -(L.skidHalfX + L.skidW * 0.5 + 0.015 * S), L.skidH + 0.14 * S, L.winchZ + 0.24 * S
  ], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 35] }
  }));
  const triggerOffset = makeOffsetGroup(triggerPivot, 'trigger_rest_offset', { rot: [0.28 - cockAmount * 0.52, 0, 0] });

  const trigShaft = makeStrutBetween('trigger_lever_shaft', [0, 0, 0], [-0.03 * S, 0.34 * S, 0], [0.018 * S, 0.014 * S], matIron, {
    embed: 0.012 * S, radialSeg: 8, parent: triggerOffset
  });
  const trigGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
  const trigGem = markNamedPart(makeMesh('trigger_rune_grip', trigGemGeo, matRune, false));
  trigGem.position.set(-0.03 * S, 0.36 * S, 0);
  triggerOffset.add(trigGem);
  trigGemGeo.dispose();

  // 7. Articulated Siege Throwing Arm (Primary Hinge Mechanism: lever_pivot)
  // Negative X rotation tips +Y beam backward (-Z) into cocked position; +X swings forward (+Z) to fire.
  const armPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.torsionY, L.torsionZ], {
    role: 'throwing_arm_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-72, 18] },
    defaultOpenRatio: cockAmount
  }));

  const armCockRad = -(0.24 + cockAmount * 0.84);
  const armOffset = makeOffsetGroup(armPivot, 'lever_cock_offset', { rot: [armCockRad, 0, 0] });

  // Heavy iron pivot hub collar at [0, 0, 0]
  const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.armRootW + 0.065 * S, 0.22 * S, L.armRootD + 0.065 * S, 0.018 * S, 1, 2.8));
  const hubMesh = markNamedPart(makeMesh('arm_pivot_hub', hubGeo, matIron));
  hubMesh.position.set(0, 0.02 * S, 0);
  armOffset.add(hubMesh);
  hubGeo.dispose();

  // Tapered oak throwing beam
  const beamGeo = makeRoundedBox(L.armRootW, L.armLen, L.armRootD, 0.018 * S, 2, smooth, 0.68);
  const beamMesh = markNamedPart(makeMesh('siege_throwing_beam', beamGeo, matWood));
  beamMesh.position.set(0, L.armLen * 0.5 - 0.06 * S, 0);
  armOffset.add(beamMesh);
  beamGeo.dispose();

  // Forged iron reinforcement bands along throwing beam
  for (const [bi, frac] of [[1, 0.28], [2, 0.56], [3, 0.82]]) {
    const tScale = 1.0 - frac * 0.30;
    const bandW = L.armRootW * tScale + 0.024 * S;
    const bandD = L.armRootD * tScale + 0.024 * S;
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(bandW, 0.068 * S, bandD, 0.010 * S, 1, 2.8));
    const band = makeMesh(`arm_iron_band_${bi}`, bandGeo, matIron);
    band.position.set(0, L.armLen * frac - 0.06 * S, 0);
    armOffset.add(band);
    bandGeo.dispose();

    const bRivet = makeMesh(`arm_band_rivet_${bi}`, rivetGeo, matBrass);
    bRivet.position.set(0, L.armLen * frac - 0.06 * S, bandD * 0.5 + 0.008 * S);
    armOffset.add(bRivet);
  }

  // Sculpted watertight projectile throwing cup / spoon at arm tip
  const cupBaseY = L.armLen - 0.09 * S;
  const cupGeo = makeLatheProfile([
    [0, 0],
    [L.rCup * 0.48, 0.008 * S],
    [L.rCup * 0.86, 0.055 * S],
    [L.rCup * 1.02, 0.135 * S],
    [L.rCup * 1.04, 0.165 * S],
    [L.rCup * 0.90, 0.172 * S],
    [L.rCup * 0.82, 0.132 * S],
    [L.rCup * 0.58, 0.062 * S],
    [0, 0.042 * S]
  ], 18);
  const cupMesh = markNamedPart(makeMesh('arm_throwing_cup', cupGeo, matWoodDark));
  cupMesh.position.set(0, cupBaseY, 0.03 * S);
  cupMesh.rotation.x = 0.28;
  armOffset.add(cupMesh);
  cupGeo.dispose();

  // Iron rim collar around throwing cup
  const cupRimGeo = new THREE.TorusGeometry(L.rCup * 0.97, 0.018 * S, 8, 18);
  const cupRim = makeMesh('arm_cup_rim', cupRimGeo, matBrass);
  cupRim.rotation.x = Math.PI * 0.5 + 0.28;
  cupRim.position.set(0, cupBaseY + 0.155 * S * Math.cos(0.28), 0.03 * S + 0.155 * S * Math.sin(0.28));
  armOffset.add(cupRim);
  cupRimGeo.dispose();

  // Rear iron pullback catch hook on the throwing arm
  const hookGeo = makeTaperedTube([
    [0, cupBaseY - 0.06 * S, -0.02 * S],
    [0, cupBaseY - 0.08 * S, -0.14 * S],
    [0, cupBaseY - 0.16 * S, -0.15 * S],
    [0, cupBaseY - 0.17 * S, -0.09 * S]
  ], [0.022 * S, 0.020 * S, 0.016 * S, 0.012 * S], 12, 8);
  const hookMesh = markNamedPart(makeMesh('arm_pullback_hook', hookGeo, matIron));
  armOffset.add(hookMesh);
  hookGeo.dispose();

  // Seated faceted siege boulder with localized glowing runic core crystal
  const boulderGeo = makeFaceted(makeSmoothBlob(L.rBoulder, {
    wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.8, scaleX: 1.05, scaleY: 0.94, scaleZ: 1.02, seed: 19
  }));
  bakeConvexEdgeHighlight(boulderGeo);
  const boulderY = cupBaseY + 0.145 * S;
  const boulderZ = 0.068 * S;
  const boulderMesh = markNamedPart(makeMesh('siege_boulder', boulderGeo, matStone));
  boulderMesh.position.set(0, boulderY, boulderZ);
  boulderMesh.rotation.set(rand() * 0.4, rand() * 0.6, rand() * 0.3);
  armOffset.add(boulderMesh);
  boulderGeo.dispose();

  // Localized glowing rune shard embedded in the boulder (<= 10% emissive accent)
  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
  const boulderRune = makeMesh('boulder_rune_shard', shardGeo, matRune, false);
  boulderRune.position.set(0.045 * S, boulderY + L.rBoulder * 0.62, boulderZ + 0.042 * S);
  boulderRune.rotation.set(0.4, 0.5, -0.3);
  armOffset.add(boulderRune);
  shardGeo.dispose();

  // Taut winch pullback rope anchored from winch drum to rear hook world-equivalent local coords
  const hookYInArm = cupBaseY - 0.12 * S;
  const hookZInArm = -0.13 * S;
  const cosA = Math.cos(armCockRad);
  const sinA = Math.sin(armCockRad);
  const hookYWorld = L.torsionY + hookYInArm * cosA - hookZInArm * sinA;
  const hookZWorld = L.torsionZ + hookYInArm * sinA + hookZInArm * cosA;
  const ropeGeo = makeTaperedTube([
    [0, L.winchY + L.rWinch * 0.85, L.winchZ],
    [0, (L.winchY + hookYWorld) * 0.5 - 0.03 * S, (L.winchZ + hookZWorld) * 0.5],
    [0, hookYWorld, hookZWorld]
  ], 0.015 * S, 10, 6);
  const ropeMesh = markNamedPart(makeMesh('winch_pullback_rope', ropeGeo, matRope));
  animGroup.add(ropeMesh);
  ropeGeo.dispose();

  // Optional spare boulder resting on rear ballast deck when armored mantlet kit is active
  if (hasFrontMantlet) {
    const spareGeo = makeFaceted(makeSmoothBlob(L.rBoulder * 0.82, {
      wSeg: 10, hSeg: 8, amp: 0.11, freq: 3.1, scaleX: 1.04, scaleY: 0.92, scaleZ: 1.0, seed: 42
    }));
    bakeConvexEdgeHighlight(spareGeo);
    const spareMesh = makeMesh('spare_siege_boulder', spareGeo, matStone);
    spareMesh.position.set(0.18 * S, L.deckY + L.deckH * 0.5 + L.rBoulder * 0.72, -L.frameL * 0.22);
    spareMesh.rotation.set(0.2, 0.9, -0.15);
    animGroup.add(spareMesh);
    spareGeo.dispose();
  }

  rivetGeo.dispose();

  // 8. Standard Strongly-Bound Sockets
  addSocket('interior_socket', armOffset, [0, boulderY, boulderZ], [0, 0, 0], {
    accepts: ['projectile', 'prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.stopBarY + 0.105 * S, L.uprightZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-0.16 * S, L.deckY + L.deckH * 0.5, -L.frameL * 0.24], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'projectile']
  });

  // 9. Analytical Colliders
  addAutoCollider(frameGroup, {
    name: 'col_siege_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(armOffset, {
    name: 'col_throwing_arm',
    type: 'box',
    parentNode: armOffset,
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