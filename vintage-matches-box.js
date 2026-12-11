// Asset: vintage_matches_box | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Sliding cardstock & birch matchbox with striker strips, packed matchsticks, and optional lit match.

export const meta = {
  id: 'vintage_matches_box',
  name: 'Vintage Matches Box',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'fire_starter', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'matches', 'fire', 'vintage', 'prop', 'container'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside sliding match tray cavity for small pickups or tinder items',
    top_stack: 'Top center of outer sleeve for stacking small camp props',
    slot_1: 'Side brass rest clip anchor for a struck match or flame VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_red',
      options: ['classic_red', 'alpine_pine', 'vintage_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.28,
      min: 0.24,
      max: 0.36,
      step: 0.02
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
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Red Camp Matches',
      values: { colorway: 'classic_red', accentColor: '', boxWidth: 0.28, hasLitMatch: true, openAmount: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Pocket Pine Box',
      values: { colorway: 'alpine_pine', accentColor: '', boxWidth: 0.24, hasLitMatch: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Hearth Gold Box',
      values: { colorway: 'vintage_gold', accentColor: '', boxWidth: 0.36, hasLitMatch: true, openAmount: 0.85, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Nighttime Lit Ember Box',
      values: { colorway: 'classic_red', accentColor: '#FF9E2C', boxWidth: 0.30, hasLitMatch: true, openAmount: 0.65, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Open Alpine Tray',
      values: { colorway: 'alpine_pine', accentColor: '#00E5FF', boxWidth: 0.34, hasLitMatch: false, openAmount: 0.75, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'brass_camp_lantern',
    'camp_firewood_bundle',
    'enamel_camping_mug',
    'pocket_flint_striker'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_red', 'alpine_pine', 'vintage_gold'], 'classic_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.24, 0.36, 0.28);
  const hasLitMatch = options.hasLitMatch !== undefined ? Boolean(options.hasLitMatch) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasLitMatch, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    classic_red:  { sleeve: '#B8343A', labelBg: '#FFF4DC', labelInk: '#2D1E16', head: '#C93B4B', wood: '#D8B484', brass: '#D4A24C', striker: '#4E2A22', ribbon: '#8C232A', flame: '#FF9E2C' },
    alpine_pine:  { sleeve: '#2E6647', labelBg: '#F4F1E3', labelInk: '#1D3326', head: '#3B8C5A', wood: '#CFA978', brass: '#C8A458', striker: '#3F2B24', ribbon: '#D4A24C', flame: '#FFB347' },
    vintage_gold: { sleeve: '#38465C', labelBg: '#FFF6E5', labelInk: '#242B38', head: '#D96B27', wood: '#DFBE8E', brass: '#E3B452', striker: '#4A2B26', ribbon: '#C93B4B', flame: '#FF8C24' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_red;
  const flameHex = resolveHex(accentColor, pal.flame);
  const headHex = resolveHex(accentColor, pal.head);

  const S = scaleVal;
  const boxW = boxWidth * S;
  const boxH = 0.135 * S;
  const boxD = 0.42 * S;
  const footH = 0.010 * S;
  const sleeveT = 0.013 * S;
  const innerW = boxW - 2 * sleeveT;
  const innerH = boxH - 2 * sleeveT;
  const trayW = innerW - 0.014 * S;
  const trayH = innerH - 0.012 * S;
  const trayD = boxD - 0.018 * S;
  const trayWall = 0.011 * S;
  const trayFloor = 0.012 * S;
  const trayCavityH = trayH - trayFloor;
  const trayCenterY = footH + sleeveT + 0.003 * S + trayH * 0.5;
  const maxSlide = trayD * 0.62;
  const rStick = 0.0058 * S;
  const rHead = 0.0094 * S;
  const rGrommet = 0.014 * S;
  const rFlame = 0.022 * S;
  const clipX = boxW * 0.36;
  const clipY = footH + boxH;
  const clipZ = boxD * 0.08;

  const L = strictLayout({
    S, boxW, boxH, boxD, footH, sleeveT, innerW, innerH,
    trayW, trayH, trayD, trayWall, trayFloor, trayCavityH,
    trayCenterY, maxSlide, rStick, rHead, rGrommet, rFlame,
    clipX, clipY, clipZ, hasLitMatch: hasLitMatch ? 1 : 0
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matSleeve = makeMat('mat_sleeve_paper', 'primary_surface', {
    color: pal.sleeve, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matStriker = makeMat('mat_striker_grit', 'stone_mineral', {
    color: pal.striker, roughness: 0.90, metalness: 0.04, microTexture: true, microKind: 'stone'
  });
  const matWood = makeMat('mat_tray_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matHead = makeMat('mat_match_head', 'secondary_trim', {
    color: headHex, roughness: 0.36, metalness: 0.05
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRibbon = makeMat('mat_ribbon_pull', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matChar = makeMat('mat_char_wood', 'secondary_trim', {
    color: '#2B2420', roughness: 0.88, metalness: 0.03
  });
  const matFlameCore = makeMat('mat_flame_core', 'emissive_core', {
    color: '#FFF2B2', roughness: 0.14, metalness: 0.04,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.85 : 0.75,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.75,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matFlameHalo = makeMat('mat_flame_halo', 'glass_clear', {
    color: flameHex, roughness: 0.12, metalness: 0.04,
    transparent: true, opacity: 0.56, depthWrite: false,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.25 : 0.40,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.40,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_red;
    const fHex = rHex(applied.accentColor, p.flame);
    const hHex = rHex(applied.accentColor, p.head);
    if (matByName.mat_sleeve_paper) matByName.mat_sleeve_paper.color.set(p.sleeve);
    if (matByName.mat_striker_grit) matByName.mat_striker_grit.color.set(p.striker);
    if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
    if (matByName.mat_match_head) matByName.mat_match_head.color.set(hHex);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_ribbon_pull) matByName.mat_ribbon_pull.color.set(p.ribbon);
    if (matByName.mat_flame_core) {
      setDayEmissive(matByName.mat_flame_core, fHex, 0.75);
      setNightEmissive(matByName.mat_flame_core, fHex, 1.85);
    }
    if (matByName.mat_flame_halo) {
      matByName.mat_flame_halo.color.set(fHex);
      setDayEmissive(matByName.mat_flame_halo, fHex, 0.40);
      setNightEmissive(matByName.mat_flame_halo, fHex, 1.25);
    }
  });

  // 1. Outer Hollow Cardstock Sleeve (4 non-coplanar slabs, aoOccluder=false)
  const topBotGeo = makeRoundedBox(L.boxW, L.sleeveT, L.boxD, 0.004 * S, 2, smooth);
  const sleeveTop = markNamedPart(makeMesh('sleeve_top', topBotGeo, matSleeve));
  sleeveTop.position.set(0, L.footH + L.boxH - L.sleeveT * 0.5, 0);
  sleeveTop.userData.aoOccluder = false;
  animGroup.add(sleeveTop);

  const sleeveBot = markNamedPart(makeMesh('sleeve_bottom', topBotGeo, matSleeve));
  sleeveBot.position.set(0, L.footH + L.sleeveT * 0.5, 0);
  sleeveBot.userData.aoOccluder = false;
  animGroup.add(sleeveBot);
  topBotGeo.dispose();

  const sideWallGeo = makeRoundedBox(L.sleeveT, L.innerH, L.boxD - 0.006 * S, 0.003 * S, 2, smooth);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wall = markNamedPart(makeMesh(`sleeve_wall_${tag}`, sideWallGeo, matSleeve));
    wall.position.set(sx * (L.boxW * 0.5 - L.sleeveT * 0.5), L.footH + L.boxH * 0.5, 0);
    wall.userData.aoOccluder = false;
    animGroup.add(wall);
  }
  sideWallGeo.dispose();

  // Base corner pads + brass corner guards (stepped proud to prevent Z-fighting)
  const padGeo = makeRoundedBox(0.044 * S, L.footH, 0.044 * S, 0.003 * S, 1, 2.4);
  const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.boxH + 0.008 * S, 0.022 * S, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tx = sx > 0 ? 'l' : 'r';
      const tz = sz > 0 ? 'f' : 'b';
      const pad = makeMesh(`box_pad_${tx}_${tz}`, padGeo, matBrass);
      pad.position.set(sx * (L.boxW * 0.5 - 0.032 * S), L.footH * 0.5, sz * (L.boxD * 0.5 - 0.036 * S));
      animGroup.add(pad);

      const guard = makeMesh(`sleeve_corner_${tx}_${tz}`, guardGeo, matBrass);
      guard.position.set(sx * (L.boxW * 0.5 - 0.004 * S), L.footH + L.boxH * 0.5, sz * (L.boxD * 0.5 - 0.004 * S));
      animGroup.add(guard);
    }
  }
  padGeo.dispose();
  guardGeo.dispose();

  // Striker Plates & Coarse Phosphorus Striker Decals on +X and -X Flanks
  const strikerW = 0.008 * S;
  const strikerH = L.boxH * 0.64;
  const strikerD = L.boxD * 0.80;
  const strikerPlateGeo = makeRoundedBox(strikerW, strikerH, strikerD, 0.002 * S, 1, 2.4);
  const matStrikerDecal = makeCanvasDecal('mat_striker_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.striker;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255,220,180,0.16)';
    ctx2d.lineWidth = 3;
    for (let i = -h; i < w + h; i += 14) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + h, h);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(i + h, 0);
      ctx2d.lineTo(i, h);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#2B1510';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
  }, { width: 256, height: 64, roughness: 0.90, metalness: 0.02 });

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const plate = markNamedPart(makeMesh(`striker_plate_${tag}`, strikerPlateGeo, matStriker));
    plate.position.set(sx * (L.boxW * 0.5 + strikerW * 0.35), L.footH + L.boxH * 0.5, 0);
    animGroup.add(plate);
    mountSurfaceDecal(`striker_decal_${tag}`, plate, matStrikerDecal, [strikerD * 0.90, strikerH * 0.82], {
      face: sx > 0 ? '+x' : '-x',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });
  }
  strikerPlateGeo.dispose();

  // Vintage 512px Top Label Decal (offset slightly left so clip on +X never overlaps)
  const matTopLabel = makeCanvasDecal('mat_matchbox_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.sleeve;
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(30, 30, w - 60, h - 60);

    // Sunburst emblem
    const cx = w * 0.5;
    const cy = h * 0.44;
    ctx2d.fillStyle = pal.brass;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(a - 0.08) * 105, cy + Math.sin(a - 0.08) * 105);
      ctx2d.lineTo(cx + Math.cos(a + 0.08) * 105, cy + Math.sin(a + 0.08) * 105);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = pal.sleeve;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 62, 0, Math.PI * 2);
    ctx2d.fill();

    // Stylized flame glyph
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 42);
    ctx2d.quadraticCurveTo(cx + 34, cy + 4, cx, cy + 38);
    ctx2d.quadraticCurveTo(cx - 34, cy + 4, cx, cy - 42);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF4DC';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 16);
    ctx2d.quadraticCurveTo(cx + 15, cy + 8, cx, cy + 26);
    ctx2d.quadraticCurveTo(cx - 15, cy + 8, cx, cy - 16);
    ctx2d.fill();

    // Crisp bounded vintage typography
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 42px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAMPFIRE', cx, h * 0.18, w - 84);
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('SAFETY MATCHES', cx, h * 0.80, w - 84);
    ctx2d.font = '600 20px sans-serif';
    ctx2d.fillStyle = pal.sleeve;
    ctx2d.fillText('STRIKE ON BOX • EST. 1924', cx, h * 0.89, w - 84);
  }, { width: 384, height: 512, roughness: 0.78, metalness: 0.04 });

  mountSurfaceDecal('matchbox_top_label', sleeveTop, matTopLabel, [L.boxW * 0.72, L.boxD * 0.82], {
    face: '+y',
    offsetUV: [-L.boxW * 0.04, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Sliding Inner Drawer Rig (Zeroed Rest Pose + Prismatic Slide Offset)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.trayCenterY, 0], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.maxSlide] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', [0, 0, 0], [0, 0, openAmount * L.maxSlide]);

  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayWall, L.trayCavityH, 0.004 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('tray_body', trayGeo, matWood));
  trayMesh.position.set(0, 0, 0);
  drawerOffset.add(trayMesh);
  trayGeo.dispose();

  // Tactile Front Brass Grommet & Cloth Pull Ribbon Loop (+Z face of tray)
  const grommetGeo = new THREE.TorusGeometry(L.rGrommet, 0.0038 * S, 8, 16);
  const grommet = markNamedPart(makeMesh('tray_pull_grommet', grommetGeo, matBrass));
  grommet.position.set(0, 0, L.trayD * 0.5 + 0.002 * S);
  drawerOffset.add(grommet);
  grommetGeo.dispose();

  const ribbonGeo = makeTaperedTube(
    [
      [-0.009 * S, 0, L.trayD * 0.5 - 0.004 * S],
      [-0.011 * S, -0.004 * S, L.trayD * 0.5 + 0.026 * S],
      [0, -0.007 * S, L.trayD * 0.5 + 0.042 * S],
      [0.011 * S, -0.004 * S, L.trayD * 0.5 + 0.026 * S],
      [0.009 * S, 0, L.trayD * 0.5 - 0.004 * S]
    ],
    0.0055 * S, 14, 8, { profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0] }
  );
  const pullRibbon = markNamedPart(makeMesh('tray_pull_ribbon', ribbonGeo, matRibbon));
  drawerOffset.add(pullRibbon);
  ribbonGeo.dispose();

  // Back thumb-push brass plate on -Z tray face (for back_34 view detail)
  const backTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW * 0.36, L.trayH * 0.46, 0.008 * S, 0.002 * S, 1, 2.4));
  const backTab = makeMesh('tray_back_push_plate', backTabGeo, matBrass);
  backTab.position.set(0, 0, -L.trayD * 0.5 - 0.002 * S);
  drawerOffset.add(backTab);
  backTabGeo.dispose();

  // 3. Analytical 2-Layer Packed Matchsticks Inside Tray Cavity
  const stickLen = L.trayD - 2 * L.trayWall - 0.036 * S;
  const stickGeo = makeRoundedBox(L.rStick * 1.9, L.rStick * 1.9, stickLen, 0.0016 * S, 1, 2.2);
  const headGeo = makeLatheProfile([
    [0, -L.rHead * 1.25],
    [L.rStick * 0.92, -L.rHead * 1.10],
    [L.rHead * 0.96, -L.rHead * 0.25],
    [L.rHead, L.rHead * 0.35],
    [L.rHead * 0.72, L.rHead * 1.05],
    [0, L.rHead * 1.35]
  ], 10);
  headGeo.rotateX(Math.PI * 0.5);

  const usableW = L.trayW - 2 * L.trayWall - 0.016 * S;
  const pitchX = L.rHead * 2.18;
  const row1Count = Math.max(5, Math.min(9, Math.floor(usableW / pitchX)));
  const row2Count = Math.max(4, row1Count - 1);
  const yFloorLocal = -L.trayH * 0.5 + L.trayFloor;
  const yRow1 = yFloorLocal + L.rHead + 0.002 * S;
  const yRow2 = yRow1 + L.rHead * Math.sqrt(3) + 0.002 * S;

  let mIdx = 0;
  const spawnMatchRow = (count, rowY, zJitterAmp) => {
    const span = (count - 1) * pitchX;
    for (let i = 0; i < count; i++) {
      mIdx++;
      const mx = -span * 0.5 + i * pitchX + (rand() - 0.5) * 0.0018 * S;
      const mz = (rand() - 0.5) * zJitterAmp;
      const yaw = (rand() - 0.5) * 0.038;
      const stick = makeMesh(`match_stick_${mIdx}`, stickGeo, matWood);
      stick.position.set(mx, rowY, mz - L.rHead * 0.65);
      stick.rotation.y = yaw;
      drawerOffset.add(stick);

      const head = makeMesh(`match_head_${mIdx}`, headGeo, matHead);
      head.position.set(mx + Math.sin(yaw) * (stickLen * 0.5), rowY, mz + stickLen * 0.5 - L.rHead * 0.55);
      head.rotation.y = yaw;
      drawerOffset.add(head);
    }
  };
  spawnMatchRow(row1Count, yRow1, 0.008 * S);
  if (yRow2 + L.rHead < L.trayH * 0.5 - 0.004 * S) {
    spawnMatchRow(row2Count, yRow2, 0.010 * S);
  }
  stickGeo.dispose();
  headGeo.dispose();

  // 4. Optional Hero Lit Match Perched on Brass Corner Rest Clip (Structure Knob)
  let flameAnchorPos = [L.clipX, L.clipY + 0.024 * S, L.clipZ];
  if (hasLitMatch) {
    const clipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [-0.018 * S, -0.006 * S], [0.018 * S, -0.006 * S],
        [0.018 * S, 0.024 * S], [0.011 * S, 0.024 * S],
        [0.011 * S, 0.008 * S], [-0.011 * S, 0.008 * S],
        [-0.011 * S, 0.024 * S], [-0.018 * S, 0.024 * S]
      ],
      0.026 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }
    ));
    const clipMesh = markNamedPart(makeMesh('match_rest_clip', clipGeo, matBrass));
    clipMesh.position.set(L.clipX, L.clipY + 0.002 * S, L.clipZ);
    clipMesh.rotation.y = 0.28;
    animGroup.add(clipMesh);
    clipGeo.dispose();

    const litGroup = makeOffsetGroup(animGroup, 'lit_match_assembly', {
      rot: [-0.22, 0.28, 0],
      pos: [L.clipX, L.clipY + 0.016 * S, L.clipZ]
    });

    const litLen = stickLen * 0.88;
    const litStickGeo = makeRoundedBox(L.rStick * 2.0, L.rStick * 2.0, litLen, 0.0018 * S, 1, 2.2);
    const litStick = markNamedPart(makeMesh('lit_match_stick', litStickGeo, matWood));
    litStick.position.set(0, 0, -litLen * 0.08);
    litGroup.add(litStick);
    litStickGeo.dispose();

    const charGeo = makeLatheProfile([
      [0, 0],
      [L.rStick * 1.15, 0.004 * S],
      [L.rHead * 0.92, 0.026 * S],
      [L.rHead * 0.68, 0.044 * S],
      [0, 0.050 * S]
    ], 10);
    charGeo.rotateX(Math.PI * 0.5);
    const charTip = makeMesh('lit_match_char', charGeo, matChar);
    charTip.position.set(0, 0, litLen * 0.38);
    litGroup.add(charTip);
    charGeo.dispose();

    // Upright teardrop flame rising straight in world +Y above charred tip
    const tipZ = litLen * 0.48;
    const flameOriginX = L.clipX + Math.sin(0.28) * Math.cos(0.22) * tipZ;
    const flameOriginY = L.clipY + 0.016 * S + Math.sin(0.22) * tipZ;
    const flameOriginZ = L.clipZ + Math.cos(0.28) * Math.cos(0.22) * tipZ;
    flameAnchorPos = [flameOriginX, flameOriginY + L.rFlame * 2.4, flameOriginZ];

    const flameCoreGeo = makeLatheProfile([
      [0, 0],
      [L.rFlame * 0.56, L.rFlame * 0.45],
      [L.rFlame * 0.50, L.rFlame * 1.05],
      [L.rFlame * 0.18, L.rFlame * 1.75],
      [0, L.rFlame * 2.15]
    ], 12);
    const flameCore = markNamedPart(makeMesh('lit_match_flame_core', flameCoreGeo, matFlameCore, false));
    flameCore.position.set(flameOriginX, flameOriginY, flameOriginZ);
    animGroup.add(flameCore);
    flameCoreGeo.dispose();

    const flameHaloGeo = makeLatheProfile([
      [0, -L.rFlame * 0.15],
      [L.rFlame * 0.92, L.rFlame * 0.55],
      [L.rFlame * 0.84, L.rFlame * 1.35],
      [L.rFlame * 0.34, L.rFlame * 2.35],
      [0, L.rFlame * 2.95]
    ], 12);
    const flameHalo = markNamedPart(makeMesh('lit_match_flame_halo', flameHaloGeo, matFlameHalo, false));
    flameHalo.position.set(flameOriginX, flameOriginY, flameOriginZ);
    animGroup.add(flameHalo);
    flameHaloGeo.dispose();
  }

  // 5. Sockets & Analytical Physics Collider
  addSocket('interior_socket', drawerOffset, [0, yFloorLocal + 0.024 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.footH + L.boxH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, flameAnchorPos, [0, 0, 0], {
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