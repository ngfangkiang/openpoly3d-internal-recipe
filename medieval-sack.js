// Asset: medieval_sack | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'medieval_sack',
  name: 'Medieval Supply Sack',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'loot_source', 'destructible_cover', 'customizable_colorway'],
  sceneTags: ['medieval', 'sack', 'burlap', 'supply', 'grain', 'dungeon', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the sack for stacking small lanterns, maps, or pouches',
    interior_socket: 'Mouth cavity anchor for overflowing grain, coins, or glowing loot',
    slot_1: 'Floor anchor beside the sack base for companion bottles or spilled coins'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'harvest_burlap',
      options: ['harvest_burlap', 'tavern_grain', 'royal_treasury']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sackFullness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.78,
      max: 1.22,
      step: 0.04
    },
    mouthState: {
      type: 'select',
      group: 'structure',
      default: 'cinched_rope',
      options: ['cinched_rope', 'open_spilling']
    },
    hasSidePouchAndPatch: {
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
      min: 0.70,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Harvest Burlap Sack',
      values: { colorway: 'harvest_burlap', accentColor: '', sackFullness: 1.0, mouthState: 'cinched_rope', hasSidePouchAndPatch: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Lean Tavern Ration Sack',
      values: { colorway: 'tavern_grain', accentColor: '', sackFullness: 0.80, mouthState: 'cinched_rope', hasSidePouchAndPatch: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Treasury Spoils Sack',
      values: { colorway: 'royal_treasury', accentColor: '', sackFullness: 1.20, mouthState: 'open_spilling', hasSidePouchAndPatch: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Sealed Treasury Sack',
      values: { colorway: 'royal_treasury', accentColor: '#00E5FF', sackFullness: 1.04, mouthState: 'open_spilling', hasSidePouchAndPatch: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Tavern Grain Sack',
      values: { colorway: 'tavern_grain', accentColor: '#FF9E2C', sackFullness: 1.12, mouthState: 'open_spilling', hasSidePouchAndPatch: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_dungeon_crate',
    'medieval_oak_barrel',
    'gold_coin_pouch',
    'merchant_hand_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeTaperedTube, makeRoundedBox, makeSmoothBlob,
    makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['harvest_burlap', 'tavern_grain', 'royal_treasury'], 'harvest_burlap');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sackFullness = clamp(options.sackFullness, 0.78, 1.22, 1.0);
  const mouthState = pick(options.mouthState, ['cinched_rope', 'open_spilling'], 'cinched_rope');
  const hasSidePouchAndPatch = options.hasSidePouchAndPatch !== undefined ? Boolean(options.hasSidePouchAndPatch) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, sackFullness, mouthState, hasSidePouchAndPatch, nightMode, scale: scaleVal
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
    harvest_burlap: {
      burlap: '#B89464', patch: '#8F6A43', rope: '#D6B987', leather: '#623D22',
      brass: '#D4A24C', contents: '#E5B95C', seal: '#C93B4B', gem: '#FF9E2C',
      decalBg: '#8E6A41', decalInk: '#3D2614'
    },
    tavern_grain: {
      burlap: '#C7AE82', patch: '#7C6245', rope: '#A68352', leather: '#52341E',
      brass: '#B88D44', contents: '#EFE0B4', seal: '#3B8C5A', gem: '#FF9E2C',
      decalBg: '#A3885E', decalInk: '#382515'
    },
    royal_treasury: {
      burlap: '#8B4A4A', patch: '#5E3838', rope: '#E0B95B', leather: '#3F2722',
      brass: '#F2C14E', contents: '#F4C430', seal: '#2F6FD6', gem: '#00E5FF',
      decalBg: '#6B3438', decalInk: '#F2C14E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.harvest_burlap;
  const gemHex = resolveHex(accentColor, pal.gem);
  const isOpen = mouthState === 'open_spilling';

  const S = scaleVal;
  const rBelly = 0.28 * sackFullness * S;
  const bellyScaleX = 1.06;
  const bellyScaleZ = 0.94;
  const bodyH = (isOpen ? 0.56 : 0.62) * S;
  const neckY = 0.54 * S;
  const rNeck = 0.115 * sackFullness * S;
  const rOpenRim = 0.175 * sackFullness * S;
  const rRope = 0.017 * S;
  const ruffleH = 0.16 * S;
  const rMini = 0.135 * S;
  const miniH = 0.27 * S;
  const miniX = -(rBelly * bellyScaleX + rMini + 0.022 * S);
  const miniZ = 0.06 * S;
  const topY = isOpen ? bodyH + 0.08 * S : neckY + ruffleH;

  const L = strictLayout({
    S, rBelly, bellyScaleX, bellyScaleZ, bodyH, neckY, rNeck, rOpenRim,
    rRope, ruffleH, rMini, miniH, miniX, miniZ, topY
  });

  const matBurlap = makeMat('mat_sack_burlap', 'cloth_accent', {
    color: pal.burlap,
    roughness: Math.max(0.86, roleProfile.roughnessLadder.fabricOrWood || 0.88),
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matPatch = makeMat('mat_sack_patch', 'cloth_accent', {
    color: pal.patch,
    roughness: 0.84,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matRope = makeMat('mat_sack_rope', 'wood_natural', {
    color: pal.rope,
    roughness: 0.82,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matLeather = makeMat('mat_sack_leather', 'secondary_trim', {
    color: pal.leather,
    roughness: 0.68,
    metalness: 0.04,
    microTexture: true,
    microKind: 'leather'
  });
  const matBrass = makeMat('mat_sack_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matContents = makeMat('mat_sack_contents', 'primary_surface', {
    color: pal.contents,
    roughness: colorway === 'royal_treasury' ? 0.28 : 0.72,
    metalness: colorway === 'royal_treasury' ? 0.54 : 0.02,
    hdrMetalness: colorway === 'royal_treasury' ? 0.88 : 0.02
  });
  const matSeal = makeMat('mat_sack_seal', 'secondary_trim', {
    color: pal.seal,
    roughness: 0.42,
    metalness: 0.06
  });
  const matGem = makeMat('mat_sack_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.harvest_burlap;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_sack_burlap) matByName.mat_sack_burlap.color.set(p.burlap);
    if (matByName.mat_sack_patch) matByName.mat_sack_patch.color.set(p.patch);
    if (matByName.mat_sack_rope) matByName.mat_sack_rope.color.set(p.rope);
    if (matByName.mat_sack_leather) matByName.mat_sack_leather.color.set(p.leather);
    if (matByName.mat_sack_brass) matByName.mat_sack_brass.color.set(p.brass);
    if (matByName.mat_sack_seal) matByName.mat_sack_seal.color.set(p.seal);
    if (matByName.mat_sack_contents) {
      matByName.mat_sack_contents.color.set(p.contents);
      const isTreasury = applied.colorway === 'royal_treasury';
      setBasePbr(matByName.mat_sack_contents, {
        roughness: isTreasury ? 0.28 : 0.72,
        metalness: isTreasury ? 0.54 : 0.02,
        hdrMetalness: isTreasury ? 0.88 : 0.02
      });
    }
    if (matByName.mat_sack_gem) {
      matByName.mat_sack_gem.color.set(gHex);
      setDayEmissive(matByName.mat_sack_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_sack_gem, gHex, 1.35);
    }
  });

  const bodyProfile = isOpen
    ? [
      [0, 0],
      [L.rBelly * 0.78, 0.0],
      [L.rBelly * 0.96, 0.055 * S],
      [L.rBelly * 1.03, 0.16 * S],
      [L.rBelly * 0.99, 0.30 * S],
      [L.rBelly * 0.86, 0.43 * S],
      [L.rOpenRim * 1.06, L.bodyH - 0.04 * S],
      [L.rOpenRim * 1.12, L.bodyH],
      [L.rOpenRim * 0.92, L.bodyH + 0.012 * S],
      [L.rOpenRim * 0.82, L.bodyH - 0.055 * S],
      [L.rOpenRim * 0.72, L.bodyH - 0.16 * S],
      [0, L.bodyH - 0.17 * S]
    ]
    : [
      [0, 0],
      [L.rBelly * 0.78, 0.0],
      [L.rBelly * 0.97, 0.055 * S],
      [L.rBelly * 1.04, 0.17 * S],
      [L.rBelly * 0.98, 0.31 * S],
      [L.rBelly * 0.79, 0.44 * S],
      [L.rNeck * 1.12, L.neckY - 0.03 * S],
      [L.rNeck * 0.96, L.neckY],
      [L.rNeck * 1.05, L.neckY + 0.025 * S],
      [0, L.neckY + 0.03 * S]
    ];

  const bodyGeo = makeLatheProfile(bodyProfile, 24, [L.bellyScaleX, 1.0, L.bellyScaleZ], 48);
  const bodyMesh = markNamedPart(makeMesh('sack_body', bodyGeo, matBurlap));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const earGeo = makeSmoothBlob(0.068 * S, {
    wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.6, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.88, seed: 11
  });
  for (const sx of [-1, 1]) {
    const ear = markNamedPart(makeMesh(`sack_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matBurlap));
    ear.position.set(sx * (L.rBelly * L.bellyScaleX * 0.84), 0.062 * S, 0.015 * S);
    ear.rotation.set(0.08, sx * 0.18, -sx * 0.32);
    animGroup.add(ear);
  }
  earGeo.dispose();

  for (const sx of [-1, 1]) {
    const seamPts = [
      [sx * L.rBelly * L.bellyScaleX * 0.90, 0.05 * S, 0],
      [sx * L.rBelly * L.bellyScaleX * 1.02, 0.17 * S, 0],
      [sx * L.rBelly * L.bellyScaleX * 0.96, 0.31 * S, 0],
      [sx * L.rBelly * L.bellyScaleX * 0.78, 0.44 * S, 0],
      [sx * (isOpen ? L.rOpenRim * 1.02 : L.rNeck * 1.02) * L.bellyScaleX, isOpen ? L.bodyH - 0.03 * S : L.neckY - 0.01 * S, 0]
    ];
    const seamGeo = makeTaperedTube(seamPts, [0.014 * S, 0.016 * S, 0.015 * S, 0.013 * S, 0.011 * S], 12, 6, {
      profile: 'round', capEnds: true
    });
    const seamMesh = makeMesh(`sack_seam_${sx > 0 ? 'l' : 'r'}`, seamGeo, matPatch);
    animGroup.add(seamMesh);
    seamGeo.dispose();
  }

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const topR = isOpen ? L.rOpenRim * 0.98 : L.rNeck * 0.98;
    const pleatPts = [
      [ca * L.rBelly * 0.95 * L.bellyScaleX, 0.24 * S, sa * L.rBelly * 0.95 * L.bellyScaleZ],
      [ca * L.rBelly * 0.85 * L.bellyScaleX, 0.37 * S, sa * L.rBelly * 0.85 * L.bellyScaleZ],
      [ca * ((L.rBelly * 0.72 + topR) * 0.5) * L.bellyScaleX, isOpen ? 0.48 * S : 0.47 * S, sa * ((L.rBelly * 0.72 + topR) * 0.5) * L.bellyScaleZ],
      [ca * topR * L.bellyScaleX, isOpen ? L.bodyH - 0.02 * S : L.neckY, sa * topR * L.bellyScaleZ]
    ];
    const pleatGeo = makeTaperedTube(pleatPts, [0.012 * S, 0.022 * S, 0.020 * S, 0.015 * S], 10, 6, {
      profile: 'round', capEnds: true
    });
    const pleat = makeMesh(`sack_pleat_${i + 1}`, pleatGeo, matBurlap);
    animGroup.add(pleat);
    pleatGeo.dispose();
  }

  const rearPatchGeo = makeCurvedPatch(0.16 * S, 0.12 * S, 0.014 * S, 1.8, 0.9, { segX: 8, segY: 6, oval: 0.25 });
  const rearPatch = markNamedPart(makeMesh('sack_rear_patch', rearPatchGeo, matLeather));
  rearPatch.position.set(0, 0.29 * S, -(L.rBelly * L.bellyScaleZ * 0.98 + 0.004 * S));
  rearPatch.rotation.y = Math.PI;
  animGroup.add(rearPatch);
  rearPatchGeo.dispose();

  const grommetGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
  for (const [gi, gx] of [[1, -0.048 * S], [2, 0.048 * S]]) {
    const grommet = makeMesh(`sack_grommet_${gi}`, grommetGeo, matBrass);
    grommet.position.set(gx, 0.29 * S, -(L.rBelly * L.bellyScaleZ * 0.99 + 0.010 * S));
    animGroup.add(grommet);
  }
  grommetGeo.dispose();

  const matGuildDecal = makeCanvasDecal('mat_sack_guild_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.decalBg,
      primaryColor: pal.decalInk,
      accentColor: pal.brass,
      transparentBg: true
    });
  }, { width: 256, height: 256, roughness: 0.78, metalness: 0.04, clipCircle: true });
  mountSurfaceDecal('sack_guild_decal', bodyMesh, matGuildDecal, [0.22 * S, 0.22 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (!isOpen) {
    const ruffleProfile = [
      [0, 0],
      [L.rNeck * 0.88, 0.0],
      [L.rNeck * 1.18, 0.045 * S],
      [L.rNeck * 1.56, 0.115 * S],
      [L.rNeck * 1.68, L.ruffleH * 0.92],
      [L.rNeck * 1.48, L.ruffleH],
      [L.rNeck * 1.12, L.ruffleH * 0.72],
      [L.rNeck * 0.55, 0.055 * S],
      [0, 0.045 * S]
    ];
    const ruffleGeo = makeLatheProfile(ruffleProfile, 18, [1.08, 1.0, 0.92], 42);
    const ruffleMesh = markNamedPart(makeMesh('sack_mouth_ruffle', ruffleGeo, matBurlap));
    ruffleMesh.position.set(0, L.neckY - 0.01 * S, 0);
    animGroup.add(ruffleMesh);
    ruffleGeo.dispose();

    const foldGeo = makeSmoothBlob(0.055 * S, {
      wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.0, scaleX: 1.15, scaleY: 1.35, scaleZ: 0.65, seed: 23
    });
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI * 0.5) + 0.35;
      const fold = makeMesh(`sack_ruffle_fold_${i + 1}`, foldGeo, matBurlap);
      fold.position.set(
        Math.cos(a) * L.rNeck * 1.24,
        L.neckY + L.ruffleH * 0.56,
        Math.sin(a) * L.rNeck * 1.12
      );
      fold.rotation.set((rand() - 0.5) * 0.12, -a + Math.PI * 0.5, (rand() - 0.5) * 0.14);
      animGroup.add(fold);
    }
    foldGeo.dispose();

    for (let li = 0; li < 2; li++) {
      const loopPts = [];
      const loopSegs = 16;
      const yLoop = L.neckY - 0.014 * S + li * (L.rRope * 1.65);
      const radLoop = L.rNeck * (1.06 + li * 0.04);
      for (let j = 0; j < loopSegs; j++) {
        const th = (j / loopSegs) * Math.PI * 2;
        loopPts.push([
          Math.cos(th) * radLoop * L.bellyScaleX,
          yLoop + Math.sin(th * 2 + li) * 0.004 * S,
          Math.sin(th) * radLoop * L.bellyScaleZ
        ]);
      }
      const loopGeo = makeTaperedTube(loopPts, L.rRope, 24, 8, { closed: true, profile: 'round' });
      const loopMesh = markNamedPart(makeMesh(`sack_rope_loop_${li + 1}`, loopGeo, matRope));
      animGroup.add(loopMesh);
      loopGeo.dispose();
    }

    const knotZ = L.rNeck * 1.12 * L.bellyScaleZ + L.rRope * 0.9;
    const knotGeo = makeSmoothBlob(0.032 * S, {
      wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.2, scaleX: 1.25, scaleY: 0.92, scaleZ: 0.85, seed: 31
    });
    const knotMesh = markNamedPart(makeMesh('sack_rope_knot', knotGeo, matRope));
    knotMesh.position.set(0.02 * S, L.neckY, knotZ);
    animGroup.add(knotMesh);
    knotGeo.dispose();

    const tailLPts = [
      [0.015 * S, L.neckY, knotZ],
      [-0.035 * S, L.neckY - 0.06 * S, knotZ + 0.055 * S],
      [-0.075 * S, L.neckY - 0.14 * S, L.rBelly * 0.92 * L.bellyScaleZ + 0.032 * S],
      [-0.095 * S, L.neckY - 0.21 * S, L.rBelly * 0.99 * L.bellyScaleZ + 0.028 * S]
    ];
    const tailRPts = [
      [0.025 * S, L.neckY, knotZ],
      [0.085 * S, L.neckY - 0.05 * S, knotZ + 0.050 * S],
      [0.135 * S, L.neckY - 0.12 * S, L.rBelly * 0.88 * L.bellyScaleZ + 0.034 * S],
      [0.155 * S, L.neckY - 0.19 * S, L.rBelly * 0.93 * L.bellyScaleZ + 0.030 * S]
    ];
    const tailLGeo = makeTaperedTube(tailLPts, [0.015 * S, 0.014 * S, 0.013 * S, 0.011 * S], 12, 7, { capEnds: true });
    const tailRGeo = makeTaperedTube(tailRPts, [0.015 * S, 0.014 * S, 0.013 * S, 0.011 * S], 12, 7, { capEnds: true });
    animGroup.add(makeMesh('sack_rope_tail_l', tailLGeo, matRope));
    animGroup.add(makeMesh('sack_rope_tail_r', tailRGeo, matRope));
    tailLGeo.dispose();
    tailRGeo.dispose();

    const tagX = 0.105 * S;
    const tagY = L.neckY - 0.105 * S;
    const tagZ = L.rBelly * 0.85 * L.bellyScaleZ + 0.048 * S;
    makeStrutBetween('sack_tag_cord', [0.025 * S, L.neckY - 0.005 * S, knotZ], [tagX, tagY + 0.042 * S, tagZ], 0.006 * S, matRope, {
      embed: 0.008 * S, radialSeg: 6, parent: animGroup
    });

    const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.108 * S, 0.016 * S, 0.006 * S, 2, 2.5));
    const tagMesh = markNamedPart(makeMesh('sack_hang_tag', tagGeo, matLeather));
    tagMesh.position.set(tagX, tagY, tagZ);
    tagMesh.rotation.set(-0.22, 0.28, 0.14);
    animGroup.add(tagMesh);
    tagGeo.dispose();

    const sealGeo = new THREE.CylinderGeometry(0.026 * S, 0.028 * S, 0.012 * S, 10);
    const sealMesh = makeMesh('sack_wax_seal', sealGeo, matSeal);
    sealMesh.rotation.x = Math.PI * 0.5;
    sealMesh.position.set(0, -0.018 * S, 0.010 * S);
    tagMesh.add(sealMesh);
    sealGeo.dispose();

    const runeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
    const runeGem = markNamedPart(makeMesh('sack_rune_gem', runeGemGeo, matGem, false));
    runeGem.position.set(0, -0.018 * S, 0.019 * S);
    tagMesh.add(runeGem);
    runeGemGeo.dispose();
  } else {
    const cuffPts = [];
    const cuffSegs = 20;
    for (let i = 0; i < cuffSegs; i++) {
      const th = (i / cuffSegs) * Math.PI * 2;
      cuffPts.push([
        Math.cos(th) * L.rOpenRim * 1.06 * L.bellyScaleX,
        L.bodyH - 0.012 * S + Math.sin(th * 3) * 0.009 * S,
        Math.sin(th) * L.rOpenRim * 1.06 * L.bellyScaleZ
      ]);
    }
    const cuffGeo = makeTaperedTube(cuffPts, 0.036 * S, 28, 10, { closed: true, profile: 'round' });
    const cuffMesh = markNamedPart(makeMesh('sack_rolled_cuff', cuffGeo, matBurlap));
    animGroup.add(cuffMesh);
    cuffGeo.dispose();

    const moundGeo = makeSmoothBlob(L.rOpenRim * 0.88, {
      wSeg: 14, hSeg: 10, amp: 0.09, freq: 3.4, scaleX: L.bellyScaleX, scaleY: 0.56, scaleZ: L.bellyScaleZ, seed: 41
    });
    const moundMesh = markNamedPart(makeMesh('sack_contents_mound', moundGeo, matContents));
    moundMesh.position.set(0, L.bodyH - 0.035 * S, 0);
    animGroup.add(moundMesh);
    moundGeo.dispose();

    const nuggetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.038 * S, 0.006 * S, 1, 2.4));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    const topPieces = [
      [-0.065, 0.042, 0.038, false],
      [0.058, 0.048, -0.025, false],
      [-0.015, 0.062, -0.052, false],
      [0.068, 0.035, 0.052, false],
      [0.012, 0.072, 0.022, true],
      [-0.052, 0.056, -0.018, true]
    ];
    for (let i = 0; i < topPieces.length; i++) {
      const [px, py, pz, isGem] = topPieces[i];
      const piece = makeMesh(`sack_content_piece_${i + 1}`, isGem ? gemGeo : nuggetGeo, isGem ? matGem : matBrass, !isGem);
      piece.position.set(px * S, L.bodyH - 0.012 * S + py * S, pz * S);
      piece.rotation.set(0.25 * (i + 1), 0.7 * (i + 1), 0.18 * i);
      animGroup.add(piece);
    }

    const spillX = L.rBelly * L.bellyScaleX * 0.82 + 0.11 * S;
    const spillZ = L.rBelly * L.bellyScaleZ * 0.65 + 0.06 * S;
    const spillGeo = makeSmoothBlob(0.095 * S, {
      wSeg: 12, hSeg: 8, amp: 0.10, freq: 3.2, scaleX: 1.25, scaleY: 0.34, scaleZ: 1.05, seed: 53
    });
    const spillMesh = markNamedPart(makeMesh('sack_spill_mound', spillGeo, matContents));
    spillMesh.position.set(spillX, 0.024 * S, spillZ);
    animGroup.add(spillMesh);
    spillGeo.dispose();

    const spillPiece1 = makeMesh('sack_spill_piece_1', nuggetGeo, matBrass);
    spillPiece1.position.set(spillX + 0.035 * S, 0.044 * S, spillZ + 0.018 * S);
    spillPiece1.rotation.set(0.18, 0.8, 0.12);
    animGroup.add(spillPiece1);

    const spillGem = makeMesh('sack_spill_gem_1', gemGeo, matGem, false);
    spillGem.position.set(spillX - 0.028 * S, 0.048 * S, spillZ - 0.015 * S);
    spillGem.rotation.set(0.4, 1.1, 0.25);
    animGroup.add(spillGem);
    nuggetGeo.dispose();
    gemGeo.dispose();

    const coilPts = [];
    const coilX = -L.rBelly * L.bellyScaleX * 0.25;
    const coilZ = L.rBelly * L.bellyScaleZ + 0.095 * S;
    for (let i = 0; i < 16; i++) {
      const th = (i / 16) * Math.PI * 2;
      coilPts.push([coilX + Math.cos(th) * 0.072 * S, L.rRope, coilZ + Math.sin(th) * 0.058 * S]);
    }
    const coilGeo = makeTaperedTube(coilPts, L.rRope * 0.92, 20, 7, { closed: true });
    animGroup.add(markNamedPart(makeMesh('sack_untied_rope_coil', coilGeo, matRope)));
    coilGeo.dispose();
  }

  if (hasSidePouchAndPatch) {
    const patchGeo = makeCurvedPatch(0.145 * S, 0.125 * S, 0.012 * S, 1.6, 1.1, { segX: 8, segY: 6, oval: 0.12 });
    const patchMesh = markNamedPart(makeMesh('sack_repair_patch', patchGeo, matPatch));
    const patchAng = 0.68;
    patchMesh.position.set(
      Math.sin(patchAng) * (L.rBelly * L.bellyScaleX * 0.98 + 0.004 * S),
      0.24 * S,
      Math.cos(patchAng) * (L.rBelly * L.bellyScaleZ * 0.98 + 0.004 * S)
    );
    patchMesh.rotation.set(0.06, patchAng, -0.08);
    animGroup.add(patchMesh);
    patchGeo.dispose();

    const stitchGeo = makeRoundedBox(0.026 * S, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.2);
    const stitchCoords = [[-0.052, 0.044], [0.052, 0.044], [-0.052, -0.044], [0.052, -0.044]];
    for (let si = 0; si < stitchCoords.length; si++) {
      const [sx, sy] = stitchCoords[si];
      const st = makeMesh(`sack_patch_stitch_${si + 1}`, stitchGeo, matRope);
      st.position.set(sx * S, sy * S, 0.008 * S);
      st.rotation.z = (si % 2 === 0 ? 1 : -1) * 0.65;
      patchMesh.add(st);
    }
    stitchGeo.dispose();

    const strapPts = [];
    for (let i = 0; i <= 14; i++) {
      const t = i / 14;
      const th = -0.35 + t * Math.PI * 1.35;
      const yStrap = (0.14 + Math.sin(t * Math.PI) * 0.24) * S;
      const rFactor = 0.98 + (1 - Math.abs(t - 0.5) * 2) * 0.05;
      strapPts.push([
        Math.cos(th) * L.rBelly * L.bellyScaleX * rFactor,
        yStrap,
        Math.sin(th) * L.rBelly * L.bellyScaleZ * rFactor
      ]);
    }
    const strapGeo = makeTaperedTube(strapPts, 0.016 * S, 20, 6, { profile: 'strap', aspect: 0.45, capEnds: true });
    animGroup.add(markNamedPart(makeMesh('sack_carry_strap', strapGeo, matLeather)));
    strapGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.044 * S, 0.018 * S, 0.006 * S, 1, 2.8));
    const buckleMesh = markNamedPart(makeMesh('sack_strap_buckle', buckleGeo, matBrass));
    buckleMesh.position.set(
      -L.rBelly * L.bellyScaleX * 0.68,
      0.35 * S,
      -L.rBelly * L.bellyScaleZ * 0.72
    );
    buckleMesh.rotation.set(0.18, -Math.PI * 0.75, 0.14);
    animGroup.add(buckleMesh);
    buckleGeo.dispose();

    const miniProfile = [
      [0, 0],
      [L.rMini * 0.76, 0.0],
      [L.rMini * 1.02, 0.065 * S],
      [L.rMini * 0.94, 0.145 * S],
      [L.rMini * 0.44, 0.205 * S],
      [L.rMini * 0.64, L.miniH],
      [L.rMini * 0.36, L.miniH - 0.02 * S],
      [0, L.miniH - 0.03 * S]
    ];
    const miniGeo = makeLatheProfile(miniProfile, 16, [1.04, 1.0, 0.96], 46);
    const miniMesh = markNamedPart(makeMesh('mini_pouch_body', miniGeo, matPatch));
    miniMesh.position.set(L.miniX, 0, L.miniZ);
    animGroup.add(miniMesh);
    miniGeo.dispose();

    const miniRopePts = [];
    for (let i = 0; i < 12; i++) {
      const th = (i / 12) * Math.PI * 2;
      miniRopePts.push([
        L.miniX + Math.cos(th) * L.rMini * 0.50,
        0.205 * S,
        L.miniZ + Math.sin(th) * L.rMini * 0.48
      ]);
    }
    const miniRopeGeo = makeTaperedTube(miniRopePts, 0.011 * S, 16, 6, { closed: true });
    animGroup.add(makeMesh('mini_pouch_rope', miniRopeGeo, matRope));
    miniRopeGeo.dispose();

    const miniKnotGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.5, seed: 61 });
    const miniKnot = makeMesh('mini_pouch_knot', miniKnotGeo, matRope);
    miniKnot.position.set(L.miniX + 0.02 * S, 0.205 * S, L.miniZ + L.rMini * 0.54);
    animGroup.add(miniKnot);
    miniKnotGeo.dispose();

    addAutoCollider(miniMesh, {
      name: 'col_mini_pouch',
      type: 'capsule',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  addSocket('top_stack', animGroup, [0, L.topY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, isOpen ? L.bodyH : L.neckY, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.rBelly * L.bellyScaleX + 0.14 * S, 0, 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(bodyMesh, {
    name: 'col_medieval_sack',
    type: 'capsule',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}