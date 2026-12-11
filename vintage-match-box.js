// Asset: vintage_match_box | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Hollow beveled cardboard sleeve + prismatic sliding birch tray + packed matchsticks + striker decals + optional lit hero match.

export const meta = {
  id: 'vintage_match_box',
  name: 'Vintage Safety Match Box',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'fire_starter', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'matchbox', 'fire', 'cozy', 'prop', 'vintage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside sliding wooden match tray for small pickups or spark VFX',
    top_stack: 'Top center of outer sleeve for stacking small props or campfire tokens',
    slot_1: 'Front-right striker edge anchor for flame or ember VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'campfire_crimson',
      options: ['campfire_crimson', 'forest_scout', 'royal_apothecary']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.54,
      step: 0.02
    },
    matchCount: {
      type: 'number',
      group: 'structure',
      default: 10,
      min: 6,
      max: 14,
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
      label: 'Campfire Crimson Box',
      values: { colorway: 'campfire_crimson', accentColor: '', boxWidth: 0.42, matchCount: 10, hasLitMatch: true, openAmount: 0.45, nightMode: false }
    },
    compact_min: {
      label: 'Closed Pocket Scout Box',
      values: { colorway: 'forest_scout', accentColor: '', boxWidth: 0.34, matchCount: 6, hasLitMatch: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Apothecary Box',
      values: { colorway: 'royal_apothecary', accentColor: '', boxWidth: 0.54, matchCount: 14, hasLitMatch: true, openAmount: 0.75, nightMode: false }
    },
    night_or_state: {
      label: 'Night Campfire Ember',
      values: { colorway: 'campfire_crimson', accentColor: '#FF9E2C', boxWidth: 0.44, matchCount: 10, hasLitMatch: true, openAmount: 0.55, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Open Trail Pack',
      values: { colorway: 'forest_scout', accentColor: '#00E5FF', boxWidth: 0.50, matchCount: 12, hasLitMatch: false, openAmount: 0.85, nightMode: false }
    }
  },
  relatedAssets: [
    'camping_brass_lantern',
    'campfire_kindling_bundle',
    'enamel_camp_mug',
    'pocket_brass_compass'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['campfire_crimson', 'forest_scout', 'royal_apothecary'], 'campfire_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.34, 0.54, 0.42);
  const matchCount = clampInt(options.matchCount, 6, 14, 10);
  const hasLitMatch = options.hasLitMatch !== undefined ? Boolean(options.hasLitMatch) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, boxWidth, matchCount, hasLitMatch, openAmount, nightMode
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
    campfire_crimson: {
      sleeve: '#C93B4B',
      labelBg: '#FFF6E5',
      labelInk: '#8C2332',
      labelGold: '#D4A24C',
      trayWood: '#C99B63',
      stickWood: '#E2C285',
      matchHead: '#C8323B',
      striker: '#5A3428',
      brass: '#D4A24C',
      flame: '#FF9E2C',
      flameCore: '#FFF1B8'
    },
    forest_scout: {
      sleeve: '#2E6F40',
      labelBg: '#F7EFE0',
      labelInk: '#1F4D2C',
      labelGold: '#D4A24C',
      trayWood: '#B58450',
      stickWood: '#DFC086',
      matchHead: '#D95D39',
      striker: '#4A2F24',
      brass: '#C99B48',
      flame: '#FF9E2C',
      flameCore: '#FFF2BD'
    },
    royal_apothecary: {
      sleeve: '#2B4C7E',
      labelBg: '#FFF8EB',
      labelInk: '#1C355C',
      labelGold: '#E6B84C',
      trayWood: '#A87948',
      stickWood: '#E4C892',
      matchHead: '#B5385A',
      striker: '#482D26',
      brass: '#E2B34B',
      flame: '#FF9E2C',
      flameCore: '#FFF5C4'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.campfire_crimson;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = 1.0;
  const sleeveW = boxWidth * S;
  const sleeveH = 0.168 * S;
  const sleeveD = 0.60 * S;
  const sleeveWall = 0.016 * S;
  const innerW = sleeveW - sleeveWall * 2;
  const innerH = sleeveH - sleeveWall * 2;
  const trayClear = 0.005 * S;
  const trayW = innerW - trayClear * 2;
  const trayH = innerH - trayClear * 2;
  const trayD = sleeveD - 0.012 * S;
  const trayWall = 0.013 * S;
  const trayFloor = 0.015 * S;
  const trayCenterY = sleeveH * 0.5;
  const maxSlideZ = sleeveD * 0.60;
  const slideOffsetZ = openAmount * maxSlideZ;
  const strikerThick = 0.008 * S;
  const strikerH = sleeveH * 0.64;
  const strikerD = sleeveD * 0.82;
  const stickW = 0.015 * S;
  const stickH = 0.015 * S;
  const rHead = 0.0165 * S;
  const headLen = 0.044 * S;
  const stickLen = trayD - trayWall * 2 - headLen - 0.036 * S;
  const cornerW = 0.032 * S;
  const cornerD = 0.034 * S;
  const cornerH = sleeveH + 0.010 * S;
  const rRivet = 0.0065 * S;
  const rFlame = 0.022 * S;
  const flameH = 0.095 * S;

  const L = strictLayout({
    S, sleeveW, sleeveH, sleeveD, sleeveWall, innerW, innerH,
    trayClear, trayW, trayH, trayD, trayWall, trayFloor, trayCenterY,
    maxSlideZ, slideOffsetZ, strikerThick, strikerH, strikerD,
    stickW, stickH, rHead, headLen, stickLen,
    cornerW, cornerD, cornerH, rRivet, rFlame, flameH, matchCount
  });

  const matSleeve = makeMat('mat_matchbox_sleeve', 'primary_surface', {
    color: pal.sleeve,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.18,
    weathering: roleProfile.weatheringPreset
  });
  const matTrayWood = makeMat('mat_tray_wood', 'wood_natural', {
    color: pal.trayWood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    normalScale: 0.28
  });
  const matStickWood = makeMat('mat_stick_wood', 'wood_natural', {
    color: pal.stickWood,
    roughness: 0.70,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    normalScale: 0.22
  });
  const matMatchHead = makeMat('mat_match_head', 'secondary_trim', {
    color: pal.matchHead,
    roughness: 0.34,
    metalness: 0.06,
    clearcoat: 0.35,
    clearcoatRoughness: 0.25
  });
  const matStriker = makeMat('mat_striker_pad', 'stone_mineral', {
    color: pal.striker,
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork',
    normalScale: 0.55
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matCharred = makeMat('mat_charred_tip', 'stone_mineral', {
    color: '#262220',
    roughness: 0.92,
    metalness: 0.02
  });
  const matEmber = makeMat('mat_ember_head', 'emissive_core', {
    color: '#3D1E18',
    roughness: 0.55,
    metalness: 0.05,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.15 : 0.28,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  const matFlameCore = makeMat('mat_flame_core', 'emissive_core', {
    color: pal.flameCore,
    roughness: 0.14,
    metalness: 0.0,
    emissive: pal.flameCore,
    emissiveIntensity: nightMode ? 1.85 : 0.95,
    dayEmissive: pal.flameCore,
    dayEmissiveIntensity: 0.95,
    nightEmissive: pal.flameCore,
    nightEmissiveIntensity: 1.85
  });
  const matFlameHalo = makeMat('mat_flame_halo', 'glass_clear', {
    color: flameHex,
    roughness: 0.12,
    metalness: 0.0,
    transparent: true,
    opacity: 0.58,
    depthWrite: false,
    side: THREE.FrontSide,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.55 : 0.55,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.55,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true,
    renderOrder: 6
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.campfire_crimson;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_matchbox_sleeve) matByName.mat_matchbox_sleeve.color.set(p.sleeve);
    if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.trayWood);
    if (matByName.mat_stick_wood) matByName.mat_stick_wood.color.set(p.stickWood);
    if (matByName.mat_match_head) matByName.mat_match_head.color.set(p.matchHead);
    if (matByName.mat_striker_pad) matByName.mat_striker_pad.color.set(p.striker);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_ember_head) {
      setDayEmissive(matByName.mat_ember_head, fHex, 0.28);
      setNightEmissive(matByName.mat_ember_head, fHex, 1.15);
    }
    if (matByName.mat_flame_core) {
      matByName.mat_flame_core.color.set(p.flameCore);
      setDayEmissive(matByName.mat_flame_core, p.flameCore, 0.95);
      setNightEmissive(matByName.mat_flame_core, p.flameCore, 1.85);
    }
    if (matByName.mat_flame_halo) {
      matByName.mat_flame_halo.color.set(fHex);
      setDayEmissive(matByName.mat_flame_halo, fHex, 0.55);
      setNightEmissive(matByName.mat_flame_halo, fHex, 1.55);
    }
  });

  // 1. Hollow Outer Sleeve (watertight rectangular tube via beveled extrude with inner cutout)
  const hw = L.sleeveW * 0.5;
  const hh = L.sleeveH * 0.5;
  const ihw = L.innerW * 0.5;
  const ihh = L.innerH * 0.5;
  const sleeveGeo = makeBeveledExtrude(
    [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]],
    L.sleeveD - 0.008 * S,
    0.004 * S,
    {
      axis: 'z',
      cornerRadius: 0.012 * S,
      cornerSegments: 2,
      bevelSegments: 2,
      holes: [[[-ihw, -ihh], [-ihw, ihh], [ihw, ihh], [ihw, -ihh]]]
    }
  );
  const sleeveMesh = markNamedPart(makeMesh('matchbox_sleeve', sleeveGeo, matSleeve));
  sleeveMesh.position.set(0, L.sleeveH * 0.5, 0);
  sleeveMesh.userData.aoOccluder = false;
  animGroup.add(sleeveMesh);
  sleeveGeo.dispose();

  // 2. Vintage Top Label Decal (512x512 crisp botanical/campfire crest)
  const matTopLabel = makeCanvasDecal('mat_matchbox_top_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.labelInk;
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);

    ctx2d.strokeStyle = pal.labelGold;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(36, 36, w - 72, h - 72);

    // Corner diamonds
    ctx2d.fillStyle = pal.labelInk;
    for (const [cx, cy] of [[52, 52], [w - 52, 52], [52, h - 52], [w - 52, h - 52]]) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy - 10);
      ctx2d.lineTo(cx + 10, cy);
      ctx2d.lineTo(cx, cy + 10);
      ctx2d.lineTo(cx - 10, cy);
      ctx2d.closePath();
      ctx2d.fill();
    }

    // Center sunburst badge
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 96, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.labelGold;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 84, 0, Math.PI * 2);
    ctx2d.stroke();

    // Stylized flame icon
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5 - 62);
    ctx2d.bezierCurveTo(w * 0.5 + 48, h * 0.5 - 10, w * 0.5 + 44, h * 0.5 + 48, w * 0.5, h * 0.5 + 54);
    ctx2d.bezierCurveTo(w * 0.5 - 44, h * 0.5 + 48, w * 0.5 - 48, h * 0.5 - 10, w * 0.5, h * 0.5 - 62);
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF3B0';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5 - 24);
    ctx2d.bezierCurveTo(w * 0.5 + 24, h * 0.5 + 6, w * 0.5 + 20, h * 0.5 + 42, w * 0.5, h * 0.5 + 46);
    ctx2d.bezierCurveTo(w * 0.5 - 20, h * 0.5 + 42, w * 0.5 - 24, h * 0.5 + 6, w * 0.5, h * 0.5 - 24);
    ctx2d.fill();

    // Typography with explicit maxWidth
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.fillText('SAFETY MATCHES', w * 0.5, 96, w - 120);

    ctx2d.font = 'bold 30px Georgia, serif';
    ctx2d.fillText('CAMPFIRE CO.', w * 0.5, h - 98, w - 120);

    ctx2d.fillStyle = pal.labelGold;
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('STRIKE ON BOX', w * 0.5, h - 62, w - 140);
  }, { width: 512, height: 512, roughness: 0.68, metalness: 0.04 });

  mountSurfaceDecal('matchbox_top_label', sleeveMesh, matTopLabel, [L.sleeveW * 0.80, L.sleeveD * 0.78], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Brass Corner Protectors + Domed Rivets (chunky 1.5x vinyl hardware)
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cornerW, L.cornerH, L.cornerD, 0.008 * S, 2, 2.4));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const corner = makeMesh(`sleeve_corner_${tag}`, cornerGeo, matBrass);
      corner.position.set(
        sx * (L.sleeveW * 0.5 - L.cornerW * 0.34),
        L.sleeveH * 0.5,
        sz * (L.sleeveD * 0.5 - L.cornerD * 0.44)
      );
      animGroup.add(corner);

      const rivetTop = makeMesh(`sleeve_rivet_${tag}`, rivetGeo, matBrass);
      rivetTop.position.set(
        sx * (L.sleeveW * 0.5 - L.cornerW * 0.36),
        L.sleeveH + 0.005 * S,
        sz * (L.sleeveD * 0.5 - L.cornerD * 0.44)
      );
      animGroup.add(rivetTop);
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // 4. Side Phosphorous Striker Strips + Grit Diamond Pattern Decals
  const strikerGeo = makeRoundedBox(L.strikerThick, L.strikerH, L.strikerD, 0.003 * S, 1, 2.4);
  const matStrikerDecal = makeCanvasDecal('mat_striker_grit_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4B281E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7C4B3A';
    ctx2d.lineWidth = 3;
    const step = 22;
    for (let x = -h; x < w + h; x += step) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + h, h);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(x + h, 0);
      ctx2d.lineTo(x, h);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#2E1711';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
  }, { width: 256, height: 64, roughness: 0.92, metalness: 0.02 });

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const strip = markNamedPart(makeMesh(`striker_strip_${sideTag}`, strikerGeo, matStriker));
    strip.position.set(sx * (L.sleeveW * 0.5 + L.strikerThick * 0.5 - 0.002 * S), L.sleeveH * 0.5, 0);
    animGroup.add(strip);

    mountSurfaceDecal(`striker_decal_${sideTag}`, strip, matStrikerDecal, [L.strikerD * 0.94, L.strikerH * 0.88], {
      face: sx > 0 ? '+x' : '-x',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  strikerGeo.dispose();

  // 5. Prismatic Sliding Inner Tray (Zeroed Rest Pose + makeOffsetGroup preview slide)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.trayCenterY, 0], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.maxSlideZ] },
    slideAxis: [0, 0, 1],
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { rot: [0, 0, 0], pos: [0, 0, L.slideOffsetZ] });

  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayWall, L.trayH - L.trayFloor, 0.005 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('matchbox_tray', trayGeo, matTrayWood));
  trayMesh.position.set(0, 0, 0);
  drawerOffset.add(trayMesh);
  trayGeo.dispose();

  // Front Brass Pull Tab + Rivet & Rear Push Plate (detail for both front_34 and back_34)
  const pullTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.044 * S, 0.016 * S, 0.005 * S, 1, 2.4));
  const pullTab = markNamedPart(makeMesh('tray_pull_tab', pullTabGeo, matBrass));
  pullTab.position.set(0, -0.004 * S, L.trayD * 0.5 + 0.004 * S);
  drawerOffset.add(pullTab);
  pullTabGeo.dispose();

  const pullRivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const pullRivet = makeMesh('tray_pull_rivet', pullRivetGeo, matBrass);
  pullRivet.position.set(0, -0.004 * S, L.trayD * 0.5 + 0.013 * S);
  drawerOffset.add(pullRivet);
  pullRivetGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW * 0.44, L.trayH * 0.42, 0.010 * S, 0.004 * S, 1, 2.4));
  const rearPlate = makeMesh('tray_rear_plate', rearPlateGeo, matBrass);
  rearPlate.position.set(0, 0, -L.trayD * 0.5 - 0.002 * S);
  drawerOffset.add(rearPlate);
  rearPlateGeo.dispose();

  // 6. Analytically Packed Wooden Matchsticks inside the Tray
  const stickGeo = makeRoundedBox(L.stickW, L.stickH, L.stickLen, 0.003 * S, 1, 2.4);
  const headGeo = makeLatheProfile([
    [0, 0],
    [L.stickW * 0.45, 0.003 * S],
    [L.rHead * 0.96, L.headLen * 0.38],
    [L.rHead, L.headLen * 0.62],
    [L.rHead * 0.72, L.headLen * 0.88],
    [0, L.headLen]
  ], 10);
  headGeo.rotateX(Math.PI * 0.5);

  const cavityW = L.trayW - L.trayWall * 2 - 0.016 * S;
  const cavityBotY = -L.trayH * 0.5 + L.trayFloor;
  const nBot = Math.ceil(L.matchCount * 0.55);
  const nTop = L.matchCount - nBot;

  for (let i = 0; i < L.matchCount; i++) {
    const isTopRow = i >= nBot;
    const rowIdx = isTopRow ? (i - nBot) : i;
    const rowTotal = isTopRow ? nTop : nBot;
    const u = rowTotal > 1 ? (rowIdx / (rowTotal - 1)) - 0.5 : 0;
    const usableW = Math.max(0.04 * S, cavityW - L.rHead * 2.2);
    const xPos = u * usableW + (rand() - 0.5) * 0.004 * S;
    const yPos = isTopRow
      ? (cavityBotY + L.rHead * 1.05 + L.stickH * 1.18)
      : (cavityBotY + L.rHead * 0.96);
    const zPos = -0.018 * S + (rand() - 0.5) * 0.014 * S;
    const yawJitter = (rand() - 0.5) * 0.045;

    const stick = makeMesh(`match_stick_${i + 1}`, stickGeo, matStickWood);
    stick.position.set(xPos, yPos, zPos);
    stick.rotation.set(0, yawJitter, 0);
    drawerOffset.add(stick);

    const head = makeMesh(`match_head_${i + 1}`, headGeo, matMatchHead);
    const headZ = zPos + L.stickLen * 0.5 - 0.004 * S;
    const headX = xPos + Math.sin(yawJitter) * (L.stickLen * 0.5 - 0.004 * S);
    head.position.set(headX, yPos, headZ);
    head.rotation.set(0, yawJitter, 0);
    drawerOffset.add(head);
  }

  // 7. Hero Asymmetric Accent: Lit Struck Matchstick Resting on Top-Right Edge
  let flameTipPos = [L.sleeveW * 0.34, L.sleeveH + 0.06 * S, L.sleeveD * 0.34];
  if (hasLitMatch) {
    const litYaw = -0.32;
    const litBaseX = L.sleeveW * 0.20;
    const litBaseY = L.sleeveH + L.stickH * 0.5 - 0.003 * S;
    const litBaseZ = L.sleeveD * 0.08;

    // Grounded brass striker rest clip under the lit match shaft
    const restClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.014 * S, 0.036 * S, 0.004 * S, 1, 2.4));
    const restClip = makeMesh('lit_match_rest_clip', restClipGeo, matBrass);
    restClip.position.set(litBaseX, L.sleeveH + 0.004 * S, litBaseZ);
    restClip.rotation.y = litYaw;
    animGroup.add(restClip);
    restClipGeo.dispose();

    const litStick = markNamedPart(makeMesh('lit_match_shaft', stickGeo, matStickWood));
    litStick.position.set(litBaseX, litBaseY + 0.005 * S, litBaseZ);
    litStick.rotation.set(-0.04, litYaw, 0);
    animGroup.add(litStick);

    const tipDist = L.stickLen * 0.5 - 0.004 * S;
    const charDist = tipDist - 0.022 * S;
    const tipX = litBaseX + Math.sin(litYaw) * tipDist;
    const tipZ = litBaseZ + Math.cos(litYaw) * tipDist;
    const tipY = litBaseY + 0.005 * S + Math.sin(0.04) * tipDist;

    const charGeo = makeRoundedBox(L.stickW * 1.06, L.stickH * 1.06, 0.044 * S, 0.003 * S, 1, 2.2);
    const charMesh = makeMesh('lit_match_char', charGeo, matCharred);
    charMesh.position.set(
      litBaseX + Math.sin(litYaw) * charDist,
      litBaseY + 0.005 * S + Math.sin(0.04) * charDist,
      litBaseZ + Math.cos(litYaw) * charDist
    );
    charMesh.rotation.set(-0.04, litYaw, 0);
    animGroup.add(charMesh);
    charGeo.dispose();

    const emberHead = markNamedPart(makeMesh('lit_match_ember', headGeo, matEmber));
    emberHead.position.set(tipX, tipY, tipZ);
    emberHead.rotation.set(-0.04, litYaw, 0);
    animGroup.add(emberHead);

    const flameCenterX = tipX + Math.sin(litYaw) * (L.headLen * 0.55);
    const flameCenterZ = tipZ + Math.cos(litYaw) * (L.headLen * 0.55);
    const flameBaseY = tipY + L.rHead * 0.55;
    flameTipPos = [flameCenterX, flameBaseY + L.flameH * 0.55, flameCenterZ];

    const flameCoreGeo = makeLatheProfile([
      [0, 0],
      [L.rFlame * 0.58, L.flameH * 0.16],
      [L.rFlame * 0.62, L.flameH * 0.36],
      [L.rFlame * 0.34, L.flameH * 0.68],
      [0, L.flameH * 0.86]
    ], 10);
    const flameCore = markNamedPart(makeMesh('lit_flame_core', flameCoreGeo, matFlameCore, false));
    flameCore.position.set(flameCenterX, flameBaseY, flameCenterZ);
    animGroup.add(flameCore);
    flameCoreGeo.dispose();

    const flameHaloGeo = makeLatheProfile([
      [0, -0.004 * S],
      [L.rFlame * 0.94, L.flameH * 0.18],
      [L.rFlame, L.flameH * 0.40],
      [L.rFlame * 0.55, L.flameH * 0.74],
      [0, L.flameH]
    ], 12);
    const flameHalo = makeMesh('lit_flame_halo', flameHaloGeo, matFlameHalo, false);
    flameHalo.position.set(flameCenterX, flameBaseY, flameCenterZ);
    animGroup.add(flameHalo);
    flameHaloGeo.dispose();
  }

  stickGeo.dispose();
  headGeo.dispose();

  // 8. Standard Sockets & Physics Collider
  addSocket('interior_socket', drawerOffset, [0, 0.018 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.sleeveH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, flameTipPos, [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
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