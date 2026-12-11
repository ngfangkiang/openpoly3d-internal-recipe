// Asset: catapult_throwing_arm | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'catapult_throwing_arm',
  name: 'Catapult Throwing Arm',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trigger', 'projectile_launcher', 'customizable_colorway'],
  sceneTags: ['catapult', 'siege', 'medieval', 'throwing_arm', 'trap', 'mechanism', 'launcher'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the sculpted throwing spoon cup for boulders, fire-pots, or launchable pickups',
    top_stack: 'Rear winch deck platform for stacking small ammo crates or trigger props',
    vfx_launch: 'Upper rim of the throwing spoon for launch trail or spark burst VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'oak_iron',
      options: ['oak_iron', 'war_crimson', 'arcane_siege']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armLength: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.10,
      max: 1.85,
      step: 0.05
    },
    hasBoulderAmmo: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    cockedAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      label: 'Oak & Iron Torsion Arm',
      values: { colorway: 'oak_iron', accentColor: '', armLength: 1.45, hasBoulderAmmo: true, cockedAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Fired Frame',
      values: { colorway: 'oak_iron', accentColor: '', armLength: 1.10, hasBoulderAmmo: false, cockedAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Crimson Siege Arm',
      values: { colorway: 'war_crimson', accentColor: '', armLength: 1.85, hasBoulderAmmo: true, cockedAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Ember Launcher',
      values: { colorway: 'arcane_siege', accentColor: '#00E5FF', armLength: 1.50, hasBoulderAmmo: true, cockedAmount: 0.70, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long-Arm Cocked Unloaded',
      values: { colorway: 'war_crimson', accentColor: '#FF9E2C', armLength: 1.70, hasBoulderAmmo: false, cockedAmount: 0.95, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'siege_boulder_pile',
    'medieval_winch_crank',
    'fortified_timber_barricade',
    'flaming_oil_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['oak_iron', 'war_crimson', 'arcane_siege'], 'oak_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armLength = clamp(options.armLength, 1.10, 1.85, 1.45);
  const hasBoulderAmmo = options.hasBoulderAmmo !== undefined ? Boolean(options.hasBoulderAmmo) : true;
  const cockedAmount = clamp(options.cockedAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, armLength, hasBoulderAmmo, cockedAmount, nightMode, scale: scaleVal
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
      wood: '#946237',
      darkWood: '#633F22',
      iron: '#3A414A',
      brass: '#D4A24C',
      rope: '#C9B182',
      leather: '#5A3A22',
      stone: '#727A85',
      glow: '#FF9E2C'
    },
    war_crimson: {
      wood: '#7E352B',
      darkWood: '#4E221D',
      iron: '#2F343D',
      brass: '#E2B452',
      rope: '#C5AC7E',
      leather: '#4B2A1E',
      stone: '#666E78',
      glow: '#FF5A2C'
    },
    arcane_siege: {
      wood: '#4B4457',
      darkWood: '#312C3B',
      iron: '#343D4B',
      brass: '#B8C4D0',
      rope: '#9CA6B5',
      leather: '#3B3447',
      stone: '#5E6878',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.oak_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const railW = 0.14 * S;
  const railH = 0.14 * S;
  const baseD = 1.48 * S;
  const baseHalfW = 0.42 * S;
  const pivotY = 0.34 * S;
  const pivotZ = 0.08 * S;
  const stopZ = 0.38 * S;
  const stopY = 0.92 * S;
  const winchZ = -0.58 * S;
  const winchY = 0.28 * S;
  const armLen = armLength * S;
  const armW = 0.115 * S;
  const armD = 0.105 * S;
  const rSkein = 0.105 * S;
  const rWinch = 0.095 * S;
  const rSpoon = 0.21 * S;
  const rBoulder = 0.145 * S;
  const rRivet = 0.014 * S;
  const armRotX = 0.22 - cockedAmount * 1.40;
  const hookLocalY = armLen * 0.72;
  const hookLocalZ = -armD * 0.56;

  const L = strictLayout({
    S, railW, railH, baseD, baseHalfW,
    pivotY, pivotZ, stopZ, stopY, winchZ, winchY,
    armLen, armW, armD, rSkein, rWinch, rSpoon, rBoulder, rRivet,
    armRotX, hookLocalY, hookLocalZ
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const weatherVal = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');

  const matWood = makeMat('mat_catapult_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: weatherVal
  });
  const matDarkWood = makeMat('mat_catapult_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: weatherVal
  });
  const matIron = makeMat('mat_catapult_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: weatherVal
  });
  const matBrass = makeMat('mat_catapult_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRope = makeMat('mat_catapult_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket', aoAxis: 'radial_x'
  });
  const matLeather = makeMat('mat_catapult_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.72, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matStone = makeMat('mat_catapult_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matGlow = makeMat('mat_catapult_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.oak_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_catapult_wood) matByName.mat_catapult_wood.color.set(p.wood);
    if (matByName.mat_catapult_dark_wood) matByName.mat_catapult_dark_wood.color.set(p.darkWood);
    if (matByName.mat_catapult_iron) matByName.mat_catapult_iron.color.set(p.iron);
    if (matByName.mat_catapult_brass) matByName.mat_catapult_brass.color.set(p.brass);
    if (matByName.mat_catapult_rope) matByName.mat_catapult_rope.color.set(p.rope);
    if (matByName.mat_catapult_leather) matByName.mat_catapult_leather.color.set(p.leather);
    if (matByName.mat_catapult_stone) matByName.mat_catapult_stone.color.set(p.stone);
    if (matByName.mat_catapult_glow) {
      matByName.mat_catapult_glow.color.set(gHex);
      setDayEmissive(matByName.mat_catapult_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_catapult_glow, gHex, 1.45);
    }
  });

  // 1. Grounded Timber Skid Frame & Crossbeams
  const skidGeo = makeRoundedBox(L.railW, L.railH, L.baseD, 0.018 * S, 2, smoothVal);
  const footShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW + 0.022 * S, 0.055 * S, 0.18 * S, 0.012 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const skid = markNamedPart(makeMesh(`catapult_skid_${tag}`, skidGeo, matWood));
    skid.position.set(sx * L.baseHalfW, L.railH * 0.5, 0);
    animGroup.add(skid);

    for (const [endTag, ez] of [['f', L.baseD * 0.5 - 0.095 * S], ['b', -L.baseD * 0.5 + 0.095 * S]]) {
      const shoe = makeMesh(`skid_iron_shoe_${tag}_${endTag}`, footShoeGeo, matIron);
      shoe.position.set(sx * L.baseHalfW, 0.032 * S, ez);
      animGroup.add(shoe);

      const rivet = makeMesh(`skid_rivet_${tag}_${endTag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.baseHalfW + L.railW * 0.5 + 0.010 * S), 0.042 * S, ez);
      animGroup.add(rivet);
    }
  }
  skidGeo.dispose();
  footShoeGeo.dispose();

  const innerSpanX = L.baseHalfW * 2 - L.railW * 0.72;
  const frontBeamGeo = makeRoundedBox(innerSpanX, L.railH * 0.84, 0.13 * S, 0.015 * S, 2, smoothVal);
  const frontBeam = markNamedPart(makeMesh('catapult_crossbeam_front', frontBeamGeo, matDarkWood));
  frontBeam.position.set(0, L.railH * 0.48, 0.58 * S);
  animGroup.add(frontBeam);

  const rearBeam = markNamedPart(makeMesh('catapult_crossbeam_rear', frontBeamGeo, matDarkWood));
  rearBeam.position.set(0, L.railH * 0.48, -0.58 * S);
  animGroup.add(rearBeam);

  const midBeamGeo = makeRoundedBox(innerSpanX, L.railH * 0.72, 0.18 * S, 0.014 * S, 2, smoothVal);
  const midBeam = makeMesh('catapult_crossbeam_mid', midBeamGeo, matDarkWood);
  midBeam.position.set(0, L.railH * 0.42, L.pivotZ);
  animGroup.add(midBeam);
  frontBeamGeo.dispose();
  midBeamGeo.dispose();

  const deckPlankGeo = makeRoundedBox(innerSpanX - 0.04 * S, 0.038 * S, 0.34 * S, 0.008 * S, 1, 2.4);
  const rearDeck = markNamedPart(makeMesh('catapult_rear_deck', deckPlankGeo, matWood));
  rearDeck.position.set(0, L.railH * 0.90 + 0.016 * S, -0.34 * S);
  animGroup.add(rearDeck);
  deckPlankGeo.dispose();

  // Front painted siege crest decal
  const matCrestDecal = makeCanvasDecal('mat_siege_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B221C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 16);
    ctx2d.lineTo(w * 0.5 + 32, h - 18);
    ctx2d.lineTo(w * 0.5 - 32, h - 18);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SIEGE MK-IV', w * 0.5, h * 0.56, w - 36);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.18 });
  mountSurfaceDecal('catapult_front_plaque', frontBeam, matCrestDecal, [0.42 * S, 0.095 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Torsion Cheek Housings, Rope Skein & Tensioner Ratchets
  const cheekGeo = makeRoundedBox(0.145 * S, 0.36 * S, 0.36 * S, 0.022 * S, 2, smoothVal, 0.88);
  const tensionCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(10, 0.125 * S, 0.092 * S, 0.46),
    0.036 * S, 0.007 * S, { axis: 'x', bevelSegments: 1 }
  ));
  const capNutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.075 * S, 0.075 * S, 0.012 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`torsion_cheek_${tag}`, cheekGeo, matWood));
    cheek.position.set(sx * L.baseHalfW, L.railH + 0.165 * S, L.pivotZ);
    animGroup.add(cheek);

    const cog = makeMesh(`torsion_tensioner_${tag}`, tensionCogGeo, matIron);
    cog.position.set(sx * (L.baseHalfW + 0.088 * S), L.pivotY, L.pivotZ);
    animGroup.add(cog);

    const capNut = makeMesh(`torsion_cap_${tag}`, capNutGeo, matBrass);
    capNut.position.set(sx * (L.baseHalfW + 0.118 * S), L.pivotY, L.pivotZ);
    animGroup.add(capNut);
  }
  cheekGeo.dispose();
  tensionCogGeo.dispose();
  capNutGeo.dispose();

  const skeinHalfSpan = L.baseHalfW - 0.04 * S;
  const skeinPts = [[0, -skeinHalfSpan]];
  const skeinRibs = 12;
  for (let i = 0; i <= skeinRibs; i++) {
    const t = i / skeinRibs;
    const y = -skeinHalfSpan + t * (skeinHalfSpan * 2);
    const wave = Math.sin(t * Math.PI * 10) * 0.012 * S;
    const bulge = Math.sin(t * Math.PI) * 0.018 * S;
    skeinPts.push([L.rSkein + bulge + wave, y]);
  }
  skeinPts.push([0, skeinHalfSpan]);
  const skeinGeo = makeLatheProfile(skeinPts, 16);
  const skeinMesh = markNamedPart(makeMesh('torsion_rope_skein', skeinGeo, matRope));
  skeinMesh.rotation.z = -Math.PI * 0.5;
  skeinMesh.position.set(0, L.pivotY, L.pivotZ);
  animGroup.add(skeinMesh);
  skeinGeo.dispose();

  // 3. Front A-Frame Padded Stop Arch
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.09 * S, 0.16 * S, 0.014 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const post = markNamedPart(makeStrutBetween(
      `stop_post_${tag}`,
      [sx * L.baseHalfW, L.railH * 0.85, L.stopZ],
      [sx * (L.baseHalfW - 0.055 * S), L.stopY, L.stopZ],
      [0.062 * S, 0.052 * S],
      matWood,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    ));
    post.castShadow = true;

    makeStrutBetween(
      `stop_brace_front_${tag}`,
      [sx * L.baseHalfW, L.railH * 0.88, 0.64 * S],
      [sx * (L.baseHalfW - 0.036 * S), L.stopY * 0.72, L.stopZ],
      [0.044 * S, 0.040 * S],
      matDarkWood,
      { embed: 0.024 * S, radialSeg: 8, parent: animGroup }
    );

    makeStrutBetween(
      `stop_brace_rear_${tag}`,
      [sx * L.baseHalfW, L.pivotY + 0.10 * S, L.pivotZ],
      [sx * (L.baseHalfW - 0.042 * S), L.stopY * 0.80, L.stopZ],
      [0.042 * S, 0.038 * S],
      matDarkWood,
      { embed: 0.024 * S, radialSeg: 8, parent: animGroup }
    );

    const footCollar = makeMesh(`stop_collar_${tag}`, collarGeo, matIron);
    footCollar.position.set(sx * L.baseHalfW, L.railH + 0.035 * S, L.stopZ);
    animGroup.add(footCollar);
  }
  collarGeo.dispose();

  const stopBarW = L.baseHalfW * 2 + 0.08 * S;
  const stopBarGeo = makeRoundedBox(stopBarW, 0.125 * S, 0.135 * S, 0.022 * S, 2, smoothVal);
  const stopBar = markNamedPart(makeMesh('stop_crossbar', stopBarGeo, matWood));
  stopBar.position.set(0, L.stopY, L.stopZ);
  animGroup.add(stopBar);
  stopBarGeo.dispose();

  const cushionGeo = makeRoundedBox(0.32 * S, 0.145 * S, 0.165 * S, 0.038 * S, 2, 2.2);
  const cushion = markNamedPart(makeMesh('stop_leather_cushion', cushionGeo, matLeather));
  cushion.position.set(0, L.stopY, L.stopZ - 0.015 * S);
  animGroup.add(cushion);
  cushionGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.162 * S, 0.182 * S, 0.008 * S, 1, 2.8));
  for (const [si, sx] of [[1, -0.105 * S], [2, 0.105 * S]]) {
    const strap = makeMesh(`cushion_strap_${si}`, strapGeo, matBrass);
    strap.position.set(sx, L.stopY, L.stopZ - 0.015 * S);
    animGroup.add(strap);
  }
  strapGeo.dispose();

  // Standard core_pivot on front stop-arch crest emblem (glowing arcane sight/crest)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.stopY, L.stopZ + 0.082 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const crestFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.075 * S], [0.068 * S, 0.02 * S], [0.048 * S, -0.065 * S], [0, -0.085 * S], [-0.048 * S, -0.065 * S], [-0.068 * S, 0.02 * S]],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const crestFrame = makeMesh('stop_crest_frame', crestFrameGeo, matBrass);
  corePivot.add(crestFrame);
  crestFrameGeo.dispose();

  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const coreGem = markNamedPart(makeMesh('catapult_core_gem', coreGemGeo, matGlow, false));
  coreGem.position.set(0, 0, 0.018 * S);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  // 4. Articulated Throwing Arm (Zeroed Rest Pose via lever_pivot -> lever_offset)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.pivotY, L.pivotZ], {
    role: 'throwing_arm_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 16] },
    defaultOpenRatio: cockedAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_cock_offset', { rot: [L.armRotX, 0, 0] });

  const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.armW + 0.048 * S, 0.22 * S, L.armD + 0.056 * S, 0.024 * S, 2, 2.6));
  const hubMesh = markNamedPart(makeMesh('arm_torsion_hub', hubGeo, matIron));
  hubMesh.position.set(0, 0.02 * S, 0);
  leverOffset.add(hubMesh);
  hubGeo.dispose();

  const beamGeo = makeRoundedBox(L.armW, L.armLen, L.armD, 0.018 * S, 2, smoothVal, 0.72);
  const beamMesh = markNamedPart(makeMesh('throwing_beam', beamGeo, matWood));
  beamMesh.position.set(0, L.armLen * 0.5, 0);
  leverOffset.add(beamMesh);
  beamGeo.dispose();

  // Forged iron reinforcement collars & brass rivets along throwing beam
  for (const [idx, frac] of [[1, 0.24], [2, 0.50], [3, 0.76]]) {
    const taperAtY = 1.0 - 0.28 * frac;
    const bandW = L.armW * taperAtY + 0.026 * S;
    const bandD = L.armD * taperAtY + 0.026 * S;
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(bandW, 0.052 * S, bandD, 0.010 * S, 1, 2.8));
    const band = makeMesh(`arm_iron_band_${idx}`, bandGeo, matIron);
    band.position.set(0, L.armLen * frac, 0);
    leverOffset.add(band);
    bandGeo.dispose();

    for (const sx of [-1, 1]) {
      const riv = makeMesh(`arm_band_rivet_${idx}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      riv.position.set(sx * (bandW * 0.5 + 0.004 * S), L.armLen * frac, 0);
      leverOffset.add(riv);
    }
  }

  // Front impact bumper plate where the beam strikes the leather cushion
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.armW * 0.96, 0.16 * S, 0.032 * S, 0.008 * S, 1, 2.8));
  const bumper = makeMesh('arm_impact_bumper', bumperGeo, matBrass);
  bumper.position.set(0, L.armLen * 0.40, L.armD * 0.44 + 0.012 * S);
  leverOffset.add(bumper);
  bumperGeo.dispose();

  // Rear pullback iron hook loop
  const hookGeo = new THREE.TorusGeometry(0.042 * S, 0.012 * S, 8, 14);
  const hookMesh = markNamedPart(makeMesh('arm_pullback_hook', hookGeo, matIron));
  hookMesh.rotation.y = Math.PI * 0.5;
  hookMesh.position.set(0, L.hookLocalY, L.hookLocalZ);
  leverOffset.add(hookMesh);
  hookGeo.dispose();

  // Watertight Hollow Throwing Spoon Cup (Lathe outer shell + concave inner cavity)
  const spoonY = L.armLen - 0.02 * S;
  const spoonZ = -0.02 * S;
  const spoonPts = [
    [0, 0],
    [L.rSpoon * 0.56, 0.010 * S],
    [L.rSpoon * 0.94, 0.055 * S],
    [L.rSpoon, 0.135 * S],
    [L.rSpoon * 0.96, 0.162 * S],
    [L.rSpoon * 0.84, 0.162 * S],
    [L.rSpoon * 0.78, 0.112 * S],
    [L.rSpoon * 0.46, 0.054 * S],
    [0, 0.042 * S]
  ];
  const spoonGeo = makeLatheProfile(spoonPts, 18);
  const spoonMesh = markNamedPart(makeMesh('throwing_spoon_cup', spoonGeo, matDarkWood));
  spoonMesh.position.set(0, spoonY, spoonZ);
  spoonMesh.rotation.x = 0.22;
  leverOffset.add(spoonMesh);
  spoonGeo.dispose();

  // Brass rim ring + twin iron cradling straps
  const rimGeo = new THREE.TorusGeometry(L.rSpoon * 0.91, 0.018 * S, 8, 18);
  const rimMesh = makeMesh('spoon_brass_rim', rimGeo, matBrass);
  rimMesh.rotation.x = Math.PI * 0.5 + 0.22;
  rimMesh.position.set(0, spoonY + 0.148 * S, spoonZ + 0.032 * S);
  leverOffset.add(rimMesh);
  rimGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `spoon_cradle_strap_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.armW * 0.36), L.armLen * 0.84, 0],
      [sx * (L.rSpoon * 0.88), spoonY + 0.125 * S, spoonZ + 0.02 * S],
      [0.018 * S, 0.016 * S],
      matIron,
      { embed: 0.018 * S, radialSeg: 8, parent: leverOffset }
    );
  }

  // Optional Siege Boulder / Ember-Core Ammo inside Spoon Cup
  if (hasBoulderAmmo) {
    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rBoulder, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.6, scaleX: 1.04, scaleY: 0.94, scaleZ: 1.02, seed: 19
    })));
    const boulderMesh = markNamedPart(makeMesh('siege_boulder_ammo', boulderGeo, matStone));
    boulderMesh.position.set(0, spoonY + L.rBoulder * 0.92 + 0.025 * S, spoonZ + 0.025 * S);
    boulderMesh.rotation.set(0.18 + (rand() - 0.5) * 0.1, 0.4, (rand() - 0.5) * 0.1);
    leverOffset.add(boulderMesh);
    boulderGeo.dispose();

    const cageBandGeo = new THREE.TorusGeometry(L.rBoulder * 0.98, 0.013 * S, 6, 16);
    for (const [ci, rotZ] of [[1, 0], [2, Math.PI * 0.5]]) {
      const cage = makeMesh(`boulder_iron_band_${ci}`, cageBandGeo, matIron);
      cage.position.copy(boulderMesh.position);
      cage.rotation.set(0.22, rotZ, 0.35 * ci);
      leverOffset.add(cage);
    }
    cageBandGeo.dispose();

    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
    const ember = makeMesh('boulder_ember_core', emberGeo, matGlow, false);
    ember.position.set(0, boulderMesh.position.y + L.rBoulder * 0.72, boulderMesh.position.z + 0.032 * S);
    leverOffset.add(ember);
    emberGeo.dispose();
  }

  // 5. Rear Winch Drum, Ratchet Wheel, Hand Crank & Asymmetric Release Lever
  const winchHalfSpan = L.baseHalfW - 0.03 * S;
  const winchPts = [[0, -winchHalfSpan]];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    const y = -winchHalfSpan + t * (winchHalfSpan * 2);
    const coil = Math.sin(t * Math.PI * 10) * 0.008 * S;
    winchPts.push([L.rWinch + coil, y]);
  }
  winchPts.push([0, winchHalfSpan]);
  const winchGeo = makeLatheProfile(winchPts, 14);
  const winchDrum = markNamedPart(makeMesh('rear_winch_drum', winchGeo, matRope));
  winchDrum.rotation.z = -Math.PI * 0.5;
  winchDrum.position.set(0, L.winchY, L.winchZ);
  animGroup.add(winchDrum);
  winchGeo.dispose();

  const winchPostGeo = makeRoundedBox(0.115 * S, 0.24 * S, 0.16 * S, 0.016 * S, 2, smoothVal);
  for (const sx of [-1, 1]) {
    const post = makeMesh(`winch_bearing_${sx > 0 ? 'l' : 'r'}`, winchPostGeo, matDarkWood);
    post.position.set(sx * L.baseHalfW, L.railH + 0.11 * S, L.winchZ);
    animGroup.add(post);
  }
  winchPostGeo.dispose();

  // Right-side (-X) winch ratchet wheel + hand crank
  const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(12, 0.145 * S, 0.108 * S, 0.44),
    0.034 * S, 0.006 * S, { axis: 'x', bevelSegments: 1 }
  ));
  const ratchetWheel = markNamedPart(makeMesh('winch_ratchet_wheel', ratchetGeo, matIron));
  ratchetWheel.position.set(-(L.baseHalfW + 0.082 * S), L.winchY, L.winchZ);
  animGroup.add(ratchetWheel);
  ratchetGeo.dispose();

  const crankX = -(L.baseHalfW + 0.125 * S);
  makeStrutBetween(
    'winch_crank_arm',
    [crankX, L.winchY, L.winchZ],
    [crankX, L.winchY + 0.18 * S, L.winchZ - 0.06 * S],
    [0.022 * S, 0.018 * S],
    matBrass,
    { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'winch_crank_handle',
    [crankX, L.winchY + 0.18 * S, L.winchZ - 0.06 * S],
    [crankX - 0.12 * S, L.winchY + 0.18 * S, L.winchZ - 0.06 * S],
    [0.022 * S, 0.024 * S],
    matWood,
    { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
  );

  // Left-side (+X) asymmetric release trigger lever
  const triggerBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.095 * S, 0.12 * S, 0.012 * S, 1, 2.8));
  const triggerBase = makeMesh('release_trigger_housing', triggerBaseGeo, matIron);
  triggerBase.position.set(L.baseHalfW + 0.065 * S, L.winchY, L.winchZ + 0.10 * S);
  animGroup.add(triggerBase);
  triggerBaseGeo.dispose();

  makeStrutBetween(
    'release_trigger_lever',
    [L.baseHalfW + 0.085 * S, L.winchY, L.winchZ + 0.10 * S],
    [L.baseHalfW + 0.145 * S, L.winchY + 0.25 * S, L.winchZ + 0.18 * S],
    [0.016 * S, 0.014 * S],
    matIron,
    { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
  );
  const knobGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, seed: 3 });
  const triggerKnob = markNamedPart(makeMesh('release_trigger_knob', knobGeo, matBrass));
  triggerKnob.position.set(L.baseHalfW + 0.145 * S, L.winchY + 0.26 * S, L.winchZ + 0.185 * S);
  animGroup.add(triggerKnob);
  knobGeo.dispose();

  // Dynamic pullback rope bridging rear winch drum to rotated arm pullback hook
  const cosA = Math.cos(L.armRotX);
  const sinA = Math.sin(L.armRotX);
  const hookWorldY = L.pivotY + L.hookLocalY * cosA - L.hookLocalZ * sinA;
  const hookWorldZ = L.pivotZ + L.hookLocalY * sinA + L.hookLocalZ * cosA;
  makeStrutBetween(
    'pullback_tension_rope',
    [0, L.winchY + L.rWinch * 0.72, L.winchZ],
    [0, hookWorldY, hookWorldZ],
    [0.016 * S, 0.016 * S],
    matRope,
    { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
  );

  rivetGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', leverOffset, [0, spoonY + 0.10 * S, spoonZ + 0.02 * S], [0.22, 0, 0], {
    accepts: ['projectile', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.railH * 0.90 + 0.036 * S, -0.34 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_launch', leverOffset, [0, spoonY + 0.18 * S, spoonZ + L.rSpoon * 0.75], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_trail']
  });

  addAutoCollider([frontBeam, rearBeam, stopBar], {
    name: 'col_catapult_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider([beamMesh, spoonMesh], {
    name: 'col_throwing_arm',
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