// Asset: pegboard_tool_organizer | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: wall-back (+Z front)
// Features: Recessed wood-framed perforated pegboard, sliding under-shelf parts drawer, sculpted hanging tools, cantilevered LED work light

export const meta = {
  id: 'pegboard_tool_organizer',
  name: 'Pegboard Tool Organizer',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'sliding_drawer', 'tool_storage', 'night_work_light', 'customizable_colorway'],
  sceneTags: ['workshop', 'garage', 'pegboard', 'tools', 'crafting', 'organizer', 'wall_mount'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    tool_slot_1: 'Upper-left pegboard mounting anchor for hanging workshop tools',
    tool_slot_2: 'Center pegboard mounting anchor for hanging workshop tools',
    tool_slot_3: 'Upper-right pegboard mounting anchor for hanging workshop tools',
    interior_socket: 'Inside sliding parts drawer for small fasteners or pickups',
    top_stack: 'Top frame ledge for small workshop props or cans'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'workshop_red',
      options: ['workshop_red', 'garage_slate', 'artisan_birch']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.20,
      min: 0.85,
      max: 1.60,
      step: 0.05
    },
    hasToolKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWorkLight: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    drawerOpen: {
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
      label: 'Craftsman Red Shop Board',
      values: { colorway: 'workshop_red', accentColor: '', boardWidth: 1.20, hasToolKit: true, hasWorkLight: true, drawerOpen: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Birch Bare Board',
      values: { colorway: 'artisan_birch', accentColor: '', boardWidth: 0.85, hasToolKit: false, hasWorkLight: false, drawerOpen: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Master Wide Workbench Wall',
      values: { colorway: 'workshop_red', accentColor: '', boardWidth: 1.60, hasToolKit: true, hasWorkLight: true, drawerOpen: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Late-Night Garage Bench',
      values: { colorway: 'garage_slate', accentColor: '#00E5FF', boardWidth: 1.25, hasToolKit: true, hasWorkLight: true, drawerOpen: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Low-Profile Slate Tool Wall',
      values: { colorway: 'garage_slate', accentColor: '#FF9E2C', boardWidth: 1.10, hasToolKit: true, hasWorkLight: false, drawerOpen: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'heavy_workshop_workbench',
    'red_steel_toolbox',
    'bench_vise_clamp',
    'industrial_shop_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['workshop_red', 'garage_slate', 'artisan_birch'], 'workshop_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.85, 1.60, 1.20);
  const hasToolKit = options.hasToolKit !== undefined ? Boolean(options.hasToolKit) : true;
  const hasWorkLight = options.hasWorkLight !== undefined ? Boolean(options.hasWorkLight) : true;
  const drawerOpen = clamp(options.drawerOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasToolKit, hasWorkLight, drawerOpen, nightMode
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
    workshop_red:  { board: '#B83945', frame: '#9C6B3F', iron: '#3A414A', steel: '#B8C4D0', brass: '#D4A24C', bin: '#2F6FD6', accent: '#F2B83B', led: '#FF9E2C' },
    garage_slate:  { board: '#525964', frame: '#6E4726', iron: '#2F3540', steel: '#C2CDD9', brass: '#D4A24C', bin: '#C93B4B', accent: '#F2B83B', led: '#00E5FF' },
    artisan_birch: { board: '#D6C09F', frame: '#8B5A32', iron: '#3E4652', steel: '#B8C4D0', brass: '#D4A24C', bin: '#3B8C5A', accent: '#C93B4B', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.workshop_red;
  const ledHex = resolveHex(accentColor, pal.led);

  const boardW = boardWidth;
  const boardH = 0.78;
  const frameThick = 0.044;
  const frameD = 0.056;
  const cleatD = 0.018;
  const frameCenterY = 0.16 + boardH * 0.5;
  const frameCenterZ = cleatD + frameD * 0.5;
  const frameFrontZ = cleatD + frameD;
  const panelW = boardW - frameThick * 2 + 0.008;
  const panelH = boardH - frameThick * 2 + 0.008;
  const panelD = 0.014;
  const panelFrontZ = frameFrontZ - 0.012;
  const shelfW = boardW - 0.024;
  const shelfH = 0.028;
  const shelfD = 0.21;
  const shelfY = 0.16 + frameThick * 0.5;
  const drawerW = Math.min(boardW * 0.40, 0.44);
  const drawerH = 0.088;
  const drawerD = 0.168;
  const drawerTravel = 0.132;
  const drawerX = -boardW * 0.16;
  const drawerY = shelfY - shelfH * 0.5 - drawerH * 0.5 - 0.014;
  const drawerZ = frameFrontZ + drawerD * 0.5 + 0.014;
  const lightBarW = boardW * 0.66;
  const lightBarY = 0.16 + boardH + 0.068;
  const lightBarZ = frameFrontZ + 0.175;

  const L = strictLayout({
    boardW, boardH, frameThick, frameD, cleatD,
    frameCenterY, frameCenterZ, frameFrontZ,
    panelW, panelH, panelD, panelFrontZ,
    shelfW, shelfH, shelfD, shelfY,
    drawerW, drawerH, drawerD, drawerTravel, drawerX, drawerY, drawerZ,
    lightBarW, lightBarY, lightBarZ,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matBoard = makeMat('mat_pegboard_panel', 'primary_surface', {
    color: pal.board, roughness: 0.46, metalness: 0.22, microKind: 'panel_lines'
  });
  const matFrame = makeMat('mat_pegboard_frame', 'wood_natural', {
    color: pal.frame, roughness: 0.76, metalness: 0.02
  });
  const matIron = makeMat('mat_pegboard_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matSteel = makeMat('mat_pegboard_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_pegboard_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBin = makeMat('mat_pegboard_bin', 'secondary_trim', {
    color: pal.bin, roughness: 0.44, metalness: 0.06
  });
  const matRubber = makeMat('mat_pegboard_rubber', 'secondary_trim', {
    color: '#2B3038', roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matAccent = makeMat('mat_pegboard_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.42, metalness: 0.06
  });
  const matLed = makeMat('mat_pegboard_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.16,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.workshop_red;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_pegboard_panel) matByName.mat_pegboard_panel.color.set(p.board);
    if (matByName.mat_pegboard_frame) matByName.mat_pegboard_frame.color.set(p.frame);
    if (matByName.mat_pegboard_iron) matByName.mat_pegboard_iron.color.set(p.iron);
    if (matByName.mat_pegboard_steel) matByName.mat_pegboard_steel.color.set(p.steel);
    if (matByName.mat_pegboard_brass) matByName.mat_pegboard_brass.color.set(p.brass);
    if (matByName.mat_pegboard_bin) matByName.mat_pegboard_bin.color.set(p.bin);
    if (matByName.mat_pegboard_accent) matByName.mat_pegboard_accent.color.set(p.accent);
    if (matByName.mat_pegboard_led) {
      matByName.mat_pegboard_led.color.set(lHex);
      setDayEmissive(matByName.mat_pegboard_led, lHex, 0.16);
      setNightEmissive(matByName.mat_pegboard_led, lHex, 1.55);
    }
  });

  // 1. Primary Frame & Perforated Pegboard Plate
  const frameGeo = makeRecessedPanel(L.boardW, L.boardH, L.frameD, L.frameThick, 0.022, 0.009, { upAxis: '+z' });
  const frameMesh = markNamedPart(makeMesh('pegboard_frame', frameGeo, matFrame));
  frameMesh.position.set(0, L.frameCenterY, L.frameCenterZ);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  const plateGeo = makeRoundedBox(L.panelW, L.panelH, L.panelD, 0.004, 1, L.smoothness);
  const plateMesh = markNamedPart(makeMesh('pegboard_plate', plateGeo, matBoard));
  plateMesh.position.set(0, L.frameCenterY, L.panelFrontZ - L.panelD * 0.5);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const matGridDecal = makeCanvasDecal('mat_pegboard_grid_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cols = 22;
    const rows = 12;
    const padX = 24;
    const padY = 22;
    const stepX = (w - padX * 2) / (cols - 1);
    const stepY = (h - padY * 2) / (rows - 1);

    // Subtle painted tool outline zones
    ctx2d.strokeStyle = 'rgba(255, 248, 232, 0.24)';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(18, 16, w - 36, h - 32);

    // Crisp dark circular peg holes with subtle lower rim highlight
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const px = padX + c * stepX;
        const py = padY + r * stepY;
        ctx2d.fillStyle = 'rgba(255, 255, 255, 0.16)';
        ctx2d.beginPath();
        ctx2d.arc(px, py + 1.2, 4.2, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#1E2228';
        ctx2d.beginPath();
        ctx2d.arc(px, py, 3.8, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }

    // Workshop bay stencil badge in top-left corner
    ctx2d.fillStyle = 'rgba(30, 34, 40, 0.72)';
    ctx2d.fillRect(24, 20, 118, 28);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SHOP BAY 04', 32, 34, 102);
  }, { width: 512, height: 256, roughness: 0.52, metalness: 0.12 });

  mountSurfaceDecal('pegboard_grid_decal', plateMesh, matGridDecal, [L.panelW * 0.94, L.panelH * 0.92], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Rear French-Cleat Wall Rails & Corner Gussets (Back-3/4 & Top-Down Polish)
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW - 0.10, 0.056, L.cleatD + 0.008, 0.006, 1, 2.8));
  for (const [cIdx, cy] of [[1, L.frameCenterY + L.boardH * 0.34], [2, L.frameCenterY - L.boardH * 0.34]]) {
    const cleat = makeMesh(`rear_wall_cleat_${cIdx}`, cleatGeo, matIron);
    cleat.position.set(0, cy, (L.cleatD + 0.008) * 0.5);
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  const battenGeo = makeRoundedBox(0.038, L.boardH * 0.58, L.cleatD + 0.006, 0.005, 1, 2.6);
  for (const sx of [-1, 1]) {
    const batten = makeMesh(`rear_spacer_${sx > 0 ? 'l' : 'r'}`, battenGeo, matFrame);
    batten.position.set(sx * (L.boardW * 0.36), L.frameCenterY, (L.cleatD + 0.006) * 0.5);
    animGroup.add(batten);
  }
  battenGeo.dispose();

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078, 0.078, L.frameD + 0.012, 0.010, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0095, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bx = sx * (L.boardW * 0.5 - 0.028);
      const by = L.frameCenterY + sy * (L.boardH * 0.5 - 0.028);
      const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const brk = makeMesh(`corner_bracket_${tag}`, cornerBracketGeo, matIron);
      brk.position.set(bx, by, L.frameCenterZ);
      animGroup.add(brk);

      const rvF = makeMesh(`corner_rivet_f_${tag}`, rivetGeo, matBrass);
      rvF.position.set(bx, by, L.frameFrontZ + 0.008);
      animGroup.add(rvF);

      const rvB = makeMesh(`corner_rivet_b_${tag}`, rivetGeo, matBrass);
      rvB.position.set(bx, by, L.cleatD - 0.004);
      animGroup.add(rvB);
    }
  }
  cornerBracketGeo.dispose();
  rivetGeo.dispose();

  // 2. Lower Tool Shelf, Retention Lip & Diagonal Support Gussets
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW, L.shelfH, L.shelfD, 0.008, 2, L.smoothness));
  const shelfMesh = markNamedPart(makeMesh('lower_tool_shelf', shelfGeo, matFrame));
  shelfMesh.position.set(0, L.shelfY, L.frameFrontZ + L.shelfD * 0.5 - 0.012);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  const shelfLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW - 0.016, 0.022, 0.016, 0.004, 1, 2.8));
  const shelfLip = makeMesh('shelf_front_lip', shelfLipGeo, matIron);
  shelfLip.position.set(0, L.shelfY + L.shelfH * 0.5 + 0.006, L.frameFrontZ + L.shelfD - 0.020);
  animGroup.add(shelfLip);
  shelfLipGeo.dispose();

  for (const sx of [-1, 1]) {
    const gx = sx * (L.boardW * 0.42);
    makeStrutBetween(
      `shelf_gusset_${sx > 0 ? 'l' : 'r'}`,
      [gx, L.shelfY - 0.004, L.frameFrontZ + L.shelfD * 0.72],
      [gx, L.shelfY - 0.115, L.frameFrontZ - 0.008],
      0.012,
      matIron,
      { embed: 0.012, radialSeg: 8, parent: animGroup }
    );
  }

  // 3. Recessed Under-Shelf Parts Drawer Housing + Prismatic Sliding Drawer
  const housingGeo = makeRecessedPanel(L.drawerW + 0.032, L.drawerH + 0.026, L.drawerD + 0.020, 0.015, L.drawerD + 0.006, 0.007, { upAxis: '+z' });
  const housingMesh = markNamedPart(makeMesh('drawer_housing', housingGeo, matIron));
  housingMesh.position.set(L.drawerX, L.drawerY, L.drawerZ - 0.006);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_parts_pivot', animGroup, [L.drawerX, L.drawerY, L.drawerZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerTravel] },
    defaultOpenRatio: drawerOpen
  }));
  const drawerSlideOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', {
    pos: [0, 0, drawerOpen * L.drawerTravel]
  });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW - 0.006, L.drawerH - 0.006, L.drawerD - 0.008, 0.012, L.drawerH * 0.72, 0.005, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('drawer_parts_box', drawerBoxGeo, matBin));
  drawerBox.position.set(0, 0, 0);
  drawerSlideOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016, L.drawerH + 0.008, 0.018, 0.006, 1, 2.8));
  const drawerFace = makeMesh('drawer_front_face', drawerFaceGeo, matFrame);
  drawerFace.position.set(0, 0, L.drawerD * 0.5 + 0.004);
  drawerSlideOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const pullGeo = makeTaperedTube(
    [[-0.048, 0.004, L.drawerD * 0.5 + 0.010], [-0.044, 0.004, L.drawerD * 0.5 + 0.036], [0.044, 0.004, L.drawerD * 0.5 + 0.036], [0.048, 0.004, L.drawerD * 0.5 + 0.010]],
    0.0075, 14, 8, { profile: 'round' }
  );
  const drawerPull = makeMesh('drawer_pull_handle', pullGeo, matBrass);
  drawerSlideOffset.add(drawerPull);
  pullGeo.dispose();

  const matDrawerLabel = makeCanvasDecal('mat_drawer_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#2B3038';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BOLTS & BITS', w * 0.5, h * 0.5, w - 24);
  }, { width: 256, height: 64, roughness: 0.58, metalness: 0.02 });
  mountSurfaceDecal('drawer_label_decal', drawerFace, matDrawerLabel, [0.13, 0.030], {
    face: '+z',
    offsetUV: [0, -0.022],
    surfaceOffset: 0.0045,
    parent: drawerSlideOffset
  });

  // Loose brass hex nuts inside the sliding drawer
  const nutGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.010, 6);
  for (const [nIdx, nx, nz] of [[1, -0.06, -0.02], [2, 0.02, 0.01], [3, 0.07, -0.03]]) {
    const nut = makeMesh(`drawer_hex_nut_${nIdx}`, nutGeo, matBrass);
    nut.position.set(nx, -L.drawerH * 0.24, nz);
    nut.rotation.y = nIdx * 0.6;
    drawerSlideOffset.add(nut);
  }
  nutGeo.dispose();

  // 4. Two Open-Top Hanging Parts Bins (Lower-Right Pegboard)
  const binW = 0.145;
  const binH = 0.092;
  const binD = 0.105;
  const binGeo = makeRecessedPanel(binW, binH, binD, 0.012, binH * 0.72, 0.006, { upAxis: '+y' });
  const binLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(binW - 0.020, 0.018, 0.016, 0.004, 1, 2.8));
  const binBaseX = L.boardW * 0.22;
  const binY = L.shelfY + 0.125;
  for (const [bIdx, bxOff] of [[1, -0.088], [2, 0.088]]) {
    const bx = binBaseX + bxOff;
    if (Math.abs(bx) + binW * 0.5 > L.panelW * 0.48) continue;
    const bin = makeMesh(`hanging_parts_bin_${bIdx}`, binGeo, bIdx === 1 ? matBin : matAccent);
    bin.position.set(bx, binY, L.panelFrontZ + binD * 0.5 + 0.008);
    animGroup.add(bin);

    const lip = makeMesh(`hanging_bin_lip_${bIdx}`, binLipGeo, matSteel);
    lip.position.set(bx, binY + binH * 0.18, L.panelFrontZ + binD + 0.012);
    animGroup.add(lip);

    makeStrutBetween(
      `bin_hook_${bIdx}`,
      [bx, binY + binH * 0.28, L.panelFrontZ - 0.012],
      [bx, binY + binH * 0.28, L.panelFrontZ + 0.022],
      0.007,
      matSteel,
      { embed: 0.006, radialSeg: 6, parent: animGroup }
    );
  }
  binGeo.dispose();
  binLipGeo.dispose();

  // 5. Conditional Sculpted Hanging Tool Suite & Shelf Props
  if (hasToolKit) {
    const toolZ = L.panelFrontZ + 0.036;

    // A. Claw Hammer (Upper-Left)
    const hammerX = -L.boardW * 0.33;
    const hammerY = L.frameCenterY + 0.08;
    const hHandleGeo = makeLatheProfile([
      [0, -0.155], [0.014, -0.155], [0.018, -0.115], [0.014, -0.035],
      [0.012, 0.085], [0.015, 0.125], [0, 0.125]
    ], 12);
    const hHandle = markNamedPart(makeMesh('tool_hammer_handle', hHandleGeo, matFrame));
    hHandle.position.set(hammerX, hammerY, toolZ);
    animGroup.add(hHandle);
    hHandleGeo.dispose();

    const hGripGeo = makeLatheProfile([
      [0, -0.158], [0.016, -0.158], [0.020, -0.115], [0.016, -0.048], [0, -0.048]
    ], 12);
    const hGrip = makeMesh('tool_hammer_grip', hGripGeo, matRubber);
    hGrip.position.set(hammerX, hammerY, toolZ);
    animGroup.add(hGrip);
    hGripGeo.dispose();

    const hHeadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.068, 0.016], [-0.044, 0.022], [0.046, 0.022], [0.068, 0.014],
      [0.068, -0.014], [0.042, -0.020], [-0.036, -0.018], [-0.072, -0.036], [-0.082, -0.026]
    ], 0.030, 0.005, { axis: 'z', cornerRadius: 0.006, bevelSegments: 1 }));
    const hHead = makeMesh('tool_hammer_head', hHeadGeo, matSteel);
    hHead.position.set(hammerX, hammerY + 0.118, toolZ);
    animGroup.add(hHead);
    hHeadGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `hammer_peg_${sx > 0 ? 'l' : 'r'}`,
        [hammerX + sx * 0.024, hammerY + 0.092, L.panelFrontZ - 0.012],
        [hammerX + sx * 0.024, hammerY + 0.092, toolZ + 0.020],
        0.005,
        matSteel,
        { embed: 0.005, radialSeg: 6, parent: animGroup }
      );
    }

    // B. Open-End Combination Wrench (Mid-Left)
    const wrenchX = -L.boardW * 0.14;
    const wrenchY = L.frameCenterY + 0.10;
    const wShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.21, 0.010, 0.003, 1, 2.8));
    const wShaft = markNamedPart(makeMesh('tool_wrench_shaft', wShaftGeo, matSteel));
    wShaft.position.set(wrenchX, wrenchY, toolZ);
    animGroup.add(wShaft);
    wShaftGeo.dispose();

    const wJawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.028, 0.026], [-0.012, 0.026], [-0.010, 0.004], [0.010, 0.004],
      [0.012, 0.026], [0.028, 0.026], [0.030, -0.014], [0.012, -0.028],
      [-0.012, -0.028], [-0.030, -0.014]
    ], 0.012, 0.003, { axis: 'z', cornerRadius: 0.004, bevelSegments: 1 }));
    const wJaw = makeMesh('tool_wrench_jaw', wJawGeo, matSteel);
    wJaw.position.set(wrenchX, wrenchY + 0.112, toolZ);
    animGroup.add(wJaw);
    wJawGeo.dispose();

    const wRing = makeMesh('tool_wrench_ring', new THREE.TorusGeometry(0.020, 0.006, 8, 14), matSteel);
    wRing.position.set(wrenchX, wrenchY - 0.114, toolZ);
    animGroup.add(wRing);

    makeStrutBetween(
      'wrench_peg_hook',
      [wrenchX, wrenchY + 0.108, L.panelFrontZ - 0.012],
      [wrenchX, wrenchY + 0.108, toolZ + 0.018],
      0.005,
      matSteel,
      { embed: 0.005, radialSeg: 6, parent: animGroup }
    );

    // C. Screwdriver Rack & 3 Color-Coded Screwdrivers (Center)
    const rackX = L.boardW * 0.04;
    const rackY = L.frameCenterY + 0.17;
    const rackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.022, 0.044, 0.004, 1, 2.8));
    const rackMesh = markNamedPart(makeMesh('screwdriver_rack', rackGeo, matIron));
    rackMesh.position.set(rackX, rackY, L.panelFrontZ + 0.022);
    animGroup.add(rackMesh);
    rackGeo.dispose();

    const sdHandleGeo = makeLatheProfile([
      [0, 0], [0.014, 0.006], [0.016, 0.035], [0.012, 0.058], [0.015, 0.088], [0.010, 0.102], [0, 0.102]
    ], 10);
    const sdMats = [matAccent, matBin, matAccent];
    for (const [sIdx, sOff] of [[1, -0.058], [2, 0], [3, 0.058]]) {
      const sx = rackX + sOff;
      const sdHandle = makeMesh(`tool_screwdriver_handle_${sIdx}`, sdHandleGeo, sdMats[sIdx - 1]);
      sdHandle.position.set(sx, rackY + 0.008, toolZ);
      animGroup.add(sdHandle);

      makeStrutBetween(
        `tool_screwdriver_shaft_${sIdx}`,
        [sx, rackY + 0.012, toolZ],
        [sx, rackY - (0.145 + (sIdx % 2) * 0.025), toolZ],
        0.0045,
        matSteel,
        { embed: 0.004, radialSeg: 6, parent: animGroup }
      );
    }
    sdHandleGeo.dispose();

    // D. Workshop Handsaw (Upper-Right)
    const sawX = L.boardW * 0.30;
    const sawY = L.frameCenterY + 0.14;
    const sawBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.14, 0.032], [0.15, 0.016], [0.15, -0.022], [-0.14, -0.046]
    ], 0.005, 0.0015, { axis: 'z', cornerRadius: 0.003, bevelSegments: 1 }));
    const sawBlade = markNamedPart(makeMesh('tool_handsaw_blade', sawBladeGeo, matSteel));
    sawBlade.position.set(sawX, sawY, toolZ);
    animGroup.add(sawBlade);
    sawBladeGeo.dispose();

    const sawHandleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.048, 0.052], [0.022, 0.044], [0.032, -0.056], [-0.048, -0.062]],
      0.022, 0.006,
      {
        axis: 'z',
        cornerRadius: 0.010,
        bevelSegments: 1,
        holes: [[[-0.022, 0.024], [0.004, 0.020], [0.008, -0.030], [-0.022, -0.034]]]
      }
    ));
    const sawHandle = makeMesh('tool_handsaw_handle', sawHandleGeo, matFrame);
    sawHandle.position.set(sawX - 0.145, sawY - 0.006, toolZ);
    animGroup.add(sawHandle);
    sawHandleGeo.dispose();

    makeStrutBetween(
      'handsaw_peg_hook',
      [sawX + 0.125, sawY + 0.004, L.panelFrontZ - 0.012],
      [sawX + 0.125, sawY + 0.004, toolZ + 0.016],
      0.005,
      matSteel,
      { embed: 0.005, radialSeg: 6, parent: animGroup }
    );

    // E. Tape Measure & Oil Can Resting Flush on Lower Shelf
    const shelfTopY = L.shelfY + L.shelfH * 0.5;
    const tapeX = -L.boardW * 0.30;
    const tapeZ = L.frameFrontZ + L.shelfD * 0.48;
    const tapeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082, 0.078, 0.042, 0.016, 2, 2.3));
    const tapeBody = markNamedPart(makeMesh('prop_tape_measure', tapeGeo, matAccent));
    tapeBody.position.set(tapeX, shelfTopY + 0.038, tapeZ);
    tapeBody.rotation.y = 0.24;
    animGroup.add(tapeBody);
    tapeGeo.dispose();

    const tapeCenter = makeMesh('prop_tape_dial', new THREE.CylinderGeometry(0.020, 0.020, 0.048, 12), matRubber);
    tapeCenter.rotation.x = Math.PI / 2;
    tapeCenter.position.set(tapeX, shelfTopY + 0.038, tapeZ);
    tapeCenter.rotation.z = -0.24;
    animGroup.add(tapeCenter);

    const canX = L.boardW * 0.32;
    const canZ = L.frameFrontZ + L.shelfD * 0.46;
    const canGeo = makeLatheProfile([
      [0, 0], [0.034, 0], [0.036, 0.010], [0.036, 0.118],
      [0.030, 0.136], [0.014, 0.144], [0.014, 0.168], [0, 0.168]
    ], 14);
    const oilCan = markNamedPart(makeMesh('prop_spray_can', canGeo, matBin));
    oilCan.position.set(canX, shelfTopY - 0.002, canZ);
    animGroup.add(oilCan);
    canGeo.dispose();

    const canCapGeo = makeLatheProfile([
      [0, 0], [0.016, 0], [0.016, 0.022], [0, 0.022]
    ], 10);
    const canCap = makeMesh('prop_spray_nozzle', canCapGeo, matAccent);
    canCap.position.set(canX, shelfTopY + 0.146, canZ);
    animGroup.add(canCap);
    canCapGeo.dispose();
  }

  // 6. Conditional Cantilevered LED Shop Work Light
  if (hasWorkLight) {
    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lightBarW, 0.042, 0.076, 0.010, 2, 2.4, 0.86));
    const hoodMesh = markNamedPart(makeMesh('work_light_hood', hoodGeo, matIron));
    hoodMesh.position.set(0, L.lightBarY, L.lightBarZ);
    hoodMesh.rotation.x = 0.26;
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const ledStripGeo = makeRoundedBox(L.lightBarW - 0.044, 0.012, 0.044, 0.004, 1, 2.4);
    const ledStrip = markNamedPart(makeMesh('work_light_led_strip', ledStripGeo, matLed, false));
    ledStrip.position.set(0, L.lightBarY - 0.018, L.lightBarZ - 0.005);
    ledStrip.rotation.x = 0.26;
    animGroup.add(ledStrip);
    ledStripGeo.dispose();

    const switchGeo = makeRoundedBox(0.018, 0.016, 0.024, 0.004, 1, 2.6);
    const powerSwitch = makeMesh('work_light_switch', switchGeo, matAccent);
    powerSwitch.position.set(L.lightBarW * 0.5 + 0.006, L.lightBarY, L.lightBarZ);
    animGroup.add(powerSwitch);
    switchGeo.dispose();

    const armXOff = L.lightBarW * 0.34;
    for (const sx of [-1, 1]) {
      const ax = sx * armXOff;
      const armGeo = makeTaperedTube([
        [ax, 0.16 + L.boardH - 0.014, L.frameCenterZ],
        [ax, L.lightBarY + 0.022, L.frameFrontZ + 0.035],
        [ax, L.lightBarY + 0.014, L.lightBarZ - 0.012]
      ], 0.0095, 14, 8, { profile: 'round' });
      const arm = makeMesh(`work_light_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matSteel);
      animGroup.add(arm);
      armGeo.dispose();
    }
  }

  // 7. Standard Hardware Sockets & Analytical Colliders
  addSocket('tool_slot_1', animGroup, [-L.boardW * 0.30, L.frameCenterY + 0.08, L.panelFrontZ + 0.02], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });
  addSocket('tool_slot_2', animGroup, [0, L.frameCenterY + 0.08, L.panelFrontZ + 0.02], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });
  addSocket('tool_slot_3', animGroup, [L.boardW * 0.30, L.frameCenterY + 0.08, L.panelFrontZ + 0.02], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerSlideOffset, [0, -0.008, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, 0.16 + L.boardH, L.frameCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_pegboard_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(drawerSlideOffset, {
    name: 'col_parts_drawer',
    type: 'box',
    parentNode: drawerPivot,
    layer: 'prop'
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