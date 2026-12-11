// Asset: aluminum_moka_pot | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Iconic octagonal cast-aluminum stovetop espresso maker with hinged lid, bakelite handle, brass safety valve, and hollow percolator carafe.
export const meta = {
  id: 'aluminum_moka_pot',
  name: 'Aluminum Moka Pot',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway'],
  sceneTags: ['moka_pot', 'espresso', 'coffee', 'aluminum', 'kitchen', 'retro', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside upper collector chamber above central espresso chimney for steam or brew VFX',
    top_stack: 'Top center of lid finial knob for stacking small props or status indicators',
    spout_fx: 'Pouring spout tip for espresso stream or steam VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_silver',
      options: ['classic_silver', 'italian_red', 'matte_obsidian', 'brushed_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cupSize: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.78,
      max: 1.28,
      step: 0.05
    },
    hasInductionRing: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Silver 6-Cup',
      values: { colorway: 'classic_silver', accentColor: '', cupSize: 1.0, hasInductionRing: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Matte Obsidian 3-Cup',
      values: { colorway: 'matte_obsidian', accentColor: '', cupSize: 0.78, hasInductionRing: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Italian Red 9-Cup Open',
      values: { colorway: 'italian_red', accentColor: '', cupSize: 1.28, hasInductionRing: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Copper Night Brew',
      values: { colorway: 'brushed_copper', accentColor: '#FF9E2C', cupSize: 1.05, hasInductionRing: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Red Stovetop',
      values: { colorway: 'italian_red', accentColor: '#00E5FF', cupSize: 1.15, hasInductionRing: false, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'espresso_demitasse_cup',
    'coffee_bean_canister',
    'manual_burr_grinder',
    'camping_gas_burner'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_silver', 'italian_red', 'matte_obsidian', 'brushed_copper'], 'classic_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cupSize = clamp(options.cupSize, 0.78, 1.28, 1.0);
  const hasInductionRing = options.hasInductionRing !== undefined ? Boolean(options.hasInductionRing) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, cupSize, hasInductionRing, openAmount, nightMode, scale: scaleVal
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
    classic_silver: { body: '#C6D0DA', collar: '#AEB9C4', bakelite: '#23272E', brass: '#D4A24C', steel: '#636D78', glow: '#FF9E2C' },
    italian_red:    { body: '#C93B4B', collar: '#C6D0DA', bakelite: '#20242A', brass: '#D8A64A', steel: '#5B6470', glow: '#FF9E2C' },
    matte_obsidian: { body: '#363C45', collar: '#6E7784', bakelite: '#1C2026', brass: '#D4A24C', steel: '#4D5560', glow: '#00E5FF' },
    brushed_copper: { body: '#C2744E', collar: '#A9613F', bakelite: '#24201E', brass: '#E2B45A', steel: '#5A504B', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_silver;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const cosOct = Math.cos(Math.PI / 8);
  const baseRingH = (hasInductionRing ? 0.024 : 0.008) * S;
  const boilerH = 0.155 * S * cupSize;
  const collarH = 0.026 * S;
  const carafeH = 0.175 * S * cupSize;
  const rBoilerBot = 0.122 * S;
  const rWaist = 0.084 * S;
  const rUpperRim = 0.118 * S;
  const rUpperFlat = rUpperRim * cosOct;
  const rBoilerFlat = rBoilerBot * cosOct;
  const rWaistFlat = rWaist * cosOct;
  const wallThick = 0.014 * S;
  const boilerBotY = baseRingH;
  const collarBotY = boilerBotY + boilerH;
  const carafeBotY = collarBotY + collarH;
  const lidHingeY = carafeBotY + carafeH;
  const lidHingeZ = -(rUpperFlat + 0.009 * S);
  const lidCenterZ = -lidHingeZ;
  const lidH = 0.042 * S;
  const knobH = 0.046 * S;
  const lidTotalH = lidH + knobH;
  const spoutLen = 0.056 * S;

  const L = strictLayout({
    S, cosOct, baseRingH, boilerH, collarH, carafeH,
    rBoilerBot, rWaist, rUpperRim, rUpperFlat, rBoilerFlat, rWaistFlat, wallThick,
    boilerBotY, collarBotY, carafeBotY, lidHingeY, lidHingeZ, lidCenterZ,
    lidH, knobH, lidTotalH, spoutLen, hasInductionRing
  });

  const matBody = makeMat('mat_moka_body', 'primary_surface', {
    color: pal.body,
    roughness: colorway === 'matte_obsidian' ? 0.42 : 0.26,
    metalness: colorway === 'matte_obsidian' ? 0.34 : 0.56,
    hdrMetalness: colorway === 'matte_obsidian' ? 0.48 : 0.90,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matCollar = makeMat('mat_moka_collar', 'secondary_trim', {
    color: pal.collar,
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.88,
    microKind: 'metal'
  });
  const matBakelite = makeMat('mat_moka_bakelite', 'secondary_trim', {
    color: pal.bakelite,
    roughness: 0.46,
    metalness: 0.04,
    microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_moka_rubber', 'secondary_trim', {
    color: '#2B3038',
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matBrass = makeMat('mat_moka_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_moka_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matEspresso = makeMat('mat_moka_espresso', 'primary_surface', {
    color: '#3B2012',
    roughness: 0.12,
    metalness: 0.06,
    emissive: '#5A2C12',
    emissiveIntensity: nightMode ? 0.32 : 0.04,
    dayEmissive: '#5A2C12',
    dayEmissiveIntensity: 0.04,
    nightEmissive: '#8C4418',
    nightEmissiveIntensity: 0.32
  });
  const matGlow = makeMat('mat_moka_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.18,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_silver;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_moka_body) {
      matByName.mat_moka_body.color.set(p.body);
      const isMatte = applied.colorway === 'matte_obsidian';
      setBasePbr(matByName.mat_moka_body, {
        roughness: isMatte ? 0.42 : 0.26,
        metalness: isMatte ? 0.34 : 0.56,
        hdrMetalness: isMatte ? 0.48 : 0.90
      });
    }
    if (matByName.mat_moka_collar) matByName.mat_moka_collar.color.set(p.collar);
    if (matByName.mat_moka_bakelite) matByName.mat_moka_bakelite.color.set(p.bakelite);
    if (matByName.mat_moka_brass) matByName.mat_moka_brass.color.set(p.brass);
    if (matByName.mat_moka_steel) matByName.mat_moka_steel.color.set(p.steel);
    if (matByName.mat_moka_espresso) {
      setDayEmissive(matByName.mat_moka_espresso, '#5A2C12', 0.04);
      setNightEmissive(matByName.mat_moka_espresso, '#8C4418', 0.32);
    }
    if (matByName.mat_moka_glow) {
      matByName.mat_moka_glow.color.set(gHex);
      setDayEmissive(matByName.mat_moka_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_moka_glow, gHex, 1.45);
    }
  });

  // 1. Base Induction Diffuser or Stovetop Foot Lip
  if (L.hasInductionRing) {
    const rDiff = L.rBoilerBot + 0.016 * S;
    const diffGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rDiff - 0.008 * S, 0],
      [rDiff, 0.005 * S],
      [rDiff, L.baseRingH - 0.005 * S],
      [rDiff - 0.008 * S, L.baseRingH],
      [L.rBoilerBot - 0.010 * S, L.baseRingH + 0.004 * S],
      [0, L.baseRingH + 0.004 * S]
    ], 24, null, 28));
    const diffMesh = markNamedPart(makeMesh('moka_induction_base', diffGeo, matSteel));
    animGroup.add(diffMesh);
    diffGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.baseRingH * 0.62, 0.022 * S, 0.004 * S, 1, 2.8));
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const rib = makeMesh(`moka_base_rib_${i + 1}`, ribGeo, matRubber);
      rib.position.set(Math.sin(ang) * (rDiff - 0.002 * S), L.baseRingH * 0.48, Math.cos(ang) * (rDiff - 0.002 * S));
      rib.rotation.y = ang;
      animGroup.add(rib);
    }
    ribGeo.dispose();

    const emberRingGeo = new THREE.TorusGeometry(rDiff - 0.004 * S, 0.0038 * S, 8, 24);
    const emberRing = makeMesh('moka_burner_glow_ring', emberRingGeo, matGlow, false);
    emberRing.rotation.x = Math.PI / 2;
    emberRing.position.set(0, 0.006 * S, 0);
    animGroup.add(emberRing);
    emberRingGeo.dispose();

    const studGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.008 * S, 8);
    for (const [idx, sx] of [[-1, -1], [1, 1]]) {
      const stud = makeMesh(`moka_base_stud_${idx < 0 ? 'r' : 'l'}`, studGeo, matBrass);
      stud.position.set(sx * (rDiff * 0.62), L.baseRingH + 0.001 * S, rDiff * 0.68);
      animGroup.add(stud);
    }
    studGeo.dispose();
  } else {
    const footLipGeo = makeLatheProfile([
      [0, 0],
      [L.rBoilerBot - 0.012 * S, 0],
      [L.rBoilerBot - 0.004 * S, L.baseRingH],
      [0, L.baseRingH + 0.004 * S]
    ], 16, null, 28);
    const footLip = markNamedPart(makeMesh('moka_base_foot_lip', footLipGeo, matSteel));
    animGroup.add(footLip);
    footLipGeo.dispose();
  }

  // 2. Lower Octagonal Boiler Chamber
  const boilerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.005 * S],
    [L.rBoilerBot - 0.008 * S, -0.005 * S],
    [L.rBoilerBot, 0.008 * S],
    [L.rBoilerBot * 0.99, 0.022 * S],
    [L.rWaist + 0.006 * S, L.boilerH - 0.012 * S],
    [L.rWaist, L.boilerH + 0.008 * S],
    [0, L.boilerH + 0.008 * S]
  ], 8, null, 24));
  const boilerMesh = markNamedPart(makeMesh('moka_boiler', boilerGeo, matBody));
  boilerMesh.position.set(0, L.boilerBotY, 0);
  boilerMesh.rotation.y = Math.PI / 8;
  animGroup.add(boilerMesh);
  boilerGeo.dispose();

  // Brass Safety Pressure Valve on +X flat facet (asymmetric hardware focal detail)
  const valveY = L.boilerBotY + L.boilerH * 0.68;
  const valveWallX = (L.rBoilerFlat * 0.32 + L.rWaistFlat * 0.68);
  const valveOringGeo = new THREE.TorusGeometry(0.013 * S, 0.0038 * S, 8, 12);
  const valveOring = makeMesh('moka_safety_valve_oring', valveOringGeo, matRubber);
  valveOring.rotation.y = Math.PI / 2;
  valveOring.position.set(valveWallX + 0.002 * S, valveY, 0);
  animGroup.add(valveOring);
  valveOringGeo.dispose();

  const valveNutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S],
    [0.011 * S, -0.012 * S],
    [0.0145 * S, 0.002 * S],
    [0.0145 * S, 0.013 * S],
    [0.0115 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 6, null, 24));
  const valveNut = markNamedPart(makeMesh('moka_safety_valve_nut', valveNutGeo, matBrass));
  valveNut.rotation.z = -Math.PI / 2;
  valveNut.position.set(valveWallX + 0.002 * S, valveY, 0);
  animGroup.add(valveNut);
  valveNutGeo.dispose();

  const valvePinGeo = makeLatheProfile([
    [0, 0],
    [0.0052 * S, 0],
    [0.0052 * S, 0.007 * S],
    [0.0036 * S, 0.009 * S],
    [0, 0.009 * S]
  ], 10, null, 24);
  const valvePin = makeMesh('moka_safety_valve_pin', valvePinGeo, matSteel);
  valvePin.rotation.z = -Math.PI / 2;
  valvePin.position.set(valveWallX + 0.016 * S, valveY, 0);
  animGroup.add(valvePin);
  valvePinGeo.dispose();

  // Heritage Circular Medallion Decal on Boiler Front (+Z flat facet)
  const matCrestDecal = makeCanvasDecal('mat_moka_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.46;
    ctx2d.fillStyle = '#23272E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 20, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MOKA', cx, cy - 18, w * 0.68);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('1933', cx, cy + 28, w * 0.58);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.25, clipCircle: true });
  mountSurfaceDecal('moka_front_crest', boilerMesh, matCrestDecal, [0.064 * S, 0.064 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -0.008 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 3. Threaded Waist Collar & Silicone Gasket Seam
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.010 * S],
    [L.rWaist + 0.003 * S, -0.010 * S],
    [L.rWaist + 0.009 * S, 0.002 * S],
    [L.rWaist + 0.009 * S, L.collarH * 0.42],
    [L.rWaist + 0.004 * S, L.collarH * 0.50],
    [L.rWaist + 0.009 * S, L.collarH * 0.58],
    [L.rWaist + 0.009 * S, L.collarH - 0.002 * S],
    [L.rWaist + 0.003 * S, L.collarH + 0.010 * S],
    [0, L.collarH + 0.010 * S]
  ], 20, null, 28));
  const collarMesh = markNamedPart(makeMesh('moka_waist_collar', collarGeo, matCollar));
  collarMesh.position.set(0, L.collarBotY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const gasketGeo = new THREE.TorusGeometry(L.rWaist + 0.0075 * S, 0.0032 * S, 8, 24);
  const gasketMesh = makeMesh('moka_gasket_ring', gasketGeo, matRubber);
  gasketMesh.rotation.x = Math.PI / 2;
  gasketMesh.position.set(0, L.collarBotY + L.collarH * 0.5, 0);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.collarH * 0.78, 0.014 * S, 0.0035 * S, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const tab = makeMesh(`moka_waist_grip_${i + 1}`, tabGeo, matCollar);
    tab.position.set(Math.sin(ang) * (L.rWaist + 0.008 * S), L.collarBotY + L.collarH * 0.5, Math.cos(ang) * (L.rWaist + 0.008 * S));
    tab.rotation.y = ang;
    animGroup.add(tab);
  }
  tabGeo.dispose();

  // 4. Hollow Upper Octagonal Carafe Collector
  const rInnerBot = L.rWaist - L.wallThick;
  const rInnerTop = L.rUpperRim - L.wallThick;
  const carafeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.016 * S],
    [rInnerBot, 0.016 * S],
    [rInnerTop, L.carafeH - 0.006 * S],
    [L.rUpperRim - 0.005 * S, L.carafeH],
    [L.rUpperRim, L.carafeH - 0.004 * S],
    [L.rUpperRim * 0.995, L.carafeH - 0.016 * S],
    [L.rWaist + 0.004 * S, 0.008 * S],
    [L.rWaist - 0.002 * S, -0.008 * S],
    [0, -0.008 * S]
  ], 8, null, 24));
  const carafeMesh = markNamedPart(makeMesh('moka_carafe', carafeGeo, matBody));
  carafeMesh.position.set(0, L.carafeBotY, 0);
  carafeMesh.rotation.y = Math.PI / 8;
  animGroup.add(carafeMesh);
  carafeGeo.dispose();

  // Sculpted Pouring Spout on +Z flat facet
  const spoutProfileRoot = [
    [0.032 * S, 0.012 * S],
    [0.018 * S, 0.012 * S],
    [0, -0.022 * S],
    [-0.018 * S, 0.012 * S],
    [-0.032 * S, 0.012 * S],
    [0, -0.044 * S]
  ];
  const spoutProfileMid = [
    [0.024 * S, 0.014 * S],
    [0.013 * S, 0.014 * S],
    [0, -0.014 * S],
    [-0.013 * S, 0.014 * S],
    [-0.024 * S, 0.014 * S],
    [0, -0.030 * S]
  ];
  const spoutProfileTip = [
    [0.013 * S, 0.015 * S],
    [0.006 * S, 0.015 * S],
    [0, 0.002 * S],
    [-0.006 * S, 0.015 * S],
    [-0.013 * S, 0.015 * S],
    [0, -0.010 * S]
  ];
  const spoutGeo = bakeConvexEdgeHighlight(makeLoftSurface(
    [
      [0, L.lidHingeY - 0.014 * S, L.rUpperFlat - 0.020 * S],
      [0, L.lidHingeY - 0.010 * S, L.rUpperFlat + L.spoutLen * 0.52],
      [0, L.lidHingeY - 0.005 * S, L.rUpperFlat + L.spoutLen]
    ],
    [
      { t: 0, profile: spoutProfileRoot, scaleX: 1, scaleY: 1 },
      { t: 0.52, profile: spoutProfileMid, scaleX: 1, scaleY: 1 },
      { t: 1, profile: spoutProfileTip, scaleX: 1, scaleY: 1 }
    ],
    { tubularSeg: 8, radialSeg: 6, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false }
  ));
  const spoutMesh = markNamedPart(makeMesh('moka_spout', spoutGeo, matBody));
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  // Interior Percolator Chimney & Espresso Crema Pool
  const poolY = L.carafeBotY + 0.044 * S;
  const rPool = (rInnerBot * 0.72 + rInnerTop * 0.28) * L.cosOct - 0.002 * S;
  const poolGeo = makeLatheProfile([
    [0, 0],
    [rPool, 0],
    [rPool, 0.010 * S],
    [0, 0.011 * S]
  ], 8, null, 24);
  const poolMesh = markNamedPart(makeMesh('moka_espresso_pool', poolGeo, matEspresso));
  poolMesh.position.set(0, poolY, 0);
  poolMesh.rotation.y = Math.PI / 8;
  animGroup.add(poolMesh);
  poolGeo.dispose();

  const chimneyH = L.carafeH * 0.74;
  const chimneyGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.018 * S, 0.014 * S],
    [0.0125 * S, chimneyH - 0.018 * S],
    [0.016 * S, chimneyH - 0.010 * S],
    [0.016 * S, chimneyH],
    [0, chimneyH]
  ], 8, null, 24);
  const chimneyMesh = markNamedPart(makeMesh('moka_chimney_column', chimneyGeo, matCollar));
  chimneyMesh.position.set(0, L.carafeBotY + 0.012 * S, 0);
  chimneyMesh.rotation.y = Math.PI / 8;
  animGroup.add(chimneyMesh);
  chimneyGeo.dispose();

  const nozzleGeo = new THREE.CylinderGeometry(0.0042 * S, 0.0042 * S, 0.036 * S, 8);
  const nozzleMesh = makeMesh('moka_chimney_nozzle', nozzleGeo, matEspresso);
  nozzleMesh.rotation.z = Math.PI / 2;
  nozzleMesh.position.set(0, L.carafeBotY + 0.012 * S + chimneyH - 0.012 * S, 0);
  animGroup.add(nozzleMesh);
  nozzleGeo.dispose();

  // 5. Ergonomic Bakelite D-Handle on -Z rear flat facet
  const handleTopY = L.lidHingeY - 0.034 * S;
  const handleBotY = L.carafeBotY + 0.028 * S;
  const zTopWall = -(L.rUpperFlat * 0.82 + L.rWaistFlat * 0.18);
  const zBotWall = -(L.rUpperFlat * 0.18 + L.rWaistFlat * 0.82);

  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.024 * S, 0.032 * S, 0.005 * S, 1, 2.8));
  const upperBoss = makeMesh('moka_handle_upper_boss', bossGeo, matCollar);
  upperBoss.position.set(0, handleTopY, zTopWall - 0.004 * S);
  animGroup.add(upperBoss);

  const lowerBoss = makeMesh('moka_handle_lower_boss', bossGeo, matCollar);
  lowerBoss.position.set(0, handleBotY, zBotWall - 0.004 * S);
  animGroup.add(lowerBoss);
  bossGeo.dispose();

  const handlePts = [
    [0, handleTopY, zTopWall + 0.006 * S],
    [0, handleTopY + 0.003 * S, zTopWall - 0.068 * S],
    [0, handleTopY - 0.020 * S, zTopWall - 0.096 * S],
    [0, (handleTopY + handleBotY) * 0.5, zTopWall - 0.090 * S],
    [0, handleBotY + 0.014 * S, zBotWall - 0.072 * S],
    [0, handleBotY - 0.002 * S, zBotWall - 0.036 * S],
    [0, handleBotY, zBotWall + 0.006 * S]
  ];
  const handleRadii = [
    0.011 * S, 0.0125 * S, 0.0135 * S, 0.0125 * S, 0.012 * S, 0.011 * S, 0.0105 * S
  ];
  const handleGeo = makeTaperedTube(handlePts, handleRadii, 22, 8, {
    profile: 'rect',
    aspect: 0.78,
    normalHint: [1, 0, 0],
    capEnds: true
  });
  const handleMesh = markNamedPart(makeMesh('moka_handle_loop', handleGeo, matBakelite));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const thumbRestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [-0.030 * S, 0.018 * S], [-0.036 * S, 0.008 * S], [-0.012 * S, -0.012 * S]],
    0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const thumbRest = makeMesh('moka_handle_thumb_rest', thumbRestGeo, matBakelite);
  thumbRest.position.set(0, handleTopY + 0.004 * S, zTopWall - 0.056 * S);
  animGroup.add(thumbRest);
  thumbRestGeo.dispose();

  const handleRivetGeo = new THREE.CylinderGeometry(0.0048 * S, 0.0048 * S, 0.030 * S, 8);
  const rivetTop = makeMesh('moka_handle_rivet_top', handleRivetGeo, matSteel);
  rivetTop.rotation.z = Math.PI / 2;
  rivetTop.position.set(0, handleTopY, zTopWall - 0.012 * S);
  animGroup.add(rivetTop);

  const rivetBot = makeMesh('moka_handle_rivet_bot', handleRivetGeo, matSteel);
  rivetBot.rotation.z = Math.PI / 2;
  rivetBot.position.set(0, handleBotY, zBotWall - 0.012 * S);
  animGroup.add(rivetBot);
  handleRivetGeo.dispose();

  // 6. Rear Hinge Cradle & Articulated Lid Pivot (Zeroed Rest Pose)
  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.009 * S, 0.022 * S, 0.024 * S, 0.003 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const ear = makeMesh(`moka_hinge_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matCollar);
    ear.position.set(sx * 0.016 * S, L.lidHingeY - 0.004 * S, L.lidHingeZ + 0.005 * S);
    animGroup.add(ear);
  }
  earGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.0042 * S, 0.0042 * S, 0.044 * S, 10);
  const hingePin = makeMesh('moka_hinge_pin', hingePinGeo, matSteel);
  hingePin.rotation.z = Math.PI / 2;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.018 * S, 0.026 * S, 0.004 * S, 1, 2.8));
  const knuckle = makeMesh('moka_lid_knuckle', knuckleGeo, matCollar);
  knuckle.position.set(0, 0.002 * S, 0.008 * S);
  lidOffset.add(knuckle);
  knuckleGeo.dispose();

  const lidGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.005 * S],
    [rInnerTop - 0.003 * S, -0.005 * S],
    [rInnerTop - 0.002 * S, 0.002 * S],
    [L.rUpperRim + 0.002 * S, 0.002 * S],
    [L.rUpperRim + 0.002 * S, 0.010 * S],
    [L.rUpperRim * 0.86, 0.018 * S],
    [L.rUpperRim * 0.56, L.lidH - 0.008 * S],
    [L.rUpperRim * 0.34, L.lidH],
    [0, L.lidH]
  ], 8, null, 24));
  const lidMesh = markNamedPart(makeMesh('moka_lid_shell', lidGeo, matBody));
  lidMesh.position.set(0, 0, L.lidCenterZ);
  lidMesh.rotation.y = Math.PI / 8;
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const spoutFlapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.024 * S, 0], [0.024 * S, 0], [0.011 * S, L.spoutLen * 0.78], [-0.011 * S, L.spoutLen * 0.78]],
    0.008 * S, 0.0025 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const spoutFlap = makeMesh('moka_lid_spout_flap', spoutFlapGeo, matBody);
  spoutFlap.position.set(0, 0.006 * S, L.lidCenterZ + L.rUpperFlat - 0.006 * S);
  lidOffset.add(spoutFlap);
  spoutFlapGeo.dispose();

  const knobCollarGeo = makeLatheProfile([
    [0, -0.004 * S],
    [0.022 * S, -0.004 * S],
    [0.022 * S, 0.006 * S],
    [0.017 * S, 0.011 * S],
    [0, 0.011 * S]
  ], 8, null, 24);
  const knobCollar = makeMesh('moka_knob_collar', knobCollarGeo, matBrass);
  knobCollar.position.set(0, L.lidH - 0.002 * S, L.lidCenterZ);
  knobCollar.rotation.y = Math.PI / 8;
  lidOffset.add(knobCollar);
  knobCollarGeo.dispose();

  const brewRingGeo = new THREE.TorusGeometry(0.019 * S, 0.0032 * S, 8, 16);
  const brewRing = makeMesh('moka_brew_indicator', brewRingGeo, matGlow, false);
  brewRing.rotation.x = Math.PI / 2;
  brewRing.position.set(0, L.lidH + 0.007 * S, L.lidCenterZ);
  lidOffset.add(brewRing);
  brewRingGeo.dispose();

  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.013 * S, 0],
    [0.012 * S, 0.014 * S],
    [0.024 * S, L.knobH - 0.012 * S],
    [0.022 * S, L.knobH - 0.003 * S],
    [0.014 * S, L.knobH],
    [0, L.knobH]
  ], 8, null, 24));
  const knobMesh = markNamedPart(makeMesh('moka_lid_knob', knobGeo, matBakelite));
  knobMesh.position.set(0, L.lidH + 0.004 * S, L.lidCenterZ);
  knobMesh.rotation.y = Math.PI / 8;
  lidOffset.add(knobMesh);
  knobGeo.dispose();

  // 7. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.carafeBotY + L.carafeH * 0.72, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, L.lidTotalH + 0.004 * S, L.lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('spout_fx', animGroup, [0, L.lidHingeY - 0.005 * S, L.rUpperFlat + L.spoutLen], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addAutoCollider(animGroup, {
    name: 'col_moka_body',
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