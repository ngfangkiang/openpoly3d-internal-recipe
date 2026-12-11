// Asset: office_letter_tray | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Tiered desktop letter tray with prismatic sliding tiers, paper stacks, folders & side pen caddy.

export const meta = {
  id: 'office_letter_tray',
  name: 'Tiered Office Letter Tray',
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
  affordances: ['placeable_surface', 'openable_drawer', 'document_storage', 'customizable_colorway'],
  sceneTags: ['office', 'letter_tray', 'organizer', 'desk_prop', 'stationery', 'paper'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top tray surface for stacking notebooks, small desk props, or incoming mail',
    interior_socket: 'Inside the top sliding letter tray for documents, folders, or pickups',
    slot_1: 'Side pen caddy slot for stationery or small desktop tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'nordic_birch', 'matte_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tierCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasDocuments: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut 3-Tier Tray',
      values: { colorway: 'walnut_brass', accentColor: '', tierCount: 3, hasDocuments: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 2-Tier Empty',
      values: { colorway: 'nordic_birch', accentColor: '', tierCount: 2, hasDocuments: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Executive 4-Tier Cascade',
      values: { colorway: 'matte_slate', accentColor: '', tierCount: 4, hasDocuments: true, openAmount: 0.7, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Late Shift Status Glow',
      values: { colorway: 'matte_slate', accentColor: '#00E5FF', tierCount: 3, hasDocuments: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Nordic 4-Tier Clean',
      values: { colorway: 'nordic_birch', accentColor: '#FF9E2C', tierCount: 4, hasDocuments: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'office_desk_organizer',
    'desktop_stapler',
    'office_desk_lamp',
    'executive_monitor_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'nordic_birch', 'matte_slate'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tierCount = clampInt(options.tierCount, 2, 4, 3);
  const hasDocuments = options.hasDocuments !== undefined ? Boolean(options.hasDocuments) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, tierCount, hasDocuments, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'ergonomic_furniture',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    walnut_brass: {
      body: '#7D512E',
      frame: '#2F353F',
      metal: '#D4A24C',
      folder: '#3B8C5A',
      note: '#FFE066',
      glow: '#FF9E2C'
    },
    nordic_birch: {
      body: '#D9BC94',
      frame: '#495260',
      metal: '#B8C4D0',
      folder: '#2F6FD6',
      note: '#FF8A80',
      glow: '#00E5FF'
    },
    matte_slate: {
      body: '#414956',
      frame: '#232831',
      metal: '#C4CFD9',
      folder: '#C93B4B',
      note: '#FFD166',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const trayW = 0.276 * S;
  const trayD = 0.356 * S;
  const trayH = 0.056 * S;
  const trayWall = 0.015 * S;
  const tierStepY = 0.092 * S;
  const footH = 0.014 * S;
  const plinthH = 0.018 * S;
  const plinthW = trayW + 0.044 * S;
  const plinthD = trayD + 0.022 * S;
  const frameThick = 0.016 * S;
  const totalH = footH + plinthH + tierCount * tierStepY + 0.016 * S;
  const slideStroke = 0.165 * S;
  const smooth = roleProfile.smoothness || 2.45;
  const rFoot = 0.014 * S;
  const rRod = 0.0075 * S;
  const rRivet = 0.006 * S;
  const rLed = 0.005 * S;
  const caddyW = 0.064 * S;
  const caddyH = 0.092 * S;
  const caddyD = 0.064 * S;

  const L = strictLayout({
    S, tierCount, trayW, trayD, trayH, trayWall, tierStepY,
    footH, plinthH, plinthW, plinthD, frameThick, totalH, slideStroke,
    smooth, rFoot, rRod, rRivet, rLed, caddyW, caddyH, caddyD
  });

  const matBody = makeMat('mat_tray_body', 'wood_natural', {
    color: pal.body, roughness: 0.72, metalness: 0.03
  });
  const matFrame = makeMat('mat_tray_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.44, metalness: 0.24, hdrMetalness: 0.55
  });
  const matMetal = makeMat('mat_tray_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_tray_rubber', 'secondary_trim', {
    color: '#262A30', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_tray_paper', 'primary_surface', {
    color: '#F7F3E8', roughness: 0.88, metalness: 0.0
  });
  const matFolder = makeMat('mat_tray_folder', 'cloth_accent', {
    color: pal.folder, roughness: 0.76, metalness: 0.02
  });
  const matNote = makeMat('mat_tray_note', 'primary_surface', {
    color: pal.note, roughness: 0.84, metalness: 0.0
  });
  const matLed = makeMat('mat_tray_led', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tray_body) matByName.mat_tray_body.color.set(p.body);
    if (matByName.mat_tray_frame) matByName.mat_tray_frame.color.set(p.frame);
    if (matByName.mat_tray_metal) matByName.mat_tray_metal.color.set(p.metal);
    if (matByName.mat_tray_folder) matByName.mat_tray_folder.color.set(p.folder);
    if (matByName.mat_tray_note) matByName.mat_tray_note.color.set(p.note);
    if (matByName.mat_tray_led) {
      matByName.mat_tray_led.color.set(g);
      setDayEmissive(matByName.mat_tray_led, g, 0.16);
      setNightEmissive(matByName.mat_tray_led, g, 1.45);
    }
  });

  // Base plinth and 4 non-slip feet with metal collar rings
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.007 * S, 2, L.smooth));
  const plinthMesh = markNamedPart(makeMesh('tray_base_plinth', plinthGeo, matFrame));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.85, 0],
    [L.rFoot, L.footH * 0.45],
    [L.rFoot * 0.92, L.footH + 0.004 * S],
    [0, L.footH + 0.004 * S]
  ], 10);
  const footCollarGeo = makeLatheProfile([
    [0, L.footH * 0.55],
    [L.rFoot * 1.08, L.footH * 0.55],
    [L.rFoot * 1.08, L.footH + 0.004 * S],
    [0, L.footH + 0.004 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.plinthW * 0.5 - 0.032 * S);
      const fz = sz * (L.plinthD * 0.5 - 0.036 * S);
      const foot = makeMesh(`tray_foot_${tag}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      const collar = makeMesh(`tray_foot_collar_${tag}`, footCollarGeo, matMetal);
      collar.position.set(fx, 0, fz);
      animGroup.add(foot, collar);
    }
  }
  footGeo.dispose();
  footCollarGeo.dispose();

  // Side structural frame uprights & vertical brushed metal support rods
  const uprightH = L.totalH - L.footH - L.plinthH * 0.5;
  const uprightY = L.footH + L.plinthH * 0.5 + uprightH * 0.5;
  const sideX = L.trayW * 0.5 + L.frameThick * 0.5 + 0.004 * S;
  const uprightGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameThick, uprightH, L.trayD * 0.84, 0.006 * S, 2, L.smooth));
  const capBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameThick + 0.008 * S, 0.014 * S, L.trayD * 0.88, 0.005 * S, 1, L.smooth));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const up = markNamedPart(makeMesh(`frame_upright_${tag}`, uprightGeo, matFrame));
    up.position.set(sx * sideX, uprightY, -0.012 * S);
    const cap = makeMesh(`frame_top_cap_${tag}`, capBarGeo, matMetal);
    cap.position.set(sx * sideX, L.totalH + 0.004 * S, -0.012 * S);
    animGroup.add(up, cap);

    for (const [ri, rz] of [['f', L.trayD * 0.34], ['b', -L.trayD * 0.38]]) {
      makeStrutBetween(
        `frame_rod_${tag}_${ri}`,
        [sx * (sideX + 0.003 * S), L.footH + L.plinthH * 0.6, rz],
        [sx * (sideX + 0.003 * S), L.totalH + 0.002 * S, rz],
        L.rRod,
        matMetal,
        { parent: animGroup, embed: 0.006 * S }
      );
    }
  }
  uprightGeo.dispose();
  capBarGeo.dispose();

  // Rear structural spine plate, cross brace & rivets (back_34 polish)
  const backW = L.trayW + 0.012 * S;
  const backH = uprightH - 0.012 * S;
  const backZ = -L.trayD * 0.5 - 0.002 * S;
  const backGeo = makeRecessedPanel(backW, backH, 0.018 * S, 0.022 * S, 0.009 * S, 0.005 * S);
  const backPanel = markNamedPart(makeMesh('frame_rear_spine', backGeo, matFrame));
  backPanel.rotation.y = Math.PI;
  backPanel.position.set(0, uprightY, backZ);
  animGroup.add(backPanel);
  backGeo.dispose();

  makeStrutBetween(
    'frame_rear_brace',
    [-sideX + 0.004 * S, uprightY + backH * 0.28, backZ - 0.006 * S],
    [sideX - 0.004 * S, uprightY + backH * 0.28, backZ - 0.006 * S],
    0.007 * S,
    matMetal,
    { parent: animGroup, embed: 0.008 * S }
  );

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rv = makeMesh(`rear_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matMetal);
      rv.position.set(sx * (backW * 0.5 - 0.016 * S), uprightY + sy * (backH * 0.5 - 0.018 * S), backZ - 0.009 * S);
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  // Asymmetric side-mounted pen & clip caddy on right (-X) upright
  const caddyX = -(sideX + L.frameThick * 0.5 + L.caddyW * 0.5 + 0.006 * S);
  const caddyY = L.footH + L.plinthH + L.caddyH * 0.5 + 0.022 * S;
  const caddyZ = 0.02 * S;
  const caddyGeo = makeRecessedPanel(L.caddyW, L.caddyH, L.caddyD, 0.009 * S, L.caddyH * 0.80, 0.005 * S, { upAxis: '+y' });
  const caddyMesh = markNamedPart(makeMesh('side_pen_caddy', caddyGeo, matBody));
  caddyMesh.position.set(caddyX, caddyY, caddyZ);
  const caddyBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, 0.036 * S, 0.004 * S, 1, 2.6));
  const caddyBracket = makeMesh('side_caddy_bracket', caddyBracketGeo, matMetal);
  caddyBracket.position.set(-(sideX + L.frameThick * 0.5 + 0.004 * S), caddyY + 0.016 * S, caddyZ);
  animGroup.add(caddyMesh, caddyBracket);
  caddyGeo.dispose();
  caddyBracketGeo.dispose();

  // Tilted fountain pen inside the side caddy
  const penGeo = makeLatheProfile([
    [0, 0],
    [0.0025 * S, 0.012 * S],
    [0.0065 * S, 0.032 * S],
    [0.0072 * S, 0.118 * S],
    [0.0055 * S, 0.132 * S],
    [0, 0.135 * S]
  ], 10);
  const penMesh = makeMesh('caddy_fountain_pen', penGeo, matFrame);
  penMesh.position.set(caddyX + 0.006 * S, caddyY - L.caddyH * 0.34, caddyZ - 0.005 * S);
  penMesh.rotation.set(0.14, 0.25, -0.18);
  const penRingGeo = makeLatheProfile([
    [0, 0.078 * S],
    [0.0080 * S, 0.078 * S],
    [0.0080 * S, 0.088 * S],
    [0, 0.088 * S]
  ], 10);
  const penRing = makeMesh('caddy_pen_band', penRingGeo, matMetal);
  penRing.position.copy(penMesh.position);
  penRing.rotation.copy(penMesh.rotation);
  animGroup.add(penMesh, penRing);
  penGeo.dispose();
  penRingGeo.dispose();

  // Tiered prismatic sliding trays
  const TIER_LABELS = ['ARCHIVE', 'PENDING', 'INBOX', 'URGENT'];
  const trayBoxGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayWall, L.trayH * 0.78, 0.006 * S, { upAxis: '+y' });
  const guideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.012 * S, L.trayD * 0.78, 0.003 * S, 1, 2.6));
  const pullHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.013 * S, 0.016 * S, 0.004 * S, 1, 2.5));
  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.028 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  const ledGeo = new THREE.SphereGeometry(L.rLed, 8, 6);
  const paperGeo = makeRoundedBox(L.trayW - 0.046 * S, 0.007 * S, L.trayD - 0.056 * S, 0.002 * S, 1, 2.4);
  const folderGeo = makeRoundedBox(L.trayW - 0.038 * S, 0.006 * S, L.trayD - 0.048 * S, 0.002 * S, 1, 2.4);
  const tabGeo = makeRoundedBox(0.058 * S, 0.006 * S, 0.020 * S, 0.002 * S, 1, 2.4);

  let topTrayOffset = null;
  let topPaperMesh = null;

  for (let i = 0; i < L.tierCount; i++) {
    const tierNum = i + 1;
    const isTop = i === L.tierCount - 1;
    const tierBaseY = L.footH + L.plinthH + 0.012 * S + i * L.tierStepY;
    const tierCenterY = tierBaseY + L.trayH * 0.5;
    const slideFactor = L.tierCount > 1 ? 0.22 + 0.78 * (i / (L.tierCount - 1)) : 1.0;
    const tierSlide = openAmount * L.slideStroke * slideFactor;

    // Stationary side guide rails mounted on frame uprights
    for (const sx of [-1, 1]) {
      const rail = makeMesh(`tray_rail_${tierNum}_${sx > 0 ? 'l' : 'r'}`, guideRailGeo, matMetal);
      rail.position.set(sx * (sideX - L.frameThick * 0.5), tierBaseY - 0.002 * S, -0.012 * S);
      animGroup.add(rail);
    }

    // Zeroed prismatic slide pivot for this tier
    const tierPivot = markNamedPart(mountPivotAtLocal(`drawer_tier_${tierNum}_pivot`, animGroup, [0, tierCenterY, 0], {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, L.slideStroke] },
      defaultOpenRatio: openAmount * slideFactor
    }));
    const tierOff = makeOffsetGroup(tierPivot, `drawer_tier_${tierNum}_offset`, { pos: [0, 0, tierSlide] });
    if (isTop) topTrayOffset = tierOff;

    const trayMesh = markNamedPart(makeMesh(`letter_tray_tier_${tierNum}`, trayBoxGeo, matBody));
    tierOff.add(trayMesh);

    const pull = makeMesh(`tray_pull_${tierNum}`, pullHandleGeo, matMetal);
    pull.position.set(-0.068 * S, 0.004 * S, L.trayD * 0.5 + 0.008 * S);
    tierOff.add(pull);

    const bezel = makeMesh(`tray_label_bezel_${tierNum}`, bezelGeo, matMetal);
    bezel.position.set(0.056 * S, 0.002 * S, L.trayD * 0.5 + 0.006 * S);
    tierOff.add(bezel);

    const labelText = TIER_LABELS[Math.min(i + (4 - L.tierCount), TIER_LABELS.length - 1)];
    const matLabelDecal = makeCanvasDecal(`mat_tray_label_${tierNum}`, (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F7F3E8';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#3A414A';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#232831';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(labelText, w * 0.5, h * 0.52, w - 32);
    }, { width: 256, height: 96, roughness: 0.52, metalness: 0.02 });
    mountSurfaceDecal(`tray_label_decal_${tierNum}`, bezel, matLabelDecal, [0.082 * S, 0.021 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: tierOff
    });

    const led = makeMesh(`tray_status_led_${tierNum}`, ledGeo, matLed, false);
    led.position.set(0.114 * S, 0.002 * S, L.trayD * 0.5 + 0.006 * S);
    tierOff.add(led);

    if (hasDocuments) {
      const innerFloorY = -L.trayH * 0.5 + L.trayH * 0.22;
      const folderMesh = makeMesh(`tray_folder_${tierNum}`, folderGeo, matFolder);
      folderMesh.position.set(0, innerFloorY + 0.004 * S, -0.004 * S);
      folderMesh.rotation.y = (rand() - 0.5) * 0.04;
      tierOff.add(folderMesh);

      const tabX = ((i % 3) - 1) * 0.062 * S;
      const tabMesh = makeMesh(`tray_folder_tab_${tierNum}`, tabGeo, matFolder);
      tabMesh.position.set(tabX, innerFloorY + 0.004 * S, L.trayD * 0.5 - 0.028 * S);
      tierOff.add(tabMesh);

      const sheet1 = makeMesh(`tray_paper_low_${tierNum}`, paperGeo, matPaper);
      sheet1.position.set((rand() - 0.5) * 0.006 * S, innerFloorY + 0.012 * S, 0.002 * S);
      sheet1.rotation.y = (rand() - 0.5) * 0.05;
      const sheet2 = makeMesh(`tray_paper_top_${tierNum}`, paperGeo, matPaper);
      sheet2.position.set((rand() - 0.5) * 0.006 * S, innerFloorY + 0.020 * S, 0.004 * S);
      sheet2.rotation.y = (rand() - 0.5) * 0.06;
      tierOff.add(sheet1, sheet2);

      if (isTop) {
        topPaperMesh = sheet2;
        const stickyGeo = makeRoundedBox(0.058 * S, 0.003 * S, 0.058 * S, 0.001 * S, 1, 2.4);
        const sticky = makeMesh('tray_sticky_note', stickyGeo, matNote);
        sticky.position.set(0.052 * S, innerFloorY + 0.026 * S, 0.068 * S);
        sticky.rotation.y = 0.14;
        tierOff.add(sticky);
        stickyGeo.dispose();

        const weightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.014 * S, 0.026 * S, 0.004 * S, 2, 2.6));
        const paperweight = markNamedPart(makeMesh('tray_brass_paperweight', weightGeo, matMetal));
        paperweight.position.set(-0.024 * S, innerFloorY + 0.031 * S, -0.052 * S);
        paperweight.rotation.y = -0.08;
        tierOff.add(paperweight);
        weightGeo.dispose();
      }
    }
  }

  trayBoxGeo.dispose();
  guideRailGeo.dispose();
  pullHandleGeo.dispose();
  bezelGeo.dispose();
  ledGeo.dispose();
  paperGeo.dispose();
  folderGeo.dispose();
  tabGeo.dispose();

  // Top-down printed memo decal on the top tray's document
  if (hasDocuments && topPaperMesh && topTrayOffset) {
    const matDocDecal = makeCanvasDecal('mat_memo_doc_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F7F3E8';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#2F6FD6';
      ctx2d.fillRect(24, 24, w - 48, 22);
      ctx2d.fillStyle = '#3A414A';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('MEMO // Q4 BRIEF', 28, 72, w - 56);
      ctx2d.fillStyle = '#9AA3AF';
      for (let row = 0; row < 6; row++) {
        const lineW = row === 5 ? (w - 96) * 0.65 : w - 56;
        ctx2d.fillRect(28, 96 + row * 24, lineW, 8);
      }
    }, { width: 256, height: 256, roughness: 0.86, metalness: 0.0 });
    mountSurfaceDecal('top_memo_decal', topPaperMesh, matDocDecal, [0.16 * S, 0.18 * S], {
      face: '+y',
      offsetUV: [-0.012 * S, 0.02 * S],
      surfaceOffset: 0.0045 * S,
      parent: topTrayOffset
    });
  }

  // Strongly-bound sockets & physics collider
  const socketHost = topTrayOffset || animGroup;
  addSocket('interior_socket', socketHost, [0, 0.004 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', socketHost, [0, L.trayH * 0.5 + 0.004 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [caddyX, caddyY + L.caddyH * 0.35, caddyZ], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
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