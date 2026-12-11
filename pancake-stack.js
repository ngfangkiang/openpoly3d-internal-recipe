// Asset: pancake_stack | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi diner pancake stack on ceramic plate with cascading maple syrup, melting butter pat, fresh berries, mint, and fork.

export const meta = {
  id: 'pancake_stack',
  name: 'Maple Pancake Stack',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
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
  affordances: ['collectible_pickup', 'consumable_food', 'tabletop_prop', 'customizable_colorway'],
  sceneTags: ['pancake', 'breakfast', 'food', 'syrup', 'diner', 'cafe', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip anchor for picking up or serving the plated pancake stack'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_maple',
      options: ['classic_maple', 'berry_matcha', 'chocolate_hazelnut']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    layerCount: {
      type: 'number',
      group: 'proportion',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasBerryGarnish: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSyrupDrip: {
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
      label: 'Classic Maple Stack',
      values: { colorway: 'classic_maple', accentColor: '', layerCount: 4, hasBerryGarnish: true, hasSyrupDrip: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Short Stack Plain',
      values: { colorway: 'classic_maple', accentColor: '', layerCount: 3, hasBerryGarnish: false, hasSyrupDrip: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Matcha Tower',
      values: { colorway: 'berry_matcha', accentColor: '', layerCount: 6, hasBerryGarnish: true, hasSyrupDrip: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Midnight Cocoa Diner',
      values: { colorway: 'chocolate_hazelnut', accentColor: '#FF9E2C', layerCount: 5, hasBerryGarnish: true, hasSyrupDrip: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Berry Glaze Stack',
      values: { colorway: 'berry_matcha', accentColor: '#FF3B6B', layerCount: 4, hasBerryGarnish: false, hasSyrupDrip: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ceramic_coffee_mug',
    'maple_syrup_pitcher',
    'glazed_donut_plate',
    'crispy_waffle_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile, makeMat, makeMesh,
    makeLatheProfile, makeRoundedBox, makeSmoothBlob, makeTaperedTube,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_maple', 'berry_matcha', 'chocolate_hazelnut'], 'classic_maple');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const layerCount = clampInt(options.layerCount, 3, 6, 4);
  const hasBerryGarnish = options.hasBerryGarnish !== undefined ? Boolean(options.hasBerryGarnish) : true;
  const hasSyrupDrip = options.hasSyrupDrip !== undefined ? Boolean(options.hasSyrupDrip) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, layerCount, hasBerryGarnish, hasSyrupDrip, nightMode, scale: scaleVal
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    classic_maple: {
      crumb: '#F2C98A',
      top: '#C77A38',
      syrup: '#8C3B10',
      plate: '#FFF7EA',
      rim: '#C94A3E',
      butter: '#FFE07D',
      glow: '#FF9E2C',
      berry: '#D92B3A',
      cream: '#FFFDF7'
    },
    berry_matcha: {
      crumb: '#A6C474',
      top: '#6E8F43',
      syrup: '#9C254D',
      plate: '#F7F5EE',
      rim: '#4A7856',
      butter: '#FFF2B2',
      glow: '#FF8A80',
      berry: '#E03454',
      cream: '#FFF9F0'
    },
    chocolate_hazelnut: {
      crumb: '#7B4E34',
      top: '#4E2C1B',
      syrup: '#3B1E12',
      plate: '#F4EDE4',
      rim: '#D4A24C',
      butter: '#F6CF71',
      glow: '#FF9E2C',
      berry: '#C92A42',
      cream: '#FBEFD9'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_maple;
  const syrupHex = resolveHex(accentColor, pal.syrup);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rPlate = 0.215 * S;
  const rFoot = 0.128 * S;
  const rWell = 0.148 * S;
  const yWell = 0.018 * S;
  const yRim = 0.036 * S;
  const rCakeBase = 0.132 * S;
  const cakeH = 0.032 * S;
  const layerPitch = 0.029 * S;
  const stackTopY = yWell - 0.002 * S + (layerCount - 1) * layerPitch + cakeH;
  const stackMidY = (yWell + stackTopY) * 0.5;

  const L = strictLayout({
    S, layerCount, hasBerryGarnish, hasSyrupDrip,
    rPlate, rFoot, rWell, yWell, yRim,
    rCakeBase, cakeH, layerPitch, stackTopY, stackMidY
  });

  const matPlate = makeMat('mat_plate_ceramic', 'primary_surface', {
    color: pal.plate, roughness: 0.22, metalness: 0.04, clearcoat: 0.42, clearcoatRoughness: 0.14, aoMode: 'warm'
  });
  const matPlateRim = makeMat('mat_plate_rim', 'secondary_trim', {
    color: pal.rim, roughness: 0.24, metalness: 0.06, clearcoat: 0.36, clearcoatRoughness: 0.16
  });
  const matCrumb = makeMat('mat_pancake_crumb', 'organic_skin', {
    color: pal.crumb, roughness: 0.82, metalness: 0.0, aoMode: 'warm', microKind: 'cork', normalScale: 0.35
  });
  const matTop = makeMat('mat_pancake_top', 'organic_skin', {
    color: pal.top, roughness: 0.72, metalness: 0.0, aoMode: 'warm', microKind: 'cork', normalScale: 0.25
  });
  const matSyrup = makeMat('mat_syrup_glaze', 'secondary_trim', {
    color: syrupHex, roughness: 0.11, metalness: 0.06, clearcoat: 0.90, clearcoatRoughness: 0.06, aoMode: 'warm'
  });
  const matButter = makeMat('mat_butter_pat', 'emissive_core', {
    color: pal.butter, roughness: 0.28, metalness: 0.02, aoMode: 'warm',
    emissive: glowHex, emissiveIntensity: nightMode ? 0.65 : 0.0,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });
  const matBerryRed = makeMat('mat_berry_red', 'cloth_accent', {
    color: pal.berry, roughness: 0.32, metalness: 0.02, clearcoat: 0.35, clearcoatRoughness: 0.22
  });
  const matBerryBlue = makeMat('mat_berry_blue', 'cloth_accent', {
    color: '#344B8E', roughness: 0.44, metalness: 0.02
  });
  const matMint = makeMat('mat_mint_leaf', 'organic_skin', {
    color: '#3A9A52', roughness: 0.58, metalness: 0.0, aoMode: 'warm'
  });
  const matCream = makeMat('mat_whipped_cream', 'organic_skin', {
    color: pal.cream, roughness: 0.52, metalness: 0.0, aoMode: 'warm'
  });
  const matSteel = makeMat('mat_cutlery_steel', 'metal_hardware', {
    color: '#C8D2DC', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_maple;
    const sHex = rHex(applied.accentColor, p.syrup);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_plate_ceramic) matByName.mat_plate_ceramic.color.set(p.plate);
    if (matByName.mat_plate_rim) matByName.mat_plate_rim.color.set(p.rim);
    if (matByName.mat_pancake_crumb) matByName.mat_pancake_crumb.color.set(p.crumb);
    if (matByName.mat_pancake_top) matByName.mat_pancake_top.color.set(p.top);
    if (matByName.mat_syrup_glaze) matByName.mat_syrup_glaze.color.set(sHex);
    if (matByName.mat_berry_red) matByName.mat_berry_red.color.set(p.berry);
    if (matByName.mat_whipped_cream) matByName.mat_whipped_cream.color.set(p.cream);
    if (matByName.mat_butter_pat) {
      matByName.mat_butter_pat.color.set(p.butter);
      setDayEmissive(matByName.mat_butter_pat, gHex, 0.0);
      setNightEmissive(matByName.mat_butter_pat, gHex, 0.65);
    }
  });

  const plateGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 1.04, 0.007 * S],
    [L.rPlate * 0.76, 0.012 * S],
    [L.rPlate, L.yRim - 0.006 * S],
    [L.rPlate, L.yRim],
    [L.rPlate * 0.94, L.yRim + 0.003 * S],
    [L.rWell + 0.012 * S, L.yWell + 0.006 * S],
    [L.rWell * 0.85, L.yWell],
    [0, L.yWell]
  ], 24);
  const plateMesh = markNamedPart(makeMesh('diner_plate_body', plateGeo, matPlate));
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const rimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rPlate * 0.90, L.yRim - 0.001 * S],
    [L.rPlate * 1.008, L.yRim - 0.002 * S],
    [L.rPlate * 1.008, L.yRim + 0.0045 * S],
    [L.rPlate * 0.93, L.yRim + 0.0065 * S],
    [L.rPlate * 0.89, L.yRim + 0.002 * S]
  ], 24));
  animGroup.add(markNamedPart(makeMesh('diner_plate_rim', rimBandGeo, matPlateRim)));
  rimBandGeo.dispose();

  const wellRingGeo = makeLatheProfile([
    [L.rWell * 0.94, L.yWell + 0.001 * S],
    [L.rWell * 1.01, L.yWell + 0.002 * S],
    [L.rWell * 1.01, L.yWell + 0.006 * S],
    [L.rWell * 0.94, L.yWell + 0.005 * S]
  ], 24);
  animGroup.add(makeMesh('diner_plate_inner_trim', wellRingGeo, matPlateRim));
  wellRingGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_plate_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF7EA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C94A3E';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5 - Math.PI * 0.5;
      const rad = i % 2 === 0 ? w * 0.28 : w * 0.13;
      const px = w * 0.5 + Math.cos(a) * rad;
      const py = h * 0.5 + Math.sin(a) * rad;
      if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.24, metalness: 0.08 });

  mountSurfaceDecal('diner_plate_crest', plateMesh, matCrestDecal, [0.036 * S, 0.036 * S], {
    face: '+y',
    shape: 'circle',
    offsetUV: [0, -L.rPlate * 0.81],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const layers = [];
  for (let i = 0; i < L.layerCount; i++) {
    const t = L.layerCount > 1 ? i / (L.layerCount - 1) : 0;
    const rCake = L.rCakeBase * (1.0 - t * 0.075 + (rand() - 0.5) * 0.035);
    const ox = i === 0 ? 0 : (rand() - 0.5) * 0.011 * S;
    const oz = i === 0 ? 0 : (rand() - 0.5) * 0.011 * S;
    const tiltX = i === 0 ? 0 : (rand() - 0.5) * 0.045;
    const tiltZ = i === 0 ? 0 : (rand() - 0.5) * 0.045;
    const yBase = L.yWell - 0.002 * S + i * L.layerPitch;
    layers.push({ rCake, ox, oz, yBase, yTop: yBase + L.cakeH, tiltX, tiltZ });

    const cakeGeo = makeLatheProfile([
      [0, 0],
      [rCake * 0.86, 0],
      [rCake * 0.98, L.cakeH * 0.28],
      [rCake, L.cakeH * 0.52],
      [rCake * 0.96, L.cakeH * 0.82],
      [rCake * 0.82, L.cakeH],
      [0, L.cakeH]
    ], 18);
    const cakeMesh = markNamedPart(makeMesh(`pancake_layer_${i + 1}`, cakeGeo, matCrumb));
    cakeMesh.position.set(ox, yBase, oz);
    cakeMesh.rotation.set(tiltX, i * 0.9, tiltZ);
    animGroup.add(cakeMesh);
    cakeGeo.dispose();

    const crustGeo = makeLatheProfile([
      [0, L.cakeH - 0.005 * S],
      [rCake * 0.84, L.cakeH - 0.003 * S],
      [rCake * 0.82, L.cakeH + 0.0035 * S],
      [rCake * 0.55, L.cakeH + 0.006 * S],
      [0, L.cakeH + 0.0065 * S]
    ], 16);
    const crustMesh = makeMesh(`pancake_crust_${i + 1}`, crustGeo, matTop);
    crustMesh.position.set(ox, yBase, oz);
    crustMesh.rotation.set(tiltX, i * 0.9, tiltZ);
    animGroup.add(crustMesh);
    crustGeo.dispose();
  }

  const topLayer = layers[layers.length - 1];
  const topSurfaceY = topLayer.yTop + 0.006 * S;

  if (L.hasSyrupDrip) {
    const syrupCrownGeo = makeSmoothBlob(topLayer.rCake * 0.86, {
      wSeg: 14, hSeg: 8, amp: 0.06, freq: 3.4, scaleX: 1.0, scaleY: 0.095, scaleZ: 0.98, seed: 19
    });
    const syrupCrown = markNamedPart(makeMesh('syrup_top_pool', syrupCrownGeo, matSyrup));
    syrupCrown.position.set(topLayer.ox, topSurfaceY + 0.002 * S, topLayer.oz);
    animGroup.add(syrupCrown);
    syrupCrownGeo.dispose();

    const dripSpecs = [
      { ang: 0.35, dropFrac: 0.96, rWidth: 0.0115 },
      { ang: 1.42, dropFrac: 0.62, rWidth: 0.0095 },
      { ang: 2.48, dropFrac: 0.84, rWidth: 0.0105 },
      { ang: 3.55, dropFrac: 0.48, rWidth: 0.0090 },
      { ang: 4.62, dropFrac: 0.94, rWidth: 0.0110 },
      { ang: 5.58, dropFrac: 0.70, rWidth: 0.0095 }
    ];
    const beadGeo = new THREE.SphereGeometry(0.0115 * S, 8, 6);

    for (let d = 0; d < dripSpecs.length; d++) {
      const sp = dripSpecs[d];
      const ca = Math.cos(sp.ang);
      const sa = Math.sin(sp.ang);
      const yEnd = topSurfaceY - (topSurfaceY - L.yWell - 0.004 * S) * sp.dropFrac;
      const pts = [];
      const rads = [];
      const steps = 6;
      for (let k = 0; k <= steps; k++) {
        const u = k / steps;
        const y = topSurfaceY + 0.004 * S - u * (topSurfaceY + 0.004 * S - yEnd);
        let layerRef = layers[0];
        for (let li = 0; li < layers.length; li++) {
          if (y >= layers[li].yBase && y <= layers[li].yTop + 0.012 * S) {
            layerRef = layers[li];
            break;
          }
        }
        const rEdge = k === 0 ? topLayer.rCake * 0.62 : (layerRef.rCake + 0.0025 * S);
        pts.push([layerRef.ox + ca * rEdge, y, layerRef.oz + sa * rEdge]);
        rads.push(sp.rWidth * S * (k === 0 ? 1.15 : (k === steps ? 1.05 : 0.78)));
      }
      const dripGeo = makeTaperedTube(pts, rads, 10, 6, { profile: 'round' });
      animGroup.add(makeMesh(`syrup_drip_${d + 1}`, dripGeo, matSyrup));
      dripGeo.dispose();

      const lastPt = pts[pts.length - 1];
      const bead = makeMesh(`syrup_bead_${d + 1}`, beadGeo, matSyrup);
      bead.position.set(lastPt[0], lastPt[1], lastPt[2]);
      bead.scale.set(0.85, 1.15, 0.85);
      animGroup.add(bead);
    }
    beadGeo.dispose();

    const platePuddleGeo = makeSmoothBlob(L.rCakeBase * 1.15, {
      wSeg: 14, hSeg: 6, amp: 0.08, freq: 3.0, scaleX: 1.04, scaleY: 0.045, scaleZ: 0.98, seed: 31
    });
    const platePuddle = markNamedPart(makeMesh('syrup_plate_puddle', platePuddleGeo, matSyrup));
    platePuddle.position.set(0.006 * S, L.yWell + 0.004 * S, 0.008 * S);
    animGroup.add(platePuddle);
    platePuddleGeo.dispose();
  }

  const butterBaseY = topSurfaceY + (L.hasSyrupDrip ? 0.009 * S : 0.001 * S);
  const butterMeltGeo = makeSmoothBlob(0.044 * S, {
    wSeg: 12, hSeg: 6, amp: 0.08, freq: 2.8, scaleX: 1.15, scaleY: 0.16, scaleZ: 1.08, seed: 11
  });
  const butterMelt = makeMesh('butter_melt_pool', butterMeltGeo, matButter, false);
  butterMelt.position.set(topLayer.ox - 0.004 * S, butterBaseY + 0.003 * S, topLayer.oz + 0.004 * S);
  animGroup.add(butterMelt);
  butterMeltGeo.dispose();

  const butterPatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.056 * S, 0.006 * S, 2, 2.35));
  const butterPat = markNamedPart(makeMesh('butter_pat_hero', butterPatGeo, matButter));
  butterPat.position.set(topLayer.ox - 0.004 * S, butterBaseY + 0.011 * S, topLayer.oz + 0.004 * S);
  butterPat.rotation.set(0.06, 0.42, -0.08);
  animGroup.add(butterPat);
  butterPatGeo.dispose();

  const fleckGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0048 * S, 0)));
  for (const [fi, fx, fz] of [[1, -0.012, 0.010], [2, 0.010, -0.008]]) {
    const fleck = makeMesh(`butter_crystal_${fi}`, fleckGeo, matMint, false);
    fleck.position.set(topLayer.ox + fx * S, butterBaseY + 0.022 * S, topLayer.oz + fz * S);
    animGroup.add(fleck);
  }
  fleckGeo.dispose();

  if (L.hasBerryGarnish) {
    const creamGeo = makeLatheProfile([
      [0, 0],
      [0.034 * S, 0.002 * S],
      [0.030 * S, 0.014 * S],
      [0.021 * S, 0.026 * S],
      [0.011 * S, 0.036 * S],
      [0.004 * S, 0.044 * S],
      [0, 0.048 * S]
    ], 14);
    const creamDollop = markNamedPart(makeMesh('whipped_cream_dollop', creamGeo, matCream));
    creamDollop.position.set(topLayer.ox + 0.044 * S, butterBaseY - 0.004 * S, topLayer.oz - 0.032 * S);
    creamDollop.rotation.set(-0.08, 0.5, 0.06);
    animGroup.add(creamDollop);
    creamGeo.dispose();

    const strawGeo = makeLatheProfile([
      [0, 0],
      [0.012 * S, 0.002 * S],
      [0.021 * S, 0.014 * S],
      [0.019 * S, 0.028 * S],
      [0.010 * S, 0.040 * S],
      [0, 0.044 * S]
    ], 12);
    const calyxGeo = makeBeveledExtrude([
      [0, 0.016 * S], [0.006 * S, 0.005 * S], [0.016 * S, 0.004 * S], [0.007 * S, -0.004 * S],
      [0.011 * S, -0.015 * S], [0, -0.007 * S], [-0.011 * S, -0.015 * S], [-0.007 * S, -0.004 * S],
      [-0.016 * S, 0.004 * S], [-0.006 * S, 0.005 * S]
    ], 0.004 * S, 0.0012 * S, { axis: 'y', bevelSegments: 1 });

    const strawCoords = [
      { id: 1, x: topLayer.ox - 0.052 * S, y: butterBaseY - 0.003 * S, z: topLayer.oz + 0.028 * S, rx: 0.42, ry: 0.35, rz: 0.55 },
      { id: 2, x: topLayer.ox + 0.032 * S, y: butterBaseY - 0.003 * S, z: topLayer.oz + 0.044 * S, rx: 0.52, ry: -0.65, rz: -0.35 }
    ];
    for (const sc of strawCoords) {
      const berry = markNamedPart(makeMesh(`garnish_strawberry_${sc.id}`, strawGeo, matBerryRed));
      berry.position.set(sc.x, sc.y, sc.z);
      berry.rotation.set(sc.rx, sc.ry, sc.rz);
      animGroup.add(berry);

      const calyx = makeMesh(`garnish_calyx_${sc.id}`, calyxGeo, matMint);
      calyx.position.set(sc.x, sc.y + 0.003 * S, sc.z);
      calyx.rotation.set(sc.rx, sc.ry, sc.rz);
      animGroup.add(calyx);
    }
    strawGeo.dispose();
    calyxGeo.dispose();

    const blueGeo = makeSmoothBlob(0.0135 * S, {
      wSeg: 10, hSeg: 8, amp: 0.03, freq: 2.5, scaleX: 1.0, scaleY: 0.84, scaleZ: 1.0, seed: 5
    });
    const blueCoords = [
      [1, topLayer.ox - 0.034 * S, butterBaseY + 0.006 * S, topLayer.oz - 0.048 * S],
      [2, topLayer.ox - 0.010 * S, butterBaseY + 0.006 * S, topLayer.oz - 0.058 * S],
      [3, topLayer.ox + 0.056 * S, butterBaseY + 0.006 * S, topLayer.oz + 0.014 * S],
      [4, -0.145 * S, L.yWell + 0.011 * S, 0.072 * S],
      [5, -0.128 * S, L.yWell + 0.011 * S, 0.098 * S]
    ];
    for (const [bi, bx, by, bz] of blueCoords) {
      const bb = makeMesh(`garnish_blueberry_${bi}`, blueGeo, matBerryBlue);
      bb.position.set(bx, by, bz);
      bb.rotation.set(0.2 * bi, 0.7 * bi, 0.15 * bi);
      animGroup.add(bb);
    }
    blueGeo.dispose();

    const leafGeo = makeBeveledExtrude([
      [0, 0], [0.011 * S, 0.009 * S], [0.013 * S, 0.025 * S], [0, 0.038 * S],
      [-0.013 * S, 0.025 * S], [-0.011 * S, 0.009 * S]
    ], 0.0035 * S, 0.001 * S, { axis: 'y', bevelSegments: 1 });
    const leafCoords = [
      { id: 1, x: topLayer.ox + 0.014 * S, y: butterBaseY + 0.016 * S, z: topLayer.oz - 0.018 * S, rx: -0.45, ry: 0.4, rz: -0.35 },
      { id: 2, x: topLayer.ox - 0.022 * S, y: butterBaseY + 0.014 * S, z: topLayer.oz - 0.022 * S, rx: -0.38, ry: -0.9, rz: 0.40 },
      { id: 3, x: topLayer.ox + 0.004 * S, y: butterBaseY + 0.015 * S, z: topLayer.oz + 0.024 * S, rx: 0.42, ry: 2.2, rz: 0.25 }
    ];
    for (const lc of leafCoords) {
      const leaf = makeMesh(`garnish_mint_leaf_${lc.id}`, leafGeo, matMint);
      leaf.position.set(lc.x, lc.y, lc.z);
      leaf.rotation.set(lc.rx, lc.ry, lc.rz);
      animGroup.add(leaf);
    }
    leafGeo.dispose();
  }

  const forkX = L.rPlate * 0.78;
  const forkY = L.yRim + 0.007 * S;
  const forkHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.015 * S, 0.007 * S, 0.115 * S, 0.003 * S, 1, 2.4));
  const forkHandle = markNamedPart(makeMesh('diner_fork_handle', forkHandleGeo, matSteel));
  forkHandle.position.set(forkX, forkY, 0.042 * S);
  forkHandle.rotation.set(0.06, -0.22, -0.05);
  animGroup.add(forkHandle);
  forkHandleGeo.dispose();

  const forkShoulderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.006 * S, 0.022 * S, 0.0025 * S, 1, 2.4));
  const forkShoulder = makeMesh('diner_fork_shoulder', forkShoulderGeo, matSteel);
  forkShoulder.position.set(forkX + 0.013 * S, forkY - 0.003 * S, -0.022 * S);
  forkShoulder.rotation.set(0.06, -0.22, -0.05);
  animGroup.add(forkShoulder);
  forkShoulderGeo.dispose();

  const tineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.0042 * S, 0.0045 * S, 0.044 * S, 0.0015 * S, 1, 2.2));
  for (let ti = 0; ti < 3; ti++) {
    const offsetLat = (ti - 1) * 0.0085 * S;
    const tine = makeMesh(`diner_fork_tine_${ti + 1}`, tineGeo, matSteel);
    tine.position.set(forkX + 0.020 * S + offsetLat * Math.cos(-0.22), forkY - 0.005 * S, -0.052 * S - offsetLat * Math.sin(-0.22));
    tine.rotation.set(0.06, -0.22, -0.05);
    animGroup.add(tine);
  }
  tineGeo.dispose();

  addSocket('pickup_center', animGroup, [0, L.stackMidY, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_pancake_stack',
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