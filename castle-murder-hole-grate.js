// Asset: castle_murder_hole_grate | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'castle_murder_hole_grate',
  name: 'Castle Murder Hole Grate',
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
  affordances: ['placeable_floor', 'openable_container', 'trap_mechanism', 'customizable_colorway'],
  sceneTags: ['castle', 'dungeon', 'murder_hole', 'grate', 'trap', 'medieval', 'gatehouse'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed murder hole chute for boiling oil, fire VFX, or drop hazards',
    top_stack: 'Top center of closed iron grate for placing cauldrons, boulders, or props',
    slot_1: 'Side masonry ledge for mounting a pitch bucket, brazier, or warning lantern'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gatehouse_granite',
      options: ['gatehouse_granite', 'obsidian_keep', 'mossy_citadel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    grateSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.88,
      max: 1.36,
      step: 0.06
    },
    barCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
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
      label: 'Gatehouse Granite Grate',
      values: { colorway: 'gatehouse_granite', accentColor: '', grateSpan: 1.12, barCount: 4, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Narrow Dungeon Chute',
      values: { colorway: 'obsidian_keep', accentColor: '', grateSpan: 0.88, barCount: 3, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Siege Murder Hole',
      values: { colorway: 'mossy_citadel', accentColor: '', grateSpan: 1.36, barCount: 6, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Boiling Oil Ambush',
      values: { colorway: 'obsidian_keep', accentColor: '#FF6B1A', grateSpan: 1.18, barCount: 5, openAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Portcullis Hatch',
      values: { colorway: 'gatehouse_granite', accentColor: '#00E5FF', grateSpan: 1.30, barCount: 3, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'boiling_oil_cauldron',
    'castle_portcullis_winch',
    'gatehouse_iron_brazier',
    'stone_arrow_slit_frame'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gatehouse_granite', 'obsidian_keep', 'mossy_citadel'], 'gatehouse_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const grateSpan = clamp(options.grateSpan, 0.88, 1.36, 1.12);
  const barCount = clampInt(options.barCount, 3, 6, 4);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, grateSpan, barCount, openAmount, nightMode, scale: scaleVal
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
    gatehouse_granite: { stone: '#7C838E', trimStone: '#626974', iron: '#383F48', brass: '#D4A24C', wood: '#7D512D', ember: '#FF8C24' },
    obsidian_keep:     { stone: '#464B55', trimStone: '#32363F', iron: '#2A2F37', brass: '#C49144', wood: '#5A3A24', ember: '#FF551A' },
    mossy_citadel:     { stone: '#6E7A72', trimStone: '#536157', iron: '#3E4449', brass: '#CFA052', wood: '#6F4A2B', ember: '#FFB02E' }
  };
  const pal = PALETTES[colorway] || PALETTES.gatehouse_granite;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const plinthH = 0.075 * S;
  const curbW = grateSpan * S;
  const curbD = grateSpan * 0.90 * S;
  const curbH = 0.24 * S;
  const plinthW = curbW + 0.095 * S;
  const plinthD = curbD + 0.095 * S;
  const wallThick = 0.145 * S;
  const recessDepth = curbH * 0.80;
  const curbTopY = plinthH + curbH;
  const chuteFloorY = curbTopY - recessDepth;
  const innerW = curbW - wallThick * 2;
  const innerD = curbD - wallThick * 2;
  const grateW = innerW + 0.056 * S;
  const grateD = innerD + 0.056 * S;
  const frameBarW = 0.044 * S;
  const frameBarH = 0.042 * S;
  const grateHingeY = curbTopY + frameBarH * 0.52;
  const grateHingeZ = -grateD * 0.5;
  const leverX = curbW * 0.5 + 0.042 * S;
  const leverY = plinthH + curbH * 0.56;
  const rRivet = 0.011 * S;
  const rRing = 0.046 * S;

  const L = strictLayout({
    S, plinthH, curbW, curbD, curbH, plinthW, plinthD,
    wallThick, recessDepth, curbTopY, chuteFloorY,
    innerW, innerD, grateW, grateD, frameBarW, frameBarH,
    grateHingeY, grateHingeZ, leverX, leverY, rRivet, rRing
  });

  const matStone = makeMat('mat_stone_base', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matStoneTrim = makeMat('mat_stone_trim', 'secondary_trim', {
    color: pal.trimStone,
    roughness: 0.82,
    metalness: 0.04,
    microKind: 'stone'
  });
  const matIron = makeMat('mat_iron_grate', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_wood_grip', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03
  });
  const matEmber = makeMat('mat_ember_core', 'emissive_core', {
    color: emberHex,
    roughness: 0.16,
    metalness: 0.12,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gatehouse_granite;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_stone_base) matByName.mat_stone_base.color.set(p.stone);
    if (matByName.mat_stone_trim) matByName.mat_stone_trim.color.set(p.trimStone);
    if (matByName.mat_iron_grate) matByName.mat_iron_grate.color.set(p.iron);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_wood_grip) matByName.mat_wood_grip.color.set(p.wood);
    if (matByName.mat_ember_core) {
      matByName.mat_ember_core.color.set(eHex);
      setDayEmissive(matByName.mat_ember_core, eHex, 0.20);
      setNightEmissive(matByName.mat_ember_core, eHex, 1.55);
    }
  });

  // 1. Primary Masonry Foundation Plinth & Recessed Hollow Chute Curb
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.020 * S, 2, 2.35, 0.96));
  const plinthMesh = markNamedPart(makeMesh('murder_hole_plinth', plinthGeo, matStoneTrim));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const curbGeo = makeRecessedPanel(L.curbW, L.curbH, L.curbD, L.wallThick, L.recessDepth, 0.018 * S, { upAxis: '+y' });
  const curbMesh = markNamedPart(makeMesh('murder_hole_curb', curbGeo, matStone));
  curbMesh.position.set(0, L.plinthH + L.curbH * 0.5, 0);
  animGroup.add(curbMesh);
  curbGeo.dispose();

  // 2. Corner Ashlar Quoins & Side Coping Stones (Chiseled Stone Silhouette)
  const quoinW = 0.165 * S;
  const quoinH = L.curbH + 0.014 * S;
  const quoinGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(quoinW, quoinH, quoinW, 0.016 * S, 1, 2.4)));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const quoin = makeMesh(`stone_quoin_${tag}`, quoinGeo, matStoneTrim);
      quoin.position.set(
        sx * (L.curbW * 0.5 - quoinW * 0.36),
        L.plinthH + quoinH * 0.5,
        sz * (L.curbD * 0.5 - quoinW * 0.36)
      );
      quoin.rotation.set((rand() - 0.5) * 0.03, (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.03);
      animGroup.add(quoin);
    }
  }
  quoinGeo.dispose();

  const copingH = 0.026 * S;
  const copingThick = L.wallThick * 0.68;
  const copingFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW - quoinW * 1.38, copingH, copingThick, 0.008 * S, 1, 2.5));
  const copingLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(copingThick, copingH, L.curbD - quoinW * 1.38, 0.008 * S, 1, 2.5));
  for (const sz of [-1, 1]) {
    const capFB = makeMesh(`coping_${sz > 0 ? 'front' : 'rear'}`, copingFBGeo, matStoneTrim);
    capFB.position.set(0, L.curbTopY + copingH * 0.42, sz * (L.curbD * 0.5 - copingThick * 0.44));
    animGroup.add(capFB);
  }
  for (const sx of [-1, 1]) {
    const capLR = makeMesh(`coping_${sx > 0 ? 'left' : 'right'}`, copingLRGeo, matStoneTrim);
    capLR.position.set(sx * (L.curbW * 0.5 - copingThick * 0.44), L.curbTopY + copingH * 0.42, 0);
    animGroup.add(capLR);
  }
  copingFBGeo.dispose();
  copingLRGeo.dispose();

  // 3. Recessed Chute Ember / Pitch Hearth Lining
  const emberBedGeo = makeSmoothBlob(Math.min(L.innerW, L.innerD) * 0.34, {
    wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.4, scaleX: 1.15, scaleY: 0.22, scaleZ: 1.05, seed: 19
  });
  const emberBed = markNamedPart(makeMesh('chute_ember_bed', emberBedGeo, matIron));
  emberBed.position.set(0, L.chuteFloorY + 0.018 * S, 0);
  animGroup.add(emberBed);
  emberBedGeo.dispose();

  const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
  for (const [ci, cx, cz] of [[1, -0.11, 0.06], [2, 0.10, -0.05], [3, 0.01, 0.02]]) {
    const coal = makeMesh(`chute_ember_coal_${ci}`, coalGeo, matEmber, false);
    coal.position.set(cx * S, L.chuteFloorY + 0.036 * S, cz * S);
    coal.rotation.set(0.4 * ci, 0.9 * ci, 0.3 * ci);
    coal.scale.set(1.2, 0.65, 1.0);
    animGroup.add(coal);
  }
  coalGeo.dispose();

  // 4. Front Masonry Catch Plate, Warning Crest Decal & Side Tie-Down Rings
  const catchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.075 * S, 0.052 * S], [0.075 * S, 0.052 * S], [0.062 * S, -0.058 * S], [0, -0.082 * S], [-0.062 * S, -0.058 * S]],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1 }
  ));
  const catchPlate = markNamedPart(makeMesh('front_catch_plate', catchGeo, matIron));
  catchPlate.position.set(0, L.curbTopY - 0.052 * S, L.curbD * 0.5 + 0.006 * S);
  animGroup.add(catchPlate);
  catchGeo.dispose();

  const lockIndicator = makeMesh('front_lock_indicator', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0))), matEmber, false);
  lockIndicator.position.set(0, L.curbTopY - 0.052 * S, L.curbD * 0.5 + 0.024 * S);
  animGroup.add(lockIndicator);

  const matHeraldryDecal = makeCanvasDecal('mat_castle_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: '#2E343D',
      primaryColor: '#D4A24C',
      accentColor: '#C93B4B',
      transparentBg: false
    });
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('curb_front_crest', curbMesh, matHeraldryDecal, [0.24 * S, 0.105 * S], {
    face: '+z',
    offsetUV: [0, -0.055 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.011 * S, 8, 14);
  const stapleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.064 * S, 0.064 * S, 0.007 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const zRing = sx > 0 ? -L.curbD * 0.20 : 0;
    const staple = makeMesh(`side_ring_staple_${sideTag}`, stapleGeo, matIron);
    staple.position.set(sx * (L.curbW * 0.5 + 0.006 * S), L.plinthH + L.curbH * 0.50, zRing);
    animGroup.add(staple);

    const ring = makeMesh(`side_tie_ring_${sideTag}`, ringGeo, matBrass);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (L.curbW * 0.5 + 0.026 * S), L.plinthH + L.curbH * 0.44, zRing);
    animGroup.add(ring);
  }
  ringGeo.dispose();
  stapleGeo.dispose();

  // 5. Rear (-Z) Forged Hinge Buttresses & Barrels (Back-3/4 Polish)
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.042 * S, 0.0], [0.042 * S, 0.0], [0.034 * S, 0.135 * S], [-0.034 * S, 0.135 * S]],
    0.056 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const barrelGeo = makeLatheProfile([
    [0, -0.044 * S], [0.024 * S, -0.044 * S], [0.028 * S, -0.032 * S],
    [0.028 * S, 0.032 * S], [0.024 * S, 0.044 * S], [0, 0.044 * S]
  ], 12);

  for (const [hi, hx] of [[1, -L.grateW * 0.30], [2, L.grateW * 0.30]]) {
    const buttress = makeMesh(`rear_hinge_buttress_${hi}`, buttressGeo, matIron);
    buttress.position.set(hx, L.plinthH + L.curbH * 0.44, -L.curbD * 0.5 - 0.018 * S);
    animGroup.add(buttress);

    const barrel = makeMesh(`rear_hinge_barrel_${hi}`, barrelGeo, matBrass);
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(hx, L.grateHingeY, L.grateHingeZ - 0.012 * S);
    animGroup.add(barrel);

    for (const ry of [0.035 * S, 0.095 * S]) {
      const rvt = makeMesh(`rear_buttress_rivet_${hi}_${ry > 0.06 * S ? 't' : 'b'}`, rivetGeo, matBrass);
      rvt.position.set(hx, L.plinthH + L.curbH * 0.44 + ry, -L.curbD * 0.5 - 0.044 * S);
      animGroup.add(rvt);
    }
  }
  buttressGeo.dispose();
  barrelGeo.dispose();

  // 6. Articulated Rig 1: Hinged Heavy Iron Murder Hole Grate (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.grateHingeY, L.grateHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-98, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const railFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.grateW, L.frameBarH, L.frameBarW, 0.008 * S, 1, 2.6));
  const railLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameBarW, L.frameBarH - 0.008 * S, L.grateD - L.frameBarW * 2.02, 0.007 * S, 1, 2.6));

  const railRear = markNamedPart(makeMesh('grate_frame_rear', railFBGeo, matIron));
  railRear.position.set(0, 0, L.frameBarW * 0.5);
  lidOffset.add(railRear);

  const railFront = markNamedPart(makeMesh('grate_frame_front', railFBGeo, matIron));
  railFront.position.set(0, 0, L.grateD - L.frameBarW * 0.5);
  lidOffset.add(railFront);

  for (const sx of [-1, 1]) {
    const railSide = makeMesh(`grate_frame_${sx > 0 ? 'l' : 'r'}`, railLRGeo, matIron);
    railSide.position.set(sx * (L.grateW * 0.5 - L.frameBarW * 0.5), 0, L.grateD * 0.5);
    lidOffset.add(railSide);
  }
  railFBGeo.dispose();
  railLRGeo.dispose();

  // Interlocked Crossing Iron Bars (Offset in Y by 0.010*S for zero coplanar Z-fighting)
  const zBarSpan = L.grateD - L.frameBarW * 1.4;
  const xBarSpan = L.grateW - L.frameBarW * 1.4;
  const zBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.030 * S, zBarSpan, 0.005 * S, 1, 2.5));
  const xBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(xBarSpan, 0.020 * S, 0.024 * S, 0.005 * S, 1, 2.5));

  for (let i = 0; i < barCount; i++) {
    const frac = (i + 1) / (barCount + 1);
    const bx = -L.grateW * 0.5 + L.frameBarW + frac * (L.grateW - L.frameBarW * 2);
    const zBar = makeMesh(`grate_bar_z_${i + 1}`, zBarGeo, matIron);
    zBar.position.set(bx, 0.005 * S, L.grateD * 0.5);
    lidOffset.add(zBar);
  }
  const crossCount = Math.max(2, barCount - 1);
  for (let j = 0; j < crossCount; j++) {
    const frac = (j + 1) / (crossCount + 1);
    const bz = L.frameBarW + frac * (L.grateD - L.frameBarW * 2);
    const xBar = makeMesh(`grate_bar_x_${j + 1}`, xBarGeo, matIron);
    xBar.position.set(0, -0.006 * S, bz);
    lidOffset.add(xBar);
  }
  zBarGeo.dispose();
  xBarGeo.dispose();

  // Grate Corner Rivets, Underside Teeth, Front Pull Ring & Locking Hasp
  const toothGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.018 * S, 0.052 * S, 4)));
  for (const sx of [-1, 1]) {
    for (const [zi, pz] of [[0, L.frameBarW * 0.5], [1, L.grateD - L.frameBarW * 0.5]]) {
      const rvt = makeMesh(`grate_rivet_${sx > 0 ? 'l' : 'r'}_${zi}`, rivetGeo, matBrass);
      rvt.position.set(sx * (L.grateW * 0.5 - L.frameBarW * 0.5), L.frameBarH * 0.5 + 0.003 * S, pz);
      lidOffset.add(rvt);

      const tooth = makeMesh(`grate_tooth_${sx > 0 ? 'l' : 'r'}_${zi}`, toothGeo, matIron);
      tooth.rotation.x = Math.PI;
      tooth.position.set(sx * (L.innerW * 0.42), -L.frameBarH * 0.45 - 0.018 * S, zi === 0 ? L.frameBarW * 1.15 : L.grateD - L.frameBarW * 1.15);
      lidOffset.add(tooth);
    }
  }
  toothGeo.dispose();
  rivetGeo.dispose();

  const pullRingGeo = new THREE.TorusGeometry(0.042 * S, 0.010 * S, 8, 14);
  const pullRing = markNamedPart(makeMesh('grate_pull_ring', pullRingGeo, matBrass));
  pullRing.rotation.x = Math.PI * 0.5;
  pullRing.position.set(0, L.frameBarH * 0.48, L.grateD - L.frameBarW * 0.5);
  lidOffset.add(pullRing);
  pullRingGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.082 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const hasp = markNamedPart(makeMesh('grate_lock_hasp', haspGeo, matBrass));
  hasp.position.set(0, -0.024 * S, L.grateD + 0.008 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // 7. Articulated Rig 2: Side Release Lever Assembly (lever_pivot -> lever_offset)
  const leverQuadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.085 * S, 0.0], [0.085 * S, 0.0], [0.068 * S, 0.095 * S], [0, 0.125 * S], [-0.068 * S, 0.095 * S]],
    0.036 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const leverQuad = markNamedPart(makeMesh('lever_quadrant_plate', leverQuadGeo, matIron));
  leverQuad.position.set(L.curbW * 0.5 + 0.014 * S, L.leverY - 0.035 * S, L.curbD * 0.16);
  animGroup.add(leverQuad);
  leverQuadGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX, L.leverY, L.curbD * 0.16], {
    role: 'trap_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 48] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [(openAmount - 0.5) * 0.72, 0, 0] });

  const leverHub = makeMesh('lever_hub_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.054 * S, 0.054 * S, 0.010 * S, 1, 2.6)), matBrass);
  leverOffset.add(leverHub);

  makeStrutBetween('lever_shaft', [0, 0, 0], [0.018 * S, 0.34 * S, 0], [0.014 * S, 0.012 * S], matIron, {
    embedA: 0.015 * S, embedB: 0.015 * S, radialSeg: 10, parent: leverOffset
  });

  const gripGeo = makeLatheProfile([
    [0, -0.055 * S], [0.018 * S, -0.055 * S], [0.028 * S, -0.020 * S],
    [0.030 * S, 0.025 * S], [0.022 * S, 0.055 * S], [0, 0.055 * S]
  ], 12);
  const leverGrip = markNamedPart(makeMesh('lever_wood_grip', gripGeo, matWood));
  leverGrip.position.set(0.018 * S, 0.36 * S, 0);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  const leverGem = makeMesh('lever_pommel_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0))), matEmber, false);
  leverGem.position.set(0.018 * S, 0.425 * S, 0);
  leverOffset.add(leverGem);

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.chuteFloorY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.frameBarH * 0.5, L.grateD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.curbW * 0.38, L.curbTopY + copingH * 0.85, -L.curbD * 0.36], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_murder_hole_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(lidOffset, {
    name: 'col_murder_hole_grate',
    type: 'box',
    parentNode: lidOffset,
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