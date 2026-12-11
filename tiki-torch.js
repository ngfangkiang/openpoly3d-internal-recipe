// Asset: tiki_torch | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Stylized tropical bamboo tiki torch with woven basket, brass oil canister, carved tiki mask & volumetric flame.
export const meta = {
  id: 'tiki_torch',
  name: 'Tropical Bamboo Tiki Torch',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['tiki', 'torch', 'tropical', 'bamboo', 'lamp', 'lighting', 'island', 'beach', 'outdoor', 'flame'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    flame_fx: 'Top wick emitter for fire particles, smoke trails, or dynamic point light',
    top_stack: 'Snuffer cap or decorative finial mount above the torch reservoir'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'natural_bamboo',
      options: ['natural_bamboo', 'charred_mahogany', 'jade_totem']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    torchHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.15,
      min: 1.55,
      max: 2.75,
      step: 0.10
    },
    hasTikiMask: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStoneBase: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tropical Tiki Torch',
      values: { colorway: 'natural_bamboo', accentColor: '', torchHeight: 2.15, hasTikiMask: true, hasStoneBase: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Beach Stake',
      values: { colorway: 'natural_bamboo', accentColor: '', torchHeight: 1.60, hasTikiMask: false, hasStoneBase: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Chief Totem Torch',
      values: { colorway: 'charred_mahogany', accentColor: '', torchHeight: 2.70, hasTikiMask: true, hasStoneBase: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Luau Night Torch',
      values: { colorway: 'charred_mahogany', accentColor: '#FF9E2C', torchHeight: 2.25, hasTikiMask: true, hasStoneBase: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Jade Ceremony Stake',
      values: { colorway: 'jade_totem', accentColor: '#00E5FF', torchHeight: 2.40, hasTikiMask: true, hasStoneBase: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'tropical_beach_bonfire',
    'bamboo_garden_lantern',
    'carved_tiki_totem_pillar',
    'woven_rattan_patio_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeVolumetricShellPair,
    makeCanvasDecal, mountSurfaceDecal, wrapRibbonOnSurface,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['natural_bamboo', 'charred_mahogany', 'jade_totem'], 'natural_bamboo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const torchHeight = clamp(options.torchHeight, 1.55, 2.75, 2.15);
  const hasTikiMask = options.hasTikiMask !== undefined ? Boolean(options.hasTikiMask) : true;
  const hasStoneBase = options.hasStoneBase !== undefined ? Boolean(options.hasStoneBase) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, torchHeight, hasTikiMask, hasStoneBase, nightMode, scale: scaleVal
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
    natural_bamboo:   { bamboo: '#B5894C', darkWood: '#6E4726', woven: '#D4B07A', stone: '#6D747E', brass: '#D4A24C', iron: '#3A414A', flame: '#FF9E2C', flameHalo: '#FF5E1A', eye: '#FF9E2C' },
    charred_mahogany: { bamboo: '#6B4226', darkWood: '#422818', woven: '#A87D4E', stone: '#525964', brass: '#E0A84B', iron: '#2E333B', flame: '#FF8C1A', flameHalo: '#FF3B2E', eye: '#FF6B2B' },
    jade_totem:       { bamboo: '#7C9468', darkWood: '#3E5742', woven: '#C8B88A', stone: '#68757A', brass: '#C9B06B', iron: '#343F46', flame: '#00E5FF', flameHalo: '#2F88FF', eye: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.natural_bamboo;
  const flameHex = resolveHex(accentColor, pal.flame);
  const haloHex = resolveHex(accentColor, pal.flameHalo);
  const eyeHex = resolveHex(accentColor, pal.eye);

  const S = scaleVal;
  const totalH = torchHeight * S;
  const baseH = hasStoneBase ? 0.22 * S : 0.04 * S;
  const rBase = hasStoneBase ? 0.23 * S : 0.16 * S;
  const rPole = 0.042 * S;
  const rNode = 0.049 * S;
  const headH = 0.36 * S;
  const headBaseY = totalH - headH - 0.18 * S;
  const headTopY = headBaseY + headH;
  const rBasketTop = 0.135 * S;
  const rCanister = 0.088 * S;
  const canisterBotY = headBaseY + 0.08 * S;
  const canisterTopY = headTopY - 0.03 * S;
  const wickTopY = canisterTopY + 0.062 * S;
  const maskCenterY = headBaseY - 0.21 * S;
  const L = strictLayout({
    S, totalH, baseH, rBase, rPole, rNode, headH, headBaseY, headTopY,
    rBasketTop, rCanister, canisterBotY, canisterTopY, wickTopY, maskCenterY
  });

  const matBamboo = makeMat('mat_tiki_bamboo', 'wood_natural', {
    color: pal.bamboo, roughness: 0.68, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_tiki_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'bark', weathering: roleProfile.weatheringPreset
  });
  const matWoven = makeMat('mat_tiki_woven', 'cloth_accent', {
    color: pal.woven, roughness: 0.82, metalness: 0.01,
    microTexture: true, microKind: 'woven_basket'
  });
  const matStone = makeMat('mat_tiki_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matBrass = makeMat('mat_tiki_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_tiki_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matFlameCore = makeMat('mat_tiki_flame_core', 'emissive_core', {
    color: '#FFF6E5', roughness: 0.14, metalness: 0.04,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.85 : 0.45,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.45,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matFlameHalo = makeMat('mat_tiki_flame_halo', 'emissive_core', {
    color: haloHex, roughness: 0.18, metalness: 0.02,
    transparent: true, opacity: 0.56, depthWrite: false, side: THREE.FrontSide,
    emissive: haloHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: haloHex, dayEmissiveIntensity: 0.35,
    nightEmissive: haloHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matEyeGlow = makeMat('mat_tiki_eye_glow', 'emissive_core', {
    color: eyeHex, roughness: 0.12, metalness: 0.10,
    emissive: eyeHex, emissiveIntensity: nightMode ? 1.40 : 0.16,
    dayEmissive: eyeHex, dayEmissiveIntensity: 0.16,
    nightEmissive: eyeHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.natural_bamboo;
    const fHex = rHex(applied.accentColor, p.flame);
    const hHex = rHex(applied.accentColor, p.flameHalo);
    const eHex = rHex(applied.accentColor, p.eye);
    if (matByName.mat_tiki_bamboo) matByName.mat_tiki_bamboo.color.set(p.bamboo);
    if (matByName.mat_tiki_dark_wood) matByName.mat_tiki_dark_wood.color.set(p.darkWood);
    if (matByName.mat_tiki_woven) matByName.mat_tiki_woven.color.set(p.woven);
    if (matByName.mat_tiki_stone) matByName.mat_tiki_stone.color.set(p.stone);
    if (matByName.mat_tiki_brass) matByName.mat_tiki_brass.color.set(p.brass);
    if (matByName.mat_tiki_iron) matByName.mat_tiki_iron.color.set(p.iron);
    if (matByName.mat_tiki_flame_core) {
      setDayEmissive(matByName.mat_tiki_flame_core, fHex, 0.45);
      setNightEmissive(matByName.mat_tiki_flame_core, fHex, 1.85);
    }
    if (matByName.mat_tiki_flame_halo) {
      matByName.mat_tiki_flame_halo.color.set(hHex);
      setDayEmissive(matByName.mat_tiki_flame_halo, hHex, 0.35);
      setNightEmissive(matByName.mat_tiki_flame_halo, hHex, 1.45);
    }
    if (matByName.mat_tiki_eye_glow) {
      matByName.mat_tiki_eye_glow.color.set(eHex);
      setDayEmissive(matByName.mat_tiki_eye_glow, eHex, 0.16);
      setNightEmissive(matByName.mat_tiki_eye_glow, eHex, 1.40);
    }
  });

  // 1. Base assembly: carved volcanic stone plinth OR bamboo tripod ground stake
  if (hasStoneBase) {
    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0],
      [L.rBase, 0],
      [L.rBase * 0.96, L.baseH * 0.48],
      [L.rBase * 0.80, L.baseH * 0.56],
      [L.rBase * 0.72, L.baseH * 0.92],
      [L.rBase * 0.54, L.baseH],
      [0, L.baseH]
    ], 8)));
    const plinthMesh = markNamedPart(makeMesh('tiki_stone_plinth', plinthGeo, matStone));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.baseH - 0.015 * S],
      [L.rPole * 1.95, L.baseH - 0.015 * S],
      [L.rPole * 1.75, L.baseH + 0.045 * S],
      [L.rPole * 1.38, L.baseH + 0.075 * S],
      [0, L.baseH + 0.075 * S]
    ], 12));
    const collarMesh = markNamedPart(makeMesh('tiki_base_collar', collarGeo, matBrass));
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
      const rv = makeMesh(`tiki_collar_rivet_${i + 1}`, rivetGeo, matIron);
      rv.position.set(Math.cos(ang) * L.rPole * 1.72, L.baseH + 0.032 * S, Math.sin(ang) * L.rPole * 1.72);
      animGroup.add(rv);
    }
    rivetGeo.dispose();

    const pebbleAngles = [0.65, 2.55, 4.45];
    for (let i = 0; i < pebbleAngles.length; i++) {
      const pAng = pebbleAngles[i];
      const pRad = (0.046 + 0.012 * (i % 2)) * S;
      const pGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(pRad, {
        wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: 1.15, scaleY: 0.68, scaleZ: 0.95, seed: 11 + i * 7
      })));
      const pebble = makeMesh(`tiki_base_stone_${i + 1}`, pGeo, matStone);
      const dist = L.rBase * 0.78;
      pebble.position.set(Math.cos(pAng) * dist, pRad * 0.56, Math.sin(pAng) * dist);
      pebble.rotation.set(0, pAng + 0.4, (rand() - 0.5) * 0.06);
      animGroup.add(pebble);
      pGeo.dispose();
    }

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.076 * S, 0.022 * S, 0.008 * S, 2, 2.4));
    const plaqueMesh = makeMesh('tiki_base_plaque', plaqueGeo, matDarkWood);
    plaqueMesh.position.set(0, L.baseH * 0.34, L.rBase * 0.93);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const matTribalDecal = makeCanvasDecal('mat_tiki_tribal_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3B2514';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.strokeStyle = '#F2C96B';
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      for (let x = 20; x <= w - 20; x += 28) {
        const yOff = ((x - 20) / 28) % 2 === 0 ? h * 0.32 : h * 0.68;
        if (x === 20) ctx2d.moveTo(x, yOff);
        else ctx2d.lineTo(x, yOff);
      }
      ctx2d.stroke();
    }, { width: 256, height: 128, roughness: 0.48, metalness: 0.14 });
    mountSurfaceDecal('tiki_plaque_motif', plaqueMesh, matTribalDecal, [0.112 * S, 0.056 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  } else {
    const spikeRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rPole * 1.45, 0],
      [L.rPole * 1.55, 0.055 * S],
      [L.rPole * 1.18, 0.085 * S],
      [0, 0.085 * S]
    ], 12));
    const spikeRing = markNamedPart(makeMesh('tiki_stake_collar', spikeRingGeo, matIron));
    animGroup.add(spikeRing);
    spikeRingGeo.dispose();

    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.024 * S, 0.052 * S, 0.008 * S, 1, 2.4));
    for (let i = 0; i < 3; i++) {
      const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
      const fx = Math.cos(ang) * L.rBase;
      const fz = Math.sin(ang) * L.rBase;
      const strut = makeStrutBetween(
        `tiki_tripod_leg_${i + 1}`,
        [fx, 0.012 * S, fz],
        [Math.cos(ang) * L.rPole * 0.5, 0.34 * S, Math.sin(ang) * L.rPole * 0.5],
        [0.018 * S, 0.016 * S],
        matBamboo,
        { embedA: 0.008 * S, embedB: 0.02 * S, radialSeg: 8, parent: animGroup }
      );
      strut.castShadow = true;

      const footPad = makeMesh(`tiki_tripod_foot_${i + 1}`, footPadGeo, matDarkWood);
      footPad.position.set(fx, 0.012 * S, fz);
      footPad.rotation.y = -ang;
      animGroup.add(footPad);
    }
    footPadGeo.dispose();

    const tripodWrapGeo = wrapRibbonOnSurface(L.rPole * 1.18, 0.28 * S, 0.38 * S, {
      turns: 3.5, samples: 40, thickness: 0.011 * S, width: 0.018 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(makeMesh('tiki_tripod_lashing', tripodWrapGeo, matWoven));
    tripodWrapGeo.dispose();
  }

  // 2. Segmented Bamboo Shaft with authentic bulbous nodes
  const shaftBotY = hasStoneBase ? L.baseH - 0.02 * S : 0.01 * S;
  const shaftTopY = L.headBaseY + 0.11 * S;
  const segCount = Math.max(3, Math.round((shaftTopY - shaftBotY) / (0.38 * S)));
  const polePts = [[0, shaftBotY], [L.rPole * 1.06, shaftBotY]];
  for (let i = 0; i < segCount; i++) {
    const t0 = i / segCount;
    const t1 = (i + 1) / segCount;
    const y0 = shaftBotY + (shaftTopY - shaftBotY) * t0;
    const y1 = shaftBotY + (shaftTopY - shaftBotY) * t1;
    const yMid = (y0 + y1) * 0.5;
    const rSeg = L.rPole * (1.04 - 0.08 * t0);
    polePts.push([rSeg * 0.96, y0 + 0.022 * S]);
    polePts.push([rSeg * 0.93, yMid]);
    polePts.push([rSeg * 0.97, y1 - 0.022 * S]);
    if (i < segCount - 1) {
      polePts.push([L.rNode * (1.03 - 0.06 * t1), y1 - 0.007 * S]);
      polePts.push([L.rNode * (1.01 - 0.06 * t1), y1 + 0.007 * S]);
    }
  }
  polePts.push([L.rPole * 1.04, shaftTopY], [0, shaftTopY]);
  const shaftGeo = makeLatheProfile(polePts, 14);
  const shaftMesh = markNamedPart(makeMesh('tiki_bamboo_shaft', shaftGeo, matBamboo));
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  // Mid-shaft braided rope grip wrapping
  const midWrapY = shaftBotY + (shaftTopY - shaftBotY) * 0.42;
  const midWrapGeo = wrapRibbonOnSurface(L.rPole * 1.02, midWrapY - 0.045 * S, midWrapY + 0.045 * S, {
    turns: 4.0, samples: 44, thickness: 0.010 * S, width: 0.016 * S, embed: 0.002 * S, profile: 'strap'
  });
  animGroup.add(makeMesh('tiki_mid_lashing', midWrapGeo, matWoven));
  midWrapGeo.dispose();

  // 3. Carved Wooden Tiki Totem Mask (structure toggle)
  if (hasTikiMask) {
    const maskGroup = animGroup;
    const maskW = 0.165 * S;
    const maskH = 0.275 * S;
    const maskD = 0.058 * S;
    const maskZ = L.rPole + maskD * 0.42;

    const maskFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(maskW, maskH, maskD, 0.018 * S, 2, 2.35, 0.88));
    const maskFace = markNamedPart(makeMesh('tiki_mask_face', maskFaceGeo, matDarkWood));
    maskFace.position.set(0, L.maskCenterY, maskZ);
    maskGroup.add(maskFace);
    maskFaceGeo.dispose();

    const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(maskW * 1.06, 0.038 * S, 0.028 * S, 0.009 * S, 2, 2.4));
    const browMesh = makeMesh('tiki_mask_brow', browGeo, matBamboo);
    browMesh.position.set(0, L.maskCenterY + maskH * 0.25, maskZ + maskD * 0.45);
    maskGroup.add(browMesh);
    browGeo.dispose();

    const noseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.016 * S, 0.042 * S], [0.016 * S, 0.042 * S], [0.028 * S, -0.036 * S], [-0.028 * S, -0.036 * S]],
      0.028 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const noseMesh = makeMesh('tiki_mask_nose', noseGeo, matBamboo);
    noseMesh.position.set(0, L.maskCenterY + 0.008 * S, maskZ + maskD * 0.46);
    maskGroup.add(noseMesh);
    noseGeo.dispose();

    const eyeSocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.028 * S, 0.018 * S, 0.006 * S, 1, 2.4));
    const eyeGlowGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const socket = makeMesh(`tiki_mask_eye_rim_${sideTag}`, eyeSocketGeo, matIron);
      socket.position.set(sx * 0.039 * S, L.maskCenterY + 0.036 * S, maskZ + maskD * 0.44);
      socket.rotation.z = sx * -0.18;
      maskGroup.add(socket);

      const eye = makeMesh(`tiki_mask_eye_${sideTag}`, eyeGlowGeo, matEyeGlow, false);
      eye.position.set(sx * 0.039 * S, L.maskCenterY + 0.036 * S, maskZ + maskD * 0.56);
      eye.scale.set(1.15, 0.72, 0.65);
      maskGroup.add(eye);
    }
    eyeSocketGeo.dispose();
    eyeGlowGeo.dispose();

    const mouthFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(maskW * 0.74, 0.056 * S, 0.020 * S, 0.008 * S, 1, 2.4));
    const mouthFrame = makeMesh('tiki_mask_mouth', mouthFrameGeo, matIron);
    mouthFrame.position.set(0, L.maskCenterY - maskH * 0.25, maskZ + maskD * 0.44);
    maskGroup.add(mouthFrame);
    mouthFrameGeo.dispose();

    const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.019 * S, 0.032 * S, 0.016 * S, 0.004 * S, 1, 2.4));
    for (let t = 0; t < 4; t++) {
      const tx = (-0.039 + t * 0.026) * S;
      const tooth = makeMesh(`tiki_mask_tooth_${t + 1}`, toothGeo, matWoven);
      tooth.position.set(tx, L.maskCenterY - maskH * 0.25, maskZ + maskD * 0.52);
      maskGroup.add(tooth);
    }
    toothGeo.dispose();

    // Twin rope lashings wrapping around pole + rear knot block for 360-degree detail
    const maskTieGeo = new THREE.TorusGeometry(L.rPole * 1.18, 0.010 * S, 8, 16);
    for (const [idx, yOff] of [[1, maskH * 0.28], [2, -maskH * 0.28]]) {
      const tie = makeMesh(`tiki_mask_lashing_${idx}`, maskTieGeo, matWoven);
      tie.rotation.x = Math.PI * 0.5;
      tie.position.set(0, L.maskCenterY + yOff, 0);
      maskGroup.add(tie);
    }
    maskTieGeo.dispose();

    const rearKnotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.088 * S, 0.026 * S, 0.008 * S, 1, 2.4));
    const rearKnot = makeMesh('tiki_mask_rear_knot', rearKnotGeo, matWoven);
    rearKnot.position.set(0, L.maskCenterY, -(L.rPole + 0.008 * S));
    maskGroup.add(rearKnot);
    rearKnotGeo.dispose();

    const tasselCordGeo = makeTaperedTube(
      [[0, L.maskCenterY - 0.035 * S, -(L.rPole + 0.016 * S)], [0.008 * S, L.maskCenterY - 0.12 * S, -(L.rPole + 0.024 * S)], [-0.006 * S, L.maskCenterY - 0.19 * S, -(L.rPole + 0.020 * S)]],
      [0.007 * S, 0.006 * S, 0.005 * S], 10, 6
    );
    maskGroup.add(makeMesh('tiki_rear_tassel_cord', tasselCordGeo, matWoven));
    tasselCordGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
    const rearBead = makeMesh('tiki_rear_tassel_bead', beadGeo, matBrass);
    rearBead.position.set(-0.006 * S, L.maskCenterY - 0.195 * S, -(L.rPole + 0.020 * S));
    maskGroup.add(rearBead);
    beadGeo.dispose();
  }

  // 4. Woven Split-Bamboo Chalice Basket & Brass Oil Canister
  const neckWrapGeo = wrapRibbonOnSurface(L.rPole * 1.06, L.headBaseY - 0.035 * S, L.headBaseY + 0.045 * S, {
    turns: 4.5, samples: 48, thickness: 0.011 * S, width: 0.016 * S, embed: 0.002 * S, profile: 'strap'
  });
  const neckWrap = markNamedPart(makeMesh('tiki_head_lashing', neckWrapGeo, matWoven));
  animGroup.add(neckWrap);
  neckWrapGeo.dispose();

  const ribCount = 8;
  for (let i = 0; i < ribCount; i++) {
    const ang = (i * Math.PI * 2) / ribCount;
    const cA = Math.cos(ang);
    const sA = Math.sin(ang);
    const r0 = L.rPole * 0.92;
    const r1 = L.rBasketTop * 0.68;
    const r2 = L.rBasketTop * 0.96;
    const r3 = L.rBasketTop;
    const ribPts = [
      [cA * r0, L.headBaseY, sA * r0],
      [cA * r1, L.headBaseY + L.headH * 0.34, sA * r1],
      [cA * r2, L.headBaseY + L.headH * 0.72, sA * r2],
      [cA * r3, L.headTopY + 0.014 * S, sA * r3]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.011 * S, 0.013 * S, 0.012 * S, 0.010 * S], 12, 6, { profile: 'strap', aspect: 0.55 });
    animGroup.add(makeMesh(`tiki_basket_rib_${i + 1}`, ribGeo, matBamboo));
    ribGeo.dispose();
  }

  const hoopSpecs = [
    { name: 'tiki_basket_hoop_bot', y: L.headBaseY + L.headH * 0.32, rad: L.rBasketTop * 0.70, tube: 0.013 * S },
    { name: 'tiki_basket_hoop_mid', y: L.headBaseY + L.headH * 0.68, rad: L.rBasketTop * 0.97, tube: 0.014 * S },
    { name: 'tiki_basket_hoop_top', y: L.headTopY, rad: L.rBasketTop * 1.03, tube: 0.017 * S }
  ];
  for (const hs of hoopSpecs) {
    const hGeo = new THREE.TorusGeometry(hs.rad, hs.tube, 8, 22);
    const hMesh = markNamedPart(makeMesh(hs.name, hGeo, matWoven));
    hMesh.rotation.x = Math.PI * 0.5;
    hMesh.position.set(0, hs.y, 0);
    animGroup.add(hMesh);
    hGeo.dispose();
  }

  const canisterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.canisterBotY],
    [L.rCanister * 0.58, L.canisterBotY],
    [L.rCanister * 0.92, L.canisterBotY + 0.06 * S],
    [L.rCanister, L.canisterTopY - 0.055 * S],
    [L.rCanister * 0.86, L.canisterTopY - 0.015 * S],
    [L.rCanister * 0.44, L.canisterTopY],
    [0, L.canisterTopY]
  ], 16));
  const canisterMesh = markNamedPart(makeMesh('tiki_oil_canister', canisterGeo, matBrass));
  animGroup.add(canisterMesh);
  canisterGeo.dispose();

  const wickCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.canisterTopY - 0.008 * S],
    [0.036 * S, L.canisterTopY - 0.008 * S],
    [0.034 * S, L.canisterTopY + 0.028 * S],
    [0.022 * S, L.canisterTopY + 0.036 * S],
    [0, L.canisterTopY + 0.036 * S]
  ], 12));
  const wickCollar = markNamedPart(makeMesh('tiki_wick_collar', wickCollarGeo, matIron));
  animGroup.add(wickCollar);
  wickCollarGeo.dispose();

  const wickGeo = makeTaperedTube(
    [[0, L.canisterTopY + 0.024 * S, 0], [0.004 * S, L.wickTopY - 0.012 * S, 0], [0, L.wickTopY, 0.003 * S]],
    [0.014 * S, 0.013 * S, 0.010 * S], 8, 8
  );
  animGroup.add(makeMesh('tiki_wick', wickGeo, matWoven));
  wickGeo.dispose();

  // Asymmetric hanging brass snuffer cap + chain on +X side
  const snufferAnchor = [L.rBasketTop * 1.02, L.headTopY - 0.005 * S, 0.015 * S];
  const snufferTop = [L.rBasketTop * 1.30, L.headTopY - 0.145 * S, 0.028 * S];
  const snufferChain = makeStrutBetween(
    'tiki_snuffer_chain',
    snufferAnchor,
    snufferTop,
    0.006 * S,
    matIron,
    { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
  );
  snufferChain.castShadow = true;

  const rSnuffer = 0.034 * S;
  const snufferGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.052 * S],
    [rSnuffer, -0.052 * S],
    [rSnuffer * 0.86, -0.016 * S],
    [rSnuffer * 0.34, 0.008 * S],
    [0, 0.012 * S]
  ], 12));
  const snufferMesh = markNamedPart(makeMesh('tiki_snuffer_cap', snufferGeo, matBrass));
  snufferMesh.position.set(snufferTop[0], snufferTop[1], snufferTop[2]);
  snufferMesh.rotation.z = 0.14;
  animGroup.add(snufferMesh);
  snufferGeo.dispose();

  // 5. Multi-layer Stylized Volumetric Flame
  const rFlame = 0.048 * S;
  const flameH = 0.215 * S;
  const flameGeo = makeLatheProfile([
    [0, 0],
    [rFlame * 0.56, 0.018 * S],
    [rFlame, 0.068 * S],
    [rFlame * 0.78, 0.128 * S],
    [rFlame * 0.34, 0.178 * S],
    [0, flameH]
  ], 14);
  const flamePair = makeVolumetricShellPair('tiki_flame', flameGeo, matFlameCore, matFlameHalo, {
    coreScale: 0.72,
    gltfSafeOpaqueCore: true
  });
  flamePair.group.position.set(0, L.wickTopY - 0.012 * S, 0);
  markNamedPart(flamePair.coreMesh);
  animGroup.add(flamePair.group);
  flameGeo.dispose();

  const lickOffsets = [
    { name: 'tiki_flame_lick_l', pos: [0.022 * S, L.wickTopY + 0.045 * S, 0.010 * S], rot: [0.12, 0.4, -0.22], sc: [0.46, 0.58, 0.46] },
    { name: 'tiki_flame_lick_r', pos: [-0.020 * S, L.wickTopY + 0.052 * S, -0.012 * S], rot: [-0.14, -0.5, 0.24], sc: [0.42, 0.52, 0.42] }
  ];
  const lickGeo = makeLatheProfile([
    [0, 0],
    [rFlame * 0.52, 0.032 * S],
    [rFlame * 0.28, 0.095 * S],
    [0, 0.145 * S]
  ], 10);
  for (const lk of lickOffsets) {
    const lickMesh = makeMesh(lk.name, lickGeo, matFlameCore, false);
    lickMesh.position.set(lk.pos[0], lk.pos[1], lk.pos[2]);
    lickMesh.rotation.set(lk.rot[0], lk.rot[1], lk.rot[2]);
    lickMesh.scale.set(lk.sc[0], lk.sc[1], lk.sc[2]);
    animGroup.add(lickMesh);
  }
  lickGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('flame_fx', animGroup, [0, L.wickTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('top_stack', animGroup, [0, L.canisterTopY + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_tiki_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, Math.max(L.baseH, 0.12 * S) * 0.5, 0],
    halfExtents: [L.rBase, Math.max(L.baseH, 0.12 * S) * 0.5, L.rBase],
    layer: 'prop'
  });
  addCollider({
    name: 'col_tiki_shaft_head',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.totalH * 0.52, 0],
    radius: L.rBasketTop * 0.85,
    height: L.totalH * 0.92,
    axis: 'y',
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