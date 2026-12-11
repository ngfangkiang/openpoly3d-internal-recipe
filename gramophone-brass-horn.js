// Asset: gramophone_brass_horn | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Vintage brass horn gramophone with fluted morning-glory bell, 78 RPM turntable platter,
// articulated gooseneck tonearm, speed brake lever, side crank, and optional vinyl rack.

export const meta = {
  id: 'gramophone_brass_horn',
  name: 'Vintage Brass Horn Gramophone',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_audio', 'rotating_platter', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'gramophone', 'phonograph', 'brass_horn', 'vintage', 'music', 'vinyl', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of turntable platter for placing vinyl records or small tabletop props',
    interior_socket: 'Rear-left top deck corner for spare steel needle tins or record brushes',
    horn_vfx: 'Acoustic bell mouth of the brass horn for musical note or soundwave VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mahogany_brass',
      options: ['mahogany_brass', 'ebony_copper', 'walnut_silver']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hornFlare: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.30,
      step: 0.05
    },
    hasRecordRack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    playState: {
      type: 'number',
      group: 'state',
      default: 0.6,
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
      label: 'Mahogany Brass Salon',
      values: { colorway: 'mahogany_brass', accentColor: '', hornFlare: 1.0, hasRecordRack: true, playState: 0.6, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Parlor Phonograph',
      values: { colorway: 'walnut_silver', accentColor: '', hornFlare: 0.75, hasRecordRack: false, playState: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Concert Morning-Glory',
      values: { colorway: 'mahogany_brass', accentColor: '#FF9E2C', hornFlare: 1.30, hasRecordRack: true, playState: 1.0, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Midnight Jazz Lounge',
      values: { colorway: 'ebony_copper', accentColor: '#FF9E2C', hornFlare: 1.05, hasRecordRack: true, playState: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Solo Deck',
      values: { colorway: 'ebony_copper', accentColor: '#00E5FF', hornFlare: 1.15, hasRecordRack: false, playState: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_vinyl_record_stack',
    'antique_tube_radio',
    'brass_metronome_prop',
    'victorian_parlor_side_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mahogany_brass', 'ebony_copper', 'walnut_silver'], 'mahogany_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hornFlare = clamp(options.hornFlare, 0.75, 1.30, 1.0);
  const hasRecordRack = options.hasRecordRack !== undefined ? Boolean(options.hasRecordRack) : true;
  const playState = clamp(options.playState, 0.0, 1.0, 0.6);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hornFlare, hasRecordRack, playState, nightMode, scale: scaleVal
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
    mahogany_brass: {
      wood: '#7C3E24', woodDark: '#542614', brass: '#D8A648', brassTrim: '#C08A32',
      iron: '#343B44', felt: '#2E6B47', vinyl: '#1C1F24', sleeveA: '#E8D8B8', sleeveB: '#B83B3B', lamp: '#FF9E2C'
    },
    ebony_copper: {
      wood: '#332C2A', woodDark: '#201B1A', brass: '#C97A4B', brassTrim: '#A85F38',
      iron: '#282E36', felt: '#7C2634', vinyl: '#181A1F', sleeveA: '#DFC7A2', sleeveB: '#2E6A7C', lamp: '#FF8A3D'
    },
    walnut_silver: {
      wood: '#8D613C', woodDark: '#614025', brass: '#C2CCD6', brassTrim: '#98A4B2',
      iron: '#3D444E', felt: '#2B4C7E', vinyl: '#1B1E24', sleeveA: '#EFE6D2', sleeveB: '#3E7A56', lamp: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);
  const footH = 0.044 * S;
  const skirtH = 0.048 * S;
  const bodyH = 0.165 * S;
  const crownH = 0.036 * S;
  const baseW = 0.44 * S;
  const baseD = 0.44 * S;
  const bodyBotY = footH + skirtH - 0.008 * S;
  const deckY = bodyBotY + bodyH - 0.006 * S;
  const deckTopY = deckY + crownH;
  const platterY = deckTopY + 0.012 * S;
  const platterZ = 0.022 * S;
  const rPlatter = 0.158 * S;
  const rDisc = 0.146 * S;
  const bracketZ = -baseD * 0.42;
  const elbowY = deckTopY + 0.255 * S;
  const elbowZ = -baseD * 0.34;
  const tonearmPivotY = deckTopY + 0.175 * S;
  const tonearmPivotZ = -baseD * 0.33;
  const rThroat = 0.026 * S;
  const rBell = 0.215 * hornFlare * S;
  const bellLen = 0.44 * (0.90 + 0.12 * hornFlare) * S;
  const rackX = baseW * 0.5 + 0.145 * S;

  const L = strictLayout({
    S, smooth, footH, skirtH, bodyH, crownH, baseW, baseD,
    bodyBotY, deckY, deckTopY, platterY, platterZ, rPlatter, rDisc,
    bracketZ, elbowY, elbowZ, tonearmPivotY, tonearmPivotZ,
    rThroat, rBell, bellLen, rackX, hornFlare, hasRecordRack, playState
  });

  const matWood = makeMat('mat_gramo_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_gramo_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02
  });
  const matBrass = makeMat('mat_gramo_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, weathering: 'subtle'
  });
  const matBrassTrim = makeMat('mat_gramo_brass_trim', 'metal_hardware', {
    color: pal.brassTrim, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_gramo_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82
  });
  const matFelt = makeMat('mat_gramo_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth'
  });
  const matVinyl = makeMat('mat_gramo_vinyl', 'secondary_trim', {
    color: pal.vinyl, roughness: 0.18, metalness: 0.08, clearcoat: 0.65, clearcoatRoughness: 0.14
  });
  const matSleeveA = makeMat('mat_gramo_sleeve_a', 'cloth_accent', {
    color: pal.sleeveA, roughness: 0.76, metalness: 0.0
  });
  const matSleeveB = makeMat('mat_gramo_sleeve_b', 'cloth_accent', {
    color: pal.sleeveB, roughness: 0.76, metalness: 0.0
  });
  const matLamp = makeMat('mat_gramo_lamp', 'emissive_core', {
    color: lampHex, roughness: 0.10, metalness: 0.12,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.18,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_gramo_wood) matByName.mat_gramo_wood.color.set(p.wood);
    if (matByName.mat_gramo_wood_dark) matByName.mat_gramo_wood_dark.color.set(p.woodDark);
    if (matByName.mat_gramo_brass) matByName.mat_gramo_brass.color.set(p.brass);
    if (matByName.mat_gramo_brass_trim) matByName.mat_gramo_brass_trim.color.set(p.brassTrim);
    if (matByName.mat_gramo_iron) matByName.mat_gramo_iron.color.set(p.iron);
    if (matByName.mat_gramo_felt) matByName.mat_gramo_felt.color.set(p.felt);
    if (matByName.mat_gramo_vinyl) matByName.mat_gramo_vinyl.color.set(p.vinyl);
    if (matByName.mat_gramo_sleeve_a) matByName.mat_gramo_sleeve_a.color.set(p.sleeveA);
    if (matByName.mat_gramo_sleeve_b) matByName.mat_gramo_sleeve_b.color.set(p.sleeveB);
    if (matByName.mat_gramo_lamp) {
      matByName.mat_gramo_lamp.color.set(lHex);
      setDayEmissive(matByName.mat_gramo_lamp, lHex, 0.18);
      setNightEmissive(matByName.mat_gramo_lamp, lHex, 1.45);
    }
  });

  // 1. Stepped Wooden Cabinet & Turned Bun Feet
  const footGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.032 * S, L.footH * 0.32],
    [0.036 * S, L.footH * 0.58],
    [0.026 * S, L.footH * 0.85],
    [0.030 * S, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], lodSeg(14, 10));
  const ferruleGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.028 * S, 0.010 * S],
    [0, 0.010 * S]
  ], lodSeg(12, 8));
  const cornerPilasterGeo = makeRoundedBox(0.042 * S, L.bodyH + 0.012 * S, 0.042 * S, 0.012 * S, { segments: 2, smoothness: L.smooth });
  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.022 * S, 0.050 * S, 0.007 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`cabinet_foot_${tag}`, footGeo, matWoodDark);
      foot.position.set(sx * (L.baseW * 0.43), 0, sz * (L.baseD * 0.43));
      animGroup.add(foot);

      const ferrule = makeMesh(`cabinet_ferrule_${tag}`, ferruleGeo, matBrassTrim);
      ferrule.position.set(sx * (L.baseW * 0.43), 0, sz * (L.baseD * 0.43));
      animGroup.add(ferrule);

      const pilaster = makeMesh(`cabinet_pilaster_${tag}`, cornerPilasterGeo, matWoodDark);
      pilaster.position.set(sx * (L.baseW * 0.475), L.bodyBotY + L.bodyH * 0.5, sz * (L.baseD * 0.475));
      animGroup.add(pilaster);

      const capTop = makeMesh(`cabinet_corner_cap_${tag}`, cornerCapGeo, matBrassTrim);
      capTop.position.set(sx * (L.baseW * 0.475), L.deckY - 0.006 * S, sz * (L.baseD * 0.475));
      animGroup.add(capTop);

      const rivet = makeMesh(`cabinet_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.baseW * 0.48), L.bodyBotY + L.bodyH * 0.5, sz * (L.baseD * 0.505));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  ferruleGeo.dispose();
  cornerPilasterGeo.dispose();
  cornerCapGeo.dispose();

  const skirtGeo = makeRoundedBox(L.baseW * 1.09, L.skirtH, L.baseD * 1.09, 0.014 * S, { segments: 2, smoothness: L.smooth, taper: 0.94 });
  const skirtMesh = markNamedPart(makeMesh('cabinet_skirt', skirtGeo, matWoodDark));
  skirtMesh.position.set(0, L.footH + L.skirtH * 0.5 - 0.006 * S, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const bodyGeo = makeRoundedBox(L.baseW, L.bodyH, L.baseD, 0.016 * S, { segments: 2, smoothness: L.smooth, taper: 0.97 });
  const bodyMesh = markNamedPart(makeMesh('cabinet_body', bodyGeo, matWood));
  bodyMesh.position.set(0, L.bodyBotY + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const crownGeo = makeRoundedBox(L.baseW * 1.06, L.crownH, L.baseD * 1.06, 0.012 * S, { segments: 2, smoothness: L.smooth, taper: 1.04 });
  const crownMesh = markNamedPart(makeMesh('cabinet_crown', crownGeo, matWoodDark));
  crownMesh.position.set(0, L.deckY + L.crownH * 0.5, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  // Recessed decorative side panels on all 4 faces (proud of cabinet walls, zero Z-fighting)
  const panelW = L.baseW * 0.68;
  const panelH = L.bodyH * 0.64;
  const panelD = 0.018 * S;
  const panelZGeo = makeRecessedPanel(panelW, panelH, panelD, 0.022 * S, 0.009 * S, 0.005 * S, { face: '+z' });
  const panelFront = makeMesh('cabinet_panel_front', panelZGeo, matWoodDark);
  panelFront.position.set(0, L.bodyBotY + L.bodyH * 0.5, L.baseD * 0.5 + 0.003 * S);
  animGroup.add(panelFront);
  panelZGeo.dispose();

  const panelBackGeo = makeRecessedPanel(panelW, panelH, panelD, 0.022 * S, 0.009 * S, 0.005 * S, { face: '-z' });
  const panelBack = makeMesh('cabinet_panel_back', panelBackGeo, matWoodDark);
  panelBack.position.set(0, L.bodyBotY + L.bodyH * 0.5, -L.baseD * 0.5 - 0.003 * S);
  animGroup.add(panelBack);
  panelBackGeo.dispose();

  const panelLeftGeo = makeRecessedPanel(panelD, panelH, panelW, 0.022 * S, 0.009 * S, 0.005 * S, { face: '+x' });
  const panelLeft = makeMesh('cabinet_panel_left', panelLeftGeo, matWoodDark);
  panelLeft.position.set(L.baseW * 0.5 + 0.003 * S, L.bodyBotY + L.bodyH * 0.5, 0);
  animGroup.add(panelLeft);
  panelLeftGeo.dispose();

  const panelRightGeo = makeRecessedPanel(panelD, panelH, panelW, 0.022 * S, 0.009 * S, 0.005 * S, { face: '-x' });
  const panelRight = makeMesh('cabinet_panel_right', panelRightGeo, matWoodDark);
  panelRight.position.set(-L.baseW * 0.5 - 0.003 * S, L.bodyBotY + L.bodyH * 0.5, 0);
  animGroup.add(panelRight);
  panelRightGeo.dispose();

  // Front brass escutcheon nameplate + decal + warm pilot jewel
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.085 * S, 0.026 * S], [0.085 * S, 0.026 * S],
    [0.095 * S, 0], [0.085 * S, -0.026 * S],
    [-0.085 * S, -0.026 * S], [-0.095 * S, 0]
  ], 0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const frontPlaque = markNamedPart(makeMesh('cabinet_front_plaque', plaqueGeo, matBrassTrim));
  frontPlaque.position.set(0, L.bodyBotY + L.bodyH * 0.5, L.baseD * 0.5 + 0.010 * S);
  animGroup.add(frontPlaque);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_gramo_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2510';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7D88B';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROYAL TONE', w * 0.5, h * 0.38, w - 32);
    ctx2d.font = 'bold 16px Georgia, serif';
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('EST. 1908 · 78 RPM', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.35 });
  mountSurfaceDecal('cabinet_front_plaque_decal', frontPlaque, matPlaqueDecal, [0.155 * S, 0.044 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const pilotBezelGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.018 * S, 0.006 * S], [0.013 * S, 0.013 * S], [0, 0.013 * S]
  ], 12);
  const pilotBezel = makeMesh('pilot_lamp_bezel', pilotBezelGeo, matBrass);
  pilotBezel.rotation.x = Math.PI * 0.5;
  pilotBezel.position.set(0.115 * S, L.bodyBotY + L.bodyH * 0.5, L.baseD * 0.5 + 0.006 * S);
  animGroup.add(pilotBezel);
  pilotBezelGeo.dispose();

  const pilotJewel = markNamedPart(makeMesh('pilot_lamp_jewel', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0))), matLamp, false));
  pilotJewel.position.set(0.115 * S, L.bodyBotY + L.bodyH * 0.5, L.baseD * 0.5 + 0.018 * S);
  animGroup.add(pilotJewel);

  // Rear brass patent plate & bolts for rich back_34 view
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.062 * S, 0.010 * S, 0.004 * S, 1, 2.8));
  const rearPlate = makeMesh('cabinet_rear_patent_plate', rearPlateGeo, matBrassTrim);
  rearPlate.position.set(0, L.bodyBotY + L.bodyH * 0.5, -L.baseD * 0.5 - 0.009 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  for (const bx of [-0.052 * S, 0.052 * S]) {
    for (const by of [-0.020 * S, 0.020 * S]) {
      const bolt = makeMesh(`rear_plate_bolt_${bx > 0 ? 'l' : 'r'}_${by > 0 ? 't' : 'b'}`, rivetGeo, matIron);
      bolt.position.set(bx, L.bodyBotY + L.bodyH * 0.5 + by, -L.baseD * 0.5 - 0.014 * S);
      animGroup.add(bolt);
    }
  }

  // 2. Spinning Turntable Platter & 78 RPM Vinyl Record (platter_pivot)
  const platterBaseCollarGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.044 * S, 0.016 * S], [0, 0.016 * S]
  ], lodSeg(16, 12));
  const platterCollar = makeMesh('platter_deck_collar', platterBaseCollarGeo, matIron);
  platterCollar.position.set(0, L.deckTopY - 0.004 * S, L.platterZ);
  animGroup.add(platterCollar);
  platterBaseCollarGeo.dispose();

  const platterPivot = markNamedPart(mountPivotAtLocal('platter_pivot', animGroup, [0, L.platterY, L.platterZ], {
    role: 'turntable_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 33, spinAxis: 'y' }
  }));

  const platterGeo = makeLatheProfile([
    [0, 0],
    [L.rPlatter * 0.96, 0],
    [L.rPlatter, 0.005 * S],
    [L.rPlatter, 0.019 * S],
    [L.rPlatter * 0.96, 0.024 * S],
    [0, 0.024 * S]
  ], lodSeg(28, 20));
  const platterMesh = markNamedPart(makeMesh('turntable_platter', platterGeo, matBrass));
  platterPivot.add(platterMesh);
  platterGeo.dispose();

  const feltGeo = makeLatheProfile([
    [0, 0],
    [L.rPlatter * 0.92, 0],
    [L.rPlatter * 0.91, 0.006 * S],
    [0, 0.006 * S]
  ], lodSeg(24, 18));
  const feltMesh = makeMesh('turntable_felt_mat', feltGeo, matFelt);
  feltMesh.position.set(0, 0.022 * S, 0);
  platterPivot.add(feltMesh);
  feltGeo.dispose();

  const vinylGeo = makeLatheProfile([
    [0, 0],
    [L.rDisc, 0],
    [L.rDisc, 0.006 * S],
    [L.rDisc * 0.95, 0.007 * S],
    [L.rDisc * 0.42, 0.007 * S],
    [L.rDisc * 0.38, 0.009 * S],
    [0, 0.009 * S]
  ], lodSeg(28, 20));
  const vinylMesh = markNamedPart(makeMesh('vinyl_disc_78rpm', vinylGeo, matVinyl));
  vinylMesh.position.set(0, 0.026 * S, 0);
  platterPivot.add(vinylMesh);
  vinylGeo.dispose();

  const matRecordLabel = makeCanvasDecal('mat_gramo_record_label', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.48;
    ctx2d.fillStyle = '#A8262A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VICTORIAN', cx, cy - 34, w * 0.62);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.fillText('78 RPM', cx, cy + 40, w * 0.52);
    ctx2d.fillStyle = '#201814';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 256, clipCircle: true, roughness: 0.45, metalness: 0.15 });
  mountSurfaceDecal('vinyl_center_label', vinylMesh, matRecordLabel, [L.rDisc * 0.68, L.rDisc * 0.68], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: platterPivot
  });

  const spindleGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.008 * S, 0.014 * S], [0.006 * S, 0.032 * S], [0.002 * S, 0.038 * S], [0, 0.039 * S]
  ], 12);
  const spindleMesh = makeMesh('turntable_spindle', spindleGeo, matBrass);
  spindleMesh.position.set(0, 0.030 * S, 0);
  platterPivot.add(spindleMesh);
  spindleGeo.dispose();

  // 3. Start / Speed Brake Lever (lever_pivot — mandatory hinge_mechanism baseline)
  const leverX = L.baseW * 0.37;
  const leverZ = L.baseD * 0.36;
  const quadrantGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.012 * S, 0.036 * S, 0.004 * S, 1, 2.8));
  const leverQuadrant = makeMesh('speed_lever_quadrant', quadrantGeo, matBrassTrim);
  leverQuadrant.position.set(leverX, L.deckTopY + 0.003 * S, leverZ);
  animGroup.add(leverQuadrant);
  quadrantGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverX, L.deckTopY + 0.008 * S, leverZ], {
    role: 'speed_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-42, 42] },
    defaultOpenRatio: playState
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_play_offset', { rot: [0, (playState - 0.5) * 0.72, 0] });

  const leverArmGeo = makeTaperedTube([
    [0, 0, 0],
    [0, 0.012 * S, 0.022 * S],
    [0, 0.018 * S, 0.048 * S]
  ], [0.006 * S, 0.005 * S, 0.0045 * S], 8, 8);
  const leverArm = makeMesh('speed_lever_arm', leverArmGeo, matBrass);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const rKnob = 0.011 * S;
  const leverKnob = makeMesh('speed_lever_knob', new THREE.SphereGeometry(rKnob, 10, 8), matWoodDark);
  leverKnob.position.set(0, 0.020 * S, 0.050 * S);
  leverOffset.add(leverKnob);

  // 4. Side Winding Hand Crank (crank_pivot on -X right wall)
  const crankWallX = -L.baseW * 0.5 - 0.004 * S;
  const crankY = L.bodyBotY + L.bodyH * 0.5;
  const crankZ = 0.015 * S;
  const crankEscutcheonGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.024 * S, 0.010 * S], [0.016 * S, 0.018 * S], [0, 0.018 * S]
  ], 14);
  const crankEscutcheon = makeMesh('crank_escutcheon', crankEscutcheonGeo, matBrassTrim);
  crankEscutcheon.rotation.z = Math.PI * 0.5;
  crankEscutcheon.position.set(crankWallX + 0.008 * S, crankY, crankZ);
  animGroup.add(crankEscutcheon);
  crankEscutcheonGeo.dispose();

  const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', animGroup, [crankWallX - 0.008 * S, crankY, crankZ], {
    role: 'winding_crank',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  const crankShaftGeo = makeTaperedTube([
    [0.018 * S, 0, 0],
    [-0.046 * S, 0, 0],
    [-0.058 * S, -0.045 * S, 0.022 * S],
    [-0.072 * S, -0.095 * S, 0.032 * S],
    [-0.092 * S, -0.095 * S, 0.032 * S]
  ], [0.0085 * S, 0.008 * S, 0.0075 * S, 0.0075 * S, 0.0065 * S], 14, 10);
  const crankShaft = markNamedPart(makeMesh('crank_shaft', crankShaftGeo, matBrass));
  crankPivot.add(crankShaft);
  crankShaftGeo.dispose();

  const crankHandleGeo = makeLatheProfile([
    [0, 0], [0.008 * S, 0], [0.014 * S, 0.018 * S], [0.016 * S, 0.048 * S], [0.011 * S, 0.072 * S], [0, 0.074 * S]
  ], 12);
  const crankHandle = makeMesh('crank_wood_grip', crankHandleGeo, matWoodDark);
  crankHandle.rotation.z = Math.PI * 0.5;
  crankHandle.position.set(-0.088 * S, -0.095 * S, 0.032 * S);
  crankPivot.add(crankHandle);
  crankHandleGeo.dispose();

  // 5. Rear Ornate Cast-Iron Horn Support Bracket
  const bracketFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.022 * S, 0.082 * S, 0.007 * S, 1, 2.8));
  const bracketFoot = markNamedPart(makeMesh('rear_bracket_base', bracketFootGeo, matIron));
  bracketFoot.position.set(0, L.deckTopY + 0.006 * S, L.bracketZ);
  animGroup.add(bracketFoot);
  bracketFootGeo.dispose();

  const bracketArmGeo = makeTaperedTube([
    [0, L.deckTopY + 0.006 * S, L.bracketZ],
    [0, L.deckTopY + 0.095 * S, L.bracketZ - 0.048 * S],
    [0, L.deckTopY + 0.195 * S, L.bracketZ - 0.035 * S],
    [0, L.elbowY, L.elbowZ]
  ], [0.028 * S, 0.024 * S, 0.020 * S, 0.022 * S], 16, 12, { profile: 'd_trim', aspect: 1.25, normalHint: [0, 0, 1] });
  const bracketArm = markNamedPart(makeMesh('rear_bracket_arm', bracketArmGeo, matIron));
  animGroup.add(bracketArm);
  bracketArmGeo.dispose();

  const bracketRingGeo = makeLatheProfile([
    [0, 0], [0.038 * S, 0], [0.042 * S, 0.016 * S], [0.036 * S, 0.036 * S], [0, 0.036 * S]
  ], 16);
  const bracketRing = makeMesh('rear_elbow_collar', bracketRingGeo, matBrassTrim);
  bracketRing.position.set(0, L.elbowY - 0.018 * S, L.elbowZ);
  animGroup.add(bracketRing);
  bracketRingGeo.dispose();

  // 6. Articulated Gooseneck Tonearm & Reproducer Soundbox (tonearm_pivot)
  const tonearmPivot = markNamedPart(mountPivotAtLocal('tonearm_pivot', animGroup, [0, L.tonearmPivotY, L.tonearmPivotZ], {
    role: 'tonearm_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-38, 22] },
    defaultOpenRatio: playState
  }));
  const tonearmOffset = makeOffsetGroup(tonearmPivot, 'tonearm_play_offset', {
    rot: [0, -0.42 + playState * 0.56, 0]
  });

  const swivelHubGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.028 * S, 0.018 * S], [0.024 * S, 0.042 * S], [0, 0.042 * S]
  ], 14);
  const swivelHub = makeMesh('tonearm_swivel_hub', swivelHubGeo, matBrass);
  swivelHub.position.set(0, -0.020 * S, 0);
  tonearmOffset.add(swivelHub);
  swivelHubGeo.dispose();

  const armDropY = L.platterY + 0.044 * S - L.tonearmPivotY;
  const armEndZ = L.platterZ - L.tonearmPivotZ + 0.045 * S;
  const tonearmTubeGeo = makeTaperedTube([
    [0, 0.008 * S, 0],
    [-0.042 * S, 0.002 * S, armEndZ * 0.36],
    [-0.068 * S, armDropY * 0.55, armEndZ * 0.72],
    [-0.052 * S, armDropY + 0.018 * S, armEndZ * 0.94],
    [-0.028 * S, armDropY + 0.016 * S, armEndZ]
  ], [0.018 * S, 0.015 * S, 0.012 * S, 0.010 * S, 0.009 * S], 18, 12);
  const tonearmTube = markNamedPart(makeMesh('tonearm_gooseneck', tonearmTubeGeo, matBrass));
  tonearmOffset.add(tonearmTube);
  tonearmTubeGeo.dispose();

  const soundboxGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, 0.005 * S], [0.026 * S, 0.015 * S], [0.022 * S, 0.019 * S], [0, 0.019 * S]
  ], 16);
  const soundbox = markNamedPart(makeMesh('tonearm_reproducer', soundboxGeo, matBrassTrim));
  soundbox.rotation.set(0.18, 0.25, Math.PI * 0.42);
  soundbox.position.set(-0.022 * S, armDropY + 0.014 * S, armEndZ + 0.006 * S);
  tonearmOffset.add(soundbox);
  soundboxGeo.dispose();

  const stylusGeo = makeLatheProfile([
    [0, 0], [0.0015 * S, 0], [0.0035 * S, 0.016 * S], [0, 0.016 * S]
  ], 8);
  const stylus = makeMesh('tonearm_stylus', stylusGeo, matIron);
  stylus.position.set(-0.022 * S, armDropY - 0.008 * S, armEndZ + 0.006 * S);
  tonearmOffset.add(stylus);
  stylusGeo.dispose();

  // Tonearm rest cradle post on front-right deck
  const restPostGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.010 * S, 0.012 * S], [0.007 * S, 0.052 * S], [0.013 * S, 0.062 * S], [0, 0.062 * S]
  ], 10);
  const restPost = makeMesh('tonearm_rest_post', restPostGeo, matBrassTrim);
  restPost.position.set(-L.baseW * 0.37, L.deckTopY - 0.004 * S, L.baseD * 0.25);
  animGroup.add(restPost);
  restPostGeo.dispose();

  // 7. Hero Fluted Morning-Glory Brass Horn (Watertight Double-Walled Hollow Bell + 8 Petal Ribs)
  const hornNeckGeo = makeTaperedTube([
    [0, L.elbowY - 0.008 * S, L.elbowZ],
    [0, L.elbowY + 0.052 * S, L.elbowZ - 0.012 * S],
    [0, L.elbowY + 0.095 * S, L.elbowZ + 0.028 * S],
    [0, L.elbowY + 0.118 * S, L.elbowZ + 0.075 * S]
  ], [L.rThroat * 0.92, L.rThroat * 0.98, L.rThroat * 1.08, L.rThroat * 1.24], 16, 14);
  const hornNeck = markNamedPart(makeMesh('brass_horn_neck', hornNeckGeo, matBrass));
  animGroup.add(hornNeck);
  hornNeckGeo.dispose();

  const hornBellGroup = markNamedPart(makeGroup('brass_horn_assembly'));
  hornBellGroup.position.set(0, L.elbowY + 0.114 * S, L.elbowZ + 0.066 * S);
  hornBellGroup.rotation.set(1.12, 0, 0);
  animGroup.add(hornBellGroup);

  const evalBellR = (u) => {
    const t = Math.max(0, Math.min(1, u));
    return L.rThroat * 1.15 + (L.rBell - L.rThroat * 1.15) * Math.pow(t, 2.35);
  };

  // Watertight double-walled hollow bell lathe (outer wall -> rolled rim -> inner hollow cavity)
  const bellPairs = [[0, 0], [evalBellR(0), 0]];
  const bellSteps = 14;
  for (let i = 1; i <= bellSteps; i++) {
    const u = i / bellSteps;
    bellPairs.push([evalBellR(u), u * L.bellLen]);
  }
  const rLip = 0.011 * S;
  bellPairs.push([L.rBell + rLip, L.bellLen + rLip * 0.45]);
  bellPairs.push([L.rBell + rLip * 0.35, L.bellLen + rLip]);
  bellPairs.push([L.rBell - 0.008 * S, L.bellLen + rLip * 0.25]);
  for (let i = bellSteps - 1; i >= 2; i--) {
    const u = i / bellSteps;
    bellPairs.push([Math.max(0.010 * S, evalBellR(u) - 0.011 * S), u * L.bellLen]);
  }
  bellPairs.push([0, L.bellLen * 0.12]);

  const hornBellGeo = makeLatheProfile(bellPairs, lodSeg(32, 24), null, 45);
  const hornBellMesh = markNamedPart(makeMesh('brass_horn_bell', hornBellGeo, matBrass));
  hornBellGroup.add(hornBellMesh);
  hornBellGeo.dispose();

  // Ornate throat ferrule ring at base of bell
  const throatRingGeo = makeLatheProfile([
    [0, 0], [L.rThroat * 1.48, 0], [L.rThroat * 1.56, 0.012 * S], [L.rThroat * 1.42, 0.026 * S], [0, 0.026 * S]
  ], 16);
  const throatRing = makeMesh('horn_throat_collar', throatRingGeo, matBrassTrim);
  throatRing.position.set(0, -0.006 * S, 0);
  hornBellGroup.add(throatRing);
  throatRingGeo.dispose();

  // 8 Sculpted Morning-Glory Exterior Petal Ribs running seamlessly from throat to bell lip
  const ribCount = 8;
  for (let rIdx = 0; rIdx < ribCount; rIdx++) {
    const ang = (rIdx / ribCount) * Math.PI * 2;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const pts = [];
    const rads = [];
    for (let j = 0; j <= 8; j++) {
      const u = 0.04 + (j / 8) * 0.96;
      const rr = evalBellR(u) + 0.0035 * S;
      pts.push([ca * rr, u * L.bellLen, sa * rr]);
      rads.push((0.0042 + 0.0055 * u) * S);
    }
    const ribGeo = makeTaperedTube(pts, rads, 10, 6);
    const ribMesh = makeMesh(`horn_petal_rib_${rIdx + 1}`, ribGeo, matBrassTrim);
    hornBellGroup.add(ribMesh);
    ribGeo.dispose();
  }

  // Deep interior throat acoustic resonator cap (subtle localized warm glow in nightMode)
  const acousticCoreGeo = makeLatheProfile([
    [0, 0], [L.rThroat * 0.85, 0], [L.rThroat * 0.65, 0.018 * S], [0, 0.024 * S]
  ], 12);
  const acousticCore = makeMesh('horn_throat_resonator', acousticCoreGeo, matLamp, false);
  acousticCore.position.set(0, L.bellLen * 0.13, 0);
  hornBellGroup.add(acousticCore);
  acousticCoreGeo.dispose();

  // 8. Optional Structure Knob: Side 78 RPM Vinyl Record Rack + Deck Needle Tin
  if (hasRecordRack) {
    const rackGroup = markNamedPart(makeGroup('vinyl_record_rack'));
    rackGroup.position.set(L.rackX, 0, -0.02 * S);
    animGroup.add(rackGroup);

    const rackBaseH = 0.026 * S;
    const rackBaseGeo = makeRoundedBox(0.145 * S, rackBaseH, 0.24 * S, 0.007 * S, { segments: 2, smoothness: L.smooth });
    const rackBase = makeMesh('record_rack_base', rackBaseGeo, matWoodDark);
    rackBase.position.set(0, rackBaseH * 0.5, 0);
    rackGroup.add(rackBase);
    rackBaseGeo.dispose();

    const hoopGeo = makeTaperedTube([
      [-0.048 * S, rackBaseH * 0.6, 0],
      [-0.052 * S, 0.125 * S, 0],
      [0, 0.155 * S, 0],
      [0.052 * S, 0.125 * S, 0],
      [0.048 * S, rackBaseH * 0.6, 0]
    ], 0.0045 * S, 12, 6);
    for (let hIdx = 0; hIdx < 4; hIdx++) {
      const hz = (-0.088 + hIdx * 0.058) * S;
      const hoop = makeMesh(`record_rack_hoop_${hIdx + 1}`, hoopGeo, matBrassTrim);
      hoop.position.set(0, 0, hz);
      rackGroup.add(hoop);
    }
    hoopGeo.dispose();

    const sleeveGeo = makeRoundedBox(0.185 * S, 0.185 * S, 0.010 * S, 0.003 * S, 1, 2.5);
    const peekingDiscGeo = makeLatheProfile([
      [0, 0], [0.086 * S, 0], [0.086 * S, 0.005 * S], [0, 0.005 * S]
    ], 18);
    for (let dIdx = 0; dIdx < 3; dIdx++) {
      const dz = (-0.059 + dIdx * 0.058) * S;
      const tilt = (rand() - 0.5) * 0.05;
      const slMat = dIdx % 2 === 0 ? matSleeveA : matSleeveB;
      const sleeve = makeMesh(`rack_vinyl_sleeve_${dIdx + 1}`, sleeveGeo, slMat);
      sleeve.position.set(0, rackBaseH + 0.090 * S, dz);
      sleeve.rotation.set(0.06 + tilt, 0, (dIdx - 1) * 0.025);
      rackGroup.add(sleeve);

      const disc = makeMesh(`rack_vinyl_disc_${dIdx + 1}`, peekingDiscGeo, matVinyl);
      disc.rotation.x = Math.PI * 0.5;
      disc.position.set(0.012 * S, rackBaseH + 0.112 * S, dz + 0.002 * S);
      rackGroup.add(disc);
    }
    sleeveGeo.dispose();
    peekingDiscGeo.dispose();

    // Small brass steel-needle tin resting on rear-left corner of the deck
    const rTin = 0.028 * S;
    const tinGeo = makeLatheProfile([
      [0, 0], [rTin, 0], [rTin * 1.04, 0.012 * S], [rTin * 1.04, 0.018 * S], [rTin * 0.96, 0.021 * S], [0, 0.021 * S]
    ], 16);
    const needleTin = markNamedPart(makeMesh('deck_needle_tin', tinGeo, matBrass));
    needleTin.position.set(L.baseW * 0.36, L.deckTopY - 0.002 * S, -L.baseD * 0.33);
    animGroup.add(needleTin);
    tinGeo.dispose();

    const matTinDecal = makeCanvasDecal('mat_gramo_tin_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#2B4C38';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 20px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('STEEL', cx, cy - 10, w * 0.62);
      ctx2d.font = 'bold 14px Georgia, serif';
      ctx2d.fillText('NEEDLES', cx, cy + 12, w * 0.64);
    }, { size: 128, clipCircle: true, roughness: 0.38, metalness: 0.25 });
    mountSurfaceDecal('deck_needle_tin_label', needleTin, matTinDecal, [rTin * 1.65, rTin * 1.65], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });
  }

  rivetGeo.dispose();

  // Sockets & Analytical Colliders
  addSocket('top_stack', platterPivot, [0, 0.036 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [L.baseW * 0.36, L.deckTopY + 0.002 * S, -L.baseD * 0.33], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('horn_vfx', hornBellGroup, [0, L.bellLen + 0.02 * S, 0], [-Math.PI * 0.5, 0, 0], {
    accepts: ['vfx_status', 'vfx_muzzle']
  });

  addAutoCollider([skirtMesh, bodyMesh, crownMesh, platterMesh], {
    name: 'col_gramophone_cabinet',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_brass_horn',
    type: 'sphere',
    parentNode: hornBellGroup,
    center: [0, L.bellLen * 0.68, 0],
    radius: L.rBell * 0.92,
    layer: 'prop'
  });
  if (hasRecordRack) {
    addCollider({
      name: 'col_vinyl_rack',
      type: 'box',
      parentNode: animGroup,
      center: [L.rackX, 0.11 * S, -0.02 * S],
      halfExtents: [0.095 * S, 0.11 * S, 0.125 * S],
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