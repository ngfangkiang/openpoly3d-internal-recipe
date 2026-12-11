// Asset: wooden_canoe_frame | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Blueprint: Hand-crafted steam-bent wooden canoe rib-and-gunwale frame with keel, stems, thwarts, carrying yoke,
// asymmetric C-clamped shear strake, removable boatyard sawhorse cradle, cedar plank stack, and brass work lantern.

export const meta = {
  id: 'wooden_canoe_frame',
  name: 'Wooden Canoe Frame',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'customizable_colorway', 'night_lantern'],
  sceneTags: ['canoe', 'boatbuilding', 'wooden', 'craft', 'fishing', 'workshop', 'outdoor', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center hull floor bay above the keelson for stowing paddles, toolboxes, or gear packs',
    top_stack: 'Top center of the carrying yoke for resting hand planes, blueprints, or small tools',
    slot_1: 'Bow breasthook deck for mounting a compass, coil of rope, or small lantern'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_cedar',
      options: ['warm_cedar', 'nordic_birch', 'weathered_oak']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canoeLength: {
      type: 'number',
      group: 'proportion',
      default: 2.50,
      min: 1.90,
      max: 3.20,
      step: 0.10
    },
    ribCount: {
      type: 'number',
      group: 'structure',
      default: 9,
      min: 7,
      max: 13,
      step: 2
    },
    hasWorkshopCradle: {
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
      label: 'Warm Cedar Boatyard Frame',
      values: { colorway: 'warm_cedar', accentColor: '', canoeLength: 2.50, ribCount: 9, hasWorkshopCradle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Birch Keel Chocks',
      values: { colorway: 'nordic_birch', accentColor: '', canoeLength: 1.90, ribCount: 7, hasWorkshopCradle: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Weathered Expedition Hull',
      values: { colorway: 'weathered_oak', accentColor: '', canoeLength: 3.20, ribCount: 13, hasWorkshopCradle: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Evening Workshop',
      values: { colorway: 'warm_cedar', accentColor: '#FF9E2C', canoeLength: 2.60, ribCount: 11, hasWorkshopCradle: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long Floor-Chocked Birch Frame',
      values: { colorway: 'nordic_birch', accentColor: '#00E5FF', canoeLength: 2.80, ribCount: 9, hasWorkshopCradle: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'carved_wooden_paddle',
    'boatbuilder_workbench',
    'coiled_hemp_rope',
    'brass_harbor_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_cedar', 'nordic_birch', 'weathered_oak'], 'warm_cedar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canoeLength = clamp(options.canoeLength, 1.90, 3.20, 2.50);
  const ribCount = clampInt(options.ribCount, 7, 13, 9);
  const hasWorkshopCradle = options.hasWorkshopCradle !== undefined ? Boolean(options.hasWorkshopCradle) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, canoeLength, ribCount, hasWorkshopCradle, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    warm_cedar:    { cedar: '#A66C3E', darkWood: '#633E22', yokeWood: '#C99862', iron: '#3A414A', brass: '#D4A24C', leather: '#5A3A22', glow: '#FF9E2C' },
    nordic_birch:  { cedar: '#D6B688', darkWood: '#8A6744', yokeWood: '#E8D2AE', iron: '#444E59', brass: '#C99E4E', leather: '#6E4A2E', glow: '#FFB84D' },
    weathered_oak: { cedar: '#7E6550', darkWood: '#4B3A2C', yokeWood: '#9C826B', iron: '#2F363E', brass: '#B88D44', leather: '#473120', glow: '#FF8C3B' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_cedar;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const halfL = canoeLength * 0.5 * S;
  const maxHalfW = 0.40 * S;
  const hullDepth = 0.34 * S;
  const cradleH = (hasWorkshopCradle ? 0.54 : 0.14) * S;
  const keelBaseY = cradleH;
  const sheerMidY = keelBaseY + hullDepth;
  const rockerH = 0.075 * S;
  const sheerSweepH = 0.165 * S;
  const rKeel = 0.024 * S;
  const rGunwale = 0.019 * S;
  const rStringer = 0.011 * S;
  const rRib = 0.014 * S;
  const rRivet = 0.009 * S;
  const horseU = 0.44;
  const footH = 0.028 * S;

  const L = strictLayout({
    S, halfL, maxHalfW, hullDepth, cradleH, keelBaseY, sheerMidY, rockerH, sheerSweepH,
    rKeel, rGunwale, rStringer, rRib, rRivet, horseU, footH, ribCount
  });

  const evalHalfW = (u) => {
    const a = Math.min(1, Math.abs(u));
    return L.maxHalfW * Math.pow(Math.max(0, 1 - a * a), 0.62);
  };
  const evalKeelY = (u) => {
    const a = Math.min(1, Math.abs(u));
    return L.keelBaseY + L.rockerH * Math.pow(a, 2.35);
  };
  const evalSheerY = (u) => {
    const a = Math.min(1, Math.abs(u));
    return L.sheerMidY + L.sheerSweepH * Math.pow(a, 2.15);
  };
  const evalHullPt = (u, v, sideSign, radialInset = 0) => {
    const w = Math.max(0, evalHalfW(u) - radialInset);
    const ky = evalKeelY(u) + radialInset * 0.6;
    const sy = evalSheerY(u);
    const z = sideSign * w * Math.sin(v * Math.PI * 0.5);
    const y = ky + (sy - ky) * (1 - Math.cos(v * Math.PI * 0.5));
    return [u * L.halfL, y, z];
  };

  const matCedar = makeMat('mat_canoe_cedar', 'wood_natural', {
    color: pal.cedar, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_canoe_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matYoke = makeMat('mat_canoe_yoke', 'secondary_trim', {
    color: pal.yokeWood, roughness: 0.68, metalness: 0.03, microTexture: true, microKind: 'wood'
  });
  const matIron = makeMat('mat_canoe_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_canoe_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_canoe_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.70, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_lantern_flame', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_cedar;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_canoe_cedar) matByName.mat_canoe_cedar.color.set(p.cedar);
    if (matByName.mat_canoe_dark_wood) matByName.mat_canoe_dark_wood.color.set(p.darkWood);
    if (matByName.mat_canoe_yoke) matByName.mat_canoe_yoke.color.set(p.yokeWood);
    if (matByName.mat_canoe_iron) matByName.mat_canoe_iron.color.set(p.iron);
    if (matByName.mat_canoe_brass) matByName.mat_canoe_brass.color.set(p.brass);
    if (matByName.mat_canoe_leather) matByName.mat_canoe_leather.color.set(p.leather);
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_flame, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_flame, gHex, 1.65);
    }
  });

  // 1. Continuous Keel & Curved Bow/Stern Stem Posts
  const keelPts = [];
  const keelRadii = [];
  const stemCurve = [
    [-1.00, 1.00, 0.85], [-0.99, 0.72, 0.92], [-0.96, 0.36, 0.96], [-0.91, 0.10, 1.0]
  ];
  for (const [u, v, rMul] of stemCurve) {
    const ky = evalKeelY(u);
    const sy = evalSheerY(u);
    keelPts.push([u * L.halfL, ky + (sy - ky) * v, 0]);
    keelRadii.push(L.rKeel * rMul);
  }
  for (let i = 0; i <= 14; i++) {
    const u = -0.84 + (i / 14) * 1.68;
    keelPts.push([u * L.halfL, evalKeelY(u), 0]);
    keelRadii.push(L.rKeel);
  }
  for (let i = stemCurve.length - 1; i >= 0; i--) {
    const [uNeg, v, rMul] = stemCurve[i];
    const u = -uNeg;
    const ky = evalKeelY(u);
    const sy = evalSheerY(u);
    keelPts.push([u * L.halfL, ky + (sy - ky) * v, 0]);
    keelRadii.push(L.rKeel * rMul);
  }
  const keelGeo = makeTaperedTube(keelPts, keelRadii, 36, 6, {
    profile: 'rect', aspect: 1.35, normalHint: [0, 1, 0], capEnds: true
  });
  const keelMesh = markNamedPart(makeMesh('canoe_keel_stems', keelGeo, matDarkWood));
  animGroup.add(keelMesh);
  keelGeo.dispose();

  // Inner keelson spine sitting cleanly atop the keel
  const keelsonPts = [];
  for (let i = 0; i <= 12; i++) {
    const u = -0.80 + (i / 12) * 1.60;
    keelsonPts.push([u * L.halfL, evalKeelY(u) + L.rKeel * 1.15, 0]);
  }
  const keelsonGeo = makeTaperedTube(keelsonPts, L.rRib * 0.95, 22, 6, {
    profile: 'rect', aspect: 0.65, normalHint: [0, 1, 0], capEnds: true
  });
  animGroup.add(markNamedPart(makeMesh('canoe_keelson', keelsonGeo, matYoke)));
  keelsonGeo.dispose();

  // 2. Port & Starboard Gunwales (Outwales) + Bilateral Bilge Stringers
  for (const side of [-1, 1]) {
    const sTag = side > 0 ? 'port' : 'stbd';
    const gunPts = [];
    for (let i = 0; i <= 20; i++) {
      const u = -1.0 + (i / 20) * 2.0;
      gunPts.push([u * L.halfL, evalSheerY(u), side * evalHalfW(u)]);
    }
    const gunGeo = makeTaperedTube(gunPts, L.rGunwale, 28, 6, {
      profile: 'rect', aspect: 1.15, normalHint: [0, 1, 0], capEnds: true
    });
    animGroup.add(markNamedPart(makeMesh(`canoe_gunwale_${sTag}`, gunGeo, matDarkWood)));
    gunGeo.dispose();

    for (const [bIdx, vFrac] of [0.36, 0.68].entries()) {
      const strPts = [];
      for (let i = 0; i <= 18; i++) {
        const u = -0.97 + (i / 18) * 1.94;
        strPts.push(evalHullPt(u, vFrac, side, -0.003 * S));
      }
      const strGeo = makeTaperedTube(strPts, L.rStringer, 24, 6, {
        profile: 'rect', aspect: 0.72, normalHint: [0, 1, 0], capEnds: true
      });
      animGroup.add(makeMesh(`canoe_stringer_${sTag}_${bIdx + 1}`, strGeo, matCedar));
      strGeo.dispose();
    }
  }

  // 3. Steam-Bent Transverse Ribs (Structure Knob: ribCount)
  for (let i = 0; i < L.ribCount; i++) {
    const t = L.ribCount > 1 ? i / (L.ribCount - 1) : 0.5;
    const u = -0.78 + t * 1.56;
    const ribPts = [];
    const halfSteps = 6;
    for (let j = halfSteps; j >= 1; j--) {
      ribPts.push(evalHullPt(u, j / halfSteps, 1, 0.008 * S));
    }
    ribPts.push([u * L.halfL, evalKeelY(u) + 0.012 * S, 0]);
    for (let j = 1; j <= halfSteps; j++) {
      ribPts.push(evalHullPt(u, j / halfSteps, -1, 0.008 * S));
    }
    const ribGeo = makeTaperedTube(ribPts, L.rRib, 16, 6, {
      profile: 'rect', aspect: 0.48, normalHint: [1, 0, 0], capEnds: true
    });
    const ribMesh = makeMesh(`canoe_rib_${i + 1}`, ribGeo, matCedar);
    ribMesh.rotation.y = (rand() - 0.5) * 0.018;
    if (i === Math.floor(L.ribCount / 2)) markNamedPart(ribMesh);
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  // 4. Center Carrying Yoke, Fore/Aft Thwarts & Bow/Stern Breasthooks
  const yokeW = evalHalfW(0) * 2.02;
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.026 * S, yokeW, 0.008 * S, 1, 2.4));
  const yokeMesh = markNamedPart(makeMesh('canoe_center_yoke', yokeGeo, matYoke));
  yokeMesh.position.set(0, evalSheerY(0) - 0.018 * S, 0);
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const [tIdx, uThwart] of [-0.46, 0.46].entries()) {
    const tw = evalHalfW(uThwart) * 2.02;
    const ty = evalSheerY(uThwart) - 0.018 * S;
    const thGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, tw, 0.007 * S, 1, 2.4));
    const thMesh = markNamedPart(makeMesh(`canoe_thwart_${tIdx === 0 ? 'stern' : 'bow'}`, thGeo, matYoke));
    thMesh.position.set(uThwart * L.halfL, ty, 0);
    animGroup.add(thMesh);
    thGeo.dispose();

    for (const side of [-1, 1]) {
      const bolt = makeMesh(`canoe_thwart_bolt_${tIdx}_${side > 0 ? 'p' : 's'}`, rivetGeo, matBrass);
      bolt.position.set(uThwart * L.halfL, evalSheerY(uThwart) + L.rGunwale * 0.85, side * evalHalfW(uThwart));
      animGroup.add(bolt);
    }
  }
  for (const side of [-1, 1]) {
    const yBolt = makeMesh(`canoe_yoke_bolt_${side > 0 ? 'p' : 's'}`, rivetGeo, matBrass);
    yBolt.position.set(0, evalSheerY(0) + L.rGunwale * 0.85, side * evalHalfW(0));
    animGroup.add(yBolt);
  }

  // Bow & Stern Breasthook Deck Plates
  for (const endSign of [-1, 1]) {
    const uInner = 0.80;
    const uTip = 0.99;
    const wDeck = evalHalfW(uInner) * 0.98;
    const lenDeck = (uTip - uInner) * L.halfL;
    const bhGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, -wDeck], [lenDeck, 0], [0, wDeck]],
      0.022 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    const bhMesh = markNamedPart(makeMesh(`canoe_breasthook_${endSign > 0 ? 'bow' : 'stern'}`, bhGeo, matDarkWood));
    const deckY = (evalSheerY(uInner) + evalSheerY(uTip)) * 0.5 - 0.016 * S;
    bhMesh.position.set(endSign * uInner * L.halfL, deckY, 0);
    if (endSign < 0) bhMesh.rotation.y = Math.PI;
    bhMesh.rotation.z = endSign * 0.14;
    animGroup.add(bhMesh);
    bhGeo.dispose();

    const tipPin = makeMesh(`canoe_stem_rivet_${endSign > 0 ? 'bow' : 'stern'}`, rivetGeo, matBrass);
    tipPin.position.set(endSign * (L.halfL * 0.93), evalSheerY(0.93) + 0.012 * S, 0);
    animGroup.add(tipPin);
  }
  rivetGeo.dispose();

  // 5. Asymmetric Focal Accent: Partially Fitted Cedar Shear-Strake Plank + 2 Forged C-Clamps (+Z Port Side)
  const strakePts = [];
  for (let i = 0; i <= 14; i++) {
    const u = -0.58 + (i / 14) * 1.24;
    strakePts.push(evalHullPt(u, 0.84, 1, -0.014 * S));
  }
  const strakeGeo = makeTaperedTube(strakePts, 0.022 * S, 20, 6, {
    profile: 'rect', aspect: 1.9, normalHint: [0, 1, 0], capEnds: true
  });
  animGroup.add(markNamedPart(makeMesh('canoe_fitted_strake_plank', strakeGeo, matYoke)));
  strakeGeo.dispose();

  const clampBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.115 * S, 0.026 * S, 0.005 * S, 1, 2.6));
  const clampJawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, 0.068 * S, 0.005 * S, 1, 2.6));
  const clampScrewGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.075 * S, 8);
  const clampHandleGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.056 * S, 6);
  for (const [cIdx, uClamp] of [-0.26, 0.34].entries()) {
    const cx = uClamp * L.halfL;
    const cy = evalSheerY(uClamp);
    const cz = evalHalfW(uClamp);
    const cSpine = markNamedPart(makeMesh(`c_clamp_spine_${cIdx + 1}`, clampBodyGeo, matIron));
    cSpine.position.set(cx, cy - 0.032 * S, cz + 0.036 * S);
    animGroup.add(cSpine);

    const cTop = makeMesh(`c_clamp_top_${cIdx + 1}`, clampJawGeo, matIron);
    cTop.position.set(cx, cy + 0.018 * S, cz + 0.010 * S);
    animGroup.add(cTop);

    const cBot = makeMesh(`c_clamp_bot_${cIdx + 1}`, clampJawGeo, matIron);
    cBot.position.set(cx, cy - 0.080 * S, cz + 0.012 * S);
    animGroup.add(cBot);

    const cScrew = makeMesh(`c_clamp_screw_${cIdx + 1}`, clampScrewGeo, matBrass);
    cScrew.rotation.x = Math.PI * 0.5;
    cScrew.position.set(cx, cy - 0.068 * S, cz + 0.048 * S);
    animGroup.add(cScrew);

    const cTbar = makeMesh(`c_clamp_tbar_${cIdx + 1}`, clampHandleGeo, matBrass);
    cTbar.rotation.z = Math.PI * 0.5;
    cTbar.position.set(cx, cy - 0.068 * S, cz + 0.084 * S);
    animGroup.add(cTbar);
  }
  clampBodyGeo.dispose(); clampJawGeo.dispose(); clampScrewGeo.dispose(); clampHandleGeo.dispose();

  // 6. Boatyard Support Structure (Sawhorse Cradle + Plank Bundle vs Low Keel Chocks)
  let plaqueHost = null;
  let lanternAnchor = [0, 0, 0];

  if (hasWorkshopCradle) {
    const beamY = evalKeelY(L.horseU) - 0.038 * S;
    const wHorse = evalHalfW(L.horseU) * 1.12;
    const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.068 * S, wHorse * 2.0, 0.009 * S, 1, 2.5));
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.070 * S, 0.085 * S, 0.046 * S, 0.008 * S, 1, 2.5));
    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.footH, 0.072 * S, 0.007 * S, 1, 2.6));
    const shelfY = L.cradleH * 0.34;
    const splayX = 0.145 * S;

    for (const sx of [-1, 1]) {
      const hTag = sx > 0 ? 'bow' : 'stern';
      const xH = sx * L.horseU * L.halfL;

      const beam = markNamedPart(makeMesh(`sawhorse_beam_${hTag}`, beamGeo, matDarkWood));
      beam.position.set(xH, beamY, 0);
      animGroup.add(beam);

      for (const sz of [-1, 1]) {
        const cheek = makeMesh(`sawhorse_cheek_${hTag}_${sz > 0 ? 'p' : 's'}`, cheekGeo, matCedar);
        cheek.position.set(xH, beamY + 0.056 * S, sz * 0.145 * S);
        cheek.rotation.x = sz * 0.42;
        animGroup.add(cheek);

        for (const dx of [-1, 1]) {
          const xFoot = xH + dx * splayX;
          const zFoot = sz * (wHorse * 0.90);
          const pad = makeMesh(`sawhorse_pad_${hTag}_${sz > 0 ? 'p' : 's'}_${dx > 0 ? 'o' : 'i'}`, padGeo, matIron);
          pad.position.set(xFoot, L.footH * 0.5, zFoot);
          animGroup.add(pad);

          makeStrutBetween(
            `sawhorse_leg_${hTag}_${sz > 0 ? 'p' : 's'}_${dx > 0 ? 'o' : 'i'}`,
            [xFoot, L.footH * 0.68, zFoot],
            [xH + dx * 0.014 * S, beamY - 0.010 * S, sz * (wHorse * 0.72)],
            [0.025 * S, 0.022 * S], matDarkWood,
            { embedA: 0.010 * S, embedB: 0.018 * S, radialSeg: 8, parent: animGroup }
          );
        }
      }

      const braceSpan = wHorse * 1.62;
      const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.048 * S, braceSpan, 0.006 * S, 1, 2.5));
      const brace = makeMesh(`sawhorse_stretcher_${hTag}`, braceGeo, matDarkWood);
      brace.position.set(xH, shelfY, 0);
      animGroup.add(brace);
      braceGeo.dispose();

      // Front maker's plaque backing board on the bow-side sawhorse
      if (sx > 0) {
        const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.115 * S, 0.024 * S, 0.006 * S, 1, 2.5));
        plaqueHost = markNamedPart(makeMesh('boatyard_plaque_board', signGeo, matDarkWood));
        plaqueHost.position.set(xH, shelfY + 0.045 * S, wHorse * 0.85);
        animGroup.add(plaqueHost);
        signGeo.dispose();

        // Wrought-iron lantern bracket arm extending from front-left (bow +Z) sawhorse beam
        makeStrutBetween(
          'lantern_bracket_arm',
          [xH, beamY, wHorse * 0.86],
          [xH + 0.14 * S, beamY + 0.15 * S, wHorse * 1.14],
          0.012 * S, matIron,
          { embedA: 0.020 * S, embedB: 0.005 * S, radialSeg: 8, parent: animGroup }
        );
        lanternAnchor = [xH + 0.14 * S, beamY + 0.15 * S, wHorse * 1.14];
      }
    }
    beamGeo.dispose(); cheekGeo.dispose(); padGeo.dispose();

    // Stacked Cedar Planks resting on the lower sawhorse stretchers + Leather Straps
    const plankLen = L.horseU * L.halfL * 2.38;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(plankLen, 0.028 * S, 0.115 * S, 0.005 * S, 1, 2.4));
    const plankLayout = [
      [0, shelfY + 0.038 * S, -0.072 * S, 0.015],
      [0.03 * S, shelfY + 0.038 * S, 0.068 * S, -0.012],
      [-0.02 * S, shelfY + 0.067 * S, -0.055 * S, -0.018],
      [0.02 * S, shelfY + 0.067 * S, 0.064 * S, 0.022]
    ];
    for (const [pIdx, [px, py, pz, ry]] of plankLayout.entries()) {
      const pMesh = makeMesh(`cedar_plank_stack_${pIdx + 1}`, plankGeo, pIdx % 2 === 0 ? matCedar : matYoke);
      pMesh.position.set(px, py, pz);
      pMesh.rotation.y = ry;
      if (pIdx === 0) markNamedPart(pMesh);
      animGroup.add(pMesh);
    }
    plankGeo.dispose();

    for (const [sIdx, xStrap] of [-L.halfL * 0.24, L.halfL * 0.24].entries()) {
      const yBot = shelfY + 0.022 * S;
      const yTop = shelfY + 0.084 * S;
      const zHalf = 0.138 * S;
      const strapPts = [
        [xStrap, yBot, -zHalf], [xStrap, yTop, -zHalf],
        [xStrap, yTop, zHalf], [xStrap, yBot, zHalf]
      ];
      const strapGeo = makeTaperedTube(strapPts, 0.009 * S, 16, 6, {
        closed: true, profile: 'strap', aspect: 1.8, normalHint: [1, 0, 0]
      });
      animGroup.add(makeMesh(`plank_bundle_strap_${sIdx + 1}`, strapGeo, matLeather));
      strapGeo.dispose();
    }
  } else {
    // Low Boatyard Keel Chocks (floor-resting at y = 0)
    const chockW = 0.34 * S;
    const chockY = evalKeelY(L.horseU);
    const chockH = chockY - 0.012 * S;
    const chockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, chockH, chockW, 0.012 * S, 1, 2.5));
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.075 * S, 0.044 * S, 0.008 * S, 1, 2.5));

    for (const sx of [-1, 1]) {
      const hTag = sx > 0 ? 'bow' : 'stern';
      const xC = sx * L.horseU * L.halfL;
      const chock = markNamedPart(makeMesh(`keel_chock_${hTag}`, chockGeo, matDarkWood));
      chock.position.set(xC, chockH * 0.5, 0);
      animGroup.add(chock);

      for (const sz of [-1, 1]) {
        const cheek = makeMesh(`chock_cheek_${hTag}_${sz > 0 ? 'p' : 's'}`, cheekGeo, matCedar);
        cheek.position.set(xC, chockH + 0.020 * S, sz * 0.115 * S);
        cheek.rotation.x = sz * 0.48;
        animGroup.add(cheek);
      }

      if (sx > 0) {
        plaqueHost = chock;
        // Compact timber lantern block beside the bow chock (+Z)
        const blkH = 0.085 * S;
        const blkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, blkH, 0.16 * S, 0.010 * S, 1, 2.6));
        const blkMesh = makeMesh('lantern_floor_block', blkGeo, matDarkWood);
        const bx = xC + 0.20 * S;
        const bz = chockW * 0.5 + 0.11 * S;
        blkMesh.position.set(bx, blkH * 0.5, bz);
        animGroup.add(blkMesh);
        blkGeo.dispose();
        lanternAnchor = [bx, blkH + 0.185 * S, bz];
      }
    }
    chockGeo.dispose(); cheekGeo.dispose();
  }

  // 7. Boatbuilder's Brass Workshop Lantern (Day/Night Decoupled Emissive Affordance)
  const lanTopY = lanternAnchor[1];
  const lanX = lanternAnchor[0];
  const lanZ = lanternAnchor[2];
  const lanH = 0.185 * S;
  const lanBaseY = lanTopY - lanH;

  const lanBaseGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.056 * S, 0.016 * S], [0.044 * S, 0.036 * S], [0, 0.036 * S]
  ], 14);
  const lanBase = markNamedPart(makeMesh('workshop_lantern_base', lanBaseGeo, matBrass));
  lanBase.position.set(lanX, lanBaseY, lanZ);
  animGroup.add(lanBase);
  lanBaseGeo.dispose();

  const lanHoodGeo = makeLatheProfile([
    [0, 0], [0.058 * S, 0], [0.046 * S, 0.022 * S], [0.022 * S, 0.042 * S], [0, 0.048 * S]
  ], 14);
  const lanHood = makeMesh('workshop_lantern_hood', lanHoodGeo, matBrass);
  lanHood.position.set(lanX, lanBaseY + 0.132 * S, lanZ);
  animGroup.add(lanHood);
  lanHoodGeo.dispose();

  const lanRing = makeMesh('workshop_lantern_bail', new THREE.TorusGeometry(0.022 * S, 0.005 * S, 6, 12), matIron);
  lanRing.position.set(lanX, lanBaseY + 0.186 * S, lanZ);
  animGroup.add(lanRing);

  const lanGlassGeo = new THREE.CylinderGeometry(0.038 * S, 0.040 * S, 0.098 * S, 14);
  const lanGlass = makeMesh('workshop_lantern_glass', lanGlassGeo, matGlass, false);
  lanGlass.position.set(lanX, lanBaseY + 0.084 * S, lanZ);
  animGroup.add(lanGlass);
  lanGlassGeo.dispose();

  const lanFlameGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0.014 * S], [0.018 * S, 0.034 * S], [0.008 * S, 0.056 * S], [0, 0.066 * S]
  ], 10);
  const lanFlame = markNamedPart(makeMesh('workshop_lantern_flame', lanFlameGeo, matGlow, false));
  lanFlame.position.set(lanX, lanBaseY + 0.046 * S, lanZ);
  animGroup.add(lanFlame);
  lanFlameGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const rCage = 0.046 * S;
    makeStrutBetween(
      `lantern_guard_${i + 1}`,
      [lanX + Math.cos(ang) * rCage, lanBaseY + 0.028 * S, lanZ + Math.sin(ang) * rCage],
      [lanX + Math.cos(ang) * rCage, lanBaseY + 0.138 * S, lanZ + Math.sin(ang) * rCage],
      0.0045 * S, matIron, { radialSeg: 6, parent: animGroup }
    );
  }

  // 8. Boatyard Maker's Specification Plaque Decal
  const matPlaqueDecal = makeCanvasDecal('mat_boatyard_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2E2C4';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CEDAR WORKS', w * 0.5, h * 0.44, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('HULL NO. 04', w * 0.5, h * 0.74, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.20 });

  if (plaqueHost) {
    mountSurfaceDecal('boatyard_maker_plaque', plaqueHost, matPlaqueDecal,
      hasWorkshopCradle ? [0.24 * S, 0.095 * S] : [0.095 * S, 0.065 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
      }
    );
  }

  // 9. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.keelBaseY + 0.045 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('top_stack', animGroup, [0, evalSheerY(0) + 0.005 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });
  addSocket('slot_1', animGroup, [L.halfL * 0.87, evalSheerY(0.87) + 0.010 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_wooden_canoe_frame',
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