// Asset: medieval_siege_ladder | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Stylized medieval assault siege ladder with hinged grappling hooks, folding rear brace, and optional mantlet shield.

export const meta = {
  id: 'medieval_siege_ladder',
  name: 'Medieval Siege Ladder',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'climbable', 'deployable_hooks', 'customizable_colorway'],
  sceneTags: ['medieval', 'siege', 'ladder', 'dungeon', 'castle', 'assault', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Lower climbing rung grip anchor for character climb IK or gear hang',
    slot_2: 'Upper climbing rung grip anchor near the top grapple assembly',
    top_stack: 'Top grapple bridge crest for mounting a siege pennant or signal lantern',
    interior_socket: 'Rear A-frame brace bay for stowing rope coils or supply bundles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'oak_iron',
      options: ['oak_iron', 'charred_siege', 'royal_gilded']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ladderHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.4,
      min: 2.6,
      max: 4.4,
      step: 0.2
    },
    rungCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 6,
      max: 11,
      step: 1
    },
    hasShieldProw: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    deployAmount: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Oak & Iron Siege Ladder',
      values: { colorway: 'oak_iron', accentColor: '', ladderHeight: 3.4, rungCount: 8, hasShieldProw: true, deployAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Scaling Ladder',
      values: { colorway: 'charred_siege', accentColor: '', ladderHeight: 2.6, rungCount: 6, hasShieldProw: false, deployAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Royal Assault Ladder',
      values: { colorway: 'royal_gilded', accentColor: '', ladderHeight: 4.4, rungCount: 11, hasShieldProw: true, deployAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Night Raid Siege Ladder',
      values: { colorway: 'charred_siege', accentColor: '#FF9E2C', ladderHeight: 3.6, rungCount: 9, hasShieldProw: true, deployAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Deployed Unshielded Ladder',
      values: { colorway: 'royal_gilded', accentColor: '#C93B4B', ladderHeight: 3.2, rungCount: 7, hasShieldProw: false, deployAmount: 1.0, nightMode: false }
    }
  },
  relatedAssets: [
    'medieval_battering_ram',
    'castle_wooden_mantlet',
    'iron_siege_brazier',
    'fortress_wall_battlement'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['oak_iron', 'charred_siege', 'royal_gilded'], 'oak_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ladderHeight = clamp(options.ladderHeight, 2.6, 4.4, 3.4);
  const rungCount = clampInt(options.rungCount, 6, 11, 8);
  const hasShieldProw = options.hasShieldProw !== undefined ? Boolean(options.hasShieldProw) : true;
  const deployAmount = clamp(options.deployAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, ladderHeight, rungCount, hasShieldProw, deployAmount, nightMode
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
    oak_iron: {
      wood: '#8E5E34',
      darkWood: '#633E20',
      iron: '#3A414A',
      brass: '#D4A24C',
      rope: '#C9A978',
      crestBg: '#7A252E',
      flame: '#FF9E2C'
    },
    charred_siege: {
      wood: '#5A4332',
      darkWood: '#3D2E24',
      iron: '#2E343D',
      brass: '#B88940',
      rope: '#A98E66',
      crestBg: '#2F3845',
      flame: '#FF7A24'
    },
    royal_gilded: {
      wood: '#7D4D28',
      darkWood: '#553219',
      iron: '#454E5B',
      brass: '#E5B54A',
      rope: '#D7BC8E',
      crestBg: '#254C96',
      flame: '#FFB43B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.oak_iron;
  const flameHex = resolveHex(accentColor, pal.flame);
  const crestAccentHex = resolveHex(accentColor, pal.brass);

  const S = clamp(ladderHeight / 3.4, 0.84, 1.18, 1.0);
  const footH = 0.055 * S;
  const railBaseY = footH * 0.65;
  const railTopY = ladderHeight - 0.16 * S;
  const leanRad = 0.192;
  const railSpanY = railTopY - railBaseY;
  const leanSpanZ = railSpanY * Math.tan(leanRad);
  const railLen = Math.hypot(railSpanY, leanSpanZ);
  const botZ = leanSpanZ * 0.5;
  const topZ = -leanSpanZ * 0.5;
  const halfW = 0.34 * S;
  const railThickX = 0.084 * S;
  const railDepthZ = 0.118 * S;
  const rRung = 0.029 * S;
  const rRivet = 0.011 * S;
  const rRope = 0.014 * S;
  const grappleHingeY = railTopY - 0.045 * S;
  const grappleHingeZ = topZ + 0.015 * S;
  const braceFrac = 0.54;
  const braceHingeY = railBaseY + braceFrac * railSpanY;
  const braceHingeZ = botZ - braceFrac * leanSpanZ - railDepthZ * 0.48;
  const braceDropY = braceHingeY - 0.07 * S;

  const L = strictLayout({
    S,
    ladderHeight,
    rungCount,
    footH,
    railBaseY,
    railTopY,
    leanRad,
    railSpanY,
    leanSpanZ,
    railLen,
    botZ,
    topZ,
    halfW,
    railThickX,
    railDepthZ,
    rRung,
    rRivet,
    rRope,
    grappleHingeY,
    grappleHingeZ,
    braceHingeY,
    braceHingeZ,
    braceDropY
  });

  const evalLadderPos = (u, x = 0, zNormalOffset = 0) => {
    const y = L.railBaseY + u * L.railSpanY + zNormalOffset * Math.sin(L.leanRad);
    const z = L.botZ - u * L.leanSpanZ + zNormalOffset * Math.cos(L.leanRad);
    return [x, y, z];
  };

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);
  const matWood = makeMat('mat_ladder_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.03,
    weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_ladder_dark_wood', 'wood_natural', {
    color: pal.darkWood,
    roughness: 0.80,
    metalness: 0.02,
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_ladder_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_ladder_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRope = makeMat('mat_ladder_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFE6B8',
    roughness: 0.12,
    metalness: 0.10,
    transparent: true,
    opacity: 0.40,
    depthWrite: false
  });
  const matFlame = makeMat('mat_lantern_core', 'emissive_core', {
    color: flameHex,
    roughness: 0.16,
    metalness: 0.08,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.oak_iron;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_ladder_wood) matByName.mat_ladder_wood.color.set(p.wood);
    if (matByName.mat_ladder_dark_wood) matByName.mat_ladder_dark_wood.color.set(p.darkWood);
    if (matByName.mat_ladder_iron) matByName.mat_ladder_iron.color.set(p.iron);
    if (matByName.mat_ladder_brass) matByName.mat_ladder_brass.color.set(p.brass);
    if (matByName.mat_ladder_rope) matByName.mat_ladder_rope.color.set(p.rope);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(fHex);
      setDayEmissive(matByName.mat_lantern_core, fHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, fHex, 1.45);
    }
  });

  // 1. Primary Timber Side Rails + Iron Ground Shoes
  const railGeo = makeRoundedBox(L.railThickX, L.railLen, L.railDepthZ, 0.016 * S, {
    segments: 2,
    smoothness: smooth
  });
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railThickX + 0.044 * S, L.footH, L.railDepthZ + 0.085 * S, 0.012 * S, {
    segments: 2,
    smoothness: 2.5
  }));
  const cuffGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railThickX + 0.022 * S, 0.14 * S, L.railDepthZ + 0.024 * S, 0.010 * S, {
    segments: 1,
    smoothness: 2.5
  }));
  const spurGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.02 * S, 0], [0.075 * S, 0], [0.095 * S, 0.022 * S], [0.02 * S, 0.052 * S], [-0.02 * S, 0.045 * S]],
    0.036 * S,
    0.006 * S,
    { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const [sideIdx, sx] of [-1, 1].entries()) {
    const tag = sideIdx === 0 ? 'r' : 'l';
    const rail = markNamedPart(makeMesh(`ladder_rail_${tag}`, railGeo, matWood));
    rail.position.set(sx * L.halfW, (L.railBaseY + L.railTopY) * 0.5, 0);
    rail.rotation.set(-L.leanRad, 0, (rand() - 0.5) * 0.008);
    animGroup.add(rail);

    const shoe = markNamedPart(makeMesh(`foot_shoe_${tag}`, shoeGeo, matIron));
    shoe.position.set(sx * L.halfW, L.footH * 0.5, L.botZ + 0.012 * S);
    animGroup.add(shoe);

    const cuff = makeMesh(`foot_cuff_${tag}`, cuffGeo, matIron);
    const cuffPos = evalLadderPos(0.035, sx * L.halfW, 0);
    cuff.position.set(cuffPos[0], cuffPos[1], cuffPos[2]);
    cuff.rotation.x = -L.leanRad;
    animGroup.add(cuff);

    const spur = makeMesh(`foot_spur_${tag}`, spurGeo, matIron);
    spur.position.set(sx * L.halfW, 0.004 * S, L.botZ + L.railDepthZ * 0.45);
    animGroup.add(spur);

    for (const uBand of [0.34, 0.68, 0.94]) {
      const band = makeMesh(`rail_band_${tag}_${Math.round(uBand * 100)}`, cuffGeo, matIron);
      const bPos = evalLadderPos(uBand, sx * L.halfW, 0);
      band.position.set(bPos[0], bPos[1], bPos[2]);
      band.scale.set(1.0, 0.46, 1.0);
      band.rotation.x = -L.leanRad;
      animGroup.add(band);

      const riv = makeMesh(`rail_rivet_${tag}_${Math.round(uBand * 100)}`, rivetGeo, matBrass);
      const rPos = evalLadderPos(uBand, sx * (L.halfW + L.railThickX * 0.5 + 0.012 * S), 0);
      riv.position.set(rPos[0], rPos[1], rPos[2]);
      animGroup.add(riv);
    }
  }
  railGeo.dispose();
  shoeGeo.dispose();
  cuffGeo.dispose();
  spurGeo.dispose();

  // Base tie-beam & gusset struts
  const baseBeamPos = evalLadderPos(0.055, 0, 0);
  const baseBeamGeo = makeRoundedBox(L.halfW * 2 - 0.01 * S, 0.068 * S, 0.072 * S, 0.012 * S, { segments: 2, smoothness: smooth });
  const baseBeam = markNamedPart(makeMesh('base_crossbar', baseBeamGeo, matDarkWood));
  baseBeam.position.set(baseBeamPos[0], baseBeamPos[1], baseBeamPos[2]);
  baseBeam.rotation.x = -L.leanRad;
  animGroup.add(baseBeam);
  baseBeamGeo.dispose();

  for (const [gIdx, sx] of [-1, 1].entries()) {
    const tag = gIdx === 0 ? 'r' : 'l';
    makeStrutBetween(
      `base_gusset_${tag}`,
      evalLadderPos(0.055, sx * (L.halfW * 0.42), -0.01 * S),
      evalLadderPos(0.145, sx * L.halfW, -0.01 * S),
      [0.016 * S, 0.016 * S],
      matIron,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 2. Sculpted Hand-Hewn Rungs + Rope Lashings
  const rungSpan = L.halfW * 2 + L.railThickX * 0.35;
  const halfRung = rungSpan * 0.5;
  const rungGeo = makeLatheProfile(
    [
      [0, -halfRung],
      [L.rRung * 0.88, -halfRung],
      [L.rRung * 0.94, -halfRung * 0.84],
      [L.rRung * 1.06, -halfRung * 0.35],
      [L.rRung * 1.09, 0],
      [L.rRung * 1.06, halfRung * 0.35],
      [L.rRung * 0.94, halfRung * 0.84],
      [L.rRung * 0.88, halfRung],
      [0, halfRung]
    ],
    10
  );
  const lashingGeo = new THREE.TorusGeometry(L.rRung + 0.012 * S, L.rRope * 0.72, 7, 12);

  const uStart = 0.13;
  const uEnd = hasShieldProw ? 0.84 : 0.91;
  for (let i = 0; i < L.rungCount; i++) {
    const t = L.rungCount > 1 ? i / (L.rungCount - 1) : 0.5;
    const u = uStart + t * (uEnd - uStart);
    const p = evalLadderPos(u, 0, 0.008 * S);
    const rung = makeMesh(`ladder_rung_${i + 1}`, rungGeo, i % 3 === 1 ? matDarkWood : matWood);
    rung.position.set(p[0], p[1], p[2]);
    rung.rotation.set(-L.leanRad, (rand() - 0.5) * 0.025, Math.PI * 0.5 + (rand() - 0.5) * 0.022);
    animGroup.add(rung);

    for (const [sIdx, sx] of [-1, 1].entries()) {
      const tag = sIdx === 0 ? 'r' : 'l';
      const lash = makeMesh(`rung_lashing_${i + 1}_${tag}`, lashingGeo, matRope);
      lash.position.set(sx * (L.halfW - L.railThickX * 0.52), p[1], p[2]);
      lash.rotation.set(-L.leanRad, Math.PI * 0.5, 0);
      animGroup.add(lash);
    }
  }
  rungGeo.dispose();
  lashingGeo.dispose();

  // 3. Rear Diagonal X-Bracing (Back-3/4 Structural Detail)
  const backOff = -L.railDepthZ * 0.44;
  makeStrutBetween(
    'rear_xbrace_a',
    evalLadderPos(0.20, -L.halfW + 0.01 * S, backOff),
    evalLadderPos(0.56, L.halfW - 0.01 * S, backOff),
    [0.022 * S, 0.022 * S],
    matDarkWood,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'rear_xbrace_b',
    evalLadderPos(0.20, L.halfW - 0.01 * S, backOff - 0.026 * S),
    evalLadderPos(0.56, -L.halfW + 0.01 * S, backOff - 0.026 * S),
    [0.022 * S, 0.022 * S],
    matDarkWood,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );
  const hubPos = evalLadderPos(0.38, 0, backOff - 0.013 * S);
  const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, 0.044 * S, 0.010 * S, { segments: 1, smoothness: 2.5 }));
  const hubPlate = markNamedPart(makeMesh('rear_xbrace_hub', hubGeo, matIron));
  hubPlate.position.set(hubPos[0], hubPos[1], hubPos[2]);
  hubPlate.rotation.set(-L.leanRad, 0, Math.PI * 0.25);
  animGroup.add(hubPlate);
  hubGeo.dispose();

  // 4. Optional Top Assault Mantlet Shield Prow + Heraldic Crest Decal (Structure Toggle)
  if (hasShieldProw) {
    const shieldW = L.halfW * 2 + 0.18 * S;
    const shieldH = 0.54 * S;
    const shieldD = 0.056 * S;
    const shieldPos = evalLadderPos(0.89, 0, L.railDepthZ * 0.52 + shieldD * 0.5);
    const shieldGeo = makeRoundedBox(shieldW, shieldH, shieldD, 0.016 * S, {
      segments: 2,
      smoothness: smooth,
      taper: 0.90
    });
    const shieldMesh = markNamedPart(makeMesh('assault_mantlet_shield', shieldGeo, matDarkWood));
    shieldMesh.position.set(shieldPos[0], shieldPos[1], shieldPos[2]);
    shieldMesh.rotation.x = -L.leanRad;
    animGroup.add(shieldMesh);
    shieldGeo.dispose();

    const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(shieldW + 0.024 * S, 0.048 * S, shieldD + 0.018 * S, 0.008 * S, {
      segments: 1,
      smoothness: 2.5
    }));
    for (const [tbIdx, yOff] of [[1, -shieldH * 0.34], [2, shieldH * 0.34]]) {
      const band = makeMesh(`shield_iron_band_${tbIdx}`, trimBandGeo, matIron);
      const bp = evalLadderPos(0.89 + yOff / L.railSpanY, 0, L.railDepthZ * 0.52 + shieldD * 0.5);
      band.position.set(bp[0], bp[1], bp[2]);
      band.rotation.x = -L.leanRad;
      animGroup.add(band);

      for (const [rIdx, rx] of [-1, 1].entries()) {
        const riv = makeMesh(`shield_rivet_${tbIdx}_${rIdx}`, rivetGeo, matBrass);
        const rp = evalLadderPos(0.89 + yOff / L.railSpanY, rx * (shieldW * 0.40), L.railDepthZ * 0.52 + shieldD + 0.012 * S);
        riv.position.set(rp[0], rp[1], rp[2]);
        animGroup.add(riv);
      }
    }
    trimBandGeo.dispose();

    const matHeraldry = makeCanvasDecal('mat_siege_heraldry_decal', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
        bgColor: pal.crestBg,
        primaryColor: crestAccentHex,
        accentColor: '#FFF4DC'
      });
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.18 });
    mountSurfaceDecal('shield_heraldry_decal', shieldMesh, matHeraldry, [shieldW * 0.48, shieldH * 0.54], {
      face: '+z',
      surfaceOffset: 0.006 * S,
      parent: animGroup
    });
  }

  // 5. Asymmetric Focal Accents: Left Coiled Climbing Rope & Right Siege Lantern
  const pegPos = evalLadderPos(0.46, -L.halfW - L.railThickX * 0.5, 0);
  makeStrutBetween(
    'rope_hook_peg',
    [pegPos[0] + 0.02 * S, pegPos[1], pegPos[2]],
    [pegPos[0] - 0.085 * S, pegPos[1] + 0.018 * S, pegPos[2]],
    [0.014 * S, 0.011 * S],
    matIron,
    { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );
  const coilPts = [];
  const coilLoops = 18;
  for (let i = 0; i < coilLoops; i++) {
    const a = (i / coilLoops) * Math.PI * 2;
    coilPts.push([
      pegPos[0] - 0.048 * S + Math.sin(a * 2) * 0.012 * S,
      pegPos[1] - 0.12 * S + Math.cos(a) * 0.135 * S,
      pegPos[2] + Math.sin(a) * 0.085 * S
    ]);
  }
  const ropeCoilGeo = makeTaperedTube(coilPts, L.rRope * 1.15, 24, 7, { closed: true, profile: 'round' });
  const ropeCoil = markNamedPart(makeMesh('side_climbing_rope', ropeCoilGeo, matRope));
  animGroup.add(ropeCoil);
  ropeCoilGeo.dispose();

  const lanBasePos = evalLadderPos(0.76, L.halfW + L.railThickX * 0.48, 0.01 * S);
  const lanTipPos = [lanBasePos[0] + 0.19 * S, lanBasePos[1] + 0.08 * S, lanBasePos[2] + 0.04 * S];
  makeStrutBetween('lantern_bracket_arm', lanBasePos, lanTipPos, [0.014 * S, 0.011 * S], matIron, {
    embed: 0.018 * S,
    radialSeg: 8,
    parent: animGroup
  });
  makeStrutBetween(
    'lantern_bracket_brace',
    evalLadderPos(0.70, L.halfW + L.railThickX * 0.48, 0.01 * S),
    [lanTipPos[0] - 0.05 * S, lanTipPos[1] - 0.02 * S, lanTipPos[2]],
    [0.011 * S, 0.010 * S],
    matIron,
    { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );

  const lanCenterY = lanTipPos[1] - 0.115 * S;
  const lanCapGeo = makeLatheProfile(
    [[0, 0.085 * S], [0.025 * S, 0.075 * S], [0.072 * S, 0.032 * S], [0.078 * S, 0.018 * S], [0, 0.018 * S]],
    8
  );
  const lanCap = markNamedPart(makeMesh('siege_lantern_cap', lanCapGeo, matIron));
  lanCap.position.set(lanTipPos[0], lanCenterY + 0.042 * S, lanTipPos[2]);
  animGroup.add(lanCap);
  lanCapGeo.dispose();

  const lanBaseGeo = makeLatheProfile(
    [[0, -0.02 * S], [0.068 * S, -0.015 * S], [0.062 * S, 0.015 * S], [0, 0.015 * S]],
    8
  );
  const lanBase = makeMesh('siege_lantern_base', lanBaseGeo, matIron);
  lanBase.position.set(lanTipPos[0], lanCenterY - 0.068 * S, lanTipPos[2]);
  animGroup.add(lanBase);
  lanBaseGeo.dispose();

  const lanGlassGeo = makeRoundedBox(0.095 * S, 0.11 * S, 0.095 * S, 0.018 * S, { segments: 1, smoothness: 2.2 });
  const lanGlass = makeMesh('siege_lantern_glass', lanGlassGeo, matGlass, false);
  lanGlass.position.set(lanTipPos[0], lanCenterY, lanTipPos[2]);
  animGroup.add(lanGlass);
  lanGlassGeo.dispose();

  const lanCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const lanCore = markNamedPart(makeMesh('siege_lantern_flame', lanCoreGeo, matFlame, false));
  lanCore.position.set(lanTipPos[0], lanCenterY - 0.005 * S, lanTipPos[2]);
  animGroup.add(lanCore);
  lanCoreGeo.dispose();

  // 6. Hinged Top Grappling Hook Assembly (`lid_pivot` -> `grapple_deploy_offset`)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.grappleHingeY, L.grappleHingeZ], {
    role: 'grapple_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 10] },
    defaultOpenRatio: deployAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'grapple_deploy_offset', { rot: [-deployAmount * 0.85, 0, 0] });

  const axleGeo = makeLatheProfile(
    [[0, -L.halfW - 0.08 * S], [0.024 * S, -L.halfW - 0.08 * S], [0.024 * S, L.halfW + 0.08 * S], [0, L.halfW + 0.08 * S]],
    10
  );
  const grappleAxle = markNamedPart(makeMesh('grapple_axle', axleGeo, matIron));
  grappleAxle.rotation.z = Math.PI * 0.5;
  lidOffset.add(grappleAxle);
  axleGeo.dispose();

  const hookProfile = [
    [-0.045 * S, -0.032 * S],
    [0.045 * S, -0.032 * S],
    [0.105 * S, 0.145 * S],
    [0.245 * S, 0.245 * S],
    [0.395 * S, 0.215 * S],
    [0.455 * S, 0.075 * S],
    [0.380 * S, -0.068 * S],
    [0.340 * S, 0.032 * S],
    [0.265 * S, 0.135 * S],
    [0.135 * S, 0.125 * S],
    [-0.045 * S, 0.042 * S]
  ];
  const hookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hookProfile, 0.040 * S, 0.007 * S, {
    axis: 'x',
    cornerRadius: 0.007 * S,
    bevelSegments: 2
  }));
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.082 * S, 0.082 * S, 0.014 * S, { segments: 1, smoothness: 2.4 }));

  for (const [hIdx, sx] of [-1, 1].entries()) {
    const tag = hIdx === 0 ? 'r' : 'l';
    const hook = markNamedPart(makeMesh(`grapple_hook_${tag}`, hookGeo, matIron));
    hook.position.set(sx * L.halfW, 0, 0);
    hook.rotation.y = Math.PI;
    lidOffset.add(hook);

    const knuckle = makeMesh(`grapple_knuckle_${tag}`, knuckleGeo, matBrass);
    knuckle.position.set(sx * L.halfW, 0, 0);
    lidOffset.add(knuckle);
  }
  hookGeo.dispose();
  knuckleGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.halfW * 1.65, 0.048 * S, 0.12 * S, 0.010 * S, { segments: 1, smoothness: 2.4 }));
  const cleat = markNamedPart(makeMesh('grapple_bridge_cleat', cleatGeo, matDarkWood));
  cleat.position.set(0, 0.032 * S, -0.055 * S);
  lidOffset.add(cleat);
  cleatGeo.dispose();

  // 7. Hinged Rear Folding Stabilizer Brace Frame (`lever_pivot` -> `brace_deploy_offset`)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.braceHingeY, L.braceHingeZ], {
    role: 'brace_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 38] },
    defaultOpenRatio: deployAmount
  }));
  const braceOffset = makeOffsetGroup(leverPivot, 'brace_deploy_offset', { rot: [deployAmount * 0.42, 0, 0] });

  const braceLegEndZ = -0.18 * S;
  const braceFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.052 * S, 0.072 * S, 0.010 * S, { segments: 1, smoothness: 2.5 }));
  for (const [bIdx, sx] of [-1, 1].entries()) {
    const tag = bIdx === 0 ? 'r' : 'l';
    makeStrutBetween(
      `stabilizer_leg_${tag}`,
      [sx * (L.halfW - 0.02 * S), 0, 0],
      [sx * (L.halfW + 0.04 * S), -L.braceDropY, braceLegEndZ],
      [0.026 * S, 0.022 * S],
      matDarkWood,
      { embed: 0.015 * S, radialSeg: 8, parent: braceOffset }
    );
    const bFoot = makeMesh(`stabilizer_foot_${tag}`, braceFootGeo, matIron);
    bFoot.position.set(sx * (L.halfW + 0.04 * S), -L.braceDropY, braceLegEndZ);
    braceOffset.add(bFoot);
  }
  braceFootGeo.dispose();

  makeStrutBetween(
    'stabilizer_spreader',
    [-(L.halfW + 0.02 * S), -L.braceDropY * 0.62, braceLegEndZ * 0.62],
    [L.halfW + 0.02 * S, -L.braceDropY * 0.62, braceLegEndZ * 0.62],
    [0.019 * S, 0.019 * S],
    matIron,
    { embed: 0.016 * S, radialSeg: 8, parent: braceOffset }
  );

  rivetGeo.dispose();

  // 8. Sockets & Analytical Colliders
  const slot1Pos = evalLadderPos(0.28, 0, L.railDepthZ * 0.55);
  const slot2Pos = evalLadderPos(0.72, 0, L.railDepthZ * 0.55);
  addSocket('slot_1', animGroup, slot1Pos, [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_2', animGroup, slot2Pos, [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.footH + 0.35 * S, L.botZ - 0.38 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.24 * S, -0.22 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_siege_ladder_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_grapple_hooks',
    type: 'box',
    parentNode: lidOffset,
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