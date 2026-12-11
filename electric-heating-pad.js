// Asset: electric_heating_pad | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Plush quilted electric heating pad with handheld digital LED thermostat controller, braided power cord, and showroom cradle.
export const meta = {
  id: 'electric_heating_pad',
  name: 'Electric Heating Pad',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'commercial_product', 'customizable_colorway'],
  sceneTags: ['wellness', 'heating_pad', 'home_care', 'appliance', 'ecommerce', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above top center of the heating pad showcase for floating price or spec callouts',
    controller_dock: 'Above the handheld thermostat controller for status indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cozy_oatmeal',
      options: ['cozy_oatmeal', 'slate_wellness', 'sage_spa']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    padWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 0.94,
      step: 0.04
    },
    hasWrapStrap: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    channelCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 4,
      max: 6,
      step: 1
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cozy Oatmeal Heating Pad',
      values: { colorway: 'cozy_oatmeal', accentColor: '', padWidth: 0.78, hasWrapStrap: true, channelCount: 5, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sage Travel Pad',
      values: { colorway: 'sage_spa', accentColor: '', padWidth: 0.62, hasWrapStrap: false, channelCount: 4, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'King-Size Slate Lumbar Pad',
      values: { colorway: 'slate_wellness', accentColor: '', padWidth: 0.94, hasWrapStrap: true, channelCount: 6, nightMode: false, scale: 1.18 }
    },
    night_or_state: {
      label: 'Night Active Thermal Mode',
      values: { colorway: 'slate_wellness', accentColor: '#FF9E2C', padWidth: 0.82, hasWrapStrap: true, channelCount: 5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Strapless Spa Pad',
      values: { colorway: 'cozy_oatmeal', accentColor: '#00E5FF', padWidth: 0.86, hasWrapStrap: false, channelCount: 6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ergonomic_neck_massager',
    'smart_aroma_diffuser',
    'digital_infrared_thermometer',
    'weighted_sleep_blanket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeGroup, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cozy_oatmeal', 'slate_wellness', 'sage_spa'], 'cozy_oatmeal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const padWidth = clamp(options.padWidth, 0.62, 0.94, 0.78);
  const hasWrapStrap = options.hasWrapStrap !== undefined ? Boolean(options.hasWrapStrap) : true;
  const channelCount = clampInt(options.channelCount, 4, 6, 5);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({ colorway, accentColor, padWidth, hasWrapStrap, channelCount, nightMode, scale: S });

  const PALETTES = {
    cozy_oatmeal:   { fleece: '#E8DFD3', piping: '#B89B7A', plinth: '#2A2D34', housing: '#F4F1EC', metal: '#C6B089', glow: '#FF9E2C' },
    slate_wellness: { fleece: '#566270', piping: '#38414C', plinth: '#232830', housing: '#DCE3EC', metal: '#B8C4D0', glow: '#FF7A2F' },
    sage_spa:       { fleece: '#8CA392', piping: '#5D7565', plinth: '#262E2B', housing: '#F1F5F2', metal: '#C4B38E', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.cozy_oatmeal;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const footH = 0.024 * S;
  const plinthW = (padWidth + 0.36) * S;
  const plinthH = 0.115 * S;
  const plinthD = 0.74 * S;
  const plinthTopY = footH + plinthH;
  const padW = padWidth * S;
  const padT = 0.068 * S;
  const padD = 0.50 * S;
  const padTiltX = 0.34;
  const padCenterX = -0.11 * S;
  const padCenterZ = -0.02 * S;
  const padPivotY = plinthTopY + 0.032 * S + (padT * 0.5) * Math.cos(padTiltX) + (padD * 0.5) * Math.sin(padTiltX);
  const ctrlW = 0.135 * S;
  const ctrlH = 0.044 * S;
  const ctrlD = 0.275 * S;
  const ctrlX = (padWidth * 0.5 + 0.075) * S;
  const ctrlZ = 0.09 * S;
  const topY = padPivotY + (padD * 0.5) * Math.sin(padTiltX) + (padT * 0.5) * Math.cos(padTiltX);

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, plinthTopY,
    padW, padT, padD, padTiltX, padCenterX, padCenterZ, padPivotY,
    ctrlW, ctrlH, ctrlD, ctrlX, ctrlZ, topY,
    hasWrapStrap, channelCount
  });

  const matFleece = makeMat('mat_pad_fleece', 'primary_surface', {
    color: pal.fleece, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matPiping = makeMat('mat_pad_piping', 'cloth_accent', {
    color: pal.piping, roughness: 0.78, metalness: 0.02, microKind: 'cloth'
  });
  const matPlinth = makeMat('mat_pad_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matHousing = makeMat('mat_ctrl_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.45
  });
  const matMetal = makeMat('mat_pad_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_plug_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_ctrl_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false
  });
  const matGlow = makeMat('mat_heat_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cozy_oatmeal;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pad_fleece) matByName.mat_pad_fleece.color.set(p.fleece);
    if (matByName.mat_pad_piping) matByName.mat_pad_piping.color.set(p.piping);
    if (matByName.mat_pad_plinth) matByName.mat_pad_plinth.color.set(p.plinth);
    if (matByName.mat_ctrl_housing) matByName.mat_ctrl_housing.color.set(p.housing);
    if (matByName.mat_pad_metal) matByName.mat_pad_metal.color.set(p.metal);
    if (matByName.mat_heat_glow) {
      matByName.mat_heat_glow.color.set(g);
      setDayEmissive(matByName.mat_heat_glow, g, 0.32);
      setNightEmissive(matByName.mat_heat_glow, g, 1.45);
    }
  });

  // 1. Showroom Plinth, Feet, Rear Recess & Front Brand Plaque
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.030 * S, 3, roleProfile.smoothness);
  const plinth = markNamedPart(makeMesh('showcase_plinth', plinthGeo, matPlinth));
  plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinth);
  plinthGeo.dispose();

  const footGeo = makeRoundedBox(0.11 * S, L.footH + 0.008 * S, 0.11 * S, 0.010 * S, 2, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
      foot.position.set(sx * (L.plinthW * 0.42), L.footH * 0.5 + 0.004 * S, sz * (L.plinthD * 0.40));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const rearBayGeo = makeRecessedPanel(L.plinthW * 0.44, L.plinthH * 0.56, 0.036 * S, 0.018 * S, 0.020 * S, 0.005 * S);
  const rearBay = makeMesh('plinth_rear_bay', rearBayGeo, matMetal);
  rearBay.rotation.y = Math.PI;
  rearBay.position.set(0, L.footH + L.plinthH * 0.5, -L.plinthD * 0.5 + 0.010 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.072 * S, 0.036 * S, 0.010 * S, 2, 2.5));
  const plaqueHousing = markNamedPart(makeMesh('showcase_plaque_bezel', plaqueGeo, matMetal));
  mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
  plaqueGeo.dispose();

  const matPlaque = makeCanvasDecal('mat_pad_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('THERMO CARE PRO', w * 0.5, h * 0.38, w - 56);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = '600 24px sans-serif';
    ctx2d.fillText('6-LEVEL RAPID HEAT PAD', w * 0.5, h * 0.72, w - 56);
  }, {
    width: 512, height: 140, roughness: 0.28, metalness: 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
  });
  mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.30 * S, 0.052 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. Brushed Aluminum Wellness Cradle & Rear Support Struts
  const frontLipZ = L.padCenterZ + (L.padD * 0.5) * Math.cos(L.padTiltX) + 0.018 * S;
  const cradleLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.padW * 0.78, 0.044 * S, 0.036 * S, 0.010 * S, 2, 2.5));
  const cradleLip = markNamedPart(makeMesh('cradle_front_lip', cradleLipGeo, matMetal));
  cradleLip.position.set(L.padCenterX, L.plinthTopY + 0.016 * S, frontLipZ);
  animGroup.add(cradleLip);
  cradleLipGeo.dispose();

  const backAttachY = L.padPivotY + (L.padD * 0.26) * Math.sin(L.padTiltX) - (L.padT * 0.45) * Math.cos(L.padTiltX);
  const backAttachZ = L.padCenterZ - (L.padD * 0.26) * Math.cos(L.padTiltX) - (L.padT * 0.45) * Math.sin(L.padTiltX);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.022 * S, 0.068 * S, 0.006 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    const sxPos = L.padCenterX + sx * (L.padW * 0.28);
    const strut = makeStrutBetween(
      `cradle_strut_${sx > 0 ? 'l' : 'r'}`,
      [sxPos, L.plinthTopY - 0.008 * S, L.padCenterZ - L.padD * 0.34],
      [sxPos, backAttachY, backAttachZ],
      [0.014 * S, 0.012 * S],
      matMetal,
      { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
    );
    markNamedPart(strut);

    const bkt = makeMesh(`cradle_base_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matMetal);
    bkt.position.set(sxPos, L.plinthTopY + 0.008 * S, L.padCenterZ - L.padD * 0.34);
    animGroup.add(bkt);
  }
  bracketGeo.dispose();

  // 3. Plush Quilted Electric Heating Pad Assembly
  const padGroup = makeGroup('heating_pad_assembly');
  padGroup.position.set(L.padCenterX, L.padPivotY, L.padCenterZ);
  padGroup.rotation.x = L.padTiltX;
  animGroup.add(padGroup);

  const padBodyGeo = makeRoundedBox(L.padW, L.padT, L.padD, 0.026 * S, 3, 2.35);
  const padBody = markNamedPart(makeMesh('heating_pad_body', padBodyGeo, matFleece));
  padGroup.add(padBody);
  padBodyGeo.dispose();

  // Perimeter piped edge binding (closed rounded loop)
  const hw = L.padW * 0.5 - 0.004 * S;
  const hd = L.padD * 0.5 - 0.004 * S;
  const rc = 0.052 * S;
  const pipePts = [
    [-hw + rc, 0, hd], [0, 0, hd], [hw - rc, 0, hd],
    [hw - rc * 0.28, 0, hd - rc * 0.28], [hw, 0, hd - rc],
    [hw, 0, 0], [hw, 0, -hd + rc],
    [hw - rc * 0.28, 0, -hd + rc * 0.28], [hw - rc, 0, -hd],
    [0, 0, -hd], [-hw + rc, 0, -hd],
    [-hw + rc * 0.28, 0, -hd + rc * 0.28], [-hw, 0, -hd + rc],
    [-hw, 0, 0], [-hw, 0, hd - rc],
    [-hw + rc * 0.28, 0, hd - rc * 0.28]
  ];
  const pipingGeo = makeTaperedTube(pipePts, 0.0115 * S, 44, 8, { closed: true, profile: 'round' });
  const pipingMesh = markNamedPart(makeMesh('heating_pad_piping', pipingGeo, matPiping));
  padGroup.add(pipingMesh);
  pipingGeo.dispose();

  // Quilted thermal baffle channels (top & bottom faces for 4-view tactile detail)
  const usableW = L.padW * 0.84;
  const chSpacing = usableW / L.channelCount;
  const chW = chSpacing * 0.82;
  const chGeo = makeRoundedBox(chW, 0.024 * S, L.padD * 0.82, 0.010 * S, 2, 2.2);
  const seamGeo = makeRoundedBox(0.007 * S, 0.008 * S, L.padD * 0.80, 0.003 * S, 1, 2.2);
  for (let i = 0; i < L.channelCount; i++) {
    const cx = -usableW * 0.5 + chSpacing * (i + 0.5);
    const topCh = makeMesh(`pad_quilt_top_${i + 1}`, chGeo, matFleece);
    topCh.position.set(cx, L.padT * 0.5 - 0.004 * S, 0);
    padGroup.add(topCh);

    const botCh = makeMesh(`pad_quilt_bot_${i + 1}`, chGeo, matFleece);
    botCh.position.set(cx, -L.padT * 0.5 + 0.004 * S, 0);
    padGroup.add(botCh);

    if (i < L.channelCount - 1) {
      const sxSeam = cx + chSpacing * 0.5;
      const seam = makeMesh(`pad_seam_${i + 1}`, seamGeo, matPiping);
      seam.position.set(sxSeam, L.padT * 0.5 + 0.002 * S, 0);
      padGroup.add(seam);
    }
  }
  chGeo.dispose();
  seamGeo.dispose();

  // Thermal heat-zone indicator badge (localized emissive accent on upper pad face)
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.016 * S, 0.044 * S, 0.006 * S, 2, 2.5));
  const heatBadge = markNamedPart(makeMesh('pad_heat_zone_badge', badgeGeo, matHousing));
  heatBadge.position.set(0, L.padT * 0.5 + 0.008 * S, -L.padD * 0.34);
  padGroup.add(heatBadge);
  badgeGeo.dispose();

  const waveGeo = makeRoundedBox(0.026 * S, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.2);
  for (const [wi, wx] of [[1, -0.038 * S], [2, 0], [3, 0.038 * S]]) {
    const wave = makeMesh(`pad_heat_led_${wi}`, waveGeo, matGlow, false);
    wave.position.set(wx, L.padT * 0.5 + 0.015 * S, -L.padD * 0.34);
    padGroup.add(wave);
  }
  waveGeo.dispose();

  // Woven care label tag (subtle hero asymmetry on rear-left edge)
  const tagGeo = makeRoundedBox(0.046 * S, 0.007 * S, 0.032 * S, 0.002 * S, 1, 2.2);
  const careTag = makeMesh('pad_care_label', tagGeo, matHousing);
  careTag.position.set(-L.padW * 0.5 - 0.012 * S, -0.005 * S, -L.padD * 0.26);
  careTag.rotation.y = 0.14;
  padGroup.add(careTag);
  tagGeo.dispose();

  // Detachable power coupler socket & strain-relief boot on right-front edge
  const couplerZ = L.padD * 0.24;
  const couplerGeo = makeRoundedBox(0.056 * S, 0.036 * S, 0.068 * S, 0.010 * S, 2, 2.5);
  const coupler = markNamedPart(makeMesh('pad_power_coupler', couplerGeo, matHousing));
  coupler.position.set(L.padW * 0.5 - 0.006 * S, 0, couplerZ);
  padGroup.add(coupler);
  couplerGeo.dispose();

  const collarGeo = new THREE.CylinderGeometry(0.015 * S, 0.017 * S, 0.018 * S, 12);
  const couplerCollar = makeMesh('pad_coupler_collar', collarGeo, matMetal);
  couplerCollar.rotation.z = Math.PI * 0.5;
  couplerCollar.position.set(L.padW * 0.5 + 0.022 * S, 0, couplerZ);
  padGroup.add(couplerCollar);
  collarGeo.dispose();

  const bootGeo = new THREE.CylinderGeometry(0.009 * S, 0.014 * S, 0.030 * S, 10);
  const couplerBoot = makeMesh('pad_coupler_boot', bootGeo, matPlinth);
  couplerBoot.rotation.z = -Math.PI * 0.5;
  couplerBoot.position.set(L.padW * 0.5 + 0.042 * S, 0, couplerZ);
  padGroup.add(couplerBoot);
  bootGeo.dispose();

  // Optional elastic lumbar wrap strap & brushed metal slider buckle
  if (L.hasWrapStrap) {
    const strapW = 0.088 * S;
    const strapT = 0.012 * S;
    const strapZ = 0.05 * S;
    const strapSpanX = L.padW + 0.034 * S;
    const strapSpanY = L.padT + 0.034 * S;

    const topStrapGeo = makeRoundedBox(strapSpanX, strapT, strapW, 0.005 * S, 2, 2.3);
    const strapTop = markNamedPart(makeMesh('pad_wrap_strap_top', topStrapGeo, matPiping));
    strapTop.position.set(0, strapSpanY * 0.5, strapZ);
    const strapBot = makeMesh('pad_wrap_strap_bot', topStrapGeo, matPiping);
    strapBot.position.set(0, -strapSpanY * 0.5, strapZ);
    padGroup.add(strapTop, strapBot);
    topStrapGeo.dispose();

    const sideStrapGeo = makeRoundedBox(strapT, strapSpanY + strapT * 0.6, strapW, 0.005 * S, 2, 2.3);
    for (const sx of [-1, 1]) {
      const sideStrap = makeMesh(`pad_wrap_strap_${sx > 0 ? 'l' : 'r'}`, sideStrapGeo, matPiping);
      sideStrap.position.set(sx * (strapSpanX * 0.5 - strapT * 0.25), 0, strapZ);
      padGroup.add(sideStrap);
    }
    sideStrapGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.020 * S, strapW + 0.020 * S, 0.006 * S, 2, 2.5));
    const buckle = markNamedPart(makeMesh('pad_strap_buckle', buckleGeo, matMetal));
    buckle.position.set(-L.padW * 0.22, strapSpanY * 0.5 + 0.005 * S, strapZ);
    padGroup.add(buckle);
    buckleGeo.dispose();

    const pinGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, strapW + 0.006 * S, 8);
    const bucklePin = makeMesh('pad_strap_buckle_pin', pinGeo, matPlinth);
    bucklePin.rotation.x = Math.PI * 0.5;
    bucklePin.position.set(-L.padW * 0.22, strapSpanY * 0.5 + 0.013 * S, strapZ);
    padGroup.add(bucklePin);
    pinGeo.dispose();

    const velcroGeo = makeRoundedBox(0.095 * S, 0.010 * S, strapW * 0.86, 0.004 * S, 1, 2.2);
    const velcroTab = makeMesh('pad_strap_velcro_tab', velcroGeo, matHousing);
    velcroTab.position.set(L.padW * 0.24, strapSpanY * 0.5 + 0.007 * S, strapZ);
    padGroup.add(velcroTab);
    velcroGeo.dispose();
  }

  // 4. Handheld Digital LED Thermostat Controller & Dock Lip
  const dockGeo = makeRoundedBox(L.ctrlW + 0.026 * S, 0.022 * S, L.ctrlD + 0.026 * S, 0.010 * S, 2, 2.4);
  const ctrlDock = makeMesh('controller_dock_tray', dockGeo, matMetal);
  ctrlDock.position.set(L.ctrlX, L.plinthTopY + 0.007 * S, L.ctrlZ);
  animGroup.add(ctrlDock);
  dockGeo.dispose();

  const ctrlGeo = makeRoundedBox(L.ctrlW, L.ctrlH, L.ctrlD, 0.018 * S, 3, 2.55);
  const ctrlBody = markNamedPart(makeMesh('thermostat_controller', ctrlGeo, matHousing));
  ctrlBody.position.set(L.ctrlX, L.plinthTopY + 0.012 * S + L.ctrlH * 0.5, L.ctrlZ);
  animGroup.add(ctrlBody);
  ctrlGeo.dispose();

  const ctrlTopY = L.plinthTopY + 0.012 * S + L.ctrlH;
  const screenBayGeo = makeRecessedPanel(L.ctrlW * 0.78, 0.014 * S, L.ctrlD * 0.44, 0.010 * S, 0.008 * S, 0.003 * S, { upAxis: '+y' });
  const screenBay = makeMesh('controller_screen_bay', screenBayGeo, matPlinth);
  screenBay.position.set(L.ctrlX, ctrlTopY - 0.003 * S, L.ctrlZ - L.ctrlD * 0.17);
  animGroup.add(screenBay);
  screenBayGeo.dispose();

  const matScreen = makeCanvasDecal('mat_ctrl_led_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1018';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 88px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('55°C', w * 0.5, h * 0.34, w - 40);
    ctx2d.fillStyle = '#DCE8F5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('LVL 4 · 60M', w * 0.5, h * 0.62, w - 44);
    for (let bi = 0; bi < 6; bi++) {
      ctx2d.fillStyle = bi < 4 ? glowHex : '#283444';
      ctx2d.fillRect(36 + bi * 32, h * 0.76, 22, 28);
    }
  }, {
    width: 256, height: 320, transparent: false, roughness: 0.14, metalness: 0.05,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
  });
  mountSurfaceDecal('controller_led_screen', ctrlBody, matScreen, [L.ctrlW * 0.64, L.ctrlD * 0.35], {
    face: '+y', offsetUV: [0, L.ctrlD * 0.17], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const lensGeo = makeRoundedBox(L.ctrlW * 0.68, 0.006 * S, L.ctrlD * 0.38, 0.003 * S, 1, 2.4);
  const screenLens = makeMesh('controller_screen_lens', lensGeo, matGlass, false);
  screenLens.position.set(L.ctrlX, ctrlTopY + 0.007 * S, L.ctrlZ - L.ctrlD * 0.17);
  animGroup.add(screenLens);
  lensGeo.dispose();

  // Controller tactile silicone buttons & glowing power halo ring
  const rPower = 0.018 * S;
  const pwrBtnGeo = new THREE.CylinderGeometry(rPower, rPower * 1.08, 0.010 * S, 16);
  const pwrBtn = markNamedPart(makeMesh('controller_power_btn', pwrBtnGeo, matPlinth));
  pwrBtn.position.set(L.ctrlX, ctrlTopY + 0.003 * S, L.ctrlZ + L.ctrlD * 0.14);
  animGroup.add(pwrBtn);
  pwrBtnGeo.dispose();

  const pwrRingGeo = new THREE.TorusGeometry(rPower * 1.15, 0.0032 * S, 8, 18);
  const pwrRing = makeMesh('controller_power_led', pwrRingGeo, matGlow, false);
  pwrRing.rotation.x = Math.PI * 0.5;
  pwrRing.position.set(L.ctrlX, ctrlTopY + 0.003 * S, L.ctrlZ + L.ctrlD * 0.14);
  animGroup.add(pwrRing);
  pwrRingGeo.dispose();

  const stepBtnGeo = makeRoundedBox(0.032 * S, 0.009 * S, 0.022 * S, 0.004 * S, 1, 2.3);
  for (const [bTag, bxOff] of [['minus', -0.028 * S], ['plus', 0.028 * S]]) {
    const sBtn = makeMesh(`controller_btn_${bTag}`, stepBtnGeo, matPlinth);
    sBtn.position.set(L.ctrlX + bxOff, ctrlTopY + 0.003 * S, L.ctrlZ + L.ctrlD * 0.31);
    animGroup.add(sBtn);
  }
  stepBtnGeo.dispose();

  const ctrlBootGeo = new THREE.CylinderGeometry(0.009 * S, 0.013 * S, 0.026 * S, 10);
  const ctrlBootTop = makeMesh('controller_boot_in', ctrlBootGeo, matPlinth);
  ctrlBootTop.rotation.x = Math.PI * 0.5;
  ctrlBootTop.position.set(L.ctrlX, L.plinthTopY + 0.012 * S + L.ctrlH * 0.5, L.ctrlZ - L.ctrlD * 0.5 - 0.010 * S);
  const ctrlBootBot = makeMesh('controller_boot_out', ctrlBootGeo, matPlinth);
  ctrlBootBot.rotation.x = -Math.PI * 0.5;
  ctrlBootBot.position.set(L.ctrlX, L.plinthTopY + 0.012 * S + L.ctrlH * 0.5, L.ctrlZ + L.ctrlD * 0.5 + 0.010 * S);
  animGroup.add(ctrlBootTop, ctrlBootBot);
  ctrlBootGeo.dispose();

  // 5. Braided Power Cord, Rear AC Cord & Molded Wall Plug with Brass Prongs
  const rCord = 0.0085 * S;
  const bootWorldX = L.padCenterX + L.padW * 0.5 + 0.048 * S;
  const bootWorldY = L.padPivotY - couplerZ * Math.sin(L.padTiltX);
  const bootWorldZ = L.padCenterZ + couplerZ * Math.cos(L.padTiltX);
  const ctrlMidY = L.plinthTopY + 0.012 * S + L.ctrlH * 0.5;

  const cord1Pts = [
    [bootWorldX - 0.008 * S, bootWorldY, bootWorldZ],
    [bootWorldX + 0.036 * S, bootWorldY - 0.008 * S, bootWorldZ - 0.03 * S],
    [L.ctrlX - 0.045 * S, L.plinthTopY + 0.020 * S, L.ctrlZ - L.ctrlD * 0.5 - 0.08 * S],
    [L.ctrlX, ctrlMidY, L.ctrlZ - L.ctrlD * 0.5 - 0.055 * S],
    [L.ctrlX, ctrlMidY, L.ctrlZ - L.ctrlD * 0.5 - 0.012 * S]
  ];
  const cord1Geo = makeTaperedTube(cord1Pts, rCord, 24, 8, { profile: 'round' });
  const cord1 = markNamedPart(makeMesh('power_cord_coupler', cord1Geo, matPlinth));
  animGroup.add(cord1);
  cord1Geo.dispose();

  const plugX = L.ctrlX - 0.01 * S;
  const plugZ = -L.plinthD * 0.30;
  const cord2Pts = [
    [L.ctrlX, ctrlMidY, L.ctrlZ + L.ctrlD * 0.5 + 0.012 * S],
    [L.ctrlX + 0.018 * S, L.plinthTopY + 0.016 * S, L.ctrlZ + L.ctrlD * 0.5 + 0.075 * S],
    [L.plinthW * 0.5 - 0.038 * S, L.plinthTopY + 0.016 * S, L.ctrlZ + 0.04 * S],
    [L.plinthW * 0.5 - 0.042 * S, L.plinthTopY + 0.016 * S, -0.09 * S],
    [plugX + 0.035 * S, L.plinthTopY + 0.018 * S, plugZ - 0.015 * S],
    [plugX, L.plinthTopY + 0.022 * S, plugZ + 0.010 * S]
  ];
  const cord2Geo = makeTaperedTube(cord2Pts, rCord, 28, 8, { profile: 'round' });
  const cord2 = markNamedPart(makeMesh('power_cord_ac', cord2Geo, matPlinth));
  animGroup.add(cord2);
  cord2Geo.dispose();

  const plugBodyGeo = makeRoundedBox(0.056 * S, 0.044 * S, 0.068 * S, 0.010 * S, 2, 2.5);
  const plugBody = markNamedPart(makeMesh('ac_wall_plug', plugBodyGeo, matPlinth));
  plugBody.position.set(plugX, L.plinthTopY + 0.022 * S, plugZ + 0.038 * S);
  animGroup.add(plugBody);
  plugBodyGeo.dispose();

  const plugFaceGeo = makeRoundedBox(0.062 * S, 0.050 * S, 0.012 * S, 0.005 * S, 2, 2.4);
  const plugFace = makeMesh('ac_plug_flange', plugFaceGeo, matHousing);
  plugFace.position.set(plugX, L.plinthTopY + 0.022 * S, plugZ + 0.070 * S);
  animGroup.add(plugFace);
  plugFaceGeo.dispose();

  const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.006 * S, 0.016 * S, 0.034 * S, 0.002 * S, 1, 2.4));
  for (const [pi, px] of [[1, -0.014 * S], [2, 0.014 * S]]) {
    const prong = makeMesh(`ac_plug_prong_${pi}`, prongGeo, matBrass);
    prong.position.set(plugX + px, L.plinthTopY + 0.022 * S, plugZ + 0.088 * S);
    animGroup.add(prong);
  }
  prongGeo.dispose();

  // 6. Standard Sockets & Analytical Collider
  addSocket('label_anchor', animGroup, [0, L.topY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('controller_dock', animGroup, [L.ctrlX, ctrlTopY + 0.04 * S, L.ctrlZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_heating_pad_showcase',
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