// Asset: antique_pocket_compass | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Sculpted brass explorer pocket compass with hollow recessed dial, hinged domed lid,
// 3D pivoting magnetic needle, 512px antique compass rose decal, and optional sighting fob.

export const meta = {
  id: 'antique_pocket_compass',
  name: 'Antique Pocket Compass',
  pack: 'camping_outdoor',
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
  affordances: ['placeable_floor', 'openable_container', 'navigation_instrument', 'customizable_colorway'],
  sceneTags: ['compass', 'antique', 'brass', 'navigation', 'explorer', 'vintage', 'camping', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of compass dial bezel for waypoint glow or tiny status VFX',
    top_stack: 'Top center of closed lid dome for stacking small explorer trinkets'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_brass',
      options: ['aged_brass', 'oxidized_copper', 'midnight_silver']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.18,
      min: 0.14,
      max: 0.24,
      step: 0.01
    },
    hasSightingRing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.72,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Aged Brass Explorer',
      values: { colorway: 'aged_brass', accentColor: '', caseRadius: 0.18, hasSightingRing: true, openAmount: 0.72, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Copper Pocket',
      values: { colorway: 'oxidized_copper', accentColor: '', caseRadius: 0.14, hasSightingRing: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Surveyor Compass',
      values: { colorway: 'aged_brass', accentColor: '#FF9E2C', caseRadius: 0.24, hasSightingRing: true, openAmount: 0.90, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Luminous Midnight Dial',
      values: { colorway: 'midnight_silver', accentColor: '#00E5FF', caseRadius: 0.19, hasSightingRing: true, openAmount: 0.78, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Half-Open Copper Relic',
      values: { colorway: 'oxidized_copper', accentColor: '#3FB950', caseRadius: 0.21, hasSightingRing: false, openAmount: 0.45, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'camp_brass_lantern',
    'rolled_explorer_map',
    'folding_pocket_spyglass',
    'leather_trail_canteen'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_brass', 'oxidized_copper', 'midnight_silver'], 'aged_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseRadius = clamp(options.caseRadius, 0.14, 0.24, 0.18);
  const hasSightingRing = options.hasSightingRing !== undefined ? Boolean(options.hasSightingRing) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.72);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseRadius, hasSightingRing, openAmount, nightMode, scale: scaleVal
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
    aged_brass:      { metal: '#D4A24C', bronze: '#5A4329', leather: '#5A3A22', ivory: '#F4EAD5', needle: '#C93B4B', lume: '#6BFFB8' },
    oxidized_copper: { metal: '#C2744A', bronze: '#3E5B52', leather: '#4C3321', ivory: '#EFE5CE', needle: '#B8333D', lume: '#FF9E2C' },
    midnight_silver: { metal: '#AAB6C4', bronze: '#363E4A', leather: '#2F2C33', ivory: '#EBF0F6', needle: '#D13B4F', lume: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_brass;
  const lumeHex = resolveHex(accentColor, pal.lume);

  const S = scaleVal;
  const rCase = caseRadius * S;
  const basePadH = 0.014 * S;
  const caseH = 0.068 * S;
  const caseTopY = basePadH + caseH;
  const rInnerWell = rCase * 0.80;
  const wellFloorY = caseTopY - 0.036 * S;
  const dialTopY = wellFloorY + 0.011 * S;
  const rDial = rInnerWell - 0.005 * S;
  const needleY = dialTopY + 0.013 * S;
  const lidHingeY = caseTopY + 0.002 * S;
  const lidHingeZ = -rCase - 0.008 * S;
  const lidCrownH = 0.044 * S;
  const lidEdgeH = 0.016 * S;
  const rLid = rCase * 1.015;
  const rBail = 0.044 * S;
  const crownStemLen = 0.042 * S;

  const L = strictLayout({
    S, rCase, basePadH, caseH, caseTopY, rInnerWell, wellFloorY,
    dialTopY, rDial, needleY, lidHingeY, lidHingeZ, lidCrownH, lidEdgeH,
    rLid, rBail, crownStemLen, hasSightingRing
  });

  const weatheringMode = roleProfile.weatheringPreset || 'subtle';

  const matBrass = makeMat('mat_compass_brass', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    weathering: weatheringMode, microTexture: true, microKind: 'metal', normalScale: 0.25
  });
  const matBronze = makeMat('mat_compass_bronze', 'secondary_trim', {
    color: pal.bronze, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82,
    weathering: weatheringMode, microTexture: true, microKind: 'knurled_grip', normalScale: 0.35
  });
  const matLeather = makeMat('mat_compass_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.78, metalness: 0.03,
    microTexture: true, microKind: 'leather', normalScale: 0.42
  });
  const matIvory = makeMat('mat_compass_ivory', 'stone_mineral', {
    color: pal.ivory, roughness: 0.64, metalness: 0.02
  });
  const matCrimson = makeMat('mat_compass_crimson', 'cloth_accent', {
    color: pal.needle, roughness: 0.30, metalness: 0.24
  });
  const matGlass = makeMat('mat_compass_glass', 'glass_clear', {
    color: '#AEE4F8', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false,
    side: THREE.FrontSide, renderOrder: 6, transparentLayer: 'outer'
  });
  const matLume = makeMat('mat_compass_lume', 'emissive_core', {
    color: lumeHex, roughness: 0.14, metalness: 0.12,
    emissive: lumeHex, emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: lumeHex, dayEmissiveIntensity: 0.20,
    nightEmissive: lumeHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_brass;
    const lHex = rHex(applied.accentColor, p.lume);
    if (matByName.mat_compass_brass) matByName.mat_compass_brass.color.set(p.metal);
    if (matByName.mat_compass_bronze) matByName.mat_compass_bronze.color.set(p.bronze);
    if (matByName.mat_compass_leather) matByName.mat_compass_leather.color.set(p.leather);
    if (matByName.mat_compass_ivory) matByName.mat_compass_ivory.color.set(p.ivory);
    if (matByName.mat_compass_crimson) matByName.mat_compass_crimson.color.set(p.needle);
    if (matByName.mat_compass_lume) {
      matByName.mat_compass_lume.color.set(lHex);
      setDayEmissive(matByName.mat_compass_lume, lHex, 0.20);
      setNightEmissive(matByName.mat_compass_lume, lHex, 1.35);
    }
  });

  const radialSeg = lodSeg(32, 18);

  const basePadGeo = makeLatheProfile([
    [0, 0],
    [L.rCase * 0.80, 0],
    [L.rCase * 0.86, L.basePadH * 0.45],
    [L.rCase * 0.84, L.basePadH],
    [0, L.basePadH]
  ], radialSeg);
  const basePadMesh = markNamedPart(makeMesh('compass_base_pad', basePadGeo, matLeather));
  animGroup.add(basePadMesh);
  basePadGeo.dispose();

  const caseBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.basePadH * 0.65],
    [L.rCase * 0.86, L.basePadH * 0.65],
    [L.rCase * 0.96, L.basePadH + L.caseH * 0.16],
    [L.rCase * 1.02, L.basePadH + L.caseH * 0.44],
    [L.rCase * 0.97, L.basePadH + L.caseH * 0.56],
    [L.rCase * 1.03, L.basePadH + L.caseH * 0.78],
    [L.rCase * 0.99, L.caseTopY],
    [L.rInnerWell + 0.014 * S, L.caseTopY],
    [L.rInnerWell + 0.008 * S, L.caseTopY - 0.008 * S],
    [L.rInnerWell, L.caseTopY - 0.012 * S],
    [L.rInnerWell, L.wellFloorY + 0.004 * S],
    [L.rInnerWell - 0.006 * S, L.wellFloorY],
    [0, L.wellFloorY]
  ], radialSeg));
  const caseBodyMesh = markNamedPart(makeMesh('compass_case_body', caseBodyGeo, matBrass));
  animGroup.add(caseBodyMesh);
  caseBodyGeo.dispose();

  const innerBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rInnerWell - 0.010 * S, L.wellFloorY + 0.006 * S],
    [L.rInnerWell + 0.008 * S, L.wellFloorY + 0.006 * S],
    [L.rInnerWell + 0.010 * S, L.caseTopY - 0.005 * S],
    [L.rInnerWell + 0.002 * S, L.caseTopY - 0.003 * S],
    [L.rInnerWell - 0.009 * S, L.caseTopY - 0.011 * S],
    [L.rInnerWell - 0.010 * S, L.wellFloorY + 0.006 * S]
  ], radialSeg));
  const innerBezelMesh = markNamedPart(makeMesh('compass_inner_bezel', innerBezelGeo, matBronze));
  animGroup.add(innerBezelMesh);
  innerBezelGeo.dispose();

  const dialPlateGeo = makeLatheProfile([
    [0, L.wellFloorY + 0.002 * S],
    [L.rDial, L.wellFloorY + 0.002 * S],
    [L.rDial, L.dialTopY],
    [0, L.dialTopY]
  ], radialSeg);
  const dialPlateMesh = markNamedPart(makeMesh('compass_dial_plate', dialPlateGeo, matIvory));
  animGroup.add(dialPlateMesh);
  dialPlateGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_compass_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.48;
    const bgGrad = ctx2d.createRadialGradient(cx, cy, r * 0.08, cx, cy, r);
    bgGrad.addColorStop(0, '#FCF6E6');
    bgGrad.addColorStop(0.76, '#EFE1C0');
    bgGrad.addColorStop(1, '#C9B080');
    ctx2d.fillStyle = bgGrad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#4B361E';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.94, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let deg = 0; deg < 360; deg += 5) {
      const a = (deg * Math.PI) / 180;
      const isMajor = deg % 30 === 0;
      const isMid = deg % 15 === 0;
      const r0 = r * (isMajor ? 0.78 : isMid ? 0.83 : 0.87);
      const r1 = r * 0.93;
      ctx2d.strokeStyle = isMajor ? '#3A2612' : '#6A5032';
      ctx2d.lineWidth = isMajor ? 4 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx2d.stroke();
    }

    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4 - Math.PI / 2;
      const isCard = i % 2 === 0;
      const tipR = r * (isCard ? 0.62 : 0.45);
      const midR = r * 0.16;
      const aL = a - Math.PI / 8;
      const aR = a + Math.PI / 8;

      ctx2d.fillStyle = isCard ? '#3B2816' : '#7B5C34';
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(a) * tipR, cy + Math.sin(a) * tipR);
      ctx2d.lineTo(cx + Math.cos(aR) * midR, cy + Math.sin(aR) * midR);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.fillStyle = isCard ? '#D4A24C' : '#B58940';
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(a) * tipR, cy + Math.sin(a) * tipR);
      ctx2d.lineTo(cx + Math.cos(aL) * midR, cy + Math.sin(aL) * midR);
      ctx2d.closePath();
      ctx2d.fill();
    }

    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.fillStyle = '#B82C38';
    ctx2d.fillText('N', cx, cy - r * 0.68, 48);
    ctx2d.fillStyle = '#332211';
    ctx2d.font = 'bold 36px Georgia, serif';
    ctx2d.fillText('S', cx, cy + r * 0.68, 44);
    ctx2d.fillText('E', cx + r * 0.68, cy, 44);
    ctx2d.fillText('W', cx - r * 0.68, cy, 44);
  }, { size: 512, clipCircle: true, roughness: 0.50, metalness: 0.06 });

  const dialDecalSize = L.rDial * 1.82;
  mountSurfaceDecal('compass_dial_decal', dialPlateMesh, matDialDecal, [dialDecalSize, dialDecalSize], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const pipGeo = makeLatheProfile([
    [0, 0],
    [0.0085 * S, 0],
    [0.0075 * S, 0.004 * S],
    [0.003 * S, 0.007 * S],
    [0, 0.0075 * S]
  ], 10);
  const pipAngles = [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5];
  for (const [idx, ang] of pipAngles.entries()) {
    const pip = makeMesh(`compass_lume_pip_${idx}`, pipGeo, matLume, false);
    const rPipOrbit = L.rInnerWell - 0.001 * S;
    pip.position.set(Math.sin(ang) * rPipOrbit, L.caseTopY - 0.008 * S, Math.cos(ang) * rPipOrbit);
    animGroup.add(pip);
  }
  pipGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.caseH * 0.68, 0.020 * S, 0.005 * S, 2, 2.4));
  const ribDegs = [28, 66, 114, 152, -28, -66, -114, -152];
  for (const [idx, deg] of ribDegs.entries()) {
    const rad = (deg * Math.PI) / 180;
    const rib = makeMesh(`compass_case_rib_${idx}`, ribGeo, matBronze);
    rib.position.set(Math.sin(rad) * (L.rCase * 0.99), L.basePadH + L.caseH * 0.52, Math.cos(rad) * (L.rCase * 0.99));
    rib.rotation.y = rad;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const spindleGeo = makeLatheProfile([
    [0, L.wellFloorY],
    [0.011 * S, L.wellFloorY],
    [0.007 * S, L.dialTopY + 0.004 * S],
    [0.005 * S, L.needleY + 0.005 * S],
    [0, L.needleY + 0.006 * S]
  ], 12);
  const spindleMesh = makeMesh('compass_spindle', spindleGeo, matBronze);
  animGroup.add(spindleMesh);
  spindleGeo.dispose();

  const needlePivot = markNamedPart(mountPivotAtLocal('needle_pivot', animGroup, [0, L.needleY, 0], {
    role: 'compass_needle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { swayAmpDeg: 6, swayHz: 0.45 }
  }));
  const needleOffset = makeOffsetGroup(needlePivot, 'needle_heading_offset', { rot: [0, 0.36, 0] });

  const northLen = L.rDial * 0.78;
  const southLen = L.rDial * 0.70;
  const needleHalfW = 0.019 * S;

  const northGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-needleHalfW, 0],
    [0, northLen],
    [needleHalfW, 0],
    [0, -0.012 * S]
  ], 0.006 * S, 0.0018 * S, { axis: 'y', cornerRadius: 0.0015 * S, bevelSegments: 1 }));
  const northMesh = markNamedPart(makeMesh('compass_needle_north', northGeo, matCrimson));
  needleOffset.add(northMesh);
  northGeo.dispose();

  const southGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-needleHalfW * 0.85, 0],
    [0, -southLen],
    [needleHalfW * 0.85, 0],
    [0, 0.010 * S]
  ], 0.006 * S, 0.0018 * S, { axis: 'y', cornerRadius: 0.0015 * S, bevelSegments: 1 }));
  const southMesh = markNamedPart(makeMesh('compass_needle_south', southGeo, matBrass));
  needleOffset.add(southMesh);
  southGeo.dispose();

  const needleTipLume = makeMesh('compass_needle_lume_tip', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.008 * S, 0))), matLume, false);
  needleTipLume.scale.set(0.75, 0.45, 1.45);
  needleTipLume.position.set(0, 0.004 * S, northLen * 0.68);
  needleOffset.add(needleTipLume);

  const needleCapGeo = makeLatheProfile([
    [0, -0.003 * S],
    [0.018 * S, -0.003 * S],
    [0.018 * S, 0.005 * S],
    [0.012 * S, 0.009 * S],
    [0, 0.010 * S]
  ], 14);
  const needleCap = makeMesh('compass_needle_cap', needleCapGeo, matBrass);
  needleOffset.add(needleCap);
  needleCapGeo.dispose();

  const needleJewel = makeMesh('compass_needle_jewel', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0))), matLume, false);
  needleJewel.scale.set(1.0, 0.65, 1.0);
  needleJewel.position.set(0, 0.011 * S, 0);
  needleOffset.add(needleJewel);

  const glassY0 = L.caseTopY - 0.009 * S;
  const glassDomeGeo = makeLatheProfile([
    [0, glassY0 + 0.012 * S],
    [L.rInnerWell * 0.42, glassY0 + 0.010 * S],
    [L.rInnerWell * 0.78, glassY0 + 0.005 * S],
    [L.rInnerWell * 0.99, glassY0],
    [L.rInnerWell * 0.99, glassY0 - 0.003 * S],
    [L.rInnerWell * 0.72, glassY0 + 0.002 * S],
    [0, glassY0 + 0.008 * S]
  ], radialSeg);
  const glassMesh = markNamedPart(makeMesh('compass_glass_lens', glassDomeGeo, matGlass, false));
  animGroup.add(glassMesh);
  glassDomeGeo.dispose();

  const claspHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.caseH * 0.76, 0.036 * S, 0.009 * S, 2, 2.4));
  const claspHousing = markNamedPart(makeMesh('compass_clasp_housing', claspHousingGeo, matBronze));
  claspHousing.position.set(0, L.basePadH + L.caseH * 0.55, L.rCase + 0.004 * S);
  animGroup.add(claspHousing);
  claspHousingGeo.dispose();

  const crownStemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.020 * S, L.crownStemLen * 0.35],
    [0.015 * S, L.crownStemLen * 0.62],
    [0.024 * S, L.crownStemLen * 0.78],
    [0.024 * S, L.crownStemLen * 0.94],
    [0.018 * S, L.crownStemLen],
    [0, L.crownStemLen]
  ], 16));
  const crownStem = markNamedPart(makeMesh('compass_clasp_button', crownStemGeo, matBrass));
  crownStem.rotation.x = Math.PI * 0.5;
  crownStem.position.set(0, L.basePadH + L.caseH * 0.56, L.rCase + 0.010 * S);
  animGroup.add(crownStem);
  crownStemGeo.dispose();

  const bailRing = markNamedPart(makeMesh('compass_bail_ring', new THREE.TorusGeometry(L.rBail, 0.0075 * S, 10, 22), matBrass));
  bailRing.rotation.x = Math.PI * 0.42;
  bailRing.position.set(0, L.basePadH + L.caseH * 0.48, L.rCase + L.crownStemLen + L.rBail * 0.68);
  animGroup.add(bailRing);

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.016 * S],
    [0.014 * S, -0.016 * S],
    [0.016 * S, -0.010 * S],
    [0.016 * S, 0.010 * S],
    [0.014 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 14));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const knuckle = makeMesh(`compass_hinge_knuckle_${side}`, hingeKnuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * 0.032 * S, L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const hingePinGeo = makeLatheProfile([
    [0, -0.056 * S],
    [0.008 * S, -0.056 * S],
    [0.008 * S, 0.056 * S],
    [0, 0.056 * S]
  ], 12);
  const hingePin = makeMesh('compass_hinge_pin', hingePinGeo, matBronze);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.92, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;

  const centerKnuckleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.017 * S],
    [0.016 * S, -0.017 * S],
    [0.017 * S, 0.017 * S],
    [0, 0.017 * S]
  ], 14));
  const centerKnuckle = makeMesh('compass_hinge_knuckle_c', centerKnuckleGeo, matBronze);
  centerKnuckle.rotation.z = Math.PI * 0.5;
  lidOffset.add(centerKnuckle);
  centerKnuckleGeo.dispose();

  const lidShellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.lidCrownH * 0.48],
    [L.rLid * 0.78, L.lidCrownH * 0.42],
    [L.rLid * 0.86, L.lidEdgeH * 0.30],
    [L.rLid * 0.89, 0],
    [L.rLid * 0.99, 0],
    [L.rLid * 1.01, L.lidEdgeH * 0.65],
    [L.rLid * 0.95, L.lidEdgeH * 1.15],
    [L.rLid * 0.76, L.lidCrownH * 0.82],
    [L.rLid * 0.46, L.lidCrownH * 0.96],
    [0, L.lidCrownH]
  ], radialSeg));
  const lidShellMesh = markNamedPart(makeMesh('compass_lid_shell', lidShellGeo, matBrass));
  lidShellMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidShellMesh);
  lidShellGeo.dispose();

  const lidCrownRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rLid * 0.50, L.lidCrownH * 0.86],
    [L.rLid * 0.62, L.lidCrownH * 0.82],
    [L.rLid * 0.62, L.lidCrownH * 0.93],
    [L.rLid * 0.52, L.lidCrownH * 0.96],
    [L.rLid * 0.50, L.lidCrownH * 0.86]
  ], radialSeg));
  const lidCrownRing = makeMesh('compass_lid_crown_ring', lidCrownRingGeo, matBronze);
  lidCrownRing.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidCrownRing);
  lidCrownRingGeo.dispose();

  const lidFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.lidCrownH * 0.90],
    [0.024 * S, L.lidCrownH * 0.90],
    [0.020 * S, L.lidCrownH + 0.008 * S],
    [0.009 * S, L.lidCrownH + 0.014 * S],
    [0, L.lidCrownH + 0.016 * S]
  ], 14));
  const lidFinial = makeMesh('compass_lid_finial', lidFinialGeo, matBronze);
  lidFinial.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidFinial);
  lidFinialGeo.dispose();

  const lidInnerPlateGeo = makeLatheProfile([
    [0, L.lidCrownH * 0.38],
    [L.rLid * 0.72, L.lidCrownH * 0.38],
    [L.rLid * 0.74, L.lidCrownH * 0.49],
    [0, L.lidCrownH * 0.49]
  ], radialSeg);
  const lidInnerPlate = markNamedPart(makeMesh('compass_lid_inner_plate', lidInnerPlateGeo, matIvory));
  lidInnerPlate.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidInnerPlate);
  lidInnerPlateGeo.dispose();

  const matInnerChartDecal = makeCanvasDecal('mat_compass_inner_chart', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#EFE3C8';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#5B4326';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.64, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.28, cy + Math.sin(a) * r * 0.28);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.24, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#3B2816';
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SOLARIS', cx, cy - r * 0.76, 110);
    ctx2d.fillText('1894', cx, cy + r * 0.76, 80);
  }, { size: 256, clipCircle: true, roughness: 0.46, metalness: 0.14 });

  const innerChartSize = L.rLid * 1.30;
  mountSurfaceDecal('compass_lid_inner_decal', lidInnerPlate, matInnerChartDecal, [innerChartSize, innerChartSize], {
    face: '-y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const lidCatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.6));
  const lidCatch = makeMesh('compass_lid_catch', lidCatchGeo, matBronze);
  lidCatch.position.set(0, 0.004 * S, lidCenterZ + L.rLid + 0.004 * S);
  lidOffset.add(lidCatch);
  lidCatchGeo.dispose();

  if (L.hasSightingRing) {
    const sightRingGeo = bakeConvexEdgeHighlight(makeTaperedTube([
      [-0.036 * S, 0.006 * S, lidCenterZ + L.rLid * 0.62],
      [-0.036 * S, -0.022 * S, lidCenterZ + L.rLid * 0.78],
      [0, -0.030 * S, lidCenterZ + L.rLid * 0.84],
      [0.036 * S, -0.022 * S, lidCenterZ + L.rLid * 0.78],
      [0.036 * S, 0.006 * S, lidCenterZ + L.rLid * 0.62]
    ], 0.0055 * S, 16, 8));
    const sightRing = markNamedPart(makeMesh('compass_sight_ring', sightRingGeo, matBronze));
    lidOffset.add(sightRing);
    sightRingGeo.dispose();

    makeStrutBetween(
      'compass_sight_wire',
      [0, 0.008 * S, lidCenterZ + L.rLid * 0.68],
      [0, -0.028 * S, lidCenterZ + L.rLid * 0.83],
      0.0022 * S,
      matBrass,
      { embed: 0.004 * S, radialSeg: 6, parent: lidOffset }
    );

    const sightBead = makeMesh('compass_sight_bead', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0075 * S, 0))), matLume, false);
    sightBead.position.set(0, -0.012 * S, lidCenterZ + L.rLid * 0.77);
    lidOffset.add(sightBead);

    const chainPts = [
      [0.018 * S, 0.018 * S, L.rCase + L.crownStemLen + L.rBail * 1.15],
      [0.072 * S, 0.012 * S, L.rCase + L.crownStemLen + L.rBail * 1.32],
      [0.138 * S, 0.010 * S, L.rCase + 0.052 * S],
      [0.172 * S, 0.010 * S, L.rCase - 0.028 * S]
    ];
    for (let i = 0; i < chainPts.length - 1; i++) {
      makeStrutBetween(`compass_fob_link_${i + 1}`, chainPts[i], chainPts[i + 1], 0.0065 * S, matBrass, {
        embed: 0.005 * S, radialSeg: 8, parent: animGroup
      });
    }

    const fobTagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.024 * S, 0.032 * S],
      [0.024 * S, 0.032 * S],
      [0.030 * S, -0.020 * S],
      [0, -0.044 * S],
      [-0.030 * S, -0.020 * S]
    ], 0.014 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }));
    const fobTag = markNamedPart(makeMesh('compass_fob_tag', fobTagGeo, matLeather));
    fobTag.position.set(0.184 * S, 0.009 * S, L.rCase - 0.068 * S);
    fobTag.rotation.y = 0.28;
    animGroup.add(fobTag);
    fobTagGeo.dispose();

    const fobRivet = makeMesh('compass_fob_rivet', new THREE.SphereGeometry(0.009 * S, 8, 6), matBrass);
    fobRivet.scale.set(1.0, 0.55, 1.0);
    fobRivet.position.set(0.184 * S, 0.018 * S, L.rCase - 0.064 * S);
    animGroup.add(fobRivet);
  }

  addSocket('interior_socket', animGroup, [0, L.needleY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidCrownH + 0.016 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_compass_case',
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