// Asset: artisan_tea_pot | Pack: holiday | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'artisan_tea_pot',
  name: 'Artisan Ceramic Teapot',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway', 'warm_light_source'],
  sceneTags: ['teapot', 'tea', 'ceramic', 'cozy', 'holiday', 'tabletop', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside teapot cavity for herbal infuser, tea leaves, or rising steam VFX',
    top_stack: 'Top of closed lid finial for small garnish or steam plume VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'celadon_jade',
      options: ['celadon_jade', 'porcelain_cobalt', 'cast_iron_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bellyScale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.25,
      step: 0.05
    },
    hasWarmerStand: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Celadon Jade Teapot',
      values: { colorway: 'celadon_jade', accentColor: '', bellyScale: 1.0, hasWarmerStand: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Porcelain Pot',
      values: { colorway: 'porcelain_cobalt', accentColor: '', bellyScale: 0.85, hasWarmerStand: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Cast-Iron Kettle',
      values: { colorway: 'cast_iron_obsidian', accentColor: '', bellyScale: 1.20, hasWarmerStand: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Candlelit Evening Brew',
      values: { colorway: 'celadon_jade', accentColor: '#FF9E2C', bellyScale: 1.05, hasWarmerStand: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Cobalt Tabletop Pot',
      values: { colorway: 'porcelain_cobalt', accentColor: '#00E5FF', bellyScale: 1.15, hasWarmerStand: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'porcelain_tea_cup_saucer',
    'bamboo_tea_serving_tray',
    'brass_tea_caddy_tin',
    'ceramic_sugar_creamer_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['celadon_jade', 'porcelain_cobalt', 'cast_iron_obsidian'], 'celadon_jade');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bellyScale = clamp(options.bellyScale, 0.80, 1.25, 1.0);
  const hasWarmerStand = options.hasWarmerStand !== undefined ? Boolean(options.hasWarmerStand) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bellyScale, hasWarmerStand, openAmount, nightMode, scale: scaleVal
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
    celadon_jade:       { body: '#6EA893', trim: '#D4A24C', wood: '#8C5E38', wrap: '#B58B5A', tea: '#B85D19', gem: '#FF9E2C', decalBg: '#4E8270', decalInk: '#F6E2B3' },
    porcelain_cobalt:   { body: '#EEF4FA', trim: '#2F5FA8', wood: '#7A4E2D', wrap: '#A88254', tea: '#C4681E', gem: '#2F6FD6', decalBg: '#234C8A', decalInk: '#FFF6E5' },
    cast_iron_obsidian: { body: '#3A414A', trim: '#C99642', wood: '#5E3A20', wrap: '#6E4726', tea: '#9E3D14', gem: '#FF6B35', decalBg: '#2A3038', decalInk: '#E5B85C' }
  };
  const pal = PALETTES[colorway] || PALETTES.celadon_jade;
  const gemHex = resolveHex(accentColor, pal.gem);
  const flameHex = resolveHex(accentColor, '#FF9E2C');

  const S = scaleVal;
  const standH = hasWarmerStand ? 0.135 * S : 0;
  const potBaseY = hasWarmerStand ? standH - 0.010 * S : 0;
  const rBelly = 0.22 * bellyScale * S;
  const rFoot = Math.min(rBelly * 0.64, 0.165 * S);
  const rNeck = Math.min(rBelly * 0.56, 0.138 * S);
  const potH = 0.30 * S;
  const lidHingeY = potBaseY + potH;
  const lidHingeZ = -(rNeck * 1.04);
  const lidDomeH = 0.088 * S;
  const finialH = 0.068 * S;
  const rStandBot = rFoot * 1.24;
  const rStandTop = rFoot * 1.06;

  const L = strictLayout({
    S, standH, potBaseY, rBelly, rFoot, rNeck, potH,
    lidHingeY, lidHingeZ, lidDomeH, finialH, rStandBot, rStandTop,
    hasWarmerStand
  });

  const isIron = colorway === 'cast_iron_obsidian';
  const matBody = makeMat('mat_teapot_body', 'primary_surface', {
    color: pal.body,
    roughness: isIron ? 0.46 : 0.34,
    metalness: isIron ? 0.42 : 0.04,
    hdrMetalness: isIron ? 0.72 : 0.06,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_teapot_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_teapot_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matWrap = makeMat('mat_teapot_wrap', 'cloth_accent', {
    color: pal.wrap,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matTea = makeMat('mat_teapot_tea', 'secondary_trim', {
    color: pal.tea,
    roughness: 0.10,
    metalness: 0.08
  });
  const matWax = makeMat('mat_teapot_wax', 'secondary_trim', {
    color: '#FFF4DC',
    roughness: 0.52,
    metalness: 0.02
  });
  const matDarkBore = makeMat('mat_teapot_bore', 'secondary_trim', {
    color: '#231D1A',
    roughness: 0.88,
    metalness: 0.02
  });
  const matGem = makeMat('mat_teapot_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.25 : 0.18,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_teapot_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.14,
    metalness: 0.04,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.75 : 0.42,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.celadon_jade;
    const ironMode = applied.colorway === 'cast_iron_obsidian';
    const gHex = rHex(applied.accentColor, p.gem);
    const fHex = rHex(applied.accentColor, '#FF9E2C');
    if (matByName.mat_teapot_body) {
      matByName.mat_teapot_body.color.set(p.body);
      setBasePbr(matByName.mat_teapot_body, {
        roughness: ironMode ? 0.46 : 0.34,
        metalness: ironMode ? 0.42 : 0.04,
        hdrMetalness: ironMode ? 0.72 : 0.06
      });
    }
    if (matByName.mat_teapot_trim) matByName.mat_teapot_trim.color.set(p.trim);
    if (matByName.mat_teapot_wood) matByName.mat_teapot_wood.color.set(p.wood);
    if (matByName.mat_teapot_wrap) matByName.mat_teapot_wrap.color.set(p.wrap);
    if (matByName.mat_teapot_tea) matByName.mat_teapot_tea.color.set(p.tea);
    if (matByName.mat_teapot_gem) {
      matByName.mat_teapot_gem.color.set(gHex);
      setDayEmissive(matByName.mat_teapot_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_teapot_gem, gHex, 1.25);
    }
    if (matByName.mat_teapot_flame) {
      matByName.mat_teapot_flame.color.set(fHex);
      setDayEmissive(matByName.mat_teapot_flame, fHex, 0.42);
      setNightEmissive(matByName.mat_teapot_flame, fHex, 1.75);
    }
  });

  const segLathe = lodSeg(24, 16);

  if (L.hasWarmerStand) {
    const basePlateGeo = makeLatheProfile([
      [0, 0],
      [L.rStandBot, 0],
      [L.rStandBot * 1.03, 0.016 * S],
      [L.rStandBot * 0.96, 0.030 * S],
      [L.rStandBot * 0.68, 0.032 * S],
      [L.rStandBot * 0.62, 0.024 * S],
      [0, 0.024 * S]
    ], segLathe);
    const basePlate = markNamedPart(makeMesh('warmer_base_plate', basePlateGeo, matWood));
    animGroup.add(basePlate);
    basePlateGeo.dispose();

    const baseRimGeo = new THREE.TorusGeometry(L.rStandBot * 0.98, 0.008 * S, 8, segLathe);
    const baseRim = makeMesh('warmer_base_rim', baseRimGeo, matTrim);
    baseRim.rotation.x = Math.PI / 2;
    baseRim.position.set(0, 0.026 * S, 0);
    animGroup.add(baseRim);
    baseRimGeo.dispose();

    const topRingGeo = new THREE.TorusGeometry(L.rStandTop, 0.013 * S, 10, segLathe);
    const topRing = markNamedPart(makeMesh('warmer_top_ring', topRingGeo, matTrim));
    topRing.rotation.x = Math.PI / 2;
    topRing.position.set(0, L.standH - 0.012 * S, 0);
    animGroup.add(topRing);
    topRingGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    const pillarAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    for (const [idx, ang] of pillarAngles.entries()) {
      const c = Math.cos(ang);
      const s = Math.sin(ang);
      const rB = L.rStandBot * 0.86;
      const rM = L.rStandBot * 0.98;
      const rT = L.rStandTop;
      const pillarGeo = makeTaperedTube([
        [c * rB, 0.016 * S, s * rB],
        [c * rM, L.standH * 0.45, s * rM],
        [c * rT, L.standH - 0.012 * S, s * rT]
      ], [0.014 * S, 0.011 * S, 0.012 * S], lodSeg(10, 6), 8);
      const pillar = makeMesh(`warmer_pillar_${idx + 1}`, pillarGeo, matTrim);
      animGroup.add(pillar);
      pillarGeo.dispose();

      const rivet = makeMesh(`warmer_rivet_${idx + 1}`, rivetGeo, matTrim);
      rivet.position.set(c * (rM + 0.006 * S), L.standH * 0.48, s * (rM + 0.006 * S));
      animGroup.add(rivet);
    }
    rivetGeo.dispose();

    const cupGeo = makeLatheProfile([
      [0, 0.022 * S],
      [0.044 * S, 0.022 * S],
      [0.048 * S, 0.052 * S],
      [0.042 * S, 0.054 * S],
      [0.040 * S, 0.030 * S],
      [0, 0.030 * S]
    ], lodSeg(18, 12));
    const candleCup = markNamedPart(makeMesh('warmer_candle_cup', cupGeo, matTrim));
    animGroup.add(candleCup);
    cupGeo.dispose();

    const waxGeo = makeLatheProfile([
      [0, 0.028 * S],
      [0.039 * S, 0.028 * S],
      [0.039 * S, 0.048 * S],
      [0.028 * S, 0.046 * S],
      [0, 0.047 * S]
    ], lodSeg(16, 10));
    const candleWax = makeMesh('warmer_candle_wax', waxGeo, matWax);
    animGroup.add(candleWax);
    waxGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, 0.046 * S],
      [0.011 * S, 0.056 * S],
      [0.014 * S, 0.068 * S],
      [0.008 * S, 0.084 * S],
      [0, 0.098 * S]
    ], lodSeg(12, 8));
    const candleFlame = markNamedPart(makeMesh('warmer_candle_flame', flameGeo, matFlame, false));
    animGroup.add(candleFlame);
    flameGeo.dispose();
  }

  const bodyGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.96, 0],
    [L.rFoot * 1.02, 0.018 * S],
    [L.rFoot * 0.93, 0.034 * S],
    [L.rBelly * 0.84, L.potH * 0.22],
    [L.rBelly, L.potH * 0.45],
    [L.rBelly * 0.94, L.potH * 0.67],
    [L.rBelly * 0.70, L.potH * 0.85],
    [L.rNeck * 0.94, L.potH * 0.93],
    [L.rNeck * 1.04, L.potH],
    [L.rNeck * 0.91, L.potH + 0.006 * S],
    [L.rNeck * 0.82, L.potH - 0.010 * S],
    [L.rBelly * 0.80, L.potH * 0.46],
    [L.rFoot * 0.72, 0.042 * S],
    [0, 0.042 * S]
  ], segLathe);
  const bodyMesh = markNamedPart(makeMesh('teapot_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.potBaseY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const footRingGeo = new THREE.TorusGeometry(L.rFoot * 0.99, 0.010 * S, 8, segLathe);
  const footRing = makeMesh('teapot_foot_ring', footRingGeo, matTrim);
  footRing.rotation.x = Math.PI / 2;
  footRing.position.set(0, L.potBaseY + 0.016 * S, 0);
  animGroup.add(footRing);
  footRingGeo.dispose();

  const shoulderBandGeo = new THREE.TorusGeometry(L.rBelly * 0.77, 0.009 * S, 8, segLathe);
  const shoulderBand = makeMesh('teapot_shoulder_band', shoulderBandGeo, matTrim);
  shoulderBand.rotation.x = Math.PI / 2;
  shoulderBand.position.set(0, L.potBaseY + L.potH * 0.80, 0);
  animGroup.add(shoulderBand);
  shoulderBandGeo.dispose();

  const neckCollarGeo = new THREE.TorusGeometry(L.rNeck * 1.01, 0.011 * S, 10, segLathe);
  const neckCollar = markNamedPart(makeMesh('teapot_neck_collar', neckCollarGeo, matTrim));
  neckCollar.rotation.x = Math.PI / 2;
  neckCollar.position.set(0, L.lidHingeY - 0.006 * S, 0);
  animGroup.add(neckCollar);
  neckCollarGeo.dispose();

  const teaDiskGeo = makeLatheProfile([
    [0, 0],
    [L.rBelly * 0.72, 0],
    [L.rBelly * 0.74, 0.012 * S],
    [0, 0.012 * S]
  ], lodSeg(18, 12));
  const teaDisk = markNamedPart(makeMesh('teapot_tea_liquid', teaDiskGeo, matTea, false));
  teaDisk.position.set(0, L.potBaseY + L.potH * 0.60, 0);
  animGroup.add(teaDisk);
  teaDiskGeo.dispose();

  const infuserGeo = makeLatheProfile([
    [0, 0],
    [L.rNeck * 0.56, 0],
    [L.rNeck * 0.68, L.potH * 0.24],
    [L.rNeck * 0.81, L.potH * 0.28],
    [L.rNeck * 0.75, L.potH * 0.28],
    [L.rNeck * 0.62, L.potH * 0.22],
    [L.rNeck * 0.50, 0.008 * S],
    [0, 0.008 * S]
  ], lodSeg(18, 12));
  const infuserMesh = markNamedPart(makeMesh('teapot_infuser_basket', infuserGeo, matTrim));
  infuserMesh.position.set(0, L.lidHingeY - L.potH * 0.30, 0);
  animGroup.add(infuserMesh);
  infuserGeo.dispose();

  const spoutPts = [
    [0, L.potBaseY + L.potH * 0.36, L.rBelly * 0.78],
    [0, L.potBaseY + L.potH * 0.39, L.rBelly * 1.08],
    [0, L.potBaseY + L.potH * 0.58, L.rBelly + 0.095 * S],
    [0, L.potBaseY + L.potH * 0.84, L.rBelly + 0.135 * S],
    [0, L.potBaseY + L.potH * 0.96, L.rBelly + 0.175 * S]
  ];
  const spoutGeo = makeTaperedTube(
    spoutPts,
    [0.056 * S, 0.044 * S, 0.032 * S, 0.025 * S, 0.021 * S],
    lodSeg(18, 12),
    lodSeg(12, 8)
  );
  const spoutMesh = markNamedPart(makeMesh('teapot_spout', spoutGeo, matBody));
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const spoutCollarGeo = new THREE.TorusGeometry(0.054 * S, 0.010 * S, 8, 14);
  const spoutCollar = makeMesh('teapot_spout_collar', spoutCollarGeo, matTrim);
  spoutCollar.position.set(0, L.potBaseY + L.potH * 0.39, L.rBelly * 0.96);
  spoutCollar.rotation.x = 0.18;
  animGroup.add(spoutCollar);
  spoutCollarGeo.dispose();

  const spoutTipPt = spoutPts[spoutPts.length - 1];
  const spoutLipGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 14);
  const spoutLip = makeMesh('teapot_spout_lip', spoutLipGeo, matTrim);
  spoutLip.position.set(spoutTipPt[0], spoutTipPt[1], spoutTipPt[2]);
  spoutLip.rotation.x = -0.68;
  animGroup.add(spoutLip);
  spoutLipGeo.dispose();

  const spoutBoreGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.008 * S, 10);
  const spoutBore = makeMesh('teapot_spout_bore', spoutBoreGeo, matDarkBore, false);
  spoutBore.position.set(spoutTipPt[0], spoutTipPt[1] - 0.002 * S, spoutTipPt[2] - 0.002 * S);
  spoutBore.rotation.x = 0.88;
  animGroup.add(spoutBore);
  spoutBoreGeo.dispose();

  const handlePts = [
    [0, L.potBaseY + L.potH * 0.77, -L.rBelly * 0.74],
    [0, L.potBaseY + L.potH * 0.84, -(L.rBelly + 0.085 * S)],
    [0, L.potBaseY + L.potH * 0.68, -(L.rBelly + 0.148 * S)],
    [0, L.potBaseY + L.potH * 0.42, -(L.rBelly + 0.132 * S)],
    [0, L.potBaseY + L.potH * 0.25, -(L.rBelly + 0.045 * S)],
    [0, L.potBaseY + L.potH * 0.28, -L.rBelly * 0.80]
  ];
  const handleGeo = makeTaperedTube(
    handlePts,
    [0.022 * S, 0.021 * S, 0.023 * S, 0.022 * S, 0.019 * S, 0.021 * S],
    lodSeg(18, 12),
    lodSeg(10, 8),
    { profile: 'strap', aspect: 1.25 }
  );
  const handleMesh = markNamedPart(makeMesh('teapot_handle', handleGeo, matBody));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const wrapPts = [
    [0, L.potBaseY + L.potH * 0.76, -(L.rBelly + 0.125 * S)],
    [0, L.potBaseY + L.potH * 0.62, -(L.rBelly + 0.149 * S)],
    [0, L.potBaseY + L.potH * 0.46, -(L.rBelly + 0.136 * S)]
  ];
  const wrapGeo = makeTaperedTube(
    wrapPts,
    [0.027 * S, 0.028 * S, 0.027 * S],
    lodSeg(10, 6),
    lodSeg(10, 8),
    { profile: 'strap', aspect: 1.28 }
  );
  const wrapMesh = markNamedPart(makeMesh('teapot_handle_wrap', wrapGeo, matWrap));
  animGroup.add(wrapMesh);
  wrapGeo.dispose();

  const mountCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.044 * S, 0.032 * S, 0.008 * S, 1, 2.5));
  const mountTop = makeMesh('teapot_handle_mount_top', mountCapGeo, matTrim);
  mountTop.position.set(0, L.potBaseY + L.potH * 0.77, -L.rBelly * 0.81);
  animGroup.add(mountTop);
  const mountBot = makeMesh('teapot_handle_mount_bot', mountCapGeo, matTrim);
  mountBot.position.set(0, L.potBaseY + L.potH * 0.28, -L.rBelly * 0.88);
  animGroup.add(mountBot);
  mountCapGeo.dispose();

  const thumbSpurGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.024 * S, 0.036 * S, 0.008 * S, 1, 2.4));
  const thumbSpur = makeMesh('teapot_handle_thumb_rest', thumbSpurGeo, matTrim);
  thumbSpur.position.set(0, L.potBaseY + L.potH * 0.85, -(L.rBelly + 0.068 * S));
  thumbSpur.rotation.x = 0.35;
  animGroup.add(thumbSpur);
  thumbSpurGeo.dispose();

  const charmCordGeo = makeTaperedTube([
    [0.018 * S, L.potBaseY + L.potH * 0.76, -L.rBelly * 0.84],
    [0.042 * S, L.potBaseY + L.potH * 0.64, -(L.rBelly * 0.94)],
    [0.048 * S, L.potBaseY + L.potH * 0.50, -(L.rBelly * 0.92)]
  ], [0.004 * S, 0.004 * S, 0.004 * S], 8, 6);
  const charmCord = makeMesh('teapot_charm_cord', charmCordGeo, matWrap, false);
  animGroup.add(charmCord);
  charmCordGeo.dispose();

  const charmTagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.018 * S, 0.028 * S],
    [0.018 * S, 0.028 * S],
    [0.022 * S, -0.024 * S],
    [0, -0.036 * S],
    [-0.022 * S, -0.024 * S]
  ], 0.009 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  const charmTag = markNamedPart(makeMesh('teapot_charm_tag', charmTagGeo, matWood));
  charmTag.position.set(0.048 * S, L.potBaseY + L.potH * 0.46, -(L.rBelly * 0.92));
  charmTag.rotation.set(0.08, -0.45, 0.06);
  animGroup.add(charmTag);
  charmTagGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_teapot_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.decalInk;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 10, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 24, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.decalInk;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx2d.save();
      ctx2d.translate(cx + Math.cos(a) * 32, cy + Math.sin(a) * 32);
      ctx2d.rotate(a);
      ctx2d.beginPath();
      ctx2d.ellipse(0, 0, 22, 10, 0, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.restore();
    }
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.18, clipCircle: true });

  const decalSize = Math.min(L.rBelly * 0.62, L.potH * 0.46);
  mountSurfaceDecal('teapot_crest_l', bodyMesh, matCrestDecal, [decalSize, decalSize], {
    face: '+x',
    shape: 'circle',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });
  mountSurfaceDecal('teapot_crest_r', bodyMesh, matCrestDecal, [decalSize, decalSize], {
    face: '-x',
    shape: 'circle',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.064 * S, 10);
  const hingeKnuckle = markNamedPart(makeMesh('teapot_hinge_knuckle', hingeKnuckleGeo, matTrim));
  hingeKnuckle.rotation.z = Math.PI / 2;
  hingeKnuckle.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-82, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;
  const lidDomeGeo = makeLatheProfile([
    [0, -0.018 * S],
    [L.rNeck * 0.78, -0.018 * S],
    [L.rNeck * 0.80, -0.002 * S],
    [L.rNeck * 1.02, 0],
    [L.rNeck * 1.04, 0.014 * S],
    [L.rNeck * 0.88, L.lidDomeH * 0.45],
    [L.rNeck * 0.56, L.lidDomeH * 0.84],
    [L.rNeck * 0.22, L.lidDomeH],
    [0, L.lidDomeH]
  ], segLathe);
  const lidDome = markNamedPart(makeMesh('teapot_lid_dome', lidDomeGeo, matBody));
  lidDome.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidDome);
  lidDomeGeo.dispose();

  const lidRimGeo = new THREE.TorusGeometry(L.rNeck * 1.02, 0.009 * S, 8, segLathe);
  const lidRim = makeMesh('teapot_lid_rim', lidRimGeo, matTrim);
  lidRim.rotation.x = Math.PI / 2;
  lidRim.position.set(0, 0.008 * S, lidCenterZ);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  const lidStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, 0.042 * S, 0.004 * S, 1, 2.4));
  const lidStrap = makeMesh('teapot_lid_hinge_strap', lidStrapGeo, matTrim);
  lidStrap.position.set(0, 0.008 * S, 0.014 * S);
  lidOffset.add(lidStrap);
  lidStrapGeo.dispose();

  const ventRingGeo = new THREE.TorusGeometry(0.011 * S, 0.0035 * S, 6, 12);
  const ventRing = makeMesh('teapot_lid_vent', ventRingGeo, matTrim, false);
  ventRing.rotation.x = Math.PI / 2 + 0.35;
  ventRing.position.set(0, L.lidDomeH * 0.72, lidCenterZ + L.rNeck * 0.44);
  lidOffset.add(ventRing);
  ventRingGeo.dispose();

  const finialStemGeo = makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.024 * S, 0.014 * S],
    [0.015 * S, 0.024 * S],
    [0.028 * S, 0.042 * S],
    [0.018 * S, 0.056 * S],
    [0, 0.058 * S]
  ], lodSeg(16, 10));
  const finialStem = markNamedPart(makeMesh('teapot_lid_finial', finialStemGeo, matTrim));
  finialStem.position.set(0, L.lidDomeH - 0.006 * S, lidCenterZ);
  lidOffset.add(finialStem);
  finialStemGeo.dispose();

  const finialGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0)));
  const finialGem = markNamedPart(makeMesh('teapot_lid_finial_gem', finialGemGeo, matGem, false));
  finialGem.position.set(0, L.lidDomeH + L.finialH - 0.008 * S, lidCenterZ);
  lidOffset.add(finialGem);
  finialGemGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.potBaseY + L.potH * 0.68, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + L.finialH + 0.012 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_teapot_body',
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