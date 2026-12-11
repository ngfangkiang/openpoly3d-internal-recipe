// Asset: telescoping_trekking_poles | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Pair of 3-stage telescoping trekking poles with cork handles, EVA choke grips, flip-lock cams, straps, baskets & carry clip.

export const meta = {
  id: 'telescoping_trekking_poles',
  name: 'Telescoping Trekking Poles',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'telescoping_mechanism', 'outdoor_gear', 'customizable_colorway'],
  sceneTags: ['camping', 'hiking', 'trekking', 'poles', 'outdoor', 'gear', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top compass pommel cap of the left trekking pole for status markers or clip-on trail lights',
    slot_1: 'Front carry-clip carabiner loop for hanging small outdoor charms, whistles, or key tags',
    slot_2: 'Right wrist-strap hang loop for clipping compact trail accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_coral',
      options: ['alpine_coral', 'forest_sage', 'glacier_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.22,
      min: 0.92,
      max: 1.42,
      step: 0.05
    },
    basketStyle: {
      type: 'select',
      group: 'structure',
      default: 'snow_basket',
      options: ['mud_basket', 'snow_basket', 'none']
    },
    hasCarryClip: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    extendAmount: {
      type: 'number',
      group: 'state',
      default: 0.75,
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
      label: 'Alpine Trail Pair',
      values: { colorway: 'alpine_coral', accentColor: '', poleHeight: 1.22, basketStyle: 'snow_basket', hasCarryClip: true, extendAmount: 0.75, nightMode: false }
    },
    compact_min: {
      label: 'Collapsed Pack Pair',
      values: { colorway: 'forest_sage', accentColor: '', poleHeight: 0.92, basketStyle: 'none', hasCarryClip: true, extendAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Summit Expedition Pair',
      values: { colorway: 'glacier_cobalt', accentColor: '', poleHeight: 1.42, basketStyle: 'snow_basket', hasCarryClip: false, extendAmount: 1.0, nightMode: false }
    },
    night_or_state: {
      label: 'Night Trail Reflective',
      values: { colorway: 'alpine_coral', accentColor: '#00E5FF', poleHeight: 1.22, basketStyle: 'mud_basket', hasCarryClip: true, extendAmount: 0.65, nightMode: true }
    },
    alt_silhouette: {
      label: 'Ultralight Mud Poles',
      values: { colorway: 'forest_sage', accentColor: '#FF9E2C', poleHeight: 1.12, basketStyle: 'mud_basket', hasCarryClip: false, extendAmount: 0.85, nightMode: false }
    }
  },
  relatedAssets: [
    'hiking_expedition_backpack',
    'camp_insulated_thermos',
    'folding_camp_lantern',
    'portable_trail_compass'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_coral', 'forest_sage', 'glacier_cobalt'], 'alpine_coral');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 0.92, 1.42, 1.22);
  const basketStyle = pick(options.basketStyle, ['mud_basket', 'snow_basket', 'none'], 'snow_basket');
  const hasCarryClip = options.hasCarryClip !== undefined ? Boolean(options.hasCarryClip) : true;
  const extendAmount = clamp(options.extendAmount, 0.0, 1.0, 0.75);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, poleHeight, basketStyle, hasCarryClip, extendAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    alpine_coral:   { shaft: '#D94E3B', clamp: '#D4A24C', strap: '#2F3640', clip: '#3A414A', glow: '#FF9E2C' },
    forest_sage:    { shaft: '#3B7A57', clamp: '#C89B4B', strap: '#4A3628', clip: '#353C38', glow: '#9BFF4A' },
    glacier_cobalt: { shaft: '#2F6FD6', clamp: '#D4A24C', strap: '#232B38', clip: '#323A46', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_coral;
  const glowHex = resolveHex(accentColor, pal.glow);

  const availSpan = poleHeight - 0.468;
  const upperShaftLen = availSpan * 0.34;
  const midSlideMax = availSpan * 0.33;
  const upperSlideMax = availSpan * 0.33;
  const lowerLen = midSlideMax + 0.12;
  const midLen = upperSlideMax + 0.12;
  const midSlideY = extendAmount * midSlideMax;
  const upperSlideY = extendAmount * upperSlideMax;
  const poleHalfSpacing = hasCarryClip ? 0.068 : 0.112;

  const L = strictLayout({
    poleHeight,
    poleHalfSpacing,
    tipH: 0.048,
    ferruleY0: 0.040,
    ferruleY1: 0.104,
    basketY: 0.094,
    rLower: 0.0115,
    rMid: 0.0150,
    rUpper: 0.0185,
    rFoam: 0.0228,
    rCorkBase: 0.0235,
    rCorkPeak: 0.0315,
    rPommel: 0.0295,
    rMudBasket: 0.042,
    rSnowBasket: 0.064,
    lowerBaseY: 0.095,
    lowerLen,
    midPivotY: 0.145,
    midSlideMax,
    midSlideY,
    midLen,
    upperPivotLocalY: 0.055,
    upperSlideMax,
    upperSlideY,
    upperShaftLen,
    foamLen: 0.095,
    corkLen: 0.145,
    pommelH: 0.028,
    clipWorldY: 0.145 + midSlideY + 0.055 + upperSlideY + upperShaftLen * 0.52,
    velcroWorldY: 0.122
  });

  const matShaft = makeMat('mat_pole_shaft', 'primary_surface', {
    color: pal.shaft, roughness: 0.34, metalness: 0.44, hdrMetalness: 0.78
  });
  const matCarbon = makeMat('mat_pole_carbon', 'secondary_trim', {
    color: '#2B313A', roughness: 0.44, metalness: 0.24, hdrMetalness: 0.50, microKind: 'carbon_weave'
  });
  const matCork = makeMat('mat_pole_cork', 'wood_natural', {
    color: '#C79664', roughness: 0.84, metalness: 0.02, microKind: 'cork'
  });
  const matFoam = makeMat('mat_pole_foam', 'secondary_trim', {
    color: '#2C3138', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matStrap = makeMat('mat_pole_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matClamp = makeMat('mat_pole_clamp', 'metal_hardware', {
    color: pal.clamp, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
  });
  const matHardware = makeMat('mat_pole_hardware', 'metal_hardware', {
    color: '#C4CFD9', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matClip = makeMat('mat_pole_clip', 'secondary_trim', {
    color: pal.clip, roughness: 0.62, metalness: 0.06, microKind: 'rubber'
  });
  const matReflective = makeMat('mat_pole_reflective', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_coral;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pole_shaft) matByName.mat_pole_shaft.color.set(p.shaft);
    if (matByName.mat_pole_clamp) matByName.mat_pole_clamp.color.set(p.clamp);
    if (matByName.mat_pole_strap) matByName.mat_pole_strap.color.set(p.strap);
    if (matByName.mat_pole_clip) matByName.mat_pole_clip.color.set(p.clip);
    if (matByName.mat_pole_reflective) {
      matByName.mat_pole_reflective.color.set(gHex);
      setDayEmissive(matByName.mat_pole_reflective, gHex, 0.14);
      setNightEmissive(matByName.mat_pole_reflective, gHex, 1.45);
    }
  });

  const rulerDecalMat = makeCanvasDecal('mat_pole_ruler_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 3;
    for (let i = 0; i < 9; i++) {
      const yy = 18 + i * 26;
      const major = i % 2 === 0;
      ctx2d.beginPath();
      ctx2d.moveTo(10, yy);
      ctx2d.lineTo(major ? 54 : 36, yy);
      ctx2d.stroke();
      if (major) {
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(`${135 - i * 5}`, 60, yy, w - 68);
      }
    }
  }, { width: 128, height: 256, roughness: 0.36, metalness: 0.20 });

  const brandDecalMat = makeCanvasDecal('mat_pole_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2128';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.clamp;
    ctx2d.fillRect(0, 0, w, 20);
    ctx2d.fillRect(0, h - 20, w, 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ALPINE 7075', w * 0.5, h * 0.44, w - 24);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('PRO TREK', w * 0.5, h * 0.68, w - 24);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.25 });

  const compassDecalMat = makeCanvasDecal('mat_pole_compass_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#1A2029';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.fillStyle = '#D94E3B';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - r * 0.68);
    ctx2d.lineTo(cx + r * 0.18, cy);
    ctx2d.lineTo(cx - r * 0.18, cy);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy + r * 0.68);
    ctx2d.lineTo(cx + r * 0.18, cy);
    ctx2d.lineTo(cx - r * 0.18, cy);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('N', cx, cy - r * 0.78, 36);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.20, metalness: 0.18 });

  const tipGeo = makeLatheProfile([
    [0, 0], [0.0045, 0.002], [0.0075, 0.018], [0.0115, 0.032], [0.0145, 0.036], [0.0145, L.tipH], [0, L.tipH]
  ], 14);
  const ferruleGeo = makeLatheProfile([
    [0, L.ferruleY0], [0.0165, L.ferruleY0 + 0.004], [0.0175, L.ferruleY0 + 0.022],
    [0.0155, L.ferruleY0 + 0.038], [0.0178, L.ferruleY0 + 0.052], [0.0142, L.ferruleY1], [0, L.ferruleY1]
  ], 14);
  const lowerShaftGeo = makeLatheProfile([
    [0, 0], [L.rLower, 0], [L.rLower, L.lowerLen], [0, L.lowerLen]
  ], 14);
  const midShaftGeo = makeLatheProfile([
    [0, 0], [L.rMid, 0], [L.rMid, L.midLen], [0, L.midLen]
  ], 14);
  const upperShaftGeo = makeLatheProfile([
    [0, 0], [L.rUpper, 0], [L.rUpper, L.upperShaftLen], [0, L.upperShaftLen]
  ], 16);

  const reflectiveBandGeo = makeLatheProfile([
    [0, 0], [L.rMid + 0.0028, 0], [L.rMid + 0.0028, 0.026], [0, 0.026]
  ], 16);

  const foamGripGeo = makeLatheProfile([
    [0, 0], [L.rUpper + 0.001, 0], [L.rFoam, 0.008], [L.rFoam - 0.0012, 0.028],
    [L.rFoam, 0.048], [L.rFoam - 0.0012, 0.068], [L.rFoam + 0.0005, L.foamLen - 0.006],
    [L.rUpper + 0.002, L.foamLen], [0, L.foamLen]
  ], 16);

  const transitionRingGeo = makeLatheProfile([
    [0, 0], [L.rCorkBase + 0.002, 0], [L.rCorkBase + 0.0038, 0.007], [L.rCorkBase + 0.002, 0.014], [0, 0.014]
  ], 16);

  const corkHandleGeo = makeLatheProfile([
    [0, 0],
    [L.rCorkBase, 0.004],
    [L.rCorkBase + 0.0025, L.corkLen * 0.16],
    [L.rCorkPeak, L.corkLen * 0.42],
    [L.rCorkPeak - 0.002, L.corkLen * 0.64],
    [L.rCorkBase + 0.0015, L.corkLen * 0.80],
    [L.rPommel + 0.001, L.corkLen * 0.94],
    [L.rPommel, L.corkLen],
    [0, L.corkLen]
  ], 18);

  const pommelCapGeo = makeLatheProfile([
    [0, 0],
    [L.rPommel + 0.0012, 0.003],
    [L.rPommel + 0.0018, L.pommelH * 0.48],
    [L.rPommel * 0.86, L.pommelH * 0.88],
    [L.rPommel * 0.72, L.pommelH],
    [0, L.pommelH]
  ], 18);

  const pommelGlowGeo = new THREE.TorusGeometry(L.rPommel * 0.84, 0.0036, 8, 20);

  const lowerClampBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rMid * 2.55, 0.042, L.rMid * 2.55, 0.008, 2, roleProfile.smoothness));
  const upperClampBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rUpper * 2.45, 0.046, L.rUpper * 2.45, 0.008, 2, roleProfile.smoothness));
  const camLeverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.008, -0.022], [0.012, -0.022], [0.018, -0.008], [0.016, 0.018], [0.004, 0.026], [-0.008, 0.016]
  ], 0.012, 0.003, { axis: 'z', cornerRadius: 0.004, bevelSegments: 2 }), 0.14);
  const thumbWheelGeo = makeLatheProfile([
    [0, -0.007], [0.0085, -0.007], [0.0095, -0.003], [0.0095, 0.003], [0.0085, 0.007], [0, 0.007]
  ], 12);

  let mudBasketGeo = null;
  let snowBasketGeo = null;
  if (basketStyle === 'mud_basket') {
    mudBasketGeo = makeLatheProfile([
      [0, -0.008], [0.018, -0.008], [L.rMudBasket, -0.003], [L.rMudBasket, 0.006],
      [L.rMudBasket * 0.78, 0.008], [0.019, 0.012], [0, 0.012]
    ], 18);
  } else if (basketStyle === 'snow_basket') {
    const snowPts = [];
    const lobes = 12;
    for (let i = 0; i < lobes; i++) {
      const ang = (i / lobes) * Math.PI * 2;
      const rad = i % 2 === 0 ? L.rSnowBasket : L.rSnowBasket * 0.78;
      snowPts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
    }
    snowBasketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(snowPts, 0.011, 0.003, {
      axis: 'y', cornerRadius: 0.007, bevelSegments: 2
    }), 0.10);
  }

  let leftPommelHost = null;
  let rightUpperHost = null;
  const pommelTopLocalY = L.upperShaftLen + L.foamLen + L.corkLen + L.pommelH;

  for (const [idx, side] of ['l', 'r'].entries()) {
    const sgn = idx === 0 ? -1 : 1;
    const px = sgn * L.poleHalfSpacing;

    const tipMesh = makeMesh(`pole_${side}_carbide_tip`, tipGeo, matHardware);
    tipMesh.position.set(px, 0, 0);
    animGroup.add(tipMesh);

    const ferruleMesh = makeMesh(`pole_${side}_ferrule`, ferruleGeo, matFoam);
    ferruleMesh.position.set(px, 0, 0);
    animGroup.add(ferruleMesh);

    if (basketStyle === 'mud_basket' && mudBasketGeo) {
      const bMesh = markNamedPart(makeMesh(`pole_${side}_mud_basket`, mudBasketGeo, matFoam));
      bMesh.position.set(px, L.basketY, 0);
      animGroup.add(bMesh);
      const ribGeo = makeRoundedBox(L.rMudBasket * 1.72, 0.007, 0.006, 0.002, 1, 2.4);
      for (let ri = 0; ri < 2; ri++) {
        const rib = makeMesh(`pole_${side}_mud_rib_${ri}`, ribGeo, matClip);
        rib.position.set(px, L.basketY + 0.006, 0);
        rib.rotation.y = ri * Math.PI * 0.5;
        animGroup.add(rib);
      }
      ribGeo.dispose();
    } else if (basketStyle === 'snow_basket' && snowBasketGeo) {
      const bMesh = markNamedPart(makeMesh(`pole_${side}_snow_basket`, snowBasketGeo, matFoam));
      bMesh.position.set(px, L.basketY, 0);
      animGroup.add(bMesh);
      const hubGeo = makeLatheProfile([[0, -0.010], [0.020, -0.010], [0.022, 0.010], [0.016, 0.016], [0, 0.016]], 14);
      const hub = makeMesh(`pole_${side}_snow_hub`, hubGeo, matClamp);
      hub.position.set(px, L.basketY + 0.004, 0);
      animGroup.add(hub);
      hubGeo.dispose();
    } else {
      const collarGeo = makeLatheProfile([[0, 0], [0.017, 0], [0.017, 0.014], [0, 0.014]], 14);
      const collar = makeMesh(`pole_${side}_bare_collar`, collarGeo, matClamp);
      collar.position.set(px, L.basketY - 0.004, 0);
      animGroup.add(collar);
      collarGeo.dispose();
    }

    const lowerShaft = markNamedPart(makeMesh(`pole_${side}_lower_shaft`, lowerShaftGeo, matCarbon));
    lowerShaft.position.set(px, L.lowerBaseY, 0);
    animGroup.add(lowerShaft);

    const midPivot = markNamedPart(mountPivotAtLocal(`mid_shaft_${side}_pivot`, animGroup, [px, L.midPivotY, 0], {
      role: 'telescoping_mid',
      kind: 'prismatic_slide',
      axes: ['y'],
      limitsMeters: { y: [0, L.midSlideMax] },
      defaultOpenRatio: extendAmount
    }));
    const midOffset = makeOffsetGroup(midPivot, `mid_shaft_${side}_offset`, { rot: [0, 0, 0], pos: [0, L.midSlideY, 0] });

    const lowClamp = makeMesh(`pole_${side}_lower_clamp`, lowerClampBodyGeo, matClip);
    lowClamp.position.set(0, 0.008, 0);
    midOffset.add(lowClamp);

    const lowLever = makeMesh(`pole_${side}_lower_lever`, camLeverGeo, matClamp);
    lowLever.position.set(sgn * (L.rMid + 0.014), 0.008, 0.004);
    lowLever.rotation.y = sgn > 0 ? 0 : Math.PI;
    midOffset.add(lowLever);

    const lowWheel = makeMesh(`pole_${side}_lower_wheel`, thumbWheelGeo, matHardware);
    lowWheel.rotation.z = Math.PI * 0.5;
    lowWheel.position.set(-sgn * (L.rMid + 0.014), 0.008, 0);
    midOffset.add(lowWheel);

    const midShaft = markNamedPart(makeMesh(`pole_${side}_mid_shaft`, midShaftGeo, matShaft));
    midShaft.position.set(0, 0.012, 0);
    midOffset.add(midShaft);

    const reflBand = makeMesh(`pole_${side}_reflective_band`, reflectiveBandGeo, matReflective, false);
    reflBand.position.set(0, L.midLen * 0.36, 0);
    midOffset.add(reflBand);

    mountSurfaceDecal(`pole_${side}_ruler_decal`, midShaft, rulerDecalMat, [0.022, Math.min(0.11, L.midLen * 0.50)], {
      face: '+z',
      offsetUV: [0, 0.015],
      surfaceOffset: 0.0035,
      conformToSurface: 'auto',
      parent: midOffset
    });

    const upperPivot = markNamedPart(mountPivotAtLocal(`upper_shaft_${side}_pivot`, midOffset, [0, L.upperPivotLocalY, 0], {
      role: 'telescoping_upper',
      kind: 'prismatic_slide',
      axes: ['y'],
      limitsMeters: { y: [0, L.upperSlideMax] },
      defaultOpenRatio: extendAmount
    }));
    const upperOffset = makeOffsetGroup(upperPivot, `upper_shaft_${side}_offset`, { rot: [0, 0, 0], pos: [0, L.upperSlideY, 0] });

    const upClamp = makeMesh(`pole_${side}_upper_clamp`, upperClampBodyGeo, matClip);
    upClamp.position.set(0, 0.008, 0);
    upperOffset.add(upClamp);

    const leverPivot = markNamedPart(mountPivotAtLocal(`lever_${side}_pivot`, upperOffset, [sgn * (L.rUpper + 0.012), 0.008, 0.006], {
      role: 'lock_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: sgn > 0 ? [-75, 0] : [0, 75] }
    }));
    const upLever = makeMesh(`pole_${side}_upper_lever`, camLeverGeo, matClamp);
    upLever.position.set(sgn * 0.005, 0, 0);
    upLever.rotation.y = sgn > 0 ? 0 : Math.PI;
    leverPivot.add(upLever);

    const upWheel = makeMesh(`pole_${side}_upper_wheel`, thumbWheelGeo, matHardware);
    upWheel.rotation.z = Math.PI * 0.5;
    upWheel.position.set(-sgn * (L.rUpper + 0.015), 0.008, 0);
    upperOffset.add(upWheel);

    const upperShaft = markNamedPart(makeMesh(`pole_${side}_upper_shaft`, upperShaftGeo, matShaft));
    upperShaft.position.set(0, 0.014, 0);
    upperOffset.add(upperShaft);

    mountSurfaceDecal(`pole_${side}_brand_front`, upperShaft, brandDecalMat, [0.032, Math.min(0.088, L.upperShaftLen * 0.45)], {
      face: '+z',
      offsetUV: [0, 0.008],
      surfaceOffset: 0.0038,
      conformToSurface: 'auto',
      parent: upperOffset
    });
    mountSurfaceDecal(`pole_${side}_brand_back`, upperShaft, brandDecalMat, [0.030, Math.min(0.080, L.upperShaftLen * 0.42)], {
      face: '-z',
      offsetUV: [0, 0.008],
      surfaceOffset: 0.0038,
      conformToSurface: 'auto',
      parent: upperOffset
    });

    const foamY = L.upperShaftLen;
    const foamMesh = markNamedPart(makeMesh(`pole_${side}_foam_grip`, foamGripGeo, matFoam));
    foamMesh.position.set(0, foamY, 0);
    upperOffset.add(foamMesh);

    const ringY = foamY + L.foamLen - 0.004;
    const transRing = makeMesh(`pole_${side}_grip_collar`, transitionRingGeo, matClamp);
    transRing.position.set(0, ringY, 0);
    upperOffset.add(transRing);

    const corkY = foamY + L.foamLen;
    const corkMesh = markNamedPart(makeMesh(`pole_${side}_cork_handle`, corkHandleGeo, matCork));
    corkMesh.position.set(0, corkY, 0);
    upperOffset.add(corkMesh);

    const pommelY = corkY + L.corkLen;
    const pommelCap = markNamedPart(makeMesh(`pole_${side}_pommel_cap`, pommelCapGeo, matClip));
    pommelCap.position.set(0, pommelY, 0);
    upperOffset.add(pommelCap);

    const pommelGlow = makeMesh(`pole_${side}_pommel_beacon`, pommelGlowGeo, matReflective, false);
    pommelGlow.rotation.x = Math.PI * 0.5;
    pommelGlow.position.set(0, pommelY + L.pommelH * 0.52, 0);
    upperOffset.add(pommelGlow);

    mountSurfaceDecal(`pole_${side}_compass_top`, pommelCap, compassDecalMat, [L.rPommel * 1.28, L.rPommel * 1.28], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.004,
      parent: upperOffset
    });

    const strapAnchorY = pommelY - 0.008;
    const strapPts = [
      [0, strapAnchorY, -L.rPommel * 0.72],
      [sgn * 0.022, strapAnchorY - 0.012, -L.rPommel - 0.024],
      [sgn * 0.044, strapAnchorY - 0.072, -0.056],
      [sgn * 0.036, strapAnchorY - 0.148, -0.048],
      [sgn * 0.010, strapAnchorY - 0.168, -0.036],
      [-sgn * 0.010, strapAnchorY - 0.118, -0.042],
      [0, strapAnchorY - 0.032, -L.rPommel * 0.88]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.011, 20, 8, { profile: 'strap', aspect: 0.24, normalHint: [sgn, 0, -1] });
    const strapMesh = markNamedPart(makeMesh(`pole_${side}_wrist_strap`, strapGeo, matStrap));
    upperOffset.add(strapMesh);
    strapGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020, 0.024, 0.012, 0.003, 1, 2.5));
    const buckleMesh = makeMesh(`pole_${side}_strap_buckle`, buckleGeo, matHardware);
    buckleMesh.position.set(sgn * 0.038, strapAnchorY - 0.058, -0.052);
    buckleMesh.rotation.set(0.18, sgn * 0.35, -sgn * 0.22);
    upperOffset.add(buckleMesh);
    buckleGeo.dispose();

    if (side === 'l') leftPommelHost = upperOffset;
    if (side === 'r') rightUpperHost = upperOffset;
  }

  tipGeo.dispose();
  ferruleGeo.dispose();
  lowerShaftGeo.dispose();
  midShaftGeo.dispose();
  upperShaftGeo.dispose();
  reflectiveBandGeo.dispose();
  foamGripGeo.dispose();
  transitionRingGeo.dispose();
  corkHandleGeo.dispose();
  pommelCapGeo.dispose();
  pommelGlowGeo.dispose();
  lowerClampBodyGeo.dispose();
  upperClampBodyGeo.dispose();
  camLeverGeo.dispose();
  thumbWheelGeo.dispose();
  if (mudBasketGeo) mudBasketGeo.dispose();
  if (snowBasketGeo) snowBasketGeo.dispose();

  let clipSocketY = L.clipWorldY - 0.055;
  if (hasCarryClip) {
    const clipW = L.poleHalfSpacing * 2 + L.rUpper * 2.4;
    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(clipW, 0.032, L.rUpper * 2.55, 0.009, 2, roleProfile.smoothness), 0.12);
    const clipMesh = markNamedPart(makeMesh('poles_carry_clip', clipGeo, matClip));
    clipMesh.position.set(0, L.clipWorldY, 0);
    animGroup.add(clipMesh);
    clipGeo.dispose();

    const carabinerLoopPts = [
      [0, L.clipWorldY + 0.004, L.rUpper * 1.25],
      [0.016, L.clipWorldY - 0.010, L.rUpper * 1.38],
      [0.018, L.clipWorldY - 0.052, L.rUpper * 1.42],
      [0, L.clipWorldY - 0.068, L.rUpper * 1.36],
      [-0.018, L.clipWorldY - 0.052, L.rUpper * 1.42],
      [-0.016, L.clipWorldY - 0.010, L.rUpper * 1.38]
    ];
    const carabinerGeo = makeTaperedTube(carabinerLoopPts, 0.0046, 20, 8, { closed: true });
    const carabinerMesh = markNamedPart(makeMesh('poles_carabiner', carabinerGeo, matClamp));
    animGroup.add(carabinerMesh);
    carabinerGeo.dispose();

    const gateGeo = makeLatheProfile([[0, -0.018], [0.0058, -0.018], [0.0058, 0.018], [0, 0.018]], 10);
    const gateMesh = makeMesh('poles_carabiner_gate', gateGeo, matHardware);
    gateMesh.position.set(0.017, L.clipWorldY - 0.031, L.rUpper * 1.40);
    animGroup.add(gateMesh);
    gateGeo.dispose();

    const bx = L.poleHalfSpacing + L.rLower + 0.005;
    const bz = L.rLower + 0.005;
    const velcroPts = [
      [-bx, L.velcroWorldY, -bz], [0, L.velcroWorldY, -bz * 1.15], [bx, L.velcroWorldY, -bz],
      [bx + 0.004, L.velcroWorldY, 0], [bx, L.velcroWorldY, bz],
      [0, L.velcroWorldY, bz * 1.15], [-bx, L.velcroWorldY, bz], [-bx - 0.004, L.velcroWorldY, 0]
    ];
    const velcroGeo = makeTaperedTube(velcroPts, 0.011, 24, 8, { closed: true, profile: 'strap', aspect: 0.28, normalHint: [0, 1, 0] });
    const velcroMesh = markNamedPart(makeMesh('poles_velcro_band', velcroGeo, matStrap));
    animGroup.add(velcroMesh);
    velcroGeo.dispose();
  }

  addSocket('top_stack', leftPommelHost || animGroup, [0, pommelTopLocalY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, clipSocketY, L.rUpper * 1.42], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', rightUpperHost || animGroup, [0.036, pommelTopLocalY - 0.165, -0.048], [0, Math.PI, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_trekking_poles',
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