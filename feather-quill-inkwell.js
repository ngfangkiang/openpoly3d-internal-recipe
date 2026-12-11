// Asset: feather_quill_inkwell | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | RigClass: hinge_mechanism | Pivot: bottom-center
// Articulated desk inkstand with hinged brass inkwell lid, sculpted plume quill, and optional wax seal kit.

export const meta = {
  id: 'feather_quill_inkwell',
  name: 'Feather Quill Inkwell',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'interactive_prop', 'customizable_colorway'],
  sceneTags: ['quill', 'inkwell', 'scribe', 'desk', 'fantasy', 'dungeon', 'writing', 'magic'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside inkwell reservoir for arcane ink glow or dip VFX',
    slot_1: 'Brass quill-holder cup socket for swapping pens or wands',
    top_stack: 'Top finial of hinged inkwell lid for status VFX or tiny props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_scribe',
      options: ['royal_scribe', 'arcane_indigo', 'antique_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.50,
      min: 0.42,
      max: 0.60,
      step: 0.03
    },
    hasSealKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      label: 'Royal Scribe Desk Set',
      values: { colorway: 'royal_scribe', accentColor: '', trayWidth: 0.50, hasSealKit: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Traveler Inkwell',
      values: { colorway: 'antique_brass', accentColor: '', trayWidth: 0.42, hasSealKit: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Chancellor Inkstand',
      values: { colorway: 'royal_scribe', accentColor: '#FF9E2C', trayWidth: 0.60, hasSealKit: true, openAmount: 0.85, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Arcane Runescribe Set',
      values: { colorway: 'arcane_indigo', accentColor: '#00E5FF', trayWidth: 0.52, hasSealKit: true, openAmount: 0.70, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Brass Inkstand',
      values: { colorway: 'antique_brass', accentColor: '#FF3B6B', trayWidth: 0.56, hasSealKit: false, openAmount: 0.50, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'wax_sealed_parchment_scroll',
    'brass_desk_candelabra',
    'leatherbound_spell_tome',
    'antique_hourglass_timer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFeatherGeo, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_scribe', 'arcane_indigo', 'antique_brass'], 'royal_scribe');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.42, 0.60, 0.50);
  const hasSealKit = options.hasSealKit !== undefined ? Boolean(options.hasSealKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, trayWidth, hasSealKit, openAmount, nightMode, scale: scaleVal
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
    royal_scribe: {
      wood: '#7A4928', brass: '#D4A24C', featherMain: '#C93B4B', featherTip: '#F3D27A',
      shaft: '#FFF6E5', wax: '#B8293A', parchment: '#F3E5C8', glass: '#A8D8EA',
      ink: '#1C2240', gem: '#FF3B6B'
    },
    arcane_indigo: {
      wood: '#4B3A4E', brass: '#B8C4D0', featherMain: '#2F6FD6', featherTip: '#7BE8FF',
      shaft: '#EEF5FB', wax: '#6A2E9C', parchment: '#E8E4F2', glass: '#9CE5F5',
      ink: '#172A52', gem: '#00E5FF'
    },
    antique_brass: {
      wood: '#5E3C23', brass: '#C7933B', featherMain: '#FAF0DC', featherTip: '#8A5B36',
      shaft: '#EDE0C8', wax: '#9E342B', parchment: '#EBD7B2', glass: '#C6E2E9',
      ink: '#1D2129', gem: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_scribe;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const trayW = trayWidth * S;
  const trayD = 0.30 * S;
  const trayH = 0.044 * S;
  const footH = 0.022 * S;
  const trayTopY = footH + trayH;
  const trayFloorY = trayTopY - 0.015 * S;

  const bottleX = -trayW * 0.21;
  const bottleZ = -0.020 * S;
  const rBottle = 0.064 * S;
  const bottleH = 0.118 * S;
  const rNeck = 0.034 * S;
  const neckH = 0.028 * S;
  const neckBaseY = trayFloorY + bottleH - 0.004 * S;
  const lidHingeY = neckBaseY + neckH;
  const lidHingeZ = bottleZ - rNeck;
  const lidH = 0.036 * S;

  const holderX = trayW * 0.23;
  const holderZ = -0.028 * S;
  const rHolder = 0.036 * S;
  const holderH = 0.068 * S;
  const holderCupY = trayFloorY + 0.022 * S;

  const railZ = -trayD * 0.5 + 0.018 * S;
  const railH = 0.046 * S;
  const rStamp = 0.023 * S;
  const rScroll = 0.015 * S;

  const L = strictLayout({
    S, trayW, trayD, trayH, footH, trayTopY, trayFloorY,
    bottleX, bottleZ, rBottle, bottleH, rNeck, neckH, neckBaseY, lidHingeY, lidHingeZ, lidH,
    holderX, holderZ, rHolder, holderH, holderCupY,
    railZ, railH, rStamp, rScroll, hasSealKit
  });

  const matWood = makeMat('mat_inkstand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_inkstand_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFeatherMain = makeMat('mat_quill_feather_main', 'cloth_accent', {
    color: pal.featherMain, roughness: 0.62, metalness: 0.04,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matFeatherTip = makeMat('mat_quill_feather_tip', 'secondary_trim', {
    color: pal.featherTip, roughness: 0.50, metalness: 0.08,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matShaft = makeMat('mat_quill_shaft', 'organic_skin', {
    color: pal.shaft, roughness: 0.44, metalness: 0.04,
    microTexture: true, microKind: 'horn_bone'
  });
  const matWax = makeMat('mat_seal_wax', 'primary_surface', {
    color: pal.wax, roughness: 0.42, metalness: 0.04
  });
  const matParchment = makeMat('mat_parchment', 'cloth_accent', {
    color: pal.parchment, roughness: 0.86, metalness: 0.0
  });
  const matGlass = makeMat('mat_inkwell_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.16,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matInk = makeMat('mat_ink_liquid', 'emissive_core', {
    color: pal.ink, roughness: 0.12, metalness: 0.12,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.10 : 0.10,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.10,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.10,
    nightUseAccent: true
  });
  const matGem = makeMat('mat_inkwell_gem', 'emissive_core', {
    color: gemHex, roughness: 0.10, metalness: 0.14,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_scribe;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_inkstand_wood) matByName.mat_inkstand_wood.color.set(p.wood);
    if (matByName.mat_inkstand_brass) matByName.mat_inkstand_brass.color.set(p.brass);
    if (matByName.mat_quill_feather_main) matByName.mat_quill_feather_main.color.set(p.featherMain);
    if (matByName.mat_quill_feather_tip) matByName.mat_quill_feather_tip.color.set(p.featherTip);
    if (matByName.mat_quill_shaft) matByName.mat_quill_shaft.color.set(p.shaft);
    if (matByName.mat_seal_wax) matByName.mat_seal_wax.color.set(p.wax);
    if (matByName.mat_parchment) matByName.mat_parchment.color.set(p.parchment);
    if (matByName.mat_inkwell_glass) matByName.mat_inkwell_glass.color.set(p.glass);
    if (matByName.mat_ink_liquid) {
      matByName.mat_ink_liquid.color.set(p.ink);
      setDayEmissive(matByName.mat_ink_liquid, gHex, 0.10);
      setNightEmissive(matByName.mat_ink_liquid, gHex, 1.10);
    }
    if (matByName.mat_inkwell_gem) {
      matByName.mat_inkwell_gem.color.set(gHex);
      setDayEmissive(matByName.mat_inkwell_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_inkwell_gem, gHex, 1.45);
    }
  });

  // 1. Sculpted wooden inkstand tray + turned brass bun feet + corner brackets + rear filigree rail
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.032 * S, 0.015 * S, 0.010 * S, { upAxis: '+y' });
  const trayBase = markNamedPart(makeMesh('inkstand_tray', trayGeo, matWood));
  trayBase.position.set(0, L.footH + L.trayH * 0.5, 0);
  animGroup.add(trayBase);
  trayGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.025 * S, 0.008 * S], [0.022 * S, 0.018 * S],
    [0.016 * S, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
  ], 10);
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.trayH + 0.008 * S, 0.038 * S, 0.008 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`tray_foot_${tag}`, footGeo, matBrass);
      foot.position.set(sx * (L.trayW * 0.5 - 0.048 * S), 0, sz * (L.trayD * 0.5 - 0.044 * S));
      animGroup.add(foot);

      const corner = makeMesh(`tray_corner_${tag}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.trayW * 0.5 - 0.012 * S), L.footH + L.trayH * 0.5, sz * (L.trayD * 0.5 - 0.012 * S));
      animGroup.add(corner);

      const rivet = makeMesh(`tray_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.trayW * 0.5 - 0.012 * S), L.trayTopY + 0.005 * S, sz * (L.trayD * 0.5 - 0.012 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  const railHalfW = L.trayW * 0.42;
  const railArchGeo = makeTaperedTube([
    [-railHalfW, L.trayTopY + L.railH * 0.72, L.railZ],
    [-railHalfW * 0.45, L.trayTopY + L.railH * 0.96, L.railZ],
    [0, L.trayTopY + L.railH * 1.14, L.railZ],
    [railHalfW * 0.45, L.trayTopY + L.railH * 0.96, L.railZ],
    [railHalfW, L.trayTopY + L.railH * 0.72, L.railZ]
  ], [0.006 * S, 0.007 * S, 0.0085 * S, 0.007 * S, 0.006 * S], 16, 8);
  const railArch = markNamedPart(makeMesh('tray_rear_rail', railArchGeo, matBrass));
  animGroup.add(railArch);
  railArchGeo.dispose();

  for (const [idx, px, topY] of [
    [1, -railHalfW, L.trayTopY + L.railH * 0.72],
    [2, -railHalfW * 0.45, L.trayTopY + L.railH * 0.96],
    [3, 0, L.trayTopY + L.railH * 1.14],
    [4, railHalfW * 0.45, L.trayTopY + L.railH * 0.96],
    [5, railHalfW, L.trayTopY + L.railH * 0.72]
  ]) {
    makeStrutBetween(`tray_rail_post_${idx}`, [px, L.trayTopY - 0.010 * S, L.railZ], [px, topY, L.railZ], 0.0055 * S, matBrass, {
      embed: 0.006 * S, radialSeg: 8, parent: animGroup
    });
  }

  const matPlaqueDecal = makeCanvasDecal('mat_inkstand_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B556';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7DC8C';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SCRIPTORIUM', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.26 });
  mountSurfaceDecal('tray_front_plaque', trayBase, matPlaqueDecal, [0.16 * S, 0.030 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Faceted Crystal Inkwell Bottle, Inner Luminous Ink, Brass Collar & Hinged Lid
  const seatRingGeo = makeLatheProfile([
    [0, -0.008 * S], [L.rBottle + 0.014 * S, -0.008 * S], [L.rBottle + 0.016 * S, 0.014 * S],
    [L.rBottle + 0.006 * S, 0.020 * S], [L.rBottle - 0.004 * S, 0.014 * S], [0, 0.012 * S]
  ], 14);
  const seatRing = markNamedPart(makeMesh('inkwell_brass_seat', seatRingGeo, matBrass));
  seatRing.position.set(L.bottleX, L.trayFloorY, L.bottleZ);
  animGroup.add(seatRing);
  seatRingGeo.dispose();

  const inkGeo = makeLatheProfile([
    [0, 0.010 * S], [L.rBottle * 0.72, 0.010 * S], [L.rBottle * 0.80, 0.036 * S],
    [L.rBottle * 0.78, 0.072 * S], [L.rBottle * 0.58, 0.082 * S], [0, 0.082 * S]
  ], 12);
  const inkMesh = markNamedPart(makeMesh('inkwell_liquid_core', inkGeo, matInk, false));
  inkMesh.position.set(L.bottleX, L.trayFloorY, L.bottleZ);
  animGroup.add(inkMesh);
  inkGeo.dispose();

  const bottleGeo = makeFaceted(makeLatheProfile([
    [0, 0], [L.rBottle * 0.86, 0], [L.rBottle, 0.026 * S], [L.rBottle * 0.98, 0.080 * S],
    [L.rBottle * 0.68, L.bottleH - 0.014 * S], [L.rNeck * 0.96, L.bottleH], [0, L.bottleH]
  ], 8));
  const bottleMesh = markNamedPart(makeMesh('inkwell_glass_bottle', bottleGeo, matGlass));
  bottleMesh.position.set(L.bottleX, L.trayFloorY, L.bottleZ);
  animGroup.add(bottleMesh);
  bottleGeo.dispose();

  const neckGeo = makeLatheProfile([
    [0, -0.006 * S], [L.rNeck * 1.12, -0.006 * S], [L.rNeck * 1.16, 0.008 * S],
    [L.rNeck * 1.04, 0.016 * S], [L.rNeck * 1.10, L.neckH], [L.rNeck * 0.78, L.neckH],
    [L.rNeck * 0.74, 0.008 * S], [0, 0.008 * S]
  ], 14);
  const neckMesh = markNamedPart(makeMesh('inkwell_brass_collar', neckGeo, matBrass));
  neckMesh.position.set(L.bottleX, L.neckBaseY, L.bottleZ);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.028 * S, 8);
  const hingeKnuckle = makeMesh('inkwell_hinge_knuckle', knuckleGeo, matBrass);
  hingeKnuckle.rotation.z = Math.PI * 0.5;
  hingeKnuckle.position.set(L.bottleX, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingeKnuckle);
  knuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.bottleX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const lidGeo = makeLatheProfile([
    [0, 0], [L.rNeck * 1.12, 0], [L.rNeck * 1.14, 0.010 * S],
    [L.rNeck * 0.92, 0.024 * S], [L.rNeck * 0.44, L.lidH], [0, L.lidH]
  ], 14);
  const lidMesh = markNamedPart(makeMesh('inkwell_brass_lid', lidGeo, matBrass));
  lidMesh.position.set(0, 0, L.rNeck);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidTabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.010 * S, 0], [0.010 * S, 0], [0.007 * S, 0.014 * S], [-0.007 * S, 0.014 * S]],
    0.006 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const lidTab = makeMesh('inkwell_lid_thumbtab', lidTabGeo, matBrass);
  lidTab.position.set(0, 0.004 * S, L.rNeck * 2.08);
  lidOffset.add(lidTab);
  lidTabGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
  const lidFinial = markNamedPart(makeMesh('inkwell_lid_gem', finialGeo, matGem, false));
  lidFinial.position.set(0, L.lidH + 0.012 * S, L.rNeck);
  lidOffset.add(lidFinial);
  finialGeo.dispose();

  // 3. Brass Quill-Holder Cup & Articulated Feather Quill
  const holderGeo = makeLatheProfile([
    [0, -0.008 * S], [L.rHolder, -0.008 * S], [L.rHolder * 0.94, 0.014 * S],
    [L.rHolder * 0.62, 0.032 * S], [L.rHolder * 0.86, L.holderH],
    [L.rHolder * 0.66, L.holderH], [L.rHolder * 0.42, 0.016 * S], [0, 0.014 * S]
  ], 14);
  const holderMesh = markNamedPart(makeMesh('quill_holder_cup', holderGeo, matBrass));
  holderMesh.position.set(L.holderX, L.trayFloorY, L.holderZ);
  animGroup.add(holderMesh);
  holderGeo.dispose();

  const quillPivot = markNamedPart(mountPivotAtLocal('quill_pivot', animGroup, [L.holderX, L.holderCupY, L.holderZ], {
    role: 'quill_tilt',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-25, 25] }
  }));
  const quillOffset = makeOffsetGroup(quillPivot, 'quill_rest_offset', { rot: [-0.20, -0.26, -0.32] });

  const nibGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.009 * S, 0.034 * S], [0.007 * S, 0.056 * S], [-0.007 * S, 0.056 * S], [-0.009 * S, 0.034 * S]],
    0.004 * S, 0.0015 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }
  ));
  const nibMesh = markNamedPart(makeMesh('quill_gold_nib', nibGeo, matBrass));
  nibMesh.position.set(0, 0.004 * S, 0);
  quillOffset.add(nibMesh);
  nibGeo.dispose();

  const nibInkTip = makeMesh('quill_nib_ink_drop', makeSmoothBlob(0.0048 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleY: 1.4 }), matInk, false);
  nibInkTip.position.set(0, 0.006 * S, 0);
  quillOffset.add(nibInkTip);

  const ferruleGeo = makeLatheProfile([
    [0, 0], [0.0085 * S, 0], [0.0105 * S, 0.014 * S], [0.009 * S, 0.030 * S],
    [0.0075 * S, 0.042 * S], [0, 0.042 * S]
  ], 10);
  const ferruleMesh = markNamedPart(makeMesh('quill_ferrule', ferruleGeo, matBrass));
  ferruleMesh.position.set(0, 0.048 * S, 0);
  quillOffset.add(ferruleMesh);
  ferruleGeo.dispose();

  const rachisGeo = makeTaperedTube([
    [0, 0.084 * S, 0],
    [0.004 * S, 0.165 * S, -0.006 * S],
    [0.012 * S, 0.265 * S, -0.016 * S],
    [0.016 * S, 0.365 * S, -0.028 * S],
    [0.010 * S, 0.445 * S, -0.042 * S]
  ], [0.0072 * S, 0.0062 * S, 0.0050 * S, 0.0036 * S, 0.0020 * S], 18, 8);
  const rachisMesh = markNamedPart(makeMesh('quill_rachis_shaft', rachisGeo, matShaft));
  quillOffset.add(rachisMesh);
  rachisGeo.dispose();

  const plumeMainGeo = makeFeatherGeo(0.32 * S, 0.108 * S, 0.011 * S, {
    segL: 8, ringPts: 8, droop: 0.036 * S, curveX: 0.018 * S,
    side: 'r', asymmetry: 0.62, tipSharpness: 0.55, style: 'plume_phoenix'
  });
  const plumeMain = markNamedPart(makeMesh('quill_plume_primary', plumeMainGeo, matFeatherMain));
  plumeMain.rotation.x = -Math.PI * 0.5;
  plumeMain.position.set(0.004 * S, 0.135 * S, -0.004 * S);
  quillOffset.add(plumeMain);
  plumeMainGeo.dispose();

  const plumeAccentGeo = makeFeatherGeo(0.245 * S, 0.078 * S, 0.009 * S, {
    segL: 7, ringPts: 8, droop: 0.026 * S, curveX: -0.010 * S,
    side: 'l', asymmetry: 0.56, tipSharpness: 0.50, style: 'avian_organic'
  });
  const plumeAccent = markNamedPart(makeMesh('quill_plume_accent', plumeAccentGeo, matFeatherTip));
  plumeAccent.rotation.x = -Math.PI * 0.5;
  plumeAccent.position.set(0.008 * S, 0.195 * S, -0.012 * S);
  quillOffset.add(plumeAccent);
  plumeAccentGeo.dispose();

  const downTuftGeo = makeFeatherGeo(0.088 * S, 0.044 * S, 0.007 * S, {
    segL: 5, ringPts: 6, droop: 0.012 * S, style: 'avian_organic'
  });
  for (const [ti, sx] of [[1, -1], [2, 1]]) {
    const tuft = makeMesh(`quill_down_tuft_${ti}`, downTuftGeo, matShaft);
    tuft.rotation.set(-Math.PI * 0.5, 0, sx * 0.24);
    tuft.position.set(sx * 0.006 * S, 0.102 * S, -0.003 * S);
    quillOffset.add(tuft);
  }
  downTuftGeo.dispose();

  // 4. Optional Wax Seal Stamp, Mini Parchment Scroll & Wax Stick (`hasSealKit` structure knob)
  if (L.hasSealKit) {
    const stampDieGeo = makeLatheProfile([
      [0, -0.006 * S], [L.rStamp, -0.006 * S], [L.rStamp * 1.02, 0.008 * S],
      [L.rStamp * 0.52, 0.022 * S], [0, 0.022 * S]
    ], 12);
    const stampDie = markNamedPart(makeMesh('wax_stamp_die', stampDieGeo, matBrass));
    stampDie.position.set(0.024 * S, L.trayFloorY, 0.072 * S);
    animGroup.add(stampDie);
    stampDieGeo.dispose();

    const stampHandleGeo = makeLatheProfile([
      [0, 0.018 * S], [L.rStamp * 0.46, 0.018 * S], [L.rStamp * 0.72, 0.056 * S],
      [L.rStamp * 0.62, 0.082 * S], [0, 0.090 * S]
    ], 12);
    const stampHandle = markNamedPart(makeMesh('wax_stamp_handle', stampHandleGeo, matWood));
    stampHandle.position.set(0.024 * S, L.trayFloorY, 0.072 * S);
    animGroup.add(stampHandle);
    stampHandleGeo.dispose();

    const scrollGeo = makeLatheProfile([
      [0, -0.052 * S], [L.rScroll, -0.052 * S], [L.rScroll * 1.04, 0],
      [L.rScroll, 0.052 * S], [0, 0.052 * S]
    ], 12);
    const scrollMesh = markNamedPart(makeMesh('mini_parchment_scroll', scrollGeo, matParchment));
    scrollMesh.rotation.set(0, 0.06, Math.PI * 0.5);
    scrollMesh.position.set(-0.096 * S, L.trayFloorY + L.rScroll - 0.003 * S, 0.084 * S);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();

    const ribbonGeo = new THREE.TorusGeometry(L.rScroll + 0.002 * S, 0.0035 * S, 8, 14);
    const ribbonMesh = makeMesh('scroll_wax_ribbon', ribbonGeo, matWax);
    ribbonMesh.rotation.set(0, Math.PI * 0.5 + 0.06, 0);
    ribbonMesh.position.set(-0.096 * S, L.trayFloorY + L.rScroll - 0.003 * S, 0.084 * S);
    animGroup.add(ribbonMesh);
    ribbonGeo.dispose();

    const waxDiskGeo = makeLatheProfile([
      [0, 0], [0.012 * S, 0], [0.013 * S, 0.004 * S], [0.010 * S, 0.006 * S], [0, 0.006 * S]
    ], 12);
    const waxDisk = makeMesh('scroll_wax_seal', waxDiskGeo, matWax);
    waxDisk.position.set(-0.096 * S, L.trayFloorY + L.rScroll * 2 - 0.004 * S, 0.084 * S);
    animGroup.add(waxDisk);
    waxDiskGeo.dispose();

    const matSealDecal = makeCanvasDecal('mat_wax_seal_emblem', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#8F1D2C';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#F2C15A';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#F7DC8C';
      ctx2d.font = 'bold 46px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('S', w * 0.5, h * 0.52, w * 0.5);
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.38, metalness: 0.14 });
    mountSurfaceDecal('scroll_wax_emblem', waxDisk, matSealDecal, [0.018 * S, 0.018 * S], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0025 * S,
      parent: animGroup
    });

    const waxStickGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.6));
    const waxStick = markNamedPart(makeMesh('sealing_wax_stick', waxStickGeo, matWax));
    waxStick.position.set(0.125 * S, L.trayFloorY + 0.006 * S, 0.078 * S);
    waxStick.rotation.y = -0.08;
    animGroup.add(waxStick);
    waxStickGeo.dispose();
  }

  // 5. Standard Hardware Interface Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [L.bottleX, L.trayFloorY + L.bottleH * 0.65, L.bottleZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.holderX, L.holderCupY + 0.04 * S, L.holderZ], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.026 * S, L.rNeck], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(trayBase, {
    name: 'col_inkstand_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(quillOffset, {
    name: 'col_feather_quill',
    type: 'capsule',
    parentNode: quillPivot,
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