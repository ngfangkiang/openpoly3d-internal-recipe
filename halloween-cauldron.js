// Asset: halloween_cauldron | Pack: holiday | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'halloween_cauldron',
  name: 'Halloween Witch Cauldron',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'emissive_night_prop', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['halloween', 'cauldron', 'witch', 'potion', 'holiday', 'spooky', 'magic', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of bubbling brew surface for rising potion VFX or floating ingredients',
    top_stack: 'Above cauldron rim for steam plumes or hovering arcane sigils',
    slot_1: 'Floor clearance slot beside the cauldron for extra pumpkins or potion props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'witch_brew',
      options: ['witch_brew', 'pumpkin_harvest', 'midnight_arcane']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cauldronRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.54,
      step: 0.02
    },
    hasFirepitAndLogs: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLadleAndProps: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Witch Brew Cauldron',
      values: { colorway: 'witch_brew', accentColor: '', cauldronRadius: 0.42, hasFirepitAndLogs: true, hasLadleAndProps: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Iron Pot',
      values: { colorway: 'midnight_arcane', accentColor: '', cauldronRadius: 0.34, hasFirepitAndLogs: false, hasLadleAndProps: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Harvest Cauldron',
      values: { colorway: 'pumpkin_harvest', accentColor: '', cauldronRadius: 0.52, hasFirepitAndLogs: true, hasLadleAndProps: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Bubbling Brew',
      values: { colorway: 'witch_brew', accentColor: '#39FF14', cauldronRadius: 0.44, hasFirepitAndLogs: true, hasLadleAndProps: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Alchemist Hearth Pot',
      values: { colorway: 'pumpkin_harvest', accentColor: '#FF9E2C', cauldronRadius: 0.48, hasFirepitAndLogs: false, hasLadleAndProps: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'carved_jack_o_lantern',
    'witch_broomstick_stand',
    'spooky_potion_shelf',
    'wrought_iron_lantern_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['witch_brew', 'pumpkin_harvest', 'midnight_arcane'], 'witch_brew');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cauldronRadius = clamp(options.cauldronRadius, 0.32, 0.54, 0.42);
  const hasFirepitAndLogs = options.hasFirepitAndLogs !== undefined ? Boolean(options.hasFirepitAndLogs) : true;
  const hasLadleAndProps = options.hasLadleAndProps !== undefined ? Boolean(options.hasLadleAndProps) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, cauldronRadius, hasFirepitAndLogs, hasLadleAndProps, nightMode, scale: scaleVal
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
    witch_brew:      { iron: '#2C313A', trim: '#C89B46', stone: '#6E7480', wood: '#6A4426', brew: '#4BE848', ember: '#FF6B1A', pumpkin: '#E87524', stem: '#3D6B35' },
    pumpkin_harvest: { iron: '#3A3330', trim: '#D68D3E', stone: '#7C736B', wood: '#7D4E2A', brew: '#FF9A28', ember: '#FF5A1F', pumpkin: '#F07F22', stem: '#4B7536' },
    midnight_arcane: { iron: '#262B3D', trim: '#9CA8BA', stone: '#5B6275', wood: '#543A2C', brew: '#D442FF', ember: '#FF4E7A', pumpkin: '#D96528', stem: '#355E3B' }
  };
  const pal = PALETTES[colorway] || PALETTES.witch_brew;
  const brewHex = resolveHex(accentColor, pal.brew);

  const S = scaleVal;
  const rBelly = cauldronRadius * S;
  const rNeck = rBelly * 0.76;
  const rRim = rBelly * 0.88;
  const potBottomY = (hasFirepitAndLogs ? 0.145 : 0.115) * S;
  const potH = rBelly * 1.46;
  const potMidY = potBottomY + potH * 0.44;
  const potNeckY = potBottomY + potH * 0.84;
  const potRimY = potBottomY + potH;
  const brewY = potBottomY + potH * 0.82;
  const rFireRing = rBelly * 1.18;
  const rStone = 0.085 * S;
  const rPumpkin = 0.125 * S;
  const rVial = 0.058 * S;
  const sideDist = (hasFirepitAndLogs ? (rFireRing + rStone) : (rBelly * 1.04)) + 0.055 * S;
  const pumpkinX = -(sideDist + rPumpkin) * 0.72;
  const pumpkinZ = (sideDist + rPumpkin) * 0.68;
  const vialX = (sideDist + rVial) * 0.74;
  const vialZ = (sideDist + rVial) * 0.66;
  const sideSlotX = (sideDist + 0.12 * S) * 0.96;
  const sideSlotZ = 0.08 * S;

  const L = strictLayout({
    S, rBelly, rNeck, rRim, potBottomY, potH, potMidY, potNeckY, potRimY, brewY,
    rFireRing, rStone, rPumpkin, rVial, sideDist,
    pumpkinX, pumpkinZ, vialX, vialZ, sideSlotX, sideSlotZ,
    hasFirepitAndLogs, hasLadleAndProps
  });

  const matIron = makeMat('mat_cauldron_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.44, metalness: 0.52, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_cauldron_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matStone = makeMat('mat_hearth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matWood = makeMat('mat_cauldron_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'bark', weathering: 'subtle'
  });
  const matBrew = makeMat('mat_cauldron_brew', 'emissive_core', {
    color: brewHex, roughness: 0.14, metalness: 0.06,
    emissive: brewHex, emissiveIntensity: nightMode ? 1.35 : 0.30,
    dayEmissive: brewHex, dayEmissiveIntensity: 0.30,
    nightEmissive: brewHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  registerMaterialEffect(matBrew, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.18] });

  const matEmber = makeMat('mat_cauldron_ember', 'emissive_core', {
    color: pal.ember, roughness: 0.36, metalness: 0.04,
    emissive: pal.ember, emissiveIntensity: nightMode ? 1.45 : 0.42,
    dayEmissive: pal.ember, dayEmissiveIntensity: 0.42,
    nightEmissive: pal.ember, nightEmissiveIntensity: 1.45
  });
  const matPumpkin = makeMat('mat_mini_pumpkin', 'organic_skin', {
    color: pal.pumpkin, roughness: 0.48, metalness: 0.02, aoMode: 'warm'
  });
  const matStem = makeMat('mat_pumpkin_stem', 'secondary_trim', {
    color: pal.stem, roughness: 0.74, metalness: 0.02
  });
  const matGlass = makeMat('mat_vial_glass', 'glass_clear', {
    color: '#A8E4FF', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.40, depthWrite: false, transparentLayer: 'outer'
  });
  const matCork = makeMat('mat_vial_cork', 'secondary_trim', {
    color: '#B58958', roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'cork'
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.witch_brew;
    const bHex = rHex(applied.accentColor, p.brew);
    if (matByName.mat_cauldron_iron) matByName.mat_cauldron_iron.color.set(p.iron);
    if (matByName.mat_cauldron_trim) matByName.mat_cauldron_trim.color.set(p.trim);
    if (matByName.mat_hearth_stone) matByName.mat_hearth_stone.color.set(p.stone);
    if (matByName.mat_cauldron_wood) matByName.mat_cauldron_wood.color.set(p.wood);
    if (matByName.mat_mini_pumpkin) matByName.mat_mini_pumpkin.color.set(p.pumpkin);
    if (matByName.mat_pumpkin_stem) matByName.mat_pumpkin_stem.color.set(p.stem);
    if (matByName.mat_cauldron_brew) {
      matByName.mat_cauldron_brew.color.set(bHex);
      setDayEmissive(matByName.mat_cauldron_brew, bHex, 0.30);
      setNightEmissive(matByName.mat_cauldron_brew, bHex, 1.35);
    }
    if (matByName.mat_cauldron_ember) {
      matByName.mat_cauldron_ember.color.set(p.ember);
      setDayEmissive(matByName.mat_cauldron_ember, p.ember, 0.42);
      setNightEmissive(matByName.mat_cauldron_ember, p.ember, 1.45);
    }
  });

  const cauldronGroup = makeGroup('cauldron_assembly');
  animGroup.add(cauldronGroup);

  const potPts = [
    [0, L.potBottomY],
    [L.rBelly * 0.46, L.potBottomY + 0.012 * S],
    [L.rBelly * 0.78, L.potBottomY + L.potH * 0.14],
    [L.rBelly * 0.96, L.potBottomY + L.potH * 0.30],
    [L.rBelly, L.potMidY],
    [L.rBelly * 0.95, L.potBottomY + L.potH * 0.62],
    [L.rNeck * 1.04, L.potBottomY + L.potH * 0.77],
    [L.rNeck, L.potNeckY],
    [L.rRim * 0.96, L.potRimY - 0.036 * S],
    [L.rRim, L.potRimY - 0.014 * S],
    [L.rRim * 0.95, L.potRimY],
    [L.rRim * 0.84, L.potRimY],
    [L.rNeck * 0.90, L.potNeckY - 0.015 * S],
    [L.rNeck * 0.88, L.brewY - 0.055 * S],
    [0, L.brewY - 0.055 * S]
  ];
  const potGeo = makeLatheProfile(potPts, lodSeg(28, 16), null, 45);
  const potMesh = markNamedPart(makeMesh('cauldron_pot_body', potGeo, matIron));
  cauldronGroup.add(potMesh);
  potGeo.dispose();

  const bandR = L.rBelly + 0.012 * S;
  const bandPts = [
    [L.rBelly - 0.008 * S, L.potMidY - 0.030 * S],
    [bandR, L.potMidY - 0.024 * S],
    [bandR + 0.004 * S, L.potMidY],
    [bandR, L.potMidY + 0.024 * S],
    [L.rBelly - 0.008 * S, L.potMidY + 0.030 * S]
  ];
  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile(bandPts, lodSeg(28, 16), null, 35));
  const bandMesh = markNamedPart(makeMesh('cauldron_belly_band', bandGeo, matTrim));
  cauldronGroup.add(bandMesh);
  bandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rivet = makeMesh(`cauldron_rivet_${i + 1}`, rivetGeo, matTrim);
    rivet.position.set(Math.sin(ang) * (bandR + 0.002 * S), L.potMidY, Math.cos(ang) * (bandR + 0.002 * S));
    cauldronGroup.add(rivet);
  }
  rivetGeo.dispose();

  const legAngles = [Math.PI / 6, (5 * Math.PI) / 6, (3 * Math.PI) / 2];
  for (let i = 0; i < legAngles.length; i++) {
    const ang = legAngles[i];
    const cosA = Math.cos(ang);
    const sinA = Math.sin(ang);
    const rTop = L.rBelly * 0.64;
    const rMid = L.rBelly * 0.80;
    const rFoot = L.rBelly * 0.74;
    const legGeo = makeTaperedTube(
      [
        [cosA * rTop, L.potBottomY + 0.085 * S, sinA * rTop],
        [cosA * rMid, L.potBottomY * 0.62, sinA * rMid],
        [cosA * rFoot, 0.032 * S, sinA * rFoot],
        [cosA * rFoot, 0.006 * S, sinA * rFoot]
      ],
      [0.056 * S, 0.048 * S, 0.044 * S, 0.038 * S],
      10, lodSeg(10, 8), { capEnds: true }
    );
    const legMesh = markNamedPart(makeMesh(`cauldron_leg_${i + 1}`, legGeo, matIron));
    cauldronGroup.add(legMesh);
    legGeo.dispose();

    const pawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.036 * S, 0.095 * S, 0.014 * S, 2, 2.5));
    const pawMesh = makeMesh(`cauldron_foot_pad_${i + 1}`, pawGeo, matTrim);
    pawMesh.position.set(cosA * rFoot, 0.018 * S, sinA * rFoot);
    pawMesh.rotation.y = -ang + Math.PI / 2;
    cauldronGroup.add(pawMesh);
    pawGeo.dispose();
  }

  const lugPts = [
    [-0.038 * S, 0.044 * S], [0.038 * S, 0.044 * S],
    [0.046 * S, -0.020 * S], [0, -0.052 * S], [-0.046 * S, -0.020 * S]
  ];
  const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lugPts, 0.048 * S, 0.009 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const ringGeo = new THREE.TorusGeometry(0.072 * S, 0.015 * S, 10, 18);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lugX = sx * (L.rBelly * 0.92);
    const lugY = L.potBottomY + L.potH * 0.68;
    const lug = markNamedPart(makeMesh(`cauldron_handle_lug_${tag}`, lugGeo, matIron));
    lug.position.set(lugX, lugY, 0);
    cauldronGroup.add(lug);

    const ring = markNamedPart(makeMesh(`cauldron_handle_ring_${tag}`, ringGeo, matTrim));
    ring.position.set(sx * (L.rBelly * 0.99), lugY - 0.046 * S, 0);
    ring.rotation.y = Math.PI / 2;
    ring.rotation.x = sx * 0.18;
    cauldronGroup.add(ring);
  }
  lugGeo.dispose();
  ringGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_cauldron_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#241F2B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFCA4B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.48, h * 0.5, w * 0.24, 0.35, Math.PI * 2 - 0.35);
    ctx2d.arc(w * 0.58, h * 0.46, w * 0.19, Math.PI * 2 - 0.5, 0.5, true);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#4BE848';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.66, h * 0.36, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.35, clipCircle: true });
  mountSurfaceDecal('cauldron_front_medallion', potMesh, matCrestDecal, [0.16 * S, 0.16 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: cauldronGroup
  });

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', cauldronGroup, [0, L.brewY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.9 }
  }));

  const rBrew = L.rNeck * 0.92;
  const brewPts = [
    [0, 0.024 * S],
    [rBrew * 0.45, 0.018 * S],
    [rBrew * 0.82, 0.008 * S],
    [rBrew, -0.006 * S],
    [rBrew * 0.96, -0.028 * S],
    [0, -0.028 * S]
  ];
  const brewGeo = makeLatheProfile(brewPts, lodSeg(24, 14), null, 45);
  const brewSurface = markNamedPart(makeMesh('cauldron_brew_surface', brewGeo, matBrew, false));
  corePivot.add(brewSurface);
  brewGeo.dispose();

  const bubbleSpecs = [
    [0.00, 0.022, 0.00, 0.056],
    [-0.12, 0.016, 0.09, 0.044],
    [0.13, 0.015, -0.07, 0.040],
    [-0.08, 0.014, -0.13, 0.036],
    [0.09, 0.016, 0.12, 0.034],
    [-0.17, 0.010, -0.03, 0.028],
    [0.17, 0.011, 0.04, 0.026],
    [0.02, 0.012, -0.17, 0.024]
  ];
  for (let i = 0; i < bubbleSpecs.length; i++) {
    const [bx, by, bz, br] = bubbleSpecs[i];
    const scaledX = bx * (L.rBelly / 0.42);
    const scaledZ = bz * (L.rBelly / 0.42);
    const bGeo = makeSmoothBlob(br * S, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.2, scaleY: 0.86, seed: 11 + i });
    const bubble = makeMesh(`brew_bubble_${i + 1}`, bGeo, matBrew, false);
    bubble.position.set(scaledX, by * S, scaledZ);
    corePivot.add(bubble);
    bGeo.dispose();
  }

  for (let i = 0; i < 2; i++) {
    const floatR = (0.026 - i * 0.007) * S;
    const fGeo = new THREE.SphereGeometry(floatR, 10, 8);
    const fBubble = makeMesh(`brew_rising_bubble_${i + 1}`, fGeo, matBrew, false);
    fBubble.position.set((i === 0 ? -0.07 : 0.09) * S, (0.14 + i * 0.07) * S, (i === 0 ? 0.05 : -0.06) * S);
    fBubble.userData.allowFloat = true;
    corePivot.add(fBubble);
    fGeo.dispose();
  }

  if (L.hasFirepitAndLogs) {
    const hearthGroup = makeGroup('hearth_firepit_group');
    animGroup.add(hearthGroup);

    const emberGeo = makeSmoothBlob(L.rBelly * 0.62, {
      wSeg: 12, hSeg: 8, amp: 0.10, freq: 3.2, scaleX: 1.0, scaleY: 0.24, scaleZ: 1.0, seed: 29
    });
    const emberBed = markNamedPart(makeMesh('hearth_ember_bed', emberGeo, matEmber, false));
    emberBed.position.set(0, 0.036 * S, 0);
    hearthGroup.add(emberBed);
    emberGeo.dispose();

    const logLen = L.rBelly * 1.48;
    const logGeo = makeRoundedBox(logLen, 0.064 * S, 0.068 * S, 0.022 * S, 2, 2.3);
    const logAngles = [0.28, 1.12, 1.98, 2.74];
    for (let i = 0; i < logAngles.length; i++) {
      const log = makeMesh(`hearth_firewood_log_${i + 1}`, logGeo, matWood);
      const yBase = (0.038 + (i % 2) * 0.028) * S;
      log.position.set((rand() - 0.5) * 0.04 * S, yBase, (rand() - 0.5) * 0.04 * S);
      log.rotation.set(0, logAngles[i], (i % 2 === 0 ? 1 : -1) * 0.055);
      hearthGroup.add(log);
    }
    logGeo.dispose();

    const stoneCount = 10;
    for (let i = 0; i < stoneCount; i++) {
      const ang = (i / stoneCount) * Math.PI * 2 + 0.15;
      const sx = Math.cos(ang) * L.rFireRing;
      const sz = Math.sin(ang) * L.rFireRing;
      const stGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rStone * (0.90 + rand() * 0.22), {
        wSeg: 7, hSeg: 5, amp: 0.14, freq: 2.6, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.96, seed: 41 + i
      })));
      const stone = makeMesh(`hearth_stone_${i + 1}`, stGeo, matStone);
      stone.position.set(sx, L.rStone * 0.56, sz);
      stone.rotation.set(0, -ang + (rand() - 0.5) * 0.25, 0);
      hearthGroup.add(stone);
      stGeo.dispose();
    }
    addAutoCollider(hearthGroup, { name: 'col_hearth_ring', type: 'box', parentNode: animGroup, layer: 'prop' });
  }

  if (L.hasLadleAndProps) {
    const ladleGroup = makeGroup('wooden_ladle_group');
    cauldronGroup.add(ladleGroup);

    const ladleGeo = makeTaperedTube(
      [
        [-L.rNeck * 0.16, L.brewY - 0.03 * S, -0.02 * S],
        [L.rNeck * 0.42, L.potRimY - 0.01 * S, -0.04 * S],
        [L.rRim * 0.96, L.potRimY + 0.24 * S, -0.07 * S],
        [L.rRim * 1.12, L.potRimY + 0.34 * S, -0.08 * S]
      ],
      [0.022 * S, 0.024 * S, 0.028 * S, 0.034 * S],
      12, lodSeg(10, 8), { capEnds: true }
    );
    const ladleShaft = markNamedPart(makeMesh('cauldron_stirring_ladle', ladleGeo, matWood));
    ladleGroup.add(ladleShaft);
    ladleGeo.dispose();

    const finialGeo = makeSmoothBlob(0.038 * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.4, scaleY: 1.15, seed: 63 });
    const finial = makeMesh('ladle_pommel_finial', finialGeo, matTrim);
    finial.position.set(L.rRim * 1.12, L.potRimY + 0.34 * S, -0.08 * S);
    ladleGroup.add(finial);
    finialGeo.dispose();

    const pumpkinGroup = makeGroup('side_jack_o_lantern');
    pumpkinGroup.position.set(L.pumpkinX, 0, L.pumpkinZ);
    pumpkinGroup.rotation.y = 0.42;
    animGroup.add(pumpkinGroup);

    const ribGeo = makeSmoothBlob(L.rPumpkin * 0.72, {
      wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 0.72, scaleY: 0.96, scaleZ: 1.10, seed: 77
    });
    for (let i = 0; i < 6; i++) {
      const rAng = (i / 6) * Math.PI * 2;
      const rib = makeMesh(`pumpkin_rib_${i + 1}`, ribGeo, matPumpkin);
      rib.position.set(Math.sin(rAng) * L.rPumpkin * 0.32, L.rPumpkin * 0.68, Math.cos(rAng) * L.rPumpkin * 0.32);
      rib.rotation.y = rAng;
      pumpkinGroup.add(rib);
    }
    ribGeo.dispose();

    const pumpkinCoreGeo = makeSmoothBlob(L.rPumpkin * 0.88, { wSeg: 12, hSeg: 10, amp: 0.03, freq: 2.0, scaleY: 0.78, seed: 81 });
    const pumpkinBody = markNamedPart(makeMesh('side_pumpkin_body', pumpkinCoreGeo, matPumpkin));
    pumpkinBody.position.set(0, L.rPumpkin * 0.68, 0);
    pumpkinGroup.add(pumpkinBody);
    pumpkinCoreGeo.dispose();

    const stemGeo = makeTaperedTube(
      [[0, L.rPumpkin * 1.24, 0], [0.012 * S, L.rPumpkin * 1.54, -0.010 * S], [0.034 * S, L.rPumpkin * 1.66, -0.022 * S]],
      [0.022 * S, 0.016 * S, 0.011 * S], 8, 8, { capEnds: true }
    );
    const stemMesh = makeMesh('side_pumpkin_stem', stemGeo, matStem);
    pumpkinGroup.add(stemMesh);
    stemGeo.dispose();

    const matJackFace = makeCanvasDecal('mat_pumpkin_face_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = '#FFE066';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.24, h * 0.42); ctx2d.lineTo(w * 0.36, h * 0.28); ctx2d.lineTo(w * 0.44, h * 0.42);
      ctx2d.closePath(); ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.56, h * 0.42); ctx2d.lineTo(w * 0.64, h * 0.28); ctx2d.lineTo(w * 0.76, h * 0.42);
      ctx2d.closePath(); ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.46, h * 0.52); ctx2d.lineTo(w * 0.50, h * 0.44); ctx2d.lineTo(w * 0.54, h * 0.52);
      ctx2d.closePath(); ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.22, h * 0.60);
      ctx2d.lineTo(w * 0.34, h * 0.74); ctx2d.lineTo(w * 0.44, h * 0.66);
      ctx2d.lineTo(w * 0.50, h * 0.76); ctx2d.lineTo(w * 0.56, h * 0.66);
      ctx2d.lineTo(w * 0.66, h * 0.74); ctx2d.lineTo(w * 0.78, h * 0.60);
      ctx2d.lineTo(w * 0.66, h * 0.66); ctx2d.lineTo(w * 0.50, h * 0.62); ctx2d.lineTo(w * 0.34, h * 0.66);
      ctx2d.closePath(); ctx2d.fill();
    }, {
      width: 128, height: 128, roughness: 0.20, metalness: 0.05,
      emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.4 : 0.25,
      dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.25,
      nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.4
    });
    mountSurfaceDecal('pumpkin_jack_face', pumpkinBody, matJackFace, [L.rPumpkin * 1.15, L.rPumpkin * 0.95], {
      face: '+z',
      surfaceOffset: 0.006 * S,
      conformToSurface: 'auto',
      parent: pumpkinGroup
    });

    const vialGroup = makeGroup('side_potion_vial');
    vialGroup.position.set(L.vialX, 0, L.vialZ);
    animGroup.add(vialGroup);

    const vialPts = [
      [0, 0], [L.rVial * 0.68, 0.004 * S], [L.rVial, 0.048 * S],
      [L.rVial * 0.94, 0.095 * S], [L.rVial * 0.36, 0.132 * S],
      [L.rVial * 0.36, 0.172 * S], [L.rVial * 0.48, 0.184 * S],
      [L.rVial * 0.30, 0.188 * S], [0, 0.188 * S]
    ];
    const vialGeo = makeLatheProfile(vialPts, lodSeg(16, 12), null, 45);
    const vialGlass = markNamedPart(makeMesh('potion_vial_glass', vialGeo, matGlass, false));
    vialGroup.add(vialGlass);
    vialGeo.dispose();

    const liqPts = [
      [0, 0.010 * S], [L.rVial * 0.60, 0.014 * S], [L.rVial * 0.86, 0.048 * S],
      [L.rVial * 0.78, 0.088 * S], [0, 0.088 * S]
    ];
    const liqGeo = makeLatheProfile(liqPts, lodSeg(14, 10), null, 45);
    const vialLiquid = makeMesh('potion_vial_liquid', liqGeo, matBrew, false);
    vialGroup.add(vialLiquid);
    liqGeo.dispose();

    const corkPts = [
      [0, 0.168 * S], [L.rVial * 0.28, 0.168 * S],
      [L.rVial * 0.36, 0.215 * S], [0, 0.215 * S]
    ];
    const corkGeo = makeLatheProfile(corkPts, 10, null, 35);
    const vialCork = makeMesh('potion_vial_cork', corkGeo, matCork);
    vialGroup.add(vialCork);
    corkGeo.dispose();
  }

  addSocket('interior_socket', corePivot, [0, 0.025 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', cauldronGroup, [0, L.potRimY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.sideSlotX, 0, L.sideSlotZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(cauldronGroup, {
    name: 'col_cauldron_body',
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