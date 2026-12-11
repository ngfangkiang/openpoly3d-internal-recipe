// Asset: hand_saw_rack | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Artisan woodworking hand saw rack with sliding tool drawer, slotted comb bar, and optional brass work lamp.

export const meta = {
  id: 'hand_saw_rack',
  name: 'Artisan Hand Saw Rack',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['workshop', 'carpentry', 'woodworking', 'saw', 'rack', 'tools', 'crafting', 'artisan'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower sliding drawer for small workshop tools, oils, or pickups',
    top_stack: 'Top shelf rail of the rack for placing glue bottles, planes, or small props',
    slot_1: 'Leftmost vertical saw kerf slot',
    slot_2: 'Center vertical saw kerf slot',
    slot_3: 'Rightmost vertical saw kerf slot'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_oak',
      options: ['artisan_oak', 'walnut_brass', 'industrial_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.02,
      step: 0.04
    },
    sawCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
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
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Oak Saw Till',
      values: { colorway: 'artisan_oak', accentColor: '', rackWidth: 0.78, sawCount: 4, hasWorkLamp: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact 3-Saw Bench Caddy',
      values: { colorway: 'walnut_brass', accentColor: '', rackWidth: 0.58, sawCount: 3, hasWorkLamp: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Master 5-Saw Shop Rack',
      values: { colorway: 'artisan_oak', accentColor: '', rackWidth: 1.02, sawCount: 5, hasWorkLamp: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Late-Night Workshop Rack',
      values: { colorway: 'industrial_steel', accentColor: '#FF9E2C', rackWidth: 0.82, sawCount: 4, hasWorkLamp: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Walnut Collection',
      values: { colorway: 'walnut_brass', accentColor: '#00E5FF', rackWidth: 0.90, sawCount: 5, hasWorkLamp: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'carpenter_workbench',
    'woodworking_plane_set',
    'wall_chisel_rack',
    'sawdust_collector_bin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_oak', 'walnut_brass', 'industrial_steel'], 'artisan_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.58, 1.02, 0.78);
  const sawCount = clampInt(options.sawCount, 3, 5, 4);
  const hasWorkLamp = options.hasWorkLamp !== undefined ? Boolean(options.hasWorkLamp) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, rackWidth, sawCount, hasWorkLamp, openAmount, nightMode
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
    artisan_oak: {
      wood: '#9C6B3F',
      trim: '#6E4726',
      handle: '#B87A45',
      steel: '#B8C4D0',
      brass: '#D4A24C',
      iron: '#3A414A',
      leather: '#5A3A22',
      lamp: '#FF9E2C'
    },
    walnut_brass: {
      wood: '#5E3C24',
      trim: '#3D2516',
      handle: '#C28A54',
      steel: '#C4CFD9',
      brass: '#E2B455',
      iron: '#2F343D',
      leather: '#784628',
      lamp: '#FFB44C'
    },
    industrial_steel: {
      wood: '#525964',
      trim: '#3A414A',
      handle: '#A86638',
      steel: '#C8D3DE',
      brass: '#D4A24C',
      iron: '#2A3038',
      leather: '#4B3626',
      lamp: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_oak;
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = 1.0;
  const rackW = rackWidth * S;
  const rackD = 0.42 * S;
  const footH = 0.036 * S;
  const baseH = 0.21 * S;
  const capH = 0.028 * S;
  const deckY = footH + baseH + capH;
  const troughH = 0.016 * S;
  const troughTopY = deckY + troughH;
  const frameH = 0.64 * S;
  const uprightW = 0.044 * S;
  const uprightInsetX = 0.014 * S;
  const innerSpanW = rackW - 2 * (uprightW + uprightInsetX);
  const combY = deckY + frameH * 0.72;
  const headerY = deckY + frameH - 0.044 * S;
  const frontRailY = deckY + frameH * 0.30;
  const drawerSlideMax = 0.22 * S;
  const drawerW = rackW - 0.088 * S;
  const drawerH = baseH - 0.068 * S;
  const drawerD = rackD * 0.68;

  const L = strictLayout({
    S, rackW, rackD, footH, baseH, capH, deckY, troughH, troughTopY,
    frameH, uprightW, uprightInsetX, innerSpanW, combY, headerY, frontRailY,
    drawerSlideMax, drawerW, drawerH, drawerD, sawCount, hasWorkLamp
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_rack_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.70, metalness: 0.03, microKind: 'wood'
  });
  const matHandle = makeMat('mat_handle_wood', 'wood_natural', {
    color: pal.handle, roughness: 0.48, metalness: 0.04, microKind: 'wood'
  });
  const matSteel = makeMat('mat_saw_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matLeather = makeMat('mat_leather_pad', 'cloth_accent', {
    color: pal.leather, roughness: 0.80, metalness: 0.02, microKind: 'leather'
  });
  const matPencil = makeMat('mat_pencil_red', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.56, metalness: 0.02
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFF6E5', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matLampCore = makeMat('mat_lamp_core', 'emissive_core', {
    color: lampHex, roughness: 0.14, metalness: 0.10,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.16,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_oak;
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_trim) matByName.mat_rack_trim.color.set(p.trim);
    if (matByName.mat_handle_wood) matByName.mat_handle_wood.color.set(p.handle);
    if (matByName.mat_saw_steel) matByName.mat_saw_steel.color.set(p.steel);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_leather_pad) matByName.mat_leather_pad.color.set(p.leather);
    if (matByName.mat_lamp_core) {
      matByName.mat_lamp_core.color.set(lHex);
      setDayEmissive(matByName.mat_lamp_core, lHex, 0.16);
      setNightEmissive(matByName.mat_lamp_core, lHex, 1.45);
    }
  });

  // 1. Base Cabinet, Feet, Stepped Plinth & Leather Trough
  const baseGeo = makeRecessedPanel(L.rackW, L.baseH, L.rackD, 0.036 * S, L.rackD * 0.74, 0.012 * S, { upAxis: '+z' });
  const baseCabinet = markNamedPart(makeMesh('rack_base_cabinet', baseGeo, matWood));
  baseCabinet.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseCabinet);
  baseGeo.dispose();

  const capGeo = makeRoundedBox(L.rackW + 0.024 * S, L.capH, L.rackD + 0.024 * S, 0.009 * S, 2, smoothVal);
  const plinthCap = markNamedPart(makeMesh('rack_plinth_cap', capGeo, matTrim));
  plinthCap.position.set(0, L.footH + L.baseH + L.capH * 0.5, 0);
  animGroup.add(plinthCap);
  capGeo.dispose();

  const troughGeo = makeRoundedBox(L.innerSpanW - 0.016 * S, L.troughH, L.rackD * 0.62, 0.005 * S, 1, 2.5);
  const leatherTrough = makeMesh('rack_blade_trough', troughGeo, matLeather);
  leatherTrough.position.set(0, L.deckY + L.troughH * 0.5, -0.01 * S);
  animGroup.add(leatherTrough);
  troughGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH, 0.088 * S, 0.010 * S, 1, 3.0));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.baseH + 0.008 * S, 0.034 * S, 0.006 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`rack_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.rackW * 0.5 - 0.048 * S), L.footH * 0.5, sz * (L.rackD * 0.5 - 0.048 * S));
      animGroup.add(foot);

      const bracket = makeMesh(`rack_corner_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matBrass);
      bracket.position.set(sx * (L.rackW * 0.5 - 0.008 * S), L.footH + L.baseH * 0.5, sz * (L.rackD * 0.5 - 0.008 * S));
      animGroup.add(bracket);

      const rivet = makeMesh(`rack_corner_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.rackW * 0.5 - 0.006 * S), L.footH + L.baseH * 0.80, sz * (L.rackD * 0.5 + 0.009 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  bracketGeo.dispose();

  // 2. Sliding Lower Tool Drawer (prismatic_slide) + Interior Workshop Tools
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_bottom_pivot', animGroup, [0, L.footH + L.baseH * 0.5, L.rackD * 0.5 - 0.018 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerSlideMax] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_open_offset', { pos: [0, 0, openAmount * L.drawerSlideMax] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.72, 0.006 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('rack_tool_drawer', drawerBoxGeo, matTrim));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.012 * S, 0.022 * S, 0.007 * S, 2, smoothVal);
  const drawerFace = makeMesh('rack_drawer_face', drawerFaceGeo, matWood);
  drawerFace.position.set(0, 0, 0.006 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const pullGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    [[-0.068 * S, 0, 0.012 * S], [-0.048 * S, -0.006 * S, 0.034 * S], [0, -0.009 * S, 0.040 * S], [0.048 * S, -0.006 * S, 0.034 * S], [0.068 * S, 0, 0.012 * S]],
    [0.008 * S, 0.009 * S, 0.010 * S, 0.009 * S, 0.008 * S],
    12, 8, { profile: 'round' }
  ));
  const drawerPull = markNamedPart(makeMesh('rack_drawer_pull', pullGeo, matBrass));
  drawerPull.position.set(0, 0.004 * S, 0.006 * S);
  drawerOffset.add(drawerPull);
  pullGeo.dispose();

  // Interior Drawer Tools: Saw-Sharpening File, Oil Bottle, Carpenter Pencil
  const drawerFloorY = -L.drawerH * 0.22;
  const fileBladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.010 * S, 0.012 * S, 0.002 * S, 1, 2.8));
  const fileBlade = makeMesh('drawer_saw_file_blade', fileBladeGeo, matSteel);
  fileBlade.position.set(0.04 * S, drawerFloorY + 0.008 * S, -0.085 * S);
  fileBlade.rotation.y = 0.14;
  drawerOffset.add(fileBlade);
  fileBladeGeo.dispose();

  const fileHandleGeo = makeLatheProfile(
    [[0, 0], [0.011 * S, 0.004 * S], [0.014 * S, 0.036 * S], [0.012 * S, 0.072 * S], [0.007 * S, 0.088 * S], [0, 0.090 * S]],
    10
  );
  const fileHandle = makeMesh('drawer_saw_file_handle', fileHandleGeo, matHandle);
  fileHandle.rotation.z = Math.PI * 0.5;
  fileHandle.rotation.y = 0.14;
  fileHandle.position.set(-0.036 * S, drawerFloorY + 0.014 * S, -0.074 * S);
  drawerOffset.add(fileHandle);
  fileHandleGeo.dispose();

  const oilBottleGeo = makeLatheProfile(
    [[0, 0], [0.022 * S, 0], [0.024 * S, 0.012 * S], [0.022 * S, 0.044 * S], [0.009 * S, 0.058 * S], [0.009 * S, 0.076 * S], [0.004 * S, 0.088 * S], [0, 0.090 * S]],
    12
  );
  const oilBottle = makeMesh('drawer_oil_can', oilBottleGeo, matBrass);
  oilBottle.position.set(-L.drawerW * 0.30, drawerFloorY, -0.095 * S);
  drawerOffset.add(oilBottle);
  oilBottleGeo.dispose();

  const pencilGeo = makeRoundedBox(0.15 * S, 0.008 * S, 0.013 * S, 0.002 * S, 1, 2.6);
  const pencil = makeMesh('drawer_carpenter_pencil', pencilGeo, matPencil);
  pencil.position.set(0.02 * S, drawerFloorY + 0.005 * S, -0.145 * S);
  pencil.rotation.y = -0.18;
  drawerOffset.add(pencil);
  pencilGeo.dispose();

  // 3. Sculpted Side Uprights, Header Beam, Slotted Comb Bar & Rear Cross-Bracing
  const uprightPts = [
    [-L.rackD * 0.44, -0.012 * S],
    [L.rackD * 0.44, -0.012 * S],
    [L.rackD * 0.34, L.frameH * 0.56],
    [L.rackD * 0.24, L.frameH],
    [-L.rackD * 0.32, L.frameH],
    [-L.rackD * 0.44, L.frameH * 0.52]
  ];
  const uprightGeo = makeBeveledExtrude(uprightPts, L.uprightW, 0.008 * S, {
    axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
  });
  for (const sx of [-1, 1]) {
    const ux = sx * (L.rackW * 0.5 - L.uprightW * 0.5 - L.uprightInsetX);
    const upright = markNamedPart(makeMesh(`rack_upright_${sx > 0 ? 'l' : 'r'}`, uprightGeo, matWood));
    upright.position.set(ux, L.deckY, 0);
    animGroup.add(upright);

    const bolt = makeMesh(`rack_upright_bolt_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    bolt.position.set(ux, L.headerY, L.rackD * 0.27);
    animGroup.add(bolt);
  }
  uprightGeo.dispose();

  const headerGeo = makeRoundedBox(L.innerSpanW + 0.024 * S, 0.072 * S, 0.032 * S, 0.007 * S, 2, smoothVal);
  const headerBeam = markNamedPart(makeMesh('rack_header_beam', headerGeo, matTrim));
  headerBeam.position.set(0, L.headerY, L.rackD * 0.18);
  animGroup.add(headerBeam);
  headerGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_rack_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2514';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MASTER SAW TILL', w * 0.5, h * 0.44, w - 56);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('CRAFTED TOOLS  ·  WORKSHOP NO. 4', w * 0.5, h * 0.75, w - 64);
  }, { width: 512, height: 128, roughness: 0.34, metalness: 0.22 });

  mountSurfaceDecal('rack_front_plaque', headerBeam, matPlaqueDecal, [L.innerSpanW * 0.72, 0.052 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear Spine Beam, Front Blade-Guard Rail & Physical Slotted Comb Dividers
  const rearSpineGeo = makeRoundedBox(L.innerSpanW + 0.024 * S, 0.056 * S, 0.034 * S, 0.006 * S, 1, smoothVal);
  const rearSpine = makeMesh('rack_comb_rear_spine', rearSpineGeo, matTrim);
  rearSpine.position.set(0, L.combY, -L.rackD * 0.33);
  animGroup.add(rearSpine);
  rearSpineGeo.dispose();

  const frontRailGeo = makeRoundedBox(L.innerSpanW + 0.024 * S, 0.036 * S, 0.026 * S, 0.006 * S, 1, smoothVal);
  const frontRail = makeMesh('rack_front_retainer_rail', frontRailGeo, matTrim);
  frontRail.position.set(0, L.frontRailY, L.rackD * 0.34);
  animGroup.add(frontRail);
  frontRailGeo.dispose();

  const bayW = L.innerSpanW / L.sawCount;
  const divW = Math.min(0.048 * S, bayW * 0.42);
  const combDivGeo = makeRoundedBox(divW, 0.048 * S, L.rackD * 0.56, 0.007 * S, 1, smoothVal);
  for (let j = 1; j < L.sawCount; j++) {
    const dx = -L.innerSpanW * 0.5 + j * bayW;
    const divMesh = makeMesh(`rack_comb_divider_${j}`, combDivGeo, matWood);
    divMesh.position.set(dx, L.combY, -0.025 * S);
    animGroup.add(divMesh);
  }
  combDivGeo.dispose();

  // Back-3/4 Polish: Forged Iron X-Cross Braces & Rear Peg Rail
  const braceX = L.innerSpanW * 0.48;
  const braceZ = -L.rackD * 0.36;
  makeStrutBetween('rack_rear_brace_1', [-braceX, L.deckY + 0.04 * S, braceZ], [braceX, L.combY - 0.02 * S, braceZ], [0.009 * S, 0.009 * S], matIron, { parent: animGroup, embed: 0.015 * S });
  makeStrutBetween('rack_rear_brace_2', [braceX, L.deckY + 0.04 * S, braceZ - 0.014 * S], [-braceX, L.combY - 0.02 * S, braceZ - 0.014 * S], [0.009 * S, 0.009 * S], matIron, { parent: animGroup, embed: 0.015 * S });

  const rearPegGeo = makeLatheProfile(
    [[0, 0], [0.011 * S, 0], [0.009 * S, 0.036 * S], [0.014 * S, 0.048 * S], [0.008 * S, 0.056 * S], [0, 0.058 * S]],
    10
  );
  for (const [pi, px] of [[-0.26, -L.innerSpanW * 0.28], [0, 0], [0.26, L.innerSpanW * 0.28]].entries()) {
    const peg = makeMesh(`rack_rear_peg_${pi + 1}`, rearPegGeo, matHandle);
    peg.rotation.x = -Math.PI * 0.5;
    peg.position.set(px[1], L.combY, -L.rackD * 0.34);
    animGroup.add(peg);
  }
  rearPegGeo.dispose();

  // 4. Sculpted Hand Saws (3–5 Varied Woodworking Saws Seated in Comb Slots)
  const medGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.026 * S, 8);
  medGeo.rotateZ(Math.PI * 0.5);

  const sawKinds = ['crosscut', 'tenon', 'rip', 'coping', 'keyhole'];
  for (let i = 0; i < L.sawCount; i++) {
    const kind = sawKinds[i % sawKinds.length];
    const xSaw = -L.innerSpanW * 0.5 + (i + 0.5) * bayW;
    const microTiltZ = (rand() - 0.5) * 0.04;
    const sawGroup = markNamedPart(new THREE.Group());
    sawGroup.name = `hand_saw_${i + 1}_${kind}`;
    sawGroup.position.set(xSaw, L.troughTopY - 0.005 * S, -0.01 * S);
    sawGroup.rotation.z = microTiltZ;
    animGroup.add(sawGroup);

    if (kind === 'crosscut' || kind === 'rip') {
      const bladeH = (kind === 'rip' ? 0.58 : 0.53) * S;
      const wBot = 0.042 * S;
      const wTop = (kind === 'rip' ? 0.095 : 0.084) * S;
      const toothPts = [[wBot, 0], [wTop, bladeH], [-wTop * 0.55, bladeH]];
      const toothSteps = 14;
      for (let t = 0; t < toothSteps; t++) {
        const f0 = 1 - t / toothSteps;
        const f1 = 1 - (t + 0.5) / toothSteps;
        const uEdge0 = -(wBot * 0.65 + (wTop * 0.55 - wBot * 0.65) * f0);
        const uEdge1 = -(wBot * 0.65 + (wTop * 0.55 - wBot * 0.65) * f1) - 0.010 * S;
        toothPts.push([uEdge0, bladeH * f0]);
        toothPts.push([uEdge1, bladeH * f1]);
      }
      toothPts.push([-wBot * 0.65, 0]);
      const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(toothPts, 0.006 * S, 0.0015 * S, {
        axis: 'x', bevelSegments: 1
      }));
      const bladeMesh = makeMesh(`saw_${i + 1}_blade`, bladeGeo, matSteel);
      sawGroup.add(bladeMesh);
      bladeGeo.dispose();

      const hBot = bladeH - 0.045 * S;
      const handleOuter = [
        [wTop - 0.008 * S, hBot],
        [wTop + 0.072 * S, hBot + 0.018 * S],
        [wTop + 0.086 * S, hBot + 0.145 * S],
        [wTop + 0.020 * S, hBot + 0.175 * S],
        [-wTop * 0.45, hBot + 0.125 * S],
        [-wTop * 0.45, hBot + 0.042 * S]
      ];
      const handleHole = [
        [wTop + 0.018 * S, hBot + 0.045 * S],
        [wTop + 0.056 * S, hBot + 0.052 * S],
        [wTop + 0.062 * S, hBot + 0.122 * S],
        [wTop + 0.016 * S, hBot + 0.132 * S]
      ];
      const handleGeo = makeBeveledExtrude(handleOuter, 0.022 * S, 0.006 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2, holes: [handleHole]
      });
      const handleMesh = makeMesh(`saw_${i + 1}_handle`, handleGeo, matHandle);
      sawGroup.add(handleMesh);
      handleGeo.dispose();

      for (const [mi, mu, mv] of [[1, wTop - 0.012 * S, hBot + 0.036 * S], [2, wTop - 0.022 * S, hBot + 0.078 * S], [3, -wTop * 0.18, hBot + 0.095 * S]]) {
        const med = makeMesh(`saw_${i + 1}_medallion_${mi}`, medGeo, matBrass);
        med.position.set(0, mv, mu);
        sawGroup.add(med);
      }
    } else if (kind === 'tenon') {
      const bladeH = 0.44 * S;
      const bladePts = [[0.045 * S, 0], [0.045 * S, bladeH], [-0.045 * S, bladeH], [-0.045 * S, 0]];
      const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.005 * S, 0.0012 * S, {
        axis: 'x', bevelSegments: 1
      }));
      const bladeMesh = makeMesh(`saw_${i + 1}_blade`, bladeGeo, matSteel);
      sawGroup.add(bladeMesh);
      bladeGeo.dispose();

      const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, bladeH + 0.008 * S, 0.024 * S, 0.004 * S, 1, 2.8));
      const brassSpine = makeMesh(`saw_${i + 1}_brass_back`, spineGeo, matBrass);
      brassSpine.position.set(0, bladeH * 0.5, 0.042 * S);
      sawGroup.add(brassSpine);
      spineGeo.dispose();

      const gripPts = [
        [0.036 * S, bladeH - 0.035 * S],
        [0.105 * S, bladeH + 0.012 * S],
        [0.098 * S, bladeH + 0.125 * S],
        [0.042 * S, bladeH + 0.145 * S],
        [-0.036 * S, bladeH + 0.075 * S],
        [-0.036 * S, bladeH + 0.010 * S]
      ];
      const gripGeo = makeBeveledExtrude(gripPts, 0.020 * S, 0.005 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
      });
      const gripMesh = makeMesh(`saw_${i + 1}_handle`, gripGeo, matHandle);
      sawGroup.add(gripMesh);
      gripGeo.dispose();

      const med = makeMesh(`saw_${i + 1}_medallion_1`, medGeo, matBrass);
      med.position.set(0, bladeH + 0.032 * S, 0.014 * S);
      sawGroup.add(med);
    } else if (kind === 'coping') {
      const bowGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        [[0, 0.02 * S, -0.048 * S], [0, 0.02 * S, 0.068 * S], [0, 0.22 * S, 0.074 * S], [0, 0.44 * S, 0.068 * S], [0, 0.44 * S, -0.048 * S]],
        0.007 * S, 16, 8, { profile: 'round' }
      ));
      const bowMesh = makeMesh(`saw_${i + 1}_bow`, bowGeo, matIron);
      sawGroup.add(bowMesh);
      bowGeo.dispose();

      makeStrutBetween(`saw_${i + 1}_blade`, [0, 0.022 * S, -0.046 * S], [0, 0.438 * S, -0.046 * S], [0.0025 * S, 0.0025 * S], matSteel, { parent: sawGroup, embed: 0.004 * S });

      const turnHandleGeo = makeLatheProfile(
        [[0, 0], [0.011 * S, 0], [0.016 * S, 0.035 * S], [0.018 * S, 0.082 * S], [0.014 * S, 0.125 * S], [0.008 * S, 0.140 * S], [0, 0.142 * S]],
        10
      );
      const turnHandle = makeMesh(`saw_${i + 1}_handle`, turnHandleGeo, matHandle);
      turnHandle.position.set(0, 0.44 * S, -0.042 * S);
      turnHandle.rotation.x = 0.22;
      sawGroup.add(turnHandle);
      turnHandleGeo.dispose();

      const ferruleGeo = makeLatheProfile(
        [[0, 0], [0.013 * S, 0], [0.013 * S, 0.022 * S], [0, 0.022 * S]], 10
      );
      const ferrule = makeMesh(`saw_${i + 1}_ferrule`, ferruleGeo, matBrass);
      ferrule.position.set(0, 0.436 * S, -0.043 * S);
      ferrule.rotation.x = 0.22;
      sawGroup.add(ferrule);
      ferruleGeo.dispose();
    } else {
      const bladeH = 0.42 * S;
      const jabPts = [[0.009 * S, 0], [0.026 * S, bladeH], [-0.024 * S, bladeH], [-0.007 * S, 0]];
      const jabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(jabPts, 0.005 * S, 0.0012 * S, {
        axis: 'x', bevelSegments: 1
      }));
      const jabMesh = makeMesh(`saw_${i + 1}_blade`, jabGeo, matSteel);
      sawGroup.add(jabMesh);
      jabGeo.dispose();

      const jabHandleGeo = makeLatheProfile(
        [[0, 0], [0.014 * S, 0.005 * S], [0.019 * S, 0.045 * S], [0.017 * S, 0.105 * S], [0.012 * S, 0.132 * S], [0, 0.138 * S]],
        10
      );
      const jabHandle = makeMesh(`saw_${i + 1}_handle`, jabHandleGeo, matHandle);
      jabHandle.position.set(0, bladeH - 0.008 * S, 0);
      jabHandle.rotation.x = 0.18;
      sawGroup.add(jabHandle);
      jabHandleGeo.dispose();
    }
  }
  medGeo.dispose();

  // 5. Optional Hero Asymmetry: Articulated Brass Work Lamp (Left) + Hanging Try-Square (Right)
  if (L.hasWorkLamp) {
    const leftUpX = -(L.rackW * 0.5 - L.uprightW * 0.5 - L.uprightInsetX);
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.048 * S, 0.062 * S, 0.008 * S, 1, 2.8));
    const lampClamp = markNamedPart(makeMesh('rack_lamp_clamp', clampGeo, matBrass));
    lampClamp.position.set(leftUpX, L.deckY + L.frameH + 0.010 * S, -0.02 * S);
    animGroup.add(lampClamp);
    clampGeo.dispose();

    const neckGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      [
        [leftUpX, L.deckY + L.frameH + 0.022 * S, -0.02 * S],
        [leftUpX - 0.022 * S, L.deckY + L.frameH + 0.16 * S, -0.03 * S],
        [leftUpX + 0.065 * S, L.deckY + L.frameH + 0.25 * S, 0.04 * S],
        [leftUpX + 0.155 * S, L.deckY + L.frameH + 0.21 * S, 0.10 * S]
      ],
      [0.011 * S, 0.009 * S, 0.009 * S, 0.011 * S],
      16, 8, { profile: 'round' }
    ));
    const lampNeck = makeMesh('rack_lamp_gooseneck', neckGeo, matBrass);
    animGroup.add(lampNeck);
    neckGeo.dispose();

    const shadePos = [leftUpX + 0.165 * S, L.deckY + L.frameH + 0.195 * S, 0.11 * S];
    const shadeGeo = bakeConvexEdgeHighlight(makeLatheProfile(
      [
        [0, 0.036 * S], [0.020 * S, 0.034 * S], [0.048 * S, 0.010 * S],
        [0.072 * S, -0.028 * S], [0.066 * S, -0.030 * S], [0.042 * S, 0.004 * S],
        [0.016 * S, 0.026 * S], [0, 0.026 * S]
      ],
      16
    ));
    const lampShade = markNamedPart(makeMesh('rack_lamp_shade', shadeGeo, matIron));
    lampShade.position.set(shadePos[0], shadePos[1], shadePos[2]);
    lampShade.rotation.set(0.32, 0, -0.28);
    animGroup.add(lampShade);
    shadeGeo.dispose();

    const bulbCoreGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
    const bulbCore = markNamedPart(makeMesh('rack_lamp_bulb_core', bulbCoreGeo, matLampCore, false));
    bulbCore.position.set(shadePos[0] + 0.005 * S, shadePos[1] - 0.012 * S, shadePos[2] + 0.005 * S);
    animGroup.add(bulbCore);
    bulbCoreGeo.dispose();

    const bulbGlassGeo = new THREE.SphereGeometry(0.030 * S, 12, 10);
    const bulbGlass = makeMesh('rack_lamp_bulb_glass', bulbGlassGeo, matGlass, false);
    bulbGlass.position.set(shadePos[0] + 0.005 * S, shadePos[1] - 0.012 * S, shadePos[2] + 0.005 * S);
    animGroup.add(bulbGlass);
    bulbGlassGeo.dispose();

    // Right-Side Hanging Carpenter's Try-Square (Balanced Asymmetry)
    const rightSideX = L.rackW * 0.5 - L.uprightInsetX + 0.012 * S;
    const pegR = makeMesh('rack_side_hook_r', rivetGeo, matBrass);
    pegR.position.set(rightSideX, L.combY + 0.02 * S, 0.02 * S);
    animGroup.add(pegR);

    const sqStockGeo = makeRoundedBox(0.018 * S, 0.14 * S, 0.036 * S, 0.004 * S, 1, 2.8);
    const sqStock = markNamedPart(makeMesh('rack_side_trysquare_stock', sqStockGeo, matTrim));
    sqStock.position.set(rightSideX + 0.010 * S, L.combY - 0.03 * S, 0.02 * S);
    animGroup.add(sqStock);
    sqStockGeo.dispose();

    const sqBladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.005 * S, 0.028 * S, 0.21 * S, 0.001 * S, 1, 2.8));
    const sqBlade = makeMesh('rack_side_trysquare_blade', sqBladeGeo, matSteel);
    sqBlade.position.set(rightSideX + 0.010 * S, L.combY + 0.022 * S, -0.072 * S);
    animGroup.add(sqBlade);
    sqBladeGeo.dispose();
  }
  rivetGeo.dispose();

  // 6. Standard Sockets & Analytical Collider
  addSocket('interior_socket', drawerOffset, [0, 0.02 * S, -L.drawerD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'tool', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.deckY + L.frameH, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  const slotAnchors = [
    -L.innerSpanW * 0.5 + 0.5 * bayW,
    0,
    L.innerSpanW * 0.5 - 0.5 * bayW
  ];
  for (let si = 0; si < 3; si++) {
    addSocket(`slot_${si + 1}`, animGroup, [slotAnchors[si], L.combY + 0.04 * S, 0], [0, 0, 0], {
      accepts: ['tool', 'weapon_melee']
    });
  }

  addAutoCollider(animGroup, {
    name: 'col_saw_rack_body',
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