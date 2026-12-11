// Asset: curved_rocking_horse | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted bentwood curved rocking horse with zeroed rocking hinge, conformed leather saddle & tack,
// and optional toddler bentwood safety rail.

export const meta = {
  id: 'curved_rocking_horse',
  name: 'Curved Rocking Horse',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rocking_seating', 'nursery_toy', 'customizable_colorway'],
  sceneTags: ['rocking_horse', 'nursery', 'toy', 'wood', 'furniture', 'interior', 'seating', 'heirloom', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Contoured saddle seat atop the horse barrel for a child rider or plush companion',
    reins_anchor: 'Turned wooden handlebar on the upper neck for rider hands'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'heirloom_walnut',
      options: ['heirloom_walnut', 'nordic_birch', 'crimson_carousel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rockerSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.02,
      min: 0.86,
      max: 1.18,
      step: 0.04
    },
    hasSaddleAndTack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSafetyRail: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    rockAngle: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
      max: 1.0,
      step: 0.2
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Heirloom Walnut Horse',
      values: {
        colorway: 'heirloom_walnut',
        accentColor: '',
        rockerSpan: 1.02,
        hasSaddleAndTack: true,
        hasSafetyRail: false,
        rockAngle: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Minimalist Birch Nursery',
      values: {
        colorway: 'nordic_birch',
        accentColor: '',
        rockerSpan: 0.86,
        hasSaddleAndTack: false,
        hasSafetyRail: false,
        rockAngle: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Carousel Rocker',
      values: {
        colorway: 'crimson_carousel',
        accentColor: '',
        rockerSpan: 1.18,
        hasSaddleAndTack: true,
        hasSafetyRail: true,
        rockAngle: 0.6,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Starlight Nursery Glow',
      values: {
        colorway: 'heirloom_walnut',
        accentColor: '#FF9E2C',
        rockerSpan: 1.06,
        hasSaddleAndTack: true,
        hasSafetyRail: false,
        rockAngle: -0.4,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Toddler Guard Birch',
      values: {
        colorway: 'nordic_birch',
        accentColor: '#00E5FF',
        rockerSpan: 0.94,
        hasSaddleAndTack: false,
        hasSafetyRail: true,
        rockAngle: 0.4,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'nursery_wooden_crib',
    'woven_toy_basket',
    'storybook_bookshelf',
    'wooden_building_blocks'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, makeConformedSaddlePad,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['heirloom_walnut', 'nordic_birch', 'crimson_carousel'], 'heirloom_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rockerSpan = clamp(options.rockerSpan, 0.86, 1.18, 1.02);
  const hasSaddleAndTack = options.hasSaddleAndTack !== undefined ? Boolean(options.hasSaddleAndTack) : true;
  const hasSafetyRail = options.hasSafetyRail !== undefined ? Boolean(options.hasSafetyRail) : false;
  const rockAngle = clamp(options.rockAngle, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, rockerSpan, hasSaddleAndTack, hasSafetyRail, rockAngle, nightMode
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
    heirloom_walnut: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      mane: '#5A3A22',
      leather: '#7B3F24',
      cloth: '#C93B4B',
      brass: '#D4A24C',
      glow: '#FF9E2C'
    },
    nordic_birch: {
      wood: '#DFC59E',
      woodDark: '#B38B59',
      mane: '#9C7A52',
      leather: '#8C6239',
      cloth: '#2F6FD6',
      brass: '#C8D0D8',
      glow: '#FFF2A6'
    },
    crimson_carousel: {
      wood: '#F4EDE1',
      woodDark: '#B83242',
      mane: '#D4A24C',
      leather: '#6B242E',
      cloth: '#C93B4B',
      brass: '#E6B84C',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.heirloom_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = clamp(rockerSpan / 1.02, 0.84, 1.16, 1.0);
  const rockerHalfL = rockerSpan * 0.5;
  const rockerRadius = 1.06 * S;
  const rockerHalfW = 0.165 * S;
  const rockerThick = 0.032 * S;
  const railH = 0.056 * S;
  const bodyLen = 0.48 * S;
  const chestRx = 0.112 * S;
  const chestRy = 0.108 * S;
  const bodyY = 0.365 * S;
  const seatY = bodyY + chestRy * 0.88 + (hasSaddleAndTack ? 0.022 * S : 0);
  const headY = bodyY + 0.315 * S;
  const headZ = 0.305 * S;
  const headLen = 0.245 * S;
  const handleY = bodyY + 0.235 * S;
  const handleZ = 0.245 * S;
  const rEye = 0.0155 * S;
  const rMedallion = 0.022 * S;

  const L = strictLayout({
    S, rockerSpan, rockerHalfL, rockerRadius, rockerHalfW, rockerThick, railH,
    bodyLen, chestRx, chestRy, bodyY, seatY, headY, headZ, headLen,
    handleY, handleZ, rEye, rMedallion,
    hasSaddleAndTack, hasSafetyRail
  });

  const toRockY = (wy) => wy - L.rockerRadius;
  const arcBottomY = (z) => {
    const zClamped = clamp(z, -L.rockerHalfL, L.rockerHalfL, 0);
    return L.rockerRadius - Math.sqrt(Math.max(0.0001, L.rockerRadius * L.rockerRadius - zClamped * zClamped));
  };

  const matWood = makeMat('mat_horse_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_horse_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.68, metalness: 0.02
  });
  const matMane = makeMat('mat_horse_mane', 'wood_natural', {
    color: pal.mane, roughness: 0.78, metalness: 0.02
  });
  const matLeather = makeMat('mat_horse_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
  });
  const matCloth = makeMat('mat_horse_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_horse_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matEye = makeMat('mat_horse_eye', 'secondary_trim', {
    color: '#1E1A18', roughness: 0.10, metalness: 0.14
  });
  const matGlow = makeMat('mat_horse_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.42 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.42,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.heirloom_walnut;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_horse_wood) matByName.mat_horse_wood.color.set(p.wood);
    if (matByName.mat_horse_wood_dark) matByName.mat_horse_wood_dark.color.set(p.woodDark);
    if (matByName.mat_horse_mane) matByName.mat_horse_mane.color.set(p.mane);
    if (matByName.mat_horse_leather) matByName.mat_horse_leather.color.set(p.leather);
    if (matByName.mat_horse_cloth) matByName.mat_horse_cloth.color.set(p.cloth);
    if (matByName.mat_horse_brass) matByName.mat_horse_brass.color.set(p.brass);
    if (matByName.mat_horse_glow) {
      matByName.mat_horse_glow.color.set(gHex);
      setDayEmissive(matByName.mat_horse_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_horse_glow, gHex, 1.42);
    }
  });

  const matCrestDecal = makeCanvasDecal('mat_horse_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#3E2714';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF2C2';
    ctx2d.beginPath();
    for (let i = 0; i < 10; i++) {
      const ang = (i * Math.PI) / 5 - Math.PI * 0.5;
      const rad = i % 2 === 0 ? w * 0.25 : w * 0.11;
      const px = cx + Math.cos(ang) * rad;
      const py = cy + Math.sin(ang) * rad;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.28 });

  const rockerPivot = markNamedPart(mountPivotAtLocal('rocker_pivot', animGroup, [0, L.rockerRadius, 0], {
    role: 'rocker_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-14, 14] },
    defaultOpenRatio: rockAngle
  }));
  const rockerOffset = makeOffsetGroup(rockerPivot, 'rocker_tilt_offset', { rot: [rockAngle * 0.22, 0, 0] });

  const thetaMax = Math.asin(clamp(L.rockerHalfL / L.rockerRadius, 0.25, 0.62, 0.48));
  const arcSegs = 16;
  const rockerPts2D = [];
  for (let i = 0; i <= arcSegs; i++) {
    const t = -1 + (2 * i) / arcSegs;
    const th = t * thetaMax;
    rockerPts2D.push([L.rockerRadius * Math.sin(th), L.rockerRadius * (1 - Math.cos(th))]);
  }
  const tipFwdZ = L.rockerRadius * Math.sin(thetaMax);
  const tipFwdY = L.rockerRadius * (1 - Math.cos(thetaMax));
  rockerPts2D.push([tipFwdZ + 0.018 * S, tipFwdY + L.railH * 0.55]);
  rockerPts2D.push([tipFwdZ - 0.012 * S, tipFwdY + L.railH * 1.05]);
  for (let i = arcSegs; i >= 0; i--) {
    const t = -1 + (2 * i) / arcSegs;
    const th = t * thetaMax;
    const hHere = L.railH * (1 - 0.14 * t * t);
    const rIn = L.rockerRadius - hHere;
    rockerPts2D.push([rIn * Math.sin(th), L.rockerRadius - rIn * Math.cos(th)]);
  }
  rockerPts2D.push([-tipFwdZ + 0.012 * S, tipFwdY + L.railH * 1.05]);
  rockerPts2D.push([-tipFwdZ - 0.018 * S, tipFwdY + L.railH * 0.55]);

  const rockerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rockerPts2D, L.rockerThick, 0.007 * S, {
    axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2
  }));
  const tipCapGeo = makeLatheProfile([
    [0, 0], [0.013 * S, 0], [0.015 * S, 0.009 * S], [0.011 * S, 0.014 * S], [0, 0.014 * S]
  ], 10);
  const starInlayGeo = new THREE.CylinderGeometry(L.rMedallion * 0.42, L.rMedallion * 0.42, 0.008 * S, 8);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const rail = markNamedPart(makeMesh(`rocker_rail_${tag}`, rockerGeo, matWoodDark));
    rail.position.set(sgn * L.rockerHalfW, toRockY(0), 0);
    rockerOffset.add(rail);

    mountSurfaceDecal(`rocker_crest_${tag}`, rail, matCrestDecal, [L.rMedallion * 1.9, L.rMedallion * 1.9], {
      face: sgn > 0 ? '+x' : '-x',
      shape: 'circle',
      offsetUV: [0, -0.044 * S],
      surfaceOffset: 0.0045 * S,
      parent: rockerOffset
    });

    const inlay = makeMesh(`rocker_star_inlay_${tag}`, starInlayGeo, matGlow, false);
    inlay.rotation.z = Math.PI * 0.5;
    inlay.position.set(sgn * (L.rockerHalfW + L.rockerThick * 0.5 + 0.003 * S), toRockY(L.railH * 0.50), 0);
    rockerOffset.add(inlay);

    for (const sz of [-1, 1]) {
      const cap = makeMesh(`rocker_tip_cap_${tag}_${sz > 0 ? 'f' : 'b'}`, tipCapGeo, matBrass);
      cap.rotation.z = -sgn * Math.PI * 0.5;
      cap.position.set(sgn * (L.rockerHalfW + L.rockerThick * 0.5 - 0.002 * S), toRockY(tipFwdY + L.railH * 0.58), sz * (tipFwdZ - 0.016 * S));
      rockerOffset.add(cap);
    }
  }
  rockerGeo.dispose();
  tipCapGeo.dispose();
  starInlayGeo.dispose();

  for (const [sTag, sz] of [['f', 0.34 * S], ['m', 0], ['b', -0.34 * S]]) {
    const sy = toRockY(arcBottomY(sz) + L.railH * 0.48);
    makeStrutBetween(
      `rocker_stretcher_${sTag}`,
      [-L.rockerHalfW, sy, sz],
      [L.rockerHalfW, sy, sz],
      0.016 * S,
      matWood,
      { parent: rockerOffset, embed: 0.012 * S, radialSeg: 10 }
    );
  }

  const footPegGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.015 * S, 0.055 * S], [0.019 * S, 0.068 * S], [0.013 * S, 0.078 * S], [0, 0.078 * S]
  ], 10);
  const footPegY = toRockY(arcBottomY(0.18 * S) + L.railH * 0.58);
  for (const sgn of [-1, 1]) {
    const peg = makeMesh(`footrest_peg_${sgn > 0 ? 'l' : 'r'}`, footPegGeo, matBrass);
    peg.rotation.z = -sgn * Math.PI * 0.5;
    peg.position.set(sgn * (L.rockerHalfW + L.rockerThick * 0.32), footPegY, 0.18 * S);
    rockerOffset.add(peg);
  }
  footPegGeo.dispose();

  const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.chestRx, L.chestRy, 0.90, 1.04, 0.016 * S, {
    proportionMode: 'chibi_steed',
    dorsalRidge: 0.04,
    bellyFlat: 0.08
  });
  const bodyGroup = makeGroup('horse_body_group');
  bodyGroup.position.set(0, toRockY(L.bodyY), 0);
  rockerOffset.add(bodyGroup);

  const bodyGeo = torsoSpec.makeTorsoGeo({ tubularSeg: 16, radialSeg: 14, smoothCapNormals: true });
  const bodyMesh = markNamedPart(makeMesh('horse_body', bodyGeo, matWood));
  bodyGroup.add(bodyMesh);
  bodyGeo.dispose();

  const hoofGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.034 * S, 0.018 * S], [0.028 * S, 0.048 * S], [0, 0.048 * S]
  ], 10);
  const boltGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sz > 0 ? 'f' : 'b'}${sx > 0 ? 'l' : 'r'}`;
      const zFoot = sz * (0.275 * S);
      const yFoot = arcBottomY(zFoot) + L.railH * 0.72;
      const zHip = sz * (0.145 * S);
      const yHip = L.bodyY - 0.015 * S;
      const xHip = sx * (L.chestRx * 0.62);
      const xMid = sx * (L.rockerHalfW * 0.88);
      const yMid = (yHip + yFoot) * 0.52;
      const zMid = sz * (0.225 * S);

      const legGeo = makeTaperedTube(
        [
          [xHip, toRockY(yHip + 0.025 * S), zHip],
          [xMid, toRockY(yMid), zMid],
          [sx * L.rockerHalfW, toRockY(yFoot - 0.012 * S), zFoot]
        ],
        [0.044 * S, 0.030 * S, 0.025 * S],
        10,
        10,
        { profile: 'round', capEnds: true }
      );
      const legMesh = markNamedPart(makeMesh(`horse_leg_${tag}`, legGeo, matWood));
      rockerOffset.add(legMesh);
      legGeo.dispose();

      const hoof = makeMesh(`horse_hoof_${tag}`, hoofGeo, matWoodDark);
      hoof.position.set(sx * L.rockerHalfW, toRockY(yFoot - 0.016 * S), zFoot);
      rockerOffset.add(hoof);

      const bolt = makeMesh(`hoof_bolt_${tag}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.rockerHalfW + L.rockerThick * 0.5 + 0.004 * S), toRockY(yFoot - 0.028 * S), zFoot);
      rockerOffset.add(bolt);
    }
  }
  hoofGeo.dispose();
  boltGeo.dispose();

  const neckGeo = makeTaperedTube(
    [
      [0, toRockY(L.bodyY + 0.015 * S), 0.145 * S],
      [0, toRockY(L.bodyY + 0.115 * S), 0.215 * S],
      [0, toRockY(L.bodyY + 0.225 * S), 0.265 * S],
      [0, toRockY(L.headY + 0.008 * S), L.headZ - 0.012 * S]
    ],
    [0.088 * S, 0.074 * S, 0.062 * S, 0.052 * S],
    12,
    12,
    { profile: 'round', aspect: 1.16, normalHint: [0, 0, 1], capEnds: true }
  );
  const neckMesh = markNamedPart(makeMesh('horse_neck', neckGeo, matWood));
  rockerOffset.add(neckMesh);
  neckGeo.dispose();

  const handleBar = markNamedPart(makeStrutBetween(
    'handlebar_shaft',
    [-0.145 * S, toRockY(L.handleY), L.handleZ],
    [0.145 * S, toRockY(L.handleY), L.handleZ],
    0.0135 * S,
    matWoodDark,
    { parent: rockerOffset, embed: 0.006 * S, radialSeg: 10 }
  ));
  const knobGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.022 * S, 0.014 * S], [0.020 * S, 0.028 * S], [0.011 * S, 0.036 * S], [0, 0.036 * S]
  ], 10);
  const collarGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 8, 12);
  for (const sgn of [-1, 1]) {
    const knob = makeMesh(`handlebar_knob_${sgn > 0 ? 'l' : 'r'}`, knobGeo, matWoodDark);
    knob.rotation.z = -sgn * Math.PI * 0.5;
    knob.position.set(sgn * 0.138 * S, toRockY(L.handleY), L.handleZ);
    rockerOffset.add(knob);

    const collar = makeMesh(`handlebar_collar_${sgn > 0 ? 'l' : 'r'}`, collarGeo, matBrass);
    collar.rotation.y = Math.PI * 0.5;
    collar.position.set(sgn * 0.064 * S, toRockY(L.handleY), L.handleZ);
    rockerOffset.add(collar);
  }
  knobGeo.dispose();
  collarGeo.dispose();

  const headSpec = {
    headProfile: 'equine_horse',
    headLen: L.headLen,
    craniumW: 0.112 * S,
    craniumH: 0.122 * S,
    snoutW: 0.068 * S,
    snoutH: 0.070 * S,
    snoutDrop: 0.026 * S,
    cheekFullness: 0.18
  };
  const headGroup = makeGroup('horse_head_group');
  headGroup.position.set(0, toRockY(L.headY), L.headZ);
  headGroup.rotation.x = 0.44;
  rockerOffset.add(headGroup);

  const headGeo = makeCreatureHeadLoft(headSpec);
  const headMesh = markNamedPart(makeMesh('horse_head', headGeo, matWood));
  headGroup.add(headMesh);
  headGeo.dispose();

  const eyeGeo = new THREE.SphereGeometry(L.rEye, 10, 8);
  const eyeRimGeo = new THREE.TorusGeometry(L.rEye * 1.06, 0.0032 * S, 8, 12);
  const earGeo = makeLatheProfile([
    [0, 0], [0.017 * S, 0.008 * S], [0.019 * S, 0.026 * S], [0.011 * S, 0.056 * S], [0.004 * S, 0.072 * S], [0, 0.074 * S]
  ], 10, [0.85, 1.0, 1.15]);
  const nostrilGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const eyePt = evalCreatureHeadPoint(headSpec, 0.34, sgn * 72, -0.004 * S);
    const eye = makeMesh(`horse_eye_${tag}`, eyeGeo, matEye);
    eye.position.set(eyePt[0], eyePt[1], eyePt[2]);
    headGroup.add(eye);

    const rim = makeMesh(`horse_eye_rim_${tag}`, eyeRimGeo, matBrass);
    rim.position.set(eyePt[0] + sgn * 0.002 * S, eyePt[1], eyePt[2]);
    rim.rotation.y = sgn * Math.PI * 0.46;
    headGroup.add(rim);

    const earPt = evalCreatureHeadPoint(headSpec, 0.14, sgn * 32, -0.012 * S);
    const ear = markNamedPart(makeMesh(`horse_ear_${tag}`, earGeo, matWoodDark));
    ear.position.set(earPt[0], earPt[1], earPt[2]);
    ear.rotation.set(-0.22, sgn * 0.25, -sgn * 0.28);
    headGroup.add(ear);

    const nosPt = evalCreatureHeadPoint(headSpec, 0.88, sgn * 52, -0.002 * S);
    const nos = makeMesh(`horse_nostril_${tag}`, nostrilGeo, matWoodDark);
    nos.position.set(nosPt[0], nosPt[1], nosPt[2]);
    headGroup.add(nos);
  }
  eyeGeo.dispose();
  eyeRimGeo.dispose();
  earGeo.dispose();
  nostrilGeo.dispose();

  const manePts = [
    [0, toRockY(L.headY + 0.068 * S), L.headZ + 0.012 * S],
    [0, toRockY(L.headY + 0.056 * S), L.headZ - 0.048 * S],
    [0, toRockY(L.bodyY + 0.255 * S), 0.215 * S],
    [0, toRockY(L.bodyY + 0.175 * S), 0.165 * S],
    [0, toRockY(L.bodyY + 0.105 * S), 0.115 * S]
  ];
  const maneGeo = makeTaperedTube(manePts, [0.022 * S, 0.030 * S, 0.032 * S, 0.028 * S, 0.018 * S], 12, 8, {
    profile: 'ribbon', aspect: 1.55, normalHint: [0, 0, -1], capEnds: true
  });
  const maneMesh = markNamedPart(makeMesh('horse_mane', maneGeo, matMane));
  rockerOffset.add(maneMesh);
  maneGeo.dispose();

  const tailGeo = makeTaperedTube(
    [
      [0, toRockY(L.bodyY + 0.035 * S), -L.bodyLen * 0.44],
      [0, toRockY(L.bodyY + 0.020 * S), -L.bodyLen * 0.62],
      [0, toRockY(L.bodyY - 0.085 * S), -L.bodyLen * 0.72],
      [0, toRockY(L.bodyY - 0.185 * S), -L.bodyLen * 0.78]
    ],
    [0.028 * S, 0.042 * S, 0.046 * S, 0.018 * S],
    12,
    10,
    { profile: 'round', aspect: 1.15, normalHint: [0, 0, -1], capEnds: true }
  );
  const tailMesh = markNamedPart(makeMesh('horse_tail', tailGeo, matMane));
  rockerOffset.add(tailMesh);
  tailGeo.dispose();

  if (hasSaddleAndTack) {
    const blanketGeo = makeConformedSaddlePad(torsoSpec, -0.135 * S, 0.115 * S, {
      segZ: 10, segA: 14, spanAngleDeg: 145, thickness: 0.013 * S, clearance: 0.004 * S
    });
    const blanket = markNamedPart(makeMesh('saddle_blanket', blanketGeo, matCloth));
    bodyGroup.add(blanket);
    blanketGeo.dispose();

    const saddleGeo = makeConformedSaddlePad(torsoSpec, -0.105 * S, 0.085 * S, {
      segZ: 8, segA: 12, spanAngleDeg: 105, thickness: 0.020 * S, clearance: 0.014 * S
    });
    const saddle = markNamedPart(makeMesh('horse_saddle', saddleGeo, matLeather));
    bodyGroup.add(saddle);
    saddleGeo.dispose();

    const pommelSlice = torsoSpec.evalAtZ(0.082 * S);
    const cantleSlice = torsoSpec.evalAtZ(-0.102 * S);
    const pommel = makeMesh('saddle_pommel', makeRoundedBox(0.11 * S, 0.046 * S, 0.042 * S, 0.014 * S, 2, 2.3), matLeather);
    pommel.position.set(0, pommelSlice.topY + 0.026 * S, 0.082 * S);
    pommel.rotation.x = -0.24;
    const cantle = makeMesh('saddle_cantle', makeRoundedBox(0.145 * S, 0.056 * S, 0.046 * S, 0.016 * S, 2, 2.3), matLeather);
    cantle.position.set(0, cantleSlice.topY + 0.032 * S, -0.102 * S);
    cantle.rotation.x = 0.28;
    bodyGroup.add(pommel, cantle);

    const girthPts = [];
    const girthSegs = 18;
    const midSlice = torsoSpec.evalAtZ(-0.01 * S);
    for (let i = 0; i <= girthSegs; i++) {
      const ang = (i / girthSegs) * Math.PI * 2;
      girthPts.push([
        Math.sin(ang) * (midSlice.rx + 0.012 * S),
        midSlice.cy + Math.cos(ang) * (midSlice.ry + 0.012 * S),
        -0.01 * S
      ]);
    }
    const girthGeo = makeTaperedTube(girthPts, 0.011 * S, 18, 6, { profile: 'strap', closed: true });
    const girth = makeMesh('saddle_girth', girthGeo, matLeather);
    bodyGroup.add(girth);
    girthGeo.dispose();

    const stirrupGeo = new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 8, 12);
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const sx = sgn * (midSlice.rx + 0.022 * S);
      makeStrutBetween(
        `stirrup_strap_${tag}`,
        [sx * 0.92, midSlice.cy + 0.035 * S, 0.01 * S],
        [sx, midSlice.cy - 0.085 * S, 0.01 * S],
        0.0065 * S,
        matLeather,
        { parent: bodyGroup, embed: 0.008 * S, radialSeg: 6 }
      );
      const stirrup = makeMesh(`stirrup_iron_${tag}`, stirrupGeo, matBrass);
      stirrup.rotation.y = Math.PI * 0.5;
      stirrup.position.set(sx, midSlice.cy - 0.105 * S, 0.01 * S);
      bodyGroup.add(stirrup);
    }
    stirrupGeo.dispose();

    const nosePts = [];
    for (let i = 0; i <= 14; i++) {
      const deg = -180 + (360 * i) / 14;
      nosePts.push(evalCreatureHeadPoint(headSpec, 0.72, deg, 0.006 * S));
    }
    const noseBandGeo = makeTaperedTube(nosePts, 0.0075 * S, 14, 6, { profile: 'strap', closed: true });
    const noseBand = makeMesh('bridle_noseband', noseBandGeo, matLeather);
    headGroup.add(noseBand);
    noseBandGeo.dispose();

    const rosetteGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.008 * S, 10);
    const rosetteGemGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const pBit = evalCreatureHeadPoint(headSpec, 0.74, sgn * 88, 0.007 * S);
      const pCrown = evalCreatureHeadPoint(headSpec, 0.22, sgn * 84, 0.007 * S);
      makeStrutBetween(`bridle_cheek_${tag}`, pBit, pCrown, 0.006 * S, matLeather, { parent: headGroup, embed: 0.005 * S, radialSeg: 6 });

      const ros = makeMesh(`bridle_rosette_${tag}`, rosetteGeo, matBrass);
      ros.rotation.z = Math.PI * 0.5;
      ros.position.set(pBit[0] + sgn * 0.003 * S, pBit[1], pBit[2]);
      headGroup.add(ros);

      const rosGem = makeMesh(`bridle_gem_${tag}`, rosetteGemGeo, matGlow, false);
      rosGem.position.set(pBit[0] + sgn * 0.007 * S, pBit[1], pBit[2]);
      headGroup.add(rosGem);

      const reinGeo = makeTaperedTube(
        [
          [sgn * 0.056 * S, toRockY(L.headY - 0.068 * S), L.headZ + 0.145 * S],
          [sgn * 0.098 * S, toRockY(L.bodyY + 0.175 * S), 0.21 * S],
          [sgn * 0.072 * S, toRockY(L.bodyY + 0.145 * S), 0.09 * S]
        ],
        0.0065 * S,
        10,
        6,
        { profile: 'strap', capEnds: true }
      );
      const rein = makeMesh(`bridle_rein_${tag}`, reinGeo, matLeather);
      rockerOffset.add(rein);
      reinGeo.dispose();
    }
    rosetteGeo.dispose();
    rosetteGemGeo.dispose();
  }

  if (hasSafetyRail) {
    const railY = L.bodyY + 0.235 * S;
    const railPts = [
      [0.135 * S, toRockY(railY), 0.095 * S],
      [0.155 * S, toRockY(railY), -0.025 * S],
      [0.125 * S, toRockY(railY + 0.015 * S), -0.145 * S],
      [0, toRockY(railY + 0.025 * S), -0.185 * S],
      [-0.125 * S, toRockY(railY + 0.015 * S), -0.145 * S],
      [-0.155 * S, toRockY(railY), -0.025 * S],
      [-0.135 * S, toRockY(railY), 0.095 * S]
    ];
    const safetyHoopGeo = makeTaperedTube(railPts, 0.015 * S, 18, 10, { profile: 'round', capEnds: true });
    const safetyHoop = markNamedPart(makeMesh('safety_rail_hoop', safetyHoopGeo, matWoodDark));
    rockerOffset.add(safetyHoop);
    safetyHoopGeo.dispose();

    const postSpecs = [
      ['b', [0, toRockY(L.bodyY + 0.075 * S), -0.165 * S], [0, toRockY(railY + 0.022 * S), -0.182 * S]],
      ['l', [0.095 * S, toRockY(L.bodyY + 0.060 * S), -0.015 * S], [0.150 * S, toRockY(railY), -0.025 * S]],
      ['r', [-0.095 * S, toRockY(L.bodyY + 0.060 * S), -0.015 * S], [-0.150 * S, toRockY(railY), -0.025 * S]]
    ];
    for (const [pTag, pA, pB] of postSpecs) {
      makeStrutBetween(`safety_post_${pTag}`, pA, pB, 0.0125 * S, matWood, {
        parent: rockerOffset, embed: 0.018 * S, radialSeg: 8
      });
    }

    const backPad = makeMesh('safety_back_pad', makeRoundedBox(0.175 * S, 0.075 * S, 0.036 * S, 0.016 * S, 2, 2.3), matCloth);
    backPad.position.set(0, toRockY(railY + 0.024 * S), -0.168 * S);
    rockerOffset.add(backPad);
  }

  addSocket('seat_point', rockerOffset, [0, toRockY(L.seatY), -0.015 * S], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('reins_anchor', rockerOffset, [0, toRockY(L.handleY), L.handleZ], [0, 0, 0], {
    accepts: ['reins_anchor', 'prop_small']
  });
  addAutoCollider(rockerOffset, {
    name: 'col_rocking_horse',
    type: 'box',
    parentNode: rockerOffset,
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