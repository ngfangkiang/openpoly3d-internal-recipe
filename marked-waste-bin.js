// Asset: marked_waste_bin | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'marked_waste_bin',
  name: 'Marked Waste Bin',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'hazard_signifier', 'customizable_colorway'],
  sceneTags: ['waste_bin', 'trash', 'recycling', 'hazard', 'marked', 'industrial', 'street', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow bin liner cavity for bagged waste or tossed small props',
    top_stack: 'Top center of closed lid for placing clipboards, cups, or small items',
    slot_1: 'Right-side utility rail mount for hanging tongs, spray bottle, or tag sign'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'recycle_green', 'bio_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.72,
      max: 1.18,
      step: 0.04
    },
    hasWheelsAndPedal: {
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
      label: 'Hazard Yellow Wheeled Bin',
      values: {
        colorway: 'hazard_yellow',
        accentColor: '',
        binHeight: 0.94,
        hasWheelsAndPedal: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Stationary Recycle Bin',
      values: {
        colorway: 'recycle_green',
        accentColor: '',
        binHeight: 0.72,
        hasWheelsAndPedal: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Tall Industrial Wheeled Bin',
      values: {
        colorway: 'hazard_yellow',
        accentColor: '#FF9E2C',
        binHeight: 1.16,
        hasWheelsAndPedal: true,
        openAmount: 0.5,
        nightMode: false,
        scale: 1.20
      }
    },
    night_or_state: {
      label: 'Night Bio-Waste Sensor Bin',
      values: {
        colorway: 'bio_crimson',
        accentColor: '#00E5FF',
        binHeight: 0.98,
        hasWheelsAndPedal: true,
        openAmount: 0.4,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Tall Stationary Sorting Bin',
      values: {
        colorway: 'recycle_green',
        accentColor: '#3FB950',
        binHeight: 1.04,
        hasWheelsAndPedal: false,
        openAmount: 0.2,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'industrial_hazard_barrel',
    'street_recycling_kiosk',
    'warning_sign_stanchion',
    'tied_trash_bag_bundle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'recycle_green', 'bio_crimson'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binHeight = clamp(options.binHeight, 0.72, 1.18, 0.94);
  const hasWheelsAndPedal = options.hasWheelsAndPedal !== undefined ? Boolean(options.hasWheelsAndPedal) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, binHeight, hasWheelsAndPedal, openAmount, nightMode, scale: scaleVal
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
    hazard_yellow: {
      body: '#E0A82E',
      trim: '#363D47',
      rubber: '#262B32',
      metal: '#B4C0CC',
      liner: '#2F3640',
      beacon: '#FF9E2C',
      markBg: '#1F242B',
      markAccent: '#F2B83B',
      markLabel: 'HAZARD WASTE',
      markCode: 'HAZ-04'
    },
    recycle_green: {
      body: '#3B8C5A',
      trim: '#2E3B36',
      rubber: '#242A28',
      metal: '#B8C4D0',
      liner: '#2B3A42',
      beacon: '#00E5FF',
      markBg: '#1C2E26',
      markAccent: '#56C271',
      markLabel: 'RECYCLABLES',
      markCode: 'REC-02'
    },
    bio_crimson: {
      body: '#C93B4B',
      trim: '#353942',
      rubber: '#23262C',
      metal: '#BCC6D1',
      liner: '#3A2830',
      beacon: '#FF3B6B',
      markBg: '#2B181E',
      markAccent: '#FF6B7A',
      markLabel: 'BIO-WASTE',
      markCode: 'BIO-09'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const rWheel = 0.072 * S;
  const wheelW = 0.042 * S;
  const footH = 0.036 * S;
  const baseLift = hasWheelsAndPedal ? 0.072 * S : footH;
  const lidH = 0.068 * S;
  const lidArchH = 0.044 * S;
  const rimH = 0.052 * S;
  const bodyW = 0.54 * S;
  const bodyD = 0.50 * S;
  const bodyH = Math.max(0.46 * S, binHeight * S - baseLift - rimH - lidH * 0.5);
  const bodyCenterY = baseLift + bodyH * 0.5;
  const rimY = baseLift + bodyH;
  const lidHingeY = rimY + rimH * 0.45;
  const lidHingeZ = -bodyD * 0.5 - 0.014 * S;
  const axleY = rWheel;
  const axleZ = -bodyD * 0.5 + 0.068 * S;
  const wheelX = bodyW * 0.5 + wheelW * 0.5 + 0.014 * S;
  const smoothness = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, rWheel, wheelW, footH, baseLift, lidH, lidArchH, rimH,
    bodyW, bodyD, bodyH, bodyCenterY, rimY, lidHingeY, lidHingeZ,
    axleY, axleZ, wheelX, smoothness
  });

  const matBody = makeMat('mat_bin_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.46,
    metalness: 0.04,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_bin_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.62,
    metalness: 0.06,
    microKind: 'rubber',
    weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_bin_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_bin_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matLiner = makeMat('mat_bin_liner', 'cloth_accent', {
    color: pal.liner,
    roughness: 0.52,
    metalness: 0.04,
    microKind: 'cloth_fold'
  });
  const matBeacon = makeMat('mat_bin_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_bin_body) matByName.mat_bin_body.color.set(p.body);
    if (matByName.mat_bin_trim) matByName.mat_bin_trim.color.set(p.trim);
    if (matByName.mat_bin_rubber) matByName.mat_bin_rubber.color.set(p.rubber);
    if (matByName.mat_bin_metal) matByName.mat_bin_metal.color.set(p.metal);
    if (matByName.mat_bin_liner) matByName.mat_bin_liner.color.set(p.liner);
    if (matByName.mat_bin_beacon) {
      matByName.mat_bin_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_bin_beacon, bHex, 0.16);
      setNightEmissive(matByName.mat_bin_beacon, bHex, 1.45);
    }
  });

  // 1. Primary Hollow Bin Body (true upward-opening cavity)
  const bodyGeo = makeRecessedPanel(
    L.bodyW, L.bodyH, L.bodyD,
    0.036 * S, L.bodyH * 0.84, 0.018 * S,
    { upAxis: '+y' }
  );
  const bodyMesh = markNamedPart(makeMesh('bin_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 2. Stepped Reinforced Lower Plinth & Floor Feet
  const plinthH = 0.044 * S;
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW - 0.024 * S, plinthH, L.bodyD - 0.024 * S, 0.014 * S, 2, L.smoothness
  ));
  const plinthMesh = markNamedPart(makeMesh('bin_base_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.baseLift - plinthH * 0.25, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footBlockH = hasWheelsAndPedal ? L.baseLift - plinthH * 0.45 : L.footH;
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.095 * S, footBlockH + 0.012 * S, 0.095 * S, 0.012 * S, 2, 2.8
  ));
  const footZList = hasWheelsAndPedal ? [1] : [-1, 1];
  for (const sx of [-1, 1]) {
    for (const sz of footZList) {
      const foot = makeMesh(`bin_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(
        sx * (L.bodyW * 0.5 - 0.075 * S),
        footBlockH * 0.5,
        sz * (L.bodyD * 0.5 - 0.075 * S)
      );
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 3. Upper Reinforced Rim Collar (4 framed rails keeping cavity completely open)
  const rimOverhang = 0.024 * S;
  const rimThick = 0.046 * S;
  const rimFrontBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW + rimOverhang * 2, L.rimH, rimThick, 0.012 * S, 2, L.smoothness
  ));
  const rimSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    rimThick, L.rimH, L.bodyD + rimOverhang * 2 - rimThick * 2 + 0.016 * S, 0.012 * S, 2, L.smoothness
  ));
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`bin_rim_${sz > 0 ? 'front' : 'back'}`, rimFrontBackGeo, matTrim);
    rail.position.set(0, L.rimY + L.rimH * 0.22, sz * (L.bodyD * 0.5 + rimOverhang - rimThick * 0.5));
    animGroup.add(rail);
  }
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`bin_rim_${sx > 0 ? 'l' : 'r'}`, rimSideGeo, matTrim);
    rail.position.set(sx * (L.bodyW * 0.5 + rimOverhang - rimThick * 0.5), L.rimY + L.rimH * 0.22, 0);
    animGroup.add(rail);
  }
  rimFrontBackGeo.dispose();
  rimSideGeo.dispose();

  // 4. Corner Rubber Bumpers & Structural Stiffening Ribs (4-View Detail)
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.036 * S, L.bodyH - 0.04 * S, 0.036 * S, 0.010 * S, 2, 2.8
  ));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`bin_corner_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
      bumper.position.set(
        sx * (L.bodyW * 0.5 - 0.008 * S),
        L.bodyCenterY,
        sz * (L.bodyD * 0.5 - 0.008 * S)
      );
      animGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.024 * S, L.bodyH * 0.78, 0.028 * S, 0.008 * S, 2, 2.6
  ));
  for (const sx of [-1, 1]) {
    for (const [idx, rz] of [-0.13, 0, 0.13].entries()) {
      const rib = makeMesh(`bin_side_rib_${sx > 0 ? 'l' : 'r'}_${idx + 1}`, sideRibGeo, matBody);
      rib.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.bodyCenterY - 0.015 * S, rz * S);
      animGroup.add(rib);
    }
  }
  sideRibGeo.dispose();

  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.030 * S, L.bodyH * 0.78, 0.024 * S, 0.008 * S, 2, 2.6
  ));
  for (const [idx, rx] of [-0.14, 0, 0.14].entries()) {
    const rib = makeMesh(`bin_rear_rib_${idx + 1}`, rearRibGeo, matBody);
    rib.position.set(rx * S, L.bodyCenterY - 0.015 * S, -L.bodyD * 0.5 - 0.004 * S);
    animGroup.add(rib);
  }
  rearRibGeo.dispose();

  // 5. Side Molded Carry Handles & Asymmetric Utility Clip Rail (+X)
  const gripBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.026 * S, 0.14 * S, 0.009 * S, 2, 2.6));
  for (const sx of [-1, 1]) {
    const handle = makeMesh(`bin_side_handle_${sx > 0 ? 'l' : 'r'}`, gripBarGeo, matTrim);
    handle.position.set(sx * (L.bodyW * 0.5 + 0.016 * S), L.rimY - 0.08 * S, 0);
    animGroup.add(handle);
  }
  gripBarGeo.dispose();

  const clipRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.16 * S, 0.048 * S, 0.008 * S, 2, 2.8));
  const clipRail = markNamedPart(makeMesh('bin_utility_clip_rail', clipRailGeo, matMetal));
  clipRail.position.set(L.bodyW * 0.5 + 0.010 * S, L.bodyCenterY + 0.02 * S, 0.10 * S);
  animGroup.add(clipRail);
  clipRailGeo.dispose();

  // 6. Front Recessed Marking Bezel, Status Beacon & High-Contrast Decals
  const plateW = L.bodyW * 0.72;
  const plateH = Math.min(L.bodyH * 0.56, 0.38 * S);
  const plateD = 0.022 * S;
  const frontBezelGeo = makeRecessedPanel(plateW, plateH, plateD, 0.016 * S, 0.007 * S, 0.005 * S, { upAxis: '+z' });
  const frontBezel = markNamedPart(makeMesh('bin_front_mark_bezel', frontBezelGeo, matTrim));
  frontBezel.position.set(0, L.bodyCenterY + 0.03 * S, L.bodyD * 0.5 + plateD * 0.5 - 0.004 * S);
  animGroup.add(frontBezel);
  frontBezelGeo.dispose();

  const beaconGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.34, 0.020 * S, 0.018 * S, 0.006 * S, 2, 2.6));
  const beaconMesh = markNamedPart(makeMesh('bin_status_beacon', beaconGeo, matBeacon, false));
  beaconMesh.position.set(0, L.rimY + L.rimH * 0.22, L.bodyD * 0.5 + rimOverhang + 0.005 * S);
  animGroup.add(beaconMesh);
  beaconGeo.dispose();

  const matFrontMark = makeCanvasDecal('mat_bin_front_mark', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.markBg;
    ctx2d.fillRect(0, 0, w, h);

    // Top diagonal hazard stripe band
    ctx2d.fillStyle = pal.markAccent;
    ctx2d.fillRect(0, 0, w, 46);
    ctx2d.fillStyle = pal.markBg;
    for (let x = -40; x < w + 40; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x + 2, 46);
      ctx2d.lineTo(x - 16, 46);
      ctx2d.closePath();
      ctx2d.fill();
    }

    // Center bold waste category emblem
    ctx2d.strokeStyle = pal.markAccent;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    if (colorway === 'recycle_green') {
      ctx2d.arc(w * 0.5, h * 0.52, 46, 0.2, Math.PI * 1.85);
      ctx2d.stroke();
      ctx2d.fillStyle = pal.markAccent;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + 32, h * 0.52 - 36);
      ctx2d.lineTo(w * 0.5 + 58, h * 0.52 - 12);
      ctx2d.lineTo(w * 0.5 + 22, h * 0.52 - 8);
      ctx2d.closePath();
      ctx2d.fill();
    } else {
      ctx2d.moveTo(w * 0.5, h * 0.30);
      ctx2d.lineTo(w * 0.5 + 52, h * 0.70);
      ctx2d.lineTo(w * 0.5 - 52, h * 0.70);
      ctx2d.closePath();
      ctx2d.stroke();
      ctx2d.fillStyle = pal.markAccent;
      ctx2d.fillRect(w * 0.5 - 5, h * 0.43, 10, 28);
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.63, 6, 0, Math.PI * 2);
      ctx2d.fill();
    }

    // Bottom crisp stencil label
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.markLabel, w * 0.5, h - 30, w - 28);
  }, { width: 256, height: 256, roughness: 0.40, metalness: 0.08 });

  mountSurfaceDecal('bin_front_mark_decal', frontBezel, matFrontMark, [plateW - 0.042 * S, plateH - 0.042 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.005 * S,
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const matBackStencil = makeCanvasDecal('mat_bin_back_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.markBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.markAccent;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.markAccent;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.markCode, w * 0.5, h * 0.42, w - 32);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('SORTED // DO NOT OVERFILL', w * 0.5, h * 0.74, w - 28);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.06 });

  mountSurfaceDecal('bin_back_stencil_decal', bodyMesh, matBackStencil, [L.bodyW * 0.46, 0.11 * S], {
    face: '-z',
    offsetUV: [0, L.bodyH * 0.24],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 7. Interior Liner Bag & Bundled Waste Sacks (nested cleanly below lid rim)
  const linerBandGeo = makeRecessedPanel(
    L.bodyW - 0.076 * S, 0.065 * S, L.bodyD - 0.076 * S,
    0.018 * S, 0.055 * S, 0.006 * S,
    { upAxis: '+y' }
  );
  const linerBand = markNamedPart(makeMesh('bin_liner_cuff', linerBandGeo, matLiner));
  linerBand.position.set(0, L.rimY - 0.024 * S, 0);
  animGroup.add(linerBand);
  linerBandGeo.dispose();

  const sackGeo = makeSmoothBlob(L.bodyW * 0.21, {
    wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.2, scaleX: 1.15, scaleY: 0.65, scaleZ: 0.95, seed: 11
  });
  for (const [si, sx, sy, sz] of [[1, -0.06, -0.14, 0.04], [2, 0.07, -0.16, -0.05]]) {
    const sack = makeMesh(`bin_waste_sack_${si}`, sackGeo, matLiner);
    sack.position.set(sx * S, L.rimY + sy * S, sz * S);
    sack.rotation.set(0.15 * si, 0.8 * si, -0.1 * si);
    animGroup.add(sack);
  }
  sackGeo.dispose();

  // 8. Optional Rear Wheels, Push Bar & Articulated Foot Pedal (hasWheelsAndPedal)
  if (hasWheelsAndPedal) {
    // Axle mounting brackets & steel axle
    const axleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.08 * S, 0.055 * S, 0.075 * S, 0.010 * S, 2, 2.6));
    const axleMount = makeMesh('bin_axle_mount', axleMountGeo, matTrim);
    axleMount.position.set(0, L.axleY, L.axleZ);
    animGroup.add(axleMount);
    axleMountGeo.dispose();

    const axleShaft = makeStrutBetween(
      'bin_rear_axle',
      [-L.wheelX, L.axleY, L.axleZ],
      [L.wheelX, L.axleY, L.axleZ],
      0.014 * S,
      matMetal,
      { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
    );
    markNamedPart(axleShaft);

    const tireProfile = [
      [0.0, -L.wheelW * 0.5],
      [L.rWheel * 0.86, -L.wheelW * 0.5],
      [L.rWheel, -L.wheelW * 0.34],
      [L.rWheel, L.wheelW * 0.34],
      [L.rWheel * 0.86, L.wheelW * 0.5],
      [0.0, L.wheelW * 0.5]
    ];
    const tireGeo = makeLatheProfile(tireProfile, 16, null, 35);
    tireGeo.rotateZ(Math.PI / 2);

    const rHub = L.rWheel * 0.52;
    const hubGeo = makeLatheProfile([
      [0.0, -L.wheelW * 0.54],
      [rHub, -L.wheelW * 0.54],
      [rHub * 0.92, L.wheelW * 0.54],
      [0.0, L.wheelW * 0.54]
    ], 12, null, 35);
    hubGeo.rotateZ(Math.PI / 2);

    for (const side of ['l', 'r']) {
      const sgn = side === 'l' ? 1 : -1;
      const wheelPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, animGroup, [sgn * L.wheelX, L.axleY, L.axleZ], {
        role: 'wheel_roll',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] }
      }));
      const tireMesh = makeMesh(`bin_wheel_tire_${side}`, tireGeo, matRubber);
      const hubMesh = makeMesh(`bin_wheel_hub_${side}`, hubGeo, matMetal);
      wheelPivot.add(tireMesh, hubMesh);
    }
    tireGeo.dispose();
    hubGeo.dispose();

    // Rear push-bar handle positioned strictly below lid hinge arc for zero sweep clipping
    const pushBarY = L.rimY - 0.036 * S;
    const pushBarZ = -L.bodyD * 0.5 - 0.082 * S;
    const pushHalfW = L.bodyW * 0.36;
    const pushGeo = makeTaperedTube([
      [-pushHalfW, pushBarY, -L.bodyD * 0.5 + 0.015 * S],
      [-pushHalfW, pushBarY, pushBarZ],
      [pushHalfW, pushBarY, pushBarZ],
      [pushHalfW, pushBarY, -L.bodyD * 0.5 + 0.015 * S]
    ], 0.015 * S, 18, 10, { profile: 'round' });
    const pushBar = markNamedPart(makeMesh('bin_rear_push_bar', pushGeo, matMetal));
    animGroup.add(pushBar);
    pushGeo.dispose();

    // Front foot pedal pivot (depresses downward around +X)
    const pedalPivot = markNamedPart(mountPivotAtLocal('pedal_pivot', animGroup, [0, 0.036 * S, L.bodyD * 0.5 - 0.025 * S], {
      role: 'foot_pedal',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [0, 18] },
      defaultOpenRatio: openAmount
    }));
    const pedalOffset = makeOffsetGroup(pedalPivot, 'pedal_press_offset', { rot: [openAmount * 0.24, 0, 0] });

    const pedalArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.018 * S, 0.088 * S, 0.005 * S, 2, 2.6));
    const pedalArm = makeMesh('bin_pedal_arm', pedalArmGeo, matMetal);
    pedalArm.position.set(0, 0, 0.044 * S);
    pedalOffset.add(pedalArm);
    pedalArmGeo.dispose();

    const pedalPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.022 * S, 0.068 * S, 0.007 * S, 2, 2.6));
    const pedalPad = markNamedPart(makeMesh('bin_pedal_pad', pedalPadGeo, matRubber));
    pedalPad.position.set(0, 0.006 * S, 0.072 * S);
    pedalOffset.add(pedalPad);
    pedalPadGeo.dispose();

    // Rear exterior vertical pedal-to-lid actuator rod
    makeStrutBetween(
      'bin_pedal_lift_rod',
      [0.09 * S, 0.048 * S, -L.bodyD * 0.5 - 0.014 * S],
      [0.09 * S, L.lidHingeY - 0.015 * S, -L.bodyD * 0.5 - 0.014 * S],
      0.008 * S,
      matMetal,
      { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 9. Rear Hinge Knuckles & Hinged Hollow Vaulted Lid (Zeroed Rest Pose)
  const rKnuckle = 0.018 * S;
  const knuckleGeo = new THREE.CylinderGeometry(rKnuckle, rKnuckle, 0.064 * S, 10);
  knuckleGeo.rotateZ(Math.PI / 2);
  for (const [kIdx, kx] of [-L.bodyW * 0.28, L.bodyW * 0.28].entries()) {
    const knuckle = makeMesh(`bin_hinge_knuckle_${kIdx + 1}`, knuckleGeo, matMetal);
    knuckle.position.set(kx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidW = L.bodyW + 0.046 * S;
  const lidD = L.bodyD + 0.046 * S;
  const lidCenterZ = -L.lidHingeZ;
  const lidGeo = makeVaultedChestBox(
    lidW, lidW * 0.94, L.lidH,
    lidD, lidD * 0.94, L.lidArchH,
    { hollow: true, wallThickness: 0.024 * S }
  );
  const lidMesh = markNamedPart(makeMesh('bin_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.42, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Molded hollow lid ribs for top-down silhouette definition
  const lidRibGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.042 * S, 0.036 * S, L.lidH + 0.012 * S,
    lidD * 0.88, lidD * 0.82, L.lidArchH + 0.010 * S,
    { hollow: true, wallThickness: 0.014 * S }
  ));
  for (const [rIdx, rx] of [-lidW * 0.30, lidW * 0.30].entries()) {
    const rib = makeMesh(`bin_lid_rib_${rIdx + 1}`, lidRibGeo, matTrim);
    rib.position.set(rx, L.lidH * 0.42, lidCenterZ);
    lidOffset.add(rib);
  }
  lidRibGeo.dispose();

  // Front ergonomic lift handle lip on lid
  const lidHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.024 * S, 0.044 * S, 0.008 * S, 2, 2.8));
  const lidHandle = markNamedPart(makeMesh('bin_lid_handle', lidHandleGeo, matTrim));
  lidHandle.position.set(0, 0.014 * S, lidCenterZ + lidD * 0.5 + 0.012 * S);
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  // Top lid marking decal
  const matLidMark = makeCanvasDecal('mat_bin_lid_mark', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.markBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.markAccent;
    ctx2d.fillRect(0, 0, w, 18);
    ctx2d.fillRect(0, h - 18, w, 18);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LIFT / SORT', w * 0.5, h * 0.5, w - 28);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.08 });

  mountSurfaceDecal('bin_lid_mark_decal', lidMesh, matLidMark, [lidW * 0.44, lidD * 0.28], {
    face: '+y',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  // 10. Strongly-Bound Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.rimY - 0.14 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH - 0.006 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.bodyW * 0.5 + 0.026 * S, L.bodyCenterY + 0.02 * S, 0.10 * S], [0, Math.PI / 2, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_waste_bin_body',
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