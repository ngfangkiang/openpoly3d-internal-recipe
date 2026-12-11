// Asset: desktop_mail_tray | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Tiered desktop mail organizer with prismatic sliding trays, felt liners, label plates, and mail stack.
export const meta = {
  id: 'desktop_mail_tray',
  name: 'Desktop Mail Tray',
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
  sceneTags: ['office', 'mail_tray', 'inbox', 'organizer', 'desk_prop', 'stationery', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top tray bed for stacking envelopes, folders, or small desk props',
    interior_socket: 'Primary active tray cavity for mail, stationery, or pickups',
    slot_1: 'Bottom tier tray interior slot',
    slot_2: 'Upper tier tray interior slot'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'studio_aluminum', 'sage_enamel']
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
    trayTiers: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasMailStack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.15,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut 2-Tier Inbox',
      values: { colorway: 'walnut_brass', accentColor: '', trayWidth: 0.34, trayTiers: 2, hasMailStack: true, openAmount: 0.15, nightMode: false }
    },
    compact_min: {
      label: 'Single Empty Aluminum Tray',
      values: { colorway: 'studio_aluminum', accentColor: '', trayWidth: 0.28, trayTiers: 1, hasMailStack: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Executive 3-Tier Mail Tower',
      values: { colorway: 'walnut_brass', accentColor: '', trayWidth: 0.42, trayTiers: 3, hasMailStack: true, openAmount: 0.65, nightMode: false }
    },
    night_or_state: {
      label: 'Late-Night Priority Inbox',
      values: { colorway: 'studio_aluminum', accentColor: '#00E5FF', trayWidth: 0.36, trayTiers: 2, hasMailStack: true, openAmount: 0.55, nightMode: true }
    },
    alt_silhouette: {
      label: 'Sage 3-Tier Empty Organizer',
      values: { colorway: 'sage_enamel', accentColor: '#FF9E2C', trayWidth: 0.38, trayTiers: 3, hasMailStack: false, openAmount: 0.35, nightMode: false }
    }
  },
  relatedAssets: [
    'desk_pen_cup',
    'vintage_desk_lamp',
    'desktop_monitor_stand',
    'office_stapler_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'studio_aluminum', 'sage_enamel'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.28, 0.42, 0.34);
  const trayTiers = clampInt(options.trayTiers, 1, 3, 2);
  const hasMailStack = options.hasMailStack !== undefined ? Boolean(options.hasMailStack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.15);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, trayWidth, trayTiers, hasMailStack, openAmount, nightMode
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
    walnut_brass:    { primary: '#7A4F2B', metal: '#D4A24C', frame: '#2E343E', liner: '#365246', folder: '#D8B173', paper: '#FBF6EC', seal: '#C93B4B', led: '#FF9E2C', isMetalPrimary: false },
    studio_aluminum: { primary: '#BFC8D2', metal: '#8F9AA6', frame: '#2A303A', liner: '#384659', folder: '#C8A56E', paper: '#F7F9FC', seal: '#2F6FD6', led: '#00E5FF', isMetalPrimary: true },
    sage_enamel:     { primary: '#5E7C6E', metal: '#D4A24C', frame: '#333B38', liner: '#D9C7A3', folder: '#C99862', paper: '#FFF8EE', seal: '#C93B4B', led: '#FF9E2C', isMetalPrimary: false }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = 1.0;
  const railW = 0.018 * S;
  const frameThick = 0.015 * S;
  const footH = 0.016 * S;
  const trayD = 0.26 * S;
  const frameW = trayWidth * S + railW * 2 + 0.010 * S;
  const frameD = trayD + 0.026 * S;
  const trayW = frameW - railW * 2 - 0.010 * S;
  const wallT = 0.012 * S;
  const floorT = 0.010 * S;
  const wallH = 0.056 * S;
  const trayInnerW = trayW - wallT * 2;
  const trayInnerD = trayD - wallT * 2;
  const tierStepY = 0.098 * S;
  const slideStroke = 0.145 * S;
  const totalFrameH = footH + frameThick + (trayTiers - 1) * tierStepY + wallH + 0.026 * S;
  const rPost = 0.0075 * S;
  const rFoot = 0.013 * S;
  const rPen = 0.0055 * S;
  const rSeal = 0.011 * S;

  const L = strictLayout({
    S, railW, frameThick, footH, trayD, frameW, frameD, trayW, wallT, floorT, wallH,
    trayInnerW, trayInnerD, tierStepY, slideStroke, totalFrameH,
    rPost, rFoot, rPen, rSeal, trayTiers, hasMailStack
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matPrimary = makeMat('mat_tray_primary', pal.isMetalPrimary ? 'primary_surface' : 'wood_natural', {
    color: pal.primary,
    roughness: pal.isMetalPrimary ? 0.30 : 0.72,
    metalness: pal.isMetalPrimary ? 0.54 : 0.03,
    hdrMetalness: pal.isMetalPrimary ? 0.86 : 0.03
  });
  const matMetal = makeMat('mat_tray_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFrame = makeMat('mat_tray_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82
  });
  const matLiner = makeMat('mat_tray_liner', 'cloth_accent', {
    color: pal.liner, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matRubber = makeMat('mat_tray_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matFolder = makeMat('mat_mail_folder', 'secondary_trim', {
    color: pal.folder, roughness: 0.80, metalness: 0.0, microKind: 'cloth'
  });
  const matPaper = makeMat('mat_mail_paper', 'primary_surface', {
    color: pal.paper, roughness: 0.84, metalness: 0.0
  });
  const matSeal = makeMat('mat_mail_seal', 'cloth_accent', {
    color: pal.seal, roughness: 0.42, metalness: 0.08
  });
  const matLed = makeMat('mat_tray_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_tray_primary) {
      matByName.mat_tray_primary.color.set(p.primary);
      setBasePbr(matByName.mat_tray_primary, {
        roughness: p.isMetalPrimary ? 0.30 : 0.72,
        metalness: p.isMetalPrimary ? 0.54 : 0.03,
        hdrMetalness: p.isMetalPrimary ? 0.86 : 0.03
      });
    }
    if (matByName.mat_tray_metal) matByName.mat_tray_metal.color.set(p.metal);
    if (matByName.mat_tray_frame) matByName.mat_tray_frame.color.set(p.frame);
    if (matByName.mat_tray_liner) matByName.mat_tray_liner.color.set(p.liner);
    if (matByName.mat_mail_folder) matByName.mat_mail_folder.color.set(p.folder);
    if (matByName.mat_mail_paper) matByName.mat_mail_paper.color.set(p.paper);
    if (matByName.mat_mail_seal) matByName.mat_mail_seal.color.set(p.seal);
    if (matByName.mat_tray_led) {
      matByName.mat_tray_led.color.set(gHex);
      setDayEmissive(matByName.mat_tray_led, gHex, 0.20);
      setNightEmissive(matByName.mat_tray_led, gHex, 1.45);
    }
  });

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, L.footH * 0.45],
    [L.rFoot * 0.82, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ], 12);
  const footCollarGeo = makeLatheProfile([
    [0, L.footH * 0.55], [L.rFoot * 1.06, L.footH * 0.55],
    [L.rFoot * 1.04, L.footH + 0.002 * S], [0, L.footH + 0.002 * S]
  ], 12);
  const finialGeo = makeLatheProfile([
    [0, 0], [L.rPost * 1.32, 0], [L.rPost * 1.38, 0.006 * S],
    [L.rPost * 0.92, 0.015 * S], [0, 0.018 * S]
  ], 12);
  const collarGeo = makeLatheProfile([
    [0, -0.007 * S], [L.rPost * 1.42, -0.007 * S],
    [L.rPost * 1.42, 0.007 * S], [0, 0.007 * S]
  ], 10);

  const postX = L.frameW * 0.5 - L.railW * 0.5;
  const postZ = L.frameD * 0.5 - L.railW * 0.5;

  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    const sideRail = markNamedPart(makeMesh(
      `frame_base_rail_${sTag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.frameThick, L.frameD, 0.004 * S, 2, smooth)),
      matFrame
    ));
    sideRail.position.set(sx * postX, L.footH + L.frameThick * 0.5, 0);
    animGroup.add(sideRail);

    makeStrutBetween(
      `frame_top_arch_${sTag}`,
      [sx * postX, L.totalFrameH, -postZ],
      [sx * postX, L.totalFrameH, postZ],
      L.rPost * 0.92, matMetal, { parent: animGroup, embed: 0.006 * S, radialSeg: 10 }
    );

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const foot = makeMesh(`tray_foot_${sTag}_${zTag}`, footGeo, matRubber);
      foot.position.set(sx * postX, 0, sz * postZ);
      const fCollar = makeMesh(`tray_foot_collar_${sTag}_${zTag}`, footCollarGeo, matMetal);
      fCollar.position.set(sx * postX, 0, sz * postZ);
      animGroup.add(foot, fCollar);

      makeStrutBetween(
        `frame_post_${sTag}_${zTag}`,
        [sx * postX, L.footH + L.frameThick * 0.5, sz * postZ],
        [sx * postX, L.totalFrameH, sz * postZ],
        L.rPost, matMetal, { parent: animGroup, embed: 0.008 * S, radialSeg: 10 }
      );

      const finial = makeMesh(`frame_finial_${sTag}_${zTag}`, finialGeo, matMetal);
      finial.position.set(sx * postX, L.totalFrameH, sz * postZ);
      animGroup.add(finial);
    }
  }
  footGeo.dispose(); footCollarGeo.dispose(); finialGeo.dispose();

  const backBaseRail = makeMesh(
    'frame_base_rail_back',
    bakeConvexEdgeHighlight(makeRoundedBox(L.frameW - L.railW * 2, L.frameThick, L.railW, 0.003 * S, 2, smooth)),
    matFrame
  );
  backBaseRail.position.set(0, L.footH + L.frameThick * 0.5, -postZ);
  const frontBaseTie = makeMesh(
    'frame_base_tie_front',
    bakeConvexEdgeHighlight(makeRoundedBox(L.frameW - L.railW * 2, L.frameThick * 0.72, L.railW * 0.75, 0.003 * S, 1, smooth)),
    matFrame
  );
  frontBaseTie.position.set(0, L.footH + L.frameThick * 0.38, postZ);
  animGroup.add(backBaseRail, frontBaseTie);

  makeStrutBetween(
    'frame_top_crossbar_back',
    [-postX, L.totalFrameH, -postZ],
    [postX, L.totalFrameH, -postZ],
    L.rPost * 0.90, matMetal, { parent: animGroup, embed: 0.006 * S, radialSeg: 10 }
  );

  const spineH = Math.max(0.055 * S, L.totalFrameH - (L.footH + L.frameThick) - 0.010 * S);
  const rearSpine = markNamedPart(makeMesh(
    'frame_rear_spine',
    makeRecessedPanel(L.frameW * 0.66, spineH, 0.014 * S, 0.016 * S, 0.006 * S, 0.003 * S, { upAxis: '-z' }),
    matFrame
  ));
  rearSpine.position.set(0, L.footH + L.frameThick + spineH * 0.5, -postZ);
  animGroup.add(rearSpine);

  const rearPlaque = makeMesh(
    'frame_rear_plaque',
    bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.024 * S, 0.006 * S, 0.002 * S, 1, 2.8)),
    matMetal
  );
  mountOnBounds(rearPlaque, rearSpine, '-z', 0.001 * S, [0, 0, 0], animGroup);

  const matRearDecal = makeCanvasDecal('mat_rear_maker_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2418';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#F3D68A';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STUDIO SERIES', w * 0.5, h * 0.5, w - 24);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.30 });
  mountSurfaceDecal('frame_rear_plaque_decal', rearPlaque, matRearDecal, [0.072 * S, 0.018 * S], {
    face: '-z', surfaceOffset: 0.0025 * S, parent: animGroup
  });

  const ledHousing = markNamedPart(makeMesh(
    'mail_status_housing',
    bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.026 * S, 0.020 * S, 0.004 * S, 2, smooth)),
    matFrame
  ));
  ledHousing.position.set(-postX, L.totalFrameH - 0.018 * S, postZ + 0.004 * S);
  const ledLens = makeMesh(
    'mail_status_led',
    makeRoundedBox(0.014 * S, 0.008 * S, 0.006 * S, 0.002 * S, 1, 2.4),
    matLed, false
  );
  ledLens.position.set(-postX, L.totalFrameH - 0.018 * S, postZ + 0.013 * S);
  animGroup.add(ledHousing, ledLens);

  const scoopHw = L.trayInnerW * 0.5;
  const scoopW = L.trayInnerW * 0.24;
  const scoopY = L.wallH * 0.50;
  const frontScoopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-scoopHw, 0], [scoopHw, 0], [scoopHw, L.wallH],
    [scoopW, L.wallH], [scoopW * 0.65, scoopY], [-scoopW * 0.65, scoopY], [-scoopW, L.wallH],
    [-scoopHw, L.wallH]
  ], L.wallT, 0.0025 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }));

  const floorGeo = makeRoundedBox(L.trayInnerW, L.floorT, L.trayD, 0.0025 * S, 1, smooth);
  const sideWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, L.wallH, L.trayD, 0.003 * S, 2, smooth));
  const backWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayInnerW, L.wallH, L.wallT, 0.003 * S, 2, smooth));
  const linerGeo = makeRoundedBox(L.trayInnerW - 0.014 * S, 0.004 * S, L.trayInnerD - 0.014 * S, 0.0015 * S, 1, 2.6);
  const guideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.012 * S, L.frameD - L.railW * 1.4, 0.0025 * S, 1, 2.6));
  const labelFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.020 * S, 0.007 * S, 0.002 * S, 1, 2.8));
  const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.008 * S, 0.012 * S, 0.0025 * S, 1, 2.6));

  const tierLabels = ['INBOX', 'PRIORITY', 'ARCHIVE'];
  let topTrayOff = animGroup;
  let primaryTrayOff = animGroup;
  let topTierBaseY = L.footH + L.frameThick;

  for (let t = 0; t < L.trayTiers; t++) {
    const tierIdx = t + 1;
    const tierBaseY = L.footH + L.frameThick + 0.008 * S + t * L.tierStepY;
    topTierBaseY = tierBaseY;

    for (const sx of [-1, 1]) {
      const sTag = sx > 0 ? 'l' : 'r';
      const guide = makeMesh(`tier_${tierIdx}_guide_${sTag}`, guideRailGeo, matFrame);
      guide.position.set(sx * (L.frameW * 0.5 - L.railW - 0.005 * S), tierBaseY - 0.004 * S, 0);
      animGroup.add(guide);
      for (const sz of [-1, 1]) {
        const collar = makeMesh(`tier_${tierIdx}_collar_${sTag}_${sz > 0 ? 'f' : 'b'}`, collarGeo, matMetal);
        collar.position.set(sx * postX, tierBaseY, sz * postZ);
        animGroup.add(collar);
      }
    }

    const cascadeFactor = L.trayTiers === 1 ? 1.0 : (1.0 - 0.36 * t);
    const slideZ = openAmount * L.slideStroke * cascadeFactor;

    const trayPivot = markNamedPart(mountPivotAtLocal(`drawer_tier_${tierIdx}_pivot`, animGroup, [0, tierBaseY, 0], {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, L.slideStroke] },
      defaultOpenRatio: openAmount
    }));
    const trayOff = makeOffsetGroup(trayPivot, `drawer_tier_${tierIdx}_offset`, { pos: [0, 0, slideZ] });
    if (t === 0) primaryTrayOff = trayOff;
    if (t === L.trayTiers - 1) topTrayOff = trayOff;

    const floorMesh = markNamedPart(makeMesh(`tray_${tierIdx}_floor`, floorGeo, matPrimary));
    floorMesh.position.set(0, L.floorT * 0.5, 0);
    const wallL = makeMesh(`tray_${tierIdx}_wall_l`, sideWallGeo, matPrimary);
    wallL.position.set(L.trayW * 0.5 - L.wallT * 0.5, L.wallH * 0.5, 0);
    const wallR = makeMesh(`tray_${tierIdx}_wall_r`, sideWallGeo, matPrimary);
    wallR.position.set(-(L.trayW * 0.5 - L.wallT * 0.5), L.wallH * 0.5, 0);
    const wallBack = makeMesh(`tray_${tierIdx}_wall_back`, backWallGeo, matPrimary);
    wallBack.position.set(0, L.wallH * 0.5, -L.trayD * 0.5 + L.wallT * 0.5);
    const wallFront = markNamedPart(makeMesh(`tray_${tierIdx}_wall_front`, frontScoopGeo, matPrimary));
    wallFront.position.set(0, 0, L.trayD * 0.5 - L.wallT * 0.5);
    const linerMesh = makeMesh(`tray_${tierIdx}_liner`, linerGeo, matLiner);
    linerMesh.position.set(0, L.floorT + 0.002 * S, 0);

    const labelFrame = makeMesh(`tray_${tierIdx}_label_frame`, labelFrameGeo, matMetal);
    labelFrame.position.set(0, 0.015 * S, L.trayD * 0.5 + 0.0025 * S);
    const pullBar = makeMesh(`tray_${tierIdx}_pull`, pullGeo, matMetal);
    pullBar.position.set(0, L.wallH * 0.50 - 0.004 * S, L.trayD * 0.5 + 0.003 * S);

    trayOff.add(floorMesh, wallL, wallR, wallBack, wallFront, linerMesh, labelFrame, pullBar);

    const labelText = tierLabels[t] || `TIER ${tierIdx}`;
    const matLabelDecal = makeCanvasDecal(`mat_tray_label_${tierIdx}`, (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F7F1E3';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#A6833C';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(4, 4, w - 8, h - 8);
      ctx2d.fillStyle = '#2A2F38';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(labelText, w * 0.5, h * 0.52, w - 22);
    }, { width: 256, height: 64, roughness: 0.50, metalness: 0.02 });
    mountSurfaceDecal(`tray_${tierIdx}_label_decal`, labelFrame, matLabelDecal, [0.078 * S, 0.015 * S], {
      face: '+z', surfaceOffset: 0.0025 * S, parent: trayOff
    });

    if (L.hasMailStack) {
      const folderW = L.trayInnerW * 0.82;
      const folderD = L.trayInnerD * 0.78;
      const folderH = 0.008 * S;
      const folderBaseY = L.floorT + 0.004 * S;
      const yawJitter = (rand() - 0.5) * 0.07;

      const folderMesh = makeMesh(
        `tray_${tierIdx}_folder`,
        makeRoundedBox(folderW, folderH, folderD, 0.002 * S, 1, 2.8),
        matFolder
      );
      folderMesh.position.set(-0.006 * S, folderBaseY + folderH * 0.5, -0.004 * S);
      folderMesh.rotation.y = yawJitter;
      trayOff.add(folderMesh);

      const tabMesh = makeMesh(
        `tray_${tierIdx}_folder_tab`,
        makeRoundedBox(folderW * 0.28, folderH * 0.75, 0.018 * S, 0.002 * S, 1, 2.8),
        matFolder
      );
      tabMesh.position.set(-folderW * 0.28, folderBaseY + folderH * 0.45, -folderD * 0.5 - 0.005 * S);
      trayOff.add(tabMesh);

      const envW = L.trayInnerW * 0.64;
      const envD = L.trayInnerD * 0.54;
      const envH = 0.007 * S;
      const envMesh = markNamedPart(makeMesh(
        `tray_${tierIdx}_envelope`,
        makeRoundedBox(envW, envH, envD, 0.002 * S, 1, 2.8),
        matPaper
      ));
      envMesh.position.set(0.012 * S, folderBaseY + folderH + envH * 0.5 + 0.001 * S, 0.010 * S);
      envMesh.rotation.y = (rand() - 0.5) * 0.11;
      trayOff.add(envMesh);

      const matEnvDecal = makeCanvasDecal(`mat_env_decal_${tierIdx}`, (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FBF6EC';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D5CBB8';
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(4, 4, w - 8, h - 8);
        ctx2d.fillStyle = t === 1 ? '#C93B4B' : '#2F6FD6';
        ctx2d.fillRect(w - 58, 16, 40, 48);
        ctx2d.fillStyle = '#4A5260';
        ctx2d.fillRect(28, h * 0.48, w * 0.46, 6);
        ctx2d.fillRect(28, h * 0.62, w * 0.38, 6);
        ctx2d.fillRect(28, h * 0.76, w * 0.30, 5);
        ctx2d.fillStyle = '#C93B4B';
        ctx2d.font = 'bold 16px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText(t === 1 ? 'URGENT' : 'AIR MAIL', 24, 34, 120);
      }, { width: 256, height: 160, roughness: 0.78, metalness: 0.0 });
      mountSurfaceDecal(`tray_${tierIdx}_env_decal`, envMesh, matEnvDecal, [envW * 0.90, envD * 0.88], {
        face: '+y', surfaceOffset: 0.002 * S, parent: trayOff
      });

      if (t === L.trayTiers - 1) {
        const sealMesh = makeMesh(
          'mail_wax_seal',
          makeLatheProfile([[0, 0], [L.rSeal, 0], [L.rSeal * 0.88, 0.004 * S], [0, 0.0045 * S]], 12),
          matSeal
        );
        sealMesh.position.set(0.012 * S - envW * 0.24, folderBaseY + folderH + envH + 0.001 * S, 0.010 * S + envD * 0.16);
        trayOff.add(sealMesh);

        const penBody = makeMesh(
          'desk_fountain_pen',
          makeLatheProfile([
            [0, -0.072 * S], [L.rPen * 0.22, -0.068 * S], [L.rPen, -0.044 * S],
            [L.rPen, 0.058 * S], [L.rPen * 0.72, 0.072 * S], [0, 0.074 * S]
          ], 10),
          matFrame
        );
        penBody.position.set(L.trayInnerW * 0.30, folderBaseY + folderH + L.rPen + 0.001 * S, 0.036 * S);
        penBody.rotation.set(Math.PI * 0.5, 0, -0.34);
        const penBand = makeMesh(
          'desk_fountain_pen_band',
          makeLatheProfile([[0, -0.006 * S], [L.rPen * 1.12, -0.006 * S], [L.rPen * 1.12, 0.006 * S], [0, 0.006 * S]], 10),
          matMetal
        );
        penBand.position.copy(penBody.position);
        penBand.rotation.copy(penBody.rotation);
        trayOff.add(penBody, penBand);
      }
    }

    if (t === 0) {
      addSocket('slot_1', trayOff, [0, L.floorT + 0.005 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    } else if (t === 1) {
      addSocket('slot_2', trayOff, [0, L.floorT + 0.005 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }
  }

  frontScoopGeo.dispose(); floorGeo.dispose(); sideWallGeo.dispose(); backWallGeo.dispose();
  linerGeo.dispose(); guideRailGeo.dispose(); labelFrameGeo.dispose(); pullGeo.dispose(); collarGeo.dispose();

  addSocket('interior_socket', primaryTrayOff, [0, L.floorT + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', topTrayOff, [0, L.floorT + (L.hasMailStack ? 0.022 * S : 0.006 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_mail_tray_main',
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