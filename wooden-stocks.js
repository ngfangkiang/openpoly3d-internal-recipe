// Asset: wooden_stocks | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Medieval wooden stocks with hinged upper yoke, carved neck/wrist cutouts, iron hardware, bench & lantern.

export const meta = {
  id: 'wooden_stocks',
  name: 'Wooden Stocks',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_restraint', 'interactive_hinge', 'customizable_colorway'],
  sceneTags: ['dungeon', 'medieval', 'stocks', 'pillory', 'wood', 'iron', 'prop', 'village'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the neck restraint aperture for status VFX or held props',
    top_stack: 'Top center of the hinged upper yoke beam for placing candles, signs, or small props',
    seat_point: 'Rear bench seating anchor for a character placed in the stocks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'town_oak',
      options: ['town_oak', 'dungeon_charred', 'royal_walnut']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    beamWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.32,
      min: 1.10,
      max: 1.60,
      step: 0.05
    },
    hasBenchAndLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      label: 'Town Square Oak Stocks',
      values: { colorway: 'town_oak', accentColor: '', beamWidth: 1.32, hasBenchAndLantern: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Dungeon Stocks',
      values: { colorway: 'dungeon_charred', accentColor: '', beamWidth: 1.10, hasBenchAndLantern: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Royal Pillory',
      values: { colorway: 'royal_walnut', accentColor: '', beamWidth: 1.60, hasBenchAndLantern: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Lantern Stocks',
      values: { colorway: 'dungeon_charred', accentColor: '#FF9E2C', beamWidth: 1.36, hasBenchAndLantern: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Walnut Yoke',
      values: { colorway: 'royal_walnut', accentColor: '#C93B4B', beamWidth: 1.45, hasBenchAndLantern: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'medieval_iron_cage',
    'dungeon_shackle_post',
    'village_notice_board',
    'wrought_iron_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeTaperedTube, makeStrutBetween, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['town_oak', 'dungeon_charred', 'royal_walnut'], 'town_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const beamWidth = clamp(options.beamWidth, 1.10, 1.60, 1.32);
  const hasBenchAndLantern = options.hasBenchAndLantern !== undefined ? Boolean(options.hasBenchAndLantern) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, beamWidth, hasBenchAndLantern, openAmount, nightMode, scale: scaleVal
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
    town_oak:        { wood: '#9C6B3F', woodDark: '#6E4726', iron: '#3A414A', brass: '#D4A24C', flame: '#FF9E2C', seal: '#C93B4B' },
    dungeon_charred: { wood: '#664B38', woodDark: '#473326', iron: '#2F3540', brass: '#B6955A', flame: '#FF8A2B', seal: '#9E2A3B' },
    royal_walnut:    { wood: '#78462A', woodDark: '#512E1B', iron: '#343C47', brass: '#E2B44F', flame: '#FFB347', seal: '#C93B4B' }
  };
  const pal = PALETTES[colorway] || PALETTES.town_oak;
  const flameHex = resolveHex(accentColor, pal.flame);
  const sealHex = resolveHex(accentColor, pal.seal);

  const S = scaleVal;
  const beamW = beamWidth * S;
  const beamD = 0.088 * S;
  const lowerBeamH = 0.22 * S;
  const upperBeamH = 0.21 * S;
  const skidH = 0.095 * S;
  const skidW = 0.145 * S;
  const skidD = 0.86 * S;
  const postW = 0.125 * S;
  const postD = 0.125 * S;
  const postX = beamW * 0.5 - postW * 0.62;
  const seamY = 1.04 * S;
  const postH = seamY - lowerBeamH - skidH + 0.03 * S;
  const rHead = 0.112 * S;
  const rWrist = 0.056 * S;
  const wristX = Math.min(beamW * 0.295, 0.38 * S);
  const benchH = 0.44 * S;
  const benchZ = -0.56 * S;
  const benchW = beamW * 0.84;
  const benchD = 0.30 * S;
  const lanternX = postX + postW * 0.5 + 0.22 * S;
  const lanternTopY = seamY + upperBeamH + 0.38 * S;

  const L = strictLayout({
    S, beamW, beamD, lowerBeamH, upperBeamH,
    skidH, skidW, skidD, postW, postD, postX, postH, seamY,
    rHead, rWrist, wristX,
    benchH, benchZ, benchW, benchD,
    lanternX, lanternTopY
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);
  const matWood = makeMat('mat_stocks_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_stocks_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_stocks_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_stocks_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_stocks_glass', 'glass_clear', {
    color: '#FFEBC2', roughness: 0.12, metalness: 0.08,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matFlame = makeMat('mat_stocks_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.22,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matSeal = makeMat('mat_stocks_seal', 'cloth_accent', {
    color: sealHex, roughness: 0.48, metalness: 0.04,
    emissive: sealHex, emissiveIntensity: nightMode ? 0.28 : 0.0,
    dayEmissive: sealHex, dayEmissiveIntensity: 0.0,
    nightEmissive: sealHex, nightEmissiveIntensity: 0.28,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.town_oak;
    const fHex = rHex(applied.accentColor, p.flame);
    const sHex = rHex(applied.accentColor, p.seal);
    if (matByName.mat_stocks_wood) matByName.mat_stocks_wood.color.set(p.wood);
    if (matByName.mat_stocks_wood_dark) matByName.mat_stocks_wood_dark.color.set(p.woodDark);
    if (matByName.mat_stocks_iron) matByName.mat_stocks_iron.color.set(p.iron);
    if (matByName.mat_stocks_brass) matByName.mat_stocks_brass.color.set(p.brass);
    if (matByName.mat_stocks_flame) {
      matByName.mat_stocks_flame.color.set(fHex);
      setDayEmissive(matByName.mat_stocks_flame, fHex, 0.22);
      setNightEmissive(matByName.mat_stocks_flame, fHex, 1.55);
    }
    if (matByName.mat_stocks_seal) {
      matByName.mat_stocks_seal.color.set(sHex);
      setDayEmissive(matByName.mat_stocks_seal, sHex, 0.0);
      setNightEmissive(matByName.mat_stocks_seal, sHex, 0.28);
    }
  });

  // 1. Primary Base Skids, Floor Crossbar & Upright Timber Posts
  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.014 * S, 2, smooth);
  const ironShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.018 * S, L.skidH * 0.62, 0.075 * S, 0.008 * S, 1, 2.8));
  const postGeo = makeRoundedBox(L.postW, L.postH, L.postD, 0.014 * S, 2, smooth, 0.96);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022 * S, 0.048 * S, L.postD + 0.022 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const skid = markNamedPart(makeMesh(`stocks_skid_${tag}`, skidGeo, matWoodDark));
    skid.position.set(px, L.skidH * 0.5, -0.02 * S);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const shoe = makeMesh(`stocks_shoe_${tag}_${sz > 0 ? 'f' : 'b'}`, ironShoeGeo, matIron);
      shoe.position.set(px, L.skidH * 0.34, -0.02 * S + sz * (L.skidD * 0.5 - 0.045 * S));
      animGroup.add(shoe);
    }

    const post = markNamedPart(makeMesh(`stocks_post_${tag}`, postGeo, matWood));
    post.position.set(px, L.skidH + L.postH * 0.5 - 0.012 * S, 0);
    animGroup.add(post);

    const botCollar = makeMesh(`stocks_post_collar_bot_${tag}`, collarGeo, matIron);
    botCollar.position.set(px, L.skidH + 0.028 * S, 0);
    animGroup.add(botCollar);

    const topCollar = makeMesh(`stocks_post_collar_top_${tag}`, collarGeo, matIron);
    topCollar.position.set(px, L.seamY - L.lowerBeamH - 0.022 * S, 0);
    animGroup.add(topCollar);

    // Front & rear diagonal timber braces
    for (const sz of [-1, 1]) {
      const bTag = sz > 0 ? 'f' : 'b';
      makeStrutBetween(
        `stocks_brace_${tag}_${bTag}`,
        [px, L.skidH * 0.82, sz * (L.skidD * 0.38)],
        [px, L.skidH + L.postH * 0.56, sz * (L.postD * 0.25)],
        [0.036 * S, 0.032 * S],
        matWoodDark,
        { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
      );
      const gusset = makeMesh(`stocks_gusset_${tag}_${bTag}`, rivetGeo, matBrass);
      gusset.position.set(px + sx * (L.postW * 0.5 + 0.008 * S), L.skidH + 0.028 * S, sz * (L.postD * 0.25));
      animGroup.add(gusset);
    }
  }

  const floorTieGeo = makeRoundedBox(L.postX * 2.0 + 0.06 * S, 0.072 * S, 0.11 * S, 0.012 * S, 2, smooth);
  const floorTie = markNamedPart(makeMesh('stocks_floor_crossbar', floorTieGeo, matWoodDark));
  floorTie.position.set(0, L.skidH * 0.62, 0.0);
  animGroup.add(floorTie);

  const midRailGeo = makeRoundedBox(L.postX * 2.0 - L.postW * 0.7, 0.088 * S, 0.064 * S, 0.010 * S, 2, smooth);
  const midRail = markNamedPart(makeMesh('stocks_mid_stretcher', midRailGeo, matWoodDark));
  midRail.position.set(0, L.skidH + L.postH * 0.48, 0.0);
  animGroup.add(midRail);

  skidGeo.dispose(); ironShoeGeo.dispose(); postGeo.dispose(); collarGeo.dispose();
  floorTieGeo.dispose(); midRailGeo.dispose();

  // 2. Lower Slotted Yoke Beam (Carved Semicircular Neck & Wrist Cutouts)
  const lowerPts = [
    [-L.beamW * 0.5, 0],
    [L.beamW * 0.5, 0],
    [L.beamW * 0.5, L.lowerBeamH]
  ];
  const cutoutSteps = 10;
  for (const [cx, rCut] of [[L.wristX, L.rWrist], [0, L.rHead], [-L.wristX, L.rWrist]]) {
    for (let i = 0; i <= cutoutSteps; i++) {
      const a = (i / cutoutSteps) * Math.PI;
      lowerPts.push([cx + Math.cos(a) * rCut, L.lowerBeamH - Math.sin(a) * rCut]);
    }
  }
  lowerPts.push([-L.beamW * 0.5, L.lowerBeamH]);

  const lowerYokeGeo = makeBeveledExtrude(lowerPts, L.beamD, 0.010 * S, {
    axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2
  });
  const lowerYoke = markNamedPart(makeMesh('stocks_yoke_lower', lowerYokeGeo, matWood));
  lowerYoke.position.set(0, L.seamY - L.lowerBeamH, 0);
  animGroup.add(lowerYoke);
  lowerYokeGeo.dispose();

  // End iron reinforcement caps + rear hinge lower leaves
  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.lowerBeamH + 0.016 * S, L.beamD + 0.020 * S, 0.008 * S, 1, 2.8));
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.145 * S, 0.016 * S, 0.004 * S, 1, 2.8));
  const hingePinGeo = bakeConvexEdgeHighlight(makeLatheProfile(
    [[0, -0.042 * S], [0.017 * S, -0.042 * S], [0.017 * S, 0.042 * S], [0, 0.042 * S]], 10
  ));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cap = makeMesh(`stocks_lower_cap_${tag}`, endCapGeo, matIron);
    cap.position.set(sx * (L.beamW * 0.5 - 0.024 * S), L.seamY - L.lowerBeamH * 0.5, 0);
    animGroup.add(cap);

    const hx = sx * (L.beamW * 0.5 - 0.14 * S);
    const leafLow = makeMesh(`stocks_hinge_leaf_low_${tag}`, hingeLeafGeo, matIron);
    leafLow.position.set(hx, L.seamY - 0.075 * S, -L.beamD * 0.5 - 0.010 * S);
    animGroup.add(leafLow);

    const knuckle = makeMesh(`stocks_hinge_knuckle_${tag}`, hingePinGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.seamY, -L.beamD * 0.5 - 0.010 * S);
    animGroup.add(knuckle);

    for (const ry of [L.seamY - 0.045 * S, L.seamY - 0.115 * S]) {
      const rv = makeMesh(`stocks_hinge_rivet_low_${tag}_${ry > L.seamY - 0.08 * S ? 't' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(hx, ry, -L.beamD * 0.5 - 0.019 * S);
      animGroup.add(rv);
    }
  }
  endCapGeo.dispose(); hingePinGeo.dispose();

  // Front iron padlock & staple on lower yoke (high-contrast focal affordance)
  const lockX = L.wristX * 0.5 + L.rHead * 0.55;
  const padlockBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.074 * S, 0.032 * S, 0.010 * S, 1, 2.8));
  const padlockBody = markNamedPart(makeMesh('stocks_padlock_body', padlockBodyGeo, matIron));
  padlockBody.position.set(lockX, L.seamY - 0.095 * S, L.beamD * 0.5 + 0.022 * S);
  animGroup.add(padlockBody);
  padlockBodyGeo.dispose();

  const keyholeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.034 * S, 0.008 * S, 0.004 * S, 1, 2.8));
  const keyhole = makeMesh('stocks_padlock_keyhole', keyholeGeo, matBrass);
  keyhole.position.set(lockX, L.seamY - 0.098 * S, L.beamD * 0.5 + 0.039 * S);
  animGroup.add(keyhole);
  keyholeGeo.dispose();

  const shackleGeo = new THREE.TorusGeometry(0.022 * S, 0.0065 * S, 8, 14, Math.PI);
  const shackle = makeMesh('stocks_padlock_shackle', shackleGeo, matBrass);
  shackle.position.set(lockX, L.seamY - 0.056 * S, L.beamD * 0.5 + 0.022 * S);
  animGroup.add(shackle);
  shackleGeo.dispose();

  // Hanging side iron wrist chain accent
  const ringGeo = new THREE.TorusGeometry(0.028 * S, 0.007 * S, 8, 12);
  const chainAnchorX = -L.postX - L.postW * 0.5 - 0.014 * S;
  const chainAnchorY = L.seamY - L.lowerBeamH * 0.65;
  const chainRing = makeMesh('stocks_chain_ring', ringGeo, matIron);
  chainRing.rotation.y = Math.PI * 0.5;
  chainRing.position.set(chainAnchorX, chainAnchorY, 0);
  animGroup.add(chainRing);

  for (let ci = 0; ci < 4; ci++) {
    const link = makeMesh(`stocks_chain_link_${ci + 1}`, ringGeo, matIron);
    link.scale.set(0.72, 1.05, 0.72);
    link.rotation.y = ci % 2 === 0 ? 0 : Math.PI * 0.5;
    link.position.set(chainAnchorX - 0.004 * S, chainAnchorY - (ci + 1) * 0.038 * S, 0);
    animGroup.add(link);
  }
  ringGeo.dispose();

  // Town Watch brass crest decal on front of lower beam
  const matCrestDecal = makeCanvasDecal('mat_stocks_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3E2816';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TOWN WATCH', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('stocks_front_plaque', lowerYoke, matCrestDecal, [0.24 * S, 0.062 * S], {
    face: '+z',
    offsetUV: [0, -0.072 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Hinged Upper Yoke Beam (lid_pivot at rear seam Z = -L.beamD * 0.5, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.seamY, -L.beamD * 0.5], {
    role: 'yoke_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const upperPts = [[-L.beamW * 0.5, 0]];
  for (const [cx, rCut] of [[-L.wristX, L.rWrist], [0, L.rHead], [L.wristX, L.rWrist]]) {
    for (let i = cutoutSteps; i >= 0; i--) {
      const a = (i / cutoutSteps) * Math.PI;
      upperPts.push([cx + Math.cos(a) * rCut, Math.sin(a) * rCut]);
    }
  }
  upperPts.push(
    [L.beamW * 0.5, 0],
    [L.beamW * 0.5, L.upperBeamH],
    [L.beamW * 0.22, L.upperBeamH + 0.016 * S],
    [0, L.upperBeamH + 0.026 * S],
    [-L.beamW * 0.22, L.upperBeamH + 0.016 * S],
    [-L.beamW * 0.5, L.upperBeamH]
  );

  const upperYokeGeo = makeBeveledExtrude(upperPts, L.beamD, 0.010 * S, {
    axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2
  });
  const upperYoke = markNamedPart(makeMesh('stocks_yoke_upper', upperYokeGeo, matWood));
  upperYoke.position.set(0, 0.004 * S, L.beamD * 0.5);
  lidOffset.add(upperYoke);
  upperYokeGeo.dispose();

  const upperCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.upperBeamH + 0.014 * S, L.beamD + 0.020 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const uCap = makeMesh(`stocks_upper_cap_${tag}`, upperCapGeo, matIron);
    uCap.position.set(sx * (L.beamW * 0.5 - 0.024 * S), L.upperBeamH * 0.5 + 0.004 * S, L.beamD * 0.5);
    lidOffset.add(uCap);

    const hx = sx * (L.beamW * 0.5 - 0.14 * S);
    const leafUp = makeMesh(`stocks_hinge_leaf_up_${tag}`, hingeLeafGeo, matIron);
    leafUp.position.set(hx, 0.075 * S, -0.010 * S);
    lidOffset.add(leafUp);

    for (const ry of [0.045 * S, 0.115 * S]) {
      const rv = makeMesh(`stocks_hinge_rivet_up_${tag}_${ry > 0.08 * S ? 't' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(hx, ry, -0.019 * S);
      lidOffset.add(rv);
    }
  }
  upperCapGeo.dispose(); hingeLeafGeo.dispose();

  // Iron hasp strap on front of upper yoke (swings up with lidOffset)
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.125 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const hasp = markNamedPart(makeMesh('stocks_lock_hasp', haspGeo, matBrass));
  hasp.position.set(lockX, 0.012 * S, L.beamD + 0.012 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // Top center iron lift handle on upper yoke
  const topHandle = makeMesh('stocks_top_handle', new THREE.TorusGeometry(0.042 * S, 0.009 * S, 8, 12, Math.PI), matIron);
  topHandle.position.set(0, L.upperBeamH + 0.026 * S, L.beamD * 0.5);
  lidOffset.add(topHandle);

  // 4. Optional Rear Wooden Bench, Side Wrought-Iron Lantern & Notice Proclamation
  if (L.benchH > 0 && hasBenchAndLantern) {
    // Rear timber bench (seated clear behind the stocks)
    const benchSeatGeo = makeRoundedBox(L.benchW, 0.062 * S, L.benchD, 0.012 * S, 2, smooth);
    const benchSeat = markNamedPart(makeMesh('stocks_bench_seat', benchSeatGeo, matWood));
    benchSeat.position.set(0, L.benchH - 0.031 * S, L.benchZ);
    benchSeat.rotation.z = (rand() - 0.5) * 0.018;
    animGroup.add(benchSeat);
    benchSeatGeo.dispose();

    const benchLegGeo = makeRoundedBox(0.085 * S, L.benchH - 0.048 * S, L.benchD * 0.84, 0.010 * S, 2, smooth, 0.92);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const bLeg = makeMesh(`stocks_bench_leg_${tag}`, benchLegGeo, matWoodDark);
      bLeg.position.set(sx * (L.benchW * 0.38), (L.benchH - 0.048 * S) * 0.5, L.benchZ);
      animGroup.add(bLeg);

      makeStrutBetween(
        `stocks_bench_tie_${tag}`,
        [sx * L.postX, L.skidH * 0.55, -L.skidD * 0.42],
        [sx * (L.benchW * 0.38), 0.08 * S, L.benchZ],
        [0.024 * S, 0.024 * S],
        matIron,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
      );
    }
    benchLegGeo.dispose();

    const benchBarGeo = makeRoundedBox(L.benchW * 0.78, 0.056 * S, 0.044 * S, 0.008 * S, 1, 2.6);
    const benchBar = makeMesh('stocks_bench_stretcher', benchBarGeo, matWoodDark);
    benchBar.position.set(0, L.benchH * 0.36, L.benchZ);
    animGroup.add(benchBar);
    benchBarGeo.dispose();

    // Side iron lantern stanchion (clear outside +X of upper yoke swing)
    const stanchionPts = [
      [L.postX + L.postW * 0.25, L.skidH + L.postH * 0.42, 0],
      [L.postX + L.postW * 0.65, L.seamY - 0.06 * S, 0],
      [L.postX + L.postW * 0.72, L.lanternTopY - 0.08 * S, 0],
      [L.lanternX - 0.04 * S, L.lanternTopY + 0.03 * S, 0],
      [L.lanternX, L.lanternTopY - 0.04 * S, 0]
    ];
    const stanchionGeo = makeTaperedTube(stanchionPts, [0.022 * S, 0.018 * S, 0.016 * S, 0.014 * S, 0.011 * S], 18, 8);
    const stanchion = markNamedPart(makeMesh('stocks_lantern_arm', stanchionGeo, matIron));
    animGroup.add(stanchion);
    stanchionGeo.dispose();

    const lanternY = L.lanternTopY - 0.19 * S;
    const capGeo = makeLatheProfile([
      [0, 0.075 * S], [0.022 * S, 0.068 * S], [0.048 * S, 0.038 * S], [0.078 * S, 0], [0, 0]
    ], 8);
    const lanternCap = markNamedPart(makeMesh('stocks_lantern_cap', bakeConvexEdgeHighlight(capGeo), matIron));
    lanternCap.position.set(L.lanternX, lanternY + 0.082 * S, 0);
    animGroup.add(lanternCap);
    capGeo.dispose();

    const lanternBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.034 * S, 0.115 * S, 0.008 * S, 1, 2.8));
    const lanternBase = makeMesh('stocks_lantern_base', lanternBaseGeo, matIron);
    lanternBase.position.set(L.lanternX, lanternY - 0.095 * S, 0);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const glassGeo = makeRoundedBox(0.092 * S, 0.155 * S, 0.092 * S, 0.010 * S, 1, 2.6);
    const lanternGlass = makeMesh('stocks_lantern_glass', glassGeo, matGlass, false);
    lanternGlass.position.set(L.lanternX, lanternY, 0);
    animGroup.add(lanternGlass);
    glassGeo.dispose();

    const flameGeo = makeFaceted(makeLatheProfile([
      [0, 0], [0.026 * S, 0.018 * S], [0.022 * S, 0.056 * S], [0.008 * S, 0.092 * S], [0, 0.105 * S]
    ], 7));
    const lanternFlame = markNamedPart(makeMesh('stocks_lantern_flame', flameGeo, matFlame, false));
    lanternFlame.position.set(L.lanternX, lanternY - 0.058 * S, 0);
    animGroup.add(lanternFlame);
    flameGeo.dispose();

    for (const cx of [-1, 1]) {
      for (const cz of [-1, 1]) {
        makeStrutBetween(
          `stocks_lantern_bar_${cx > 0 ? 'l' : 'r'}_${cz > 0 ? 'f' : 'b'}`,
          [L.lanternX + cx * 0.048 * S, lanternY - 0.082 * S, cz * 0.048 * S],
          [L.lanternX + cx * 0.052 * S, lanternY + 0.082 * S, cz * 0.052 * S],
          [0.006 * S, 0.006 * S],
          matIron,
          { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
        );
      }
    }

    // Notice board & wax seal on right upright post (-X)
    const boardGeo = makeRoundedBox(0.20 * S, 0.25 * S, 0.024 * S, 0.006 * S, 1, 2.6);
    const noticeBoard = markNamedPart(makeMesh('stocks_notice_board', boardGeo, matWoodDark));
    noticeBoard.position.set(-L.postX, L.skidH + L.postH * 0.62, L.postD * 0.5 + 0.014 * S);
    noticeBoard.rotation.z = 0.045;
    animGroup.add(noticeBoard);
    boardGeo.dispose();

    const matNoticeDecal = makeCanvasDecal('mat_stocks_notice_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#EAD8B1';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6E4726';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#3B2314';
      ctx2d.font = 'bold 34px serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('DECREE', w * 0.5, 62, w - 40);
      ctx2d.fillRect(36, 82, w - 72, 6);
      ctx2d.fillRect(42, 108, w - 84, 5);
      ctx2d.fillRect(42, 132, w - 96, 5);
      ctx2d.fillRect(42, 156, w - 80, 5);
      ctx2d.fillRect(54, 180, w - 108, 5);
    }, { width: 256, height: 256, roughness: 0.84, metalness: 0.0 });
    mountSurfaceDecal('stocks_notice_paper', noticeBoard, matNoticeDecal, [0.165 * S, 0.21 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: noticeBoard
    });

    const waxSealGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.024 * S, 0.007 * S], [0.018 * S, 0.012 * S], [0, 0.012 * S]
    ], 10);
    const waxSeal = makeMesh('stocks_notice_seal', waxSealGeo, matSeal);
    waxSeal.rotation.x = Math.PI * 0.5;
    waxSeal.position.set(0.042 * S, -0.072 * S, 0.014 * S);
    noticeBoard.add(waxSeal);
    waxSealGeo.dispose();
  }

  rivetGeo.dispose();

  // 5. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.seamY, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.upperBeamH + 0.026 * S, L.beamD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('seat_point', animGroup, [0, L.benchH, L.benchZ], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });

  addAutoCollider([lowerYoke, floorTie], {
    name: 'col_stocks_frame',
    type: 'box',
    parentNode: animGroup,
    pad: 0.03 * S,
    layer: 'prop'
  });
  addAutoCollider(upperYoke, {
    name: 'col_stocks_yoke',
    type: 'box',
    parentNode: lidOffset,
    pad: 0.015 * S,
    layer: 'mechanism'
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