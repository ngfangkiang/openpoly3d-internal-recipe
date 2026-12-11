// Asset: in_out_letter_tray | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Two- or three-tier sliding desktop In-Out letter tray with brushed metal rails, label bezels, and document stacks.

export const meta = {
  id: 'in_out_letter_tray',
  name: 'In-Out Letter Tray',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_drawer', 'office_organizer', 'customizable_colorway'],
  sceneTags: ['office', 'desk', 'letter_tray', 'inbox', 'outbox', 'organizer', 'stationery', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top tray surface for stacking notebooks, stamps, or small desk accessories',
    interior_socket: 'Inside upper IN tray cavity for incoming letters, folders, or pickups',
    slot_1: 'Inside lower OUT tray cavity for outgoing mail or completed documents'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'nordic_aluminum', 'studio_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.28,
      max: 0.42,
      step: 0.02
    },
    tierCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 2,
      max: 3,
      step: 1
    },
    hasDocumentStack: {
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
      label: 'Walnut & Brass 2-Tier',
      values: { colorway: 'walnut_brass', accentColor: '', trayWidth: 0.34, tierCount: 2, hasDocumentStack: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Aluminum',
      values: { colorway: 'nordic_aluminum', accentColor: '', trayWidth: 0.28, tierCount: 2, hasDocumentStack: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Executive 3-Tier Open',
      values: { colorway: 'studio_slate', accentColor: '', trayWidth: 0.42, tierCount: 3, hasDocumentStack: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Late Shift Status Glow',
      values: { colorway: 'studio_slate', accentColor: '#00E5FF', trayWidth: 0.36, tierCount: 2, hasDocumentStack: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Empty 3-Tier Rack',
      values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', trayWidth: 0.38, tierCount: 3, hasDocumentStack: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'desktop_pen_organizer',
    'vintage_desk_stapler',
    'ergonomic_monitor_stand',
    'office_rubber_stamp_kit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'nordic_aluminum', 'studio_slate'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.28, 0.42, 0.34);
  const tierCount = clampInt(options.tierCount, 2, 3, 2);
  const hasDocumentStack = options.hasDocumentStack !== undefined ? Boolean(options.hasDocumentStack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, trayWidth, tierCount, hasDocumentStack, openAmount, nightMode });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    walnut_brass:    { body: '#855532', frame: '#3A414A', trim: '#D4A24C', rubber: '#262A30', folderA: '#3B7A57', folderB: '#C95A42', led: '#FF9E2C' },
    nordic_aluminum: { body: '#DCE2E8', frame: '#AEB8C4', trim: '#6A7686', rubber: '#333942', folderA: '#2F6FD6', folderB: '#E2A63B', led: '#00E5FF' },
    studio_slate:    { body: '#464E5B', frame: '#292E36', trim: '#B8C4D0', rubber: '#1E2228', folderA: '#C93B4B', folderB: '#2E86AB', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const ledHex = resolveHex(accentColor, pal.led);
  const smoothVal = roleProfile.smoothness || 2.5;

  const trayD = 0.275;
  const trayH = 0.056;
  const wallT = 0.011;
  const footH = 0.008;
  const plinthH = 0.016;
  const tierGap = 0.088;
  const baseTierY = footH + plinthH + 0.012;
  const frameW = trayWidth + 0.044;
  const frameD = trayD + 0.024;
  const frameTopY = baseTierY + (tierCount - 1) * tierGap + trayH + 0.024;
  const postX = frameW * 0.5 - 0.011;
  const postZ = frameD * 0.5 - 0.014;
  const rPost = 0.0085;
  const rCollar = 0.0125;
  const rRivet = 0.0038;
  const trayStroke = 0.14;

  const L = strictLayout({
    trayW: trayWidth, trayD, trayH, wallT, footH, plinthH,
    tierGap, baseTierY, frameW, frameD, frameTopY,
    postX, postZ, rPost, rCollar, rRivet, trayStroke,
    tierCount, hasDocumentStack: hasDocumentStack ? 1 : 0
  });

  const matBody = makeMat('mat_tray_body', 'wood_natural', {
    color: pal.body,
    roughness: colorway === 'nordic_aluminum' ? 0.36 : 0.72,
    metalness: colorway === 'nordic_aluminum' ? 0.42 : 0.03,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matFrame = makeMat('mat_tray_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matTrim = makeMat('mat_tray_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_tray_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_tray_paper', 'primary_surface', {
    color: '#F7F2E6', roughness: 0.84, metalness: 0.01
  });
  const matEnvelope = makeMat('mat_tray_envelope', 'primary_surface', {
    color: '#E5CFA8', roughness: 0.82, metalness: 0.01
  });
  const matFolderA = makeMat('mat_tray_folder_a', 'cloth_accent', {
    color: pal.folderA, roughness: 0.76, metalness: 0.02
  });
  const matFolderB = makeMat('mat_tray_folder_b', 'cloth_accent', {
    color: pal.folderB, roughness: 0.76, metalness: 0.02
  });
  const matLed = makeMat('mat_tray_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_tray_body) {
      matByName.mat_tray_body.color.set(p.body);
      setBasePbr(matByName.mat_tray_body, {
        roughness: applied.colorway === 'nordic_aluminum' ? 0.36 : 0.72,
        metalness: applied.colorway === 'nordic_aluminum' ? 0.42 : 0.03
      });
    }
    if (matByName.mat_tray_frame) matByName.mat_tray_frame.color.set(p.frame);
    if (matByName.mat_tray_trim) matByName.mat_tray_trim.color.set(p.trim);
    if (matByName.mat_tray_rubber) matByName.mat_tray_rubber.color.set(p.rubber);
    if (matByName.mat_tray_folder_a) matByName.mat_tray_folder_a.color.set(p.folderA);
    if (matByName.mat_tray_folder_b) matByName.mat_tray_folder_b.color.set(p.folderB);
    if (matByName.mat_tray_led) {
      matByName.mat_tray_led.color.set(gHex);
      setDayEmissive(matByName.mat_tray_led, gHex, 0.20);
      setNightEmissive(matByName.mat_tray_led, gHex, 1.35);
    }
  });

  // Base plinth and anti-slip rubber feet
  const plinthGeo = makeRoundedBox(L.frameW, L.plinthH, L.frameD, 0.006, 2, smoothVal);
  const plinthMesh = markNamedPart(makeMesh('tray_base_plinth', plinthGeo, matFrame));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeRoundedBox(0.034, L.footH, 0.034, 0.003, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.frameW * 0.5 - 0.028), L.footH * 0.5, sz * (L.frameD * 0.5 - 0.028));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Four vertical riser posts with brass collars + side runner rails + top arch handles
  const postStartY = L.footH + L.plinthH * 0.5;
  const postH = L.frameTopY - postStartY;
  const postGeo = makeLatheProfile([
    [0, 0], [L.rCollar, 0], [L.rCollar, 0.012],
    [L.rPost, 0.018], [L.rPost, postH - 0.012],
    [L.rCollar * 0.92, postH - 0.005], [0, postH]
  ], 10);
  const collarGeo = makeLatheProfile([
    [0, 0], [L.rCollar, 0], [L.rCollar, 0.014], [0, 0.014]
  ], 10);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const fbTag = sz > 0 ? 'f' : 'b';
      const post = markNamedPart(makeMesh(`frame_post_${sideTag}_${fbTag}`, postGeo, matFrame));
      post.position.set(sx * L.postX, postStartY, sz * L.postZ);
      animGroup.add(post);

      const capCollar = makeMesh(`frame_cap_${sideTag}_${fbTag}`, collarGeo, matTrim);
      capCollar.position.set(sx * L.postX, L.frameTopY - 0.016, sz * L.postZ);
      animGroup.add(capCollar);
    }

    const topBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014, 0.014, L.postZ * 2 + 0.012, 0.004, 1, 2.6));
    const topBar = makeMesh(`frame_top_bar_${sideTag}`, topBarGeo, matTrim);
    topBar.position.set(sx * L.postX, L.frameTopY - 0.008, 0);
    animGroup.add(topBar);
    topBarGeo.dispose();

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016, 0.012, L.postZ * 2 + 0.006, 0.003, 1, 2.6));
    for (let t = 0; t < tierCount; t++) {
      const railY = L.baseTierY + t * L.tierGap - 0.004;
      const rail = makeMesh(`frame_rail_${sideTag}_${t + 1}`, railGeo, matFrame);
      rail.position.set(sx * (L.postX - 0.008), railY, 0);
      animGroup.add(rail);
    }
    railGeo.dispose();
  }
  postGeo.dispose();
  collarGeo.dispose();

  // Rear structural spine panel with louvers and manufacturer brass plate (back 3/4 polish)
  const spineH = L.frameTopY - (L.footH + L.plinthH) - 0.018;
  const spineCenterY = L.footH + L.plinthH + spineH * 0.5 + 0.004;
  const spineW = L.postX * 2 - 0.006;
  const spineGeo = makeRecessedPanel(spineW, spineH, 0.016, 0.018, 0.008, 0.004, { upAxis: '-z' });
  const spineMesh = markNamedPart(makeMesh('frame_back_spine', spineGeo, matFrame));
  spineMesh.position.set(0, spineCenterY, -L.postZ);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(spineW * 0.68, 0.008, 0.008, 0.002, 1, 2.4));
  for (let li = 0; li < 2; li++) {
    const louver = makeMesh(`frame_back_louver_${li + 1}`, louverGeo, matTrim);
    louver.position.set(0, spineCenterY + (li === 0 ? -0.022 : 0.022), -L.postZ - 0.007);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const backBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.018, 0.006, 0.002, 1, 2.4));
  const backBadge = makeMesh('frame_back_badge', backBadgeGeo, matTrim);
  backBadge.position.set(0, L.footH + L.plinthH + 0.024, -L.postZ - 0.009);
  animGroup.add(backBadge);
  backBadgeGeo.dispose();

  // Helper decal builders for tier labels and priority letterhead
  function makeTierLabelDecal(labelText, isInbox) {
    return makeCanvasDecal(`mat_label_${labelText.toLowerCase()}`, (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F6F1E7';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#2A3038';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = isInbox ? '#C93B4B' : '#2F6FD6';
      ctx2d.fillRect(18, 18, 22, h - 36);
      ctx2d.fillStyle = '#1E232A';
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(labelText, w * 0.55, h * 0.53, w - 76);
    }, { width: 256, height: 96, roughness: 0.36, metalness: 0.05 });
  }

  const matMemoDecal = makeCanvasDecal('mat_memo_letter_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FAF6ED';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(28, 28, w - 56, 18);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(w - 134, 62, 106, 34);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('URGENT', w - 81, 80, 96);
    ctx2d.fillStyle = '#525964';
    for (let row = 0; row < 6; row++) {
      const rw = row === 5 ? w * 0.48 : w - 64;
      ctx2d.fillRect(32, 118 + row * 28, rw, 10);
    }
  }, { width: 256, height: 320, roughness: 0.78, metalness: 0.01 });

  // Build sliding trays (OUT bottom, optional REVIEW middle, IN top)
  const tierLabels = tierCount === 3 ? ['OUT', 'HOLD', 'IN'] : ['OUT', 'IN'];
  const tierPivotNames = tierCount === 3
    ? ['drawer_bot_pivot', 'drawer_mid_pivot', 'drawer_top_pivot']
    : ['drawer_bot_pivot', 'drawer_top_pivot'];
  const tierSlideFactors = tierCount === 3 ? [0.25, 0.60, 1.0] : [0.30, 1.0];

  const innerW = L.trayW - L.wallT * 2;
  const innerD = L.trayD - L.wallT * 2;
  const sideWallGeo = makeRoundedBox(L.wallT, L.trayH, L.trayD, 0.0035, 1, smoothVal);
  const backWallGeo = makeRoundedBox(innerW + 0.004, L.trayH, L.wallT, 0.0035, 1, smoothVal);
  const floorGeo = makeRoundedBox(L.trayW - 0.004, L.wallT, L.trayD - 0.004, 0.0035, 1, smoothVal);
  const cheekW = L.trayW * 0.27;
  const frontCheekGeo = makeRoundedBox(cheekW, L.trayH * 0.88, L.wallT, 0.0035, 1, smoothVal);
  const frontScoopGeo = makeRoundedBox(L.trayW - cheekW * 2 + 0.006, L.trayH * 0.36, L.wallT - 0.002, 0.003, 1, smoothVal);
  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.026, 0.009, 0.0025, 1, 2.5));
  const ledGeo = makeRoundedBox(0.016, 0.0055, 0.005, 0.0015, 1, 2.4);
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012, 0.008, L.trayD * 0.76, 0.002, 1, 2.4));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  let botTrayOff = null;
  let topTrayOff = null;

  for (let t = 0; t < tierCount; t++) {
    const labelText = tierLabels[t];
    const pivotName = tierPivotNames[t];
    const tierY = L.baseTierY + t * L.tierGap;
    const slideRatio = openAmount * tierSlideFactors[t];

    const trayPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [0, tierY, 0], {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, L.trayStroke] },
      defaultOpenRatio: slideRatio
    }));
    const trayOff = makeOffsetGroup(trayPivot, `${pivotName}_offset`, { pos: [0, 0, slideRatio * L.trayStroke] });
    if (t === 0) botTrayOff = trayOff;
    if (t === tierCount - 1) topTrayOff = trayOff;

    const tag = `t${t + 1}`;
    const floor = markNamedPart(makeMesh(`tray_floor_${tag}`, floorGeo, matBody));
    floor.position.set(0, L.wallT * 0.5, 0);
    floor.userData.aoOccluder = false;
    trayOff.add(floor);

    for (const sx of [-1, 1]) {
      const st = sx > 0 ? 'l' : 'r';
      const wall = makeMesh(`tray_side_${tag}_${st}`, sideWallGeo, matBody);
      wall.position.set(sx * (L.trayW * 0.5 - L.wallT * 0.5), L.trayH * 0.5, 0);
      wall.userData.aoOccluder = false;
      trayOff.add(wall);

      const cheek = makeMesh(`tray_cheek_${tag}_${st}`, frontCheekGeo, matBody);
      cheek.position.set(sx * (L.trayW * 0.5 - cheekW * 0.5), L.trayH * 0.44, L.trayD * 0.5 - L.wallT * 0.5);
      cheek.userData.aoOccluder = false;
      trayOff.add(cheek);

      const shoe = makeMesh(`tray_shoe_${tag}_${st}`, shoeGeo, matTrim);
      shoe.position.set(sx * (L.trayW * 0.5 + 0.004), 0.004, 0);
      trayOff.add(shoe);

      const rivet = makeMesh(`tray_rivet_${tag}_${st}`, rivetGeo, matTrim);
      rivet.position.set(sx * (L.trayW * 0.5 - 0.016), L.trayH * 0.72, L.trayD * 0.5 + 0.002);
      trayOff.add(rivet);
    }

    const backWall = makeMesh(`tray_back_${tag}`, backWallGeo, matBody);
    backWall.position.set(0, L.trayH * 0.5, -L.trayD * 0.5 + L.wallT * 0.5);
    backWall.userData.aoOccluder = false;
    trayOff.add(backWall);

    const frontScoop = makeMesh(`tray_scoop_${tag}`, frontScoopGeo, matBody);
    frontScoop.position.set(0, L.trayH * 0.18, L.trayD * 0.5 - L.wallT * 0.5);
    frontScoop.userData.aoOccluder = false;
    trayOff.add(frontScoop);

    // Front brass label bezel + crisp typography decal + status LED pip
    const bezelX = -L.trayW * 0.5 + cheekW * 0.52;
    const bezelY = L.trayH * 0.44;
    const bezel = markNamedPart(makeMesh(`tray_label_bezel_${tag}`, bezelGeo, matTrim));
    bezel.position.set(bezelX, bezelY, L.trayD * 0.5 + 0.003);
    trayOff.add(bezel);

    const matLabelDecal = makeTierLabelDecal(labelText, labelText === 'IN');
    mountSurfaceDecal(`tray_label_decal_${tag}`, bezel, matLabelDecal, [0.076, 0.020], {
      face: '+z',
      surfaceOffset: 0.0045,
      conformToSurface: 'auto',
      parent: trayOff
    });

    const led = makeMesh(`tray_led_${tag}`, ledGeo, matLed, false);
    led.position.set(L.trayW * 0.5 - cheekW * 0.52, L.trayH * 0.44, L.trayD * 0.5 + 0.004);
    trayOff.add(led);

    // Optional document stacks, folders, memo, and brass bulldog clip
    if (hasDocumentStack) {
      const docW = innerW - 0.026;
      const docD = innerD - 0.024;
      const folderMat = t % 2 === 0 ? matFolderB : matFolderA;
      const folderH = 0.009;
      const folderGeo = makeRoundedBox(docW, folderH, docD, 0.002, 1, 2.4);
      const folder = markNamedPart(makeMesh(`tray_folder_${tag}`, folderGeo, folderMat));
      folder.position.set((rand() - 0.5) * 0.006, L.wallT + folderH * 0.5 + 0.001, -0.004);
      folder.rotation.y = (rand() - 0.5) * 0.04;
      trayOff.add(folder);
      folderGeo.dispose();

      const tabGeo = makeRoundedBox(0.058, 0.007, 0.018, 0.002, 1, 2.4);
      const tab = makeMesh(`tray_folder_tab_${tag}`, tabGeo, folderMat);
      tab.position.set(docW * 0.24 * (t % 2 === 0 ? 1 : -1), L.wallT + folderH * 0.5 + 0.001, docD * 0.5 + 0.003);
      trayOff.add(tab);
      tabGeo.dispose();

      const stackH = t === tierCount - 1 ? 0.015 : 0.011;
      const stackGeo = makeRoundedBox(docW * 0.94, stackH, docD * 0.92, 0.002, 1, 2.4);
      const stack = markNamedPart(makeMesh(`tray_paper_stack_${tag}`, stackGeo, matPaper));
      const stackTopY = L.wallT + folderH + stackH + 0.002;
      stack.position.set((rand() - 0.5) * 0.008, L.wallT + folderH + stackH * 0.5 + 0.002, 0.002);
      stack.rotation.y = (rand() - 0.5) * 0.06;
      trayOff.add(stack);
      stackGeo.dispose();

      if (t === tierCount - 1) {
        // Priority memo letterhead + brass bulldog clip on top IN stack
        mountSurfaceDecal('tray_memo_decal', stack, matMemoDecal, [docW * 0.86, docD * 0.84], {
          face: '+y',
          surfaceOffset: 0.0045,
          conformToSurface: 'auto',
          parent: trayOff
        });

        const clipBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.012, 0.018, 0.003, 1, 2.5));
        const clipBase = makeMesh('tray_paper_clip_body', clipBaseGeo, matTrim);
        clipBase.position.set(-docW * 0.34, stackTopY + 0.005, -docD * 0.32);
        clipBase.rotation.y = 0.28;
        trayOff.add(clipBase);
        clipBaseGeo.dispose();

        const wireGeo = makeTaperedTube([
          [-0.010, 0.004, -0.006], [-0.012, 0.018, -0.022],
          [0, 0.024, -0.028], [0.012, 0.018, -0.022], [0.010, 0.004, -0.006]
        ], 0.0018, 10, 6);
        const wire = makeMesh('tray_paper_clip_wire', wireGeo, matFrame);
        wire.position.copy(clipBase.position);
        wire.rotation.copy(clipBase.rotation);
        trayOff.add(wire);
        wireGeo.dispose();
      } else if (t === 0) {
        // Outgoing sealed envelope in bottom OUT tray
        const envW = Math.min(docW * 0.78, 0.21);
        const envD = Math.min(docD * 0.54, 0.115);
        const envGeo = makeRoundedBox(envW, 0.006, envD, 0.0018, 1, 2.4);
        const env = makeMesh('tray_out_envelope', envGeo, matEnvelope);
        env.position.set(0.012, stackTopY + 0.003, 0.018);
        env.rotation.y = -0.09;
        trayOff.add(env);
        envGeo.dispose();

        const rSeal = 0.008;
        const sealGeo = new THREE.CylinderGeometry(rSeal, rSeal, 0.003, 10);
        const seal = makeMesh('tray_out_envelope_seal', sealGeo, matFolderA);
        seal.position.set(0.012, stackTopY + 0.007, 0.018);
        trayOff.add(seal);
        sealGeo.dispose();
      }
    }
  }

  sideWallGeo.dispose();
  backWallGeo.dispose();
  floorGeo.dispose();
  frontCheekGeo.dispose();
  frontScoopGeo.dispose();
  bezelGeo.dispose();
  ledGeo.dispose();
  shoeGeo.dispose();
  rivetGeo.dispose();

  // Sockets & Analytical Collider
  addSocket('top_stack', topTrayOff, [0, L.trayH + 0.004, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', topTrayOff, [0, L.wallT + 0.016, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', botTrayOff, [0, L.wallT + 0.016, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_letter_tray_body',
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