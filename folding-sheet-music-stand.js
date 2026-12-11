// Asset: folding_sheet_music_stand | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Folding orchestra sheet music stand with tripod linkage, telescoping mast, tilting winged desk, 512px score & clip lamp.
export const meta = {
  id: 'folding_sheet_music_stand',
  name: 'Folding Sheet Music Stand',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'tiltable_desk', 'height_adjustable', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'orchestra', 'stand', 'sheet_music', 'folding', 'concert'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the tilting music desk for placing scores, binders, or tablets',
    clip_lamp_slot: 'Upper rim of the music desk for attaching a clip-on orchestra stand light',
    tray_slot: 'Front lip ledge for resting pencils, violin bows, or tuning forks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'concert_black',
      options: ['concert_black', 'brass_orchestra', 'studio_chrome']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.78,
      max: 1.26,
      step: 0.06
    },
    accessories: {
      type: 'select',
      group: 'structure',
      default: 'full_concert',
      options: ['full_concert', 'score_only', 'bare_stand']
    },
    tiltAmount: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Concert Stage Stand',
      values: { colorway: 'concert_black', accentColor: '', standHeight: 0.96, accessories: 'full_concert', tiltAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Stand',
      values: { colorway: 'studio_chrome', accentColor: '', standHeight: 0.78, accessories: 'bare_stand', tiltAmount: 0.10, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Conductor Tall Stand',
      values: { colorway: 'brass_orchestra', accentColor: '', standHeight: 1.26, accessories: 'full_concert', tiltAmount: 0.65, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Pit Orchestra Night',
      values: { colorway: 'concert_black', accentColor: '#FF9E2C', standHeight: 1.02, accessories: 'full_concert', tiltAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Rehearsal Score Stand',
      values: { colorway: 'brass_orchestra', accentColor: '#00E5FF', standHeight: 0.90, accessories: 'score_only', tiltAmount: 0.30, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'orchestra_conductor_podium',
    'studio_boom_mic_stand',
    'concert_musician_stool',
    'acoustic_guitar_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['concert_black', 'brass_orchestra', 'studio_chrome'], 'concert_black');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 0.78, 1.26, 0.96);
  const accessories = pick(options.accessories, ['full_concert', 'score_only', 'bare_stand'], 'full_concert');
  const tiltAmount = clamp(options.tiltAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, accessories, tiltAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    concert_black:   { frame: '#2A3038', hardware: '#B8C4D0', rubber: '#1F2329', paper: '#FFF6E5', wood: '#C98A4B', glow: '#FF9E2C' },
    brass_orchestra: { frame: '#3C322A', hardware: '#D4A24C', rubber: '#26211D', paper: '#FBF0D9', wood: '#9C6B3F', glow: '#FFD27D' },
    studio_chrome:   { frame: '#525964', hardware: '#D2DCE6', rubber: '#252930', paper: '#F7F9FC', wood: '#B87A42', glow: '#8FD3F4' }
  };
  const pal = PALETTES[colorway] || PALETTES.concert_black;
  const glowHex = resolveHex(accentColor, pal.glow);

  const hasScore = accessories === 'full_concert' || accessories === 'score_only';
  const hasLamp = accessories === 'full_concert';
  const wingsOpen = accessories !== 'bare_stand';

  const mastTopY = standHeight * S;
  const baseHubY = 0.24 * S;
  const slideCollarY = 0.13 * S;
  const midClutchY = Math.min(mastTopY - 0.18 * S, 0.56 * S);
  const footRadius = 0.27 * S;
  const footH = 0.026 * S;

  const coreDeskW = 0.32 * S;
  const deskH = 0.27 * S;
  const wingW = 0.105 * S;
  const ledgeD = 0.058 * S;
  const deskThick = 0.014 * S;
  const smooth = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, mastTopY, baseHubY, slideCollarY, midClutchY, footRadius, footH,
    coreDeskW, deskH, wingW, ledgeD, deskThick, smooth,
    rMastOuter: 0.016 * S,
    rMastInner: 0.011 * S,
    rLegTube: 0.010 * S,
    rBraceTube: 0.007 * S,
    rCollar: 0.025 * S,
    rFootTop: 0.015 * S,
    rFootBot: 0.020 * S,
    deskPivotZ: -0.014 * S
  });

  const matFrame = makeMat('mat_stand_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78, weathering: 'subtle'
  });
  const matHardware = makeMat('mat_stand_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_stand_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.84, metalness: 0.0, microKind: 'cloth'
  });
  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matGlow = makeMat('mat_stand_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.concert_black;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stand_frame) matByName.mat_stand_frame.color.set(p.frame);
    if (matByName.mat_stand_hardware) matByName.mat_stand_hardware.color.set(p.hardware);
    if (matByName.mat_stand_rubber) matByName.mat_stand_rubber.color.set(p.rubber);
    if (matByName.mat_stand_paper) matByName.mat_stand_paper.color.set(p.paper);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_stand_glow) {
      matByName.mat_stand_glow.color.set(gHex);
      setDayEmissive(matByName.mat_stand_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_stand_glow, gHex, 1.55);
    }
  });

  const baseGroup = animGroup;

  // 1. Tripod Base, Rubber Feet, Folding Linkage & Sliding Collar
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFootBot, 0], [L.rFootBot * 0.96, L.footH * 0.45],
    [L.rFootTop, L.footH], [0, L.footH]
  ], 12);
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  const legAngles = [Math.PI / 3, -Math.PI / 3, Math.PI];
  for (let i = 0; i < legAngles.length; i++) {
    const ang = legAngles[i];
    const dirX = Math.sin(ang);
    const dirZ = Math.cos(ang);
    const fx = dirX * L.footRadius;
    const fz = dirZ * L.footRadius;

    const foot = markNamedPart(makeMesh(`stand_foot_${i + 1}`, footGeo, matRubber));
    foot.position.set(fx, 0, fz);
    baseGroup.add(foot);

    const legTop = [dirX * (L.rCollar * 0.72), L.baseHubY, dirZ * (L.rCollar * 0.72)];
    const legBot = [fx, L.footH * 0.65, fz];
    makeStrutBetween(`stand_tripod_leg_${i + 1}`, legBot, legTop, [L.rLegTube * 0.92, L.rLegTube], matFrame, {
      parent: baseGroup, embed: 0.010 * S, radialSeg: 10
    });

    const midX = dirX * (L.footRadius * 0.48);
    const midZ = dirZ * (L.footRadius * 0.48);
    const midY = L.footH * 0.65 + (L.baseHubY - L.footH * 0.65) * 0.52;
    const collarPt = [dirX * (L.rCollar * 0.75), L.slideCollarY, dirZ * (L.rCollar * 0.75)];
    makeStrutBetween(`stand_tripod_brace_${i + 1}`, collarPt, [midX, midY, midZ], L.rBraceTube, matHardware, {
      parent: baseGroup, embed: 0.010 * S, radialSeg: 8
    });

    const rivetHub = makeMesh(`stand_hub_rivet_${i + 1}`, rivetGeo, matHardware);
    rivetHub.position.set(dirX * (L.rCollar * 1.02), L.baseHubY, dirZ * (L.rCollar * 1.02));
    baseGroup.add(rivetHub);

    const rivetMid = makeMesh(`stand_brace_rivet_${i + 1}`, rivetGeo, matHardware);
    rivetMid.position.set(midX, midY, midZ);
    baseGroup.add(rivetMid);
  }
  footGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [L.rCollar * 0.92, 0], [L.rCollar * 1.08, 0.010 * S],
    [L.rCollar * 1.08, 0.046 * S], [L.rCollar * 0.88, 0.056 * S], [0, 0.056 * S]
  ], 14);
  const slideCollar = markNamedPart(makeMesh('stand_slide_collar', collarGeo, matFrame));
  slideCollar.position.set(0, L.slideCollarY - 0.028 * S, 0);
  const upperHub = markNamedPart(makeMesh('stand_tripod_hub', collarGeo, matFrame));
  upperHub.position.set(0, L.baseHubY - 0.028 * S, 0);
  baseGroup.add(slideCollar, upperHub);
  collarGeo.dispose();

  // 2. Telescoping Center Mast, Mid Clutch & Wing-Nut Clamps
  const outerMastLen = L.midClutchY - (L.slideCollarY - 0.02 * S);
  const outerMastGeo = makeLatheProfile([
    [0, 0], [L.rMastOuter, 0], [L.rMastOuter, outerMastLen], [0, outerMastLen]
  ], 14);
  const outerMast = markNamedPart(makeMesh('stand_mast_lower', outerMastGeo, matFrame));
  outerMast.position.set(0, L.slideCollarY - 0.02 * S, 0);
  baseGroup.add(outerMast);
  outerMastGeo.dispose();

  const clutchGeo = makeLatheProfile([
    [0, 0], [L.rMastOuter * 1.38, 0], [L.rMastOuter * 1.52, 0.012 * S],
    [L.rMastOuter * 1.52, 0.048 * S], [L.rMastOuter * 1.24, 0.062 * S], [0, 0.062 * S]
  ], 14);
  const midClutch = markNamedPart(makeMesh('stand_height_clutch', clutchGeo, matRubber));
  midClutch.position.set(0, L.midClutchY - 0.02 * S, 0);
  baseGroup.add(midClutch);
  clutchGeo.dispose();

  const innerMastStart = L.midClutchY + 0.01 * S;
  const innerMastLen = L.mastTopY - innerMastStart;
  const innerMastGeo = makeLatheProfile([
    [0, 0], [L.rMastInner, 0], [L.rMastInner, innerMastLen], [0, innerMastLen]
  ], 14);
  const innerMast = markNamedPart(makeMesh('stand_mast_upper', innerMastGeo, matHardware));
  innerMast.position.set(0, innerMastStart, 0);
  baseGroup.add(innerMast);
  innerMastGeo.dispose();

  // Wing-nut tension knobs (lower tripod collar on +X, mid clutch on -X)
  const wingKnobGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.024 * S, -0.008 * S], [-0.016 * S, 0.014 * S], [0.016 * S, 0.014 * S],
    [0.024 * S, -0.008 * S], [0.012 * S, -0.014 * S], [-0.012 * S, -0.014 * S]
  ], 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  for (const [tag, kx, ky] of [['base', 1, L.slideCollarY], ['clutch', -1, L.midClutchY + 0.01 * S]]) {
    makeStrutBetween(`stand_knob_stem_${tag}`, [0, ky, 0], [kx * 0.044 * S, ky, 0], 0.006 * S, matHardware, {
      parent: baseGroup, embed: 0.006 * S, radialSeg: 8
    });
    const knob = makeMesh(`stand_wing_knob_${tag}`, wingKnobGeo, matHardware);
    knob.rotation.y = Math.PI / 2;
    knob.position.set(kx * 0.048 * S, ky, 0);
    baseGroup.add(knob);
  }

  // Top clevis yoke bracket & tilt lock knob
  const yokeBase = markNamedPart(makeMesh(
    'stand_tilt_yoke',
    bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.042 * S, 0.040 * S, 0.009 * S, 2, L.smooth)),
    matFrame
  ));
  yokeBase.position.set(0, L.mastTopY - 0.008 * S, L.deskPivotZ * 0.5);
  baseGroup.add(yokeBase);

  makeStrutBetween('stand_tilt_axle', [-0.036 * S, L.mastTopY, L.deskPivotZ], [0.056 * S, L.mastTopY, L.deskPivotZ], 0.007 * S, matHardware, {
    parent: baseGroup, embed: 0.004 * S, radialSeg: 10
  });
  const tiltKnob = markNamedPart(makeMesh('stand_tilt_lock_knob', wingKnobGeo, matHardware));
  tiltKnob.rotation.y = Math.PI / 2;
  tiltKnob.position.set(0.058 * S, L.mastTopY, L.deskPivotZ);
  baseGroup.add(tiltKnob);
  wingKnobGeo.dispose();

  // 3. Hinged Music Desk (`lid_pivot` strictly zeroed; preview tilt in `lidOffset`)
  const tiltRad = 0.16 + tiltAmount * 0.88;
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', baseGroup, [0, L.mastTopY, L.deskPivotZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 10] },
    defaultOpenRatio: tiltAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_tilt_offset', { rot: [-tiltRad, 0, 0] });

  const deskY0 = -0.06 * S;
  const deskCenterY = deskY0 + L.deskH * 0.5;
  const deskFaceZ = 0.018 * S;

  // Rear mounting spine & folding X-truss (rich back_34 engineering detail)
  const rearSpine = markNamedPart(makeMesh(
    'desk_rear_spine',
    bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.deskH * 0.82, 0.022 * S, 0.007 * S, 2, L.smooth)),
    matFrame
  ));
  rearSpine.position.set(0, deskCenterY - 0.015 * S, 0.004 * S);
  lidOffset.add(rearSpine);

  makeStrutBetween('desk_rear_truss_a',
    [-L.coreDeskW * 0.42, deskY0 + 0.03 * S, 0.006 * S],
    [L.coreDeskW * 0.42, deskY0 + L.deskH - 0.03 * S, 0.006 * S],
    0.0065 * S, matHardware, { parent: lidOffset, embed: 0.008 * S, radialSeg: 8 }
  );
  makeStrutBetween('desk_rear_truss_b',
    [L.coreDeskW * 0.42, deskY0 + 0.03 * S, -0.003 * S],
    [-L.coreDeskW * 0.42, deskY0 + L.deskH - 0.03 * S, -0.003 * S],
    0.0065 * S, matHardware, { parent: lidOffset, embed: 0.008 * S, radialSeg: 8 }
  );

  // Central Desk Frame & Perforated Lyre Ribs
  const topRail = markNamedPart(makeMesh(
    'desk_top_rail',
    bakeConvexEdgeHighlight(makeRoundedBox(L.coreDeskW, 0.020 * S, L.deskThick, 0.006 * S, 2, L.smooth)),
    matFrame
  ));
  topRail.position.set(0, deskY0 + L.deskH, deskFaceZ);
  const botRail = makeMesh(
    'desk_bot_rail',
    bakeConvexEdgeHighlight(makeRoundedBox(L.coreDeskW + 0.012 * S, 0.024 * S, L.deskThick + 0.004 * S, 0.006 * S, 2, L.smooth)),
    matFrame
  );
  botRail.position.set(0, deskY0, deskFaceZ);
  const midRail = makeMesh(
    'desk_mid_rail',
    bakeConvexEdgeHighlight(makeRoundedBox(L.coreDeskW - 0.016 * S, 0.016 * S, L.deskThick * 0.85, 0.005 * S, 1, L.smooth)),
    matFrame
  );
  midRail.position.set(0, deskCenterY, deskFaceZ);
  lidOffset.add(topRail, botRail, midRail);

  const vRibXs = [-L.coreDeskW * 0.47, -L.coreDeskW * 0.22, 0, L.coreDeskW * 0.22, L.coreDeskW * 0.47];
  const vRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.deskH, L.deskThick * 0.9, 0.005 * S, 1, L.smooth));
  for (let i = 0; i < vRibXs.length; i++) {
    const rib = makeMesh(`desk_vertical_rib_${i + 1}`, vRibGeo, i === 2 ? matHardware : matFrame);
    rib.position.set(vRibXs[i], deskCenterY, deskFaceZ + (i === 2 ? 0.002 * S : 0));
    lidOffset.add(rib);
  }
  vRibGeo.dispose();

  // Bottom Book-Ledge Tray + Front Stop Lip
  const ledgeShelf = markNamedPart(makeMesh(
    'desk_book_ledge',
    bakeConvexEdgeHighlight(makeRoundedBox(L.coreDeskW + (wingsOpen ? L.wingW * 1.15 : 0.02 * S), 0.014 * S, L.ledgeD, 0.005 * S, 2, L.smooth)),
    matFrame
  ));
  ledgeShelf.position.set(0, deskY0 - 0.005 * S, deskFaceZ + L.ledgeD * 0.46);
  const ledgeLip = makeMesh(
    'desk_ledge_lip',
    bakeConvexEdgeHighlight(makeRoundedBox(L.coreDeskW + (wingsOpen ? L.wingW * 1.15 : 0.02 * S), 0.020 * S, 0.010 * S, 0.004 * S, 1, L.smooth)),
    matHardware
  );
  ledgeLip.position.set(0, deskY0 + 0.004 * S, deskFaceZ + L.ledgeD * 0.90);
  lidOffset.add(ledgeShelf, ledgeLip);

  // Twin Spring-Loaded Page-Holder Arms
  const springGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.011 * S, 0.005 * S], [0.011 * S, 0.019 * S], [0.009 * S, 0.024 * S], [0, 0.024 * S]
  ], 10);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * (L.coreDeskW * 0.34);
    const barrel = makeMesh(`desk_page_spring_${tag}`, springGeo, matHardware);
    barrel.rotation.z = Math.PI / 2;
    barrel.position.set(px + 0.012 * S, deskY0 + 0.006 * S, deskFaceZ + L.ledgeD * 0.72);
    lidOffset.add(barrel);

    const clipWireGeo = makeTaperedTube([
      [px, deskY0 + 0.006 * S, deskFaceZ + L.ledgeD * 0.72],
      [px + sgn * 0.004 * S, deskY0 + 0.070 * S, deskFaceZ + L.ledgeD * 0.56],
      [px + sgn * 0.008 * S, deskY0 + 0.115 * S, deskFaceZ + L.ledgeD * 0.62]
    ], [0.0038 * S, 0.0034 * S, 0.0045 * S], 8, 8);
    const clipWire = makeMesh(`desk_page_clip_${tag}`, clipWireGeo, matHardware);
    lidOffset.add(clipWire);
    clipWireGeo.dispose();
  }
  springGeo.dispose();

  // 4. Articulated Folding Side Wings (`door_l_pivot` & `door_r_pivot` zeroed)
  const wingFoldRad = wingsOpen ? 0.06 : 2.35;
  const wingRailHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wingW, 0.016 * S, L.deskThick * 0.85, 0.005 * S, 1, L.smooth));
  const wingRailVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.deskH * 0.92, L.deskThick * 0.85, 0.005 * S, 1, L.smooth));
  const hingeKnuckleGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.009 * S, 0.028 * S], [0, 0.028 * S]
  ], 10);

  for (const sgn of [1, -1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const hingeX = sgn * (L.coreDeskW * 0.5);
    const wingPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, lidOffset, [hingeX, deskCenterY, deskFaceZ], {
      role: 'wing_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: sgn > 0 ? { y: [0, 145] } : { y: [-145, 0] },
      defaultOpenRatio: wingsOpen ? 0 : 1
    }));
    const wingOff = makeOffsetGroup(wingPivot, `wing_${tag}_offset`, { rot: [0, sgn * wingFoldRad, 0] });

    const wTop = makeMesh(`desk_wing_${tag}_top`, wingRailHGeo, matFrame);
    wTop.position.set(sgn * L.wingW * 0.5, L.deskH * 0.44, 0);
    const wBot = makeMesh(`desk_wing_${tag}_bot`, wingRailHGeo, matFrame);
    wBot.position.set(sgn * L.wingW * 0.5, -L.deskH * 0.44, 0);
    const wOut = makeMesh(`desk_wing_${tag}_outer`, wingRailVGeo, matFrame);
    wOut.position.set(sgn * (L.wingW - 0.008 * S), 0, 0);
    const wDiag = makeStrutBetween(`desk_wing_${tag}_brace`,
      [sgn * 0.008 * S, -L.deskH * 0.40, 0],
      [sgn * (L.wingW - 0.010 * S), L.deskH * 0.40, 0],
      0.0055 * S, matHardware, { parent: wingOff, embed: 0.006 * S, radialSeg: 8 }
    );
    const knUp = makeMesh(`desk_wing_${tag}_knuckle_up`, hingeKnuckleGeo, matHardware);
    knUp.position.set(0, L.deskH * 0.30, 0);
    const knLo = makeMesh(`desk_wing_${tag}_knuckle_lo`, hingeKnuckleGeo, matHardware);
    knLo.position.set(0, -L.deskH * 0.30, 0);
    wingOff.add(wTop, wBot, wOut, wDiag, knUp, knLo);
  }
  wingRailHGeo.dispose();
  wingRailVGeo.dispose();
  hingeKnuckleGeo.dispose();
  rivetGeo.dispose();

  // 5. Open 2-Page Sheet Music Score + 512px Musical Staves Decal + Pencil
  if (hasScore) {
    const pageW = 0.205 * S;
    const pageH = 0.285 * S;
    const pageT = 0.008 * S;
    const pageY = deskY0 + 0.006 * S + pageH * 0.5;
    const pageZ = deskFaceZ + L.deskThick * 0.5 + 0.011 * S;

    const spineMesh = makeMesh(
      'score_spine_fold',
      makeRoundedBox(0.016 * S, pageH * 0.98, pageT * 1.3, 0.004 * S, 1, 2.4),
      matPaper
    );
    spineMesh.position.set(0, pageY, pageZ - 0.002 * S);
    lidOffset.add(spineMesh);

    const drawScorePage = (titleText, pageNum) => (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.paper;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D6C7AE';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);

      ctx2d.fillStyle = '#26231F';
      ctx2d.font = 'bold 26px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(titleText, w * 0.5, 52, w - 56);

      ctx2d.font = 'italic 16px Georgia, serif';
      ctx2d.fillStyle = '#5B5247';
      ctx2d.fillText(pageNum === 1 ? 'Allegro con brio' : 'Op. 125 — Finale', w * 0.5, 76, w - 64);

      const staffCount = 5;
      const startY = 112;
      const staffGap = 76;
      for (let s = 0; s < staffCount; s++) {
        const sy = startY + s * staffGap;
        ctx2d.strokeStyle = '#3A3530';
        ctx2d.lineWidth = 2;
        for (let l = 0; l < 5; l++) {
          ctx2d.beginPath();
          ctx2d.moveTo(34, sy + l * 8);
          ctx2d.lineTo(w - 34, sy + l * 8);
          ctx2d.stroke();
        }
        // Bar lines
        for (const bx of [34, w * 0.5, w - 34]) {
          ctx2d.beginPath();
          ctx2d.moveTo(bx, sy);
          ctx2d.lineTo(bx, sy + 32);
          ctx2d.stroke();
        }
        // Stylized treble clef curl + note heads + stems
        ctx2d.fillStyle = '#1E1B18';
        ctx2d.beginPath();
        ctx2d.arc(52, sy + 20, 7, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillRect(50, sy - 6, 3, 44);

        const noteSlots = 7;
        for (let n = 0; n < noteSlots; n++) {
          const nx = 82 + n * ((w - 134) / (noteSlots - 1));
          const pitchStep = ((s * 3 + n * 2 + pageNum) % 5);
          const ny = sy + pitchStep * 8;
          ctx2d.beginPath();
          ctx2d.ellipse(nx, ny, 6.5, 4.5, -0.3, 0, Math.PI * 2);
          ctx2d.fill();
          ctx2d.fillRect(nx + 4.5, ny - 24, 2.5, 24);
          if (n % 2 === 0 && n < noteSlots - 1) {
            const nextNx = 82 + (n + 1) * ((w - 134) / (noteSlots - 1));
            ctx2d.fillRect(nx + 4.5, ny - 24, nextNx - nx + 2, 4);
          }
        }
      }
      ctx2d.fillStyle = '#5B5247';
      ctx2d.font = 'bold 16px Georgia, serif';
      ctx2d.fillText(`${pageNum}`, w * 0.5, h - 20, w - 40);
    };

    const pageGeo = makeRoundedBox(pageW, pageH, pageT, 0.003 * S, 1, 2.4);
    const matScoreL = makeCanvasDecal('mat_score_page_l', drawScorePage('SYMPHONY NO. 9', 1), {
      width: 384, height: 512, roughness: 0.82, metalness: 0.0
    });
    const matScoreR = makeCanvasDecal('mat_score_page_r', drawScorePage('MOVEMENT IV', 2), {
      width: 384, height: 512, roughness: 0.82, metalness: 0.0
    });

    const pageL = markNamedPart(makeMesh('score_page_l', pageGeo, matPaper));
    pageL.position.set(-pageW * 0.5 - 0.004 * S, pageY, pageZ + 0.004 * S);
    pageL.rotation.y = 0.07;
    lidOffset.add(pageL);
    mountSurfaceDecal('score_decal_l', pageL, matScoreL, [pageW * 0.94, pageH * 0.94], {
      face: '+z', surfaceOffset: 0.0035 * S, parent: pageL
    });

    const pageR = markNamedPart(makeMesh('score_page_r', pageGeo, matPaper));
    pageR.position.set(pageW * 0.5 + 0.004 * S, pageY, pageZ + 0.004 * S);
    pageR.rotation.y = -0.07;
    lidOffset.add(pageR);
    mountSurfaceDecal('score_decal_r', pageR, matScoreR, [pageW * 0.94, pageH * 0.94], {
      face: '+z', surfaceOffset: 0.0035 * S, parent: pageR
    });
    pageGeo.dispose();

    // Conductor's cedar pencil resting on book ledge
    const pencilLen = 0.155 * S;
    const pencilGeo = makeLatheProfile([
      [0, 0], [0.0048 * S, 0.002 * S], [0.0048 * S, pencilLen * 0.84],
      [0.0012 * S, pencilLen], [0, pencilLen]
    ], 8);
    const pencil = markNamedPart(makeMesh('desk_pencil', pencilGeo, matWood));
    pencil.rotation.z = -Math.PI / 2;
    pencil.rotation.y = (rand() - 0.5) * 0.08;
    pencil.position.set(-0.11 * S, deskY0 + 0.007 * S, deskFaceZ + L.ledgeD * 0.56);
    lidOffset.add(pencil);
    pencilGeo.dispose();
  }

  // 6. Clip-On Gooseneck Orchestra Stand Lamp (`accessories === 'full_concert'`)
  if (hasLamp) {
    const clipX = 0.035 * S;
    const clipY = deskY0 + L.deskH + 0.004 * S;
    const clipZ = deskFaceZ;

    const clipBody = markNamedPart(makeMesh(
      'stand_lamp_clip',
      bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.034 * S, 0.008 * S, 2, L.smooth)),
      matRubber
    ));
    clipBody.position.set(clipX, clipY, clipZ);
    lidOffset.add(clipBody);

    const neckGeo = makeTaperedTube([
      [clipX, clipY + 0.014 * S, clipZ],
      [clipX + 0.008 * S, clipY + 0.095 * S, clipZ + 0.010 * S],
      [clipX + 0.004 * S, clipY + 0.145 * S, clipZ + 0.068 * S],
      [clipX, clipY + 0.128 * S, clipZ + 0.115 * S]
    ], [0.0075 * S, 0.0068 * S, 0.0065 * S, 0.0070 * S], 14, 10);
    const neckMesh = markNamedPart(makeMesh('stand_lamp_gooseneck', neckGeo, matHardware));
    lidOffset.add(neckMesh);
    neckGeo.dispose();

    const lampHeadY = clipY + 0.126 * S;
    const lampHeadZ = clipZ + 0.122 * S;
    const hood = markNamedPart(makeMesh(
      'stand_lamp_hood',
      bakeConvexEdgeHighlight(makeRoundedBox(0.185 * S, 0.026 * S, 0.036 * S, 0.009 * S, 2, L.smooth)),
      matFrame
    ));
    hood.position.set(clipX, lampHeadY, lampHeadZ);
    hood.rotation.x = 0.36;
    lidOffset.add(hood);

    const ledBar = markNamedPart(makeMesh(
      'stand_lamp_led',
      makeRoundedBox(0.156 * S, 0.010 * S, 0.022 * S, 0.004 * S, 1, 2.2),
      matGlow,
      false
    ));
    ledBar.position.set(clipX, lampHeadY - 0.011 * S, lampHeadZ - 0.004 * S);
    ledBar.rotation.x = 0.36;
    lidOffset.add(ledBar);

    const switchNub = makeMesh(
      'stand_lamp_switch',
      makeRoundedBox(0.022 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.4),
      matHardware
    );
    switchNub.position.set(clipX + 0.055 * S, lampHeadY + 0.014 * S, lampHeadZ + 0.005 * S);
    switchNub.rotation.x = 0.36;
    lidOffset.add(switchNub);
  }

  // 7. Sockets & Analytical Colliders
  addSocket('tabletop_center', lidOffset, [0, deskCenterY, deskFaceZ + 0.022 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tome']
  });
  addSocket('clip_lamp_slot', lidOffset, [0, deskY0 + L.deskH + 0.010 * S, deskFaceZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('tray_slot', lidOffset, [0, deskY0 + 0.006 * S, deskFaceZ + L.ledgeD * 0.55], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([outerMast, innerMast, slideCollar, upperHub], {
    name: 'col_stand_mast_base',
    type: 'capsule',
    parentNode: baseGroup,
    layer: 'prop'
  });
  addAutoCollider([topRail, botRail, ledgeShelf, rearSpine], {
    name: 'col_stand_desk',
    type: 'box',
    parentNode: lidOffset,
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