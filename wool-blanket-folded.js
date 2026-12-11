// Asset: wool_blanket_folded | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Cozy artisan folded wool blanket with alternating fold spines, woven plaid decals, tassels & optional leather carrier harness.

export const meta = {
  id: 'wool_blanket_folded',
  name: 'Folded Wool Blanket',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stackable_surface', 'customizable_colorway'],
  sceneTags: ['camping', 'blanket', 'wool', 'cozy', 'fabric', 'prop', 'outdoor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the folded wool blanket for stacking a mug, book, or camp lantern'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'heritage_crimson',
      options: ['heritage_crimson', 'alpine_forest', 'nordic_oatmeal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blanketWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.42,
      max: 0.78,
      step: 0.04
    },
    foldLayers: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasCarrierStrap: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Heritage Camp Blanket',
      values: { colorway: 'heritage_crimson', accentColor: '', blanketWidth: 0.58, foldLayers: 3, hasCarrierStrap: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Unstrapped Throw',
      values: { colorway: 'nordic_oatmeal', accentColor: '', blanketWidth: 0.42, foldLayers: 2, hasCarrierStrap: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Expedition 4-Fold Stack',
      values: { colorway: 'alpine_forest', accentColor: '', blanketWidth: 0.78, foldLayers: 4, hasCarrierStrap: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Fireside Ember Glow',
      values: { colorway: 'heritage_crimson', accentColor: '#FF9E2C', blanketWidth: 0.62, foldLayers: 3, hasCarrierStrap: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Unstrapped Stack',
      values: { colorway: 'alpine_forest', accentColor: '#00E5FF', blanketWidth: 0.70, foldLayers: 4, hasCarrierStrap: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camping_brass_lantern',
    'canvas_camp_tent',
    'wooden_camp_stool',
    'enamel_camp_mug'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeTaperedTube, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['heritage_crimson', 'alpine_forest', 'nordic_oatmeal'], 'heritage_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blanketWidth = clamp(options.blanketWidth, 0.42, 0.78, 0.58);
  const foldLayers = clampInt(options.foldLayers, 2, 4, 3);
  const hasCarrierStrap = options.hasCarrierStrap !== undefined ? Boolean(options.hasCarrierStrap) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, blanketWidth, foldLayers, hasCarrierStrap, nightMode, scale: scaleVal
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
    heritage_crimson: { wool: '#B23A3B', stripe: '#F4E6CE', leather: '#6B4226', brass: '#D4A24C', charm: '#FF9E2C' },
    alpine_forest:    { wool: '#2F6849', stripe: '#E8D5B0', leather: '#5C3921', brass: '#D4A24C', charm: '#FF9E2C' },
    nordic_oatmeal:   { wool: '#D8C7AE', stripe: '#526A7E', leather: '#7A4E2D', brass: '#C99846', charm: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.heritage_crimson;
  const charmHex = resolveHex(accentColor, pal.charm);

  const S = scaleVal;
  const stackW = blanketWidth * S;
  const stackD = stackW * 0.72;
  const layerH = 0.068 * S;
  const layerOverlap = 0.008 * S;
  const layerStepY = layerH - layerOverlap;
  const stackTopY = layerH + (foldLayers - 1) * layerStepY;
  const strapOffsetX = stackW * 0.27;
  const strapHalfD = stackD * 0.5 + 0.007 * S;
  const rSpine = layerH * 0.48;
  const rFringe = 0.0085 * S;
  const rStrap = 0.014 * S;
  const rHandle = 0.011 * S;
  const rRivet = 0.0065 * S;

  const L = strictLayout({
    S, stackW, stackD, layerH, layerOverlap, layerStepY, stackTopY,
    strapOffsetX, strapHalfD, rSpine, rFringe, rStrap, rHandle, rRivet,
    foldLayers, hasCarrierStrap
  });

  const matWool = makeMat('mat_wool_primary', 'primary_surface', {
    color: pal.wool,
    roughness: 0.90,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.85,
    aoMode: 'warm',
    weathering: roleProfile.weatheringPreset
  });

  const matStripe = makeMat('mat_wool_stripe', 'cloth_accent', {
    color: pal.stripe,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.75,
    aoMode: 'warm'
  });

  const matLeather = makeMat('mat_leather_strap', 'secondary_trim', {
    color: pal.leather,
    roughness: 0.68,
    metalness: 0.04,
    microTexture: true,
    microKind: 'leather',
    normalScale: 0.70,
    aoMode: 'warm'
  });

  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });

  const matCharm = makeMat('mat_camp_charm', 'emissive_core', {
    color: charmHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: charmHex,
    emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: charmHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: charmHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matPlaidTop = makeCanvasDecal('mat_wool_plaid_top', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255, 246, 229, 0.26)';
    ctx2d.lineWidth = 4;
    for (let i = 16; i < w; i += 24) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 12);
      ctx2d.lineTo(i, h - 12);
      ctx2d.stroke();
    }
    for (let j = 16; j < h; j += 24) {
      ctx2d.beginPath();
      ctx2d.moveTo(12, j);
      ctx2d.lineTo(w - 12, j);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = pal.stripe;
    ctx2d.fillRect(14, h * 0.17, w - 28, 26);
    ctx2d.fillRect(14, h * 0.75, w - 28, 26);
    ctx2d.fillStyle = 'rgba(42, 30, 22, 0.55)';
    ctx2d.fillRect(14, h * 0.17 + 8, w - 28, 10);
    ctx2d.fillRect(14, h * 0.75 + 8, w - 28, 10);
    ctx2d.strokeStyle = pal.stripe;
    ctx2d.lineWidth = 5;
    ctx2d.setLineDash([12, 8]);
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.setLineDash([]);
  }, { width: 512, height: 384, roughness: 0.90, metalness: 0.0 });

  const matPatchDecal = makeCanvasDecal('mat_leather_patch_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#5B371F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8D5B0';
    ctx2d.lineWidth = 6;
    ctx2d.setLineDash([10, 6]);
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.setLineDash([]);
    ctx2d.fillStyle = '#F4E6CE';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.24, h * 0.62);
    ctx2d.lineTo(w * 0.42, h * 0.28);
    ctx2d.lineTo(w * 0.56, h * 0.52);
    ctx2d.lineTo(w * 0.66, h * 0.36);
    ctx2d.lineTo(w * 0.78, h * 0.62);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMP WOOL', w * 0.5, h * 0.79, w - 36);
  }, { width: 256, height: 192, roughness: 0.66, metalness: 0.04 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.heritage_crimson;
    const cHex = rHex(applied.accentColor, p.charm);
    if (matByName.mat_wool_primary) matByName.mat_wool_primary.color.set(p.wool);
    if (matByName.mat_wool_stripe) matByName.mat_wool_stripe.color.set(p.stripe);
    if (matByName.mat_leather_strap) matByName.mat_leather_strap.color.set(p.leather);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_camp_charm) {
      matByName.mat_camp_charm.color.set(cHex);
      setDayEmissive(matByName.mat_camp_charm, cHex, 0.14);
      setNightEmissive(matByName.mat_camp_charm, cHex, 1.35);
    }
  });

  // 1. Primary Massing: Stacked pillowed wool fold layers with organic stagger
  let topLayerMesh = null;
  let topLayerYaw = 0;
  let topLayerX = 0;
  let topLayerZ = 0;
  const smoothnessVal = Math.min(2.35, Math.max(2.15, roleProfile.smoothness || 2.25));

  for (let i = 0; i < L.foldLayers; i++) {
    const layerRatio = i / Math.max(1, L.foldLayers - 1);
    const wInset = (1.0 - layerRatio * 0.025) * L.stackW;
    const dInset = (1.0 - layerRatio * 0.02) * L.stackD;
    const layerGeo = makeRoundedBox(wInset, L.layerH, dInset, 0.024 * S, {
      segments: 2,
      smoothness: smoothnessVal,
      taper: 0.985
    });
    const layerMesh = markNamedPart(makeMesh(`wool_layer_${i + 1}`, layerGeo, matWool));
    const jitterX = (rand() - 0.5) * 0.008 * S;
    const jitterZ = (rand() - 0.5) * 0.008 * S;
    const jitterYaw = (i === L.foldLayers - 1 ? 0.012 : (rand() - 0.5) * 0.042);
    const centerY = L.layerH * 0.5 + i * L.layerStepY;
    layerMesh.position.set(jitterX, centerY, jitterZ);
    layerMesh.rotation.y = jitterYaw;
    animGroup.add(layerMesh);
    layerGeo.dispose();

    if (i === L.foldLayers - 1) {
      topLayerMesh = layerMesh;
      topLayerYaw = jitterYaw;
      topLayerX = jitterX;
      topLayerZ = jitterZ;
    }

    // Accent whipstitch piping band along front & rear edges of alternating layers
    const pipeY = centerY;
    const pipeHalfW = wInset * 0.44;
    const pipeZ = (i % 2 === 0 ? 1 : -1) * (dInset * 0.5 - 0.003 * S);
    const pipeGeo = makeTaperedTube(
      [[-pipeHalfW, 0, 0], [0, 0.003 * S, (i % 2 === 0 ? 0.004 : -0.004) * S], [pipeHalfW, 0, 0]],
      [0.0055 * S, 0.0065 * S, 0.0055 * S],
      10, 6, { capEnds: true }
    );
    const pipeMesh = makeMesh(`wool_edge_stripe_${i + 1}`, pipeGeo, matStripe);
    pipeMesh.position.set(jitterX, pipeY, jitterZ + pipeZ);
    pipeMesh.rotation.y = jitterYaw;
    animGroup.add(pipeMesh);
    pipeGeo.dispose();

    // Folded U-spine bolster connecting layer i to layer i+1 on alternating sides
    if (i < L.foldLayers - 1) {
      const sideSign = i % 2 === 0 ? -1 : 1;
      const spineX = sideSign * (wInset * 0.5 - 0.009 * S);
      const spineY = centerY + L.layerStepY * 0.5;
      const spineHalfD = dInset * 0.46;
      const spineGeo = makeTaperedTube(
        [[0, 0, -spineHalfD], [sideSign * 0.006 * S, 0, 0], [0, 0, spineHalfD]],
        [L.rSpine * 0.92, L.rSpine * 1.04, L.rSpine * 0.92],
        10, 8, { profile: 'd_trim', aspect: 1.15, normalHint: [sideSign, 0, 0], capEnds: true }
      );
      const spineMesh = markNamedPart(makeMesh(`wool_fold_spine_${i + 1}`, spineGeo, matWool));
      spineMesh.position.set(spineX, spineY, jitterZ);
      animGroup.add(spineMesh);
      spineGeo.dispose();
    }

    // Sculpted wool fringe tassels along the open edge opposite the fold spine
    const openSide = i % 2 === 0 ? 1 : -1;
    const tasselCount = 4;
    for (let t = 0; t < tasselCount; t++) {
      const u = (t + 0.5) / tasselCount - 0.5;
      const tz = u * dInset * 0.78 + (rand() - 0.5) * 0.012 * S;
      const tx = openSide * (wInset * 0.5 - 0.012 * S);
      const droopY = Math.max(0.008 * S - centerY, -0.022 * S - rand() * 0.008 * S);
      const tasselLen = (0.042 + rand() * 0.010) * S;
      const swayZ = (rand() - 0.5) * 0.014 * S;
      const tasselGeo = makeTaperedTube(
        [
          [0, 0, 0],
          [openSide * tasselLen * 0.55, droopY * 0.45, swayZ * 0.5],
          [openSide * tasselLen, droopY, swayZ]
        ],
        [L.rFringe * 0.85, L.rFringe * 1.05, L.rFringe * 0.52],
        5, 6, { capEnds: true }
      );
      const tasselMesh = makeMesh(`wool_tassel_${i + 1}_${t + 1}`, tasselGeo, matStripe);
      tasselMesh.position.set(jitterX + tx, centerY - 0.006 * S, jitterZ + tz);
      animGroup.add(tasselMesh);
      tasselGeo.dispose();
    }
  }

  // Woven plaid decal on top blanket face
  if (topLayerMesh) {
    mountSurfaceDecal('wool_top_plaid_decal', topLayerMesh, matPlaidTop, [L.stackW * 0.84, L.stackD * 0.82], {
      face: '+y',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  // Embossed stitched leather camp patch on top-right corner
  const patchW = 0.095 * S;
  const patchD = 0.072 * S;
  const patchH = 0.010 * S;
  const patchGeo = makeRoundedBox(patchW, patchH, patchD, 0.0035 * S, 1, 2.8);
  const patchMesh = markNamedPart(makeMesh('camp_leather_patch', patchGeo, matLeather));
  const patchX = topLayerX + (L.hasCarrierStrap ? 0.0 : L.stackW * 0.24);
  const patchZ = topLayerZ + L.stackD * 0.23;
  patchMesh.position.set(patchX, L.stackTopY + patchH * 0.25, patchZ);
  patchMesh.rotation.y = topLayerYaw - 0.04;
  animGroup.add(patchMesh);
  patchGeo.dispose();

  mountSurfaceDecal('camp_patch_emblem', patchMesh, matPatchDecal, [patchW * 0.86, patchD * 0.84], {
    face: '+y',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pr = makeMesh(`patch_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      pr.position.set(
        patchX + sx * patchW * 0.36,
        L.stackTopY + patchH * 0.72,
        patchZ + sz * patchD * 0.34
      );
      animGroup.add(pr);
    }
  }

  // 2. Secondary Massing: Heritage Leather Carrier Harness, Buckles, D-Rings & Camp Charm
  if (L.hasCarrierStrap) {
    const strapBotY = 0.004 * S;
    const strapTopY = L.stackTopY + 0.006 * S;
    const strapLoopPts = [
      [0, strapTopY, -L.strapHalfD],
      [0, strapTopY + 0.004 * S, 0],
      [0, strapTopY, L.strapHalfD],
      [0, (strapTopY + strapBotY) * 0.5, L.strapHalfD + 0.005 * S],
      [0, strapBotY, L.strapHalfD],
      [0, strapBotY, 0],
      [0, strapBotY, -L.strapHalfD],
      [0, (strapTopY + strapBotY) * 0.5, -L.strapHalfD - 0.005 * S]
    ];
    const strapGeo = makeTaperedTube(strapLoopPts, L.rStrap, 24, 8, {
      closed: true,
      profile: 'strap',
      aspect: 0.30,
      normalHint: [1, 0, 0]
    });

    const bucklePts = [
      [-0.022 * S, -0.020 * S],
      [0.022 * S, -0.020 * S],
      [0.022 * S, 0.020 * S],
      [-0.022 * S, 0.020 * S]
    ];
    const buckleHole = [
      [-0.013 * S, -0.011 * S],
      [0.013 * S, -0.011 * S],
      [0.013 * S, 0.011 * S],
      [-0.013 * S, 0.011 * S]
    ];
    const buckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bucklePts, 0.012 * S, 0.003 * S, {
      axis: 'z',
      cornerRadius: 0.005 * S,
      bevelSegments: 1,
      holes: [buckleHole]
    }));
    const pinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.0055 * S, 0.026 * S, 0.007 * S, 0.0018 * S, 1, 2.8));
    const keeperGeo = makeRoundedBox(0.036 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.6);
    const dRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 8, 14);

    for (const [idx, sx] of [[-1, -1], [1, 1]]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const xPos = sx * L.strapOffsetX;

      const strapMesh = markNamedPart(makeMesh(`carrier_strap_${sideTag}`, strapGeo, matLeather));
      strapMesh.position.set(xPos, 0, 0);
      animGroup.add(strapMesh);

      const buckleY = L.stackTopY * 0.56;
      const buckleZ = L.strapHalfD + 0.008 * S;
      const buckleMesh = markNamedPart(makeMesh(`strap_buckle_${sideTag}`, buckleGeo, matBrass));
      buckleMesh.position.set(xPos, buckleY, buckleZ);
      animGroup.add(buckleMesh);

      const pinMesh = makeMesh(`strap_buckle_pin_${sideTag}`, pinGeo, matBrass);
      pinMesh.position.set(xPos, buckleY + 0.002 * S, buckleZ + 0.004 * S);
      animGroup.add(pinMesh);

      const keeperMesh = makeMesh(`strap_keeper_${sideTag}`, keeperGeo, matLeather);
      keeperMesh.position.set(xPos, buckleY - 0.034 * S, L.strapHalfD + 0.005 * S);
      animGroup.add(keeperMesh);

      // Rear brass D-ring anchor for back_34 detail
      const dRing = makeMesh(`strap_rear_dring_${sideTag}`, dRingGeo, matBrass);
      dRing.position.set(xPos, L.stackTopY * 0.62, -L.strapHalfD - 0.009 * S);
      dRing.rotation.x = 0.25;
      animGroup.add(dRing);

      // Top brass rivets securing handle bridge to straps
      const topRivet = makeMesh(`strap_top_rivet_${sideTag}_${idx > 0 ? 'a' : 'b'}`, rivetGeo, matBrass);
      topRivet.position.set(xPos, L.stackTopY + 0.016 * S, 0);
      animGroup.add(topRivet);

      const rearRivet = makeMesh(`strap_rear_rivet_${sideTag}`, rivetGeo, matBrass);
      rearRivet.position.set(xPos, L.stackTopY * 0.76, -L.strapHalfD - 0.009 * S);
      animGroup.add(rearRivet);
    }

    strapGeo.dispose();
    buckleGeo.dispose();
    pinGeo.dispose();
    keeperGeo.dispose();
    dRingGeo.dispose();

    // Sculpted arched leather carry handle bridging the twin straps
    const handleArchH = 0.056 * S;
    const handlePts = [
      [-L.strapOffsetX, L.stackTopY + 0.006 * S, 0],
      [-L.strapOffsetX * 0.58, L.stackTopY + handleArchH * 0.86, 0],
      [0, L.stackTopY + handleArchH, 0],
      [L.strapOffsetX * 0.58, L.stackTopY + handleArchH * 0.86, 0],
      [L.strapOffsetX, L.stackTopY + 0.006 * S, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, [L.rHandle * 0.9, L.rHandle, L.rHandle * 1.08, L.rHandle, L.rHandle * 0.9], 18, 8, {
      profile: 'strap',
      aspect: 0.42,
      normalHint: [0, 0, 1],
      capEnds: true
    });
    const handleMesh = markNamedPart(makeMesh('carrier_handle', handleGeo, matLeather));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const gripWrapGeo = makeRoundedBox(L.strapOffsetX * 0.56, 0.022 * S, 0.028 * S, 0.008 * S, 1, 2.4);
    const gripWrap = markNamedPart(makeMesh('carrier_handle_grip', gripWrapGeo, matLeather));
    gripWrap.position.set(0, L.stackTopY + handleArchH, 0);
    animGroup.add(gripWrap);
    gripWrapGeo.dispose();

    // Asymmetric focal accent: glowing camp-ember resin charm clipped to front-left buckle
    const charmRingGeo = new THREE.TorusGeometry(0.011 * S, 0.003 * S, 6, 12);
    const charmRing = makeMesh('camp_charm_ring', charmRingGeo, matBrass);
    charmRing.position.set(L.strapOffsetX + 0.020 * S, L.stackTopY * 0.50, L.strapHalfD + 0.014 * S);
    charmRing.rotation.y = Math.PI * 0.35;
    animGroup.add(charmRing);
    charmRingGeo.dispose();

    const charmGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
    const charmMesh = markNamedPart(makeMesh('camp_ember_charm', charmGeo, matCharm, false));
    charmMesh.position.set(L.strapOffsetX + 0.026 * S, L.stackTopY * 0.50 - 0.020 * S, L.strapHalfD + 0.018 * S);
    charmMesh.rotation.set(0.25, 0.5, 0.15);
    animGroup.add(charmMesh);
    charmGeo.dispose();
  }

  rivetGeo.dispose();

  const stackSocketY = L.hasCarrierStrap ? L.stackTopY + 0.068 * S : L.stackTopY + 0.004 * S;
  addSocket('top_stack', animGroup, [0, stackSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_blanket_stack',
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