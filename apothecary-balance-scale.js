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
    clearanceRadius: 0.44,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'interactive_mechanism', 'crafting_station_prop', 'customizable_colorway'],
  sceneTags: ['apothecary', 'alchemy', 'scale', 'balance', 'crafting', 'brass', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Center of left hanging brass weighing pan for herbs, crystals, or reagent vials',
    slot_2: 'Center of right hanging brass weighing pan for counterweights or alchemical ingredients',
    interior_socket: 'Inside the front pull-out calibration weight drawer',
    top_stack: 'Apex of the central brass fulcrum finial for magical status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_brass',
      options: ['royal_brass', 'obsidian_alchemist', 'verdigris_guild']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    beamSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.78,
      step: 0.03
    },
    hasWeightSet: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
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
      label: 'Royal Brass Apothecary Scale',
      values: { colorway: 'royal_brass', accentColor: '', beamSpan: 0.62, hasWeightSet: true, tiltAmount: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Balance',
      values: { colorway: 'verdigris_guild', accentColor: '', beamSpan: 0.48, hasWeightSet: false, tiltAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Master Alchemist Scale',
      values: { colorway: 'royal_brass', accentColor: '', beamSpan: 0.78, hasWeightSet: true, tiltAmount: -0.5, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Arcane Night Assay Scale',
      values: { colorway: 'obsidian_alchemist', accentColor: '#00E5FF', beamSpan: 0.65, hasWeightSet: true, tiltAmount: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Unloaded Guild Balance',
      values: { colorway: 'verdigris_guild', accentColor: '#FF9E2C', beamSpan: 0.74, hasWeightSet: false, tiltAmount: -0.8, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'apothecary_mortar_pestle',
    'alchemical_herb_rack',
    'brass_distillation_alembic',
    'glass_reagent_vial_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_brass', 'obsidian_alchemist', 'verdigris_guild'], 'royal_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const beamSpan = clamp(options.beamSpan, 0.48, 0.78, 0.62);
  const hasWeightSet = options.hasWeightSet !== undefined ? Boolean(options.hasWeightSet) : true;
  const tiltAmount = clamp(options.tiltAmount, -1.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, beamSpan, hasWeightSet, tiltAmount, nightMode, scale: scaleVal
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
    royal_brass: {
      wood: '#7A4B2A',
      woodDark: '#4F2F19',
      brass: '#D8A648',
      bronze: '#9C6D34',
      velvet: '#7E2433',
      glass: '#A8E2F8',
      cork: '#B78C5C',
      gem: '#2CE5A8'
    },
    obsidian_alchemist: {
      wood: '#3E363B',
      woodDark: '#262126',
      brass: '#C69A4B',
      bronze: '#5A5E68',
      velvet: '#3A235C',
      glass: '#8FD3F4',
      cork: '#A67C52',
      gem: '#00E5FF'
    },
    verdigris_guild: {
      wood: '#8D5F38',
      woodDark: '#5A3A20',
      brass: '#B89B58',
      bronze: '#4D7B6E',
      velvet: '#2E5B48',
      glass: '#B8E9D8',
      cork: '#C29A6A',
      gem: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_brass;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const footH = 0.026 * S;
  const plinthW = Math.max(0.46, beamSpan * 0.72) * S;
  const plinthH = 0.110 * S;
  const plinthD = 0.26 * S;
  const capH = 0.022 * S;
  const plinthTopY = footH + plinthH + capH;
  const pillarH = 0.49 * S;
  const fulcrumY = plinthTopY + pillarH;
  const halfSpan = beamSpan * 0.5 * S;
  const chainDrop = 0.255 * S;
  const rPan = 0.112 * S;
  const panDepth = 0.032 * S;
  const rDial = 0.056 * S;
  const tiltRad = tiltAmount * (14 * Math.PI / 180);
  const drawerSlide = hasWeightSet ? 0.032 * S : 0.0;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.4);

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, capH, plinthTopY,
    pillarH, fulcrumY, halfSpan, chainDrop, rPan, panDepth, rDial,
    tiltRad, drawerSlide, smooth, hasWeightSet
  });

  const matWood = makeMat('mat_scale_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matWoodDark = makeMat('mat_scale_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matVelvet = makeMat('mat_scale_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_scale_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBronze = makeMat('mat_scale_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_scale_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matCork = makeMat('mat_scale_cork', 'primary_surface', {
    color: pal.cork, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cork'
  });
  const matGem = makeMat('mat_scale_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_scale_wood) matByName.mat_scale_wood.color.set(p.wood);
    if (matByName.mat_scale_wood_dark) matByName.mat_scale_wood_dark.color.set(p.woodDark);
    if (matByName.mat_scale_velvet) matByName.mat_scale_velvet.color.set(p.velvet);
    if (matByName.mat_scale_brass) matByName.mat_scale_brass.color.set(p.brass);
    if (matByName.mat_scale_bronze) matByName.mat_scale_bronze.color.set(p.bronze);
    if (matByName.mat_scale_glass) matByName.mat_scale_glass.color.set(p.glass);
    if (matByName.mat_scale_cork) matByName.mat_scale_cork.color.set(p.cork);
    if (matByName.mat_scale_gem) {
      matByName.mat_scale_gem.color.set(gHex);
      setDayEmissive(matByName.mat_scale_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_scale_gem, gHex, 1.35);
    }
  });

  const baseGroup = animGroup;

  // 1. Stepped Wooden Apothecary Plinth with Recessed Front Drawer Cavity
  const plinthGeo = makeRecessedPanel(
    L.plinthW, L.plinthH, L.plinthD,
    0.026 * S, L.plinthD * 0.62, 0.010 * S,
    { face: '+z' }
  );
  const plinthMesh = markNamedPart(makeMesh('scale_plinth_base', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  baseGroup.add(plinthMesh);
  plinthGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthW + 0.022 * S, L.capH, L.plinthD + 0.022 * S,
    0.008 * S, { segments: 2, smoothness: L.smooth, taper: 0.94 }
  ));
  const capMesh = markNamedPart(makeMesh('scale_plinth_cap', capGeo, matWoodDark));
  capMesh.position.set(0, L.footH + L.plinthH + L.capH * 0.5, 0);
  baseGroup.add(capMesh);
  capGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.020 * S, 0],
    [0.028 * S, 0.009 * S],
    [0.026 * S, 0.019 * S],
    [0.018 * S, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 14));
  const cornerTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.032 * S, L.plinthH + 0.008 * S, 0.032 * S, 0.006 * S, { segments: 1, smoothness: 2.6 }
  ));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`scale_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.042 * S), 0, sz * (L.plinthD * 0.5 - 0.038 * S));
      baseGroup.add(foot);

      const trim = makeMesh(`scale_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerTrimGeo, matBronze);
      trim.position.set(sx * (L.plinthW * 0.5 - 0.006 * S), L.footH + L.plinthH * 0.5, sz * (L.plinthD * 0.5 - 0.006 * S));
      baseGroup.add(trim);

      const rivet = makeMesh(`scale_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.plinthW * 0.5 - 0.004 * S), L.footH + L.plinthH * 0.78, sz * (L.plinthD * 0.5 + 0.010 * S));
      baseGroup.add(rivet);
    }
  }
  footGeo.dispose(); cornerTrimGeo.dispose(); rivetGeo.dispose();

  // Back-3/4 Calibration Plaque & Brass Feet Strap
  const backPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthW * 0.44, L.plinthH * 0.48, 0.012 * S, 0.004 * S, { segments: 1, smoothness: 2.6 }
  ));
  const backPlaque = markNamedPart(makeMesh('scale_back_plaque', backPlaqueGeo, matBrass));
  backPlaque.position.set(0, L.footH + L.plinthH * 0.52, -L.plinthD * 0.5 - 0.003 * S);
  baseGroup.add(backPlaque);
  backPlaqueGeo.dispose();

  const matBackDecal = makeCanvasDecal('mat_scale_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B454';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7D57E';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GUILD ASSAY · NO. 04', w * 0.5, h * 0.5, w - 32);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('scale_back_serial_decal', backPlaque, matBackDecal, [L.plinthW * 0.38, L.plinthH * 0.36], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: baseGroup
  });

  // 2. Pull-Out Calibration Weight Drawer (Prismatic Slide Joint)
  const drawerW = L.plinthW - 0.072 * S;
  const drawerH = L.plinthH - 0.044 * S;
  const drawerD = L.plinthD * 0.56;
  const drawerRestZ = L.plinthD * 0.5 - drawerD * 0.5 - 0.004 * S;

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_weights_pivot', baseGroup, [0, L.footH + L.plinthH * 0.5, drawerRestZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.12 * S] },
    defaultOpenRatio: L.hasWeightSet ? 0.26 : 0.0
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, L.drawerSlide] });

  const drawerBoxGeo = makeRecessedPanel(drawerW, drawerH, drawerD, 0.014 * S, drawerH * 0.64, 0.005 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('scale_drawer_box', drawerBoxGeo, matWoodDark));
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerLiningGeo = makeRoundedBox(drawerW - 0.032 * S, 0.010 * S, drawerD - 0.032 * S, 0.002 * S, { segments: 1 });
  const drawerLining = makeMesh('scale_drawer_velvet', drawerLiningGeo, matVelvet);
  drawerLining.position.set(0, -drawerH * 0.16, 0);
  drawerOffset.add(drawerLining);
  drawerLiningGeo.dispose();

  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    drawerW + 0.014 * S, drawerH + 0.008 * S, 0.016 * S, 0.005 * S, { segments: 2, smoothness: L.smooth }
  ));
  const drawerFront = markNamedPart(makeMesh('scale_drawer_front', drawerFrontGeo, matWood));
  drawerFront.position.set(0, 0, drawerD * 0.5 + 0.004 * S);
  drawerOffset.add(drawerFront);
  drawerFrontGeo.dispose();

  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.015 * S, 0.004 * S],
    [0.007 * S, 0.009 * S],
    [0.013 * S, 0.017 * S],
    [0.011 * S, 0.023 * S],
    [0, 0.025 * S]
  ], 14));
  const drawerKnob = makeMesh('scale_drawer_knob', knobGeo, matBrass);
  drawerKnob.rotation.x = Math.PI * 0.5;
  drawerKnob.position.set(0, 0, drawerD * 0.5 + 0.010 * S);
  drawerOffset.add(drawerKnob);
  knobGeo.dispose();

  // 3. Central Turned Brass Pillar, Fulcrum Yoke, Graduated Dial & Arcane Finial
  const pedestalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.010 * S],
    [0.072 * S, -0.010 * S],
    [0.072 * S, 0.014 * S],
    [0.056 * S, 0.024 * S],
    [0.052 * S, 0.042 * S],
    [0.036 * S, 0.056 * S],
    [0, 0.056 * S]
  ], 20));
  const pedestalMesh = markNamedPart(makeMesh('scale_pillar_pedestal', pedestalGeo, matBronze));
  pedestalMesh.position.set(0, L.plinthTopY, 0);
  baseGroup.add(pedestalMesh);
  pedestalGeo.dispose();

  const columnGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.046 * S],
    [0.034 * S, 0.046 * S],
    [0.024 * S, 0.105 * S],
    [0.034 * S, 0.145 * S],
    [0.042 * S, 0.180 * S],
    [0.032 * S, 0.215 * S],
    [0.021 * S, 0.270 * S],
    [0.017 * S, L.pillarH - 0.095 * S],
    [0.027 * S, L.pillarH - 0.075 * S],
    [0.019 * S, L.pillarH - 0.048 * S],
    [0, L.pillarH - 0.048 * S]
  ], 20));
  const columnMesh = markNamedPart(makeMesh('scale_central_column', columnGeo, matBrass));
  columnMesh.position.set(0, L.plinthTopY, 0);
  baseGroup.add(columnMesh);
  columnGeo.dispose();

  // Twin Curved Fulcrum Fork Arms cradling the balance beam
  for (const sz of [-1, 1]) {
    const forkGeo = makeTaperedTube([
      [0, L.fulcrumY - 0.062 * S, sz * 0.008 * S],
      [0, L.fulcrumY - 0.038 * S, sz * 0.028 * S],
      [0, L.fulcrumY + 0.006 * S, sz * 0.028 * S],
      [0, L.fulcrumY + 0.034 * S, sz * 0.010 * S]
    ], [0.012 * S, 0.010 * S, 0.009 * S, 0.008 * S], 12, 10, { capEnds: true });
    const fork = makeMesh(`scale_fulcrum_fork_${sz > 0 ? 'f' : 'b'}`, forkGeo, matBronze);
    baseGroup.add(fork);
    forkGeo.dispose();
  }

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.020 * S, 0],
    [0.026 * S, 0.014 * S],
    [0.014 * S, 0.032 * S],
    [0.022 * S, 0.056 * S],
    [0.010 * S, 0.082 * S],
    [0.003 * S, 0.106 * S],
    [0, 0.112 * S]
  ], 16));
  const finialMesh = markNamedPart(makeMesh('scale_fulcrum_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.fulcrumY + 0.024 * S, 0);
  baseGroup.add(finialMesh);
  finialGeo.dispose();

  // Arcane Equilibrium Gem (Localized Emissive Focal Affordance)
  const finialGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
  const finialGem = markNamedPart(makeMesh('scale_fulcrum_gem', finialGemGeo, matGem, false));
  finialGem.position.set(0, L.fulcrumY + 0.072 * S, 0.018 * S);
  baseGroup.add(finialGem);
  finialGemGeo.dispose();

  // Graduated Circular Brass Balance Dial on Front of Pillar
  const dialHousingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S],
    [L.rDial, -0.012 * S],
    [L.rDial + 0.005 * S, 0.004 * S],
    [L.rDial, 0.012 * S],
    [0, 0.012 * S]
  ], 24));
  const dialHousing = markNamedPart(makeMesh('scale_balance_dial', dialHousingGeo, matBronze));
  dialHousing.rotation.x = Math.PI * 0.5;
  dialHousing.position.set(0, L.fulcrumY - 0.115 * S, 0.022 * S);
  baseGroup.add(dialHousing);
  dialHousingGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_scale_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#F7EBD2';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#6B4820';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();

    for (let i = -5; i <= 5; i++) {
      const ang = -Math.PI * 0.5 + i * 0.18;
      const inner = i === 0 ? rad * 0.54 : rad * 0.68;
      ctx2d.strokeStyle = i === 0 ? '#C93B4B' : '#3A2816';
      ctx2d.lineWidth = i === 0 ? 6 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * inner, cy + Math.sin(ang) * inner);
      ctx2d.lineTo(cx + Math.cos(ang) * (rad * 0.88), cy + Math.sin(ang) * (rad * 0.88));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#3A2816';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('0', cx, cy + rad * 0.34, w * 0.35);
  }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.10 });
  mountSurfaceDecal('scale_dial_face', dialHousing, matDialDecal, [L.rDial * 1.72, L.rDial * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: baseGroup
  });

  // 4. Rocking Balance Beam (`lever_pivot -> beam_tilt_offset`)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', baseGroup, [0, L.fulcrumY, 0], {
    role: 'balance_beam',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-18, 18] },
    defaultOpenRatio: (tiltAmount + 1) * 0.5
  }));
  const beamOffset = makeOffsetGroup(leverPivot, 'beam_tilt_offset', { rot: [0, 0, L.tiltRad] });

  const hs = L.halfSpan;
  const beamPts = [
    [-hs - 0.016 * S, 0.006 * S],
    [-hs * 0.86, 0.026 * S],
    [-hs * 0.42, 0.016 * S],
    [-0.048 * S, 0.034 * S],
    [0, 0.042 * S],
    [0.048 * S, 0.034 * S],
    [hs * 0.42, 0.016 * S],
    [hs * 0.86, 0.026 * S],
    [hs + 0.016 * S, 0.006 * S],
    [hs + 0.012 * S, -0.014 * S],
    [hs * 0.82, -0.004 * S],
    [hs * 0.40, -0.012 * S],
    [0.045 * S, -0.026 * S],
    [0, -0.032 * S],
    [-0.045 * S, -0.026 * S],
    [-hs * 0.40, -0.012 * S],
    [-hs * 0.82, -0.004 * S],
    [-hs - 0.012 * S, -0.014 * S]
  ];
  const beamGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(beamPts, 0.022 * S, 0.005 * S, {
    axis: 'z',
    cornerRadius: 0.006 * S,
    bevelSegments: 2
  }));
  const beamMesh = markNamedPart(makeMesh('scale_balance_beam', beamGeo, matBrass));
  beamOffset.add(beamMesh);
  beamGeo.dispose();

  // Fulcrum Axle Pin & Downward Pointer Needle
  const axleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.036 * S],
    [0.012 * S, -0.036 * S],
    [0.012 * S, 0.036 * S],
    [0, 0.036 * S]
  ], 14));
  const axleMesh = makeMesh('scale_fulcrum_axle', axleGeo, matBronze);
  axleMesh.rotation.x = Math.PI * 0.5;
  beamOffset.add(axleMesh);
  axleGeo.dispose();

  const needleGeo = makeTaperedTube([
    [0, -0.020 * S, 0.036 * S],
    [0, -0.072 * S, 0.039 * S],
    [0, -0.118 * S, 0.039 * S]
  ], [0.007 * S, 0.005 * S, 0.0018 * S], 10, 8, { capEnds: true });
  const needleMesh = markNamedPart(makeMesh('scale_pointer_needle', needleGeo, matBrass));
  beamOffset.add(needleMesh);
  needleGeo.dispose();

  // Counterbalance Calibration Screws on Beam Shoulders
  const screwGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.006 * S, 0],
    [0.006 * S, 0.012 * S],
    [0.014 * S, 0.014 * S],
    [0.014 * S, 0.024 * S],
    [0, 0.026 * S]
  ], 12));
  for (const sx of [-1, 1]) {
    const screw = makeMesh(`scale_beam_adjuster_${sx > 0 ? 'l' : 'r'}`, screwGeo, matBronze);
    screw.position.set(sx * hs * 0.62, 0.016 * S, 0);
    beamOffset.add(screw);
  }
  screwGeo.dispose();

  // 5. Hanging Brass Pans (`pan_l_pivot` on +X, `pan_r_pivot` on -X)
  const panGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.panDepth],
    [L.rPan * 0.64, -L.panDepth],
    [L.rPan * 0.94, -L.panDepth * 0.42],
    [L.rPan, 0.004 * S],
    [L.rPan + 0.007 * S, 0.004 * S],
    [L.rPan + 0.007 * S, -0.005 * S],
    [L.rPan * 0.96, -0.003 * S],
    [L.rPan * 0.90, -0.002 * S],
    [L.rPan * 0.60, -L.panDepth + 0.009 * S],
    [0, -L.panDepth + 0.009 * S]
  ], 24));
  const ringGeo = new THREE.TorusGeometry(0.014 * S, 0.0042 * S, 8, 16);
  const eyeletGeo = new THREE.TorusGeometry(0.007 * S, 0.0025 * S, 6, 12);

  const panHosts = {};
  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const panPivot = markNamedPart(mountPivotAtLocal(`pan_${side}_pivot`, beamOffset, [sgn * hs, -0.008 * S, 0], {
      role: 'hanging_pan',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-22, 22] }
    }));
    const panOffset = makeOffsetGroup(panPivot, `pan_${side}_hang_offset`, { rot: [0, 0, -L.tiltRad] });
    panHosts[side] = panOffset;

    const topRing = makeMesh(`scale_pan_${side}_ring`, ringGeo, matBronze);
    topRing.position.set(0, -0.012 * S, 0);
    panOffset.add(topRing);

    const dish = markNamedPart(makeMesh(`scale_pan_${side}_dish`, panGeo, matBrass));
    dish.position.set(0, -L.chainDrop, 0);
    panOffset.add(dish);

    for (let ci = 0; ci < 3; ci++) {
      const ang = (ci * 2 * Math.PI) / 3 + Math.PI / 6;
      const rx = Math.cos(ang) * (L.rPan - 0.002 * S);
      const rz = Math.sin(ang) * (L.rPan - 0.002 * S);
      const chain = makeStrutBetween(
        `scale_pan_${side}_chain_${ci + 1}`,
        [0, -0.016 * S, 0],
        [rx, -L.chainDrop + 0.002 * S, rz],
        [0.0032 * S, 0.0032 * S],
        matBronze,
        { embed: 0.005 * S, radialSeg: 8, parent: panOffset }
      );
      void chain;

      const eye = makeMesh(`scale_pan_${side}_eyelet_${ci + 1}`, eyeletGeo, matBrass);
      eye.position.set(rx, -L.chainDrop + 0.004 * S, rz);
      eye.rotation.y = -ang;
      panOffset.add(eye);
    }
  }
  panGeo.dispose(); ringGeo.dispose(); eyeletGeo.dispose();

  // 6. Structure Knob (`hasWeightSet`): Calibration Weight Rack + Pan Alchemical Contents
  if (L.hasWeightSet) {
    // Asymmetric Brass Calibration Weight Block on Rear-Right Plinth Deck
    const rackW = 0.145 * S;
    const rackH = 0.016 * S;
    const rackD = 0.068 * S;
    const rackX = -L.plinthW * 0.28;
    const rackZ = -L.plinthD * 0.18;

    const rackGeo = bakeConvexEdgeHighlight(makeRoundedBox(rackW, rackH, rackD, 0.004 * S, { segments: 1, smoothness: 2.5 }));
    const rackMesh = markNamedPart(makeMesh('scale_weight_rack', rackGeo, matWoodDark));
    rackMesh.position.set(rackX, L.plinthTopY + rackH * 0.5 - 0.002 * S, rackZ);
    baseGroup.add(rackMesh);
    rackGeo.dispose();

    const wtSizes = [
      { idx: 1, dx: -0.044 * S, rW: 0.015 * S, hW: 0.042 * S },
      { idx: 2, dx: -0.010 * S, rW: 0.0125 * S, hW: 0.034 * S },
      { idx: 3, dx: 0.020 * S, rW: 0.0105 * S, hW: 0.027 * S },
      { idx: 4, dx: 0.045 * S, rW: 0.0085 * S, hW: 0.021 * S }
    ];
    for (const wCfg of wtSizes) {
      const wtGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [wCfg.rW, 0],
        [wCfg.rW, wCfg.hW * 0.70],
        [wCfg.rW * 0.52, wCfg.hW * 0.78],
        [wCfg.rW * 0.68, wCfg.hW * 0.92],
        [0, wCfg.hW]
      ], 14));
      const wt = makeMesh(`scale_deck_weight_${wCfg.idx}`, wtGeo, matBrass);
      wt.position.set(rackX + wCfg.dx, L.plinthTopY + rackH - 0.004 * S, rackZ);
      baseGroup.add(wt);
      wtGeo.dispose();
    }

    // Opposite Plinth Deck Asymmetric Focal Accent: Brass Leveling Spirit Ring
    const spiritGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.024 * S, 0],
      [0.026 * S, 0.009 * S],
      [0.022 * S, 0.015 * S],
      [0, 0.015 * S]
    ], 16));
    const spiritRing = makeMesh('scale_spirit_level', spiritGeo, matBronze);
    spiritRing.position.set(L.plinthW * 0.30, L.plinthTopY - 0.002 * S, L.plinthD * 0.16);
    baseGroup.add(spiritRing);
    spiritGeo.dispose();

    const spiritGlass = makeMesh('scale_spirit_bubble', new THREE.SphereGeometry(0.014 * S, 12, 8), matGem, false);
    spiritGlass.scale.set(1.0, 0.45, 1.0);
    spiritGlass.position.set(L.plinthW * 0.30, L.plinthTopY + 0.013 * S, L.plinthD * 0.16);
    baseGroup.add(spiritGlass);

    // Left Pan (+X): Alchemical Reagent Vial + Glowing Crystal Cluster
    const panFloorY = -L.chainDrop - L.panDepth + 0.008 * S;
    const rVial = 0.028 * S;
    const vialH = 0.072 * S;
    const vialX = -0.024 * S;
    const vialZ = 0.008 * S;

    const vialGlassGeo = makeLatheProfile([
      [0, 0],
      [rVial * 0.72, 0],
      [rVial, vialH * 0.32],
      [rVial * 0.92, vialH * 0.58],
      [rVial * 0.42, vialH * 0.74],
      [rVial * 0.42, vialH * 0.94],
      [rVial * 0.54, vialH],
      [0, vialH]
    ], 16);
    const vialGlass = markNamedPart(makeMesh('scale_reagent_vial', vialGlassGeo, matGlass, false));
    vialGlass.position.set(vialX, panFloorY, vialZ);
    panHosts.l.add(vialGlass);
    vialGlassGeo.dispose();

    const liquidGeo = makeLatheProfile([
      [0, 0.004 * S],
      [rVial * 0.64, 0.004 * S],
      [rVial * 0.86, vialH * 0.30],
      [rVial * 0.78, vialH * 0.50],
      [0, vialH * 0.50]
    ], 14);
    const liquidMesh = makeMesh('scale_reagent_liquid', liquidGeo, matGem, false);
    liquidMesh.position.set(vialX, panFloorY, vialZ);
    panHosts.l.add(liquidMesh);
    liquidGeo.dispose();

    const corkGeo = makeLatheProfile([
      [0, 0],
      [rVial * 0.34, 0],
      [rVial * 0.44, 0.018 * S],
      [0, 0.018 * S]
    ], 12);
    const corkMesh = makeMesh('scale_reagent_cork', corkGeo, matCork);
    corkMesh.position.set(vialX, panFloorY + vialH * 0.90, vialZ);
    panHosts.l.add(corkMesh);
    corkGeo.dispose();

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    const crystal = markNamedPart(makeMesh('scale_pan_crystal', crystalGeo, matGem, false));
    crystal.scale.set(0.85, 1.55, 0.85);
    crystal.position.set(0.032 * S, panFloorY + 0.024 * S, -0.014 * S);
    crystal.rotation.set(0.18, 0.6 + (rand() - 0.5) * 0.1, -0.22);
    panHosts.l.add(crystal);
    crystalGeo.dispose();

    // Right Pan (-X): Paired Brass Counterweights (Sum-of-Radii Spaced)
    const panWts = [
      { idx: 1, x: -0.020 * S, z: 0.010 * S, rW: 0.023 * S, hW: 0.056 * S },
      { idx: 2, x: 0.026 * S, z: -0.012 * S, rW: 0.017 * S, hW: 0.040 * S }
    ];
    for (const pw of panWts) {
      const pwGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [pw.rW, 0],
        [pw.rW, pw.hW * 0.72],
        [pw.rW * 0.50, pw.hW * 0.80],
        [pw.rW * 0.66, pw.hW * 0.94],
        [0, pw.hW]
      ], 16));
      const pwMesh = makeMesh(`scale_pan_counterweight_${pw.idx}`, pwGeo, matBrass);
      pwMesh.position.set(pw.x, panFloorY, pw.z);
      panHosts.r.add(pwMesh);
      pwGeo.dispose();
    }
  }

  // 7. Standard Sockets & Analytical Colliders
  const panSocketY = -L.chainDrop - L.panDepth + 0.010 * S;
  addSocket('slot_1', panHosts.l, [0, panSocketY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_2', panHosts.r, [0, panSocketY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('interior_socket', drawerOffset, [0, -drawerH * 0.06, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', baseGroup, [0, L.fulcrumY + 0.136 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider([plinthMesh, capMesh], {
    name: 'col_scale_base',
    type: 'box',
    parentNode: baseGroup,
    layer: 'prop'
  });
  addAutoCollider([columnMesh, finialMesh, beamMesh], {
    name: 'col_scale_mechanism',
    type: 'box',
    parentNode: baseGroup,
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