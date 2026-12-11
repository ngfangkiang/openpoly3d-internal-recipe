// Asset: siege_fire_brazier | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'siege_fire_brazier',
  name: 'Siege Fire Brazier',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'fire_hazard', 'customizable_colorway'],
  sceneTags: ['siege', 'medieval', 'brazier', 'fire', 'torch', 'lighting', 'fortification', 'dungeon'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_emitter: 'Center of coal bed for dynamic fire, smoke, and ember VFX emitters',
    top_stack: 'Crown apex above the brazier bowl or spark cage',
    slot_1: 'Side iron rack hook for hanging a fire poker or siege torch'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'gilded_bastion', 'obsidian_siege']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    brazierHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.32,
      min: 1.00,
      max: 1.65,
      step: 0.05
    },
    hasSparkCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    legCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 4,
      step: 1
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
      label: 'Forged Siege Brazier',
      values: { colorway: 'forged_iron', accentColor: '', brazierHeight: 1.32, hasSparkCage: true, legCount: 4, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Tripod Fire Bowl',
      values: { colorway: 'obsidian_siege', accentColor: '', brazierHeight: 1.00, hasSparkCage: false, legCount: 3, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Bastion Beacon',
      values: { colorway: 'gilded_bastion', accentColor: '', brazierHeight: 1.65, hasSparkCage: true, legCount: 4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Inferno',
      values: { colorway: 'obsidian_siege', accentColor: '#FF6B1A', brazierHeight: 1.35, hasSparkCage: true, legCount: 4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Arcane Brazier',
      values: { colorway: 'gilded_bastion', accentColor: '#00E5FF', brazierHeight: 1.20, hasSparkCage: false, legCount: 4, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wall_mounted_siege_torch',
    'fire_arrow_barrel',
    'medieval_iron_cauldron',
    'stone_battlement_pillar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'gilded_bastion', 'obsidian_siege'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const brazierHeight = clamp(options.brazierHeight, 1.00, 1.65, 1.32);
  const hasSparkCage = options.hasSparkCage !== undefined ? Boolean(options.hasSparkCage) : true;
  const legCount = clampInt(options.legCount, 3, 4, 4);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, brazierHeight, hasSparkCage, legCount, nightMode, scale: scaleVal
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
    forged_iron:    { stone: '#6E747E', iron: '#383F49', brass: '#D4A24C', wood: '#4E3524', ember: '#FF5E1A', flame: '#FF9E2C' },
    gilded_bastion: { stone: '#8B877E', iron: '#434B56', brass: '#E2B454', wood: '#5C3C26', ember: '#FF6A1F', flame: '#FFB338' },
    obsidian_siege: { stone: '#4B505A', iron: '#2A2F37', brass: '#9AA3B0', wood: '#3A281E', ember: '#FF4518', flame: '#FF8624' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const flameHex = resolveHex(accentColor, pal.flame);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const totalH = brazierHeight * S;
  const plinthH = 0.16 * S;
  const plinthStepY = 0.095 * S;
  const rPlinthBot = 0.44 * S;
  const rPlinthMid = 0.37 * S;
  const rPlinthTop = 0.31 * S;
  const rCol = 0.115 * S;
  const bowlBotY = Math.max(plinthH + 0.24 * S, totalH - (hasSparkCage ? 0.62 * S : 0.34 * S));
  const bowlH = 0.32 * S;
  const bowlTopY = bowlBotY + bowlH;
  const bowlInnerFloorY = bowlBotY + 0.11 * S;
  const rBowlBot = 0.18 * S;
  const rBowlMid = 0.36 * S;
  const rBowlRim = 0.41 * S;
  const coalSurfaceY = bowlInnerFloorY + 0.14 * S;
  const cageH = 0.34 * S;
  const cageTopY = bowlTopY + cageH;
  const rCageTop = 0.135 * S;
  const rLeg = 0.028 * S;
  const rRivet = 0.015 * S;

  const L = strictLayout({
    S, totalH, plinthH, plinthStepY,
    rPlinthBot, rPlinthMid, rPlinthTop, rCol,
    bowlBotY, bowlH, bowlTopY, bowlInnerFloorY,
    rBowlBot, rBowlMid, rBowlRim, coalSurfaceY,
    cageH, cageTopY, rCageTop, rLeg, rRivet,
    hasSparkCage, legCount
  });

  const matStone = makeMat('mat_brazier_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_brazier_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_brazier_brass', 'secondary_trim', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_brazier_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'bark'
  });
  const matEmber = makeMat('mat_brazier_ember', 'emissive_core', {
    color: '#3B2018',
    roughness: 0.62,
    metalness: 0.04,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.45 : 0.42,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_brazier_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.16,
    metalness: 0.04,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.75 : 0.65,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.65,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const fHex = rHex(applied.accentColor, p.flame);
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_brazier_stone) matByName.mat_brazier_stone.color.set(p.stone);
    if (matByName.mat_brazier_iron) matByName.mat_brazier_iron.color.set(p.iron);
    if (matByName.mat_brazier_brass) matByName.mat_brazier_brass.color.set(p.brass);
    if (matByName.mat_brazier_wood) matByName.mat_brazier_wood.color.set(p.wood);
    if (matByName.mat_brazier_ember) {
      setDayEmissive(matByName.mat_brazier_ember, eHex, 0.42);
      setNightEmissive(matByName.mat_brazier_ember, eHex, 1.45);
    }
    if (matByName.mat_brazier_flame) {
      matByName.mat_brazier_flame.color.set(fHex);
      setDayEmissive(matByName.mat_brazier_flame, fHex, 0.65);
      setNightEmissive(matByName.mat_brazier_flame, fHex, 1.75);
    }
  });

  // 1. Primary: Stepped octagonal stone plinth
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.plinthStepY * 0.72],
    [L.rPlinthMid, L.plinthStepY],
    [L.rPlinthMid, L.plinthH * 0.86],
    [L.rPlinthTop, L.plinthH],
    [0, L.plinthH]
  ], 8, null, 25)));
  const plinthMesh = markNamedPart(makeMesh('brazier_stone_plinth', plinthGeo, matStone));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // Central forged-iron ash column & decorative collars
  const colGeo = makeLatheProfile([
    [0, L.plinthH - 0.02 * S],
    [L.rCol * 1.45, L.plinthH - 0.02 * S],
    [L.rCol * 1.35, L.plinthH + 0.045 * S],
    [L.rCol * 0.92, L.plinthH + 0.09 * S],
    [L.rCol * 0.76, (L.plinthH + L.bowlBotY) * 0.5],
    [L.rCol * 1.18, L.bowlBotY - 0.04 * S],
    [L.rCol * 1.42, L.bowlBotY + 0.025 * S],
    [0, L.bowlBotY + 0.025 * S]
  ], 12, null, 28);
  const colMesh = markNamedPart(makeMesh('brazier_center_column', colGeo, matIron));
  animGroup.add(colMesh);
  colGeo.dispose();

  const colRingGeo = makeLatheProfile([
    [0, -0.024 * S],
    [L.rCol * 1.06, -0.024 * S],
    [L.rCol * 1.24, 0],
    [L.rCol * 1.06, 0.024 * S],
    [0, 0.024 * S]
  ], 12, null, 24);
  const colRing = makeMesh('brazier_column_collar', colRingGeo, matBrass);
  colRing.position.set(0, (L.plinthH + L.bowlBotY) * 0.5, 0);
  animGroup.add(colRing);
  colRingGeo.dispose();

  // 2. Primary: Hollow forged-iron fire bowl with rolled rim
  const bowlGeo = makeLatheProfile([
    [0, L.bowlBotY],
    [L.rBowlBot, L.bowlBotY],
    [L.rBowlMid * 0.88, L.bowlBotY + L.bowlH * 0.28],
    [L.rBowlMid, L.bowlBotY + L.bowlH * 0.65],
    [L.rBowlRim, L.bowlTopY - 0.03 * S],
    [L.rBowlRim + 0.018 * S, L.bowlTopY],
    [L.rBowlRim - 0.036 * S, L.bowlTopY],
    [L.rBowlMid - 0.048 * S, L.bowlBotY + L.bowlH * 0.58],
    [L.rBowlBot * 0.82, L.bowlInnerFloorY],
    [0, L.bowlInnerFloorY]
  ], 16, null, 24);
  const bowlMesh = markNamedPart(makeMesh('brazier_fire_bowl', bowlGeo, matIron));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  // Reinforcing rim band + chunky rivets
  const rimBandGeo = new THREE.TorusGeometry(L.rBowlRim + 0.010 * S, 0.022 * S, 8, 16);
  const rimBand = markNamedPart(makeMesh('brazier_rim_band', rimBandGeo, matBrass));
  rimBand.rotation.x = Math.PI / 2;
  rimBand.position.set(0, L.bowlTopY - 0.026 * S, 0);
  animGroup.add(rimBand);
  rimBandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rivet = makeMesh(`brazier_rim_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(
      Math.cos(a) * (L.rBowlRim + 0.024 * S),
      L.bowlTopY - 0.026 * S,
      Math.sin(a) * (L.rBowlRim + 0.024 * S)
    );
    animGroup.add(rivet);
  }

  // Siege crenellation prongs around the rim (for lighting fire arrows)
  const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.075 * S, 0.036 * S, 0.008 * S, 1, 2.5));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const prong = makeMesh(`brazier_crenellation_${i + 1}`, prongGeo, matIron);
    prong.position.set(
      Math.cos(a) * (L.rBowlRim - 0.004 * S),
      L.bowlTopY + 0.024 * S,
      Math.sin(a) * (L.rBowlRim - 0.004 * S)
    );
    prong.rotation.y = -a + Math.PI / 2;
    animGroup.add(prong);
  }
  prongGeo.dispose();

  // 3. Secondary: Forged-iron buttress legs + anchor shoes + cross-braces
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.052 * S, 0.11 * S, 0.010 * S, 1, 2.6));
  const legStartAngle = L.legCount === 4 ? Math.PI / 4 : Math.PI / 6;

  for (let i = 0; i < L.legCount; i++) {
    const a = legStartAngle + (i / L.legCount) * Math.PI * 2;
    const ca = Math.cos(a);
    const sa = Math.sin(a);

    const p0 = [ca * (L.rPlinthMid - 0.02 * S), L.plinthStepY - 0.015 * S, sa * (L.rPlinthMid - 0.02 * S)];
    const p1 = [ca * (L.rPlinthMid + 0.035 * S), (L.plinthH + L.bowlBotY) * 0.45, sa * (L.rPlinthMid + 0.035 * S)];
    const p2 = [ca * (L.rBowlMid + 0.025 * S), L.bowlBotY + L.bowlH * 0.35, sa * (L.rBowlMid + 0.025 * S)];
    const p3 = [ca * (L.rBowlRim - 0.015 * S), L.bowlTopY - 0.035 * S, sa * (L.rBowlRim - 0.015 * S)];

    const legGeo = makeTaperedTube([p0, p1, p2, p3], [L.rLeg * 1.22, L.rLeg * 1.05, L.rLeg * 0.96, L.rLeg * 0.88], 10, 6, {
      profile: 'rect',
      aspect: 1.25
    });
    const legMesh = markNamedPart(makeMesh(`brazier_leg_${i + 1}`, legGeo, matIron));
    animGroup.add(legMesh);
    legGeo.dispose();

    const shoe = makeMesh(`brazier_leg_shoe_${i + 1}`, shoeGeo, matBrass);
    shoe.position.set(ca * (L.rPlinthMid - 0.01 * S), L.plinthStepY + 0.014 * S, sa * (L.rPlinthMid - 0.01 * S));
    shoe.rotation.y = -a + Math.PI / 2;
    animGroup.add(shoe);

    // Structural tie strut from leg midpoint to central column
    makeStrutBetween(
      `brazier_leg_brace_${i + 1}`,
      [ca * (L.rCol * 0.68), (L.plinthH + L.bowlBotY) * 0.5, sa * (L.rCol * 0.68)],
      p1,
      [0.016 * S, 0.014 * S],
      matIron,
      { embed: 0.022 * S, radialSeg: 6, parent: animGroup }
    );
  }
  shoeGeo.dispose();

  // Carrying rings on ±X sides of the bowl
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.068 * S, 0.055 * S, 0.010 * S, 1, 2.5));
  const ringGeo = new THREE.TorusGeometry(0.068 * S, 0.013 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lug = makeMesh(`brazier_handle_lug_${tag}`, lugGeo, matBrass);
    lug.position.set(sx * (L.rBowlMid + 0.018 * S), L.bowlBotY + L.bowlH * 0.56, 0);
    animGroup.add(lug);

    const ring = makeMesh(`brazier_carry_ring_${tag}`, ringGeo, matIron);
    ring.rotation.y = Math.PI / 2;
    ring.rotation.x = sx * 0.18;
    ring.position.set(sx * (L.rBowlMid + 0.052 * S), L.bowlBotY + L.bowlH * 0.44, 0);
    animGroup.add(ring);
  }
  lugGeo.dispose();
  ringGeo.dispose();

  // 4. Secondary: Front (+Z) heraldic siege plaque + decal & Rear (-Z) ash-draft vent
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.105 * S, 0.095 * S], [0.105 * S, 0.095 * S], [0.095 * S, -0.055 * S], [0, -0.115 * S], [-0.095 * S, -0.055 * S]],
    0.024 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const frontPlaque = markNamedPart(makeMesh('brazier_front_plaque', plaqueGeo, matBrass));
  frontPlaque.position.set(0, L.bowlBotY + L.bowlH * 0.52, L.rBowlMid + 0.012 * S);
  frontPlaque.rotation.x = -0.22;
  animGroup.add(frontPlaque);
  plaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_brazier_crest', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: '#2B1D14',
      primaryColor: '#D4A24C',
      accentColor: '#C93B4B',
      transparentBg: false
    });
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IX', w * 0.5, h * 0.78, w * 0.58);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.24 });

  mountSurfaceDecal('brazier_heraldry_decal', frontPlaque, matCrestDecal, [0.135 * S, 0.135 * S], {
    face: '+z',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Back (-Z) detail: forged ash-draft vent plate & inspection bolt
  const backVentGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.11 * S, 0.028 * S, 0.008 * S, 1, 2.5));
  const backVent = markNamedPart(makeMesh('brazier_back_vent', backVentGeo, matIron));
  backVent.position.set(0, L.bowlBotY + L.bowlH * 0.50, -(L.rBowlMid + 0.008 * S));
  backVent.rotation.x = 0.22;
  animGroup.add(backVent);
  backVentGeo.dispose();

  for (const sx of [-0.045 * S, 0.045 * S]) {
    const ventRivet = makeMesh(`brazier_back_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    ventRivet.position.set(sx, L.bowlBotY + L.bowlH * 0.50, -(L.rBowlMid + 0.024 * S));
    animGroup.add(ventRivet);
  }
  rivetGeo.dispose();

  // Asymmetric hero accent (+X side): iron poker hook & hanging siege fire-poker
  const hookGeo = makeTaperedTube([
    [L.rPlinthTop * 0.78, L.plinthH + 0.06 * S, 0.04 * S],
    [L.rBowlMid + 0.05 * S, L.bowlBotY + 0.04 * S, 0.06 * S],
    [L.rBowlMid + 0.075 * S, L.bowlBotY + 0.085 * S, 0.06 * S]
  ], [0.016 * S, 0.013 * S, 0.010 * S], 8, 6);
  const pokerHook = makeMesh('brazier_poker_hook', hookGeo, matBrass);
  animGroup.add(pokerHook);
  hookGeo.dispose();

  const pokerShaftGeo = makeTaperedTube([
    [L.rBowlMid + 0.062 * S, L.plinthH + 0.04 * S, 0.06 * S],
    [L.rBowlMid + 0.062 * S, L.bowlBotY + 0.095 * S, 0.06 * S]
  ], [0.011 * S, 0.013 * S], 6, 6);
  const pokerShaft = markNamedPart(makeMesh('brazier_fire_poker', pokerShaftGeo, matIron));
  animGroup.add(pokerShaft);
  pokerShaftGeo.dispose();

  const pokerPommel = makeMesh('brazier_poker_pommel', new THREE.TorusGeometry(0.026 * S, 0.007 * S, 6, 12), matBrass);
  pokerPommel.position.set(L.rBowlMid + 0.062 * S, L.bowlBotY + 0.115 * S, 0.06 * S);
  animGroup.add(pokerPommel);

  // 5. Ember bed + crossed charred logs + glowing coal chunks
  const coalGeo = makeSmoothBlob(L.rBowlMid * 0.84, {
    wSeg: 14, hSeg: 9, amp: 0.11, freq: 3.6, scaleX: 1.0, scaleY: 0.44, scaleZ: 1.0, seed: 19
  });
  const coalMesh = markNamedPart(makeMesh('brazier_coal_bed', coalGeo, matEmber));
  coalMesh.position.set(0, L.bowlInnerFloorY + 0.075 * S, 0);
  animGroup.add(coalMesh);
  coalGeo.dispose();

  const logSpecs = [
    { a: 0.25, tilt: 0.26, y: 0.025 * S },
    { a: 1.82, tilt: 0.24, y: 0.032 * S },
    { a: 3.40, tilt: 0.28, y: 0.028 * S },
    { a: 4.95, tilt: 0.22, y: 0.036 * S }
  ];
  for (let i = 0; i < logSpecs.length; i++) {
    const ls = logSpecs[i];
    const ca = Math.cos(ls.a);
    const sa = Math.sin(ls.a);
    const rOut = L.rBowlRim * 0.72;
    const logGeo = makeTaperedTube([
      [ca * rOut, L.coalSurfaceY - 0.035 * S, sa * rOut],
      [-ca * 0.05 * S, L.coalSurfaceY + ls.y + (rand() - 0.5) * 0.012 * S, -sa * 0.05 * S]
    ], [0.038 * S, 0.028 * S], 6, 7);
    const logMesh = makeMesh(`brazier_charred_log_${i + 1}`, logGeo, matWood);
    animGroup.add(logMesh);
    logGeo.dispose();
  }

  const chunkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.3;
    const r = (0.11 + (i % 2) * 0.09) * S;
    const chunk = makeMesh(`brazier_ember_chunk_${i + 1}`, chunkGeo, matEmber, false);
    chunk.position.set(Math.cos(a) * r, L.coalSurfaceY + 0.015 * S, Math.sin(a) * r);
    chunk.rotation.set(0.4 * i, 0.9 * i, 0.3 * i);
    animGroup.add(chunk);
  }
  chunkGeo.dispose();

  // 6. Energy Core: Stylized sculpted flames under zeroed core_pivot
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coalSurfaceY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.025, bobHz: 1.4 }
  }));

  const flameMainGeo = makeLatheProfile([
    [0, -0.02 * S],
    [0.095 * S, 0.02 * S],
    [0.115 * S, 0.09 * S],
    [0.078 * S, 0.18 * S],
    [0.032 * S, 0.27 * S],
    [0, 0.34 * S]
  ], 10, null, 32);
  const flameMain = markNamedPart(makeMesh('brazier_flame_core', flameMainGeo, matFlame, false));
  corePivot.add(flameMain);
  flameMainGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.4;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const tongueGeo = makeTaperedTube([
      [ca * 0.085 * S, 0.0, sa * 0.085 * S],
      [ca * 0.115 * S, 0.11 * S, sa * 0.115 * S],
      [ca * 0.045 * S, 0.22 * S + (i % 2) * 0.04 * S, sa * 0.045 * S]
    ], [0.042 * S, 0.028 * S, 0.004 * S], 8, 6);
    const tongue = makeMesh(`brazier_flame_tongue_${i + 1}`, tongueGeo, matFlame, false);
    corePivot.add(tongue);
    tongueGeo.dispose();
  }

  // 7. Structure Knob: Optional Forged-Iron Spark Cage & Finial Crown
  if (L.hasSparkCage) {
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const ribGeo = makeTaperedTube([
        [ca * (L.rBowlRim - 0.015 * S), L.bowlTopY - 0.02 * S, sa * (L.rBowlRim - 0.015 * S)],
        [ca * (L.rBowlRim + 0.018 * S), L.bowlTopY + L.cageH * 0.38, sa * (L.rBowlRim + 0.018 * S)],
        [ca * (L.rBowlRim * 0.62), L.bowlTopY + L.cageH * 0.78, sa * (L.rBowlRim * 0.62)],
        [ca * (L.rCageTop - 0.012 * S), L.cageTopY - 0.01 * S, sa * (L.rCageTop - 0.012 * S)]
      ], [0.018 * S, 0.016 * S, 0.015 * S, 0.014 * S], 10, 6, { profile: 'rect', aspect: 1.2 });
      const rib = markNamedPart(makeMesh(`brazier_cage_rib_${i + 1}`, ribGeo, matIron));
      animGroup.add(rib);
      ribGeo.dispose();
    }

    const crownCollarGeo = makeLatheProfile([
      [0, L.cageTopY - 0.024 * S],
      [L.rCageTop + 0.016 * S, L.cageTopY - 0.024 * S],
      [L.rCageTop + 0.024 * S, L.cageTopY + 0.008 * S],
      [L.rCageTop * 0.55, L.cageTopY + 0.042 * S],
      [0, L.cageTopY + 0.055 * S]
    ], 12, null, 24);
    const crownCollar = markNamedPart(makeMesh('brazier_cage_crown', crownCollarGeo, matBrass));
    animGroup.add(crownCollar);
    crownCollarGeo.dispose();

    const finialRing = makeMesh('brazier_cage_finial_ring', new THREE.TorusGeometry(0.044 * S, 0.011 * S, 8, 14), matIron);
    finialRing.position.set(0, L.cageTopY + 0.088 * S, 0);
    animGroup.add(finialRing);
  }

  // 8. Sockets & Analytical Physics Collider
  addSocket('vfx_emitter', corePivot, [0, 0.12 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('top_stack', animGroup, [0, L.hasSparkCage ? L.cageTopY + 0.132 * S : L.bowlTopY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.rBowlMid + 0.075 * S, L.bowlBotY + 0.085 * S, 0.06 * S], [0, 0, 0], {
    accepts: ['tool', 'weapon_melee']
  });

  addAutoCollider(animGroup, {
    name: 'col_brazier_body',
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