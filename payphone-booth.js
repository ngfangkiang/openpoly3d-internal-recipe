// Asset: payphone_booth | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized walk-in retro payphone booth with articulated hinged door,
// hollow glazed cabin, coin-op phone + handset cord, illuminated transoms, and roof beacon.

export const meta = {
  id: 'payphone_booth',
  name: 'Retro Payphone Booth',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway', 'night_luminaire'],
  sceneTags: ['payphone', 'telephone', 'booth', 'retro', 'urban', 'street', 'kiosk', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside booth floor center for standing props or status beacons',
    slot_1: 'Interior counter shelf spot for directories, coins, or small pickups',
    top_stack: 'Crown roof center for pigeons, antennas, or rooftop signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_crimson',
      options: ['classic_crimson', 'metro_cobalt', 'tardis_emerald', 'cyber_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boothWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.90,
      max: 1.22,
      step: 0.04
    },
    hasDirectoryShelf: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRoofBeacon: {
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
      label: 'Classic Crimson Kiosk',
      values: { colorway: 'classic_crimson', accentColor: '', boothWidth: 1.04, hasDirectoryShelf: true, hasRoofBeacon: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Metro Booth',
      values: { colorway: 'metro_cobalt', accentColor: '', boothWidth: 0.90, hasDirectoryShelf: false, hasRoofBeacon: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Wide Heritage Box',
      values: { colorway: 'tardis_emerald', accentColor: '', boothWidth: 1.22, hasDirectoryShelf: true, hasRoofBeacon: true, openAmount: 0.55, nightMode: false }
    },
    night_or_state: {
      label: 'Midnight Street Call',
      values: { colorway: 'classic_crimson', accentColor: '#FFAD42', boothWidth: 1.06, hasDirectoryShelf: true, hasRoofBeacon: true, openAmount: 0.35, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Taxi-Amber Booth',
      values: { colorway: 'cyber_amber', accentColor: '#FF3B6B', boothWidth: 1.14, hasDirectoryShelf: true, hasRoofBeacon: false, openAmount: 0.70, nightMode: false }
    }
  },
  relatedAssets: [
    'vintage_coin_meter',
    'retro_street_mailbox',
    'neon_corner_signpost',
    'classic_park_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_crimson', 'metro_cobalt', 'tardis_emerald', 'cyber_amber'], 'classic_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boothWidth = clamp(options.boothWidth, 0.90, 1.22, 1.04);
  const hasDirectoryShelf = options.hasDirectoryShelf !== undefined ? Boolean(options.hasDirectoryShelf) : true;
  const hasRoofBeacon = options.hasRoofBeacon !== undefined ? Boolean(options.hasRoofBeacon) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, boothWidth, hasDirectoryShelf, hasRoofBeacon, openAmount, nightMode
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
    classic_crimson: { body: '#C9323B', trim: '#2E343D', hardware: '#D4A24C', stone: '#767E8A', interior: '#ECE3D3', glow: '#FFAD42', book: '#E8B838' },
    metro_cobalt:    { body: '#2B5EA8', trim: '#2A303A', hardware: '#B8C4D0', stone: '#7C8490', interior: '#E4ECF4', glow: '#00E5FF', book: '#E6B43C' },
    tardis_emerald:  { body: '#2C6E4E', trim: '#262E2A', hardware: '#C89B54', stone: '#727A76', interior: '#EAE6D8', glow: '#FFE082', book: '#D9A738' },
    cyber_amber:     { body: '#D99426', trim: '#2B2F38', hardware: '#B4BECA', stone: '#686E78', interior: '#F0E8D6', glow: '#FF3B6B', book: '#3A7CA5' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const w = boothWidth;
  const d = boothWidth * 0.96;
  const plinthH = 0.085;
  const postW = 0.088;
  const cabinH = 2.12;
  const kickH = 0.44;
  const wallT = 0.046;
  const transomH = 0.21;
  const transomY = plinthH + cabinH - transomH * 0.5;
  const doorBotY = plinthH + 0.012;
  const doorH = cabinH - transomH - 0.042;
  const doorW = w - postW * 2 - 0.020;
  const doorThick = 0.044;
  const doorHingeX = -w * 0.5 + postW + 0.010;
  const doorFrontZ = d * 0.5 - postW * 0.42;
  const innerBackZ = -d * 0.5 + wallT + 0.012;
  const phoneY = plinthH + 1.24;
  const shelfY = plinthH + 0.88;
  const shelfZ = innerBackZ + 0.14;
  const crownBaseY = plinthH + cabinH;
  const crownH = 0.22;
  const roofTopY = crownBaseY + crownH;

  const L = strictLayout({
    w, d, plinthH, postW, cabinH, kickH, wallT, transomH, transomY,
    doorBotY, doorH, doorW, doorThick, doorHingeX, doorFrontZ, innerBackZ,
    phoneY, shelfY, shelfZ, crownBaseY, crownH, roofTopY,
    hasDirectoryShelf, hasRoofBeacon
  });

  const smooth = roleProfile.smoothness || 2.4;

  const matBody = makeMat('mat_booth_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.14, hdrClearcoat: 0.38, hdrClearcoatRoughness: 0.26,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.22, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_booth_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.68, metalness: 0.18,
    microTexture: true, microKind: 'rubber', normalScale: 0.28
  });
  const matStone = makeMat('mat_booth_plinth', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', normalScale: 0.35
  });
  const matHardware = makeMat('mat_booth_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', normalScale: 0.18
  });
  const matSteel = makeMat('mat_phone_steel', 'metal_hardware', {
    color: '#A8B3BE', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', normalScale: 0.20
  });
  const matInterior = makeMat('mat_booth_interior', 'primary_surface', {
    color: pal.interior, roughness: 0.56, metalness: 0.04
  });
  const matBook = makeMat('mat_directory_book', 'cloth_accent', {
    color: pal.book, roughness: 0.76, metalness: 0.02
  });
  const matPages = makeMat('mat_directory_pages', 'cloth_accent', {
    color: '#F5EEDB', roughness: 0.86, metalness: 0.0
  });
  const matGlass = makeMat('mat_booth_glass', 'glass_clear', {
    color: '#A8DCF5', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matDomeLight = makeMat('mat_booth_dome_light', 'emissive_core', {
    color: '#FFF6E0', roughness: 0.16, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBeaconLens = makeMat('mat_beacon_lens', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matTransomDecal = makeCanvasDecal('mat_transom_sign_decal', (ctx2d, cw, ch) => {
    ctx2d.fillStyle = '#FFF9EC';
    ctx2d.fillRect(0, 0, cw, ch);
    ctx2d.strokeStyle = '#2B303A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, cw - 16, ch - 16);
    ctx2d.fillStyle = '#1E232B';
    ctx2d.font = 'bold 56px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TELEPHONE', cw * 0.5, ch * 0.52, cw - 48);
  }, {
    width: 512, height: 128, roughness: 0.24, metalness: 0.04, transparent: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matPhoneFaceDecal = makeCanvasDecal('mat_phone_face_decal', (ctx2d, cw, ch) => {
    ctx2d.fillStyle = '#1E242C';
    ctx2d.fillRect(0, 0, cw, ch);
    ctx2d.fillStyle = '#E8EEF4';
    ctx2d.fillRect(14, 14, cw - 28, ch * 0.40);
    ctx2d.fillStyle = '#1C222A';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LOCAL 25c', cw * 0.5, 42, cw - 40);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('DIAL 0 OPERATOR', cw * 0.5, 76, cw - 40);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(28, ch * 0.62, cw - 56, 10);
    ctx2d.fillStyle = '#C9323B';
    ctx2d.fillRect(28, ch * 0.78, cw - 56, 22);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 15px sans-serif';
    ctx2d.fillText('EMERGENCY 999', cw * 0.5, ch * 0.78 + 11, cw - 68);
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.12, transparent: false });

  const matRearPlaqueDecal = makeCanvasDecal('mat_rear_plaque_decal', (ctx2d, cw, ch) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, cw, ch);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, cw - 16, ch - 16);
    ctx2d.fillStyle = '#F2E5C6';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UNIT #K6-042', cw * 0.5, ch * 0.36, cw - 36);
    ctx2d.font = '18px sans-serif';
    ctx2d.fillText('PUBLIC TELECOM', cw * 0.5, ch * 0.70, cw - 36);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.32, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_booth_body) matByName.mat_booth_body.color.set(p.body);
    if (matByName.mat_booth_trim) matByName.mat_booth_trim.color.set(p.trim);
    if (matByName.mat_booth_hardware) matByName.mat_booth_hardware.color.set(p.hardware);
    if (matByName.mat_booth_plinth) matByName.mat_booth_plinth.color.set(p.stone);
    if (matByName.mat_booth_interior) matByName.mat_booth_interior.color.set(p.interior);
    if (matByName.mat_directory_book) matByName.mat_directory_book.color.set(p.book);
    if (matByName.mat_booth_dome_light) {
      setDayEmissive(matByName.mat_booth_dome_light, gHex, 0.16);
      setNightEmissive(matByName.mat_booth_dome_light, gHex, 1.45);
    }
    if (matByName.mat_beacon_lens) {
      matByName.mat_beacon_lens.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_lens, gHex, 0.22);
      setNightEmissive(matByName.mat_beacon_lens, gHex, 1.55);
    }
    if (matByName.mat_transom_sign_decal) {
      setDayEmissive(matByName.mat_transom_sign_decal, gHex, 0.12);
      setNightEmissive(matByName.mat_transom_sign_decal, gHex, 1.25);
    }
  });

  const staticColliderNodes = [];

  // 1. Stepped Plinth & Interior Floor Mat
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w + 0.08, L.plinthH, L.d + 0.08, 0.016, 2, smooth));
  const plinthMesh = markNamedPart(makeMesh('booth_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  staticColliderNodes.push(plinthMesh);
  plinthGeo.dispose();

  const floorMatGeo = makeRoundedBox(L.w - L.postW * 1.4, 0.016, L.d - L.postW * 1.4, 0.005, 1, 2.5);
  const floorMat = makeMesh('booth_floor_mat', floorMatGeo, matTrim);
  floorMat.position.set(0, L.plinthH + 0.008, 0);
  animGroup.add(floorMat);
  floorMatGeo.dispose();

  // 2. Four Corner Stanchions + Base Shoes
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.cabinH, L.postW, 0.018, 2, smooth));
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022, 0.09, L.postW + 0.022, 0.012, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = sx * (L.w * 0.5 - L.postW * 0.5);
      const pz = sz * (L.d * 0.5 - L.postW * 0.5);
      const post = makeMesh(`booth_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matBody);
      post.position.set(px, L.plinthH + L.cabinH * 0.5, pz);
      post.userData.aoOccluder = false;
      animGroup.add(post);
      staticColliderNodes.push(post);

      const shoe = makeMesh(`booth_shoe_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, shoeGeo, matTrim);
      shoe.position.set(px, L.plinthH + 0.045, pz);
      animGroup.add(shoe);
    }
  }
  postGeo.dispose();
  shoeGeo.dispose();

  // 3. Solid Back Wall (-Z) with Interior Liner & Rear Architectural Details (back_34 polish)
  const backW = L.w - L.postW * 2 + 0.016;
  const backWallH = L.cabinH - L.transomH;
  const backWallGeo = makeRecessedPanel(backW, backWallH, L.wallT, 0.065, 0.016, 0.010, { upAxis: '-z' });
  const backWall = markNamedPart(makeMesh('booth_back_wall', backWallGeo, matBody));
  backWall.position.set(0, L.plinthH + backWallH * 0.5, -L.d * 0.5 + L.wallT * 0.5 + 0.010);
  backWall.userData.aoOccluder = false;
  animGroup.add(backWall);
  staticColliderNodes.push(backWall);
  backWallGeo.dispose();

  const innerBackGeo = makeRoundedBox(backW - 0.04, backWallH - 0.06, 0.016, 0.004, 1, 2.6);
  const innerBack = makeMesh('booth_back_liner', innerBackGeo, matInterior);
  innerBack.position.set(0, L.plinthH + backWallH * 0.5, L.innerBackZ);
  innerBack.userData.aoOccluder = false;
  animGroup.add(innerBack);
  innerBackGeo.dispose();

  // Rear louver vents, conduit pipe, and telecom serial plaque
  const louverGeo = makeRoundedBox(backW * 0.56, 0.024, 0.022, 0.005, 1, 2.8);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`booth_rear_louver_${i + 1}`, louverGeo, matTrim);
    slat.position.set(0, L.plinthH + 0.24 + i * 0.048, -L.d * 0.5 + 0.004);
    slat.rotation.x = 0.28;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  const conduitX = L.w * 0.5 - L.postW - 0.055;
  const conduitZ = -L.d * 0.5 - 0.010;
  const conduitPipe = makeStrutBetween('booth_rear_conduit', [conduitX, L.plinthH + 0.04, conduitZ], [conduitX, L.crownBaseY - 0.08, conduitZ], 0.015, matTrim, {
    embed: 0.012, radialSeg: 8, parent: animGroup
  });
  const clampGeo = makeRoundedBox(0.052, 0.024, 0.036, 0.005, 1, 2.6);
  for (const [ci, cy] of [L.plinthH + 0.45, L.plinthH + 1.15, L.plinthH + 1.75].entries()) {
    const cMesh = makeMesh(`booth_conduit_clamp_${ci + 1}`, clampGeo, matHardware);
    cMesh.position.set(conduitX, cy, conduitZ + 0.010);
    animGroup.add(cMesh);
  }
  clampGeo.dispose();
  if (conduitPipe) staticColliderNodes.push(conduitPipe);

  mountSurfaceDecal('booth_rear_plaque', backWall, matRearPlaqueDecal, [0.24, 0.12], {
    face: '-z', offsetUV: [0, 0.34], surfaceOffset: 0.0045, parent: animGroup
  });

  // 4. Left & Right Glazed Side Walls (±X) with Non-Coplanar Mullions
  const sideSpan = L.d - L.postW * 2 + 0.016;
  const winH = backWallH - L.kickH - 0.04;
  const winMidY = L.plinthH + L.kickH + winH * 0.5 + 0.02;

  const sideKickGeo = makeRecessedPanel(L.wallT, L.kickH, sideSpan, 0.048, 0.012, 0.008, { upAxis: '+x' });
  const sideKickNegGeo = makeRecessedPanel(L.wallT, L.kickH, sideSpan, 0.048, 0.012, 0.008, { upAxis: '-x' });
  const sideGlassGeo = makeRoundedBox(0.012, winH - 0.02, sideSpan - 0.03, 0.002, 1, 2.2);
  const sideVMullionGeo = makeRoundedBox(0.026, winH, 0.026, 0.005, 1, 2.6);
  const sideHMullionGeo = makeRoundedBox(0.034, 0.026, sideSpan - 0.01, 0.005, 1, 2.6);
  const sideSillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT + 0.020, 0.038, sideSpan + 0.010, 0.008, 1, 2.8));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const sideX = sx * (L.w * 0.5 - L.postW * 0.48);

    const kick = makeMesh(`booth_side_kick_${sideTag}`, sx > 0 ? sideKickGeo : sideKickNegGeo, matBody);
    kick.position.set(sideX, L.plinthH + L.kickH * 0.5, 0);
    kick.userData.aoOccluder = false;
    animGroup.add(kick);

    const sill = makeMesh(`booth_side_sill_${sideTag}`, sideSillGeo, matBody);
    sill.position.set(sideX, L.plinthH + L.kickH + 0.019, 0);
    animGroup.add(sill);

    const glass = makeMesh(`booth_side_glass_${sideTag}`, sideGlassGeo, matGlass, false);
    glass.position.set(sideX, winMidY, 0);
    glass.userData.aoOccluder = false;
    animGroup.add(glass);

    const vMullion = makeMesh(`booth_side_vmullion_${sideTag}`, sideVMullionGeo, matBody);
    vMullion.position.set(sideX, winMidY, 0);
    animGroup.add(vMullion);

    for (const [mi, frac] of [-0.28, 0.28].entries()) {
      const hMullion = makeMesh(`booth_side_hmullion_${sideTag}_${mi + 1}`, sideHMullionGeo, matBody);
      hMullion.position.set(sideX, winMidY + winH * frac, 0);
      animGroup.add(hMullion);
    }
  }
  sideKickGeo.dispose(); sideKickNegGeo.dispose(); sideGlassGeo.dispose();
  sideVMullionGeo.dispose(); sideHMullionGeo.dispose(); sideSillGeo.dispose();

  // 5. Four-Sided Illuminated Transom Header & Crown Roof
  const headerBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w + 0.018, L.transomH + 0.024, L.d + 0.018, 0.014, 2, smooth));
  const headerBand = markNamedPart(makeMesh('booth_transom_band', headerBandGeo, matBody));
  headerBand.position.set(0, L.transomY, 0);
  headerBand.userData.aoOccluder = false;
  animGroup.add(headerBand);
  staticColliderNodes.push(headerBand);
  headerBandGeo.dispose();

  const transomSignW = L.w - L.postW * 1.45;
  const transomSignD = L.d - L.postW * 1.45;
  const transomSignH = L.transomH * 0.68;

  mountSurfaceDecal('transom_sign_front', headerBand, matTransomDecal, [transomSignW, transomSignH], {
    face: '+z', surfaceOffset: 0.005, parent: animGroup
  });
  mountSurfaceDecal('transom_sign_back', headerBand, matTransomDecal, [transomSignW, transomSignH], {
    face: '-z', surfaceOffset: 0.005, parent: animGroup
  });
  mountSurfaceDecal('transom_sign_left', headerBand, matTransomDecal, [transomSignD, transomSignH], {
    face: '+x', surfaceOffset: 0.005, parent: animGroup
  });
  mountSurfaceDecal('transom_sign_right', headerBand, matTransomDecal, [transomSignD, transomSignH], {
    face: '-x', surfaceOffset: 0.005, parent: animGroup
  });

  // Stepped Cornice + Domed Crown Roof (top_down & silhouette polish)
  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w + 0.11, 0.068, L.d + 0.11, 0.018, 2, smooth));
  const cornice = markNamedPart(makeMesh('booth_cornice', corniceGeo, matBody));
  cornice.position.set(0, L.crownBaseY + 0.034, 0);
  animGroup.add(cornice);
  staticColliderNodes.push(cornice);
  corniceGeo.dispose();

  const crownLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w - 0.04, 0.095, L.d - 0.04, 0.028, 2, 2.2, 0.86));
  const crownLower = markNamedPart(makeMesh('booth_crown_lower', crownLowerGeo, matBody));
  crownLower.position.set(0, L.crownBaseY + 0.068 + 0.0475, 0);
  animGroup.add(crownLower);
  crownLowerGeo.dispose();

  const crownCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w * 0.68, 0.068, L.d * 0.68, 0.024, 2, 2.1, 0.72));
  const crownCap = makeMesh('booth_crown_cap', crownCapGeo, matTrim);
  crownCap.position.set(0, L.crownBaseY + 0.163 + 0.030, 0);
  animGroup.add(crownCap);
  crownCapGeo.dispose();

  const finialGeo = makeLatheProfile([[0, 0], [0.024, 0], [0.026, 0.018], [0.016, 0.042], [0.022, 0.062], [0.008, 0.082], [0, 0.088]], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const finial = makeMesh(`booth_finial_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, finialGeo, matHardware);
      finial.position.set(sx * (L.w * 0.5 - 0.03), L.crownBaseY + 0.062, sz * (L.d * 0.5 - 0.03));
      animGroup.add(finial);
    }
  }
  finialGeo.dispose();

  // Interior Ceiling Dome Light
  const domeTrimGeo = new THREE.CylinderGeometry(0.115, 0.132, 0.026, 16);
  const domeTrim = makeMesh('booth_ceiling_trim', domeTrimGeo, matHardware);
  domeTrim.position.set(0, L.crownBaseY - 0.095, 0);
  animGroup.add(domeTrim);
  domeTrimGeo.dispose();

  const domeBulbGeo = new THREE.SphereGeometry(0.092, 16, 10, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5);
  const domeBulb = markNamedPart(makeMesh('booth_ceiling_light', domeBulbGeo, matDomeLight, false));
  domeBulb.position.set(0, L.crownBaseY - 0.104, 0);
  animGroup.add(domeBulb);
  domeBulbGeo.dispose();

  // Optional Roof Beacon & Whip Antenna (Structure Knob)
  if (L.hasRoofBeacon) {
    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.068, 0], [0.064, 0.026], [0.052, 0.048], [0, 0.048]], 14);
    const beaconBase = markNamedPart(makeMesh('booth_beacon_base', beaconBaseGeo, matTrim));
    beaconBase.position.set(0, L.roofTopY - 0.010, 0);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconLensGeo = makeLatheProfile([[0, 0], [0.048, 0], [0.050, 0.062], [0.042, 0.096], [0.020, 0.112], [0, 0.116]], 14);
    const beaconLens = markNamedPart(makeMesh('booth_beacon_lens', beaconLensGeo, matBeaconLens, false));
    beaconLens.position.set(0, L.roofTopY + 0.034, 0);
    animGroup.add(beaconLens);
    beaconLensGeo.dispose();

    const beaconCapGeo = makeLatheProfile([[0, 0], [0.056, 0], [0.044, 0.022], [0.012, 0.032], [0, 0.034]], 14);
    const beaconCap = makeMesh('booth_beacon_cap', beaconCapGeo, matHardware);
    beaconCap.position.set(0, L.roofTopY + 0.142, 0);
    animGroup.add(beaconCap);
    beaconCapGeo.dispose();

    // Asymmetric rear-right whip antenna
    const antX = -L.w * 0.24;
    const antZ = -L.d * 0.24;
    const antMountGeo = new THREE.CylinderGeometry(0.022, 0.028, 0.036, 10);
    const antMount = makeMesh('booth_antenna_mount', antMountGeo, matHardware);
    antMount.position.set(antX, L.roofTopY - 0.010, antZ);
    animGroup.add(antMount);
    antMountGeo.dispose();

    makeStrutBetween('booth_antenna_mast', [antX, L.roofTopY + 0.004, antZ], [antX - 0.02, L.roofTopY + 0.34, antZ - 0.02], [0.008, 0.004], matSteel, {
      embed: 0.010, radialSeg: 8, parent: animGroup
    });
    const antTip = makeMesh('booth_antenna_tip', new THREE.SphereGeometry(0.014, 10, 8), matBeaconLens, false);
    antTip.position.set(antX - 0.02, L.roofTopY + 0.346, antZ - 0.02);
    animGroup.add(antTip);
  }

  // 6. Hero Interior Payphone Assembly + Articulated Handset
  const phoneW = 0.24;
  const phoneH = 0.44;
  const phoneD = 0.15;
  const phoneZ = L.innerBackZ + phoneD * 0.5 + 0.004;

  const phoneBackplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(phoneW + 0.06, phoneH + 0.08, 0.022, 0.008, 1, 2.8));
  const phoneBackplate = makeMesh('payphone_backplate', phoneBackplateGeo, matTrim);
  phoneBackplate.position.set(0, L.phoneY, L.innerBackZ + 0.010);
  animGroup.add(phoneBackplate);
  phoneBackplateGeo.dispose();

  const phoneBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(phoneW, phoneH, phoneD, 0.020, 2, 2.5));
  const phoneBody = markNamedPart(makeMesh('payphone_unit', phoneBodyGeo, matSteel));
  phoneBody.position.set(0, L.phoneY, phoneZ);
  animGroup.add(phoneBody);
  phoneBodyGeo.dispose();

  mountSurfaceDecal('payphone_face_decal', phoneBody, matPhoneFaceDecal, [phoneW * 0.78, phoneH * 0.44], {
    face: '+z', offsetUV: [0, 0.095], surfaceOffset: 0.0045, parent: animGroup
  });

  // Sculpted 3x4 keypad buttons + coin slot + coin return recess
  const keypadFrameGeo = makeRoundedBox(0.115, 0.135, 0.018, 0.005, 1, 2.8);
  const keypadFrame = makeMesh('payphone_keypad_frame', keypadFrameGeo, matTrim);
  keypadFrame.position.set(0.018, L.phoneY - 0.055, phoneZ + phoneD * 0.5 + 0.004);
  animGroup.add(keypadFrame);
  keypadFrameGeo.dispose();

  const keyGeo = makeRoundedBox(0.020, 0.018, 0.012, 0.003, 1, 2.6);
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 3; col++) {
      const kMesh = makeMesh(`payphone_key_${row * 3 + col + 1}`, keyGeo, matHardware);
      kMesh.position.set(
        0.018 + (col - 1) * 0.028,
        L.phoneY - 0.015 - row * 0.026,
        phoneZ + phoneD * 0.5 + 0.013
      );
      animGroup.add(kMesh);
    }
  }
  keyGeo.dispose();

  const coinReturnGeo = makeRecessedPanel(0.072, 0.068, 0.032, 0.012, 0.020, 0.005, { upAxis: '+z' });
  const coinReturn = makeMesh('payphone_coin_return', coinReturnGeo, matTrim);
  coinReturn.position.set(-0.062, L.phoneY - 0.148, phoneZ + phoneD * 0.5 + 0.008);
  animGroup.add(coinReturn);
  coinReturnGeo.dispose();

  const coinSlotGeo = makeRoundedBox(0.044, 0.024, 0.016, 0.004, 1, 2.6);
  const coinSlot = makeMesh('payphone_coin_slot', coinSlotGeo, matHardware);
  coinSlot.position.set(0.068, L.phoneY + 0.165, phoneZ + phoneD * 0.5 + 0.006);
  animGroup.add(coinSlot);
  coinSlotGeo.dispose();

  // Cradle hook + Articulated Handset Pivot (Zeroed Rest Pose)
  const cradleX = -phoneW * 0.5 - 0.018;
  const cradleGeo = makeRoundedBox(0.048, 0.052, 0.042, 0.008, 1, 2.6);
  const cradle = makeMesh('payphone_cradle', cradleGeo, matHardware);
  cradle.position.set(cradleX, L.phoneY + 0.105, phoneZ + 0.016);
  animGroup.add(cradle);
  cradleGeo.dispose();

  const handsetPivot = markNamedPart(mountPivotAtLocal('handset_pivot', animGroup, [cradleX - 0.018, L.phoneY + 0.105, phoneZ + 0.024], {
    role: 'handset_lift',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-48, 12], z: [-15, 38] }
  }));

  const handsetBarGeo = makeRoundedBox(0.034, 0.215, 0.034, 0.012, 2, 2.2);
  const handsetBar = markNamedPart(makeMesh('payphone_handset_handle', handsetBarGeo, matTrim));
  handsetBar.position.set(-0.016, -0.065, 0.012);
  handsetPivot.add(handsetBar);
  handsetBarGeo.dispose();

  const earCapGeo = makeLatheProfile([[0, 0], [0.020, 0], [0.034, 0.018], [0.032, 0.034], [0, 0.036]], 12);
  for (const [ei, ey] of [0.032, -0.162].entries()) {
    const cap = makeMesh(`payphone_handset_cap_${ei === 0 ? 'ear' : 'mouth'}`, earCapGeo, matTrim);
    cap.rotation.z = -Math.PI * 0.5;
    cap.position.set(-0.014, ey, 0.012);
    handsetPivot.add(cap);
  }
  earCapGeo.dispose();

  // Armored flexible handset cord
  const cordGeo = makeTaperedTube([
    [cradleX - 0.032, L.phoneY - 0.068, phoneZ + 0.036],
    [cradleX - 0.048, L.phoneY - 0.220, phoneZ + 0.055],
    [cradleX - 0.010, L.phoneY - 0.295, phoneZ + 0.038],
    [-0.035, L.phoneY - 0.210, phoneZ + 0.012]
  ], 0.011, 18, 8);
  const cordMesh = makeMesh('payphone_armored_cord', cordGeo, matSteel);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // Optional Directory Shelf & Yellow Pages Phonebook (Structure Knob)
  if (L.hasDirectoryShelf) {
    const shelfW = L.w - L.postW * 2.4;
    const shelfD = 0.28;
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(shelfW, 0.034, shelfD, 0.008, 1, 2.6));
    const shelfMesh = markNamedPart(makeMesh('booth_directory_shelf', shelfGeo, matSteel));
    shelfMesh.position.set(0, L.shelfY, L.shelfZ);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    for (const sx of [-1, 1]) {
      const bx = sx * (shelfW * 0.36);
      makeStrutBetween(`booth_shelf_bracket_${sx > 0 ? 'l' : 'r'}`, [bx, L.shelfY - 0.18, L.innerBackZ + 0.012], [bx, L.shelfY - 0.012, L.shelfZ + shelfD * 0.34], 0.012, matTrim, {
        embed: 0.010, radialSeg: 8, parent: animGroup
      });
    }

    // Vintage Yellow Pages Phonebook resting cleanly on shelf
    const bookW = 0.22;
    const bookH = 0.056;
    const bookD = 0.24;
    const bookCoverGeo = makeRoundedBox(bookW, bookH, bookD, 0.006, 1, 2.8);
    const bookCover = markNamedPart(makeMesh('booth_yellow_pages', bookCoverGeo, matBook));
    bookCover.position.set(shelfW * 0.16, L.shelfY + 0.017 + bookH * 0.5, L.shelfZ + 0.006);
    bookCover.rotation.y = -0.14;
    animGroup.add(bookCover);
    bookCoverGeo.dispose();

    const pagesGeo = makeRoundedBox(bookW - 0.014, bookH - 0.014, bookD - 0.016, 0.003, 1, 2.8);
    const pages = makeMesh('booth_yellow_pages_block', pagesGeo, matPages);
    pages.position.set(0.009, 0, 0);
    bookCover.add(pages);
    pagesGeo.dispose();
  }

  // 7. Articulated Hinged Door (door_l_pivot on -X viewer-left jamb, swings outward -Y)
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.doorBotY, L.doorFrontZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOpenOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.48, 0] });

  const stileW = 0.068;
  const railH = 0.068;
  const doorKickH = L.kickH - 0.012;
  const doorGlassW = L.doorW - stileW * 2;
  const doorGlassH = L.doorH - doorKickH - railH * 2;
  const doorGlassMidY = doorKickH + railH + doorGlassH * 0.5;

  // Non-overlapping door perimeter stiles & rails
  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.doorH, L.doorThick, 0.010, 1, 2.6));
  const leftStile = markNamedPart(makeMesh('door_stile_l', stileGeo, matBody));
  leftStile.position.set(stileW * 0.5, L.doorH * 0.5, 0);
  leftStile.userData.aoOccluder = false;
  doorOpenOffset.add(leftStile);

  const rightStile = makeMesh('door_stile_r', stileGeo, matBody);
  rightStile.position.set(L.doorW - stileW * 0.5, L.doorH * 0.5, 0);
  rightStile.userData.aoOccluder = false;
  doorOpenOffset.add(rightStile);
  stileGeo.dispose();

  const railGeo = makeRoundedBox(doorGlassW + 0.008, railH, L.doorThick - 0.006, 0.008, 1, 2.6);
  const topRail = makeMesh('door_rail_top', railGeo, matBody);
  topRail.position.set(L.doorW * 0.5, L.doorH - railH * 0.5, 0);
  doorOpenOffset.add(topRail);

  const midRail = makeMesh('door_rail_mid', railGeo, matBody);
  midRail.position.set(L.doorW * 0.5, doorKickH + railH * 0.5, 0);
  doorOpenOffset.add(midRail);
  railGeo.dispose();

  const doorKickGeo = makeRecessedPanel(doorGlassW + 0.006, doorKickH, L.doorThick - 0.008, 0.042, 0.010, 0.007, { upAxis: '+z' });
  const doorKick = makeMesh('door_kick_panel', doorKickGeo, matBody);
  doorKick.position.set(L.doorW * 0.5, doorKickH * 0.5, 0);
  doorKick.userData.aoOccluder = false;
  doorOpenOffset.add(doorKick);
  doorKickGeo.dispose();

  const doorGlassGeo = makeRoundedBox(doorGlassW - 0.010, doorGlassH - 0.010, 0.012, 0.002, 1, 2.2);
  const doorGlass = makeMesh('door_window_glass', doorGlassGeo, matGlass, false);
  doorGlass.position.set(L.doorW * 0.5, doorGlassMidY, 0);
  doorGlass.userData.aoOccluder = false;
  doorOpenOffset.add(doorGlass);
  doorGlassGeo.dispose();

  // Stepped Z-safe mullions on door
  const doorVMullionGeo = makeRoundedBox(0.024, doorGlassH, 0.024, 0.005, 1, 2.6);
  const doorVMullion = makeMesh('door_mullion_v', doorVMullionGeo, matBody);
  doorVMullion.position.set(L.doorW * 0.5, doorGlassMidY, 0);
  doorOpenOffset.add(doorVMullion);
  doorVMullionGeo.dispose();

  const doorHMullionGeo = makeRoundedBox(doorGlassW, 0.024, 0.032, 0.005, 1, 2.6);
  for (const [dmi, frac] of [-0.26, 0.26].entries()) {
    const hm = makeMesh(`door_mullion_h_${dmi + 1}`, doorHMullionGeo, matBody);
    hm.position.set(L.doorW * 0.5, doorGlassMidY + doorGlassH * frac, 0);
    doorOpenOffset.add(hm);
  }
  doorHMullionGeo.dispose();

  // Door Exterior Pull Handle, Interior Push Bar & Barrel Hinges
  const handleX = L.doorW - stileW * 0.45;
  const handleMidY = L.doorH * 0.50;
  const handleGripGeo = makeRoundedBox(0.026, 0.24, 0.026, 0.010, 2, 2.2);
  const handleGrip = markNamedPart(makeMesh('door_pull_handle', handleGripGeo, matHardware));
  handleGrip.position.set(handleX, handleMidY, L.doorThick * 0.5 + 0.044);
  doorOpenOffset.add(handleGrip);
  handleGripGeo.dispose();

  for (const [si, sy] of [handleMidY + 0.09, handleMidY - 0.09].entries()) {
    makeStrutBetween(`door_handle_standoff_${si + 1}`, [handleX, sy, L.doorThick * 0.35], [handleX, sy, L.doorThick * 0.5 + 0.042], 0.011, matHardware, {
      embed: 0.008, radialSeg: 8, parent: doorOpenOffset
    });
  }

  const pushBarGeo = makeRoundedBox(doorGlassW * 0.72, 0.028, 0.024, 0.008, 1, 2.5);
  const pushBar = makeMesh('door_interior_pushbar', pushBarGeo, matHardware);
  pushBar.position.set(L.doorW * 0.5, handleMidY, -L.doorThick * 0.5 - 0.026);
  doorOpenOffset.add(pushBar);
  pushBarGeo.dispose();

  const hingeGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.082, 10);
  for (const [hi, hy] of [L.doorH * 0.18, L.doorH * 0.82].entries()) {
    const hinge = makeMesh(`door_hinge_knuckle_${hi + 1}`, hingeGeo, matHardware);
    hinge.position.set(0.002, hy, L.doorThick * 0.48);
    doorOpenOffset.add(hinge);
  }
  hingeGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.plinthH + 0.018, 0.05], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-0.14, L.shelfY + 0.018, L.shelfZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.roofTopY + (L.hasRoofBeacon ? 0.176 : 0.0), 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(staticColliderNodes, {
    name: 'col_booth_cabin',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorOpenOffset, {
    name: 'col_booth_door',
    type: 'box',
    parentNode: doorLPivot,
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