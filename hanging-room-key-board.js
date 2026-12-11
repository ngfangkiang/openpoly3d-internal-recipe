// Asset: hanging_room_key_board | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Boutique hotel wall-mounted room key cabinet with recessed felt bay, numbered brass hooks,
// hanging enamel fobs & keys, hinged glass display door, and optional brass picture lamp.

export const meta = {
  id: 'hanging_room_key_board',
  name: 'Hanging Room Key Board',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'openable_container', 'signage_display', 'customizable_colorway'],
  sceneTags: ['hotel', 'reception', 'key_board', 'cabinet', 'wall_mount', 'signage', 'concierge', 'interior'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of recessed key bay for hanging special master keys or tags',
    slot_1: 'Bottom catch-all sill ledge for resting check-in bells, pens, or spare fobs',
    top_stack: 'Top crown molding ledge for decorative plaques or small reception props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'grand_walnut',
      options: ['grand_walnut', 'emerald_manor', 'coastal_oak']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.68,
      max: 1.16,
      step: 0.04
    },
    rowCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasPictureLamp: {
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
      label: 'Grand Walnut Concierge',
      values: { colorway: 'grand_walnut', accentColor: '', boardWidth: 0.88, rowCount: 3, hasPictureLamp: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Coastal Rack',
      values: { colorway: 'coastal_oak', accentColor: '', boardWidth: 0.68, rowCount: 2, hasPictureLamp: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Emerald Manor Grand Board',
      values: { colorway: 'emerald_manor', accentColor: '', boardWidth: 1.16, rowCount: 4, hasPictureLamp: true, openAmount: 0.4, nightMode: false }
    },
    night_or_state: {
      label: 'Night Lobby Warm Glow',
      values: { colorway: 'grand_walnut', accentColor: '#FF9E2C', boardWidth: 0.92, rowCount: 3, hasPictureLamp: true, openAmount: 0.3, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Wide Manor Board',
      values: { colorway: 'emerald_manor', accentColor: '#00E5FF', boardWidth: 1.04, rowCount: 2, hasPictureLamp: false, openAmount: 0.6, nightMode: false }
    }
  },
  relatedAssets: [
    'vintage_hotel_desk_bell',
    'brass_room_key_fob',
    'wall_mounted_mail_slots',
    'reception_guest_ledger'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['grand_walnut', 'emerald_manor', 'coastal_oak'], 'grand_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.68, 1.16, 0.88);
  const rowCount = clampInt(options.rowCount, 2, 4, 3);
  const hasPictureLamp = options.hasPictureLamp !== undefined ? Boolean(options.hasPictureLamp) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, boardWidth, rowCount, hasPictureLamp, openAmount, nightMode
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
    grand_walnut:  { wood: '#6E4726', trimWood: '#523218', felt: '#7A232E', brass: '#D4A24C', iron: '#3A414A', fob: '#B53844', glow: '#FF9E2C' },
    emerald_manor: { wood: '#4D3624', trimWood: '#382517', felt: '#1F4F3B', brass: '#DFB15B', iron: '#2F3640', fob: '#266E52', glow: '#FFE082' },
    coastal_oak:   { wood: '#9C6B3F', trimWood: '#7B512C', felt: '#26476A', brass: '#C89B4B', iron: '#434C57', fob: '#2F6FD6', glow: '#FFB74D' }
  };
  const pal = PALETTES[colorway] || PALETTES.grand_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rowStep = 0.21;
  const frameW = 0.056;
  const boardD = 0.102;
  const recessD = 0.074;
  const headerBandH = 0.11;
  const sillH = 0.044;
  const crownH = 0.048;
  const boardW = boardWidth;
  const innerH = rowCount * rowStep + headerBandH + 0.04;
  const boardH = innerH + frameW * 2;
  const innerW = boardW - frameW * 2;
  const colCount = boardW >= 1.04 ? 5 : (boardW <= 0.72 ? 3 : 4);
  const boardCenterY = sillH + boardH * 0.5;
  const recessBackZ = boardD - recessD;
  const feltThick = 0.008;
  const feltFrontZ = recessBackZ + feltThick;
  const railDepth = 0.018;
  const railFrontZ = feltFrontZ + railDepth - 0.003;
  const doorW = boardW - 0.024;
  const doorH = boardH - 0.024;
  const doorStileW = 0.042;
  const doorThick = 0.024;
  const topY = sillH + boardH + crownH;

  const L = strictLayout({
    boardW, boardH, boardD, frameW, recessD, innerW, innerH,
    rowCount, colCount, rowStep, headerBandH, sillH, crownH,
    boardCenterY, recessBackZ, feltThick, feltFrontZ, railDepth, railFrontZ,
    doorW, doorH, doorStileW, doorThick, topY,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matWood = makeMat('mat_board_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03
  });
  const matTrimWood = makeMat('mat_board_trim_wood', 'wood_natural', {
    color: pal.trimWood, roughness: 0.68, metalness: 0.03
  });
  const matFelt = makeMat('mat_board_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_board_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_board_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matFob = makeMat('mat_key_fob', 'primary_surface', {
    color: pal.fob, roughness: 0.42, metalness: 0.06, microKind: 'leather'
  });
  const matGlass = makeMat('mat_door_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.09, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.grand_walnut;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_board_wood) matByName.mat_board_wood.color.set(p.wood);
    if (matByName.mat_board_trim_wood) matByName.mat_board_trim_wood.color.set(p.trimWood);
    if (matByName.mat_board_felt) matByName.mat_board_felt.color.set(p.felt);
    if (matByName.mat_board_brass) matByName.mat_board_brass.color.set(p.brass);
    if (matByName.mat_board_iron) matByName.mat_board_iron.color.set(p.iron);
    if (matByName.mat_key_fob) matByName.mat_key_fob.color.set(p.fob);
    if (matByName.mat_lamp_glow) {
      matByName.mat_lamp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_lamp_glow, gHex, 1.65);
    }
  });

  // 1. Primary Shadow-Box Cabinet Body (true hollow front recess)
  const bodyGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, L.frameW, L.recessD, 0.012, { upAxis: '+z' });
  const bodyMesh = markNamedPart(makeMesh('key_board_cabinet', bodyGeo, matWood));
  bodyMesh.position.set(0, L.boardCenterY, L.boardD * 0.5);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Recessed felt/baize backing board
  const feltGeo = makeRoundedBox(L.innerW - 0.008, L.innerH - 0.008, L.feltThick, 0.003, 1, 2.4);
  const feltMesh = markNamedPart(makeMesh('key_board_felt_backing', feltGeo, matFelt));
  feltMesh.position.set(0, L.boardCenterY, L.recessBackZ + L.feltThick * 0.5);
  animGroup.add(feltMesh);
  feltGeo.dispose();

  // Top crown molding & bottom catch-all sill ledge
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW + 0.068, L.crownH, L.boardD + 0.044, 0.012, 2, L.smoothness));
  const crownMesh = markNamedPart(makeMesh('key_board_crown', crownGeo, matTrimWood));
  crownMesh.position.set(0, L.sillH + L.boardH + L.crownH * 0.5 - 0.006, (L.boardD + 0.044) * 0.5 - 0.006);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW + 0.064, L.sillH, L.boardD + 0.068, 0.012, 2, L.smoothness));
  const sillMesh = markNamedPart(makeMesh('key_board_sill', sillGeo, matTrimWood));
  sillMesh.position.set(0, L.sillH * 0.5 + 0.006, (L.boardD + 0.068) * 0.5 - 0.006);
  animGroup.add(sillMesh);
  sillGeo.dispose();

  // Brass gallery bar along bottom catch-all sill
  const railBarGeo = makeTaperedTube(
    [[-L.boardW * 0.44, 0, 0], [L.boardW * 0.44, 0, 0]],
    0.0055, 10, 8, { capEnds: true }
  );
  const sillRail = makeMesh('sill_gallery_bar', railBarGeo, matBrass);
  sillRail.position.set(0, L.sillH + 0.022, L.boardD + 0.044);
  animGroup.add(sillRail);
  railBarGeo.dispose();

  const stanchionGeo = makeLatheProfile(
    [[0, 0], [0.009, 0], [0.009, 0.006], [0.005, 0.012], [0.005, 0.026], [0.008, 0.032], [0, 0.034]],
    10
  );
  for (const [si, sx] of [-L.boardW * 0.42, 0, L.boardW * 0.42].entries()) {
    const post = makeMesh(`sill_stanchion_${si + 1}`, stanchionGeo, matBrass);
    post.position.set(sx, L.sillH - 0.002, L.boardD + 0.044);
    animGroup.add(post);
  }
  stanchionGeo.dispose();

  // 4 Decorative Brass Corner Brackets + Domed Rivets
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.056, L.boardD + 0.014, 0.008, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0075, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bx = sx * (L.boardW * 0.5 - 0.018);
      const by = L.boardCenterY + sy * (L.boardH * 0.5 - 0.018);
      const brk = makeMesh(`corner_bracket_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, bracketGeo, matBrass);
      brk.position.set(bx, by, L.boardD * 0.5 + 0.003);
      animGroup.add(brk);

      const rv = makeMesh(`corner_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matIron);
      rv.position.set(bx + sx * 0.012, by + sy * 0.012, L.boardD + 0.010);
      animGroup.add(rv);
    }
  }
  bracketGeo.dispose();
  rivetGeo.dispose();

  // Back-3/4 Wall Mounting Hardware (French cleat + dual brass keyhole hangers)
  const cleatGeo = makeRoundedBox(L.boardW * 0.72, 0.052, 0.014, 0.004, 1, 2.4);
  const cleatMesh = markNamedPart(makeMesh('back_french_cleat', cleatGeo, matTrimWood));
  cleatMesh.position.set(0, L.boardCenterY + L.boardH * 0.28, 0.007);
  animGroup.add(cleatMesh);
  cleatGeo.dispose();

  const hangerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.068, 0.010, 0.005, 1, 2.6));
  for (const sx of [-1, 1]) {
    const hanger = makeMesh(`back_keyhole_plate_${sx > 0 ? 'l' : 'r'}`, hangerGeo, matBrass);
    hanger.position.set(sx * (L.boardW * 0.34), L.boardCenterY - L.boardH * 0.24, 0.006);
    animGroup.add(hanger);
  }
  hangerGeo.dispose();

  // 2. Interior Brass Header Plaque ("ROOM KEYS")
  const headerPlateW = Math.min(L.innerW - 0.04, 0.52);
  const headerPlateH = 0.068;
  const headerY = L.boardCenterY + L.innerH * 0.5 - L.headerBandH * 0.52;
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(headerPlateW, headerPlateH, 0.014, 0.006, 1, 2.8));
  const headerPlate = markNamedPart(makeMesh('header_brass_plaque', headerGeo, matBrass));
  headerPlate.position.set(0, headerY, L.feltFrontZ + 0.005);
  animGroup.add(headerPlate);
  headerGeo.dispose();

  const matHeaderDecal = makeCanvasDecal('mat_header_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1F14';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DFB15B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F7DF9C';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROOM KEYS', w * 0.5, h * 0.52, w - 56);
  }, { width: 512, height: 128, roughness: 0.32, metalness: 0.30 });

  mountSurfaceDecal('header_plaque_text', headerPlate, matHeaderDecal, [headerPlateW - 0.016, headerPlateH - 0.014], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 3. Numbered Horizontal Key Rails, Curved Brass Hooks & Hanging Room Keys/Fobs
  const railW = L.innerW - 0.022;
  const railH = 0.044;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railW, railH, L.railDepth, 0.006, 1, 2.6));
  const washerGeo = makeLatheProfile(
    [[0, 0], [0.010, 0], [0.010, 0.004], [0.005, 0.006], [0, 0.006]],
    10
  );
  const hookGeo = makeTaperedTube(
    [
      [0, 0, -0.008],
      [0, 0, 0.016],
      [0, -0.008, 0.025],
      [0, 0.006, 0.029]
    ],
    [0.0042, 0.0038, 0.0035, 0.0030],
    10, 7, { capEnds: true }
  );
  const ringGeo = new THREE.TorusGeometry(0.010, 0.0022, 6, 12);
  const fobGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.036], [0.024, 0], [0, -0.044], [-0.024, 0]],
    0.008, 0.0025, { axis: 'z', cornerRadius: 0.005, bevelSegments: 1 }
  ));
  const keyBowGeo = new THREE.TorusGeometry(0.011, 0.0028, 6, 12);
  const keyShaftGeo = makeRoundedBox(0.005, 0.042, 0.0035, 0.0012, 1, 2.4);
  const keyBitGeo = makeRoundedBox(0.011, 0.012, 0.0032, 0.001, 1, 2.4);

  const firstRowY = headerY - L.headerBandH * 0.68 - 0.036;
  const colSpan = railW - 0.11;

  for (let r = 0; r < L.rowCount; r++) {
    const ry = firstRowY - r * L.rowStep;
    const floorNum = r + 1;
    const railMesh = makeMesh(`key_rail_row_${floorNum}`, railGeo, matTrimWood);
    railMesh.position.set(0, ry, L.feltFrontZ + L.railDepth * 0.5 - 0.003);
    animGroup.add(railMesh);

    const matRowNums = makeCanvasDecal(`mat_row_nums_${floorNum}`, (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      for (let c = 0; c < L.colCount; c++) {
        const u = L.colCount === 1 ? 0.5 : (0.09 + (c / (L.colCount - 1)) * 0.82);
        const cx = u * w;
        ctx2d.fillStyle = '#2A1D12';
        ctx2d.fillRect(cx - 44, 10, 88, h - 20);
        ctx2d.strokeStyle = '#DFB15B';
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(cx - 42, 12, 84, h - 24);
        ctx2d.fillStyle = '#F7DF9C';
        ctx2d.font = 'bold 28px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(`${floorNum}0${c + 1}`, cx, h * 0.52, 74);
      }
    }, { width: 512, height: 64, roughness: 0.34, metalness: 0.25 });

    mountSurfaceDecal(`key_rail_numbers_${floorNum}`, railMesh, matRowNums, [railW - 0.016, railH - 0.008], {
      face: '+z',
      offsetUV: [0, 0.006],
      surfaceOffset: 0.0045,
      parent: animGroup
    });

    for (let c = 0; c < L.colCount; c++) {
      const tCol = L.colCount === 1 ? 0.5 : c / (L.colCount - 1);
      const hx = -colSpan * 0.5 + tCol * colSpan;
      const hy = ry - 0.012;

      const washer = makeMesh(`hook_washer_${floorNum}_${c + 1}`, washerGeo, matBrass);
      washer.rotation.x = Math.PI * 0.5;
      washer.position.set(hx, hy, L.railFrontZ - 0.001);
      animGroup.add(washer);

      const hook = makeMesh(`key_hook_${floorNum}_${c + 1}`, hookGeo, matBrass);
      hook.position.set(hx, hy, L.railFrontZ);
      animGroup.add(hook);

      // Leave 2 realistic "checked-in" vacant hooks for narrative asymmetry
      const isCheckedIn = (r === 0 && c === L.colCount - 1) || (r === L.rowCount - 1 && c === 1);
      if (!isCheckedIn) {
        const keyAssembly = makeGroup(`room_key_${floorNum}0${c + 1}`);
        keyAssembly.position.set(hx, hy - 0.006, L.railFrontZ + 0.023);
        keyAssembly.rotation.z = (rand() - 0.5) * 0.11;
        animGroup.add(keyAssembly);

        const ring = makeMesh(`key_ring_${floorNum}0${c + 1}`, ringGeo, matBrass);
        ring.position.set(0, -0.008, 0);
        keyAssembly.add(ring);

        const fob = makeMesh(`key_fob_${floorNum}0${c + 1}`, fobGeo, matFob);
        fob.position.set(0, -0.052, -0.002);
        keyAssembly.add(fob);

        const keyBow = makeMesh(`key_bow_${floorNum}0${c + 1}`, keyBowGeo, matBrass);
        keyBow.position.set(0.010, -0.024, 0.005);
        keyBow.rotation.z = -0.18;
        keyAssembly.add(keyBow);

        const keyShaft = makeMesh(`key_shaft_${floorNum}0${c + 1}`, keyShaftGeo, matBrass);
        keyShaft.position.set(0.014, -0.054, 0.005);
        keyShaft.rotation.z = -0.12;
        keyAssembly.add(keyShaft);

        const keyBit = makeMesh(`key_bit_${floorNum}0${c + 1}`, keyBitGeo, matBrass);
        keyBit.position.set(0.020, -0.068, 0.005);
        keyBit.rotation.z = -0.12;
        keyAssembly.add(keyBit);
      }
    }
  }
  railGeo.dispose(); washerGeo.dispose(); hookGeo.dispose(); ringGeo.dispose();
  fobGeo.dispose(); keyBowGeo.dispose(); keyShaftGeo.dispose(); keyBitGeo.dispose();

  // 4. Optional Top Brass Picture Lamp (structure knob + nightMode hero glow)
  if (hasPictureLamp) {
    const lampW = Math.min(L.boardW * 0.56, 0.50);
    const lampY = L.topY + 0.058;
    const lampZ = L.boardD + 0.115;

    const shadeGeo = bakeConvexEdgeHighlight(makeLatheProfile(
      [[0, -lampW * 0.5], [0.024, -lampW * 0.5], [0.026, -lampW * 0.44], [0.026, lampW * 0.44], [0.024, lampW * 0.5], [0, lampW * 0.5]],
      12
    ));
    const lampShade = markNamedPart(makeMesh('picture_lamp_shade', shadeGeo, matBrass));
    lampShade.rotation.z = Math.PI * 0.5;
    lampShade.position.set(0, lampY, lampZ);
    animGroup.add(lampShade);
    shadeGeo.dispose();

    const diffuserGeo = makeRoundedBox(lampW - 0.04, 0.014, 0.018, 0.005, 1, 2.4);
    const lampDiffuser = markNamedPart(makeMesh('picture_lamp_diffuser', diffuserGeo, matGlow, false));
    lampDiffuser.position.set(0, lampY - 0.018, lampZ);
    animGroup.add(lampDiffuser);
    diffuserGeo.dispose();

    const rosetteGeo = makeLatheProfile([[0, 0], [0.018, 0], [0.016, 0.010], [0.010, 0.014], [0, 0.014]], 10);
    for (const [ai, sx] of [-1, 1].entries()) {
      const ax = sx * (lampW * 0.34);
      const rosette = makeMesh(`lamp_rosette_${ai + 1}`, rosetteGeo, matBrass);
      rosette.position.set(ax, L.topY - 0.008, L.boardD * 0.55);
      animGroup.add(rosette);

      const armGeo = makeTaperedTube(
        [
          [ax, L.topY - 0.010, L.boardD * 0.55],
          [ax, L.topY + 0.054, L.boardD * 0.62],
          [ax, lampY + 0.014, lampZ - 0.036],
          [ax, lampY, lampZ]
        ],
        [0.008, 0.007, 0.0065, 0.006],
        12, 8, { capEnds: true }
      );
      const armMesh = makeMesh(`lamp_gooseneck_${ai + 1}`, armGeo, matBrass);
      animGroup.add(armMesh);
      armGeo.dispose();
    }
    rosetteGeo.dispose();
  }

  // 5. Hinged Framed Glass Display Door (door_l_pivot on front-left edge, opens outward via -Y)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5, L.boardCenterY, L.boardD + 0.002], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorStileW, L.doorH, L.doorThick, 0.007, 1, L.smoothness));
  const doorRailW = L.doorW - L.doorStileW * 2 + 0.006;
  const doorRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorRailW, L.doorStileW, L.doorThick - 0.002, 0.007, 1, L.smoothness));

  const leftStile = markNamedPart(makeMesh('door_stile_left', stileGeo, matWood));
  leftStile.position.set(L.doorStileW * 0.5, 0, L.doorThick * 0.5 + 0.002);
  doorOffset.add(leftStile);

  const rightStile = makeMesh('door_stile_right', stileGeo, matWood);
  rightStile.position.set(L.doorW - L.doorStileW * 0.5, 0, L.doorThick * 0.5 + 0.002);
  doorOffset.add(rightStile);

  const topRail = makeMesh('door_rail_top', doorRailGeo, matWood);
  topRail.position.set(L.doorW * 0.5, L.doorH * 0.5 - L.doorStileW * 0.5, L.doorThick * 0.5 + 0.002);
  doorOffset.add(topRail);

  const botRail = makeMesh('door_rail_bottom', doorRailGeo, matWood);
  botRail.position.set(L.doorW * 0.5, -L.doorH * 0.5 + L.doorStileW * 0.5, L.doorThick * 0.5 + 0.002);
  doorOffset.add(botRail);
  stileGeo.dispose();
  doorRailGeo.dispose();

  // Framed glass pane
  const paneGeo = makeRoundedBox(L.doorW - L.doorStileW * 2 + 0.004, L.doorH - L.doorStileW * 2 + 0.004, 0.006, 0.002, 1, 2.2);
  const glassPane = markNamedPart(makeMesh('door_glass_pane', paneGeo, matGlass, false));
  glassPane.position.set(L.doorW * 0.5, 0, L.doorThick * 0.5 + 0.002);
  doorOffset.add(glassPane);
  paneGeo.dispose();

  // Dual brass barrel hinges bridging cabinet & door
  const hingeGeo = makeLatheProfile(
    [[0, -0.022], [0.0085, -0.022], [0.0085, 0.022], [0, 0.022]],
    10
  );
  for (const [hi, hy] of [-L.doorH * 0.34, L.doorH * 0.34].entries()) {
    const hinge = makeMesh(`door_barrel_hinge_${hi + 1}`, hingeGeo, matBrass);
    hinge.position.set(0, hy, 0.002);
    doorOffset.add(hinge);
  }
  hingeGeo.dispose();

  // Brass turn-latch handle + localized concierge status jewel on right stile
  const latchPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.088, 0.010, 0.004, 1, 2.6));
  const latchPlate = markNamedPart(makeMesh('door_latch_plate', latchPlateGeo, matBrass));
  latchPlate.position.set(L.doorW - L.doorStileW * 0.5, 0, L.doorThick + 0.006);
  doorOffset.add(latchPlate);
  latchPlateGeo.dispose();

  const knobGeo = makeLatheProfile(
    [[0, 0], [0.007, 0], [0.006, 0.012], [0.014, 0.020], [0.013, 0.028], [0, 0.030]],
    12
  );
  const doorKnob = makeMesh('door_brass_knob', knobGeo, matBrass);
  doorKnob.rotation.x = Math.PI * 0.5;
  doorKnob.position.set(L.doorW - L.doorStileW * 0.5, -0.012, L.doorThick + 0.008);
  doorOffset.add(doorKnob);
  knobGeo.dispose();

  const statusJewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.009, 0)));
  const statusJewel = makeMesh('door_status_jewel', statusJewelGeo, matGlow, false);
  statusJewel.position.set(L.doorW - L.doorStileW * 0.5, 0.022, L.doorThick + 0.013);
  doorOffset.add(statusJewel);
  statusJewelGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.boardCenterY - 0.04, L.railFrontZ + 0.024], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.sillH + 0.006, L.boardD + 0.024], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.topY, L.boardD * 0.55], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(bodyMesh, {
    name: 'col_key_board_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorOffset, {
    name: 'col_key_board_door',
    type: 'box',
    parentNode: doorOffset,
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