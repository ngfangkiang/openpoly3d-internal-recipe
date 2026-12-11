// Asset: offset_steel_palette_knife | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Sculpted offset spring-steel painting knife with turned hardwood handle, stepped brass ferrule,
// cranked flat-bar tang, optional impasto paint load, and removable slate-and-cork studio rest.

export const meta = {
  id: 'offset_steel_palette_knife',
  name: 'Offset Steel Palette Knife',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_tool', 'customizable_colorway'],
  sceneTags: ['art', 'studio', 'painting', 'palette_knife', 'craft', 'tool', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    grip: 'Ergonomic handle belly grip anchor for artisan characters or display stands',
    tip_fx: 'Flexible trowel blade tip anchor for paint trail or status markers',
    top_stack: 'Upper reference anchor above the knife ferrule for UI labels or studio tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'ebony_chrome', 'birch_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bladeLength: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.26,
      max: 0.48,
      step: 0.04
    },
    hasStudioRest: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPaintLoad: {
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
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Atelier Walnut & Brass',
      values: { colorway: 'walnut_brass', accentColor: '', bladeLength: 0.36, hasStudioRest: true, hasPaintLoad: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Detail Trowel Knife',
      values: { colorway: 'ebony_chrome', accentColor: '', bladeLength: 0.26, hasStudioRest: false, hasPaintLoad: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Master Impasto Spatula',
      values: { colorway: 'birch_copper', accentColor: '', bladeLength: 0.48, hasStudioRest: true, hasPaintLoad: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Studio Bench',
      values: { colorway: 'ebony_chrome', accentColor: '#00E5FF', bladeLength: 0.36, hasStudioRest: true, hasPaintLoad: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Loose Loaded Blade',
      values: { colorway: 'birch_copper', accentColor: '#FF9E2C', bladeLength: 0.42, hasStudioRest: false, hasPaintLoad: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_thumb_palette',
    'oil_paint_tube_set',
    'tabletop_beech_easel',
    'ceramic_brush_washer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountOnBounds,
    makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeRoundedBox, makeRecessedPanel, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'ebony_chrome', 'birch_copper'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bladeLength = clamp(options.bladeLength, 0.26, 0.48, 0.36);
  const hasStudioRest = options.hasStudioRest !== undefined ? Boolean(options.hasStudioRest) : true;
  const hasPaintLoad = options.hasPaintLoad !== undefined ? Boolean(options.hasPaintLoad) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, bladeLength, hasStudioRest, hasPaintLoad, nightMode, scale: scaleVal
  });

  const PALETTES = {
    walnut_brass: {
      wood: '#7C4D2B', ferrule: '#D4A24C', steel: '#C2CDD8', darkSteel: '#464F5B',
      slate: '#3B424D', cork: '#B8895A', rubber: '#252930',
      paint: '#D6453A', paintHi: '#FF9E2C', glow: '#FF9E2C'
    },
    ebony_chrome: {
      wood: '#332F34', ferrule: '#BCC6D2', steel: '#D0DAE4', darkSteel: '#3A414A',
      slate: '#2E343E', cork: '#9E7854', rubber: '#1F2329',
      paint: '#2F6FD6', paintHi: '#58C4FF', glow: '#00E5FF'
    },
    birch_copper: {
      wood: '#C89B6E', ferrule: '#C97A4B', steel: '#BFCAD4', darkSteel: '#4C4642',
      slate: '#474340', cork: '#C49566', rubber: '#2B2826',
      paint: '#3B8C5A', paintHi: '#9EE493', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const accentHex = resolveHex(accentColor, pal.paint);
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const handleLen = 0.36 * S;
  const ferruleLen = 0.068 * S;
  const neckRunX = 0.115 * S;
  const bladeLen = bladeLength * S;
  const bladeW = 0.112 * S;
  const bladeThick = 0.011 * S;
  const offsetDrop = 0.058 * S;
  const bladeY = 0.016 * S;
  const handleY = bladeY + offsetDrop;
  const totalLen = handleLen + ferruleLen + neckRunX + bladeLen;
  const handleTailX = -totalLen * 0.5;
  const ferruleStartX = handleTailX + handleLen;
  const ferruleEndX = ferruleStartX + ferruleLen;
  const bladeStartX = ferruleEndX + neckRunX;
  const bladeTipX = bladeStartX + bladeLen;
  const handleCenterX = handleTailX + handleLen * 0.44;
  const rHandleBelly = 0.036 * S;
  const rHandleWaist = 0.023 * S;
  const rHandleShoulder = 0.027 * S;
  const rFerruleRear = 0.029 * S;
  const rFerruleFront = 0.017 * S;
  const rRivet = 0.0075 * S;
  const restW = 0.18 * S;
  const restD = 0.145 * S;
  const restFootH = 0.008 * S;
  const restBodyH = Math.max(0.028 * S, (handleY - rHandleBelly) - restFootH + 0.006 * S);

  const L = strictLayout({
    S, handleLen, ferruleLen, neckRunX, bladeLen, bladeW, bladeThick, offsetDrop,
    bladeY, handleY, totalLen, handleTailX, ferruleStartX, ferruleEndX,
    bladeStartX, bladeTipX, handleCenterX,
    rHandleBelly, rHandleWaist, rHandleShoulder, rFerruleRear, rFerruleFront, rRivet,
    restW, restD, restFootH, restBodyH
  });

  const matWood = makeMat('mat_knife_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matFerrule = makeMat('mat_knife_ferrule', 'metal_hardware', {
    color: pal.ferrule, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_knife_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.94
  });
  const matDarkSteel = makeMat('mat_knife_dark_steel', 'metal_hardware', {
    color: pal.darkSteel, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matSlate = makeMat('mat_rest_slate', 'stone_mineral', {
    color: pal.slate, roughness: 0.88, metalness: 0.02, microKind: 'stone'
  });
  const matCork = makeMat('mat_rest_cork', 'secondary_trim', {
    color: pal.cork, roughness: 0.84, metalness: 0.02, microKind: 'cork'
  });
  const matRubber = makeMat('mat_rest_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matPaint = makeMat('mat_paint_impasto', 'primary_surface', {
    color: accentHex, roughness: 0.14, metalness: 0.04, clearcoat: 0.72, hdrClearcoat: 0.82
  });
  const matPaintHi = makeMat('mat_paint_highlight', 'cloth_accent', {
    color: pal.paintHi, roughness: 0.18, metalness: 0.04, clearcoat: 0.65
  });
  const matGlow = makeMat('mat_accent_inlay', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const aHex = rHex(applied.accentColor, p.paint);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_knife_wood) matByName.mat_knife_wood.color.set(p.wood);
    if (matByName.mat_knife_ferrule) matByName.mat_knife_ferrule.color.set(p.ferrule);
    if (matByName.mat_knife_steel) matByName.mat_knife_steel.color.set(p.steel);
    if (matByName.mat_knife_dark_steel) matByName.mat_knife_dark_steel.color.set(p.darkSteel);
    if (matByName.mat_rest_slate) matByName.mat_rest_slate.color.set(p.slate);
    if (matByName.mat_rest_cork) matByName.mat_rest_cork.color.set(p.cork);
    if (matByName.mat_paint_impasto) matByName.mat_paint_impasto.color.set(aHex);
    if (matByName.mat_paint_highlight) matByName.mat_paint_highlight.color.set(p.paintHi);
    if (matByName.mat_accent_inlay) {
      matByName.mat_accent_inlay.color.set(gHex);
      setDayEmissive(matByName.mat_accent_inlay, gHex, 0.16);
      setNightEmissive(matByName.mat_accent_inlay, gHex, 1.40);
    }
  });

  // 1. Turned Ergonomic Hardwood Handle (+Y lathe rotated -90deg Z -> +X)
  const handlePts = [
    [0, 0],
    [0.015 * S, 0.004 * S],
    [0.025 * S, 0.022 * S],
    [0.032 * S, 0.065 * S],
    [L.rHandleBelly, L.handleLen * 0.34],
    [L.rHandleBelly * 0.96, L.handleLen * 0.50],
    [L.rHandleWaist * 1.10, L.handleLen * 0.70],
    [L.rHandleWaist, L.handleLen * 0.82],
    [L.rHandleShoulder, L.handleLen * 0.94],
    [L.rHandleShoulder * 0.92, L.handleLen + 0.010 * S],
    [0, L.handleLen + 0.010 * S]
  ];
  const handleGeo = makeLatheProfile(handlePts, 24, [1.0, 1.0, 0.86], 42);
  const handleMesh = markNamedPart(makeMesh('knife_handle_body', handleGeo, matWood));
  handleMesh.rotation.z = -Math.PI * 0.5;
  handleMesh.position.set(L.handleTailX, L.handleY, 0);
  animGroup.add(handleMesh);
  handleGeo.dispose();

  // Brass Butt Cap & Hanging Eyelet
  const capPts = [
    [0, -0.012 * S],
    [0.013 * S, -0.009 * S],
    [0.020 * S, 0.004 * S],
    [0.022 * S, 0.014 * S],
    [0, 0.014 * S]
  ];
  const capGeo = makeLatheProfile(capPts, 20, [1.0, 1.0, 0.88], 35);
  const capMesh = markNamedPart(makeMesh('knife_handle_butt_cap', capGeo, matFerrule));
  capMesh.rotation.z = -Math.PI * 0.5;
  capMesh.position.set(L.handleTailX, L.handleY, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const eyeletGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 8, 16);
  const eyeletMesh = markNamedPart(makeMesh('knife_handle_eyelet', eyeletGeo, matFerrule));
  eyeletMesh.rotation.x = Math.PI * 0.5;
  eyeletMesh.position.set(L.handleTailX - 0.022 * S, L.handleY, 0);
  animGroup.add(eyeletMesh);
  eyeletGeo.dispose();

  // Dual Brass Grip Trim Rings & Tang Rivets
  const ringGeo = new THREE.TorusGeometry(L.rHandleWaist * 1.04, 0.0038 * S, 8, 20);
  for (const [ri, rx] of [[1, L.handleTailX + L.handleLen * 0.77], [2, L.handleTailX + L.handleLen * 0.85]]) {
    const ring = makeMesh(`knife_handle_grip_ring_${ri}`, ringGeo, matFerrule);
    ring.rotation.y = Math.PI * 0.5;
    ring.scale.set(0.88, 1.0, 1.0);
    ring.position.set(rx, L.handleY, 0);
    animGroup.add(ring);
  }
  ringGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const [pi, px] of [[1, L.handleTailX + L.handleLen * 0.62], [2, L.handleTailX + L.handleLen * 0.90]]) {
    const rAtPin = pi === 1 ? L.rHandleBelly * 0.82 : L.rHandleShoulder * 0.88;
    for (const sz of [-1, 1]) {
      const riv = makeMesh(`knife_handle_rivet_${pi}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matFerrule);
      riv.position.set(px, L.handleY, sz * (rAtPin * 0.86));
      animGroup.add(riv);
    }
  }
  rivetGeo.dispose();

  // 2. Stepped Brass Ferrule Collar + Crimp Studs + Luminous Index Pip
  const ferrulePts = [
    [0, -0.010 * S],
    [L.rFerruleRear * 1.06, -0.008 * S],
    [L.rFerruleRear * 1.08, 0.006 * S],
    [L.rFerruleRear, 0.012 * S],
    [L.rFerruleRear * 0.92, L.ferruleLen * 0.48],
    [L.rFerruleFront * 1.24, L.ferruleLen * 0.74],
    [L.rFerruleFront * 1.15, L.ferruleLen * 0.90],
    [L.rFerruleFront, L.ferruleLen],
    [0, L.ferruleLen]
  ];
  const ferruleGeo = makeLatheProfile(ferrulePts, 22, [1.0, 1.0, 0.88], 35);
  const ferruleMesh = markNamedPart(makeMesh('knife_ferrule_collar', ferruleGeo, matFerrule));
  ferruleMesh.rotation.z = -Math.PI * 0.5;
  ferruleMesh.position.set(L.ferruleStartX, L.handleY, 0);
  animGroup.add(ferruleMesh);
  ferruleGeo.dispose();

  const beadGeo = new THREE.TorusGeometry(L.rFerruleFront * 1.06, 0.0042 * S, 8, 18);
  const beadMesh = makeMesh('knife_ferrule_bead', beadGeo, matDarkSteel);
  beadMesh.rotation.y = Math.PI * 0.5;
  beadMesh.scale.set(0.88, 1.0, 1.0);
  beadMesh.position.set(L.ferruleEndX - 0.004 * S, L.handleY, 0);
  animGroup.add(beadMesh);
  beadGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  const pipMesh = markNamedPart(makeMesh('knife_ferrule_index_pip', studGeo, matGlow, false));
  pipMesh.position.set(L.ferruleStartX + L.ferruleLen * 0.36, L.handleY + L.rFerruleRear * 0.96, 0);
  animGroup.add(pipMesh);
  for (const sz of [-1, 1]) {
    const fStud = makeMesh(`knife_ferrule_stud_${sz > 0 ? 'f' : 'b'}`, studGeo, matDarkSteel);
    fStud.position.set(L.ferruleStartX + L.ferruleLen * 0.36, L.handleY, sz * (L.rFerruleRear * 0.84));
    animGroup.add(fStud);
  }
  studGeo.dispose();

  // 3. Cranked Offset Forged Steel Tang & Swan-Neck
  const neckPts = [
    [L.ferruleEndX - 0.014 * S, L.handleY, 0],
    [L.ferruleEndX + L.neckRunX * 0.24, L.handleY, 0],
    [L.ferruleEndX + L.neckRunX * 0.52, L.handleY - L.offsetDrop * 0.52, 0],
    [L.ferruleEndX + L.neckRunX * 0.78, L.bladeY + 0.003 * S, 0],
    [L.bladeStartX + 0.032 * S, L.bladeY + 0.002 * S, 0]
  ];
  const neckRadii = [0.014 * S, 0.0135 * S, 0.0125 * S, 0.012 * S, 0.011 * S];
  const neckGeo = bakeConvexEdgeHighlight(makeTaperedTube(neckPts, neckRadii, 22, 12, {
    profile: 'rect', aspect: 0.44, normalHint: [0, 1, 0], capEnds: true
  }), 0.14);
  const neckMesh = markNamedPart(makeMesh('knife_offset_neck', neckGeo, matSteel));
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.016 * S, 0.032 * S, 0.005 * S, 2, 2.5));
  const gussetMesh = makeMesh('knife_neck_gusset', gussetGeo, matDarkSteel);
  gussetMesh.position.set(L.ferruleEndX + L.neckRunX * 0.22, L.handleY - 0.002 * S, 0);
  animGroup.add(gussetMesh);
  gussetGeo.dispose();

  const heelBolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.bladeThick * 1.48, 0.038 * S, 0.005 * S, 2, 2.5));
  const heelBolster = markNamedPart(makeMesh('knife_heel_bolster', heelBolsterGeo, matDarkSteel));
  heelBolster.position.set(L.bladeStartX + 0.018 * S, L.bladeY + 0.002 * S, 0);
  animGroup.add(heelBolster);
  heelBolsterGeo.dispose();

  // 4. Tapered Flexible Spring-Steel Diamond Trowel Blade
  const hw = L.bladeW * 0.5;
  const bladePts2D = [
    [0.0, -0.016 * S],
    [L.bladeLen * 0.14, -hw * 0.82],
    [L.bladeLen * 0.30, -hw],
    [L.bladeLen * 0.62, -hw * 0.72],
    [L.bladeLen * 0.90, -hw * 0.28],
    [L.bladeLen, 0.0],
    [L.bladeLen * 0.90, hw * 0.28],
    [L.bladeLen * 0.62, hw * 0.72],
    [L.bladeLen * 0.30, hw],
    [L.bladeLen * 0.14, hw * 0.82],
    [0.0, 0.016 * S]
  ];
  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts2D, L.bladeThick, 0.0032 * S, {
    axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 2
  }), 0.16);
  const bladeMesh = markNamedPart(makeMesh('knife_blade_main', bladeGeo, matSteel));
  bladeMesh.position.set(L.bladeStartX, L.bladeY, 0);
  animGroup.add(bladeMesh);
  bladeGeo.dispose();

  // Upper & Underside Forged Taper Spines (back_34 & top_down structural craft)
  const spinePts2D = [
    [0.008 * S, -0.014 * S],
    [L.bladeLen * 0.38, -0.005 * S],
    [L.bladeLen * 0.56, 0.0],
    [L.bladeLen * 0.38, 0.005 * S],
    [0.008 * S, 0.014 * S]
  ];
  const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spinePts2D, 0.0055 * S, 0.0018 * S, {
    axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 2
  }), 0.12);
  const spineTop = makeMesh('knife_blade_spine_top', spineGeo, matSteel);
  spineTop.position.set(L.bladeStartX, L.bladeY + L.bladeThick * 0.42, 0);
  const spineBot = makeMesh('knife_blade_spine_bot', spineGeo, matDarkSteel);
  spineBot.position.set(L.bladeStartX, L.bladeY - L.bladeThick * 0.42, 0);
  animGroup.add(spineTop, spineBot);
  spineGeo.dispose();

  // Etched Steel Maker's Hallmark Decal on Blade Heel (+Y face)
  const matHallmark = makeCanvasDecal('mat_blade_hallmark_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(42, 50, 62, 0.85)';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = 'rgba(34, 42, 54, 0.90)';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('INOX · NO.12', w * 0.5, h * 0.40, w - 40);
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('SPRING STEEL', w * 0.5, h * 0.72, w - 44);
  }, { width: 320, height: 140, roughness: 0.34, metalness: 0.45 });
  mountSurfaceDecal('knife_blade_hallmark', bladeMesh, matHallmark, [0.095 * S, 0.042 * S], {
    face: '+y',
    offsetUV: [-L.bladeLen * 0.18, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Optional Sculptural Impasto Oil-Paint Load on Blade Tip
  if (hasPaintLoad) {
    const paintX = L.bladeStartX + L.bladeLen * 0.68;
    const paintY = L.bladeY + L.bladeThick * 0.46;

    const dollopGeo = makeSmoothBlob(0.028 * S, {
      wSeg: 14, hSeg: 10, amp: 0.14, freq: 3.2, scaleX: 1.55, scaleY: 0.44, scaleZ: 0.92, seed: 11
    });
    const dollopMesh = markNamedPart(makeMesh('knife_paint_dollop', dollopGeo, matPaint));
    dollopMesh.position.set(paintX, paintY + 0.006 * S, 0.004 * S);
    animGroup.add(dollopMesh);
    dollopGeo.dispose();

    const swirlPts = [
      [paintX - 0.055 * S, paintY + 0.002 * S, -0.008 * S],
      [paintX - 0.015 * S, paintY + 0.014 * S, 0.006 * S],
      [paintX + 0.026 * S, paintY + 0.012 * S, -0.004 * S],
      [paintX + 0.052 * S, paintY + 0.003 * S, 0.002 * S]
    ];
    const swirlGeo = makeTaperedTube(swirlPts, [0.005 * S, 0.012 * S, 0.010 * S, 0.004 * S], 16, 10, {
      profile: 'ribbon', aspect: 0.42, normalHint: [0, 1, 0], capEnds: true
    });
    const swirlMesh = makeMesh('knife_paint_swirl', swirlGeo, matPaintHi);
    animGroup.add(swirlMesh);
    swirlGeo.dispose();

    const smearGeo = makeSmoothBlob(0.013 * S, {
      wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.5, scaleX: 2.1, scaleY: 0.30, scaleZ: 0.56, seed: 23
    });
    const smearMesh = makeMesh('knife_paint_edge_smear', smearGeo, matPaint);
    smearMesh.position.set(paintX + 0.018 * S, paintY + 0.002 * S, L.bladeW * 0.24);
    animGroup.add(smearMesh);
    smearGeo.dispose();
  }

  // 6. Optional Artisan Slate & Cork Studio Knife Rest
  if (hasStudioRest) {
    const restBaseY = L.restFootH + L.restBodyH * 0.5;
    const restBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.restW, L.restBodyH, L.restD, 0.012 * S, 2, roleProfile.smoothness));
    const restBase = markNamedPart(makeMesh('rest_slate_base', restBaseGeo, matSlate));
    restBase.position.set(L.handleCenterX, restBaseY, 0);
    animGroup.add(restBase);
    restBaseGeo.dispose();

    const footGeo = makeRoundedBox(0.032 * S, L.restFootH, 0.032 * S, 0.004 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`rest_rubber_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        foot.position.set(L.handleCenterX + sx * (L.restW * 0.36), L.restFootH * 0.5, sz * (L.restD * 0.34));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const restTopY = L.restFootH + L.restBodyH;
    const corkPadGeo = makeRoundedBox(L.restW * 0.86, 0.009 * S, L.restD * 0.78, 0.004 * S, 2, 2.4);
    const corkPad = makeMesh('rest_cork_pad', corkPadGeo, matCork);
    corkPad.position.set(L.handleCenterX, restTopY + 0.002 * S, 0);
    animGroup.add(corkPad);
    corkPadGeo.dispose();

    const cheekH = 0.030 * S;
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.restW * 0.72, cheekH, 0.022 * S, 0.007 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
      const cheek = makeMesh(`rest_cradle_cheek_${sz > 0 ? 'f' : 'b'}`, cheekGeo, matFerrule);
      cheek.position.set(L.handleCenterX, restTopY + cheekH * 0.36, sz * (L.rHandleBelly * 0.92 + 0.011 * S));
      animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.024 * S, 0.014 * S, 0.004 * S, 2, 2.5));
    const plaqueBezel = markNamedPart(makeMesh('rest_plaque_bezel', plaqueBezelGeo, matFerrule));
    mountOnBounds(plaqueBezel, restBase, '+z', 0.005 * S, [0, 0, 0], animGroup);
    plaqueBezelGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_rest_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1C2026';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.ferrule;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#F4EFE6';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ATELIER NO.12', w * 0.5, h * 0.52, w - 36);
    }, {
      width: 512, height: 112, roughness: 0.30, metalness: 0.25,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
      nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    mountSurfaceDecal('rest_plaque_face', plaqueBezel, matPlaque, [0.102 * S, 0.018 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearGrooveGeo = makeRecessedPanel(L.restW * 0.68, L.restBodyH * 0.62, 0.016 * S, 0.012 * S, 0.009 * S, 0.003 * S);
    const rearGroove = makeMesh('rest_rear_groove', rearGrooveGeo, matDarkSteel);
    rearGroove.rotation.y = Math.PI;
    rearGroove.position.set(L.handleCenterX, restBaseY, -L.restD * 0.5 + 0.006 * S);
    animGroup.add(rearGroove);
    rearGrooveGeo.dispose();

    const pinGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const pin = makeMesh(`rest_brass_pin_${sx > 0 ? 'l' : 'r'}`, pinGeo, matFerrule);
      pin.position.set(L.handleCenterX + sx * (L.restW * 0.40), restBaseY, -L.restD * 0.5 - 0.001 * S);
      animGroup.add(pin);
    }
    pinGeo.dispose();
  }

  addSocket('grip', animGroup, [L.handleCenterX, L.handleY, 0], [0, 0, 0], { provides: 'tool' });
  addSocket('tip_fx', animGroup, [L.bladeTipX, L.bladeY, 0], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_status'] });
  addSocket('top_stack', animGroup, [L.ferruleStartX + L.ferruleLen * 0.5, L.handleY + L.rFerruleRear + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_palette_knife_main',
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