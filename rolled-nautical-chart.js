// Asset: rolled_nautical_chart | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Rolled nautical chart scroll with unrolled 512px map flap, brass-bound leather sleeve, wax seal, skinned ribbon tail, and compass clasp.
export const meta = {
  id: 'rolled_nautical_chart',
  name: 'Rolled Nautical Chart',
  pack: 'loot_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'quest_map', 'tabletop_prop', 'customizable_colorway'],
  sceneTags: ['nautical', 'chart', 'map', 'scroll', 'pirate', 'loot', 'pickup', 'navigation', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup anchor for collectible nautical chart scroll',
    wax_seal_fx: 'Compass medallion focal anchor for subtle quest glint or arcane waypoint VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_admiralty',
      options: ['royal_admiralty', 'weathered_pirate', 'arcane_astral']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chartLength: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.70,
      step: 0.04
    },
    hasLeatherCase: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWaxSealAndCompass: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Admiralty Chart',
      values: { colorway: 'royal_admiralty', accentColor: '', chartLength: 0.56, hasLeatherCase: true, hasWaxSealAndCompass: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Smuggler Scroll',
      values: { colorway: 'weathered_pirate', accentColor: '', chartLength: 0.42, hasLeatherCase: false, hasWaxSealAndCompass: true, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Captain Atlas Roll',
      values: { colorway: 'royal_admiralty', accentColor: '', chartLength: 0.70, hasLeatherCase: true, hasWaxSealAndCompass: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Luminous Astral Sea Chart',
      values: { colorway: 'arcane_astral', accentColor: '#00E5FF', chartLength: 0.58, hasLeatherCase: true, hasWaxSealAndCompass: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Unsealed Treasure Map',
      values: { colorway: 'weathered_pirate', accentColor: '#FF9E2C', chartLength: 0.62, hasLeatherCase: false, hasWaxSealAndCompass: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_ship_compass',
    'captain_spyglass',
    'stylized_treasure_chest',
    'wax_sealed_logbook'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferPropVfxRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude,
    makeRoundedBox, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    makeSkinnedTube, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_admiralty', 'weathered_pirate', 'arcane_astral'], 'royal_admiralty');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chartLength = clamp(options.chartLength, 0.42, 0.70, 0.56);
  const hasLeatherCase = options.hasLeatherCase !== undefined ? Boolean(options.hasLeatherCase) : true;
  const hasWaxSealAndCompass = options.hasWaxSealAndCompass !== undefined ? Boolean(options.hasWaxSealAndCompass) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, chartLength, hasLeatherCase, hasWaxSealAndCompass, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: colorway === 'arcane_astral' ? 'legendary' : colorway === 'royal_admiralty' ? 'epic' : 'rare'
  });

  const PALETTES = {
    royal_admiralty: {
      parchment: '#F3E3C2',
      parchmentDark: '#DFC597',
      leather: '#274060',
      wood: '#6E4726',
      brass: '#D4A24C',
      ribbon: '#B8323F',
      wax: '#C93B4B',
      gem: '#FF9E2C',
      ink: '#3C2A1E',
      route: '#B8323F'
    },
    weathered_pirate: {
      parchment: '#E6CF9E',
      parchmentDark: '#C9AA74',
      leather: '#5A3A22',
      wood: '#563820',
      brass: '#C59646',
      ribbon: '#8F3A2B',
      wax: '#9E2A2B',
      gem: '#FF9E2C',
      ink: '#3A2618',
      route: '#9E2A2B'
    },
    arcane_astral: {
      parchment: '#E8E3D5',
      parchmentDark: '#C7C1B2',
      leather: '#2E2B4F',
      wood: '#44364A',
      brass: '#D8B464',
      ribbon: '#3B5CC9',
      wax: '#6E3BC9',
      gem: '#00E5FF',
      ink: '#1F2A44',
      route: '#00B8D4'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_admiralty;
  const gemHex = resolveHex(accentColor, pal.gem);

  const rollLen = chartLength * S;
  const halfLen = rollLen * 0.5;
  const rRoll = 0.068 * S;
  const rDowel = 0.017 * S;
  const cradleLift = hasLeatherCase ? 0.024 * S : 0.008 * S;
  const rollY = rRoll + cradleLift;
  const flapW = rollLen * 0.78;
  const flapDepth = 0.255 * S;
  const rCompass = 0.036 * S;
  const rSeal = 0.030 * S;
  const rWeight = 0.022 * S;

  const L = strictLayout({
    S, rollLen, halfLen, rRoll, rDowel, cradleLift, rollY,
    flapW, flapDepth, rCompass, rSeal, rWeight,
    hasLeatherCase: hasLeatherCase ? 1 : 0,
    hasWaxSealAndCompass: hasWaxSealAndCompass ? 1 : 0
  });

  const matParchment = makeMat('mat_chart_parchment', 'primary_surface', {
    color: pal.parchment, roughness: 0.84, metalness: 0.0,
    microKind: 'cloth_fold', aoMode: 'warm', weathering: roleProfile.weatheringPreset
  });
  const matParchmentEdge = makeMat('mat_chart_parchment_edge', 'primary_surface', {
    color: pal.parchmentDark, roughness: 0.86, metalness: 0.0,
    microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matLeather = makeMat('mat_chart_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.72, metalness: 0.03,
    microKind: 'leather', weathering: 'subtle'
  });
  const matWood = makeMat('mat_chart_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matBrass = makeMat('mat_chart_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRibbon = makeMat('mat_chart_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.62, metalness: 0.04, microKind: 'cloth'
  });
  const matWax = makeMat('mat_chart_wax', 'organic_skin', {
    color: pal.wax, roughness: 0.42, metalness: 0.04, aoMode: 'warm'
  });
  const matGlass = makeMat('mat_chart_glass', 'glass_clear', {
    color: '#D8F3FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
  });
  const matGem = makeMat('mat_chart_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.14,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.38 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.38,
    nightUseAccent: true
  });

  const matMapDecal = makeCanvasDecal('mat_chart_map_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.parchment;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);

    for (let x = 40; x < w - 30; x += 28) {
      ctx2d.fillStyle = (Math.floor(x / 28) % 2 === 0) ? pal.ink : pal.parchmentDark;
      ctx2d.fillRect(x, 12, 14, 8);
      ctx2d.fillRect(x, h - 20, 14, 8);
    }

    ctx2d.strokeStyle = 'rgba(60,42,30,0.22)';
    ctx2d.lineWidth = 1.5;
    const cx = w * 0.24, cy = h * 0.54;
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.9, cy + Math.sin(a) * h * 0.9);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#D7BC8A';
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.44, h * 0.36);
    ctx2d.quadraticCurveTo(w * 0.53, h * 0.22, w * 0.62, h * 0.34);
    ctx2d.quadraticCurveTo(w * 0.68, h * 0.52, w * 0.56, h * 0.62);
    ctx2d.quadraticCurveTo(w * 0.45, h * 0.56, w * 0.44, h * 0.36);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.72, h * 0.46);
    ctx2d.quadraticCurveTo(w * 0.80, h * 0.34, w * 0.86, h * 0.50);
    ctx2d.quadraticCurveTo(w * 0.83, h * 0.68, w * 0.73, h * 0.62);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.stroke();

    ctx2d.setLineDash([8, 6]);
    ctx2d.strokeStyle = pal.route;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.28, h * 0.64);
    ctx2d.quadraticCurveTo(w * 0.48, h * 0.78, w * 0.66, h * 0.54);
    ctx2d.quadraticCurveTo(w * 0.72, h * 0.44, w * 0.79, h * 0.52);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    const tx = w * 0.79, ty = h * 0.52, tr = 12;
    ctx2d.strokeStyle = pal.route;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(tx - tr, ty - tr); ctx2d.lineTo(tx + tr, ty + tr);
    ctx2d.moveTo(tx + tr, ty - tr); ctx2d.lineTo(tx - tr, ty + tr);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.parchment;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 34, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 2.5;
    ctx2d.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const rTip = (i % 2 === 0) ? 30 : 18;
      ctx2d.fillStyle = (i % 2 === 0) ? pal.ink : pal.brass;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(a - 0.18) * 7, cy + Math.sin(a - 0.18) * 7);
      ctx2d.lineTo(cx + Math.cos(a) * rTip, cy + Math.sin(a) * rTip);
      ctx2d.lineTo(cx + Math.cos(a + 0.18) * 7, cy + Math.sin(a + 0.18) * 7);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 18px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('N', cx, cy - 44, 24);
    ctx2d.font = 'italic bold 16px Georgia, serif';
    ctx2d.fillText('MARE AUSTRALIS', w * 0.56, h * 0.80, w * 0.42);
  }, { width: 512, height: 256, roughness: 0.78, metalness: 0.02, transparent: false });

  const matCompassDecal = makeCanvasDecal('mat_chart_compass_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
    ctx2d.fillStyle = '#1E2A3A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const len = (i % 2 === 0) ? r * 0.76 : r * 0.48;
      ctx2d.fillStyle = (i === 6) ? '#E04848' : (i % 2 === 0) ? '#F3E3C2' : '#D4A24C';
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(a - 0.22) * 14, cy + Math.sin(a - 0.22) * 14);
      ctx2d.lineTo(cx + Math.cos(a) * len, cy + Math.sin(a) * len);
      ctx2d.lineTo(cx + Math.cos(a + 0.22) * 14, cy + Math.sin(a + 0.22) * 14);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('N', cx, cy - r * 0.72, 36);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.14 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_admiralty;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_chart_parchment) matByName.mat_chart_parchment.color.set(p.parchment);
    if (matByName.mat_chart_parchment_edge) matByName.mat_chart_parchment_edge.color.set(p.parchmentDark);
    if (matByName.mat_chart_leather) matByName.mat_chart_leather.color.set(p.leather);
    if (matByName.mat_chart_wood) matByName.mat_chart_wood.color.set(p.wood);
    if (matByName.mat_chart_brass) matByName.mat_chart_brass.color.set(p.brass);
    if (matByName.mat_chart_ribbon) matByName.mat_chart_ribbon.color.set(p.ribbon);
    if (matByName.mat_chart_wax) matByName.mat_chart_wax.color.set(p.wax);
    if (matByName.mat_chart_gem) {
      matByName.mat_chart_gem.color.set(gHex);
      setDayEmissive(matByName.mat_chart_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_chart_gem, gHex, 1.38);
    }
  });

  const rollGeo = makeLatheProfile([
    [0, -L.halfLen + 0.016 * S],
    [L.rRoll * 0.42, -L.halfLen + 0.016 * S],
    [L.rRoll * 0.46, -L.halfLen + 0.004 * S],
    [L.rRoll * 0.94, -L.halfLen],
    [L.rRoll, -L.halfLen + 0.014 * S],
    [L.rRoll * 0.985, 0],
    [L.rRoll, L.halfLen - 0.014 * S],
    [L.rRoll * 0.94, L.halfLen],
    [L.rRoll * 0.46, L.halfLen - 0.004 * S],
    [L.rRoll * 0.42, L.halfLen - 0.016 * S],
    [0, L.halfLen - 0.016 * S]
  ], 24);
  const rollMesh = markNamedPart(makeMesh('chart_roll_body', rollGeo, matParchment));
  rollMesh.rotation.z = -Math.PI * 0.5;
  rollMesh.position.set(0, L.rollY, 0);
  animGroup.add(rollMesh);
  rollGeo.dispose();

  const dowelLen = L.halfLen + 0.026 * S;
  const dowelGeo = makeLatheProfile([
    [0, -dowelLen], [L.rDowel, -dowelLen], [L.rDowel, dowelLen], [0, dowelLen]
  ], 14);
  const dowelMesh = markNamedPart(makeMesh('chart_inner_dowel', dowelGeo, matWood));
  dowelMesh.rotation.z = -Math.PI * 0.5;
  dowelMesh.position.set(0, L.rollY, 0);
  animGroup.add(dowelMesh);
  dowelGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rDowel * 1.48, 0], [L.rDowel * 1.62, 0.012 * S],
    [L.rDowel * 1.15, 0.022 * S], [L.rDowel * 1.45, 0.036 * S],
    [L.rDowel * 0.90, 0.048 * S], [0, 0.054 * S]
  ], 16));
  const endTrimGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRoll * 0.99, 0.0045 * S, 8, 22));
  const spiralInnerGeo = new THREE.TorusGeometry(L.rRoll * 0.56, 0.0052 * S, 8, 20);
  const spiralOuterGeo = new THREE.TorusGeometry(L.rRoll * 0.80, 0.0054 * S, 8, 22);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'r' : 'l';
    const finial = markNamedPart(makeMesh(`chart_finial_${tag}`, finialGeo, matBrass));
    finial.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    finial.position.set(sx * (L.halfLen + 0.014 * S), L.rollY, 0);
    animGroup.add(finial);

    const endTrim = makeMesh(`chart_end_trim_${tag}`, endTrimGeo, matBrass);
    endTrim.rotation.y = Math.PI * 0.5;
    endTrim.position.set(sx * (L.halfLen - 0.022 * S), L.rollY, 0);
    animGroup.add(endTrim);

    const ring1 = makeMesh(`chart_spiral_ring_${tag}1`, spiralInnerGeo, matParchmentEdge);
    ring1.rotation.y = Math.PI * 0.5;
    ring1.position.set(sx * (L.halfLen - 0.006 * S), L.rollY, 0);
    animGroup.add(ring1);

    const ring2 = makeMesh(`chart_spiral_ring_${tag}2`, spiralOuterGeo, matParchment);
    ring2.rotation.y = Math.PI * 0.5;
    ring2.position.set(sx * (L.halfLen - 0.003 * S), L.rollY, 0);
    animGroup.add(ring2);
  }
  finialGeo.dispose();
  endTrimGeo.dispose();
  spiralInnerGeo.dispose();
  spiralOuterGeo.dispose();

  const yFlapStart = L.rollY - L.rRoll + 0.004 * S;
  const flapPts = [
    [0.000 * S, yFlapStart + 0.010 * S],
    [0.055 * S, 0.020 * S],
    [0.145 * S, 0.018 * S],
    [0.225 * S, 0.020 * S],
    [L.flapDepth, 0.032 * S],
    [L.flapDepth + 0.003 * S, 0.022 * S],
    [0.228 * S, 0.010 * S],
    [0.145 * S, 0.008 * S],
    [0.055 * S, 0.010 * S],
    [0.000 * S, yFlapStart]
  ];
  const flapGeo = makeBeveledExtrude(flapPts, L.flapW, 0.002 * S, {
    axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1
  });
  const flapMesh = markNamedPart(makeMesh('chart_unrolled_flap', flapGeo, matParchment));
  animGroup.add(flapMesh);
  flapGeo.dispose();

  mountSurfaceDecal('chart_map_graphics', flapMesh, matMapDecal, [L.flapW * 0.86, 0.142 * S], {
    face: '+y',
    offsetUV: [0, -0.010 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const weightGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rWeight, 0], [L.rWeight * 1.04, 0.008 * S],
    [L.rWeight * 0.82, 0.018 * S], [L.rWeight * 0.45, 0.026 * S],
    [L.rWeight * 0.52, 0.034 * S], [0, 0.038 * S]
  ], 16));
  const weightMesh = markNamedPart(makeMesh('chart_corner_weight', weightGeo, matBrass));
  weightMesh.position.set(L.flapW * 0.36, 0.014 * S, 0.200 * S);
  weightMesh.rotation.y = (rand() - 0.5) * 0.25;
  animGroup.add(weightMesh);
  weightGeo.dispose();

  const pinGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0085 * S, 0)));
  const pinGem = makeMesh('chart_corner_pin_gem', pinGemGeo, matGem, false);
  pinGem.position.set(L.flapW * 0.36, 0.052 * S, 0.200 * S);
  animGroup.add(pinGem);
  pinGemGeo.dispose();

  if (hasLeatherCase) {
    const sleeveInnerR = L.rRoll - 0.002 * S;
    const sleeveOuterR = L.rRoll + 0.012 * S;
    const aStart = (68 * Math.PI) / 180;
    const aEnd = (252 * Math.PI) / 180;
    const segs = 14;
    const sleevePts = [];
    for (let i = 0; i <= segs; i++) {
      const a = aStart + (i / segs) * (aEnd - aStart);
      sleevePts.push([Math.cos(a) * sleeveOuterR, L.rollY + Math.sin(a) * sleeveOuterR]);
    }
    for (let i = segs; i >= 0; i--) {
      const a = aStart + (i / segs) * (aEnd - aStart);
      sleevePts.push([Math.cos(a) * sleeveInnerR, L.rollY + Math.sin(a) * sleeveInnerR]);
    }
    const sleeveW = L.rollLen * 0.68;
    const sleeveGeo = makeBeveledExtrude(sleevePts, sleeveW, 0.003 * S, {
      axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1
    });
    const sleeveMesh = markNamedPart(makeMesh('chart_leather_sleeve', sleeveGeo, matLeather));
    animGroup.add(sleeveMesh);
    sleeveGeo.dispose();

    const chockPts = [
      [-0.072 * S, 0],
      [0.058 * S, 0],
      [0.052 * S, L.rollY - L.rRoll * 0.52],
      [0.032 * S, L.rollY - L.rRoll * 0.86],
      [0, L.rollY - L.rRoll * 0.96],
      [-0.036 * S, L.rollY - L.rRoll * 0.84],
      [-0.062 * S, L.rollY - L.rRoll * 0.44]
    ];
    const chockGeo = makeBeveledExtrude(chockPts, 0.036 * S, 0.004 * S, {
      axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1
    });
    const bandR = L.rRoll + 0.015 * S;
    const bandRingPts = [];
    for (let i = 0; i <= 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      bandRingPts.push([0, L.rollY + Math.sin(a) * bandR, Math.cos(a) * bandR]);
    }
    const bandGeo = bakeConvexEdgeHighlight(makeTaperedTube(bandRingPts, 0.0085 * S, 20, 8, {
      closed: true, profile: 'strap', aspect: 0.55
    }));
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.028 * S, 0.014 * S, 0.004 * S, 1, 2.8));
    const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'r' : 'l';
      const bx = sx * L.halfLen * 0.54;

      const chock = markNamedPart(makeMesh(`chart_cradle_${tag}`, chockGeo, matWood));
      chock.position.set(bx, 0, 0);
      animGroup.add(chock);

      const band = makeMesh(`chart_brass_band_${tag}`, bandGeo, matBrass);
      band.position.set(bx, 0, 0);
      animGroup.add(band);

      const buckle = makeMesh(`chart_rear_buckle_${tag}`, buckleGeo, matBrass);
      buckle.position.set(bx, L.rollY + 0.008 * S, -(bandR + 0.004 * S));
      animGroup.add(buckle);

      for (const [ri, ang] of [[1, 1.45], [2, 2.45]]) {
        const riv = makeMesh(`chart_band_rivet_${tag}${ri}`, rivetGeo, matBrass);
        riv.position.set(bx, L.rollY + Math.sin(ang) * (bandR + 0.004 * S), Math.cos(ang) * (bandR + 0.004 * S));
        animGroup.add(riv);
      }
    }
    chockGeo.dispose();
    bandGeo.dispose();
    buckleGeo.dispose();
    rivetGeo.dispose();

    const dRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.022 * S, 0.005 * S, 8, 16));
    const dRing = makeMesh('chart_rear_carry_ring', dRingGeo, matBrass);
    dRing.position.set(0, L.rollY + 0.028 * S, -(L.rRoll + 0.024 * S));
    dRing.rotation.x = 0.35;
    animGroup.add(dRing);
    dRingGeo.dispose();

    const strapLoopGeo = makeRoundedBox(0.044 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.6);
    const strapLoop = makeMesh('chart_rear_strap_loop', strapLoopGeo, matLeather);
    strapLoop.position.set(0, L.rollY + 0.026 * S, -(L.rRoll + 0.014 * S));
    animGroup.add(strapLoop);
    strapLoopGeo.dispose();
  } else {
    const tieR = L.rRoll + 0.0055 * S;
    const tiePts = [];
    for (let i = 0; i <= 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      tiePts.push([0, L.rollY + Math.sin(a) * tieR, Math.cos(a) * tieR]);
    }
    const tieGeo = makeTaperedTube(tiePts, 0.0068 * S, 18, 8, { closed: true, profile: 'strap', aspect: 0.60 });
    const knotGeo = makeRoundedBox(0.020 * S, 0.018 * S, 0.016 * S, 0.005 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'r' : 'l';
      const tx = sx * L.halfLen * 0.56;
      const tie = makeMesh(`chart_tie_strap_${tag}`, tieGeo, matLeather);
      tie.position.set(tx, 0, 0);
      animGroup.add(tie);

      const knot = makeMesh(`chart_tie_knot_${tag}`, knotGeo, matBrass);
      knot.position.set(tx, L.rollY + Math.sin(1.2) * (tieR + 0.003 * S), Math.cos(1.2) * (tieR + 0.003 * S));
      animGroup.add(knot);
    }
    tieGeo.dispose();
    knotGeo.dispose();
  }

  if (hasWaxSealAndCompass) {
    const ribbonX = -L.halfLen * 0.22;
    const ribbonR = L.rRoll + (hasLeatherCase ? 0.018 * S : 0.008 * S);
    const ribPts = [];
    for (let i = 0; i <= 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      ribPts.push([ribbonX, L.rollY + Math.sin(a) * ribbonR, Math.cos(a) * ribbonR]);
    }
    const ribGeo = makeTaperedTube(ribPts, 0.0095 * S, 20, 8, { closed: true, profile: 'strap', aspect: 0.42 });
    animGroup.add(markNamedPart(makeMesh('chart_silk_ribbon', ribGeo, matRibbon)));
    ribGeo.dispose();

    const sealAng = 0.68;
    const sealR = ribbonR + 0.004 * S;
    const sealPos = [ribbonX, L.rollY + Math.sin(sealAng) * sealR, Math.cos(sealAng) * sealR];
    const sealRotX = Math.PI * 0.5 - sealAng;

    const sealGeo = makeSmoothBlob(L.rSeal, {
      wSeg: 14, hSeg: 10, amp: 0.09, freq: 4.5, scaleX: 1.04, scaleY: 0.34, scaleZ: 1.0, seed: 19
    });
    const sealMesh = markNamedPart(makeMesh('chart_wax_seal', sealGeo, matWax));
    sealMesh.position.set(sealPos[0], sealPos[1], sealPos[2]);
    sealMesh.rotation.set(sealRotX, 0, 0);
    animGroup.add(sealMesh);
    sealGeo.dispose();

    const sealRimGeo = new THREE.TorusGeometry(L.rSeal * 0.68, 0.0042 * S, 8, 16);
    const sealRim = makeMesh('chart_wax_seal_rim', sealRimGeo, matWax);
    sealRim.position.set(sealPos[0], sealPos[1] + Math.sin(sealAng) * 0.007 * S, sealPos[2] + Math.cos(sealAng) * 0.007 * S);
    sealRim.rotation.set(-sealAng, 0, 0);
    animGroup.add(sealRim);
    sealRimGeo.dispose();

    const tasselPts = [
      [sealPos[0], sealPos[1] - 0.004 * S, sealPos[2] - 0.002 * S],
      [sealPos[0] - 0.030 * S, sealPos[1] - 0.022 * S, sealPos[2] + 0.028 * S],
      [sealPos[0] - 0.068 * S, 0.028 * S, sealPos[2] + 0.056 * S],
      [sealPos[0] - 0.105 * S, 0.016 * S, sealPos[2] + 0.078 * S]
    ];
    makeSkinnedTube('chart_ribbon_tail', tasselPts, [0.008 * S, 0.010 * S, 0.011 * S, 0.007 * S], matRibbon, {
      boneCount: 3,
      bonePrefix: 'tassel',
      parent: animGroup,
      pinRoot: true,
      profile: 'ribbon',
      aspect: 0.32,
      normalHint: [0, 1, 0]
    });

    const compX = L.halfLen * 0.24;
    const compAng = 0.88;
    const compR = ribbonR + 0.003 * S;
    const compPos = [compX, L.rollY + Math.sin(compAng) * compR, Math.cos(compAng) * compR];
    const compRotX = Math.PI * 0.5 - compAng;

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, compPos, {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-180, 180] }
    }));

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.006 * S], [L.rCompass * 0.96, -0.006 * S], [L.rCompass * 1.06, 0.004 * S],
      [L.rCompass * 1.02, 0.016 * S], [L.rCompass * 0.86, 0.016 * S],
      [L.rCompass * 0.84, 0.008 * S], [0, 0.008 * S]
    ], 18));
    const bezelMesh = markNamedPart(makeMesh('chart_compass_bezel', bezelGeo, matBrass));
    bezelMesh.rotation.set(compRotX, 0, 0);
    corePivot.add(bezelMesh);
    bezelGeo.dispose();

    mountSurfaceDecal('chart_compass_dial', bezelMesh, matCompassDecal, [L.rCompass * 1.56, L.rCompass * 1.56], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.002 * S,
      parent: corePivot
    });

    const lensGeo = makeLatheProfile([
      [0, 0.012 * S], [L.rCompass * 0.85, 0.012 * S], [L.rCompass * 0.62, 0.019 * S], [0, 0.022 * S]
    ], 16);
    const lensMesh = makeMesh('chart_compass_lens', lensGeo, matGlass, false);
    lensMesh.rotation.set(compRotX, 0, 0);
    corePivot.add(lensMesh);
    lensGeo.dispose();

    const starGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.008 * S, 0)));
    const starGem = makeMesh('chart_compass_gem', starGemGeo, matGem, false);
    starGem.position.set(0, Math.sin(compAng) * 0.016 * S, Math.cos(compAng) * 0.016 * S);
    corePivot.add(starGem);
    starGemGeo.dispose();

    addSocket('wax_seal_fx', corePivot, [0, Math.sin(compAng) * 0.024 * S, Math.cos(compAng) * 0.024 * S], [0, 0, 0], {
      accepts: ['vfx_status']
    });
  }

  addSocket('pickup_center', animGroup, [0, L.rollY, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_nautical_chart',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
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