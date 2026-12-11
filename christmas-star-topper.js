// Asset: christmas_star_topper | Pack: holiday | OpenPoly3D V1.0 Recipe
// Sculpted gilded Bethlehem star tree topper with helical mount coil, glowing crystal core,
// optional concentric filigree halo ring, and velvet holly-berry ribbon bow.
export const meta = {
  id: 'christmas_star_topper',
  name: 'Christmas Star Topper',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'festive_luminaire', 'tree_topper', 'customizable_colorway'],
  sceneTags: ['holiday', 'christmas', 'star', 'topper', 'ornament', 'lamp', 'festive'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex finial tip of the star for sparkle VFX or miniature crown accents',
    core_fx: 'Center crystal core anchor for festive aura or twinkle VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gilded_festive',
      options: ['gilded_festive', 'frost_silver', 'vintage_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    starRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.22,
      min: 0.16,
      max: 0.30,
      step: 0.02
    },
    starPoints: {
      type: 'select',
      group: 'structure',
      default: '5_point',
      options: ['5_point', '6_point', '8_point']
    },
    hasFestiveTrim: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Gilded Bethlehem Star',
      values: { colorway: 'gilded_festive', accentColor: '', starRadius: 0.22, starPoints: '5_point', hasFestiveTrim: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimalist Mini Star',
      values: { colorway: 'frost_silver', accentColor: '', starRadius: 0.16, starPoints: '5_point', hasFestiveTrim: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Moravian Star',
      values: { colorway: 'gilded_festive', accentColor: '', starRadius: 0.28, starPoints: '8_point', hasFestiveTrim: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Illuminated Eve Star',
      values: { colorway: 'vintage_brass', accentColor: '#FF9E2C', starRadius: 0.24, starPoints: '6_point', hasFestiveTrim: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sleek Crystal Six-Point',
      values: { colorway: 'frost_silver', accentColor: '#00E5FF', starRadius: 0.26, starPoints: '6_point', hasFestiveTrim: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'christmas_pine_tree',
    'festive_gift_box_stack',
    'holiday_door_wreath',
    'glass_bauble_ornament'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gilded_festive', 'frost_silver', 'vintage_brass'], 'gilded_festive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const starRadius = clamp(options.starRadius, 0.16, 0.30, 0.22);
  const starPoints = pick(options.starPoints, ['5_point', '6_point', '8_point'], '5_point');
  const hasFestiveTrim = options.hasFestiveTrim !== undefined ? Boolean(options.hasFestiveTrim) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, starRadius, starPoints, hasFestiveTrim, nightMode, scale: scaleVal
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
    gilded_festive: {
      metal: '#E2B44F',
      inlay: '#FFF6E5',
      ribbon: '#C93B4B',
      holly: '#2E6F40',
      berry: '#D92B3A',
      velvet: '#6E1E2A',
      glow: '#FFAE38'
    },
    frost_silver: {
      metal: '#C5D3E0',
      inlay: '#EEF5FB',
      ribbon: '#2F6FD6',
      holly: '#3B7A6C',
      berry: '#8FD3F4',
      velvet: '#2A3F5F',
      glow: '#6BE6FF'
    },
    vintage_brass: {
      metal: '#C99542',
      inlay: '#F4E2C2',
      ribbon: '#9E2A2B',
      holly: '#365B3A',
      berry: '#C4382A',
      velvet: '#4A2B1D',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.gilded_festive;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const pointCount = starPoints === '8_point' ? 8 : (starPoints === '6_point' ? 6 : 5);
  const coneH = 0.155 * S;
  const rConeBot = 0.068 * S;
  const rConeTop = 0.024 * S;
  const collarY = coneH - 0.008 * S;
  const rCollar = 0.036 * S;
  const rStarOuter = starRadius * S;
  const rStarInner = rStarOuter * (pointCount === 8 ? 0.48 : (pointCount === 6 ? 0.50 : 0.44));
  const starDepth = 0.036 * S;
  const starBevel = 0.008 * S;
  const starCenterY = pointCount === 5
    ? collarY + rStarInner + 0.006 * S
    : collarY + rStarOuter - 0.022 * S;
  const rBezel = Math.min(rStarInner * 0.62, 0.058 * S);
  const rHalo = rStarInner + (rStarOuter - rStarInner) * 0.40;

  const L = strictLayout({
    S,
    pointCount,
    coneH,
    rConeBot,
    rConeTop,
    collarY,
    rCollar,
    rStarOuter,
    rStarInner,
    starDepth,
    starBevel,
    starCenterY,
    rBezel,
    rHalo
  });

  const matMetal = makeMat('mat_topper_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92,
    weathering: roleProfile.weatheringPreset
  });
  const matInlay = makeMat('mat_topper_inlay', 'primary_surface', {
    color: pal.inlay,
    roughness: 0.44,
    metalness: 0.08
  });
  const matVelvet = makeMat('mat_topper_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matRibbon = makeMat('mat_topper_ribbon', 'cloth_accent', {
    color: pal.ribbon,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matHolly = makeMat('mat_topper_holly', 'secondary_trim', {
    color: pal.holly,
    roughness: 0.74,
    metalness: 0.02
  });
  const matBerry = makeMat('mat_topper_berry', 'secondary_trim', {
    color: pal.berry,
    roughness: 0.16,
    metalness: 0.10
  });
  const matGlow = makeMat('mat_topper_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.10,
    metalness: 0.14,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gilded_festive;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_topper_metal) matByName.mat_topper_metal.color.set(p.metal);
    if (matByName.mat_topper_inlay) matByName.mat_topper_inlay.color.set(p.inlay);
    if (matByName.mat_topper_velvet) matByName.mat_topper_velvet.color.set(p.velvet);
    if (matByName.mat_topper_ribbon) matByName.mat_topper_ribbon.color.set(p.ribbon);
    if (matByName.mat_topper_holly) matByName.mat_topper_holly.color.set(p.holly);
    if (matByName.mat_topper_berry) matByName.mat_topper_berry.color.set(p.berry);
    if (matByName.mat_topper_glow) {
      matByName.mat_topper_glow.color.set(gHex);
      setDayEmissive(matByName.mat_topper_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_topper_glow, gHex, 1.55);
    }
  });

  // 1. Base Mounting Cone, Felt Rim, Spiral Coil & Studded Collar
  const coneGeo = makeLatheProfile([
    [0, 0],
    [L.rConeBot, 0],
    [L.rConeBot * 1.04, 0.014 * S],
    [L.rConeBot * 0.88, 0.034 * S],
    [L.rConeTop * 1.65, L.coneH * 0.56],
    [L.rConeTop, L.coneH * 0.88],
    [L.rConeTop * 1.22, L.coneH],
    [0, L.coneH]
  ], 22);
  const coneMesh = markNamedPart(makeMesh('topper_mount_cone', coneGeo, matMetal));
  animGroup.add(coneMesh);
  coneGeo.dispose();

  const feltRingGeo = new THREE.TorusGeometry(L.rConeBot - 0.003 * S, 0.0085 * S, 8, 24);
  const feltRing = markNamedPart(makeMesh('topper_felt_ring', feltRingGeo, matVelvet));
  feltRing.rotation.x = Math.PI * 0.5;
  feltRing.position.set(0, 0.0085 * S, 0);
  animGroup.add(feltRing);
  feltRingGeo.dispose();

  const spiralGeo = wrapRibbonOnSurface(
    (_y, t) => L.rConeBot * (1 - t) + L.rConeTop * t + 0.005 * S,
    0.022 * S,
    L.coneH - 0.020 * S,
    { turns: 2.5, samples: 44, thickness: 0.0075 * S, width: 0.009 * S, embed: 0.002 * S, profile: 'round' }
  );
  const spiralMesh = markNamedPart(makeMesh('topper_spiral_coil', spiralGeo, matMetal));
  animGroup.add(spiralMesh);
  spiralGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, -0.016 * S],
    [L.rCollar * 0.78, -0.016 * S],
    [L.rCollar, -0.004 * S],
    [L.rCollar * 1.04, 0.006 * S],
    [L.rCollar * 0.82, 0.018 * S],
    [0, 0.018 * S]
  ], 20);
  const collarMesh = markNamedPart(makeMesh('topper_neck_collar', collarGeo, matMetal));
  collarMesh.position.set(0, L.collarY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const beadGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI * 2) / 6;
    const bead = makeMesh(`topper_collar_bead_${i}`, beadGeo, matMetal);
    bead.position.set(
      Math.cos(ang) * (L.rCollar + 0.002 * S),
      L.collarY + 0.002 * S,
      Math.sin(ang) * (L.rCollar + 0.002 * S)
    );
    animGroup.add(bead);
  }
  beadGeo.dispose();

  // 2. Multi-Point Star Frame, Stepped Enamel Inlay, 3D Faceted Ridges & Fairy Bulbs
  const outerStarPts = [];
  const innerStarPts = [];
  for (let i = 0; i < L.pointCount * 2; i++) {
    const isOuter = i % 2 === 0;
    const ang = Math.PI * 0.5 + (i * Math.PI) / L.pointCount;
    const rOut = isOuter ? L.rStarOuter : L.rStarInner;
    const rIn = isOuter ? L.rStarOuter * 0.78 : L.rStarInner * 0.82;
    outerStarPts.push([Math.cos(ang) * rOut, Math.sin(ang) * rOut]);
    innerStarPts.push([Math.cos(ang) * rIn, Math.sin(ang) * rIn]);
  }

  const starFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerStarPts, L.starDepth, L.starBevel, {
    axis: 'z',
    cornerRadius: 0.005 * S,
    bevelSegments: 2
  }));
  const starFrame = markNamedPart(makeMesh('star_frame_outer', starFrameGeo, matMetal));
  starFrame.position.set(0, L.starCenterY, 0);
  animGroup.add(starFrame);
  starFrameGeo.dispose();

  const starInlayGeo = makeBeveledExtrude(innerStarPts, L.starDepth + 0.016 * S, 0.006 * S, {
    axis: 'z',
    cornerRadius: 0.004 * S,
    bevelSegments: 1
  });
  const starInlay = markNamedPart(makeMesh('star_enamel_inlay', starInlayGeo, matInlay));
  starInlay.position.set(0, L.starCenterY, 0);
  animGroup.add(starInlay);
  starInlayGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
  const bulbGeo = new THREE.SphereGeometry(0.011 * S, 8, 8);
  const bulbSocketGeo = new THREE.CylinderGeometry(0.009 * S, 0.011 * S, 0.009 * S, 8);

  for (let k = 0; k < L.pointCount; k++) {
    const aOuter = Math.PI * 0.5 + (k * Math.PI * 2) / L.pointCount;
    const aInner = Math.PI * 0.5 + ((k + 0.5) * Math.PI * 2) / L.pointCount;
    const cosO = Math.cos(aOuter);
    const sinO = Math.sin(aOuter);

    const tipDist = L.rStarOuter * 0.88;
    const zHub = L.starDepth * 0.5 + 0.017 * S;
    const zTip = L.starDepth * 0.5 + 0.003 * S;

    makeStrutBetween(
      `star_ray_ridge_f_${k}`,
      [0, L.starCenterY, zHub],
      [cosO * tipDist, L.starCenterY + sinO * tipDist, zTip],
      [0.010 * S, 0.0035 * S],
      matMetal,
      { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
    );
    makeStrutBetween(
      `star_ray_ridge_b_${k}`,
      [0, L.starCenterY, -zHub],
      [cosO * tipDist, L.starCenterY + sinO * tipDist, -zTip],
      [0.010 * S, 0.0035 * S],
      matMetal,
      { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
    );

    if (!(L.pointCount !== 5 && sinO < -0.95)) {
      const finial = makeMesh(`star_tip_finial_${k}`, finialGeo, matMetal);
      finial.position.set(
        cosO * (L.rStarOuter + 0.006 * S),
        L.starCenterY + sinO * (L.rStarOuter + 0.006 * S),
        0
      );
      finial.rotation.z = aOuter - Math.PI * 0.5;
      animGroup.add(finial);
    }

    const cosI = Math.cos(aInner);
    const sinI = Math.sin(aInner);
    const bulbDist = L.rStarInner * 0.72;
    const bx = cosI * bulbDist;
    const by = L.starCenterY + sinI * bulbDist;

    const bSockF = makeMesh(`star_bulb_socket_${k}`, bulbSocketGeo, matMetal);
    bSockF.rotation.x = Math.PI * 0.5;
    bSockF.position.set(bx, by, L.starDepth * 0.5 + 0.010 * S);
    animGroup.add(bSockF);

    const bulbF = makeMesh(`star_valley_bulb_${k}`, bulbGeo, matGlow, false);
    bulbF.position.set(bx, by, L.starDepth * 0.5 + 0.017 * S);
    animGroup.add(bulbF);
  }
  finialGeo.dispose();
  bulbGeo.dispose();
  bulbSocketGeo.dispose();

  // 3. Center Glowing Crystal Core (Front) & Filigree Medallion Crest (Back)
  const frontBezelGeo = new THREE.TorusGeometry(L.rBezel, 0.0085 * S, 10, 24);
  const frontBezel = markNamedPart(makeMesh('star_front_bezel', frontBezelGeo, matMetal));
  frontBezel.position.set(0, L.starCenterY, L.starDepth * 0.5 + 0.015 * S);
  animGroup.add(frontBezel);
  frontBezelGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.starCenterY, L.starDepth * 0.5 + 0.020 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] },
    idleMotion: { spinRpm: 8, spinAxis: 'y' }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBezel * 0.78, 0)));
  coreGeo.scale(1.0, 1.0, 0.62);
  const coreGem = markNamedPart(makeMesh('star_core_gem', coreGeo, matGlow, false));
  corePivot.add(coreGem);
  coreGeo.dispose();

  const backMedallionGeo = new THREE.CylinderGeometry(L.rBezel * 1.06, L.rBezel * 1.06, 0.014 * S, 24);
  const backMedallion = markNamedPart(makeMesh('star_back_medallion', backMedallionGeo, matMetal));
  backMedallion.rotation.x = Math.PI * 0.5;
  backMedallion.position.set(0, L.starCenterY, -(L.starDepth * 0.5 + 0.013 * S));
  animGroup.add(backMedallion);
  backMedallionGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_star_back_crest', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#523414';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 5;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.12, cy + Math.sin(a) * h * 0.12);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.34, cy + Math.sin(a) * h * 0.34);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NOEL', cx, cy, w * 0.58);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.24 });

  mountSurfaceDecal('star_back_crest', backMedallion, matCrestDecal, [L.rBezel * 1.72, L.rBezel * 1.72], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Optional Concentric Filigree Halo Ring & Velvet Holly-Berry Ribbon Bow
  if (hasFestiveTrim) {
    const haloGeo = new THREE.TorusGeometry(L.rHalo, 0.0075 * S, 8, 36);
    const haloRing = markNamedPart(makeMesh('star_halo_ring', haloGeo, matMetal));
    haloRing.position.set(0, L.starCenterY, 0);
    animGroup.add(haloRing);
    haloGeo.dispose();

    const haloPearlGeo = new THREE.SphereGeometry(0.010 * S, 8, 8);
    for (let k = 0; k < L.pointCount; k++) {
      const aInner = Math.PI * 0.5 + ((k + 0.5) * Math.PI * 2) / L.pointCount;
      const cosI = Math.cos(aInner);
      const sinI = Math.sin(aInner);
      makeStrutBetween(
        `star_halo_spoke_${k}`,
        [cosI * (L.rStarInner - 0.008 * S), L.starCenterY + sinI * (L.rStarInner - 0.008 * S), 0],
        [cosI * (L.rHalo + 0.004 * S), L.starCenterY + sinI * (L.rHalo + 0.004 * S), 0],
        0.0045 * S,
        matMetal,
        { embed: 0.004 * S, radialSeg: 6, parent: animGroup }
      );
      const pearl = makeMesh(`star_halo_pearl_${k}`, haloPearlGeo, matInlay);
      pearl.position.set(cosI * L.rHalo, L.starCenterY + sinI * L.rHalo, 0);
      animGroup.add(pearl);
    }
    haloPearlGeo.dispose();

    const bowY = L.collarY - 0.004 * S;
    const bowZ = L.rCollar + 0.008 * S;
    const knotGeo = makeRoundedBox(0.028 * S, 0.024 * S, 0.020 * S, 0.007 * S, 2, 2.3);
    const bowKnot = markNamedPart(makeMesh('holly_bow_knot', knotGeo, matRibbon));
    bowKnot.position.set(0, bowY, bowZ);
    animGroup.add(bowKnot);
    knotGeo.dispose();

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const microTilt = (rand() - 0.5) * 0.08;
      const loopGeo = makeTaperedTube([
        [sx * 0.008 * S, bowY, bowZ],
        [sx * 0.044 * S, bowY + 0.024 * S, bowZ + 0.008 * S],
        [sx * 0.056 * S, bowY + 0.004 * S, bowZ + 0.012 * S],
        [sx * 0.040 * S, bowY - 0.016 * S, bowZ + 0.006 * S],
        [sx * 0.008 * S, bowY - 0.004 * S, bowZ]
      ], [0.007 * S, 0.012 * S, 0.014 * S, 0.011 * S, 0.007 * S], 14, 8, {
        profile: 'ribbon',
        aspect: 1.85,
        normalHint: [0, 0, 1]
      });
      const loopMesh = makeMesh(`holly_bow_loop_${side}`, loopGeo, matRibbon);
      loopMesh.rotation.z = microTilt;
      animGroup.add(loopMesh);
      loopGeo.dispose();

      const tailGeo = makeTaperedTube([
        [sx * 0.008 * S, bowY - 0.006 * S, bowZ],
        [sx * 0.026 * S, bowY - 0.042 * S, bowZ + 0.016 * S],
        [sx * (0.038 + (sx > 0 ? 0.006 : 0)) * S, bowY - 0.082 * S, bowZ + 0.024 * S]
      ], [0.008 * S, 0.011 * S, 0.013 * S], 10, 6, {
        profile: 'ribbon',
        aspect: 2.1,
        normalHint: [0, 0, 1]
      });
      const tailMesh = makeMesh(`holly_bow_tail_${side}`, tailGeo, matRibbon);
      animGroup.add(tailMesh);
      tailGeo.dispose();
    }

    const leafPts = [
      [0, 0],
      [0.016 * S, 0.010 * S],
      [0.012 * S, 0.022 * S],
      [0.020 * S, 0.032 * S],
      [0, 0.048 * S],
      [-0.020 * S, 0.032 * S],
      [-0.012 * S, 0.022 * S],
      [-0.016 * S, 0.010 * S]
    ];
    const leafGeo = makeBeveledExtrude(leafPts, 0.006 * S, 0.002 * S, {
      axis: 'z',
      cornerRadius: 0.003 * S,
      bevelSegments: 1
    });
    const leafAngles = [-0.85, 0.85, 0.12];
    for (const [li, ang] of leafAngles.entries()) {
      const leaf = makeMesh(`holly_leaf_${li}`, leafGeo, matHolly);
      leaf.position.set(0, bowY + 0.004 * S, bowZ - 0.004 * S);
      leaf.rotation.set(-0.22, 0, ang);
      animGroup.add(leaf);
    }
    leafGeo.dispose();

    const berryGeo = new THREE.SphereGeometry(0.0085 * S, 8, 8);
    const berryOffsets = [[-0.008, 0.004, 0.010], [0.008, 0.003, 0.010], [0, 0.012, 0.011]];
    for (const [bi, [bx, by, bz]] of berryOffsets.entries()) {
      const berry = makeMesh(`holly_berry_${bi}`, berryGeo, matBerry);
      berry.position.set(bx * S, bowY + by * S, bowZ + bz * S);
      animGroup.add(berry);
    }
    berryGeo.dispose();
  }

  // 5. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.starCenterY + L.rStarOuter + 0.016 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('core_fx', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_topper_body',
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