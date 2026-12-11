// Asset: canvas_sail_rolled | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Rolled canvas sail lashed to a turned wooden spar on notched deck chocks with rigging gear & harbor lantern.
export const meta = {
  id: 'canvas_sail_rolled',
  name: 'Rolled Canvas Sail',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'harbor_rigging_prop', 'stackable_top', 'customizable_colorway'],
  sceneTags: ['sail', 'canvas', 'nautical', 'harbor', 'fishing', 'boatyard', 'rigging', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the rolled canvas sail for stacking coiled lines or small harbor props',
    slot_1: 'Right wooden spar iron eye-ring for attaching halyards or tackle hooks',
    slot_2: 'Left wooden spar iron eye-ring for attaching halyards or tackle hooks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'harbor_cream',
      options: ['harbor_cream', 'navy_regatta', 'weathered_pirate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rollLength: {
      type: 'number',
      group: 'proportion',
      default: 1.36,
      min: 0.95,
      max: 1.75,
      step: 0.05
    },
    strapCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasRiggingGear: {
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
      label: 'Harbor Cream Sail',
      values: { colorway: 'harbor_cream', accentColor: '', rollLength: 1.36, strapCount: 3, hasRiggingGear: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Dinghy Sail',
      values: { colorway: 'navy_regatta', accentColor: '', rollLength: 0.95, strapCount: 2, hasRiggingGear: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Schooner Mainsail',
      values: { colorway: 'weathered_pirate', accentColor: '', rollLength: 1.75, strapCount: 4, hasRiggingGear: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Dock Lantern Sail',
      values: { colorway: 'navy_regatta', accentColor: '#FF9E2C', rollLength: 1.40, strapCount: 3, hasRiggingGear: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long Bare Spar Sail',
      values: { colorway: 'weathered_pirate', accentColor: '#00E5FF', rollLength: 1.55, strapCount: 4, hasRiggingGear: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'coiled_harbor_rope',
    'wooden_dock_cleat',
    'brass_ship_lantern',
    'fishing_net_bundle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSubdividedSheet,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['harbor_cream', 'navy_regatta', 'weathered_pirate'], 'harbor_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rollLength = clamp(options.rollLength, 0.95, 1.75, 1.36);
  const strapCount = clampInt(options.strapCount, 2, 4, 3);
  const hasRiggingGear = options.hasRiggingGear !== undefined ? Boolean(options.hasRiggingGear) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, rollLength, strapCount, hasRiggingGear, nightMode, scale: scaleVal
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
    harbor_cream:     { canvas: '#EFE5D1', stripe: '#2F5E8E', wood: '#8E5E36', leather: '#5E3B23', rope: '#C8A977', brass: '#D4A24C', iron: '#3C434D', glow: '#FF9E2C' },
    navy_regatta:     { canvas: '#E8EDF2', stripe: '#C93B4B', wood: '#7C5130', leather: '#473022', rope: '#D4BC8B', brass: '#DFB054', iron: '#353C46', glow: '#FF9E2C' },
    weathered_pirate: { canvas: '#D8C5A0', stripe: '#6E2B2B', wood: '#613E24', leather: '#3F2718', rope: '#AD8D5B', brass: '#C49240', iron: '#30363E', glow: '#FF7B29' }
  };
  const pal = PALETTES[colorway] || PALETTES.harbor_cream;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rollLen = rollLength * S;
  const halfRoll = rollLen * 0.5;
  const rRoll = 0.155 * S;
  const rSpar = 0.044 * S;
  const sparOverhang = 0.19 * S;
  const halfSpar = halfRoll + sparOverhang;
  const skidH = 0.042 * S;
  const skidW = rollLen * 0.76;
  const skidD = 0.056 * S;
  const chockSpanX = rollLen * 0.30;
  const chockThick = 0.068 * S;
  const chockHalfD = 0.215 * S;
  const rollCenterY = skidH + 0.068 * S + rRoll;
  const cradleRimY = rollCenterY - rRoll * 0.26;
  const cradleDipY = rollCenterY - rRoll + 0.014 * S;
  const flapW = rollLen * 0.42;
  const flapH = rollCenterY + rRoll * 0.12 - 0.016 * S;
  const rCoil = 0.115 * S;
  const coilX = chockSpanX + chockThick * 0.5 + rCoil + 0.032 * S;
  const coilZ = chockHalfD + rCoil * 0.42;
  const rLantern = 0.062 * S;
  const lanternX = -(chockSpanX + chockThick * 0.5 + rLantern + 0.036 * S);
  const lanternZ = chockHalfD - 0.01 * S;

  const L = strictLayout({
    S, rollLen, halfRoll, rRoll, rSpar, sparOverhang, halfSpar,
    skidH, skidW, skidD, chockSpanX, chockThick, chockHalfD,
    rollCenterY, cradleRimY, cradleDipY, flapW, flapH,
    rCoil, coilX, coilZ, rLantern, lanternX, lanternZ,
    strapCount, hasRiggingGear
  });

  const matCanvas = makeMat('mat_sail_canvas', 'cloth_accent', {
    color: pal.canvas, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matStripe = makeMat('mat_sail_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.80, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_spar_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matLeather = makeMat('mat_leather_strap', 'primary_surface', {
    color: pal.leather, roughness: 0.66, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matRope = makeMat('mat_hemp_rope', 'secondary_trim', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matBrass = makeMat('mat_brass_hw', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_iron_hw', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF2FA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.harbor_cream;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sail_canvas) matByName.mat_sail_canvas.color.set(p.canvas);
    if (matByName.mat_sail_stripe) matByName.mat_sail_stripe.color.set(p.stripe);
    if (matByName.mat_spar_wood) matByName.mat_spar_wood.color.set(p.wood);
    if (matByName.mat_leather_strap) matByName.mat_leather_strap.color.set(p.leather);
    if (matByName.mat_hemp_rope) matByName.mat_hemp_rope.color.set(p.rope);
    if (matByName.mat_brass_hw) matByName.mat_brass_hw.color.set(p.brass);
    if (matByName.mat_iron_hw) matByName.mat_iron_hw.color.set(p.iron);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.50);
    }
  });

  // Compute strap X positions evenly across roll
  const strapXs = [];
  for (let i = 0; i < L.strapCount; i++) {
    const frac = L.strapCount === 1 ? 0.5 : (i + 0.5) / L.strapCount;
    strapXs.push(-L.halfRoll + frac * L.rollLen);
  }

  // 1. Primary Rolled Canvas Body (lofted along X with soft cinch pinches at strap positions)
  const rollSamples = 25;
  const rollPath = [];
  const rollStations = [];
  for (let i = 0; i < rollSamples; i++) {
    const t = i / (rollSamples - 1);
    const x = -L.halfRoll + t * L.rollLen;
    rollPath.push([x, L.rollCenterY, 0]);
    let pinch = 0;
    for (const sx of strapXs) {
      const d = Math.abs(x - sx);
      const sigma = 0.055 * S;
      pinch += 0.075 * Math.exp(-(d * d) / (2 * sigma * sigma));
    }
    const endTaper = (t < 0.06 || t > 0.94) ? 0.94 : 1.0;
    const swell = 1.0 + 0.035 * Math.sin(t * Math.PI) - pinch;
    const ry = L.rRoll * 0.96 * swell * endTaper;
    const rz = L.rRoll * 1.04 * swell * endTaper;
    rollStations.push({ t, profile: 'circle', scaleX: ry, scaleY: rz });
  }
  const sailRollGeo = makeLoftSurface(rollPath, rollStations, {
    tubularSeg: 32, radialSeg: 18, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
  });
  const sailRollMesh = markNamedPart(makeMesh('sail_roll_body', sailRollGeo, matCanvas));
  animGroup.add(sailRollMesh);
  sailRollGeo.dispose();

  // Concentric rolled fabric end-scrolls on both ends
  const endScrollProfile = [
    [0, -0.014 * S],
    [L.rSpar + 0.010 * S, -0.014 * S],
    [L.rSpar + 0.022 * S, 0.018 * S],
    [L.rRoll * 0.52, 0.010 * S],
    [L.rRoll * 0.64, 0.022 * S],
    [L.rRoll * 0.78, 0.008 * S],
    [L.rRoll * 0.90, 0.016 * S],
    [L.rRoll * 0.93, -0.012 * S],
    [0, -0.012 * S]
  ];
  const endScrollGeo = makeLatheProfile(endScrollProfile, 18, [1.0, 1.0, 1.04]);
  for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
    const endMesh = markNamedPart(makeMesh(`sail_spiral_${sideTag}`, endScrollGeo, matCanvas));
    endMesh.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    endMesh.position.set(sgn * (L.halfRoll - 0.008 * S), L.rollCenterY, 0);
    animGroup.add(endMesh);
  }
  endScrollGeo.dispose();

  // Decorative nautical stripe bands near both ends of the canvas roll
  for (const [bTag, bx] of [['l', L.halfRoll - 0.11 * S], ['r', -L.halfRoll + 0.11 * S]]) {
    const bandPts = [];
    for (let k = 0; k < 20; k++) {
      const a = (k / 20) * Math.PI * 2;
      bandPts.push([bx, L.rollCenterY + Math.cos(a) * (L.rRoll * 0.97 + 0.004 * S), Math.sin(a) * (L.rRoll * 1.04 + 0.004 * S)]);
    }
    const bandGeo = makeTaperedTube(bandPts, 0.018 * S, 20, 6, { closed: true, profile: 'strap', aspect: 0.35, normalHint: [1, 0, 0] });
    animGroup.add(makeMesh(`sail_stripe_band_${bTag}`, bandGeo, matStripe));
    bandGeo.dispose();
  }

  // Back-side stitched bolt-rope seam for back_34 detail
  const backSeamGeo = makeTaperedTube(
    [[-L.halfRoll + 0.03 * S, L.rollCenterY + 0.02 * S, -L.rRoll * 1.03], [0, L.rollCenterY + 0.028 * S, -L.rRoll * 1.06], [L.halfRoll - 0.03 * S, L.rollCenterY + 0.02 * S, -L.rRoll * 1.03]],
    0.014 * S, 14, 8, { profile: 'round' }
  );
  animGroup.add(makeMesh('sail_back_seam', backSeamGeo, matRope));
  backSeamGeo.dispose();

  // 2. Turned Wooden Spar / Boom with Brass Ferrules & Forged Iron Eye-Rings
  const sparGeo = makeLatheProfile([
    [0, -L.halfSpar],
    [L.rSpar * 0.72, -L.halfSpar],
    [L.rSpar * 0.92, -L.halfSpar + 0.04 * S],
    [L.rSpar * 1.02, -L.halfRoll],
    [L.rSpar * 1.05, 0],
    [L.rSpar * 1.02, L.halfRoll],
    [L.rSpar * 0.92, L.halfSpar - 0.04 * S],
    [L.rSpar * 0.72, L.halfSpar],
    [0, L.halfSpar]
  ], 14);
  const sparMesh = markNamedPart(makeMesh('sail_spar_core', sparGeo, matWood));
  sparMesh.rotation.z = -Math.PI * 0.5;
  sparMesh.position.set(0, L.rollCenterY, 0);
  animGroup.add(sparMesh);
  sparGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, -0.028 * S],
    [L.rSpar * 0.98, -0.028 * S],
    [L.rSpar * 1.12, -0.018 * S],
    [L.rSpar * 1.12, 0.018 * S],
    [L.rSpar * 0.96, 0.028 * S],
    [0, 0.028 * S]
  ], 12);
  const eyeRingGeo = new THREE.TorusGeometry(0.028 * S, 0.008 * S, 8, 14);
  for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
    const ferrule = markNamedPart(makeMesh(`spar_ferrule_${sideTag}`, ferruleGeo, matBrass));
    ferrule.rotation.z = -Math.PI * 0.5;
    ferrule.position.set(sgn * (L.halfSpar - 0.048 * S), L.rollCenterY, 0);
    animGroup.add(ferrule);

    const ring = makeMesh(`spar_ring_${sideTag}`, eyeRingGeo, matIron);
    ring.position.set(sgn * (L.halfSpar + 0.016 * S), L.rollCenterY, 0);
    animGroup.add(ring);
  }
  ferruleGeo.dispose();
  eyeRingGeo.dispose();

  // 3. Soft Unfurled Trailing Canvas Flap + Leather Clew Patch + Brass Grommets
  const flapGeo = makeSubdividedSheet(L.flapW, L.flapH, 0.012 * S, {
    segX: 12, segY: 8, topWidthRatio: 0.92, bottomWidthRatio: 1.06,
    curveZ: 0.048 * S, slopeZ: 0.135 * S, pleatAmp: 0.011 * S, pleatCount: 4, centered: false
  });
  const flapMesh = markNamedPart(makeMesh('sail_trailing_flap', flapGeo, matCanvas));
  flapMesh.position.set(L.rollLen * 0.14, L.rollCenterY + L.rRoll * 0.12, L.rRoll * 0.92);
  animGroup.add(flapMesh);
  flapGeo.dispose();

  const clewPatchGeo = makeRoundedBox(0.095 * S, 0.072 * S, 0.018 * S, 0.008 * S, 1, 2.5);
  const clewPatch = makeMesh('sail_clew_patch', clewPatchGeo, matLeather);
  clewPatch.position.set(L.rollLen * 0.14 + L.flapW * 0.34, 0.058 * S, L.rRoll * 0.92 + 0.138 * S);
  clewPatch.rotation.x = -0.34;
  animGroup.add(clewPatch);
  clewPatchGeo.dispose();

  const grommetGeo = new THREE.TorusGeometry(0.014 * S, 0.0045 * S, 6, 12);
  for (let g = 0; g < 3; g++) {
    const gx = L.rollLen * 0.14 + (-0.34 + g * 0.34) * L.flapW;
    const grommet = makeMesh(`sail_grommet_${g + 1}`, grommetGeo, matBrass);
    grommet.position.set(gx, 0.056 * S, L.rRoll * 0.92 + 0.146 * S);
    grommet.rotation.x = -0.34;
    animGroup.add(grommet);
  }
  grommetGeo.dispose();

  // 4. Notched Timber Deck Chocks, Longitudinal Skids, Brackets & Rivets
  const chockPts = [
    [-L.chockHalfD, 0],
    [L.chockHalfD, 0],
    [L.chockHalfD * 0.92, L.cradleRimY]
  ];
  const arcSteps = 7;
  for (let k = 0; k <= arcSteps; k++) {
    const a = (k / arcSteps) * Math.PI;
    const u = Math.cos(a) * (L.rRoll * 0.92);
    const v = L.cradleRimY - Math.sin(a) * (L.cradleRimY - L.cradleDipY);
    chockPts.push([u, v]);
  }
  chockPts.push([-L.chockHalfD * 0.92, L.cradleRimY]);

  const chockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chockPts, L.chockThick, 0.008 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.008 * S, 1, 2.8));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chockThick + 0.016 * S, 0.044 * S, 0.052 * S, 0.006 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (const [cTag, sgn] of [['l', 1], ['r', -1]]) {
    const chock = markNamedPart(makeMesh(`chock_${cTag}`, chockGeo, matWood));
    chock.position.set(sgn * L.chockSpanX, 0, 0);
    animGroup.add(chock);

    for (const [zTag, sz] of [['f', 1], ['b', -1]]) {
      const brk = makeMesh(`chock_bracket_${cTag}_${zTag}`, bracketGeo, matIron);
      brk.position.set(sgn * L.chockSpanX, L.skidH * 0.58, sz * (L.chockHalfD - 0.022 * S));
      animGroup.add(brk);

      const riv = makeMesh(`chock_rivet_${cTag}_${zTag}`, rivetGeo, matBrass);
      riv.position.set(sgn * L.chockSpanX, L.skidH * 0.62, sz * (L.chockHalfD + 0.008 * S));
      animGroup.add(riv);
    }
  }
  for (const [zTag, sz] of [['f', 1], ['b', -1]]) {
    const skid = markNamedPart(makeMesh(`skid_${zTag}`, skidGeo, matWood));
    skid.position.set(0, L.skidH * 0.5, sz * (L.chockHalfD - 0.046 * S));
    animGroup.add(skid);
  }
  chockGeo.dispose(); skidGeo.dispose(); bracketGeo.dispose(); rivetGeo.dispose();

  // 5. Leather Cinch Straps & Chunky Brass Buckles (structure knob: strapCount)
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.042 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const bucklePinGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.034 * S, 6);
  for (let i = 0; i < strapXs.length; i++) {
    const sx = strapXs[i];
    const rStrapY = L.rRoll * 0.91;
    const rStrapZ = L.rRoll * 0.99;
    const loopPts = [];
    for (let k = 0; k < 20; k++) {
      const a = (k / 20) * Math.PI * 2;
      loopPts.push([sx, L.rollCenterY + Math.cos(a) * rStrapY, Math.sin(a) * rStrapZ]);
    }
    const strapGeo = makeTaperedTube(loopPts, 0.019 * S, 22, 8, {
      closed: true, profile: 'strap', aspect: 0.42, normalHint: [1, 0, 0]
    });
    const strapMesh = markNamedPart(makeMesh(`strap_band_${i + 1}`, strapGeo, matLeather));
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const buckle = makeMesh(`strap_buckle_${i + 1}`, buckleGeo, matBrass);
    const bAng = 0.72;
    buckle.position.set(sx, L.rollCenterY + Math.cos(bAng) * (rStrapY + 0.008 * S), Math.sin(bAng) * (rStrapZ + 0.008 * S));
    buckle.rotation.x = -bAng;
    animGroup.add(buckle);

    const pin = makeMesh(`strap_pin_${i + 1}`, bucklePinGeo, matIron);
    pin.position.set(sx, L.rollCenterY + Math.cos(bAng) * (rStrapY + 0.014 * S), Math.sin(bAng) * (rStrapZ + 0.014 * S));
    pin.rotation.z = Math.PI * 0.5;
    animGroup.add(pin);
  }
  buckleGeo.dispose();
  bucklePinGeo.dispose();

  // 6. Nautical Stencil Decal on the Front-Left Canvas Curve
  const matStencil = makeCanvasDecal('mat_sail_stencil_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', {
      primaryColor: pal.stripe,
      accentColor: pal.brass,
      transparentBg: true
    });
    ctx2d.fillStyle = pal.stripe;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('NO. 04', w * 0.5, h - 18, w - 32);
  }, { width: 256, height: 256, roughness: 0.78, metalness: 0.02 });
  mountSurfaceDecal('sail_stencil_decal', sailRollMesh, matStencil, [0.22 * S, 0.16 * S], {
    face: '+z',
    offsetUV: [-L.halfRoll * 0.38, 0.025 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 7. Optional Side Rigging Gear: Coiled Halyard Rope, Wooden Pulley Block & Brass Harbor Lantern
  if (L.hasRiggingGear) {
    // 3-tier coiled halyard rope resting flat on y = 0 (sum-of-radii spaced clear of chocks)
    const ropeRTube = 0.017 * S;
    for (let layer = 0; layer < 3; layer++) {
      const rLayer = L.rCoil - layer * 0.016 * S;
      const yLayer = ropeRTube + layer * (ropeRTube * 1.65);
      const pts = [];
      for (let k = 0; k < 20; k++) {
        const a = (k / 20) * Math.PI * 2;
        pts.push([L.coilX + Math.cos(a) * rLayer, yLayer, L.coilZ + Math.sin(a) * rLayer]);
      }
      const coilGeo = makeTaperedTube(pts, ropeRTube, 20, 8, { closed: true, profile: 'round' });
      const coilMesh = markNamedPart(makeMesh(`rope_coil_tier_${layer + 1}`, coilGeo, matRope));
      animGroup.add(coilMesh);
      coilGeo.dispose();
    }

    // Wooden pulley tackle block resting atop the rope coil + rope lead to right spar ring
    const pulleyY = ropeRTube * 4.8 + 0.036 * S;
    const pulleyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.068 * S, 0.115 * S, 0.014 * S, 2, 2.4));
    const pulleyMesh = markNamedPart(makeMesh('pulley_block_body', pulleyGeo, matWood));
    pulleyMesh.position.set(L.coilX, pulleyY, L.coilZ);
    pulleyMesh.rotation.y = 0.35 + (rand() - 0.5) * 0.12;
    animGroup.add(pulleyMesh);
    pulleyGeo.dispose();

    const sheaveGeo = new THREE.CylinderGeometry(0.034 * S, 0.034 * S, 0.022 * S, 12);
    const sheaveMesh = makeMesh('pulley_sheave', sheaveGeo, matBrass);
    sheaveMesh.rotation.z = Math.PI * 0.5;
    sheaveMesh.position.set(L.coilX, pulleyY, L.coilZ);
    animGroup.add(sheaveMesh);
    sheaveGeo.dispose();

    const shackleGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
    const shackleMesh = makeMesh('pulley_shackle', shackleGeo, matIron);
    shackleMesh.position.set(L.coilX + 0.01 * S, pulleyY + 0.032 * S, L.coilZ - 0.048 * S);
    animGroup.add(shackleMesh);
    shackleGeo.dispose();

    makeStrutBetween(
      'halyard_lead_line',
      [L.coilX + 0.01 * S, pulleyY + 0.032 * S, L.coilZ - 0.048 * S],
      [L.halfSpar + 0.016 * S, L.rollCenterY, 0],
      0.010 * S, matRope, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );

    // Asymmetric Brass Harbor Storm Lantern on the -X / +Z side
    const lanternBaseGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 1.12, 0],
      [L.rLantern * 1.15, 0.022 * S],
      [L.rLantern * 0.92, 0.052 * S],
      [L.rLantern * 0.86, 0.062 * S],
      [0, 0.062 * S]
    ], 14);
    const lanternBase = markNamedPart(makeMesh('dock_lantern_base', lanternBaseGeo, matBrass));
    lanternBase.position.set(L.lanternX, 0, L.lanternZ);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const lanternGlassGeo = makeLatheProfile([
      [0, 0.058 * S],
      [L.rLantern * 0.72, 0.058 * S],
      [L.rLantern * 0.86, 0.115 * S],
      [L.rLantern * 0.72, 0.172 * S],
      [0, 0.172 * S]
    ], 14);
    const lanternGlass = makeMesh('dock_lantern_glass', lanternGlassGeo, matGlass, false);
    lanternGlass.position.set(L.lanternX, 0, L.lanternZ);
    animGroup.add(lanternGlass);
    lanternGlassGeo.dispose();

    const wickGeo = makeLatheProfile([
      [0, 0.082 * S],
      [0.016 * S, 0.095 * S],
      [0.020 * S, 0.122 * S],
      [0.008 * S, 0.150 * S],
      [0, 0.156 * S]
    ], 10);
    const wickMesh = markNamedPart(makeMesh('dock_lantern_core', wickGeo, matGlow, false));
    wickMesh.position.set(L.lanternX, 0, L.lanternZ);
    animGroup.add(wickMesh);
    wickGeo.dispose();

    const lanternCapGeo = makeLatheProfile([
      [0, 0.166 * S],
      [L.rLantern * 1.04, 0.166 * S],
      [L.rLantern * 0.92, 0.194 * S],
      [L.rLantern * 0.44, 0.228 * S],
      [L.rLantern * 0.24, 0.242 * S],
      [0, 0.242 * S]
    ], 14);
    const lanternCap = makeMesh('dock_lantern_cap', lanternCapGeo, matBrass);
    lanternCap.position.set(L.lanternX, 0, L.lanternZ);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const bailGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 6, 12);
    const bailMesh = makeMesh('dock_lantern_bail', bailGeo, matIron);
    bailMesh.position.set(L.lanternX, 0.256 * S, L.lanternZ);
    animGroup.add(bailMesh);
    bailGeo.dispose();

    for (let g = 0; g < 4; g++) {
      const ang = (g / 4) * Math.PI * 2 + Math.PI * 0.25;
      const gx = L.lanternX + Math.cos(ang) * (L.rLantern * 0.88);
      const gz = L.lanternZ + Math.sin(ang) * (L.rLantern * 0.88);
      makeStrutBetween(
        `dock_lantern_cage_${g + 1}`,
        [gx, 0.052 * S, gz],
        [gx, 0.174 * S, gz],
        0.0048 * S, matBrass, { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  addSocket('top_stack', animGroup, [0, L.rollCenterY + L.rRoll, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.halfSpar + 0.044 * S, L.rollCenterY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-(L.halfSpar + 0.044 * S), L.rollCenterY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_sail_roll_main',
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