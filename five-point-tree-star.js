// Asset: five_point_tree_star | Pack: holiday | OpenPoly3D V1.0 Recipe
// Sculpted double-sided five-point holiday tree topper star with coiled finial base,
// optional celestial halo ring, velvet bow, hallmark plaque, and day/night crystal core.

export const meta = {
  id: 'five_point_tree_star',
  name: 'Five Point Tree Star',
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
  affordances: ['placeable_floor', 'tree_topper', 'emissive_luminaire', 'customizable_colorway'],
  sceneTags: ['holiday', 'christmas', 'star', 'tree_topper', 'ornament', 'festive', 'luminaire'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top apex of the five-point star for attaching festive sparkle VFX or status icons',
    interior_socket: 'Hollow coiled base cavity for mounting onto a Christmas tree apex or finial rod'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gilded_heirloom',
      options: ['gilded_heirloom', 'frost_silver', 'crimson_nordic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    starRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.18,
      min: 0.13,
      max: 0.24,
      step: 0.01
    },
    hasHaloRing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFestiveBow: {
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
      label: 'Gilded Heirloom Star',
      values: {
        colorway: 'gilded_heirloom',
        accentColor: '',
        starRadius: 0.18,
        hasHaloRing: true,
        hasFestiveBow: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Frost Topper',
      values: {
        colorway: 'frost_silver',
        accentColor: '',
        starRadius: 0.14,
        hasHaloRing: false,
        hasFestiveBow: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Cathedral Star',
      values: {
        colorway: 'gilded_heirloom',
        accentColor: '',
        starRadius: 0.23,
        hasHaloRing: true,
        hasFestiveBow: true,
        nightMode: false,
        scale: 1.3
      }
    },
    night_or_state: {
      label: 'Starlight Winter Beacon',
      values: {
        colorway: 'frost_silver',
        accentColor: '#00E5FF',
        starRadius: 0.19,
        hasHaloRing: true,
        hasFestiveBow: false,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Crimson Nordic Ribbon Star',
      values: {
        colorway: 'crimson_nordic',
        accentColor: '#FF9E2C',
        starRadius: 0.20,
        hasHaloRing: false,
        hasFestiveBow: true,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'glass_bauble_ornament',
    'holiday_tinsel_garland',
    'festive_gift_box',
    'snowy_pine_christmas_tree'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gilded_heirloom', 'frost_silver', 'crimson_nordic'], 'gilded_heirloom');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const starRadius = clamp(options.starRadius, 0.13, 0.24, 0.18);
  const hasHaloRing = options.hasHaloRing !== undefined ? Boolean(options.hasHaloRing) : true;
  const hasFestiveBow = options.hasFestiveBow !== undefined ? Boolean(options.hasFestiveBow) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, starRadius, hasHaloRing, hasFestiveBow, nightMode, scale: scaleVal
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
    gilded_heirloom: {
      starBody: '#E2B44B',
      brassTrim: '#F3CE68',
      darkMetal: '#6B4D28',
      velvet: '#B8293D',
      berry: '#D93446',
      core: '#FFAE38'
    },
    frost_silver: {
      starBody: '#CBD8E6',
      brassTrim: '#E6F0FA',
      darkMetal: '#4C5E73',
      velvet: '#2F5FA8',
      berry: '#7FD1F5',
      core: '#5CE1FF'
    },
    crimson_nordic: {
      starBody: '#C43242',
      brassTrim: '#DFB052',
      darkMetal: '#593326',
      velvet: '#2A6B46',
      berry: '#F2C14E',
      core: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.gilded_heirloom;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const rOuter = starRadius * S;
  const rInner = rOuter * 0.44;
  const starDepth = 0.036 * S;
  const baseH = 0.185 * S;
  const footH = 0.024 * S;
  const rBaseBot = 0.064 * S;
  const rBaseTop = 0.028 * S;
  const rCollar = 0.032 * S;
  const starCenterY = baseH + rInner - 0.016 * S;
  const rHalo = rOuter * 0.88;
  const rTipBead = 0.014 * S;
  const rCore = rInner * 0.46;

  const L = strictLayout({
    S, rOuter, rInner, starDepth, baseH, footH, rBaseBot, rBaseTop,
    rCollar, starCenterY, rHalo, rTipBead, rCore, hasHaloRing, hasFestiveBow
  });

  const matStarBody = makeMat('mat_star_body', 'primary_surface', {
    color: pal.starBody,
    roughness: 0.34,
    metalness: 0.48,
    hdrMetalness: 0.84,
    weathering: roleProfile.weatheringPreset
  });
  const matBrassTrim = makeMat('mat_star_trim', 'metal_hardware', {
    color: pal.brassTrim,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matDarkMetal = makeMat('mat_star_backing', 'secondary_trim', {
    color: pal.darkMetal,
    roughness: 0.56,
    metalness: 0.38,
    hdrMetalness: 0.70
  });
  const matVelvet = makeMat('mat_star_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matBerry = makeMat('mat_star_berry', 'secondary_trim', {
    color: pal.berry,
    roughness: 0.20,
    metalness: 0.06
  });
  const matCore = makeMat('mat_star_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gilded_heirloom;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_star_body) matByName.mat_star_body.color.set(p.starBody);
    if (matByName.mat_star_trim) matByName.mat_star_trim.color.set(p.brassTrim);
    if (matByName.mat_star_backing) matByName.mat_star_backing.color.set(p.darkMetal);
    if (matByName.mat_star_velvet) matByName.mat_star_velvet.color.set(p.velvet);
    if (matByName.mat_star_berry) matByName.mat_star_berry.color.set(p.berry);
    if (matByName.mat_star_core) {
      matByName.mat_star_core.color.set(cHex);
      setDayEmissive(matByName.mat_star_core, cHex, 0.22);
      setNightEmissive(matByName.mat_star_core, cHex, 1.55);
    }
  });

  // Helper to build 2D 5-pointed star polygon
  const buildStarPts = (rOut, rIn) => {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const ang = Math.PI * 0.5 + (i * Math.PI) / 5;
      const r = i % 2 === 0 ? rOut : rIn;
      pts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
    }
    return pts;
  };

  // 1. Primary Sculpted Five-Pointed Star Body & Stepped Double-Sided Medallions
  const outerStarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    buildStarPts(L.rOuter, L.rInner),
    L.starDepth,
    0.011 * S,
    { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2, bevelHighlight: 0.14 }
  ));
  const starBody = markNamedPart(makeMesh('star_body', outerStarGeo, matStarBody));
  starBody.position.set(0, L.starCenterY, 0);
  animGroup.add(starBody);
  outerStarGeo.dispose();

  const insetStarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    buildStarPts(L.rOuter * 0.72, L.rInner * 0.74),
    0.012 * S,
    0.004 * S,
    { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2, bevelHighlight: 0.12 }
  ));
  for (const [sideTag, sz] of [['f', 1], ['b', -1]]) {
    const insetMesh = markNamedPart(makeMesh(`star_inset_${sideTag}`, insetStarGeo, matDarkMetal));
    insetMesh.position.set(0, L.starCenterY, sz * (L.starDepth * 0.5 + 0.005 * S));
    animGroup.add(insetMesh);
  }
  insetStarGeo.dispose();

  // 2. Sculpted 3D Radial Spine Ridges, Tip Finial Beads & Valley Fairy-Light Bulbs
  const tipBeadGeo = new THREE.SphereGeometry(L.rTipBead, 10, 8);
  const valleyBulbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));

  for (let i = 0; i < 5; i++) {
    const tipAng = Math.PI * 0.5 + (i * 2 * Math.PI) / 5;
    const tipX = Math.cos(tipAng) * L.rOuter;
    const tipY = L.starCenterY + Math.sin(tipAng) * L.rOuter;

    // Front & back raised spine ridges radiating from core to each star point
    for (const [sideTag, sz] of [['f', 1], ['b', -1]]) {
      const zStart = sz * (L.starDepth * 0.5 + 0.015 * S);
      const zEnd = sz * (L.starDepth * 0.5 + 0.003 * S);
      const ridgePts = [
        [Math.cos(tipAng) * (L.rCore * 0.9), L.starCenterY + Math.sin(tipAng) * (L.rCore * 0.9), zStart],
        [Math.cos(tipAng) * (L.rOuter * 0.52), L.starCenterY + Math.sin(tipAng) * (L.rOuter * 0.52), sz * (L.starDepth * 0.5 + 0.011 * S)],
        [Math.cos(tipAng) * (L.rOuter * 0.92), L.starCenterY + Math.sin(tipAng) * (L.rOuter * 0.92), zEnd]
      ];
      const ridgeGeo = makeTaperedTube(ridgePts, [0.011 * S, 0.009 * S, 0.0035 * S], 8, 6, {
        profile: 'd_trim',
        normalHint: [0, 0, sz]
      });
      const ridgeMesh = makeMesh(`star_ridge_${sideTag}_${i + 1}`, ridgeGeo, matBrassTrim);
      animGroup.add(ridgeMesh);
      ridgeGeo.dispose();
    }

    // Chunky brass finial bead at each outer point
    const tipBead = makeMesh(`star_tip_bead_${i + 1}`, tipBeadGeo, matBrassTrim);
    tipBead.position.set(tipX, tipY, 0);
    animGroup.add(tipBead);

    // Faceted fairy-light crystal stud at each inner valley
    const valAng = Math.PI * 0.5 + ((i + 0.5) * 2 * Math.PI) / 5;
    const valX = Math.cos(valAng) * (L.rInner * 1.03);
    const valY = L.starCenterY + Math.sin(valAng) * (L.rInner * 1.03);
    const valBulb = makeMesh(`star_valley_bulb_${i + 1}`, valleyBulbGeo, matCore, false);
    valBulb.position.set(valX, valY, 0);
    valBulb.rotation.set(0.35, 0.5 * i, valAng);
    animGroup.add(valBulb);
  }
  tipBeadGeo.dispose();
  valleyBulbGeo.dispose();

  // 3. Central Medallion Bezels & Standard Energy Core (`core_pivot`)
  const bezelProfile = [
    [0, 0],
    [L.rCore * 1.24, 0],
    [L.rCore * 1.32, 0.005 * S],
    [L.rCore * 1.18, 0.012 * S],
    [L.rCore * 0.92, 0.010 * S],
    [0, 0.008 * S]
  ];
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile(bezelProfile, 16));
  for (const [sideTag, sz] of [['f', 1], ['b', -1]]) {
    const bezel = markNamedPart(makeMesh(`core_bezel_${sideTag}`, bezelGeo, matBrassTrim));
    bezel.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    bezel.position.set(0, L.starCenterY, sz * (L.starDepth * 0.5 + 0.009 * S));
    animGroup.add(bezel);
  }
  bezelGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.starCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'z' }
  }));
  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.92, 1)));
  for (const [sideTag, sz] of [['f', 1], ['b', -1]]) {
    const gem = markNamedPart(makeMesh(`star_core_gem_${sideTag}`, coreGemGeo, matCore, false));
    gem.scale.set(1.0, 1.0, 0.55);
    gem.position.set(0, 0, sz * (L.starDepth * 0.5 + 0.018 * S));
    corePivot.add(gem);
  }
  coreGemGeo.dispose();

  // 4. Coiled Finial Base, Foot Pedestal, Support Ribs, Neck Collar & Hallmark Plaque
  const footProfile = [
    [0, 0],
    [L.rBaseBot, 0],
    [L.rBaseBot * 1.04, L.footH * 0.35],
    [L.rBaseBot * 0.92, L.footH * 0.85],
    [L.rBaseBot * 0.80, L.footH],
    [0, L.footH]
  ];
  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile(footProfile, 18));
  const baseFoot = markNamedPart(makeMesh('base_foot_ring', footGeo, matBrassTrim));
  baseFoot.position.set(0, 0, 0);
  animGroup.add(baseFoot);
  footGeo.dispose();

  // Helical coiled wire cone
  const coilPts = [];
  const coilTurns = 3.5;
  const coilSamples = 36;
  for (let i = 0; i <= coilSamples; i++) {
    const t = i / coilSamples;
    const ang = t * coilTurns * Math.PI * 2;
    const r = L.rBaseBot * 0.82 * (1 - t) + L.rBaseTop * 0.92 * t;
    const y = L.footH * 0.72 + t * (L.baseH - L.footH * 0.72);
    coilPts.push([Math.cos(ang) * r, y, Math.sin(ang) * r]);
  }
  const coilGeo = makeTaperedTube(coilPts, [0.0085 * S, 0.0072 * S, 0.0068 * S], 40, 8, {
    profile: 'round'
  });
  const baseCoil = markNamedPart(makeMesh('base_spiral_coil', coilGeo, matBrassTrim));
  animGroup.add(baseCoil);
  coilGeo.dispose();

  // 3 structural brass ribs bridging base foot to upper neck collar
  for (let i = 0; i < 3; i++) {
    const ang = (i * 2 * Math.PI) / 3 + Math.PI / 6;
    const pBot = [Math.cos(ang) * (L.rBaseBot * 0.74), L.footH * 0.75, Math.sin(ang) * (L.rBaseBot * 0.74)];
    const pTop = [Math.cos(ang) * (L.rBaseTop * 0.82), L.baseH - 0.008 * S, Math.sin(ang) * (L.rBaseTop * 0.82)];
    makeStrutBetween(`base_rib_${i + 1}`, pBot, pTop, [0.0055 * S, 0.0045 * S], matDarkMetal, {
      embed: 0.008 * S,
      radialSeg: 6,
      parent: animGroup
    });
  }

  // Tiered neck collar embedding into bottom valley of star
  const collarProfile = [
    [0, -0.018 * S],
    [L.rBaseTop * 0.92, -0.018 * S],
    [L.rCollar * 1.12, -0.004 * S],
    [L.rCollar * 0.94, 0.014 * S],
    [L.rCollar * 0.76, 0.026 * S],
    [0, 0.026 * S]
  ];
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile(collarProfile, 16));
  const neckCollar = markNamedPart(makeMesh('neck_collar', collarGeo, matBrassTrim));
  neckCollar.position.set(0, L.baseH, 0);
  animGroup.add(neckCollar);
  collarGeo.dispose();

  // Unobstructed front hallmark plaque on the base pedestal with 256px canvas decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.020 * S, 0.012 * S, 0.003 * S, 1, 2.6));
  const basePlaque = markNamedPart(makeMesh('base_hallmark_plaque', plaqueGeo, matDarkMetal));
  basePlaque.position.set(0, L.footH * 0.52, L.rBaseBot * 0.96);
  animGroup.add(basePlaque);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_star_hallmark_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F3CE68';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFE499';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NOEL ★', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.24 });
  mountSurfaceDecal('base_hallmark_decal', basePlaque, matPlaqueDecal, [0.044 * S, 0.015 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 5. Optional Structure A: Celestial Outer Halo Ring & Radial Struts (`hasHaloRing`)
  if (L.hasHaloRing) {
    const haloPts = [];
    const haloSamples = 32;
    for (let i = 0; i < haloSamples; i++) {
      const ang = (i / haloSamples) * Math.PI * 2;
      haloPts.push([Math.cos(ang) * L.rHalo, L.starCenterY + Math.sin(ang) * L.rHalo, 0]);
    }
    const haloGeo = makeTaperedTube(haloPts, 0.0075 * S, 36, 8, { closed: true, profile: 'round' });
    const haloMesh = markNamedPart(makeMesh('star_halo_ring', haloGeo, matBrassTrim));
    animGroup.add(haloMesh);
    haloGeo.dispose();

    const haloBeadGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (let i = 0; i < 5; i++) {
      const valAng = Math.PI * 0.5 + ((i + 0.5) * 2 * Math.PI) / 5;
      const pInner = [Math.cos(valAng) * (L.rInner * 0.94), L.starCenterY + Math.sin(valAng) * (L.rInner * 0.94), 0];
      const pOuter = [Math.cos(valAng) * L.rHalo, L.starCenterY + Math.sin(valAng) * L.rHalo, 0];
      makeStrutBetween(`halo_strut_${i + 1}`, pInner, pOuter, [0.0045 * S, 0.0045 * S], matBrassTrim, {
        embed: 0.007 * S,
        radialSeg: 6,
        parent: animGroup
      });

      const hBead = makeMesh(`halo_bead_${i + 1}`, haloBeadGeo, matStarBody);
      hBead.position.set(pOuter[0], pOuter[1], 0);
      animGroup.add(hBead);
    }
    haloBeadGeo.dispose();
  }

  // 6. Optional Structure B: Stylized Velvet Holiday Bow & Holly Berries (`hasFestiveBow`)
  if (L.hasFestiveBow) {
    const bowY = L.baseH - 0.004 * S;
    const bowZ = L.rCollar * 0.92;
    const knotGeo = makeRoundedBox(0.032 * S, 0.026 * S, 0.022 * S, 0.009 * S, 2, 2.35);
    const bowKnot = markNamedPart(makeMesh('bow_knot', knotGeo, matVelvet));
    bowKnot.position.set(0, bowY, bowZ);
    animGroup.add(bowKnot);
    knotGeo.dispose();

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const asym = (rand() - 0.5) * 0.006 * S;
      const loopPts = [
        [sx * 0.008 * S, bowY, bowZ],
        [sx * 0.044 * S, bowY + 0.024 * S + asym, bowZ + 0.006 * S],
        [sx * 0.068 * S, bowY + 0.004 * S, bowZ - 0.002 * S],
        [sx * 0.046 * S, bowY - 0.022 * S, bowZ + 0.004 * S],
        [sx * 0.008 * S, bowY - 0.004 * S, bowZ]
      ];
      const loopGeo = makeTaperedTube(loopPts, [0.009 * S, 0.015 * S, 0.016 * S, 0.014 * S, 0.009 * S], 16, 8, {
        profile: 'ribbon',
        aspect: 0.48,
        normalHint: [0, 0, 1]
      });
      const loopMesh = markNamedPart(makeMesh(`bow_loop_${sideTag}`, loopGeo, matVelvet));
      animGroup.add(loopMesh);
      loopGeo.dispose();

      const tailLen = sx > 0 ? 0.088 * S : 0.074 * S;
      const tailPts = [
        [sx * 0.010 * S, bowY - 0.006 * S, bowZ],
        [sx * 0.028 * S, bowY - tailLen * 0.45, bowZ + 0.010 * S],
        [sx * 0.042 * S, bowY - tailLen, bowZ + 0.004 * S]
      ];
      const tailGeo = makeTaperedTube(tailPts, [0.010 * S, 0.013 * S, 0.015 * S], 10, 6, {
        profile: 'ribbon',
        aspect: 0.36,
        normalHint: [0, 0, 1]
      });
      const tailMesh = markNamedPart(makeMesh(`bow_tail_${sideTag}`, tailGeo, matVelvet));
      animGroup.add(tailMesh);
      tailGeo.dispose();
    }

    const berryGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const [bi, bx, by, bz] of [[1, 0, 0.004, 0.012], [2, -0.009, -0.004, 0.011], [3, 0.009, -0.004, 0.011]]) {
      const berry = makeMesh(`holly_berry_${bi}`, berryGeo, matBerry);
      berry.position.set(bx * S, bowY + by * S, bowZ + bz * S);
      animGroup.add(berry);
    }
    berryGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.starCenterY + L.rOuter + L.rTipBead, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [0, L.footH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status'],
    provides: 'prop_small'
  });

  addAutoCollider(animGroup, {
    name: 'col_tree_star_body',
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