// Asset: porcelain_soy_dispenser | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | RigClass: handheld_showcase | Culinary Condiment Vessel
// Proportions: Sculpted gourd porcelain cruet with pouring spout, cork-sealed finial lid, optional wooden coaster, handle & silk tag

export const meta = {
  id: 'porcelain_soy_dispenser',
  name: 'Porcelain Soy Dispenser',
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
  affordances: ['collectible_pickup', 'culinary_condiment', 'customizable_colorway'],
  sceneTags: ['food', 'porcelain', 'soy_sauce', 'dispenser', 'japanese', 'dining', 'ceramic', 'culinary', 'vinyl_chibi'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip anchor for carrying or placing the porcelain soy dispenser on dining tables'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sometsuke_blue',
      options: ['sometsuke_blue', 'celadon_jade', 'kuro_lacquer']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.24,
      max: 0.38,
      step: 0.02
    },
    hasSaucerAndHandle: {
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
      label: 'Sometsuke Blue Cruet',
      values: { colorway: 'sometsuke_blue', accentColor: '', bodyHeight: 0.30, hasSaucerAndHandle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Petite Celadon Bottle',
      values: { colorway: 'celadon_jade', accentColor: '', bodyHeight: 0.24, hasSaucerAndHandle: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Kuro Lacquer Pitcher',
      values: { colorway: 'kuro_lacquer', accentColor: '', bodyHeight: 0.38, hasSaucerAndHandle: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Izakaya Lantern Cruet',
      values: { colorway: 'kuro_lacquer', accentColor: '#FF9E2C', bodyHeight: 0.32, hasSaucerAndHandle: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Minimalist Table Bottle',
      values: { colorway: 'sometsuke_blue', accentColor: '#C93B4B', bodyHeight: 0.34, hasSaucerAndHandle: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'lacquer_sushi_platter',
    'ceramic_ramen_bowl',
    'bamboo_chopstick_rest',
    'matcha_tea_cup'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sometsuke_blue', 'celadon_jade', 'kuro_lacquer'], 'sometsuke_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyHeight = clamp(options.bodyHeight, 0.24, 0.38, 0.30);
  const hasSaucerAndHandle = options.hasSaucerAndHandle !== undefined ? Boolean(options.hasSaucerAndHandle) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyHeight, hasSaucerAndHandle, nightMode, scale: S
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    sometsuke_blue: {
      porcelain: '#F6F2E9',
      trim: '#244C8F',
      bisque: '#D8CEBE',
      wood: '#B8844A',
      cork: '#A87C4F',
      metal: '#D4A24C',
      cord: '#C93B4B',
      soy: '#240E07',
      glow: '#FF9E2C'
    },
    celadon_jade: {
      porcelain: '#CFE0D4',
      trim: '#2E5D47',
      bisque: '#C4BBA8',
      wood: '#6E4726',
      cork: '#9E744B',
      metal: '#9BA8B4',
      cord: '#D1493F',
      soy: '#210C06',
      glow: '#56E39F'
    },
    kuro_lacquer: {
      porcelain: '#2A2D34',
      trim: '#D8A84E',
      bisque: '#5A554E',
      wood: '#8F262E',
      cork: '#9A6E44',
      metal: '#E6B84C',
      cord: '#F4ECD8',
      soy: '#1D0A05',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sometsuke_blue;
  const glowHex = resolveHex(accentColor, pal.glow);
  const cordHex = resolveHex(accentColor, pal.cord);

  const saucerH = hasSaucerAndHandle ? 0.028 * S : 0;
  const bottleBaseY = hasSaucerAndHandle ? 0.015 * S : 0;
  const bodyH = bodyHeight * S;
  const neckH = 0.070 * S;
  const rBase = 0.084 * S;
  const rBelly = 0.124 * S;
  const rShoulder = 0.092 * S;
  const rNeck = 0.042 * S;
  const rSaucer = 0.158 * S;
  const rStopper = 0.056 * S;
  const rSpoutBase = 0.024 * S;
  const rSpoutTip = 0.012 * S;

  const L = strictLayout({
    S, saucerH, bottleBaseY, bodyH, neckH,
    rBase, rBelly, rShoulder, rNeck, rSaucer, rStopper, rSpoutBase, rSpoutTip,
    mouthY: bottleBaseY + bodyH + neckH
  });

  const matPorcelain = makeMat('mat_soy_porcelain', 'primary_surface', {
    color: pal.porcelain,
    roughness: 0.16,
    metalness: 0.04,
    clearcoat: 0.48,
    clearcoatRoughness: 0.12,
    aoMode: 'warm'
  });
  const matTrim = makeMat('mat_soy_glaze_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.20,
    metalness: 0.08,
    clearcoat: 0.35,
    clearcoatRoughness: 0.16,
    aoMode: 'warm'
  });
  const matBisque = makeMat('mat_soy_bisque', 'stone_mineral', {
    color: pal.bisque,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'stone'
  });
  const matWood = makeMat('mat_soy_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matCork = makeMat('mat_soy_cork', 'wood_natural', {
    color: pal.cork,
    roughness: 0.86,
    metalness: 0.0,
    microKind: 'cork'
  });
  const matMetal = makeMat('mat_soy_brass', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matCord = makeMat('mat_soy_cord', 'cloth_accent', {
    color: cordHex,
    roughness: 0.78,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matSoy = makeMat('mat_soy_sauce', 'secondary_trim', {
    color: pal.soy,
    roughness: 0.10,
    metalness: 0.05,
    clearcoat: 0.65,
    clearcoatRoughness: 0.08
  });
  const matSealGlow = makeMat('mat_soy_seal_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.25 : 0.10,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sometsuke_blue;
    const gHex = rHex(applied.accentColor, p.glow);
    const cHex = rHex(applied.accentColor, p.cord);
    if (matByName.mat_soy_porcelain) matByName.mat_soy_porcelain.color.set(p.porcelain);
    if (matByName.mat_soy_glaze_trim) matByName.mat_soy_glaze_trim.color.set(p.trim);
    if (matByName.mat_soy_bisque) matByName.mat_soy_bisque.color.set(p.bisque);
    if (matByName.mat_soy_wood) matByName.mat_soy_wood.color.set(p.wood);
    if (matByName.mat_soy_cork) matByName.mat_soy_cork.color.set(p.cork);
    if (matByName.mat_soy_brass) matByName.mat_soy_brass.color.set(p.metal);
    if (matByName.mat_soy_cord) matByName.mat_soy_cord.color.set(cHex);
    if (matByName.mat_soy_sauce) matByName.mat_soy_sauce.color.set(p.soy);
    if (matByName.mat_soy_seal_glow) {
      matByName.mat_soy_seal_glow.color.set(gHex);
      setDayEmissive(matByName.mat_soy_seal_glow, gHex, 0.10);
      setNightEmissive(matByName.mat_soy_seal_glow, gHex, 1.25);
    }
  });

  const profileKnots = [
    [0.00, L.rBase * 0.90],
    [0.06, L.rBase],
    [0.24, L.rBelly * 0.94],
    [0.44, L.rBelly],
    [0.64, L.rBelly * 0.92],
    [0.80, L.rShoulder],
    [0.92, L.rNeck * 1.28],
    [1.00, L.rNeck]
  ];

  const evalOuterR = (yWorld) => {
    const u = Math.max(0, Math.min(1, (yWorld - L.bottleBaseY) / L.bodyH));
    for (let i = 0; i < profileKnots.length - 1; i++) {
      const [u0, r0] = profileKnots[i];
      const [u1, r1] = profileKnots[i + 1];
      if (u <= u1) {
        const t = (u - u0) / Math.max(1e-5, u1 - u0);
        return r0 + (r1 - r0) * t;
      }
    }
    return L.rNeck;
  };

  const bodyPairs = [[0, L.bottleBaseY + 0.008 * S]];
  for (const [u, r] of profileKnots) {
    bodyPairs.push([r, L.bottleBaseY + u * L.bodyH]);
  }
  bodyPairs.push(
    [L.rNeck * 0.96, L.bottleBaseY + L.bodyH + L.neckH * 0.42],
    [L.rNeck * 1.06, L.bottleBaseY + L.bodyH + L.neckH * 0.80],
    [L.rNeck * 1.22, L.mouthY],
    [L.rNeck * 0.78, L.mouthY],
    [L.rNeck * 0.78, L.bottleBaseY + L.bodyH + L.neckH * 0.35],
    [0, L.bottleBaseY + L.bodyH + L.neckH * 0.35]
  );
  const bodyGeo = makeLatheProfile(bodyPairs, 22);
  const bodyMesh = markNamedPart(makeMesh('dispenser_body', bodyGeo, matPorcelain));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, L.bottleBaseY],
    [L.rBase * 0.88, L.bottleBaseY],
    [L.rBase * 0.94, L.bottleBaseY + 0.014 * S],
    [L.rBase * 0.80, L.bottleBaseY + 0.016 * S],
    [0, L.bottleBaseY + 0.008 * S]
  ], 20);
  animGroup.add(markNamedPart(makeMesh('dispenser_bisque_foot', footGeo, matBisque)));
  footGeo.dispose();

  const bandHeights = [
    ['dispenser_lower_band', L.bottleBaseY + L.bodyH * 0.16, 0.014 * S],
    ['dispenser_shoulder_band', L.bottleBaseY + L.bodyH * 0.78, 0.018 * S]
  ];
  for (const [bName, by, bh] of bandHeights) {
    const rLow = evalOuterR(by - bh * 0.5) + 0.004 * S;
    const rMid = evalOuterR(by) + 0.006 * S;
    const rHigh = evalOuterR(by + bh * 0.5) + 0.004 * S;
    const bGeo = makeLatheProfile([
      [rLow - 0.004 * S, by - bh * 0.5],
      [rLow, by - bh * 0.42],
      [rMid, by],
      [rHigh, by + bh * 0.42],
      [rHigh - 0.004 * S, by + bh * 0.5]
    ], 22);
    animGroup.add(makeMesh(bName, bGeo, matTrim));
    bGeo.dispose();
  }

  const collarY0 = L.bottleBaseY + L.bodyH + L.neckH * 0.16;
  const collarY1 = L.bottleBaseY + L.bodyH + L.neckH * 0.58;
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rNeck * 0.94, collarY0],
    [L.rNeck * 1.24, collarY0 + 0.004 * S],
    [L.rNeck * 1.26, (collarY0 + collarY1) * 0.5],
    [L.rNeck * 1.24, collarY1 - 0.004 * S],
    [L.rNeck * 0.94, collarY1]
  ], 18));
  animGroup.add(markNamedPart(makeMesh('dispenser_neck_collar', collarGeo, matMetal)));
  collarGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const a = (i * 0.5 + 0.25) * Math.PI;
    const stud = makeMesh(`dispenser_collar_stud_${i + 1}`, studGeo, matMetal);
    stud.position.set(Math.cos(a) * L.rNeck * 1.25, (collarY0 + collarY1) * 0.5, Math.sin(a) * L.rNeck * 1.25);
    animGroup.add(stud);
  }
  studGeo.dispose();

  const sealFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, 0.012 * S, 0.005 * S, 1, 2.4));
  const sealFrame = makeMesh('dispenser_collar_seal_frame', sealFrameGeo, matMetal);
  sealFrame.position.set(0, (collarY0 + collarY1) * 0.5, L.rNeck * 1.24);
  animGroup.add(sealFrame);
  sealFrameGeo.dispose();

  const sealGemGeo = new THREE.SphereGeometry(0.008 * S, 10, 8);
  const sealGem = markNamedPart(makeMesh('dispenser_collar_seal_glow', sealGemGeo, matSealGlow, false));
  sealGem.position.set(0, (collarY0 + collarY1) * 0.5, L.rNeck * 1.24 + 0.006 * S);
  sealGem.scale.set(1.0, 1.0, 0.55);
  animGroup.add(sealGem);
  sealGemGeo.dispose();

  const lipGeo = makeLatheProfile([
    [L.rNeck * 0.80, L.mouthY - 0.010 * S],
    [L.rNeck * 1.26, L.mouthY - 0.005 * S],
    [L.rNeck * 1.28, L.mouthY + 0.006 * S],
    [L.rNeck * 0.80, L.mouthY + 0.006 * S]
  ], 18);
  animGroup.add(makeMesh('dispenser_lip_rim', lipGeo, matTrim));
  lipGeo.dispose();

  const corkGeo = makeLatheProfile([
    [0, L.mouthY - 0.032 * S],
    [L.rNeck * 0.72, L.mouthY - 0.032 * S],
    [L.rNeck * 0.80, L.mouthY + 0.008 * S],
    [0, L.mouthY + 0.010 * S]
  ], 14);
  animGroup.add(markNamedPart(makeMesh('dispenser_cork_plug', corkGeo, matCork)));
  corkGeo.dispose();

  const capBaseY = L.mouthY + 0.004 * S;
  const capTopY = capBaseY + 0.034 * S;
  const capGeo = makeLatheProfile([
    [0, capBaseY],
    [L.rStopper * 0.96, capBaseY],
    [L.rStopper, capBaseY + 0.012 * S],
    [L.rStopper * 0.82, capBaseY + 0.026 * S],
    [L.rStopper * 0.36, capTopY],
    [0, capTopY]
  ], 18);
  animGroup.add(markNamedPart(makeMesh('dispenser_stopper_cap', capGeo, matPorcelain)));
  capGeo.dispose();

  const finialRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, capTopY - 0.004 * S],
    [L.rStopper * 0.42, capTopY - 0.004 * S],
    [L.rStopper * 0.44, capTopY + 0.006 * S],
    [L.rStopper * 0.28, capTopY + 0.008 * S],
    [0, capTopY + 0.008 * S]
  ], 14));
  animGroup.add(makeMesh('dispenser_finial_ring', finialRingGeo, matMetal));
  finialRingGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, capTopY + 0.004 * S],
    [0.013 * S, capTopY + 0.006 * S],
    [0.023 * S, capTopY + 0.022 * S],
    [0.020 * S, capTopY + 0.036 * S],
    [0.009 * S, capTopY + 0.044 * S],
    [0, capTopY + 0.046 * S]
  ], 14);
  animGroup.add(markNamedPart(makeMesh('dispenser_stopper_finial', finialGeo, matTrim)));
  finialGeo.dispose();

  const ventGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, capBaseY + 0.016 * S],
    [0.007 * S, capBaseY + 0.016 * S],
    [0.007 * S, capBaseY + 0.030 * S],
    [0.004 * S, capBaseY + 0.032 * S],
    [0, capBaseY + 0.032 * S]
  ], 10));
  const ventPin = makeMesh('dispenser_stopper_vent', ventGeo, matMetal);
  ventPin.position.set(0, 0, -L.rStopper * 0.56);
  animGroup.add(ventPin);
  ventGeo.dispose();

  const spoutRootY = L.bottleBaseY + L.bodyH * 0.64;
  const spoutRootZ = evalOuterR(spoutRootY) - 0.018 * S;
  const spoutTipY = L.bottleBaseY + L.bodyH * 0.94;
  const spoutTipZ = L.rBelly + 0.082 * S;
  const spoutPts = [
    [0, spoutRootY, spoutRootZ],
    [0, spoutRootY + 0.018 * S, spoutRootZ + 0.046 * S],
    [0, spoutRootY + 0.052 * S, spoutRootZ + 0.080 * S],
    [0, spoutTipY, spoutTipZ]
  ];
  const spoutRadii = [L.rSpoutBase * 1.15, L.rSpoutBase * 0.88, L.rSpoutTip * 1.25, L.rSpoutTip];
  const spoutGeo = makeTaperedTube(spoutPts, spoutRadii, 16, 12, { profile: 'round', capEnds: true });
  animGroup.add(markNamedPart(makeMesh('dispenser_spout', spoutGeo, matPorcelain)));
  spoutGeo.dispose();

  const spoutDir = new THREE.Vector3(
    spoutPts[3][0] - spoutPts[2][0],
    spoutPts[3][1] - spoutPts[2][1],
    spoutPts[3][2] - spoutPts[2][2]
  ).normalize();
  const spoutQuat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), spoutDir);

  const spoutCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rSpoutTip * 0.85, -0.010 * S],
    [L.rSpoutTip * 1.24, -0.008 * S],
    [L.rSpoutTip * 1.22, 0.006 * S],
    [L.rSpoutTip * 0.82, 0.006 * S]
  ], 14));
  const spoutCollar = makeMesh('dispenser_spout_collar', spoutCollarGeo, matMetal);
  spoutCollar.position.set(spoutTipZ * 0, spoutTipY, spoutTipZ);
  spoutCollar.quaternion.copy(spoutQuat);
  animGroup.add(spoutCollar);
  spoutCollarGeo.dispose();

  const soyBoreGeo = new THREE.SphereGeometry(L.rSpoutTip * 0.72, 10, 8);
  const soyBore = makeMesh('dispenser_spout_bore', soyBoreGeo, matSoy, false);
  soyBore.position.set(0, spoutTipY + spoutDir.y * 0.003 * S, spoutTipZ + spoutDir.z * 0.003 * S);
  soyBore.scale.set(1.0, 0.5, 1.0);
  soyBore.quaternion.copy(spoutQuat);
  animGroup.add(soyBore);
  soyBoreGeo.dispose();

  const dropGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.0055 * S, -0.009 * S],
    [0.0065 * S, -0.003 * S],
    [0.0035 * S, 0.005 * S],
    [0, 0.008 * S]
  ], 10);
  const soyDrop = makeMesh('dispenser_soy_droplet', dropGeo, matSoy, false);
  soyDrop.position.set(0, spoutTipY - 0.010 * S, spoutTipZ + 0.005 * S);
  animGroup.add(soyDrop);
  dropGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_soy_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#F6F2E9';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#244C8F';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 10, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 24, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#244C8F';
    ctx2d.font = 'bold 64px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SOY', cx, cy - 16, w * 0.62);

    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(cx - 34, cy + 28, 68, 22);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('BREWED', cx, cy + 39, 60);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.06 });

  const plaqueY = L.bottleBaseY + L.bodyH * 0.36;
  const plaqueZ = evalOuterR(plaqueY) - 0.006 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.008 * S],
    [0.044 * S, -0.008 * S],
    [0.048 * S, 0.004 * S],
    [0.042 * S, 0.011 * S],
    [0, 0.011 * S]
  ], 20));
  const frontPlaque = markNamedPart(makeMesh('dispenser_front_plaque', plaqueGeo, matTrim));
  frontPlaque.rotation.x = Math.PI * 0.5;
  frontPlaque.position.set(0, plaqueY, plaqueZ);
  animGroup.add(frontPlaque);

  mountSurfaceDecal('dispenser_front_crest', frontPlaque, matCrestDecal, [0.072 * S, 0.072 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (!hasSaucerAndHandle) {
    const backPlaque = makeMesh('dispenser_back_plaque', plaqueGeo, matTrim);
    backPlaque.rotation.x = -Math.PI * 0.5;
    backPlaque.position.set(0, plaqueY, -plaqueZ);
    animGroup.add(backPlaque);
    mountSurfaceDecal('dispenser_back_crest', backPlaque, matCrestDecal, [0.072 * S, 0.072 * S], {
      face: '-z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  plaqueGeo.dispose();

  if (hasSaucerAndHandle) {
    const saucerGeo = makeLatheProfile([
      [0, 0],
      [L.rSaucer * 0.86, 0],
      [L.rSaucer, L.saucerH * 0.72],
      [L.rSaucer * 0.96, L.saucerH],
      [L.rSaucer * 0.82, L.saucerH],
      [L.rSaucer * 0.72, L.bottleBaseY],
      [0, L.bottleBaseY]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('dispenser_saucer_coaster', saucerGeo, matWood)));
    saucerGeo.dispose();

    const saucerRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rSaucer * 0.94, L.saucerH - 0.008 * S],
      [L.rSaucer * 1.02, L.saucerH - 0.004 * S],
      [L.rSaucer * 1.02, L.saucerH + 0.003 * S],
      [L.rSaucer * 0.94, L.saucerH + 0.003 * S]
    ], 24));
    animGroup.add(makeMesh('dispenser_saucer_rim_band', saucerRimGeo, matMetal));
    saucerRimGeo.dispose();

    const pinGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
      const ang = (i * 0.5 + 0.25) * Math.PI;
      const pin = makeMesh(`dispenser_saucer_pin_${i + 1}`, pinGeo, matMetal);
      pin.position.set(Math.cos(ang) * L.rSaucer * 0.97, L.saucerH * 0.48, Math.sin(ang) * L.rSaucer * 0.97);
      animGroup.add(pin);
    }
    pinGeo.dispose();

    const hTopY = L.bottleBaseY + L.bodyH * 0.78;
    const hBotY = L.bottleBaseY + L.bodyH * 0.22;
    const handlePts = [
      [0, hTopY, -(evalOuterR(hTopY) - 0.018 * S)],
      [0, hTopY + 0.010 * S, -(L.rBelly + 0.050 * S)],
      [0, L.bottleBaseY + L.bodyH * 0.52, -(L.rBelly + 0.072 * S)],
      [0, hBotY - 0.004 * S, -(L.rBelly + 0.044 * S)],
      [0, hBotY, -(evalOuterR(hBotY) - 0.018 * S)]
    ];
    const handleGeo = makeTaperedTube(handlePts, [0.015 * S, 0.016 * S, 0.017 * S, 0.015 * S, 0.015 * S], 18, 10, {
      profile: 'd_trim',
      aspect: 1.25,
      normalHint: [0, 0, -1],
      capEnds: true
    });
    animGroup.add(markNamedPart(makeMesh('dispenser_handle', handleGeo, matPorcelain)));
    handleGeo.dispose();

    const thumbGeo = makeRoundedBox(0.024 * S, 0.016 * S, 0.028 * S, 0.006 * S, 1, 2.4);
    const thumbRest = makeMesh('dispenser_handle_thumb_rest', thumbGeo, matTrim);
    thumbRest.position.set(0, hTopY + 0.020 * S, -(L.rBelly + 0.044 * S));
    thumbRest.rotation.x = 0.28;
    animGroup.add(thumbRest);
    thumbGeo.dispose();

    const cordY = L.bottleBaseY + L.bodyH + L.neckH * 0.08;
    const cordRingR = L.rNeck * 1.18;
    const cordLoopPts = [];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      cordLoopPts.push([Math.cos(a) * cordRingR, cordY, Math.sin(a) * cordRingR]);
    }
    const cordLoopGeo = makeTaperedTube(cordLoopPts, 0.006 * S, 18, 6, { closed: true, profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('dispenser_neck_cord', cordLoopGeo, matCord)));
    cordLoopGeo.dispose();

    const knotGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);
    const knotMesh = makeMesh('dispenser_cord_knot', knotGeo, matCord);
    knotMesh.position.set(cordRingR + 0.005 * S, cordY, 0);
    knotMesh.scale.set(0.85, 1.1, 1.25);
    animGroup.add(knotMesh);
    knotGeo.dispose();

    const tagX = L.rBelly + 0.018 * S;
    const tagY = L.bottleBaseY + L.bodyH * 0.56;
    const cordDropPts = [
      [cordRingR + 0.004 * S, cordY, 0],
      [L.rShoulder + 0.022 * S, L.bottleBaseY + L.bodyH * 0.84, 0],
      [tagX, tagY + 0.026 * S, 0]
    ];
    const cordDropGeo = makeTaperedTube(cordDropPts, 0.0045 * S, 10, 6, { profile: 'round', capEnds: true });
    animGroup.add(makeMesh('dispenser_cord_drop', cordDropGeo, matCord));
    cordDropGeo.dispose();

    const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.068 * S, 0.044 * S, 0.004 * S, 1, 2.4));
    const tagMesh = markNamedPart(makeMesh('dispenser_wood_tag', tagGeo, matWood));
    tagMesh.position.set(tagX, tagY, 0);
    animGroup.add(tagMesh);
    tagGeo.dispose();

    const matTagDecal = makeCanvasDecal('mat_soy_tag_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F2E5CE';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6E4726';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#2A1D12';
      ctx2d.font = 'bold 26px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SHOYU', w * 0.5, h * 0.36, w - 28);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText('CRAFT', w * 0.5, h * 0.68, w - 28);
    }, { width: 128, height: 192, roughness: 0.68, metalness: 0.0 });
    mountSurfaceDecal('dispenser_tag_label', tagMesh, matTagDecal, [0.036 * S, 0.056 * S], {
      face: '+x',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  addSocket('pickup_center', animGroup, [0, L.bottleBaseY + L.bodyH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_dispenser_body',
    type: 'capsule',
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