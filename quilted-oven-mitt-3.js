// Asset: quilted_oven_mitt | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Direction: vinyl_chibi
// Sculpted quilted oven mitt with opposable thumb, piping seams, silicone grip ribs, cuff badge & hanging loop.

export const meta = {
  id: 'quilted_oven_mitt',
  name: 'Quilted Oven Mitt',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'kitchen_tool', 'customizable_colorway'],
  sceneTags: ['kitchen', 'oven_mitt', 'baking', 'culinary', 'cooking', 'food', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grasp anchor for character pickup or kitchen rack placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gingham_crimson',
      options: ['gingham_crimson', 'sage_botanical', 'midnight_chef']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mittLength: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.36,
      max: 0.50,
      step: 0.02
    },
    hasSiliconeGrip: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHangLoop: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Baker Mitt',
      values: { colorway: 'gingham_crimson', accentColor: '', mittLength: 0.42, hasSiliconeGrip: true, hasHangLoop: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Pastry Mitt',
      values: { colorway: 'sage_botanical', accentColor: '', mittLength: 0.36, hasSiliconeGrip: false, hasHangLoop: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Pitmaster Gauntlet',
      values: { colorway: 'midnight_chef', accentColor: '', mittLength: 0.50, hasSiliconeGrip: true, hasHangLoop: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Thermo-Glow Hearth Mitt',
      values: { colorway: 'midnight_chef', accentColor: '#FF9E2C', mittLength: 0.44, hasSiliconeGrip: true, hasHangLoop: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Heritage Cloth Mitt',
      values: { colorway: 'sage_botanical', accentColor: '#E6B84C', mittLength: 0.46, hasSiliconeGrip: false, hasHangLoop: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cast_iron_skillet',
    'wooden_rolling_pin',
    'ceramic_mixing_bowl',
    'fresh_sourdough_loaf'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLoftSurface, makeTaperedTube, makeRoundedBox,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gingham_crimson', 'sage_botanical', 'midnight_chef'], 'gingham_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mittLength = clamp(options.mittLength, 0.36, 0.50, 0.42);
  const hasSiliconeGrip = options.hasSiliconeGrip !== undefined ? Boolean(options.hasSiliconeGrip) : true;
  const hasHangLoop = options.hasHangLoop !== undefined ? Boolean(options.hasHangLoop) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, mittLength, hasSiliconeGrip, hasHangLoop, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    gingham_crimson: {
      fabric: '#C93B4B',
      cuff: '#FFF6E5',
      trim: '#8E2532',
      lining: '#4A2B2E',
      silicone: '#2E333B',
      leather: '#6E4726',
      brass: '#D4A24C',
      thermo: '#FF9E2C'
    },
    sage_botanical: {
      fabric: '#5A8F6B',
      cuff: '#F5EEDB',
      trim: '#355E44',
      lining: '#2D3F34',
      silicone: '#3E4652',
      leather: '#7A5230',
      brass: '#D9AE59',
      thermo: '#FF9E2C'
    },
    midnight_chef: {
      fabric: '#2F435E',
      cuff: '#D8DFE8',
      trim: '#1E293B',
      lining: '#1F242D',
      silicone: '#C93B4B',
      leather: '#5A3A22',
      brass: '#E2B455',
      thermo: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.gingham_crimson;
  const thermoHex = resolveHex(accentColor, pal.thermo);

  const S = scaleVal;
  const totalH = mittLength * S;
  const cuffH = totalH * 0.24;
  const bodyH = totalH - cuffH;
  const halfW = 0.094 * S;
  const halfD = 0.044 * S;
  const rPiping = 0.0085 * S;
  const rGrommet = 0.015 * S;
  const rRivet = 0.0055 * S;
  const L = strictLayout({
    S, totalH, cuffH, bodyH, halfW, halfD, rPiping, rGrommet, rRivet,
    hasSiliconeGrip, hasHangLoop
  });

  const matFabric = makeMat('mat_mitt_fabric', 'primary_surface', {
    color: pal.fabric,
    roughness: 0.86,
    metalness: 0.0,
    microKind: 'cloth_fold',
    weathering: roleProfile.weatheringPreset
  });
  const matCuff = makeMat('mat_mitt_cuff', 'cloth_accent', {
    color: pal.cuff,
    roughness: 0.82,
    metalness: 0.0,
    microKind: 'cloth'
  });
  const matTrim = makeMat('mat_mitt_trim', 'cloth_accent', {
    color: pal.trim,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'cloth'
  });
  const matLining = makeMat('mat_mitt_lining', 'cloth_accent', {
    color: pal.lining,
    roughness: 0.90,
    metalness: 0.0
  });
  const matSilicone = makeMat('mat_mitt_silicone', 'secondary_trim', {
    color: pal.silicone,
    roughness: 0.34,
    metalness: 0.04,
    microKind: 'rubber'
  });
  const matLeather = makeMat('mat_mitt_leather', 'wood_natural', {
    color: pal.leather,
    roughness: 0.70,
    metalness: 0.03,
    microKind: 'leather'
  });
  const matBrass = makeMat('mat_mitt_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matThermo = makeMat('mat_mitt_thermo', 'emissive_core', {
    color: thermoHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: thermoHex,
    emissiveIntensity: nightMode ? 1.35 : 0.12,
    dayEmissive: thermoHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: thermoHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gingham_crimson;
    const tHex = rHex(applied.accentColor, p.thermo);
    if (matByName.mat_mitt_fabric) matByName.mat_mitt_fabric.color.set(p.fabric);
    if (matByName.mat_mitt_cuff) matByName.mat_mitt_cuff.color.set(p.cuff);
    if (matByName.mat_mitt_trim) matByName.mat_mitt_trim.color.set(p.trim);
    if (matByName.mat_mitt_lining) matByName.mat_mitt_lining.color.set(p.lining);
    if (matByName.mat_mitt_silicone) matByName.mat_mitt_silicone.color.set(p.silicone);
    if (matByName.mat_mitt_leather) matByName.mat_mitt_leather.color.set(p.leather);
    if (matByName.mat_mitt_brass) matByName.mat_mitt_brass.color.set(p.brass);
    if (matByName.mat_mitt_thermo) {
      matByName.mat_mitt_thermo.color.set(tHex);
      setDayEmissive(matByName.mat_mitt_thermo, tHex, 0.12);
      setNightEmissive(matByName.mat_mitt_thermo, tHex, 1.35);
    }
  });

  const evalBodyRx = (u) => {
    if (u <= 0.66) {
      const k = u / 0.66;
      return L.halfW * (0.90 + 0.14 * Math.sin(k * Math.PI * 0.78));
    }
    const d = Math.min(1, (u - 0.66) / 0.34);
    return L.halfW * (0.08 + 0.94 * Math.sqrt(Math.max(0, 1 - d * d)));
  };

  const evalBodyRz = (u) => {
    if (u <= 0.66) {
      const k = u / 0.66;
      return L.halfD * (0.88 + 0.22 * Math.sin(k * Math.PI * 0.85));
    }
    const d = Math.min(1, (u - 0.66) / 0.34);
    return L.halfD * (0.10 + 0.94 * Math.sqrt(Math.max(0, 1 - d * d)));
  };

  // 1. Plump cuffed base collar & inner dark lining
  const cuffPts = [
    [0, 0, 0],
    [0, L.cuffH * 0.35, 0],
    [0, L.cuffH * 0.72, 0],
    [0, L.cuffH + 0.008 * S, 0]
  ];
  const cuffStations = [
    { t: 0.0, profile: 'circle', scaleX: L.halfW * 1.00, scaleY: L.halfD * 1.06 },
    { t: 0.35, profile: 'circle', scaleX: L.halfW * 1.03, scaleY: L.halfD * 1.10 },
    { t: 0.72, profile: 'circle', scaleX: L.halfW * 1.00, scaleY: L.halfD * 1.06 },
    { t: 1.0, profile: 'circle', scaleX: L.halfW * 0.95, scaleY: L.halfD * 0.98 }
  ];
  const cuffGeo = makeLoftSurface(cuffPts, cuffStations, {
    tubularSeg: 10, radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
  });
  const cuffMesh = markNamedPart(makeMesh('mitt_cuff_base', cuffGeo, matCuff));
  animGroup.add(cuffMesh);
  cuffGeo.dispose();

  const liningGeo = makeRoundedBox(L.halfW * 1.48, 0.016 * S, L.halfD * 1.48, 0.006 * S, 1, 2.4);
  const liningMesh = makeMesh('mitt_inner_lining', liningGeo, matLining);
  liningMesh.position.set(0, 0.009 * S, 0);
  animGroup.add(liningMesh);
  liningGeo.dispose();

  const makeEllipseLoop = (rx, rz, yPos) => {
    const pts = [];
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      pts.push([Math.cos(a) * rx, yPos, Math.sin(a) * rz]);
    }
    return pts;
  };

  const botTrimGeo = makeTaperedTube(makeEllipseLoop(L.halfW * 1.01, L.halfD * 1.07, 0.009 * S), L.rPiping, 20, 8, { closed: true });
  animGroup.add(markNamedPart(makeMesh('mitt_cuff_trim_bot', botTrimGeo, matTrim)));
  botTrimGeo.dispose();

  const topTrimGeo = makeTaperedTube(makeEllipseLoop(L.halfW * 0.96, L.halfD * 1.00, L.cuffH + 0.006 * S), L.rPiping * 0.95, 20, 8, { closed: true });
  animGroup.add(markNamedPart(makeMesh('mitt_cuff_trim_top', topTrimGeo, matTrim)));
  topTrimGeo.dispose();

  // 2. Main quilted mitten body pouch + rounded finger dome
  const bodyPts = [];
  const bodyStations = [];
  const bodySteps = 10;
  for (let i = 0; i <= bodySteps; i++) {
    const u = i / bodySteps;
    const y = (L.cuffH - 0.014 * S) + u * (L.bodyH + 0.014 * S);
    bodyPts.push([0, y, 0]);
    bodyStations.push({ t: u, profile: 'circle', scaleX: evalBodyRx(u), scaleY: evalBodyRz(u) });
  }
  const bodyGeo = makeLoftSurface(bodyPts, bodyStations, {
    tubularSeg: 18, radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
  });
  const bodyMesh = markNamedPart(makeMesh('mitt_palm_body', bodyGeo, matFabric));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 3. Sculpted opposable thumb deeply embedded into +X palm
  const thumbPts = [
    [L.halfW * 0.44, L.cuffH + L.bodyH * 0.22, L.halfD * 0.14],
    [L.halfW * 0.92, L.cuffH + L.bodyH * 0.32, L.halfD * 0.20],
    [L.halfW * 1.32, L.cuffH + L.bodyH * 0.48, L.halfD * 0.24],
    [L.halfW * 1.50, L.cuffH + L.bodyH * 0.63, L.halfD * 0.23],
    [L.halfW * 1.54, L.cuffH + L.bodyH * 0.69, L.halfD * 0.21]
  ];
  const thumbStations = [
    { t: 0.0, profile: 'circle', scaleX: 0.036 * S, scaleY: 0.032 * S },
    { t: 0.28, profile: 'circle', scaleX: 0.038 * S, scaleY: 0.034 * S },
    { t: 0.62, profile: 'circle', scaleX: 0.035 * S, scaleY: 0.031 * S },
    { t: 0.88, profile: 'circle', scaleX: 0.024 * S, scaleY: 0.022 * S },
    { t: 1.0, profile: 'circle', scaleX: 0.005 * S, scaleY: 0.005 * S }
  ];
  const thumbGeo = makeLoftSurface(thumbPts, thumbStations, {
    tubularSeg: 12, radialSeg: 12, normalHint: [0, 0, 1], smoothCapNormals: true
  });
  animGroup.add(markNamedPart(makeMesh('mitt_thumb_body', thumbGeo, matFabric)));
  thumbGeo.dispose();

  const gussetGeo = makeRoundedBox(0.034 * S, 0.036 * S, L.halfD * 1.48, 0.010 * S, 1, 2.4);
  const gusset = makeMesh('mitt_thumb_crotch_gusset', gussetGeo, matTrim);
  gusset.position.set(L.halfW * 0.94, L.cuffH + L.bodyH * 0.50, L.halfD * 0.14);
  gusset.rotation.z = -0.35;
  animGroup.add(gusset);
  gussetGeo.dispose();

  // 4. Outer perimeter bias-tape seam piping along -X edge, over dome, down +X upper edge
  const seamPts = [];
  for (let i = 0; i <= 8; i++) {
    const u = (i / 8) * 0.96;
    const y = L.cuffH + u * L.bodyH;
    seamPts.push([-(evalBodyRx(u) + 0.002 * S), y, 0]);
  }
  seamPts.push([0, L.totalH + 0.003 * S, 0]);
  for (let i = 7; i >= 4; i--) {
    const u = (i / 8) * 0.96;
    const y = L.cuffH + u * L.bodyH;
    seamPts.push([evalBodyRx(u) + 0.002 * S, y, 0]);
  }
  const seamGeo = makeTaperedTube(seamPts, L.rPiping * 0.82, 22, 8);
  animGroup.add(markNamedPart(makeMesh('mitt_edge_piping', seamGeo, matTrim)));
  seamGeo.dispose();

  // 5. Quilted batting cushion bolsters on both front (+Z) and back (-Z) faces
  const quiltRows = [
    { idx: 1, u: 0.24, wMul: 1.24, h: 0.050 * S },
    { idx: 2, u: 0.48, wMul: 1.32, h: 0.054 * S },
    { idx: 3, u: 0.72, wMul: 1.06, h: 0.046 * S }
  ];
  for (const row of quiltRows) {
    const y = L.cuffH + row.u * L.bodyH;
    const rx = evalBodyRx(row.u);
    const rz = evalBodyRz(row.u);
    const puffW = rx * row.wMul;
    const puffGeo = makeRoundedBox(puffW, row.h, 0.022 * S, 0.010 * S, 1, 2.3);
    const frontPuff = makeMesh(`mitt_quilt_puff_f${row.idx}`, puffGeo, matFabric);
    frontPuff.position.set(0, y, rz - 0.004 * S);
    animGroup.add(frontPuff);

    const backPuff = makeMesh(`mitt_quilt_puff_b${row.idx}`, puffGeo, matFabric);
    backPuff.position.set(0, y, -(rz - 0.004 * S));
    animGroup.add(backPuff);
    puffGeo.dispose();
  }

  // 6. Optional silicone heat-grip ribs on front palm and thumb
  if (L.hasSiliconeGrip) {
    const gripRows = [
      { idx: 1, u: 0.16, wMul: 1.08 },
      { idx: 2, u: 0.34, wMul: 1.26 },
      { idx: 3, u: 0.50, wMul: 1.28 },
      { idx: 4, u: 0.66, wMul: 1.12 },
      { idx: 5, u: 0.80, wMul: 0.82 }
    ];
    for (const g of gripRows) {
      const y = L.cuffH + g.u * L.bodyH;
      const rx = evalBodyRx(g.u);
      const rz = evalBodyRz(g.u);
      const barW = rx * g.wMul;
      const barGeo = makeRoundedBox(barW, 0.013 * S, 0.014 * S, 0.005 * S, 1, 2.4);
      const bar = makeMesh(`mitt_silicone_grip_${g.idx}`, barGeo, matSilicone);
      bar.position.set(0, y, rz + 0.008 * S);
      animGroup.add(bar);
      barGeo.dispose();
    }

    const tGripGeo = makeRoundedBox(0.036 * S, 0.011 * S, 0.012 * S, 0.004 * S, 1, 2.4);
    for (const [ti, tx, ty, tz] of [
      [1, L.halfW * 1.12, L.cuffH + L.bodyH * 0.41, L.halfD * 0.22 + 0.030 * S],
      [2, L.halfW * 1.34, L.cuffH + L.bodyH * 0.54, L.halfD * 0.23 + 0.026 * S]
    ]) {
      const tg = makeMesh(`mitt_thumb_grip_${ti}`, tGripGeo, matSilicone);
      tg.position.set(tx, ty, tz);
      tg.rotation.z = 0.62;
      animGroup.add(tg);
    }
    tGripGeo.dispose();
  }

  // 7. Front cuff brand badge, canvas decal, brass rivets & thermochromic heat-pip
  const badgeW = L.halfW * 1.04;
  const badgeH = L.cuffH * 0.52;
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(badgeW, badgeH, 0.014 * S, 0.005 * S, 1, 2.6));
  const badgeMesh = markNamedPart(makeMesh('mitt_cuff_badge_frame', badgeGeo, matLeather));
  badgeMesh.position.set(0, L.cuffH * 0.52, L.halfD * 1.07);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_mitt_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4E3119';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BAKE 450F', w * 0.44, h * 0.52, w * 0.62);
  }, { width: 256, height: 128, roughness: 0.45, metalness: 0.12 });

  mountSurfaceDecal('mitt_cuff_badge_decal', badgeMesh, matBadgeDecal, [badgeW * 0.84, badgeH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const pipBezelGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.011 * S, 0.0035 * S, 8, 12));
  const pipBezel = makeMesh('mitt_thermo_bezel', pipBezelGeo, matBrass);
  pipBezel.position.set(badgeW * 0.34, L.cuffH * 0.52, L.halfD * 1.07 + 0.008 * S);
  animGroup.add(pipBezel);
  pipBezelGeo.dispose();

  const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0095 * S, 0)));
  const pipMesh = markNamedPart(makeMesh('mitt_thermo_pip', pipGeo, matThermo, false));
  pipMesh.position.set(badgeW * 0.34, L.cuffH * 0.52, L.halfD * 1.07 + 0.011 * S);
  animGroup.add(pipMesh);
  pipGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const [ri, rx] of [[1, -badgeW * 0.42], [2, badgeW * 0.42]]) {
    const rv = makeMesh(`mitt_cuff_rivet_${ri}`, rivetGeo, matBrass);
    rv.position.set(rx, L.cuffH * 0.52, L.halfD * 1.07 + 0.008 * S);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // 8. Back woven care tag (back_34 craftsmanship detail)
  const backTagGeo = makeRoundedBox(0.044 * S, 0.028 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const backTag = makeMesh('mitt_back_woven_tag', backTagGeo, matTrim);
  backTag.position.set(-L.halfW * 0.26, L.cuffH * 0.54, -(L.halfD * 1.08));
  animGroup.add(backTag);
  backTagGeo.dispose();

  // 9. Optional side hanging loop, brass grommet & D-ring at -X cuff edge
  if (L.hasHangLoop) {
    const loopAnchorX = -L.halfW * 0.98;
    const loopAnchorY = L.cuffH * 0.56;

    const anchorTabGeo = makeRoundedBox(0.024 * S, 0.036 * S, 0.022 * S, 0.005 * S, 1, 2.4);
    const anchorTab = makeMesh('mitt_loop_anchor_tab', anchorTabGeo, matLeather);
    anchorTab.position.set(loopAnchorX, loopAnchorY, 0);
    animGroup.add(anchorTab);
    anchorTabGeo.dispose();

    const grommetGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rGrommet * 0.72, 0.004 * S, 8, 14));
    const grommet = makeMesh('mitt_grommet_ring', grommetGeo, matBrass);
    grommet.position.set(loopAnchorX - 0.006 * S, loopAnchorY, 0);
    animGroup.add(grommet);
    grommetGeo.dispose();

    const loopPts = [
      [loopAnchorX + 0.006 * S, loopAnchorY + 0.010 * S, 0],
      [loopAnchorX - 0.028 * S, loopAnchorY + 0.020 * S, 0],
      [loopAnchorX - 0.056 * S, loopAnchorY + 0.002 * S, 0],
      [loopAnchorX - 0.034 * S, loopAnchorY - 0.020 * S, 0],
      [loopAnchorX + 0.006 * S, loopAnchorY - 0.010 * S, 0]
    ];
    const loopGeo = makeTaperedTube(loopPts, 0.0065 * S, 14, 6, { profile: 'strap' });
    animGroup.add(markNamedPart(makeMesh('mitt_hang_loop', loopGeo, matTrim)));
    loopGeo.dispose();

    const ringGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.016 * S, 0.0038 * S, 8, 14));
    const hangRing = makeMesh('mitt_hang_dring', ringGeo, matBrass);
    hangRing.rotation.y = Math.PI * 0.5;
    hangRing.position.set(loopAnchorX - 0.064 * S, loopAnchorY + 0.002 * S, 0);
    animGroup.add(hangRing);
    ringGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.totalH * 0.48, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_mitt_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}