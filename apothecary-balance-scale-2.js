// Asset: apothecary_balance_scale | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'apothecary_balance_scale',
  name: 'Apothecary Balance Scale',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'interactive_mechanism', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['apothecary', 'alchemy', 'scale', 'balance', 'crafting', 'laboratory', 'brass', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left suspended brass weighing pan for herbs, vials, or reagents',
    slot_2: 'Right suspended brass weighing pan for counterweights or minerals',
    interior_socket: 'Inside the front sliding mahogany calibration-weights drawer',
    top_stack: 'Above the central fulcrum finial for floating arcane status effects'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gilded_apothecary',
      options: ['gilded_apothecary', 'verdigris_alchemist', 'obsidian_arcane']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    beamSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.42,
      max: 0.68,
      step: 0.02
    },
    hasAlchemyLoad: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAmount: {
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
      label: 'Gilded Apothecary Scale',
      values: { colorway: 'gilded_apothecary', accentColor: '', beamSpan: 0.54, hasAlchemyLoad: true, tiltAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Assay Scale',
      values: { colorway: 'verdigris_alchemist', accentColor: '', beamSpan: 0.42, hasAlchemyLoad: false, tiltAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Master Alchemist Scale',
      values: { colorway: 'gilded_apothecary', accentColor: '', beamSpan: 0.68, hasAlchemyLoad: true, tiltAmount: -0.5, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Arcane Night Assay',
      values: { colorway: 'obsidian_arcane', accentColor: '#00E5FF', beamSpan: 0.58, hasAlchemyLoad: true, tiltAmount: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Unloaded Verdigris Scale',
      values: { colorway: 'verdigris_alchemist', accentColor: '#FF9E2C', beamSpan: 0.64, hasAlchemyLoad: false, tiltAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'apothecary_mortar_pestle',
    'alchemist_potion_rack',
    'brass_distillation_alembic',
    'herbalist_drawer_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gilded_apothecary', 'verdigris_alchemist', 'obsidian_arcane'], 'gilded_apothecary');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const beamSpan = clamp(options.beamSpan, 0.42, 0.68, 0.54);
  const hasAlchemyLoad = options.hasAlchemyLoad !== undefined ? Boolean(options.hasAlchemyLoad) : true;
  const tiltAmount = clamp(options.tiltAmount, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, beamSpan, hasAlchemyLoad, tiltAmount, nightMode, scale: scaleVal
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
    gilded_apothecary:   { wood: '#6E3F24', woodTrim: '#4C2B18', brass: '#D4A24C', iron: '#3A414A', velvet: '#8C2332', elixir: '#3FB950', dialBg: '#F4EBD6' },
    verdigris_alchemist: { wood: '#584434', woodTrim: '#3B2D23', brass: '#7FA38E', iron: '#354046', velvet: '#2E5B4E', elixir: '#FF9E2C', dialBg: '#E7EFE8' },
    obsidian_arcane:     { wood: '#2F333D', woodTrim: '#1F222A', brass: '#C8A55C', iron: '#4B5566', velvet: '#4E2A68', elixir: '#00E5FF', dialBg: '#DDE6F2' }
  };
  const pal = PALETTES[colorway] || PALETTES.gilded_apothecary;
  const elixirHex = resolveHex(accentColor, pal.elixir);

  const S = scaleVal;
  const footH = 0.026 * S;
  const plinthLowerW = 0.44 * S;
  const plinthLowerH = 0.030 * S;
  const plinthLowerD = 0.26 * S;
  const plinthLowerY = footH + plinthLowerH * 0.5;

  const plinthUpperW = 0.38 * S;
  const plinthUpperH = 0.088 * S;
  const plinthUpperD = 0.22 * S;
  const plinthUpperY = footH + plinthLowerH + plinthUpperH * 0.5 - 0.006 * S;
  const plinthTopY = plinthUpperY + plinthUpperH * 0.5;

  const drawerW = plinthUpperW - 0.056 * S;
  const drawerH = plinthUpperH - 0.044 * S;
  const drawerD = plinthUpperD * 0.56;
  const drawerZ = plinthUpperD * 0.5 - drawerD * 0.5 - 0.006 * S;
  const drawerMaxSlide = drawerD * 0.72;

  const pillarBaseY = plinthTopY - 0.010 * S;
  const pillarH = 0.39 * S;
  const fulcrumY = pillarBaseY + pillarH;
  const beamHalfSpan = beamSpan * 0.5 * S;
  const tiltRad = tiltAmount * (14 * Math.PI / 180);

  const panDropH = 0.21 * S;
  const panDepth = 0.024 * S;
  const rPan = 0.088 * S;
  const dialY = fulcrumY - 0.108 * S;
  const dialZ = 0.036 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, footH,
    plinthLowerW, plinthLowerH, plinthLowerD, plinthLowerY,
    plinthUpperW, plinthUpperH, plinthUpperD, plinthUpperY, plinthTopY,
    drawerW, drawerH, drawerD, drawerZ, drawerMaxSlide,
    pillarBaseY, pillarH, fulcrumY, beamHalfSpan, tiltRad,
    panDropH, panDepth, rPan, dialY, dialZ, smoothness,
    hasAlchemyLoad
  });

  const matWood = makeMat('mat_scale_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matWoodTrim = makeMat('mat_scale_wood_trim', 'wood_natural', {
    color: pal.woodTrim, roughness: 0.76, metalness: 0.02
  });
  const matBrass = makeMat('mat_scale_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_scale_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matVelvet = makeMat('mat_scale_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.01,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matCork = makeMat('mat_scale_cork', 'wood_natural', {
    color: '#A9825A', roughness: 0.86, metalness: 0.01,
    microTexture: true, microKind: 'cork'
  });
  const matGlass = makeMat('mat_scale_glass', 'glass_clear', {
    color: '#CBEAF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matElixir = makeMat('mat_scale_elixir', 'emissive_core', {
    color: elixirHex, roughness: 0.14, metalness: 0.10,
    emissive: elixirHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: elixirHex, dayEmissiveIntensity: 0.22,
    nightEmissive: elixirHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_scale_dial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.dialBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4F26';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    const cx = w * 0.5;
    const cy = h * 1.15;
    const rArc = h * 0.86;
    ctx2d.strokeStyle = '#3A2A16';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rArc, -Math.PI * 0.78, -Math.PI * 0.22);
    ctx2d.stroke();
    for (let i = -5; i <= 5; i++) {
      const ang = -Math.PI * 0.5 + i * 0.14;
      const major = i === 0 || Math.abs(i) === 5;
      const r0 = rArc - (major ? 18 : 10);
      const r1 = rArc + 4;
      ctx2d.strokeStyle = i === 0 ? '#B83227' : '#2C2218';
      ctx2d.lineWidth = major ? 3.5 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
      ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2C2218';
    ctx2d.font = 'bold 20px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('0', cx, 32, 30);
    ctx2d.font = 'bold 16px serif';
    ctx2d.fillText('-5', 38, 46, 32);
    ctx2d.fillText('+5', w - 38, 46, 32);
    ctx2d.font = 'bold 13px serif';
    ctx2d.fillText('DRAMS', cx, h - 14, w - 32);
  }, {
    width: 256, height: 128, roughness: 0.32, metalness: 0.12,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: elixirHex, nightEmissiveIntensity: 0.35,
    nightUseAccent: true
  });

  const matMakerDecal = makeCanvasDecal('mat_scale_maker_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2816';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 22px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('APOTHECARY', w * 0.5, 42, w - 28);
    ctx2d.font = '15px serif';
    ctx2d.fillText('EST. IV · ASSAY', w * 0.5, 68, w - 28);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.35 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gilded_apothecary;
    const eHex = rHex(applied.accentColor, p.elixir);
    if (matByName.mat_scale_wood) matByName.mat_scale_wood.color.set(p.wood);
    if (matByName.mat_scale_wood_trim) matByName.mat_scale_wood_trim.color.set(p.woodTrim);
    if (matByName.mat_scale_brass) matByName.mat_scale_brass.color.set(p.brass);
    if (matByName.mat_scale_iron) matByName.mat_scale_iron.color.set(p.iron);
    if (matByName.mat_scale_velvet) matByName.mat_scale_velvet.color.set(p.velvet);
    if (matByName.mat_scale_elixir) {
      matByName.mat_scale_elixir.color.set(eHex);
      setDayEmissive(matByName.mat_scale_elixir, eHex, 0.22);
      setNightEmissive(matByName.mat_scale_elixir, eHex, 1.35);
    }
    if (matByName.mat_scale_dial_decal) {
      setDayEmissive(matByName.mat_scale_dial_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_scale_dial_decal, eHex, 0.35);
    }
  });

  // 1. Stepped Plinth Base & Recessed Drawer Housing
  const plinthLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthLowerW, L.plinthLowerH, L.plinthLowerD, 0.009 * S, 2, L.smoothness
  ));
  const plinthLower = markNamedPart(makeMesh('scale_plinth_lower', plinthLowerGeo, matWoodTrim));
  plinthLower.position.set(0, L.plinthLowerY, 0);
  animGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = makeRecessedPanel(
    L.plinthUpperW, L.plinthUpperH, L.plinthUpperD,
    0.022 * S, L.plinthUpperD * 0.62, 0.009 * S, { upAxis: '+z' }
  );
  const plinthUpper = markNamedPart(makeMesh('scale_plinth_upper', plinthUpperGeo, matWood));
  plinthUpper.position.set(0, L.plinthUpperY, 0);
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  // Rear maker's plaque on back of plinth
  mountSurfaceDecal('scale_back_plaque', plinthUpper, matMakerDecal, [0.18 * S, 0.052 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4 turned brass leveling feet + corner L-brackets + rivets
  const footGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.023 * S, 0.006 * S], [0.014 * S, 0.015 * S],
    [0.019 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 14);
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.plinthUpperH - 0.012 * S, 0.026 * S, 0.005 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.plinthLowerW * 0.5 - 0.036 * S);
      const fz = sz * (L.plinthLowerD * 0.5 - 0.036 * S);
      const foot = makeMesh(`scale_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);

      const bracket = makeMesh(`scale_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBracketGeo, matBrass);
      bracket.position.set(sx * (L.plinthUpperW * 0.5 - 0.007 * S), L.plinthUpperY, sz * (L.plinthUpperD * 0.5 - 0.007 * S));
      animGroup.add(bracket);

      const rivet = makeMesh(`scale_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
      rivet.position.set(sx * (L.plinthUpperW * 0.5 - 0.006 * S), L.plinthUpperY + L.plinthUpperH * 0.28, sz * (L.plinthUpperD * 0.5 + 0.007 * S));
      animGroup.add(rivet);
    }

    // Top-deck recessed brass pan-rest pads for rich top-down detail
    const restPadGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.046 * S, 0.007 * S], [0.038 * S, 0.009 * S],
      [0.034 * S, 0.004 * S], [0, 0.004 * S]
    ], 16);
    const restPad = makeMesh(`scale_deck_pad_${sx > 0 ? 'l' : 'r'}`, restPadGeo, matBrass);
    restPad.position.set(sx * (L.plinthUpperW * 0.34), L.plinthTopY - 0.002 * S, 0);
    animGroup.add(restPad);
    restPadGeo.dispose();
  }
  footGeo.dispose();
  cornerBracketGeo.dispose();
  rivetGeo.dispose();

  // 2. Sliding Calibration-Weights Drawer (prismatic_slide)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_weights_pivot', animGroup, [0, L.plinthUpperY, L.drawerZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerMaxSlide] },
    defaultOpenRatio: 0
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_open_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.012 * S, L.drawerH * 0.70, 0.004 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('scale_drawer_tray', drawerBoxGeo, matWoodTrim));
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, L.drawerH + 0.008 * S, 0.016 * S, 0.004 * S, 1, 2.8));
  const drawerFace = makeMesh('scale_drawer_front', drawerFaceGeo, matWood);
  drawerFace.position.set(0, 0, L.drawerD * 0.5 + 0.004 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.012 * S, 0.005 * S], [0.006 * S, 0.010 * S],
    [0.013 * S, 0.016 * S], [0.011 * S, 0.022 * S], [0, 0.024 * S]
  ], 12);
  const drawerKnob = makeMesh('scale_drawer_knob', knobGeo, matBrass);
  drawerKnob.rotation.x = Math.PI * 0.5;
  drawerKnob.position.set(0, 0, L.drawerD * 0.5 + 0.010 * S);
  drawerOffset.add(drawerKnob);
  knobGeo.dispose();

  const linerGeo = makeRoundedBox(L.drawerW - 0.028 * S, 0.006 * S, L.drawerD - 0.028 * S, 0.002 * S, 1, 2.4);
  const drawerLiner = makeMesh('scale_drawer_velvet', linerGeo, matVelvet);
  drawerLiner.position.set(0, -L.drawerH * 0.18, 0);
  drawerOffset.add(drawerLiner);
  linerGeo.dispose();

  // Spare calibration weights nested inside drawer
  for (const [wi, wx, rW, hW] of [[1, -0.065, 0.014, 0.022], [2, 0.0, 0.011, 0.019], [3, 0.055, 0.009, 0.016]]) {
    const spareGeo = makeLatheProfile([
      [0, 0], [rW * S, 0], [rW * S, hW * 0.65 * S], [rW * 0.45 * S, hW * 0.78 * S],
      [rW * 0.62 * S, hW * 0.92 * S], [0, hW * S]
    ], 12);
    const spare = makeMesh(`scale_drawer_weight_${wi}`, spareGeo, matBrass);
    spare.position.set(wx * S, -L.drawerH * 0.16, 0);
    drawerOffset.add(spare);
    spareGeo.dispose();
  }

  // 3. Turned Central Brass Column & Fulcrum Yoke
  const pillarGeo = makeLatheProfile([
    [0, 0],
    [0.068 * S, 0],
    [0.066 * S, 0.016 * S],
    [0.052 * S, 0.028 * S],
    [0.036 * S, 0.050 * S],
    [0.026 * S, 0.085 * S],
    [0.034 * S, 0.135 * S],
    [0.022 * S, 0.185 * S],
    [0.019 * S, 0.285 * S],
    [0.027 * S, 0.320 * S],
    [0.018 * S, 0.355 * S],
    [0.024 * S, L.pillarH],
    [0, L.pillarH]
  ], 20);
  const pillarMesh = markNamedPart(makeMesh('scale_center_pillar', pillarGeo, matBrass));
  pillarMesh.position.set(0, L.pillarBaseY, 0);
  animGroup.add(pillarMesh);
  pillarGeo.dispose();

  // Rear calibration thumbwheel on central pillar (back_34 detail)
  const backKnobGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.009 * S, 0.016 * S], [0.018 * S, 0.020 * S],
    [0.018 * S, 0.028 * S], [0, 0.030 * S]
  ], 14);
  const backKnob = makeMesh('scale_pillar_back_knob', backKnobGeo, matIron);
  backKnob.rotation.x = -Math.PI * 0.5;
  backKnob.position.set(0, L.pillarBaseY + 0.135 * S, -0.028 * S);
  animGroup.add(backKnob);
  backKnobGeo.dispose();

  // Fulcrum yoke cheeks + axle pin + top arcane finial
  const yokeCheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.024 * S, -0.018 * S], [0.024 * S, -0.018 * S], [0.018 * S, 0.044 * S], [0, 0.056 * S], [-0.018 * S, 0.044 * S]],
    0.008 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  for (const [yi, sz] of [[1, 1], [2, -1]]) {
    const cheek = makeMesh(`scale_fulcrum_cheek_${yi}`, yokeCheekGeo, matBrass);
    cheek.position.set(0, L.fulcrumY, sz * 0.018 * S);
    animGroup.add(cheek);
  }
  yokeCheekGeo.dispose();

  const axlePinGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.052 * S, 10);
  const axlePin = makeMesh('scale_fulcrum_pin', axlePinGeo, matIron);
  axlePin.rotation.x = Math.PI * 0.5;
  axlePin.position.set(0, L.fulcrumY, 0);
  animGroup.add(axlePin);
  axlePinGeo.dispose();

  const finialCupGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.020 * S, 0.012 * S], [0.014 * S, 0.018 * S], [0, 0.016 * S]
  ], 12);
  const finialCup = makeMesh('scale_finial_cup', finialCupGeo, matBrass);
  finialCup.position.set(0, L.fulcrumY + 0.048 * S, 0);
  animGroup.add(finialCup);
  finialCupGeo.dispose();

  const finialGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const finialGem = markNamedPart(makeMesh('scale_finial_gem', finialGemGeo, matElixir, false));
  finialGem.scale.set(0.85, 1.35, 0.85);
  finialGem.position.set(0, L.fulcrumY + 0.072 * S, 0);
  animGroup.add(finialGem);
  finialGemGeo.dispose();

  // Calibration arc dial plate mounted on front of central pillar
  const dialPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.058 * S, 0.012 * S, 0.004 * S, 1, 2.8));
  const dialPlate = markNamedPart(makeMesh('scale_calibration_dial', dialPlateGeo, matBrass));
  dialPlate.position.set(0, L.dialY, L.dialZ);
  animGroup.add(dialPlate);
  dialPlateGeo.dispose();

  makeStrutBetween('scale_dial_bracket', [0, L.dialY, 0.004 * S], [0, L.dialY, L.dialZ - 0.002 * S], 0.010 * S, matIron, {
    embed: 0.008 * S, radialSeg: 8, parent: animGroup
  });

  mountSurfaceDecal('scale_dial_face', dialPlate, matDialDecal, [0.102 * S, 0.048 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Rocking Balance Beam (lever_pivot -> beam_tilt_offset)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.fulcrumY, 0], {
    role: 'balance_beam',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-16, 16] }
  }));
  const beamOffset = makeOffsetGroup(leverPivot, 'beam_tilt_offset', { rot: [0, 0, L.tiltRad] });

  const bw = L.beamHalfSpan;
  const beamGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-bw - 0.012 * S, -0.006 * S],
    [-bw * 0.72, -0.014 * S],
    [-0.036 * S, -0.018 * S],
    [0, -0.022 * S],
    [0.036 * S, -0.018 * S],
    [bw * 0.72, -0.014 * S],
    [bw + 0.012 * S, -0.006 * S],
    [bw + 0.012 * S, 0.010 * S],
    [bw * 0.72, 0.016 * S],
    [0.032 * S, 0.022 * S],
    [0, 0.028 * S],
    [-0.032 * S, 0.022 * S],
    [-bw * 0.72, 0.016 * S],
    [-bw - 0.012 * S, 0.010 * S]
  ], 0.018 * S, 0.0035 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  const beamMesh = markNamedPart(makeMesh('scale_balance_beam', beamGeo, matBrass));
  beamOffset.add(beamMesh);
  beamGeo.dispose();

  // Downward-pointing indicator needle (proud of calibration dial at z = 0.046 * S)
  const needleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.007 * S, 0.0],
    [0.007 * S, 0.0],
    [0.003 * S, -0.095 * S],
    [0, -0.112 * S],
    [-0.003 * S, -0.095 * S]
  ], 0.005 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 }));
  const needleMesh = markNamedPart(makeMesh('scale_indicator_needle', needleGeo, matIron));
  needleMesh.position.set(0, -0.008 * S, L.dialZ + 0.012 * S);
  beamOffset.add(needleMesh);
  needleGeo.dispose();

  makeStrutBetween('scale_needle_bridge', [0, -0.006 * S, 0.004 * S], [0, -0.006 * S, L.dialZ + 0.012 * S], 0.006 * S, matIron, {
    embed: 0.005 * S, radialSeg: 8, parent: beamOffset
  });

  // 5. Twin Counter-Leveling Suspended Weighing Pans (pan_l_pivot / pan_r_pivot)
  const panGeo = makeLatheProfile([
    [0, -L.panDepth],
    [L.rPan * 0.62, -L.panDepth],
    [L.rPan * 0.90, -L.panDepth * 0.55],
    [L.rPan, 0.003 * S],
    [L.rPan * 1.03, 0.005 * S],
    [L.rPan * 0.96, 0.007 * S],
    [L.rPan * 0.86, -L.panDepth * 0.25],
    [L.rPan * 0.56, -L.panDepth * 0.72],
    [0, -L.panDepth * 0.74]
  ], 24);
  const clevisGeo = new THREE.TorusGeometry(0.011 * S, 0.0032 * S, 8, 12);
  const eyeletGeo = new THREE.TorusGeometry(0.006 * S, 0.0022 * S, 6, 10);

  const panOffsets = {};
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const hookX = sx * L.beamHalfSpan;
    const endCap = makeMesh(`scale_beam_cap_${side}`, new THREE.SphereGeometry(0.012 * S, 10, 8), matIron);
    endCap.position.set(hookX, 0.002 * S, 0);
    beamOffset.add(endCap);

    const panPivot = markNamedPart(mountPivotAtLocal(`pan_${side}_pivot`, beamOffset, [hookX, -0.010 * S, 0], {
      role: 'pan_hanger',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-22, 22] }
    }));
    const panOffset = makeOffsetGroup(panPivot, `pan_${side}_plumb_offset`, { rot: [0, 0, -L.tiltRad] });
    panOffsets[side] = panOffset;

    const clevis = makeMesh(`scale_pan_clevis_${side}`, clevisGeo, matIron);
    clevis.position.set(0, -0.008 * S, 0);
    panOffset.add(clevis);

    const panDish = markNamedPart(makeMesh(`scale_pan_dish_${side}`, panGeo, matBrass));
    panDish.position.set(0, -L.panDropH, 0);
    panOffset.add(panDish);

    const rEyeRing = L.rPan * 0.94;
    for (let ci = 0; ci < 3; ci++) {
      const ang = (Math.PI * 0.5) + (ci * Math.PI * 2) / 3;
      const ex = Math.cos(ang) * rEyeRing;
      const ez = Math.sin(ang) * rEyeRing;
      makeStrutBetween(
        `scale_chain_${side}_${ci + 1}`,
        [0, -0.014 * S, 0],
        [ex, -L.panDropH + 0.004 * S, ez],
        0.0028 * S,
        matIron,
        { embed: 0.004 * S, radialSeg: 6, parent: panOffset }
      );
      const eyelet = makeMesh(`scale_eyelet_${side}_${ci + 1}`, eyeletGeo, matBrass);
      eyelet.position.set(ex, -L.panDropH + 0.006 * S, ez);
      eyelet.rotation.y = -ang;
      panOffset.add(eyelet);
    }
  }
  panGeo.dispose();
  clevisGeo.dispose();
  eyeletGeo.dispose();

  // 6. Optional Alchemy Load (hasAlchemyLoad structure knob)
  const panFloorY = -L.panDropH - L.panDepth * 0.72;
  if (L.hasAlchemyLoad) {
    // Left Pan (+X): Corked glass elixir vial + faceted arcane crystal cluster
    const vialGlassGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.032 * S, 0.018 * S], [0.028 * S, 0.044 * S],
      [0.013 * S, 0.056 * S], [0.013 * S, 0.072 * S], [0.017 * S, 0.076 * S],
      [0.015 * S, 0.080 * S], [0, 0.080 * S]
    ], 16);
    const vialGlass = markNamedPart(makeMesh('scale_load_vial_glass', vialGlassGeo, matGlass, false));
    vialGlass.position.set(-0.016 * S, panFloorY - 0.002 * S, 0.008 * S);
    panOffsets.l.add(vialGlass);
    vialGlassGeo.dispose();

    const vialLiquidGeo = makeLatheProfile([
      [0, 0.004 * S], [0.021 * S, 0.004 * S], [0.026 * S, 0.018 * S],
      [0.023 * S, 0.040 * S], [0, 0.040 * S]
    ], 14);
    const vialLiquid = makeMesh('scale_load_vial_elixir', vialLiquidGeo, matElixir, false);
    vialLiquid.position.set(-0.016 * S, panFloorY - 0.002 * S, 0.008 * S);
    panOffsets.l.add(vialLiquid);
    vialLiquidGeo.dispose();

    const corkGeo = makeLatheProfile([
      [0, 0], [0.010 * S, 0], [0.012 * S, 0.018 * S], [0, 0.018 * S]
    ], 10);
    const vialCork = makeMesh('scale_load_vial_cork', corkGeo, matCork);
    vialCork.position.set(-0.016 * S, panFloorY + 0.072 * S, 0.008 * S);
    panOffsets.l.add(vialCork);
    corkGeo.dispose();

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    const crystalMain = markNamedPart(makeMesh('scale_load_crystal_main', crystalGeo, matElixir, false));
    crystalMain.scale.set(0.65, 1.55, 0.65);
    crystalMain.position.set(0.028 * S, panFloorY + 0.024 * S, -0.012 * S);
    crystalMain.rotation.set(0.18, 0.5, -0.22);
    panOffsets.l.add(crystalMain);

    const crystalSide = makeMesh('scale_load_crystal_side', crystalGeo, matElixir, false);
    crystalSide.scale.set(0.45, 1.05, 0.45);
    crystalSide.position.set(0.014 * S, panFloorY + 0.015 * S, -0.026 * S);
    crystalSide.rotation.set(-0.28, 1.1, 0.16);
    panOffsets.l.add(crystalSide);
    crystalGeo.dispose();

    // Right Pan (-X): 3 graduated brass apothecary counterweights
    const panWeights = [
      [1, -0.018, 0.012, 0.022, 0.044],
      [2, 0.024, 0.010, 0.017, 0.034],
      [3, 0.002, -0.024, 0.014, 0.026]
    ];
    for (const [wi, wx, wz, rW, hW] of panWeights) {
      const wGeo = makeLatheProfile([
        [0, 0], [rW * S, 0], [rW * S, hW * 0.62 * S], [rW * 0.78 * S, hW * 0.72 * S],
        [rW * 0.42 * S, hW * 0.80 * S], [rW * 0.60 * S, hW * 0.92 * S], [0, hW * S]
      ], 14);
      const wMesh = makeMesh(`scale_load_weight_${wi}`, wGeo, matBrass);
      wMesh.position.set(wx * S, panFloorY - 0.002 * S, wz * S);
      panOffsets.r.add(wMesh);
      wGeo.dispose();
    }
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('slot_1', panOffsets.l, [0, panFloorY + 0.002 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', panOffsets.r, [0, panFloorY + 0.002 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('interior_socket', drawerOffset, [0, 0, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.fulcrumY + 0.095 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([plinthLower, plinthUpper, pillarMesh], {
    name: 'col_scale_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(beamOffset, {
    name: 'col_scale_beam',
    type: 'box',
    parentNode: beamOffset,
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