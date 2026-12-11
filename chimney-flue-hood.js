// Asset: chimney_flue_hood | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Wall-mounted artisan/industrial chimney flue hood with recessed baffle plenum,
// articulated side damper lever (hinge_mechanism), analog draft gauge, and under-hood work lamps.

export const meta = {
  id: 'chimney_flue_hood',
  name: 'Chimney Flue Hood',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'interactive_lever', 'exhaust_vent', 'work_light', 'customizable_colorway'],
  sceneTags: ['chimney', 'flue', 'hood', 'forge', 'hearth', 'ventilation', 'crafting', 'workshop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    pipe_port: 'Top flue duct collar for connecting vertical exhaust pipe extensions or smoke VFX',
    interior_socket: 'Centered directly under the baffle plenum for aligning hearth, stove, or forge heat sources',
    slot_1: 'Left hook position on the front utensil rail for hanging tongs, ladles, or small tools',
    slot_2: 'Right hook position on the front utensil rail for hanging tongs, ladles, or small tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hammered_copper',
      options: ['hammered_copper', 'forged_iron', 'brushed_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hoodWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.85,
      max: 1.55,
      step: 0.05
    },
    flueHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.45,
      max: 1.20,
      step: 0.05
    },
    hasUtensilRail: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    damperOpen: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Copper Hood',
      values: { colorway: 'hammered_copper', accentColor: '', hoodWidth: 1.15, flueHeight: 0.78, hasUtensilRail: true, damperOpen: 0.35, nightMode: false }
    },
    compact_min: {
      label: 'Compact Hearth Vent',
      values: { colorway: 'brushed_steel', accentColor: '', hoodWidth: 0.85, flueHeight: 0.45, hasUtensilRail: false, damperOpen: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Foundry Canopy',
      values: { colorway: 'forged_iron', accentColor: '', hoodWidth: 1.55, flueHeight: 1.20, hasUtensilRail: true, damperOpen: 0.85, nightMode: false }
    },
    night_or_state: {
      label: 'Lit Forge Night Shift',
      values: { colorway: 'forged_iron', accentColor: '#FF9E2C', hoodWidth: 1.20, flueHeight: 0.85, hasUtensilRail: true, damperOpen: 0.65, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Commercial Canopy',
      values: { colorway: 'brushed_steel', accentColor: '#00E5FF', hoodWidth: 1.40, flueHeight: 0.55, hasUtensilRail: false, damperOpen: 0.20, nightMode: false }
    }
  },
  relatedAssets: [
    'blacksmith_stone_forge',
    'iron_exhaust_flue_pipe',
    'hanging_forge_tongs_rack',
    'cast_iron_hearth_stove'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hammered_copper', 'forged_iron', 'brushed_steel'], 'hammered_copper');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hoodWidth = clamp(options.hoodWidth, 0.85, 1.55, 1.15);
  const flueHeight = clamp(options.flueHeight, 0.45, 1.20, 0.78);
  const hasUtensilRail = options.hasUtensilRail !== undefined ? Boolean(options.hasUtensilRail) : true;
  const damperOpen = clamp(options.damperOpen, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, hoodWidth, flueHeight, hasUtensilRail, damperOpen, nightMode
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
    hammered_copper: { body: '#B86B43', trim: '#D4A24C', dark: '#3A3E46', wood: '#6E4726', lamp: '#FF9E2C' },
    forged_iron:     { body: '#4A515C', trim: '#C89B4B', dark: '#2E333B', wood: '#5A3A22', lamp: '#FF8A3D' },
    brushed_steel:   { body: '#A8B4C2', trim: '#6D7784', dark: '#3B424D', wood: '#7C5332', lamp: '#FFF0C2' }
  };
  const pal = PALETTES[colorway] || PALETTES.hammered_copper;
  const lampHex = resolveHex(accentColor, pal.lamp);

  const backThick = 0.030;
  const hoodW = hoodWidth;
  const hoodD = 0.62;
  const apronH = 0.145;
  const canopyH = 0.46;
  const collarH = 0.056;
  const flueW = clamp(hoodW * 0.34, 0.32, 0.50, 0.38);
  const flueD = 0.32;
  const flueH = flueHeight;
  const hoodCenterZ = backThick + hoodD * 0.5;
  const flueCenterZ = backThick + flueD * 0.5 + 0.015;
  const canopyBaseY = apronH;
  const canopyTopY = apronH + canopyH;
  const flueBaseY = canopyTopY + collarH * 0.5;
  const flueTopY = flueBaseY + flueH;
  const capAdapterH = 0.085;
  const totalTopY = flueTopY + capAdapterH;
  const damperY = flueBaseY + flueH * 0.42;
  const gaugeY = flueBaseY + flueH * 0.66;
  const rFlueCap = Math.min(flueW, flueD) * 0.42;
  const rGauge = 0.056;
  const rLamp = 0.044;
  const rRail = 0.013;
  const rRivet = 0.009;

  const L = strictLayout({
    backThick, hoodW, hoodD, apronH, canopyH, collarH,
    flueW, flueD, flueH, hoodCenterZ, flueCenterZ,
    canopyBaseY, canopyTopY, flueBaseY, flueTopY, capAdapterH, totalTopY,
    damperY, gaugeY, rFlueCap, rGauge, rLamp, rRail, rRivet,
    hasUtensilRail: hasUtensilRail ? 1 : 0
  });

  const matBody = makeMat('mat_hood_body', 'primary_surface', {
    color: pal.body,
    roughness: colorway === 'forged_iron' ? 0.46 : 0.36,
    metalness: 0.54,
    hdrMetalness: 0.88,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_hood_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matDark = makeMat('mat_hood_dark', 'secondary_trim', {
    color: pal.dark,
    roughness: 0.84,
    metalness: 0.08,
    microKind: 'panel_lines'
  });
  const matWood = makeMat('mat_hood_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matGlass = makeMat('mat_hood_glass', 'glass_clear', {
    color: '#D8EEF8',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.38,
    depthWrite: false
  });
  const matLamp = makeMat('mat_hood_lamp', 'emissive_core', {
    color: lampHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: lampHex,
    emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: lampHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: lampHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hammered_copper;
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_hood_body) matByName.mat_hood_body.color.set(p.body);
    if (matByName.mat_hood_trim) matByName.mat_hood_trim.color.set(p.trim);
    if (matByName.mat_hood_dark) matByName.mat_hood_dark.color.set(p.dark);
    if (matByName.mat_hood_wood) matByName.mat_hood_wood.color.set(p.wood);
    if (matByName.mat_hood_lamp) {
      matByName.mat_hood_lamp.color.set(lHex);
      setDayEmissive(matByName.mat_hood_lamp, lHex, 0.20);
      setNightEmissive(matByName.mat_hood_lamp, lHex, 1.55);
    }
  });

  // 1. Rear Wall-Mount Cleat & Structural Backing Ribs (back_34 detail, flush at z = 0)
  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW * 0.94, L.apronH + L.canopyH * 0.62, L.backThick, 0.009, 2, 2.4));
  const backPlate = markNamedPart(makeMesh('hood_wall_cleat', backPlateGeo, matDark));
  backPlate.position.set(0, (L.apronH + L.canopyH * 0.62) * 0.5 + 0.01, L.backThick * 0.5);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const upperCleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flueW + 0.12, 0.11, L.backThick, 0.008, 2, 2.4));
  const upperCleat = makeMesh('flue_wall_cleat', upperCleatGeo, matDark);
  upperCleat.position.set(0, L.flueTopY - 0.12, L.backThick * 0.5);
  animGroup.add(upperCleat);
  upperCleatGeo.dispose();

  const gussetPts = [[0, 0], [0.11, 0], [0.025, 0.14], [0, 0.14]];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.022, 0.005, { axis: 'x', cornerRadius: 0.005, bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const gusset = makeMesh(`flue_wall_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matTrim);
    gusset.position.set(sx * (L.flueW * 0.5 + 0.012), L.flueTopY - 0.16, L.backThick - 0.008);
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  // 2. Lower Hood Apron with True Recessed Underside Baffle Plenum
  const apronGeo = makeRecessedPanel(L.hoodW, L.apronH, L.hoodD, 0.052, L.apronH * 0.68, 0.015, { upAxis: '-y' });
  const apronMesh = markNamedPart(makeMesh('hood_apron_plenum', apronGeo, matBody));
  apronMesh.position.set(0, L.apronH * 0.5, L.hoodCenterZ);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  // Heavy lower perimeter trim band + corner bolts
  const frontLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW + 0.028, 0.034, 0.026, 0.008, 2, 2.4));
  const frontLip = markNamedPart(makeMesh('hood_front_lip_trim', frontLipGeo, matTrim));
  frontLip.position.set(0, 0.024, L.backThick + L.hoodD + 0.005);
  animGroup.add(frontLip);
  frontLipGeo.dispose();

  const sideLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.034, L.hoodD + 0.016, 0.008, 2, 2.4));
  for (const sx of [-1, 1]) {
    const sideLip = makeMesh(`hood_side_lip_${sx > 0 ? 'l' : 'r'}`, sideLipGeo, matTrim);
    sideLip.position.set(sx * (L.hoodW * 0.5 + 0.004), 0.024, L.hoodCenterZ);
    animGroup.add(sideLip);
  }
  sideLipGeo.dispose();

  // Underside Baffle Filter Cartridges & Twin Recessed Work Lamps
  const baffleCount = L.hoodW >= 1.30 ? 3 : 2;
  const innerPlenumW = L.hoodW - 0.13;
  const baffleW = (innerPlenumW - (baffleCount - 1) * 0.022) / baffleCount;
  const baffleGeo = bakeConvexEdgeHighlight(makeRoundedBox(baffleW, 0.024, L.hoodD * 0.52, 0.006, 1, 2.4));
  const louverBarGeo = makeRoundedBox(baffleW * 0.88, 0.012, 0.018, 0.004, 1, 2.2);
  for (let i = 0; i < baffleCount; i++) {
    const bx = -innerPlenumW * 0.5 + baffleW * 0.5 + i * (baffleW + 0.022);
    const baffle = makeMesh(`hood_baffle_filter_${i + 1}`, baffleGeo, matDark);
    baffle.position.set(bx, L.apronH * 0.58, L.hoodCenterZ - 0.045);
    baffle.rotation.x = 0.18;
    animGroup.add(baffle);

    for (let j = -2; j <= 2; j++) {
      const bar = makeMesh(`hood_baffle_louver_${i + 1}_${j + 3}`, louverBarGeo, matTrim);
      bar.position.set(bx, L.apronH * 0.52 - j * 0.006, L.hoodCenterZ - 0.045 + j * 0.052);
      bar.rotation.x = 0.18;
      animGroup.add(bar);
    }
  }
  baffleGeo.dispose();
  louverBarGeo.dispose();

  const lampBezelGeo = makeLatheProfile([
    [0.0, 0.0], [L.rLamp + 0.012, 0.0], [L.rLamp + 0.014, 0.018],
    [L.rLamp, 0.022], [0.0, 0.022]
  ], 16);
  const lampCoreGeo = makeLatheProfile([
    [0.0, 0.0], [L.rLamp * 0.84, 0.0], [L.rLamp * 0.78, 0.014], [0.0, 0.016]
  ], 14);
  const lampGlassGeo = makeLatheProfile([
    [0.0, 0.0], [L.rLamp * 0.94, 0.0], [L.rLamp * 0.82, 0.018], [0.0, 0.022]
  ], 14);

  for (const sx of [-1, 1]) {
    const lx = sx * (L.hoodW * 0.30);
    const lz = L.backThick + L.hoodD - 0.12;
    const bezel = makeMesh(`hood_lamp_bezel_${sx > 0 ? 'l' : 'r'}`, lampBezelGeo, matTrim);
    bezel.position.set(lx, L.apronH * 0.52, lz);
    bezel.rotation.x = Math.PI;
    animGroup.add(bezel);

    const core = makeMesh(`hood_lamp_core_${sx > 0 ? 'l' : 'r'}`, lampCoreGeo, matLamp, false);
    core.position.set(lx, L.apronH * 0.44, lz);
    core.rotation.x = Math.PI;
    animGroup.add(core);

    const lens = makeMesh(`hood_lamp_glass_${sx > 0 ? 'l' : 'r'}`, lampGlassGeo, matGlass, false);
    lens.position.set(lx, L.apronH * 0.39, lz);
    lens.rotation.x = Math.PI;
    animGroup.add(lens);
  }
  lampBezelGeo.dispose();
  lampCoreGeo.dispose();
  lampGlassGeo.dispose();

  // 3. Sculpted Swept Pyramidal Canopy Bell (makeLoftSurface with chamfered rectangular profiles)
  const makeChamferRect = (hw, hd, ch) => [
    [-hw + ch, -hd], [hw - ch, -hd],
    [hw, -hd + ch], [hw, hd - ch],
    [hw - ch, hd], [-hw + ch, hd],
    [-hw, hd - ch], [-hw, -hd + ch]
  ];
  const canopyPath = [
    [0, L.canopyBaseY - 0.016, L.hoodCenterZ],
    [0, L.canopyBaseY + L.canopyH * 0.36, L.hoodCenterZ * 0.72 + L.flueCenterZ * 0.28],
    [0, L.canopyBaseY + L.canopyH * 0.72, L.hoodCenterZ * 0.25 + L.flueCenterZ * 0.75],
    [0, L.canopyTopY + 0.016, L.flueCenterZ]
  ];
  const canopyStations = [
    { t: 0.0,  profile: makeChamferRect(L.hoodW * 0.485, L.hoodD * 0.48, 0.032) },
    { t: 0.36, profile: makeChamferRect(L.hoodW * 0.385, L.hoodD * 0.37, 0.028) },
    { t: 0.72, profile: makeChamferRect(L.flueW * 0.62,  L.flueD * 0.62, 0.024) },
    { t: 1.0,  profile: makeChamferRect(L.flueW * 0.51,  L.flueD * 0.51, 0.020) }
  ];
  const canopyGeo = makeLoftSurface(canopyPath, canopyStations, {
    tubularSeg: 14,
    normalHint: [1, 0, 0],
    binormalHint: [0, 0, 1],
    smoothStep: true,
    smoothCapNormals: false
  });
  const canopyMesh = markNamedPart(makeMesh('hood_canopy_bell', canopyGeo, matBody));
  animGroup.add(canopyMesh);
  canopyGeo.dispose();

  // Riveted hip seam straps running up the front-left & front-right canopy corners
  for (const sx of [-1, 1]) {
    const strapPts = [
      [sx * (L.hoodW * 0.485 - 0.018), L.canopyBaseY - 0.008, L.hoodCenterZ + L.hoodD * 0.48 - 0.014],
      [sx * (L.hoodW * 0.385 - 0.016), L.canopyBaseY + L.canopyH * 0.36, (L.hoodCenterZ * 0.72 + L.flueCenterZ * 0.28) + L.hoodD * 0.37 - 0.012],
      [sx * (L.flueW * 0.62 - 0.012),  L.canopyBaseY + L.canopyH * 0.72, (L.hoodCenterZ * 0.25 + L.flueCenterZ * 0.75) + L.flueD * 0.62 - 0.010],
      [sx * (L.flueW * 0.51 - 0.010),  L.canopyTopY + 0.008, L.flueCenterZ + L.flueD * 0.51 - 0.008]
    ];
    const strapGeo = makeTaperedTube(strapPts, [0.022, 0.020, 0.018, 0.017], 12, 6, {
      profile: 'strap',
      aspect: 0.42,
      normalHint: [sx * 0.6, 0.3, 0.75]
    });
    const strap = makeMesh(`hood_hip_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matTrim);
    animGroup.add(strap);
    strapGeo.dispose();
  }

  // Front apron rivets
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const rivetCount = Math.max(5, Math.round(L.hoodW / 0.19));
  for (let i = 0; i < rivetCount; i++) {
    const u = rivetCount > 1 ? i / (rivetCount - 1) : 0.5;
    const rx = (u - 0.5) * (L.hoodW - 0.12);
    const rivet = makeMesh(`hood_apron_rivet_${i + 1}`, rivetGeo, matTrim);
    rivet.position.set(rx, 0.024, L.backThick + L.hoodD + 0.017);
    animGroup.add(rivet);
  }

  // Front Foundry Nameplate Plaque + Crisp Canvas Decal
  const plaqueW = Math.min(0.28, L.hoodW * 0.28);
  const plaqueH = 0.068;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.016, 0.005, 1, 2.4));
  const plaqueMesh = markNamedPart(makeMesh('hood_foundry_plaque', plaqueGeo, matTrim));
  plaqueMesh.position.set(0, L.apronH * 0.64, L.backThick + L.hoodD + 0.007);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_hood_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A231E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C97D';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FORGE FLUE', w * 0.5, h * 0.38, w - 32);
    ctx2d.fillStyle = '#C8A97E';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('NO. 04 · DRAFT', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('hood_foundry_decal', plaqueMesh, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.82], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 4. Transition Collar Flange, Vertical Flue Duct Stack & Top Exhaust Adapter (top_down detail)
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flueW + 0.064, L.collarH, L.flueD + 0.064, 0.012, 2, 2.4));
  const collarMesh = markNamedPart(makeMesh('flue_transition_collar', collarGeo, matTrim));
  collarMesh.position.set(0, L.canopyTopY + L.collarH * 0.38, L.flueCenterZ);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const flueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flueW, L.flueH, L.flueD, 0.022, 2, 2.4));
  const flueMesh = markNamedPart(makeMesh('flue_duct_stack', flueGeo, matBody));
  flueMesh.position.set(0, L.flueBaseY + L.flueH * 0.5, L.flueCenterZ);
  animGroup.add(flueMesh);
  flueGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flueW + 0.032, 0.032, L.flueD + 0.032, 0.008, 2, 2.4));
  const bandCount = L.flueH >= 0.85 ? 2 : 1;
  for (let b = 0; b < bandCount; b++) {
    const by = L.flueBaseY + L.flueH * ((b + 1) / (bandCount + 1));
    const band = makeMesh(`flue_rib_band_${b + 1}`, bandGeo, matTrim);
    band.position.set(0, by, L.flueCenterZ);
    animGroup.add(band);
  }
  bandGeo.dispose();

  // Top Exhaust Crown & Circular Pipe Adapter Collar
  const topFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flueW + 0.048, 0.034, L.flueD + 0.048, 0.010, 2, 2.4));
  const topFlange = markNamedPart(makeMesh('flue_top_flange', topFlangeGeo, matDark));
  topFlange.position.set(0, L.flueTopY + 0.010, L.flueCenterZ);
  animGroup.add(topFlange);
  topFlangeGeo.dispose();

  const adapterGeo = makeLatheProfile([
    [0.0, 0.0],
    [L.rFlueCap + 0.028, 0.0],
    [L.rFlueCap + 0.028, 0.022],
    [L.rFlueCap + 0.008, 0.028],
    [L.rFlueCap + 0.008, L.capAdapterH],
    [L.rFlueCap - 0.014, L.capAdapterH],
    [L.rFlueCap - 0.014, 0.024],
    [0.0, 0.024]
  ], 20);
  const adapterMesh = markNamedPart(makeMesh('flue_pipe_adapter', adapterGeo, matTrim));
  adapterMesh.position.set(0, L.flueTopY + 0.016, L.flueCenterZ);
  animGroup.add(adapterMesh);
  adapterGeo.dispose();

  const capLouverGeo = makeRoundedBox(L.rFlueCap * 1.65, 0.012, 0.024, 0.004, 1, 2.2);
  for (let k = -1; k <= 1; k++) {
    const slat = makeMesh(`flue_top_louver_${k + 2}`, capLouverGeo, matDark);
    slat.position.set(0, L.flueTopY + L.capAdapterH - 0.018, L.flueCenterZ + k * (L.rFlueCap * 0.46));
    slat.rotation.x = 0.35;
    animGroup.add(slat);
  }
  capLouverGeo.dispose();

  // 5. Kinetic Hero Joint — Side Flue Damper Quadrant & Articulated Lever (hinge_mechanism)
  const quadPts = [
    [-0.02, -0.02], [0.095, -0.068], [0.115, 0.0], [0.095, 0.068], [-0.02, 0.02]
  ];
  const quadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(quadPts, 0.018, 0.004, { axis: 'x', cornerRadius: 0.006, bevelSegments: 1 }));
  const quadMesh = markNamedPart(makeMesh('damper_quadrant_rack', quadGeo, matDark));
  quadMesh.position.set(L.flueW * 0.5 + 0.014, L.damperY, L.flueCenterZ);
  animGroup.add(quadMesh);
  quadGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.flueW * 0.5 + 0.028, L.damperY, L.flueCenterZ], {
    role: 'damper_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 35] },
    defaultOpenRatio: damperOpen
  }));
  const leverAngleRad = -0.55 + damperOpen * 0.90;
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [leverAngleRad, 0, 0] });

  const hubGeo = makeLatheProfile([
    [0.0, -0.022], [0.026, -0.022], [0.028, 0.016], [0.020, 0.024], [0.0, 0.024]
  ], 14);
  const hubMesh = makeMesh('damper_lever_hub', hubGeo, matTrim);
  hubMesh.rotation.z = -Math.PI * 0.5;
  leverOffset.add(hubMesh);
  hubGeo.dispose();

  const armLen = 0.21;
  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016, 0.022, armLen, 0.005, 1, 2.4));
  const armMesh = markNamedPart(makeMesh('damper_lever_arm', armGeo, matDark));
  armMesh.position.set(0.012, 0, armLen * 0.5 - 0.012);
  leverOffset.add(armMesh);
  armGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0.0, 0.0], [0.018, 0.0], [0.026, 0.026], [0.024, 0.068], [0.014, 0.088], [0.0, 0.092]
  ], 14);
  const gripMesh = markNamedPart(makeMesh('damper_lever_grip', gripGeo, matWood));
  gripMesh.position.set(0.012, 0, armLen - 0.016);
  gripMesh.rotation.x = Math.PI * 0.5;
  leverOffset.add(gripMesh);
  gripGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0.0, 0.0], [0.021, 0.0], [0.021, 0.016], [0.0, 0.016]
  ], 12);
  const ferruleMesh = makeMesh('damper_grip_ferrule', ferruleGeo, matTrim);
  ferruleMesh.position.set(0.012, 0, armLen - 0.022);
  ferruleMesh.rotation.x = Math.PI * 0.5;
  leverOffset.add(ferruleMesh);
  ferruleGeo.dispose();

  // 6. Asymmetric Focal Accent — Front Analog Draft Pressure Gauge
  const gaugeX = -L.flueW * 0.22;
  const gaugeZ = L.flueCenterZ + L.flueD * 0.5 + 0.010;
  const gaugeBodyGeo = makeLatheProfile([
    [0.0, 0.0], [L.rGauge, 0.0], [L.rGauge + 0.006, 0.016],
    [L.rGauge + 0.006, 0.032], [L.rGauge - 0.004, 0.038], [0.0, 0.038]
  ], 20);
  const gaugeMesh = markNamedPart(makeMesh('flue_draft_gauge', gaugeBodyGeo, matTrim));
  gaugeMesh.position.set(gaugeX, L.gaugeY, gaugeZ - 0.006);
  gaugeMesh.rotation.x = Math.PI * 0.5;
  animGroup.add(gaugeMesh);
  gaugeBodyGeo.dispose();

  const matGaugeDial = makeCanvasDecal('mat_draft_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 5;
    ctx2d.stroke();
    for (let t = 0; t <= 8; t++) {
      const a = Math.PI * 0.78 + (t / 8) * Math.PI * 1.44;
      const r0 = rad * (t % 2 === 0 ? 0.68 : 0.78);
      const r1 = rad * 0.90;
      ctx2d.strokeStyle = t >= 6 ? '#C93B4B' : '#2E333B';
      ctx2d.lineWidth = t % 2 === 0 ? 4 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2E333B';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DRAFT', cx, cy + rad * 0.45, rad * 1.2);
    const needleA = Math.PI * 0.85 + damperOpen * Math.PI * 1.25;
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.cos(needleA) * rad * 0.72, cy + Math.sin(needleA) * rad * 0.72);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    size: 256,
    clipCircle: true,
    roughness: 0.30,
    metalness: 0.05,
    dayEmissive: '#FFF2CC',
    dayEmissiveIntensity: 0.04,
    nightEmissive: lampHex,
    nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  const gaugeFaceDia = (L.rGauge - 0.005) * 1.80;
  mountSurfaceDecal('flue_draft_dial_decal', gaugeMesh, matGaugeDial, [gaugeFaceDia, gaugeFaceDia], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const gaugeGlassGeo = makeLatheProfile([
    [0.0, 0.0], [L.rGauge * 0.90, 0.0], [L.rGauge * 0.84, 0.008], [0.0, 0.011]
  ], 16);
  const gaugeGlass = makeMesh('flue_draft_gauge_glass', gaugeGlassGeo, matGlass, false);
  gaugeGlass.position.set(gaugeX, L.gaugeY, gaugeZ + 0.036);
  gaugeGlass.rotation.x = Math.PI * 0.5;
  animGroup.add(gaugeGlass);
  gaugeGlassGeo.dispose();

  // 7. Structure Knob — Optional Front Utensil Rail, Stanchions & S-Hooks
  const railZ = L.backThick + L.hoodD + 0.062;
  const railY = 0.068;
  const railSpan = L.hoodW * 0.84;

  if (hasUtensilRail) {
    const railGeo = makeLatheProfile([
      [0.0, -railSpan * 0.5 - 0.022],
      [L.rRail * 1.35, -railSpan * 0.5 - 0.016],
      [L.rRail, -railSpan * 0.5],
      [L.rRail, railSpan * 0.5],
      [L.rRail * 1.35, railSpan * 0.5 + 0.016],
      [0.0, railSpan * 0.5 + 0.022]
    ], 14);
    const railMesh = markNamedPart(makeMesh('hood_utensil_rail', railGeo, matTrim));
    railMesh.position.set(0, railY, railZ);
    railMesh.rotation.z = Math.PI * 0.5;
    animGroup.add(railMesh);
    railGeo.dispose();

    const stanchionGeo = makeLatheProfile([
      [0.0, 0.0], [0.022, 0.0], [0.018, 0.014], [0.012, 0.064], [0.016, 0.072], [0.0, 0.072]
    ], 12);
    for (const sx of [-1, 1]) {
      const st = makeMesh(`hood_rail_stanchion_${sx > 0 ? 'l' : 'r'}`, stanchionGeo, matDark);
      st.position.set(sx * (railSpan * 0.44), railY, L.backThick + L.hoodD - 0.008);
      st.rotation.x = Math.PI * 0.5;
      animGroup.add(st);
    }
    stanchionGeo.dispose();

    const hookPts = [
      [0, 0.016, -0.010],
      [0, 0.018, 0.014],
      [0, -0.008, 0.016],
      [0, -0.036, 0.004],
      [0, -0.056, 0.020],
      [0, -0.044, 0.034]
    ];
    const hookGeo = makeTaperedTube(hookPts, [0.005, 0.0055, 0.005, 0.005, 0.005, 0.004], 12, 6, { profile: 'round' });
    const hookFracs = [-0.34, -0.14, 0.14, 0.34];
    for (let h = 0; h < hookFracs.length; h++) {
      const hook = makeMesh(`hood_utensil_hook_${h + 1}`, hookGeo, matDark);
      hook.position.set(hookFracs[h] * railSpan, railY, railZ);
      animGroup.add(hook);
    }
    hookGeo.dispose();
  }

  rivetGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('pipe_port', animGroup, [0, L.totalTopY, L.flueCenterZ], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_status'],
    provides: 'pipe_port'
  });
  addSocket('interior_socket', animGroup, [0, 0.01, L.hoodCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-railSpan * 0.34, railY - 0.052, hasUtensilRail ? railZ + 0.022 : L.backThick + L.hoodD + 0.015], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('slot_2', animGroup, [railSpan * 0.34, railY - 0.052, hasUtensilRail ? railZ + 0.022 : L.backThick + L.hoodD + 0.015], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider([apronMesh, canopyMesh, backPlate], {
    name: 'col_hood_canopy',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([flueMesh, collarMesh, adapterMesh], {
    name: 'col_flue_stack',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}