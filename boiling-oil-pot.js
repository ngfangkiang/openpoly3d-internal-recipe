// Asset: boiling_oil_pot | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Stylized medieval castle defense boiling oil cauldron on a trunnion tipping A-frame & ember hearth.
// Rig: hinge_mechanism (lever_pivot X-axis tipping cradle + optional side oil supply rack & ladle).

export const meta = {
  id: 'boiling_oil_pot',
  name: 'Boiling Oil Pot',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trap', 'tipping_mechanism', 'customizable_colorway'],
  sceneTags: ['dungeon', 'medieval', 'siege', 'cauldron', 'boiling_oil', 'trap', 'brazier', 'castle'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of boiling oil surface inside cauldron for bubbling steam or fire VFX',
    top_stack: 'Front pouring spout lip for pouring oil stream VFX or splash emitters',
    slot_1: 'Center of glowing hearth ember bed underneath cauldron for flame or smoke VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'castle_iron',
      options: ['castle_iron', 'bronze_siege', 'obsidian_dungeon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    potRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.42,
      step: 0.02
    },
    hasOilSupplyRack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tipAmount: {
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
      label: 'Castle Iron Cauldron',
      values: { colorway: 'castle_iron', accentColor: '', potRadius: 0.34, hasOilSupplyRack: true, tipAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Dungeon Pot',
      values: { colorway: 'obsidian_dungeon', accentColor: '', potRadius: 0.26, hasOilSupplyRack: false, tipAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Siege Boiler',
      values: { colorway: 'bronze_siege', accentColor: '', potRadius: 0.42, hasOilSupplyRack: true, tipAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Furnace',
      values: { colorway: 'obsidian_dungeon', accentColor: '#FF5E1A', potRadius: 0.36, hasOilSupplyRack: true, tipAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Pouring Bronze Pot',
      values: { colorway: 'bronze_siege', accentColor: '#FFB830', potRadius: 0.40, hasOilSupplyRack: false, tipAmount: 0.8, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'castle_battlement_brazier',
    'wooden_oil_barrel',
    'wall_mounted_torch',
    'iron_portcullis_winch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['castle_iron', 'bronze_siege', 'obsidian_dungeon'], 'castle_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const potRadius = clamp(options.potRadius, 0.26, 0.42, 0.34);
  const hasOilSupplyRack = options.hasOilSupplyRack !== undefined ? Boolean(options.hasOilSupplyRack) : true;
  const tipAmount = clamp(options.tipAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, potRadius, hasOilSupplyRack, tipAmount, nightMode, scale: scaleVal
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
    castle_iron:      { iron: '#3A414A', brass: '#D4A24C', wood: '#7C5130', stone: '#6E7580', oil: '#2A190C', ember: '#FF6B1A', ceramic: '#A85D3B', leather: '#5A3A22' },
    bronze_siege:     { iron: '#564334', brass: '#E2B456', wood: '#8B5A32', stone: '#7A766E', oil: '#341D0B', ember: '#FF8C24', ceramic: '#B86E42', leather: '#4D301C' },
    obsidian_dungeon: { iron: '#282E38', brass: '#9AA4B2', wood: '#4F3A2B', stone: '#525964', oil: '#1F140E', ember: '#FF4518', ceramic: '#6A5B52', leather: '#3A281E' }
  };
  const pal = PALETTES[colorway] || PALETTES.castle_iron;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rPotBelly = potRadius * S;
  const rPotRim = rPotBelly * 0.90;
  const rPotBase = rPotBelly * 0.62;
  const potH = rPotBelly * 1.42;
  const potBotLocalY = -potH * 0.46;
  const potTopLocalY = potH * 0.54;
  const plinthW = rPotBelly * 2 + 0.36 * S;
  const plinthD = rPotBelly * 2 + 0.24 * S;
  const plinthH = 0.14 * S;
  const brazierBaseY = plinthH - 0.014 * S;
  const brazierH = 0.14 * S;
  const brazierTopY = brazierBaseY + brazierH;
  const rBrazier = rPotBelly * 0.94;
  const emberTopY = brazierTopY + 0.028 * S;
  const trunnionY = emberTopY - potBotLocalY + 0.12 * S;
  const standHalfSpan = rPotBelly + 0.095 * S;
  const standPostW = 0.092 * S;
  const standPostD = 0.112 * S;
  const standPostH = trunnionY - plinthH + 0.045 * S;
  const rTrunnion = 0.026 * S;
  const oilLocalY = potTopLocalY - 0.055 * S;
  const spoutTipZ = rPotRim + 0.125 * S;
  const spoutTipY = potTopLocalY - 0.022 * S;

  const L = strictLayout({
    S, rPotBelly, rPotRim, rPotBase, potH, potBotLocalY, potTopLocalY,
    plinthW, plinthD, plinthH, brazierBaseY, brazierH, brazierTopY, rBrazier,
    emberTopY, trunnionY, standHalfSpan, standPostW, standPostD, standPostH,
    rTrunnion, oilLocalY, spoutTipZ, spoutTipY, hasOilSupplyRack
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.4);

  const matStone = makeMat('mat_hearth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_cauldron_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_trim_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_grip_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matCeramic = makeMat('mat_jug_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.44, metalness: 0.04
  });
  const matCork = makeMat('mat_jug_cork', 'wood_natural', {
    color: '#B88D5B', roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cork'
  });
  const matOil = makeMat('mat_boiling_oil', 'secondary_trim', {
    color: pal.oil, roughness: 0.11, metalness: 0.12,
    emissive: emberHex, emissiveIntensity: nightMode ? 0.52 : 0.14,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.14,
    nightEmissive: emberHex, nightEmissiveIntensity: 0.52,
    nightUseAccent: true
  });
  const matEmber = makeMat('mat_hearth_ember', 'emissive_core', {
    color: emberHex, roughness: 0.30, metalness: 0.04,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.55,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.55,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.castle_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_hearth_stone) matByName.mat_hearth_stone.color.set(p.stone);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_cauldron_iron) matByName.mat_cauldron_iron.color.set(p.iron);
    if (matByName.mat_trim_brass) matByName.mat_trim_brass.color.set(p.brass);
    if (matByName.mat_grip_leather) matByName.mat_grip_leather.color.set(p.leather);
    if (matByName.mat_jug_ceramic) matByName.mat_jug_ceramic.color.set(p.ceramic);
    if (matByName.mat_boiling_oil) {
      matByName.mat_boiling_oil.color.set(p.oil);
      setDayEmissive(matByName.mat_boiling_oil, eHex, 0.14);
      setNightEmissive(matByName.mat_boiling_oil, eHex, 0.52);
    }
    if (matByName.mat_hearth_ember) {
      matByName.mat_hearth_ember.color.set(eHex);
      setDayEmissive(matByName.mat_hearth_ember, eHex, 0.55);
      setNightEmissive(matByName.mat_hearth_ember, eHex, 1.55);
    }
  });

  // 1. Stone Hearth Plinth & Corner Masonry Caps
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, smooth, 0.95));
  const plinthMesh = markNamedPart(makeMesh('hearth_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.04 * S, 0.024 * S, L.plinthD - 0.04 * S, 0.008 * S, 1, 2.8));
  const plinthTrim = makeMesh('hearth_plinth_cap', plinthTrimGeo, matIron);
  plinthTrim.position.set(0, L.plinthH + 0.006 * S, 0);
  animGroup.add(plinthTrim);
  plinthTrimGeo.dispose();

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.plinthH - 0.012 * S, 0.068 * S, 0.010 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cb = makeMesh(`plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBracketGeo, matIron);
      cb.position.set(sx * (L.plinthW * 0.48 - 0.016 * S), L.plinthH * 0.5, sz * (L.plinthD * 0.48 - 0.016 * S));
      animGroup.add(cb);
    }
  }
  cornerBracketGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_hearth_warning_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF7A24';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.78);
    ctx2d.quadraticCurveTo(w * 0.14, h * 0.46, w * 0.22, h * 0.22);
    ctx2d.quadraticCurveTo(w * 0.30, h * 0.46, w * 0.22, h * 0.78);
    ctx2d.fill();
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HOT OIL', w * 0.62, h * 0.52, w * 0.54);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('hearth_front_plaque', plinthMesh, matPlaqueDecal, [0.24 * S, 0.088 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 2. Iron Brazier Firepan, Glowing Embers & Charred Logs
  const brazierGeo = makeLatheProfile([
    [0, 0],
    [L.rBrazier * 0.72, 0],
    [L.rBrazier * 0.92, L.brazierH * 0.35],
    [L.rBrazier * 1.0, L.brazierH * 0.82],
    [L.rBrazier * 1.06, L.brazierH * 0.92],
    [L.rBrazier * 1.04, L.brazierH],
    [L.rBrazier * 0.88, L.brazierH],
    [L.rBrazier * 0.82, L.brazierH * 0.38],
    [L.rBrazier * 0.62, L.brazierH * 0.22],
    [0, L.brazierH * 0.22]
  ], lodSeg(18, 12));
  const brazierMesh = markNamedPart(makeMesh('brazier_firepan', brazierGeo, matIron));
  brazierMesh.position.set(0, L.brazierBaseY, 0);
  animGroup.add(brazierMesh);
  brazierGeo.dispose();

  const emberBedGeo = makeSmoothBlob(L.rBrazier * 0.76, {
    wSeg: lodSeg(14, 10), hSeg: lodSeg(8, 6), amp: 0.12, freq: 3.4, scaleX: 1.0, scaleY: 0.28, scaleZ: 1.0, seed: 19
  });
  const emberBed = markNamedPart(makeMesh('hearth_ember_bed', emberBedGeo, matEmber, false));
  emberBed.position.set(0, L.brazierBaseY + L.brazierH * 0.72, 0);
  animGroup.add(emberBed);
  emberBedGeo.dispose();

  const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.044 * S, 0)));
  for (const [ci, ang, radFrac] of [[1, 0.3, 0.45], [2, 1.7, 0.52], [3, 3.0, 0.40], [4, 4.4, 0.48], [5, 5.5, 0.32]]) {
    const coal = makeMesh(`hearth_coal_${ci}`, coalGeo, ci % 2 === 0 ? matIron : matEmber, false);
    coal.position.set(Math.cos(ang) * L.rBrazier * radFrac, L.brazierBaseY + L.brazierH * 0.88, Math.sin(ang) * L.rBrazier * radFrac);
    coal.rotation.set(rand() * 1.2, rand() * 2.4, rand() * 0.9);
    coal.scale.set(1.15, 0.68, 0.95);
    animGroup.add(coal);
  }
  coalGeo.dispose();

  for (const [li, ang] of [[1, 0.4], [2, 2.5], [3, 4.6]]) {
    const rLog = 0.028 * S;
    const logLen = L.rBrazier * 0.78;
    const dx = Math.cos(ang) * logLen;
    const dz = Math.sin(ang) * logLen;
    const logGeo = makeTaperedTube(
      [[-dx * 0.45, 0, -dz * 0.45], [0, 0.024 * S, 0], [dx * 0.52, 0.045 * S, dz * 0.52]],
      [rLog, rLog * 0.92, rLog * 0.76],
      { tubularSeg: 6, radialSeg: 7 }
    );
    const logMesh = makeMesh(`hearth_log_${li}`, logGeo, matWood);
    logMesh.position.set(0, L.brazierBaseY + L.brazierH * 0.74, 0);
    logMesh.rotation.y = (rand() - 0.5) * 0.14;
    animGroup.add(logMesh);
    logGeo.dispose();
  }

  // 3. Twin Heavy Timber A-Frame Trunnion Standards & Iron Bearings
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standPostW, L.standPostH, L.standPostD, 0.014 * S, 1, 2.6, 0.86));
  const collarBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standPostW + 0.028 * S, 0.055 * S, L.standPostD + 0.028 * S, 0.009 * S, 1, 3.0));
  const bearingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.058 * S, -0.048 * S], [0.058 * S, -0.048 * S], [0.052 * S, 0.058 * S], [0.028 * S, 0.058 * S], [0.024 * S, 0.012 * S], [-0.024 * S, 0.012 * S], [-0.028 * S, 0.058 * S], [-0.052 * S, 0.058 * S]],
    L.standPostW * 0.76, 0.007 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const rRivet = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.standHalfSpan;

    const post = markNamedPart(makeMesh(`stand_post_${tag}`, postGeo, matWood));
    post.position.set(px, L.plinthH - 0.014 * S + L.standPostH * 0.5, 0);
    animGroup.add(post);

    const baseCollar = makeMesh(`stand_shoe_${tag}`, collarBaseGeo, matIron);
    baseCollar.position.set(px, L.plinthH + 0.022 * S, 0);
    animGroup.add(baseCollar);

    const bearing = markNamedPart(makeMesh(`trunnion_bearing_${tag}`, bearingGeo, matIron));
    bearing.position.set(px, L.trunnionY - 0.012 * S, 0);
    animGroup.add(bearing);

    // Front & rear diagonal A-frame timber struts
    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `stand_brace_${tag}_${sz > 0 ? 'f' : 'b'}`,
        [px, L.plinthH + 0.01 * S, sz * (L.plinthD * 0.38)],
        [px, L.trunnionY - 0.14 * S, sz * (L.standPostD * 0.34)],
        [0.032 * S, 0.026 * S],
        matWood,
        { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
      );
      const rvt = makeMesh(`stand_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rvt.position.set(px + sx * (L.standPostW * 0.5 + 0.006 * S), L.plinthH + 0.026 * S, sz * 0.036 * S);
      animGroup.add(rvt);
    }

    // Outer brass trunnion end-cap
    const cap = makeMesh(`trunnion_cap_${tag}`, new THREE.CylinderGeometry(L.rTrunnion * 1.45, L.rTrunnion * 1.45, 0.024 * S, 10), matBrass);
    cap.rotation.z = Math.PI * 0.5;
    cap.position.set(px + sx * (L.standPostW * 0.44), L.trunnionY, 0);
    animGroup.add(cap);
  }
  postGeo.dispose(); collarBaseGeo.dispose(); bearingGeo.dispose();

  // Rear structural tie-beam (low clearance so rear tipping lever swings freely above it)
  const rearBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standHalfSpan * 2 + 0.02 * S, 0.068 * S, 0.064 * S, 0.010 * S, 1, 2.8));
  const rearBeam = markNamedPart(makeMesh('stand_rear_beam', rearBeamGeo, matWood));
  rearBeam.position.set(0, L.plinthH + 0.048 * S, -L.plinthD * 0.36);
  animGroup.add(rearBeam);
  rearBeamGeo.dispose();

  const rearBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.078 * S, 0.076 * S, 0.008 * S, 1, 3.0));
  for (const [bi, bx] of [[1, -L.standHalfSpan * 0.45], [2, L.standHalfSpan * 0.45]]) {
    const band = makeMesh(`rear_beam_band_${bi}`, rearBandGeo, matIron);
    band.position.set(bx, L.plinthH + 0.048 * S, -L.plinthD * 0.36);
    animGroup.add(band);
  }
  rearBandGeo.dispose();

  // 4. Articulated Tipping Cauldron Pivot (`lever_pivot` -> `lever_tip_offset`)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.trunnionY, 0], {
    role: 'cauldron_tip_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 62] },
    defaultOpenRatio: tipAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_tip_offset', { rot: [tipAmount * 1.02, 0, 0] });

  // Hollow watertight cast-iron cauldron shell
  const potWall = 0.036 * S;
  const cauldronGeo = makeLatheProfile([
    [0, L.potBotLocalY],
    [L.rPotBase * 0.82, L.potBotLocalY + 0.008 * S],
    [L.rPotBelly * 0.94, L.potBotLocalY + L.potH * 0.24],
    [L.rPotBelly, L.potBotLocalY + L.potH * 0.48],
    [L.rPotBelly * 0.94, L.potBotLocalY + L.potH * 0.78],
    [L.rPotRim * 1.06, L.potTopLocalY - 0.022 * S],
    [L.rPotRim * 1.08, L.potTopLocalY],
    [L.rPotRim - potWall, L.potTopLocalY],
    [L.rPotRim - potWall * 1.15, L.potTopLocalY - 0.035 * S],
    [L.rPotBelly - potWall * 1.3, L.potBotLocalY + L.potH * 0.48],
    [L.rPotBase * 0.72, L.potBotLocalY + potWall * 1.5],
    [0, L.potBotLocalY + potWall * 1.4]
  ], lodSeg(22, 14));
  const cauldronMesh = markNamedPart(makeMesh('cauldron_body', cauldronGeo, matIron));
  leverOffset.add(cauldronMesh);
  cauldronGeo.dispose();

  // Equatorial forged iron gimbal ring & brass rivets
  const bandPts = [];
  const bandSegs = 20;
  for (let i = 0; i < bandSegs; i++) {
    const a = (i / bandSegs) * Math.PI * 2;
    bandPts.push([Math.cos(a) * (L.rPotBelly + 0.006 * S), 0, Math.sin(a) * (L.rPotBelly + 0.006 * S)]);
  }
  const gimbalBandGeo = makeTaperedTube(bandPts, 0.022 * S, {
    closed: true, profile: 'strap', aspect: 1.9, normalHint: [0, 1, 0], tubularSeg: lodSeg(24, 14), radialSeg: 8
  });
  const gimbalBand = markNamedPart(makeMesh('cauldron_gimbal_band', gimbalBandGeo, matBrass));
  leverOffset.add(gimbalBand);
  gimbalBandGeo.dispose();

  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rvt = makeMesh(`cauldron_rivet_${i + 1}`, rivetGeo, matBrass);
    rvt.position.set(Math.cos(a) * (L.rPotBelly + 0.018 * S), 0, Math.sin(a) * (L.rPotBelly + 0.018 * S));
    leverOffset.add(rvt);
  }

  // Twin trunnion axle pins bridging cauldron gimbal into A-frame bearings
  makeStrutBetween(
    'cauldron_trunnion_axle_l',
    [L.rPotBelly - 0.025 * S, 0, 0],
    [L.standHalfSpan + 0.022 * S, 0, 0],
    L.rTrunnion,
    matIron,
    { embed: 0.012 * S, radialSeg: 10, parent: leverOffset }
  );
  makeStrutBetween(
    'cauldron_trunnion_axle_r',
    [-(L.rPotBelly - 0.025 * S), 0, 0],
    [-(L.standHalfSpan + 0.022 * S), 0, 0],
    L.rTrunnion,
    matIron,
    { embed: 0.012 * S, radialSeg: 10, parent: leverOffset }
  );

  // Front pouring spout chute (+Z)
  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.072 * S, 0.042 * S], [-0.048 * S, -0.028 * S], [0.048 * S, -0.028 * S], [0.072 * S, 0.042 * S], [0.046 * S, 0.042 * S], [0.030 * S, -0.004 * S], [-0.030 * S, -0.004 * S], [-0.046 * S, 0.042 * S]],
    0.16 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const spoutMesh = markNamedPart(makeMesh('cauldron_pour_spout', spoutGeo, matIron));
  spoutMesh.position.set(0, L.potTopLocalY - 0.032 * S, L.rPotRim + 0.048 * S);
  spoutMesh.rotation.x = 0.22;
  leverOffset.add(spoutMesh);
  spoutGeo.dispose();

  // Rear curved tipping lever arm, leather grip & counterweight (-Z)
  const leverArmGeo = makeTaperedTube(
    [
      [0, 0, -(L.rPotBelly - 0.02 * S)],
      [0, 0.04 * S, -(L.rPotBelly + 0.14 * S)],
      [0, 0.14 * S, -(L.rPotBelly + 0.28 * S)],
      [0, 0.22 * S, -(L.rPotBelly + 0.36 * S)]
    ],
    [0.024 * S, 0.020 * S, 0.018 * S, 0.017 * S],
    { tubularSeg: 10, radialSeg: 8 }
  );
  const leverArm = markNamedPart(makeMesh('tip_lever_arm', leverArmGeo, matIron));
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.042 * S, 0.042 * S, 0.014 * S, 2, 2.5));
  const leverGrip = markNamedPart(makeMesh('tip_lever_grip', gripGeo, matLeather));
  leverGrip.position.set(0, 0.22 * S, -(L.rPotBelly + 0.36 * S));
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  for (const sx of [-1, 1]) {
    const capMesh = makeMesh(`tip_grip_cap_${sx > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.025 * S, 8, 6), matBrass);
    capMesh.position.set(sx * 0.12 * S, 0.22 * S, -(L.rPotBelly + 0.36 * S));
    leverOffset.add(capMesh);
  }

  const counterGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 1)));
  const counterweight = makeMesh('tip_counterweight', counterGeo, matIron);
  counterweight.position.set(0, -0.05 * S, -(L.rPotBelly + 0.055 * S));
  leverOffset.add(counterweight);
  counterGeo.dispose();

  // Boiling oil liquid surface + glossy bubbles inside cauldron
  const rOil = L.rPotRim - potWall * 1.12;
  const oilGeo = makeLatheProfile([
    [0, -0.012 * S],
    [rOil, -0.012 * S],
    [rOil, 0.008 * S],
    [rOil * 0.65, 0.014 * S],
    [0, 0.010 * S]
  ], lodSeg(18, 12));
  const oilSurface = markNamedPart(makeMesh('boiling_oil_surface', oilGeo, matOil));
  oilSurface.position.set(0, L.oilLocalY, 0);
  leverOffset.add(oilSurface);
  oilGeo.dispose();

  for (const [bi, bx, bz, rBub] of [
    [1, -0.09, 0.06, 0.036],
    [2, 0.10, -0.05, 0.028],
    [3, 0.02, 0.11, 0.024],
    [4, -0.08, -0.10, 0.030],
    [5, 0.08, 0.07, 0.020]
  ]) {
    const bubGeo = new THREE.SphereGeometry(rBub * S, 10, 8);
    const bub = makeMesh(`oil_bubble_${bi}`, bubGeo, matOil, false);
    bub.position.set(bx * (potRadius / 0.34) * S, L.oilLocalY + 0.008 * S, bz * (potRadius / 0.34) * S);
    bub.scale.set(1.0, 0.72, 1.0);
    leverOffset.add(bub);
    bubGeo.dispose();
  }

  if (tipAmount >= 0.35) {
    const dripGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.5, scaleX: 1.1, scaleY: 0.75, scaleZ: 1.45, seed: 31 });
    const drip = makeMesh('oil_spout_bead', dripGeo, matOil, false);
    drip.position.set(0, L.spoutTipY - 0.008 * S, L.spoutTipZ - 0.022 * S);
    leverOffset.add(drip);
    dripGeo.dispose();
  }

  // 5. Optional Side Oil Supply Rack, Spare Amphora Jug & Skimming Ladle (`hasOilSupplyRack`)
  if (L.hasOilSupplyRack) {
    const shelfW = 0.24 * S;
    const shelfD = 0.28 * S;
    const shelfX = L.standHalfSpan + L.standPostW * 0.5 + shelfW * 0.48;
    const shelfY = L.plinthH + 0.16 * S;

    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(shelfW, 0.036 * S, shelfD, 0.008 * S, 1, 2.8));
    const shelfMesh = markNamedPart(makeMesh('supply_rack_shelf', shelfGeo, matWood));
    shelfMesh.position.set(shelfX, shelfY, 0);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `supply_rack_strut_${sz > 0 ? 'f' : 'b'}`,
        [L.standHalfSpan + 0.01 * S, L.plinthH + 0.01 * S, sz * 0.08 * S],
        [shelfX + shelfW * 0.32, shelfY - 0.008 * S, sz * 0.08 * S],
        0.016 * S,
        matIron,
        { embed: 0.014 * S, radialSeg: 7, parent: animGroup }
      );
    }

    // Glazed ceramic spare oil amphora jug seated on shelf
    const rJug = 0.084 * S;
    const jugH = 0.24 * S;
    const jugGeo = makeLatheProfile([
      [0, 0],
      [rJug * 0.68, 0],
      [rJug * 0.96, jugH * 0.28],
      [rJug, jugH * 0.52],
      [rJug * 0.42, jugH * 0.78],
      [rJug * 0.46, jugH * 0.92],
      [rJug * 0.56, jugH],
      [0, jugH]
    ], lodSeg(14, 10));
    const jugMesh = markNamedPart(makeMesh('spare_oil_jug', jugGeo, matCeramic));
    jugMesh.position.set(shelfX + 0.008 * S, shelfY + 0.014 * S, 0.012 * S);
    jugMesh.rotation.y = 0.25;
    animGroup.add(jugMesh);
    jugGeo.dispose();

    const corkGeo = makeLatheProfile([
      [0, 0], [rJug * 0.30, 0], [rJug * 0.38, 0.042 * S], [0, 0.044 * S]
    ], 10);
    const corkMesh = makeMesh('spare_oil_jug_cork', corkGeo, matCork);
    corkMesh.position.set(shelfX + 0.008 * S, shelfY + 0.014 * S + jugH - 0.008 * S, 0.012 * S);
    animGroup.add(corkMesh);
    corkGeo.dispose();

    const jugHandleGeo = makeTaperedTube(
      [
        [rJug * 0.36, jugH * 0.84, 0],
        [rJug * 1.18, jugH * 0.76, 0],
        [rJug * 1.16, jugH * 0.46, 0],
        [rJug * 0.88, jugH * 0.38, 0]
      ],
      0.012 * S,
      { tubularSeg: 8, radialSeg: 6 }
    );
    const jugHandle = makeMesh('spare_oil_jug_handle', jugHandleGeo, matCeramic);
    jugHandle.position.set(shelfX + 0.008 * S, shelfY + 0.014 * S, 0.012 * S);
    jugHandle.rotation.y = 0.25;
    animGroup.add(jugHandle);
    jugHandleGeo.dispose();

    // Long-handled iron skimming ladle hooked onto opposite (-X) upright
    const hookX = -(L.standHalfSpan + L.standPostW * 0.5);
    const hookY = L.trunnionY - 0.14 * S;
    makeStrutBetween(
      'ladle_hook_peg',
      [hookX + 0.02 * S, hookY, 0.015 * S],
      [hookX - 0.045 * S, hookY + 0.012 * S, 0.015 * S],
      0.010 * S,
      matBrass,
      { embed: 0.012 * S, radialSeg: 7, parent: animGroup }
    );
    makeStrutBetween(
      'iron_ladle_shaft',
      [hookX - 0.032 * S, hookY + 0.008 * S, 0.015 * S],
      [hookX - 0.042 * S, L.plinthH + 0.075 * S, 0.015 * S],
      0.011 * S,
      matIron,
      { embed: 0.010 * S, radialSeg: 7, parent: animGroup }
    );
    const ladleBowlGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0.012 * S], [0.056 * S, 0.042 * S],
      [0.046 * S, 0.042 * S], [0.032 * S, 0.016 * S], [0, 0.012 * S]
    ], 12);
    const ladleBowl = markNamedPart(makeMesh('iron_ladle_bowl', ladleBowlGeo, matIron));
    ladleBowl.position.set(hookX - 0.042 * S, L.plinthH + 0.052 * S, 0.015 * S);
    ladleBowl.rotation.z = -0.35;
    animGroup.add(ladleBowl);
    ladleBowlGeo.dispose();
  }
  rivetGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', leverOffset, [0, L.oilLocalY + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', leverOffset, [0, L.spoutTipY, L.spoutTipZ], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_trail', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.emberTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_oil_pot_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_oil_cauldron',
    type: 'sphere',
    parentNode: leverPivot,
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