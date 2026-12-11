// Asset: pottery_kiln | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Artisan domed beehive pottery kiln with recessed firing chamber, hinged iron door, sliding ash drawer, pyrometer dial, and optional drying rack.
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'pottery_kiln',
  name: 'Artisan Pottery Kiln',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['crafting', 'kiln', 'pottery', 'ceramics', 'furnace', 'workshop', 'artisan'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed firing chamber for unfired clay vessels or glowing ember VFX',
    top_stack: 'Upper kiln ledge or chimney shelf for small workshop props',
    vfx_exhaust: 'Chimney flue crown for rising smoke, heat shimmer, or spark trails',
    slot_1: 'Artisan drying shelf or hearth ledge for freshly thrown pottery'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'terracotta_hearth',
      options: ['terracotta_hearth', 'stone_mason', 'celadon_studio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kilnWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.85,
      max: 1.30,
      step: 0.05
    },
    hasSideRack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    doorOpen: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      label: 'Terracotta Workshop Kiln',
      values: { colorway: 'terracotta_hearth', accentColor: '', kilnWidth: 1.05, hasSideRack: true, doorOpen: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Stone Kiln',
      values: { colorway: 'stone_mason', accentColor: '', kilnWidth: 0.85, hasSideRack: false, doorOpen: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Celadon Master Kiln',
      values: { colorway: 'celadon_studio', accentColor: '', kilnWidth: 1.30, hasSideRack: true, doorOpen: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight High-Fire Kiln',
      values: { colorway: 'terracotta_hearth', accentColor: '#FF6B2B', kilnWidth: 1.10, hasSideRack: true, doorOpen: 0.60, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Arcane Glaze Kiln',
      values: { colorway: 'stone_mason', accentColor: '#00E5FF', kilnWidth: 1.15, hasSideRack: false, doorOpen: 0.50, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'potters_kick_wheel',
    'glazed_ceramic_vase_set',
    'artisan_clay_worktable',
    'firewood_chopping_block'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terracotta_hearth', 'stone_mason', 'celadon_studio'], 'terracotta_hearth');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kilnWidth = clamp(options.kilnWidth, 0.85, 1.30, 1.05);
  const hasSideRack = options.hasSideRack !== undefined ? Boolean(options.hasSideRack) : true;
  const doorOpen = clamp(options.doorOpen, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, kilnWidth, hasSideRack, doorOpen, nightMode, scale: scaleVal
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
    terracotta_hearth: {
      brick: '#B65D3D',
      brickTrim: '#8E432A',
      plinth: '#6E747E',
      iron: '#39404A',
      brass: '#D4A24C',
      wood: '#9C6B3F',
      clay: '#D2A679',
      glaze: '#2E7D7B',
      ember: '#FF8A2B'
    },
    stone_mason: {
      brick: '#7E8591',
      brickTrim: '#5B626E',
      plinth: '#4C525C',
      iron: '#2F353E',
      brass: '#C99B49',
      wood: '#7A5230',
      clay: '#C99B72',
      glaze: '#3A5E9E',
      ember: '#FF9E2C'
    },
    celadon_studio: {
      brick: '#C9B8A3',
      brickTrim: '#9F8B74',
      plinth: '#686D73',
      iron: '#3E4652',
      brass: '#DFB158',
      wood: '#8D5F36',
      clay: '#DFC5A4',
      glaze: '#5FA88E',
      ember: '#FF7833'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.terracotta_hearth;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.7, 2.45);
  const plinthW = kilnWidth * S;
  const plinthD = kilnWidth * 0.96 * S;
  const plinthH = 0.24 * S;
  const hearthH = 0.07 * S;
  const hearthY = plinthH + hearthH;
  const rDome = kilnWidth * 0.43 * S;
  const domeH = 0.94 * S;
  const domeTopY = hearthY + domeH;

  const portalW = rDome * 1.12;
  const portalH = 0.56 * S;
  const portalD = 0.30 * S;
  const portalBorder = 0.068 * S;
  const portalRecess = 0.22 * S;
  const portalCenterY = hearthY + portalH * 0.5 - 0.01 * S;
  const portalFrontZ = rDome * 0.84 + portalD * 0.5;

  const rChimney = 0.145 * S;
  const chimneyH = 0.62 * S;
  const chimneyZ = -rDome * 0.26;
  const chimneyBaseY = domeTopY - 0.14 * S;
  const chimneyTopY = chimneyBaseY + chimneyH;

  const rackW = 0.46 * S;
  const rackD = 0.62 * S;
  const rackH = 0.70 * S;
  const rackX = plinthW * 0.5 + rackW * 0.5 + 0.045 * S;

  const L = strictLayout({
    S, smooth, hasSideRack,
    plinthW, plinthD, plinthH, hearthH, hearthY,
    rDome, domeH, domeTopY,
    portalW, portalH, portalD, portalBorder, portalRecess, portalCenterY, portalFrontZ,
    rChimney, chimneyH, chimneyZ, chimneyBaseY, chimneyTopY,
    rackW, rackD, rackH, rackX
  });

  const matBrick = makeMat('mat_kiln_brick', 'stone_mineral', {
    color: pal.brick, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matBrickTrim = makeMat('mat_kiln_brick_trim', 'stone_mineral', {
    color: pal.brickTrim, roughness: 0.86, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matPlinth = makeMat('mat_kiln_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_kiln_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.55, hdrMetalness: 0.86, microKind: 'metal'
  });
  const matBrass = makeMat('mat_kiln_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_kiln_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matClay = makeMat('mat_kiln_clay', 'primary_surface', {
    color: pal.clay, roughness: 0.54, metalness: 0.02
  });
  const matGlaze = makeMat('mat_kiln_glaze', 'secondary_trim', {
    color: pal.glaze, roughness: 0.14, metalness: 0.08, clearcoat: 0.65, clearcoatRoughness: 0.14
  });
  const matEmber = makeMat('mat_kiln_ember', 'emissive_core', {
    color: emberHex, roughness: 0.22, metalness: 0.05,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.45,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terracotta_hearth;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_kiln_brick) matByName.mat_kiln_brick.color.set(p.brick);
    if (matByName.mat_kiln_brick_trim) matByName.mat_kiln_brick_trim.color.set(p.brickTrim);
    if (matByName.mat_kiln_plinth) matByName.mat_kiln_plinth.color.set(p.plinth);
    if (matByName.mat_kiln_iron) matByName.mat_kiln_iron.color.set(p.iron);
    if (matByName.mat_kiln_brass) matByName.mat_kiln_brass.color.set(p.brass);
    if (matByName.mat_kiln_wood) matByName.mat_kiln_wood.color.set(p.wood);
    if (matByName.mat_kiln_clay) matByName.mat_kiln_clay.color.set(p.clay);
    if (matByName.mat_kiln_glaze) matByName.mat_kiln_glaze.color.set(p.glaze);
    if (matByName.mat_kiln_ember) {
      matByName.mat_kiln_ember.color.set(eHex);
      setDayEmissive(matByName.mat_kiln_ember, eHex, 0.45);
      setNightEmissive(matByName.mat_kiln_ember, eHex, 1.65);
    }
  });

  // 1. Stepped Stone Plinth & Hearth Slab
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, 2, L.smooth, 0.96));
  const plinthMesh = markNamedPart(makeMesh('kiln_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const hearthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.94, L.hearthH, L.plinthD * 0.94, 0.016 * S, 2, L.smooth));
  const hearthMesh = markNamedPart(makeMesh('kiln_hearth_slab', hearthGeo, matBrickTrim));
  hearthMesh.position.set(0, L.plinthH + L.hearthH * 0.5, 0);
  animGroup.add(hearthMesh);
  hearthGeo.dispose();

  const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.plinthH + 0.012 * S, 0.11 * S, 0.014 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const quoin = makeMesh(`plinth_quoin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, matPlinth);
      quoin.position.set(sx * (L.plinthW * 0.5 - 0.042 * S), L.plinthH * 0.5, sz * (L.plinthD * 0.5 - 0.042 * S));
      animGroup.add(quoin);
    }
  }
  quoinGeo.dispose();

  // Sliding Ash Drawer in Lower Plinth
  const ashPivot = markNamedPart(mountPivotAtLocal('ash_drawer_pivot', animGroup, [0, L.plinthH * 0.46, L.plinthD * 0.5 - 0.01 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.16 * S] },
    defaultOpenRatio: 0
  }));
  const ashOffset = makeOffsetGroup(ashPivot, 'ash_drawer_offset', { pos: [0, 0, doorOpen * 0.05 * S] });
  const ashFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.12 * S, 0.045 * S, 0.010 * S, 1, 2.8));
  const ashFront = makeMesh('ash_drawer_front', ashFrontGeo, matIron);
  ashFront.position.set(0, 0, 0.012 * S);
  ashOffset.add(ashFront);
  ashFrontGeo.dispose();

  const ashHandleGeo = makeTaperedTube([[-0.06 * S, 0, 0.025 * S], [-0.04 * S, 0, 0.065 * S], [0.04 * S, 0, 0.065 * S], [0.06 * S, 0, 0.025 * S]], 0.011 * S, 10, 8);
  const ashHandle = makeMesh('ash_drawer_handle', ashHandleGeo, matBrass);
  ashOffset.add(ashHandle);
  ashHandleGeo.dispose();

  // 2. Primary Domed Beehive Kiln Body
  const domeProfile = [
    [0, 0],
    [L.rDome * 1.03, 0],
    [L.rDome * 1.04, L.domeH * 0.08],
    [L.rDome * 0.99, L.domeH * 0.24],
    [L.rDome * 1.01, L.domeH * 0.44],
    [L.rDome * 0.96, L.domeH * 0.62],
    [L.rDome * 0.84, L.domeH * 0.78],
    [L.rDome * 0.62, L.domeH * 0.91],
    [L.rDome * 0.34, L.domeH * 0.98],
    [0, L.domeH]
  ];
  const domeGeo = makeLatheProfile(domeProfile, 24, null, 28);
  const domeMesh = markNamedPart(makeMesh('kiln_dome', domeGeo, matBrick));
  domeMesh.position.set(0, L.hearthY - 0.015 * S, 0);
  animGroup.add(domeMesh);
  domeGeo.dispose();

  // Forged Iron Tension Bands + Turnbuckle Lugs
  const bandSpecs = [
    { id: 1, yFrac: 0.22, rMul: 1.015 },
    { id: 2, yFrac: 0.48, rMul: 1.015 },
    { id: 3, yFrac: 0.72, rMul: 0.905 }
  ];
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.058 * S, 0.072 * S, 0.008 * S, 1, 2.8));
  const rRivet = 0.011 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const b of bandSpecs) {
    const rBand = L.rDome * b.rMul;
    const bandY = L.hearthY + L.domeH * b.yFrac;
    const bandGeo = new THREE.TorusGeometry(rBand, 0.018 * S, 8, 28);
    const band = markNamedPart(makeMesh(`kiln_iron_band_${b.id}`, bandGeo, matIron));
    band.rotation.x = Math.PI * 0.5;
    band.position.set(0, bandY, 0);
    animGroup.add(band);
    bandGeo.dispose();

    for (const ang of [Math.PI * 0.5, -Math.PI * 0.5, Math.PI]) {
      const lx = Math.sin(ang) * (rBand + 0.012 * S);
      const lz = Math.cos(ang) * (rBand + 0.012 * S);
      const lug = makeMesh(`band_lug_${b.id}_${Math.round((ang + 4) * 10)}`, lugGeo, matBrass);
      lug.position.set(lx, bandY, lz);
      lug.rotation.y = ang;
      animGroup.add(lug);
    }
  }
  lugGeo.dispose();

  // Masonry Brick Shoulder Accents (with organic micro-tilts)
  const brickAccGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.052 * S, 0.048 * S, 0.008 * S, 1, 2.6));
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + 0.35;
    if (Math.abs(Math.sin(ang)) < 0.45 && Math.cos(ang) > 0.5) continue;
    const br = makeMesh(`dome_brick_accent_${i + 1}`, brickAccGeo, matBrickTrim);
    const rPlace = L.rDome * 0.99;
    br.position.set(Math.sin(ang) * rPlace, L.hearthY + L.domeH * (0.34 + (i % 2) * 0.24), Math.cos(ang) * rPlace);
    br.rotation.set((rand() - 0.5) * 0.06, ang, (rand() - 0.5) * 0.06);
    animGroup.add(br);
  }
  brickAccGeo.dispose();

  // Rear Stoking Buttress & Iron Damper Lever (back_34 detail)
  const rearButtressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.46 * S, 0.16 * S, 0.018 * S, 2, L.smooth, 0.85));
  const rearButtress = markNamedPart(makeMesh('kiln_rear_buttress', rearButtressGeo, matBrickTrim));
  rearButtress.position.set(0, L.hearthY + 0.22 * S, -L.rDome * 0.94);
  animGroup.add(rearButtress);
  rearButtressGeo.dispose();

  const damperPivot = markNamedPart(mountPivotAtLocal('damper_pivot', animGroup, [0, L.hearthY + 0.36 * S, -L.rDome * 1.03], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-45, 45] }
  }));
  const damperRodGeo = makeTaperedTube([[0, 0, 0], [0.16 * S, 0.08 * S, -0.02 * S]], [0.014 * S, 0.010 * S], 8, 8);
  const damperRod = makeMesh('damper_lever_rod', damperRodGeo, matIron);
  damperPivot.add(damperRod);
  damperRodGeo.dispose();
  const damperKnob = makeMesh('damper_lever_knob', new THREE.SphereGeometry(0.024 * S, 10, 8), matBrass);
  damperKnob.position.set(0.16 * S, 0.08 * S, -0.02 * S);
  damperPivot.add(damperKnob);

  // 3. Recessed Firing Chamber Portal (+Z Front)
  const portalGeo = makeRecessedPanel(L.portalW, L.portalH, L.portalD, L.portalBorder, L.portalRecess, 0.018 * S, { face: '+z' });
  const portalMesh = markNamedPart(makeMesh('firebox_portal', portalGeo, matBrickTrim));
  portalMesh.position.set(0, L.portalCenterY, L.portalFrontZ - L.portalD * 0.5);
  animGroup.add(portalMesh);
  portalGeo.dispose();

  // Arched Masonry Lintel Crown over Portal
  const lintelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.portalW + 0.07 * S, 0.078 * S, L.portalD + 0.04 * S, 0.018 * S, 2, L.smooth));
  const lintelMesh = markNamedPart(makeMesh('firebox_lintel', lintelGeo, matPlinth));
  lintelMesh.position.set(0, L.portalCenterY + L.portalH * 0.5 + 0.026 * S, L.portalFrontZ - L.portalD * 0.5 + 0.01 * S);
  animGroup.add(lintelMesh);
  lintelGeo.dispose();

  const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.115 * S, 0.07 * S, 0.012 * S, 1, 2.6, 1.18));
  const keystone = makeMesh('firebox_keystone', keystoneGeo, matBrick);
  keystone.position.set(0, L.portalCenterY + L.portalH * 0.5 + 0.032 * S, L.portalFrontZ + 0.014 * S);
  animGroup.add(keystone);
  keystoneGeo.dispose();

  // Interior Glowing Ember Bed & Firing Pottery
  const chamberFloorY = L.portalCenterY - L.portalH * 0.5 + L.portalBorder;
  const chamberMidZ = L.portalFrontZ - L.portalRecess * 0.52;

  const emberBedGeo = makeSmoothBlob(0.15 * S, {
    wSeg: 12, hSeg: 8, amp: 0.10, freq: 3.2, scaleX: 1.25, scaleY: 0.24, scaleZ: 0.72, seed: 19
  });
  const emberBed = markNamedPart(makeMesh('firebox_ember_bed', emberBedGeo, matEmber, false));
  emberBed.position.set(0, chamberFloorY + 0.022 * S, chamberMidZ);
  animGroup.add(emberBed);
  emberBedGeo.dispose();

  const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)));
  for (const [ci, cx, cz] of [[1, -0.09, 0.03], [2, 0.08, 0.02], [3, -0.01, 0.05]]) {
    const coal = makeMesh(`firebox_coal_${ci}`, coalGeo, matEmber, false);
    coal.position.set(cx * S, chamberFloorY + 0.036 * S, chamberMidZ + cz * S);
    coal.rotation.set(0.4 * ci, 0.8 * ci, 0.2 * ci);
    animGroup.add(coal);
  }
  coalGeo.dispose();

  const kilnShelfGeo = makeRoundedBox(L.portalW - L.portalBorder * 2.4, 0.028 * S, 0.16 * S, 0.006 * S, 1, 2.8);
  const kilnShelf = makeMesh('chamber_kiln_shelf', kilnShelfGeo, matPlinth);
  kilnShelf.position.set(0, chamberFloorY + 0.088 * S, chamberMidZ - 0.01 * S);
  animGroup.add(kilnShelf);
  kilnShelfGeo.dispose();

  const vaseProfile = [
    [0, 0], [0.055 * S, 0], [0.082 * S, 0.07 * S], [0.076 * S, 0.14 * S],
    [0.042 * S, 0.19 * S], [0.052 * S, 0.23 * S], [0.040 * S, 0.235 * S], [0, 0.22 * S]
  ];
  const firingVaseGeo = makeLatheProfile(vaseProfile, 16, null, 24);
  const firingVase = markNamedPart(makeMesh('firing_pot_main', firingVaseGeo, matGlaze));
  firingVase.position.set(-0.045 * S, chamberFloorY + 0.098 * S, chamberMidZ - 0.015 * S);
  animGroup.add(firingVase);
  firingVaseGeo.dispose();

  const bowlProfile = [
    [0, 0], [0.042 * S, 0], [0.068 * S, 0.045 * S], [0.072 * S, 0.078 * S],
    [0.060 * S, 0.080 * S], [0, 0.068 * S]
  ];
  const firingBowlGeo = makeLatheProfile(bowlProfile, 14, null, 24);
  const firingBowl = makeMesh('firing_pot_bowl', firingBowlGeo, matClay);
  firingBowl.position.set(0.082 * S, chamberFloorY + 0.098 * S, chamberMidZ + 0.005 * S);
  animGroup.add(firingBowl);
  firingBowlGeo.dispose();

  // 4. Hinged Forged Iron Firebox Door (Hinge on viewer-left -X, opens outward with -Y yaw)
  const doorW = L.portalW - L.portalBorder * 1.45;
  const doorH = L.portalH - L.portalBorder * 1.45;
  const doorHingeX = -doorW * 0.5 - 0.008 * S;
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, L.portalCenterY, L.portalFrontZ + 0.008 * S], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: doorOpen
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -doorOpen * 1.65, 0] });

  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, 0.036 * S, 0.012 * S, 2, 2.8));
  const doorPanel = markNamedPart(makeMesh('kiln_door_panel', doorPanelGeo, matIron));
  doorPanel.position.set(doorW * 0.5 + 0.008 * S, 0, 0.018 * S);
  doorOffset.add(doorPanel);
  doorPanelGeo.dispose();

  const doorPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW * 0.78, doorH * 0.76, 0.018 * S, 0.008 * S, 1, 2.8));
  const doorPlate = makeMesh('kiln_door_shield', doorPlateGeo, matIron);
  doorPlate.position.set(doorW * 0.5 + 0.008 * S, 0, 0.038 * S);
  doorOffset.add(doorPlate);
  doorPlateGeo.dispose();

  // Door Strap Hinges & Domed Brass Rivets
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW * 0.42, 0.044 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const hingePinGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.072 * S, 10);
  for (const [hi, hy] of [[1, doorH * 0.28], [2, -doorH * 0.28]]) {
    const strap = makeMesh(`door_strap_${hi}`, strapGeo, matBrass);
    strap.position.set(doorW * 0.22, hy, 0.044 * S);
    doorOffset.add(strap);

    const pin = makeMesh(`door_hinge_pin_${hi}`, hingePinGeo, matBrass);
    pin.position.set(0, hy, 0.012 * S);
    doorOffset.add(pin);

    const rv = makeMesh(`door_rivet_${hi}`, rivetGeo, matBrass);
    rv.position.set(doorW * 0.36, hy, 0.054 * S);
    doorOffset.add(rv);
  }
  strapGeo.dispose(); hingePinGeo.dispose(); rivetGeo.dispose();

  // Glowing Peephole on Door
  const peepRingGeo = new THREE.TorusGeometry(0.052 * S, 0.013 * S, 8, 16);
  const peepRing = makeMesh('door_peephole_ring', peepRingGeo, matBrass);
  peepRing.position.set(doorW * 0.52, doorH * 0.06, 0.052 * S);
  doorOffset.add(peepRing);
  peepRingGeo.dispose();

  const peepLensGeo = new THREE.CylinderGeometry(0.044 * S, 0.044 * S, 0.014 * S, 14);
  const peepLens = makeMesh('door_peephole_glow', peepLensGeo, matEmber, false);
  peepLens.rotation.x = Math.PI * 0.5;
  peepLens.position.set(doorW * 0.52, doorH * 0.06, 0.048 * S);
  doorOffset.add(peepLens);
  peepLensGeo.dispose();

  // Insulated Oak-Grip Door Latch Handle
  const handleBarGeo = makeTaperedTube([
    [doorW * 0.88, 0.065 * S, 0.036 * S],
    [doorW * 0.88, 0.055 * S, 0.095 * S],
    [doorW * 0.88, -0.055 * S, 0.095 * S],
    [doorW * 0.88, -0.065 * S, 0.036 * S]
  ], 0.012 * S, 12, 8);
  const handleBar = makeMesh('door_latch_bar', handleBarGeo, matBrass);
  doorOffset.add(handleBar);
  handleBarGeo.dispose();

  const handleGripGeo = makeLatheProfile([
    [0, -0.048 * S], [0.017 * S, -0.044 * S], [0.022 * S, 0], [0.017 * S, 0.044 * S], [0, 0.048 * S]
  ], 10);
  const handleGrip = makeMesh('door_latch_grip', handleGripGeo, matWood);
  handleGrip.position.set(doorW * 0.88, 0, 0.095 * S);
  doorOffset.add(handleGrip);
  handleGripGeo.dispose();

  // 5. Circular Brass Pyrometer Dial Gauge + Canvas Decal
  const rGauge = 0.078 * S;
  const gaugeBezelGeo = makeLatheProfile([
    [0, -0.022 * S], [rGauge, -0.022 * S], [rGauge * 1.04, 0.018 * S], [rGauge * 0.92, 0.024 * S], [0, 0.024 * S]
  ], 18);
  const gaugeBezel = markNamedPart(makeMesh('kiln_pyrometer_bezel', gaugeBezelGeo, matBrass));
  gaugeBezel.rotation.set(Math.PI * 0.5, 0, -0.32);
  gaugeBezel.position.set(L.rDome * 0.58, L.hearthY + L.domeH * 0.64, L.rDome * 0.68);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matPyroDial = makeCanvasDecal('mat_pyrometer_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#FFF5E1';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3B2F23';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D9432B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, -Math.PI * 0.25, Math.PI * 0.15);
    ctx2d.stroke();
    for (let t = 0; t <= 8; t++) {
      const a = Math.PI * 0.75 + (t / 8) * Math.PI * 1.5;
      ctx2d.strokeStyle = '#2E2A26';
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.66, cy + Math.sin(a) * rad * 0.66);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.86, cy + Math.sin(a) * rad * 0.86);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.56, cy - rad * 0.34);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3B2F23';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('1200C', cx, cy + rad * 0.54, rad * 1.15);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.08 });

  mountSurfaceDecal('kiln_pyrometer_face', gaugeBezel, matPyroDial, [rGauge * 1.65, rGauge * 1.65], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Brick Chimney Flue & Domed Rain Cowl
  const flueProfile = [
    [0, 0], [L.rChimney * 1.38, 0], [L.rChimney * 1.24, L.chimneyH * 0.16],
    [L.rChimney * 1.04, L.chimneyH * 0.78], [L.rChimney * 1.28, L.chimneyH * 0.86],
    [L.rChimney * 1.28, L.chimneyH * 0.96], [L.rChimney * 1.02, L.chimneyH], [0, L.chimneyH]
  ];
  const flueGeo = makeLatheProfile(flueProfile, 18, null, 24);
  const flueMesh = markNamedPart(makeMesh('kiln_chimney_flue', flueGeo, matBrick));
  flueMesh.position.set(0, L.chimneyBaseY, L.chimneyZ);
  animGroup.add(flueMesh);
  flueGeo.dispose();

  const flueCollarGeo = new THREE.TorusGeometry(L.rChimney * 1.14, 0.018 * S, 8, 20);
  const flueCollar = makeMesh('chimney_iron_collar', flueCollarGeo, matIron);
  flueCollar.rotation.x = Math.PI * 0.5;
  flueCollar.position.set(0, L.chimneyBaseY + L.chimneyH * 0.52, L.chimneyZ);
  animGroup.add(flueCollar);
  flueCollarGeo.dispose();

  const flueGlowGeo = new THREE.CylinderGeometry(L.rChimney * 0.72, L.rChimney * 0.72, 0.025 * S, 14);
  const flueGlow = makeMesh('chimney_heat_throat', flueGlowGeo, matEmber, false);
  flueGlow.position.set(0, L.chimneyTopY + 0.004 * S, L.chimneyZ);
  animGroup.add(flueGlow);
  flueGlowGeo.dispose();

  const cowlY = L.chimneyTopY + 0.12 * S;
  const cowlGeo = makeLatheProfile([
    [0, 0], [L.rChimney * 1.62, 0], [L.rChimney * 1.56, 0.032 * S],
    [L.rChimney * 0.88, 0.115 * S], [0, 0.145 * S]
  ], 18, null, 24);
  const cowlMesh = markNamedPart(makeMesh('chimney_rain_cowl', cowlGeo, matIron));
  cowlMesh.position.set(0, cowlY, L.chimneyZ);
  animGroup.add(cowlMesh);
  cowlGeo.dispose();

  for (let si = 0; si < 4; si++) {
    const a = (si / 4) * Math.PI * 2 + Math.PI * 0.25;
    const rS = L.rChimney * 1.02;
    makeStrutBetween(
      `cowl_strut_${si + 1}`,
      [Math.cos(a) * rS, L.chimneyTopY - 0.01 * S, L.chimneyZ + Math.sin(a) * rS],
      [Math.cos(a) * rS * 1.18, cowlY + 0.018 * S, L.chimneyZ + Math.sin(a) * rS * 1.18],
      0.011 * S, matIron, { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // Front Guild Plaque Decal on Plinth
  const matGuildPlaque = makeCanvasDecal('mat_kiln_guild_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2C20';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D28B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('POTTERS GUILD', w * 0.5, h * 0.62, w - 36);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('kiln_guild_plaque', plinthMesh, matGuildPlaque, [0.34 * S, 0.075 * S], {
    face: '+z',
    offsetUV: [0, 0.068 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Optional Artisan Side Drying Rack + Greenware Pottery + Firewood Stack (Structure Knob)
  let rackGroup = null;
  if (L.hasSideRack) {
    rackGroup = markNamedPart(makeGroup('side_drying_rack'));
    rackGroup.position.set(L.rackX, 0, -0.02 * S);
    animGroup.add(rackGroup);

    const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.rackH, 0.052 * S, 0.009 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const leg = makeMesh(`rack_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, legGeo, matWood);
        leg.position.set(sx * (L.rackW * 0.5 - 0.042 * S), L.rackH * 0.5, sz * (L.rackD * 0.5 - 0.042 * S));
        rackGroup.add(leg);
      }
    }
    legGeo.dispose();

    const shelfTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW, 0.042 * S, L.rackD, 0.010 * S, 2, 2.8));
    const shelfTop = makeMesh('rack_shelf_top', shelfTopGeo, matWood);
    shelfTop.position.set(0, L.rackH - 0.021 * S, 0);
    rackGroup.add(shelfTop);

    const shelfBot = makeMesh('rack_shelf_bot', shelfTopGeo, matWood);
    shelfBot.position.set(0, 0.15 * S, 0);
    rackGroup.add(shelfBot);
    shelfTopGeo.dispose();

    // Sculpted Unfired & Glazed Pottery on Top Shelf
    const amphoraGeo = makeLatheProfile([
      [0, 0], [0.055 * S, 0], [0.095 * S, 0.09 * S], [0.088 * S, 0.18 * S],
      [0.042 * S, 0.24 * S], [0.058 * S, 0.28 * S], [0.046 * S, 0.285 * S], [0, 0.26 * S]
    ], 16, null, 24);
    const amphora = markNamedPart(makeMesh('rack_pot_amphora', amphoraGeo, matClay));
    amphora.position.set(-0.07 * S, L.rackH - 0.004 * S, -0.11 * S);
    amphora.rotation.y = 0.4;
    rackGroup.add(amphora);
    amphoraGeo.dispose();

    const jugGeo = makeLatheProfile([
      [0, 0], [0.052 * S, 0], [0.084 * S, 0.065 * S], [0.072 * S, 0.135 * S],
      [0.036 * S, 0.175 * S], [0.044 * S, 0.205 * S], [0, 0.195 * S]
    ], 16, null, 24);
    const jug = makeMesh('rack_pot_glazed_jug', jugGeo, matGlaze);
    jug.position.set(0.085 * S, L.rackH - 0.004 * S, 0.11 * S);
    rackGroup.add(jug);
    jugGeo.dispose();

    const jugHandleGeo = makeTaperedTube([
      [0.036 * S, 0.17 * S, 0], [0.095 * S, 0.15 * S, 0], [0.098 * S, 0.08 * S, 0], [0.072 * S, 0.065 * S, 0]
    ], 0.011 * S, 10, 8);
    const jugHandle = makeMesh('rack_pot_jug_handle', jugHandleGeo, matGlaze);
    jugHandle.position.set(0.085 * S, L.rackH - 0.004 * S, 0.11 * S);
    rackGroup.add(jugHandle);
    jugHandleGeo.dispose();

    const stackBowlGeo = makeLatheProfile([
      [0, 0], [0.048 * S, 0], [0.076 * S, 0.045 * S], [0.082 * S, 0.075 * S], [0, 0.064 * S]
    ], 14, null, 24);
    for (let bi = 0; bi < 2; bi++) {
      const sb = makeMesh(`rack_pot_bowl_${bi + 1}`, stackBowlGeo, matClay);
      sb.position.set(-0.085 * S, L.rackH - 0.004 * S + bi * 0.052 * S, 0.14 * S);
      sb.rotation.z = bi === 1 ? 0.06 : 0;
      rackGroup.add(sb);
    }
    stackBowlGeo.dispose();

    // Analytically Stacked Firewood Pyramid on Lower Shelf
    const rLog = 0.036 * S;
    const logLen = L.rackW * 0.78;
    const logGeo = new THREE.CylinderGeometry(rLog, rLog * 1.04, logLen, 8);
    const yRow1 = 0.171 * S + rLog;
    const yRow2 = yRow1 + rLog * Math.sqrt(3);
    const logCoords = [
      [yRow1, -rLog * 2.15],
      [yRow1, 0],
      [yRow1, rLog * 2.15],
      [yRow2, -rLog * 1.08],
      [yRow2, rLog * 1.08]
    ];
    for (let li = 0; li < logCoords.length; li++) {
      const [ly, lz] = logCoords[li];
      const log = makeMesh(`firewood_log_${li + 1}`, logGeo, matWood);
      log.rotation.z = Math.PI * 0.5;
      log.rotation.y = (rand() - 0.5) * 0.05;
      log.position.set(0, ly, lz);
      rackGroup.add(log);
    }
    logGeo.dispose();
  }

  // 8. Standard Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, chamberFloorY + 0.11 * S, chamberMidZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.domeTopY + 0.01 * S, L.rDome * 0.34], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_exhaust', animGroup, [0, cowlY + 0.16 * S, L.chimneyZ], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('slot_1', animGroup,
    L.hasSideRack ? [L.rackX, L.rackH, 0] : [L.plinthW * 0.36, L.hearthY, L.plinthD * 0.34],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );

  addAutoCollider([plinthMesh, domeMesh, portalMesh], {
    name: 'col_kiln_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([flueMesh, cowlMesh], {
    name: 'col_kiln_chimney',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (rackGroup) {
    addAutoCollider(rackGroup, {
      name: 'col_side_rack',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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