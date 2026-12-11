// Asset: museum_banner | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Royal Curator freestanding museum exhibition banner stand with skinned woven cloth,
// wainscoted marble-and-mahogany plinth, optional twin gallery spotlights, and brochure caddy.

export const meta = {
  id: 'museum_banner',
  name: 'Museum Exhibition Banner',
  pack: 'museum_gallery',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'exhibition_signage', 'customizable_colorway', 'night_spotlight'],
  sceneTags: ['museum', 'gallery', 'banner', 'exhibition', 'signage', 'curator', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front viewer approach point facing the exhibition banner graphic',
    top_stack: 'Plinth front deck ledge for small gallery signage or audio-guide props',
    wall_mount: 'Upper crossbar front center for hanging a curator crest or gallery badge'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_burgundy',
      options: ['royal_burgundy', 'classical_navy', 'ivory_botanical']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bannerHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.35,
      min: 1.90,
      max: 2.80,
      step: 0.15
    },
    hasSpotlightCrown: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBrochurePocket: {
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
      label: 'Grand Gallery Banner',
      values: {
        colorway: 'royal_burgundy',
        accentColor: '',
        bannerHeight: 2.35,
        hasSpotlightCrown: true,
        hasBrochurePocket: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Wayfinder Banner',
      values: {
        colorway: 'ivory_botanical',
        accentColor: '',
        bannerHeight: 1.90,
        hasSpotlightCrown: false,
        hasBrochurePocket: false,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Monumental Hall Banner',
      values: {
        colorway: 'classical_navy',
        accentColor: '',
        bannerHeight: 2.80,
        hasSpotlightCrown: true,
        hasBrochurePocket: true,
        nightMode: false,
        scale: 1.20
      }
    },
    night_or_state: {
      label: 'After-Hours Lit Exhibition',
      values: {
        colorway: 'royal_burgundy',
        accentColor: '#FF9E2C',
        bannerHeight: 2.35,
        hasSpotlightCrown: true,
        hasBrochurePocket: false,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Classical Info Stand',
      values: {
        colorway: 'classical_navy',
        accentColor: '#00E5FF',
        bannerHeight: 2.20,
        hasSpotlightCrown: false,
        hasBrochurePocket: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'museum_vitrine_case',
    'velvet_rope_stanchion',
    'gallery_audio_kiosk',
    'classical_marble_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeBonePivot, registerJoint, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, bindAutoSkinByAxis, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_burgundy', 'classical_navy', 'ivory_botanical'], 'royal_burgundy');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bannerHeight = clamp(options.bannerHeight, 1.90, 2.80, 2.35);
  const hasSpotlightCrown = options.hasSpotlightCrown !== undefined ? Boolean(options.hasSpotlightCrown) : true;
  const hasBrochurePocket = options.hasBrochurePocket !== undefined ? Boolean(options.hasBrochurePocket) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    bannerHeight,
    hasSpotlightCrown,
    hasBrochurePocket,
    nightMode,
    scale: scaleVal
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
    royal_burgundy: {
      fabric: '#7E2434',
      fabricTrim: '#D8AE52',
      wood: '#6A3F26',
      marble: '#DDD6C9',
      brass: '#D4A24C',
      iron: '#363C46',
      paperA: '#F5EFE2',
      paperB: '#C93B4B',
      paperC: '#2F6FD6',
      glow: '#FF9E2C',
      title: 'ROYAL ARCHIVES',
      subtitle: 'GALLERY IV · HERITAGE'
    },
    classical_navy: {
      fabric: '#233D6B',
      fabricTrim: '#DFB65D',
      wood: '#543825',
      marble: '#D5DCE3',
      brass: '#C99B48',
      iron: '#2E3440',
      paperA: '#EEF3F8',
      paperB: '#2F6FD6',
      paperC: '#D4A24C',
      glow: '#FFD27A',
      title: 'MARITIME EPOCH',
      subtitle: 'EAST WING · ATLAS'
    },
    ivory_botanical: {
      fabric: '#2F5E48',
      fabricTrim: '#E2C285',
      wood: '#8D613A',
      marble: '#E6DFD2',
      brass: '#CCA052',
      iron: '#3F464F',
      paperA: '#F7F3E8',
      paperB: '#3B8C5A',
      paperC: '#D4A24C',
      glow: '#FFE4A3',
      title: 'FLORA & FAUNA',
      subtitle: 'BOTANICAL HALL II'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_burgundy;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = bannerHeight * S;
  const footH = 0.055 * S;
  const plinthW = 0.94 * S;
  const plinthD = 0.44 * S;
  const plinthCoreW = 0.84 * S;
  const plinthCoreH = 0.34 * S;
  const plinthCoreD = 0.36 * S;
  const capH = 0.045 * S;
  const plinthTopY = footH + plinthCoreH + capH;
  const postHalfX = 0.37 * S;
  const rPost = 0.024 * S;
  const rBar = 0.018 * S;
  const topBarY = totalH - 0.14 * S;
  const clothW = 0.64 * S;
  const clothH = Math.max(0.95 * S, topBarY - plinthTopY - 0.22 * S);
  const botBarY = topBarY - clothH - 0.026 * S;

  const L = strictLayout({
    S,
    totalH,
    footH,
    plinthW,
    plinthD,
    plinthCoreW,
    plinthCoreH,
    plinthCoreD,
    capH,
    plinthTopY,
    postHalfX,
    rPost,
    rBar,
    topBarY,
    clothW,
    clothH,
    botBarY
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const matMarble = makeMat('mat_banner_marble', 'stone_mineral', {
    color: pal.marble,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_banner_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_banner_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_banner_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matCloth = makeMat('mat_banner_velvet', 'cloth_accent', {
    color: pal.fabric,
    roughness: 0.82,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matTrimCord = makeMat('mat_banner_cord', 'secondary_trim', {
    color: pal.fabricTrim,
    roughness: 0.52,
    metalness: 0.22,
    microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_banner_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matBannerGraphic = makeCanvasDecal('mat_banner_graphic', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.fabric;
    ctx2d.fillRect(0, 0, w, h);

    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, 'rgba(255, 245, 220, 0.08)');
    grad.addColorStop(0.5, 'rgba(0, 0, 0, 0.00)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0.22)');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.fabricTrim;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(24, 28, w - 48, h - 56);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(40, 44, w - 80, h - 88);

    const cx = w * 0.5;
    const emblemY = h * 0.36;
    ctx2d.strokeStyle = pal.fabricTrim;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, emblemY, 108, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.arc(cx, emblemY, 92, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.fabricTrim;
    ctx2d.fillRect(cx - 56, emblemY + 38, 112, 12);
    ctx2d.fillRect(cx - 48, emblemY - 48, 96, 10);
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 56, emblemY - 52);
    ctx2d.lineTo(cx, emblemY - 82);
    ctx2d.lineTo(cx + 56, emblemY - 52);
    ctx2d.closePath();
    ctx2d.fill();
    for (const colX of [-34, -12, 12, 34]) {
      ctx2d.fillRect(cx + colX - 6, emblemY - 36, 12, 72);
    }

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 44px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.title, cx, h * 0.62, w - 108);

    ctx2d.fillStyle = pal.fabricTrim;
    ctx2d.fillRect(cx - 95, h * 0.68, 190, 4);

    ctx2d.fillStyle = '#F2E5C8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText(pal.subtitle, cx, h * 0.74, w - 112);

    ctx2d.fillStyle = pal.fabricTrim;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, h * 0.82);
    ctx2d.lineTo(cx + 16, h * 0.85);
    ctx2d.lineTo(cx, h * 0.88);
    ctx2d.lineTo(cx - 16, h * 0.85);
    ctx2d.closePath();
    ctx2d.fill();
  }, {
    width: 512,
    height: 1024,
    roughness: 0.78,
    metalness: 0.04,
    transparent: false,
    doubleSide: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_banner_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2219';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.title, w * 0.5, h * 0.40, w - 48);
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText(pal.subtitle, w * 0.5, h * 0.70, w - 48);
  }, {
    width: 512,
    height: 192,
    roughness: 0.30,
    metalness: 0.25,
    transparent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_burgundy;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_banner_marble) matByName.mat_banner_marble.color.set(p.marble);
    if (matByName.mat_banner_wood) matByName.mat_banner_wood.color.set(p.wood);
    if (matByName.mat_banner_brass) matByName.mat_banner_brass.color.set(p.brass);
    if (matByName.mat_banner_iron) matByName.mat_banner_iron.color.set(p.iron);
    if (matByName.mat_banner_velvet) matByName.mat_banner_velvet.color.set(p.fabric);
    if (matByName.mat_banner_cord) matByName.mat_banner_cord.color.set(p.fabricTrim);
    if (matByName.mat_banner_glow) {
      matByName.mat_banner_glow.color.set(gHex);
      setDayEmissive(matByName.mat_banner_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_banner_glow, gHex, 1.65);
    }
  });

  // 1. Stepped Marble & Mahogany Plinth Base
  const plinthMeshes = [];
  const footGeo = makeRoundedBox(L.plinthW, L.footH, L.plinthD, 0.014 * S, 2, smooth);
  const footSlab = markNamedPart(makeMesh('plinth_marble_foot', footGeo, matMarble));
  footSlab.position.set(0, L.footH * 0.5, 0);
  animGroup.add(footSlab);
  plinthMeshes.push(footSlab);
  footGeo.dispose();

  const lowerMoldingGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthCoreW + 0.036 * S, 0.024 * S, L.plinthCoreD + 0.036 * S, 0.008 * S, 2, smooth
  ));
  const lowerMolding = makeMesh('plinth_brass_molding', lowerMoldingGeo, matBrass);
  lowerMolding.position.set(0, L.footH + 0.012 * S, 0);
  animGroup.add(lowerMolding);
  plinthMeshes.push(lowerMolding);
  lowerMoldingGeo.dispose();

  const plinthCoreGeo = makeRoundedBox(L.plinthCoreW, L.plinthCoreH, L.plinthCoreD, 0.014 * S, 2, smooth);
  const plinthCore = markNamedPart(makeMesh('plinth_mahogany_core', plinthCoreGeo, matWood));
  plinthCore.position.set(0, L.footH + L.plinthCoreH * 0.5, 0);
  animGroup.add(plinthCore);
  plinthMeshes.push(plinthCore);
  plinthCoreGeo.dispose();

  const wainscotW = L.plinthCoreW - 0.12 * S;
  const wainscotH = L.plinthCoreH - 0.08 * S;
  const wainscotGeo = makeRecessedPanel(wainscotW, wainscotH, 0.022 * S, 0.030 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' });
  const frontWainscot = makeMesh('plinth_wainscot_front', wainscotGeo, matWood);
  frontWainscot.position.set(0, L.footH + L.plinthCoreH * 0.5, L.plinthCoreD * 0.5 + 0.008 * S);
  const rearWainscot = makeMesh('plinth_wainscot_rear', wainscotGeo, matWood);
  rearWainscot.rotation.y = Math.PI;
  rearWainscot.position.set(0, L.footH + L.plinthCoreH * 0.5, -L.plinthCoreD * 0.5 - 0.008 * S);
  animGroup.add(frontWainscot, rearWainscot);
  wainscotGeo.dispose();

  const capGeo = makeRoundedBox(L.plinthCoreW + 0.06 * S, L.capH, L.plinthCoreD + 0.06 * S, 0.012 * S, 2, smooth);
  const capSlab = markNamedPart(makeMesh('plinth_marble_cap', capGeo, matMarble));
  capSlab.position.set(0, L.footH + L.plinthCoreH + L.capH * 0.5, 0);
  animGroup.add(capSlab);
  plinthMeshes.push(capSlab);
  capGeo.dispose();

  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.plinthCoreH - 0.02 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const guard = makeMesh(`plinth_corner_guard_${tag}`, cornerGuardGeo, matBrass);
      guard.position.set(sx * (L.plinthCoreW * 0.5 - 0.010 * S), L.footH + L.plinthCoreH * 0.5, sz * (L.plinthCoreD * 0.5 - 0.010 * S));
      animGroup.add(guard);

      const rivet = makeMesh(`plinth_corner_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.plinthCoreW * 0.5 - 0.008 * S), L.footH + L.plinthCoreH * 0.80, sz * (L.plinthCoreD * 0.5 + 0.014 * S));
      animGroup.add(rivet);
    }
  }
  cornerGuardGeo.dispose();
  rivetGeo.dispose();

  // Front curator brass plaque (mounted strictly proud of front wainscoting)
  const plaqueW = 0.34 * S;
  const plaqueH = 0.115 * S;
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.018 * S, 0.005 * S, 1, 2.8));
  const plaqueFrame = markNamedPart(makeMesh('plinth_curator_plaque', plaqueFrameGeo, matBrass));
  mountOnBounds(plaqueFrame, frontWainscot, '+z', 0.002 * S, [hasBrochurePocket ? -0.15 * S : 0, 0.012 * S, 0], animGroup);
  plaqueFrameGeo.dispose();

  mountSurfaceDecal('plinth_plaque_face', plaqueFrame, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.82], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear service inspection plate & museum serial badge (back_34 polish)
  const rearBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.08 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const rearBadge = makeMesh('plinth_rear_badge', rearBadgeGeo, matIron);
  mountOnBounds(rearBadge, rearWainscot, '-z', 0.002 * S, [0, 0.01 * S, 0], animGroup);
  rearBadgeGeo.dispose();

  // 2. Twin Turned Brass Uprights, Finials & Crossbars
  const postLen = L.topBarY - L.plinthTopY + 0.06 * S;
  const postProfile = [
    [0, 0],
    [L.rPost * 2.15, 0],
    [L.rPost * 2.05, 0.028 * S],
    [L.rPost * 1.50, 0.062 * S],
    [L.rPost * 1.15, 0.095 * S],
    [L.rPost, 0.14 * S],
    [L.rPost * 1.25, postLen * 0.48],
    [L.rPost * 1.32, postLen * 0.50],
    [L.rPost * 1.25, postLen * 0.52],
    [L.rPost, postLen - 0.12 * S],
    [L.rPost * 1.35, postLen - 0.06 * S],
    [L.rPost * 1.10, postLen],
    [0, postLen]
  ];
  const postGeo = makeLatheProfile(postProfile, 14);
  const finialGeo = makeLatheProfile([
    [0, 0],
    [L.rPost * 1.20, 0.008 * S],
    [L.rPost * 0.85, 0.026 * S],
    [L.rPost * 1.55, 0.062 * S],
    [L.rPost * 1.45, 0.092 * S],
    [L.rPost * 0.55, 0.118 * S],
    [0.004 * S, 0.142 * S],
    [0, 0.146 * S]
  ], 14);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postHalfX;
    const post = markNamedPart(makeMesh(`banner_post_${tag}`, postGeo, matBrass));
    post.position.set(px, L.plinthTopY - 0.018 * S, 0);
    animGroup.add(post);

    const finial = markNamedPart(makeMesh(`banner_finial_${tag}`, finialGeo, matBrass));
    finial.position.set(px, L.plinthTopY - 0.022 * S + postLen, 0);
    animGroup.add(finial);

    // Rear angled stabilizing brace from plinth back to upright post (back_34 detail)
    makeStrutBetween(
      `banner_rear_brace_${tag}`,
      [px, L.plinthTopY - 0.008 * S, -L.plinthCoreD * 0.38],
      [px, L.plinthTopY + 0.34 * S, -L.rPost * 0.4],
      0.011 * S,
      matIron,
      { parent: animGroup, embed: 0.016 * S }
    );
  }
  postGeo.dispose();
  finialGeo.dispose();

  const barSpan = L.postHalfX * 2 + 0.14 * S;
  const topBarGeo = makeLatheProfile([
    [0, -barSpan * 0.5],
    [L.rBar * 1.45, -barSpan * 0.5 + 0.015 * S],
    [L.rBar * 1.35, -barSpan * 0.5 + 0.036 * S],
    [L.rBar, -barSpan * 0.5 + 0.052 * S],
    [L.rBar, barSpan * 0.5 - 0.052 * S],
    [L.rBar * 1.35, barSpan * 0.5 - 0.036 * S],
    [L.rBar * 1.45, barSpan * 0.5 - 0.015 * S],
    [0, barSpan * 0.5]
  ], 12);
  const topBar = markNamedPart(makeMesh('banner_top_crossbar', topBarGeo, matBrass));
  topBar.rotation.z = -Math.PI * 0.5;
  topBar.position.set(0, L.topBarY, 0);
  animGroup.add(topBar);
  topBarGeo.dispose();

  const botBarSpan = L.clothW + 0.06 * S;
  const botBarGeo = makeLatheProfile([
    [0, -botBarSpan * 0.5],
    [L.rBar * 1.20, -botBarSpan * 0.5 + 0.012 * S],
    [L.rBar * 0.85, -botBarSpan * 0.5 + 0.028 * S],
    [L.rBar * 0.85, botBarSpan * 0.5 - 0.028 * S],
    [L.rBar * 1.20, botBarSpan * 0.5 - 0.012 * S],
    [0, botBarSpan * 0.5]
  ], 12);
  const botBar = markNamedPart(makeMesh('banner_bottom_bar', botBarGeo, matBrass));
  botBar.rotation.z = -Math.PI * 0.5;
  botBar.position.set(0, L.botBarY, 0);
  animGroup.add(botBar);
  botBarGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `banner_tension_link_${tag}`,
      [sx * (botBarSpan * 0.5 - 0.01 * S), L.botBarY, 0],
      [sx * L.postHalfX, L.botBarY, 0],
      0.008 * S,
      matIron,
      { parent: animGroup, embed: 0.012 * S }
    );
  }

  // Hanging brass curtain rings & velvet header tabs
  const ringGeo = new THREE.TorusGeometry(L.rBar * 1.48, 0.0055 * S, 8, 12);
  const tabGeo = makeRoundedBox(0.032 * S, 0.048 * S, 0.020 * S, 0.006 * S, 1, 2.4);
  const ringCount = 5;
  for (let i = 0; i < ringCount; i++) {
    const frac = ringCount > 1 ? i / (ringCount - 1) : 0.5;
    const rx = (frac - 0.5) * (L.clothW - 0.08 * S);
    const ring = makeMesh(`banner_hang_ring_${i + 1}`, ringGeo, matBrass);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(rx, L.topBarY, 0);
    const tab = makeMesh(`banner_hang_tab_${i + 1}`, tabGeo, matCloth);
    tab.position.set(rx, L.topBarY - 0.028 * S, 0);
    animGroup.add(ring, tab);
  }
  ringGeo.dispose();
  tabGeo.dispose();

  // 3. Skinned Exhibition Banner Cloth (flag_banner_pivot -> flag_banner_1..4_bone)
  const flagPivot = markNamedPart(makeBonePivot('flag_banner_pivot', animGroup, [0, L.topBarY - 0.032 * S, 0], {
    role: 'cloth_chain',
    kind: 'skinned_bone',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-12, 12], z: [-6, 6] }
  }));

  const clothGeo = makeSubdividedSheet(L.clothW, L.clothH, 0.012 * S, {
    segX: 8,
    segY: 14,
    topWidthRatio: 1.0,
    bottomWidthRatio: 0.985,
    curveZ: 0.012 * S,
    pleatAmp: 0.007 * S,
    pleatCount: 2.5,
    centered: false
  });
  clothGeo.computeBoundingBox();
  if (clothGeo.boundingBox) {
    clothGeo.translate(0, -clothGeo.boundingBox.max.y, 0);
  }

  const clothRig = bindAutoSkinByAxis('flag_banner_cloth', clothGeo, matBannerGraphic, {
    boneCount: 4,
    bonePrefix: 'flag_banner',
    axis: 'y',
    invert: true,
    pinRoot: true,
    parent: flagPivot,
    shadow: true
  });
  clothRig.mesh.receiveShadow = false;
  markNamedPart(clothRig.mesh);
  clothGeo.dispose();

  for (let i = 0; i < clothRig.bones.length; i++) {
    registerJoint(clothRig.bones[i], {
      role: 'cloth_chain',
      kind: 'skinned_bone',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-14, 14], z: [-8, 8] }
    });
  }

  // Velvet bottom fringe hem & twin decorative side tassels
  const hemFringeGeo = makeRoundedBox(L.clothW + 0.008 * S, 0.034 * S, 0.022 * S, 0.006 * S, 1, 2.5);
  const hemFringe = makeMesh('banner_bottom_fringe', hemFringeGeo, matTrimCord);
  hemFringe.position.set(0, L.botBarY - 0.024 * S, 0);
  animGroup.add(hemFringe);
  hemFringeGeo.dispose();

  const tasselGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0.010 * S],
    [0.016 * S, 0.058 * S],
    [0.010 * S, 0.078 * S],
    [0.014 * S, 0.094 * S],
    [0.006 * S, 0.112 * S],
    [0, 0.116 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const tassel = makeMesh(`banner_tassel_${tag}`, tasselGeo, matTrimCord);
    tassel.position.set(sx * (botBarSpan * 0.5 - 0.018 * S), L.botBarY - 0.118 * S, 0);
    tassel.rotation.z = sx * (0.04 + (rand() - 0.5) * 0.04);
    animGroup.add(tassel);
  }
  tasselGeo.dispose();

  // 4. Structure Knob 1: Twin Overhead Gallery Picture-Light Crown
  if (hasSpotlightCrown) {
    const lampArmPtsL = [
      [0, 0, 0],
      [0, 0.085 * S, 0.04 * S],
      [0, 0.105 * S, 0.15 * S],
      [0, 0.072 * S, 0.24 * S]
    ];
    const lampArmGeo = makeTaperedTube(lampArmPtsL, [0.011 * S, 0.010 * S, 0.009 * S, 0.008 * S], 14, 8);
    const shadeW = 0.17 * S;
    const shadeGeo = makeLatheProfile([
      [0, -shadeW * 0.5],
      [0.024 * S, -shadeW * 0.5 + 0.010 * S],
      [0.024 * S, shadeW * 0.5 - 0.010 * S],
      [0, shadeW * 0.5]
    ], 12);
    const bulbGeo = makeRoundedBox(shadeW * 0.80, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.4);
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.048 * S, 0.048 * S, 0.008 * S, 1, 2.6));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const lx = sx * 0.20 * S;
      const clampBracket = makeMesh(`spotlight_clamp_${tag}`, clampGeo, matBrass);
      clampBracket.position.set(lx, L.topBarY, 0);
      animGroup.add(clampBracket);

      const arm = markNamedPart(makeMesh(`spotlight_arm_${tag}`, lampArmGeo, matBrass));
      arm.position.set(lx, L.topBarY, 0);
      animGroup.add(arm);

      const shade = markNamedPart(makeMesh(`spotlight_shade_${tag}`, shadeGeo, matBrass));
      shade.rotation.z = -Math.PI * 0.5;
      shade.position.set(lx, L.topBarY + 0.068 * S, 0.24 * S);
      animGroup.add(shade);

      const bulb = makeMesh(`spotlight_bulb_${tag}`, bulbGeo, matGlow, false);
      bulb.position.set(lx, L.topBarY + 0.046 * S, 0.236 * S);
      bulb.rotation.x = 0.35;
      animGroup.add(bulb);
    }
    lampArmGeo.dispose();
    shadeGeo.dispose();
    bulbGeo.dispose();
    clampGeo.dispose();

    // Rear power conduit neatly clipped along right upright post into plinth
    makeStrutBetween(
      'spotlight_rear_conduit',
      [-L.postHalfX, L.topBarY, -L.rPost * 1.15],
      [-L.postHalfX, L.plinthTopY - 0.015 * S, -L.rPost * 1.15],
      0.0055 * S,
      matIron,
      { parent: animGroup, embed: 0.012 * S }
    );
  }

  // 5. Structure Knob 2: Front Exhibition Brochure Pocket & Fanned Pamphlets
  if (hasBrochurePocket) {
    const caddyW = 0.22 * S;
    const caddyH = 0.16 * S;
    const caddyD = 0.075 * S;
    const caddyX = 0.20 * S;
    const caddyGeo = makeRecessedPanel(caddyW, caddyH, caddyD, 0.016 * S, caddyH * 0.78, 0.005 * S, { upAxis: '+y' });
    const caddy = markNamedPart(makeMesh('brochure_caddy_box', caddyGeo, matWood));
    mountOnBounds(caddy, frontWainscot, '+z', 0.004 * S, [caddyX, -0.012 * S, 0], animGroup);
    caddyGeo.dispose();

    const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(caddyW + 0.012 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.6));
    const lip = makeMesh('brochure_caddy_lip', lipGeo, matBrass);
    lip.position.set(caddy.position.x, caddy.position.y + caddyH * 0.42, caddy.position.z + caddyD * 0.5 + 0.004 * S);
    animGroup.add(lip);
    lipGeo.dispose();

    const matPaperA = makeMat('mat_brochure_a', 'primary_surface', { color: pal.paperA, roughness: 0.80, metalness: 0.0 });
    const matPaperB = makeMat('mat_brochure_b', 'cloth_accent', { color: pal.paperB, roughness: 0.76, metalness: 0.02 });
    const matPaperC = makeMat('mat_brochure_c', 'secondary_trim', { color: pal.paperC, roughness: 0.74, metalness: 0.04 });
    const flyerGeo = makeRoundedBox(0.088 * S, 0.165 * S, 0.009 * S, 0.002 * S, 1, 2.4);
    const flyers = [
      { name: 'brochure_flyer_1', dx: -0.036 * S, dy: 0.042 * S, dz: -0.012 * S, rz: 0.06, mat: matPaperA },
      { name: 'brochure_flyer_2', dx: 0.002 * S, dy: 0.052 * S, dz: 0.002 * S, rz: -0.02, mat: matPaperB },
      { name: 'brochure_flyer_3', dx: 0.038 * S, dy: 0.038 * S, dz: 0.014 * S, rz: -0.07, mat: matPaperC }
    ];
    for (const f of flyers) {
      const flyer = makeMesh(f.name, flyerGeo, f.mat);
      flyer.position.set(caddy.position.x + f.dx, caddy.position.y + f.dy, caddy.position.z + f.dz);
      flyer.rotation.set(0.08, 0, f.rz);
      animGroup.add(flyer);
    }
    flyerGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.45 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.plinthTopY, L.plinthD * 0.30], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('wall_mount', animGroup, [0, L.topBarY, L.rBar + 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(plinthMeshes, {
    name: 'col_banner_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_banner_frame',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plinthTopY + (L.totalH - L.plinthTopY) * 0.5, 0],
    halfExtents: [L.postHalfX + 0.05 * S, (L.totalH - L.plinthTopY) * 0.5, 0.10 * S],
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