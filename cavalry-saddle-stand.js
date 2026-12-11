// Asset: cavalry_saddle_stand | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Primary: A-frame timber saddle horse + recessed tack drawer | Secondary: leather cavalry saddle, quilted blanket, stirrups, bedroll, brass lantern

export const meta = {
  id: 'cavalry_saddle_stand',
  name: 'Cavalry Saddle Stand',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'equipment_display', 'customizable_colorway'],
  sceneTags: ['cavalry', 'saddle', 'stand', 'equestrian', 'camp', 'tack', 'wooden', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of saddle seat or timber beam for resting a helmet, coiled rope, or small pack',
    interior_socket: 'Inside sliding grooming tack drawer for brushes, oil flasks, or small pickups',
    slot_1: 'Front forged bridle hook for hanging reins, halters, or a canteen'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_cavalry',
      options: ['royal_cavalry', 'frontier_oak', 'iron_dragoon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standLength: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.78,
      max: 1.18,
      step: 0.04
    },
    hasSaddle: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Cavalry Stand',
      values: { colorway: 'royal_cavalry', accentColor: '', standLength: 0.96, hasSaddle: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Tack Horse',
      values: { colorway: 'frontier_oak', accentColor: '', standLength: 0.78, hasSaddle: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Dragoon Rig',
      values: { colorway: 'iron_dragoon', accentColor: '', standLength: 1.16, hasSaddle: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Watch Camp Stand',
      values: { colorway: 'royal_cavalry', accentColor: '#FF9E2C', standLength: 1.00, hasSaddle: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Drawer Bare Stand',
      values: { colorway: 'frontier_oak', accentColor: '#3B8C5A', standLength: 1.08, hasSaddle: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cavalry_camp_tent',
    'wooden_hitching_post',
    'horseshoe_farrier_anvil',
    'leather_saddlebag_pack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_cavalry', 'frontier_oak', 'iron_dragoon'], 'royal_cavalry');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standLength = clamp(options.standLength, 0.78, 1.18, 0.96);
  const hasSaddle = options.hasSaddle !== undefined ? Boolean(options.hasSaddle) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, standLength, hasSaddle, openAmount, nightMode, scale: scaleVal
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
    royal_cavalry: {
      wood: '#8C5A34',
      woodDark: '#633D22',
      leather: '#5B351E',
      leatherDark: '#3E2212',
      blanket: '#274C7E',
      bedroll: '#D9C6A3',
      iron: '#3A414A',
      brass: '#D4A24C',
      flame: '#FF9E2C'
    },
    frontier_oak: {
      wood: '#A67243',
      woodDark: '#754C29',
      leather: '#7A4624',
      leatherDark: '#522C15',
      blanket: '#9E3737',
      bedroll: '#CFC1A5',
      iron: '#42474E',
      brass: '#C9963F',
      flame: '#FFB347'
    },
    iron_dragoon: {
      wood: '#5E4636',
      woodDark: '#3F2E23',
      leather: '#3A281E',
      leatherDark: '#261913',
      blanket: '#2F5E44',
      bedroll: '#B8B09C',
      iron: '#2E343D',
      brass: '#E2B454',
      flame: '#FF8C24'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_cavalry;
  const flameHex = resolveHex(accentColor, pal.flame);
  const blanketHex = resolveHex(accentColor && !nightMode ? accentColor : '', pal.blanket);

  const S = scaleVal;
  const standL = standLength * S;
  const footH = 0.044 * S;
  const footX = 0.27 * S;
  const topLegX = 0.095 * S;
  const legZ = standL * 0.37;
  const beamY = 0.80 * S;
  const beamH = 0.13 * S;
  const beamW = 0.21 * S;
  const beamTopY = beamY + beamH * 0.5;
  const gableTopY = beamY - 0.025 * S;
  const shelfY = 0.28 * S;
  const shelfT = (shelfY - footH * 0.5) / (gableTopY - footH * 0.5);
  const legXAtShelf = footX * (1 - shelfT) + topLegX * shelfT;
  const cabW = Math.max(0.28 * S, (legXAtShelf - 0.024 * S) * 2);
  const cabH = 0.155 * S;
  const cabD = Math.max(0.46 * S, legZ * 1.82);
  const cabCenterY = shelfY + cabH * 0.5;
  const drawerW = cabW - 0.056 * S;
  const drawerH = cabH - 0.052 * S;
  const drawerD = cabD * 0.78;
  const drawerRestZ = cabD * 0.5 - drawerD * 0.5 - 0.012 * S;
  const drawerSlideMax = drawerD * 0.62;
  const hookY = beamY - 0.025 * S;
  const hookTipZ = standL * 0.5 + 0.095 * S;
  const lanternPostX = -(topLegX + 0.085 * S);
  const lanternHookY = beamY - 0.015 * S;
  const lanternHookZ = legZ + 0.035 * S;
  const saddleSeatY = beamTopY + 0.068 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, standL, footH, footX, topLegX, legZ, beamY, beamH, beamW, beamTopY,
    gableTopY, shelfY, legXAtShelf, cabW, cabH, cabD, cabCenterY,
    drawerW, drawerH, drawerD, drawerRestZ, drawerSlideMax,
    hookY, hookTipZ, lanternPostX, lanternHookY, lanternHookZ, saddleSeatY, smooth
  });

  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_stand_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02
  });
  const matLeather = makeMat('mat_saddle_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.62, metalness: 0.04,
    microTexture: true, microKind: 'leather', normalScale: 0.55
  });
  const matLeatherDark = makeMat('mat_saddle_leather_dark', 'primary_surface', {
    color: pal.leatherDark, roughness: 0.66, metalness: 0.04,
    microTexture: true, microKind: 'leather', normalScale: 0.50
  });
  const matBlanket = makeMat('mat_saddle_blanket', 'cloth_accent', {
    color: blanketHex, roughness: 0.88, metalness: 0.01,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.65
  });
  const matBedroll = makeMat('mat_camp_bedroll', 'cloth_accent', {
    color: pal.bedroll, roughness: 0.86, metalness: 0.01,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.55
  });
  const matIron = makeMat('mat_stand_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_stand_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF2FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.08,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.18,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_cavalry;
    const fHex = rHex(applied.accentColor, p.flame);
    const bHex = rHex(applied.accentColor && !applied.nightMode ? applied.accentColor : '', p.blanket);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_stand_wood_dark) matByName.mat_stand_wood_dark.color.set(p.woodDark);
    if (matByName.mat_saddle_leather) matByName.mat_saddle_leather.color.set(p.leather);
    if (matByName.mat_saddle_leather_dark) matByName.mat_saddle_leather_dark.color.set(p.leatherDark);
    if (matByName.mat_saddle_blanket) matByName.mat_saddle_blanket.color.set(bHex);
    if (matByName.mat_camp_bedroll) matByName.mat_camp_bedroll.color.set(p.bedroll);
    if (matByName.mat_stand_iron) matByName.mat_stand_iron.color.set(p.iron);
    if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.brass);
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(fHex);
      setDayEmissive(matByName.mat_lantern_flame, fHex, 0.18);
      setNightEmissive(matByName.mat_lantern_flame, fHex, 1.55);
    }
  });

  // 1. Primary A-Frame Timber Stand, Iron Shoes & Arched Saddle Beam
  const beamProfile = [
    [-L.beamW * 0.46, -L.beamH * 0.48],
    [L.beamW * 0.46, -L.beamH * 0.48],
    [L.beamW * 0.50, -L.beamH * 0.10],
    [L.beamW * 0.40, L.beamH * 0.34],
    [L.beamW * 0.18, L.beamH * 0.50],
    [-L.beamW * 0.18, L.beamH * 0.50],
    [-L.beamW * 0.40, L.beamH * 0.34],
    [-L.beamW * 0.50, -L.beamH * 0.10]
  ];
  const beamPath = [
    [0, L.beamY, -L.standL * 0.5],
    [0, L.beamY, 0],
    [0, L.beamY, L.standL * 0.5]
  ];
  const beamGeo = makeLoftSurface(beamPath, [
    { t: 0, profile: beamProfile, scale: 0.96 },
    { t: 0.5, profile: beamProfile, scale: 1.0 },
    { t: 1, profile: beamProfile, scale: 0.96 }
  ], { tubularSeg: 10, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
  const saddleBeam = markNamedPart(makeMesh('saddle_spine_beam', beamGeo, matWood));
  animGroup.add(saddleBeam);
  beamGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW * 0.94, L.beamH * 0.92, 0.036 * S, 0.010 * S, 2, L.smooth));
  const gableGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.topLegX * 2.55, 0.072 * S, 0.068 * S, 0.012 * S, 2, L.smooth));
  const footShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.footH, 0.088 * S, 0.010 * S, 1, 2.8, 0.92));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  const ironStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW + 0.016 * S, L.beamH * 0.62, 0.034 * S, 0.006 * S, 1, 2.8));

  for (const [zIdx, sz] of [[-1, -1], [1, 1]]) {
    const zPos = sz * L.legZ;
    const zTag = sz > 0 ? 'f' : 'b';

    const cap = makeMesh(`beam_end_cap_${zTag}`, endCapGeo, matWoodDark);
    cap.position.set(0, L.beamY, sz * (L.standL * 0.5 - 0.008 * S));
    animGroup.add(cap);

    const strap = makeMesh(`beam_iron_strap_${zTag}`, ironStrapGeo, matIron);
    strap.position.set(0, L.beamY - 0.018 * S, zPos);
    animGroup.add(strap);

    const gable = makeMesh(`aframe_gable_${zTag}`, gableGeo, matWoodDark);
    gable.position.set(0, L.gableTopY - 0.045 * S, zPos);
    animGroup.add(gable);

    const lowerBar = makeMesh(`aframe_lower_bar_${zTag}`, makeRoundedBox(L.legXAtShelf * 2.02, 0.048 * S, 0.056 * S, 0.008 * S, 1, 2.6), matWoodDark);
    lowerBar.position.set(0, L.shelfY - 0.022 * S, zPos);
    animGroup.add(lowerBar);

    for (const sx of [-1, 1]) {
      const sTag = sx > 0 ? 'l' : 'r';
      const foot = makeMesh(`stand_foot_${sTag}_${zTag}`, footShoeGeo, matIron);
      foot.position.set(sx * L.footX, L.footH * 0.5, zPos);
      animGroup.add(foot);

      const leg = makeStrutBetween(
        `stand_leg_${sTag}_${zTag}`,
        [sx * L.footX, L.footH * 0.65, zPos],
        [sx * L.topLegX, L.gableTopY, zPos],
        [0.031 * S, 0.027 * S],
        matWood,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
      if (zIdx > 0 && sx > 0) markNamedPart(leg);

      const gusset = makeMesh(`leg_gusset_${sTag}_${zTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.052 * S, 0.078 * S, 0.006 * S, 1, 2.8)), matIron);
      gusset.position.set(sx * (L.legXAtShelf - 0.005 * S), L.shelfY - 0.020 * S, zPos);
      animGroup.add(gusset);

      const riv = makeMesh(`strap_rivet_${sTag}_${zTag}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.beamW * 0.5 + 0.009 * S), L.beamY - 0.018 * S, zPos);
      animGroup.add(riv);
    }
  }
  endCapGeo.dispose(); gableGeo.dispose(); footShoeGeo.dispose(); ironStrapGeo.dispose();

  // Side longitudinal tie rails connecting front and rear A-frames
  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    const sideRailGeo = makeRoundedBox(0.034 * S, 0.044 * S, L.legZ * 2.02, 0.007 * S, 1, 2.6);
    const sideRail = makeMesh(`side_tie_rail_${sTag}`, sideRailGeo, matWood);
    sideRail.position.set(sx * (L.legXAtShelf - 0.004 * S), L.shelfY - 0.020 * S, 0);
    animGroup.add(sideRail);
    sideRailGeo.dispose();
  }

  // Front Regimental Crest Decal on front beam end-cap
  const frontPlaqueHost = makeMesh(
    'front_plaque_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(L.beamW * 0.72, L.beamH * 0.60, 0.016 * S, 0.004 * S, 1, 2.8)),
    matBrass
  );
  frontPlaqueHost.position.set(0, L.beamY + 0.004 * S, L.standL * 0.5 + 0.012 * S);
  animGroup.add(frontPlaqueHost);

  const matCrestDecal = makeCanvasDecal('mat_cavalry_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B454';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#F5D587';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.30);
    ctx2d.lineTo(w * 0.50, h * 0.16);
    ctx2d.lineTo(w * 0.78, h * 0.30);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F5D587';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('7TH CAVALRY', w * 0.5, h * 0.64, w - 32);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.30 });
  mountSurfaceDecal('cavalry_plaque_decal', frontPlaqueHost, matCrestDecal, [L.beamW * 0.64, L.beamH * 0.50], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Lower Tack Cabinet (True Recessed Cavity) & Sliding Grooming Drawer (`drawer_tack_pivot`)
  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, 0.022 * S, L.cabD * 0.86, 0.008 * S, { upAxis: '+z' });
  const tackCabinet = markNamedPart(makeMesh('tack_drawer_cabinet', cabGeo, matWood));
  tackCabinet.position.set(0, L.cabCenterY, 0);
  animGroup.add(tackCabinet);
  cabGeo.dispose();

  const cabTopTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.022 * S, 0.020 * S, L.cabD + 0.018 * S, 0.006 * S, 1, 2.8));
  const cabTopTrim = makeMesh('tack_cabinet_top_trim', cabTopTrimGeo, matWoodDark);
  cabTopTrim.position.set(0, L.cabCenterY + L.cabH * 0.5 + 0.008 * S, 0);
  animGroup.add(cabTopTrim);
  cabTopTrimGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tack_pivot', animGroup, [0, L.cabCenterY, L.drawerRestZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerSlideMax] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_open_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * L.drawerSlideMax]
  });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.72, 0.005 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('tack_drawer_box', drawerBoxGeo, matWoodDark));
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.010 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const drawerFront = makeMesh('tack_drawer_front', drawerFrontGeo, matWood);
  drawerFront.position.set(0, 0, L.drawerD * 0.5 + 0.008 * S);
  drawerOffset.add(drawerFront);
  drawerFrontGeo.dispose();

  const handlePts = [
    [-0.048 * S, 0, L.drawerD * 0.5 + 0.016 * S],
    [-0.042 * S, 0, L.drawerD * 0.5 + 0.044 * S],
    [0.042 * S, 0, L.drawerD * 0.5 + 0.044 * S],
    [0.048 * S, 0, L.drawerD * 0.5 + 0.016 * S]
  ];
  const drawerHandleGeo = makeTaperedTube(handlePts, 0.0085 * S, 12, 8);
  const drawerHandle = makeMesh('tack_drawer_handle', drawerHandleGeo, matBrass);
  drawerOffset.add(drawerHandle);
  drawerHandleGeo.dispose();

  // Interior grooming props inside the hollow drawer
  const brushGeo = makeRoundedBox(0.068 * S, 0.028 * S, 0.135 * S, 0.009 * S, 1, 2.4);
  const brush = makeMesh('grooming_brush', brushGeo, matLeather);
  brush.position.set(-L.drawerW * 0.22, -L.drawerH * 0.12, 0.02 * S);
  brush.rotation.y = (rand() - 0.5) * 0.18;
  drawerOffset.add(brush);
  brushGeo.dispose();

  const oilFlaskGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.030 * S, 0.014 * S],
    [0.028 * S, 0.052 * S],
    [0.012 * S, 0.068 * S],
    [0.014 * S, 0.082 * S],
    [0, 0.082 * S]
  ], 12);
  const oilFlask = makeMesh('tack_oil_flask', oilFlaskGeo, matBrass);
  oilFlask.position.set(L.drawerW * 0.22, -L.drawerH * 0.26, -0.02 * S);
  drawerOffset.add(oilFlask);
  oilFlaskGeo.dispose();

  // 3. Front Forged Iron Bridle Hook + Coiled Reins
  const hookPts = [
    [0, L.hookY, L.standL * 0.5 - 0.015 * S],
    [0, L.hookY - 0.012 * S, L.standL * 0.5 + 0.052 * S],
    [0, L.hookY - 0.032 * S, L.standL * 0.5 + 0.085 * S],
    [0, L.hookY + 0.010 * S, L.hookTipZ]
  ];
  const bridleHookGeo = makeTaperedTube(hookPts, [0.012 * S, 0.010 * S, 0.009 * S, 0.007 * S], 12, 8);
  const bridleHook = markNamedPart(makeMesh('front_bridle_hook', bridleHookGeo, matIron));
  animGroup.add(bridleHook);
  bridleHookGeo.dispose();

  if (hasSaddle) {
    const bridleLoopGeo = new THREE.TorusGeometry(0.068 * S, 0.011 * S, 8, 18);
    const bridleLoop = makeMesh('coiled_bridle_reins', bridleLoopGeo, matLeatherDark);
    bridleLoop.position.set(0, L.hookY - 0.082 * S, L.standL * 0.5 + 0.066 * S);
    bridleLoop.rotation.y = Math.PI * 0.5;
    bridleLoop.rotation.z = 0.08;
    animGroup.add(bridleLoop);
    bridleLoopGeo.dispose();

    const bitRingGeo = new THREE.TorusGeometry(0.022 * S, 0.005 * S, 6, 12);
    const bitRing = makeMesh('bridle_brass_bit_ring', bitRingGeo, matBrass);
    bitRing.position.set(0, L.hookY - 0.148 * S, L.standL * 0.5 + 0.066 * S);
    animGroup.add(bitRing);
    bitRingGeo.dispose();
  }

  // 4. Asymmetric Side Cavalry Brass Camp Lantern (Night-Mode Focal Accent)
  const bracketPts = [
    [-L.topLegX + 0.012 * S, L.lanternHookY - 0.035 * S, L.legZ],
    [L.lanternPostX + 0.035 * S, L.lanternHookY - 0.020 * S, L.lanternHookZ - 0.010 * S],
    [L.lanternPostX, L.lanternHookY + 0.018 * S, L.lanternHookZ],
    [L.lanternPostX, L.lanternHookY - 0.012 * S, L.lanternHookZ]
  ];
  const lanternBracketGeo = makeTaperedTube(bracketPts, [0.011 * S, 0.009 * S, 0.008 * S, 0.006 * S], 12, 8);
  const lanternBracket = markNamedPart(makeMesh('lantern_iron_bracket', lanternBracketGeo, matIron));
  animGroup.add(lanternBracket);
  lanternBracketGeo.dispose();

  const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_swing_pivot', animGroup, [L.lanternPostX, L.lanternHookY - 0.012 * S, L.lanternHookZ], {
    role: 'lantern_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-22, 22], z: [-22, 22] }
  }));

  const lanternBailGeo = new THREE.TorusGeometry(0.022 * S, 0.004 * S, 6, 12);
  const lanternBail = makeMesh('lantern_bail_ring', lanternBailGeo, matBrass);
  lanternBail.position.set(0, -0.018 * S, 0);
  lanternPivot.add(lanternBail);
  lanternBailGeo.dispose();

  const lanternCapGeo = makeLatheProfile([
    [0, -0.032 * S],
    [0.024 * S, -0.038 * S],
    [0.056 * S, -0.064 * S],
    [0.062 * S, -0.074 * S],
    [0, -0.074 * S]
  ], 12);
  const lanternCap = makeMesh('lantern_brass_cap', lanternCapGeo, matBrass);
  lanternPivot.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, -0.172 * S],
    [0.054 * S, -0.172 * S],
    [0.062 * S, -0.186 * S],
    [0.058 * S, -0.214 * S],
    [0.046 * S, -0.220 * S],
    [0, -0.220 * S]
  ], 12);
  const lanternBase = makeMesh('lantern_brass_base', lanternBaseGeo, matBrass);
  lanternPivot.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternGlassGeo = makeLatheProfile([
    [0, -0.072 * S],
    [0.044 * S, -0.072 * S],
    [0.048 * S, -0.122 * S],
    [0.044 * S, -0.174 * S],
    [0, -0.174 * S]
  ], 12);
  const lanternGlass = makeMesh('lantern_glass_globe', lanternGlassGeo, matGlass, false);
  lanternPivot.add(lanternGlass);
  lanternGlassGeo.dispose();

  const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const lanternFlame = makeMesh('lantern_flame_core', flameGeo, matFlame, false);
  lanternFlame.scale.set(0.75, 1.35, 0.75);
  lanternFlame.position.set(0, -0.126 * S, 0);
  lanternPivot.add(lanternFlame);
  flameGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3 + 0.4;
    const guard = makeStrutBetween(
      `lantern_guard_${i + 1}`,
      [Math.cos(ang) * 0.052 * S, -0.072 * S, Math.sin(ang) * 0.052 * S],
      [Math.cos(ang) * 0.052 * S, -0.176 * S, Math.sin(ang) * 0.052 * S],
      0.004 * S,
      matBrass,
      { embed: 0.008 * S, radialSeg: 6, parent: lanternPivot }
    );
    if (i === 0) markNamedPart(guard);
  }

  // 5. Hero Cavalry Saddle, Quilted Blanket, Stirrups & Rear Bedroll (`hasSaddle`)
  if (hasSaddle) {
    const saddleGroup = makeGroup('cavalry_saddle_assembly');
    animGroup.add(saddleGroup);

    // Quilted saddle blanket draping smoothly over the arched beam
    const blanketHalfW = L.beamW * 0.5 + 0.026 * S;
    const blanketDropY = -0.22 * S;
    const blanketTopY = L.beamH * 0.5 + 0.022 * S;
    const blanketProfile = [
      [-blanketHalfW - 0.018 * S, blanketDropY],
      [-blanketHalfW - 0.012 * S, -0.04 * S],
      [-blanketHalfW + 0.015 * S, blanketTopY - 0.025 * S],
      [0, blanketTopY],
      [blanketHalfW - 0.015 * S, blanketTopY - 0.025 * S],
      [blanketHalfW + 0.012 * S, -0.04 * S],
      [blanketHalfW + 0.018 * S, blanketDropY],
      [blanketHalfW - 0.004 * S, blanketDropY + 0.006 * S],
      [blanketHalfW - 0.008 * S, -0.04 * S],
      [blanketHalfW - 0.028 * S, blanketTopY - 0.042 * S],
      [0, blanketTopY - 0.020 * S],
      [-blanketHalfW + 0.028 * S, blanketTopY - 0.042 * S],
      [-blanketHalfW + 0.008 * S, -0.04 * S],
      [-blanketHalfW + 0.004 * S, blanketDropY + 0.006 * S]
    ];
    const blanketLen = L.standL * 0.72;
    const blanketGeo = makeLoftSurface([
      [0, L.beamY, -blanketLen * 0.5],
      [0, L.beamY, 0],
      [0, L.beamY, blanketLen * 0.5]
    ], [
      { t: 0, profile: blanketProfile, scale: 1.0 },
      { t: 0.5, profile: blanketProfile, scale: 1.0 },
      { t: 1, profile: blanketProfile, scale: 1.0 }
    ], { tubularSeg: 8, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
    const saddleBlanket = markNamedPart(makeMesh('saddle_quilted_blanket', blanketGeo, matBlanket));
    saddleGroup.add(saddleBlanket);
    blanketGeo.dispose();

    // Sculpted Cavalry Leather Saddle Tree (Pommel -> Concave Seat -> Cantle)
    const seatProfile = [
      [-0.145 * S, -0.032 * S],
      [0.145 * S, -0.032 * S],
      [0.155 * S, 0.008 * S],
      [0.115 * S, 0.032 * S],
      [0, 0.040 * S],
      [-0.115 * S, 0.032 * S],
      [-0.155 * S, 0.008 * S]
    ];
    const saddleZ = L.standL * 0.25;
    const seatPath = [
      [0, L.beamTopY + 0.115 * S, -saddleZ],
      [0, L.beamTopY + 0.062 * S, -saddleZ * 0.55],
      [0, L.beamTopY + 0.038 * S, 0],
      [0, L.beamTopY + 0.065 * S, saddleZ * 0.62],
      [0, L.beamTopY + 0.112 * S, saddleZ]
    ];
    const saddleTreeGeo = makeLoftSurface(seatPath, [
      { t: 0.0, profile: seatProfile, scaleX: 1.06, scaleY: 1.15 },
      { t: 0.25, profile: seatProfile, scaleX: 1.08, scaleY: 0.95 },
      { t: 0.5, profile: seatProfile, scaleX: 1.02, scaleY: 0.90 },
      { t: 0.78, profile: seatProfile, scaleX: 0.96, scaleY: 1.02 },
      { t: 1.0, profile: seatProfile, scaleX: 0.86, scaleY: 1.18 }
    ], { tubularSeg: 14, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
    const saddleTree = markNamedPart(makeMesh('cavalry_saddle_seat', saddleTreeGeo, matLeather));
    saddleGroup.add(saddleTree);
    saddleTreeGeo.dispose();

    // Pommel Horn / Cavalry Swell Cap (+Z) & Cantle Brass Trim (-Z)
    const pommelHornGeo = makeLatheProfile([
      [0, 0],
      [0.028 * S, 0],
      [0.022 * S, 0.032 * S],
      [0.036 * S, 0.056 * S],
      [0.030 * S, 0.068 * S],
      [0, 0.072 * S]
    ], 12);
    const pommelHorn = markNamedPart(makeMesh('saddle_pommel_horn', pommelHornGeo, matLeatherDark));
    pommelHorn.position.set(0, L.beamTopY + 0.132 * S, saddleZ * 0.88);
    pommelHorn.rotation.x = 0.22;
    saddleGroup.add(pommelHorn);
    pommelHornGeo.dispose();

    const pommelCap = makeMesh('saddle_pommel_brass_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.016 * S, 0.052 * S, 0.006 * S, 1, 2.5)), matBrass);
    pommelCap.position.set(0, L.beamTopY + 0.198 * S, saddleZ * 0.92);
    pommelCap.rotation.x = 0.22;
    saddleGroup.add(pommelCap);

    const cantleRimPts = [
      [-0.132 * S, L.beamTopY + 0.115 * S, -saddleZ * 0.96],
      [-0.085 * S, L.beamTopY + 0.148 * S, -saddleZ * 1.02],
      [0, L.beamTopY + 0.158 * S, -saddleZ * 1.04],
      [0.085 * S, L.beamTopY + 0.148 * S, -saddleZ * 1.02],
      [0.132 * S, L.beamTopY + 0.115 * S, -saddleZ * 0.96]
    ];
    const cantleRimGeo = makeTaperedTube(cantleRimPts, 0.012 * S, 14, 8);
    const cantleRim = makeMesh('saddle_cantle_brass_rim', cantleRimGeo, matBrass);
    saddleGroup.add(cantleRim);
    cantleRimGeo.dispose();

    // Sculpted Left & Right Saddle Flaps, Knee Rolls & Hanging Iron Stirrups
    const flapPts = [
      [-0.14 * S, 0.11 * S],
      [0.15 * S, 0.11 * S],
      [0.18 * S, -0.03 * S],
      [0.11 * S, -0.17 * S],
      [-0.09 * S, -0.18 * S],
      [-0.16 * S, -0.05 * S]
    ];
    const flapGeo = makeBeveledExtrude(flapPts, 0.022 * S, 0.007 * S, {
      axis: 'x', cornerRadius: 0.026 * S, bevelSegments: 2
    });
    const kneeRollGeo = makeTaperedTube([
      [0, 0.06 * S, 0.11 * S],
      [0, -0.02 * S, 0.135 * S],
      [0, -0.10 * S, 0.105 * S]
    ], [0.015 * S, 0.021 * S, 0.014 * S], 10, 8);
    const stirrupArchPts = [
      [0, 0.062 * S, 0],
      [0, 0.044 * S, 0.046 * S],
      [0, -0.038 * S, 0.052 * S],
      [0, -0.048 * S, 0],
      [0, -0.038 * S, -0.052 * S],
      [0, 0.044 * S, -0.046 * S],
      [0, 0.062 * S, 0]
    ];
    const stirrupGeo = makeTaperedTube(stirrupArchPts, 0.0085 * S, 16, 8, { closed: true });
    const stirrupTreadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.012 * S, 0.092 * S, 0.004 * S, 1, 2.8));

    for (const sx of [-1, 1]) {
      const sTag = sx > 0 ? 'l' : 'r';
      const flapX = sx * (blanketHalfW + 0.024 * S);
      const flap = markNamedPart(makeMesh(`saddle_flap_${sTag}`, flapGeo, matLeather));
      flap.position.set(flapX, L.beamY - 0.04 * S, 0.01 * S);
      flap.rotation.z = sx * 0.08;
      saddleGroup.add(flap);

      const kneeRoll = makeMesh(`saddle_knee_roll_${sTag}`, kneeRollGeo, matLeatherDark);
      kneeRoll.position.set(flapX + sx * 0.014 * S, L.beamY - 0.035 * S, 0.01 * S);
      saddleGroup.add(kneeRoll);

      const stirrupX = flapX + sx * 0.028 * S;
      const strapTopY = L.beamY + 0.03 * S;
      const strapBotY = L.beamY - 0.30 * S;
      const stirrupStrap = makeStrutBetween(
        `stirrup_leather_${sTag}`,
        [stirrupX - sx * 0.008 * S, strapTopY, 0.035 * S],
        [stirrupX, strapBotY, 0.035 * S],
        [0.011 * S, 0.010 * S],
        matLeatherDark,
        { embed: 0.010 * S, radialSeg: 6, parent: saddleGroup }
      );
      if (sx > 0) markNamedPart(stirrupStrap);

      const stirrup = makeMesh(`iron_stirrup_${sTag}`, stirrupGeo, matIron);
      stirrup.position.set(stirrupX, strapBotY - 0.056 * S, 0.035 * S);
      saddleGroup.add(stirrup);

      const tread = makeMesh(`stirrup_tread_${sTag}`, stirrupTreadGeo, matBrass);
      tread.position.set(stirrupX, strapBotY - 0.104 * S, 0.035 * S);
      saddleGroup.add(tread);

      const dRing = makeMesh(`saddle_dring_${sTag}`, new THREE.TorusGeometry(0.016 * S, 0.004 * S, 6, 12), matBrass);
      dRing.position.set(flapX + sx * 0.014 * S, L.beamY + 0.035 * S, -0.10 * S);
      dRing.rotation.y = Math.PI * 0.5;
      saddleGroup.add(dRing);
    }
    flapGeo.dispose(); kneeRollGeo.dispose(); stirrupGeo.dispose(); stirrupTreadGeo.dispose();

    // Canvas Cavalry Bedroll strapped behind the cantle (-Z)
    const rBedroll = 0.058 * S;
    const bedrollLen = 0.34 * S;
    const bedrollGeo = makeLatheProfile([
      [0, -bedrollLen * 0.5],
      [rBedroll * 0.82, -bedrollLen * 0.5],
      [rBedroll, -bedrollLen * 0.40],
      [rBedroll * 0.96, 0],
      [rBedroll, bedrollLen * 0.40],
      [rBedroll * 0.82, bedrollLen * 0.5],
      [0, bedrollLen * 0.5]
    ], 14);
    const bedroll = markNamedPart(makeMesh('cavalry_cantle_bedroll', bedrollGeo, matBedroll));
    bedroll.rotation.z = -Math.PI * 0.5;
    bedroll.position.set(0, L.beamTopY + rBedroll + 0.016 * S, -saddleZ * 1.18);
    saddleGroup.add(bedroll);
    bedrollGeo.dispose();

    const cinchGeo = new THREE.TorusGeometry(rBedroll + 0.006 * S, 0.008 * S, 6, 16);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.014 * S, 0.003 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const sTag = sx > 0 ? 'l' : 'r';
      const cinch = makeMesh(`bedroll_strap_${sTag}`, cinchGeo, matLeatherDark);
      cinch.rotation.y = Math.PI * 0.5;
      cinch.position.set(sx * bedrollLen * 0.28, L.beamTopY + rBedroll + 0.016 * S, -saddleZ * 1.18);
      saddleGroup.add(cinch);

      const buckle = makeMesh(`bedroll_buckle_${sTag}`, buckleGeo, matBrass);
      buckle.position.set(sx * bedrollLen * 0.28, L.beamTopY + rBedroll * 2.04 + 0.016 * S, -saddleZ * 1.18);
      saddleGroup.add(buckle);
    }
    cinchGeo.dispose(); buckleGeo.dispose();
  }

  rivetGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, hasSaddle ? L.saddleSeatY : L.beamTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOffset, [0, -L.drawerH * 0.12, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.hookY, L.hookTipZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_stand_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(drawerOffset, {
    name: 'col_tack_drawer',
    type: 'box',
    parentNode: drawerOffset,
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