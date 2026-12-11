// Asset: hammer_tool_stand | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy workshop hammer rack with recessed sliding hardware drawer, 2-4 sculpted hammers, countertop accessories, and optional gooseneck work-lamp.

export const meta = {
  id: 'hammer_tool_stand',
  name: 'Hammer Tool Stand',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'tool_storage', 'crafting_station', 'sliding_drawer', 'customizable_colorway'],
  sceneTags: ['crafting', 'workshop', 'blacksmith', 'hammer', 'tool', 'stand', 'rack', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left hammer rack cradle for handheld tools or mallets',
    slot_2: 'Center hammer rack cradle for primary forging hammer',
    slot_3: 'Right hammer rack cradle for finishing hammer or tongs',
    interior_socket: 'Inside lower sliding hardware drawer for nails, rivets, or small pickups',
    top_stack: 'Top utility rail ledge for small workshop jars, oil cans, or candles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forge_oak',
      options: ['forge_oak', 'workshop_steel', 'artisan_brass']
    },
    standWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.08,
      step: 0.05
    },
    hammerCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasWorkLamp: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Forge Oak Hammer Stand',
      values: { colorway: 'forge_oak', standWidth: 0.86, hammerCount: 3, hasWorkLamp: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bench Rack',
      values: { colorway: 'workshop_steel', standWidth: 0.68, hammerCount: 2, hasWorkLamp: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Master Smith Stand',
      values: { colorway: 'artisan_brass', standWidth: 1.08, hammerCount: 4, hasWorkLamp: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shift Forge Stand',
      values: { colorway: 'forge_oak', standWidth: 0.90, hammerCount: 3, hasWorkLamp: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Top Four-Hammer Rack',
      values: { colorway: 'workshop_steel', standWidth: 0.98, hammerCount: 4, hasWorkLamp: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'blacksmith_anvil_block',
    'forge_tongs_rack',
    'iron_tool_chest',
    'workshop_oil_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forge_oak', 'workshop_steel', 'artisan_brass'], 'forge_oak');
  const standWidth = clamp(options.standWidth, 0.68, 1.08, 0.86);
  const hammerCount = clampInt(options.hammerCount, 2, 4, 3);
  const hasWorkLamp = options.hasWorkLamp !== undefined ? Boolean(options.hasWorkLamp) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, standWidth, hammerCount, hasWorkLamp, openAmount, nightMode, scale: scaleVal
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
    forge_oak: {
      wood: '#8F5E36',
      handleWood: '#B58350',
      iron: '#3A414A',
      steel: '#AEB9C6',
      brass: '#D4A24C',
      leather: '#5A3A22',
      shade: '#2E5E4E',
      stone: '#7A828E',
      accent: '#FF9E2C'
    },
    workshop_steel: {
      wood: '#5E4B3C',
      handleWood: '#A87C4F',
      iron: '#343C47',
      steel: '#BCC7D4',
      brass: '#C99746',
      leather: '#3E2D24',
      shade: '#2F5B8C',
      stone: '#747D88',
      accent: '#00E5FF'
    },
    artisan_brass: {
      wood: '#734528',
      handleWood: '#C2925B',
      iron: '#3D3530',
      steel: '#B6BFC9',
      brass: '#E0AE4B',
      leather: '#6B3E26',
      shade: '#8C3B3B',
      stone: '#83878E',
      accent: '#FFAE38'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.forge_oak;

  const S = scaleVal;
  const sm = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);
  const baseW = standWidth * S;
  const baseD = 0.44 * S;
  const footH = 0.044 * S;
  const cabH = 0.30 * S;
  const cabBorder = 0.042 * S;
  const cabRecessD = baseD * 0.78;
  const topThick = 0.046 * S;
  const counterY = footH + cabH + topThick;
  const pillarW = 0.056 * S;
  const pillarD = 0.068 * S;
  const pillarH = 0.72 * S;
  const pillarX = baseW * 0.5 - pillarW * 0.85;
  const pillarZ = -baseD * 0.22;
  const topRailY = counterY + pillarH;
  const rackBarY = counterY + pillarH * 0.66;
  const rackBarZ = pillarZ + 0.145 * S;
  const drawerW = baseW - cabBorder * 2 - 0.016 * S;
  const drawerH = cabH - cabBorder * 2 - 0.016 * S;
  const drawerD = cabRecessD - 0.022 * S;
  const drawerCenterY = footH + cabH * 0.5;
  const drawerRestZ = baseD * 0.5 - drawerD * 0.5 - 0.006 * S;
  const drawerTravel = drawerD * 0.58;
  const rackSpan = Math.max(0.26 * S, (pillarX - pillarW * 0.65) * 1.56);

  const L = strictLayout({
    S, sm, baseW, baseD, footH, cabH, cabBorder, cabRecessD, topThick, counterY,
    pillarW, pillarD, pillarH, pillarX, pillarZ, topRailY, rackBarY, rackBarZ,
    drawerW, drawerH, drawerD, drawerCenterY, drawerRestZ, drawerTravel, rackSpan,
    hammerCount, hasWorkLamp
  });

  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matHandleWood = makeMat('mat_handle_wood', 'wood_natural', {
    color: pal.handleWood, roughness: 0.68, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.55, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_hammer_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_grip_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'leather'
  });
  const matShade = makeMat('mat_lamp_shade', 'primary_surface', {
    color: pal.shade, roughness: 0.36, metalness: 0.16
  });
  const matStone = makeMat('mat_stone_whet', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matLampBulb = makeMat('mat_lamp_bulb', 'emissive_core', {
    color: '#FFF4DC', roughness: 0.14, metalness: 0.05,
    emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: '#FFBE6B', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.65
  });
  const matStatusLed = makeMat('mat_status_led', 'emissive_core', {
    color: pal.accent, roughness: 0.12, metalness: 0.10,
    emissive: pal.accent, emissiveIntensity: nightMode ? 1.40 : 0.18,
    dayEmissive: pal.accent, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.accent, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forge_oak;
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_handle_wood) matByName.mat_handle_wood.color.set(p.handleWood);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_hammer_steel) matByName.mat_hammer_steel.color.set(p.steel);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_grip_leather) matByName.mat_grip_leather.color.set(p.leather);
    if (matByName.mat_lamp_shade) matByName.mat_lamp_shade.color.set(p.shade);
    if (matByName.mat_stone_whet) matByName.mat_stone_whet.color.set(p.stone);
    if (matByName.mat_lamp_bulb) {
      setDayEmissive(matByName.mat_lamp_bulb, '#FFBE6B', 0.22);
      setNightEmissive(matByName.mat_lamp_bulb, '#FF9E2C', 1.65);
    }
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(p.accent);
      setDayEmissive(matByName.mat_status_led, p.accent, 0.18);
      setNightEmissive(matByName.mat_status_led, p.accent, 1.40);
    }
  });

  // ---- Primary: Lower Recessed Cabinet & Forged Feet ----
  const cabGeo = makeRecessedPanel(L.baseW, L.cabH, L.baseD, L.cabBorder, L.cabRecessD, 0.012 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('stand_cabinet_base', cabGeo, matWood));
  cabMesh.position.set(0, L.footH + L.cabH * 0.5, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH, 0.088 * S, 0.012 * S, 2, L.sm));
  const cornerStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.cabH + 0.008 * S, 0.036 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`stand_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.048 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.048 * S));
      animGroup.add(foot);

      const strap = makeMesh(`stand_corner_strap_${tag}`, cornerStrapGeo, matIron);
      strap.position.set(sx * (L.baseW * 0.5 - 0.010 * S), L.footH + L.cabH * 0.5, sz * (L.baseD * 0.5 - 0.010 * S));
      animGroup.add(strap);

      for (const [ryIdx, ry] of [L.footH + 0.055 * S, L.footH + L.cabH - 0.055 * S].entries()) {
        const rivet = makeMesh(`stand_rivet_${tag}_${ryIdx + 1}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.baseW * 0.5 + 0.006 * S), ry, sz * (L.baseD * 0.5 - 0.012 * S));
        animGroup.add(rivet);
      }
    }

    const escutcheonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.072 * S, 0.11 * S, 0.006 * S, 1, 2.6));
    const escutcheon = makeMesh(`side_handle_plate_${sx > 0 ? 'l' : 'r'}`, escutcheonGeo, matIron);
    escutcheon.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.footH + L.cabH * 0.54, 0);
    animGroup.add(escutcheon);
    escutcheonGeo.dispose();

    const handleRing = makeMesh(`side_handle_ring_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.038 * S, 0.009 * S, 8, 14), matBrass);
    handleRing.rotation.y = Math.PI * 0.5;
    handleRing.position.set(sx * (L.baseW * 0.5 + 0.018 * S), L.footH + L.cabH * 0.50, 0);
    animGroup.add(handleRing);
  }
  footGeo.dispose();
  cornerStrapGeo.dispose();

  // ---- Articulated Sliding Hardware Drawer (`drawer_pivot`) ----
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_pivot', animGroup, [0, L.drawerCenterY, L.drawerRestZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerTravel] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', [0, 0, 0], [0, 0, openAmount * L.drawerTravel]);

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.74, 0.007 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('drawer_box', drawerBoxGeo, matWood));
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.012 * S, 0.022 * S, 0.007 * S, 2, L.sm));
  const drawerFace = markNamedPart(makeMesh('drawer_front_face', drawerFaceGeo, matWood));
  drawerFace.position.set(0, 0, L.drawerD * 0.5 + 0.008 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const pullPoints = [
    [-0.075 * S, 0, 0],
    [-0.068 * S, 0, 0.032 * S],
    [0, 0, 0.042 * S],
    [0.068 * S, 0, 0.032 * S],
    [0.075 * S, 0, 0]
  ];
  const pullGeo = makeTaperedTube(pullPoints, 0.009 * S, 12, 8, { capEnds: true });
  const pullMesh = markNamedPart(makeMesh('drawer_pull_handle', pullGeo, matIron));
  pullMesh.position.set(0, -0.018 * S, L.drawerD * 0.5 + 0.016 * S);
  drawerOffset.add(pullMesh);
  pullGeo.dispose();

  const labelPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.044 * S, 0.010 * S, 0.004 * S, 1, 2.6));
  const labelPlate = makeMesh('drawer_label_plate', labelPlateGeo, matBrass);
  labelPlate.position.set(0, 0.042 * S, L.drawerD * 0.5 + 0.020 * S);
  drawerOffset.add(labelPlate);
  labelPlateGeo.dispose();

  const matDrawerLabel = makeCanvasDecal('mat_drawer_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B221B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5E6C8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TOOLS & RIVETS', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 80, roughness: 0.42, metalness: 0.15 });
  mountSurfaceDecal('drawer_label_decal', labelPlate, matDrawerLabel, [0.125 * S, 0.034 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: drawerOffset
  });

  // Interior drawer divider & spare hardware bolts
  const divGeo = makeRoundedBox(0.012 * S, L.drawerH * 0.52, L.drawerD - 0.052 * S, 0.003 * S, 1, 2.4);
  const divMesh = makeMesh('drawer_divider', divGeo, matHandleWood);
  divMesh.position.set(0, -L.drawerH * 0.10, 0);
  drawerOffset.add(divMesh);
  divGeo.dispose();

  const boltGeo = makeRoundedBox(0.018 * S, 0.014 * S, 0.055 * S, 0.004 * S, 1, 2.4);
  for (const [bIdx, bx, bz, rotY] of [[1, -0.09, 0.02, 0.25], [2, -0.14, -0.03, -0.18], [3, 0.10, 0.01, 0.40]]) {
    const bolt = makeMesh(`drawer_spare_bolt_${bIdx}`, boltGeo, matSteel);
    bolt.position.set(bx * S, -L.drawerH * 0.24 + 0.008 * S, bz * S);
    bolt.rotation.y = rotY;
    drawerOffset.add(bolt);
  }
  boltGeo.dispose();

  const washerGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 6, 12);
  for (const [wIdx, wx, wz] of [[1, 0.08, -0.05], [2, 0.13, -0.04]]) {
    const washer = makeMesh(`drawer_brass_washer_${wIdx}`, washerGeo, matBrass);
    washer.rotation.x = Math.PI * 0.5;
    washer.position.set(wx * S, -L.drawerH * 0.24 + 0.006 * S, wz * S);
    drawerOffset.add(washer);
  }
  washerGeo.dispose();

  // ---- Secondary: Countertop Work Ledge & Upright Frame ----
  const counterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.044 * S, L.topThick, L.baseD + 0.044 * S, 0.012 * S, 2, L.sm));
  const counterMesh = markNamedPart(makeMesh('stand_counter_top', counterGeo, matWood));
  counterMesh.position.set(0, L.footH + L.cabH + L.topThick * 0.5, 0);
  animGroup.add(counterMesh);
  counterGeo.dispose();

  const frameGroup = makeGroup('stand_upright_frame');
  animGroup.add(frameGroup);

  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH, L.pillarD, 0.010 * S, 2, L.sm, 0.92));
  const gussetPts = [[0, 0], [0.13 * S, 0], [0.025 * S, 0.14 * S], [0, 0.14 * S]];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.020 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const pillar = markNamedPart(makeMesh(`stand_pillar_${sideTag}`, pillarGeo, matWood));
    pillar.position.set(sx * L.pillarX, L.counterY + L.pillarH * 0.5 - 0.010 * S, L.pillarZ);
    frameGroup.add(pillar);

    const gusset = makeMesh(`stand_gusset_${sideTag}`, gussetGeo, matIron);
    gusset.position.set(sx * L.pillarX, L.counterY - 0.008 * S, L.pillarZ + L.pillarD * 0.35);
    frameGroup.add(gusset);

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.014 * S, 0.042 * S, L.pillarD + 0.014 * S, 0.006 * S, 1, 2.8));
    const collar = makeMesh(`pillar_collar_${sideTag}`, collarGeo, matIron);
    collar.position.set(sx * L.pillarX, L.rackBarY, L.pillarZ);
    frameGroup.add(collar);
    collarGeo.dispose();

    const arm = makeStrutBetween(
      `rack_cantilever_${sideTag}`,
      [sx * L.pillarX, L.rackBarY, L.pillarZ],
      [sx * L.pillarX, L.rackBarY, L.rackBarZ],
      [0.018 * S, 0.016 * S],
      matIron,
      { embed: 0.014 * S, radialSeg: 8, parent: frameGroup }
    );
    markNamedPart(arm);
  }
  pillarGeo.dispose();
  gussetGeo.dispose();

  // Backboard & Crest Decal
  const boardW = L.pillarX * 2 - L.pillarW * 0.6;
  const boardH = L.pillarH * 0.54;
  const boardD = 0.030 * S;
  const backboardGeo = bakeConvexEdgeHighlight(makeRoundedBox(boardW, boardH, boardD, 0.008 * S, 2, L.sm));
  const backboard = markNamedPart(makeMesh('stand_backboard', backboardGeo, matWood));
  backboard.position.set(0, L.topRailY - boardH * 0.52, L.pillarZ - 0.006 * S);
  frameGroup.add(backboard);
  backboardGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_workshop_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#332418';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(w * 0.42, h * 0.18, w * 0.16, h * 0.16);
    ctx2d.fillRect(w * 0.48, h * 0.32, w * 0.04, h * 0.20);
    ctx2d.fillStyle = '#FFF3DC';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FORGE WORKS', w * 0.5, h * 0.74, w - 36);
  }, { width: 320, height: 128, roughness: 0.44, metalness: 0.18 });
  mountSurfaceDecal('stand_brand_crest', backboard, matBrandDecal, [Math.min(0.32 * S, boardW * 0.68), 0.115 * S], {
    face: '+z',
    offsetUV: [0, boardH * 0.22],
    surfaceOffset: 0.0045 * S,
    parent: frameGroup
  });

  // Top Utility Ledge with Brass Lip
  const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarX * 2 + L.pillarW + 0.036 * S, 0.036 * S, 0.125 * S, 0.009 * S, 2, L.sm));
  const topLedge = markNamedPart(makeMesh('stand_top_ledge', ledgeGeo, matWood));
  topLedge.position.set(0, L.topRailY + 0.008 * S, L.pillarZ + 0.012 * S);
  frameGroup.add(topLedge);
  ledgeGeo.dispose();

  const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarX * 2 + L.pillarW + 0.022 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const topLip = makeMesh('stand_top_lip', lipGeo, matBrass);
  topLip.position.set(0, L.topRailY + 0.030 * S, L.pillarZ + 0.064 * S);
  frameGroup.add(topLip);
  lipGeo.dispose();

  // Back-3/4 Cross-Bracing & Gusset Hub
  const rearZ = L.pillarZ - L.pillarD * 0.42;
  makeStrutBetween('rear_brace_diag_1', [-L.pillarX, L.counterY + 0.04 * S, rearZ], [L.pillarX, L.topRailY - 0.08 * S, rearZ], 0.011 * S, matIron, { embed: 0.012 * S, radialSeg: 8, parent: frameGroup });
  makeStrutBetween('rear_brace_diag_2', [L.pillarX, L.counterY + 0.04 * S, rearZ - 0.012 * S], [-L.pillarX, L.topRailY - 0.08 * S, rearZ - 0.012 * S], 0.011 * S, matIron, { embed: 0.012 * S, radialSeg: 8, parent: frameGroup });
  const rearHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.024 * S, 0.008 * S, 1, 2.8));
  const rearHub = makeMesh('rear_brace_hub', rearHubGeo, matBrass);
  rearHub.position.set(0, L.counterY + L.pillarH * 0.48, rearZ - 0.006 * S);
  frameGroup.add(rearHub);
  rearHubGeo.dispose();

  // ---- Slotted Forged-Iron Hammer Cradle Bar & Sculpted Hammers ----
  const rackBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarX * 2 + 0.042 * S, 0.034 * S, 0.034 * S, 0.008 * S, 2, 2.6));
  const rackBar = markNamedPart(makeMesh('hammer_rack_bar', rackBarGeo, matIron));
  rackBar.position.set(0, L.rackBarY, L.rackBarZ);
  frameGroup.add(rackBar);
  rackBarGeo.dispose();

  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.022 * S, 0.078 * S, 0.005 * S, 1, 2.6));
  const forkTipGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const slotPositionsX = [];
  for (let i = 0; i < L.hammerCount; i++) {
    const t = L.hammerCount === 1 ? 0.5 : i / (L.hammerCount - 1);
    const sx = (t - 0.5) * L.rackSpan;
    slotPositionsX.push(sx);

    for (const [fIdx, fxOff] of [-0.026 * S, 0.026 * S].entries()) {
      const fork = makeMesh(`cradle_fork_${i + 1}_${fIdx === 0 ? 'l' : 'r'}`, forkGeo, matIron);
      fork.position.set(sx + fxOff, L.rackBarY, L.rackBarZ + 0.046 * S);
      frameGroup.add(fork);

      const tip = makeMesh(`cradle_tip_${i + 1}_${fIdx === 0 ? 'l' : 'r'}`, forkTipGeo, matBrass);
      tip.position.set(sx + fxOff, L.rackBarY + 0.004 * S, L.rackBarZ + 0.084 * S);
      frameGroup.add(tip);
    }

    // Build distinct sculpted hammer hanging cleanly in cradle i
    const hammerGrp = markNamedPart(makeGroup(`hammer_slot_${i + 1}`));
    const cradleY = L.rackBarY + 0.010 * S;
    const cradleZ = L.rackBarZ + 0.050 * S;
    hammerGrp.position.set(sx, cradleY, cradleZ);
    hammerGrp.rotation.y = (rand() - 0.5) * 0.07;
    frameGroup.add(hammerGrp);

    const handleLen = (i === 0 ? 0.36 : i === 2 ? 0.32 : 0.34) * S;
    const rHandleTop = 0.014 * S;
    const rHandleMid = 0.016 * S;
    const rHandleBot = 0.020 * S;
    const handleProfile = [
      [0, -handleLen],
      [rHandleBot * 0.82, -handleLen],
      [rHandleBot, -handleLen + 0.026 * S],
      [rHandleMid, -handleLen * 0.52],
      [rHandleTop, -0.020 * S],
      [rHandleTop * 1.05, 0.048 * S],
      [0, 0.054 * S]
    ];
    const handleGeo = makeLatheProfile(handleProfile, 12);
    const handleMesh = makeMesh(`hammer_handle_${i + 1}`, handleGeo, matHandleWood);
    hammerGrp.add(handleMesh);
    handleGeo.dispose();

    const ferruleGeo = makeLatheProfile([
      [0, -0.042 * S], [rHandleTop * 1.24, -0.042 * S],
      [rHandleTop * 1.24, -0.008 * S], [0, -0.008 * S]
    ], 12);
    const ferrule = makeMesh(`hammer_ferrule_${i + 1}`, ferruleGeo, matBrass);
    hammerGrp.add(ferrule);
    ferruleGeo.dispose();

    const gripGeo = makeLatheProfile([
      [0, -handleLen + 0.018 * S],
      [rHandleBot * 1.08, -handleLen + 0.024 * S],
      [rHandleMid * 1.12, -handleLen * 0.62],
      [0, -handleLen * 0.62]
    ], 12);
    const gripMesh = makeMesh(`hammer_grip_${i + 1}`, gripGeo, matLeather);
    hammerGrp.add(gripMesh);
    gripGeo.dispose();

    if (i === 0) {
      // Cross-Peen Blacksmith Forging Hammer
      const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.115 * S, 0.010 * S, 2, 2.5));
      const head = makeMesh('hammer_head_forging', headGeo, matIron);
      head.position.set(0, 0.026 * S, 0.014 * S);
      hammerGrp.add(head);
      headGeo.dispose();

      const peenPts = [[-0.026 * S, -0.024 * S], [0.026 * S, -0.024 * S], [0.012 * S, 0.032 * S], [-0.012 * S, 0.032 * S]];
      const peenGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(peenPts, 0.052 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }));
      const peen = makeMesh('hammer_peen_wedge', peenGeo, matSteel);
      peen.rotation.x = -Math.PI * 0.5;
      peen.position.set(0, 0.026 * S, -0.048 * S);
      hammerGrp.add(peen);
      peenGeo.dispose();
    } else if (i === 1) {
      // Classic Curved Claw Hammer
      const pollGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.022 * S, 0.024 * S], [0.017 * S, 0.048 * S], [0.024 * S, 0.068 * S], [0, 0.068 * S]
      ], 14);
      const poll = makeMesh('hammer_head_claw_poll', pollGeo, matSteel);
      poll.rotation.x = Math.PI * 0.5;
      poll.position.set(0, 0.026 * S, 0.004 * S);
      hammerGrp.add(poll);
      pollGeo.dispose();

      const clawPts = [
        [0, 0.022 * S], [0.042 * S, 0.016 * S], [0.076 * S, -0.014 * S],
        [0.064 * S, -0.026 * S], [0.034 * S, -0.004 * S], [0, -0.018 * S]
      ];
      const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clawPts, 0.042 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }));
      const claw = makeMesh('hammer_head_claw_hook', clawGeo, matSteel);
      claw.rotation.y = Math.PI;
      claw.position.set(0, 0.026 * S, 0.004 * S);
      hammerGrp.add(claw);
      clawGeo.dispose();
    } else if (i === 2) {
      // Carpenter's Joiner Wooden Mallet with Brass Cheek Plates
      const malletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.068 * S, 0.132 * S, 0.012 * S, 2, L.sm, 0.90));
      const mallet = makeMesh('hammer_head_mallet', malletGeo, matWood);
      mallet.position.set(0, 0.032 * S, 0);
      hammerGrp.add(mallet);
      malletGeo.dispose();

      const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.042 * S, 0.032 * S, 0.005 * S, 1, 2.8));
      const cheek = makeMesh('mallet_brass_band', cheekGeo, matBrass);
      cheek.position.set(0, 0.032 * S, 0);
      hammerGrp.add(cheek);
      cheekGeo.dispose();
    } else {
      // Machinist Ball-Peen Hammer
      const cylGeo = makeLatheProfile([
        [0, -0.045 * S], [0.024 * S, -0.045 * S], [0.026 * S, 0], [0.024 * S, 0.062 * S], [0, 0.062 * S]
      ], 14);
      const cyl = makeMesh('hammer_head_ballpeen', cylGeo, matSteel);
      cyl.rotation.x = Math.PI * 0.5;
      cyl.position.set(0, 0.026 * S, 0);
      hammerGrp.add(cyl);
      cylGeo.dispose();

      const rBallPeen = 0.024 * S;
      const ball = makeMesh('hammer_ball_end', new THREE.SphereGeometry(rBallPeen, 12, 10), matSteel);
      ball.position.set(0, 0.026 * S, -0.052 * S);
      hammerGrp.add(ball);
    }
  }
  forkGeo.dispose();
  forkTipGeo.dispose();

  // ---- Countertop Asymmetric Workshop Props (Oil Can & Whetstone) ----
  const oilCanX = -L.baseW * 0.34;
  const oilCanZ = L.baseD * 0.25;
  const rOilCan = 0.046 * S;
  const oilCanGeo = makeLatheProfile([
    [0, 0], [rOilCan, 0], [rOilCan * 1.04, 0.016 * S],
    [rOilCan * 0.94, 0.065 * S], [rOilCan * 0.42, 0.088 * S],
    [0.014 * S, 0.098 * S], [0, 0.102 * S]
  ], 14);
  const oilCan = markNamedPart(makeMesh('counter_oil_can', oilCanGeo, matBrass));
  oilCan.position.set(oilCanX, L.counterY - 0.004 * S, oilCanZ);
  animGroup.add(oilCan);
  oilCanGeo.dispose();

  const spoutGeo = makeTaperedTube(
    [[0, 0.094 * S, 0], [0.014 * S, 0.145 * S, 0.012 * S], [0.028 * S, 0.182 * S, 0.022 * S]],
    [0.010 * S, 0.006 * S, 0.003 * S], 10, 8, { capEnds: true }
  );
  const oilSpout = makeMesh('counter_oil_spout', spoutGeo, matBrass);
  oilSpout.position.set(oilCanX, L.counterY - 0.004 * S, oilCanZ);
  animGroup.add(oilSpout);
  spoutGeo.dispose();

  const whetX = L.baseW * 0.30;
  const whetZ = L.baseD * 0.24;
  const whetTrayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.022 * S, 0.072 * S, 0.006 * S, 1, L.sm));
  const whetTray = makeMesh('counter_whetstone_tray', whetTrayGeo, matWood);
  whetTray.position.set(whetX, L.counterY + 0.007 * S, whetZ);
  whetTray.rotation.y = -0.14;
  animGroup.add(whetTray);
  whetTrayGeo.dispose();

  const whetStoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.128 * S, 0.026 * S, 0.056 * S, 0.005 * S, 1, 2.5));
  const whetStone = markNamedPart(makeMesh('counter_whetstone', whetStoneGeo, matStone));
  whetStone.position.set(whetX, L.counterY + 0.025 * S, whetZ);
  whetStone.rotation.y = -0.14;
  animGroup.add(whetStone);
  whetStoneGeo.dispose();

  // Right Stanchion Power Switch Box + Status Pilot LED
  const switchBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.072 * S, 0.044 * S, 0.007 * S, 1, 2.6));
  const switchBox = makeMesh('stand_switch_box', switchBoxGeo, matIron);
  switchBox.position.set(L.pillarX + L.pillarW * 0.56, L.counterY + L.pillarH * 0.42, L.pillarZ + 0.008 * S);
  frameGroup.add(switchBox);
  switchBoxGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  const statusLed = makeMesh('stand_status_led', ledGeo, matStatusLed, false);
  statusLed.position.set(L.pillarX + L.pillarW * 0.56, L.counterY + L.pillarH * 0.45, L.pillarZ + 0.032 * S);
  frameGroup.add(statusLed);
  ledGeo.dispose();

  // ---- Optional Overhead Gooseneck Work-Lamp (`hasWorkLamp`) ----
  if (L.hasWorkLamp) {
    const lampBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.026 * S, 0.068 * S, 0.006 * S, 1, 2.6));
    const lampBase = markNamedPart(makeMesh('worklamp_mount_base', lampBaseGeo, matIron));
    lampBase.position.set(0, L.topRailY + 0.034 * S, L.pillarZ + 0.008 * S);
    frameGroup.add(lampBase);
    lampBaseGeo.dispose();

    const neckPts = [
      [0, L.topRailY + 0.036 * S, L.pillarZ + 0.008 * S],
      [0, L.topRailY + 0.165 * S, L.pillarZ - 0.010 * S],
      [0, L.topRailY + 0.255 * S, L.pillarZ + 0.075 * S],
      [0, L.topRailY + 0.235 * S, L.rackBarZ + 0.060 * S],
      [0, L.topRailY + 0.185 * S, L.rackBarZ + 0.068 * S]
    ];
    const neckGeo = makeTaperedTube(neckPts, 0.011 * S, 16, 10, { capEnds: true });
    const lampNeck = markNamedPart(makeMesh('worklamp_gooseneck', neckGeo, matIron));
    frameGroup.add(lampNeck);
    neckGeo.dispose();

    const shadeY = L.topRailY + 0.115 * S;
    const shadeZ = L.rackBarZ + 0.068 * S;
    const shadeGeo = makeLatheProfile([
      [0, 0.082 * S], [0.022 * S, 0.082 * S], [0.028 * S, 0.056 * S],
      [0.086 * S, 0.012 * S], [0.105 * S, 0], [0.098 * S, -0.006 * S],
      [0.078 * S, 0.008 * S], [0.020 * S, 0.048 * S], [0, 0.048 * S]
    ], 18);
    const shadeMesh = markNamedPart(makeMesh('worklamp_shade', shadeGeo, matShade));
    shadeMesh.position.set(0, shadeY, shadeZ);
    frameGroup.add(shadeMesh);
    shadeGeo.dispose();

    const rBulb = 0.028 * S;
    const bulbMesh = markNamedPart(makeMesh('worklamp_bulb', new THREE.SphereGeometry(rBulb, 12, 10), matLampBulb, false));
    bulbMesh.position.set(0, shadeY + 0.022 * S, shadeZ);
    frameGroup.add(bulbMesh);
  }

  rivetGeo.dispose();

  // ---- Sockets & Analytical Colliders ----
  const slot1X = slotPositionsX[0] ?? -L.rackSpan * 0.5;
  const slot2X = slotPositionsX[Math.min(1, slotPositionsX.length - 1)] ?? 0;
  const slot3X = slotPositionsX[slotPositionsX.length - 1] ?? L.rackSpan * 0.5;

  addSocket('slot_1', frameGroup, [slot1X, L.rackBarY + 0.018 * S, L.rackBarZ + 0.050 * S], [0, 0, 0], {
    accepts: ['tool', 'weapon_melee']
  });
  addSocket('slot_2', frameGroup, [slot2X, L.rackBarY + 0.018 * S, L.rackBarZ + 0.050 * S], [0, 0, 0], {
    accepts: ['tool', 'weapon_melee']
  });
  addSocket('slot_3', frameGroup, [slot3X, L.rackBarY + 0.018 * S, L.rackBarZ + 0.050 * S], [0, 0, 0], {
    accepts: ['tool', 'weapon_melee']
  });
  addSocket('interior_socket', drawerOffset, [0, -L.drawerH * 0.14, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', frameGroup, [0, L.topRailY + 0.026 * S, L.pillarZ + 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(cabMesh, {
    name: 'col_stand_cabinet',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(frameGroup, {
    name: 'col_stand_frame',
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