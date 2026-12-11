// Asset: giant_clay_pot | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Sculpted hollow giant ceramic urn with hinged domed lid, kiln glaze band, amphora handles & woven rope harness

export const meta = {
  id: 'giant_clay_pot',
  name: 'Giant Clay Pot',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'destructible_prop', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'pot', 'clay', 'urn', 'amphora', 'ceramic', 'container', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow clay pot cavity for hidden loot, spirit embers, or potions',
    top_stack: 'Top center of closed domed ceramic lid for stacking small props or candles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'terracotta_kiln',
      options: ['terracotta_kiln', 'cobalt_glaze', 'jade_celadon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    potHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 0.95,
      max: 1.65,
      step: 0.05
    },
    hasRopeHarness: {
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
      label: 'Terracotta Kiln Urn',
      values: { colorway: 'terracotta_kiln', accentColor: '', potHeight: 1.28, hasRopeHarness: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Unbound Jar',
      values: { colorway: 'terracotta_kiln', accentColor: '', potHeight: 0.95, hasRopeHarness: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Cobalt Amphora',
      values: { colorway: 'cobalt_glaze', accentColor: '', potHeight: 1.65, hasRopeHarness: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Celadon Vessel',
      values: { colorway: 'jade_celadon', accentColor: '#00E5FF', potHeight: 1.35, hasRopeHarness: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Glazed Relic Pot',
      values: { colorway: 'cobalt_glaze', accentColor: '#FF9E2C', potHeight: 1.15, hasRopeHarness: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'broken_clay_pot_shards',
    'wooden_dungeon_crate',
    'ceramic_oil_amphora',
    'dungeon_brazier_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terracotta_kiln', 'cobalt_glaze', 'jade_celadon'], 'terracotta_kiln');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const potHeight = clamp(options.potHeight, 0.95, 1.65, 1.28);
  const hasRopeHarness = options.hasRopeHarness !== undefined ? Boolean(options.hasRopeHarness) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, potHeight, hasRopeHarness, openAmount, nightMode, scale: scaleVal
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
    terracotta_kiln: {
      clay: '#C46841', clayDark: '#873F24', glaze: '#E9D9BF',
      rope: '#B69262', brass: '#D4A24C', iron: '#3A414A', glow: '#FF9E2C'
    },
    cobalt_glaze: {
      clay: '#3B629E', clayDark: '#263E66', glaze: '#ECF2F8',
      rope: '#A8895C', brass: '#DFB256', iron: '#343C48', glow: '#00E5FF'
    },
    jade_celadon: {
      clay: '#5A937A', clayDark: '#365E4D', glaze: '#E8E0C8',
      rope: '#AD8E5E', brass: '#D9AD52', iron: '#353F3D', glow: '#5CFFB0'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.terracotta_kiln;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const potH = potHeight * S;
  const wallT = 0.052 * S;
  const footH = 0.075 * S;
  const bellyY = potH * 0.48;
  const shoulderY = potH * 0.74;
  const neckY = potH * 0.87;
  const innerFloorY = footH + 0.065 * S;

  const rFoot = Math.min(0.30 * S, potH * 0.25);
  const rBelly = Math.min(0.49 * S, potH * 0.40);
  const rShoulder = rBelly * 0.84;
  const rNeck = rBelly * 0.56;
  const rLip = rNeck + 0.072 * S;
  const rMouthOut = rNeck + 0.048 * S;
  const rMouthIn = Math.max(0.11 * S, rNeck - wallT * 0.65);
  const rBellyIn = Math.max(0.16 * S, rBelly - wallT);
  const rBaseIn = Math.max(0.10 * S, rFoot - wallT);

  const rLid = rMouthOut + 0.014 * S;
  const lidDomeH = 0.155 * S;
  const lidHingeY = potH + 0.008 * S;
  const lidHingeZ = -rMouthOut;
  const lidTopY = lidDomeH + 0.088 * S;
  const rMedallion = 0.118 * S;
  const rHandleTube = 0.030 * S;
  const rRope = 0.022 * S;

  const L = strictLayout({
    S, potH, wallT, footH, bellyY, shoulderY, neckY, innerFloorY,
    rFoot, rBelly, rShoulder, rNeck, rLip, rMouthOut, rMouthIn, rBellyIn, rBaseIn,
    rLid, lidDomeH, lidHingeY, lidHingeZ, lidTopY, rMedallion, rHandleTube, rRope,
    hasRopeHarness
  });

  const weatheringMode = roleProfile.weatheringPreset || 'subtle';

  const matClay = makeMat('mat_pot_clay', 'stone_mineral', {
    color: pal.clay, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: weatheringMode, aoMode: 'warm'
  });
  const matClayDark = makeMat('mat_pot_clay_dark', 'stone_mineral', {
    color: pal.clayDark, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: weatheringMode, aoMode: 'warm'
  });
  const matGlaze = makeMat('mat_pot_glaze', 'primary_surface', {
    color: pal.glaze, roughness: 0.40, metalness: 0.05,
    surfaceFinish: 'satin', aoMode: 'warm'
  });
  const matRope = makeMat('mat_pot_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.01,
    microTexture: true, microKind: 'woven_basket', aoMode: 'warm'
  });
  const matBrass = makeMat('mat_pot_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_pot_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    weathering: 'subtle'
  });
  const matRuneGlow = makeMat('mat_pot_rune_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terracotta_kiln;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pot_clay) matByName.mat_pot_clay.color.set(p.clay);
    if (matByName.mat_pot_clay_dark) matByName.mat_pot_clay_dark.color.set(p.clayDark);
    if (matByName.mat_pot_glaze) matByName.mat_pot_glaze.color.set(p.glaze);
    if (matByName.mat_pot_rope) matByName.mat_pot_rope.color.set(p.rope);
    if (matByName.mat_pot_brass) matByName.mat_pot_brass.color.set(p.brass);
    if (matByName.mat_pot_iron) matByName.mat_pot_iron.color.set(p.iron);
    if (matByName.mat_pot_rune_glow) {
      matByName.mat_pot_rune_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pot_rune_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_pot_rune_glow, gHex, 1.45);
    }
  });

  const radialSeg = lodSeg(26, 16);

  // 1. Primary Hollow Thick-Walled Ceramic Body (watertight outer + inner cavity)
  const potProfile = [
    [0, 0],
    [L.rFoot * 0.96, 0],
    [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.94, L.footH],
    [L.rBelly * 0.76, L.potH * 0.22],
    [L.rBelly * 0.96, L.potH * 0.36],
    [L.rBelly, L.bellyY],
    [L.rBelly * 0.95, L.potH * 0.62],
    [L.rShoulder, L.shoulderY],
    [L.rNeck * 1.08, L.potH * 0.82],
    [L.rNeck, L.neckY],
    [L.rLip, L.potH * 0.935],
    [L.rLip * 1.01, L.potH * 0.975],
    [L.rMouthOut, L.potH],
    [L.rMouthIn + 0.014 * S, L.potH],
    [L.rMouthIn, L.potH - 0.028 * S],
    [L.rMouthIn * 0.96, L.neckY],
    [L.rBellyIn, L.bellyY],
    [L.rBellyIn * 0.82, L.potH * 0.26],
    [L.rBaseIn, L.innerFloorY],
    [0, L.innerFloorY]
  ];
  const potGeo = makeLatheProfile(potProfile, radialSeg, null, 42);
  const potBody = markNamedPart(makeMesh('pot_body', potGeo, matClay));
  animGroup.add(potBody);
  potGeo.dispose();

  // 2. Forged Iron Foot Collar Ring (grounding plinth)
  const footRingGeo = makeLatheProfile([
    [0, 0.004 * S],
    [L.rFoot + 0.022 * S, 0.004 * S],
    [L.rFoot + 0.028 * S, L.footH * 0.42],
    [L.rFoot + 0.016 * S, L.footH * 0.88],
    [L.rFoot * 0.92, L.footH * 0.88],
    [0, L.footH * 0.88]
  ], radialSeg, null, 38);
  const footRing = markNamedPart(makeMesh('pot_foot_ring', footRingGeo, matIron));
  animGroup.add(footRing);
  footRingGeo.dispose();

  // 3. Satin Glaze Shoulder Collar Band (proud +0.010m step to prevent Z-fighting)
  const glazeGeo = makeLatheProfile([
    [0, L.potH * 0.67],
    [L.rBelly * 0.91 + 0.010 * S, L.potH * 0.67],
    [L.rShoulder + 0.014 * S, L.shoulderY],
    [L.rNeck * 1.10 + 0.012 * S, L.potH * 0.81],
    [0, L.potH * 0.81]
  ], radialSeg, null, 36);
  const glazeBand = markNamedPart(makeMesh('pot_glaze_band', glazeGeo, matGlaze));
  animGroup.add(glazeBand);
  glazeGeo.dispose();

  // 4. Twin Sculpted Amphora Scroll Handles + Brass Lug Clamps & Rivets
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.064 * S, 0.072 * S, 0.012 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    const handlePts = [
      [sgn * (L.rNeck - 0.015 * S), L.neckY + 0.010 * S, 0],
      [sgn * (L.rNeck + 0.105 * S), L.neckY + 0.022 * S, 0],
      [sgn * (L.rShoulder + 0.125 * S), L.shoulderY + 0.028 * S, 0],
      [sgn * (L.rShoulder + 0.095 * S), L.potH * 0.635, 0],
      [sgn * (L.rBelly * 0.91 - 0.018 * S), L.potH * 0.615, 0]
    ];
    const hGeo = makeTaperedTube(
      handlePts,
      [L.rHandleTube * 1.15, L.rHandleTube * 0.96, L.rHandleTube * 1.08, L.rHandleTube * 0.98, L.rHandleTube * 1.22],
      lodSeg(16, 10),
      lodSeg(10, 8),
      { profile: 'd_trim', aspect: 1.25, capEnds: true }
    );
    const handleMesh = markNamedPart(makeMesh(`pot_handle_${side}`, hGeo, matClayDark));
    animGroup.add(handleMesh);
    hGeo.dispose();

    const lugTop = makeMesh(`pot_handle_lug_top_${side}`, lugGeo, matBrass);
    lugTop.position.set(sgn * (L.rNeck + 0.008 * S), L.neckY + 0.008 * S, 0);
    animGroup.add(lugTop);

    const lugBot = makeMesh(`pot_handle_lug_bot_${side}`, lugGeo, matBrass);
    lugBot.position.set(sgn * (L.rBelly * 0.91 + 0.006 * S), L.potH * 0.618, 0);
    lugBot.rotation.z = sgn * 0.36;
    animGroup.add(lugBot);

    const rivTop = makeMesh(`pot_handle_rivet_top_${side}`, rivetGeo, matIron);
    rivTop.position.set(sgn * (L.rNeck + 0.036 * S), L.neckY + 0.008 * S, 0);
    animGroup.add(rivTop);

    const rivBot = makeMesh(`pot_handle_rivet_bot_${side}`, rivetGeo, matIron);
    rivBot.position.set(sgn * (L.rBelly * 0.91 + 0.034 * S), L.potH * 0.628, 0);
    animGroup.add(rivBot);
  }
  lugGeo.dispose();

  // 5. Four Radial Brass Rim Clamps (angled clear of front clasp & rear hinge)
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.068 * S, 0.062 * S, 0.010 * S, 1, 2.6));
  const clampAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.25, -Math.PI * 0.75];
  for (const [ci, ang] of clampAngles.entries()) {
    const cx = Math.sin(ang) * (L.rLip - 0.006 * S);
    const cz = Math.cos(ang) * (L.rLip - 0.006 * S);
    const clampMesh = makeMesh(`pot_rim_clamp_${ci + 1}`, clampGeo, matBrass);
    clampMesh.position.set(cx, L.potH - 0.032 * S, cz);
    clampMesh.rotation.y = ang;
    animGroup.add(clampMesh);
  }
  clampGeo.dispose();

  // 6. Front Kiln Seal Medallion + Circular 256px Painted Decal + Focal Rune Gem
  const medGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rMedallion * 1.06, -0.022 * S],
    [L.rMedallion * 1.08, 0.006 * S],
    [L.rMedallion * 0.96, 0.018 * S],
    [0, 0.018 * S]
  ], lodSeg(20, 14), null, 35);
  const frontMedallion = markNamedPart(makeMesh('pot_front_medallion', medGeo, matBrass));
  frontMedallion.rotation.x = Math.PI * 0.5;
  frontMedallion.position.set(0, L.bellyY + 0.020 * S, L.rBelly - 0.006 * S);
  animGroup.add(frontMedallion);
  medGeo.dispose();

  const matKilnDecal = makeCanvasDecal('mat_pot_kiln_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#3B2316';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6C068';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F5E6C8';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    for (let i = 0; i < 42; i++) {
      const t = i / 41;
      const a = t * Math.PI * 4.5;
      const r = t * w * 0.30;
      const px = cx + Math.cos(a) * r;
      const py = cy + Math.sin(a) * r;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.075, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.38, metalness: 0.18, clipCircle: true });

  const decalDiam = L.rMedallion * 1.72;
  mountSurfaceDecal('pot_kiln_seal_decal', frontMedallion, matKilnDecal, [decalDiam, decalDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const medGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const medGem = markNamedPart(makeMesh('pot_front_seal_gem', medGemGeo, matRuneGlow, false));
  medGem.position.set(0, L.bellyY + L.rMedallion + 0.028 * S, L.rBelly + 0.006 * S);
  animGroup.add(medGem);

  // 7. Back-3/4 Polish: Rear Kiln Plaque & Forged Hinge Base Bracket
  const backPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.095 * S, 0.026 * S, 0.010 * S, 1, 2.8));
  const backPlaque = markNamedPart(makeMesh('pot_back_kiln_plaque', backPlaqueGeo, matBrass));
  backPlaque.position.set(0, L.bellyY + 0.020 * S, -(L.rBelly - 0.004 * S));
  animGroup.add(backPlaque);
  backPlaqueGeo.dispose();

  for (const sx of [-1, 1]) {
    const br = makeMesh(`pot_back_plaque_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matIron);
    br.position.set(sx * 0.046 * S, L.bellyY + 0.020 * S, -(L.rBelly + 0.010 * S));
    animGroup.add(br);
  }

  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.072 * S, 0.056 * S, 0.010 * S, 1, 2.8));
  const hingeBase = markNamedPart(makeMesh('pot_hinge_base', hingeBaseGeo, matIron));
  hingeBase.position.set(0, L.potH - 0.028 * S, -(L.rLip - 0.004 * S));
  animGroup.add(hingeBase);
  hingeBaseGeo.dispose();

  // 8. Structure Knob: Woven Hemp Rope Harness + Asymmetric Side Carry Knot
  if (L.hasRopeHarness) {
    const ringSeg = lodSeg(28, 18);
    const ropeBands = [
      { id: 'lower', y: L.bellyY - 0.145 * S, r: L.rBelly * 0.955 + L.rRope * 0.72 },
      { id: 'upper', y: L.bellyY + 0.145 * S, r: L.rBelly * 0.945 + L.rRope * 0.72 }
    ];
    for (const band of ropeBands) {
      const pts = [];
      for (let i = 0; i < ringSeg; i++) {
        const a = (i / ringSeg) * Math.PI * 2;
        pts.push([Math.cos(a) * band.r, band.y, Math.sin(a) * band.r]);
      }
      const ropeGeo = makeTaperedTube(pts, L.rRope, ringSeg, 8, { closed: true, profile: 'round' });
      const ropeMesh = markNamedPart(makeMesh(`pot_rope_band_${band.id}`, ropeGeo, matRope));
      animGroup.add(ropeMesh);
      ropeGeo.dispose();
    }

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.056 * S, 0.032 * S, 0.008 * S, 1, 2.6));
    const slingAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.25, -Math.PI * 0.75];
    for (const [si, ang] of slingAngles.entries()) {
      const cA = Math.cos(ang);
      const sA = Math.sin(ang);
      const slingPts = [
        [sA * (L.rBelly * 0.955 + L.rRope * 0.55), L.bellyY - 0.155 * S, cA * (L.rBelly * 0.955 + L.rRope * 0.55)],
        [sA * (L.rBelly + L.rRope * 0.65), L.bellyY, cA * (L.rBelly + L.rRope * 0.65)],
        [sA * (L.rBelly * 0.945 + L.rRope * 0.55), L.bellyY + 0.155 * S, cA * (L.rBelly * 0.945 + L.rRope * 0.55)]
      ];
      const slingGeo = makeTaperedTube(slingPts, L.rRope * 0.85, 8, 8, { profile: 'strap', aspect: 0.62, capEnds: true });
      const slingMesh = makeMesh(`pot_rope_sling_${si + 1}`, slingGeo, matRope);
      animGroup.add(slingMesh);
      slingGeo.dispose();

      const buckle = makeMesh(`pot_rope_buckle_${si + 1}`, buckleGeo, matBrass);
      buckle.position.set(sA * (L.rBelly + L.rRope * 0.78), L.bellyY, cA * (L.rBelly + L.rRope * 0.78));
      buckle.rotation.y = ang;
      animGroup.add(buckle);
    }
    buckleGeo.dispose();

    // Asymmetric Rope Knot & Dangling Tassel on Front-Left Flank
    const knotAng = Math.PI * 0.34;
    const kx = Math.sin(knotAng) * (L.rBelly * 0.95 + L.rRope * 1.15);
    const kz = Math.cos(knotAng) * (L.rBelly * 0.95 + L.rRope * 1.15);
    const knotGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.5, scaleX: 1.15, scaleY: 0.95, scaleZ: 1.05, seed: 11 });
    const knotMesh = markNamedPart(makeMesh('pot_rope_knot_l', knotGeo, matRope));
    knotMesh.position.set(kx, L.bellyY + 0.145 * S, kz);
    animGroup.add(knotMesh);
    knotGeo.dispose();

    const tasselPts = [
      [kx, L.bellyY + 0.125 * S, kz],
      [kx * 1.03, L.bellyY + 0.040 * S, kz * 1.03],
      [kx * 1.01, L.bellyY - 0.065 * S, kz * 1.01]
    ];
    const tasselGeo = makeTaperedTube(tasselPts, [L.rRope * 0.72, L.rRope * 0.65, L.rRope * 1.10], 8, 8, { capEnds: true });
    const tasselMesh = makeMesh('pot_rope_tassel_l', tasselGeo, matRope);
    animGroup.add(tasselMesh);
    tasselGeo.dispose();
  }

  // 9. Interior Cavity Contents (Earthen Bed + Glowing Spirit Core & Shards)
  const bedGeo = makeSmoothBlob(L.rBaseIn * 0.92, {
    wSeg: 12, hSeg: 8, amp: 0.07, freq: 3.2, scaleX: 1.02, scaleY: 0.38, scaleZ: 1.02, seed: 19
  });
  const innerBed = markNamedPart(makeMesh('pot_interior_bed', bedGeo, matClayDark));
  innerBed.position.set(0, L.innerFloorY + 0.025 * S, 0);
  animGroup.add(innerBed);
  bedGeo.dispose();

  const spiritOrbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.078 * S, 1)));
  const spiritOrb = markNamedPart(makeMesh('pot_interior_spirit_orb', spiritOrbGeo, matRuneGlow, false));
  spiritOrb.position.set(0, L.innerFloorY + 0.115 * S, 0);
  animGroup.add(spiritOrb);
  spiritOrbGeo.dispose();

  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  for (const [si, sx, sy, sz] of [[1, -0.09, 0.06, 0.05], [2, 0.08, 0.07, -0.04], [3, 0.02, 0.05, 0.08]]) {
    const sh = makeMesh(`pot_interior_ember_${si}`, shardGeo, matBrass, false);
    sh.position.set(sx * S, L.innerFloorY + sy * S, sz * S);
    sh.rotation.set(0.4 * si, 0.8 * si, 0.3 * si);
    animGroup.add(sh);
  }
  shardGeo.dispose();

  // 10. Hinged Domed Ceramic Lid (Zeroed Rest Pose at Upper-Rear Rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidCenterZ = L.rMouthOut;

  const lidDomeGeo = makeLatheProfile([
    [0, -0.026 * S],
    [L.rMouthIn - 0.010 * S, -0.026 * S],
    [L.rMouthIn - 0.008 * S, 0.0],
    [L.rLid, 0.0],
    [L.rLid * 1.01, 0.028 * S],
    [L.rLid * 0.82, L.lidDomeH * 0.56],
    [L.rLid * 0.44, L.lidDomeH * 0.90],
    [0, L.lidDomeH]
  ], radialSeg, null, 38);
  const lidDome = markNamedPart(makeMesh('pot_lid_dome', lidDomeGeo, matClay));
  lidDome.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidDome);
  lidDomeGeo.dispose();

  const lidRimGeo = makeLatheProfile([
    [0, 0.006 * S],
    [L.rLid + 0.010 * S, 0.006 * S],
    [L.rLid + 0.012 * S, 0.032 * S],
    [L.rLid * 0.96, 0.038 * S],
    [0, 0.038 * S]
  ], radialSeg, null, 36);
  const lidRim = markNamedPart(makeMesh('pot_lid_rim', lidRimGeo, matBrass));
  lidRim.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.024 * S, 0.115 * S, 0.007 * S, 1, 2.8));
  const hingeStrap = makeMesh('pot_lid_hinge_strap', hingeStrapGeo, matIron);
  hingeStrap.position.set(0, 0.026 * S, 0.042 * S);
  hingeStrap.rotation.x = -0.22;
  lidOffset.add(hingeStrap);
  hingeStrapGeo.dispose();

  const frontTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.024 * S, 0.062 * S, 0.008 * S, 1, 2.6));
  const frontTab = makeMesh('pot_lid_front_tab', frontTabGeo, matBrass);
  frontTab.position.set(0, 0.018 * S, lidCenterZ + L.rLid + 0.016 * S);
  lidOffset.add(frontTab);
  frontTabGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, L.lidDomeH - 0.012 * S],
    [0.062 * S, L.lidDomeH - 0.012 * S],
    [0.034 * S, L.lidDomeH + 0.022 * S],
    [0.054 * S, L.lidDomeH + 0.056 * S],
    [0.038 * S, L.lidDomeH + 0.082 * S],
    [0, L.lidDomeH + 0.088 * S]
  ], lodSeg(18, 12), null, 36);
  const lidFinial = markNamedPart(makeMesh('pot_lid_finial', finialGeo, matGlaze));
  lidFinial.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidFinial);
  finialGeo.dispose();

  const finialGem = makeMesh('pot_lid_finial_gem', medGemGeo, matRuneGlow, false);
  finialGem.position.set(0, L.lidTopY + 0.016 * S, lidCenterZ);
  lidOffset.add(finialGem);
  medGemGeo.dispose();
  rivetGeo.dispose();

  // 11. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.innerFloorY + 0.16 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidTopY + 0.042 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_giant_clay_pot',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}