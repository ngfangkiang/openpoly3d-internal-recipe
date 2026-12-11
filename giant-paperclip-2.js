// Asset: giant_paperclip | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized oversized Gem paperclip game prop seated in a weighted rubberized desk cradle with optional clipped memo card & vinyl grip sleeves.
// Rig: static_diorama (bottom-only), 24-36 authored meshes, 4-view detail, localized day/night LED accents.

export const meta = {
  id: 'giant_paperclip',
  name: 'Giant Paperclip',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'obstacle_prop', 'landmark_marker', 'customizable_colorway'],
  sceneTags: ['paperclip', 'office', 'giant', 'stationery', 'minigame', 'prop', 'desk'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top arch apex of the paperclip for stacking small props or status beacons',
    slot_1: 'Front weighted desk pedestal ledge for miniature stationery or pickups',
    slot_2: 'Front inner wire tongue face for attaching badges or VFX signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'chrome_office',
      options: ['chrome_office', 'candy_vinyl', 'brass_executive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    clipHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.80,
      min: 1.35,
      max: 2.25,
      step: 0.15
    },
    hasMemoCard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasClipSleeves: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Chrome Office Hero',
      values: { colorway: 'chrome_office', accentColor: '', clipHeight: 1.80, hasMemoCard: true, hasClipSleeves: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Wire Clip',
      values: { colorway: 'chrome_office', accentColor: '', clipHeight: 1.35, hasMemoCard: false, hasClipSleeves: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Brass Executive',
      values: { colorway: 'brass_executive', accentColor: '', clipHeight: 2.25, hasMemoCard: true, hasClipSleeves: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Desk Night Mode',
      values: { colorway: 'candy_vinyl', accentColor: '#00E5FF', clipHeight: 1.80, hasMemoCard: true, hasClipSleeves: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Vinyl Sleeved Clip',
      values: { colorway: 'candy_vinyl', accentColor: '#FF9E2C', clipHeight: 1.95, hasMemoCard: false, hasClipSleeves: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'giant_binder_clip',
    'oversized_sticky_note_pad',
    'giant_desk_pushpin',
    'stylized_pencil_cup'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeTaperedTube, makeLatheProfile,
    makeSubdividedSheet, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['chrome_office', 'candy_vinyl', 'brass_executive'], 'chrome_office');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const clipHeight = clamp(options.clipHeight, 1.35, 2.25, 1.80);
  const hasMemoCard = options.hasMemoCard !== undefined ? Boolean(options.hasMemoCard) : true;
  const hasClipSleeves = options.hasClipSleeves !== undefined ? Boolean(options.hasClipSleeves) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, clipHeight, hasMemoCard, hasClipSleeves, nightMode, scale: scaleVal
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
    chrome_office:   { wire: '#C4D0DC', base: '#3A414A', trim: '#525964', sleeve: '#2F6FD6', paper: '#FFF6E5', tab: '#FF8A80', hardware: '#D4A24C', glow: '#00E5FF' },
    candy_vinyl:     { wire: '#2F6FD6', base: '#463C54', trim: '#7A6B8E', sleeve: '#FF5E7E', paper: '#FFF9E8', tab: '#FFD166', hardware: '#F2C14E', glow: '#FF3B6B' },
    brass_executive: { wire: '#D4A24C', base: '#3B2E26', trim: '#6E4726', sleeve: '#3B8C5A', paper: '#F7EFE0', tab: '#C93B4B', hardware: '#B8C4D0', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.chrome_office;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const clipH = clipHeight * S;
  const rWire = 0.046 * S;
  const footH = 0.028 * S;
  const baseH = 0.132 * S;
  const deckY = footH + baseH;
  const outerHalfW = clipH * 0.19;
  const innerHalfW = outerHalfW * 0.54;
  const baseW = Math.max(0.78 * S, outerHalfW * 2.55);
  const baseD = 0.44 * S;
  const zFront = rWire * 1.30;
  const zBack = -rWire * 1.30;
  const wireBottomY = deckY + rWire * 0.62;
  const yBotOuter = wireBottomY + outerHalfW;
  const yTopOuter = wireBottomY + clipH - outerHalfW;
  const yBotInner = yBotOuter + outerHalfW * 0.44;
  const yInnerTip = yTopOuter - outerHalfW * 0.16;
  const yOuterTip = yTopOuter - outerHalfW * 0.56;
  const xTopCenter = (outerHalfW - innerHalfW) * 0.5;
  const rxTop = (outerHalfW + innerHalfW) * 0.5;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, clipH, rWire, footH, baseH, deckY, outerHalfW, innerHalfW,
    baseW, baseD, zFront, zBack, wireBottomY, yBotOuter, yTopOuter,
    yBotInner, yInnerTip, yOuterTip, xTopCenter, rxTop, smooth
  });

  const isVinylWire = colorway === 'candy_vinyl';
  const matWire = makeMat('mat_clip_wire', 'metal_hardware', {
    color: pal.wire,
    roughness: isVinylWire ? 0.36 : 0.24,
    metalness: isVinylWire ? 0.14 : 0.56,
    hdrMetalness: isVinylWire ? 0.22 : 0.92,
    clearcoat: isVinylWire ? 0.45 : 0.12,
    clearcoatRoughness: 0.18
  });
  const matBase = makeMat('mat_pedestal_base', 'secondary_trim', {
    color: pal.base,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matTrim = makeMat('mat_pedestal_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.32,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matHardware = makeMat('mat_clip_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSleeve = makeMat('mat_clip_sleeve', 'primary_surface', {
    color: pal.sleeve,
    roughness: 0.44,
    metalness: 0.04,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matPaper = makeMat('mat_memo_paper', 'cloth_accent', {
    color: pal.paper,
    roughness: 0.88,
    metalness: 0.0
  });
  const matTab = makeMat('mat_memo_tab', 'cloth_accent', {
    color: pal.tab,
    roughness: 0.62,
    metalness: 0.02
  });
  const matGlow = makeMat('mat_clip_beacon', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.chrome_office;
    const gHex = rHex(applied.accentColor, p.glow);
    const vinylMode = applied.colorway === 'candy_vinyl';
    if (matByName.mat_clip_wire) {
      matByName.mat_clip_wire.color.set(p.wire);
      setBasePbr(matByName.mat_clip_wire, {
        roughness: vinylMode ? 0.36 : 0.24,
        metalness: vinylMode ? 0.14 : 0.56,
        hdrMetalness: vinylMode ? 0.22 : 0.92
      });
    }
    if (matByName.mat_pedestal_base) matByName.mat_pedestal_base.color.set(p.base);
    if (matByName.mat_pedestal_trim) matByName.mat_pedestal_trim.color.set(p.trim);
    if (matByName.mat_clip_hardware) matByName.mat_clip_hardware.color.set(p.hardware);
    if (matByName.mat_clip_sleeve) matByName.mat_clip_sleeve.color.set(p.sleeve);
    if (matByName.mat_memo_paper) matByName.mat_memo_paper.color.set(p.paper);
    if (matByName.mat_memo_tab) matByName.mat_memo_tab.color.set(p.tab);
    if (matByName.mat_clip_beacon) {
      matByName.mat_clip_beacon.color.set(gHex);
      setDayEmissive(matByName.mat_clip_beacon, gHex, 0.16);
      setNightEmissive(matByName.mat_clip_beacon, gHex, 1.35);
    }
  });

  // 1. Weighted Desk Cradle Pedestal (Grounded at y = 0)
  const pedestalMeshes = [];
  const baseGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.024 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.93, taperAnchor: 'bottom'
  });
  const baseMesh = markNamedPart(makeMesh('clip_pedestal_base', baseGeo, matBase));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  pedestalMeshes.push(baseMesh);
  baseGeo.dispose();

  const trimH = 0.026 * S;
  const trimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.94, trimH, L.baseD * 0.90, 0.010 * S, 2, L.smooth));
  const trimMesh = markNamedPart(makeMesh('clip_pedestal_trim', trimGeo, matTrim));
  trimMesh.position.set(0, L.deckY + trimH * 0.35, 0);
  animGroup.add(trimMesh);
  pedestalMeshes.push(trimMesh);
  trimGeo.dispose();

  const footGeo = makeRoundedBox(0.11 * S, L.footH + 0.008 * S, 0.11 * S, 0.012 * S, 1, 2.4);
  for (const [fxIdx, sx] of [-1, 1].entries()) {
    for (const [fzIdx, sz] of [-1, 1].entries()) {
      const foot = makeMesh(`pedestal_foot_${fxIdx}_${fzIdx}`, footGeo, matTrim);
      foot.position.set(sx * (L.baseW * 0.5 - 0.085 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.075 * S));
      animGroup.add(foot);
      pedestalMeshes.push(foot);
    }
  }
  footGeo.dispose();

  // Twin sculpted cradle jaws clamping the bottom outer U-bend
  const jawH = L.rWire * 2.35;
  const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, jawH, 0.14 * S, 0.016 * S, 2, L.smooth, 0.88));
  const rBolt = 0.018 * S;
  const boltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(rBolt, rBolt * 1.12, 0.022 * S, lodSeg(8, 6)));

  for (const [jIdx, sx] of [-1, 1].entries()) {
    const jx = sx * L.outerHalfW * 0.52;
    const jaw = markNamedPart(makeMesh(`clip_cradle_jaw_${jIdx === 0 ? 'r' : 'l'}`, jawGeo, matTrim));
    jaw.position.set(jx, L.deckY + jawH * 0.42, L.zBack);
    animGroup.add(jaw);
    pedestalMeshes.push(jaw);

    for (const [bIdx, sz] of [-1, 1].entries()) {
      const bolt = makeMesh(`cradle_bolt_${jIdx}_${bIdx}`, boltGeo, matHardware);
      bolt.position.set(jx + sx * 0.022 * S, L.deckY + trimH * 0.82, L.zBack + sz * 0.095 * S);
      animGroup.add(bolt);
    }
  }
  jawGeo.dispose();
  boltGeo.dispose();

  // Decorative magnetic cap pads on pedestal shoulders (top-down detail)
  const rMagnet = 0.044 * S;
  const magnetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [rMagnet, 0], [rMagnet, 0.014 * S], [rMagnet * 0.82, 0.024 * S], [0, 0.024 * S]
  ], lodSeg(14, 10)));
  for (const [mIdx, sx] of [-1, 1].entries()) {
    const mag = makeMesh(`base_magnet_${mIdx === 0 ? 'r' : 'l'}`, magnetGeo, matHardware);
    mag.position.set(sx * (L.baseW * 0.36), L.deckY + trimH * 0.72, L.baseD * 0.14);
    animGroup.add(mag);
  }
  magnetGeo.dispose();

  // Front nameplate + localized night LED bar + rear spec plate (back_34 detail)
  const frontPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.068 * S, 0.018 * S, 0.006 * S, 1, 2.5));
  const frontPlate = markNamedPart(makeMesh('front_nameplate', frontPlateGeo, matTrim));
  frontPlate.position.set(0, L.footH + L.baseH * 0.56, L.baseD * 0.5 + 0.004 * S);
  animGroup.add(frontPlate);
  frontPlateGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_clip_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CLIP-XL 01', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('front_nameplate_decal', frontPlate, matFrontDecal, [0.24 * S, 0.052 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const beaconBarGeo = makeRoundedBox(0.18 * S, 0.016 * S, 0.014 * S, 0.005 * S, 1, 2.4);
  const beaconBar = markNamedPart(makeMesh('status_beacon_base', beaconBarGeo, matGlow, false));
  beaconBar.position.set(0, L.footH + L.baseH * 0.22, L.baseD * 0.5 + 0.005 * S);
  animGroup.add(beaconBar);
  beaconBarGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.064 * S, 0.018 * S, 0.006 * S, 1, 2.5));
  const rearPlate = markNamedPart(makeMesh('rear_spec_plate', rearPlateGeo, matTrim));
  rearPlate.position.set(0, L.footH + L.baseH * 0.52, -L.baseD * 0.5 - 0.004 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_clip_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E5ECF2';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO.1 GEM · XL', w * 0.5, h * 0.52, w - 24);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.20 });
  mountSurfaceDecal('rear_spec_decal', rearPlate, matRearDecal, [0.20 * S, 0.048 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. Hero Giant Gem Paperclip Continuous 3D Wire
  const clipPts = [];
  const pushLine = (p0, p1, steps, skipFirst) => {
    for (let i = skipFirst ? 1 : 0; i <= steps; i++) {
      const t = i / steps;
      clipPts.push([
        p0[0] + (p1[0] - p0[0]) * t,
        p0[1] + (p1[1] - p0[1]) * t,
        p0[2] + (p1[2] - p0[2]) * t
      ]);
    }
  };
  const pushArc = (cx, cy, rx, ry, a0, a1, z0, z1, steps) => {
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      const a = a0 + (a1 - a0) * t;
      clipPts.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, z0 + (z1 - z0) * t]);
    }
  };

  // Start at inner-right top end -> down -> inner bottom U -> up inner-left -> top arch -> down outer-right -> bottom outer U -> up outer-left end
  pushLine([L.innerHalfW, L.yInnerTip, L.zFront], [L.innerHalfW, L.yBotInner, L.zFront], 4, false);
  pushArc(0, L.yBotInner, L.innerHalfW, L.innerHalfW, 0, -Math.PI, L.zFront, L.zFront, 8);
  pushLine([-L.innerHalfW, L.yBotInner, L.zFront], [-L.innerHalfW, L.yTopOuter, L.zFront], 5, true);
  pushArc(L.xTopCenter, L.yTopOuter, L.rxTop, L.outerHalfW, Math.PI, 0, L.zFront, L.zBack, 10);
  pushLine([L.outerHalfW, L.yTopOuter, L.zBack], [L.outerHalfW, L.yBotOuter, L.zBack], 6, true);
  pushArc(0, L.yBotOuter, L.outerHalfW, L.outerHalfW, 0, -Math.PI, L.zBack, L.zBack, 10);
  pushLine([-L.outerHalfW, L.yBotOuter, L.zBack], [-L.outerHalfW, L.yOuterTip, L.zBack], 4, true);

  const wireGeo = makeTaperedTube(clipPts, L.rWire, lodSeg(76, 48), lodSeg(14, 10), {
    profile: 'round', capEnds: true
  });
  const wireMesh = markNamedPart(makeMesh('paperclip_wire_main', wireGeo, matWire));
  animGroup.add(wireMesh);
  wireGeo.dispose();

  const wireGroupMeshes = [wireMesh];

  // Machined rounded wire end-caps + brass ferrule collars at both tips
  const tipCapGeo = makeLatheProfile([
    [0, -0.008 * S], [L.rWire * 1.02, -0.008 * S], [L.rWire * 1.02, 0.012 * S],
    [L.rWire * 0.72, 0.032 * S], [0, 0.040 * S]
  ], lodSeg(14, 10));
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S], [L.rWire * 1.22, -0.022 * S], [L.rWire * 1.26, 0],
    [L.rWire * 1.22, 0.022 * S], [0, 0.022 * S]
  ], lodSeg(14, 10)));

  const tipInner = markNamedPart(makeMesh('wire_tip_inner', tipCapGeo, matHardware));
  tipInner.position.set(L.innerHalfW, L.yInnerTip, L.zFront);
  animGroup.add(tipInner);

  const collarInner = makeMesh('tip_collar_inner', collarGeo, matHardware);
  collarInner.position.set(L.innerHalfW, L.yInnerTip - 0.024 * S, L.zFront);
  animGroup.add(collarInner);

  const tipOuter = markNamedPart(makeMesh('wire_tip_outer', tipCapGeo, matHardware));
  tipOuter.position.set(-L.outerHalfW, L.yOuterTip, L.zBack);
  animGroup.add(tipOuter);

  const collarOuter = makeMesh('tip_collar_outer', collarGeo, matHardware);
  collarOuter.position.set(-L.outerHalfW, L.yOuterTip - 0.024 * S, L.zBack);
  animGroup.add(collarOuter);

  tipCapGeo.dispose();
  collarGeo.dispose();

  // 3. Optional Structure Knob A: Clipped Stylized Giant Memo Card + Asymmetric Sticky Tab
  if (hasMemoCard) {
    const cardW = L.outerHalfW * 2.55;
    const cardH = L.clipH * 0.62;
    const cardY = L.yBotOuter + L.clipH * 0.34;
    const cardGeo = makeSubdividedSheet(cardW, cardH, 0.014 * S, {
      segX: 10, segY: 12, curveZ: 0.038 * S, wrapCurvX: 0.35, centered: true
    });
    const cardMesh = markNamedPart(makeMesh('memo_card_body', cardGeo, matPaper));
    cardMesh.position.set(0.03 * S, cardY, 0);
    cardMesh.rotation.set(0, 0, -0.045);
    animGroup.add(cardMesh);
    wireGroupMeshes.push(cardMesh);
    cardGeo.dispose();

    const matMemoDecal = makeCanvasDecal('mat_memo_card_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#D94B59';
      ctx2d.fillRect(0, 0, w, 58);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('MEMO · TASK LIST', 24, 30, w - 48);
      ctx2d.strokeStyle = '#C9D6E3';
      ctx2d.lineWidth = 3;
      for (let row = 0; row < 6; row++) {
        const ry = 104 + row * 48;
        ctx2d.beginPath();
        ctx2d.moveTo(24, ry);
        ctx2d.lineTo(w - 24, ry);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#3A414A';
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.fillText('[x] BUILD GIANT CLIP', 28, 92, w - 56);
      ctx2d.fillText('[x] PIN HERO MEMO', 28, 140, w - 56);
      ctx2d.fillText('[ ] LAUNCH LEVEL', 28, 188, w - 56);
    }, { width: 320, height: 384, roughness: 0.86, metalness: 0.0 });
    mountSurfaceDecal('memo_card_front_decal', cardMesh, matMemoDecal, [cardW * 0.88, cardH * 0.86], {
      face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });

    // Asymmetric index flag tab sticking out right edge (hero asymmetry)
    const tabGeo = makeRoundedBox(0.18 * S, 0.14 * S, 0.018 * S, 0.006 * S, 1, 2.3);
    const tabMesh = markNamedPart(makeMesh('memo_index_tab', tabGeo, matTab));
    tabMesh.position.set(0.03 * S + cardW * 0.5 + 0.045 * S, cardY + cardH * 0.24, 0.008 * S);
    tabMesh.rotation.set(0, 0.06, -0.08);
    animGroup.add(tabMesh);
    tabGeo.dispose();

    // Secondary mini sticky note tucked at jaunty angle on lower-left corner
    const miniGeo = makeRoundedBox(0.24 * S, 0.22 * S, 0.016 * S, 0.005 * S, 1, 2.3);
    const miniNote = markNamedPart(makeMesh('memo_mini_sticky', miniGeo, matTab));
    miniNote.position.set(-cardW * 0.30, cardY - cardH * 0.26, 0.018 * S);
    miniNote.rotation.set(0.03, -0.04, 0.12);
    animGroup.add(miniNote);
    miniGeo.dispose();
  }

  // 4. Optional Structure Knob B: Ribbed Vinyl Grip Sleeves + Cross-Collar + Glow Rings
  if (hasClipSleeves) {
    const sleeveH = L.clipH * 0.24;
    const rSleeve = L.rWire * 1.48;
    const sleeveProfile = [
      [0, -sleeveH * 0.5],
      [L.rWire * 1.12, -sleeveH * 0.5],
      [rSleeve, -sleeveH * 0.42],
      [rSleeve * 0.94, -sleeveH * 0.22],
      [rSleeve, -sleeveH * 0.08],
      [rSleeve * 0.94, 0.0],
      [rSleeve, sleeveH * 0.08],
      [rSleeve * 0.94, sleeveH * 0.22],
      [rSleeve, sleeveH * 0.42],
      [L.rWire * 1.12, sleeveH * 0.5],
      [0, sleeveH * 0.5]
    ];
    const sleeveGeo = makeLatheProfile(sleeveProfile, lodSeg(16, 12));
    const glowRingGeo = new THREE.TorusGeometry(rSleeve * 0.98, 0.012 * S, 8, lodSeg(16, 12));

    const sleevePositions = [
      ['r', L.outerHalfW, (L.yBotOuter + L.yTopOuter) * 0.48, L.zBack],
      ['l', -L.innerHalfW, (L.yBotInner + L.yTopOuter) * 0.54, L.zFront]
    ];
    for (const [sideTag, sx, sy, sz] of sleevePositions) {
      const slv = markNamedPart(makeMesh(`wire_grip_sleeve_${sideTag}`, sleeveGeo, matSleeve));
      slv.position.set(sx, sy, sz);
      animGroup.add(slv);

      const gRing = makeMesh(`status_beacon_ring_${sideTag}`, glowRingGeo, matGlow, false);
      gRing.rotation.x = Math.PI * 0.5;
      gRing.position.set(sx, sy, sz);
      animGroup.add(gRing);
    }
    sleeveGeo.dispose();
    glowRingGeo.dispose();

    // Bolted structural cross-collar near lower-inner transition
    const collarBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.outerHalfW * 2.18, 0.085 * S, L.rWire * 2.4, 0.014 * S, 2, L.smooth));
    const collarBar = markNamedPart(makeMesh('wire_clamp_bridge', collarBarGeo, matTrim));
    collarBar.position.set(0, L.yBotOuter + 0.04 * S, L.zBack);
    animGroup.add(collarBar);
    collarBarGeo.dispose();

    const rRivet = 0.014 * S;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    for (const [rIdx, rx] of [-L.outerHalfW * 0.72, L.outerHalfW * 0.72].entries()) {
      for (const [rzIdx, sz] of [-1, 1].entries()) {
        const riv = makeMesh(`bridge_rivet_${rIdx}_${rzIdx}`, rivetGeo, matHardware);
        riv.position.set(rx, L.yBotOuter + 0.04 * S, L.zBack + sz * (L.rWire * 1.18));
        animGroup.add(riv);
      }
    }
    rivetGeo.dispose();
  }

  // 5. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [L.xTopCenter, L.yTopOuter + L.outerHalfW + L.rWire, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.deckY + trimH * 0.85, L.baseD * 0.30], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [0, (L.yBotInner + L.yTopOuter) * 0.52, L.zFront + L.rWire], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(pedestalMeshes, {
    name: 'col_clip_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(wireGroupMeshes, {
    name: 'col_clip_wire_frame',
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