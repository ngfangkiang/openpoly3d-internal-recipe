// Asset: felt_ink_stamp_pad | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Hinged vintage enameled tin felt ink stamp pad with hollow recessed tray, saturated two-tone felt cushion,
// brass clasp/piano hinge, vintage top label decal, and optional turned-wood companion desk stamp.

export const meta = {
  id: 'felt_ink_stamp_pad',
  name: 'Felt Ink Stamp Pad',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.38,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'desk_stationery', 'customizable_colorway'],
  sceneTags: ['retro', 'office', 'stationery', 'ink_pad', 'stamp', 'desk_prop', 'craft'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center surface of the inked felt cushion for stamping alignment or ink VFX',
    top_stack: 'Top center of the hinged tin lid for stacking small stationery or seals',
    slot_1: 'Adjacent desk slot to the right of the ink pad for a companion rubber stamp or ink dropper'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_bureau',
      options: ['crimson_bureau', 'cobalt_archive', 'emerald_atelier']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    padWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.54,
      step: 0.02
    },
    hasDeskStamp: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.7,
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
      label: 'Crimson Bureau Pad',
      values: { colorway: 'crimson_bureau', accentColor: '', padWidth: 0.44, hasDeskStamp: true, openAmount: 0.7, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Pocket Pad',
      values: { colorway: 'cobalt_archive', accentColor: '', padWidth: 0.36, hasDeskStamp: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Atelier Set',
      values: { colorway: 'emerald_atelier', accentColor: '', padWidth: 0.54, hasDeskStamp: true, openAmount: 0.9, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Late-Shift Archive Pad',
      values: { colorway: 'cobalt_archive', accentColor: '#00E5FF', padWidth: 0.46, hasDeskStamp: true, openAmount: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Solo Emerald Pad',
      values: { colorway: 'emerald_atelier', accentColor: '#FF9E2C', padWidth: 0.50, hasDeskStamp: false, openAmount: 0.5, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'vintage_brass_desk_bell',
    'wooden_rubber_date_stamp',
    'glass_ink_refill_bottle',
    'retro_rotary_desk_calendar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_bureau', 'cobalt_archive', 'emerald_atelier'], 'crimson_bureau');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const padWidth = clamp(options.padWidth, 0.36, 0.54, 0.44);
  const hasDeskStamp = options.hasDeskStamp !== undefined ? Boolean(options.hasDeskStamp) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.7);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, padWidth, hasDeskStamp, openAmount, nightMode, scale: scaleVal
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
    crimson_bureau: {
      tin: '#E6DCC8', inner: '#B8C0C8', trim: '#D4A24C', rubber: '#323842',
      felt: '#B82535', feltWet: '#7E1420', wood: '#8B5A32', glow: '#FF9E2C', labelBg: '#F6EFE0', labelInk: '#7A1A24'
    },
    cobalt_archive: {
      tin: '#2E4361', inner: '#BAC6D4', trim: '#B8C4D0', rubber: '#2B313B',
      felt: '#2459B8', feltWet: '#163878', wood: '#9C6B3F', glow: '#00E5FF', labelBg: '#EEF3FA', labelInk: '#1B3A6B'
    },
    emerald_atelier: {
      tin: '#D5E0CE', inner: '#C4C8BE', trim: '#CFA04A', rubber: '#38342E',
      felt: '#26734D', feltWet: '#174A31', wood: '#6E4726', glow: '#FFCA3A', labelBg: '#F4F7EE', labelInk: '#1D5236'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_bureau;
  const feltHex = resolveHex(accentColor, pal.felt);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = padWidth * S;
  const baseD = padWidth * 0.68 * S;
  const baseH = 0.062 * S;
  const footH = 0.012 * S;
  const wallThick = 0.020 * S;
  const recessDepth = baseH * 0.72;
  const cavityFloorY = footH + baseH - recessDepth;
  const linerH = 0.006 * S;
  const feltW = baseW - wallThick * 2 - 0.012 * S;
  const feltD = baseD - wallThick * 2 - 0.012 * S;
  const feltH = recessDepth + 0.006 * S;
  const feltTopY = cavityFloorY + linerH - 0.004 * S + feltH;

  const lidW = baseW + 0.006 * S;
  const lidD = baseD + 0.006 * S;
  const lidH = 0.036 * S;
  const crownH = 0.010 * S;
  const lidHingeY = footH + baseH + 0.004 * S;
  const lidHingeZ = -baseD * 0.5 - 0.004 * S;

  const stampW = 0.145 * S;
  const stampD = 0.095 * S;
  const stampX = baseW * 0.5 + stampW * 0.5 + 0.045 * S;
  const stampZ = 0.018 * S;

  const L = strictLayout({
    S, baseW, baseD, baseH, footH, wallThick, recessDepth, cavityFloorY, linerH,
    feltW, feltD, feltH, feltTopY, lidW, lidD, lidH, crownH, lidHingeY, lidHingeZ,
    stampW, stampD, stampX, stampZ
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const matTin = makeMat('mat_tin_enamel', 'primary_surface', {
    color: pal.tin, roughness: 0.38, metalness: 0.20, hdrMetalness: 0.44,
    clearcoat: 0.34, clearcoatRoughness: 0.24, weathering: 'subtle'
  });
  const matInner = makeMat('mat_tin_inner', 'secondary_trim', {
    color: pal.inner, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.84
  });
  const matTrim = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_dark_iron', 'metal_hardware', {
    color: pal.rubber, roughness: 0.78, metalness: 0.06,
    microTexture: true, microKind: 'rubber', normalScale: 0.55
  });
  const matFelt = makeMat('mat_felt_ink', 'cloth_accent', {
    color: feltHex, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.85
  });
  const matFeltWet = makeMat('mat_felt_wet', 'cloth_accent', {
    color: pal.feltWet, roughness: 0.54, metalness: 0.04,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.55
  });
  const matWood = makeMat('mat_stamp_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.65
  });
  const matGlow = makeMat('mat_indicator_gem', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_bureau;
    const fHex = rHex(applied.accentColor, p.felt);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tin_enamel) matByName.mat_tin_enamel.color.set(p.tin);
    if (matByName.mat_tin_inner) matByName.mat_tin_inner.color.set(p.inner);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.trim);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.rubber);
    if (matByName.mat_felt_ink) matByName.mat_felt_ink.color.set(fHex);
    if (matByName.mat_felt_wet) matByName.mat_felt_wet.color.set(p.feltWet);
    if (matByName.mat_stamp_wood) matByName.mat_stamp_wood.color.set(p.wood);
    if (matByName.mat_indicator_gem) {
      matByName.mat_indicator_gem.color.set(gHex);
      setDayEmissive(matByName.mat_indicator_gem, gHex, 0.15);
      setNightEmissive(matByName.mat_indicator_gem, gHex, 1.35);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.recessDepth, 0.008 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('stamp_pad_base', baseGeo, matTin));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeRoundedBox(0.056 * S, L.footH + 0.004 * S, 0.056 * S, 0.006 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`pad_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.044 * S), L.footH * 0.5 + 0.002 * S, sz * (L.baseD * 0.5 - 0.044 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const rimThick = 0.010 * S;
  const rimH = 0.010 * S;
  const rimY = L.footH + L.baseH - 0.001 * S;
  const rimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.012 * S, rimH, rimThick, 0.003 * S, 1, 2.8));
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const rail = makeMesh(`pad_rim_${tag}`, rimFBGeo, matTrim);
    rail.position.set(0, rimY, sz * (L.baseD * 0.5 + 0.001 * S));
    animGroup.add(rail);
  }
  rimFBGeo.dispose();

  const rimLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(rimThick, rimH, L.baseD - rimThick - 0.002 * S, 0.003 * S, 1, 2.8));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const rail = makeMesh(`pad_rim_${tag}`, rimLRGeo, matTrim);
    rail.position.set(sx * (L.baseW * 0.5 + 0.001 * S), rimY, 0);
    animGroup.add(rail);
  }
  rimLRGeo.dispose();

  const linerGeo = makeRoundedBox(L.baseW - L.wallThick * 2 - 0.004 * S, L.linerH, L.baseD - L.wallThick * 2 - 0.004 * S, 0.002 * S, 1, 2.6);
  const linerMesh = makeMesh('pad_inner_liner', linerGeo, matInner);
  linerMesh.position.set(0, L.cavityFloorY + L.linerH * 0.5, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const feltGeo = makeRoundedBox(L.feltW, L.feltH, L.feltD, 0.011 * S, 2, 2.2);
  const feltMesh = markNamedPart(makeMesh('felt_pad_cushion', feltGeo, matFelt));
  feltMesh.position.set(0, L.feltTopY - L.feltH * 0.5, 0);
  animGroup.add(feltMesh);
  feltGeo.dispose();

  const wetGeo = makeRoundedBox(L.feltW * 0.78, 0.008 * S, L.feltD * 0.74, 0.004 * S, 2, 2.2);
  const wetMesh = makeMesh('felt_pad_ink_core', wetGeo, matFeltWet);
  wetMesh.position.set(0, L.feltTopY - 0.001 * S, 0);
  animGroup.add(wetMesh);
  wetGeo.dispose();

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.010 * S, 0.022 * S, 0.003 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const clip = makeMesh(`felt_clip_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clipGeo, matTrim);
      clip.position.set(sx * (L.feltW * 0.5 - 0.006 * S), L.footH + L.baseH - 0.008 * S, sz * (L.feltD * 0.5 - 0.006 * S));
      animGroup.add(clip);
    }
  }
  clipGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.044 * S, 0.018 * S], [0.044 * S, 0.018 * S], [0.036 * S, -0.020 * S], [-0.036 * S, -0.020 * S]],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const claspMesh = markNamedPart(makeMesh('clasp_plate', claspGeo, matTrim));
  claspMesh.position.set(0, L.footH + L.baseH * 0.54, L.baseD * 0.5 + 0.004 * S);
  animGroup.add(claspMesh);
  claspGeo.dispose();

  const studGem = markNamedPart(makeMesh('clasp_stud_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0))), matGlow, false));
  studGem.position.set(0, L.footH + L.baseH * 0.54, L.baseD * 0.5 + 0.016 * S);
  animGroup.add(studGem);

  const rRivet = 0.0055 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const rivet = makeMesh(`clasp_rivet_${tag}`, rivetGeo, matTrim);
    rivet.position.set(sx * 0.028 * S, L.footH + L.baseH * 0.54, L.baseD * 0.5 + 0.012 * S);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  const rKnuckle = 0.009 * S;
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, rKnuckle * 2, rKnuckle * 2, 0.004 * S, 1, 2.4));
  const hingePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.026 * S, 0.010 * S, 0.003 * S, 1, 2.8));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const hx = sx * (L.baseW * 0.28);
    const knuckle = makeMesh(`hinge_knuckle_${tag}`, knuckleGeo, matTrim);
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);

    const plate = makeMesh(`hinge_plate_${tag}`, hingePlateGeo, matTrim);
    plate.position.set(hx, L.lidHingeY - 0.016 * S, -L.baseD * 0.5 - 0.002 * S);
    animGroup.add(plate);
  }
  knuckleGeo.dispose();
  hingePlateGeo.dispose();

  const rPin = 0.0048 * S;
  const pinGeo = new THREE.CylinderGeometry(rPin, rPin, L.baseW * 0.72, 10);
  const hingePin = makeMesh('hinge_pin', pinGeo, matRubber);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  pinGeo.dispose();

  const matRearBadge = makeCanvasDecal('mat_rear_maker_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 24px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARCHIVAL NO. 2 · FINE FELT', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('pad_rear_badge', baseMesh, matRearBadge, [0.16 * S, 0.030 * S], {
    face: '-z',
    offsetUV: [0, -0.006 * S],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const lidGeo = makeRecessedPanel(L.lidW, L.lidH, L.lidD, L.wallThick * 0.90, L.lidH * 0.68, 0.008 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('stamp_pad_lid', lidGeo, matTin));
  lidMesh.position.set(0, L.lidH * 0.5 - 0.003 * S, L.lidD * 0.5 + 0.004 * S);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidInnerGeo = makeRoundedBox(L.lidW - L.wallThick * 2 - 0.004 * S, 0.005 * S, L.lidD - L.wallThick * 2 - 0.004 * S, 0.002 * S, 1, 2.6);
  const lidInner = makeMesh('lid_inner_liner', lidInnerGeo, matInner);
  lidInner.position.set(0, L.lidH * 0.68, L.lidD * 0.5 + 0.004 * S);
  lidOffset.add(lidInner);
  lidInnerGeo.dispose();

  const crownGeo = makeRoundedBox(L.lidW - 0.044 * S, L.crownH + 0.004 * S, L.lidD - 0.044 * S, 0.008 * S, 2, smooth);
  const crownMesh = markNamedPart(makeMesh('lid_crown_plate', crownGeo, matTin));
  crownMesh.position.set(0, L.lidH + L.crownH * 0.5 - 0.004 * S, L.lidD * 0.5 + 0.004 * S);
  lidOffset.add(crownMesh);
  crownGeo.dispose();

  const matLidLabel = makeCanvasDecal('mat_lid_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.labelInk;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('INK STAMP PAD', w * 0.5, h * 0.40, w - 84);
    ctx2d.fillStyle = pal.trim;
    ctx2d.fillRect(w * 0.24, h * 0.56, w * 0.52, 4);
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.fillText('SUPERIOR FELT · NO. 2', w * 0.5, h * 0.72, w - 96);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.08 });
  mountSurfaceDecal('lid_top_label', crownMesh, matLidLabel, [L.lidW * 0.72, L.lidD * 0.66], {
    face: '+y',
    surfaceOffset: 0.0035 * S,
    parent: lidOffset
  });

  const thumbTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.012 * S, 0.026 * S, 0.005 * S, 1, 2.4));
  const thumbTab = markNamedPart(makeMesh('lid_thumb_tab', thumbTabGeo, matTrim));
  thumbTab.position.set(0, 0.006 * S, L.lidD + 0.012 * S);
  lidOffset.add(thumbTab);
  thumbTabGeo.dispose();

  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, 0.010 * S, 0.003 * S, 1, 2.8));
  const catchHook = makeMesh('lid_catch_hook', catchGeo, matTrim);
  catchHook.position.set(0, -0.004 * S, L.lidD + 0.006 * S);
  lidOffset.add(catchHook);
  catchGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.010 * S, 0.036 * S, 0.003 * S, 1, 2.8));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const strap = makeMesh(`lid_hinge_strap_${tag}`, strapGeo, matTrim);
    strap.position.set(sx * (L.baseW * 0.28), L.lidH * 0.45, 0.014 * S);
    lidOffset.add(strap);
  }
  strapGeo.dispose();

  let stampGroup = null;
  if (hasDeskStamp) {
    stampGroup = markNamedPart(makeGroup('desk_stamp_group'));
    stampGroup.position.set(L.stampX, 0, L.stampZ);
    stampGroup.rotation.y = -0.22;
    animGroup.add(stampGroup);

    const dieH = 0.010 * S;
    const foamH = 0.008 * S;
    const blockH = 0.032 * S;

    const dieGeo = makeRoundedBox(L.stampW, dieH, L.stampD, 0.003 * S, 1, 2.6);
    const dieMesh = makeMesh('stamp_rubber_die', dieGeo, matRubber);
    dieMesh.position.set(0, dieH * 0.5, 0);
    stampGroup.add(dieMesh);
    dieGeo.dispose();

    const foamGeo = makeRoundedBox(L.stampW - 0.006 * S, foamH + 0.002 * S, L.stampD - 0.006 * S, 0.002 * S, 1, 2.4);
    const foamMesh = makeMesh('stamp_cushion_foam', foamGeo, matFelt);
    foamMesh.position.set(0, dieH + foamH * 0.5 - 0.001 * S, 0);
    stampGroup.add(foamMesh);
    foamGeo.dispose();

    const blockGeo = makeRoundedBox(L.stampW + 0.008 * S, blockH, L.stampD + 0.008 * S, 0.007 * S, 2, 2.4, 0.90);
    const blockMesh = makeMesh('stamp_wood_block', blockGeo, matWood);
    blockMesh.position.set(0, dieH + foamH + blockH * 0.5 - 0.002 * S, 0);
    stampGroup.add(blockMesh);
    blockGeo.dispose();

    const ferruleY0 = dieH + foamH + blockH - 0.006 * S;
    const ferruleGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.023 * S, 0.006 * S], [0.017 * S, 0.016 * S], [0.015 * S, 0.022 * S], [0, 0.022 * S]
    ], 16);
    const ferruleMesh = makeMesh('stamp_brass_ferrule', ferruleGeo, matTrim);
    ferruleMesh.position.set(0, ferruleY0, 0);
    stampGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const handleY0 = ferruleY0 + 0.018 * S;
    const handleGeo = makeLatheProfile([
      [0, 0], [0.014 * S, 0], [0.012 * S, 0.018 * S], [0.016 * S, 0.044 * S],
      [0.028 * S, 0.072 * S], [0.032 * S, 0.094 * S], [0.026 * S, 0.114 * S],
      [0.012 * S, 0.124 * S], [0, 0.126 * S]
    ], 18);
    const handleMesh = markNamedPart(makeMesh('stamp_turned_handle', handleGeo, matWood));
    handleMesh.position.set(0, handleY0, 0);
    stampGroup.add(handleMesh);
    handleGeo.dispose();

    const indexStud = makeMesh('stamp_index_stud', new THREE.SphereGeometry(0.005 * S, 8, 6), matTrim);
    indexStud.position.set(0, dieH + foamH + blockH * 0.52, (L.stampD + 0.008 * S) * 0.5);
    stampGroup.add(indexStud);
  }

  addSocket('interior_socket', animGroup, [0, L.feltTopY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.crownH, L.lidD * 0.5 + 0.004 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.stampX, 0, L.stampZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  addAutoCollider(baseMesh, {
    name: 'col_pad_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_pad_lid',
    type: 'box',
    parentNode: lidOffset,
    layer: 'prop'
  });
  if (stampGroup) {
    addAutoCollider(stampGroup, {
      name: 'col_desk_stamp',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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