// Asset: amusement_park_flag | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Blueprint: Tiered vinyl-chibi carnival plinth, tapered painted pole, halyard cleat, brass yardarm, skinned banners & marquee lights.
// Rig: static_diorama (anim_root -> beacon_core + flag_main/flag_side skinned sheets).

export const meta = {
  id: 'amusement_park_flag',
  name: 'Amusement Park Flag',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'wayfinding_landmark', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['amusement_park', 'carnival', 'flag', 'banner', 'signage', 'fairground', 'festive'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex above starburst finial for celebratory VFX or floating markers',
    wall_mount: 'Front medallion mount on flagpole shaft for wayfinding badges or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'carnival_red',
      options: ['carnival_red', 'starlight_blue', 'emerald_fair']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.3,
      min: 2.6,
      max: 4.0,
      step: 0.1
    },
    bannerCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 2,
      step: 1
    },
    hasFestiveLights: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Grand Carnival Twin Banner',
      values: { colorway: 'carnival_red', accentColor: '', poleHeight: 3.3, bannerCount: 2, hasFestiveLights: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pathway Pennant',
      values: { colorway: 'emerald_fair', accentColor: '', poleHeight: 2.6, bannerCount: 1, hasFestiveLights: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Main Plaza Ceremonial Mast',
      values: { colorway: 'starlight_blue', accentColor: '', poleHeight: 4.0, bannerCount: 2, hasFestiveLights: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Starlight Night Parade Flag',
      values: { colorway: 'starlight_blue', accentColor: '#FF9E2C', poleHeight: 3.4, bannerCount: 2, hasFestiveLights: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Single Banner Midway Pole',
      values: { colorway: 'carnival_red', accentColor: '#00E5FF', poleHeight: 3.1, bannerCount: 1, hasFestiveLights: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'carnival_ticket_booth',
    'festive_string_light_post',
    'amusement_park_wayfinding_sign',
    'carnival_balloon_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSubdividedSheet, makeStrutBetween,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['carnival_red', 'starlight_blue', 'emerald_fair'], 'carnival_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 2.6, 4.0, 3.3);
  const bannerCount = clampInt(options.bannerCount, 1, 2, 2);
  const hasFestiveLights = options.hasFestiveLights !== undefined ? Boolean(options.hasFestiveLights) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, poleHeight, bannerCount, hasFestiveLights, nightMode, scale: scaleVal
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
    carnival_red:   { pole: '#FFF6E5', flagA: '#C93B4B', flagB: '#2F6FD6', stone: '#7A828E', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C' },
    starlight_blue: { pole: '#EEF5FB', flagA: '#2F6FD6', flagB: '#C93B4B', stone: '#6E7886', iron: '#323B48', brass: '#E2B659', glow: '#00E5FF' },
    emerald_fair:   { pole: '#FFF6E5', flagA: '#3B8C5A', flagB: '#D97B29', stone: '#7E847C', iron: '#3A423E', brass: '#D4A24C', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.carnival_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = poleHeight * S;
  const plinthH = 0.24 * S;
  const rPlinthBot = 0.34 * S;
  const rPlinthTop = 0.23 * S;
  const pedestalH = 0.42 * S;
  const rPoleBot = 0.068 * S;
  const rPoleMid = 0.056 * S;
  const rPoleTop = 0.044 * S;
  const yardarmY = totalH - 0.36 * S;
  const rYardarm = 0.024 * S;
  const bannerW = 0.46 * S;
  const bannerH = clamp(totalH * 0.36, 0.92 * S, 1.48 * S, 1.18 * S);
  const yardarmHalfL = bannerCount === 2 ? (bannerW + 0.22 * S) : (bannerW + 0.24 * S);
  const yardarmLeftX = bannerCount === 2 ? -yardarmHalfL : -0.14 * S;
  const yardarmRightX = yardarmHalfL;
  const plaqueY = Math.min(plinthH + pedestalH + 0.68 * S, yardarmY - bannerH - 0.22 * S);
  const rPlaque = 0.145 * S;
  const finialBaseY = totalH - 0.04 * S;
  const finialTopY = totalH + 0.38 * S;

  const L = strictLayout({
    S, totalH, plinthH, rPlinthBot, rPlinthTop, pedestalH,
    rPoleBot, rPoleMid, rPoleTop, yardarmY, rYardarm,
    bannerW, bannerH, yardarmHalfL, yardarmLeftX, yardarmRightX,
    plaqueY, rPlaque, finialBaseY, finialTopY,
    bannerCount, hasFestiveLights
  });

  const matStone = makeMat('mat_flag_plinth', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matPole = makeMat('mat_flag_pole', 'primary_surface', {
    color: pal.pole, roughness: 0.44, metalness: 0.06
  });
  const matIron = makeMat('mat_flag_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_flag_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matFlagA = makeMat('mat_flag_cloth_a', 'cloth_accent', {
    color: pal.flagA, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matFlagB = makeMat('mat_flag_cloth_b', 'cloth_accent', {
    color: pal.flagB, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matRope = makeMat('mat_flag_rope', 'wood_natural', {
    color: '#D8C39E', roughness: 0.82, metalness: 0.01
  });
  const matGlow = makeMat('mat_flag_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.carnival_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_flag_plinth) matByName.mat_flag_plinth.color.set(p.stone);
    if (matByName.mat_flag_pole) matByName.mat_flag_pole.color.set(p.pole);
    if (matByName.mat_flag_iron) matByName.mat_flag_iron.color.set(p.iron);
    if (matByName.mat_flag_brass) matByName.mat_flag_brass.color.set(p.brass);
    if (matByName.mat_flag_cloth_a) matByName.mat_flag_cloth_a.color.set(p.flagA);
    if (matByName.mat_flag_cloth_b) matByName.mat_flag_cloth_b.color.set(p.flagB);
    if (matByName.mat_flag_glow) {
      matByName.mat_flag_glow.color.set(gHex);
      setDayEmissive(matByName.mat_flag_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_flag_glow, gHex, 1.45);
    }
  });

  // 1. Tiered Carnival Plinth & Cast-Iron Pedestal Base
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, 0.08 * S],
    [L.rPlinthBot * 0.90, 0.12 * S],
    [L.rPlinthTop * 1.06, 0.14 * S],
    [L.rPlinthTop, L.plinthH],
    [0, L.plinthH]
  ], 8));
  const plinthMesh = markNamedPart(makeMesh('flag_plinth_base', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.012 * S],
    [L.rPlinthTop * 0.84, L.plinthH - 0.012 * S],
    [L.rPlinthTop * 0.84, L.plinthH + 0.042 * S],
    [L.rPlinthTop * 0.64, L.plinthH + 0.068 * S],
    [0, L.plinthH + 0.068 * S]
  ], 12));
  const flangeMesh = markNamedPart(makeMesh('flag_base_flange', flangeGeo, matIron));
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rBolt = L.rPlinthTop * 0.72;
    const bolt = makeMesh(`flag_base_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(ang) * rBolt, L.plinthH + 0.042 * S, Math.sin(ang) * rBolt);
    bolt.scale.set(1, 0.65, 1);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const pedStartY = L.plinthH + 0.05 * S;
  const pedEndY = pedStartY + L.pedestalH;
  const pedestalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, pedStartY],
    [L.rPoleBot * 1.72, pedStartY],
    [L.rPoleBot * 1.56, pedStartY + L.pedestalH * 0.30],
    [L.rPoleBot * 1.32, pedStartY + L.pedestalH * 0.72],
    [L.rPoleBot * 1.44, pedStartY + L.pedestalH * 0.86],
    [L.rPoleBot * 1.15, pedEndY],
    [0, pedEndY]
  ], 12));
  const pedestalMesh = markNamedPart(makeMesh('flag_pedestal_sleeve', pedestalGeo, matIron));
  animGroup.add(pedestalMesh);
  pedestalGeo.dispose();

  // 2. Tapered Flagpole Shaft & Carnival Accent Rings
  const poleGeo = makeLatheProfile([
    [0, pedEndY - 0.03 * S],
    [L.rPoleBot, pedEndY - 0.03 * S],
    [L.rPoleMid, (pedEndY + L.totalH) * 0.5],
    [L.rPoleTop, L.totalH],
    [0, L.totalH]
  ], 14);
  const poleMesh = markNamedPart(makeMesh('flag_pole_shaft', poleGeo, matPole));
  animGroup.add(poleMesh);
  poleGeo.dispose();

  const ringFracList = [0.34, 0.58, 0.80];
  for (let i = 0; i < ringFracList.length; i++) {
    const ry = pedEndY + (L.totalH - pedEndY) * ringFracList[i];
    const rAtY = L.rPoleBot + (L.rPoleTop - L.rPoleBot) * ringFracList[i];
    const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.022 * S],
      [rAtY + 0.014 * S, -0.022 * S],
      [rAtY + 0.018 * S, 0],
      [rAtY + 0.014 * S, 0.022 * S],
      [0, 0.022 * S]
    ], 12));
    const ringMesh = makeMesh(`flag_pole_ring_${i + 1}`, ringGeo, i % 2 === 0 ? matBrass : matFlagA);
    ringMesh.position.set(0, ry, 0);
    animGroup.add(ringMesh);
    ringGeo.dispose();
  }

  // 3. Asymmetric Halyard Cleat & Rope Cord (-X side)
  const cleatY = pedEndY + 0.48 * S;
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.14 * S, 0.032 * S, 0.008 * S, 1, 2.4));
  const cleatMesh = markNamedPart(makeMesh('flag_halyard_cleat', cleatGeo, matBrass));
  cleatMesh.position.set(-(L.rPoleBot + 0.012 * S), cleatY, 0);
  animGroup.add(cleatMesh);
  cleatGeo.dispose();

  const ropeGeo = makeTaperedTube([
    [-(L.rPoleBot + 0.024 * S), cleatY, 0.006 * S],
    [-(L.rPoleMid + 0.026 * S), (cleatY + L.yardarmY) * 0.5, 0.012 * S],
    [-(L.rPoleTop + 0.020 * S), L.yardarmY - 0.015 * S, 0.006 * S]
  ], 0.0085 * S, 10, 6);
  const ropeMesh = makeMesh('flag_halyard_rope', ropeGeo, matRope);
  animGroup.add(ropeMesh);
  ropeGeo.dispose();

  // 4. Front & Back Carnival Crest Medallion Plaque + Circular Decal
  const plaqueMountGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.024 * S],
    [L.rPlaque * 1.06, -0.024 * S],
    [L.rPlaque * 1.12, 0],
    [L.rPlaque * 1.04, 0.024 * S],
    [0, 0.024 * S]
  ], 16));
  const plaqueMesh = markNamedPart(makeMesh('flag_crest_plaque', plaqueMountGeo, matBrass));
  plaqueMesh.rotation.x = Math.PI / 2;
  plaqueMesh.position.set(0, L.plaqueY, 0);
  animGroup.add(plaqueMesh);
  plaqueMountGeo.dispose();

  const plaqueRimGeo = makeRoundedBox(L.rPlaque * 0.42, L.rPlaque * 0.42, L.rPoleMid * 2.25, 0.010 * S, 1, 2.4);
  const plaqueCollar = makeMesh('flag_plaque_collar', plaqueRimGeo, matIron);
  plaqueCollar.position.set(0, L.plaqueY, 0);
  animGroup.add(plaqueCollar);
  plaqueRimGeo.dispose();

  const frontDiscGeo = new THREE.CylinderGeometry(L.rPlaque * 0.96, L.rPlaque * 0.96, 0.022 * S, 16);
  const frontDisc = makeMesh('flag_crest_disc_front', frontDiscGeo, matPole);
  frontDisc.rotation.x = Math.PI / 2;
  frontDisc.position.set(0, L.plaqueY, L.rPoleMid + 0.016 * S);
  animGroup.add(frontDisc);

  const backDisc = makeMesh('flag_crest_disc_back', frontDiscGeo, matPole);
  backDisc.rotation.x = Math.PI / 2;
  backDisc.position.set(0, L.plaqueY, -(L.rPoleMid + 0.016 * S));
  animGroup.add(backDisc);
  frontDiscGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_flag_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.48;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    // Carnival starburst rays
    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.90, 0, Math.PI * 2);
    ctx2d.clip();
    for (let i = 0; i < 12; i++) {
      ctx2d.fillStyle = i % 2 === 0 ? '#C93B4B' : '#FFF6E5';
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.arc(cx, cy, rad, (i / 12) * Math.PI * 2, ((i + 1) / 12) * Math.PI * 2);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.restore();

    // Inner gold ring & navy badge center
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.58, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();

    // 5-point star
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? rad * 0.30 : rad * 0.13;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      const px = cx + Math.cos(a) * r;
      const py = cy - rad * 0.08 + Math.sin(a) * r;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FUN FAIR', cx, cy + rad * 0.36, w * 0.52);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.08 });

  const decalDiam = L.rPlaque * 1.72;
  mountSurfaceDecal('flag_crest_decal_front', frontDisc, matCrestDecal, [decalDiam, decalDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('flag_crest_decal_back', backDisc, matCrestDecal, [decalDiam, decalDiam], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Yardarm Crossbar, Structural Struts & Endcap Finials
  const topCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.yardarmY - 0.055 * S],
    [L.rPoleTop * 1.48, L.yardarmY - 0.055 * S],
    [L.rPoleTop * 1.56, L.yardarmY],
    [L.rPoleTop * 1.42, L.yardarmY + 0.055 * S],
    [0, L.yardarmY + 0.055 * S]
  ], 12));
  const topCollar = markNamedPart(makeMesh('flag_top_collar', topCollarGeo, matIron));
  animGroup.add(topCollar);
  topCollarGeo.dispose();

  const yardarmSpan = L.yardarmRightX - L.yardarmLeftX;
  const yardarmCenterX = (L.yardarmRightX + L.yardarmLeftX) * 0.5;
  const yardarmGeo = makeLatheProfile([
    [0, -yardarmSpan * 0.5],
    [L.rYardarm, -yardarmSpan * 0.5],
    [L.rYardarm * 1.08, 0],
    [L.rYardarm, yardarmSpan * 0.5],
    [0, yardarmSpan * 0.5]
  ], 10);
  const yardarmMesh = markNamedPart(makeMesh('flag_yardarm_bar', yardarmGeo, matIron));
  yardarmMesh.rotation.z = -Math.PI / 2;
  yardarmMesh.position.set(yardarmCenterX, L.yardarmY, 0);
  animGroup.add(yardarmMesh);
  yardarmGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.015 * S],
    [L.rYardarm * 1.35, -0.015 * S],
    [L.rYardarm * 1.65, 0.025 * S],
    [L.rYardarm * 0.85, 0.068 * S],
    [0, 0.085 * S]
  ], 10));
  const endCapR = makeMesh('flag_yardarm_cap_r', endCapGeo, matBrass);
  endCapR.rotation.z = -Math.PI / 2;
  endCapR.position.set(L.yardarmRightX, L.yardarmY, 0);
  animGroup.add(endCapR);

  const endCapL = makeMesh('flag_yardarm_cap_l', endCapGeo, matBrass);
  endCapL.rotation.z = Math.PI / 2;
  endCapL.position.set(L.yardarmLeftX, L.yardarmY, 0);
  animGroup.add(endCapL);
  endCapGeo.dispose();

  // Diagonal support struts bridging pole to yardarm
  makeStrutBetween(
    'flag_yardarm_strut_r',
    [0, L.yardarmY - 0.24 * S, 0],
    [L.yardarmRightX * 0.52, L.yardarmY, 0],
    0.015 * S,
    matBrass,
    { embed: 0.018 * S, parent: animGroup }
  );
  if (L.bannerCount === 2) {
    makeStrutBetween(
      'flag_yardarm_strut_l',
      [0, L.yardarmY - 0.24 * S, 0],
      [L.yardarmLeftX * 0.52, L.yardarmY, 0],
      0.015 * S,
      matBrass,
      { embed: 0.018 * S, parent: animGroup }
    );
  }

  // 6. Apex Starburst Finial & Beacon Core Pivot
  const beaconPivot = markNamedPart(mountPivotAtLocal('beacon_core', animGroup, [0, L.finialBaseY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const finialOrbGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPoleTop * 1.40, 0],
    [L.rPoleTop * 1.95, 0.065 * S],
    [L.rPoleTop * 1.25, 0.125 * S],
    [L.rPoleTop * 0.72, 0.165 * S],
    [0, 0.175 * S]
  ], 12));
  const finialOrb = makeMesh('flag_finial_orb', finialOrbGeo, matBrass);
  beaconPivot.add(finialOrb);
  finialOrbGeo.dispose();

  const starPts = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? 0.145 * S : 0.062 * S;
    const a = (i * Math.PI) / 5 + Math.PI / 2;
    starPts.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.036 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const starMesh = markNamedPart(makeMesh('flag_finial_star', starGeo, matBrass));
  starMesh.position.set(0, 0.275 * S, 0);
  beaconPivot.add(starMesh);
  starGeo.dispose();

  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
  const coreGem = makeMesh('flag_finial_core_gem', coreGemGeo, matGlow, false);
  coreGem.position.set(0, 0.275 * S, 0);
  coreGem.scale.set(1, 1, 0.85);
  beaconPivot.add(coreGem);
  coreGemGeo.dispose();

  // 7. Skinned Flowing Carnival Banners (1 or 2 based on bannerCount)
  const bannerConfigs = L.bannerCount === 2
    ? [
        { tag: 'main', centerX: L.yardarmRightX - L.bannerW * 0.5 - 0.055 * S, mat: matFlagA, curveDir: 1 },
        { tag: 'side', centerX: L.yardarmLeftX + L.bannerW * 0.5 + 0.055 * S, mat: matFlagB, curveDir: -1 }
      ]
    : [
        { tag: 'main', centerX: L.yardarmRightX - L.bannerW * 0.5 - 0.055 * S, mat: matFlagA, curveDir: 1 }
      ];

  const grommetGeo = new THREE.TorusGeometry(L.rYardarm * 1.42, 0.009 * S, 8, 12);
  const hemBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bannerW * 0.72, 0.024 * S, 0.026 * S, 0.006 * S, 1, 2.4));
  const tasselGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.095 * S],
    [0.022 * S, -0.082 * S],
    [0.015 * S, -0.024 * S],
    [0.024 * S, 0],
    [0, 0.012 * S]
  ], 10));

  for (const cfg of bannerConfigs) {
    const flagPivot = markNamedPart(mountPivotAtLocal(`flag_${cfg.tag}_pivot`, animGroup, [cfg.centerX, L.yardarmY - L.rYardarm * 1.25, 0], {
      role: 'cloth_flag',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-25, 25], z: [-15, 15] }
    }));

    // Brass hanging rings connecting yardarm to banner top edge
    for (const [rIdx, rx] of [[1, -L.bannerW * 0.36], [2, 0], [3, L.bannerW * 0.36]]) {
      const ring = makeMesh(`flag_${cfg.tag}_ring_${rIdx}`, grommetGeo, matBrass);
      ring.rotation.y = Math.PI / 2;
      ring.position.set(rx, L.rYardarm * 1.25, 0);
      flagPivot.add(ring);
    }

    const headerBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bannerW + 0.024 * S, 0.032 * S, 0.030 * S, 0.008 * S, 1, 2.4));
    const headerBar = makeMesh(`flag_${cfg.tag}_header`, headerBarGeo, matBrass);
    headerBar.position.set(0, -0.008 * S, 0);
    flagPivot.add(headerBar);
    headerBarGeo.dispose();

    const sheetGeo = makeSubdividedSheet(L.bannerW, L.bannerH, 0.016 * S, {
      segX: 6,
      segY: 10,
      topWidthRatio: 1.0,
      bottomWidthRatio: 0.70,
      curveZ: 0.065 * S * cfg.curveDir,
      pleatAmp: 0.014 * S,
      pleatCount: 2,
      centered: false
    });
    const flagRig = bindAutoSkinByAxis(`flag_${cfg.tag}_sheet`, sheetGeo, cfg.mat, {
      boneCount: 4,
      bonePrefix: `flag_${cfg.tag}`,
      axis: 'y',
      invert: true,
      pinRoot: true,
      parent: flagPivot
    });
    sheetGeo.dispose();

    // Weighted brass hem bar & central tassel mounted on tipBone so it moves with wind sway
    const hemBar = makeMesh(`flag_${cfg.tag}_hem_bar`, hemBarGeo, matBrass);
    hemBar.position.set(flagRig.tipLocalPos[0], flagRig.tipLocalPos[1], flagRig.tipLocalPos[2]);
    flagRig.tipBone.add(hemBar);

    const tassel = makeMesh(`flag_${cfg.tag}_tassel`, tasselGeo, matBrass);
    tassel.position.set(flagRig.tipLocalPos[0], flagRig.tipLocalPos[1] - 0.012 * S, flagRig.tipLocalPos[2]);
    flagRig.tipBone.add(tassel);
  }
  grommetGeo.dispose();
  hemBarGeo.dispose();
  tasselGeo.dispose();

  // 8. Optional Festive Marquee Lights (hasFestiveLights)
  if (L.hasFestiveLights) {
    const bulbSocketGeo = new THREE.CylinderGeometry(0.018 * S, 0.014 * S, 0.026 * S, 8);
    const bulbGeo = new THREE.SphereGeometry(0.032 * S, 10, 8);
    const bulbCount = L.bannerCount === 2 ? 5 : 3;

    for (let i = 0; i < bulbCount; i++) {
      const t = bulbCount === 1 ? 0.5 : i / (bulbCount - 1);
      const bx = L.yardarmLeftX + 0.08 * S + (L.yardarmRightX - L.yardarmLeftX - 0.16 * S) * t;
      const by = L.yardarmY + L.rYardarm + 0.014 * S;

      const sock = makeMesh(`flag_light_socket_${i + 1}`, bulbSocketGeo, matIron);
      sock.position.set(bx, by, 0);
      animGroup.add(sock);

      const bulb = makeMesh(`flag_marquee_bulb_${i + 1}`, bulbGeo, matGlow, false);
      bulb.position.set(bx, by + 0.032 * S, 0);
      animGroup.add(bulb);
    }

    // Accent halo bulbs flanking the front medallion plaque
    for (const [bTag, sx] of [['l', 1], ['r', -1]]) {
      const sideSock = makeMesh(`flag_plaque_lamp_sock_${bTag}`, bulbSocketGeo, matBrass);
      sideSock.rotation.z = sx * (Math.PI / 2);
      sideSock.position.set(sx * (L.rPlaque * 1.12), L.plaqueY, 0);
      animGroup.add(sideSock);

      const sideBulb = makeMesh(`flag_plaque_lamp_bulb_${bTag}`, bulbGeo, matGlow, false);
      sideBulb.scale.setScalar(0.82);
      sideBulb.position.set(sx * (L.rPlaque * 1.24), L.plaqueY, 0);
      animGroup.add(sideBulb);
    }

    bulbSocketGeo.dispose();
    bulbGeo.dispose();
  }

  // 9. Sockets & Tight Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('wall_mount', animGroup, [0, L.plaqueY, L.rPoleMid + 0.042 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addCollider({
    name: 'col_flag_plinth',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.plinthH + L.pedestalH * 0.5) * 0.5, 0],
    halfExtents: [L.rPlinthBot, (L.plinthH + L.pedestalH * 0.5) * 0.5, L.rPlinthBot],
    layer: 'prop'
  });
  addCollider({
    name: 'col_flag_pole',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.totalH * 0.5, 0],
    radius: L.rPoleBot * 1.4,
    height: L.totalH,
    axis: 'y',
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