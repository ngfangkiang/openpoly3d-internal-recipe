// Asset: iron_brewing_pot | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Cast-iron brewing cauldron with hinged domed lid, bubbling brew, hanging ladle, and optional ember hearth.
export const meta = {
  id: 'iron_brewing_pot',
  name: 'Iron Brewing Pot',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['alchemy', 'brewing', 'cauldron', 'iron', 'pot', 'crafting', 'hearth', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the simmering brew surface for steam VFX or ingredient drops',
    top_stack: 'Crown of the closed iron lid for stacking small props or vials',
    slot_1: 'Floor-level side spot beside the pot for a spice jar or potion bottle'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alchemist_emerald',
      options: ['alchemist_emerald', 'hearth_amber', 'arcane_amethyst']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    potWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.58,
      max: 0.98,
      step: 0.04
    },
    hasHearthBase: {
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
      label: 'Alchemist Emerald Cauldron',
      values: { colorway: 'alchemist_emerald', accentColor: '', potWidth: 0.76, hasHearthBase: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Travel Kettle',
      values: { colorway: 'hearth_amber', accentColor: '', potWidth: 0.58, hasHearthBase: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Arcane Cauldron',
      values: { colorway: 'arcane_amethyst', accentColor: '', potWidth: 0.98, hasHearthBase: true, openAmount: 0.55, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Midnight Simmering Brew',
      values: { colorway: 'alchemist_emerald', accentColor: '#00E5FF', potWidth: 0.82, hasHearthBase: true, openAmount: 0.65, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Hearth Stew Pot',
      values: { colorway: 'hearth_amber', accentColor: '#FF9E2C', potWidth: 0.90, hasHearthBase: false, openAmount: 0.35, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'alchemy_potion_rack',
    'wooden_herb_mortar',
    'hanging_iron_lantern',
    'stacked_firewood_bundle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alchemist_emerald', 'hearth_amber', 'arcane_amethyst'], 'alchemist_emerald');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const potWidth = clamp(options.potWidth, 0.58, 0.98, 0.76);
  const hasHearthBase = options.hasHearthBase !== undefined ? Boolean(options.hasHearthBase) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, potWidth, hasHearthBase, openAmount, nightMode, scale: scaleVal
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
    alchemist_emerald: { iron: '#343B44', steel: '#4D5764', brass: '#D4A24C', stone: '#767E8A', wood: '#8C5B34', brew: '#38D989', ember: '#FF7A24', leather: '#6B4226' },
    hearth_amber:      { iron: '#3B3734', steel: '#57504A', brass: '#C98F42', stone: '#847B72', wood: '#9C6B3F', brew: '#FF9E2C', ember: '#FF6B1A', leather: '#5E3A22' },
    arcane_amethyst:   { iron: '#2F3342', steel: '#484E64', brass: '#C8A85A', stone: '#686D7D', wood: '#6E472C', brew: '#C84BFF', ember: '#FF3B6B', leather: '#4D3244' }
  };
  const pal = PALETTES[colorway] || PALETTES.alchemist_emerald;
  const brewHex = resolveHex(accentColor, pal.brew);

  const S = scaleVal;
  const rBelly = potWidth * 0.5 * S;
  const rNeck = rBelly * 0.80;
  const rRim = rBelly * 0.84;
  const rRimOuter = rRim + 0.032 * S;
  const rInnerRim = rRim - 0.022 * S;
  const potBotY = 0.145 * S;
  const potH = 0.44 * S;
  const rimTopY = potBotY + potH;
  const bellyY = potBotY + potH * 0.46;
  const brewY = rimTopY - 0.072 * S;
  const lidHingeY = rimTopY + 0.005 * S;
  const lidHingeZ = -(rRimOuter + 0.012 * S);
  const lidDomeH = 0.125 * S;
  const rLegFoot = rBelly * 0.74;
  const rStone = 0.068 * S;
  const rHearthRing = Math.max(rBelly * 1.06, rLegFoot + 0.055 * S + rStone + 0.018 * S);

  const L = strictLayout({
    S, rBelly, rNeck, rRim, rRimOuter, rInnerRim,
    potBotY, potH, rimTopY, bellyY, brewY,
    lidHingeY, lidHingeZ, lidDomeH, rLegFoot, rStone, rHearthRing
  });

  const matIron = makeMat('mat_pot_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.82,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_pot_steel', 'secondary_trim', {
    color: pal.steel, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_pot_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
  });
  const matStone = makeMat('mat_hearth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matWood = makeMat('mat_ladle_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matCharred = makeMat('mat_charred_wood', 'wood_natural', {
    color: '#3D2E26', roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'bark'
  });
  const matLeather = makeMat('mat_pouch_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'leather'
  });
  const matBrew = makeMat('mat_brew_liquid', 'emissive_core', {
    color: brewHex, roughness: 0.14, metalness: 0.12,
    emissive: brewHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: brewHex, dayEmissiveIntensity: 0.28,
    nightEmissive: brewHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matEmber = makeMat('mat_ember_glow', 'emissive_core', {
    color: pal.ember, roughness: 0.58, metalness: 0.04,
    emissive: pal.ember, emissiveIntensity: nightMode ? 1.55 : 0.36,
    dayEmissive: pal.ember, dayEmissiveIntensity: 0.36,
    nightEmissive: pal.ember, nightEmissiveIntensity: 1.55
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alchemist_emerald;
    const bHex = rHex(applied.accentColor, p.brew);
    if (matByName.mat_pot_iron) matByName.mat_pot_iron.color.set(p.iron);
    if (matByName.mat_pot_steel) matByName.mat_pot_steel.color.set(p.steel);
    if (matByName.mat_pot_brass) matByName.mat_pot_brass.color.set(p.brass);
    if (matByName.mat_hearth_stone) matByName.mat_hearth_stone.color.set(p.stone);
    if (matByName.mat_ladle_wood) matByName.mat_ladle_wood.color.set(p.wood);
    if (matByName.mat_pouch_leather) matByName.mat_pouch_leather.color.set(p.leather);
    if (matByName.mat_brew_liquid) {
      matByName.mat_brew_liquid.color.set(bHex);
      setDayEmissive(matByName.mat_brew_liquid, bHex, 0.28);
      setNightEmissive(matByName.mat_brew_liquid, bHex, 1.45);
    }
    if (matByName.mat_ember_glow) {
      matByName.mat_ember_glow.color.set(p.ember);
      setDayEmissive(matByName.mat_ember_glow, p.ember, 0.36);
      setNightEmissive(matByName.mat_ember_glow, p.ember, 1.55);
    }
  });

  const potProfile = [
    [0, L.potBotY],
    [L.rBelly * 0.44, L.potBotY + 0.008 * S],
    [L.rBelly * 0.78, L.potBotY + L.potH * 0.14],
    [L.rBelly * 0.96, L.potBotY + L.potH * 0.30],
    [L.rBelly, L.bellyY],
    [L.rBelly * 0.96, L.potBotY + L.potH * 0.64],
    [L.rNeck, L.potBotY + L.potH * 0.84],
    [L.rRimOuter, L.rimTopY - 0.024 * S],
    [L.rRimOuter, L.rimTopY - 0.005 * S],
    [L.rRim, L.rimTopY],
    [L.rInnerRim, L.rimTopY - 0.006 * S],
    [L.rNeck - 0.022 * S, L.potBotY + L.potH * 0.82],
    [L.rBelly - 0.026 * S, L.bellyY],
    [L.rBelly * 0.74, L.potBotY + L.potH * 0.18],
    [0, L.potBotY + 0.036 * S]
  ];
  const potGeo = makeLatheProfile(potProfile, lodSeg(28, 16));
  const potMesh = markNamedPart(makeMesh('pot_body', potGeo, matIron));
  potMesh.userData._isConcave = true;
  animGroup.add(potMesh);
  potGeo.dispose();

  const bandProfile = [
    [L.rBelly - 0.008 * S, L.bellyY - 0.026 * S],
    [L.rBelly + 0.011 * S, L.bellyY - 0.022 * S],
    [L.rBelly + 0.015 * S, L.bellyY - 0.014 * S],
    [L.rBelly + 0.015 * S, L.bellyY + 0.014 * S],
    [L.rBelly + 0.011 * S, L.bellyY + 0.022 * S],
    [L.rBelly - 0.008 * S, L.bellyY + 0.026 * S]
  ];
  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile(bandProfile, lodSeg(28, 16)));
  const bellyBand = markNamedPart(makeMesh('pot_belly_band', bandGeo, matBrass));
  animGroup.add(bellyBand);
  bandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI * 0.125;
    const rivet = makeMesh(`pot_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(
      Math.sin(ang) * (L.rBelly + 0.014 * S),
      L.bellyY,
      Math.cos(ang) * (L.rBelly + 0.014 * S)
    );
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.030 * S, 0.105 * S, 0.011 * S, 2, 2.3));
  const legAngles = [Math.PI * 0.22, -Math.PI * 0.22, Math.PI];
  for (const [idx, ang] of legAngles.entries()) {
    const sx = Math.sin(ang);
    const sz = Math.cos(ang);
    const legPts = [
      [sx * L.rLegFoot, 0.018 * S, sz * L.rLegFoot],
      [sx * (L.rLegFoot * 0.94), 0.078 * S, sz * (L.rLegFoot * 0.94)],
      [sx * (L.rBelly * 0.66), L.potBotY + 0.048 * S, sz * (L.rBelly * 0.66)]
    ];
    const legGeo = makeTaperedTube(legPts, [0.032 * S, 0.036 * S, 0.044 * S], lodSeg(10, 6), lodSeg(10, 6));
    const legMesh = markNamedPart(makeMesh(`pot_leg_${idx + 1}`, legGeo, matSteel));
    animGroup.add(legMesh);
    legGeo.dispose();

    const footPad = makeMesh(`pot_foot_pad_${idx + 1}`, footPadGeo, matIron);
    footPad.position.set(sx * (L.rLegFoot + 0.008 * S), 0.015 * S, sz * (L.rLegFoot + 0.008 * S));
    footPad.rotation.y = ang;
    animGroup.add(footPad);
  }
  footPadGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.056 * S, 0.068 * S, 0.014 * S, 2, 2.3));
  const ringGeo = new THREE.TorusGeometry(0.062 * S, 0.014 * S, 8, lodSeg(16, 10));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const lug = markNamedPart(makeMesh(`pot_lug_${tag}`, lugGeo, matSteel));
    lug.position.set(sgn * (L.rNeck + 0.012 * S), L.rimTopY - 0.088 * S, 0);
    animGroup.add(lug);

    const ring = markNamedPart(makeMesh(`pot_carry_ring_${tag}`, ringGeo, matBrass));
    ring.position.set(sgn * (L.rNeck + 0.054 * S), L.rimTopY - 0.132 * S, 0);
    ring.rotation.set(0, Math.PI * 0.5, sgn * 0.36);
    animGroup.add(ring);
  }
  lugGeo.dispose();
  ringGeo.dispose();

  const plaquePts = [
    [-0.088 * S, 0.046 * S],
    [0.088 * S, 0.046 * S],
    [0.074 * S, -0.040 * S],
    [0, -0.066 * S],
    [-0.074 * S, -0.040 * S]
  ];
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaquePts, 0.028 * S, 0.007 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const frontPlaque = markNamedPart(makeMesh('pot_front_plaque', plaqueGeo, matBrass));
  frontPlaque.position.set(0, L.bellyY, L.rBelly + 0.012 * S);
  animGroup.add(frontPlaque);
  plaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_pot_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF0C2';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BREW', w * 0.5, h * 0.52, w - 40);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.25 });
  mountSurfaceDecal('pot_crest_decal', frontPlaque, matCrestDecal, [0.132 * S, 0.064 * S], {
    face: '+z',
    offsetUV: [0, 0.006 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, 0.048 * S, 0.044 * S, 0.010 * S, 2, 2.3));
  const hingeBase = markNamedPart(makeMesh('pot_hinge_base', hingeBaseGeo, matSteel));
  hingeBase.position.set(0, L.lidHingeY - 0.022 * S, L.lidHingeZ + 0.010 * S);
  animGroup.add(hingeBase);
  hingeBaseGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.104 * S, 8);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  const hingePin = makeMesh('pot_hinge_pin', hingePinGeo, matBrass);
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const brewRadius = L.rInnerRim - 0.004 * S;
  const brewProfile = [
    [0, L.brewY - 0.018 * S],
    [brewRadius, L.brewY - 0.018 * S],
    [brewRadius, L.brewY],
    [brewRadius * 0.65, L.brewY + 0.010 * S],
    [0, L.brewY + 0.014 * S]
  ];
  const brewGeo = makeLatheProfile(brewProfile, lodSeg(24, 14));
  const brewMesh = markNamedPart(makeMesh('brew_surface', brewGeo, matBrew, false));
  animGroup.add(brewMesh);
  brewGeo.dispose();

  const bubbleSpecs = [
    [-0.28, 0.22, 0.036],
    [0.24, -0.18, 0.044],
    [0.04, 0.34, 0.028],
    [-0.36, -0.24, 0.032],
    [0.34, 0.14, 0.025],
    [-0.08, -0.06, 0.048]
  ];
  for (const [bi, [bx, bz, br]] of bubbleSpecs.entries()) {
    const bGeo = new THREE.SphereGeometry(br * S, 10, 8);
    const bubble = makeMesh(`brew_bubble_${bi + 1}`, bGeo, matBrew, false);
    bubble.position.set(bx * brewRadius, L.brewY + br * 0.35 * S, bz * brewRadius);
    animGroup.add(bubble);
    bGeo.dispose();
  }

  const herbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  for (const [hi, hx, hz] of [[1, -0.18, -0.26], [2, 0.26, 0.28], [3, -0.06, 0.16]]) {
    const herb = makeMesh(`brew_herb_${hi}`, herbGeo, matWood, false);
    herb.position.set(hx * brewRadius, L.brewY + 0.012 * S, hz * brewRadius);
    herb.scale.set(1.25, 0.55, 0.9);
    herb.rotation.set(0.2 * hi, 0.9 * hi, 0.3 * hi);
    animGroup.add(herb);
  }
  herbGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  const lidProfile = [
    [0, -0.008 * S],
    [L.rInnerRim - 0.008 * S, -0.008 * S],
    [L.rInnerRim - 0.006 * S, 0.004 * S],
    [L.rRimOuter - 0.006 * S, 0.004 * S],
    [L.rRimOuter, 0.018 * S],
    [L.rRim * 0.92, 0.036 * S],
    [L.rRim * 0.66, L.lidDomeH * 0.72],
    [L.rRim * 0.32, L.lidDomeH * 0.96],
    [0, L.lidDomeH]
  ];
  const lidGeo = makeLatheProfile(lidProfile, lodSeg(26, 14));
  const lidMesh = markNamedPart(makeMesh('lid_dome', lidGeo, matIron));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidTrimProfile = [
    [L.rRim * 0.58, L.lidDomeH * 0.62],
    [L.rRim * 0.66, L.lidDomeH * 0.68],
    [L.rRim * 0.62, L.lidDomeH * 0.78],
    [L.rRim * 0.54, L.lidDomeH * 0.74]
  ];
  const lidTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile(lidTrimProfile, lodSeg(24, 14)));
  const lidTrim = markNamedPart(makeMesh('lid_brass_ring', lidTrimGeo, matBrass));
  lidTrim.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidTrim);
  lidTrimGeo.dispose();

  const handleArcPts = [
    [-0.068 * S, L.lidDomeH - 0.014 * S, lidCenterZ],
    [-0.056 * S, L.lidDomeH + 0.052 * S, lidCenterZ],
    [0, L.lidDomeH + 0.068 * S, lidCenterZ],
    [0.056 * S, L.lidDomeH + 0.052 * S, lidCenterZ],
    [0.068 * S, L.lidDomeH - 0.014 * S, lidCenterZ]
  ];
  const lidHandleGeo = makeTaperedTube(handleArcPts, [0.015 * S, 0.014 * S, 0.017 * S, 0.014 * S, 0.015 * S], lodSeg(14, 8), lodSeg(10, 6));
  const lidHandle = markNamedPart(makeMesh('lid_top_handle', lidHandleGeo, matBrass));
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.022 * S, 0.115 * S, 0.007 * S, 2, 2.3));
  const hingeStrap = makeMesh('lid_hinge_strap', strapGeo, matSteel);
  hingeStrap.position.set(0, 0.014 * S, 0.048 * S);
  lidOffset.add(hingeStrap);
  strapGeo.dispose();

  const frontTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.020 * S, 0.044 * S, 0.007 * S, 2, 2.3));
  const frontTab = makeMesh('lid_front_tab', frontTabGeo, matBrass);
  frontTab.position.set(0, 0.014 * S, lidCenterZ + L.rRimOuter + 0.012 * S);
  lidOffset.add(frontTab);
  frontTabGeo.dispose();

  const ladleAng = 0.96;
  const hookX = Math.sin(ladleAng) * (L.rBelly + 0.024 * S);
  const hookZ = Math.cos(ladleAng) * (L.rBelly + 0.024 * S);
  const hookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.028 * S, 0.028 * S, 0.008 * S, 1, 2.4));
  const ladleHook = makeMesh('ladle_hook', hookGeo, matSteel);
  ladleHook.position.set(hookX, L.bellyY + 0.012 * S, hookZ);
  ladleHook.rotation.y = ladleAng;
  animGroup.add(ladleHook);
  hookGeo.dispose();

  const ladleStemPts = [
    [hookX + Math.sin(ladleAng) * 0.020 * S, L.bellyY + 0.020 * S, hookZ + Math.cos(ladleAng) * 0.020 * S],
    [hookX + Math.sin(ladleAng) * 0.036 * S, L.bellyY - 0.110 * S, hookZ + Math.cos(ladleAng) * 0.036 * S],
    [hookX + Math.sin(ladleAng) * 0.052 * S, L.bellyY - 0.225 * S, hookZ + Math.cos(ladleAng) * 0.052 * S]
  ];
  const ladleStemGeo = makeTaperedTube(ladleStemPts, [0.014 * S, 0.012 * S, 0.015 * S], lodSeg(10, 6), 8);
  const ladleStem = markNamedPart(makeMesh('ladle_handle', ladleStemGeo, matWood));
  animGroup.add(ladleStem);
  ladleStemGeo.dispose();

  const ladleBowlProfile = [
    [0, 0],
    [0.038 * S, 0.008 * S],
    [0.052 * S, 0.036 * S],
    [0.046 * S, 0.040 * S],
    [0.032 * S, 0.018 * S],
    [0, 0.012 * S]
  ];
  const ladleBowlGeo = makeLatheProfile(ladleBowlProfile, lodSeg(14, 10));
  const ladleBowl = markNamedPart(makeMesh('ladle_bowl', ladleBowlGeo, matWood));
  ladleBowl.position.set(
    hookX + Math.sin(ladleAng) * 0.060 * S,
    L.bellyY - 0.268 * S,
    hookZ + Math.cos(ladleAng) * 0.060 * S
  );
  ladleBowl.rotation.set(0.25, ladleAng, 0.35);
  animGroup.add(ladleBowl);
  ladleBowlGeo.dispose();

  const pouchAng = -2.25;
  const pouchX = Math.sin(pouchAng) * (L.rBelly + 0.042 * S);
  const pouchZ = Math.cos(pouchAng) * (L.rBelly + 0.042 * S);
  const pouchGeo = makeSmoothBlob(0.058 * S, {
    wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.6, scaleX: 0.92, scaleY: 1.18, scaleZ: 0.85, seed: 19
  });
  const herbPouch = markNamedPart(makeMesh('herb_pouch', pouchGeo, matLeather));
  herbPouch.position.set(pouchX, L.bellyY - 0.052 * S, pouchZ);
  herbPouch.rotation.y = pouchAng;
  animGroup.add(herbPouch);
  pouchGeo.dispose();

  const pouchTieGeo = new THREE.TorusGeometry(0.026 * S, 0.008 * S, 6, 12);
  pouchTieGeo.rotateX(Math.PI * 0.5);
  const pouchTie = makeMesh('herb_pouch_tie', pouchTieGeo, matBrass);
  pouchTie.position.set(pouchX, L.bellyY - 0.004 * S, pouchZ);
  animGroup.add(pouchTie);
  pouchTieGeo.dispose();

  if (hasHearthBase) {
    const emberBedGeo = makeSmoothBlob(L.rBelly * 0.56, {
      wSeg: 12, hSeg: 8, amp: 0.12, freq: 3.4, scaleX: 1.0, scaleY: 0.24, scaleZ: 1.0, seed: 31
    });
    const emberBed = markNamedPart(makeMesh('hearth_ember_bed', emberBedGeo, matEmber, false));
    emberBed.position.set(0, 0.028 * S, 0);
    animGroup.add(emberBed);
    emberBedGeo.dispose();

    const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.032 * S, 0)));
    for (const [ci, cx, cz] of [[1, -0.09, 0.07], [2, 0.10, 0.05], [3, 0.02, -0.10], [4, -0.08, -0.06], [5, 0.01, 0.02]]) {
      const coal = makeMesh(`hearth_coal_${ci}`, coalGeo, matEmber, false);
      coal.position.set(cx * S, 0.044 * S, cz * S);
      coal.rotation.set(0.4 * ci, 0.8 * ci, 0.3 * ci);
      animGroup.add(coal);
    }
    coalGeo.dispose();

    for (let li = 0; li < 4; li++) {
      const logAng = (li / 4) * Math.PI * 2 + 0.42;
      const logLen = L.rBelly * 0.72;
      const logPts = [
        [Math.sin(logAng) * 0.04 * S, 0.054 * S, Math.cos(logAng) * 0.04 * S],
        [Math.sin(logAng) * logLen, 0.028 * S, Math.cos(logAng) * logLen]
      ];
      const logGeo = makeTaperedTube(logPts, [0.024 * S, 0.028 * S], 6, 8);
      const logMesh = markNamedPart(makeMesh(`hearth_log_${li + 1}`, logGeo, matCharred));
      animGroup.add(logMesh);
      logGeo.dispose();
    }

    const stoneCount = 10;
    for (let si = 0; si < stoneCount; si++) {
      const stAng = (si / stoneCount) * Math.PI * 2 + (rand() - 0.5) * 0.08;
      const stScale = 0.88 + rand() * 0.24;
      const stGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rStone * stScale, {
        wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.2, scaleX: 1.18, scaleY: 0.72, scaleZ: 0.94, seed: 40 + si
      })));
      const stone = makeMesh(`hearth_stone_${si + 1}`, stGeo, matStone);
      stone.position.set(
        Math.sin(stAng) * L.rHearthRing,
        L.rStone * stScale * 0.62,
        Math.cos(stAng) * L.rHearthRing
      );
      stone.rotation.set((rand() - 0.5) * 0.06, stAng + (rand() - 0.5) * 0.3, (rand() - 0.5) * 0.06);
      animGroup.add(stone);
      stGeo.dispose();
    }
  }

  addSocket('interior_socket', animGroup, [0, L.brewY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + 0.068 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rHearthRing + 0.12 * S, 0.0, L.rBelly * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_iron_brewing_pot',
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