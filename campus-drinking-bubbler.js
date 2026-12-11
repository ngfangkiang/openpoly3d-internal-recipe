// Asset: campus_drinking_bubbler | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Floor-standing campus drinking bubbler with recessed stainless basin, push-bar lever,
// optional touchless bottle-filler tower, side pet bowl, and hinged rear service panel.

export const meta = {
  id: 'campus_drinking_bubbler',
  name: 'Campus Drinking Bubbler',
  pack: 'school_campus',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_lever', 'hydration_station', 'customizable_colorway'],
  sceneTags: ['school', 'campus', 'bubbler', 'drinking_fountain', 'hydration', 'fixture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Basin deck rim for small props or cups',
    cup_slot: 'Bottle-filler drip grate or side ledge for reusable water bottles',
    wall_mount: 'Rear plumbing bulkhead interface on -Z face'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'stainless_campus',
      options: ['stainless_campus', 'retro_mint', 'terrazzo_park']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stationHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.80,
      max: 1.12,
      step: 0.04
    },
    hasBottleFiller: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSidePetBowl: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.2
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Campus Bottle Station',
      values: {
        colorway: 'stainless_campus',
        accentColor: '',
        stationHeight: 0.96,
        hasBottleFiller: true,
        hasSidePetBowl: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Retro Junior Bubbler',
      values: {
        colorway: 'retro_mint',
        accentColor: '',
        stationHeight: 0.80,
        hasBottleFiller: false,
        hasSidePetBowl: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Full Campus Hydration Hub',
      values: {
        colorway: 'stainless_campus',
        accentColor: '',
        stationHeight: 1.12,
        hasBottleFiller: true,
        hasSidePetBowl: true,
        openAmount: 0.8,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Courtyard Station',
      values: {
        colorway: 'terrazzo_park',
        accentColor: '#00E5FF',
        stationHeight: 0.96,
        hasBottleFiller: true,
        hasSidePetBowl: true,
        openAmount: 0.6,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Park Pedestal & Pet Bowl',
      values: {
        colorway: 'terrazzo_park',
        accentColor: '#3FB950',
        stationHeight: 0.92,
        hasBottleFiller: false,
        hasSidePetBowl: true,
        openAmount: 0.4,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'campus_locker_bank',
    'classroom_desk_chair',
    'school_hallway_bench',
    'campus_recycling_station'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['stainless_campus', 'retro_mint', 'terrazzo_park'], 'stainless_campus');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stationHeight = clamp(options.stationHeight, 0.80, 1.12, 0.96);
  const hasBottleFiller = options.hasBottleFiller !== undefined ? Boolean(options.hasBottleFiller) : true;
  const hasSidePetBowl = options.hasSidePetBowl !== undefined ? Boolean(options.hasSidePetBowl) : false;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, stationHeight, hasBottleFiller, hasSidePetBowl, openAmount, nightMode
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
    stainless_campus: {
      body: '#B8C4D0',
      basin: '#D4DFE8',
      trim: '#3A424E',
      rubber: '#2B3038',
      accent: '#2F6FD6',
      glow: '#00E5FF',
      bodyRough: 0.34,
      bodyMetal: 0.48
    },
    retro_mint: {
      body: '#7EC4B2',
      basin: '#DCE6EE',
      trim: '#3D4D4A',
      rubber: '#2B3332',
      accent: '#E86A4A',
      glow: '#FF9E2C',
      bodyRough: 0.46,
      bodyMetal: 0.08
    },
    terrazzo_park: {
      body: '#C9C2B6',
      basin: '#C8D3DC',
      trim: '#4A5058',
      rubber: '#34383E',
      accent: '#3B8C5A',
      glow: '#3FB950',
      bodyRough: 0.72,
      bodyMetal: 0.04
    }
  };
  const pal = PALETTES[colorway] || PALETTES.stainless_campus;
  const accentHex = resolveHex(accentColor, pal.accent);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = 1.0;
  const plinthH = 0.062;
  const pedW = 0.42;
  const pedD = 0.38;
  const basinH = 0.115;
  const basinW = 0.48;
  const basinD = 0.44;
  const basinBottomY = stationHeight - basinH;
  const pedH = basinBottomY - plinthH;
  const towerW = 0.44;
  const towerD = 0.22;
  const towerH = 0.62;
  const towerZ = -basinD * 0.5 + towerD * 0.5;
  const leverY = basinBottomY - 0.055;
  const leverZ = pedD * 0.5 + 0.008;
  const rDrain = 0.044;
  const rSpout = 0.013;
  const rPetBowl = 0.135;
  const petBowlX = -(pedW * 0.5 + rPetBowl + 0.045);

  const L = strictLayout({
    S,
    stationH: stationHeight,
    plinthH,
    pedW,
    pedD,
    pedH,
    basinW,
    basinH,
    basinD,
    basinBottomY,
    towerW,
    towerD,
    towerH,
    towerZ,
    leverY,
    leverZ,
    rDrain,
    rSpout,
    rPetBowl,
    petBowlX,
    smoothness: clamp(roleProfile.smoothness, 2.2, 2.55, 2.35)
  });

  const matBody = makeMat('mat_bubbler_body', 'primary_surface', {
    color: pal.body,
    roughness: pal.bodyRough,
    metalness: pal.bodyMetal,
    hdrMetalness: pal.bodyMetal > 0.2 ? 0.82 : 0.14,
    microKind: colorway === 'terrazzo_park' ? 'stone' : 'panel_lines',
    weathering: 'subtle'
  });
  const matBasin = makeMat('mat_bubbler_basin', 'metal_hardware', {
    color: pal.basin,
    roughness: 0.20,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matTrim = makeMat('mat_bubbler_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.54,
    metalness: 0.22,
    microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_bubbler_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matAccent = makeMat('mat_bubbler_accent', 'cloth_accent', {
    color: accentHex,
    roughness: 0.42,
    metalness: 0.06
  });
  const matWater = makeMat('mat_bubbler_water', 'glass_clear', {
    color: '#8FD3F4',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.78,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLed = makeMat('mat_bubbler_led', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_bubbler_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#26303D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4DFE8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.moveTo(46, 28);
    ctx2d.quadraticCurveTo(64, 56, 46, 78);
    ctx2d.quadraticCurveTo(28, 56, 46, 28);
    ctx2d.fill();
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('FRESH H2O', 82, 52, w - 98);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('PUSH BAR TO DRINK', 82, 82, w - 98);
  }, {
    width: 256,
    height: 112,
    roughness: 0.34,
    metalness: 0.18,
    transparent: false
  });

  const matScreenDecal = makeCanvasDecal('mat_bubbler_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1E2E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E4668';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#7CE8FF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('BOTTLES SAVED', 26, 48, w - 52);
    ctx2d.fillStyle = '#EEF8FF';
    ctx2d.font = 'bold 62px monospace';
    ctx2d.fillText('04,821', 26, 122, w - 150);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(26, 152, 220, 22);
    ctx2d.fillStyle = '#1C354A';
    ctx2d.fillRect(252, 152, 60, 22);
    ctx2d.fillStyle = '#9AD8B0';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('FILTER OK', 330, 171, w - 350);
  }, {
    width: 512,
    height: 208,
    roughness: 0.14,
    metalness: 0.08,
    transparent: false,
    dayEmissive: '#35A8D8',
    dayEmissiveIntensity: 0.25,
    nightEmissive: '#4CE0FF',
    nightEmissiveIntensity: 0.95
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.stainless_campus;
    const aHex = rHex(applied.accentColor, p.accent);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bubbler_body) {
      matByName.mat_bubbler_body.color.set(p.body);
      setBasePbr(matByName.mat_bubbler_body, {
        roughness: p.bodyRough,
        metalness: p.bodyMetal,
        hdrMetalness: p.bodyMetal > 0.2 ? 0.82 : 0.14
      });
    }
    if (matByName.mat_bubbler_basin) matByName.mat_bubbler_basin.color.set(p.basin);
    if (matByName.mat_bubbler_trim) matByName.mat_bubbler_trim.color.set(p.trim);
    if (matByName.mat_bubbler_rubber) matByName.mat_bubbler_rubber.color.set(p.rubber);
    if (matByName.mat_bubbler_accent) matByName.mat_bubbler_accent.color.set(aHex);
    if (matByName.mat_bubbler_led) {
      matByName.mat_bubbler_led.color.set(gHex);
      setDayEmissive(matByName.mat_bubbler_led, gHex, 0.28);
      setNightEmissive(matByName.mat_bubbler_led, gHex, 1.45);
    }
    if (matByName.mat_bubbler_screen_decal) {
      setDayEmissive(matByName.mat_bubbler_screen_decal, '#35A8D8', 0.25);
      setNightEmissive(matByName.mat_bubbler_screen_decal, '#4CE0FF', 0.95);
    }
  });

  const mainColGroup = makeGroup('bubbler_main_group');
  animGroup.add(mainColGroup);

  // 1. Floor plinth & stepped rubber base gasket
  const baseGasket = makeMesh(
    'bubbler_base_gasket',
    makeRoundedBox(L.pedW + 0.082, 0.022, L.pedD + 0.082, 0.008, 2, 2.4),
    matRubber
  );
  baseGasket.position.set(0, 0.011, 0);
  mainColGroup.add(baseGasket);

  const plinthMesh = markNamedPart(makeMesh(
    'bubbler_plinth',
    bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.056, L.plinthH - 0.016, L.pedD + 0.056, 0.014, 2, L.smoothness, 0.95)),
    matTrim
  ));
  plinthMesh.position.set(0, 0.016 + (L.plinthH - 0.016) * 0.5, 0);
  mainColGroup.add(plinthMesh);

  const boltGeo = makeLatheProfile([[0, 0], [0.011, 0], [0.011, 0.009], [0.008, 0.013], [0, 0.013]], 8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`bubbler_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBasin);
      bolt.position.set(sx * (L.pedW * 0.5 + 0.012), L.plinthH - 0.004, sz * (L.pedD * 0.5 + 0.012));
      mainColGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Main chiller pedestal column
  const pedestalMesh = markNamedPart(makeMesh(
    'bubbler_pedestal',
    makeRoundedBox(L.pedW, L.pedH + 0.016, L.pedD, 0.032, 2, L.smoothness, 1.03),
    matBody
  ));
  pedestalMesh.position.set(0, L.plinthH + L.pedH * 0.5, 0);
  mainColGroup.add(pedestalMesh);

  // Front recessed chiller apron & campus plaque
  const frontApronH = Math.min(0.36, L.pedH * 0.48);
  const frontApronY = L.plinthH + L.pedH * 0.42;
  const frontApron = makeMesh(
    'bubbler_front_apron',
    makeRecessedPanel(L.pedW * 0.74, frontApronH, 0.026, 0.024, 0.014, 0.006, { upAxis: '+z' }),
    matTrim
  );
  frontApron.position.set(0, frontApronY, L.pedD * 0.5 + 0.004);
  mainColGroup.add(frontApron);

  const frontPlaque = markNamedPart(makeMesh(
    'bubbler_front_plaque',
    bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.105, 0.016, 0.006, 1, 2.5)),
    matBasin
  ));
  mountOnBounds(frontPlaque, frontApron, '+z', 0.002, [0, frontApronH * 0.14, 0], mainColGroup);
  mountSurfaceDecal('bubbler_plaque_decal', frontPlaque, matPlaqueDecal, [0.215, 0.088], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: mainColGroup
  });

  // Lower front intake vent slats
  const slatGeo = makeRoundedBox(L.pedW * 0.56, 0.011, 0.014, 0.004, 1, 2.5);
  for (let i = 0; i < 3; i++) {
    const slat = makeMesh(`bubbler_front_slat_${i + 1}`, slatGeo, matRubber);
    slat.position.set(0, frontApronY - frontApronH * 0.20 - i * 0.026, L.pedD * 0.5 + 0.009);
    slat.rotation.x = 0.28;
    mainColGroup.add(slat);
  }
  slatGeo.dispose();

  // Side cooling louver bays (+X / -X)
  const sideVentH = Math.min(0.28, L.pedH * 0.38);
  const sideVentY = L.plinthH + L.pedH * 0.52;
  const sideSlatGeo = makeRoundedBox(0.014, 0.011, L.pedD * 0.48, 0.004, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sideBay = makeMesh(
      `bubbler_side_vent_${tag}`,
      makeRecessedPanel(0.024, sideVentH, L.pedD * 0.58, 0.020, 0.012, 0.005, { upAxis: sgn > 0 ? '+x' : '-x' }),
      matTrim
    );
    sideBay.position.set(sgn * (L.pedW * 0.5 + 0.003), sideVentY, 0);
    mainColGroup.add(sideBay);

    for (let i = 0; i < 4; i++) {
      const slat = makeMesh(`bubbler_side_slat_${tag}_${i + 1}`, sideSlatGeo, matRubber);
      slat.position.set(sgn * (L.pedW * 0.5 + 0.009), sideVentY + sideVentH * 0.24 - i * 0.044, 0);
      slat.rotation.z = -sgn * 0.30;
      mainColGroup.add(slat);
    }
  }
  sideSlatGeo.dispose();

  // Rear recessed utility bay, outward-swinging service door, and plumbing pipes (-Z)
  const rearBayW = L.pedW * 0.72;
  const rearBayH = Math.min(0.42, L.pedH * 0.58);
  const rearBayY = L.plinthH + L.pedH * 0.54;
  const rearBay = makeMesh(
    'bubbler_rear_bay',
    makeRecessedPanel(rearBayW, rearBayH, 0.032, 0.022, 0.020, 0.006, { upAxis: '-z' }),
    matTrim
  );
  rearBay.position.set(0, rearBayY, -L.pedD * 0.5 - 0.002);
  mainColGroup.add(rearBay);

  const doorW = rearBayW - 0.048;
  const doorH = rearBayH - 0.048;
  const doorPivot = markNamedPart(mountPivotAtLocal(
    'door_service_pivot',
    animGroup,
    [doorW * 0.5, rearBayY, -L.pedD * 0.5 - 0.018],
    {
      role: 'service_door',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [0, 110] },
      defaultOpenRatio: 0
    }
  ));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_service_offset', { rot: [0, 0, 0] });
  const serviceDoor = markNamedPart(makeMesh(
    'bubbler_service_door',
    bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, 0.016, 0.006, 1, 2.4)),
    matBody
  ));
  serviceDoor.position.set(-doorW * 0.5, 0, -0.008);
  const serviceLatch = makeMesh(
    'bubbler_service_latch',
    bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.064, 0.016, 0.005, 1, 2.5)),
    matBasin
  );
  serviceLatch.position.set(-doorW + 0.034, 0, -0.018);
  doorOffset.add(serviceDoor, serviceLatch);

  // Rear exposed chrome supply & P-trap drain pipes
  const supplyPipeGeo = makeTaperedTube(
    [
      [-0.075, L.plinthH + 0.13, -L.pedD * 0.5 + 0.015],
      [-0.075, L.plinthH + 0.13, -L.pedD * 0.5 - 0.042],
      [-0.075, L.plinthH * 0.5, -L.pedD * 0.5 - 0.042]
    ],
    0.014, 10, 8
  );
  const drainPipeGeo = makeTaperedTube(
    [
      [0.065, L.plinthH + 0.15, -L.pedD * 0.5 + 0.015],
      [0.065, L.plinthH + 0.15, -L.pedD * 0.5 - 0.048],
      [0.065, L.plinthH * 0.5, -L.pedD * 0.5 - 0.048]
    ],
    0.020, 10, 8
  );
  const supplyPipe = makeMesh('bubbler_rear_supply_pipe', supplyPipeGeo, matBasin);
  const drainPipe = makeMesh('bubbler_rear_drain_pipe', drainPipeGeo, matTrim);
  mainColGroup.add(supplyPipe, drainPipe);
  supplyPipeGeo.dispose();
  drainPipeGeo.dispose();

  // 3. Upper cantilevered basin deck, hollow stainless bowl & drain strainer
  const basinShroud = markNamedPart(makeMesh(
    'bubbler_basin_shroud',
    bakeConvexEdgeHighlight(makeRoundedBox(L.basinW, L.basinH * 0.58, L.basinD, 0.024, 2, L.smoothness, 1.04)),
    matBody
  ));
  basinShroud.position.set(0, L.basinBottomY + L.basinH * 0.29, 0.022);
  mainColGroup.add(basinShroud);

  const basinRimH = L.basinH * 0.52;
  const basinBowlGeo = makeRecessedPanel(
    L.basinW - 0.020,
    basinRimH,
    L.basinD - 0.020,
    0.044,
    basinRimH * 0.72,
    0.014,
    { upAxis: '+y' }
  );
  const basinBowl = markNamedPart(makeMesh('bubbler_basin_bowl', basinBowlGeo, matBasin));
  basinBowl.position.set(0, L.stationH - basinRimH * 0.5, 0.022);
  mainColGroup.add(basinBowl);
  basinBowlGeo.dispose();

  const basinFloorY = L.stationH - basinRimH * 0.72;
  const drainGeo = makeLatheProfile([
    [0, 0],
    [L.rDrain, 0],
    [L.rDrain, 0.008],
    [L.rDrain * 0.78, 0.011],
    [0, 0.011]
  ], 14);
  const drainGrate = markNamedPart(makeMesh('bubbler_drain_grate', drainGeo, matTrim));
  drainGrate.position.set(-0.025, basinFloorY + 0.003, 0.018);
  mainColGroup.add(drainGrate);
  drainGeo.dispose();

  // Rear anti-splash lip along the back of the basin
  const splashLip = makeMesh(
    'bubbler_backsplash_lip',
    makeRoundedBox(L.basinW - 0.032, 0.054, 0.036, 0.010, 2, 2.4),
    matBasin
  );
  splashLip.position.set(0, L.stationH + 0.020, -L.basinD * 0.5 + 0.040);
  mainColGroup.add(splashLip);

  // 4. Chrome bubbler spout & sanitary mouth guard (front-right of basin)
  const spoutX = 0.135;
  const spoutZ = 0.145;
  const spoutBaseGeo = makeLatheProfile([
    [0, 0],
    [0.028, 0],
    [0.026, 0.014],
    [0.017, 0.028],
    [0, 0.028]
  ], 12);
  const spoutBase = makeMesh('bubbler_spout_base', spoutBaseGeo, matBasin);
  spoutBase.position.set(spoutX, L.stationH - 0.006, spoutZ);
  mainColGroup.add(spoutBase);
  spoutBaseGeo.dispose();

  const spoutNeckGeo = makeTaperedTube(
    [
      [spoutX, L.stationH + 0.016, spoutZ],
      [spoutX - 0.008, L.stationH + 0.068, spoutZ - 0.008],
      [spoutX - 0.038, L.stationH + 0.088, spoutZ - 0.032]
    ],
    [L.rSpout, L.rSpout * 0.92, L.rSpout * 0.78],
    10,
    8
  );
  const spoutNeck = markNamedPart(makeMesh('bubbler_spout_neck', spoutNeckGeo, matBasin));
  mainColGroup.add(spoutNeck);
  spoutNeckGeo.dispose();

  const guardGeo = makeTaperedTube(
    [
      [spoutX + 0.014, L.stationH + 0.022, spoutZ + 0.012],
      [spoutX + 0.018, L.stationH + 0.098, spoutZ + 0.016],
      [spoutX - 0.026, L.stationH + 0.118, spoutZ - 0.022],
      [spoutX - 0.052, L.stationH + 0.082, spoutZ - 0.044]
    ],
    0.011,
    12,
    8,
    { profile: 'd_trim', normalHint: [0, 1, 0] }
  );
  const mouthGuard = markNamedPart(makeMesh('bubbler_mouth_guard', guardGeo, matTrim));
  mainColGroup.add(mouthGuard);
  guardGeo.dispose();

  // 5. Interactive push-bar lever (Zeroed Rest Pose via makeOffsetGroup)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.leverY, L.leverZ], {
    role: 'push_bar',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 18] },
    defaultOpenRatio: openAmount
  }));
  const leverOff = makeOffsetGroup(leverPivot, 'lever_press_offset', { rot: [openAmount * 0.28, 0, 0] });

  const pushBar = markNamedPart(makeMesh(
    'bubbler_push_bar',
    bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.056, 0.026, 0.009, 2, 2.4)),
    matBasin
  ));
  pushBar.position.set(0, -0.008, 0.024);
  const pushPad = makeMesh(
    'bubbler_push_pad',
    bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.036, 0.014, 0.005, 1, 2.5)),
    matAccent
  );
  pushPad.position.set(0, -0.008, 0.036);
  leverOff.add(pushBar, pushPad);

  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `bubbler_lever_arm_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * 0.088, -0.006, 0.022],
      [sgn * 0.088, -0.006, -0.026],
      0.010,
      matTrim,
      { parent: leverOff, embed: 0.008 }
    );
  }

  // Active parabolic water stream when push-bar is depressed
  if (openAmount > 0.05) {
    const arcPeakY = L.stationH + 0.125 + openAmount * 0.065;
    const waterArcGeo = makeTaperedTube(
      [
        [spoutX - 0.036, L.stationH + 0.088, spoutZ - 0.030],
        [spoutX - 0.072, arcPeakY, spoutZ - 0.068],
        [-0.010, L.stationH + 0.085, 0.035],
        [-0.024, basinFloorY + 0.012, 0.018]
      ],
      [0.0065, 0.0085, 0.0075, 0.010],
      16,
      8
    );
    const waterArc = markNamedPart(makeMesh('bubbler_water_arc', waterArcGeo, matWater, false));
    animGroup.add(waterArc);
    waterArcGeo.dispose();

    const rippleGeo = makeLatheProfile([
      [0, 0],
      [0.034, 0],
      [0.034, 0.005],
      [0.018, 0.009],
      [0, 0.006]
    ], 12);
    const waterRipple = makeMesh('bubbler_water_ripple', rippleGeo, matWater, false);
    waterRipple.position.set(-0.024, basinFloorY + 0.011, 0.018);
    animGroup.add(waterRipple);
    rippleGeo.dispose();
  }

  // 6. Optional overhead touchless bottle-filler tower
  let towerColGroup = null;
  if (hasBottleFiller) {
    towerColGroup = makeGroup('bubbler_tower_group');
    animGroup.add(towerColGroup);

    const towerBaseY = L.stationH - 0.015;
    const towerBody = markNamedPart(makeMesh(
      'bubbler_tower_body',
      makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.026, 2, L.smoothness, 0.96),
      matBody
    ));
    towerBody.position.set(0, towerBaseY + L.towerH * 0.5, L.towerZ);
    towerColGroup.add(towerBody);

    // Recessed bottle-filling alcove on +Z
    const alcoveH = 0.36;
    const alcoveY = towerBaseY + 0.22;
    const alcoveMesh = markNamedPart(makeMesh(
      'bubbler_bottle_alcove',
      makeRecessedPanel(L.towerW * 0.72, alcoveH, 0.095, 0.026, 0.072, 0.010, { upAxis: '+z' }),
      matTrim
    ));
    alcoveMesh.position.set(0, alcoveY, L.towerZ + L.towerD * 0.5 - 0.022);
    towerColGroup.add(alcoveMesh);

    // Overhead sensor hood & LCD bottle counter
    const hoodH = 0.145;
    const hoodD = L.towerD + 0.075;
    const hoodY = towerBaseY + L.towerH - hoodH * 0.5 + 0.008;
    const towerHood = markNamedPart(makeMesh(
      'bubbler_tower_hood',
      bakeConvexEdgeHighlight(makeRoundedBox(L.towerW + 0.018, hoodH, hoodD, 0.020, 2, L.smoothness)),
      matTrim
    ));
    towerHood.position.set(0, hoodY, L.towerZ + 0.036);
    towerColGroup.add(towerHood);

    const screenBezel = makeMesh(
      'bubbler_screen_bezel',
      bakeConvexEdgeHighlight(makeRoundedBox(0.275, 0.105, 0.016, 0.006, 1, 2.5)),
      matRubber
    );
    mountOnBounds(screenBezel, towerHood, '+z', 0.002, [-0.022, 0, 0], towerColGroup);
    mountSurfaceDecal('bubbler_screen_decal', screenBezel, matScreenDecal, [0.252, 0.088], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: towerColGroup
    });

    const filterLed = makeMesh('bubbler_filter_led', new THREE.SphereGeometry(0.012, 8, 6), matLed, false);
    filterLed.position.set(0.152, hoodY + 0.012, L.towerZ + 0.036 + hoodD * 0.5 + 0.006);
    towerColGroup.add(filterLed);

    // Overhead bottle nozzle, IR sensor eye & alcove LED light strip
    const bottleNozzleGeo = makeLatheProfile([
      [0, 0],
      [0.012, 0],
      [0.016, 0.032],
      [0.022, 0.044],
      [0, 0.044]
    ], 10);
    const bottleNozzle = markNamedPart(makeMesh('bubbler_bottle_nozzle', bottleNozzleGeo, matBasin));
    bottleNozzle.position.set(0, alcoveY + alcoveH * 0.5 - 0.028, L.towerZ + L.towerD * 0.5 + 0.018);
    towerColGroup.add(bottleNozzle);
    bottleNozzleGeo.dispose();

    const irSensor = makeMesh(
      'bubbler_ir_sensor',
      makeRoundedBox(0.048, 0.022, 0.012, 0.005, 1, 2.5),
      matRubber
    );
    irSensor.position.set(0, alcoveY + 0.065, L.towerZ + L.towerD * 0.5 - 0.038);
    towerColGroup.add(irSensor);

    const alcoveLedBar = makeMesh(
      'bubbler_alcove_led',
      makeRoundedBox(L.towerW * 0.52, 0.012, 0.018, 0.004, 1, 2.5),
      matLed,
      false
    );
    alcoveLedBar.position.set(0, alcoveY + alcoveH * 0.5 - 0.012, L.towerZ + L.towerD * 0.5 - 0.006);
    towerColGroup.add(alcoveLedBar);

    const bottleTray = makeMesh(
      'bubbler_bottle_tray',
      bakeConvexEdgeHighlight(makeRoundedBox(L.towerW * 0.62, 0.018, 0.105, 0.006, 1, 2.5)),
      matBasin
    );
    bottleTray.position.set(0, L.stationH + 0.040, L.towerZ + L.towerD * 0.5 + 0.010);
    towerColGroup.add(bottleTray);

    // Rear tower structural spine for back-3/4 visual richness
    const rearSpine = makeMesh(
      'bubbler_tower_rear_spine',
      bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.towerH - 0.08, 0.026, 0.008, 1, 2.4)),
      matTrim
    );
    rearSpine.position.set(0, towerBaseY + L.towerH * 0.5, L.towerZ - L.towerD * 0.5 - 0.008);
    towerColGroup.add(rearSpine);
  }

  // 7. Optional low side pet drinking bowl (-X)
  let petColGroup = null;
  if (hasSidePetBowl) {
    petColGroup = makeGroup('bubbler_pet_bowl_group');
    animGroup.add(petColGroup);

    const petFootGeo = makeLatheProfile([
      [0, 0],
      [L.rPetBowl * 0.82, 0],
      [L.rPetBowl * 0.78, 0.022],
      [L.rPetBowl * 0.68, 0.11],
      [L.rPetBowl, 0.145],
      [L.rPetBowl, 0.195],
      [L.rPetBowl - 0.022, 0.195],
      [L.rPetBowl - 0.028, 0.140],
      [0, 0.135]
    ], 16);
    const petBowlMesh = markNamedPart(makeMesh('bubbler_pet_bowl', petFootGeo, matBasin));
    petBowlMesh.position.set(L.petBowlX, 0, 0.02);
    petColGroup.add(petBowlMesh);
    petFootGeo.dispose();

    const petRubberRim = makeMesh(
      'bubbler_pet_gasket',
      makeLatheProfile([
        [0, 0],
        [L.rPetBowl * 0.88, 0],
        [L.rPetBowl * 0.86, 0.018],
        [0, 0.018]
      ], 16),
      matRubber
    );
    petRubberRim.position.set(L.petBowlX, 0, 0.02);
    petColGroup.add(petRubberRim);

    const petDrain = makeMesh(
      'bubbler_pet_drain',
      makeLatheProfile([[0, 0], [0.026, 0], [0.026, 0.007], [0, 0.007]], 10),
      matTrim
    );
    petDrain.position.set(L.petBowlX, 0.138, 0.02);
    petColGroup.add(petDrain);

    // Bridge arm & filler spout connecting pet bowl to main pedestal
    makeStrutBetween(
      'bubbler_pet_bridge',
      [-L.pedW * 0.5 + 0.02, 0.095, 0.02],
      [L.petBowlX + L.rPetBowl * 0.60, 0.095, 0.02],
      0.024,
      matTrim,
      { parent: petColGroup, embed: 0.018 }
    );
    const petSpoutGeo = makeTaperedTube(
      [
        [-L.pedW * 0.5 + 0.015, 0.24, 0.02],
        [L.petBowlX + L.rPetBowl * 0.72, 0.24, 0.02],
        [L.petBowlX + L.rPetBowl * 0.42, 0.208, 0.02]
      ],
      0.010,
      10,
      8
    );
    const petSpout = makeMesh('bubbler_pet_spout', petSpoutGeo, matBasin);
    petColGroup.add(petSpout);
    petSpoutGeo.dispose();

    const petWaterPool = makeMesh(
      'bubbler_pet_water',
      makeLatheProfile([[0, 0], [L.rPetBowl - 0.028, 0], [L.rPetBowl - 0.028, 0.006], [0, 0.006]], 14),
      matWater,
      false
    );
    petWaterPool.position.set(L.petBowlX, 0.158, 0.02);
    petColGroup.add(petWaterPool);
  }

  // Standard Sockets
  addSocket('tabletop_center', animGroup, [-0.04, L.stationH, 0.05], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket(
    'cup_slot',
    animGroup,
    hasBottleFiller
      ? [0, L.stationH + 0.049, L.towerZ + L.towerD * 0.5 + 0.010]
      : [-0.14, L.stationH, 0.04],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );
  addSocket('wall_mount', animGroup, [0, L.plinthH + L.pedH * 0.5, -L.pedD * 0.5], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  // Analytical Colliders
  addAutoCollider(mainColGroup, {
    name: 'col_bubbler_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (towerColGroup) {
    addAutoCollider(towerColGroup, {
      name: 'col_bubbler_tower',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }
  if (petColGroup) {
    addAutoCollider(petColGroup, {
      name: 'col_bubbler_pet_bowl',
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