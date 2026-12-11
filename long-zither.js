// Asset: long_zither | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Concert East Asian Long Zither (Guzheng / Koto) with arched paulownia soundboard,
// movable S-curve bridges, recessed tuning pegbox with hinged lid, and twin stage trestle stands.

export const meta = {
  id: 'long_zither',
  name: 'Concert Long Zither',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'musical_instrument',
    'openable_tuning_box',
    'customizable_colorway'
  ],
  sceneTags: ['zither', 'guzheng', 'koto', 'music', 'stage', 'instrument', 'wood', 'traditional', 'vinyl_chibi'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of arched soundboard playing surface for performer alignment or sheet music',
    interior_socket: 'Inside recessed tuning-box cavity for tuning wrench or spare plectra',
    top_stack: 'Top of hinged tuning-box cover for small stage accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rosewood_gold',
      options: ['rosewood_gold', 'paulownia_jade', 'lacquer_ebony']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyLength: {
      type: 'number',
      group: 'proportion',
      default: 1.62,
      min: 1.32,
      max: 1.88,
      step: 0.08
    },
    bridgeCount: {
      type: 'integer',
      group: 'structure',
      default: 13,
      min: 7,
      max: 17,
      step: 2
    },
    hasTrestleStands: {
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
      step: 0.2
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Concert Rosewood Zither',
      values: { colorway: 'rosewood_gold', accentColor: '', bodyLength: 1.62, bridgeCount: 13, hasTrestleStands: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Low Floor Koto',
      values: { colorway: 'paulownia_jade', accentColor: '', bodyLength: 1.32, bridgeCount: 7, hasTrestleStands: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Stage Zither Open',
      values: { colorway: 'lacquer_ebony', accentColor: '', bodyLength: 1.88, bridgeCount: 17, hasTrestleStands: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Moonlit Stage Recital',
      values: { colorway: 'lacquer_ebony', accentColor: '#FF9E2C', bodyLength: 1.68, bridgeCount: 15, hasTrestleStands: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Chamber Tabletop Zither',
      values: { colorway: 'paulownia_jade', accentColor: '#00E5FF', bodyLength: 1.48, bridgeCount: 11, hasTrestleStands: false, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'concert_zither_stool',
    'bamboo_flute_rack',
    'folding_music_stand',
    'stage_silk_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rosewood_gold', 'paulownia_jade', 'lacquer_ebony'], 'rosewood_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyLength = clamp(options.bodyLength, 1.32, 1.88, 1.62);
  const bridgeCount = clampInt(options.bridgeCount, 7, 17, 13);
  const hasTrestleStands = options.hasTrestleStands !== undefined ? Boolean(options.hasTrestleStands) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, bodyLength, bridgeCount, hasTrestleStands, openAmount, nightMode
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
    rosewood_gold: {
      frame: '#5E2B1E',
      deck: '#C9975B',
      brass: '#D4A24C',
      ivory: '#F5ECDC',
      velvet: '#8F2433',
      string: '#E4D8B8',
      glow: '#FF9E2C',
      decalBg: '#3D1B12'
    },
    paulownia_jade: {
      frame: '#8C5B35',
      deck: '#DEC08F',
      brass: '#C9A45C',
      ivory: '#FAF4E8',
      velvet: '#2D6A4F',
      string: '#EDE3CC',
      glow: '#38E0B4',
      decalBg: '#5C3A21'
    },
    lacquer_ebony: {
      frame: '#262428',
      deck: '#B5834C',
      brass: '#E2B44F',
      ivory: '#F2E9D8',
      velvet: '#9E2A3B',
      string: '#D8CEB6',
      glow: '#FF9E2C',
      decalBg: '#19171C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.rosewood_gold;
  const glowHex = resolveHex(accentColor, pal.glow);

  const standH = hasTrestleStands ? 0.59 : 0.065;
  const bodyD = 0.34;
  const bodyH = 0.095;
  const archH = 0.032;
  const bodyBotY = standH;
  const deckEdgeY = bodyBotY + bodyH;
  const deckCrownY = deckEdgeY + archH;
  const halfLen = bodyLength * 0.5;
  const pegBoxW = 0.22;
  const pegBoxD = bodyD - 0.044;
  const pegBoxH = bodyH + 0.012;
  const pegBoxX = halfLen - pegBoxW * 0.5 - 0.018;
  const tailBlockW = 0.145;
  const tailBlockX = -halfLen + tailBlockW * 0.5 + 0.014;
  const soundboardW = bodyLength - pegBoxW - tailBlockW - 0.016;
  const soundboardX = (tailBlockX + tailBlockW * 0.5 + (pegBoxX - pegBoxW * 0.5)) * 0.5;
  const nutHeadX = pegBoxX - pegBoxW * 0.5 - 0.022;
  const nutTailX = tailBlockX + tailBlockW * 0.5 + 0.026;
  const lidThick = 0.022;
  const lidHingeY = bodyBotY + pegBoxH;
  const lidHingeZ = -pegBoxD * 0.5;
  const standSpanX = bodyLength * 0.30;

  const L = strictLayout({
    bodyLength,
    halfLen,
    bodyD,
    bodyH,
    archH,
    standH,
    bodyBotY,
    deckEdgeY,
    deckCrownY,
    pegBoxW,
    pegBoxD,
    pegBoxH,
    pegBoxX,
    tailBlockW,
    tailBlockX,
    soundboardW,
    soundboardX,
    nutHeadX,
    nutTailX,
    lidThick,
    lidHingeY,
    lidHingeZ,
    standSpanX,
    bridgeCount,
    hasTrestleStands
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);
  const matFrame = makeMat('mat_zither_frame', 'wood_natural', {
    color: pal.frame, roughness: 0.54, metalness: 0.04, weathering: 'subtle'
  });
  const matDeck = makeMat('mat_zither_deck', 'wood_natural', {
    color: pal.deck, roughness: 0.72, metalness: 0.02, weathering: 'none'
  });
  const matBrass = makeMat('mat_zither_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIvory = makeMat('mat_zither_ivory', 'secondary_trim', {
    color: pal.ivory, roughness: 0.36, metalness: 0.02, microKind: 'horn_bone'
  });
  const matVelvet = makeMat('mat_zither_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matString = makeMat('mat_zither_string', 'metal_hardware', {
    color: pal.string, roughness: 0.22, metalness: 0.54, hdrMetalness: 0.88
  });
  const matGlow = makeMat('mat_zither_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rosewood_gold;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_zither_frame) matByName.mat_zither_frame.color.set(p.frame);
    if (matByName.mat_zither_deck) matByName.mat_zither_deck.color.set(p.deck);
    if (matByName.mat_zither_brass) matByName.mat_zither_brass.color.set(p.brass);
    if (matByName.mat_zither_ivory) matByName.mat_zither_ivory.color.set(p.ivory);
    if (matByName.mat_zither_velvet) matByName.mat_zither_velvet.color.set(p.velvet);
    if (matByName.mat_zither_string) matByName.mat_zither_string.color.set(p.string);
    if (matByName.mat_zither_glow) {
      matByName.mat_zither_glow.color.set(gHex);
      setDayEmissive(matByName.mat_zither_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_zither_glow, gHex, 1.45);
    }
  });

  const evalArchY = (zVal) => {
    const norm = Math.min(1, Math.abs(zVal) / (L.bodyD * 0.5));
    return L.deckEdgeY + L.archH * Math.cos(norm * Math.PI * 0.5);
  };

  // --- Primary Mass: Arched Paulownia Soundboard & Rosewood Frame Rails ---
  const soundboardGeo = makeVaultedChestBox(
    L.soundboardW, L.soundboardW, L.bodyH,
    L.bodyD - 0.028, L.bodyD - 0.028, L.archH
  );
  const soundboardMesh = markNamedPart(makeMesh('zither_soundboard', soundboardGeo, matDeck));
  soundboardMesh.position.set(L.soundboardX, L.bodyBotY + L.bodyH * 0.5, 0);
  animGroup.add(soundboardMesh);
  soundboardGeo.dispose();

  const bellyGeo = makeRoundedBox(L.bodyLength - 0.036, 0.022, L.bodyD - 0.036, 0.008, 1, smoothVal);
  const bellyMesh = makeMesh('zither_belly_plate', bellyGeo, matFrame);
  bellyMesh.position.set(0, L.bodyBotY + 0.011, 0);
  animGroup.add(bellyMesh);
  bellyGeo.dispose();

  const railGeo = makeRecessedPanel(L.bodyLength - 0.016, L.bodyH + 0.008, 0.024, 0.016, 0.010, 0.005, { upAxis: '+z' });
  const frontRail = markNamedPart(makeMesh('zither_rail_front', railGeo, matFrame));
  frontRail.position.set(0, L.bodyBotY + L.bodyH * 0.5, L.bodyD * 0.5 - 0.004);
  const rearRail = markNamedPart(makeMesh('zither_rail_rear', railGeo, matFrame));
  rearRail.rotation.y = Math.PI;
  rearRail.position.set(0, L.bodyBotY + L.bodyH * 0.5, -(L.bodyD * 0.5 - 0.004));
  animGroup.add(frontRail, rearRail);
  railGeo.dispose();

  const railTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyLength - 0.024, 0.012, 0.012, 0.004, 1, 2.5));
  for (const [szIdx, sz] of [-1, 1].entries()) {
    const trimBar = makeMesh(`zither_rail_brass_trim_${szIdx}`, railTrimGeo, matBrass);
    trimBar.position.set(0, L.bodyBotY + 0.014, sz * (L.bodyD * 0.5 + 0.006));
    animGroup.add(trimBar);
  }
  railTrimGeo.dispose();

  // Front & rear inlaid motifs on rails
  const matSideMotif = makeCanvasDecal('mat_zither_side_motif', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.strokeStyle = pal.ivory;
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(22, h * 0.5);
    ctx2d.quadraticCurveTo(w * 0.25, h * 0.18, w * 0.5, h * 0.5);
    ctx2d.quadraticCurveTo(w * 0.75, h * 0.82, w - 22, h * 0.5);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.brass;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 9, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.25 });

  mountSurfaceDecal('zither_front_inlay', frontRail, matSideMotif, [0.34, 0.048], {
    face: '+z', surfaceOffset: 0.0045, parent: animGroup
  });
  mountSurfaceDecal('zither_rear_inlay', rearRail, matSideMotif, [0.34, 0.048], {
    face: '-z', surfaceOffset: 0.0045, parent: animGroup
  });

  // Front center jade-ember medallion (localized accent <= 10%)
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016, 0)));
  const frontGem = makeMesh('zither_front_crest_gem', gemGeo, matGlow, false);
  frontGem.position.set(0, L.bodyBotY + L.bodyH * 0.52, L.bodyD * 0.5 + 0.012);
  frontGem.scale.set(1.25, 0.85, 0.55);
  animGroup.add(frontGem);

  // --- Tail End (-X): Carved Rosewood Endblock, Brass Endcap & Silk Tassel ---
  const tailGeo = makeVaultedChestBox(L.tailBlockW, L.tailBlockW, L.bodyH + 0.008, L.bodyD - 0.018, L.bodyD - 0.018, L.archH * 0.85);
  const tailMesh = markNamedPart(makeMesh('zither_tail_block', tailGeo, matFrame));
  tailMesh.position.set(L.tailBlockX, L.bodyBotY + (L.bodyH + 0.008) * 0.5, 0);
  animGroup.add(tailMesh);
  tailGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, L.bodyH + 0.018, L.bodyD + 0.012, 0.007, 1, 2.5));
  const tailCap = makeMesh('zither_tail_brass_cap', endCapGeo, matBrass);
  tailCap.position.set(-L.halfLen + 0.006, L.bodyBotY + L.bodyH * 0.52, 0);
  const headCap = makeMesh('zither_head_brass_cap', endCapGeo, matBrass);
  headCap.position.set(L.halfLen - 0.006, L.bodyBotY + L.bodyH * 0.52, 0);
  animGroup.add(tailCap, headCap);
  endCapGeo.dispose();

  // Asymmetric Hero Accent: Hanging Silk Tassel on -X Tail End
  const tasselRing = makeMesh('zither_tassel_ring', new THREE.TorusGeometry(0.016, 0.004, 6, 12), matBrass);
  tasselRing.position.set(-L.halfLen - 0.008, L.bodyBotY + L.bodyH * 0.42, 0);
  animGroup.add(tasselRing);

  const tasselTopY = L.bodyBotY + L.bodyH * 0.36;
  const tasselDrop = L.hasTrestleStands ? 0.24 : 0.09;
  makeStrutBetween('zither_tassel_cord', [-L.halfLen - 0.012, tasselTopY, 0], [-L.halfLen - 0.022, tasselTopY - tasselDrop * 0.48, 0.006], 0.0045, matVelvet, { parent: animGroup, embed: 0.006, radialSeg: 6 });

  const rBead = 0.015;
  const beadGeo = new THREE.SphereGeometry(rBead, 10, 8);
  const tasselBead = makeMesh('zither_tassel_jade_bead', beadGeo, matGlow, false);
  tasselBead.position.set(-L.halfLen - 0.022, tasselTopY - tasselDrop * 0.52, 0.006);
  animGroup.add(tasselBead);
  beadGeo.dispose();

  const fringeGeo = makeLatheProfile([
    [0, 0],
    [0.020, 0.012],
    [0.016, tasselDrop * 0.38],
    [0.008, tasselDrop * 0.48],
    [0, tasselDrop * 0.48]
  ], 10);
  const tasselFringe = markNamedPart(makeMesh('zither_tassel_fringe', fringeGeo, matVelvet));
  tasselFringe.position.set(-L.halfLen - 0.022, tasselTopY - tasselDrop, 0.006);
  animGroup.add(tasselFringe);
  fringeGeo.dispose();

  // --- Head End (+X): Recessed Tuning Pegbox, Brass Pegs & Hinged Lid (lid_pivot) ---
  const pegBoxGeo = makeRecessedPanel(L.pegBoxW, L.pegBoxH, L.pegBoxD, 0.020, L.pegBoxH * 0.72, 0.006, { upAxis: '+y' });
  const pegBoxMesh = markNamedPart(makeMesh('zither_pegbox_base', pegBoxGeo, matFrame));
  pegBoxMesh.position.set(L.pegBoxX, L.bodyBotY + L.pegBoxH * 0.5, 0);
  animGroup.add(pegBoxMesh);
  pegBoxGeo.dispose();

  const pegGeo = makeLatheProfile([
    [0, 0],
    [0.0065, 0],
    [0.0065, 0.032],
    [0.0095, 0.036],
    [0.0055, 0.048],
    [0, 0.048]
  ], 8);
  const pegFloorY = L.bodyBotY + L.pegBoxH * 0.28;
  for (let i = 0; i < 8; i++) {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const px = L.pegBoxX - 0.036 + col * 0.056;
    const pz = -L.pegBoxD * 0.30 + (row / 3) * (L.pegBoxD * 0.60);
    const peg = makeMesh(`zither_tuning_peg_${i + 1}`, pegGeo, matBrass);
    peg.position.set(px, pegFloorY, pz);
    animGroup.add(peg);
  }
  pegGeo.dispose();

  // Tuning wrench resting inside cavity
  const wrenchHandle = makeMesh('zither_tuning_wrench_handle', makeRoundedBox(0.072, 0.014, 0.016, 0.005, 1, 2.4), matDeck);
  wrenchHandle.position.set(L.pegBoxX + 0.054, pegFloorY + 0.010, 0.01);
  wrenchHandle.rotation.y = 0.28;
  animGroup.add(wrenchHandle);

  // Zeroed Rest Pose Hinged Lid Pivot on upper-rear rim (Z <= baseCenter.z)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.pegBoxX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.40, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.pegBoxW + 0.008, L.pegBoxW + 0.008, L.lidThick, L.pegBoxD + 0.010, L.pegBoxD + 0.010, L.archH * 0.68);
  const lidMesh = markNamedPart(makeMesh('zither_tuning_lid', lidGeo, matFrame));
  lidMesh.position.set(0, L.lidThick * 0.5, L.pegBoxD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034, 0.014, 0.016, 0.004, 1, 2.4));
  for (const hx of [-L.pegBoxW * 0.30, L.pegBoxW * 0.30]) {
    const knuckle = makeMesh(`zither_lid_hinge_${hx > 0 ? 'r' : 'l'}`, hingeKnuckleGeo, matBrass);
    knuckle.position.set(hx, 0.004, -0.002);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const lidKnobGeo = makeLatheProfile([[0, 0], [0.007, 0], [0.012, 0.012], [0.008, 0.018], [0, 0.018]], 8);
  const lidKnob = makeMesh('zither_lid_knob', lidKnobGeo, matBrass);
  lidKnob.position.set(0, L.lidThick + 0.003, L.pegBoxD - 0.018);
  lidOffset.add(lidKnob);
  lidKnobGeo.dispose();

  // Top decorative motif decals on tail block & hinged tuning lid
  const matTopCrest = makeCanvasDecal('mat_zither_top_crest', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: pal.decalBg,
      primaryColor: pal.brass,
      accentColor: pal.ivory,
      transparentBg: false
    });
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.32, metalness: 0.28 });

  mountSurfaceDecal('zither_lid_crest_decal', lidMesh, matTopCrest, [0.11, 0.11], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: lidOffset
  });
  mountSurfaceDecal('zither_tail_crest_decal', tailMesh, matTopCrest, [0.095, 0.095], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
  });

  // --- Fixed Nut Bridges (Yueshan) ---
  const nutBodyGeo = makeRoundedBox(0.026, 0.024, L.bodyD - 0.052, 0.006, 1, 2.4);
  const nutIvoryGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012, 0.009, L.bodyD - 0.056, 0.003, 1, 2.4));

  const nutHead = markNamedPart(makeMesh('zither_nut_head', nutBodyGeo, matFrame));
  nutHead.position.set(L.nutHeadX, L.deckEdgeY + L.archH * 0.52, 0);
  const nutHeadIvory = makeMesh('zither_nut_head_saddle', nutIvoryGeo, matIvory);
  nutHeadIvory.position.set(L.nutHeadX, L.deckCrownY + 0.008, 0);

  const nutTail = markNamedPart(makeMesh('zither_nut_tail', nutBodyGeo, matFrame));
  nutTail.position.set(L.nutTailX, L.deckEdgeY + L.archH * 0.52, 0);
  const nutTailIvory = makeMesh('zither_nut_tail_saddle', nutIvoryGeo, matIvory);
  nutTailIvory.position.set(L.nutTailX, L.deckCrownY + 0.008, 0);
  animGroup.add(nutHead, nutHeadIvory, nutTail, nutTailIvory);
  nutBodyGeo.dispose();
  nutIvoryGeo.dispose();

  // --- Movable Bridges (Zhengma) along Iconic S-Curve & Plucked Strings ---
  const bridgeH = 0.044;
  const bridgePts = [
    [-0.018, 0],
    [-0.009, 0],
    [-0.004, bridgeH * 0.45],
    [0.004, bridgeH * 0.45],
    [0.009, 0],
    [0.018, 0],
    [0.008, bridgeH],
    [-0.008, bridgeH]
  ];
  const bridgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bridgePts, 0.013, 0.0025, {
    axis: 'z', cornerRadius: 0.002, bevelSegments: 1
  }));
  const bridgeCapGeo = makeRoundedBox(0.014, 0.007, 0.015, 0.002, 1, 2.4);

  const zSpanHalf = (L.bodyD - 0.088) * 0.5;
  const rString = 0.0017;
  for (let i = 0; i < L.bridgeCount; i++) {
    const t = L.bridgeCount > 1 ? i / (L.bridgeCount - 1) : 0.5;
    const zPos = -zSpanHalf + t * (zSpanHalf * 2);
    // Classic S-curve tuning layout from bass (-Z, left) to treble (+Z, right)
    const xBase = L.nutTailX + 0.14 + t * (L.nutHeadX - L.nutTailX - 0.30);
    const sWave = Math.sin(t * Math.PI * 1.65) * 0.045;
    const xPos = xBase + sWave;
    const deckY = evalArchY(zPos);
    const bridgeBaseY = deckY - 0.006;

    const bridgeMesh = makeMesh(`zither_bridge_${i + 1}`, bridgeGeo, matFrame);
    bridgeMesh.position.set(xPos, bridgeBaseY, zPos);
    animGroup.add(bridgeMesh);

    const capMesh = makeMesh(`zither_bridge_cap_${i + 1}`, bridgeCapGeo, matIvory);
    capMesh.position.set(xPos, bridgeBaseY + bridgeH + 0.002, zPos);
    animGroup.add(capMesh);

    const apexY = bridgeBaseY + bridgeH + 0.0055;
    const nutY = L.deckCrownY + 0.011;
    makeStrutBetween(`zither_string_l_${i + 1}`, [L.nutTailX, nutY, zPos], [xPos, apexY, zPos], rString, matString, {
      parent: animGroup, embed: 0.003, radialSeg: 4, shadow: false
    });
    makeStrutBetween(`zither_string_r_${i + 1}`, [xPos, apexY, zPos], [L.nutHeadX, nutY, zPos], rString, matString, {
      parent: animGroup, embed: 0.003, radialSeg: 4, shadow: false
    });
  }
  bridgeGeo.dispose();
  bridgeCapGeo.dispose();

  // --- Support Architecture: Twin Carved Stage Trestle Stands OR Low Floor Bun Feet ---
  if (L.hasTrestleStands) {
    const cradleW = 0.068;
    const cradleH = 0.044;
    const cradleD = L.bodyD + 0.024;
    const shoeD = L.bodyD + 0.14;
    const shoeH = 0.036;
    const cradleGeo = makeRoundedBox(cradleW, cradleH, cradleD, 0.010, 2, smoothVal);
    const padGeo = makeRoundedBox(cradleW + 0.006, 0.014, L.bodyD - 0.024, 0.005, 1, 2.3);
    const shoeGeo = makeRoundedBox(0.064, shoeH, shoeD, 0.010, 2, smoothVal);
    const shoeFerruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.070, 0.026, 0.052, 0.006, 1, 2.5));
    const fretPts = [
      [-0.022, -0.042], [0.022, -0.042], [0.038, 0], [0.022, 0.042],
      [-0.022, 0.042], [-0.038, 0]
    ];
    const fretGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(fretPts, 0.022, 0.005, {
      axis: 'x', cornerRadius: 0.006, bevelSegments: 1
    }));

    for (const [sIdx, sgn] of [-1, 1].entries()) {
      const tag = sgn < 0 ? 'l' : 'r';
      const sx = sgn * L.standSpanX;

      const cradle = markNamedPart(makeMesh(`zither_stand_cradle_${tag}`, cradleGeo, matFrame));
      cradle.position.set(sx, L.bodyBotY - cradleH * 0.5 + 0.008, 0);
      const pad = makeMesh(`zither_stand_velvet_${tag}`, padGeo, matVelvet);
      pad.position.set(sx, L.bodyBotY + 0.002, 0);
      const shoe = markNamedPart(makeMesh(`zither_stand_shoe_${tag}`, shoeGeo, matFrame));
      shoe.position.set(sx, shoeH * 0.5, 0);
      animGroup.add(cradle, pad, shoe);

      for (const sz of [-1, 1]) {
        const fTag = sz > 0 ? 'f' : 'b';
        const fer = makeMesh(`zither_stand_ferrule_${tag}_${fTag}`, shoeFerruleGeo, matBrass);
        fer.position.set(sx, 0.013, sz * (shoeD * 0.5 - 0.022));
        animGroup.add(fer);

        makeStrutBetween(
          `zither_stand_leg_${tag}_${fTag}`,
          [sx, shoeH * 0.85, sz * (shoeD * 0.38)],
          [sx, L.bodyBotY - cradleH * 0.45, sz * (cradleD * 0.34)],
          [0.022, 0.026],
          matFrame,
          { parent: animGroup, embed: 0.016, radialSeg: 8 }
        );
      }

      // Cross stretcher + carved medallion
      const stretchY = L.standH * 0.44;
      makeStrutBetween(
        `zither_stand_stretcher_${tag}`,
        [sx, stretchY, -shoeD * 0.36],
        [sx, stretchY, shoeD * 0.36],
        0.018,
        matFrame,
        { parent: animGroup, embed: 0.015, radialSeg: 8 }
      );
      const fret = makeMesh(`zither_stand_medallion_${tag}`, fretGeo, matBrass);
      fret.position.set(sx, stretchY, 0);
      animGroup.add(fret);

      // Localized warm stage accent stud on stand outer shoulder
      const standGem = makeMesh(`zither_stand_gem_${sIdx + 1}`, gemGeo, matGlow, false);
      standGem.position.set(sx + sgn * 0.036, L.bodyBotY - cradleH * 0.42, 0);
      standGem.scale.set(0.55, 0.85, 0.85);
      animGroup.add(standGem);
    }

    // Rear longitudinal stage tie-bar connecting twin trestle stands
    makeStrutBetween(
      'zither_stand_rear_tiebar',
      [-L.standSpanX, L.standH * 0.44, -shoeD * 0.28],
      [L.standSpanX, L.standH * 0.44, -shoeD * 0.28],
      0.014,
      matBrass,
      { parent: animGroup, embed: 0.018, radialSeg: 8 }
    );

    cradleGeo.dispose();
    padGeo.dispose();
    shoeGeo.dispose();
    shoeFerruleGeo.dispose();
    fretGeo.dispose();
  } else {
    // Low floor-seated koto/guzheng sculpted bun feet + brass ferrules
    const bunGeo = makeLatheProfile([
      [0, 0],
      [0.022, 0],
      [0.032, 0.026],
      [0.026, L.standH + 0.010],
      [0, L.standH + 0.010]
    ], 10);
    const bunRingGeo = makeLatheProfile([
      [0, 0],
      [0.024, 0],
      [0.025, 0.014],
      [0, 0.014]
    ], 10);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx < 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const fx = sx * (L.halfLen - 0.14);
        const fz = sz * (L.bodyD * 0.34);
        const bun = markNamedPart(makeMesh(`zither_floor_foot_${tag}`, bunGeo, matFrame));
        bun.position.set(fx, 0, fz);
        const ring = makeMesh(`zither_floor_ferrule_${tag}`, bunRingGeo, matBrass);
        ring.position.set(fx, 0, fz);
        animGroup.add(bun, ring);
      }
    }
    bunGeo.dispose();
    bunRingGeo.dispose();
  }
  gemGeo.dispose();

  // --- Standard Sockets & Analytical Colliders ---
  addSocket('tabletop_center', animGroup, [0, L.deckCrownY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [L.pegBoxX, pegFloorY + 0.018, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + L.archH * 0.68, L.pegBoxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_zither_main',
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