// Asset: metal_shark_cage | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Underwater galvanized steel diving shark cage with hinged top hatch, twin flotation pontoons,
// viewing window bumper rails, dive floodlight, backup scuba cylinder, and 512px hazard stencil.

export const meta = {
  id: 'metal_shark_cage',
  name: 'Metal Shark Cage',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'dive_enclosure', 'customizable_colorway'],
  sceneTags: ['ocean', 'diving', 'shark_cage', 'metal', 'marine', 'industrial', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Interior floor deck center for a diver or underwater gear crate',
    top_stack: 'Top center of the hinged entry hatch for buoyant markers or small gear',
    slot_1: 'Front-left viewing rail bracket for an underwater camera rig or dive tool'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'galvanized_steel',
      options: ['galvanized_steel', 'expedition_yellow', 'deep_sea_navy']
    },
    cageWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.48,
      min: 1.20,
      max: 1.80,
      step: 0.06
    },
    barCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasFlotation: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Galvanized Expedition Cage',
      values: { colorway: 'galvanized_steel', cageWidth: 1.48, barCount: 4, hasFlotation: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Deep-Sea Frame',
      values: { colorway: 'deep_sea_navy', cageWidth: 1.20, barCount: 3, hasFlotation: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide Research Shark Cage',
      values: { colorway: 'expedition_yellow', cageWidth: 1.80, barCount: 5, hasFlotation: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Dive Floodlit Cage',
      values: { colorway: 'deep_sea_navy', cageWidth: 1.54, barCount: 4, hasFlotation: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Heavy-Bar Deck Cage',
      values: { colorway: 'expedition_yellow', cageWidth: 1.38, barCount: 5, hasFlotation: false, openAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'scuba_tank_rack',
    'underwater_dive_spotlight',
    'marine_hoist_winch',
    'ocean_buoy_marker'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['galvanized_steel', 'expedition_yellow', 'deep_sea_navy'], 'galvanized_steel');
  const cageWidth = clamp(options.cageWidth, 1.20, 1.80, 1.48);
  const barCount = clampInt(options.barCount, 3, 5, 4);
  const hasFlotation = options.hasFlotation !== undefined ? Boolean(options.hasFlotation) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, cageWidth, barCount, hasFlotation, openAmount, nightMode, scale: scaleVal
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
    galvanized_steel:  { steel: '#A8B5C2', darkIron: '#3A434E', pontoon: '#E89B25', rubber: '#272C33', brass: '#D4A24C', tank: '#2F6FD6', glow: '#00E5FF', beacon: '#FF9E2C' },
    expedition_yellow: { steel: '#D9A326', darkIron: '#343B44', pontoon: '#E04F2E', rubber: '#252A30', brass: '#C8B89A', tank: '#3A8C5A', glow: '#FFF2B2', beacon: '#FF3B6B' },
    deep_sea_navy:     { steel: '#3E5B78', darkIron: '#28323D', pontoon: '#F0B429', rubber: '#22262C', brass: '#D9A84E', tank: '#E05A2B', glow: '#00E5FF', beacon: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.galvanized_steel;

  const S = scaleVal;
  const cageW = cageWidth * S;
  const cageD = 1.32 * S;
  const skidH = 0.075 * S;
  const deckH = 0.068 * S;
  const deckTopY = skidH + deckH;
  const cageH = 1.94 * S;
  const roofY = deckTopY + cageH;
  const colT = 0.072 * S;
  const railT = 0.052 * S;
  const rBar = 0.017 * S;
  const kickH = 0.34 * S;
  const viewBotY = deckTopY + 1.06 * S;
  const viewTopY = deckTopY + 1.48 * S;
  const hatchW = cageW - 0.36 * S;
  const hatchD = cageD - 0.36 * S;
  const hatchFrameH = 0.044 * S;
  const hatchHingeY = roofY + railT * 0.5 + hatchFrameH * 0.5;
  const hatchHingeZ = -hatchD * 0.5;
  const rPontoon = 0.145 * S;
  const pontoonLen = cageD * 0.96;
  const pontoonX = cageW * 0.5 + rPontoon + 0.055 * S;
  const pontoonY = roofY - 0.18 * S;
  const rTank = 0.078 * S;
  const tankH = 0.56 * S;
  const rRivet = 0.011 * S;
  const rBeacon = 0.046 * S;
  const rShackle = 0.042 * S;

  const L = strictLayout({
    S, cageW, cageD, skidH, deckH, deckTopY, cageH, roofY,
    colT, railT, rBar, kickH, viewBotY, viewTopY,
    hatchW, hatchD, hatchFrameH, hatchHingeY, hatchHingeZ,
    rPontoon, pontoonLen, pontoonX, pontoonY,
    rTank, tankH, rRivet, rBeacon, rShackle,
    barCount, hasFlotation
  });

  const smooth = roleProfile ? Math.min(2.65, Math.max(2.2, roleProfile.smoothness)) : 2.45;

  const matSteel = makeMat('mat_cage_steel', 'primary_surface', {
    color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matIron = makeMat('mat_cage_iron', 'secondary_trim', {
    color: pal.darkIron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82,
    microTexture: true, microKind: 'knurled_grip', weathering: 'subtle'
  });
  const matPontoon = makeMat('mat_cage_pontoon', 'cloth_accent', {
    color: pal.pontoon, roughness: 0.44, metalness: 0.06,
    aoMode: 'warm', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_cage_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_cage_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTank = makeMat('mat_cage_tank', 'organic_skin', {
    color: pal.tank, roughness: 0.36, metalness: 0.24, hdrMetalness: 0.55
  });
  const matGlass = makeMat('mat_cage_glass', 'glass_clear', {
    color: '#AEE8FF', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matFloodGlow = makeMat('mat_cage_flood_glow', 'emissive_core', {
    color: pal.glow, roughness: 0.14, metalness: 0.10,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.16,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.55
  });
  const matBeaconGlow = makeMat('mat_cage_beacon_glow', 'emissive_core', {
    color: pal.beacon, roughness: 0.14, metalness: 0.10,
    emissive: pal.beacon, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: pal.beacon, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.beacon, nightEmissiveIntensity: 1.40
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.galvanized_steel;
    if (matByName.mat_cage_steel) matByName.mat_cage_steel.color.set(p.steel);
    if (matByName.mat_cage_iron) matByName.mat_cage_iron.color.set(p.darkIron);
    if (matByName.mat_cage_pontoon) matByName.mat_cage_pontoon.color.set(p.pontoon);
    if (matByName.mat_cage_rubber) matByName.mat_cage_rubber.color.set(p.rubber);
    if (matByName.mat_cage_brass) matByName.mat_cage_brass.color.set(p.brass);
    if (matByName.mat_cage_tank) matByName.mat_cage_tank.color.set(p.tank);
    if (matByName.mat_cage_flood_glow) {
      matByName.mat_cage_flood_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_cage_flood_glow, p.glow, 0.16);
      setNightEmissive(matByName.mat_cage_flood_glow, p.glow, 1.55);
    }
    if (matByName.mat_cage_beacon_glow) {
      matByName.mat_cage_beacon_glow.color.set(p.beacon);
      setDayEmissive(matByName.mat_cage_beacon_glow, p.beacon, 0.22);
      setNightEmissive(matByName.mat_cage_beacon_glow, p.beacon, 1.40);
    }
  });

  // 1. Primary Base: Twin Heavy Skid Runners + Floor Deck + Non-Slip Grating Ribs
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.skidH, L.cageD + 0.08 * S, 0.016 * S, 2, smooth));
  const skidPadGeo = makeRoundedBox(0.125 * S, 0.022 * S, 0.22 * S, 0.008 * S, 1, 2.3);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const skidX = sx * (L.cageW * 0.5 - 0.12 * S);
    const skid = markNamedPart(makeMesh(`cage_skid_${tag}`, skidGeo, matIron));
    skid.position.set(skidX, L.skidH * 0.5, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const pad = makeMesh(`cage_skid_pad_${tag}_${sz > 0 ? 'f' : 'b'}`, skidPadGeo, matRubber);
      pad.position.set(skidX, 0.011 * S, sz * (L.cageD * 0.5 - 0.10 * S));
      animGroup.add(pad);
    }
  }
  skidGeo.dispose();
  skidPadGeo.dispose();

  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cageW + 0.02 * S, L.deckH, L.cageD + 0.02 * S, 0.014 * S, 2, smooth));
  const deckMesh = markNamedPart(makeMesh('cage_floor_deck', deckGeo, matIron));
  deckMesh.position.set(0, L.skidH + L.deckH * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const ribGeo = makeRoundedBox(L.cageW - 0.22 * S, 0.014 * S, 0.036 * S, 0.005 * S, 1, 2.4);
  for (let i = -2; i <= 2; i++) {
    const rib = makeMesh(`cage_deck_rib_${i + 3}`, ribGeo, matSteel);
    rib.position.set(0, L.deckTopY + 0.004 * S, i * (L.cageD * 0.165));
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 2. Corner Columns, Gusset Brackets & Hex Rivets
  const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colT, L.cageH + 0.03 * S, L.colT, 0.016 * S, 2, smooth));
  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colT + 0.024 * S, 0.052 * S, L.colT + 0.024 * S, 0.012 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const shackleGeo = new THREE.TorusGeometry(L.rShackle, 0.012 * S, 8, 12);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.cageW * 0.5 - L.colT * 0.5);
      const cz = sz * (L.cageD * 0.5 - L.colT * 0.5);

      const col = markNamedPart(makeMesh(`cage_corner_col_${cTag}`, colGeo, matSteel));
      col.position.set(cx, L.deckTopY + L.cageH * 0.5 - 0.006 * S, cz);
      animGroup.add(col);

      const footCollar = makeMesh(`cage_col_foot_${cTag}`, cornerCapGeo, matIron);
      footCollar.position.set(cx, L.deckTopY + 0.022 * S, cz);
      animGroup.add(footCollar);

      const topCap = makeMesh(`cage_col_cap_${cTag}`, cornerCapGeo, matIron);
      topCap.position.set(cx, L.roofY + 0.012 * S, cz);
      animGroup.add(topCap);

      const shackle = makeMesh(`cage_hoist_lug_${cTag}`, shackleGeo, matBrass);
      shackle.position.set(cx, L.roofY + 0.058 * S, cz);
      shackle.rotation.y = (sx * sz > 0) ? Math.PI * 0.25 : -Math.PI * 0.25;
      animGroup.add(shackle);

      for (const [ri, ry] of [[1, L.deckTopY + 0.28 * S], [2, L.viewBotY], [3, L.roofY - 0.01 * S]]) {
        const riv = makeMesh(`cage_rivet_${cTag}_${ri}`, rivetGeo, matBrass);
        riv.position.set(cx + sx * (L.colT * 0.5 + 0.002 * S), ry, cz + sz * (L.colT * 0.28));
        animGroup.add(riv);
      }
    }
  }
  colGeo.dispose();
  cornerCapGeo.dispose();
  rivetGeo.dispose();
  shackleGeo.dispose();

  // 3. Horizontal Perimeter Rails (Lower Curb, Viewing Sill, Viewing Header, Top Frame)
  const spanX = L.cageW - L.colT * 2 + 0.024 * S;
  const spanZ = L.cageD - L.colT * 2 + 0.024 * S;
  const railXGeo = bakeConvexEdgeHighlight(makeRoundedBox(spanX, L.railT, L.railT, 0.012 * S, 1, smooth));
  const railZGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railT, L.railT, spanZ, 0.012 * S, 1, smooth));

  const railHeights = [
    ['curb', L.deckTopY + L.kickH],
    ['view_bot', L.viewBotY],
    ['view_top', L.viewTopY],
    ['roof', L.roofY]
  ];
  for (const [rName, ry] of railHeights) {
    for (const sz of [-1, 1]) {
      const rMesh = makeMesh(`cage_rail_${rName}_${sz > 0 ? 'f' : 'b'}`, railXGeo, matSteel);
      rMesh.position.set(0, ry, sz * (L.cageD * 0.5 - L.colT * 0.5));
      animGroup.add(rMesh);
    }
    for (const sx of [-1, 1]) {
      const rMesh = makeMesh(`cage_rail_${rName}_${sx > 0 ? 'l' : 'r'}`, railZGeo, matSteel);
      rMesh.position.set(sx * (L.cageW * 0.5 - L.colT * 0.5), ry, 0);
      animGroup.add(rMesh);
    }
  }
  railXGeo.dispose();
  railZGeo.dispose();

  // Protective Rubber Bumpers along Front Viewing Window Sill & Header
  const bumperGeo = makeRoundedBox(spanX * 0.88, 0.032 * S, 0.028 * S, 0.009 * S, 1, 2.3);
  for (const [bName, by] of [['bot', L.viewBotY], ['top', L.viewTopY]]) {
    const bmp = makeMesh(`cage_view_bumper_${bName}`, bumperGeo, matRubber);
    bmp.position.set(0, by, L.cageD * 0.5 - L.colT * 0.5 + L.railT * 0.5 + 0.008 * S);
    animGroup.add(bmp);
  }
  bumperGeo.dispose();

  // 4. Lower Armored Kick-Plates (Front, Back, Left, Right) + 512px Hazard Stencil Decals
  const kickFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(spanX, L.kickH - 0.01 * S, 0.028 * S, 0.006 * S, 1, 2.5));
  const kickSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.kickH - 0.01 * S, spanZ, 0.006 * S, 1, 2.5));
  const kickCenterY = L.deckTopY + L.kickH * 0.5 - 0.004 * S;

  const kickFrontMesh = markNamedPart(makeMesh('cage_kickplate_f', kickFrontGeo, matIron));
  kickFrontMesh.position.set(0, kickCenterY, L.cageD * 0.5 - L.colT * 0.5);
  animGroup.add(kickFrontMesh);

  const kickBackMesh = makeMesh('cage_kickplate_b', kickFrontGeo, matIron);
  kickBackMesh.position.set(0, kickCenterY, -(L.cageD * 0.5 - L.colT * 0.5));
  animGroup.add(kickBackMesh);

  const kickLeftMesh = markNamedPart(makeMesh('cage_kickplate_l', kickSideGeo, matIron));
  kickLeftMesh.position.set(L.cageW * 0.5 - L.colT * 0.5, kickCenterY, 0);
  animGroup.add(kickLeftMesh);

  const kickRightMesh = makeMesh('cage_kickplate_r', kickSideGeo, matIron);
  kickRightMesh.position.set(-(L.cageW * 0.5 - L.colT * 0.5), kickCenterY, 0);
  animGroup.add(kickRightMesh);
  kickFrontGeo.dispose();
  kickSideGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_cage_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F0B429';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 24, 0);
      ctx2d.lineTo(x + 24 - 36, 36);
      ctx2d.lineTo(x - 36, 36);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 36);
      ctx2d.lineTo(x + 24, h - 36);
      ctx2d.lineTo(x + 24 - 36, h);
      ctx2d.lineTo(x - 36, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#F0B429';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 40, w - 20, h - 80);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SHARK CAGE // 30M', w * 0.5, h * 0.5, w - 56);
  }, { width: 512, height: 192, roughness: 0.42, metalness: 0.12 });

  mountSurfaceDecal('cage_front_hazard_sign', kickFrontMesh, matHazardDecal, [Math.min(0.68 * S, spanX * 0.72), 0.22 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matSerialDecal = makeCanvasDecal('mat_cage_serial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262E38';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5C451';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DIVE-04', w * 0.5, h * 0.5, w - 44);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.18 });

  mountSurfaceDecal('cage_side_serial_plate', kickLeftMesh, matSerialDecal, [0.36 * S, 0.18 * S], {
    face: '+x',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Vertical Protective Steel Bars (Structure Knob: barCount = 3..5 per face)
  const lowerBarH = L.viewBotY - (L.deckTopY + L.kickH) + 0.02 * S;
  const upperBarH = L.roofY - L.viewTopY + 0.02 * S;
  const fullRearBarH = L.roofY - (L.deckTopY + L.kickH) + 0.02 * S;

  const lowerBarGeo = new THREE.CylinderGeometry(L.rBar, L.rBar, lowerBarH, 8);
  const upperBarGeo = new THREE.CylinderGeometry(L.rBar, L.rBar, upperBarH, 8);
  const rearBarGeo = new THREE.CylinderGeometry(L.rBar, L.rBar, fullRearBarH, 8);

  const lowerBarY = (L.deckTopY + L.kickH + L.viewBotY) * 0.5;
  const upperBarY = (L.viewTopY + L.roofY) * 0.5;
  const rearBarY = (L.deckTopY + L.kickH + L.roofY) * 0.5;

  for (let i = 1; i <= L.barCount; i++) {
    const frac = i / (L.barCount + 1);
    const bx = -L.cageW * 0.5 + L.colT + frac * (L.cageW - L.colT * 2);
    const bz = -L.cageD * 0.5 + L.colT + frac * (L.cageD - L.colT * 2);

    // Front (+Z): open viewing window between viewBotY and viewTopY
    const fLow = makeMesh(`cage_bar_f_low_${i}`, lowerBarGeo, matSteel);
    fLow.position.set(bx, lowerBarY, L.cageD * 0.5 - L.colT * 0.5);
    animGroup.add(fLow);

    const fTop = makeMesh(`cage_bar_f_top_${i}`, upperBarGeo, matSteel);
    fTop.position.set(bx, upperBarY, L.cageD * 0.5 - L.colT * 0.5);
    animGroup.add(fTop);

    // Back (-Z): full-height protective bars
    const bFull = makeMesh(`cage_bar_b_full_${i}`, rearBarGeo, matSteel);
    bFull.position.set(bx, rearBarY, -(L.cageD * 0.5 - L.colT * 0.5));
    animGroup.add(bFull);

    // Left (+X) & Right (-X): open viewing slot on sides too
    for (const sx of [-1, 1]) {
      const sTag = sx > 0 ? 'l' : 'r';
      const sLow = makeMesh(`cage_bar_${sTag}_low_${i}`, lowerBarGeo, matSteel);
      sLow.position.set(sx * (L.cageW * 0.5 - L.colT * 0.5), lowerBarY, bz);
      animGroup.add(sLow);

      const sTop = makeMesh(`cage_bar_${sTag}_top_${i}`, upperBarGeo, matSteel);
      sTop.position.set(sx * (L.cageW * 0.5 - L.colT * 0.5), upperBarY, bz);
      animGroup.add(sTop);
    }
  }
  lowerBarGeo.dispose();
  upperBarGeo.dispose();
  rearBarGeo.dispose();

  // 6. Roof Perimeter Hatch Coaming Frame (leaves clean rectangular top opening for hatch)
  const coamingSideW = (L.cageW - L.colT * 2 - L.hatchW) * 0.5 + 0.02 * S;
  const coamingEndD = (L.cageD - L.colT * 2 - L.hatchD) * 0.5 + 0.02 * S;
  const coamingXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW + 0.04 * S, 0.042 * S, coamingEndD, 0.008 * S, 1, 2.4));
  const coamingZGeo = bakeConvexEdgeHighlight(makeRoundedBox(coamingSideW, 0.042 * S, L.cageD - L.colT * 2 + 0.02 * S, 0.008 * S, 1, 2.4));

  for (const sz of [-1, 1]) {
    const cBar = makeMesh(`cage_roof_coaming_${sz > 0 ? 'f' : 'b'}`, coamingXGeo, matIron);
    cBar.position.set(0, L.roofY, sz * (L.hatchD * 0.5 + coamingEndD * 0.5 - 0.006 * S));
    animGroup.add(cBar);
  }
  for (const sx of [-1, 1]) {
    const cBar = makeMesh(`cage_roof_coaming_${sx > 0 ? 'l' : 'r'}`, coamingZGeo, matIron);
    cBar.position.set(sx * (L.hatchW * 0.5 + coamingSideW * 0.5 - 0.006 * S), L.roofY, 0);
    animGroup.add(cBar);
  }
  coamingXGeo.dispose();
  coamingZGeo.dispose();

  // 7. Hinged Top Entry Hatch (lid_pivot at upper-rear rim, Zeroed Rest Pose, full -105° sweep clearance)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hatchHingeY, L.hatchHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const hBarT = 0.040 * S;
  const hSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(hBarT, L.hatchFrameH, L.hatchD, 0.009 * S, 1, smooth));
  const hEndGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW - hBarT * 2 + 0.016 * S, L.hatchFrameH, hBarT, 0.009 * S, 1, smooth));
  for (const sx of [-1, 1]) {
    const hSide = makeMesh(`cage_hatch_side_${sx > 0 ? 'l' : 'r'}`, hSideGeo, matSteel);
    hSide.position.set(sx * (L.hatchW * 0.5 - hBarT * 0.5), 0, L.hatchD * 0.5);
    lidOffset.add(hSide);
  }
  for (const [hTag, hz] of [['rear', hBarT * 0.5], ['front', L.hatchD - hBarT * 0.5]]) {
    const hEnd = makeMesh(`cage_hatch_${hTag}`, hEndGeo, matSteel);
    hEnd.position.set(0, 0, hz);
    lidOffset.add(hEnd);
  }
  hSideGeo.dispose();
  hEndGeo.dispose();

  const hGrilleGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, L.hatchD - hBarT * 1.5, 8);
  hGrilleGeo.rotateX(Math.PI * 0.5);
  for (let i = 1; i <= 3; i++) {
    const gx = -L.hatchW * 0.5 + hBarT + (i / 4) * (L.hatchW - hBarT * 2);
    const bar = makeMesh(`cage_hatch_bar_${i}`, hGrilleGeo, matSteel);
    bar.position.set(gx, 0, L.hatchD * 0.5);
    lidOffset.add(bar);
  }
  hGrilleGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.09 * S, 10);
  hingeKnuckleGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`cage_hatch_hinge_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matBrass);
    kn.position.set(sx * (L.hatchW * 0.30), -0.004 * S, 0);
    animGroup.add(kn);
  }
  hingeKnuckleGeo.dispose();

  // High-contrast Hatch Spring Latch & Grab Handle
  const latchPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.075 * S, 0.026 * S], [0.075 * S, 0.026 * S], [0.058 * S, -0.036 * S], [-0.058 * S, -0.036 * S]],
    0.026 * S, 0.006 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const latchPlate = markNamedPart(makeMesh('cage_hatch_latch', latchPlateGeo, matBrass));
  latchPlate.position.set(0, L.hatchFrameH * 0.5 + 0.006 * S, L.hatchD - 0.028 * S);
  lidOffset.add(latchPlate);
  latchPlateGeo.dispose();

  const handleBar = makeMesh('cage_hatch_handle', makeRoundedBox(0.18 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.4), matPontoon);
  handleBar.position.set(0, L.hatchFrameH * 0.5 + 0.044 * S, L.hatchD - 0.045 * S);
  lidOffset.add(handleBar);
  for (const sx of [-1, 1]) {
    makeStrutBetween(`cage_hatch_handle_post_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.072 * S, L.hatchFrameH * 0.5, L.hatchD - 0.045 * S],
      [sx * 0.072 * S, L.hatchFrameH * 0.5 + 0.042 * S, L.hatchD - 0.045 * S],
      0.010 * S, matIron, { embed: 0.008 * S, parent: lidOffset }
    );
  }

  // 8. Twin Exterior Flotation Pontoons (Structure Knob: hasFlotation)
  if (L.hasFlotation) {
    const halfLen = L.pontoonLen * 0.5;
    const pontoonGeo = makeLatheProfile([
      [0, -halfLen],
      [L.rPontoon * 0.68, -halfLen + 0.03 * S],
      [L.rPontoon, -halfLen + 0.11 * S],
      [L.rPontoon, halfLen - 0.11 * S],
      [L.rPontoon * 0.68, halfLen - 0.03 * S],
      [0, halfLen]
    ], 14, null, 45);
    pontoonGeo.rotateX(Math.PI * 0.5);

    const clampRingGeo = new THREE.TorusGeometry(L.rPontoon + 0.008 * S, 0.016 * S, 8, 16);
    for (const sx of [-1, 1]) {
      const pTag = sx > 0 ? 'l' : 'r';
      const pMesh = markNamedPart(makeMesh(`cage_pontoon_${pTag}`, pontoonGeo, matPontoon));
      pMesh.position.set(sx * L.pontoonX, L.pontoonY, 0);
      animGroup.add(pMesh);

      for (const sz of [-1, 1]) {
        const ringZ = sz * (L.pontoonLen * 0.32);
        const ring = makeMesh(`cage_pontoon_strap_${pTag}_${sz > 0 ? 'f' : 'b'}`, clampRingGeo, matIron);
        ring.position.set(sx * L.pontoonX, L.pontoonY, ringZ);
        animGroup.add(ring);

        makeStrutBetween(`cage_pontoon_strut_top_${pTag}_${sz > 0 ? 'f' : 'b'}`,
          [sx * (L.cageW * 0.5 - L.colT * 0.5), L.roofY, ringZ],
          [sx * (L.pontoonX - L.rPontoon * 0.72), L.pontoonY + L.rPontoon * 0.35, ringZ],
          0.018 * S, matIron, { embed: 0.016 * S, parent: animGroup }
        );
        makeStrutBetween(`cage_pontoon_strut_bot_${pTag}_${sz > 0 ? 'f' : 'b'}`,
          [sx * (L.cageW * 0.5 - L.colT * 0.5), L.viewTopY, ringZ],
          [sx * (L.pontoonX - L.rPontoon * 0.72), L.pontoonY - L.rPontoon * 0.35, ringZ],
          0.018 * S, matIron, { embed: 0.016 * S, parent: animGroup }
        );
      }
    }
    pontoonGeo.dispose();
    clampRingGeo.dispose();
  }

  // 9. Asymmetric Hero Focal Accents: Dive Floodlight (+X,+Z), Safety Strobe (-X,-Z),
  //    Interior Diver Grab Rail, Emergency Scuba Pony Tank (-X,-Z interior) & Zinc Anodes
  const lampX = L.cageW * 0.5 - L.colT * 0.5 + 0.055 * S;
  const lampY = L.roofY - 0.14 * S;
  const lampZ = L.cageD * 0.5 + 0.045 * S;
  makeStrutBetween('cage_floodlight_arm',
    [L.cageW * 0.5 - L.colT * 0.5, lampY, L.cageD * 0.5 - L.colT * 0.5],
    [lampX, lampY, lampZ],
    0.016 * S, matIron, { embed: 0.014 * S, parent: animGroup }
  );

  const lampBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.11 * S, 0.11 * S, 0.020 * S, 2, smooth));
  const lampBody = markNamedPart(makeMesh('cage_dive_floodlight', lampBodyGeo, matIron));
  lampBody.position.set(lampX, lampY, lampZ);
  animGroup.add(lampBody);
  lampBodyGeo.dispose();

  const lampCoreGeo = new THREE.CylinderGeometry(0.038 * S, 0.038 * S, 0.016 * S, 12);
  lampCoreGeo.rotateX(Math.PI * 0.5);
  const lampCore = makeMesh('cage_floodlight_core', lampCoreGeo, matFloodGlow, false);
  lampCore.position.set(lampX, lampY, lampZ + 0.048 * S);
  animGroup.add(lampCore);
  lampCoreGeo.dispose();

  const lampLensGeo = new THREE.CylinderGeometry(0.044 * S, 0.044 * S, 0.014 * S, 12);
  lampLensGeo.rotateX(Math.PI * 0.5);
  const lampLens = makeMesh('cage_floodlight_lens', lampLensGeo, matGlass, false);
  lampLens.position.set(lampX, lampY, lampZ + 0.058 * S);
  animGroup.add(lampLens);
  lampLensGeo.dispose();

  // Safety Strobe Beacon on Rear-Right Top Corner (-X, -Z) outside hatch sweep
  const beaconX = -(L.cageW * 0.5 - L.colT * 0.5);
  const beaconZ = -(L.cageD * 0.5 - L.colT * 0.5);
  const beaconBase = makeMesh('cage_beacon_base', new THREE.CylinderGeometry(L.rBeacon * 1.15, L.rBeacon * 1.25, 0.038 * S, 12), matIron);
  beaconBase.position.set(beaconX, L.roofY + 0.052 * S, beaconZ);
  animGroup.add(beaconBase);

  const beaconCore = makeMesh('cage_beacon_core', new THREE.SphereGeometry(L.rBeacon * 0.66, 10, 8), matBeaconGlow, false);
  beaconCore.position.set(beaconX, L.roofY + 0.088 * S, beaconZ);
  animGroup.add(beaconCore);

  const beaconDome = makeMesh('cage_beacon_dome', new THREE.SphereGeometry(L.rBeacon, 12, 8), matGlass, false);
  beaconDome.position.set(beaconX, L.roofY + 0.090 * S, beaconZ);
  animGroup.add(beaconDome);

  // Interior Rear Diver Grab Rail + Backup Emergency Scuba Tank (-X, -Z corner)
  const grabZ = -(L.cageD * 0.5 - L.colT - 0.065 * S);
  const grabY = L.viewBotY + 0.08 * S;
  const grabBar = makeMesh('cage_interior_grab_rail', makeRoundedBox(L.cageW * 0.52, 0.026 * S, 0.026 * S, 0.008 * S, 1, 2.4), matBrass);
  grabBar.position.set(0.10 * S, grabY, grabZ);
  animGroup.add(grabBar);
  for (const sx of [-1, 1]) {
    makeStrutBetween(`cage_grab_mount_${sx > 0 ? 'l' : 'r'}`,
      [0.10 * S + sx * L.cageW * 0.22, grabY, -(L.cageD * 0.5 - L.colT * 0.5)],
      [0.10 * S + sx * L.cageW * 0.22, grabY, grabZ],
      0.011 * S, matIron, { embed: 0.012 * S, parent: animGroup }
    );
  }

  const tankX = -(L.cageW * 0.5 - L.colT - L.rTank - 0.035 * S);
  const tankZ = -(L.cageD * 0.5 - L.colT - L.rTank - 0.035 * S);
  const tankBotY = L.deckTopY + 0.28 * S;
  const tankGeo = makeLatheProfile([
    [0, 0],
    [L.rTank * 0.85, 0.02 * S],
    [L.rTank, 0.06 * S],
    [L.rTank, L.tankH * 0.78],
    [L.rTank * 0.72, L.tankH * 0.90],
    [L.rTank * 0.28, L.tankH * 0.95],
    [L.rTank * 0.28, L.tankH],
    [0, L.tankH]
  ], 12, null, 45);
  const tankMesh = markNamedPart(makeMesh('cage_backup_scuba_tank', tankGeo, matTank));
  tankMesh.position.set(tankX, tankBotY, tankZ);
  animGroup.add(tankMesh);
  tankGeo.dispose();

  const valveKnob = makeMesh('cage_tank_valve', new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.032 * S, 10), matBrass);
  valveKnob.position.set(tankX, tankBotY + L.tankH + 0.022 * S, tankZ);
  animGroup.add(valveKnob);

  for (const ty of [tankBotY + L.tankH * 0.24, tankBotY + L.tankH * 0.62]) {
    makeStrutBetween(`cage_tank_bracket_${ty > tankBotY + L.tankH * 0.4 ? 'top' : 'bot'}`,
      [-(L.cageW * 0.5 - L.colT * 0.5), ty, tankZ],
      [tankX, ty, tankZ],
      0.012 * S, matIron, { embed: 0.014 * S, parent: animGroup }
    );
  }

  // Rear Sacrificial Zinc Anode Plates (back_34 detail)
  const anodeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.052 * S, 0.024 * S, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const anode = makeMesh(`cage_zinc_anode_${sx > 0 ? 'l' : 'r'}`, anodeGeo, matSteel);
    anode.position.set(sx * L.cageW * 0.24, L.deckTopY + L.kickH * 0.52, -(L.cageD * 0.5 - L.colT * 0.5 + 0.018 * S));
    animGroup.add(anode);
  }
  anodeGeo.dispose();

  // 10. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.deckTopY + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.hatchFrameH * 0.5 + 0.01 * S, L.hatchD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.cageW * 0.5 - L.colT * 0.5, L.viewBotY + L.railT * 0.5, L.cageD * 0.34], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(deckMesh, {
    name: 'col_cage_deck',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_cage_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_cage_hatch',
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