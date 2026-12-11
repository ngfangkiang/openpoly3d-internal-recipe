// Asset: electric_heat_pad | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Plush quilted electric heating pad with detachable magnetic cord, LED controller, and optional display plinth.

export const meta = {
  id: 'electric_heat_pad',
  name: 'Electric Heat Pad',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'commercial_product', 'customizable_colorway'],
  sceneTags: ['wellness', 'heat_pad', 'medical', 'ecommerce', 'product', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above top center of the heating pad for floating product callouts or temperature badges'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cozy_oatmeal',
      options: ['cozy_oatmeal', 'slate_wellness', 'sage_botanical']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    padWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.70,
      min: 0.54,
      max: 0.86,
      step: 0.04
    },
    hasTherapyStrap: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDisplayPlinth: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cozy Oatmeal Heat Pad',
      values: { colorway: 'cozy_oatmeal', accentColor: '', padWidth: 0.70, hasTherapyStrap: true, hasDisplayPlinth: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Travel Heat Pad',
      values: { colorway: 'sage_botanical', accentColor: '', padWidth: 0.54, hasTherapyStrap: false, hasDisplayPlinth: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'XL Lumbar Therapy Pad',
      values: { colorway: 'slate_wellness', accentColor: '', padWidth: 0.86, hasTherapyStrap: true, hasDisplayPlinth: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Active Warmth Mode',
      values: { colorway: 'slate_wellness', accentColor: '#FF6B35', padWidth: 0.74, hasTherapyStrap: true, hasDisplayPlinth: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Flat Tabletop Pad',
      values: { colorway: 'cozy_oatmeal', accentColor: '#FF9E2C', padWidth: 0.78, hasTherapyStrap: true, hasDisplayPlinth: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ergonomic_neck_massager',
    'smart_aromatherapy_diffuser',
    'digital_infrared_thermometer',
    'weighted_sleep_mask'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeGroup, makeOffsetGroup, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cozy_oatmeal', 'slate_wellness', 'sage_botanical'], 'cozy_oatmeal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const padWidth = clamp(options.padWidth, 0.54, 0.86, 0.70);
  const hasTherapyStrap = options.hasTherapyStrap !== undefined ? Boolean(options.hasTherapyStrap) : true;
  const hasDisplayPlinth = options.hasDisplayPlinth !== undefined ? Boolean(options.hasDisplayPlinth) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, padWidth, hasTherapyStrap, hasDisplayPlinth, nightMode, scale: S
  });

  const PALETTES = {
    cozy_oatmeal:   { fabric: '#DFD2C0', trim: '#A88E74', housing: '#F4F1EC', metal: '#D4A24C', rubber: '#323740', glow: '#FF8A3D' },
    slate_wellness: { fabric: '#5E6B7A', trim: '#3E4854', housing: '#E8EDF2', metal: '#B8C4D0', rubber: '#262B33', glow: '#FF6B35' },
    sage_botanical: { fabric: '#7A9B83', trim: '#4F6B57', housing: '#F2F5F1', metal: '#C9A86A', rubber: '#2E3632', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.cozy_oatmeal;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const padW = padWidth * S;
  const padD = padW * 0.72;
  const padH = 0.088 * S;
  const ctrlW = 0.135 * S;
  const ctrlH = 0.044 * S;
  const ctrlD = 0.275 * S;
  const plinthH = hasDisplayPlinth ? 0.082 * S : 0;
  const plinthW = padW + ctrlW + 0.30 * S;
  const plinthD = Math.max(padD + 0.16 * S, 0.56 * S);
  const tiltRad = hasDisplayPlinth ? 0.34 : 0;
  const padCenterX = -ctrlW * 0.62 - 0.055 * S;
  const padCenterZ = hasDisplayPlinth ? -0.025 * S : 0;
  const padCenterY = hasDisplayPlinth
    ? plinthH + (padD * 0.5) * Math.sin(tiltRad) + (padH * 0.5) * Math.cos(tiltRad) + 0.012 * S
    : padH * 0.5 + 0.008 * S;
  const ctrlX = padCenterX + padW * 0.5 + ctrlW * 0.5 + 0.115 * S;
  const ctrlZ = padCenterZ + padD * 0.14;
  const ctrlY = hasDisplayPlinth ? plinthH + ctrlH * 0.5 + 0.014 * S : ctrlH * 0.5;
  const rPiping = 0.013 * S;
  const rCord = 0.011 * S;
  const rBtn = 0.015 * S;
  const rLed = 0.0075 * S;

  const L = strictLayout({
    S, padW, padD, padH, ctrlW, ctrlH, ctrlD,
    plinthW, plinthH, plinthD, tiltRad,
    padCenterX, padCenterY, padCenterZ,
    ctrlX, ctrlY, ctrlZ,
    rPiping, rCord, rBtn, rLed
  });

  const matFabric = makeMat('mat_pad_fabric', 'cloth_accent', {
    color: pal.fabric, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matTrim = makeMat('mat_pad_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.03, microKind: 'cloth'
  });
  const matHousing = makeMat('mat_pad_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.55
  });
  const matMetal = makeMat('mat_pad_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_pad_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_pad_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_ctrl_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141923';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 96px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('42°C', w * 0.5, h * 0.42, w - 56);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('HEAT LVL 4', w * 0.5, h * 0.78, w - 56);
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.14, metalness: 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cozy_oatmeal;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pad_fabric) matByName.mat_pad_fabric.color.set(p.fabric);
    if (matByName.mat_pad_trim) matByName.mat_pad_trim.color.set(p.trim);
    if (matByName.mat_pad_housing) matByName.mat_pad_housing.color.set(p.housing);
    if (matByName.mat_pad_metal) matByName.mat_pad_metal.color.set(p.metal);
    if (matByName.mat_pad_rubber) matByName.mat_pad_rubber.color.set(p.rubber);
    if (matByName.mat_pad_glow) {
      matByName.mat_pad_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pad_glow, gHex, 0.35);
      setNightEmissive(matByName.mat_pad_glow, gHex, 1.45);
    }
    if (matByName.mat_ctrl_screen) {
      setDayEmissive(matByName.mat_ctrl_screen, gHex, 0.32);
      setNightEmissive(matByName.mat_ctrl_screen, gHex, 1.30);
    }
    if (matByName.mat_plinth_plaque) {
      setDayEmissive(matByName.mat_plinth_plaque, gHex, 0.25);
      setNightEmissive(matByName.mat_plinth_plaque, gHex, 1.15);
    }
  });

  if (hasDisplayPlinth) {
    const plinth = markNamedPart(makeMesh(
      'showcase_plinth',
      makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 3, roleProfile.smoothness),
      matRubber
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.088 * S, 0.018 * S, 0.088 * S, 0.008 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
        foot.position.set(sx * (L.plinthW * 0.42), 0.009 * S, sz * (L.plinthD * 0.40));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const lipStop = makeMesh(
      'plinth_front_lip',
      makeRoundedBox(L.padW * 0.72, 0.026 * S, 0.032 * S, 0.009 * S, 2, 2.5),
      matMetal
    );
    lipStop.position.set(L.padCenterX, L.plinthH + 0.009 * S, L.padCenterZ + (L.padD * 0.5) * Math.cos(L.tiltRad) + 0.010 * S);
    animGroup.add(lipStop);

    const easelBar = markNamedPart(makeMesh(
      'plinth_rear_easel_bar',
      makeRoundedBox(L.padW * 0.58, 0.028 * S, 0.036 * S, 0.010 * S, 2, 2.5),
      matHousing
    ));
    const easelY = L.padCenterY + (L.padD * 0.24) * Math.sin(L.tiltRad) - (L.padH * 0.42) * Math.cos(L.tiltRad);
    const easelZ = L.padCenterZ - (L.padD * 0.24) * Math.cos(L.tiltRad) - (L.padH * 0.42) * Math.sin(L.tiltRad);
    easelBar.position.set(L.padCenterX, easelY, easelZ);
    animGroup.add(easelBar);

    for (const [idx, sx] of [-1, 1].entries()) {
      const sxPos = L.padCenterX + sx * (L.padW * 0.22);
      makeStrutBetween(
        `plinth_easel_strut_${idx + 1}`,
        [sxPos, L.plinthH - 0.006 * S, easelZ - 0.035 * S],
        [sxPos, easelY, easelZ],
        [0.015 * S, 0.013 * S],
        matMetal,
        { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
      );
    }

    const ctrlCradle = makeMesh(
      'plinth_ctrl_cradle',
      makeRoundedBox(L.ctrlW + 0.028 * S, 0.022 * S, L.ctrlD + 0.028 * S, 0.010 * S, 2, 2.5),
      matHousing
    );
    ctrlCradle.position.set(L.ctrlX, L.plinthH + 0.006 * S, L.ctrlZ);
    animGroup.add(ctrlCradle);

    const plaqueHousing = markNamedPart(makeMesh(
      'plinth_plaque_bezel',
      bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.056 * S, 0.028 * S, 0.008 * S, 2, 2.5)),
      matMetal
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_plinth_plaque', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#181E28';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('THERMO PAD PRO', w * 0.5, h * 0.52, w - 40);
    }, {
      width: 512, height: 112, transparent: false, roughness: 0.20, metalness: 0.12,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
      nightUseAccent: true
    });
    mountSurfaceDecal('plinth_plaque_face', plaqueHousing, matPlaque, [0.24 * S, 0.042 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  const padGroup = makeOffsetGroup(animGroup, 'heat_pad_display_offset', {
    rot: [L.tiltRad, 0, 0],
    pos: [L.padCenterX, L.padCenterY, L.padCenterZ]
  });

  const padBase = markNamedPart(makeMesh(
    'heat_pad_base',
    makeRoundedBox(L.padW, L.padH * 0.68, L.padD, 0.028 * S, 3, 2.35),
    matFabric
  ));
  padBase.position.set(0, 0, 0);
  padGroup.add(padBase);

  const padBackCushion = makeMesh(
    'heat_pad_back_panel',
    makeRoundedBox(L.padW * 0.92, L.padH * 0.34, L.padD * 0.90, 0.018 * S, 2, 2.35),
    matTrim
  );
  padBackCushion.position.set(0, -L.padH * 0.28, 0);
  padGroup.add(padBackCushion);

  const cols = 3;
  const rows = 2;
  const cellW = (L.padW * 0.86) / cols;
  const cellD = (L.padD * 0.84) / rows;
  const puffGeo = makeRoundedBox(cellW * 0.92, L.padH * 0.44, cellD * 0.90, 0.022 * S, 3, 2.2);
  let puffIdx = 0;
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      const px = -L.padW * 0.43 + cellW * (c + 0.5);
      const pz = -L.padD * 0.42 + cellD * (r + 0.5);
      const puff = makeMesh(`heat_pad_quilt_puff_${puffIdx++}`, puffGeo, matFabric);
      puff.position.set(px, L.padH * 0.26, pz);
      padGroup.add(puff);
    }
  }
  puffGeo.dispose();

  const hw = L.padW * 0.5 - 0.008 * S;
  const hd = L.padD * 0.5 - 0.008 * S;
  const cr = 0.048 * S;
  const pipingPts = [
    [-hw + cr, 0, hd], [hw - cr, 0, hd], [hw, 0, hd - cr], [hw, 0, -hd + cr],
    [hw - cr, 0, -hd], [-hw + cr, 0, -hd], [-hw, 0, -hd + cr], [-hw, 0, hd - cr]
  ];
  const pipingGeo = makeTaperedTube(pipingPts, L.rPiping, 40, 10, { closed: true, profile: 'round' });
  const pipingMesh = markNamedPart(makeMesh('heat_pad_piping', pipingGeo, matTrim));
  padGroup.add(pipingMesh);
  pipingGeo.dispose();

  const emblemBezel = markNamedPart(makeMesh(
    'heat_pad_emblem_bezel',
    bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.022 * S, 0.072 * S, 0.012 * S, 2, 2.5)),
    matHousing
  ));
  emblemBezel.position.set(0, L.padH * 0.45, 0);
  padGroup.add(emblemBezel);

  const emblemCore = makeMesh(
    'heat_pad_emblem_core',
    makeRoundedBox(0.068 * S, 0.014 * S, 0.024 * S, 0.006 * S, 2, 2.4),
    matGlow,
    false
  );
  emblemCore.position.set(0, L.padH * 0.54, 0);
  padGroup.add(emblemCore);

  const careTag = makeMesh(
    'heat_pad_care_tag',
    makeRoundedBox(0.065 * S, 0.010 * S, 0.048 * S, 0.003 * S, 1, 2.5),
    matHousing
  );
  careTag.position.set(-L.padW * 0.34, -L.padH * 0.06, -L.padD * 0.5 - 0.014 * S);
  padGroup.add(careTag);

  if (hasTherapyStrap) {
    const strapPts = [
      [-L.padW * 0.515, -L.padH * 0.46, 0],
      [0, -L.padH * 0.50, 0],
      [L.padW * 0.515, -L.padH * 0.46, 0],
      [L.padW * 0.525, 0.01 * S, 0],
      [L.padW * 0.42, L.padH * 0.52, 0],
      [0, L.padH * 0.54, 0],
      [-L.padW * 0.42, L.padH * 0.52, 0],
      [-L.padW * 0.525, 0.01 * S, 0]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.022 * S, 36, 8, {
      closed: true, profile: 'strap', aspect: 0.28, widthHint: [0, 0, 1]
    });
    const strapMesh = markNamedPart(makeMesh('heat_pad_therapy_strap', strapGeo, matTrim));
    strapMesh.position.set(0, 0, -L.padD * 0.22);
    padGroup.add(strapMesh);
    strapGeo.dispose();

    const buckleFrame = markNamedPart(makeMesh(
      'heat_pad_strap_buckle',
      bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.024 * S, 0.072 * S, 0.008 * S, 2, 2.6)),
      matMetal
    ));
    buckleFrame.position.set(-L.padW * 0.24, L.padH * 0.53, -L.padD * 0.22);
    padGroup.add(buckleFrame);

    const buckleLatch = makeMesh(
      'heat_pad_strap_latch',
      makeRoundedBox(0.032 * S, 0.028 * S, 0.044 * S, 0.006 * S, 2, 2.5),
      matRubber
    );
    buckleLatch.position.set(-L.padW * 0.24, L.padH * 0.54, -L.padD * 0.22);
    padGroup.add(buckleLatch);

    const strapKeeper = makeMesh(
      'heat_pad_strap_keeper',
      makeRoundedBox(0.028 * S, 0.022 * S, 0.068 * S, 0.006 * S, 2, 2.5),
      matRubber
    );
    strapKeeper.position.set(L.padW * 0.24, L.padH * 0.53, -L.padD * 0.22);
    padGroup.add(strapKeeper);
  }

  const connLocalZ = L.padD * 0.22;
  const connHousing = markNamedPart(makeMesh(
    'heat_pad_connector_housing',
    makeRoundedBox(0.056 * S, 0.044 * S, 0.066 * S, 0.012 * S, 2, 2.5),
    matHousing
  ));
  connHousing.position.set(L.padW * 0.5 - 0.006 * S, 0, connLocalZ);
  padGroup.add(connHousing);

  const connCollar = makeMesh(
    'heat_pad_connector_collar',
    makeRoundedBox(0.018 * S, 0.048 * S, 0.070 * S, 0.006 * S, 2, 2.5),
    matMetal
  );
  connCollar.position.set(L.padW * 0.5 + 0.018 * S, 0, connLocalZ);
  padGroup.add(connCollar);

  const connPlug = makeMesh(
    'heat_pad_connector_plug',
    makeRoundedBox(0.042 * S, 0.036 * S, 0.052 * S, 0.010 * S, 2, 2.5),
    matRubber
  );
  connPlug.position.set(L.padW * 0.5 + 0.042 * S, 0, connLocalZ);
  padGroup.add(connPlug);

  const bootPad = makeMesh(
    'heat_pad_strain_boot_pad',
    makeRoundedBox(0.032 * S, 0.024 * S, 0.026 * S, 0.008 * S, 2, 2.4),
    matRubber
  );
  bootPad.position.set(L.padW * 0.5 + 0.068 * S, 0, connLocalZ);
  padGroup.add(bootPad);

  const ctrlGroup = makeGroup('controller_assembly');
  ctrlGroup.position.set(L.ctrlX, L.ctrlY, L.ctrlZ);
  animGroup.add(ctrlGroup);

  const ctrlBody = markNamedPart(makeMesh(
    'controller_body',
    makeRoundedBox(L.ctrlW, L.ctrlH, L.ctrlD, 0.018 * S, 3, 2.6),
    matHousing
  ));
  ctrlGroup.add(ctrlBody);

  const ctrlBackGrip = makeMesh(
    'controller_back_grip',
    makeRoundedBox(L.ctrlW * 0.80, 0.012 * S, L.ctrlD * 0.72, 0.006 * S, 2, 2.5),
    matRubber
  );
  ctrlBackGrip.position.set(0, -L.ctrlH * 0.45, 0);
  ctrlGroup.add(ctrlBackGrip);

  const screenRecess = makeMesh(
    'controller_screen_recess',
    makeRecessedPanel(L.ctrlW * 0.78, 0.016 * S, L.ctrlD * 0.34, 0.012 * S, 0.008 * S, 0.004 * S, { upAxis: '+y' }),
    matRubber
  );
  screenRecess.position.set(0, L.ctrlH * 0.44, -L.ctrlD * 0.24);
  ctrlGroup.add(screenRecess);

  const screenPlate = makeMesh(
    'controller_screen_plate',
    makeRoundedBox(L.ctrlW * 0.62, 0.008 * S, L.ctrlD * 0.25, 0.003 * S, 1, 2.5),
    matRubber
  );
  screenPlate.position.set(0, L.ctrlH * 0.46, -L.ctrlD * 0.24);
  ctrlGroup.add(screenPlate);

  mountSurfaceDecal('controller_screen_face', screenPlate, matScreenDecal, [L.ctrlW * 0.58, L.ctrlD * 0.22], {
    face: '+y', surfaceOffset: 0.0045 * S, parent: ctrlGroup
  });

  const btnPower = markNamedPart(makeMesh(
    'controller_btn_power',
    bakeConvexEdgeHighlight(makeRoundedBox(L.rBtn * 2.1, 0.014 * S, L.rBtn * 2.1, 0.008 * S, 2, 2.2)),
    matGlow,
    false
  ));
  btnPower.position.set(0, L.ctrlH * 0.50, L.ctrlD * 0.05);
  ctrlGroup.add(btnPower);

  const btnGeo = makeRoundedBox(L.rBtn * 1.9, 0.012 * S, L.rBtn * 1.4, 0.006 * S, 2, 2.4);
  const btnUp = makeMesh('controller_btn_up', btnGeo, matMetal);
  btnUp.position.set(-L.ctrlW * 0.22, L.ctrlH * 0.50, L.ctrlD * 0.23);
  const btnDown = makeMesh('controller_btn_down', btnGeo, matMetal);
  btnDown.position.set(L.ctrlW * 0.22, L.ctrlH * 0.50, L.ctrlD * 0.23);
  ctrlGroup.add(btnUp, btnDown);
  btnGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(L.rLed, 8, 6);
  for (const [idx, lx] of [-0.028 * S, 0, 0.028 * S].entries()) {
    const led = makeMesh(`controller_led_bar_${idx + 1}`, ledGeo, matGlow, false);
    led.position.set(lx, L.ctrlH * 0.50, L.ctrlD * 0.36);
    ctrlGroup.add(led);
  }
  ledGeo.dispose();

  const bootCtrl = makeMesh(
    'heat_pad_strain_boot_ctrl',
    makeRoundedBox(0.028 * S, 0.024 * S, 0.036 * S, 0.008 * S, 2, 2.4),
    matRubber
  );
  bootCtrl.position.set(0, 0, -L.ctrlD * 0.5 - 0.012 * S);
  ctrlGroup.add(bootCtrl);

  const startLocalX = L.padW * 0.5 + 0.070 * S;
  const cosT = Math.cos(L.tiltRad);
  const sinT = Math.sin(L.tiltRad);
  const cordStartX = L.padCenterX + startLocalX;
  const cordStartY = L.padCenterY + connLocalZ * sinT;
  const cordStartZ = L.padCenterZ + connLocalZ * cosT;
  const cordEndX = L.ctrlX;
  const cordEndY = L.ctrlY;
  const cordEndZ = L.ctrlZ - L.ctrlD * 0.5 - 0.016 * S;
  const midY = Math.max(L.plinthH + 0.024 * S, Math.min(cordStartY, cordEndY) * 0.92);

  const cordPts = [
    [cordStartX - 0.014 * S, cordStartY, cordStartZ],
    [cordStartX + 0.036 * S, cordStartY - 0.008 * S, cordStartZ - 0.025 * S],
    [(cordStartX + cordEndX) * 0.5 + 0.035 * S, midY, Math.min(cordStartZ, cordEndZ) - 0.105 * S],
    [cordEndX, cordEndY + 0.006 * S, cordEndZ - 0.065 * S],
    [cordEndX, cordEndY, cordEndZ + 0.014 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, L.rCord, 28, 10, { profile: 'round' });
  const cordMesh = markNamedPart(makeMesh('heat_pad_power_cord', cordGeo, matRubber));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const topAnchorY = L.padCenterY + (L.padD * 0.5) * Math.sin(L.tiltRad) + L.padH * 0.65;
  addSocket('label_anchor', animGroup, [L.padCenterX, topAnchorY + 0.14 * S, L.padCenterZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_heat_pad_main',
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