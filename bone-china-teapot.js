// Asset: bone_china_teapot | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted bone china teapot with S-curve spout, C-scroll handle, gilded floral medallions, articulated finial lid, and optional walnut showcase plinth.
// Rig: handheld_showcase (zeroed lid_pivot + lid_open_offset), label_anchor & spout_fx sockets, 5-tier PBR roughness ladder.

export const meta = {
  id: 'bone_china_teapot',
  name: 'Bone China Teapot',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'commercial_product', 'openable_lid', 'customizable_colorway'],
  sceneTags: ['teapot', 'bone_china', 'porcelain', 'tea', 'ecommerce', 'luxury', 'product', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating product callout or specification tag above the teapot finial',
    spout_fx: 'Spout tip emitter for warm tea steam or pouring stream VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_ivory',
      options: ['royal_ivory', 'wedgwood_cobalt', 'rose_garden']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bellyFullness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.18,
      step: 0.03
    },
    hasPedestal: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    lidOpen: {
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
      min: 0.85,
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Ivory Showcase',
      values: { colorway: 'royal_ivory', accentColor: '', bellyFullness: 1.0, hasPedestal: true, lidOpen: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim Cobalt Standalone',
      values: { colorway: 'wedgwood_cobalt', accentColor: '', bellyFullness: 0.86, hasPedestal: false, lidOpen: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Rose Parlor Pot',
      values: { colorway: 'rose_garden', accentColor: '', bellyFullness: 1.16, hasPedestal: true, lidOpen: 0.4, nightMode: false, scale: 1.18 }
    },
    night_or_state: {
      label: 'Evening Candlelit Showcase',
      values: { colorway: 'wedgwood_cobalt', accentColor: '#FF9E2C', bellyFullness: 1.04, hasPedestal: true, lidOpen: 0.3, nightMode: true, scale: 1.02 }
    },
    alt_silhouette: {
      label: 'Open Rose Garden Pourer',
      values: { colorway: 'rose_garden', accentColor: '#D4A24C', bellyFullness: 1.12, hasPedestal: false, lidOpen: 0.7, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'bone_china_teacup_saucer',
    'tiered_porcelain_cake_stand',
    'gilded_sugar_creamer_set',
    'walnut_tea_serving_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh,
    makeLatheProfile, makeTaperedTube, makeRoundedBox, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_ivory', 'wedgwood_cobalt', 'rose_garden'], 'royal_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bellyFullness = clamp(options.bellyFullness, 0.85, 1.18, 1.0);
  const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
  const lidOpen = clamp(options.lidOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, bellyFullness, hasPedestal, lidOpen, nightMode, scale: S
  });

  const PALETTES = {
    royal_ivory:     { glaze: '#FBF7F0', trim: '#2E5B88', gold: '#DFB15B', wood: '#5A3A24', velvet: '#2C2332', rose: '#D95D77', leaf: '#4B8B62', glow: '#FFAE42' },
    wedgwood_cobalt: { glaze: '#F4F7FC', trim: '#234C8A', gold: '#E2B862', wood: '#3E3028', velvet: '#1D2940', rose: '#5C8ED6', leaf: '#3B758C', glow: '#FF9E2C' },
    rose_garden:     { glaze: '#FFF4F2', trim: '#C65D7B', gold: '#E5B964', wood: '#69442C', velvet: '#3B2330', rose: '#E04D73', leaf: '#4E9465', glow: '#FFB85C' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_ivory;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const footBaseY = hasPedestal ? 0.165 * S : 0.0;
  const plinthH = 0.145 * S;
  const plinthFootH = 0.032 * S;
  const rPlinth = 0.43 * S;
  const saucerH = 0.042 * S;
  const rSaucer = 0.34 * S * (0.94 + (bellyFullness - 1.0) * 0.35);
  const potBaseY = footBaseY + saucerH - 0.012 * S;
  const rFoot = 0.185 * S * (0.95 + (bellyFullness - 1.0) * 0.30);
  const rBelly = 0.315 * S * bellyFullness;
  const rShoulder = 0.235 * S * (0.95 + (bellyFullness - 1.0) * 0.35);
  const rMouth = 0.165 * S;
  const bellyH = 0.50 * S;
  const bellyCenterY = potBaseY + bellyH * 0.50;
  const mouthY = potBaseY + bellyH;
  const lidDomeH = 0.135 * S;
  const finialTopY = mouthY + lidDomeH + 0.095 * S;
  const rSpoutBase = 0.068 * S;
  const rSpoutTip = 0.028 * S;
  const rHandle = 0.026 * S;

  const L = strictLayout({
    S, footBaseY, plinthH, plinthFootH, rPlinth,
    saucerH, rSaucer, potBaseY, rFoot, rBelly, rShoulder, rMouth,
    bellyH, bellyCenterY, mouthY, lidDomeH, finialTopY,
    rSpoutBase, rSpoutTip, rHandle
  });

  const matGlaze = makeMat('mat_china_glaze', 'primary_surface', {
    color: pal.glaze, roughness: 0.16, metalness: 0.04,
    hdrClearcoat: 0.88, hdrClearcoatRoughness: 0.08, aoMode: 'warm'
  });
  const matTrim = makeMat('mat_china_accent', 'secondary_trim', {
    color: pal.trim, roughness: 0.22, metalness: 0.06,
    hdrClearcoat: 0.78, hdrClearcoatRoughness: 0.12
  });
  const matGold = makeMat('mat_gold_gild', 'metal_hardware', {
    color: pal.gold, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matVelvet = makeMat('mat_plinth_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matTea = makeMat('mat_tea_liquid', 'glass_clear', {
    color: '#8B3A14', roughness: 0.08, metalness: 0.08, hdrClearcoat: 0.95
  });
  const matBore = makeMat('mat_spout_bore', 'secondary_trim', {
    color: '#2A1D18', roughness: 0.90, metalness: 0.02
  });
  const matGlow = makeMat('mat_warmer_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_ivory;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_china_glaze) matByName.mat_china_glaze.color.set(p.glaze);
    if (matByName.mat_china_accent) matByName.mat_china_accent.color.set(p.trim);
    if (matByName.mat_gold_gild) matByName.mat_gold_gild.color.set(p.gold);
    if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
    if (matByName.mat_plinth_velvet) matByName.mat_plinth_velvet.color.set(p.velvet);
    if (matByName.mat_warmer_glow) {
      matByName.mat_warmer_glow.color.set(g);
      setDayEmissive(matByName.mat_warmer_glow, g, 0.14);
      setNightEmissive(matByName.mat_warmer_glow, g, 1.40);
    }
  });

  if (hasPedestal) {
    const plinthPts = [
      [0, L.plinthFootH * 0.55],
      [L.rPlinth * 0.96, L.plinthFootH * 0.55],
      [L.rPlinth, L.plinthFootH * 0.85],
      [L.rPlinth * 0.98, L.plinthFootH + L.plinthH * 0.42],
      [L.rPlinth * 0.92, L.plinthFootH + L.plinthH * 0.56],
      [L.rPlinth * 0.94, L.plinthFootH + L.plinthH * 0.88],
      [L.rPlinth * 0.88, L.plinthFootH + L.plinthH],
      [0, L.plinthFootH + L.plinthH]
    ];
    const plinthGeo = makeLatheProfile(plinthPts, 32);
    const plinthMesh = markNamedPart(makeMesh('teapot_plinth_base', plinthGeo, matWood));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const velvetPts = [
      [0, L.plinthFootH + L.plinthH - 0.004 * S],
      [L.rPlinth * 0.83, L.plinthFootH + L.plinthH - 0.004 * S],
      [L.rPlinth * 0.84, L.plinthFootH + L.plinthH + 0.010 * S],
      [L.rPlinth * 0.80, L.plinthFootH + L.plinthH + 0.014 * S],
      [0, L.plinthFootH + L.plinthH + 0.014 * S]
    ];
    const velvetGeo = makeLatheProfile(velvetPts, 28);
    const velvetMesh = markNamedPart(makeMesh('teapot_plinth_velvet', velvetGeo, matVelvet));
    animGroup.add(velvetMesh);
    velvetGeo.dispose();

    const plinthRingGeo = new THREE.TorusGeometry(L.rPlinth * 0.935, 0.011 * S, 8, 32);
    const plinthRing = makeMesh('teapot_plinth_gold_ring', plinthRingGeo, matGold);
    plinthRing.rotation.x = Math.PI * 0.5;
    plinthRing.position.set(0, L.plinthFootH + L.plinthH * 0.88, 0);
    animGroup.add(plinthRing);
    plinthRingGeo.dispose();

    const glowRingGeo = new THREE.TorusGeometry(L.rPlinth * 0.835, 0.007 * S, 8, 32);
    const glowRing = makeMesh('teapot_plinth_glow_ring', glowRingGeo, matGlow, false);
    glowRing.rotation.x = Math.PI * 0.5;
    glowRing.position.set(0, L.plinthFootH + L.plinthH + 0.009 * S, 0);
    animGroup.add(glowRing);
    glowRingGeo.dispose();

    const bunFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.plinthFootH, 0.085 * S, 0.022 * S, 2, roleProfile.smoothness));
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const foot = makeMesh(`teapot_plinth_foot_${i + 1}`, bunFootGeo, matGold);
      foot.position.set(Math.cos(ang) * L.rPlinth * 0.78, L.plinthFootH * 0.5, Math.sin(ang) * L.rPlinth * 0.78);
      foot.rotation.y = -ang;
      animGroup.add(foot);
    }
    bunFootGeo.dispose();

    const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.082 * S, 0.036 * S, 0.010 * S, 2, roleProfile.smoothness));
    const plaqueBezel = markNamedPart(makeMesh('teapot_plaque_bezel', plaqueBezelGeo, matGold));
    mountOnBounds(plaqueBezel, plinthMesh, '+z', 0.014 * S, [0, -0.008 * S, 0], animGroup);
    plaqueBezelGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_teapot_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1C1714';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.gold;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FBF7F0';
      ctx2d.font = 'bold 42px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ROYAL BONE CHINA', w * 0.5, h * 0.42, w - 64);
      ctx2d.fillStyle = pal.gold;
      ctx2d.font = '600 24px Georgia, serif';
      ctx2d.fillText('FINE PORCELAIN · EST. 1794', w * 0.5, h * 0.74, w - 64);
    }, {
      width: 512, height: 160, roughness: 0.30, metalness: 0.24,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
      nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    mountSurfaceDecal('teapot_plaque_face', plaqueBezel, matPlaque, [0.255 * S, 0.058 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  const saucerPts = [
    [0, L.footBaseY],
    [L.rSaucer * 0.62, L.footBaseY],
    [L.rSaucer * 0.78, L.footBaseY + L.saucerH * 0.35],
    [L.rSaucer, L.footBaseY + L.saucerH * 0.92],
    [L.rSaucer * 0.97, L.footBaseY + L.saucerH],
    [L.rSaucer * 0.64, L.footBaseY + L.saucerH * 0.52],
    [0, L.footBaseY + L.saucerH * 0.48]
  ];
  const saucerGeo = makeLatheProfile(saucerPts, 32);
  const saucerMesh = markNamedPart(makeMesh('teapot_saucer_base', saucerGeo, matGlaze));
  animGroup.add(saucerMesh);
  saucerGeo.dispose();

  const saucerRimGeo = new THREE.TorusGeometry(L.rSaucer * 0.985, 0.0085 * S, 8, 32);
  const saucerRim = makeMesh('teapot_saucer_gold_rim', saucerRimGeo, matGold);
  saucerRim.rotation.x = Math.PI * 0.5;
  saucerRim.position.set(0, L.footBaseY + L.saucerH * 0.96, 0);
  animGroup.add(saucerRim);
  saucerRimGeo.dispose();

  const footPts = [
    [0, L.potBaseY],
    [L.rFoot * 0.92, L.potBaseY],
    [L.rFoot, L.potBaseY + 0.020 * S],
    [L.rFoot * 0.86, L.potBaseY + 0.052 * S],
    [L.rFoot * 0.78, L.potBaseY + 0.075 * S],
    [0, L.potBaseY + 0.075 * S]
  ];
  const footGeo = makeLatheProfile(footPts, 28);
  const footMesh = markNamedPart(makeMesh('teapot_footring', footGeo, matGlaze));
  animGroup.add(footMesh);
  footGeo.dispose();

  const footGildGeo = new THREE.TorusGeometry(L.rFoot * 0.96, 0.008 * S, 8, 28);
  const footGild = makeMesh('teapot_foot_gilding', footGildGeo, matGold);
  footGild.rotation.x = Math.PI * 0.5;
  footGild.position.set(0, L.potBaseY + 0.018 * S, 0);
  animGroup.add(footGild);
  footGildGeo.dispose();

  const bellyPts = [
    [0, L.potBaseY + 0.055 * S],
    [L.rFoot * 0.78, L.potBaseY + 0.062 * S],
    [L.rBelly * 0.66, L.potBaseY + L.bellyH * 0.22],
    [L.rBelly * 0.92, L.potBaseY + L.bellyH * 0.36],
    [L.rBelly, L.potBaseY + L.bellyH * 0.50],
    [L.rBelly * 0.95, L.potBaseY + L.bellyH * 0.65],
    [L.rShoulder, L.potBaseY + L.bellyH * 0.80],
    [L.rMouth * 1.06, L.potBaseY + L.bellyH * 0.92],
    [L.rMouth * 1.12, L.mouthY],
    [L.rMouth * 0.96, L.mouthY + 0.008 * S],
    [L.rMouth * 0.88, L.mouthY - 0.010 * S],
    [L.rMouth * 0.86, L.mouthY - 0.085 * S],
    [0, L.mouthY - 0.095 * S]
  ];
  const bellyGeo = makeLatheProfile(bellyPts, 32);
  const bellyMesh = markNamedPart(makeMesh('teapot_belly', bellyGeo, matGlaze));
  animGroup.add(bellyMesh);
  bellyGeo.dispose();

  const teaPts = [
    [0, L.mouthY - 0.090 * S],
    [L.rMouth * 0.84, L.mouthY - 0.090 * S],
    [L.rMouth * 0.84, L.mouthY - 0.068 * S],
    [0, L.mouthY - 0.066 * S]
  ];
  const teaGeo = makeLatheProfile(teaPts, 20);
  const teaMesh = makeMesh('teapot_tea_surface', teaGeo, matTea, false);
  animGroup.add(teaMesh);
  teaGeo.dispose();

  const shoulderTrimPts = [
    [0, L.potBaseY + L.bellyH * 0.77],
    [L.rShoulder * 1.015, L.potBaseY + L.bellyH * 0.77],
    [L.rShoulder * 0.96, L.potBaseY + L.bellyH * 0.85],
    [0, L.potBaseY + L.bellyH * 0.85]
  ];
  const shoulderBandGeo = new THREE.TorusGeometry(L.rShoulder * 0.995, 0.011 * S, 8, 32);
  const shoulderBand = makeMesh('teapot_shoulder_band', shoulderBandGeo, matTrim);
  shoulderBand.rotation.x = Math.PI * 0.5;
  shoulderBand.position.set(0, L.potBaseY + L.bellyH * 0.81, 0);
  animGroup.add(shoulderBand);
  shoulderBandGeo.dispose();
  void shoulderTrimPts;

  const shoulderGoldGeo = new THREE.TorusGeometry(L.rShoulder * 1.005, 0.0075 * S, 8, 32);
  const shoulderGold = makeMesh('teapot_shoulder_gilding', shoulderGoldGeo, matGold);
  shoulderGold.rotation.x = Math.PI * 0.5;
  shoulderGold.position.set(0, L.potBaseY + L.bellyH * 0.785, 0);
  animGroup.add(shoulderGold);
  shoulderGoldGeo.dispose();

  const rimGildGeo = new THREE.TorusGeometry(L.rMouth * 1.06, 0.0085 * S, 8, 28);
  const rimGild = makeMesh('teapot_rim_gilding', rimGildGeo, matGold);
  rimGild.rotation.x = Math.PI * 0.5;
  rimGild.position.set(0, L.mouthY + 0.003 * S, 0);
  animGroup.add(rimGild);
  rimGildGeo.dispose();

  const matMedallion = makeCanvasDecal('mat_porcelain_floral_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.glaze;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.gold;
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 6;
    ctx2d.setLineDash([16, 10]);
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.37, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      ctx2d.save();
      ctx2d.translate(cx + Math.cos(a) * w * 0.17, cy + Math.sin(a) * w * 0.17);
      ctx2d.rotate(a);
      ctx2d.fillStyle = pal.leaf;
      ctx2d.beginPath();
      ctx2d.ellipse(0, 0, w * 0.11, w * 0.045, 0, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.restore();
    }

    for (let i = 0; i < 5; i++) {
      const a = (i * Math.PI * 2) / 5 - Math.PI * 0.5;
      ctx2d.fillStyle = pal.rose;
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(a) * w * 0.085, cy + Math.sin(a) * w * 0.085, w * 0.095, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = pal.gold;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.055, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 512, height: 512, roughness: 0.24, metalness: 0.14, clipCircle: true });

  const medallionDiam = L.bellyH * 0.44;
  mountSurfaceDecal('teapot_front_medallion', bellyMesh, matMedallion, [medallionDiam, medallionDiam], {
    face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto', offsetUV: [0, -0.015 * S], parent: animGroup
  });
  mountSurfaceDecal('teapot_back_medallion', bellyMesh, matMedallion, [medallionDiam, medallionDiam], {
    face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto', offsetUV: [0, -0.015 * S], parent: animGroup
  });

  const frameGeo = new THREE.TorusGeometry(medallionDiam * 0.48, 0.007 * S, 8, 24);
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const frame = makeMesh(`teapot_medallion_frame_${tag}`, frameGeo, matGold);
    frame.position.set(0, L.bellyCenterY - 0.010 * S, sz * (L.rBelly - 0.006 * S));
    animGroup.add(frame);
  }
  frameGeo.dispose();

  const spoutPts = [
    [L.rBelly * 0.56, L.potBaseY + L.bellyH * 0.34, 0],
    [L.rBelly * 0.92, L.potBaseY + L.bellyH * 0.36, 0],
    [L.rBelly + 0.085 * S, L.potBaseY + L.bellyH * 0.43, 0],
    [L.rBelly + 0.155 * S, L.potBaseY + L.bellyH * 0.60, 0],
    [L.rBelly + 0.195 * S, L.potBaseY + L.bellyH * 0.80, 0],
    [L.rBelly + 0.245 * S, L.potBaseY + L.bellyH * 0.94, 0],
    [L.rBelly + 0.295 * S, L.potBaseY + L.bellyH * 0.97, 0]
  ];
  const spoutRadii = [
    L.rSpoutBase * 1.15,
    L.rSpoutBase,
    L.rSpoutBase * 0.78,
    L.rSpoutBase * 0.62,
    L.rSpoutTip * 1.45,
    L.rSpoutTip * 1.12,
    L.rSpoutTip
  ];
  const spoutGeo = makeTaperedTube(spoutPts, spoutRadii, 20, 12, { normalHint: [0, 0, 1], capEnds: true });
  const spoutMesh = markNamedPart(makeMesh('teapot_spout_body', spoutGeo, matGlaze));
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const spoutSpinePts = spoutPts.slice(1).map(([x, y, z], idx) => [x - 0.006 * S, y + spoutRadii[idx + 1] * 0.82, z]);
  const spoutSpineGeo = makeTaperedTube(spoutSpinePts, [0.009 * S, 0.008 * S, 0.007 * S, 0.0065 * S, 0.006 * S, 0.0055 * S], 14, 8, { normalHint: [0, 0, 1] });
  const spoutSpine = makeMesh('teapot_spout_gold_spine', spoutSpineGeo, matGold);
  animGroup.add(spoutSpine);
  spoutSpineGeo.dispose();

  const spoutCollarGeo = new THREE.TorusGeometry(L.rSpoutBase * 0.98, 0.011 * S, 8, 18);
  const spoutCollar = makeMesh('teapot_spout_collar', spoutCollarGeo, matGold);
  spoutCollar.rotation.y = Math.PI * 0.5;
  spoutCollar.rotation.z = -0.22;
  spoutCollar.position.set(L.rBelly * 0.94, L.potBaseY + L.bellyH * 0.365, 0);
  animGroup.add(spoutCollar);
  spoutCollarGeo.dispose();

  const spoutTipPos = spoutPts[spoutPts.length - 1];
  const spoutTipGeo = new THREE.TorusGeometry(L.rSpoutTip * 1.02, 0.0065 * S, 8, 16);
  const spoutTip = makeMesh('teapot_spout_tip_gold', spoutTipGeo, matGold);
  spoutTip.rotation.y = Math.PI * 0.5;
  spoutTip.rotation.z = -0.35;
  spoutTip.position.set(spoutTipPos[0], spoutTipPos[1], spoutTipPos[2]);
  animGroup.add(spoutTip);
  spoutTipGeo.dispose();

  const spoutBoreGeo = new THREE.CylinderGeometry(L.rSpoutTip * 0.68, L.rSpoutTip * 0.52, 0.022 * S, 10);
  const spoutBore = makeMesh('teapot_spout_aperture', spoutBoreGeo, matBore, false);
  spoutBore.rotation.z = -Math.PI * 0.5 + 0.32;
  spoutBore.position.set(spoutTipPos[0] - 0.004 * S, spoutTipPos[1] - 0.002 * S, 0);
  animGroup.add(spoutBore);
  spoutBoreGeo.dispose();

  const handlePts = [
    [-L.rShoulder * 0.82, L.potBaseY + L.bellyH * 0.82, 0],
    [-L.rBelly - 0.085 * S, L.potBaseY + L.bellyH * 0.90, 0],
    [-L.rBelly - 0.215 * S, L.potBaseY + L.bellyH * 0.82, 0],
    [-L.rBelly - 0.255 * S, L.potBaseY + L.bellyH * 0.62, 0],
    [-L.rBelly - 0.195 * S, L.potBaseY + L.bellyH * 0.38, 0],
    [-L.rBelly - 0.075 * S, L.potBaseY + L.bellyH * 0.26, 0],
    [-L.rBelly * 0.68, L.potBaseY + L.bellyH * 0.28, 0]
  ];
  const handleGeo = makeTaperedTube(handlePts, L.rHandle, 22, 10, {
    profile: 'strap', aspect: 0.58, widthHint: [0, 0, 1], capEnds: true
  });
  const handleMesh = markNamedPart(makeMesh('teapot_handle_arch', handleGeo, matGlaze));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const handleStripePts = handlePts.slice(1, -1).map(([x, y, z]) => [x - 0.011 * S, y + 0.005 * S, z]);
  const handleStripeGeo = makeTaperedTube(handleStripePts, 0.009 * S, 18, 8, {
    profile: 'strap', aspect: 0.55, widthHint: [0, 0, 1]
  });
  const handleStripe = makeMesh('teapot_handle_gold_stripe', handleStripeGeo, matGold);
  animGroup.add(handleStripe);
  handleStripeGeo.dispose();

  const thumbSpurGeo = makeSmoothBlob(0.032 * S, {
    wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.5, scaleX: 1.25, scaleY: 0.92, scaleZ: 0.72, seed: 11
  });
  const thumbSpur = makeMesh('teapot_handle_thumb_rest', thumbSpurGeo, matGold);
  thumbSpur.position.set(-L.rBelly - 0.145 * S, L.potBaseY + L.bellyH * 0.915, 0);
  thumbSpur.rotation.z = 0.42;
  animGroup.add(thumbSpur);
  thumbSpurGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.052 * S, 0.056 * S, 0.012 * S, 2, roleProfile.smoothness));
  const bossTop = makeMesh('teapot_handle_mount_top', bossGeo, matGold);
  bossTop.position.set(-L.rShoulder * 0.96, L.potBaseY + L.bellyH * 0.82, 0);
  const bossBot = makeMesh('teapot_handle_mount_bot', bossGeo, matGold);
  bossBot.position.set(-L.rBelly * 0.88, L.potBaseY + L.bellyH * 0.28, 0);
  animGroup.add(bossTop, bossBot);
  bossGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.mouthY, 0], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 0] },
    defaultOpenRatio: lidOpen
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [-lidOpen * 0.36, 0, 0],
    pos: [0, lidOpen * 0.088 * S, -lidOpen * 0.028 * S]
  });

  const lidPts = [
    [0, -0.042 * S],
    [L.rMouth * 0.81, -0.042 * S],
    [L.rMouth * 0.83, -0.002 * S],
    [L.rMouth * 1.06, 0.006 * S],
    [L.rMouth * 1.04, 0.024 * S],
    [L.rMouth * 0.84, L.lidDomeH * 0.55],
    [L.rMouth * 0.44, L.lidDomeH * 0.92],
    [L.rMouth * 0.16, L.lidDomeH],
    [0, L.lidDomeH]
  ];
  const lidGeo = makeLatheProfile(lidPts, 28);
  const lidMesh = markNamedPart(makeMesh('teapot_lid_dome', lidGeo, matGlaze));
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidGoldGeo = new THREE.TorusGeometry(L.rMouth * 1.04, 0.0075 * S, 8, 28);
  const lidGold = makeMesh('teapot_lid_gold_rim', lidGoldGeo, matGold);
  lidGold.rotation.x = Math.PI * 0.5;
  lidGold.position.set(0, 0.016 * S, 0);
  lidOffset.add(lidGold);
  lidGoldGeo.dispose();

  const ventGeo = new THREE.TorusGeometry(0.011 * S, 0.004 * S, 6, 12);
  const ventMesh = makeMesh('teapot_lid_steam_hole', ventGeo, matGold);
  ventMesh.rotation.x = Math.PI * 0.5 + 0.38;
  ventMesh.position.set(0, L.lidDomeH * 0.62, L.rMouth * 0.64);
  lidOffset.add(ventMesh);
  ventGeo.dispose();

  const finialStemPts = [
    [0, L.lidDomeH - 0.008 * S],
    [0.046 * S, L.lidDomeH - 0.008 * S],
    [0.024 * S, L.lidDomeH + 0.022 * S],
    [0.032 * S, L.lidDomeH + 0.042 * S],
    [0, L.lidDomeH + 0.042 * S]
  ];
  const finialStemGeo = makeLatheProfile(finialStemPts, 18);
  const finialStem = makeMesh('teapot_finial_stem', finialStemGeo, matGold);
  lidOffset.add(finialStem);
  finialStemGeo.dispose();

  const finialKnobGeo = makeSmoothBlob(0.044 * S, {
    wSeg: 14, hSeg: 10, amp: 0.05, freq: 3.0, scaleX: 1.0, scaleY: 1.18, scaleZ: 1.0, seed: 23
  });
  const finialKnob = markNamedPart(makeMesh('teapot_finial_knob', finialKnobGeo, matGlaze));
  finialKnob.position.set(0, L.lidDomeH + 0.064 * S, 0);
  lidOffset.add(finialKnob);
  finialKnobGeo.dispose();

  const petalGeo = makeRoundedBox(0.026 * S, 0.016 * S, 0.044 * S, 0.006 * S, 2, roleProfile.smoothness);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const petal = makeMesh(`teapot_finial_petal_${i + 1}`, petalGeo, matGold);
    petal.position.set(Math.cos(a) * 0.036 * S, L.lidDomeH + 0.028 * S, Math.sin(a) * 0.036 * S);
    petal.rotation.y = -a;
    petal.rotation.z = -0.35;
    lidOffset.add(petal);
  }
  petalGeo.dispose();

  addSocket('label_anchor', animGroup, [0, L.finialTopY + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('spout_fx', animGroup, [spoutTipPos[0] + 0.015 * S, spoutTipPos[1] + 0.008 * S, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['vfx_muzzle', 'vfx_trail']
  });

  addAutoCollider(animGroup, {
    name: 'col_teapot_main',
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