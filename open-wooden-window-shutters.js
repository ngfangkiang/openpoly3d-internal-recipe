// Asset: open_wooden_window_shutters | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Blueprint: Wall-mounted cozy timber window frame with twin hinged open wooden shutters, forged iron strap hinges, mullioned glass, and optional flower box.
// Rig: hinge_mechanism (door_l_pivot / door_r_pivot zeroed rest pose + openAmount offset groups)

export const meta = {
  id: 'open_wooden_window_shutters',
  name: 'Open Wooden Window Shutters',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'openable_shutters', 'window_sill_mount', 'customizable_colorway'],
  sceneTags: ['window', 'shutters', 'wooden', 'cottage', 'cozy', 'architectural', 'prop', 'hinged'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    window_sill: 'Center of the protruding wooden windowsill for lanterns, teacups, or flower pots',
    slot_1: 'Left windowsill ledge slot for small jars or candles',
    slot_2: 'Right windowsill ledge slot for small jars or candles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_cedar',
      options: ['warm_cedar', 'coastal_teal', 'weathered_oak']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    windowWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.80,
      max: 1.36,
      step: 0.04
    },
    shutterStyle: {
      type: 'select',
      group: 'structure',
      default: 'louvered',
      options: ['louvered', 'board_batten']
    },
    hasWindowBox: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.82,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Warm Cedar Louvered Shutters',
      values: { colorway: 'warm_cedar', accentColor: '', windowWidth: 1.04, shutterStyle: 'louvered', hasWindowBox: true, openAmount: 0.82, nightMode: false }
    },
    compact_min: {
      label: 'Compact Oak Board Shutters',
      values: { colorway: 'weathered_oak', accentColor: '', windowWidth: 0.80, shutterStyle: 'board_batten', hasWindowBox: false, openAmount: 0.65, nightMode: false }
    },
    grand_max: {
      label: 'Wide Coastal Villa Shutters',
      values: { colorway: 'coastal_teal', accentColor: '', windowWidth: 1.36, shutterStyle: 'louvered', hasWindowBox: true, openAmount: 0.95, nightMode: false }
    },
    night_or_state: {
      label: 'Cozy Lantern-Lit Night Window',
      values: { colorway: 'warm_cedar', accentColor: '#FF9E2C', windowWidth: 1.12, shutterStyle: 'louvered', hasWindowBox: true, openAmount: 0.85, nightMode: true }
    },
    alt_silhouette: {
      label: 'Partly Ajar Cottage Battens',
      values: { colorway: 'coastal_teal', accentColor: '#8FD3F4', windowWidth: 1.08, shutterStyle: 'board_batten', hasWindowBox: true, openAmount: 0.25, nightMode: false }
    }
  },
  relatedAssets: [
    'cottage_brass_lantern',
    'wooden_flower_planter',
    'cozy_wooden_door',
    'harbor_wood_signpost'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
    makeSmoothBlob, makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_cedar', 'coastal_teal', 'weathered_oak'], 'warm_cedar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const windowWidth = clamp(options.windowWidth, 0.80, 1.36, 1.04);
  const shutterStyle = pick(options.shutterStyle, ['louvered', 'board_batten'], 'louvered');
  const hasWindowBox = options.hasWindowBox !== undefined ? Boolean(options.hasWindowBox) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.82);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, windowWidth, shutterStyle, hasWindowBox, openAmount, nightMode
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
    warm_cedar: {
      shutter: '#9C6B3F',
      frame: '#6E4726',
      trim: '#B68554',
      iron: '#3A414A',
      brass: '#D4A24C',
      glass: '#8FD3F4',
      glow: '#FF9E2C',
      foliage: '#4C9A42',
      blossom: '#E85D75',
      soil: '#4B3626'
    },
    coastal_teal: {
      shutter: '#4B8E9B',
      frame: '#EAE2D3',
      trim: '#69AAB7',
      iron: '#343C46',
      brass: '#D9AE59',
      glass: '#9EE0F7',
      glow: '#FFB347',
      foliage: '#46964B',
      blossom: '#F4A261',
      soil: '#4F3B2B'
    },
    weathered_oak: {
      shutter: '#7D634A',
      frame: '#544132',
      trim: '#967D62',
      iron: '#2F353D',
      brass: '#C49647',
      glass: '#8AC6E0',
      glow: '#FF9E2C',
      foliage: '#3F8245',
      blossom: '#F2C14E',
      soil: '#443224'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_cedar;
  const glowHex = resolveHex(accentColor, pal.glow);

  const winW = windowWidth;
  const winH = clamp(windowWidth * 1.16, 1.00, 1.44, 1.20);
  const frameDepth = 0.14;
  const frameBorder = 0.088;
  const openW = winW - frameBorder * 2;
  const openH = winH - frameBorder * 2;
  const sillW = winW + 0.22;
  const sillH = 0.068;
  const sillD = 0.22;
  const corniceW = winW + 0.20;
  const corniceH = 0.086;
  const corniceD = 0.19;
  const winBotY = 0.34;
  const winCenterY = winBotY + winH * 0.5;
  const hingeX = openW * 0.5 + 0.026;
  const hingeZ = frameDepth + 0.024;
  const leafW = hingeX - 0.005;
  const leafH = openH + 0.024;
  const leafT = 0.036;
  const boxW = winW * 0.88;
  const boxH = 0.18;
  const boxD = 0.20;
  const openMaxRad = (150 * Math.PI) / 180;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const L = strictLayout({
    winW, winH, frameDepth, frameBorder, openW, openH,
    sillW, sillH, sillD, corniceW, corniceH, corniceD,
    winBotY, winCenterY, hingeX, hingeZ, leafW, leafH, leafT,
    boxW, boxH, boxD, openMaxRad, smooth
  });

  const matShutter = makeMat('mat_shutter_wood', 'wood_natural', {
    color: pal.shutter, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_frame_wood', 'primary_surface', {
    color: pal.frame, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_trim_wood', 'secondary_trim', {
    color: pal.trim, roughness: 0.68, metalness: 0.03, microTexture: true, microKind: 'wood'
  });
  const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_window_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.16,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.10,
    dayEmissive: pal.glass, dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matSoil = makeMat('mat_planter_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.90, metalness: 0.0
  });
  const matFoliage = makeMat('mat_planter_foliage', 'cloth_accent', {
    color: pal.foliage, roughness: 0.82, metalness: 0.0
  });
  const matBlossom = makeMat('mat_planter_blossom', 'cloth_accent', {
    color: pal.blossom, roughness: 0.48, metalness: 0.02
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_cedar;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_shutter_wood) matByName.mat_shutter_wood.color.set(p.shutter);
    if (matByName.mat_frame_wood) matByName.mat_frame_wood.color.set(p.frame);
    if (matByName.mat_trim_wood) matByName.mat_trim_wood.color.set(p.trim);
    if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
    if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
    if (matByName.mat_planter_foliage) matByName.mat_planter_foliage.color.set(p.foliage);
    if (matByName.mat_planter_blossom) matByName.mat_planter_blossom.color.set(p.blossom);
    if (matByName.mat_window_glass) {
      matByName.mat_window_glass.color.set(p.glass);
      setDayEmissive(matByName.mat_window_glass, p.glass, 0.10);
      setNightEmissive(matByName.mat_window_glass, gHex, 1.35);
    }
  });

  const frameGeo = makeRecessedPanel(L.winW, L.winH, L.frameDepth, L.frameBorder, L.frameDepth * 0.72, 0.012, { upAxis: '+z' });
  const frameMesh = markNamedPart(makeMesh('window_outer_frame', frameGeo, matFrame));
  frameMesh.position.set(0, L.winCenterY, L.frameDepth * 0.5);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  const backPlateGeo = makeRoundedBox(L.winW - 0.03, L.winH - 0.03, 0.024, 0.008, 1, L.smooth);
  const backPlate = makeMesh('window_rear_backing', backPlateGeo, matFrame);
  backPlate.position.set(0, L.winCenterY, 0.012);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const backRailGeo = makeRoundedBox(L.winW - 0.08, 0.052, 0.018, 0.006, 1, L.smooth);
  for (const [ri, ry] of [[1, L.winBotY + 0.16], [2, L.winCenterY], [3, L.winBotY + L.winH - 0.16]]) {
    const rail = makeMesh(`window_rear_batten_${ri}`, backRailGeo, matTrim);
    rail.position.set(0, ry, 0.006);
    animGroup.add(rail);
  }
  backRailGeo.dispose();

  const glassGeo = makeRoundedBox(L.openW - 0.02, L.openH - 0.02, 0.016, 0.004, 1, 2.2);
  const glassMesh = markNamedPart(makeMesh('window_glass_pane', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.winCenterY, L.frameDepth * 0.40);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const sashFrameGeo = makeRecessedPanel(L.openW, L.openH, 0.032, 0.034, 0.022, 0.006, { upAxis: '+z' });
  const sashMesh = markNamedPart(makeMesh('window_inner_sash', sashFrameGeo, matTrim));
  sashMesh.position.set(0, L.winCenterY, L.frameDepth * 0.54);
  animGroup.add(sashMesh);
  sashFrameGeo.dispose();

  const vMullionGeo = makeRoundedBox(0.030, L.openH - 0.04, 0.026, 0.006, 1, L.smooth);
  const vMullion = makeMesh('window_mullion_v', vMullionGeo, matTrim);
  vMullion.position.set(0, L.winCenterY, L.frameDepth * 0.56);
  animGroup.add(vMullion);
  vMullionGeo.dispose();

  const hMuntinGeo = makeRoundedBox(L.openW - 0.04, 0.026, 0.020, 0.005, 1, L.smooth);
  for (const [mi, my] of [[1, L.winCenterY - L.openH * 0.18], [2, L.winCenterY + L.openH * 0.18]]) {
    const muntin = makeMesh(`window_muntin_h_${mi}`, hMuntinGeo, matTrim);
    muntin.position.set(0, my, L.frameDepth * 0.50);
    animGroup.add(muntin);
  }
  hMuntinGeo.dispose();

  const sillMainGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sillW, L.sillH, L.sillD, 0.014, 2, L.smooth));
  const sillMesh = markNamedPart(makeMesh('window_sill', sillMainGeo, matFrame));
  sillMesh.position.set(0, L.winBotY - L.sillH * 0.5, L.sillD * 0.5);
  animGroup.add(sillMesh);
  sillMainGeo.dispose();

  const sillApronGeo = makeRoundedBox(L.winW + 0.08, 0.042, L.frameDepth + 0.02, 0.010, 1, L.smooth);
  const sillApron = makeMesh('window_sill_apron', sillApronGeo, matTrim);
  sillApron.position.set(0, L.winBotY - L.sillH - 0.018, (L.frameDepth + 0.02) * 0.5);
  animGroup.add(sillApron);
  sillApronGeo.dispose();

  const corniceBaseGeo = makeRoundedBox(L.corniceW - 0.04, L.corniceH * 0.52, L.corniceD - 0.02, 0.010, 1, L.smooth);
  const corniceBase = makeMesh('window_cornice_base', corniceBaseGeo, matTrim);
  corniceBase.position.set(0, L.winBotY + L.winH + L.corniceH * 0.24, (L.corniceD - 0.02) * 0.5);
  animGroup.add(corniceBase);
  corniceBaseGeo.dispose();

  const corniceCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.corniceW, L.corniceH * 0.56, L.corniceD, 0.014, 2, L.smooth));
  const corniceCap = markNamedPart(makeMesh('window_cornice_cap', corniceCapGeo, matFrame));
  corniceCap.position.set(0, L.winBotY + L.winH + L.corniceH * 0.72, L.corniceD * 0.5);
  animGroup.add(corniceCap);
  corniceCapGeo.dispose();

  const corbelPts = [[-0.045, 0.06], [0.055, 0.06], [0.055, 0.015], [0.015, -0.055], [-0.045, -0.055]];
  const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.044, 0.008, { axis: 'x', cornerRadius: 0.008 }));
  const pintleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.064, 0.032, 0.006, 1, 2.8));
  const dogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.016, 0.058], [0.018, 0.046], [0.008, 0.006], [0.022, -0.046], [-0.014, -0.058], [-0.008, -0.004]],
    0.016, 0.004, { axis: 'z', cornerRadius: 0.004 }
  ));

  const hingeOffsetsY = [-L.leafH * 0.32, L.leafH * 0.32];
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const topCorbel = makeMesh(`cornice_corbel_${tag}`, corbelGeo, matFrame);
    topCorbel.position.set(sgn * (L.winW * 0.5 - 0.05), L.winBotY + L.winH - 0.045, L.frameDepth + 0.016);
    animGroup.add(topCorbel);

    const botCorbel = makeMesh(`sill_corbel_${tag}`, corbelGeo, matFrame);
    botCorbel.position.set(sgn * (L.winW * 0.5 - 0.04), L.winBotY - L.sillH - 0.058, L.frameDepth + 0.02);
    animGroup.add(botCorbel);

    for (const [hi, hy] of hingeOffsetsY.entries()) {
      const pintle = makeMesh(`frame_pintle_${tag}_${hi + 1}`, pintleGeo, matIron);
      pintle.position.set(sgn * (L.hingeX + 0.012), L.winCenterY + hy, L.frameDepth + 0.008);
      animGroup.add(pintle);
    }

    const dog = makeMesh(`shutter_dog_${tag}`, dogGeo, matIron);
    dog.position.set(sgn * (L.winW * 0.5 + 0.06), L.winBotY + 0.06, 0.018);
    dog.rotation.z = sgn * 0.18;
    animGroup.add(dog);
  }
  corbelGeo.dispose();
  pintleGeo.dispose();
  dogGeo.dispose();

  const openAngle = openAmount * L.openMaxRad;
  const strapPts = [[0, 0.024], [L.leafW * 0.62, 0.018], [L.leafW * 0.72, 0.0], [L.leafW * 0.62, -0.018], [0, -0.024]];
  const strapGeoR = bakeConvexEdgeHighlight(makeBeveledExtrude(strapPts, 0.014, 0.004, { axis: 'z', cornerRadius: 0.004 }));
  const strapPtsL = strapPts.map(([x, y]) => [-x, y]);
  const strapGeoL = bakeConvexEdgeHighlight(makeBeveledExtrude(strapPtsL, 0.014, 0.004, { axis: 'z', cornerRadius: 0.004 }));
  const rHinge = 0.013;
  const rRivet = 0.008;
  const rRing = 0.028;
  const knuckleGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.072, 8);
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  const ringGeo = new THREE.TorusGeometry(rRing, 0.0075, 6, 12);

  const stileW = 0.056;
  const railH = 0.064;
  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.leafH, L.leafT, 0.009, 2, L.smooth));
  const railGeo = makeRoundedBox(L.leafW - stileW * 1.6, railH, L.leafT - 0.002, 0.008, 1, L.smooth);
  const bayW = L.leafW - stileW * 2 + 0.012;
  const louverGeo = makeRoundedBox(bayW, 0.012, L.leafT * 0.92, 0.003, 1, 2.3);
  const battenGeo = makeRoundedBox(L.leafW - 0.04, 0.048, 0.016, 0.005, 1, L.smooth);
  const heartPts = [[0, -0.036], [0.034, 0.006], [0.026, 0.034], [0, 0.018], [-0.026, 0.034], [-0.034, 0.006]];
  const emblemGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(heartPts, 0.014, 0.004, { axis: 'z', cornerRadius: 0.005 }));

  let doorLOffset = null;
  let doorROffset = null;

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const dirIn = -sgn;
    const pivotName = `door_${tag}_pivot`;
    const limitsY = sgn > 0 ? [0, 150] : [-150, 0];
    const shutterPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * L.hingeX, L.winCenterY, L.hingeZ], {
      role: 'shutter_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: limitsY },
      defaultOpenRatio: openAmount
    }));
    const shutterOff = makeOffsetGroup(shutterPivot, `door_${tag}_open_offset`, {
      rot: [0, sgn * openAngle, 0]
    });
    if (sgn > 0) doorLOffset = shutterOff;
    else doorROffset = shutterOff;

    const leafCenterX = dirIn * (L.leafW * 0.5);

    const outerStile = markNamedPart(makeMesh(`shutter_${tag}_stile_outer`, stileGeo, matShutter));
    outerStile.position.set(dirIn * (stileW * 0.5), 0, 0);
    shutterOff.add(outerStile);

    const innerStile = makeMesh(`shutter_${tag}_stile_inner`, stileGeo, matShutter);
    innerStile.position.set(dirIn * (L.leafW - stileW * 0.5), 0, 0);
    shutterOff.add(innerStile);

    for (const [ri, ry] of [[1, L.leafH * 0.5 - railH * 0.5], [2, 0], [3, -L.leafH * 0.5 + railH * 0.5]]) {
      const rail = makeMesh(`shutter_${tag}_rail_${ri}`, railGeo, matShutter);
      rail.position.set(leafCenterX, ry, 0);
      shutterOff.add(rail);
    }

    if (shutterStyle === 'louvered') {
      const slatsPerBay = 5;
      const baySpan = (L.leafH - railH * 3) * 0.5;
      for (const [bi, baySign] of [[1, 1], [2, -1]]) {
        const bayCenterY = baySign * (railH * 0.5 + baySpan * 0.5);
        for (let si = 0; si < slatsPerBay; si++) {
          const t = (si + 0.5) / slatsPerBay - 0.5;
          const slat = makeMesh(`shutter_${tag}_louver_${bi}_${si + 1}`, louverGeo, matTrim);
          slat.position.set(leafCenterX, bayCenterY + t * (baySpan - 0.03), 0);
          slat.rotation.x = 0.44 + (rand() - 0.5) * 0.03;
          shutterOff.add(slat);
        }
      }
    } else {
      const plankCount = 3;
      const plankW = (L.leafW - stileW * 1.4) / plankCount - 0.004;
      const plankGeo = makeRoundedBox(plankW, L.leafH - railH * 1.6, L.leafT * 0.62, 0.005, 1, L.smooth);
      for (let pi = 0; pi < plankCount; pi++) {
        const px = dirIn * (stileW * 0.7 + (pi + 0.5) * ((L.leafW - stileW * 1.4) / plankCount));
        const plank = makeMesh(`shutter_${tag}_plank_${pi + 1}`, plankGeo, matTrim);
        plank.position.set(px, 0, -0.002);
        plank.rotation.z = (rand() - 0.5) * 0.015;
        shutterOff.add(plank);
      }
      plankGeo.dispose();

      for (const [bi, by] of [[1, L.leafH * 0.30], [2, -L.leafH * 0.30]]) {
        const batten = makeMesh(`shutter_${tag}_batten_${bi}`, battenGeo, matShutter);
        batten.position.set(leafCenterX, by, -L.leafT * 0.5 - 0.004);
        shutterOff.add(batten);
      }
      makeStrutBetween(
        `shutter_${tag}_zbrace`,
        [dirIn * (stileW * 0.9), -L.leafH * 0.28, -L.leafT * 0.5 - 0.004],
        [dirIn * (L.leafW - stileW * 0.9), L.leafH * 0.28, -L.leafT * 0.5 - 0.004],
        0.018,
        matShutter,
        { parent: shutterOff, embed: 0.012, radialSeg: 6 }
      );

      const emblem = makeMesh(`shutter_${tag}_emblem`, emblemGeo, matBrass);
      emblem.position.set(leafCenterX, L.leafH * 0.24, L.leafT * 0.5 - 0.002);
      shutterOff.add(emblem);
    }

    const activeStrapGeo = sgn > 0 ? strapGeoL : strapGeoR;
    for (const [hi, hy] of hingeOffsetsY.entries()) {
      const knuckle = makeMesh(`shutter_${tag}_knuckle_${hi + 1}`, knuckleGeo, matIron);
      knuckle.position.set(0, hy, 0);
      shutterOff.add(knuckle);

      const strapFront = makeMesh(`shutter_${tag}_strap_f_${hi + 1}`, activeStrapGeo, matIron);
      strapFront.position.set(0, hy, L.leafT * 0.5 + 0.003);
      shutterOff.add(strapFront);

      const strapBack = makeMesh(`shutter_${tag}_strap_b_${hi + 1}`, activeStrapGeo, matIron);
      strapBack.position.set(0, hy, -L.leafT * 0.5 - 0.003);
      shutterOff.add(strapBack);

      for (const [rIdx, frac] of [[1, 0.22], [2, 0.48]]) {
        const rv = makeMesh(`shutter_${tag}_rivet_${hi + 1}_${rIdx}`, rivetGeo, matBrass);
        rv.position.set(dirIn * (L.leafW * frac), hy, L.leafT * 0.5 + 0.011);
        shutterOff.add(rv);
      }
    }

    const handlePlate = makeMesh(`shutter_${tag}_handle_plate`, makeRoundedBox(0.032, 0.062, 0.012, 0.004, 1, 2.6), matIron);
    handlePlate.position.set(dirIn * (L.leafW - stileW * 0.55), -0.02, L.leafT * 0.5 + 0.004);
    shutterOff.add(handlePlate);

    const handleRing = makeMesh(`shutter_${tag}_handle_ring`, ringGeo, matBrass);
    handleRing.position.set(dirIn * (L.leafW - stileW * 0.55), -0.042, L.leafT * 0.5 + 0.018);
    handleRing.rotation.x = 0.22;
    shutterOff.add(handleRing);
  }

  strapGeoL.dispose();
  strapGeoR.dispose();
  knuckleGeo.dispose();
  rivetGeo.dispose();
  ringGeo.dispose();
  stileGeo.dispose();
  railGeo.dispose();
  louverGeo.dispose();
  battenGeo.dispose();
  emblemGeo.dispose();

  if (hasWindowBox) {
    const boxCenterY = L.winBotY - L.sillH - L.boxH * 0.5 - 0.022;
    const boxCenterZ = L.boxD * 0.5 + 0.025;
    const planterGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.028, L.boxH * 0.68, 0.010, { upAxis: '+y' });
    const planterMesh = markNamedPart(makeMesh('window_flower_box', planterGeo, matShutter));
    planterMesh.position.set(0, boxCenterY, boxCenterZ);
    animGroup.add(planterMesh);
    planterGeo.dispose();

    const soilGeo = makeRoundedBox(L.boxW - 0.06, 0.045, L.boxD - 0.06, 0.010, 1, 2.2);
    const soilMesh = makeMesh('planter_soil_bed', soilGeo, matSoil);
    soilMesh.position.set(0, boxCenterY + L.boxH * 0.24, boxCenterZ);
    animGroup.add(soilMesh);
    soilGeo.dispose();

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const bx = sgn * (L.boxW * 0.34);
      const bracketPts = [
        [bx, boxCenterY - L.boxH * 0.5 - 0.08, 0.015],
        [bx, boxCenterY - L.boxH * 0.5 - 0.03, boxCenterZ * 0.65],
        [bx, boxCenterY - L.boxH * 0.5 + 0.008, boxCenterZ + L.boxD * 0.34]
      ];
      const brGeo = makeTaperedTube(bracketPts, 0.014, 8, 6, { profile: 'strap', aspect: 1.4 });
      const brMesh = makeMesh(`planter_bracket_${tag}`, brGeo, matIron);
      animGroup.add(brMesh);
      brGeo.dispose();
    }

    const bushCoords = [
      [-L.boxW * 0.28, 0.078, 0.01],
      [0, 0.086, 0.018],
      [L.boxW * 0.28, 0.076, 0.008]
    ];
    for (let bi = 0; bi < bushCoords.length; bi++) {
      const [fx, rBush, fz] = bushCoords[bi];
      const bushGeo = makeSmoothBlob(rBush, {
        wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.4, scaleX: 1.28, scaleY: 0.82, scaleZ: 0.92, seed: 11 + bi * 5
      });
      const bush = makeMesh(`planter_foliage_${bi + 1}`, bushGeo, matFoliage);
      bush.position.set(fx, boxCenterY + L.boxH * 0.44, boxCenterZ + fz);
      animGroup.add(bush);
      bushGeo.dispose();
    }

    const rPetal = 0.030;
    const bloomGeo = makeFaceted(new THREE.IcosahedronGeometry(rPetal, 0));
    const bloomPositions = [
      [-L.boxW * 0.30, 0.06, 0.035],
      [-L.boxW * 0.12, 0.08, 0.048],
      [0.02, 0.09, 0.024],
      [L.boxW * 0.16, 0.07, 0.046],
      [L.boxW * 0.31, 0.055, 0.026]
    ];
    for (let i = 0; i < bloomPositions.length; i++) {
      const [px, py, pz] = bloomPositions[i];
      const bloom = makeMesh(`planter_blossom_${i + 1}`, bloomGeo, matBlossom);
      bloom.position.set(px, boxCenterY + L.boxH * 0.44 + py, boxCenterZ + pz);
      bloom.rotation.set(0.4 * i, 0.9 * i, 0.3 * i);
      animGroup.add(bloom);
    }
    bloomGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_planter_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#4A2F1B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 34px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('HARBOR VIEW', w * 0.5, h * 0.52, w - 44);
    }, { width: 256, height: 96, roughness: 0.45, metalness: 0.12 });

    mountSurfaceDecal('planter_front_plaque', planterMesh, matPlaqueDecal, [L.boxW * 0.42, L.boxH * 0.52], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045,
      parent: animGroup
    });
  }

  addSocket('window_sill', animGroup, [0, L.winBotY, L.sillD * 0.68], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.winW * 0.28, L.winBotY, L.sillD * 0.68], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.winW * 0.28, L.winBotY, L.sillD * 0.68], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(frameMesh, {
    name: 'col_window_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (doorLOffset) {
    addAutoCollider(doorLOffset, {
      name: 'col_shutter_l',
      type: 'box',
      parentNode: doorLOffset,
      layer: 'prop'
    });
  }
  if (doorROffset) {
    addAutoCollider(doorROffset, {
      name: 'col_shutter_r',
      type: 'box',
      parentNode: doorROffset,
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}