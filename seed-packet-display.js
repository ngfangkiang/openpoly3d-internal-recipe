// Asset: seed_packet_display | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Tiered botanical garden-shop seed packet display rack with sliding restock drawer & vintage gooseneck lamp
export const meta = {
  id: 'seed_packet_display',
  name: 'Seed Packet Display',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'retail_display', 'openable_drawer', 'customizable_colorway'],
  sceneTags: ['retail', 'shop', 'garden', 'seeds', 'display', 'rack', 'wood', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Front counter ledge below the lowest seed tier for small signage or potted sprouts',
    interior_socket: 'Inside the lower sliding restock drawer for extra seed bundles or small tools',
    top_stack: 'Top header rail for small seasonal toppers or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'botanical_oak',
      options: ['botanical_oak', 'painted_sage', 'rustic_cedar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.70,
      max: 1.10,
      step: 0.04
    },
    shelfTiers: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Botanical Oak Display',
      values: { colorway: 'botanical_oak', accentColor: '', widthSpan: 0.88, shelfTiers: 4, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sage Counter Rack',
      values: { colorway: 'painted_sage', accentColor: '', widthSpan: 0.70, shelfTiers: 3, openAmount: 0.0, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Grand Cedar Nursery Stand',
      values: { colorway: 'rustic_cedar', accentColor: '', widthSpan: 1.10, shelfTiers: 5, openAmount: 0.7, nightMode: false, scale: 1.10 }
    },
    night_or_state: {
      label: 'Evening Shop Glow',
      values: { colorway: 'botanical_oak', accentColor: '#FF9E2C', widthSpan: 0.92, shelfTiers: 4, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Low Herb Stand',
      values: { colorway: 'painted_sage', accentColor: '#56A846', widthSpan: 1.02, shelfTiers: 3, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'potted_herb_crate',
    'garden_shop_counter',
    'watering_can_rack',
    'chalkboard_price_easel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['botanical_oak', 'painted_sage', 'rustic_cedar'], 'botanical_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 0.70, 1.10, 0.88);
  const shelfTiers = clampInt(options.shelfTiers, 3, 5, 4);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, widthSpan, shelfTiers, openAmount, nightMode, scale: scaleVal });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    botanical_oak: { wood: '#9C6B3F', trim: '#6E4726', brass: '#D4A24C', slate: '#263830', shade: '#2E6F40', paper: '#FFF6E5', glow: '#FF9E2C' },
    painted_sage:  { wood: '#6E8F76', trim: '#E5DCC8', brass: '#C9A258', slate: '#2A3138', shade: '#C93B4B', paper: '#FFF8EC', glow: '#FFE184' },
    rustic_cedar:  { wood: '#874D32', trim: '#4D2C1D', brass: '#B88940', slate: '#292D32', shade: '#3B4854', paper: '#F7ECD6', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.botanical_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rackW = widthSpan * S;
  const baseH = 0.39 * S;
  const baseD = 0.48 * S;
  const footH = 0.055 * S;
  const ledgeH = 0.032 * S;
  const counterTopY = footH + baseH + ledgeH;
  const sideThick = 0.036 * S;
  const innerW = rackW - sideThick * 2;
  const tierStepH = 0.205 * S;
  const rackBodyH = shelfTiers * tierStepH + 0.11 * S;
  const rackTopY = counterTopY + rackBodyH;
  const backZ = -baseD * 0.5 + 0.055 * S;
  const cheekFrontBotZ = baseD * 0.5 - 0.085 * S;
  const cheekFrontTopZ = backZ + 0.175 * S;
  const headerW = rackW + 0.032 * S;
  const headerH = 0.25 * S;
  const headerZ = backZ + 0.065 * S;
  const headerCenterY = rackTopY + 0.042 * S + headerH * 0.5;
  const headerTopY = headerCenterY + headerH * 0.5;
  const drawerW = rackW - 0.105 * S;
  const drawerH = baseH - 0.105 * S;
  const drawerD = baseD - 0.085 * S;
  const drawerStroke = 0.28 * S;
  const colCount = Math.max(3, Math.min(5, Math.round(widthSpan / 0.21)));

  const L = strictLayout({
    S, rackW, baseH, baseD, footH, ledgeH, counterTopY,
    sideThick, innerW, tierStepH, rackBodyH, rackTopY,
    backZ, cheekFrontBotZ, cheekFrontTopZ,
    headerW, headerH, headerZ, headerCenterY, headerTopY,
    drawerW, drawerH, drawerD, drawerStroke, colCount, shelfTiers
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const matWood = makeMat('mat_display_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
  const matTrim = makeMat('mat_display_trim', 'secondary_trim', { color: pal.trim, roughness: 0.68, metalness: 0.03 });
  const matBrass = makeMat('mat_display_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matSlate = makeMat('mat_display_slate', 'stone_mineral', { color: pal.slate, roughness: 0.88, metalness: 0.02 });
  const matShade = makeMat('mat_lamp_shade', 'primary_surface', { color: pal.shade, roughness: 0.36, metalness: 0.22 });
  const matPaper = makeMat('mat_packet_paper', 'cloth_accent', { color: pal.paper, roughness: 0.82, metalness: 0.01, microKind: 'cloth' });
  const matGlow = makeMat('mat_seed_bulb', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.botanical_oak;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_display_wood) matByName.mat_display_wood.color.set(p.wood);
    if (matByName.mat_display_trim) matByName.mat_display_trim.color.set(p.trim);
    if (matByName.mat_display_brass) matByName.mat_display_brass.color.set(p.brass);
    if (matByName.mat_display_slate) matByName.mat_display_slate.color.set(p.slate);
    if (matByName.mat_lamp_shade) matByName.mat_lamp_shade.color.set(p.shade);
    if (matByName.mat_packet_paper) matByName.mat_packet_paper.color.set(p.paper);
    if (matByName.mat_seed_bulb) {
      matByName.mat_seed_bulb.color.set(g);
      setDayEmissive(matByName.mat_seed_bulb, g, 0.22);
      setNightEmissive(matByName.mat_seed_bulb, g, 1.55);
    }
  });

  // 1. Base Cabinet Plinth & Turned Bun Feet
  const baseBoxGeo = makeRecessedPanel(L.rackW, L.baseH, L.baseD, 0.044 * S, L.baseD * 0.78, 0.014 * S, { upAxis: '+z' });
  const baseCabinet = markNamedPart(makeMesh('display_base_cabinet', baseBoxGeo, matWood));
  baseCabinet.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseCabinet);
  baseBoxGeo.dispose();

  const counterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.032 * S, L.ledgeH, L.baseD + 0.028 * S, 0.010 * S, 2, smoothVal));
  const counterLedge = markNamedPart(makeMesh('display_counter_ledge', counterGeo, matTrim));
  counterLedge.position.set(0, L.footH + L.baseH + L.ledgeH * 0.5, 0);
  animGroup.add(counterLedge);
  counterGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.032 * S, 0.018 * S], [0.034 * S, 0.036 * S],
    [0.026 * S, L.footH + 0.010 * S], [0, L.footH + 0.010 * S]
  ], 10);
  const ferruleGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.029 * S, 0.016 * S], [0, 0.016 * S]
  ], 10);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.056 * S, 0.038 * S, 0.006 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.rackW * 0.5 - 0.068 * S);
      const fz = sz * (L.baseD * 0.5 - 0.068 * S);
      const foot = makeMesh(`display_foot_${tag}`, footGeo, matTrim);
      foot.position.set(fx, 0, fz);
      const fer = makeMesh(`display_ferrule_${tag}`, ferruleGeo, matBrass);
      fer.position.set(fx, 0, fz);
      const brk = makeMesh(`display_corner_bracket_${tag}`, bracketGeo, matBrass);
      brk.position.set(sx * (L.rackW * 0.5 - 0.012 * S), L.footH + 0.036 * S, sz * (L.baseD * 0.5 - 0.012 * S));
      const riv = makeMesh(`display_corner_rivet_${tag}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.rackW * 0.5 + 0.008 * S), L.footH + 0.036 * S, sz * (L.baseD * 0.5 - 0.012 * S));
      animGroup.add(foot, fer, brk, riv);
    }
  }
  footGeo.dispose(); ferruleGeo.dispose(); bracketGeo.dispose(); rivetGeo.dispose();

  // 2. Sliding Lower Restock Drawer (Zeroed Rest Pose + Offset Sink)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_stock_pivot', animGroup, [0, L.footH + L.baseH * 0.5, L.baseD * 0.5 - 0.030 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('display_drawer_box', drawerBoxGeo, matWood));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.012 * S, 0.026 * S, 0.007 * S, 2, smoothVal));
  const drawerFace = makeMesh('display_drawer_face', drawerFaceGeo, matWood);
  drawerFace.position.set(0, 0, 0.012 * S);
  const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.026 * S, 0.028 * S, 0.008 * S, 2, 2.5));
  const drawerPull = makeMesh('display_drawer_pull', drawerPullGeo, matBrass);
  drawerPull.position.set(0, -0.012 * S, 0.032 * S);
  const labelFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.14 * S, 0.052 * S, 0.012 * S, 0.010 * S, 0.006 * S, 0.003 * S, { upAxis: '+z' }));
  const labelFrame = makeMesh('display_drawer_label_frame', labelFrameGeo, matBrass);
  labelFrame.position.set(0, 0.056 * S, 0.026 * S);
  drawerOff.add(drawerBox, drawerFace, drawerPull, labelFrame);
  drawerBoxGeo.dispose(); drawerFaceGeo.dispose(); drawerPullGeo.dispose(); labelFrameGeo.dispose();

  // Spare bundled seed stacks inside the hollow drawer
  const spareGeo = makeRoundedBox(0.095 * S, 0.048 * S, 0.135 * S, 0.006 * S, 1, 2.4);
  for (let i = 0; i < 3; i++) {
    const sx = (i - 1) * (L.drawerW * 0.27);
    const spare = makeMesh(`drawer_spare_bundle_${i + 1}`, spareGeo, matPaper);
    spare.position.set(sx, -L.drawerH * 0.18, -L.drawerD * 0.44);
    spare.rotation.y = (rand() - 0.5) * 0.16;
    drawerOff.add(spare);
  }
  spareGeo.dispose();

  // 3. Tapered Sculpted Side Cheeks & Finished Rear Backboard
  const cheekPts = [
    [L.backZ, -0.012 * S],
    [L.cheekFrontBotZ, -0.012 * S],
    [L.cheekFrontBotZ, 0.09 * S],
    [L.cheekFrontTopZ, L.rackBodyH],
    [L.backZ, L.rackBodyH]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.sideThick, 0.007 * S, {
    axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`display_side_cheek_${tag}`, cheekGeo, matWood));
    cheek.position.set(sgn * (L.rackW * 0.5 - L.sideThick * 0.5), L.counterTopY, 0);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const backBoardGeo = makeRecessedPanel(L.innerW + 0.012 * S, L.rackBodyH, 0.032 * S, 0.036 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' });
  const backBoard = markNamedPart(makeMesh('display_back_panel', backBoardGeo, matWood));
  backBoard.position.set(0, L.counterTopY + L.rackBodyH * 0.5, L.backZ + 0.016 * S);
  animGroup.add(backBoard);
  backBoardGeo.dispose();

  const rearBattenGeo = makeRoundedBox(L.rackW - 0.04 * S, 0.042 * S, 0.022 * S, 0.006 * S, 1, 2.5);
  for (const [bIdx, frac] of [[1, 0.25], [2, 0.72]]) {
    const batten = makeMesh(`display_rear_batten_${bIdx}`, rearBattenGeo, matTrim);
    batten.position.set(0, L.counterTopY + L.rackBodyH * frac, L.backZ - 0.008 * S);
    animGroup.add(batten);
  }
  rearBattenGeo.dispose();

  const matBackBrand = makeCanvasDecal('mat_display_back_brand', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3E2A1A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BOTANICAL SEED CO.', w * 0.5, h * 0.40, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('HEIRLOOM GARDEN SUPPLY', w * 0.5, h * 0.70, w - 40);
  }, { width: 256, height: 128, roughness: 0.64, metalness: 0.08 });
  mountSurfaceDecal('display_back_brand_decal', backBoard, matBackBrand, [L.innerW * 0.46, 0.16 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Illustrated Seed Packet Artwork Decals (4 Distinct Varieties)
  const SEED_VARIETIES = [
    { name: 'sunflower', title: 'SUNFLOWER', sub: 'GIANT GOLD', bg: '#FFF7DF', band: '#E8A317', petal: '#F7C948', center: '#5E3818', leaf: '#4D9440' },
    { name: 'tomato',    title: 'TOMATO',    sub: 'HEIRLOOM',   bg: '#FFF4F0', band: '#C93B4B', petal: '#E0433E', center: '#FF8A65', leaf: '#3B8C5A' },
    { name: 'carrot',    title: 'CARROT',    sub: 'SWEET ROOT', bg: '#FFF6EB', band: '#D96B27', petal: '#F07E26', center: '#FFA94D', leaf: '#56A846' },
    { name: 'lavender',  title: 'LAVENDER',  sub: 'WILD HERB',  bg: '#F7F2FF', band: '#6F52A8', petal: '#8E6FD1', center: '#C3AEF0', leaf: '#4E8C62' }
  ];
  const packetDecalMats = SEED_VARIETIES.map((v, vIdx) => makeCanvasDecal(`mat_seed_pkt_${v.name}`, (ctx2d, w, h) => {
    ctx2d.fillStyle = v.bg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = v.band;
    ctx2d.fillRect(10, 10, w - 20, 46);
    ctx2d.strokeStyle = v.band;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(v.title, w * 0.5, 34, w - 34);

    // Stylized botanical emblem
    const cx = w * 0.5, cy = h * 0.55;
    ctx2d.fillStyle = v.leaf;
    ctx2d.beginPath();
    ctx2d.ellipse(cx - 28, cy + 32, 24, 11, -0.45, 0, Math.PI * 2);
    ctx2d.ellipse(cx + 28, cy + 32, 24, 11, 0.45, 0, Math.PI * 2);
    ctx2d.fill();

    if (vIdx === 0) {
      ctx2d.fillStyle = v.petal;
      for (let p = 0; p < 10; p++) {
        const a = (p / 10) * Math.PI * 2;
        ctx2d.beginPath();
        ctx2d.ellipse(cx + Math.cos(a) * 34, cy - 4 + Math.sin(a) * 34, 15, 9, a, 0, Math.PI * 2);
        ctx2d.fill();
      }
      ctx2d.fillStyle = v.center;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy - 4, 22, 0, Math.PI * 2);
      ctx2d.fill();
    } else if (vIdx === 1) {
      ctx2d.fillStyle = v.petal;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 38, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = v.center;
      ctx2d.beginPath();
      ctx2d.arc(cx - 12, cy - 12, 11, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = v.leaf;
      ctx2d.fillRect(cx - 6, cy - 48, 12, 18);
    } else if (vIdx === 2) {
      ctx2d.fillStyle = v.petal;
      ctx2d.beginPath();
      ctx2d.moveTo(cx - 24, cy - 28);
      ctx2d.lineTo(cx + 24, cy - 28);
      ctx2d.lineTo(cx, cy + 44);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillStyle = v.leaf;
      ctx2d.fillRect(cx - 16, cy - 48, 32, 20);
    } else {
      ctx2d.fillStyle = v.petal;
      for (let b = 0; b < 4; b++) {
        ctx2d.beginPath();
        ctx2d.ellipse(cx, cy - 30 + b * 18, 22 - b * 2, 11, 0, 0, Math.PI * 2);
        ctx2d.fill();
      }
      ctx2d.fillStyle = v.center;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy - 32, 10, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.fillStyle = '#3B3228';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText(v.sub, w * 0.5, h - 28, w - 34);
  }, { width: 256, height: 256, roughness: 0.58, metalness: 0.02 }));

  // 5. Angled Shelf Tiers, Brass Retainer Bars & Seed Packet Rows
  const shelfThick = 0.022 * S;
  const shelfDepth = 0.145 * S;
  const packetW = Math.min(0.145 * S, (L.innerW - 0.06 * S) / L.colCount - 0.018 * S);
  const packetH = 0.165 * S;
  const packetD = 0.024 * S;

  const shelfGeo = makeRoundedBox(L.innerW + 0.010 * S, shelfThick, shelfDepth, 0.005 * S, 1, 2.5);
  const lipGeo = makeRoundedBox(L.innerW + 0.010 * S, 0.032 * S, 0.016 * S, 0.004 * S, 1, 2.5);
  const priceStripGeo = makeRoundedBox(L.innerW - 0.02 * S, 0.018 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  const packetGeo = makeRoundedBox(packetW, packetH, packetD, 0.003 * S, 1, 2.4);
  const dividerGeo = makeRoundedBox(0.008 * S, 0.075 * S, shelfDepth * 0.78, 0.002 * S, 1, 2.4);

  for (let t = 0; t < L.shelfTiers; t++) {
    const frac = L.shelfTiers > 1 ? t / (L.shelfTiers - 1) : 0.5;
    const tierY = L.counterTopY + 0.075 * S + t * L.tierStepH;
    const frontEdgeZ = L.cheekFrontBotZ * (1 - frac) + L.cheekFrontTopZ * frac;
    const shelfCenterZ = frontEdgeZ - shelfDepth * 0.52;

    const shelf = markNamedPart(makeMesh(`display_shelf_tier_${t + 1}`, shelfGeo, matWood));
    shelf.position.set(0, tierY, shelfCenterZ);
    shelf.rotation.x = -0.18;
    animGroup.add(shelf);

    const lip = makeMesh(`display_shelf_lip_${t + 1}`, lipGeo, matTrim);
    lip.position.set(0, tierY + 0.006 * S, frontEdgeZ - 0.008 * S);
    animGroup.add(lip);

    const priceStrip = makeMesh(`display_price_strip_${t + 1}`, priceStripGeo, matSlate);
    priceStrip.position.set(0, tierY + 0.006 * S, frontEdgeZ + 0.003 * S);
    animGroup.add(priceStrip);

    // Brass wire retainer bar spanning side-to-side
    const barY = tierY + 0.068 * S;
    const barZ = frontEdgeZ - 0.006 * S;
    makeStrutBetween(
      `display_retainer_bar_${t + 1}`,
      [-L.innerW * 0.5, barY, barZ],
      [L.innerW * 0.5, barY, barZ],
      0.0055 * S, matBrass, { parent: animGroup, embed: 0.014 * S }
    );

    // Column dividers and colorful seed packet stacks
    const colSpan = (L.innerW - 0.05 * S) / L.colCount;
    for (let c = 0; c < L.colCount; c++) {
      const cx = -L.innerW * 0.5 + 0.025 * S + colSpan * (c + 0.5);
      if (c > 0) {
        const div = makeMesh(`display_divider_t${t + 1}_c${c}`, dividerGeo, matBrass);
        div.position.set(cx - colSpan * 0.5, tierY + 0.048 * S, shelfCenterZ);
        animGroup.add(div);
      }

      const pkt = makeMesh(`seed_packet_t${t + 1}_c${c + 1}`, packetGeo, matPaper);
      pkt.position.set(cx, tierY + packetH * 0.5 + 0.010 * S, shelfCenterZ + 0.010 * S);
      pkt.rotation.set(-0.22, (rand() - 0.5) * 0.05, (rand() - 0.5) * 0.04);
      animGroup.add(pkt);

      const decalMat = packetDecalMats[(t + c) % packetDecalMats.length];
      mountSurfaceDecal(`seed_pkt_art_t${t + 1}_c${c + 1}`, pkt, decalMat, [packetW * 0.90, packetH * 0.90], {
        face: '+z',
        surfaceOffset: 0.0028 * S,
        parent: pkt
      });
    }
  }
  shelfGeo.dispose(); lipGeo.dispose(); priceStripGeo.dispose(); packetGeo.dispose(); dividerGeo.dispose();

  // 6. Vintage Arched Chalkboard Header Signboard
  for (const sgn of [-1, 1]) {
    const px = sgn * (L.rackW * 0.5 - L.sideThick * 0.5);
    makeStrutBetween(
      `display_header_post_${sgn > 0 ? 'l' : 'r'}`,
      [px, L.rackTopY - 0.015 * S, L.headerZ],
      [px, L.headerCenterY, L.headerZ],
      0.016 * S, matBrass, { parent: animGroup, embed: 0.014 * S }
    );
  }

  const headerFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headerW, L.headerH, 0.036 * S, 0.012 * S, 2, smoothVal));
  const headerFrame = markNamedPart(makeMesh('display_header_frame', headerFrameGeo, matTrim));
  headerFrame.position.set(0, L.headerCenterY, L.headerZ);
  animGroup.add(headerFrame);
  headerFrameGeo.dispose();

  const headerSlateGeo = makeRoundedBox(L.headerW - 0.048 * S, L.headerH - 0.044 * S, 0.014 * S, 0.005 * S, 1, 2.4);
  const headerSlate = markNamedPart(makeMesh('display_header_slate', headerSlateGeo, matSlate));
  headerSlate.position.set(0, L.headerCenterY, L.headerZ + 0.020 * S);
  animGroup.add(headerSlate);
  headerSlateGeo.dispose();

  const matHeaderDecal = makeCanvasDecal('mat_header_chalk_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22332B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8D5A8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FRESH GARDEN SEEDS', w * 0.5, h * 0.42, w - 64);
    ctx2d.fillStyle = '#8FD97A';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('HEIRLOOM  •  FLOWERS  •  HERBS', w * 0.5, h * 0.74, w - 72);
  }, { width: 512, height: 192, roughness: 0.84, metalness: 0.02 });
  mountSurfaceDecal('display_header_sign_decal', headerSlate, matHeaderDecal, [(L.headerW - 0.068 * S), (L.headerH - 0.062 * S)], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 7. Vintage Brass Gooseneck Display Lamp (Day/Night Emissive Focal)
  const flangeGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.028 * S, 0.018 * S], [0.014 * S, 0.026 * S], [0, 0.026 * S]], 12);
  const lampFlange = makeMesh('display_lamp_flange', flangeGeo, matBrass);
  lampFlange.position.set(0, L.headerTopY - 0.006 * S, L.headerZ);
  animGroup.add(lampFlange);
  flangeGeo.dispose();

  const neckPts = [
    [0, L.headerTopY + 0.010 * S, L.headerZ],
    [0, L.headerTopY + 0.125 * S, L.headerZ + 0.020 * S],
    [0, L.headerTopY + 0.165 * S, L.headerZ + 0.135 * S],
    [0, L.headerTopY + 0.115 * S, L.headerZ + 0.220 * S]
  ];
  const neckGeo = makeTaperedTube(neckPts, [0.011 * S, 0.010 * S, 0.009 * S, 0.009 * S], 14, 8, { capEnds: true });
  const lampNeck = markNamedPart(makeMesh('display_lamp_gooseneck', neckGeo, matBrass));
  animGroup.add(lampNeck);
  neckGeo.dispose();

  const shadeGeo = makeLatheProfile([
    [0.022 * S, 0.072 * S], [0.078 * S, 0], [0.068 * S, 0], [0.018 * S, 0.064 * S]
  ], 14);
  const lampShade = markNamedPart(makeMesh('display_lamp_shade', shadeGeo, matShade));
  lampShade.position.set(0, L.headerTopY + 0.056 * S, L.headerZ + 0.215 * S);
  lampShade.rotation.x = -0.34;
  animGroup.add(lampShade);
  shadeGeo.dispose();

  const bulbGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
  const lampBulb = markNamedPart(makeMesh('display_lamp_bulb', bulbGeo, matGlow, false));
  lampBulb.position.set(0, L.headerTopY + 0.076 * S, L.headerZ + 0.205 * S);
  animGroup.add(lampBulb);
  bulbGeo.dispose();

  // 8. Asymmetric Side Utility Cup & Garden Scoop (Right Cheek)
  const cupX = -L.rackW * 0.5 - 0.042 * S;
  const cupY = L.counterTopY + 0.22 * S;
  const cupZ = L.backZ + 0.16 * S;
  makeStrutBetween('display_side_cup_hook', [-L.rackW * 0.5 + 0.008 * S, cupY + 0.045 * S, cupZ], [cupX, cupY + 0.045 * S, cupZ], 0.008 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
  const cupGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.042 * S, 0.095 * S], [0.036 * S, 0.095 * S], [0.027 * S, 0.012 * S], [0, 0.012 * S]
  ], 12);
  const sideCup = markNamedPart(makeMesh('display_side_utility_cup', cupGeo, matShade));
  sideCup.position.set(cupX, cupY - 0.045 * S, cupZ);
  animGroup.add(sideCup);
  cupGeo.dispose();

  const scoopHandle = makeMesh('display_side_scoop_handle', makeRoundedBox(0.014 * S, 0.115 * S, 0.014 * S, 0.004 * S, 1, 2.5), matTrim);
  scoopHandle.position.set(cupX - 0.005 * S, cupY + 0.045 * S, cupZ + 0.004 * S);
  scoopHandle.rotation.z = 0.22;
  animGroup.add(scoopHandle);

  // 9. Sockets & Analytical Physics Collider
  addSocket('tabletop_center', animGroup, [0, L.counterTopY, L.baseD * 0.36], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.headerTopY, L.headerZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_seed_display_body',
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