// Asset: box_of_matches | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Cozy vintage camping matchbox with hollow 4-wall sleeve, textured striker strips,
// prismatic sliding tray, analytically packed birch matchsticks, and optional lit match.

export const meta = {
  id: 'box_of_matches',
  name: 'Box of Matches',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'fire_starter', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'matchbox', 'matches', 'fire', 'survival', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside sliding match tray for small survival pickups or extra tinder',
    top_stack: 'Top center of outer sleeve for stacking candles or small camp props',
    slot_1: 'Front-right strike point for ember or flame status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'campfire_red',
      options: ['campfire_red', 'alpine_pine', 'vintage_amber']
    },
    boxLength: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.56,
      step: 0.02
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.7,
      max: 1.4,
      step: 0.05
    },
    matchCount: {
      type: 'number',
      group: 'structure',
      default: 12,
      min: 6,
      max: 16,
      step: 2
    },
    hasLitMatch: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.45,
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
      label: 'Campfire Safety Matches',
      values: {
        colorway: 'campfire_red',
        boxLength: 0.44,
        scale: 1.0,
        matchCount: 12,
        hasLitMatch: true,
        openAmount: 0.45,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Pocket Travel Matchbox',
      values: {
        colorway: 'alpine_pine',
        boxLength: 0.34,
        scale: 0.75,
        matchCount: 6,
        hasLitMatch: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Hearth Fireplace Matches',
      values: {
        colorway: 'vintage_amber',
        boxLength: 0.56,
        scale: 1.3,
        matchCount: 16,
        hasLitMatch: true,
        openAmount: 0.75,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Camp Strike',
      values: {
        colorway: 'campfire_red',
        boxLength: 0.46,
        scale: 1.0,
        matchCount: 10,
        hasLitMatch: true,
        openAmount: 0.6,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Alpine Trail Reserve',
      values: {
        colorway: 'alpine_pine',
        boxLength: 0.50,
        scale: 1.05,
        matchCount: 14,
        hasLitMatch: false,
        openAmount: 0.25,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'brass_camp_lantern',
    'camping_fire_pit',
    'enamel_camp_mug',
    'canvas_camp_tent'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['campfire_red', 'alpine_pine', 'vintage_amber'], 'campfire_red');
  const boxLength = clamp(options.boxLength, 0.34, 0.56, 0.44);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);
  const matchCount = clampInt(options.matchCount, 6, 16, 12);
  const hasLitMatch = options.hasLitMatch !== undefined ? Boolean(options.hasLitMatch) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway,
    boxLength,
    scale: scaleVal,
    matchCount,
    hasLitMatch,
    openAmount,
    nightMode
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
    campfire_red: {
      sleeve: '#C93B4B',
      sleeveAccent: '#FFF6E5',
      tray: '#C69C6D',
      striker: '#4A2B29',
      head: '#D93829',
      brass: '#D4A24C',
      flame: '#FF9E2C',
      flameCore: '#FFF2B2',
      labelBg: '#FFF6E5',
      labelBorder: '#B8323F',
      labelInk: '#2E221E'
    },
    alpine_pine: {
      sleeve: '#2E6F40',
      sleeveAccent: '#F5EBD6',
      tray: '#B99264',
      striker: '#3E2A26',
      head: '#E06D2B',
      brass: '#C9A458',
      flame: '#FFB03B',
      flameCore: '#FFF6CC',
      labelBg: '#F4EFE2',
      labelBorder: '#245832',
      labelInk: '#1F3025'
    },
    vintage_amber: {
      sleeve: '#B86B2B',
      sleeveAccent: '#FFF4DC',
      tray: '#AE8354',
      striker: '#472B24',
      head: '#A82634',
      brass: '#E2B454',
      flame: '#FF8C24',
      flameCore: '#FFEFA8',
      labelBg: '#FBF0D9',
      labelBorder: '#8C4D1E',
      labelInk: '#362317'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.campfire_red;

  const S = scaleVal;
  const sleeveD = boxLength * S;
  const sleeveW = 0.28 * S;
  const sleeveH = 0.132 * S;
  const wallT = 0.015 * S;
  const sideClear = 0.008 * S;
  const trayW = sleeveW - (wallT + sideClear) * 2;
  const trayH = sleeveH - (wallT + sideClear) * 2;
  const trayD = sleeveD - 0.014 * S;
  const trayWallT = 0.013 * S;
  const trayPivotY = wallT + sideClear;
  const maxSlideZ = sleeveD * 0.56;
  const strikerT = 0.009 * S;
  const strikerH = sleeveH * 0.66;
  const strikerD = sleeveD * 0.86;
  const stickW = 0.0165 * S;
  const rStick = stickW * 0.5;
  const stickLen = trayD - trayWallT * 2 - 0.048 * S;
  const rHead = 0.0135 * S;
  const headLen = 0.036 * S;
  const rFlame = 0.018 * S;
  const flameH = 0.072 * S;
  const rPullRing = 0.019 * S;
  const rRivet = 0.0075 * S;
  const litMatchTipX = sleeveW * 0.28;
  const litMatchTipY = sleeveH + stickW * 0.5 - 0.002 * S;
  const litMatchTipZ = sleeveD * 0.5 + 0.036 * S;

  const L = strictLayout({
    S,
    sleeveD,
    sleeveW,
    sleeveH,
    wallT,
    sideClear,
    trayW,
    trayH,
    trayD,
    trayWallT,
    trayPivotY,
    maxSlideZ,
    strikerT,
    strikerH,
    strikerD,
    stickW,
    rStick,
    stickLen,
    rHead,
    headLen,
    rFlame,
    flameH,
    rPullRing,
    rRivet,
    litMatchTipX,
    litMatchTipY,
    litMatchTipZ,
    matchCount,
    hasLitMatch: hasLitMatch ? 1 : 0,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matSleeve = makeMat('mat_matchbox_sleeve', 'primary_surface', {
    color: pal.sleeve,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTray = makeMat('mat_matchbox_tray', 'wood_natural', {
    color: pal.tray,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork'
  });
  const matStriker = makeMat('mat_matchbox_striker', 'stone_mineral', {
    color: pal.striker,
    roughness: 0.91,
    metalness: 0.02,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matStick = makeMat('mat_match_stick', 'wood_natural', {
    color: '#E6CFA8',
    roughness: 0.70,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matHead = makeMat('mat_match_head', 'cloth_accent', {
    color: pal.head,
    roughness: 0.38,
    metalness: 0.04
  });
  const matCharred = makeMat('mat_match_charred', 'secondary_trim', {
    color: '#2A2523',
    roughness: 0.88,
    metalness: 0.02
  });
  const matBrass = makeMat('mat_matchbox_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matFlameOuter = makeMat('mat_match_flame', 'emissive_core', {
    color: pal.flame,
    roughness: 0.14,
    metalness: 0.05,
    emissive: pal.flame,
    emissiveIntensity: nightMode ? 1.55 : 0.75,
    dayEmissive: pal.flame,
    dayEmissiveIntensity: 0.75,
    nightEmissive: pal.flame,
    nightEmissiveIntensity: 1.55
  });
  const matFlameCore = makeMat('mat_match_ember', 'emissive_core', {
    color: pal.flameCore,
    roughness: 0.12,
    metalness: 0.05,
    emissive: pal.flameCore,
    emissiveIntensity: nightMode ? 1.85 : 0.85,
    dayEmissive: pal.flameCore,
    dayEmissiveIntensity: 0.85,
    nightEmissive: pal.flameCore,
    nightEmissiveIntensity: 1.85
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.campfire_red;
    if (matByName.mat_matchbox_sleeve) matByName.mat_matchbox_sleeve.color.set(p.sleeve);
    if (matByName.mat_matchbox_tray) matByName.mat_matchbox_tray.color.set(p.tray);
    if (matByName.mat_matchbox_striker) matByName.mat_matchbox_striker.color.set(p.striker);
    if (matByName.mat_match_head) matByName.mat_match_head.color.set(p.head);
    if (matByName.mat_matchbox_brass) matByName.mat_matchbox_brass.color.set(p.brass);
    if (matByName.mat_match_flame) {
      matByName.mat_match_flame.color.set(p.flame);
      setDayEmissive(matByName.mat_match_flame, p.flame, 0.75);
      setNightEmissive(matByName.mat_match_flame, p.flame, 1.55);
    }
    if (matByName.mat_match_ember) {
      matByName.mat_match_ember.color.set(p.flameCore);
      setDayEmissive(matByName.mat_match_ember, p.flameCore, 0.85);
      setNightEmissive(matByName.mat_match_ember, p.flameCore, 1.85);
    }
  });

  // 1. Hollow 4-Wall Outer Sleeve (open on +Z and -Z for sliding tray, zero coplanar faces)
  const capGeo = makeRoundedBox(L.sleeveW, L.wallT, L.sleeveD, 0.005 * S, 2, L.smoothness);
  const sleeveBottom = markNamedPart(makeMesh('sleeve_bottom', capGeo, matSleeve));
  sleeveBottom.position.set(0, L.wallT * 0.5, 0);
  animGroup.add(sleeveBottom);

  const sleeveTop = markNamedPart(makeMesh('sleeve_top', capGeo, matSleeve));
  sleeveTop.position.set(0, L.sleeveH - L.wallT * 0.5, 0);
  animGroup.add(sleeveTop);
  capGeo.dispose();

  const sideWallH = L.sleeveH - L.wallT * 1.4;
  const sideWallGeo = makeRoundedBox(L.wallT, sideWallH, L.sleeveD - 0.006 * S, 0.004 * S, 2, L.smoothness);
  const sleeveLeft = markNamedPart(makeMesh('sleeve_wall_l', sideWallGeo, matSleeve));
  sleeveLeft.position.set(L.sleeveW * 0.5 - L.wallT * 0.5 - 0.002 * S, L.sleeveH * 0.5, 0);
  animGroup.add(sleeveLeft);

  const sleeveRight = markNamedPart(makeMesh('sleeve_wall_r', sideWallGeo, matSleeve));
  sleeveRight.position.set(-(L.sleeveW * 0.5 - L.wallT * 0.5 - 0.002 * S), L.sleeveH * 0.5, 0);
  animGroup.add(sleeveRight);
  sideWallGeo.dispose();

  // Brass corner edge-guards (chunky 1.5x cozy hardware for silhouette richness & back_34 polish)
  const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.sleeveH + 0.006 * S, 0.026 * S, 0.005 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const guard = makeMesh(`sleeve_corner_guard_${tag}`, guardGeo, matBrass);
      guard.position.set(
        sx * (L.sleeveW * 0.5 - 0.008 * S),
        L.sleeveH * 0.5,
        sz * (L.sleeveD * 0.5 - 0.010 * S)
      );
      animGroup.add(guard);

      const rivet = makeMesh(`sleeve_corner_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(
        sx * (L.sleeveW * 0.5 - 0.008 * S),
        L.sleeveH + 0.004 * S,
        sz * (L.sleeveD * 0.5 - 0.010 * S)
      );
      animGroup.add(rivet);
    }
  }
  guardGeo.dispose();

  // Dual Abrasive Phosphorus Striker Strips on +X and -X
  const strikerGeo = makeRoundedBox(L.strikerT, L.strikerH, L.strikerD, 0.003 * S, 1, 2.6);
  const strikerL = markNamedPart(makeMesh('striker_strip_l', strikerGeo, matStriker));
  strikerL.position.set(L.sleeveW * 0.5 + L.strikerT * 0.28, L.sleeveH * 0.5, 0);
  animGroup.add(strikerL);

  const strikerR = markNamedPart(makeMesh('striker_strip_r', strikerGeo, matStriker));
  strikerR.position.set(-(L.sleeveW * 0.5 + L.strikerT * 0.28), L.sleeveH * 0.5, 0);
  animGroup.add(strikerR);
  strikerGeo.dispose();

  const matStrikerDecal = makeCanvasDecal('mat_striker_pattern_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.striker;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#6D3E38';
    const stepX = 16;
    const stepY = 14;
    for (let row = 0; row < h / stepY + 1; row++) {
      for (let col = 0; col < w / stepX + 1; col++) {
        const cx = col * stepX + (row % 2 === 0 ? 0 : stepX * 0.5);
        const cy = row * stepY;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 4.2, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }
    ctx2d.strokeStyle = '#2B1615';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
  }, { width: 256, height: 64, roughness: 0.90, metalness: 0.02 });

  mountSurfaceDecal('striker_decal_l', strikerL, matStrikerDecal, [L.strikerD * 0.90, L.strikerH * 0.84], {
    face: '+x',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });
  mountSurfaceDecal('striker_decal_r', strikerR, matStrikerDecal, [L.strikerD * 0.90, L.strikerH * 0.84], {
    face: '-x',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Top Vintage Matchbox Label Decal (512x512 crisp camp artwork)
  const matTopLabel = makeCanvasDecal('mat_matchbox_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.labelBorder;
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(36, 36, w - 72, h - 72);

    // Sunburst & stylized campfire emblem
    const cx = w * 0.5;
    const cy = h * 0.45;
    ctx2d.fillStyle = pal.flame;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 86, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = pal.labelBorder;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 72, cy + 56);
    ctx2d.lineTo(cx - 18, cy - 36);
    ctx2d.lineTo(cx + 12, cy + 8);
    ctx2d.lineTo(cx + 38, cy - 26);
    ctx2d.lineTo(cx + 76, cy + 56);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = pal.labelBg;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 16);
    ctx2d.quadraticCurveTo(cx + 28, cy + 20, cx, cy + 52);
    ctx2d.quadraticCurveTo(cx - 28, cy + 20, cx, cy - 16);
    ctx2d.fill();

    ctx2d.fillStyle = pal.labelInk;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.fillText('SAFETY MATCHES', cx, 98, w - 104);

    ctx2d.fillStyle = pal.labelBorder;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('CAMPFIRE CO.', cx, h - 102, w - 110);

    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('STRIKE ON BOX • EST. 1928', cx, h - 62, w - 110);
  }, { width: 512, height: 512, roughness: 0.68, metalness: 0.02 });

  mountSurfaceDecal('matchbox_top_label', sleeveTop, matTopLabel, [L.sleeveW * 0.78, L.sleeveD * 0.80], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Prismatic Sliding Inner Tray (Zeroed Rest Pose + makeOffsetGroup preview slide)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.trayPivotY, 0], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.maxSlideZ] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_tray_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * L.maxSlideZ]
  });

  const trayGeo = makeRecessedPanel(
    L.trayW,
    L.trayH,
    L.trayD,
    L.trayWallT,
    L.trayH * 0.78,
    0.005 * S,
    { upAxis: '+y' }
  );
  const trayMesh = markNamedPart(makeMesh('matchbox_inner_tray', trayGeo, matTray));
  trayMesh.position.set(0, L.trayH * 0.5, 0);
  drawerOffset.add(trayMesh);
  trayGeo.dispose();

  // Front Brass Pull-Tab & Luminous Safety Stud (High-Contrast Affordance)
  const pullPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.044 * S, 0.022 * S],
      [0.044 * S, 0.022 * S],
      [0.036 * S, -0.022 * S],
      [-0.036 * S, -0.022 * S]
    ],
    0.012 * S,
    0.003 * S,
    { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const pullPlate = markNamedPart(makeMesh('tray_pull_plate', pullPlateGeo, matBrass));
  pullPlate.position.set(0, L.trayH * 0.52, L.trayD * 0.5 + 0.004 * S);
  drawerOffset.add(pullPlate);
  pullPlateGeo.dispose();

  const pullRingGeo = new THREE.TorusGeometry(L.rPullRing, 0.005 * S, 8, 16);
  const pullRing = markNamedPart(makeMesh('tray_pull_ring', pullRingGeo, matBrass));
  pullRing.rotation.x = Math.PI * 0.35;
  pullRing.position.set(0, L.trayH * 0.44, L.trayD * 0.5 + 0.016 * S);
  drawerOffset.add(pullRing);
  pullRingGeo.dispose();

  const pullStudGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  const pullStud = makeMesh('tray_luminous_stud', pullStudGeo, matFlameCore, false);
  pullStud.position.set(0, L.trayH * 0.58, L.trayD * 0.5 + 0.012 * S);
  drawerOffset.add(pullStud);
  pullStudGeo.dispose();

  // Rear Tray Brass Rivets & Stamp Decal (Back-3/4 Polish)
  for (const sx of [-1, 1]) {
    const bRivet = makeMesh(`tray_rear_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    bRivet.position.set(sx * L.trayW * 0.34, L.trayH * 0.52, -(L.trayD * 0.5 + 0.004 * S));
    drawerOffset.add(bRivet);
  }
  rivetGeo.dispose();

  const matRearStamp = makeCanvasDecal('mat_tray_rear_stamp', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.tray;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.labelInk;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('PUSH', w * 0.5, h * 0.5, w - 28);
  }, { width: 128, height: 64, roughness: 0.80, metalness: 0.02 });
  mountSurfaceDecal('tray_rear_stamp', trayMesh, matRearStamp, [L.trayW * 0.42, L.trayH * 0.56], {
    face: '-z',
    surfaceOffset: 0.004 * S,
    parent: drawerOffset
  });

  // 3. Analytically Packed Birch Matchsticks inside Hollow Tray Cavity
  const stickGeo = makeRoundedBox(L.stickW, L.stickW, L.stickLen, L.stickW * 0.24, 1, 2.4);
  const headProfile = [
    [0, -L.headLen * 0.5],
    [L.rStick * 0.82, -L.headLen * 0.46],
    [L.rHead * 0.94, -L.headLen * 0.12],
    [L.rHead, L.headLen * 0.16],
    [L.rHead * 0.68, L.headLen * 0.40],
    [0, L.headLen * 0.5]
  ];
  const headGeo = makeLatheProfile(headProfile, 10);

  const innerW = L.trayW - L.trayWallT * 2 - 0.012 * S;
  const floorY = L.trayH * 0.22;
  const bottomRowCap = Math.min(L.matchCount, Math.max(4, Math.floor(innerW / (L.stickW * 1.18))));
  const topRowCount = Math.max(0, L.matchCount - bottomRowCap);

  const placeMatchInTray = (idx, rowIdx, colIdx, rowTotal) => {
    const spanW = Math.max(0.01 * S, (rowTotal - 1) * (L.stickW * 1.18));
    const clampedSpan = Math.min(spanW, innerW - L.stickW);
    const xBase = rowTotal > 1 ? -clampedSpan * 0.5 + (colIdx / (rowTotal - 1)) * clampedSpan : 0;
    const yBase = floorY + L.rStick + rowIdx * (L.stickW * 0.92);
    const zJitter = (rand() - 0.5) * 0.014 * S;
    const yawJitter = (rand() - 0.5) * 0.045;

    const matchGroup = new THREE.Group();
    matchGroup.name = `match_unit_${idx}`;
    matchGroup.position.set(xBase, yBase, -0.012 * S + zJitter);
    matchGroup.rotation.y = yawJitter;

    const shaft = makeMesh(`match_stick_${idx}`, stickGeo, matStick);
    matchGroup.add(shaft);

    const head = makeMesh(`match_head_${idx}`, headGeo, matHead);
    head.rotation.x = Math.PI * 0.5;
    head.position.set(0, 0, L.stickLen * 0.5 + L.headLen * 0.28);
    matchGroup.add(head);

    drawerOffset.add(matchGroup);
  };

  let matchIdx = 1;
  for (let c = 0; c < bottomRowCap; c++) {
    placeMatchInTray(matchIdx++, 0, c, bottomRowCap);
  }
  for (let c = 0; c < topRowCount; c++) {
    placeMatchInTray(matchIdx++, 1, c, topRowCount);
  }

  // 4. Hero Accent: Resting Struck Matchstick & Sculpted Flame on Top of Sleeve
  if (hasLitMatch) {
    const litLen = L.stickLen * 0.96;
    const litStickGeo = makeRoundedBox(L.stickW * 1.05, L.stickW * 1.05, litLen, L.stickW * 0.24, 1, 2.4);
    const litGroup = new THREE.Group();
    litGroup.name = 'resting_lit_match_group';
    const litYaw = -0.30;
    litGroup.position.set(
      L.litMatchTipX - Math.sin(litYaw) * (litLen * 0.5),
      L.litMatchTipY,
      L.litMatchTipZ - Math.cos(litYaw) * (litLen * 0.5)
    );
    litGroup.rotation.y = litYaw;

    const litShaft = markNamedPart(makeMesh('lit_match_shaft', litStickGeo, matStick));
    litGroup.add(litShaft);
    litStickGeo.dispose();

    const charSleeveGeo = makeRoundedBox(L.stickW * 1.08, L.stickW * 1.08, litLen * 0.22, L.stickW * 0.22, 1, 2.4);
    const charSleeve = makeMesh('lit_match_char', charSleeveGeo, matCharred);
    charSleeve.position.set(0, 0, litLen * 0.39);
    litGroup.add(charSleeve);
    charSleeveGeo.dispose();

    const litHead = markNamedPart(makeMesh('lit_match_head', headGeo, matCharred));
    litHead.rotation.x = Math.PI * 0.5;
    litHead.position.set(0, 0, litLen * 0.5 + L.headLen * 0.26);
    litGroup.add(litHead);

    const flameOuterGeo = makeLatheProfile([
      [0, 0],
      [L.rFlame * 0.78, L.flameH * 0.14],
      [L.rFlame, L.flameH * 0.36],
      [L.rFlame * 0.62, L.flameH * 0.68],
      [L.rFlame * 0.22, L.flameH * 0.88],
      [0, L.flameH]
    ], 12);
    const flameOuter = markNamedPart(makeMesh('lit_match_flame_outer', flameOuterGeo, matFlameOuter, false));
    flameOuter.position.set(0, L.rHead * 0.45, litLen * 0.5 + L.headLen * 0.28);
    litGroup.add(flameOuter);
    flameOuterGeo.dispose();

    const flameCoreGeo = makeLatheProfile([
      [0, 0],
      [L.rFlame * 0.44, L.flameH * 0.12],
      [L.rFlame * 0.52, L.flameH * 0.32],
      [L.rFlame * 0.26, L.flameH * 0.56],
      [0, L.flameH * 0.68]
    ], 10);
    const flameCore = makeMesh('lit_match_flame_core', flameCoreGeo, matFlameCore, false);
    flameCore.position.set(0, L.rHead * 0.55, litLen * 0.5 + L.headLen * 0.28);
    litGroup.add(flameCore);
    flameCoreGeo.dispose();

    animGroup.add(litGroup);
  }

  stickGeo.dispose();
  headGeo.dispose();

  // 5. Standard Sockets & Physics Collider
  addSocket('interior_socket', drawerOffset, [0, L.trayH * 0.65, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.sleeveH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.litMatchTipX, L.litMatchTipY + L.rHead, L.litMatchTipZ], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addAutoCollider(animGroup, {
    name: 'col_matchbox_body',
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