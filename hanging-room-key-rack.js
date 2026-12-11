// Asset: hanging_room_key_rack | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Wall-mounted boutique hotel hanging room key rack with numbered plaques, curved brass hooks, sculpted room keys & fobs, sliding reception drawer, and optional brass picture lamp.

export const meta = {
  id: 'hanging_room_key_rack',
  name: 'Hanging Room Key Rack',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'openable_drawer', 'key_storage', 'customizable_colorway'],
  sceneTags: ['hotel', 'reception', 'key_rack', 'wall_prop', 'signage', 'interior', 'brass'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the sliding bottom reception drawer for master keys, notes, or small pickups',
    top_stack: 'Top shelf ledge above the drawer for small reception props or guest cards',
    slot_1: 'Empty Room 103 brass hook ready to hang a room key pickup',
    slot_2: 'Empty Room 201 brass hook ready to hang a room key pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'grand_walnut',
      options: ['grand_walnut', 'coastal_oak', 'midnight_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.58,
      max: 0.90,
      step: 0.04
    },
    keyRows: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 2,
      max: 3,
      step: 1
    },
    hasTopLamp: {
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
      label: 'Grand Hotel Key Rack',
      values: { colorway: 'grand_walnut', accentColor: '', rackWidth: 0.72, keyRows: 2, hasTopLamp: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Inn Key Board',
      values: { colorway: 'coastal_oak', accentColor: '', rackWidth: 0.58, keyRows: 2, hasTopLamp: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Three-Tier Concierge Rack',
      values: { colorway: 'grand_walnut', accentColor: '', rackWidth: 0.90, keyRows: 3, hasTopLamp: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'After-Hours Reception Rack',
      values: { colorway: 'midnight_brass', accentColor: '#FF9E2C', rackWidth: 0.76, keyRows: 3, hasTopLamp: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Open-Drawer Board',
      values: { colorway: 'coastal_oak', accentColor: '#00E5FF', rackWidth: 0.86, keyRows: 2, hasTopLamp: false, openAmount: 1.0, nightMode: false }
    }
  },
  relatedAssets: [
    'brass_reception_bell',
    'hotel_guest_register_book',
    'wall_mounted_mail_cubby',
    'vintage_brass_room_key'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['grand_walnut', 'coastal_oak', 'midnight_brass'], 'grand_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.58, 0.90, 0.72);
  const keyRows = clampInt(options.keyRows, 2, 3, 2);
  const hasTopLamp = options.hasTopLamp !== undefined ? Boolean(options.hasTopLamp) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, rackWidth, keyRows, hasTopLamp, openAmount, nightMode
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
    grand_walnut: {
      wood: '#7B4B2A',
      woodDark: '#4E2E19',
      brass: '#D4A24C',
      iron: '#3A414A',
      fob: '#8E2A36',
      fobVip: '#2F6FD6',
      paper: '#FFF6E5',
      lamp: '#FF9E2C',
      plaqueBg: '#2C1D14'
    },
    coastal_oak: {
      wood: '#B08253',
      woodDark: '#7C5634',
      brass: '#C9A255',
      iron: '#45505C',
      fob: '#3B7A6C',
      fobVip: '#C93B4B',
      paper: '#FAF3E3',
      lamp: '#FFD27A',
      plaqueBg: '#253238'
    },
    midnight_brass: {
      wood: '#333C4A',
      woodDark: '#212731',
      brass: '#E0B152',
      iron: '#292E36',
      fob: '#9E3446',
      fobVip: '#3B8C5A',
      paper: '#F2EDE2',
      lamp: '#FF9E2C',
      plaqueBg: '#181D26'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.grand_walnut;
  const lampHex = resolveHex(accentColor, pal.lamp);

  const keyCols = rackWidth >= 0.80 ? 5 : 4;
  const frameBorder = 0.042;
  const boardD = 0.048;
  const recessDepth = 0.018;
  const zInner = boardD - recessDepth;
  const headerH = 0.105;
  const rowPitch = 0.175;
  const apronH = 0.116;
  const apronD = 0.142;
  const boardH = headerH + keyRows * rowPitch + apronH + 0.055;
  const innerW = rackWidth - frameBorder * 2;
  const apronW = rackWidth + 0.024;
  const apronY = -boardH * 0.5 + apronH * 0.5 - 0.004;
  const drawerW = apronW - 0.046;
  const drawerH = apronH - 0.040;
  const drawerD = apronD - 0.026;
  const drawerMaxSlide = drawerD * 0.72;
  const drawerRestZ = apronD - drawerD * 0.5 - 0.008;
  const headerY = boardH * 0.5 - frameBorder - headerH * 0.52;
  const firstRowY = headerY - headerH * 0.5 - rowPitch * 0.44;
  const headerPlaqueW = Math.min(innerW * 0.76, 0.36);

  const L = strictLayout({
    rackW: rackWidth,
    boardH,
    boardD,
    frameBorder,
    recessDepth,
    zInner,
    innerW,
    headerH,
    headerY,
    headerPlaqueW,
    rowPitch,
    firstRowY,
    keyRows,
    keyCols,
    apronW,
    apronH,
    apronD,
    apronY,
    drawerW,
    drawerH,
    drawerD,
    drawerMaxSlide,
    drawerRestZ
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_rack_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matFob = makeMat('mat_rack_fob', 'cloth_accent', {
    color: pal.fob,
    roughness: 0.66,
    metalness: 0.04,
    microTexture: true,
    microKind: 'leather'
  });
  const matFobVip = makeMat('mat_rack_fob_vip', 'cloth_accent', {
    color: pal.fobVip,
    roughness: 0.64,
    metalness: 0.05,
    microTexture: true,
    microKind: 'leather'
  });
  const matPaper = makeMat('mat_rack_paper', 'primary_surface', {
    color: pal.paper,
    roughness: 0.86,
    metalness: 0.0
  });
  const matLampCore = makeMat('mat_rack_lamp_core', 'emissive_core', {
    color: lampHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: lampHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: lampHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: lampHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matIndicator = makeMat('mat_rack_indicator', 'emissive_core', {
    color: lampHex,
    roughness: 0.12,
    metalness: 0.12,
    emissive: lampHex,
    emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: lampHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: lampHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.grand_walnut;
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_rack_fob) matByName.mat_rack_fob.color.set(p.fob);
    if (matByName.mat_rack_fob_vip) matByName.mat_rack_fob_vip.color.set(p.fobVip);
    if (matByName.mat_rack_paper) matByName.mat_rack_paper.color.set(p.paper);
    if (matByName.mat_rack_lamp_core) {
      matByName.mat_rack_lamp_core.color.set(lHex);
      setDayEmissive(matByName.mat_rack_lamp_core, lHex, 0.22);
      setNightEmissive(matByName.mat_rack_lamp_core, lHex, 1.45);
    }
    if (matByName.mat_rack_indicator) {
      matByName.mat_rack_indicator.color.set(lHex);
      setDayEmissive(matByName.mat_rack_indicator, lHex, 0.20);
      setNightEmissive(matByName.mat_rack_indicator, lHex, 1.35);
    }
  });

  // 1. Primary Frame & Moldings
  const frameGeo = makeRecessedPanel(L.rackW, L.boardH, L.boardD, L.frameBorder, L.recessDepth, 0.008, { upAxis: '+z' });
  const frameMesh = markNamedPart(makeMesh('rack_frame', frameGeo, matWood));
  frameMesh.position.set(0, 0, L.boardD * 0.5);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  const innerBackGeo = makeRoundedBox(L.innerW - 0.006, L.boardH - L.frameBorder * 2 - 0.006, 0.008, 0.002, 1, 2.4);
  const innerBackMesh = makeMesh('rack_inner_lining', innerBackGeo, matWoodDark);
  innerBackMesh.position.set(0, 0, L.zInner - 0.002);
  animGroup.add(innerBackMesh);
  innerBackGeo.dispose();

  const crownBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.036, 0.026, L.boardD + 0.026, 0.006, 2, smoothVal));
  const crownBase = markNamedPart(makeMesh('rack_crown_base', crownBaseGeo, matWoodDark));
  crownBase.position.set(0, L.boardH * 0.5 + 0.007, (L.boardD + 0.026) * 0.5 - 0.004);
  animGroup.add(crownBase);
  crownBaseGeo.dispose();

  const crownCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.064, 0.022, L.boardD + 0.050, 0.007, 2, smoothVal));
  const crownCap = markNamedPart(makeMesh('rack_crown_cap', crownCapGeo, matWood));
  crownCap.position.set(0, L.boardH * 0.5 + 0.027, (L.boardD + 0.050) * 0.5 - 0.004);
  animGroup.add(crownCap);
  crownCapGeo.dispose();

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038, 0.038, 0.014, 0.005, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.0065, 8, 6);
  for (const [ci, sx] of [[-1, -1], [1, 1]].entries()) {
    const sideTag = sx[0] > 0 ? 'l' : 'r';
    const xCorner = sx[0] * (L.rackW * 0.5 - 0.020);
    for (const [ri, sy] of [[-1, -1], [1, 1]].entries()) {
      const vTag = sy[0] > 0 ? 'top' : 'bot';
      const yCorner = sy[0] > 0 ? (L.boardH * 0.5 - 0.020) : (L.apronY + L.apronH * 0.5 + 0.028);
      const bracket = makeMesh(`rack_corner_${sideTag}_${vTag}_${ci}_${ri}`, cornerBracketGeo, matBrass);
      bracket.position.set(xCorner, yCorner, L.boardD + 0.002);
      animGroup.add(bracket);

      const rivet = makeMesh(`rack_corner_rivet_${sideTag}_${vTag}_${ci}_${ri}`, rivetGeo, matBrass);
      rivet.position.set(xCorner, yCorner, L.boardD + 0.010);
      animGroup.add(rivet);
    }
  }
  cornerBracketGeo.dispose();

  // 2. Rear Wall-Mounting Hardware (Back-3/4 Detail)
  const cleatGeo = makeRoundedBox(L.rackW * 0.72, 0.038, 0.014, 0.004, 1, 2.4);
  const rearCleat = markNamedPart(makeMesh('rack_rear_cleat', cleatGeo, matWoodDark));
  rearCleat.position.set(0, L.boardH * 0.28, -0.003);
  animGroup.add(rearCleat);
  cleatGeo.dispose();

  const bumperGeo = makeRoundedBox(L.rackW * 0.68, 0.028, 0.012, 0.004, 1, 2.4);
  const rearBumper = makeMesh('rack_rear_bumper', bumperGeo, matWoodDark);
  rearBumper.position.set(0, -L.boardH * 0.34, -0.002);
  animGroup.add(rearBumper);
  bumperGeo.dispose();

  const hangerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018, 0.024], [0.018, 0.024], [0.014, -0.020], [-0.014, -0.020]],
    0.008, 0.002, { axis: 'z', cornerRadius: 0.004, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hanger = makeMesh(`rack_rear_hanger_${tag}`, hangerGeo, matBrass);
    hanger.position.set(sx * (L.rackW * 0.30), L.boardH * 0.28, -0.011);
    animGroup.add(hanger);

    const screw = makeMesh(`rack_rear_screw_${tag}`, rivetGeo, matIron);
    screw.position.set(sx * (L.rackW * 0.30), L.boardH * 0.28 - 0.010, -0.015);
    animGroup.add(screw);
  }
  hangerGeo.dispose();

  // 3. Lower Apron Housing, Shelf Ledge & Sliding Spare-Key Drawer
  const apronGeo = makeRecessedPanel(L.apronW, L.apronH, L.apronD, 0.018, L.apronD - 0.024, 0.007, { upAxis: '+z' });
  const apronMesh = markNamedPart(makeMesh('rack_drawer_housing', apronGeo, matWoodDark));
  apronMesh.position.set(0, L.apronY, L.apronD * 0.5);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.apronW + 0.024, 0.018, L.apronD + 0.018, 0.005, 2, smoothVal));
  const ledgeMesh = markNamedPart(makeMesh('rack_shelf_ledge', ledgeGeo, matWood));
  ledgeMesh.position.set(0, L.apronY + L.apronH * 0.5 + 0.006, (L.apronD + 0.018) * 0.5 - 0.003);
  animGroup.add(ledgeMesh);
  ledgeGeo.dispose();

  const railPts = [
    [-L.apronW * 0.44, L.apronY + L.apronH * 0.5 + 0.012, L.apronD - 0.006],
    [-L.apronW * 0.44, L.apronY + L.apronH * 0.5 + 0.032, L.apronD - 0.006],
    [L.apronW * 0.44, L.apronY + L.apronH * 0.5 + 0.032, L.apronD - 0.006],
    [L.apronW * 0.44, L.apronY + L.apronH * 0.5 + 0.012, L.apronD - 0.006]
  ];
  const ledgeRailGeo = makeTaperedTube(railPts, 0.0045, 20, 8, { profile: 'round' });
  const ledgeRail = makeMesh('rack_ledge_gallery_rail', ledgeRailGeo, matBrass);
  animGroup.add(ledgeRail);
  ledgeRailGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.apronY, L.drawerRestZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerMaxSlide] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_open_offset', {
    pos: [0, 0, openAmount * L.drawerMaxSlide]
  });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.012, L.drawerH - 0.014, 0.004, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('drawer_box', drawerBoxGeo, matWood));
  drawerBox.position.set(0, 0, 0);
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012, L.drawerH + 0.006, 0.018, 0.005, 2, smoothVal));
  const drawerFace = markNamedPart(makeMesh('drawer_front_panel', drawerFaceGeo, matWood));
  drawerFace.position.set(0, 0, L.drawerD * 0.5 + 0.004);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const pullPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084, 0.030, 0.008, 0.003, 1, 2.4));
  const pullPlate = makeMesh('drawer_pull_plate', pullPlateGeo, matBrass);
  pullPlate.position.set(0, 0, L.drawerD * 0.5 + 0.014);
  drawerOffset.add(pullPlate);
  pullPlateGeo.dispose();

  const pullArcGeo = makeTaperedTube(
    [[-0.026, 0.002, L.drawerD * 0.5 + 0.015], [-0.018, -0.006, L.drawerD * 0.5 + 0.032], [0.018, -0.006, L.drawerD * 0.5 + 0.032], [0.026, 0.002, L.drawerD * 0.5 + 0.015]],
    0.0052, 14, 8, { profile: 'round' }
  );
  const pullArc = makeMesh('drawer_pull_handle', pullArcGeo, matBrass);
  drawerOffset.add(pullArc);
  pullArcGeo.dispose();

  // Guest cards & spare brass key tucked inside the hollow drawer
  const cardGeo = makeRoundedBox(0.095, 0.008, 0.064, 0.002, 1, 2.4);
  const cardStack = makeMesh('drawer_guest_cards', cardGeo, matPaper);
  cardStack.position.set(-L.drawerW * 0.22, -L.drawerH * 0.24, 0.004);
  cardStack.rotation.y = 0.08;
  drawerOffset.add(cardStack);
  cardGeo.dispose();

  const spareKeyShankGeo = new THREE.CylinderGeometry(0.004, 0.004, 0.064, 8);
  const spareKeyShank = makeMesh('drawer_spare_key_shank', spareKeyShankGeo, matBrass);
  spareKeyShank.rotation.z = Math.PI * 0.5;
  spareKeyShank.rotation.y = -0.22;
  spareKeyShank.position.set(L.drawerW * 0.16, -L.drawerH * 0.26, 0.008);
  drawerOffset.add(spareKeyShank);
  spareKeyShankGeo.dispose();

  const spareKeyBowGeo = new THREE.TorusGeometry(0.013, 0.0038, 6, 12);
  const spareKeyBow = makeMesh('drawer_spare_key_bow', spareKeyBowGeo, matBrass);
  spareKeyBow.rotation.x = Math.PI * 0.5;
  spareKeyBow.position.set(L.drawerW * 0.16 - 0.036, -L.drawerH * 0.26, 0.016);
  drawerOffset.add(spareKeyBow);
  spareKeyBowGeo.dispose();

  // 4. Header Brass Signboard ("ROOM KEYS") & Reception Status Jewel
  const hw = L.headerPlaqueW * 0.5;
  const hh = 0.038;
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-hw + 0.012, hh], [hw - 0.012, hh], [hw, hh - 0.012], [hw, -hh + 0.012], [hw - 0.012, -hh], [-hw + 0.012, -hh], [-hw, -hh + 0.012], [-hw, hh - 0.012]],
    0.014, 0.004, { axis: 'z', cornerRadius: 0.003, bevelSegments: 1 }
  ));
  const headerPlaque = markNamedPart(makeMesh('rack_header_plaque', plaqueGeo, matBrass));
  headerPlaque.position.set(0, L.headerY, L.zInner + 0.006);
  animGroup.add(headerPlaque);
  plaqueGeo.dispose();

  const matHeaderDecal = makeCanvasDecal('mat_rack_header_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plaqueBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#F2D07E';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#F8E3A3';
    ctx2d.font = 'bold 48px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROOM KEYS', w * 0.5, h * 0.52, w - 76);
  }, { width: 512, height: 128, roughness: 0.30, metalness: 0.25 });

  mountSurfaceDecal('rack_header_decal', headerPlaque, matHeaderDecal, [L.headerPlaqueW * 0.88, 0.058], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const indicatorBezelGeo = new THREE.CylinderGeometry(0.013, 0.015, 0.012, 12);
  const indicatorBezel = makeMesh('rack_status_bezel', indicatorBezelGeo, matBrass);
  indicatorBezel.rotation.x = Math.PI * 0.5;
  indicatorBezel.position.set(L.headerPlaqueW * 0.5 + 0.036, L.headerY, L.zInner + 0.005);
  animGroup.add(indicatorBezel);
  indicatorBezelGeo.dispose();

  const indicatorGemGeo = new THREE.SphereGeometry(0.0095, 10, 8);
  const indicatorGem = makeMesh('rack_status_jewel', indicatorGemGeo, matIndicator, false);
  indicatorGem.scale.set(1, 1, 0.65);
  indicatorGem.position.set(L.headerPlaqueW * 0.5 + 0.036, L.headerY, L.zInner + 0.011);
  animGroup.add(indicatorGem);
  indicatorGemGeo.dispose();

  // 5. Numbered Room Key Rows, Brass J-Hooks, Hanging Keys & Sculpted Fobs
  const colSpan = L.innerW - 0.088;
  const colStep = L.keyCols > 1 ? colSpan / (L.keyCols - 1) : 0;

  const numPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.028, 0.008, 0.003, 1, 2.4));
  const escutcheonGeo = new THREE.CylinderGeometry(0.011, 0.013, 0.008, 10);
  const hookFinialGeo = new THREE.SphereGeometry(0.0055, 8, 6);
  const keyRingGeo = new THREE.TorusGeometry(0.011, 0.0024, 6, 12);
  const keyBowGeo = new THREE.TorusGeometry(0.011, 0.0032, 6, 12);
  const keyShankGeo = new THREE.CylinderGeometry(0.0032, 0.0032, 0.052, 8);
  const keyBitGeo = makeRoundedBox(0.014, 0.012, 0.004, 0.001, 1, 2.2);
  const fobGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.032], [0.019, 0.006], [0, -0.032], [-0.019, 0.006]],
    0.010, 0.003, { axis: 'z', cornerRadius: 0.005, bevelSegments: 1 }
  ));
  const fobGrommetGeo = new THREE.TorusGeometry(0.0055, 0.0018, 6, 10);
  const rowRailGeo = makeRoundedBox(L.innerW - 0.024, 0.012, 0.014, 0.003, 1, 2.4);

  let emptySlot1Pos = [0, 0, L.zInner + 0.034];
  let emptySlot2Pos = [0, 0, L.zInner + 0.034];

  for (let r = 0; r < L.keyRows; r++) {
    const rowY = L.firstRowY - r * L.rowPitch;

    const rail = makeMesh(`rack_row_rail_${r + 1}`, rowRailGeo, matWood);
    rail.position.set(0, rowY + 0.058, L.zInner + 0.004);
    animGroup.add(rail);

    for (let c = 0; c < L.keyCols; c++) {
      const roomNum = `${r + 1}0${c + 1}`;
      const cx = -colSpan * 0.5 + c * colStep;
      const plateY = rowY + 0.030;
      const hookBaseY = rowY - 0.002;

      const numPlate = makeMesh(`room_plate_${roomNum}`, numPlateGeo, matBrass);
      numPlate.position.set(cx, plateY, L.zInner + 0.003);
      animGroup.add(numPlate);

      const matRoomDecal = makeCanvasDecal(`mat_room_num_${roomNum}`, (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.plaqueBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(4, 4, w - 8, h - 8);
        ctx2d.fillStyle = '#FCE8B2';
        ctx2d.font = 'bold 34px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(roomNum, w * 0.5, h * 0.53, w - 18);
      }, { width: 128, height: 64, roughness: 0.30, metalness: 0.22 });

      mountSurfaceDecal(`room_num_decal_${roomNum}`, numPlate, matRoomDecal, [0.054, 0.022], {
        face: '+z',
        surfaceOffset: 0.0042,
        parent: animGroup
      });

      const escutcheon = makeMesh(`hook_escutcheon_${roomNum}`, escutcheonGeo, matBrass);
      escutcheon.rotation.x = Math.PI * 0.5;
      escutcheon.position.set(cx, hookBaseY, L.zInner + 0.003);
      animGroup.add(escutcheon);

      const hookPts = [
        [cx, hookBaseY, L.zInner - 0.008],
        [cx, hookBaseY, L.zInner + 0.022],
        [cx, hookBaseY - 0.010, L.zInner + 0.036],
        [cx, hookBaseY + 0.008, L.zInner + 0.044]
      ];
      const hookGeo = makeTaperedTube(hookPts, 0.0034, 12, 8, { profile: 'round' });
      const hookMesh = makeMesh(`key_hook_${roomNum}`, hookGeo, matBrass);
      animGroup.add(hookMesh);
      hookGeo.dispose();

      const finial = makeMesh(`hook_finial_${roomNum}`, hookFinialGeo, matBrass);
      finial.position.set(cx, hookBaseY + 0.010, L.zInner + 0.044);
      animGroup.add(finial);

      const isEmptySlot1 = (r === 0 && c === 2);
      const isEmptySlot2 = (r === 1 && c === 0);
      if (isEmptySlot1) {
        emptySlot1Pos = [cx, hookBaseY - 0.008, L.zInner + 0.034];
        continue;
      }
      if (isEmptySlot2) {
        emptySlot2Pos = [cx, hookBaseY - 0.008, L.zInner + 0.034];
        continue;
      }

      // Hanging Key + Diamond Fob Group
      const keyCluster = makeGroup(`hanging_key_${roomNum}`);
      keyCluster.position.set(cx, hookBaseY - 0.010, L.zInner + 0.034);
      keyCluster.rotation.z = (rand() - 0.5) * 0.14;
      animGroup.add(keyCluster);

      const ring = makeMesh(`key_ring_${roomNum}`, keyRingGeo, matBrass);
      ring.position.set(0, -0.008, 0);
      keyCluster.add(ring);

      const isVip = (r === 0 && c === L.keyCols - 1) || (r === 2 && c === 1);
      const fobMesh = makeMesh(`key_fob_${roomNum}`, fobGeo, isVip ? matFobVip : matFob);
      fobMesh.position.set(-0.005, -0.050, 0.004);
      fobMesh.rotation.y = 0.16;
      keyCluster.add(fobMesh);

      const grommet = makeMesh(`key_fob_grommet_${roomNum}`, fobGrommetGeo, matBrass);
      grommet.position.set(-0.005, -0.022, 0.006);
      grommet.rotation.y = 0.16;
      keyCluster.add(grommet);

      const bow = makeMesh(`key_bow_${roomNum}`, keyBowGeo, matBrass);
      bow.position.set(0.012, -0.024, -0.004);
      bow.rotation.y = -0.35;
      keyCluster.add(bow);

      const shank = makeMesh(`key_shank_${roomNum}`, keyShankGeo, matBrass);
      shank.position.set(0.012, -0.058, -0.004);
      keyCluster.add(shank);

      const bit = makeMesh(`key_bit_${roomNum}`, keyBitGeo, matBrass);
      bit.position.set(0.019, -0.076, -0.004);
      keyCluster.add(bit);
    }
  }

  numPlateGeo.dispose();
  escutcheonGeo.dispose();
  hookFinialGeo.dispose();
  keyRingGeo.dispose();
  keyBowGeo.dispose();
  keyShankGeo.dispose();
  keyBitGeo.dispose();
  fobGeo.dispose();
  fobGrommetGeo.dispose();
  rowRailGeo.dispose();
  rivetGeo.dispose();

  // 6. Optional Top Brass Picture Lamp (Warm Night Glow)
  if (hasTopLamp) {
    const lampGroup = markNamedPart(makeGroup('rack_top_lamp'));
    animGroup.add(lampGroup);

    const lampBaseY = L.boardH * 0.5 + 0.036;
    const lampBaseZ = L.boardD * 0.55;
    const shadeW = Math.min(L.rackW * 0.46, 0.34);
    const shadeY = lampBaseY + 0.058;
    const shadeZ = lampBaseZ + 0.125;

    const rosetteGeo = makeLatheProfile([
      [0, -0.008], [0.032, -0.008], [0.032, 0.006], [0.022, 0.016], [0.016, 0.024], [0, 0.024]
    ], 16);
    const rosette = makeMesh('lamp_rosette_base', rosetteGeo, matBrass);
    rosette.position.set(0, lampBaseY, lampBaseZ);
    lampGroup.add(rosette);
    rosetteGeo.dispose();

    const conduitGeo = makeRoundedBox(0.048, 0.056, 0.014, 0.004, 1, 2.4);
    const rearConduit = makeMesh('lamp_rear_conduit', conduitGeo, matIron);
    rearConduit.position.set(0, L.boardH * 0.43, -0.003);
    lampGroup.add(rearConduit);
    conduitGeo.dispose();

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const armPts = [
        [sx * 0.014, lampBaseY + 0.012, lampBaseZ],
        [sx * (shadeW * 0.24), lampBaseY + 0.072, lampBaseZ + 0.025],
        [sx * (shadeW * 0.32), shadeY + 0.018, shadeZ - 0.035],
        [sx * (shadeW * 0.32), shadeY + 0.004, shadeZ - 0.006]
      ];
      const armGeo = makeTaperedTube(armPts, 0.0055, 16, 8, { profile: 'round' });
      const armMesh = makeMesh(`lamp_arm_${tag}`, armGeo, matBrass);
      lampGroup.add(armMesh);
      armGeo.dispose();
    }

    const halfShade = shadeW * 0.5;
    const shadeGeo = makeLatheProfile([
      [0, -halfShade - 0.014],
      [0.012, -halfShade - 0.010],
      [0.026, -halfShade],
      [0.028, -halfShade * 0.6],
      [0.028, halfShade * 0.6],
      [0.026, halfShade],
      [0.012, halfShade + 0.010],
      [0, halfShade + 0.014]
    ], 16);
    const shadeMesh = markNamedPart(makeMesh('lamp_brass_shade', shadeGeo, matBrass));
    shadeMesh.rotation.z = Math.PI * 0.5;
    shadeMesh.position.set(0, shadeY, shadeZ);
    lampGroup.add(shadeMesh);
    shadeGeo.dispose();

    const diffuserGeo = makeRoundedBox(shadeW * 0.86, 0.014, 0.030, 0.005, 1, 2.2);
    const diffuserMesh = makeMesh('lamp_emissive_diffuser', diffuserGeo, matLampCore, false);
    diffuserMesh.position.set(0, shadeY - 0.022, shadeZ);
    lampGroup.add(diffuserMesh);
    diffuserGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', drawerOffset, [0, -L.drawerH * 0.18, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.apronY + L.apronH * 0.5 + 0.018, L.apronD * 0.58], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, emptySlot1Pos, [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, emptySlot2Pos, [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_rack_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(drawerOffset, {
    name: 'col_drawer_tray',
    type: 'box',
    parentNode: drawerOffset,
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