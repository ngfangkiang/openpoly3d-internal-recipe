// Asset: wooden_citrus_reamer | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'wooden_citrus_reamer',
  name: 'Wooden Citrus Reamer',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_tool', 'customizable_colorway'],
  sceneTags: ['kitchen', 'utensil', 'citrus', 'lemon', 'wood', 'culinary', 'food', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip anchor for handheld culinary pickup and inventory display'
  },
  parameters: {
    woodFinish: {
      type: 'select',
      group: 'style',
      default: 'beechwood',
      options: ['beechwood', 'olivewood', 'walnut_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    reamerHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.54,
      step: 0.02
    },
    ribCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 6,
      max: 10,
      step: 2
    },
    hasCitrusGarnish: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Beechwood Lemon Reamer',
      values: { woodFinish: 'beechwood', accentColor: '', reamerHeight: 0.42, ribCount: 8, hasCitrusGarnish: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Reamer',
      values: { woodFinish: 'beechwood', accentColor: '', reamerHeight: 0.32, ribCount: 6, hasCitrusGarnish: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Walnut Juicer Set',
      values: { woodFinish: 'walnut_brass', accentColor: '', reamerHeight: 0.54, ribCount: 10, hasCitrusGarnish: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Warm Olivewood Bistro',
      values: { woodFinish: 'olivewood', accentColor: '#FF9E2C', reamerHeight: 0.44, ribCount: 8, hasCitrusGarnish: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall 10-Rib Artisan Reamer',
      values: { woodFinish: 'walnut_brass', accentColor: '#56A846', reamerHeight: 0.48, ribCount: 10, hasCitrusGarnish: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_cutting_board',
    'ceramic_lemon_pitcher',
    'fresh_citrus_basket',
    'artisan_wooden_mortar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile, makeGroup,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const woodFinish = pick(options.woodFinish, ['beechwood', 'olivewood', 'walnut_brass'], 'beechwood');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const reamerHeight = clamp(options.reamerHeight, 0.32, 0.54, 0.42);
  const ribCount = Math.round(clampInt(options.ribCount, 6, 10, 8) / 2) * 2;
  const hasCitrusGarnish = options.hasCitrusGarnish !== undefined ? Boolean(options.hasCitrusGarnish) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    woodFinish, accentColor, reamerHeight, ribCount, hasCitrusGarnish, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    beechwood: {
      wood: '#C89B65', woodDark: '#9A6C3C', metal: '#D4A24C', leather: '#6B4226',
      rind: '#F5C938', pulp: '#FFE670', pith: '#FFF7D6', leaf: '#4E9A42', gem: '#FF9E2C'
    },
    olivewood: {
      wood: '#A97846', woodDark: '#734B26', metal: '#C99652', leather: '#5A3620',
      rind: '#88C43B', pulp: '#C8EB78', pith: '#F4FBE0', leaf: '#3B8C5A', gem: '#FF9E2C'
    },
    walnut_brass: {
      wood: '#7A4E2D', woodDark: '#4F3019', metal: '#E2B454', leather: '#442818',
      rind: '#EC7A2B', pulp: '#FF9E44', pith: '#FFF0D8', leaf: '#3F8645', gem: '#FF6B35'
    }
  };
  const pal = PALETTES[woodFinish] || PALETTES.beechwood;
  const accentHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const totalH = reamerHeight * S;
  const handleH = totalH * 0.47;
  const collarH = totalH * 0.065;
  const headH = totalH - handleH - collarH;
  const saucerH = 0.030 * S;
  const saucerFloorY = 0.014 * S;
  const baseY = hasCitrusGarnish ? saucerFloorY - 0.002 * S : 0;
  const reamerX = hasCitrusGarnish ? -0.044 * S : 0;
  const reamerZ = hasCitrusGarnish ? -0.010 * S : 0;

  const L = strictLayout({
    S, totalH, handleH, collarH, headH,
    saucerH, saucerFloorY, baseY, reamerX, reamerZ,
    rBase: 0.038 * S,
    rBelly: 0.047 * S,
    rNeck: 0.029 * S,
    rCollar: 0.036 * S,
    rHeadBase: 0.056 * S,
    rSaucer: 0.168 * S,
    rCitrus: 0.055 * S,
    ribCount,
    hasCitrusGarnish
  });

  const matWood = makeMat('mat_reamer_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_reamer_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.02, microKind: 'wood'
  });
  const matMetal = makeMat('mat_reamer_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_reamer_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.80, metalness: 0.02, microKind: 'leather'
  });
  const matRind = makeMat('mat_citrus_rind', 'organic_skin', {
    color: pal.rind, roughness: 0.46, metalness: 0.02, aoMode: 'warm'
  });
  const matPith = makeMat('mat_citrus_pith', 'primary_surface', {
    color: pal.pith, roughness: 0.68, metalness: 0.0
  });
  const matJuice = makeMat('mat_citrus_juice', 'glass_clear', {
    color: pal.pulp, roughness: 0.10, metalness: 0.08, clearcoat: 0.9, clearcoatRoughness: 0.08
  });
  const matLeaf = makeMat('mat_citrus_leaf', 'organic_skin', {
    color: pal.leaf, roughness: 0.54, metalness: 0.02, aoMode: 'warm'
  });
  const matInlay = makeMat('mat_reamer_inlay', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.12,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.25 : 0.12,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.12,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.woodFinish] || PALETTES.beechwood;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_reamer_wood) matByName.mat_reamer_wood.color.set(p.wood);
    if (matByName.mat_reamer_wood_dark) matByName.mat_reamer_wood_dark.color.set(p.woodDark);
    if (matByName.mat_reamer_metal) matByName.mat_reamer_metal.color.set(p.metal);
    if (matByName.mat_reamer_leather) matByName.mat_reamer_leather.color.set(p.leather);
    if (matByName.mat_citrus_rind) matByName.mat_citrus_rind.color.set(p.rind);
    if (matByName.mat_citrus_pith) matByName.mat_citrus_pith.color.set(p.pith);
    if (matByName.mat_citrus_juice) matByName.mat_citrus_juice.color.set(p.pulp);
    if (matByName.mat_citrus_leaf) matByName.mat_citrus_leaf.color.set(p.leaf);
    if (matByName.mat_reamer_inlay) {
      matByName.mat_reamer_inlay.color.set(gHex);
      setDayEmissive(matByName.mat_reamer_inlay, gHex, 0.12);
      setNightEmissive(matByName.mat_reamer_inlay, gHex, 1.25);
    }
  });

  const reamerGroup = makeGroup('reamer_assembly');
  reamerGroup.position.set(L.reamerX, L.baseY, L.reamerZ);
  animGroup.add(reamerGroup);

  const handleGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase * 1.04, L.handleH * 0.06],
    [L.rBase * 0.94, L.handleH * 0.15],
    [L.rBelly * 0.98, L.handleH * 0.34],
    [L.rBelly, L.handleH * 0.50],
    [L.rBelly * 0.94, L.handleH * 0.68],
    [L.rNeck * 1.12, L.handleH * 0.84],
    [L.rNeck, L.handleH * 0.95],
    [L.rNeck * 1.06, L.handleH + 0.008 * S],
    [0, L.handleH + 0.008 * S]
  ], 20);
  const handleMesh = markNamedPart(makeMesh('reamer_handle', handleGeo, matWood));
  reamerGroup.add(handleMesh);
  handleGeo.dispose();

  const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBase * 1.06, 0],
    [L.rBase * 1.09, L.handleH * 0.04],
    [L.rBase * 1.03, L.handleH * 0.07],
    [0, L.handleH * 0.07]
  ], 18));
  reamerGroup.add(markNamedPart(makeMesh('reamer_pommel_cap', pommelGeo, matWoodDark)));
  pommelGeo.dispose();

  for (const [idx, yFrac, rMul] of [[1, 0.16, 0.99], [2, 0.78, 1.02]]) {
    const rBand = (idx === 1 ? L.rBase : L.rNeck * 1.16) * rMul;
    const yBand = L.handleH * yFrac;
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rBand * 0.88, yBand - 0.006 * S],
      [rBand * 1.06, yBand - 0.004 * S],
      [rBand * 1.06, yBand + 0.004 * S],
      [rBand * 0.88, yBand + 0.006 * S]
    ], 18));
    reamerGroup.add(makeMesh(`reamer_grip_ring_${idx}`, bandGeo, matWoodDark));
    bandGeo.dispose();
  }

  const collarY0 = L.handleH;
  const collarY1 = L.handleH + L.collarH;
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, collarY0 - 0.004 * S],
    [L.rCollar * 0.96, collarY0 - 0.004 * S],
    [L.rCollar * 1.14, collarY0 + L.collarH * 0.18],
    [L.rCollar * 1.16, collarY0 + L.collarH * 0.82],
    [L.rCollar * 1.02, collarY1 + 0.004 * S],
    [0, collarY1 + 0.004 * S]
  ], 18));
  reamerGroup.add(markNamedPart(makeMesh('reamer_ferrule_collar', collarGeo, matMetal)));
  collarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0052 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const a = (i * 0.5 + 0.25) * Math.PI;
    const riv = makeMesh(`reamer_ferrule_rivet_${i + 1}`, rivetGeo, matMetal);
    riv.position.set(Math.cos(a) * L.rCollar * 1.14, collarY0 + L.collarH * 0.5, Math.sin(a) * L.rCollar * 1.14);
    reamerGroup.add(riv);
  }
  rivetGeo.dispose();

  const inlayGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0095 * S, 0)));
  const inlayMesh = markNamedPart(makeMesh('reamer_inlay_gem', inlayGeo, matInlay, false));
  inlayMesh.position.set(0, collarY0 + L.collarH * 0.5, L.rCollar * 1.15);
  inlayMesh.scale.set(1.0, 0.85, 0.55);
  reamerGroup.add(inlayMesh);
  inlayGeo.dispose();

  const evalHeadR = (u) => {
    const clamped = Math.max(0, Math.min(1, u));
    return L.rHeadBase * (0.14 + 0.86 * Math.pow(1 - clamped, 0.78)) * (1 + 0.14 * Math.sin(clamped * Math.PI));
  };

  const coneProfile = [[0, collarY1 - 0.006 * S], [L.rCollar * 0.92, collarY1 - 0.006 * S]];
  for (let k = 0; k <= 10; k++) {
    const u = k / 10;
    const y = collarY1 + u * L.headH;
    coneProfile.push([evalHeadR(u), y]);
  }
  coneProfile.push([0, collarY1 + L.headH + 0.006 * S]);
  const coneGeo = makeLatheProfile(coneProfile, 20);
  reamerGroup.add(markNamedPart(makeMesh('reamer_cone_core', coneGeo, matWood)));
  coneGeo.dispose();

  for (let i = 0; i < L.ribCount; i++) {
    const ang = (i / L.ribCount) * Math.PI * 2;
    const c = Math.cos(ang);
    const s = Math.sin(ang);
    const pts = [];
    const radii = [];
    for (let k = 0; k <= 8; k++) {
      const t = k / 8;
      const u = 0.03 + t * 0.91;
      const rCore = evalHeadR(u);
      const y = collarY1 + u * L.headH;
      pts.push([c * (rCore + 0.0012 * S), y, s * (rCore + 0.0012 * S)]);
      const ribAmp = (0.0055 + 0.0055 * Math.sin(t * Math.PI)) * S * (8 / L.ribCount) ** 0.35;
      radii.push(Math.max(0.0032 * S, ribAmp));
    }
    const ribGeo = makeTaperedTube(pts, radii, 10, 6, {
      profile: 'd_trim',
      aspect: 1.45,
      normalHint: [c, 0.18, s]
    });
    reamerGroup.add(makeMesh(`reamer_flute_rib_${i + 1}`, ribGeo, matWood));
    ribGeo.dispose();
  }

  const tipCapGeo = makeLatheProfile([
    [0, collarY1 + L.headH - 0.012 * S],
    [L.rHeadBase * 0.18, collarY1 + L.headH - 0.012 * S],
    [L.rHeadBase * 0.15, collarY1 + L.headH + 0.002 * S],
    [0, collarY1 + L.headH + 0.011 * S]
  ], 12);
  reamerGroup.add(markNamedPart(makeMesh('reamer_tip_cap', tipCapGeo, matWoodDark)));
  tipCapGeo.dispose();

  const eyeletY = L.handleH * 0.24;
  const eyeletAng = -Math.PI * 0.72;
  const ex = Math.cos(eyeletAng);
  const ez = Math.sin(eyeletAng);
  const eyeletGeo = new THREE.TorusGeometry(0.011 * S, 0.0036 * S, 8, 12);
  const eyeletMesh = markNamedPart(makeMesh('reamer_hang_eyelet', eyeletGeo, matMetal));
  eyeletMesh.position.set(ex * (L.rBase * 1.02), eyeletY, ez * (L.rBase * 1.02));
  eyeletMesh.rotation.set(0, -eyeletAng + Math.PI * 0.5, 0);
  reamerGroup.add(eyeletMesh);
  eyeletGeo.dispose();

  const loopPts = [];
  for (let k = 0; k <= 10; k++) {
    const t = k / 10;
    const phi = t * Math.PI * 2;
    const reach = 0.010 * S + Math.sin(t * Math.PI) * 0.044 * S;
    const drop = Math.sin(t * Math.PI) * -0.022 * S;
    const side = Math.sin(phi) * 0.012 * S;
    loopPts.push([
      ex * (L.rBase * 1.04 + reach) - ez * side,
      eyeletY + drop,
      ez * (L.rBase * 1.04 + reach) + ex * side
    ]);
  }
  const loopGeo = makeTaperedTube(loopPts, 0.0042 * S, 14, 6, { profile: 'strap', aspect: 1.5, closed: true });
  reamerGroup.add(markNamedPart(makeMesh('reamer_leather_loop', loopGeo, matLeather)));
  loopGeo.dispose();

  const matStampDecal = makeCanvasDecal('mat_reamer_stamp_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = 'rgba(72, 42, 18, 0.92)';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E8C58E';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.39, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F5D89B';
    ctx2d.lineWidth = 5;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.5);
      ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.24, h * 0.5 + Math.sin(a) * w * 0.24);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFF3D6';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CITRUS', w * 0.5, h * 0.80, w * 0.58);
  }, { width: 256, height: 256, roughness: 0.66, metalness: 0.04, clipCircle: true });

  mountSurfaceDecal('reamer_brand_stamp', handleMesh, matStampDecal, [0.042 * S, 0.042 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.004 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: reamerGroup
  });

  if (L.hasCitrusGarnish) {
    const saucerGeo = makeLatheProfile([
      [0, 0],
      [L.rSaucer * 0.78, 0],
      [L.rSaucer * 0.96, L.saucerH * 0.45],
      [L.rSaucer, L.saucerH],
      [L.rSaucer * 0.92, L.saucerH],
      [L.rSaucer * 0.84, L.saucerFloorY],
      [0, L.saucerFloorY]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('prep_wooden_saucer', saucerGeo, matWoodDark)));
    saucerGeo.dispose();

    const saucerRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rSaucer * 0.93, L.saucerH - 0.005 * S],
      [L.rSaucer * 1.02, L.saucerH - 0.003 * S],
      [L.rSaucer * 1.02, L.saucerH + 0.004 * S],
      [L.rSaucer * 0.93, L.saucerH + 0.003 * S]
    ], 24));
    animGroup.add(makeMesh('prep_saucer_brass_rim', saucerRimGeo, matMetal));
    saucerRimGeo.dispose();

    const citrusGroup = makeGroup('citrus_half_garnish');
    citrusGroup.position.set(0.068 * S, L.saucerFloorY + L.rCitrus * 0.58, 0.024 * S);
    citrusGroup.rotation.set(0.18 + (rand() - 0.5) * 0.06, 0.35, -0.22 + (rand() - 0.5) * 0.06);
    animGroup.add(citrusGroup);

    const rindProfile = [[0, -L.rCitrus * 0.62]];
    for (let k = 1; k <= 7; k++) {
      const phi = (k / 7) * Math.PI * 0.5;
      rindProfile.push([Math.sin(phi) * L.rCitrus, -Math.cos(phi) * L.rCitrus * 0.62]);
    }
    rindProfile.push([L.rCitrus * 0.92, 0.002 * S], [0, 0.002 * S]);
    const rindGeo = makeLatheProfile(rindProfile, 18);
    citrusGroup.add(markNamedPart(makeMesh('citrus_half_rind', rindGeo, matRind)));
    rindGeo.dispose();

    const pithGeo = makeLatheProfile([
      [0, 0.001 * S],
      [L.rCitrus * 0.93, 0.001 * S],
      [L.rCitrus * 0.93, 0.006 * S],
      [0, 0.006 * S]
    ], 18);
    const pithMesh = markNamedPart(makeMesh('citrus_pulp_disc', pithGeo, matPith));
    citrusGroup.add(pithMesh);
    pithGeo.dispose();

    const matPulpDecal = makeCanvasDecal('mat_citrus_pulp_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = pal.pith;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
      ctx2d.fill();
      const segs = 8;
      for (let i = 0; i < segs; i++) {
        const a0 = (i / segs) * Math.PI * 2 + 0.08;
        const a1 = ((i + 1) / segs) * Math.PI * 2 - 0.08;
        ctx2d.fillStyle = pal.pulp;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.arc(cx, cy, w * 0.41, a0, a1);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.rind;
        ctx2d.beginPath();
        ctx2d.arc(cx + Math.cos((a0 + a1) * 0.5) * w * 0.14, cy + Math.sin((a0 + a1) * 0.5) * w * 0.14, w * 0.022, 0, Math.PI * 2);
        ctx2d.fill();
      }
      ctx2d.fillStyle = pal.pith;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.075, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.14, metalness: 0.04, clipCircle: true });

    mountSurfaceDecal('citrus_pulp_segments', pithMesh, matPulpDecal, [L.rCitrus * 1.66, L.rCitrus * 1.66], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0035 * S,
      parent: citrusGroup
    });

    const leafGeo = makeSmoothBlob(0.022 * S, {
      wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.2, scaleX: 1.55, scaleY: 0.24, scaleZ: 0.72, seed: 19
    });
    const leafMesh = markNamedPart(makeMesh('citrus_fresh_leaf', leafGeo, matLeaf));
    leafMesh.position.set(L.rCitrus * 0.85, -L.rCitrus * 0.14, L.rCitrus * 0.36);
    leafMesh.rotation.set(0.24, -0.45, 0.32);
    citrusGroup.add(leafMesh);
    leafGeo.dispose();

    const dropGeo = makeSmoothBlob(0.0075 * S, {
      wSeg: 8, hSeg: 6, amp: 0.04, freq: 2.0, scaleX: 1.15, scaleY: 0.55, scaleZ: 1.0, seed: 11
    });
    for (const [di, dx, dz, ds] of [
      [1, 0.024, 0.088, 1.05],
      [2, -0.012, 0.096, 0.85],
      [3, 0.054, -0.058, 0.90]
    ]) {
      const drop = makeMesh(`citrus_juice_drop_${di}`, dropGeo, matJuice, false);
      drop.position.set(dx * S, L.saucerFloorY + 0.003 * S, dz * S);
      drop.scale.setScalar(ds);
      animGroup.add(drop);
    }
    dropGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [L.reamerX, L.baseY + L.handleH * 0.52, L.reamerZ], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_reamer_main',
    type: L.hasCitrusGarnish ? 'box' : 'capsule',
    axis: 'y',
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