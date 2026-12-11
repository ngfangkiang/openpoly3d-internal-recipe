// Asset: painted_daruma_figure | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Description: A traditional Japanese painted Daruma figure with hollow core, stylized vinyl-chibi detailing, and custom hand-painted canvas facial decals.

export const meta = {
  id: 'painted_daruma_figure',
  name: 'Painted Daruma Figure',
  pack: 'feudal_japan',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'customizable_colorway', 'night_emissive'],
  sceneTags: ['japanese', 'daruma', 'painted', 'prop', 'shrine', 'culture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of Daruma head for stacking small visual effects or accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'victory_red',
      options: ['victory_red', 'fortune_gold', 'zen_white', 'shadow_black']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    figureHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.45,
      min: 0.35,
      max: 0.65,
      step: 0.05
    },
    hasDecorativePlinth: {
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
      min: 0.7,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Victory Red Daruma',
      values: { colorway: 'victory_red', accentColor: '', figureHeight: 0.45, hasDecorativePlinth: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Fortune Gold Daruma',
      values: { colorway: 'fortune_gold', accentColor: '', figureHeight: 0.35, hasDecorativePlinth: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Zen White Daruma',
      values: { colorway: 'zen_white', accentColor: '', figureHeight: 0.65, hasDecorativePlinth: true, nightMode: false, scale: 1.40 }
    },
    night_or_state: {
      label: 'Glowing Shadow Daruma',
      values: { colorway: 'shadow_black', accentColor: '#FF3B6B', figureHeight: 0.50, hasDecorativePlinth: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Victory Red Daruma',
      values: { colorway: 'victory_red', accentColor: '#00E5FF', figureHeight: 0.60, hasDecorativePlinth: true, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'japanese_tatami_mat',
    'shrine_wooden_bench',
    'stone_lantern_toro',
    'bamboo_water_fountain'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset, bakeConvexEdgeHighlight
  } = K;

  const colorway = pick(options.colorway, ['victory_red', 'fortune_gold', 'zen_white', 'shadow_black'], 'victory_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const figureHeight = clamp(options.figureHeight, 0.35, 0.65, 0.45);
  const hasDecorativePlinth = options.hasDecorativePlinth !== undefined ? Boolean(options.hasDecorativePlinth) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, figureHeight, hasDecorativePlinth, nightMode, scale: scaleVal
  });

  const PALETTES = {
    victory_red:  { body: '#C93B4B', faceBg: '#FFF6E5', beard: '#3A414A', gold: '#D4A24C', eyeGlow: '#FF9E2C' },
    fortune_gold: { body: '#D4A24C', faceBg: '#FFF6E5', beard: '#3A414A', gold: '#FFF6E5', eyeGlow: '#00E5FF' },
    zen_white:    { body: '#EEF5FB', faceBg: '#E2C285', beard: '#525964', gold: '#C93B4B', eyeGlow: '#FF3B6B' },
    shadow_black: { body: '#2E333B', faceBg: '#F4C6A8', beard: '#C93B4B', gold: '#D4A24C', eyeGlow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.victory_red;
  const glowHex = resolveHex(accentColor, pal.eyeGlow);

  const S = scaleVal;
  const totalH = figureHeight * S;
  const plinthH = 0.045 * S;
  const darumaH = totalH - (hasDecorativePlinth ? plinthH : 0);
  const darumaR = darumaH * 0.46;
  const L = strictLayout({ S, totalH, plinthH, darumaH, darumaR });

  const matBody = makeMat('mat_daruma_body', 'primary_surface', { color: pal.body, roughness: 0.42, metalness: 0.05 });
  const matFaceBg = makeMat('mat_daruma_face_bg', 'organic_skin', { color: pal.faceBg, roughness: 0.48, metalness: 0.02 });
  const matGold = makeMat('mat_daruma_gold', 'metal_hardware', { color: pal.gold, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
  const matPlinth = makeMat('mat_daruma_plinth', 'wood_natural', { color: '#4A3A2E', roughness: 0.72, metalness: 0.04 });
  const matEyeGlow = makeMat('mat_daruma_eye_glow', 'emissive_core', {
    color: glowHex, roughness: 0.15, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.victory_red;
    const gHex = rHex(applied.accentColor, p.eyeGlow);
    if (matByName.mat_daruma_body) matByName.mat_daruma_body.color.set(p.body);
    if (matByName.mat_daruma_face_bg) matByName.mat_daruma_face_bg.color.set(p.faceBg);
    if (matByName.mat_daruma_gold) matByName.mat_daruma_gold.color.set(p.gold);
    if (matByName.mat_daruma_eye_glow) {
      matByName.mat_daruma_eye_glow.color.set(gHex);
      setDayEmissive(matByName.mat_daruma_eye_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_daruma_eye_glow, gHex, 1.45);
    }
  });

  const baseGroup = makeOffsetGroup(animGroup, 'daruma_base_offset');

  if (hasDecorativePlinth) {
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.darumaR * 2.3, L.plinthH, L.darumaR * 2.3, 0.012 * S, { segments: 1, smoothness: 2.15 }));
    const plinthMesh = markNamedPart(makeMesh('daruma_plinth', plinthGeo, matPlinth));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    baseGroup.add(plinthMesh);
    plinthGeo.dispose();
  }

  const darumaPivot = makeOffsetGroup(baseGroup, 'daruma_figure_offset');
  const darumaY = hasDecorativePlinth ? L.plinthH : 0;
  darumaPivot.position.set(0, darumaY, 0);

  const steps = 18;
  const lathePoints = [];
  lathePoints.push(new THREE.Vector2(0, 0));
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const theta = t * Math.PI;
    const r = L.darumaR * Math.sin(theta) * (1.0 + 0.15 * (1.0 - t)); 
    const y = L.darumaH * t;
    lathePoints.push(new THREE.Vector2(r, y));
  }
  lathePoints.push(new THREE.Vector2(0, L.darumaH));

  const bodyGeo = makeLatheProfile(lathePoints, 24);
  const bodyMesh = markNamedPart(makeMesh('daruma_body_mesh', bodyGeo, matBody));
  darumaPivot.add(bodyMesh);
  bodyGeo.dispose();

  const faceW = L.darumaR * 1.25;
  const faceH = L.darumaH * 0.45;
  const faceD = L.darumaR * 0.22;
  const faceGeo = makeRoundedBox(faceW, faceH, faceD, 0.015 * S, {
    segments: 1, smoothness: 2.15, taper: 0.88, taperAnchor: 'bottom'
  });
  const faceMesh = markNamedPart(makeMesh('daruma_face_recess', faceGeo, matFaceBg));
  faceMesh.position.set(0, L.darumaH * 0.58, L.darumaR * 0.78);
  faceMesh.rotation.x = 0.08;
  darumaPivot.add(faceMesh);
  faceGeo.dispose();

  const matFacePaint = makeCanvasDecal('mat_daruma_face_paint', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);

    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 14;
    ctx2d.lineCap = 'round';

    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.15, h * 0.22);
    ctx2d.bezierCurveTo(w * 0.28, h * 0.08, w * 0.38, h * 0.15, w * 0.42, h * 0.32);
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.85, h * 0.22);
    ctx2d.bezierCurveTo(w * 0.72, h * 0.08, w * 0.62, h * 0.15, w * 0.58, h * 0.32);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 10;
    
    ctx2d.beginPath();
    ctx2d.arc(w * 0.28, h * 0.45, w * 0.12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.arc(w * 0.72, h * 0.45, w * 0.12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.stroke();

    ctx2d.fillStyle = '#3A414A';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.28, h * 0.45, w * 0.035, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 16;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.75);
    ctx2d.bezierCurveTo(w * 0.35, h * 0.62, w * 0.42, h * 0.85, w * 0.50, h * 0.68);
    ctx2d.bezierCurveTo(w * 0.58, h * 0.85, w * 0.65, h * 0.62, w * 0.78, h * 0.75);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(w * 0.46, h * 0.38, w * 0.08, h * 0.14);
  }, { width: 512, height: 512, roughness: 0.52, metalness: 0.02, transparent: true });

  mountSurfaceDecal('daruma_face_paint_decal', faceMesh, matFacePaint, [faceW * 0.94, faceH * 0.94], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    parent: darumaPivot
  });

  const eyeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.026 * S, 0.012 * S, 0.008 * S, 1, 2.8));
  const rEyeMesh = makeMesh('daruma_emissive_eye', eyeGeo, matEyeGlow, false);
  rEyeMesh.position.set(faceW * 0.22, L.darumaH * 0.58 + faceH * 0.05, L.darumaR * 0.78 + faceD * 0.52);
  rEyeMesh.rotation.x = 0.08;
  darumaPivot.add(rEyeMesh);
  eyeGeo.dispose();

  const goldCoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.11 * S, 0.012 * S, 0.014 * S, 1, 2.6));
  const goldCoin = markNamedPart(makeMesh('daruma_fortune_coin', goldCoinGeo, matGold));
  goldCoin.position.set(0, L.darumaH * 0.18, L.darumaR * 0.82);
  goldCoin.rotation.set(0.12, 0, 0);
  darumaPivot.add(goldCoin);
  goldCoinGeo.dispose();

  const matKanjIDecal = makeCanvasDecal('mat_daruma_kanji_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#3A414A';
    ctx2d.font = 'bold 88px Arial, sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('福', w * 0.5, h * 0.5, w * 0.85);
  }, { width: 256, height: 256, roughness: 0.44, metalness: 0.10, transparent: true });

  mountSurfaceDecal('daruma_gold_coin_crest', goldCoin, matKanjIDecal, [0.065 * S, 0.065 * S], {
    face: '+z',
    surfaceOffset: 0.006 * S,
    parent: darumaPivot
  });

  addSocket('top_stack', darumaPivot, [0, L.darumaH, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_daruma_body',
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