// Asset: artisan_dining_fork | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Stylized Vinyl-Chibi Bistro Cutlery Pickup | Hand-Sculpted Curved Tines, Inlaid Handle & Ceramic Rest

export const meta = {
  id: 'artisan_dining_fork',
  name: 'Artisan Dining Fork',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'dining_utensil', 'customizable_colorway'],
  sceneTags: ['fork', 'cutlery', 'utensil', 'dining', 'kitchen', 'food', 'tableware', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Primary pickup center anchor for inventory and tabletop placement',
    grip: 'Ergonomic handle grip anchor for character tool attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'silver_walnut',
      options: ['silver_walnut', 'gilded_ivory', 'copper_bistro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tineCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 4,
      step: 1
    },
    hasTableRest: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    handleLength: {
      type: 'number',
      group: 'proportion',
      default: 0.28,
      min: 0.22,
      max: 0.34,
      step: 0.02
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Silver & Walnut Dinner Fork',
      values: { colorway: 'silver_walnut', accentColor: '', tineCount: 4, hasTableRest: true, handleLength: 0.28, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bistro Dessert Fork',
      values: { colorway: 'copper_bistro', accentColor: '', tineCount: 3, hasTableRest: false, handleLength: 0.22, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Gilded Banquet Fork',
      values: { colorway: 'gilded_ivory', accentColor: '', tineCount: 4, hasTableRest: true, handleLength: 0.34, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Candlelit Enchanted Fork',
      values: { colorway: 'silver_walnut', accentColor: '#00E5FF', tineCount: 4, hasTableRest: true, handleLength: 0.30, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Three-Tine Pastry Fork',
      values: { colorway: 'gilded_ivory', accentColor: '#FF9E2C', tineCount: 3, hasTableRest: true, handleLength: 0.26, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'artisan_dinner_knife',
    'ceramic_bistro_soup_spoon',
    'glazed_porcelain_dinner_plate',
    'folded_linen_napkin_ring'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['silver_walnut', 'gilded_ivory', 'copper_bistro'], 'silver_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tineCount = clampInt(options.tineCount, 3, 4, 4);
  const hasTableRest = options.hasTableRest !== undefined ? Boolean(options.hasTableRest) : true;
  const handleLength = clamp(options.handleLength, 0.22, 0.34, 0.28);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, tineCount, hasTableRest, handleLength, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: colorway === 'gilded_ivory' ? 'legendary' : 'rare'
  });

  const PALETTES = {
    silver_walnut: {
      metal: '#C8D2DC', trim: '#D4A24C', handle: '#7A4E2D',
      rest: '#F3ECE0', linen: '#5B6E7D', gem: '#FF9E2C'
    },
    gilded_ivory: {
      metal: '#E2B857', trim: '#B8C4D0', handle: '#EFE5D1',
      rest: '#2E3A4A', linen: '#A83848', gem: '#FF3B6B'
    },
    copper_bistro: {
      metal: '#C87D55', trim: '#464D57', handle: '#4E3322',
      rest: '#E4DACB', linen: '#436B52', gem: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.silver_walnut;
  const gemHex = resolveHex(accentColor, pal.gem);

  const handleLen = handleLength * S;
  const neckLen = 0.085 * S;
  const shoulderLen = 0.056 * S;
  const tineLen = 0.115 * S;
  const totalLen = handleLen + neckLen + shoulderLen + tineLen;

  const zStart = -totalLen * 0.50;
  const zHandleEnd = zStart + handleLen;
  const zNeckEnd = zHandleEnd + neckLen;
  const zShoulderEnd = zNeckEnd + shoulderLen;
  const zTip = zShoulderEnd + tineLen;

  const coasterH = hasTableRest ? 0.012 * S : 0;
  const restCradleY = hasTableRest ? coasterH + 0.030 * S : 0.020 * S;
  const handleW = 0.036 * S;
  const handleH = 0.022 * S;
  const neckW = 0.018 * S;
  const neckH = 0.011 * S;
  const headHalfW = (tineCount === 4 ? 0.038 : 0.031) * S;
  const rRivet = 0.0052 * S;
  const rPommel = 0.015 * S;
  const rTineRoot = 0.0054 * S;
  const rTineTip = 0.0022 * S;
  const rRest = 0.016 * S;

  const L = strictLayout({
    S, handleLen, neckLen, shoulderLen, tineLen, totalLen,
    zStart, zHandleEnd, zNeckEnd, zShoulderEnd, zTip,
    coasterH, restCradleY, handleW, handleH, neckW, neckH,
    headHalfW, rRivet, rPommel, rTineRoot, rTineTip, rRest,
    centerY: restCradleY + 0.012 * S,
    gripY: restCradleY + 0.004 * S,
    gripZ: zStart + handleLen * 0.46
  });

  const evalSpineY = (z) => {
    const u = Math.max(0, Math.min(1, (z - L.zStart) / L.totalLen));
    const handleArch = Math.sin(Math.min(1, u / 0.58) * Math.PI) * 0.010 * S;
    const neckLift = Math.exp(-Math.pow((z - (L.zHandleEnd + L.neckLen * 0.45)) / (0.065 * S), 2)) * 0.006 * S;
    const scoopT = Math.max(0, (z - L.zNeckEnd) / (L.shoulderLen + L.tineLen));
    const scoopCurve = -Math.sin(scoopT * Math.PI * 0.72) * 0.012 * S + scoopT * scoopT * 0.024 * S;
    return L.restCradleY + handleArch + neckLift + scoopCurve;
  };

  const matMetal = makeMat('mat_fork_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_fork_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matHandle = makeMat('mat_fork_handle', 'wood_natural', {
    color: pal.handle, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matRest = makeMat('mat_fork_rest', 'stone_mineral', {
    color: pal.rest, roughness: 0.44, metalness: 0.04
  });
  const matLinen = makeMat('mat_fork_linen', 'cloth_accent', {
    color: pal.linen, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matGem = makeMat('mat_fork_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.silver_walnut;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_fork_metal) matByName.mat_fork_metal.color.set(p.metal);
    if (matByName.mat_fork_trim) matByName.mat_fork_trim.color.set(p.trim);
    if (matByName.mat_fork_handle) matByName.mat_fork_handle.color.set(p.handle);
    if (matByName.mat_fork_rest) matByName.mat_fork_rest.color.set(p.rest);
    if (matByName.mat_fork_linen) matByName.mat_fork_linen.color.set(p.linen);
    if (matByName.mat_fork_gem) {
      matByName.mat_fork_gem.color.set(gHex);
      setDayEmissive(matByName.mat_fork_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_fork_gem, gHex, 1.35);
    }
  });

  const tangPath = [];
  const tangStations = [];
  const tangSamples = 9;
  for (let i = 0; i <= tangSamples; i++) {
    const t = i / tangSamples;
    const z = L.zStart + t * (L.handleLen + L.neckLen + 0.012 * S);
    const y = evalSpineY(z);
    tangPath.push([0, y, z]);
    let wHalf, hHalf;
    if (z <= L.zHandleEnd) {
      const hu = (z - L.zStart) / L.handleLen;
      const swell = 0.78 + 0.28 * Math.sin(hu * Math.PI);
      wHalf = L.handleW * 0.42 * swell;
      hHalf = L.handleH * 0.28;
    } else {
      const nu = Math.min(1, (z - L.zHandleEnd) / L.neckLen);
      const pinch = 1.0 - 0.26 * Math.sin(nu * Math.PI);
      wHalf = L.neckW * 0.50 * pinch + nu * nu * 0.008 * S;
      hHalf = L.neckH * 0.46 * (1.0 - 0.18 * nu);
    }
    tangStations.push({ t, profile: 'rect', scaleX: wHalf, scaleY: hHalf });
  }
  const tangGeo = bakeConvexEdgeHighlight(makeLoftSurface(tangPath, tangStations, {
    tubularSeg: 18, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
  }));
  const tangMesh = markNamedPart(makeMesh('fork_core_tang', tangGeo, matMetal));
  animGroup.add(tangMesh);
  tangGeo.dispose();

  const scalePathTop = [];
  const scalePathBot = [];
  const scaleStations = [];
  const scaleSegs = 6;
  const zScaleStart = L.zStart + 0.018 * S;
  const zScaleEnd = L.zHandleEnd - 0.014 * S;
  for (let i = 0; i <= scaleSegs; i++) {
    const t = i / scaleSegs;
    const z = zScaleStart + t * (zScaleEnd - zScaleStart);
    const y = evalSpineY(z);
    const swell = 0.72 + 0.34 * Math.sin(t * Math.PI);
    scalePathTop.push([0, y + L.handleH * 0.26, z]);
    scalePathBot.push([0, y - L.handleH * 0.26, z]);
    scaleStations.push({
      t,
      profile: 'd_trim',
      scaleX: L.handleW * 0.48 * swell,
      scaleY: L.handleH * 0.36 * (0.75 + 0.25 * Math.sin(t * Math.PI))
    });
  }
  const scaleTopGeo = makeLoftSurface(scalePathTop, scaleStations, {
    tubularSeg: 14, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
  });
  const scaleTopMesh = markNamedPart(makeMesh('fork_handle_scale_top', scaleTopGeo, matHandle));
  animGroup.add(scaleTopMesh);
  scaleTopGeo.dispose();

  const scaleBotGeo = makeLoftSurface(scalePathBot, scaleStations, {
    tubularSeg: 14, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, -1, 0]
  });
  animGroup.add(markNamedPart(makeMesh('fork_handle_scale_bot', scaleBotGeo, matHandle)));
  scaleBotGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const [idx, frac] of [[1, 0.24], [2, 0.50], [3, 0.76]]) {
    const rz = zScaleStart + frac * (zScaleEnd - zScaleStart);
    const ry = evalSpineY(rz);
    const topRivet = makeMesh(`fork_handle_rivet_${idx}`, rivetGeo, matTrim);
    topRivet.position.set(0, ry + L.handleH * 0.54, rz);
    topRivet.scale.set(1.0, 0.55, 1.0);
    animGroup.add(topRivet);

    const botRivet = makeMesh(`fork_handle_rivet_bot_${idx}`, rivetGeo, matTrim);
    botRivet.position.set(0, ry - L.handleH * 0.54, rz);
    botRivet.scale.set(1.0, 0.55, 1.0);
    animGroup.add(botRivet);
  }
  rivetGeo.dispose();

  const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.handleW * 0.96, L.handleH * 1.12, 0.024 * S, 0.005 * S, 2, 2.4
  ));
  const bolsterMesh = markNamedPart(makeMesh('fork_bolster_collar', bolsterGeo, matTrim));
  bolsterMesh.position.set(0, evalSpineY(L.zHandleEnd), L.zHandleEnd);
  animGroup.add(bolsterMesh);
  bolsterGeo.dispose();

  const neckFlutePts = [];
  for (let i = 0; i <= 5; i++) {
    const t = i / 5;
    const z = L.zHandleEnd + 0.008 * S + t * (L.neckLen - 0.008 * S);
    neckFlutePts.push([0, evalSpineY(z) + L.neckH * 0.36, z]);
  }
  const neckFluteGeo = makeTaperedTube(neckFlutePts, [0.0046 * S, 0.0036 * S, 0.0032 * S, 0.0036 * S, 0.0048 * S, 0.0052 * S], 10, 6, {
    profile: 'd_trim', normalHint: [0, 1, 0], aspect: 0.65
  });
  animGroup.add(makeMesh('fork_neck_flute_trim', neckFluteGeo, matTrim));
  neckFluteGeo.dispose();

  const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPommel * 0.92, 0], [L.rPommel * 1.08, 0.010 * S],
    [L.rPommel * 0.94, 0.024 * S], [L.rPommel * 0.56, 0.032 * S], [0, 0.034 * S]
  ], 14, [1.18, 1.0, 0.78]));
  const pommelMesh = markNamedPart(makeMesh('fork_pommel_cap', pommelGeo, matTrim));
  pommelMesh.rotation.x = -Math.PI * 0.5;
  pommelMesh.position.set(0, evalSpineY(L.zStart), L.zStart + 0.018 * S);
  animGroup.add(pommelMesh);
  pommelGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.008 * S, 0.018 * S, 0.003 * S, 1, 2.8));
  const bezelMesh = makeMesh('fork_pommel_bezel', bezelGeo, matTrim);
  bezelMesh.position.set(0, evalSpineY(L.zStart) + L.handleH * 0.42, L.zStart + 0.006 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0075 * S, 0)));
  const gemMesh = markNamedPart(makeMesh('fork_pommel_gem', gemGeo, matGem, false));
  gemMesh.position.set(0, evalSpineY(L.zStart) + L.handleH * 0.56, L.zStart + 0.006 * S);
  gemMesh.scale.set(1.1, 0.62, 1.1);
  animGroup.add(gemMesh);
  gemGeo.dispose();

  const shoulderPath = [];
  const shoulderStations = [];
  const shSegs = 6;
  for (let i = 0; i <= shSegs; i++) {
    const t = i / shSegs;
    const z = L.zNeckEnd - 0.008 * S + t * (L.shoulderLen + 0.012 * S);
    const y = evalSpineY(z);
    shoulderPath.push([0, y, z]);
    const flare = Math.pow(t, 0.72);
    const wHalf = L.neckW * 0.52 + (L.headHalfW - L.neckW * 0.52) * flare;
    const hHalf = L.neckH * (0.48 - 0.14 * t);
    shoulderStations.push({ t, profile: 'rect', scaleX: wHalf, scaleY: hHalf });
  }
  const shoulderGeo = bakeConvexEdgeHighlight(makeLoftSurface(shoulderPath, shoulderStations, {
    tubularSeg: 12, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
  }));
  const shoulderMesh = markNamedPart(makeMesh('fork_shoulder_bowl', shoulderGeo, matMetal));
  animGroup.add(shoulderMesh);
  shoulderGeo.dispose();

  const shTrimPts = [
    [-L.headHalfW * 0.76, evalSpineY(L.zNeckEnd + L.shoulderLen * 0.55) + 0.0038 * S, L.zNeckEnd + L.shoulderLen * 0.55],
    [0, evalSpineY(L.zNeckEnd + L.shoulderLen * 0.35) + 0.0046 * S, L.zNeckEnd + L.shoulderLen * 0.35],
    [L.headHalfW * 0.76, evalSpineY(L.zNeckEnd + L.shoulderLen * 0.55) + 0.0038 * S, L.zNeckEnd + L.shoulderLen * 0.55]
  ];
  const shTrimGeo = makeTaperedTube(shTrimPts, [0.0028 * S, 0.0040 * S, 0.0028 * S], 10, 6, {
    profile: 'd_trim', normalHint: [0, 1, 0], aspect: 0.65
  });
  animGroup.add(makeMesh('fork_shoulder_bevel_trim', shTrimGeo, matTrim));
  shTrimGeo.dispose();

  const tineXs = [];
  for (let ti = 0; ti < tineCount; ti++) {
    const frac = tineCount === 1 ? 0 : (ti / (tineCount - 1)) * 2 - 1;
    tineXs.push(frac * (L.headHalfW - L.rTineRoot * 0.95));
  }

  for (let ti = 0; ti < tineCount; ti++) {
    const tx = tineXs[ti];
    const isOuter = ti === 0 || ti === tineCount - 1;
    const tinePts = [];
    const tineRadii = [];
    const tSamples = 6;
    for (let k = 0; k <= tSamples; k++) {
      const u = k / tSamples;
      const z = L.zShoulderEnd - 0.012 * S + u * (L.tineLen + 0.012 * S);
      const yBase = evalSpineY(z);
      const lateralLift = (tx * tx) / (L.headHalfW * L.headHalfW + 1e-6) * 0.0042 * S * (1 - u * 0.45);
      const xBend = tx * (1.0 - 0.08 * u * u);
      tinePts.push([xBend, yBase + lateralLift, z]);
      const rBase = isOuter ? L.rTineRoot * 1.12 : L.rTineRoot * 0.96;
      const rCur = rBase * (1 - u * 0.56) + L.rTineTip * (u * 0.56);
      tineRadii.push(k === tSamples ? L.rTineTip * 0.65 : rCur);
    }
    const tineGeo = bakeConvexEdgeHighlight(makeTaperedTube(tinePts, tineRadii, 12, 8, {
      profile: 'rect', normalHint: [0, 1, 0], aspect: 0.46
    }));
    animGroup.add(markNamedPart(makeMesh(`fork_tine_${ti + 1}`, tineGeo, matMetal)));
    tineGeo.dispose();
  }

  const rootFilletGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    (tineXs[1] - tineXs[0]) * 0.52, L.neckH * 0.72, 0.014 * S, 0.003 * S, 1, 2.4
  ));
  for (let gi = 0; gi < tineCount - 1; gi++) {
    const midX = (tineXs[gi] + tineXs[gi + 1]) * 0.5;
    const fillet = makeMesh(`fork_tine_root_${gi + 1}`, rootFilletGeo, matMetal);
    fillet.position.set(midX, evalSpineY(L.zShoulderEnd - 0.003 * S), L.zShoulderEnd - 0.003 * S);
    animGroup.add(fillet);
  }
  rootFilletGeo.dispose();

  const matHallmarkDecal = makeCanvasDecal('mat_fork_hallmark_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BISTRO', w * 0.5, h * 0.52, w - 36);
  }, {
    width: 256, height: 96, roughness: 0.34, metalness: 0.25,
    dayEmissive: '#000000', dayEmissiveIntensity: 0,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 0.45
  });
  mountSurfaceDecal('fork_hallmark_decal', bolsterMesh, matHallmarkDecal, [L.handleW * 0.68, 0.015 * S], {
    face: '+y',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  if (hasTableRest) {
    const coasterW = 0.20 * S;
    const coasterD = L.totalLen + 0.07 * S;
    const coasterGeo = makeRoundedBox(coasterW, L.coasterH, coasterD, 0.005 * S, 2, 2.3);
    const coasterMesh = markNamedPart(makeMesh('bistro_linen_coaster', coasterGeo, matLinen));
    coasterMesh.position.set(0, L.coasterH * 0.5, 0);
    animGroup.add(coasterMesh);
    coasterGeo.dispose();

    const stitchGeo = makeRoundedBox(coasterW - 0.022 * S, 0.004 * S, coasterD - 0.022 * S, 0.002 * S, 1, 2.5);
    const stitchMesh = makeMesh('bistro_linen_stitch_trim', stitchGeo, matTrim);
    stitchMesh.position.set(0, L.coasterH + 0.001 * S, 0);
    animGroup.add(stitchMesh);
    stitchGeo.dispose();

    const zRest = L.zHandleEnd + L.neckLen * 0.48;
    const restHalfW = 0.056 * S;
    const restPath = [
      [-restHalfW, L.coasterH + L.rRest * 1.15, zRest],
      [-restHalfW * 0.42, L.coasterH + L.rRest * 0.88, zRest],
      [0, L.coasterH + L.rRest * 0.78, zRest],
      [restHalfW * 0.42, L.coasterH + L.rRest * 0.88, zRest],
      [restHalfW, L.coasterH + L.rRest * 1.15, zRest]
    ];
    const restBarGeo = makeTaperedTube(restPath, [L.rRest * 0.92, L.rRest * 0.72, L.rRest * 0.66, L.rRest * 0.72, L.rRest * 0.92], 14, 10, {
      profile: 'round'
    });
    animGroup.add(markNamedPart(makeMesh('cutlery_rest_bar', restBarGeo, matRest)));
    restBarGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rRest * 0.98, 0], [L.rRest * 1.04, 0.008 * S], [L.rRest * 0.72, 0.015 * S], [0, 0.016 * S]
    ], 12));
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.014 * S, 0.032 * S, 0.004 * S, 1, 2.5));
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
      const cap = makeMesh(`cutlery_rest_cap_${side}`, capGeo, matTrim);
      cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      cap.position.set(sgn * (restHalfW - 0.004 * S), L.coasterH + L.rRest * 1.15, zRest);
      animGroup.add(cap);

      const foot = makeMesh(`cutlery_rest_foot_${side}`, footGeo, matTrim);
      foot.position.set(sgn * (restHalfW - 0.012 * S), L.coasterH + 0.006 * S, zRest);
      animGroup.add(foot);
    }
    capGeo.dispose();
    footGeo.dispose();

    const heelRestGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleW * 1.35, 0.018 * S, 0.026 * S, 0.005 * S, 1, 2.4));
    const heelRest = makeMesh('cutlery_heel_support', heelRestGeo, matRest);
    heelRest.position.set(0, L.coasterH + 0.009 * S, L.zStart + 0.026 * S);
    animGroup.add(heelRest);
    heelRestGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('grip', animGroup, [0, L.gripY, L.gripZ], [Math.PI * 0.5, 0, 0], {
    provides: 'tool'
  });

  addAutoCollider(animGroup, {
    name: 'col_fork_main',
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