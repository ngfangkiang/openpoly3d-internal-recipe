// Asset: wooden_wing_chun_dummy | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Traditional freestanding Wing Chun Muk Yan Jong with mortised arms, bent leg,
// recoil trunk pivot, recessed base gear drawer, leather strike pads, and dojo lantern.

export const meta = {
  id: 'wooden_wing_chun_dummy',
  name: 'Wooden Wing Chun Dummy',
  pack: 'gym_fitness',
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
  affordances: [
    'placeable_floor',
    'martial_arts_training',
    'strike_target',
    'openable_drawer',
    'customizable_colorway'
  ],
  sceneTags: ['wing_chun', 'muk_yan_jong', 'martial_arts', 'kung_fu', 'dojo', 'gym', 'fitness', 'wood', 'vinyl_chibi'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the wooden dummy trunk for rattan rings, headbands, or status VFX',
    interior_socket: 'Inside the recessed base gear drawer for hand wraps, wood oil, or small dojo pickups',
    slot_1: 'Right vertical frame post hook anchor for hanging dojo towels or accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rosewood_brass',
      options: ['rosewood_brass', 'teak_dojo', 'ebony_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trunkHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.68,
      min: 1.50,
      max: 1.82,
      step: 0.04
    },
    hasStrikePads: {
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
      label: 'Rosewood Master Dummy',
      values: { colorway: 'rosewood_brass', accentColor: '', trunkHeight: 1.68, hasStrikePads: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Teak Dummy',
      values: { colorway: 'teak_dojo', accentColor: '', trunkHeight: 1.50, hasStrikePads: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Ebony Dojo Dummy',
      values: { colorway: 'ebony_iron', accentColor: '', trunkHeight: 1.82, hasStrikePads: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Lantern Dojo Dummy',
      values: { colorway: 'rosewood_brass', accentColor: '#FF9E2C', trunkHeight: 1.64, hasStrikePads: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Traditional Unpadded Teak',
      values: { colorway: 'teak_dojo', accentColor: '#D4A24C', trunkHeight: 1.72, hasStrikePads: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wall_mounted_sandbag_rack',
    'dojo_weapon_stand',
    'heavy_leather_punching_bag',
    'rattan_training_ring_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeCurvedPatch, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rosewood_brass', 'teak_dojo', 'ebony_iron'], 'rosewood_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trunkHeight = clamp(options.trunkHeight, 1.50, 1.82, 1.68);
  const hasStrikePads = options.hasStrikePads !== undefined ? Boolean(options.hasStrikePads) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, trunkHeight, hasStrikePads, openAmount, nightMode, scale: scaleVal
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
    rosewood_brass: {
      trunk: '#8B4A2B',
      frame: '#5E341F',
      wedge: '#C4925A',
      leather: '#6E2626',
      rubber: '#282C32',
      hw: '#D4A24C',
      rattan: '#D8B274',
      glow: '#FF9E2C'
    },
    teak_dojo: {
      trunk: '#A87342',
      frame: '#764E29',
      wedge: '#D8B480',
      leather: '#4E3424',
      rubber: '#2B3038',
      hw: '#C89B48',
      rattan: '#E0BE86',
      glow: '#FFB347'
    },
    ebony_iron: {
      trunk: '#463832',
      frame: '#2D2726',
      wedge: '#9A7856',
      leather: '#8E2832',
      rubber: '#1F2328',
      hw: '#9AA4B2',
      rattan: '#C9A46B',
      glow: '#FF7B29'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.rosewood_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);
  const padH = 0.024 * S;
  const sledLen = 0.96 * S;
  const sledW = 0.095 * S;
  const sledH = 0.068 * S;
  const sledY = padH + sledH * 0.5 - 0.004 * S;
  const postHalfSpan = 0.34 * S;
  const postW = 0.078 * S;
  const postD = 0.092 * S;
  const plinthW = postHalfSpan * 2 - sledW + 0.03 * S;
  const plinthH = 0.132 * S;
  const plinthD = 0.40 * S;
  const plinthZ = -0.05 * S;
  const plinthY = padH + 0.012 * S + plinthH * 0.5;
  const drawerW = plinthW - 0.088 * S;
  const drawerH = plinthH - 0.056 * S;
  const drawerD = plinthD - 0.065 * S;
  const drawerStroke = 0.21 * S;

  const trunkTopY = trunkHeight * S;
  const trunkBotY = 0.25 * S;
  const trunkLen = trunkTopY - trunkBotY;
  const rTrunk = 0.112 * S;
  const slatLowY = trunkBotY + trunkLen * 0.17;
  const slatHighY = trunkBotY + trunkLen * 0.71;
  const trunkMidY = (slatLowY + slatHighY) * 0.5;
  const postBaseY = sledY + sledH * 0.5 - 0.016 * S;
  const postTopY = slatHighY + 0.22 * S;
  const postH = postTopY - postBaseY;
  const slatLen = (postHalfSpan + 0.115 * S) * 2;
  const slatH = 0.062 * S;
  const slatD = 0.032 * S;

  const armUpperLen = 0.33 * S;
  const armMidLen = 0.34 * S;
  const rArmBase = 0.030 * S;
  const rArmTip = 0.020 * S;
  const armUpperLeftY = trunkTopY - 0.34 * S;
  const armUpperRightY = trunkTopY - 0.38 * S;
  const armMidY = trunkTopY - 0.62 * S;
  const legRootY = trunkBotY + 0.33 * S;
  const rLegBase = 0.043 * S;
  const rLegTip = 0.032 * S;
  const rRattan = 0.102 * S;

  const L = strictLayout({
    S, smooth, padH, sledLen, sledW, sledH, sledY,
    postHalfSpan, postW, postD, plinthW, plinthH, plinthD, plinthZ, plinthY,
    drawerW, drawerH, drawerD, drawerStroke,
    trunkTopY, trunkBotY, trunkLen, rTrunk, slatLowY, slatHighY, trunkMidY,
    postBaseY, postTopY, postH, slatLen, slatH, slatD,
    armUpperLen, armMidLen, rArmBase, rArmTip,
    armUpperLeftY, armUpperRightY, armMidY, legRootY, rLegBase, rLegTip, rRattan
  });

  const matTrunk = makeMat('mat_dummy_wood', 'wood_natural', {
    color: pal.trunk, roughness: 0.64, metalness: 0.03, aoMode: 'warm'
  });
  const matFrame = makeMat('mat_frame_wood', 'wood_natural', {
    color: pal.frame, roughness: 0.74, metalness: 0.02, aoMode: 'warm'
  });
  const matWedge = makeMat('mat_wedge_wood', 'secondary_trim', {
    color: pal.wedge, roughness: 0.70, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
  });
  const matLeather = makeMat('mat_leather_pad', 'cloth_accent', {
    color: pal.leather, roughness: 0.76, metalness: 0.02, microKind: 'leather'
  });
  const matRubber = makeMat('mat_rubber_foot', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matHw = makeMat('mat_brass_hw', 'metal_hardware', {
    color: pal.hw, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRattan = makeMat('mat_rattan_ring', 'secondary_trim', {
    color: pal.rattan, roughness: 0.78, metalness: 0.01, microKind: 'woven_basket'
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rosewood_brass;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_dummy_wood) matByName.mat_dummy_wood.color.set(p.trunk);
    if (matByName.mat_frame_wood) matByName.mat_frame_wood.color.set(p.frame);
    if (matByName.mat_wedge_wood) matByName.mat_wedge_wood.color.set(p.wedge);
    if (matByName.mat_leather_pad) matByName.mat_leather_pad.color.set(p.leather);
    if (matByName.mat_rubber_foot) matByName.mat_rubber_foot.color.set(p.rubber);
    if (matByName.mat_brass_hw) matByName.mat_brass_hw.color.set(p.hw);
    if (matByName.mat_rattan_ring) matByName.mat_rattan_ring.color.set(p.rattan);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(g);
      setDayEmissive(matByName.mat_lantern_glow, g, 0.16);
      setNightEmissive(matByName.mat_lantern_glow, g, 1.45);
    }
  });

  // ---- 1. Freestanding Weighted H-Frame Base & Posts ----
  const rubberFootGeo = makeRoundedBox(L.sledW + 0.016 * S, L.padH, 0.14 * S, 0.008 * S, 2, L.smooth);
  const sledGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sledW, L.sledH, L.sledLen, 0.014 * S, 2, L.smooth));
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postD, 0.014 * S, 2, L.smooth));
  const capGeo = makeLatheProfile([
    [0, 0],
    [0.046 * S, 0],
    [0.048 * S, 0.016 * S],
    [0.036 * S, 0.028 * S],
    [0.028 * S, 0.044 * S],
    [0.016 * S, 0.056 * S],
    [0, 0.060 * S]
  ], 12);
  const collarRingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.016 * S, 0.024 * S, L.postD + 0.016 * S, 0.006 * S, 1, 2.6));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.014 * S, 0.055 * S, 0.055 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postHalfSpan;

    for (const sz of [-1, 1]) {
      const ft = makeMesh(`base_rubber_foot_${tag}_${sz > 0 ? 'f' : 'b'}`, rubberFootGeo, matRubber);
      ft.position.set(px, L.padH * 0.5, sz * (L.sledLen * 0.5 - 0.10 * S));
      animGroup.add(ft);

      const braceTargetZ = sz * (L.sledLen * 0.5 - 0.12 * S);
      makeStrutBetween(
        `frame_gusset_${tag}_${sz > 0 ? 'f' : 'b'}`,
        [px, L.sledY + L.sledH * 0.25, braceTargetZ],
        [px, L.sledY + 0.30 * S, sz * (L.postD * 0.35)],
        0.022 * S,
        matFrame,
        { parent: animGroup, embed: 0.018 * S, radialSeg: 8 }
      );
    }

    const sled = markNamedPart(makeMesh(`base_sled_${tag}`, sledGeo, matFrame));
    sled.position.set(px, L.sledY, 0);
    animGroup.add(sled);

    const post = markNamedPart(makeMesh(`frame_post_${tag}`, postGeo, matFrame));
    post.position.set(px, L.postBaseY + L.postH * 0.5, 0);
    animGroup.add(post);

    const baseBracket = makeMesh(`post_base_bracket_${tag}`, bracketGeo, matHw);
    baseBracket.position.set(px, L.sledY + L.sledH * 0.5 + 0.014 * S, 0);
    animGroup.add(baseBracket);

    const capCollar = makeMesh(`post_cap_collar_${tag}`, collarRingGeo, matHw);
    capCollar.position.set(px, L.postTopY - 0.008 * S, 0);
    const cap = makeMesh(`post_finial_${tag}`, capGeo, matTrunk);
    cap.position.set(px, L.postTopY + 0.002 * S, 0);
    animGroup.add(capCollar, cap);
  }
  rubberFootGeo.dispose(); sledGeo.dispose(); postGeo.dispose();
  capGeo.dispose(); collarRingGeo.dispose(); bracketGeo.dispose();

  const rearBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, 0.056 * S, 0.068 * S, 0.010 * S, 2, L.smooth));
  const rearBeam = makeMesh('base_rear_stretcher', rearBeamGeo, matFrame);
  rearBeam.position.set(0, L.sledY + 0.004 * S, -(L.sledLen * 0.5 - 0.11 * S));
  animGroup.add(rearBeam);
  rearBeamGeo.dispose();

  // ---- 2. Center Plinth Housing & Recessed Prismatic Gear Drawer ----
  const plinthGeo = makeRecessedPanel(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, L.plinthD * 0.78, 0.008 * S, { upAxis: '+z' });
  const plinthMesh = markNamedPart(makeMesh('base_plinth_housing', plinthGeo, matFrame));
  plinthMesh.position.set(0, L.plinthY, L.plinthZ);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.62, L.plinthH * 0.54, 0.014 * S, 0.004 * S, 1, 2.6));
  const rearPlate = makeMesh('plinth_rear_badge_plate', rearPlateGeo, matHw);
  rearPlate.position.set(0, L.plinthY, L.plinthZ - L.plinthD * 0.5 - 0.006 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const drawerFrontZ = L.plinthZ + L.plinthD * 0.5;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_gear_pivot', animGroup, [0, L.plinthY, drawerFrontZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('base_drawer_box', drawerBoxGeo, matWedge));
  drawerBox.position.set(0, -0.004 * S, -L.drawerD * 0.5 - 0.004 * S);
  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.016 * S, 0.022 * S, 0.007 * S, 2, L.smooth));
  const drawerFront = markNamedPart(makeMesh('base_drawer_front', drawerFrontGeo, matTrunk));
  drawerFront.position.set(0, 0, 0.008 * S);
  const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const drawerPull = makeMesh('base_drawer_pull', drawerPullGeo, matHw);
  drawerPull.position.set(0, -0.016 * S, 0.024 * S);
  drawerOff.add(drawerBox, drawerFront, drawerPull);
  drawerBoxGeo.dispose(); drawerFrontGeo.dispose(); drawerPullGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_dojo_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B1F12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#9E7432';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = '#F2C97D';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WING CHUN DOJO', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('drawer_dojo_plaque', drawerFront, matPlaqueDecal, [0.22 * S, 0.044 * S], {
    face: '+z',
    offsetUV: [0, 0.016 * S],
    surfaceOffset: 0.0045 * S,
    parent: drawerOff
  });

  // ---- 3. Horizontal Suspension Crossbars & Locking Wedges ----
  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slatLen, L.slatH, L.slatD, 0.008 * S, 2, L.smooth));
  const wedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.105 * S, 0.022 * S, 0.005 * S, 1, 2.6, 0.65));
  const slotCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.014 * S, L.slatH + 0.022 * S, L.slatD + 0.024 * S, 0.006 * S, 1, 2.6));

  for (const [sIdx, sy] of [[1, L.slatLowY], [2, L.slatHighY]]) {
    const slat = markNamedPart(makeMesh(`frame_crossbar_${sIdx}`, slatGeo, matFrame));
    slat.position.set(0, sy, 0);
    animGroup.add(slat);

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const slotCollar = makeMesh(`crossbar_collar_${sIdx}_${side}`, slotCollarGeo, matHw);
      slotCollar.position.set(sx * L.postHalfSpan, sy, 0);
      const wedge = makeMesh(`crossbar_wedge_${sIdx}_${side}`, wedgeGeo, matWedge);
      wedge.position.set(sx * (L.postHalfSpan + L.postW * 0.5 + 0.036 * S), sy + 0.006 * S, 0);
      wedge.rotation.z = -sx * 0.08;
      animGroup.add(slotCollar, wedge);
    }
  }
  slatGeo.dispose(); wedgeGeo.dispose(); slotCollarGeo.dispose();

  // ---- 4. Articulated Recoil Trunk, 3 Wing Chun Arms & Bent Leg ----
  const trunkPivot = markNamedPart(mountPivotAtLocal('trunk_recoil_pivot', animGroup, [0, L.trunkMidY, 0], {
    role: 'strike_recoil',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-9, 9], z: [-6, 6] }
  }));

  const localBotY = L.trunkBotY - L.trunkMidY;
  const localTopY = L.trunkTopY - L.trunkMidY;
  const trunkGeo = makeLatheProfile([
    [0, localBotY],
    [L.rTrunk * 0.78, localBotY],
    [L.rTrunk * 0.96, localBotY + 0.03 * S],
    [L.rTrunk * 1.00, localBotY + 0.14 * S],
    [L.rTrunk * 1.03, 0],
    [L.rTrunk * 1.01, localTopY - 0.17 * S],
    [L.rTrunk * 0.94, localTopY - 0.13 * S],
    [L.rTrunk * 1.00, localTopY - 0.09 * S],
    [L.rTrunk * 0.96, localTopY - 0.035 * S],
    [L.rTrunk * 0.76, localTopY - 0.008 * S],
    [0, localTopY]
  ], 20);
  const trunkMesh = markNamedPart(makeMesh('dummy_trunk', trunkGeo, matTrunk));
  trunkPivot.add(trunkMesh);
  trunkGeo.dispose();

  const matTopSeal = makeCanvasDecal('mat_crown_seal_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#4A2816';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F2C97D';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.68, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C97D';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.22, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.34, metalness: 0.28 });
  mountSurfaceDecal('dummy_crown_seal', trunkMesh, matTopSeal, [L.rTrunk * 1.32, L.rTrunk * 1.32], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: trunkPivot
  });

  const bandGeo = new THREE.TorusGeometry(L.rTrunk * 1.015, 0.010 * S, 8, 22);
  for (const [bIdx, by] of [[1, localBotY + 0.08 * S], [2, localTopY - 0.13 * S]]) {
    const band = makeMesh(`trunk_brass_band_${bIdx}`, bandGeo, matHw);
    band.rotation.x = Math.PI * 0.5;
    band.position.set(0, by, 0);
    trunkPivot.add(band);
    for (const ang of [0, Math.PI * 0.5, Math.PI, -Math.PI * 0.5]) {
      const rv = makeMesh(`trunk_rivet_${bIdx}_${Math.round((ang + Math.PI) * 10)}`, rivetGeo, matHw);
      rv.position.set(Math.sin(ang) * (L.rTrunk * 1.045), by, Math.cos(ang) * (L.rTrunk * 1.045));
      trunkPivot.add(rv);
    }
  }
  bandGeo.dispose();

  // Three Mortised Wooden Arms (Upper-Left, Upper-Right staggered, Middle-Center)
  const makeArmGeo = (len) => makeLatheProfile([
    [0, -0.05 * S],
    [L.rArmBase * 1.06, -0.05 * S],
    [L.rArmBase, 0.04 * S],
    [L.rArmBase * 0.86, len * 0.55],
    [L.rArmTip * 1.04, len - 0.025 * S],
    [L.rArmTip * 0.72, len - 0.006 * S],
    [0, len]
  ], 14);
  const upperArmGeo = makeArmGeo(L.armUpperLen);
  const midArmGeo = makeArmGeo(L.armMidLen);
  const armCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.036 * S, 0.008 * S, 1, 2.6));
  const rearTenonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.042 * S, 0.055 * S, 0.006 * S, 1, 2.6));

  const armSpecs = [
    { name: 'arm_upper_l', geo: upperArmGeo, x: 0.064 * S, y: L.armUpperLeftY - L.trunkMidY, yaw: -0.17, pitch: -0.12 },
    { name: 'arm_upper_r', geo: upperArmGeo, x: -0.064 * S, y: L.armUpperRightY - L.trunkMidY, yaw: 0.17, pitch: -0.12 },
    { name: 'arm_middle_c', geo: midArmGeo, x: 0, y: L.armMidY - L.trunkMidY, yaw: 0, pitch: -0.10 }
  ];
  for (const spec of armSpecs) {
    const zSurf = Math.sqrt(Math.max(0.0001, L.rTrunk * L.rTrunk - spec.x * spec.x));
    const armMesh = markNamedPart(makeMesh(`dummy_${spec.name}`, spec.geo, matTrunk));
    armMesh.rotation.order = 'YXZ';
    armMesh.rotation.set(Math.PI * 0.5 + spec.pitch, spec.yaw, 0);
    armMesh.position.set(spec.x, spec.y, zSurf - 0.015 * S);
    trunkPivot.add(armMesh);

    const collar = makeMesh(`dummy_${spec.name}_collar`, armCollarGeo, matFrame);
    collar.position.set(spec.x, spec.y, zSurf - 0.008 * S);
    collar.rotation.y = spec.yaw * 0.5;
    trunkPivot.add(collar);

    const rearTenon = makeMesh(`dummy_${spec.name}_tenon`, rearTenonGeo, matWedge);
    rearTenon.position.set(spec.x, spec.y, -zSurf - 0.012 * S);
    trunkPivot.add(rearTenon);
  }
  upperArmGeo.dispose(); midArmGeo.dispose(); armCollarGeo.dispose();

  // Bent Wing Chun Wooden Leg (+Z lower front)
  const localLegY = L.legRootY - L.trunkMidY;
  const legGeo = makeTaperedTube(
    [
      [0, localLegY, -0.02 * S],
      [0, localLegY - 0.03 * S, L.rTrunk + 0.03 * S],
      [0, localLegY - 0.17 * S, L.rTrunk + 0.24 * S],
      [0, localLegY - 0.33 * S, L.rTrunk + 0.28 * S]
    ],
    [L.rLegBase, L.rLegBase * 0.98, L.rLegBase * 0.88, L.rLegTip],
    18,
    12,
    { profile: 'round', capEnds: true }
  );
  const legMesh = markNamedPart(makeMesh('dummy_bent_leg', legGeo, matTrunk));
  trunkPivot.add(legMesh);
  legGeo.dispose();

  const legCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.110 * S, 0.044 * S, 0.010 * S, 1, 2.6));
  const legCollar = makeMesh('dummy_leg_collar', legCollarGeo, matFrame);
  legCollar.position.set(0, localLegY - 0.015 * S, L.rTrunk - 0.008 * S);
  const legRearWedge = makeMesh('dummy_leg_rear_tenon', rearTenonGeo, matWedge);
  legRearWedge.position.set(0, localLegY, -L.rTrunk - 0.014 * S);
  trunkPivot.add(legCollar, legRearWedge);
  legCollarGeo.dispose(); rearTenonGeo.dispose();

  // ---- 5. Optional Strike Pads, Rattan Ring & Dojo Lantern (Structure Toggle) ----
  if (hasStrikePads) {
    const padCurv = 1.0 / (L.rTrunk + 0.014 * S);
    const chestPadGeo = makeCurvedPatch(0.18 * S, 0.16 * S, 0.020 * S, padCurv, 0, { segX: 10, segY: 6, oval: 0.22 });
    const bellyPadGeo = makeCurvedPatch(0.18 * S, 0.14 * S, 0.020 * S, padCurv, 0, { segX: 10, segY: 6, oval: 0.22 });
    const strapGeo = new THREE.TorusGeometry(L.rTrunk + 0.012 * S, 0.009 * S, 8, 22);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.014 * S, 0.004 * S, 1, 2.6));

    const chestPadY = L.armUpperRightY - 0.12 * S - L.trunkMidY;
    const chestPad = markNamedPart(makeMesh('dummy_chest_strike_pad', chestPadGeo, matLeather));
    chestPad.position.set(0, chestPadY, L.rTrunk + 0.010 * S);
    trunkPivot.add(chestPad);

    const bellyPadY = L.armMidY - 0.16 * S - L.trunkMidY;
    const bellyPad = markNamedPart(makeMesh('dummy_belly_strike_pad', bellyPadGeo, matLeather));
    bellyPad.position.set(0, bellyPadY, L.rTrunk + 0.010 * S);
    trunkPivot.add(bellyPad);

    for (const [stIdx, sty] of [[1, chestPadY + 0.04 * S], [2, chestPadY - 0.04 * S], [3, bellyPadY]]) {
      const strap = makeMesh(`pad_leather_strap_${stIdx}`, strapGeo, matLeather);
      strap.rotation.x = Math.PI * 0.5;
      strap.position.set(0, sty, 0);
      const buckle = makeMesh(`pad_strap_buckle_${stIdx}`, buckleGeo, matHw);
      buckle.position.set(0, sty, -(L.rTrunk + 0.018 * S));
      trunkPivot.add(strap, buckle);
    }
    chestPadGeo.dispose(); bellyPadGeo.dispose(); strapGeo.dispose(); buckleGeo.dispose();

    // Asymmetric Macro Focal Accent: Hanging Rattan Ring on Upper-Left Arm
    const rattanGeo = new THREE.TorusGeometry(L.rRattan, 0.013 * S, 10, 22);
    const rattanRing = markNamedPart(makeMesh('rattan_training_ring', rattanGeo, matRattan));
    rattanRing.position.set(0.042 * S, L.armUpperLeftY - L.trunkMidY - L.rRattan + 0.032 * S, L.rTrunk + 0.17 * S);
    rattanRing.rotation.set(0.14, 0.22, -0.06);
    trunkPivot.add(rattanRing);
    rattanGeo.dispose();

    // Localized Brass Dojo Lantern on Right Vertical Post (-X) for Night Atmosphere
    const lPostX = -L.postHalfSpan;
    const lMountY = L.postTopY - 0.12 * S;
    const lX = lPostX - 0.14 * S;
    makeStrutBetween('dojo_lantern_bracket', [lPostX, lMountY, 0], [lX, lMountY + 0.02 * S, 0], 0.010 * S, matHw, {
      parent: animGroup, embed: 0.016 * S, radialSeg: 8
    });
    const lanternCapGeo = makeLatheProfile([
      [0, 0], [0.056 * S, 0], [0.044 * S, 0.022 * S], [0.016 * S, 0.034 * S], [0, 0.038 * S]
    ], 6);
    const lanternTop = markNamedPart(makeMesh('dojo_lantern_cap', lanternCapGeo, matHw));
    lanternTop.position.set(lX, lMountY - 0.018 * S, 0);
    const lanternCoreGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.040 * S, 0.045 * S], [0.036 * S, 0.090 * S], [0, 0.090 * S]
    ], 6);
    const lanternCore = markNamedPart(makeMesh('dojo_lantern_core', lanternCoreGeo, matGlow, false));
    lanternCore.position.set(lX, lMountY - 0.106 * S, 0);
    const lanternBaseGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.044 * S, 0.018 * S], [0, 0.018 * S]
    ], 6);
    const lanternBase = makeMesh('dojo_lantern_base', lanternBaseGeo, matHw);
    lanternBase.position.set(lX, lMountY - 0.122 * S, 0);
    animGroup.add(lanternTop, lanternCore, lanternBase);
    lanternCapGeo.dispose(); lanternCoreGeo.dispose(); lanternBaseGeo.dispose();
  }

  rivetGeo.dispose();

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('top_stack', trunkPivot, [0, localTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.48], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [-L.postHalfSpan - L.postW * 0.5, L.postTopY - 0.34 * S, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_wing_chun_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(trunkPivot, {
    name: 'col_wing_chun_trunk',
    type: 'capsule',
    parentNode: trunkPivot,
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