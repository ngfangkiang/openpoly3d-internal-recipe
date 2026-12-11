// Asset: alchemical_alembic | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'alchemical_alembic',
  name: 'Alchemical Alembic',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'crafting_station', 'openable_hatch', 'interactive_valve', 'customizable_colorway'],
  sceneTags: ['alchemy', 'alembic', 'crafting', 'potion', 'distillation', 'fantasy', 'workshop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the brass firebox hearth for fuel crystals or flame VFX',
    slot_1: 'Front-right reagent deck slot for extra potion bottles or ingredient jars',
    top_stack: 'Crown finial mount above the alembic dome for vapor or arcane status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_copper',
      options: ['royal_copper', 'arcane_obsidian', 'gilded_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.7,
      max: 1.4,
      step: 0.05
    },
    hasCoolingCoil: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    reagentVialCount: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 0,
      max: 3,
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
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Copper Alembic',
      values: { colorway: 'royal_copper', accentColor: '', scale: 1.0, hasCoolingCoil: true, reagentVialCount: 2, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Field Retort',
      values: { colorway: 'arcane_obsidian', accentColor: '', scale: 0.75, hasCoolingCoil: false, reagentVialCount: 0, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Master Distiller',
      values: { colorway: 'gilded_brass', accentColor: '', scale: 1.25, hasCoolingCoil: true, reagentVialCount: 3, openAmount: 0.4, nightMode: false }
    },
    night_or_state: {
      label: 'Arcane Night Brew',
      values: { colorway: 'arcane_obsidian', accentColor: '#00E5FF', scale: 1.05, hasCoolingCoil: true, reagentVialCount: 2, openAmount: 0.7, nightMode: true }
    },
    alt_silhouette: {
      label: 'Crimson Retort Bench',
      values: { colorway: 'gilded_brass', accentColor: '#FF3B6B', scale: 0.95, hasCoolingCoil: false, reagentVialCount: 3, openAmount: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'alchemist_mortar_pestle',
    'glowing_elixir_flask',
    'apothecary_herb_rack',
    'brass_balance_scale'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_copper', 'arcane_obsidian', 'gilded_brass'], 'royal_copper');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);
  const hasCoolingCoil = options.hasCoolingCoil !== undefined ? Boolean(options.hasCoolingCoil) : true;
  const reagentVialCount = clampInt(options.reagentVialCount, 0, 3, 2);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, scale: scaleVal, hasCoolingCoil, reagentVialCount, openAmount, nightMode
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
    royal_copper:    { stone: '#686E7A', copper: '#C86F44', brass: '#D4A24C', iron: '#3A414A', wood: '#7D4E2D', elixir: '#34D399', vialAlt: '#FF9E2C' },
    arcane_obsidian: { stone: '#454A58', copper: '#6D7A8E', brass: '#BFA26A', iron: '#2A2F38', wood: '#5A3A28', elixir: '#00E5FF', vialAlt: '#B366FF' },
    gilded_brass:    { stone: '#7C7870', copper: '#D4A24C', brass: '#E8C15A', iron: '#443B34', wood: '#8C5832', elixir: '#FF3B6B', vialAlt: '#38BDF8' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_copper;
  const elixirHex = resolveHex(accentColor, pal.elixir);

  const S = scaleVal;
  const footH = 0.032 * S;
  const plinthH = 0.115 * S;
  const plinthTopY = footH + plinthH;
  const baseW = 0.94 * S;
  const baseD = 0.56 * S;
  const boilerX = -0.21 * S;
  const boilerZ = -0.02 * S;
  const receiverX = 0.22 * S;
  const receiverZ = -0.01 * S;
  const rFurnace = 0.155 * S;
  const furnaceH = 0.23 * S;
  const hearthW = 0.16 * S;
  const hearthH = 0.145 * S;
  const hearthD = 0.095 * S;
  const hearthZ = boilerZ + rFurnace * 0.72;
  const hearthFrontZ = hearthZ + hearthD * 0.5;
  const rBoiler = 0.165 * S;
  const boilerCenterY = plinthTopY + furnaceH + 0.155 * S;
  const collarY = boilerCenterY + rBoiler * 0.98;
  const rDome = 0.125 * S;
  const domeBaseY = collarY + 0.032 * S;
  const domeTopY = domeBaseY + 0.23 * S;
  const rReceiver = 0.102 * S;
  const receiverStandH = 0.068 * S;
  const receiverCenterY = plinthTopY + receiverStandH + rReceiver * 0.95;
  const receiverNeckY = receiverCenterY + rReceiver * 1.18;
  const rCoilJacket = 0.072 * S;
  const coilBotY = receiverNeckY + 0.075 * S;
  const coilTopY = domeTopY - 0.045 * S;
  const rGauge = 0.056 * S;
  const rVial = 0.028 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, footH, plinthH, plinthTopY, baseW, baseD,
    boilerX, boilerZ, receiverX, receiverZ,
    rFurnace, furnaceH, hearthW, hearthH, hearthD, hearthZ, hearthFrontZ,
    rBoiler, boilerCenterY, collarY, rDome, domeBaseY, domeTopY,
    rReceiver, receiverStandH, receiverCenterY, receiverNeckY,
    rCoilJacket, coilBotY, coilTopY, rGauge, rVial, smoothness,
    hasCoolingCoil, reagentVialCount
  });

  const matStone = makeMat('mat_alembic_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matCopper = makeMat('mat_alembic_copper', 'primary_surface', {
    color: pal.copper, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_alembic_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_alembic_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matWood = makeMat('mat_alembic_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03
  });
  const matCork = makeMat('mat_alembic_cork', 'wood_natural', {
    color: '#A97C50', roughness: 0.86, metalness: 0.0, microKind: 'cork'
  });
  const matGlass = makeMat('mat_alembic_glass', 'glass_clear', {
    color: '#A8E1F8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matElixir = makeMat('mat_alembic_elixir', 'emissive_core', {
    color: elixirHex, roughness: 0.12, metalness: 0.10,
    emissive: elixirHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: elixirHex, dayEmissiveIntensity: 0.28,
    nightEmissive: elixirHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matEmber = makeMat('mat_alembic_ember', 'emissive_core', {
    color: '#FF7A1A', roughness: 0.22, metalness: 0.05,
    emissive: '#FF8A24', emissiveIntensity: nightMode ? 1.65 : 0.42,
    dayEmissive: '#FF7A1A', dayEmissiveIntensity: 0.42,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.65
  });
  const matVialAlt = makeMat('mat_alembic_vial_alt', 'emissive_core', {
    color: pal.vialAlt, roughness: 0.14, metalness: 0.10,
    emissive: pal.vialAlt, emissiveIntensity: nightMode ? 1.15 : 0.20,
    dayEmissive: pal.vialAlt, dayEmissiveIntensity: 0.20,
    nightEmissive: pal.vialAlt, nightEmissiveIntensity: 1.15
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_copper;
    const eHex = rHex(applied.accentColor, p.elixir);
    if (matByName.mat_alembic_stone) matByName.mat_alembic_stone.color.set(p.stone);
    if (matByName.mat_alembic_copper) matByName.mat_alembic_copper.color.set(p.copper);
    if (matByName.mat_alembic_brass) matByName.mat_alembic_brass.color.set(p.brass);
    if (matByName.mat_alembic_iron) matByName.mat_alembic_iron.color.set(p.iron);
    if (matByName.mat_alembic_wood) matByName.mat_alembic_wood.color.set(p.wood);
    if (matByName.mat_alembic_elixir) {
      matByName.mat_alembic_elixir.color.set(eHex);
      setDayEmissive(matByName.mat_alembic_elixir, eHex, 0.28);
      setNightEmissive(matByName.mat_alembic_elixir, eHex, 1.45);
    }
    if (matByName.mat_alembic_ember) {
      setDayEmissive(matByName.mat_alembic_ember, '#FF7A1A', 0.42);
      setNightEmissive(matByName.mat_alembic_ember, '#FF9E2C', 1.65);
    }
    if (matByName.mat_alembic_vial_alt) {
      matByName.mat_alembic_vial_alt.color.set(p.vialAlt);
      setDayEmissive(matByName.mat_alembic_vial_alt, p.vialAlt, 0.20);
      setNightEmissive(matByName.mat_alembic_vial_alt, p.vialAlt, 1.15);
    }
  });

  // 1. Stone & Brass Alchemy Plinth Base
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.plinthH, L.baseD, 0.020 * S, {
    segments: 2, smoothness: L.smoothness, taper: 0.96
  }));
  const plinthMesh = markNamedPart(makeMesh('alembic_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, L.footH + 0.012 * S, 0.105 * S, 0.012 * S, 1, 2.8));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.plinthH + 0.014 * S, 0.052 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const f = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      f.position.set(sx * (L.baseW * 0.5 - 0.058 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.058 * S));
      animGroup.add(f);

      const c = makeMesh(`plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
      c.position.set(sx * (L.baseW * 0.5 - 0.018 * S), L.footH + L.plinthH * 0.5, sz * (L.baseD * 0.5 - 0.018 * S));
      animGroup.add(c);

      const rv = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.plinthTopY - 0.022 * S, sz * (L.baseD * 0.5 + 0.008 * S));
      animGroup.add(rv);
    }
  }
  footGeo.dispose(); cornerGeo.dispose();

  // Front Plinth Engraved Alchemical Plaque Decal
  const matPlaqueDecal = makeCanvasDecal('mat_alembic_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#E8C15A';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.24, h * 0.44, 20, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.24, h * 0.24);
    ctx2d.lineTo(w * 0.31, h * 0.56);
    ctx2d.lineTo(w * 0.17, h * 0.56);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#F3D27A';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ALEMBIC IV', w * 0.64, h * 0.50, w * 0.54);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.30 });
  mountSurfaceDecal('alembic_front_plaque', plinthMesh, matPlaqueDecal, [0.24 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0.02 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back-3/4 Polish: Rear Brass Fuel Manifold & Inspection Plate
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.068 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const rearPlate = makeMesh('plinth_rear_plate', rearPlateGeo, matBrass);
  rearPlate.position.set(0, L.footH + L.plinthH * 0.5, -L.baseD * 0.5 - 0.006 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const rearPipeGeo = makeTaperedTube(
    [
      [L.boilerX, L.plinthTopY + 0.07 * S, L.boilerZ - L.rFurnace * 0.85],
      [L.boilerX, L.plinthTopY + 0.07 * S, -L.baseD * 0.42],
      [0.08 * S, L.plinthTopY + 0.07 * S, -L.baseD * 0.42],
      [0.08 * S, L.plinthTopY - 0.01 * S, -L.baseD * 0.42]
    ],
    0.015 * S, 18, 8
  );
  const rearPipe = makeMesh('furnace_rear_manifold', rearPipeGeo, matCopper);
  animGroup.add(rearPipe);
  rearPipeGeo.dispose();

  // 2. Furnace Drum, Recessed Hearth & Articulated Firebox Door
  const furnaceGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rFurnace * 1.06, -0.014 * S],
    [L.rFurnace * 1.08, 0.025 * S],
    [L.rFurnace * 0.98, 0.042 * S],
    [L.rFurnace * 0.95, L.furnaceH - 0.036 * S],
    [L.rFurnace * 1.04, L.furnaceH - 0.016 * S],
    [L.rFurnace * 1.02, L.furnaceH + 0.008 * S],
    [0, L.furnaceH + 0.008 * S]
  ], 16, null, 28);
  const furnaceMesh = markNamedPart(makeMesh('alembic_furnace', furnaceGeo, matIron));
  furnaceMesh.position.set(L.boilerX, L.plinthTopY, L.boilerZ);
  animGroup.add(furnaceMesh);
  furnaceGeo.dispose();

  const hearthGeo = makeRecessedPanel(L.hearthW, L.hearthH, L.hearthD, 0.026 * S, 0.068 * S, 0.010 * S, { upAxis: '+z' });
  const hearthMesh = markNamedPart(makeMesh('furnace_hearth_box', hearthGeo, matIron));
  hearthMesh.position.set(L.boilerX, L.plinthTopY + L.hearthH * 0.52, L.hearthZ);
  animGroup.add(hearthMesh);
  hearthGeo.dispose();

  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  for (const [idx, ex, ey, ez] of [[1, -0.026, -0.028, 0.002], [2, 0.024, -0.030, -0.004], [3, 0.0, -0.018, 0.008]]) {
    const emb = makeMesh(`hearth_ember_${idx}`, emberGeo, matEmber, false);
    emb.position.set(L.boilerX + ex * S, L.plinthTopY + L.hearthH * 0.52 + ey * S, L.hearthZ + ez * S);
    emb.rotation.set(0.4 * idx, 0.8 * idx, 0.25 * idx);
    animGroup.add(emb);
  }
  emberGeo.dispose();

  // Articulated Hinged Firebox Door (door_l_pivot at -X edge, opens outward with negative Y)
  const doorPivot = markNamedPart(mountPivotAtLocal(
    'door_l_pivot', animGroup,
    [L.boilerX - L.hearthW * 0.5 + 0.018 * S, L.plinthTopY + L.hearthH * 0.52, L.hearthFrontZ],
    {
      role: 'furnace_door',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-110, 0] },
      defaultOpenRatio: openAmount
    }
  ));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.45, 0] });

  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hearthW - 0.028 * S, L.hearthH - 0.026 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const doorPanel = makeMesh('furnace_door_panel', doorPanelGeo, matBrass);
  doorPanel.position.set((L.hearthW - 0.036 * S) * 0.5, 0, 0.009 * S);
  doorOffset.add(doorPanel);
  doorPanelGeo.dispose();

  const doorKnobGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  const doorKnob = makeMesh('furnace_door_knob', doorKnobGeo, matCopper);
  doorKnob.position.set(L.hearthW - 0.052 * S, 0, 0.024 * S);
  doorOffset.add(doorKnob);
  doorKnobGeo.dispose();

  // Brass Cradle Ring & 4 Forged Struts supporting the Cucurbit Flask
  const cradleRingGeo = new THREE.TorusGeometry(L.rBoiler * 0.86, 0.015 * S, 8, 20);
  const cradleRing = makeMesh('boiler_cradle_ring', cradleRingGeo, matBrass);
  cradleRing.rotation.x = Math.PI * 0.5;
  cradleRing.position.set(L.boilerX, L.boilerCenterY - L.rBoiler * 0.42, L.boilerZ);
  animGroup.add(cradleRing);
  cradleRingGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    makeStrutBetween(
      `boiler_cradle_strut_${i + 1}`,
      [L.boilerX + ca * L.rFurnace * 0.92, L.plinthTopY + L.furnaceH - 0.015 * S, L.boilerZ + sa * L.rFurnace * 0.92],
      [L.boilerX + ca * L.rBoiler * 0.86, L.boilerCenterY - L.rBoiler * 0.42, L.boilerZ + sa * L.rBoiler * 0.86],
      [0.012 * S, 0.011 * S],
      matIron,
      { embed: 0.014 * S, parent: animGroup }
    );
  }

  // 3. Glass Cucurbit Boiling Flask & Glowing Elixir Core (core_pivot)
  const cucurbitGeo = makeLatheProfile([
    [0, -L.rBoiler * 0.96],
    [L.rBoiler * 0.52, -L.rBoiler * 0.92],
    [L.rBoiler * 0.92, -L.rBoiler * 0.52],
    [L.rBoiler * 1.00, -L.rBoiler * 0.08],
    [L.rBoiler * 0.86, L.rBoiler * 0.48],
    [L.rBoiler * 0.46, L.rBoiler * 0.88],
    [L.rBoiler * 0.42, L.rBoiler * 1.08],
    [0, L.rBoiler * 1.08]
  ], 20);
  const cucurbitMesh = markNamedPart(makeMesh('cucurbit_flask_glass', cucurbitGeo, matGlass, false));
  cucurbitMesh.position.set(L.boilerX, L.boilerCenterY, L.boilerZ);
  animGroup.add(cucurbitMesh);
  cucurbitGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.boilerX, L.boilerCenterY - 0.015 * S, L.boilerZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.85 }
  }));

  const elixirGeo = makeLatheProfile([
    [0, -L.rBoiler * 0.80],
    [L.rBoiler * 0.48, -L.rBoiler * 0.76],
    [L.rBoiler * 0.84, -L.rBoiler * 0.36],
    [L.rBoiler * 0.86, 0.02 * S],
    [L.rBoiler * 0.78, 0.06 * S],
    [0, 0.06 * S]
  ], 18);
  const elixirMesh = makeMesh('boiling_elixir_liquid', elixirGeo, matElixir, false);
  corePivot.add(elixirMesh);
  elixirGeo.dispose();

  const bubbleGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  for (const [bi, bx, by, bz, bs] of [[1, -0.045, 0.085, 0.025, 1.0], [2, 0.038, 0.105, -0.022, 0.82], [3, 0.008, 0.072, 0.042, 0.68]]) {
    const bub = makeMesh(`elixir_bubble_${bi}`, bubbleGeo, matElixir, false);
    bub.position.set(bx * S, by * S, bz * S);
    bub.scale.setScalar(bs);
    corePivot.add(bub);
  }
  bubbleGeo.dispose();

  // Equatorial Brass Girdle & Neck Clamp Collar
  const girdleGeo = new THREE.TorusGeometry(L.rBoiler * 1.005, 0.013 * S, 8, 22);
  const girdleMesh = makeMesh('boiler_girdle_band', girdleGeo, matBrass);
  girdleMesh.rotation.x = Math.PI * 0.5;
  girdleMesh.position.set(L.boilerX, L.boilerCenterY - 0.01 * S, L.boilerZ);
  animGroup.add(girdleMesh);
  girdleGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, -0.024 * S],
    [L.rBoiler * 0.54, -0.024 * S],
    [L.rBoiler * 0.58, -0.008 * S],
    [L.rBoiler * 0.58, 0.026 * S],
    [L.rBoiler * 0.52, 0.038 * S],
    [0, 0.038 * S]
  ], 16, null, 28);
  const collarMesh = markNamedPart(makeMesh('alembic_neck_collar', collarGeo, matBrass));
  collarMesh.position.set(L.boilerX, L.collarY, L.boilerZ);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 4. Hammered Copper Alembic Dome (Helm) & Finial Spire
  const domeGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rDome * 0.64, -0.012 * S],
    [L.rDome * 0.94, 0.035 * S],
    [L.rDome * 1.04, 0.095 * S],
    [L.rDome * 0.88, 0.165 * S],
    [L.rDome * 0.42, 0.215 * S],
    [L.rDome * 0.24, 0.235 * S],
    [0, 0.242 * S]
  ], 20);
  const domeMesh = markNamedPart(makeMesh('alembic_dome_helm', domeGeo, matCopper));
  domeMesh.position.set(L.boilerX, L.domeBaseY, L.boilerZ);
  animGroup.add(domeMesh);
  domeGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.032 * S, -0.012 * S],
    [0.024 * S, 0.022 * S],
    [0.036 * S, 0.052 * S],
    [0.014 * S, 0.088 * S],
    [0.006 * S, 0.118 * S],
    [0, 0.124 * S]
  ], 12);
  const finialMesh = makeMesh('alembic_dome_finial', finialGeo, matBrass);
  finialMesh.position.set(L.boilerX, L.domeTopY, L.boilerZ);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  // 5. Pressure Gauge (Circular Decal) & Interactive Steam Valve (lever_pivot)
  const gaugeStemStart = [L.boilerX - L.rDome * 0.72, L.domeBaseY + 0.085 * S, L.boilerZ + 0.045 * S];
  const gaugeCenter = [L.boilerX - L.rDome * 1.15, L.domeBaseY + 0.125 * S, L.boilerZ + 0.085 * S];
  makeStrutBetween('pressure_gauge_stem', gaugeStemStart, gaugeCenter, [0.013 * S, 0.012 * S], matBrass, { embed: 0.014 * S, parent: animGroup });

  const gaugeBezelGeo = makeLatheProfile([
    [0, -0.018 * S],
    [L.rGauge * 0.92, -0.018 * S],
    [L.rGauge * 1.00, -0.008 * S],
    [L.rGauge * 1.00, 0.016 * S],
    [L.rGauge * 0.90, 0.020 * S],
    [0, 0.020 * S]
  ], 18, null, 28);
  gaugeBezelGeo.rotateX(Math.PI * 0.5);
  const gaugeBezel = markNamedPart(makeMesh('pressure_gauge_bezel', gaugeBezelGeo, matBrass));
  gaugeBezel.position.set(gaugeCenter[0], gaugeCenter[1], gaugeCenter[2]);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDial = makeCanvasDecal('mat_alembic_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#F6EDD9';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A3128';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
      ctx2d.strokeStyle = i >= 6 ? '#C93B4B' : '#2E2A26';
      ctx2d.lineWidth = i % 2 === 0 ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.72, cy + Math.sin(a) * r * 0.72);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.90, cy + Math.sin(a) * r * 0.90);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.56, cy - r * 0.36);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3A3128';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.08 });
  mountSurfaceDecal('alembic_gauge_dial', gaugeBezel, matGaugeDial, [L.rGauge * 1.58, L.rGauge * 1.58], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Articulated Steam-Release Valve Lever (lever_pivot) on the Brass Neck Collar
  const valvePos = [L.boilerX + 0.025 * S, L.collarY + 0.008 * S, L.boilerZ + L.rBoiler * 0.58];
  const valveHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, 0.036 * S, 0.008 * S, 1, 2.6));
  const valveHub = makeMesh('steam_valve_housing', valveHubGeo, matIron);
  valveHub.position.set(valvePos[0], valvePos[1], valvePos[2]);
  animGroup.add(valveHub);
  valveHubGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [valvePos[0], valvePos[1], valvePos[2] + 0.016 * S], {
    role: 'steam_valve_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-50, 50] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [openAmount * 0.72, 0, 0] });

  makeStrutBetween('valve_lever_arm', [0, 0, 0], [0, 0.072 * S, 0.048 * S], [0.009 * S, 0.008 * S], matBrass, { embed: 0.010 * S, parent: leverOffset });
  const gripGeo = makeLatheProfile([
    [0, -0.022 * S],
    [0.016 * S, -0.018 * S],
    [0.020 * S, 0],
    [0.016 * S, 0.018 * S],
    [0, 0.022 * S]
  ], 10);
  gripGeo.rotateZ(Math.PI * 0.5);
  const leverGrip = makeMesh('valve_lever_grip', gripGeo, matWood);
  leverGrip.position.set(0, 0.072 * S, 0.048 * S);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  // 6. Swan-Neck Vapor Pipe & Optional Helical Cooling Coil Assembly
  if (hasCoolingCoil) {
    const swanPoints = [
      [L.boilerX + L.rDome * 0.56, L.domeBaseY + 0.14 * S, L.boilerZ],
      [L.boilerX + L.rDome * 1.12, L.domeTopY + 0.065 * S, L.boilerZ],
      [(L.boilerX + L.receiverX) * 0.5, L.domeTopY + 0.095 * S, (L.boilerZ + L.receiverZ) * 0.5],
      [L.receiverX - 0.035 * S, L.domeTopY + 0.055 * S, L.receiverZ],
      [L.receiverX, L.coilTopY + 0.012 * S, L.receiverZ]
    ];
    const swanGeo = makeTaperedTube(swanPoints, [0.028 * S, 0.024 * S, 0.021 * S, 0.019 * S, 0.018 * S], 24, 10);
    const swanMesh = markNamedPart(makeMesh('alembic_swan_neck', swanGeo, matCopper));
    animGroup.add(swanMesh);
    swanGeo.dispose();

    // Condenser Jacket Glass + Top/Bottom Brass Caps
    const jacketH = L.coilTopY - L.coilBotY;
    const capGeo = makeLatheProfile([
      [0, -0.016 * S],
      [L.rCoilJacket * 1.14, -0.016 * S],
      [L.rCoilJacket * 1.18, 0],
      [L.rCoilJacket * 1.10, 0.016 * S],
      [0, 0.016 * S]
    ], 16, null, 28);
    const topCap = makeMesh('condenser_top_cap', capGeo, matBrass);
    topCap.position.set(L.receiverX, L.coilTopY, L.receiverZ);
    animGroup.add(topCap);
    const botCap = makeMesh('condenser_bot_cap', capGeo, matBrass);
    botCap.position.set(L.receiverX, L.coilBotY, L.receiverZ);
    animGroup.add(botCap);
    capGeo.dispose();

    const jacketGeo = makeLatheProfile([
      [0, 0],
      [L.rCoilJacket, 0],
      [L.rCoilJacket, jacketH],
      [0, jacketH]
    ], 18);
    const jacketMesh = markNamedPart(makeMesh('condenser_jacket_glass', jacketGeo, matGlass, false));
    jacketMesh.position.set(L.receiverX, L.coilBotY, L.receiverZ);
    animGroup.add(jacketMesh);
    jacketGeo.dispose();

    // Helical Copper Cooling Coil inside Jacket
    const coilPts = [];
    const turns = 3.5;
    const steps = 36;
    const rHelix = L.rCoilJacket * 0.56;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const ang = t * Math.PI * 2 * turns;
      const rr = (i === 0 || i === steps) ? 0.0 : rHelix;
      const py = L.coilTopY - t * (jacketH + 0.045 * S);
      coilPts.push([L.receiverX + Math.cos(ang) * rr, py, L.receiverZ + Math.sin(ang) * rr]);
    }
    const coilGeo = makeTaperedTube(coilPts, 0.011 * S, 48, 8);
    const coilMesh = markNamedPart(makeMesh('condenser_cooling_coil', coilGeo, matCopper));
    animGroup.add(coilMesh);
    coilGeo.dispose();

    // Rear Brass Support Pillar & Cross-Arms anchoring Condenser Jacket to Plinth
    const postZ = -L.baseD * 0.30;
    makeStrutBetween(
      'condenser_support_pillar',
      [L.receiverX, L.plinthTopY - 0.012 * S, postZ],
      [L.receiverX, L.coilTopY + 0.025 * S, postZ],
      [0.016 * S, 0.014 * S],
      matIron,
      { embed: 0.012 * S, parent: animGroup }
    );
    makeStrutBetween(
      'condenser_brace_top',
      [L.receiverX, L.coilTopY, postZ],
      [L.receiverX, L.coilTopY, L.receiverZ],
      0.011 * S,
      matBrass,
      { embed: 0.012 * S, parent: animGroup }
    );
    makeStrutBetween(
      'condenser_brace_bot',
      [L.receiverX, L.coilBotY, postZ],
      [L.receiverX, L.coilBotY, L.receiverZ],
      0.011 * S,
      matBrass,
      { embed: 0.012 * S, parent: animGroup }
    );
  } else {
    // Sleek Medieval Retort Spout directly into Receiving Flask
    const retortPts = [
      [L.boilerX + L.rDome * 0.56, L.domeBaseY + 0.14 * S, L.boilerZ],
      [L.boilerX + L.rDome * 1.25, L.domeTopY + 0.04 * S, L.boilerZ],
      [(L.boilerX + L.receiverX) * 0.5 + 0.05 * S, L.domeBaseY + 0.11 * S, (L.boilerZ + L.receiverZ) * 0.5],
      [L.receiverX - 0.025 * S, L.receiverNeckY + 0.065 * S, L.receiverZ],
      [L.receiverX, L.receiverNeckY - 0.018 * S, L.receiverZ]
    ];
    const retortGeo = makeTaperedTube(retortPts, [0.028 * S, 0.022 * S, 0.018 * S, 0.015 * S, 0.013 * S], 22, 10);
    const retortMesh = markNamedPart(makeMesh('alembic_retort_spout', retortGeo, matCopper));
    animGroup.add(retortMesh);
    retortGeo.dispose();

    makeStrutBetween(
      'retort_support_brace',
      [L.boilerX + L.rBoiler * 0.52, L.collarY, L.boilerZ],
      [(L.boilerX + L.receiverX) * 0.5 + 0.04 * S, L.domeBaseY + 0.11 * S, (L.boilerZ + L.receiverZ) * 0.5],
      0.010 * S,
      matBrass,
      { embed: 0.012 * S, parent: animGroup }
    );
  }

  // 7. Receiving Flask, Brass Stand & Distilled Elixir
  const recStandGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rReceiver * 0.96, -0.012 * S],
    [L.rReceiver * 0.88, 0.022 * S],
    [L.rReceiver * 0.68, L.receiverStandH * 0.62],
    [L.rReceiver * 0.86, L.receiverStandH + 0.012 * S],
    [0, L.receiverStandH + 0.012 * S]
  ], 16, null, 28);
  const recStand = makeMesh('receiver_brass_stand', recStandGeo, matBrass);
  recStand.position.set(L.receiverX, L.plinthTopY, L.receiverZ);
  animGroup.add(recStand);
  recStandGeo.dispose();

  const recGlassGeo = makeLatheProfile([
    [0, -L.rReceiver * 0.92],
    [L.rReceiver * 0.62, -L.rReceiver * 0.86],
    [L.rReceiver * 1.00, -L.rReceiver * 0.25],
    [L.rReceiver * 0.86, L.rReceiver * 0.38],
    [L.rReceiver * 0.36, L.rReceiver * 0.92],
    [L.rReceiver * 0.34, L.rReceiver * 1.24],
    [0, L.rReceiver * 1.24]
  ], 18);
  const recGlass = markNamedPart(makeMesh('receiver_flask_glass', recGlassGeo, matGlass, false));
  recGlass.position.set(L.receiverX, L.receiverCenterY, L.receiverZ);
  animGroup.add(recGlass);
  recGlassGeo.dispose();

  const recElixirGeo = makeLatheProfile([
    [0, -L.rReceiver * 0.78],
    [L.rReceiver * 0.56, -L.rReceiver * 0.72],
    [L.rReceiver * 0.84, -L.rReceiver * 0.22],
    [L.rReceiver * 0.76, 0.008 * S],
    [0, 0.008 * S]
  ], 16);
  const recElixir = makeMesh('receiver_elixir_pool', recElixirGeo, matElixir, false);
  recElixir.position.set(L.receiverX, L.receiverCenterY, L.receiverZ);
  animGroup.add(recElixir);
  recElixirGeo.dispose();

  const recCollarGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rReceiver * 0.44, -0.014 * S],
    [L.rReceiver * 0.48, 0.008 * S],
    [L.rReceiver * 0.42, 0.024 * S],
    [0, 0.024 * S]
  ], 14, null, 28);
  const recCollar = makeMesh('receiver_neck_collar', recCollarGeo, matCork);
  recCollar.position.set(L.receiverX, L.receiverNeckY, L.receiverZ);
  animGroup.add(recCollar);
  recCollarGeo.dispose();

  // 8. Optional Reagent Vials & Wooden Rack (reagentVialCount: 0..3)
  if (reagentVialCount > 0) {
    const rackW = (reagentVialCount * (L.rVial * 2.55) + 0.045 * S);
    const rackX = L.receiverX + 0.04 * S;
    const rackZ = L.baseD * 0.34;
    const rackGeo = bakeConvexEdgeHighlight(makeRoundedBox(rackW, 0.024 * S, 0.088 * S, 0.006 * S, 1, 2.6));
    const rackMesh = markNamedPart(makeMesh('reagent_vial_rack', rackGeo, matWood));
    rackMesh.position.set(rackX, L.plinthTopY + 0.008 * S, rackZ);
    animGroup.add(rackMesh);
    rackGeo.dispose();

    const vialBodyGeo = makeLatheProfile([
      [0, 0],
      [L.rVial * 0.92, 0.005 * S],
      [L.rVial * 1.00, 0.048 * S],
      [L.rVial * 0.56, 0.072 * S],
      [L.rVial * 0.52, 0.095 * S],
      [0, 0.095 * S]
    ], 12);
    const vialLiqGeo = makeLatheProfile([
      [0, 0.008 * S],
      [L.rVial * 0.78, 0.012 * S],
      [L.rVial * 0.80, 0.046 * S],
      [0, 0.046 * S]
    ], 10);
    const vialCorkGeo = makeLatheProfile([
      [0, 0],
      [L.rVial * 0.44, 0],
      [L.rVial * 0.54, 0.022 * S],
      [0, 0.022 * S]
    ], 10);

    const stepX = L.rVial * 2.55;
    for (let i = 0; i < reagentVialCount; i++) {
      const vx = rackX + (i - (reagentVialCount - 1) * 0.5) * stepX;
      const tilt = (rand() - 0.5) * 0.05;
      const vGlass = makeMesh(`reagent_vial_glass_${i + 1}`, vialBodyGeo, matGlass, false);
      vGlass.position.set(vx, L.plinthTopY + 0.016 * S, rackZ);
      vGlass.rotation.z = tilt;
      animGroup.add(vGlass);

      const vLiq = makeMesh(`reagent_vial_liquid_${i + 1}`, vialLiqGeo, i % 2 === 0 ? matElixir : matVialAlt, false);
      vLiq.position.set(vx, L.plinthTopY + 0.016 * S, rackZ);
      vLiq.rotation.z = tilt;
      animGroup.add(vLiq);

      const vCork = makeMesh(`reagent_vial_cork_${i + 1}`, vialCorkGeo, matCork);
      vCork.position.set(vx, L.plinthTopY + 0.104 * S, rackZ);
      vCork.rotation.z = tilt;
      animGroup.add(vCork);
    }
    vialBodyGeo.dispose(); vialLiqGeo.dispose(); vialCorkGeo.dispose();
  }
  rivetGeo.dispose();

  // 9. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [L.boilerX, L.plinthTopY + L.hearthH * 0.45, L.hearthZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.receiverX + 0.04 * S, L.plinthTopY + 0.02 * S, L.baseD * 0.34], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [L.boilerX, L.domeTopY + 0.125 * S, L.boilerZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_alembic_bench',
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