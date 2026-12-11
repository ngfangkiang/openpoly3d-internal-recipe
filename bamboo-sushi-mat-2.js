// Asset: bamboo_sushi_mat | Pack: food_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'bamboo_sushi_mat',
  name: 'Bamboo Sushi Mat',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_prop', 'customizable_colorway'],
  sceneTags: ['sushi', 'mat', 'makisu', 'bamboo', 'japanese', 'food', 'culinary', 'vinyl_chibi'],
  region: ['japan'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab anchor for picking up or placing the bamboo sushi mat',
    top_stack: 'Top mat surface for placing maki rolls, nigiri, or small culinary props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'natural_bamboo',
      options: ['natural_bamboo', 'smoked_charcoal', 'lacquer_crimson']
    },
    matWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.54,
      step: 0.02
    },
    hasSushiRoll: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideUtensils: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    rollAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 0.85,
      step: 0.15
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
      label: 'Artisan Maki Prep',
      values: { colorway: 'natural_bamboo', matWidth: 0.44, hasSushiRoll: true, hasSideUtensils: true, rollAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Bamboo Makisu',
      values: { colorway: 'natural_bamboo', matWidth: 0.34, hasSushiRoll: false, hasSideUtensils: false, rollAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Master Chef Spread',
      values: { colorway: 'lacquer_crimson', matWidth: 0.54, hasSushiRoll: true, hasSideUtensils: true, rollAmount: 0.55, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Izakaya Night Roll',
      values: { colorway: 'smoked_charcoal', matWidth: 0.46, hasSushiRoll: true, hasSideUtensils: true, rollAmount: 0.70, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Utensil Display Mat',
      values: { colorway: 'smoked_charcoal', matWidth: 0.42, hasSushiRoll: false, hasSideUtensils: true, rollAmount: 0.15, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'salmon_nigiri_platter',
    'wooden_hangiri_rice_tub',
    'ceramic_matcha_tea_set',
    'bento_lunch_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout, rand, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['natural_bamboo', 'smoked_charcoal', 'lacquer_crimson'], 'natural_bamboo');
  const matWidth = clamp(options.matWidth, 0.34, 0.54, 0.44);
  const hasSushiRoll = options.hasSushiRoll !== undefined ? Boolean(options.hasSushiRoll) : true;
  const hasSideUtensils = options.hasSideUtensils !== undefined ? Boolean(options.hasSideUtensils) : true;
  const rollAmount = clamp(options.rollAmount, 0.0, 0.85, 0.25);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, matWidth, hasSushiRoll, hasSideUtensils, rollAmount, nightMode, scale: S
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    natural_bamboo:  { bamboo: '#D8B472', bambooAlt: '#C59C58', cord: '#F2E7D3', ceramic: '#2C3847', lacquer: '#8A2B2B', glow: '#FF9E2C' },
    smoked_charcoal: { bamboo: '#8C6A46', bambooAlt: '#6F5134', cord: '#D8C7AE', ceramic: '#1E252E', lacquer: '#2B2B30', glow: '#00E5FF' },
    lacquer_crimson: { bamboo: '#C99B58', bambooAlt: '#AE7D3E', cord: '#C93B4B', ceramic: '#9E2A2B', lacquer: '#B83232', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.natural_bamboo;

  const slatCount = 15;
  const matW = matWidth * S;
  const matD = 0.36 * S;
  const slatPitch = matD / slatCount;
  const slatW = slatPitch * 0.86;
  const slatH = 0.011 * S;
  const rCord = 0.0028 * S;
  const rDish = 0.056 * S;
  const dishH = 0.024 * S;
  const rMaki = 0.028 * S;
  const makiH = 0.036 * S;
  const flatEndIdx = 8;

  const L = strictLayout({
    S, slatCount, matW, matD, slatPitch, slatW, slatH, rCord,
    rDish, dishH, rMaki, makiH, flatEndIdx
  });

  const matBamboo = makeMat('mat_makisu_bamboo', 'wood_natural', {
    color: pal.bamboo, roughness: 0.68, metalness: 0.02, aoMode: 'warm'
  });
  const matBambooAlt = makeMat('mat_makisu_bamboo_alt', 'secondary_trim', {
    color: pal.bambooAlt, roughness: 0.72, metalness: 0.02, aoMode: 'warm'
  });
  const matCord = makeMat('mat_makisu_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matNori = makeMat('mat_sushi_nori', 'cloth_accent', {
    color: '#1C2B22', roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matRice = makeMat('mat_sushi_rice', 'organic_skin', {
    color: '#FAF4E6', roughness: 0.48, metalness: 0.02, aoMode: 'warm'
  });
  const matSalmon = makeMat('mat_sushi_salmon', 'organic_skin', {
    color: '#F26E4B', roughness: 0.16, metalness: 0.04, clearcoat: 0.55, clearcoatRoughness: 0.18, aoMode: 'warm'
  });
  const matAvocado = makeMat('mat_sushi_avocado', 'organic_skin', {
    color: '#7EB848', roughness: 0.38, metalness: 0.02, aoMode: 'warm'
  });
  const matTamago = makeMat('mat_sushi_tamago', 'organic_skin', {
    color: '#F4C444', roughness: 0.44, metalness: 0.02, aoMode: 'warm'
  });
  const matCucumber = makeMat('mat_sushi_cucumber', 'organic_skin', {
    color: '#3B9E52', roughness: 0.24, metalness: 0.02, aoMode: 'warm'
  });
  const matCeramic = makeMat('mat_ceramic_dish', 'primary_surface', {
    color: pal.ceramic, roughness: 0.18, metalness: 0.08, clearcoat: 0.65, clearcoatRoughness: 0.16
  });
  const matSoy = makeMat('mat_soy_sauce', 'primary_surface', {
    color: '#2B140A', roughness: 0.09, metalness: 0.12
  });
  const matLacquer = makeMat('mat_chopstick_lacquer', 'wood_natural', {
    color: pal.lacquer, roughness: 0.26, metalness: 0.06
  });
  const matGold = makeMat('mat_gold_ferrule', 'metal_hardware', {
    color: '#D8A648', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLanternGlow = makeMat('mat_izakaya_glow', 'emissive_core', {
    color: pal.glow, roughness: 0.16, metalness: 0.10,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.25 : 0.08,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.08,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.natural_bamboo;
    if (matByName.mat_makisu_bamboo) matByName.mat_makisu_bamboo.color.set(p.bamboo);
    if (matByName.mat_makisu_bamboo_alt) matByName.mat_makisu_bamboo_alt.color.set(p.bambooAlt);
    if (matByName.mat_makisu_cord) matByName.mat_makisu_cord.color.set(p.cord);
    if (matByName.mat_ceramic_dish) matByName.mat_ceramic_dish.color.set(p.ceramic);
    if (matByName.mat_chopstick_lacquer) matByName.mat_chopstick_lacquer.color.set(p.lacquer);
    if (matByName.mat_izakaya_glow) {
      matByName.mat_izakaya_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_izakaya_glow, p.glow, 0.08);
      setNightEmissive(matByName.mat_izakaya_glow, p.glow, 1.25);
    }
  });

  // Compute flat-to-curled slat trajectory (front +Z flat, rear -Z curls up/forward)
  const slatFrames = [];
  const zFront = L.matD * 0.5 - L.slatPitch * 0.5;
  const hingeIdx = L.flatEndIdx;
  const zHinge = zFront - hingeIdx * L.slatPitch;
  const curlStepAng = rollAmount * 0.34;
  let curZ = zHinge;
  let curY = L.slatH * 0.5;
  let curAng = 0;

  for (let i = 0; i < L.slatCount; i++) {
    if (i <= hingeIdx) {
      slatFrames.push({ z: zFront - i * L.slatPitch, y: L.slatH * 0.5, pitchX: 0 });
    } else {
      curAng += curlStepAng;
      curZ -= Math.cos(curAng) * L.slatPitch;
      curY += Math.sin(curAng) * L.slatPitch;
      slatFrames.push({ z: curZ, y: curY, pitchX: curAng });
    }
  }

  const slatGeo = makeRoundedBox(L.matW, L.slatH, L.slatW, L.slatH * 0.42, 2, 2.35);
  const endSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.matW + 0.004 * S, L.slatH * 1.22, L.slatW * 1.08, L.slatH * 0.45, 2, 2.35));
  const nodeRingGeo = makeRoundedBox(0.010 * S, L.slatH * 1.08, L.slatW * 1.04, 0.003 * S, 1, 2.4);

  for (let i = 0; i < L.slatCount; i++) {
    const f = slatFrames[i];
    const isEdge = i === 0 || i === L.slatCount - 1;
    const mat = (isEdge || i % 3 === 0) ? matBambooAlt : matBamboo;
    const slat = makeMesh(`makisu_slat_${i + 1}`, isEdge ? endSlatGeo : slatGeo, mat);
    slat.position.set(0, f.y, f.z);
    slat.rotation.set(f.pitchX, (rand() - 0.5) * 0.008, (rand() - 0.5) * 0.008);
    if (i === 0 || i === Math.floor(L.slatCount * 0.5)) markNamedPart(slat);
    animGroup.add(slat);

    if (i === 2 || i === 6 || i === 10 || i === 13) {
      const nx = ((i % 2 === 0 ? 1 : -1) * 0.24 + (rand() - 0.5) * 0.08) * L.matW;
      const nodeRing = makeMesh(`makisu_bamboo_node_${i + 1}`, nodeRingGeo, matBambooAlt);
      nodeRing.position.set(nx, f.y, f.z);
      nodeRing.rotation.x = f.pitchX;
      animGroup.add(nodeRing);
    }
  }
  slatGeo.dispose();
  endSlatGeo.dispose();
  nodeRingGeo.dispose();

  // Woven cotton binding cords & decorative knots
  const cordXs = [-0.39, -0.14, 0.14, 0.39].map((r) => r * L.matW);
  const knotGeo = makeSmoothBlob(L.rCord * 2.1, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.5, scaleX: 1.2, scaleY: 0.9, scaleZ: 1.2, seed: 11 });

  for (let ci = 0; ci < cordXs.length; ci++) {
    const cx = cordXs[ci];
    const topPts = [];
    const botPts = [];
    for (let i = 0; i < L.slatCount; i++) {
      const f = slatFrames[i];
      const ny = Math.cos(f.pitchX);
      const nz = Math.sin(f.pitchX);
      const wave = (i % 2 === 0 ? 1 : -1) * 0.0014 * S;
      const offTop = L.slatH * 0.5 + L.rCord * 0.72 + wave;
      const offBot = -(L.slatH * 0.5 - L.rCord * 0.35);
      topPts.push([cx, f.y + ny * offTop, f.z + nz * offTop]);
      if (i % 2 === 0 || i === L.slatCount - 1) {
        botPts.push([cx, Math.max(L.rCord, f.y + ny * offBot), f.z + nz * offBot]);
      }
    }
    const cordTopGeo = makeTaperedTube(topPts, L.rCord, 28, 6, { profile: 'round' });
    const cordTop = makeMesh(`makisu_cord_top_${ci + 1}`, cordTopGeo, matCord);
    if (ci === 0) markNamedPart(cordTop);
    animGroup.add(cordTop);
    cordTopGeo.dispose();

    const cordBotGeo = makeTaperedTube(botPts, L.rCord * 0.85, 16, 6, { profile: 'round' });
    animGroup.add(makeMesh(`makisu_cord_bot_${ci + 1}`, cordBotGeo, matCord));
    cordBotGeo.dispose();

    const fFirst = slatFrames[0];
    const fLast = slatFrames[L.slatCount - 1];
    const knotFront = makeMesh(`makisu_knot_front_${ci + 1}`, knotGeo, matCord);
    knotFront.position.set(cx, fFirst.y, fFirst.z + L.slatW * 0.58);
    animGroup.add(knotFront);

    const knotRear = makeMesh(`makisu_knot_rear_${ci + 1}`, knotGeo, matCord);
    knotRear.position.set(cx, fLast.y + Math.sin(fLast.pitchX) * L.slatW * 0.58, fLast.z - Math.cos(fLast.pitchX) * L.slatW * 0.58);
    animGroup.add(knotRear);
  }
  knotGeo.dispose();

  if (hasSushiRoll) {
    const noriW = L.matW * 0.74;
    const noriD = L.matD * 0.46;
    const noriY = L.slatH + 0.0025 * S;
    const noriZ = 0.045 * S;
    const noriGeo = makeRoundedBox(noriW, 0.004 * S, noriD, 0.0015 * S, 1, 2.2);
    const noriMesh = markNamedPart(makeMesh('sushi_nori_sheet', noriGeo, matNori));
    noriMesh.position.set(-0.025 * S, noriY, noriZ);
    animGroup.add(noriMesh);
    noriGeo.dispose();

    const riceW = noriW * 0.90;
    const riceD = noriD * 0.76;
    const riceH = 0.018 * S;
    const riceY = noriY + 0.002 * S + riceH * 0.5;
    const riceGeo = makeRoundedBox(riceW, riceH, riceD, 0.007 * S, 2, 2.15);
    const riceMesh = markNamedPart(makeMesh('sushi_rice_bed', riceGeo, matRice));
    riceMesh.position.set(-0.025 * S, riceY, noriZ - 0.010 * S);
    animGroup.add(riceMesh);
    riceGeo.dispose();

    const grainClusterGeo = makeSmoothBlob(0.016 * S, { wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.6, scaleX: 1.4, scaleY: 0.45, scaleZ: 1.0, seed: 23 });
    for (let gi = 0; gi < 6; gi++) {
      const gx = -0.025 * S + ((gi % 3) - 1) * riceW * 0.28 + (rand() - 0.5) * 0.012 * S;
      const gz = noriZ - 0.010 * S + (gi < 3 ? -0.022 : 0.022) * S;
      const cluster = makeMesh(`sushi_rice_cluster_${gi + 1}`, grainClusterGeo, matRice);
      cluster.position.set(gx, riceY + riceH * 0.42, gz);
      cluster.rotation.y = rand() * Math.PI;
      animGroup.add(cluster);
    }
    grainClusterGeo.dispose();

    // Salmon strip + marbled glaze decal
    const stripW = riceW * 0.86;
    const stripY = riceY + riceH * 0.5;
    const salmonGeo = makeRoundedBox(stripW, 0.016 * S, 0.024 * S, 0.006 * S, 2, 2.25);
    const salmonMesh = markNamedPart(makeMesh('sushi_filling_salmon', salmonGeo, matSalmon));
    salmonMesh.position.set(-0.025 * S, stripY + 0.007 * S, noriZ - 0.026 * S);
    salmonMesh.rotation.z = (rand() - 0.5) * 0.03;
    animGroup.add(salmonMesh);
    salmonGeo.dispose();

    const matSalmonDecal = makeCanvasDecal('mat_salmon_marble_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = 'rgba(255, 232, 214, 0.72)';
      ctx2d.lineWidth = 5;
      for (let k = -1; k <= 7; k++) {
        ctx2d.beginPath();
        ctx2d.moveTo(k * 36, 0);
        ctx2d.quadraticCurveTo(k * 36 + 18, h * 0.5, k * 36 + 8, h);
        ctx2d.stroke();
      }
    }, { width: 256, height: 64, roughness: 0.16, metalness: 0.02 });
    mountSurfaceDecal('sushi_salmon_marbling', salmonMesh, matSalmonDecal, [stripW * 0.90, 0.018 * S], {
      face: '+y', surfaceOffset: 0.0025 * S, parent: animGroup
    });

    // Shingled avocado slices
    const avoPts = [
      [-0.026 * S, -0.006 * S], [-0.014 * S, 0.011 * S], [0.0, 0.015 * S],
      [0.016 * S, 0.010 * S], [0.026 * S, -0.006 * S], [0.0, -0.001 * S]
    ];
    const avoGeo = makeBeveledExtrude(avoPts, 0.007 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 });
    for (let ai = 0; ai < 3; ai++) {
      const avo = makeMesh(`sushi_filling_avocado_${ai + 1}`, avoGeo, matAvocado);
      avo.position.set(-0.025 * S + (ai - 1) * stripW * 0.28, stripY + 0.005 * S + ai * 0.002 * S, noriZ + 0.004 * S);
      avo.rotation.set(0.10, (rand() - 0.5) * 0.14, 0.04);
      animGroup.add(avo);
    }
    avoGeo.dispose();

    // Tamago & cucumber batons
    const tamagoGeo = makeRoundedBox(stripW * 0.88, 0.013 * S, 0.016 * S, 0.004 * S, 1, 2.3);
    const tamago = makeMesh('sushi_filling_tamago', tamagoGeo, matTamago);
    tamago.position.set(-0.025 * S, stripY + 0.0055 * S, noriZ + 0.028 * S);
    animGroup.add(tamago);
    tamagoGeo.dispose();

    const cucGeo = makeRoundedBox(stripW * 0.84, 0.010 * S, 0.011 * S, 0.003 * S, 1, 2.2);
    const cuc = makeMesh('sushi_filling_cucumber', cucGeo, matCucumber);
    cuc.position.set(-0.025 * S, stripY + 0.013 * S, noriZ - 0.004 * S);
    animGroup.add(cuc);
    cucGeo.dispose();

    // Two cut maki roll pieces resting on the front-right flat corner of the mat
    const makiOuterGeo = makeLatheProfile([
      [0, 0], [L.rMaki * 0.94, 0], [L.rMaki, L.makiH * 0.14],
      [L.rMaki, L.makiH * 0.86], [L.rMaki * 0.94, L.makiH], [0, L.makiH]
    ], 16);
    const makiRiceGeo = makeLatheProfile([
      [0, L.makiH - 0.002 * S], [L.rMaki * 0.84, L.makiH - 0.002 * S],
      [L.rMaki * 0.80, L.makiH + 0.003 * S], [0, L.makiH + 0.004 * S]
    ], 14);
    const makiCoreGeo = makeRoundedBox(L.rMaki * 0.54, 0.008 * S, L.rMaki * 0.54, 0.003 * S, 1, 2.2);

    const makiCoords = [
      [L.matW * 0.34, L.slatH, 0.075 * S, 0.12],
      [L.matW * 0.34 - L.rMaki * 2.18, L.slatH, 0.118 * S, -0.25]
    ];
    for (let mi = 0; mi < makiCoords.length; mi++) {
      const [mx, my, mz, mRot] = makiCoords[mi];
      const outer = makeMesh(`sushi_maki_piece_${mi + 1}`, makiOuterGeo, matNori);
      outer.position.set(mx, my, mz);
      outer.rotation.y = mRot;
      if (mi === 0) markNamedPart(outer);
      animGroup.add(outer);

      const topRice = makeMesh(`sushi_maki_rice_${mi + 1}`, makiRiceGeo, matRice);
      topRice.position.set(mx, my, mz);
      animGroup.add(topRice);

      const core = makeMesh(`sushi_maki_core_${mi + 1}`, makiCoreGeo, mi === 0 ? matSalmon : matAvocado);
      core.position.set(mx, my + L.makiH + 0.0035 * S, mz);
      core.rotation.y = mRot + 0.4;
      animGroup.add(core);
    }
    makiOuterGeo.dispose();
    makiRiceGeo.dispose();
    makiCoreGeo.dispose();
  }

  if (hasSideUtensils) {
    // Sculpted bamboo rice paddle (shamoji) along the left margin
    const paddleX = -(L.matW * 0.5 + 0.052 * S);
    const paddlePts = [
      [-0.010 * S, -0.105 * S], [0.010 * S, -0.105 * S], [0.012 * S, -0.015 * S],
      [0.032 * S, 0.030 * S], [0.034 * S, 0.082 * S], [0.018 * S, 0.108 * S],
      [-0.018 * S, 0.108 * S], [-0.034 * S, 0.082 * S], [-0.032 * S, 0.030 * S],
      [-0.012 * S, -0.015 * S]
    ];
    const paddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(paddlePts, 0.008 * S, 0.0025 * S, {
      axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 2
    }));
    const paddle = markNamedPart(makeMesh('bamboo_rice_paddle', paddleGeo, matBamboo));
    paddle.position.set(paddleX, 0.004 * S, 0.01 * S);
    paddle.rotation.y = 0.08;
    animGroup.add(paddle);
    paddleGeo.dispose();

    // Ceramic soy sauce dish (shoyu-zara) on the front-right side with sum-of-radii spacing
    const dishX = L.matW * 0.5 + L.rDish + 0.020 * S;
    const dishZ = 0.068 * S;
    const dishGeo = makeLatheProfile([
      [0, 0], [L.rDish * 0.64, 0], [L.rDish * 0.72, 0.005 * S],
      [L.rDish, L.dishH], [L.rDish * 0.88, L.dishH + 0.002 * S],
      [L.rDish * 0.62, 0.008 * S], [0, 0.008 * S]
    ], 18);
    const dishMesh = markNamedPart(makeMesh('ceramic_soy_dish', dishGeo, matCeramic));
    dishMesh.position.set(dishX, 0, dishZ);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    const soyGeo = makeLatheProfile([
      [0, 0.009 * S], [L.rDish * 0.74, 0.009 * S], [L.rDish * 0.76, 0.015 * S], [0, 0.015 * S]
    ], 16);
    const soyMesh = makeMesh('ceramic_soy_liquid', soyGeo, matSoy);
    soyMesh.position.set(dishX, 0, dishZ);
    animGroup.add(soyMesh);
    soyGeo.dispose();

    const rimGlowGeo = makeLatheProfile([
      [0, L.dishH - 0.001 * S], [L.rDish * 0.99, L.dishH - 0.001 * S],
      [L.rDish * 1.01, L.dishH + 0.0025 * S], [L.rDish * 0.90, L.dishH + 0.0025 * S],
      [L.rDish * 0.89, L.dishH - 0.001 * S], [0, L.dishH - 0.001 * S]
    ], 18);
    const rimGlow = makeMesh('ceramic_dish_glow_rim', rimGlowGeo, matLanternGlow, false);
    rimGlow.position.set(dishX, 0, dishZ);
    animGroup.add(rimGlow);
    rimGlowGeo.dispose();

    const matDishCrest = makeCanvasDecal('mat_soy_dish_crest', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = 'rgba(216, 166, 72, 0.75)';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.16, 0, Math.PI * 2);
      ctx2d.stroke();
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.14, metalness: 0.25 });
    mountSurfaceDecal('ceramic_soy_sheen_ring', soyMesh, matDishCrest, [L.rDish * 1.25, L.rDish * 1.25], {
      face: '+y', shape: 'circle', surfaceOffset: 0.0018 * S, parent: animGroup
    });

    // Chopstick rest (hashioki) + pair of tapered lacquered chopsticks
    const restX = dishX;
    const restZ = -0.055 * S;
    const restGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.4));
    const restMesh = markNamedPart(makeMesh('wooden_chopstick_rest', restGeo, matBambooAlt));
    restMesh.position.set(restX, 0.007 * S, restZ);
    animGroup.add(restMesh);
    restGeo.dispose();

    const stickLen = 0.22 * S;
    const ferruleGeo = makeRoundedBox(0.0075 * S, 0.014 * S, 0.002 * S, 1, 2.4);
    for (const [si, sxOff, yaw] of [[1, -0.009 * S, -0.025], [2, 0.009 * S, 0.022]]) {
      const stickGeo = makeTaperedTube(
        [[0, 0.0038 * S, -stickLen * 0.48], [0, 0.0165 * S, 0], [0, 0.0024 * S, stickLen * 0.52]],
        [0.0038 * S, 0.0032 * S, 0.0018 * S],
        12, 8, { profile: 'round' }
      );
      const stick = makeMesh(`lacquered_chopstick_${si}`, stickGeo, matLacquer);
      stick.position.set(restX + sxOff, 0, restZ - 0.025 * S);
      stick.rotation.y = yaw;
      if (si === 1) markNamedPart(stick);
      animGroup.add(stick);
      stickGeo.dispose();

      const ferrule = makeMesh(`chopstick_gold_band_${si}`, ferruleGeo, matGold);
      ferrule.position.set(restX + sxOff - Math.sin(yaw) * stickLen * 0.36, 0.0072 * S, restZ - 0.025 * S - Math.cos(yaw) * stickLen * 0.36);
      ferrule.rotation.y = yaw;
      animGroup.add(ferrule);
    }
    ferruleGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.slatH * 2.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [0, L.slatH + (hasSushiRoll ? 0.048 * S : 0.004 * S), 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_bamboo_sushi_mat',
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