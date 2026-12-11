// Asset: forklift_cab_cover | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial heavy-duty 600D Oxford & clear PVC forklift weather cab enclosure on tubular ROPS display frame
// Features optional roll-up zippered doors, hi-vis reflective safety strips, roof strobe core_pivot, and showcase plinth

export const meta = {
  id: 'forklift_cab_cover',
  name: 'Heavy-Duty Forklift Cab Cover',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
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
  affordances: ['web3d_showcase', 'commercial_product', 'weather_enclosure', 'customizable_colorway'],
  sceneTags: ['ecommerce', 'forklift', 'cover', 'warehouse', 'industrial', 'safety', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Top callout anchor above the forklift cab cover roof for UI product specs or status badges'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_charcoal',
      options: ['safety_charcoal', 'hi_vis_amber', 'arctic_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coverWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.78,
      max: 1.12,
      step: 0.04
    },
    hasRollUpDoors: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPedestal: {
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
      label: 'Charcoal Roll-Up Cab Cover',
      values: { colorway: 'safety_charcoal', accentColor: '', coverWidth: 0.94, hasRollUpDoors: true, hasPedestal: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sealed Navy Cover',
      values: { colorway: 'arctic_navy', accentColor: '', coverWidth: 0.78, hasRollUpDoors: false, hasPedestal: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Hi-Vis Amber Showcase',
      values: { colorway: 'hi_vis_amber', accentColor: '', coverWidth: 1.12, hasRollUpDoors: true, hasPedestal: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Shift Reflective Enclosure',
      values: { colorway: 'safety_charcoal', accentColor: '#FF9E2C', coverWidth: 0.98, hasRollUpDoors: false, hasPedestal: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Freestanding Open-Side Cover',
      values: { colorway: 'hi_vis_amber', accentColor: '#00E5FF', coverWidth: 1.02, hasRollUpDoors: true, hasPedestal: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'forklift_safety_beacon',
    'warehouse_pallet_wrap_stand',
    'industrial_forklift_seat',
    'heavy_duty_cargo_tarp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_charcoal', 'hi_vis_amber', 'arctic_navy'], 'safety_charcoal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coverWidth = clamp(options.coverWidth, 0.78, 1.12, 0.94);
  const hasRollUpDoors = options.hasRollUpDoors !== undefined ? Boolean(options.hasRollUpDoors) : true;
  const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, coverWidth, hasRollUpDoors, hasPedestal, nightMode, scale: S
  });

  const PALETTES = {
    safety_charcoal: { tarp: '#353C46', trim: '#1F242B', frame: '#4A5360', buckle: '#B8C4D0', plinth: '#232830', safety: '#FF9E2C', pvc: '#BCE8FA' },
    hi_vis_amber:    { tarp: '#D98A2B', trim: '#252930', frame: '#3C434E', buckle: '#C6CFD8', plinth: '#242930', safety: '#FFF066', pvc: '#CBEBFA' },
    arctic_navy:     { tarp: '#2B4C73', trim: '#1B2532', frame: '#525E6E', buckle: '#C0CAD4', plinth: '#202731', safety: '#00E5FF', pvc: '#C8ECFC' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_charcoal;
  const safetyHex = resolveHex(accentColor, pal.safety);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const plinthH = hasPedestal ? 0.14 * S : 0;
  const plinthW = (coverWidth + 0.24) * S;
  const plinthD = 1.24 * S;
  const baseY = hasPedestal ? plinthH - 0.006 * S : 0.022 * S;
  const cabW = coverWidth * S;
  const cabD = 0.96 * S;
  const cabH = 1.04 * S;
  const skirtH = 0.24 * S;
  const roofThick = 0.072 * S;
  const wallThick = 0.032 * S;
  const frontTopInsetZ = 0.14 * S;
  const rPost = 0.020 * S;
  const roofBotY = baseY + cabH;
  const roofTopY = roofBotY + roofThick;
  const halfW = cabW * 0.5;
  const halfD = cabD * 0.5;
  const frontBotZ = halfD;
  const frontTopZ = halfD - frontTopInsetZ;
  const rearZ = -halfD;

  const L = strictLayout({
    S, plinthH, plinthW, plinthD, baseY, cabW, cabD, cabH, skirtH,
    roofThick, wallThick, frontTopInsetZ, rPost, roofBotY, roofTopY,
    halfW, halfD, frontBotZ, frontTopZ, rearZ
  });

  const matTarp = makeMat('mat_cover_tarp', 'cloth_accent', {
    color: pal.tarp, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_cover_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.06, microKind: 'rubber'
  });
  const matFrame = makeMat('mat_cover_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBuckle = makeMat('mat_cover_buckle', 'metal_hardware', {
    color: pal.buckle, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matPlinth = makeMat('mat_cover_plinth', 'primary_surface', {
    color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
  });
  const matPvc = makeMat('mat_cover_pvc', 'glass_clear', {
    color: pal.pvc, roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matSafety = makeMat('mat_cover_safety', 'emissive_core', {
    color: safetyHex, roughness: 0.20, metalness: 0.12,
    emissive: safetyHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: safetyHex, dayEmissiveIntensity: 0.18,
    nightEmissive: safetyHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_charcoal;
    const sHex = rHex(applied.accentColor, p.safety);
    if (matByName.mat_cover_tarp) matByName.mat_cover_tarp.color.set(p.tarp);
    if (matByName.mat_cover_trim) matByName.mat_cover_trim.color.set(p.trim);
    if (matByName.mat_cover_frame) matByName.mat_cover_frame.color.set(p.frame);
    if (matByName.mat_cover_buckle) matByName.mat_cover_buckle.color.set(p.buckle);
    if (matByName.mat_cover_plinth) matByName.mat_cover_plinth.color.set(p.plinth);
    if (matByName.mat_cover_pvc) matByName.mat_cover_pvc.color.set(p.pvc);
    if (matByName.mat_cover_safety) {
      matByName.mat_cover_safety.color.set(sHex);
      setDayEmissive(matByName.mat_cover_safety, sHex, 0.18);
      setNightEmissive(matByName.mat_cover_safety, sHex, 1.35);
    }
  });

  // 1. Optional Showcase Plinth + Mounted Spec Plaque
  if (hasPedestal) {
    const plinth = markNamedPart(makeMesh(
      'cover_showcase_plinth',
      makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness),
      matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const padGeo = makeRoundedBox(0.12 * S, 0.022 * S, 0.12 * S, 0.008 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pad = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matFrame);
        pad.position.set(sx * (L.plinthW * 0.41), 0.011 * S, sz * (L.plinthD * 0.40));
        animGroup.add(pad);
      }
    }
    padGeo.dispose();

    const plaqueBezel = markNamedPart(makeMesh(
      'cover_plaque_bezel',
      bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.5)),
      matBuckle
    ));
    mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_cover_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#141921';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = safetyHex;
      ctx2d.lineWidth = 7;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = safetyHex;
      ctx2d.fillRect(24, 26, 12, h - 52);
      ctx2d.fillStyle = '#F2F6FA';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.fillText('FORKLIFT CAB COVER', 52, 66, w - 76);
      ctx2d.fillStyle = '#9FB0C4';
      ctx2d.font = '600 22px monospace';
      ctx2d.fillText('600D OXFORD  |  CLEAR PVC  |  IPX6', 52, 108, w - 76);
    }, {
      width: 512, height: 140, roughness: 0.24, metalness: 0.15,
      dayEmissive: safetyHex, dayEmissiveIntensity: 0.14,
      nightEmissive: safetyHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('cover_plaque_face', plaqueBezel, matPlaque, [0.31 * S, 0.066 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  } else {
    const skidGeo = makeRoundedBox(0.08 * S, 0.028 * S, L.cabD + 0.06 * S, 0.008 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
      const skid = makeMesh(`cover_floor_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matTrim);
      skid.position.set(sx * (L.halfW - 0.03 * S), 0.014 * S, 0);
      animGroup.add(skid);
    }
    skidGeo.dispose();
  }

  // 2. Internal Tubular ROPS Overhead-Guard Display Frame
  const postInsetX = L.halfW - 0.034 * S;
  const postBotFrontZ = L.frontBotZ - 0.036 * S;
  const postTopFrontZ = L.frontTopZ - 0.036 * S;
  const postRearZ = L.rearZ + 0.036 * S;

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(`rops_post_front_${tag}`, [sx * postInsetX, L.baseY, postBotFrontZ], [sx * postInsetX, L.roofBotY + 0.015 * S, postTopFrontZ], L.rPost, matFrame, { embed: 0.014 * S, radialSeg: 10, parent: animGroup });
    makeStrutBetween(`rops_post_rear_${tag}`, [sx * postInsetX, L.baseY, postRearZ], [sx * postInsetX, L.roofBotY + 0.015 * S, postRearZ], L.rPost, matFrame, { embed: 0.014 * S, radialSeg: 10, parent: animGroup });
    makeStrutBetween(`rops_rail_top_${tag}`, [sx * postInsetX, L.roofBotY - 0.005 * S, postRearZ], [sx * postInsetX, L.roofBotY - 0.005 * S, postTopFrontZ], L.rPost * 0.92, matFrame, { embed: 0.014 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween(`rops_rail_bot_${tag}`, [sx * postInsetX, L.baseY + 0.022 * S, postRearZ], [sx * postInsetX, L.baseY + 0.022 * S, postBotFrontZ], L.rPost * 0.95, matFrame, { embed: 0.014 * S, radialSeg: 8, parent: animGroup });
  }
  makeStrutBetween('rops_cross_front_bot', [-postInsetX, L.baseY + 0.022 * S, postBotFrontZ], [postInsetX, L.baseY + 0.022 * S, postBotFrontZ], L.rPost * 0.9, matFrame, { embed: 0.012 * S, radialSeg: 8, parent: animGroup });
  makeStrutBetween('rops_cross_rear_bot', [-postInsetX, L.baseY + 0.022 * S, postRearZ], [postInsetX, L.baseY + 0.022 * S, postRearZ], L.rPost * 0.9, matFrame, { embed: 0.012 * S, radialSeg: 8, parent: animGroup });
  for (const [bi, bz] of [[1, postRearZ + 0.18 * S], [2, (postRearZ + postTopFrontZ) * 0.5], [3, postTopFrontZ - 0.16 * S]]) {
    makeStrutBetween(`rops_roof_bar_${bi}`, [-postInsetX, L.roofBotY - 0.006 * S, bz], [postInsetX, L.roofBotY - 0.006 * S, bz], L.rPost * 0.72, matFrame, { embed: 0.012 * S, radialSeg: 8, parent: animGroup });
  }

  // 3. Heavy-Duty Reinforced Roof Cap & Anti-Ponding Crown
  const roofD = L.frontTopZ - L.rearZ + 0.07 * S;
  const roofCenterZ = (L.frontTopZ + L.rearZ) * 0.5;
  const roofCap = markNamedPart(makeMesh(
    'cover_roof_cap',
    makeRoundedBox(L.cabW + 0.05 * S, L.roofThick, roofD, 0.024 * S, 3, 2.35),
    matTarp
  ));
  roofCap.position.set(0, L.roofBotY + L.roofThick * 0.5, roofCenterZ);
  animGroup.add(roofCap);

  const roofCrown = makeMesh(
    'cover_roof_crown_rib',
    makeRoundedBox(L.cabW * 0.68, 0.026 * S, roofD * 0.74, 0.012 * S, 2, 2.3),
    matTarp
  );
  roofCrown.position.set(0, L.roofTopY + 0.008 * S, roofCenterZ);
  animGroup.add(roofCrown);

  const roofPiping = makeMesh(
    'cover_roof_eave_trim',
    makeRoundedBox(L.cabW + 0.064 * S, 0.022 * S, roofD + 0.016 * S, 0.009 * S, 2, 2.4),
    matTrim
  );
  roofPiping.position.set(0, L.roofBotY + 0.012 * S, roofCenterZ);
  animGroup.add(roofPiping);

  const patchGeo = makeRoundedBox(0.11 * S, 0.016 * S, 0.11 * S, 0.006 * S, 2, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const patch = makeMesh(`roof_wear_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, patchGeo, matTrim);
      patch.position.set(sx * (L.halfW - 0.03 * S), L.roofTopY + 0.002 * S, roofCenterZ + sz * (roofD * 0.5 - 0.065 * S));
      animGroup.add(patch);
    }
  }
  patchGeo.dispose();

  // 4. Front Sloped Windshield Frame + Clear PVC + Lower Dash Skirt
  const frontSlopeDX = L.frontBotZ - L.frontTopZ;
  const frontSlopeDY = L.cabH;
  const frontSlopeLen = Math.hypot(frontSlopeDX, frontSlopeDY);
  const frontPitchRad = -Math.atan2(frontSlopeDX, frontSlopeDY);
  const frontMidY = L.baseY + L.cabH * 0.5;
  const frontMidZ = (L.frontBotZ + L.frontTopZ) * 0.5;

  const frontFrame = markNamedPart(makeMesh(
    'cover_front_windshield_frame',
    makeRecessedPanel(L.cabW + 0.02 * S, frontSlopeLen - 0.04 * S, L.wallThick, 0.088 * S, 0.020 * S, 0.008 * S, { omitBack: true, face: '+z' }),
    matTarp
  ));
  frontFrame.position.set(0, frontMidY, frontMidZ);
  frontFrame.rotation.x = frontPitchRad;
  animGroup.add(frontFrame);

  const frontPvc = markNamedPart(makeMesh(
    'cover_front_pvc_window',
    makeRoundedBox(L.cabW - 0.14 * S, frontSlopeLen - 0.22 * S, 0.008 * S, 0.003 * S, 1, 2.4),
    matPvc, false
  ));
  frontPvc.position.set(0, frontMidY + 0.018 * S, frontMidZ - 0.004 * S);
  frontPvc.rotation.x = frontPitchRad;
  animGroup.add(frontPvc);

  const frontSkirt = makeMesh(
    'cover_front_lower_skirt',
    makeRoundedBox(L.cabW + 0.034 * S, L.skirtH, 0.036 * S, 0.010 * S, 2, 2.4),
    matTarp
  );
  frontSkirt.position.set(0, L.baseY + L.skirtH * 0.5, L.frontBotZ - 0.012 * S);
  animGroup.add(frontSkirt);

  const frontStripe = makeMesh(
    'cover_front_safety_stripe',
    makeRoundedBox(L.cabW * 0.84, 0.040 * S, 0.012 * S, 0.004 * S, 1, 2.5),
    matSafety, false
  );
  frontStripe.position.set(0, L.baseY + L.skirtH * 0.52, L.frontBotZ + 0.009 * S);
  animGroup.add(frontStripe);

  // 5. Rear Canvas Wall + Recessed Rear PVC Window + Twin Vent Louvers + Hi-Vis Stripes
  const rearWall = markNamedPart(makeMesh(
    'cover_rear_panel',
    makeRecessedPanel(L.cabW + 0.02 * S, L.cabH - 0.02 * S, L.wallThick, 0.11 * S, 0.020 * S, 0.008 * S, { omitBack: true, face: '-z' }),
    matTarp
  ));
  rearWall.position.set(0, L.baseY + L.cabH * 0.5, L.rearZ);
  animGroup.add(rearWall);

  const rearPvc = makeMesh(
    'cover_rear_pvc_window',
    makeRoundedBox(L.cabW - 0.20 * S, L.cabH * 0.44, 0.008 * S, 0.003 * S, 1, 2.4),
    matPvc, false
  );
  rearPvc.position.set(0, L.baseY + L.cabH * 0.62, L.rearZ + 0.002 * S);
  animGroup.add(rearPvc);

  const rearLowerPanel = makeMesh(
    'cover_rear_lower_apron',
    makeRoundedBox(L.cabW + 0.034 * S, L.cabH * 0.36, 0.036 * S, 0.010 * S, 2, 2.4),
    matTarp
  );
  rearLowerPanel.position.set(0, L.baseY + L.cabH * 0.18, L.rearZ + 0.004 * S);
  animGroup.add(rearLowerPanel);

  for (const [si, sy] of [[1, L.baseY + L.cabH * 0.25], [2, L.baseY + L.cabH * 0.13]]) {
    const rStripe = makeMesh(
      `cover_rear_safety_stripe_${si}`,
      makeRoundedBox(L.cabW * 0.82, 0.036 * S, 0.012 * S, 0.004 * S, 1, 2.5),
      matSafety, false
    );
    rStripe.position.set(0, sy, L.rearZ - 0.016 * S);
    animGroup.add(rStripe);
  }

  for (const sx of [-1, 1]) {
    const ventHood = makeMesh(
      `cover_rear_vent_${sx > 0 ? 'l' : 'r'}`,
      makeRoundedBox(0.16 * S, 0.056 * S, 0.028 * S, 0.008 * S, 2, 2.4),
      matTrim
    );
    ventHood.position.set(sx * (L.cabW * 0.26), L.roofBotY - 0.072 * S, L.rearZ - 0.018 * S);
    ventHood.rotation.x = 0.22;
    animGroup.add(ventHood);
  }

  // 6. Left & Right Sides: Zippered Roll-Up Doors vs Full Sealed PVC Cab Doors
  const sideSpanD = L.frontTopZ - L.rearZ - 0.06 * S;
  const sideCenterZ = (L.frontTopZ + L.rearZ) * 0.5;
  const sideDoorH = L.cabH - 0.08 * S;

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sideX = sx * (L.halfW + 0.004 * S);

    // Lower reinforced elastic hem skirt along sides
    const sideHem = makeMesh(
      `cover_side_hem_${tag}`,
      makeRoundedBox(0.032 * S, 0.12 * S, L.cabD + 0.016 * S, 0.008 * S, 2, 2.4),
      matTrim
    );
    sideHem.position.set(sideX, L.baseY + 0.06 * S, 0);
    animGroup.add(sideHem);

    // Vertical rear zipper track
    const zipRear = makeMesh(
      `cover_side_zipper_rear_${tag}`,
      makeRoundedBox(0.022 * S, L.cabH - 0.04 * S, 0.030 * S, 0.006 * S, 1, 2.5),
      matTrim
    );
    zipRear.position.set(sideX, L.baseY + L.cabH * 0.5, L.rearZ + 0.048 * S);
    animGroup.add(zipRear);

    if (hasRollUpDoors) {
      // Rolled-up clear PVC + Oxford door cylinder tucked under top eave
      const rollGeo = makeLatheProfile([
        [0, -sideSpanD * 0.48],
        [0.048 * S, -sideSpanD * 0.48],
        [0.056 * S, -sideSpanD * 0.44],
        [0.058 * S, 0],
        [0.056 * S, sideSpanD * 0.44],
        [0.048 * S, sideSpanD * 0.48],
        [0, sideSpanD * 0.48]
      ], 14, [1, 1, 1], 40);
      const rollMesh = markNamedPart(makeMesh(`cover_rolled_door_${tag}`, rollGeo, matTarp));
      rollMesh.rotation.x = Math.PI * 0.5;
      rollMesh.position.set(sideX + sx * 0.026 * S, L.roofBotY - 0.044 * S, sideCenterZ);
      animGroup.add(rollMesh);
      rollGeo.dispose();

      // Twin cinch straps + metallic quick-release buckles holding the rolled door
      const strapPts = [];
      const rStrap = 0.064 * S;
      for (let i = 0; i <= 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        strapPts.push([Math.cos(a) * rStrap, Math.sin(a) * rStrap, 0]);
      }
      const strapGeo = makeTaperedTube(strapPts, 0.011 * S, 14, 6, { closed: true, profile: 'strap', aspect: 2.2 });
      const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.036 * S, 0.030 * S, 0.006 * S, 1, 2.6));
      for (const [si, sz] of [[1, sideCenterZ - sideSpanD * 0.28], [2, sideCenterZ + sideSpanD * 0.28]]) {
        const strap = makeMesh(`cover_roll_strap_${tag}_${si}`, strapGeo, matTrim);
        strap.position.set(sideX + sx * 0.026 * S, L.roofBotY - 0.044 * S, sz);
        animGroup.add(strap);

        const buckle = makeMesh(`cover_roll_buckle_${tag}_${si}`, buckleGeo, matBuckle);
        buckle.position.set(sideX + sx * (0.026 * S + rStrap), L.roofBotY - 0.044 * S, sz);
        animGroup.add(buckle);
      }
      strapGeo.dispose();
      buckleGeo.dispose();
    } else {
      // Full weather-sealed side door panel with recessed PVC window & safety stripe
      const doorFrame = markNamedPart(makeMesh(
        `cover_sealed_door_${tag}`,
        makeRecessedPanel(L.wallThick, sideDoorH, sideSpanD, 0.085 * S, 0.018 * S, 0.008 * S, { omitBack: true, face: sx > 0 ? '+x' : '-x' }),
        matTarp
      ));
      doorFrame.position.set(sideX, L.baseY + L.cabH * 0.52, sideCenterZ);
      animGroup.add(doorFrame);

      const sidePvc = makeMesh(
        `cover_side_pvc_${tag}`,
        makeRoundedBox(0.008 * S, sideDoorH * 0.58, sideSpanD - 0.16 * S, 0.003 * S, 1, 2.4),
        matPvc, false
      );
      sidePvc.position.set(sideX - sx * 0.004 * S, L.baseY + L.cabH * 0.62, sideCenterZ);
      animGroup.add(sidePvc);

      const sideStripe = makeMesh(
        `cover_side_safety_stripe_${tag}`,
        makeRoundedBox(0.012 * S, 0.036 * S, sideSpanD * 0.80, 0.004 * S, 1, 2.5),
        matSafety, false
      );
      sideStripe.position.set(sideX + sx * 0.016 * S, L.baseY + 0.22 * S, sideCenterZ);
      animGroup.add(sideStripe);

      // Oversized rubberized zipper pull tab
      const zipPull = makeMesh(
        `cover_zipper_pull_${tag}`,
        bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.048 * S, 0.026 * S, 0.006 * S, 1, 2.5)),
        matBuckle
      );
      zipPull.position.set(sideX + sx * 0.018 * S, L.baseY + 0.34 * S, L.rearZ + 0.052 * S);
      animGroup.add(zipPull);
    }

    // 4 Corner Tie-Down Cinch Straps & D-Ring Buckles clamping to lower frame
    const tieGeo = makeRoundedBox(0.036 * S, 0.095 * S, 0.044 * S, 0.008 * S, 1, 2.5);
    const dRingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.034 * S, 0.034 * S, 0.006 * S, 1, 2.6));
    for (const [ti, tz] of [[1, L.rearZ + 0.08 * S], [2, L.frontBotZ - 0.08 * S]]) {
      const tie = makeMesh(`cover_tie_strap_${tag}_${ti}`, tieGeo, matTrim);
      tie.position.set(sideX + sx * 0.010 * S, L.baseY + 0.065 * S, tz);
      animGroup.add(tie);

      const dRing = makeMesh(`cover_tie_buckle_${tag}_${ti}`, dRingGeo, matBuckle);
      dRing.position.set(sideX + sx * 0.026 * S, L.baseY + 0.082 * S, tz);
      animGroup.add(dRing);
    }
    tieGeo.dispose();
    dRingGeo.dispose();
  }

  // 7. Hero Asymmetry A: External Left-Side Waterproof Manifest Document Pocket (+X)
  const pocketMesh = markNamedPart(makeMesh(
    'cover_manifest_pocket',
    makeRoundedBox(0.024 * S, 0.18 * S, 0.22 * S, 0.008 * S, 2, 2.5),
    matTrim
  ));
  pocketMesh.position.set(L.halfW + 0.020 * S, L.baseY + 0.14 * S, 0.06 * S);
  animGroup.add(pocketMesh);

  const matChecklist = makeCanvasDecal('mat_cover_checklist_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5F2E8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#D98A2B';
    ctx2d.fillRect(0, 0, w, 46);
    ctx2d.fillStyle = '#181C22';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('DAILY SAFETY LOG', 16, 32, w - 32);
    ctx2d.fillStyle = '#2E3540';
    for (let i = 0; i < 4; i++) {
      ctx2d.fillRect(20, 68 + i * 38, 22, 22);
      ctx2d.fillRect(54, 74 + i * 38, w - 74, 12);
    }
  }, { width: 256, height: 224, roughness: 0.30, metalness: 0.04 });
  mountSurfaceDecal('cover_manifest_card', pocketMesh, matChecklist, [0.18 * S, 0.14 * S], {
    face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 8. Hero Asymmetry B: Offset Roof Amber Magnetic Safety Strobe Beacon (`core_pivot`)
  const beaconX = -L.halfW * 0.42;
  const beaconZ = L.rearZ + 0.20 * S;
  const beaconBaseGeo = makeLatheProfile([
    [0, 0],
    [0.062 * S, 0],
    [0.056 * S, 0.026 * S],
    [0.046 * S, 0.032 * S],
    [0, 0.032 * S]
  ], 14, [1, 1, 1], 45);
  const beaconBase = markNamedPart(makeMesh('cover_beacon_base', beaconBaseGeo, matTrim));
  beaconBase.position.set(beaconX, L.roofTopY - 0.006 * S, beaconZ);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [0, 0],
    [0.048 * S, 0],
    [0.046 * S, 0.052 * S],
    [0.034 * S, 0.072 * S],
    [0, 0.078 * S]
  ], 14, [1, 1, 1], 60);
  const beaconDome = makeMesh('cover_beacon_lens', beaconDomeGeo, matPvc, false);
  beaconDome.position.set(beaconX, L.roofTopY + 0.022 * S, beaconZ);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [beaconX, L.roofTopY + 0.054 * S, beaconZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const beaconCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const beaconCore = makeMesh('cover_beacon_reflector', beaconCoreGeo, matSafety, false);
  corePivot.add(beaconCore);
  beaconCoreGeo.dispose();

  // 9. Sockets & Analytical Collider
  addSocket('label_anchor', animGroup, [0, L.roofTopY + 0.16 * S, roofCenterZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_forklift_cover_main',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}