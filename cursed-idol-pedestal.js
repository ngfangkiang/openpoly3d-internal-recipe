// Asset: cursed_idol_pedestal | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Weighted temple altar with prismatic pressure plate, disarm lever, dart spikes, and cursed totem idol.

export const meta = {
  id: 'cursed_idol_pedestal',
  name: 'Cursed Idol Pedestal',
  pack: 'dungeon_pack',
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
  affordances: ['placeable_floor', 'kinetic_trap_trigger', 'pickup_pedestal', 'customizable_colorway'],
  sceneTags: ['dungeon', 'trap', 'trigger', 'arcane', 'cursed', 'idol', 'pedestal', 'temple'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of spring-loaded pressure plate for cursed idol or counterweight swap',
    interior_socket: 'Recessed front offering alcove for relic keys or ritual candles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_gold',
      options: ['obsidian_gold', 'mossy_jade', 'blood_sandstone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedestalHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    hasCursedIdol: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    trapTriggered: {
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
      label: 'Obsidian Gold Altar',
      values: { colorway: 'obsidian_gold', accentColor: '', pedestalHeight: 1.05, hasCursedIdol: true, trapTriggered: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Empty Mossy Plinth',
      values: { colorway: 'mossy_jade', accentColor: '', pedestalHeight: 0.75, hasCursedIdol: false, trapTriggered: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Triggered Temple Pillar',
      values: { colorway: 'blood_sandstone', accentColor: '', pedestalHeight: 1.35, hasCursedIdol: true, trapTriggered: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Curse Altar',
      values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', pedestalHeight: 1.10, hasCursedIdol: true, trapTriggered: 1.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Looted Trigger Base',
      values: { colorway: 'mossy_jade', accentColor: '#FF9E2C', pedestalHeight: 0.90, hasCursedIdol: false, trapTriggered: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_spike_floor_trap',
    'ancient_stone_brazier',
    'golden_temple_chalice',
    'wall_mounted_dart_grate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_gold', 'mossy_jade', 'blood_sandstone'], 'obsidian_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalHeight = clamp(options.pedestalHeight, 0.75, 1.35, 1.05);
  const hasCursedIdol = options.hasCursedIdol !== undefined ? Boolean(options.hasCursedIdol) : true;
  const trapTriggered = clamp(options.trapTriggered, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pedestalHeight, hasCursedIdol, trapTriggered, nightMode, scale: scaleVal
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
    obsidian_gold:   { stone: '#545B66', trim: '#383E48', gold: '#E0AF42', iron: '#2F353F', cloth: '#9E2A3B', glow: '#FF3B6B' },
    mossy_jade:      { stone: '#687569', trim: '#465249', gold: '#58B88C', iron: '#353E3B', cloth: '#3B6E5C', glow: '#00E5FF' },
    blood_sandstone: { stone: '#A98262', trim: '#6F4E37', gold: '#E6B34C', iron: '#3E3632', cloth: '#B23A2E', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_gold;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = pedestalHeight * S;
  const plinth1W = 0.74 * S;
  const plinth1H = 0.11 * S;
  const plinth2W = 0.60 * S;
  const plinth2H = 0.095 * S;
  const capH = 0.145 * S;
  const capW = 0.62 * S;
  const shaftH = Math.max(0.32 * S, totalH - plinth1H - plinth2H - capH);
  const shaftW = 0.44 * S;
  const shaftY0 = plinth1H + plinth2H;
  const capY0 = shaftY0 + shaftH;
  const wellTopY = capY0 + capH;
  const wellDepth = 0.052 * S;
  const rPlate = 0.215 * S;
  const plateH = 0.048 * S;
  const plateRestY = wellTopY - wellDepth + 0.032 * S;
  const plateSlideMax = 0.036 * S;
  const alcoveW = 0.24 * S;
  const alcoveH = Math.min(0.26 * S, shaftH * 0.56);
  const alcoveD = 0.082 * S;
  const leverY = shaftY0 + shaftH * 0.58;
  const idolH = 0.36 * S;

  const L = strictLayout({
    S, totalH, plinth1W, plinth1H, plinth2W, plinth2H,
    capH, capW, shaftH, shaftW, shaftY0, capY0, wellTopY,
    wellDepth, rPlate, plateH, plateRestY, plateSlideMax,
    alcoveW, alcoveH, alcoveD, leverY, idolH,
    hasCursedIdol, trapTriggered
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matStone = makeMat('mat_pedestal_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_pedestal_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.04,
    microKind: 'stone', weathering: 'subtle'
  });
  const matGold = makeMat('mat_idol_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
    microKind: 'metal'
  });
  const matIron = makeMat('mat_trap_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86,
    microKind: 'metal'
  });
  const matCloth = makeMat('mat_ritual_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_curse_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matRunePlate = makeCanvasDecal('mat_plate_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.strokeStyle = '#E0AF42';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.33, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * w * 0.20, cy + Math.sin(ang) * w * 0.20);
      ctx2d.lineTo(cx + Math.cos(ang) * w * 0.41, cy + Math.sin(ang) * w * 0.41);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.11, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true,
    roughness: 0.32, metalness: 0.18,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matGlyphDecal = makeCanvasDecal('mat_front_glyph_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
      bgColor: '#2B2F38',
      primaryColor: '#E0AF42',
      accentColor: glowHex,
      transparentBg: false
    });
  }, {
    width: 256, height: 128, roughness: 0.44, metalness: 0.16,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.65 : 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_gold;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pedestal_stone) matByName.mat_pedestal_stone.color.set(p.stone);
    if (matByName.mat_pedestal_trim) matByName.mat_pedestal_trim.color.set(p.trim);
    if (matByName.mat_idol_gold) matByName.mat_idol_gold.color.set(p.gold);
    if (matByName.mat_trap_iron) matByName.mat_trap_iron.color.set(p.iron);
    if (matByName.mat_ritual_cloth) matByName.mat_ritual_cloth.color.set(p.cloth);
    if (matByName.mat_curse_glow) {
      matByName.mat_curse_glow.color.set(gHex);
      setDayEmissive(matByName.mat_curse_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_curse_glow, gHex, 1.45);
    }
    if (matByName.mat_plate_rune_decal) {
      setDayEmissive(matByName.mat_plate_rune_decal, gHex, 0.18);
      setNightEmissive(matByName.mat_plate_rune_decal, gHex, 1.15);
    }
    if (matByName.mat_front_glyph_decal) {
      setDayEmissive(matByName.mat_front_glyph_decal, gHex, 0.08);
      setNightEmissive(matByName.mat_front_glyph_decal, gHex, 0.65);
    }
  });

  // 1. Stepped Temple Plinth & Corner Buttresses
  const plinth1Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinth1W, L.plinth1H, L.plinth1W, 0.022 * S, 2, smooth, 0.94));
  const plinth1Mesh = markNamedPart(makeMesh('pedestal_plinth_base', plinth1Geo, matTrim));
  plinth1Mesh.position.set(0, L.plinth1H * 0.5, 0);
  animGroup.add(plinth1Mesh);
  plinth1Geo.dispose();

  const plinth2Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinth2W, L.plinth2H + 0.012 * S, L.plinth2W, 0.018 * S, 2, smooth, 0.92));
  const plinth2Mesh = markNamedPart(makeMesh('pedestal_plinth_step', plinth2Geo, matStone));
  plinth2Mesh.position.set(0, L.plinth1H + L.plinth2H * 0.5 - 0.006 * S, 0);
  animGroup.add(plinth2Mesh);
  plinth2Geo.dispose();

  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.plinth1H + L.plinth2H + 0.06 * S, 0.115 * S, 0.016 * S, 1, 2.5, 0.72));
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.032 * S, 0.068 * S, 0.006 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bPos = L.plinth2W * 0.5 - 0.012 * S;
      const buttress = makeMesh(`plinth_buttress_${tag}`, buttressGeo, matTrim);
      buttress.position.set(sx * bPos, (L.plinth1H + L.plinth2H + 0.06 * S) * 0.5, sz * bPos);
      buttress.rotation.y = Math.PI * 0.25 + (rand() - 0.5) * 0.04;
      animGroup.add(buttress);

      const clampBracket = makeMesh(`plinth_clamp_${tag}`, clampGeo, matIron);
      clampBracket.position.set(sx * (L.plinth1W * 0.5 - 0.018 * S), L.plinth1H * 0.56, sz * (L.plinth1W * 0.5 - 0.018 * S));
      animGroup.add(clampBracket);

      const rivet = makeMesh(`plinth_rivet_${tag}`, rivetGeo, matGold);
      rivet.position.set(sx * (L.plinth1W * 0.5 - 0.008 * S), L.plinth1H * 0.76, sz * (L.plinth1W * 0.5 - 0.008 * S));
      animGroup.add(rivet);
    }
  }
  buttressGeo.dispose();
  clampGeo.dispose();

  // 2. Tapered Main Column, Front Offering/Trap Alcove & Rear Seal Panel
  const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH + 0.02 * S, L.shaftW, 0.028 * S, 2, smooth, 0.90));
  const shaftMesh = markNamedPart(makeMesh('pedestal_shaft', shaftGeo, matStone));
  shaftMesh.position.set(0, L.shaftY0 + L.shaftH * 0.5, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.shaftH - 0.02 * S, 0.058 * S, 0.010 * S, 1, 2.5, 0.92));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pilaster = makeMesh(`shaft_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matTrim);
      pilaster.position.set(sx * (L.shaftW * 0.45), L.shaftY0 + L.shaftH * 0.5, sz * (L.shaftW * 0.45));
      animGroup.add(pilaster);
    }
  }
  pilasterGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW + 0.052 * S, 0.044 * S, L.shaftW + 0.052 * S, 0.010 * S, 1, 2.6));
  const collarLow = makeMesh('shaft_collar_low', collarGeo, matIron);
  collarLow.position.set(0, L.shaftY0 + 0.045 * S, 0);
  animGroup.add(collarLow);
  const collarHigh = makeMesh('shaft_collar_high', collarGeo, matIron);
  collarHigh.position.set(0, L.capY0 - 0.036 * S, 0);
  collarHigh.scale.set(0.94, 1, 0.94);
  animGroup.add(collarHigh);
  collarGeo.dispose();

  const alcoveCenterY = L.shaftY0 + L.shaftH * 0.50;
  const alcoveFrontZ = L.shaftW * 0.5 + 0.012 * S;
  const alcoveGeo = makeRecessedPanel(L.alcoveW, L.alcoveH, L.alcoveD, 0.034 * S, 0.056 * S, 0.008 * S, { upAxis: '+z' });
  const alcoveMesh = markNamedPart(makeMesh('front_offering_alcove', alcoveGeo, matTrim));
  alcoveMesh.position.set(0, alcoveCenterY, alcoveFrontZ);
  animGroup.add(alcoveMesh);
  alcoveGeo.dispose();

  const runeCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const frontRuneCore = markNamedPart(makeMesh('alcove_curse_crystal', runeCoreGeo, matGlow, false));
  frontRuneCore.position.set(0, alcoveCenterY, alcoveFrontZ - 0.004 * S);
  frontRuneCore.rotation.set(0.25, Math.PI * 0.25, 0);
  animGroup.add(frontRuneCore);

  // Rear relief & iron seal (back_34 detail)
  const rearPanelGeo = makeRecessedPanel(L.alcoveW * 0.96, L.alcoveH * 0.92, 0.068 * S, 0.032 * S, 0.036 * S, 0.008 * S, { upAxis: '-z' });
  const rearPanelMesh = markNamedPart(makeMesh('rear_curse_seal_frame', rearPanelGeo, matTrim));
  rearPanelMesh.position.set(0, alcoveCenterY, -(L.shaftW * 0.5 + 0.008 * S));
  animGroup.add(rearPanelMesh);
  rearPanelGeo.dispose();

  const rearMedallionGeo = bakeConvexEdgeHighlight(makeLatheProfile(
    [[0, 0], [0.056 * S, 0], [0.062 * S, 0.012 * S], [0.044 * S, 0.026 * S], [0, 0.028 * S]],
    12
  ));
  const rearMedallion = makeMesh('rear_seal_medallion', rearMedallionGeo, matGold);
  rearMedallion.rotation.x = -Math.PI * 0.5;
  rearMedallion.position.set(0, alcoveCenterY, -(L.shaftW * 0.5 + 0.014 * S));
  animGroup.add(rearMedallion);
  rearMedallionGeo.dispose();

  const rearGem = makeMesh('rear_seal_gem', runeCoreGeo, matGlow, false);
  rearGem.scale.setScalar(0.68);
  rearGem.position.set(0, alcoveCenterY, -(L.shaftW * 0.5 + 0.042 * S));
  animGroup.add(rearGem);
  runeCoreGeo.dispose();

  mountSurfaceDecal('plinth_front_glyph', plinth2Mesh, matGlyphDecal, [0.24 * S, 0.062 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Kinetic Dart-Trap Spikes (extend when trapTriggered > 0)
  const spikeSlidePivot = markNamedPart(mountPivotAtLocal('drawer_spikes_pivot', animGroup, [0, alcoveCenterY, alcoveFrontZ - 0.018 * S], {
    role: 'trap_spikes',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    slideAxis: [0, 0, 1],
    limitsMeters: { z: [0, 0.085 * S] },
    defaultOpenRatio: trapTriggered
  }));
  const spikeOffset = makeOffsetGroup(spikeSlidePivot, 'spikes_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, trapTriggered * 0.075 * S]
  });
  const spikeGeo = makeLatheProfile(
    [[0, 0], [0.014 * S, 0], [0.011 * S, 0.025 * S], [0.005 * S, 0.088 * S], [0, 0.105 * S]],
    8
  );
  for (const [si, sx, sy] of [[1, -0.058, 0.052], [2, 0.058, 0.052], [3, -0.058, -0.052], [4, 0.058, -0.052]]) {
    const spike = makeMesh(`trap_spike_${si}`, spikeGeo, matIron);
    spike.rotation.x = Math.PI * 0.5;
    spike.position.set(sx * S, sy * S, -0.048 * S);
    spikeOffset.add(spike);
  }
  spikeGeo.dispose();

  // 4. Right-Flank Disarm/Trigger Lever (hinge_mechanism)
  const leverHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.145 * S, 0.092 * S, 0.010 * S, 1, 2.6));
  const leverHousing = markNamedPart(makeMesh('lever_housing', leverHousingGeo, matIron));
  leverHousing.position.set(-(L.shaftW * 0.5 + 0.014 * S), L.leverY, 0);
  animGroup.add(leverHousing);
  leverHousingGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-(L.shaftW * 0.5 + 0.032 * S), L.leverY, 0], {
    role: 'trap_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: trapTriggered
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', {
    rot: [(-0.55 + trapTriggered * 1.10), 0, 0]
  });
  const leverArm = makeStrutBetween('lever_arm', [0, 0, 0], [-0.048 * S, 0.125 * S, 0], [0.012 * S, 0.009 * S], matIron, {
    embed: 0.012 * S, parent: leverOffset
  });
  markNamedPart(leverArm);
  const leverKnobGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(0.024 * S, 1)));
  const leverKnob = makeMesh('lever_knob', leverKnobGeo, matGold);
  leverKnob.position.set(-0.048 * S, 0.128 * S, 0);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // 5. Asymmetric Focal Details: Ritual Cloth Runner & Fallen Offering Stone
  const clothGeo = makeSubdividedSheet(0.18 * S, L.shaftH * 0.62, 0.012 * S, {
    segX: 8, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.84,
    curveZ: 0.022 * S, pleatAmp: 0.006 * S, pleatCount: 3, centered: false
  });
  const clothMesh = markNamedPart(makeMesh('ritual_altar_runner', clothGeo, matCloth));
  clothMesh.position.set(-0.065 * S, L.capY0 + 0.015 * S, L.shaftW * 0.5 + 0.052 * S);
  animGroup.add(clothMesh);
  clothGeo.dispose();

  const tokenGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.042 * S, 0.075 * S, 0.010 * S, 1, 2.3));
  const offeringToken = makeMesh('offering_stone_tablet', tokenGeo, matStone);
  offeringToken.position.set(L.plinth1W * 0.34, L.plinth1H + 0.021 * S, L.plinth1W * 0.33);
  offeringToken.rotation.y = -0.42;
  animGroup.add(offeringToken);
  tokenGeo.dispose();

  // 6. Capital Crown & Recessed Pressure-Plate Well
  const capLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW * 0.94, 0.056 * S, L.capW * 0.94, 0.014 * S, 2, smooth, 1.12));
  const capLowerMesh = makeMesh('pedestal_capital_flare', capLowerGeo, matTrim);
  capLowerMesh.position.set(0, L.capY0 + 0.022 * S, 0);
  animGroup.add(capLowerMesh);
  capLowerGeo.dispose();

  const capWellGeo = makeRecessedPanel(L.capW, L.capH - 0.036 * S, L.capW, 0.068 * S, L.wellDepth, 0.014 * S, { upAxis: '+y' });
  const capWellMesh = markNamedPart(makeMesh('pedestal_capital_well', capWellGeo, matStone));
  capWellMesh.position.set(0, L.capY0 + 0.036 * S + (L.capH - 0.036 * S) * 0.5, 0);
  animGroup.add(capWellMesh);
  capWellGeo.dispose();

  const clawPts = [
    [-0.024 * S, 0], [0.024 * S, 0], [0.032 * S, 0.042 * S],
    [0.012 * S, 0.088 * S], [-0.008 * S, 0.095 * S], [-0.026 * S, 0.046 * S]
  ];
  const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clawPts, 0.036 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.capW * 0.5 - 0.022 * S);
      const cz = sz * (L.capW * 0.5 - 0.022 * S);
      const claw = makeMesh(`capital_claw_${tag}`, clawGeo, matGold);
      claw.position.set(cx, L.wellTopY - 0.014 * S, cz);
      claw.rotation.y = Math.atan2(sx, sz);
      animGroup.add(claw);

      const chainStart = [cx * 0.92, L.capY0 + 0.022 * S, cz * 0.92];
      const chainEnd = [sx * (L.shaftW * 0.48), L.capY0 - 0.036 * S, sz * (L.shaftW * 0.48)];
      makeStrutBetween(`capital_chain_${tag}`, chainStart, chainEnd, 0.010 * S, matIron, {
        embed: 0.014 * S, parent: animGroup
      });

      const capRivet = makeMesh(`capital_rivet_${tag}`, rivetGeo, matGold);
      capRivet.position.set(sx * (L.capW * 0.5 - 0.012 * S), L.capY0 + L.capH * 0.56, sz * (L.capW * 0.5 + 0.004 * S));
      animGroup.add(capRivet);
    }
  }
  clawGeo.dispose();
  rivetGeo.dispose();

  // 7. Spring-Loaded Pressure Plate (drawer_plate_pivot)
  const platePivot = markNamedPart(mountPivotAtLocal('drawer_plate_pivot', animGroup, [0, L.plateRestY, 0], {
    role: 'pressure_plate',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [-L.plateSlideMax, 0] },
    defaultOpenRatio: trapTriggered
  }));
  const plateOffset = makeOffsetGroup(platePivot, 'plate_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, -trapTriggered * L.plateSlideMax, 0]
  });

  const plateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlate * 0.92, 0],
    [L.rPlate, 0.012 * S],
    [L.rPlate * 0.98, L.plateH - 0.010 * S],
    [L.rPlate * 0.88, L.plateH],
    [0, L.plateH]
  ], 16));
  const plateMesh = markNamedPart(makeMesh('pressure_plate_disc', plateGeo, matTrim));
  plateOffset.add(plateMesh);
  plateGeo.dispose();

  const plateRimGeo = new THREE.TorusGeometry(L.rPlate * 0.93, 0.011 * S, 8, 24);
  const plateRim = makeMesh('pressure_plate_rim', plateRimGeo, matGold);
  plateRim.rotation.x = Math.PI * 0.5;
  plateRim.position.set(0, L.plateH - 0.008 * S, 0);
  plateOffset.add(plateRim);
  plateRimGeo.dispose();

  mountSurfaceDecal('pressure_plate_rune', plateMesh, matRunePlate, [L.rPlate * 1.56, L.rPlate * 1.56], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: plateOffset
  });

  // 8. Cursed Totem Idol (core_pivot, conditional on hasCursedIdol)
  if (hasCursedIdol) {
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', plateOffset, [0, L.plateH - 0.006 * S, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['y'],
      limitsDeg: { y: [-180, 180] },
      idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.0, bobHz: 0.0 }
    }));

    const idolBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.105 * S, 0],
      [0.112 * S, 0.018 * S],
      [0.088 * S, 0.048 * S],
      [0.078 * S, 0.062 * S],
      [0, 0.062 * S]
    ], 14));
    const idolBase = markNamedPart(makeMesh('idol_lotus_base', idolBaseGeo, matGold));
    corePivot.add(idolBase);
    idolBaseGeo.dispose();

    const idolTorsoGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.135 * S, 0.118 * S, 0.026 * S, 2, 2.2, 0.88));
    const idolTorso = markNamedPart(makeMesh('idol_torso', idolTorsoGeo, matGold));
    idolTorso.position.set(0, 0.118 * S, 0);
    corePivot.add(idolTorso);
    idolTorsoGeo.dispose();

    for (const sx of [-1, 1]) {
      const armGeo = makeTaperedTube(
        [
          [sx * 0.072 * S, 0.148 * S, 0.008 * S],
          [sx * 0.095 * S, 0.115 * S, 0.036 * S],
          [sx * 0.048 * S, 0.102 * S, 0.066 * S]
        ],
        [0.022 * S, 0.019 * S, 0.016 * S],
        10, 8, { profile: 'round' }
      );
      const armMesh = makeMesh(`idol_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matGold);
      corePivot.add(armMesh);
      armGeo.dispose();
    }

    const bellyGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)));
    const bellyGem = makeMesh('idol_chest_gem', bellyGemGeo, matGlow, false);
    bellyGem.position.set(0, 0.112 * S, 0.064 * S);
    bellyGem.rotation.set(0.2, Math.PI * 0.25, 0);
    corePivot.add(bellyGem);
    bellyGemGeo.dispose();

    const idolHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.168 * S, 0.138 * S, 0.132 * S, 0.030 * S, 2, 2.15, 0.94));
    const idolHead = markNamedPart(makeMesh('idol_mask_head', idolHeadGeo, matGold));
    idolHead.position.set(0, 0.236 * S, 0.004 * S);
    corePivot.add(idolHead);
    idolHeadGeo.dispose();

    const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.148 * S, 0.024 * S, 0.042 * S, 0.008 * S, 1, 2.5));
    const idolBrow = makeMesh('idol_brow_ridge', browGeo, matTrim);
    idolBrow.position.set(0, 0.268 * S, 0.058 * S);
    corePivot.add(idolBrow);
    browGeo.dispose();

    const rEye = 0.019 * S;
    const eyeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rEye, 0)));
    for (const sx of [-1, 1]) {
      const eye = makeMesh(`idol_eye_${sx > 0 ? 'l' : 'r'}`, eyeGeo, matGlow, false);
      eye.scale.set(1.15, 0.85, 0.65);
      eye.position.set(sx * 0.038 * S, 0.242 * S, 0.068 * S);
      corePivot.add(eye);
    }
    eyeGeo.dispose();

    const earSpoolGeo = bakeConvexEdgeHighlight(makeLatheProfile(
      [[0, 0], [0.028 * S, 0], [0.032 * S, 0.012 * S], [0.022 * S, 0.024 * S], [0, 0.024 * S]],
      12
    ));
    for (const sx of [-1, 1]) {
      const spool = makeMesh(`idol_ear_spool_${sx > 0 ? 'l' : 'r'}`, earSpoolGeo, matTrim);
      spool.rotation.z = sx * -Math.PI * 0.5;
      spool.position.set(sx * 0.078 * S, 0.232 * S, 0.004 * S);
      corePivot.add(spool);
    }
    earSpoolGeo.dispose();

    const crownPts = [
      [-0.088 * S, 0], [-0.118 * S, 0.058 * S], [-0.062 * S, 0.078 * S],
      [-0.032 * S, 0.115 * S], [0, 0.132 * S], [0.032 * S, 0.115 * S],
      [0.062 * S, 0.078 * S], [0.118 * S, 0.058 * S], [0.088 * S, 0]
    ];
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, 0.028 * S, 0.006 * S, {
      axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1
    }));
    const idolCrown = markNamedPart(makeMesh('idol_sunburst_crest', crownGeo, matGold));
    idolCrown.position.set(0, 0.292 * S, -0.004 * S);
    corePivot.add(idolCrown);
    crownGeo.dispose();

    const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
    const crownGem = makeMesh('idol_crown_gem', crownGemGeo, matGlow, false);
    crownGem.position.set(0, 0.348 * S, 0.014 * S);
    corePivot.add(crownGem);
    crownGemGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('top_stack', plateOffset, [0, L.plateH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, alcoveCenterY - 0.045 * S, alcoveFrontZ - 0.012 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider([plinth1Mesh, plinth2Mesh, shaftMesh, capWellMesh], {
    name: 'col_pedestal_body',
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