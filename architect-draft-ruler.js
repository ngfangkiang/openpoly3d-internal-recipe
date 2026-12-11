// Asset: architect_draft_ruler | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Architect's stylized drafting ruler with articulated protractor arm & sliding vernier cursor
// Rig: hinge_mechanism (lever_pivot + prismatic drawer_cursor_pivot) | Pivot: bottom-center

export const meta = {
  id: 'architect_draft_ruler',
  name: 'Architect Drafting Ruler',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_tool', 'craft_prop', 'customizable_colorway'],
  sceneTags: ['drafting', 'ruler', 'architect', 'workshop', 'crafting', 'tool', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top deck of the drafting head for resting blueprints, compasses, or small tools',
    slot_1: 'Sliding vernier cursor sighting point for measurement VFX or marker pins',
    slot_2: 'Stylus trough anchor on the head rim for pens or drafting pencils'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_walnut',
      options: ['artisan_walnut', 'blueprint_cobalt', 'brass_architect']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rulerLength: {
      type: 'number',
      group: 'proportion',
      default: 0.74,
      min: 0.56,
      max: 0.96,
      step: 0.04
    },
    hasMagnifierKit: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Walnut Ruler',
      values: { colorway: 'artisan_walnut', accentColor: '', rulerLength: 0.74, hasMagnifierKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Scale',
      values: { colorway: 'blueprint_cobalt', accentColor: '', rulerLength: 0.56, hasMagnifierKit: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Master Brass T-Square',
      values: { colorway: 'brass_architect', accentColor: '', rulerLength: 0.96, hasMagnifierKit: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Illuminated Blueprint Scale',
      values: { colorway: 'blueprint_cobalt', accentColor: '#00E5FF', rulerLength: 0.78, hasMagnifierKit: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Extended Protractor Ruler',
      values: { colorway: 'brass_architect', accentColor: '#FF9E2C', rulerLength: 0.88, hasMagnifierKit: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_drafting_compass',
    'architect_blueprint_tube',
    'wooden_drafting_table',
    'brass_inkwell_quill'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_walnut', 'blueprint_cobalt', 'brass_architect'], 'artisan_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rulerLength = clamp(options.rulerLength, 0.56, 0.96, 0.74);
  const hasMagnifierKit = options.hasMagnifierKit !== undefined ? Boolean(options.hasMagnifierKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, rulerLength, hasMagnifierKit, openAmount, nightMode, scale: scaleVal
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
    artisan_walnut:   { body: '#8C5A32', trim: '#D4A24C', dark: '#3A414A', pad: '#6E4726', scaleBg: '#F4EBD8', scaleInk: '#2E2318', accent: '#FF9E2C', pencil: '#C93B4B' },
    blueprint_cobalt: { body: '#2F6FD6', trim: '#B8C4D0', dark: '#2E333B', pad: '#454C56', scaleBg: '#EEF5FB', scaleInk: '#1A2B44', accent: '#00E5FF', pencil: '#FF9E2C' },
    brass_architect:  { body: '#5A3422', trim: '#E2B44C', dark: '#4A3A2E', pad: '#5A3A22', scaleBg: '#F7ECD5', scaleInk: '#2D1E12', accent: '#38E5A2', pencil: '#2F6FD6' }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_walnut;
  const glowHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const totalLen = rulerLength * S;
  const headW = 0.135 * S;
  const headD = 0.255 * S;
  const headH = 0.044 * S;
  const padH = 0.010 * S;
  const bladeLen = totalLen - headW * 0.65;
  const bladeD = 0.118 * S;
  const bladeH = 0.024 * S;
  const headCenterX = -totalLen * 0.5 + headW * 0.5;
  const bladeStartX = headCenterX + headW * 0.35;
  const bladeCenterX = bladeStartX + bladeLen * 0.5;
  const bladeTipX = bladeStartX + bladeLen;
  const bladeBaseY = padH + 0.008 * S;
  const bladeTopY = bladeBaseY + bladeH;
  const headTopY = padH + headH;
  const rBoss = 0.046 * S;
  const rThumb = 0.018 * S;
  const rLens = 0.036 * S;
  const rGrommet = 0.020 * S;
  const rPencil = 0.0085 * S;
  const cursorW = 0.088 * S;
  const cursorRestX = bladeStartX + bladeLen * 0.28;
  const cursorTravel = Math.max(0.08 * S, bladeLen * 0.44);
  const armLen = Math.min(0.24 * S, bladeLen * 0.42);

  const L = strictLayout({
    S, totalLen, headW, headD, headH, padH,
    bladeLen, bladeD, bladeH,
    headCenterX, bladeStartX, bladeCenterX, bladeTipX,
    bladeBaseY, bladeTopY, headTopY,
    rBoss, rThumb, rLens, rGrommet, rPencil,
    cursorW, cursorRestX, cursorTravel, armLen
  });

  const matBody = makeMat('mat_ruler_body', 'wood_natural', {
    color: pal.body, roughness: 0.72, metalness: 0.04,
    microKind: colorway === 'blueprint_cobalt' ? 'metal' : 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_ruler_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal'
  });
  const matDark = makeMat('mat_ruler_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85,
    microKind: 'knurled_grip'
  });
  const matPad = makeMat('mat_ruler_pad', 'secondary_trim', {
    color: pal.pad, roughness: 0.88, metalness: 0.0,
    microKind: 'cork'
  });
  const matPencil = makeMat('mat_ruler_pencil', 'cloth_accent', {
    color: pal.pencil, roughness: 0.44, metalness: 0.04
  });
  const matGlass = makeMat('mat_ruler_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_ruler_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_walnut;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_ruler_body) matByName.mat_ruler_body.color.set(p.body);
    if (matByName.mat_ruler_trim) matByName.mat_ruler_trim.color.set(p.trim);
    if (matByName.mat_ruler_dark) matByName.mat_ruler_dark.color.set(p.dark);
    if (matByName.mat_ruler_pad) matByName.mat_ruler_pad.color.set(p.pad);
    if (matByName.mat_ruler_pencil) matByName.mat_ruler_pencil.color.set(p.pencil);
    if (matByName.mat_ruler_glow) {
      matByName.mat_ruler_glow.color.set(gHex);
      setDayEmissive(matByName.mat_ruler_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_ruler_glow, gHex, 1.35);
    }
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  // 1. Primary Massing: T-Square Drafting Head + Anti-Slip Cork Feet
  const headGeo = makeRoundedBox(L.headW, L.headH, L.headD, 0.012 * S, { segments: 2, smoothness: smoothVal, taper: 0.96 });
  const headMesh = markNamedPart(makeMesh('ruler_head_base', headGeo, matBody));
  headMesh.position.set(L.headCenterX, L.padH + L.headH * 0.5, 0);
  animGroup.add(headMesh);
  headGeo.dispose();

  const headDeckGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.headW * 0.78, 0.012 * S, L.headD * 0.76, 0.012 * S, 0.005 * S, 0.003 * S, { upAxis: '+y' }));
  const headDeck = markNamedPart(makeMesh('ruler_head_deck', headDeckGeo, matDark));
  headDeck.position.set(L.headCenterX, L.headTopY + 0.003 * S, 0);
  animGroup.add(headDeck);
  headDeckGeo.dispose();

  const headPadGeo = makeRoundedBox(L.headW * 0.72, L.padH, 0.056 * S, 0.004 * S, 2, 2.2);
  for (const [sideTag, sz] of [['f', 1], ['b', -1]]) {
    const pad = makeMesh(`ruler_pad_head_${sideTag}`, headPadGeo, matPad);
    pad.position.set(L.headCenterX, L.padH * 0.5, sz * (L.headD * 0.34));
    animGroup.add(pad);
  }
  headPadGeo.dispose();

  const tipPadGeo = makeRoundedBox(0.052 * S, L.padH + 0.008 * S, L.bladeD * 0.70, 0.004 * S, 2, 2.2);
  const tipPad = makeMesh('ruler_pad_tip', tipPadGeo, matPad);
  tipPad.position.set(L.bladeTipX - 0.045 * S, (L.padH + 0.008 * S) * 0.5, -0.008 * S);
  animGroup.add(tipPad);
  tipPadGeo.dispose();

  // 2. Primary Massing: Beveled Drafting Blade + Inlaid Brass Straightedge Rail
  const bladeProfile = [
    [-L.bladeD * 0.50, -L.bladeH * 0.50],
    [L.bladeD * 0.50, -L.bladeH * 0.50],
    [L.bladeD * 0.50, -L.bladeH * 0.16],
    [L.bladeD * 0.18, L.bladeH * 0.50],
    [-L.bladeD * 0.44, L.bladeH * 0.50],
    [-L.bladeD * 0.50, L.bladeH * 0.24]
  ];
  const bladeGeo = makeBeveledExtrude(bladeProfile, L.bladeLen, 0.004 * S, {
    axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2, smoothBevel: true
  });
  const bladeMesh = markNamedPart(makeMesh('ruler_blade_main', bladeGeo, matBody));
  bladeMesh.position.set(L.bladeCenterX, L.bladeBaseY + L.bladeH * 0.5, 0);
  animGroup.add(bladeMesh);
  bladeGeo.dispose();

  const edgeRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeLen - 0.016 * S, 0.008 * S, 0.014 * S, 0.002 * S, 1, 2.8));
  const edgeRail = markNamedPart(makeMesh('ruler_inking_edge', edgeRailGeo, matTrim));
  edgeRail.position.set(L.bladeCenterX, L.bladeBaseY + 0.006 * S, L.bladeD * 0.50 + 0.002 * S);
  animGroup.add(edgeRail);
  edgeRailGeo.dispose();

  const spineTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeLen - 0.020 * S, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.8));
  const spineTrim = makeMesh('ruler_spine_trim', spineTrimGeo, matDark);
  spineTrim.position.set(L.bladeCenterX, L.bladeBaseY + L.bladeH * 0.54, -L.bladeD * 0.50 - 0.002 * S);
  animGroup.add(spineTrim);
  spineTrimGeo.dispose();

  // 3. Secondary Hardware: Head-to-Blade Brass Junction Plate, Rivets & Hanging Tip Grommet
  const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.014 * S, L.bladeD + 0.022 * S, 0.004 * S, 1, 2.8));
  const bridgeMesh = markNamedPart(makeMesh('ruler_junction_plate', bridgeGeo, matTrim));
  bridgeMesh.position.set(L.bladeStartX + 0.014 * S, L.bladeTopY + 0.004 * S, 0);
  animGroup.add(bridgeMesh);
  bridgeGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const [ri, rx, rz] of [
    [1, L.bladeStartX - 0.006 * S, L.bladeD * 0.34],
    [2, L.bladeStartX - 0.006 * S, -L.bladeD * 0.34],
    [3, L.bladeStartX + 0.032 * S, L.bladeD * 0.34],
    [4, L.bladeStartX + 0.032 * S, -L.bladeD * 0.34]
  ]) {
    const rivet = makeMesh(`ruler_junction_rivet_${ri}`, rivetGeo, matDark);
    rivet.position.set(rx, L.bladeTopY + 0.010 * S, rz);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.bladeH + 0.006 * S, L.bladeD + 0.008 * S, 0.005 * S, 2, 2.6));
  const tipCap = markNamedPart(makeMesh('ruler_tip_ferrule', tipCapGeo, matTrim));
  tipCap.position.set(L.bladeTipX - 0.004 * S, L.bladeBaseY + L.bladeH * 0.5, 0);
  animGroup.add(tipCap);
  tipCapGeo.dispose();

  const grommetGeo = new THREE.TorusGeometry(L.rGrommet, 0.0055 * S, 8, 16);
  const grommet = makeMesh('ruler_hang_grommet', grommetGeo, matTrim);
  grommet.rotation.x = Math.PI / 2;
  grommet.position.set(L.bladeTipX + L.rGrommet * 0.65, L.bladeBaseY + L.bladeH * 0.5, 0);
  animGroup.add(grommet);
  grommetGeo.dispose();

  // Rear calibration bracket on -Z face of head for back_34 richness
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.72, L.headH * 0.58, 0.010 * S, 0.003 * S, 1, 2.8));
  const rearPlate = markNamedPart(makeMesh('ruler_rear_badge', rearPlateGeo, matTrim));
  rearPlate.position.set(L.headCenterX, L.padH + L.headH * 0.52, -L.headD * 0.5 - 0.003 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  // 4. Protractor Boss + Circular Degree Dial Decal + Articulated Bevel Arm (lever_pivot)
  const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBoss, 0],
    [L.rBoss, 0.008 * S],
    [L.rBoss * 0.92, 0.013 * S],
    [0, 0.013 * S]
  ], 24));
  const bossMesh = markNamedPart(makeMesh('ruler_protractor_boss', bossGeo, matTrim));
  bossMesh.position.set(L.headCenterX, L.headTopY + 0.004 * S, 0);
  animGroup.add(bossMesh);
  bossGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_ruler_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = pal.scaleBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.scaleInk;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 4, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let deg = 0; deg < 360; deg += 15) {
      const a = (deg * Math.PI) / 180;
      const inner = deg % 45 === 0 ? rad * 0.66 : rad * 0.78;
      ctx2d.lineWidth = deg % 45 === 0 ? 3.5 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
      ctx2d.lineTo(cx + Math.cos(a) * (rad - 8), cy + Math.sin(a) * (rad - 8));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = pal.scaleInk;
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('0°', cx + rad * 0.46, cy, 36);
    ctx2d.fillText('90°', cx, cy - rad * 0.46, 44);
    ctx2d.fillText('180°', cx - rad * 0.46, cy, 48);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.15 });
  mountSurfaceDecal('ruler_protractor_dial', bossMesh, matDialDecal, [L.rBoss * 1.66, L.rBoss * 1.66], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.headCenterX, L.headTopY + 0.017 * S, 0], {
    role: 'protractor_arm',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-60, 60] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, openAmount * 0.85, 0] });

  const armPts = [
    [-0.022 * S, -0.014 * S],
    [L.armLen, -0.008 * S],
    [L.armLen + 0.018 * S, 0],
    [L.armLen, 0.008 * S],
    [-0.022 * S, 0.014 * S]
  ];
  const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armPts, 0.009 * S, 0.002 * S, {
    axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  const armMesh = markNamedPart(makeMesh('ruler_protractor_arm', armGeo, matTrim));
  armMesh.position.set(0, 0.005 * S, 0);
  leverOffset.add(armMesh);
  armGeo.dispose();

  const thumbGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rThumb * 0.62, 0],
    [L.rThumb * 0.62, 0.010 * S],
    [L.rThumb, 0.012 * S],
    [L.rThumb, 0.024 * S],
    [L.rThumb * 0.78, 0.028 * S],
    [0, 0.028 * S]
  ], 18));
  const thumbKnob = markNamedPart(makeMesh('ruler_lock_thumbscrew', thumbGeo, matDark));
  thumbKnob.position.set(0, 0.006 * S, 0);
  leverOffset.add(thumbKnob);
  thumbGeo.dispose();

  const armPip = makeMesh('ruler_arm_pip', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.007 * S, 0))), matGlow, false);
  armPip.position.set(L.armLen - 0.006 * S, 0.011 * S, 0);
  leverOffset.add(armPip);

  // 5. High-Res Engraved Graduation Scale Decal (+Y Blade) & Rear Spec Decal (-Z Head)
  const matScaleDecal = makeCanvasDecal('mat_ruler_scale_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.scaleBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.scaleInk;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    const totalTicks = 60;
    const padX = 24;
    const spanW = w - padX * 2;
    ctx2d.fillStyle = pal.scaleInk;
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    for (let i = 0; i <= totalTicks; i++) {
      const tx = padX + (i / totalTicks) * spanW;
      const isMajor = i % 10 === 0;
      const isMid = i % 5 === 0;
      const tickH = isMajor ? 42 : isMid ? 28 : 16;
      ctx2d.lineWidth = isMajor ? 3 : 1.5;
      ctx2d.beginPath();
      ctx2d.moveTo(tx, h - 6);
      ctx2d.lineTo(tx, h - 6 - tickH);
      ctx2d.stroke();
      if (isMajor) {
        ctx2d.fillText(`${i / 2}`, tx, h - 54, 34);
      }
    }
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('DRAFTING SCALE · 1:100 MM', padX, 26, w - padX * 2);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.08 });
  mountSurfaceDecal('ruler_scale_markings', bladeMesh, matScaleDecal, [L.bladeLen * 0.84, L.bladeD * 0.56], {
    face: '+y',
    offsetUV: [0.015 * S, 0.010 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_ruler_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = pal.scaleBg;
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARCH-STD · CAL 0.1MM', w * 0.5, h * 0.5, w - 28);
  }, { width: 256, height: 80, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('ruler_rear_spec_plate', rearPlate, matRearDecal, [L.headW * 0.62, L.headH * 0.44], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 6. Prismatic Sliding Vernier Cursor (drawer_cursor_pivot -> cursor_slide_offset)
  const cursorPivot = markNamedPart(mountPivotAtLocal('drawer_cursor_pivot', animGroup, [L.cursorRestX, L.bladeBaseY + L.bladeH * 0.5, 0], {
    role: 'cursor_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [0, L.cursorTravel] },
    defaultOpenRatio: openAmount
  }));
  const cursorOffset = makeOffsetGroup(cursorPivot, 'cursor_slide_offset', [0, 0, 0], [openAmount * L.cursorTravel, 0, 0]);

  const cursorFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.cursorW, 0.014 * S, L.bladeD + 0.026 * S, 0.014 * S, 0.006 * S, 0.003 * S, { upAxis: '+y' }));
  const cursorFrame = markNamedPart(makeMesh('ruler_cursor_frame', cursorFrameGeo, matTrim));
  cursorFrame.position.set(0, L.bladeH * 0.5 + 0.006 * S, 0);
  cursorOffset.add(cursorFrame);
  cursorFrameGeo.dispose();

  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cursorW * 0.92, L.bladeH + 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.6));
  for (const [sTag, sz] of [['f', 1], ['b', -1]]) {
    const shoe = makeMesh(`ruler_cursor_shoe_${sTag}`, shoeGeo, matDark);
    shoe.position.set(0, 0.002 * S, sz * (L.bladeD * 0.5 + 0.010 * S));
    cursorOffset.add(shoe);
  }
  shoeGeo.dispose();

  const cursorKnobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.008 * S, 0],
    [0.008 * S, 0.008 * S],
    [0.013 * S, 0.010 * S],
    [0.013 * S, 0.018 * S],
    [0.010 * S, 0.021 * S],
    [0, 0.021 * S]
  ], 16));
  const cursorKnob = makeMesh('ruler_cursor_knob', cursorKnobGeo, matDark);
  cursorKnob.position.set(0, L.bladeH * 0.5 + 0.010 * S, -L.bladeD * 0.5 - 0.008 * S);
  cursorOffset.add(cursorKnob);
  cursorKnobGeo.dispose();

  // 7. Structure Toggle: Magnifier Lens Kit + Companion Drafting Pencil
  if (hasMagnifierKit) {
    const lensRingGeo = new THREE.TorusGeometry(L.rLens, 0.006 * S, 10, 22);
    const lensRing = markNamedPart(makeMesh('ruler_magnifier_bezel', lensRingGeo, matTrim));
    lensRing.rotation.x = Math.PI / 2;
    lensRing.position.set(0, L.bladeH * 0.5 + 0.028 * S, 0.008 * S);
    cursorOffset.add(lensRing);
    lensRingGeo.dispose();

    const lensDomeGeo = new THREE.SphereGeometry(L.rLens * 0.92, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.45);
    const lensDome = markNamedPart(makeMesh('ruler_magnifier_glass', lensDomeGeo, matGlass, false));
    lensDome.scale.set(1, 0.34, 1);
    lensDome.position.set(0, L.bladeH * 0.5 + 0.026 * S, 0.008 * S);
    cursorOffset.add(lensDome);
    lensDomeGeo.dispose();

    const glowRingGeo = new THREE.TorusGeometry(L.rLens * 0.84, 0.0025 * S, 8, 22);
    const glowRing = makeMesh('ruler_reticle_glow', glowRingGeo, matGlow, false);
    glowRing.rotation.x = Math.PI / 2;
    glowRing.position.set(0, L.bladeH * 0.5 + 0.024 * S, 0.008 * S);
    cursorOffset.add(glowRing);
    glowRingGeo.dispose();

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.020 * S, 0.010 * S, 0.002 * S, 1, 2.4));
    for (const sx of [-1, 1]) {
      const post = makeMesh(`ruler_lens_post_${sx > 0 ? 'l' : 'r'}`, postGeo, matDark);
      post.position.set(sx * (L.rLens * 0.96), L.bladeH * 0.5 + 0.018 * S, 0.008 * S);
      cursorOffset.add(post);
    }
    postGeo.dispose();

    // Companion mechanical drafting pencil resting in the T-head rear slot
    const pencilGroup = makeGroup('ruler_drafting_pencil_group');
    const pencilLen = L.headD * 0.78;
    const barrelGeo = makeFaceted(new THREE.CylinderGeometry(L.rPencil, L.rPencil, pencilLen * 0.70, 6));
    const barrel = markNamedPart(makeMesh('ruler_pencil_barrel', barrelGeo, matPencil));
    barrel.rotation.x = Math.PI / 2;
    pencilGroup.add(barrel);
    barrelGeo.dispose();

    const tipGeo = makeLatheProfile([
      [0, 0],
      [L.rPencil * 0.22, 0.002 * S],
      [L.rPencil * 0.96, 0.028 * S],
      [0, 0.028 * S]
    ], 12);
    const pencilTip = makeMesh('ruler_pencil_tip', tipGeo, matTrim);
    pencilTip.rotation.x = -Math.PI / 2;
    pencilTip.position.set(0, 0, pencilLen * 0.35 + 0.026 * S);
    pencilGroup.add(pencilTip);
    tipGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0],
      [L.rPencil * 1.02, 0],
      [L.rPencil * 1.02, 0.022 * S],
      [L.rPencil * 0.72, 0.026 * S],
      [0, 0.026 * S]
    ], 12);
    const pencilCap = makeMesh('ruler_pencil_cap', capGeo, matDark);
    pencilCap.rotation.x = -Math.PI / 2;
    pencilCap.position.set(0, 0, -pencilLen * 0.35);
    pencilGroup.add(pencilCap);
    capGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.5));
    for (const sz of [-1, 1]) {
      const clip = makeMesh(`ruler_pencil_clip_${sz > 0 ? 'f' : 'b'}`, clipGeo, matTrim);
      clip.position.set(L.headCenterX - L.headW * 0.32, L.headTopY + 0.006 * S, sz * (pencilLen * 0.24));
      animGroup.add(clip);
    }
    clipGeo.dispose();

    pencilGroup.position.set(L.headCenterX - L.headW * 0.32, L.headTopY + L.rPencil + 0.004 * S, 0);
    pencilGroup.rotation.y = (rand() - 0.5) * 0.04;
    animGroup.add(pencilGroup);
  }

  // 8. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [L.headCenterX, L.headTopY + 0.016 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', cursorOffset, [0, L.bladeH * 0.5 + 0.032 * S, 0.008 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.headCenterX - L.headW * 0.32, L.headTopY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'tool']
  });

  addAutoCollider([headMesh, headDeck, bossMesh], {
    name: 'col_ruler_head',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([bladeMesh, edgeRail, tipCap], {
    name: 'col_ruler_blade',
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