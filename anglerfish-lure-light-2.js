// Asset: anglerfish_lure_light | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Stylized deep-sea anglerfish lure standing lamp with overarching illicium stalk,
// swaying bioluminescent esca lantern, detachable barnacle cluster, and protective brass cage.

export const meta = {
  id: 'anglerfish_lure_light',
  name: 'Anglerfish Lure Light',
  pack: 'lighting_lamps',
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
  affordances: ['placeable_floor', 'light_source', 'day_night_emissive', 'customizable_colorway'],
  sceneTags: ['lamp', 'lantern', 'anglerfish', 'underwater', 'nautical', 'bioluminescent', 'lighting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    lure_fx: 'Center of the bioluminescent esca bulb for glow halos or floating spore VFX',
    top_stack: 'Top crest of the anglerfish hood for perched birds or status signifiers',
    base_slot_1: 'Front-left plinth ledge for small nautical props or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'abyssal_brass',
      options: ['abyssal_brass', 'biolum_coral', 'sunken_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lampHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.65,
      min: 2.20,
      max: 3.35,
      step: 0.05
    },
    hasBarnacleCluster: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasProtectiveCage: {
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
      label: 'Abyssal Brass Lamp',
      values: { colorway: 'abyssal_brass', accentColor: '', lampHeight: 2.65, hasBarnacleCluster: true, hasProtectiveCage: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sunken Post',
      values: { colorway: 'sunken_iron', accentColor: '', lampHeight: 2.20, hasBarnacleCluster: false, hasProtectiveCage: false, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Reef Beacon',
      values: { colorway: 'biolum_coral', accentColor: '', lampHeight: 3.30, hasBarnacleCluster: true, hasProtectiveCage: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Abyssal Glow',
      values: { colorway: 'abyssal_brass', accentColor: '#00E5FF', lampHeight: 2.75, hasBarnacleCluster: true, hasProtectiveCage: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Amber Wharf Lantern',
      values: { colorway: 'biolum_coral', accentColor: '#FF9E2C', lampHeight: 2.95, hasBarnacleCluster: false, hasProtectiveCage: true, nightMode: true, scale: 1.05 }
    }
  },
  relatedAssets: [
    'barnacle_mooring_bollard',
    'diving_bell_lantern',
    'bioluminescent_coral_buoy',
    'nautical_depth_signpost'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['abyssal_brass', 'biolum_coral', 'sunken_iron'], 'abyssal_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lampHeight = clamp(options.lampHeight, 2.20, 3.35, 2.65);
  const hasBarnacleCluster = options.hasBarnacleCluster !== undefined ? Boolean(options.hasBarnacleCluster) : true;
  const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, lampHeight, hasBarnacleCluster, hasProtectiveCage, nightMode, scale: scaleVal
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
    abyssal_brass: {
      stone: '#48525E',
      iron: '#2E3742',
      brass: '#D4A24C',
      patina: '#2E7D78',
      rope: '#9C784E',
      coral: '#E06D5B',
      glass: '#9BE8F8',
      glow: '#00E5FF'
    },
    biolum_coral: {
      stone: '#524B5E',
      iron: '#343248',
      brass: '#E2A858',
      patina: '#3B8C75',
      rope: '#A98456',
      coral: '#F06A8A',
      glass: '#B8F2FF',
      glow: '#FF3B6B'
    },
    sunken_iron: {
      stone: '#424952',
      iron: '#272D36',
      brass: '#A88B54',
      patina: '#3E5F63',
      rope: '#7D6548',
      coral: '#C87B5A',
      glass: '#8ECAE6',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.abyssal_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = lampHeight * S;
  const plinthH = 0.20 * S;
  const plinthStepH = 0.24 * S;
  const plinthW = 0.64 * S;
  const plinthD = 0.64 * S;
  const rPlinth = 0.30 * S;
  const postBaseY = plinthH + plinthStepH;
  const postTopY = totalH * 0.78;
  const postCurveZ = -0.14 * S;
  const crestY = postTopY + 0.04 * S;
  const crestZ = postCurveZ + 0.03 * S;
  const stalkReach = 0.68 * S;
  const stalkArchY = totalH * 0.985;
  const stalkTipY = totalH * 0.855;
  const stalkTipZ = crestZ + stalkReach;
  const rBulb = 0.135 * S;
  const bulbH = 0.30 * S;
  const rCore = 0.068 * S;

  const L = strictLayout({
    S,
    totalH,
    plinthH,
    plinthStepH,
    plinthW,
    plinthD,
    rPlinth,
    postBaseY,
    postTopY,
    postCurveZ,
    crestY,
    crestZ,
    stalkReach,
    stalkArchY,
    stalkTipY,
    stalkTipZ,
    rBulb,
    bulbH,
    rCore,
    hasBarnacleCluster,
    hasProtectiveCage
  });

  const matStone = makeMat('mat_lamp_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, aoAxis: 'y', aoBottom: 0.62, aoTop: 1.0
  });
  const matIron = makeMat('mat_lamp_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matPatina = makeMat('mat_lamp_patina', 'secondary_trim', {
    color: pal.patina, roughness: 0.54, metalness: 0.16,
    microTexture: true, microKind: 'scales'
  });
  const matRope = makeMat('mat_lamp_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket'
  });
  const matCoral = makeMat('mat_lamp_coral', 'organic_skin', {
    color: pal.coral, roughness: 0.46, metalness: 0.04,
    microTexture: true, microKind: 'hide_wrinkle'
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide,
    transparentLayer: 'outer', renderOrder: 6
  });
  const matLureCore = makeMat('mat_lure_core', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLurePolyp = makeMat('mat_lure_polyp', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerMaterialEffect(matLureCore, {
    pulseHz: 0.65,
    pulseAmpRange: [0.84, 1.16]
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.abyssal_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lamp_stone) matByName.mat_lamp_stone.color.set(p.stone);
    if (matByName.mat_lamp_iron) matByName.mat_lamp_iron.color.set(p.iron);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
    if (matByName.mat_lamp_patina) matByName.mat_lamp_patina.color.set(p.patina);
    if (matByName.mat_lamp_rope) matByName.mat_lamp_rope.color.set(p.rope);
    if (matByName.mat_lamp_coral) matByName.mat_lamp_coral.color.set(p.coral);
    if (matByName.mat_lamp_glass) matByName.mat_lamp_glass.color.set(p.glass);
    if (matByName.mat_lure_core) {
      matByName.mat_lure_core.color.set(gHex);
      setDayEmissive(matByName.mat_lure_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lure_core, gHex, 1.55);
    }
    if (matByName.mat_lure_polyp) {
      matByName.mat_lure_polyp.color.set(gHex);
      setDayEmissive(matByName.mat_lure_polyp, gHex, 0.14);
      setNightEmissive(matByName.mat_lure_polyp, gHex, 1.15);
    }
  });

  const baseGroup = markNamedPart(K.makeGroup('lamp_pedestal_group'));
  animGroup.add(baseGroup);

  const plinthLowerGeo = bakeConvexEdgeHighlight(makeFaceted(
    makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, { segments: 2, smoothness: 2.4, taper: 0.90 })
  ));
  const plinthLower = markNamedPart(makeMesh('lamp_plinth_lower', plinthLowerGeo, matStone));
  plinthLower.position.set(0, L.plinthH * 0.5, 0);
  baseGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plinthW * 0.76, L.plinthStepH, L.plinthD * 0.76, 0.024 * S, {
      segments: 2, smoothness: 2.35, taper: 0.86, flatAxes: ['z']
    })
  );
  const plinthUpper = markNamedPart(makeMesh('lamp_plinth_upper', plinthUpperGeo, matStone));
  plinthUpper.position.set(0, L.plinthH + L.plinthStepH * 0.5 - 0.012 * S, 0);
  baseGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  const collarLatheGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.21 * S, 0],
    [0.22 * S, 0.032 * S],
    [0.18 * S, 0.065 * S],
    [0.145 * S, 0.088 * S],
    [0.155 * S, 0.115 * S],
    [0.115 * S, 0.142 * S],
    [0, 0.142 * S]
  ], 16, null, 28));
  const baseCollar = markNamedPart(makeMesh('lamp_base_collar', collarLatheGeo, matBrass));
  baseCollar.position.set(0, L.postBaseY - 0.022 * S, 0);
  baseGroup.add(baseCollar);
  collarLatheGeo.dispose();

  const clawPts = [
    [-0.048 * S, 0],
    [0.048 * S, 0],
    [0.062 * S, 0.055 * S],
    [0.032 * S, 0.155 * S],
    [-0.032 * S, 0.155 * S],
    [-0.062 * S, 0.055 * S]
  ];
  const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clawPts, 0.085 * S, 0.012 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

  for (const [idx, ang] of [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25].entries()) {
    const cx = Math.cos(ang) * (L.rPlinth * 0.94);
    const cz = Math.sin(ang) * (L.rPlinth * 0.94);
    const claw = makeMesh(`lamp_anchor_claw_${idx + 1}`, clawGeo, matIron);
    claw.position.set(cx, 0.002 * S, cz);
    claw.rotation.y = Math.atan2(cx, cz);
    baseGroup.add(claw);

    const rivet = makeMesh(`lamp_collar_rivet_${idx + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.cos(ang) * 0.182 * S, L.postBaseY + 0.045 * S, Math.sin(ang) * 0.182 * S);
    baseGroup.add(rivet);
  }
  clawGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_lamp_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2216';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#6E552A';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.20, h * 0.5, 16, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#F3D08A';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ABYSS 400M', w * 0.60, h * 0.52, w * 0.62);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.34 });

  mountSurfaceDecal('lamp_front_plaque', plinthUpper, matPlaqueDecal, [0.24 * S, 0.115 * S], {
    face: '+z',
    offsetUV: [0, 0.004 * S],
    surfaceOffset: 0.0045 * S,
    parent: baseGroup
  });

  const stemPts = [
    [0, L.postBaseY - 0.04 * S, 0],
    [0, L.postBaseY + (L.postTopY - L.postBaseY) * 0.26, -0.02 * S],
    [0, L.postBaseY + (L.postTopY - L.postBaseY) * 0.56, -0.095 * S],
    [0, L.postBaseY + (L.postTopY - L.postBaseY) * 0.82, L.postCurveZ],
    [0, L.postTopY, L.crestZ]
  ];
  const stemRadii = [0.105 * S, 0.088 * S, 0.072 * S, 0.062 * S, 0.068 * S];
  const stemGeo = makeTaperedTube(stemPts, stemRadii, 20, 12, { normalHint: [0, 0, 1] });
  const stemMesh = markNamedPart(makeMesh('lamp_iron_stem', stemGeo, matIron));
  animGroup.add(stemMesh);
  stemGeo.dispose();

  const ropeWrapGeo = wrapRibbonOnSurface(
    (y) => {
      const t = (y - L.postBaseY) / Math.max(0.1, L.postTopY - L.postBaseY);
      return (0.104 - t * 0.032) * S;
    },
    L.postBaseY + 0.12 * S,
    L.postBaseY + 0.42 * S,
    { turns: 4.5, samples: 44, thickness: 0.018 * S, width: 0.036 * S, embed: 0.004 * S, profile: 'round' }
  );
  const ropeWrap = markNamedPart(makeMesh('lamp_rope_wrap', ropeWrapGeo, matRope));
  ropeWrap.position.set(0, 0, -0.012 * S);
  animGroup.add(ropeWrap);
  ropeWrapGeo.dispose();

  const hatchY = L.postBaseY + (L.postTopY - L.postBaseY) * 0.34;
  const hatchZ = -0.102 * S;
  const hatchGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.115 * S, 0.21 * S, 0.055 * S, 0.020 * S, 0.018 * S, 0.008 * S, { upAxis: '-z' }));
  const hatchMesh = markNamedPart(makeMesh('lamp_rear_hatch', hatchGeo, matBrass));
  hatchMesh.position.set(0, hatchY, hatchZ);
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  const hatchLatchGeo = makeRoundedBox(0.024 * S, 0.068 * S, 0.026 * S, 0.006 * S, 1, 2.5);
  const hatchLatch = makeMesh('lamp_rear_latch', hatchLatchGeo, matIron);
  hatchLatch.position.set(0, hatchY, hatchZ - 0.028 * S);
  animGroup.add(hatchLatch);
  hatchLatchGeo.dispose();

  const bandRingGeo = new THREE.TorusGeometry(0.080 * S, 0.018 * S, 8, 16);
  for (const [bIdx, by, bz] of [[1, L.postBaseY + (L.postTopY - L.postBaseY) * 0.52, -0.088 * S], [2, L.postTopY - 0.14 * S, L.postCurveZ + 0.015 * S]]) {
    const band = makeMesh(`lamp_stem_band_${bIdx}`, bandRingGeo, matBrass);
    band.rotation.x = Math.PI * 0.5;
    band.position.set(0, by, bz);
    animGroup.add(band);
  }
  bandRingGeo.dispose();

  const spineFinPts = [
    [0, -0.05 * S],
    [0.10 * S, -0.02 * S],
    [0.03 * S, 0.06 * S],
    [-0.02 * S, 0.04 * S]
  ];
  const spineFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spineFinPts, 0.026 * S, 0.006 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  for (const [fIdx, fy, fz, fScale] of [
    [1, L.postBaseY + (L.postTopY - L.postBaseY) * 0.62, -0.155 * S, 0.85],
    [2, L.postBaseY + (L.postTopY - L.postBaseY) * 0.76, -0.195 * S, 1.05],
    [3, L.postBaseY + (L.postTopY - L.postBaseY) * 0.90, -0.180 * S, 0.92]
  ]) {
    const fin = makeMesh(`lamp_dorsal_spine_${fIdx}`, spineFinGeo, matPatina);
    fin.position.set(0, fy, fz);
    fin.scale.setScalar(fScale);
    fin.rotation.y = Math.PI;
    animGroup.add(fin);
  }
  spineFinGeo.dispose();

  const hoodGeo = makeSmoothBlob(0.145 * S, {
    wSeg: 16, hSeg: 12, amp: 0.045, freq: 2.2, scaleX: 1.08, scaleY: 0.92, scaleZ: 1.48, seed: 19
  });
  const hoodMesh = markNamedPart(makeMesh('angler_crest_hood', hoodGeo, matPatina));
  hoodMesh.position.set(0, L.crestY + 0.04 * S, L.crestZ + 0.04 * S);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const browVisorGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.04 * S],
    [0.135 * S, -0.035 * S],
    [0.165 * S, 0.02 * S],
    [0.145 * S, 0.08 * S],
    [0.085 * S, 0.115 * S],
    [0, 0.125 * S]
  ], 14, [1.06, 0.95, 1.25], 24));
  const browVisor = markNamedPart(makeMesh('angler_brass_brow', browVisorGeo, matBrass));
  browVisor.position.set(0, L.crestY + 0.055 * S, L.crestZ + 0.055 * S);
  animGroup.add(browVisor);
  browVisorGeo.dispose();

  const crestFinPts = [
    [-0.12 * S, 0],
    [0.14 * S, 0.01 * S],
    [0.06 * S, 0.14 * S],
    [-0.08 * S, 0.18 * S],
    [-0.17 * S, 0.09 * S]
  ];
  const crestFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestFinPts, 0.030 * S, 0.007 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const crestFin = markNamedPart(makeMesh('angler_top_crest_fin', crestFinGeo, matBrass));
  crestFin.position.set(0, L.crestY + 0.135 * S, L.crestZ + 0.015 * S);
  animGroup.add(crestFin);
  crestFinGeo.dispose();

  const eyeRimGeo = new THREE.TorusGeometry(0.034 * S, 0.011 * S, 8, 14);
  const eyeGlowGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
  const cheekFinPts = [
    [0, 0],
    [0.09 * S, -0.025 * S],
    [0.065 * S, -0.095 * S],
    [-0.01 * S, -0.055 * S]
  ];
  const cheekFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekFinPts, 0.020 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const eyeRim = makeMesh(`angler_eye_rim_${tag}`, eyeRimGeo, matBrass);
    eyeRim.rotation.y = sx * Math.PI * 0.44;
    eyeRim.position.set(sx * 0.148 * S, L.crestY + 0.045 * S, L.crestZ + 0.125 * S);
    animGroup.add(eyeRim);

    const eyeGlow = makeMesh(`angler_eye_glow_${tag}`, eyeGlowGeo, matLurePolyp, false);
    eyeGlow.position.set(sx * 0.152 * S, L.crestY + 0.045 * S, L.crestZ + 0.128 * S);
    animGroup.add(eyeGlow);

    const cheekFin = makeMesh(`angler_cheek_fin_${tag}`, cheekFinGeo, matPatina);
    cheekFin.position.set(sx * 0.135 * S, L.crestY + 0.01 * S, L.crestZ + 0.02 * S);
    cheekFin.scale.x = sx;
    cheekFin.rotation.y = -sx * 0.45;
    animGroup.add(cheekFin);
  }
  eyeRimGeo.dispose();
  eyeGlowGeo.dispose();
  cheekFinGeo.dispose();

  const stalkPts = [
    [0, L.crestY + 0.09 * S, L.crestZ + 0.08 * S],
    [0, L.stalkArchY - 0.03 * S, L.crestZ + L.stalkReach * 0.34],
    [0, L.stalkArchY, L.crestZ + L.stalkReach * 0.68],
    [0, L.stalkTipY + 0.09 * S, L.stalkTipZ - 0.06 * S],
    [0, L.stalkTipY, L.stalkTipZ]
  ];
  const stalkRadii = [0.048 * S, 0.038 * S, 0.030 * S, 0.024 * S, 0.026 * S];
  const stalkGeo = makeTaperedTube(stalkPts, stalkRadii, 22, 10, { normalHint: [0, 1, 0] });
  const stalkMesh = markNamedPart(makeMesh('angler_illicium_stalk', stalkGeo, matIron));
  animGroup.add(stalkMesh);
  stalkGeo.dispose();

  const stalkTipCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.025 * S],
    [0.036 * S, -0.025 * S],
    [0.044 * S, 0],
    [0.032 * S, 0.032 * S],
    [0, 0.035 * S]
  ], 12, null, 25));
  const stalkTipCollar = makeMesh('angler_stalk_tip_collar', stalkTipCollarGeo, matBrass);
  stalkTipCollar.position.set(0, L.stalkTipY, L.stalkTipZ);
  animGroup.add(stalkTipCollar);
  stalkTipCollarGeo.dispose();

  const lurePivot = markNamedPart(mountPivotAtLocal('lure_pivot', animGroup, [0, L.stalkTipY, L.stalkTipZ], {
    role: 'pendulum_lure',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-22, 22], z: [-18, 18] },
    idleMotion: { swayAmpDeg: 5.5, swayHz: 0.55 }
  }));

  const bailStrut = makeStrutBetween('lure_hang_bail', [0, 0.012 * S, 0], [0, -0.082 * S, 0], [0.012 * S, 0.012 * S], matBrass, {
    embed: 0.012 * S, radialSeg: 8
  });
  lurePivot.add(bailStrut);

  const linkRingGeo = new THREE.TorusGeometry(0.024 * S, 0.008 * S, 8, 12);
  const linkRing = makeMesh('lure_hang_ring', linkRingGeo, matBrass);
  linkRing.position.set(0, -0.038 * S, 0);
  lurePivot.add(linkRing);
  linkRingGeo.dispose();

  const lanternCapY = -0.085 * S;
  const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.025 * S],
    [0.048 * S, 0.018 * S],
    [0.105 * S, -0.018 * S],
    [0.165 * S, -0.068 * S],
    [0.175 * S, -0.092 * S],
    [0.115 * S, -0.098 * S],
    [0, -0.098 * S]
  ], 16, null, 24));
  const lanternCap = markNamedPart(makeMesh('lure_lantern_cap', lanternCapGeo, matBrass));
  lanternCap.position.set(0, lanternCapY, 0);
  lurePivot.add(lanternCap);
  lanternCapGeo.dispose();

  const bulbCenterY = lanternCapY - 0.085 * S - L.bulbH * 0.48;
  const bulbGeo = makeLatheProfile([
    [0, L.bulbH * 0.52],
    [L.rBulb * 0.58, L.bulbH * 0.48],
    [L.rBulb * 0.96, L.bulbH * 0.16],
    [L.rBulb, -L.bulbH * 0.08],
    [L.rBulb * 0.78, -L.bulbH * 0.38],
    [L.rBulb * 0.34, -L.bulbH * 0.50],
    [0, -L.bulbH * 0.52]
  ], 18, null, 45);
  const bulbMesh = markNamedPart(makeMesh('lure_glass_bulb', bulbGeo, matGlass, false));
  bulbMesh.position.set(0, bulbCenterY, 0);
  lurePivot.add(bulbMesh);
  bulbGeo.dispose();

  const finialY = bulbCenterY - L.bulbH * 0.50;
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.022 * S],
    [0.068 * S, 0.018 * S],
    [0.056 * S, -0.024 * S],
    [0.028 * S, -0.068 * S],
    [0.012 * S, -0.105 * S],
    [0, -0.115 * S]
  ], 12, null, 26));
  const finialMesh = markNamedPart(makeMesh('lure_bottom_finial', finialGeo, matBrass));
  finialMesh.position.set(0, finialY, 0);
  lurePivot.add(finialMesh);
  finialGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lurePivot, [0, bulbCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.85 }
  }));

  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
  coreGeo.scale(0.88, 1.32, 0.88);
  const coreMesh = markNamedPart(makeMesh('lure_esca_core', coreGeo, matLureCore, false));
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const coreRingGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.008 * S, 6, 14);
  const coreRing = makeMesh('lure_core_ring', coreRingGeo, matBrass, false);
  coreRing.rotation.x = Math.PI * 0.42;
  corePivot.add(coreRing);
  coreRingGeo.dispose();

  const filamentGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.05, freq: 2.0, scaleY: 1.8, seed: 3 });
  for (const [fIdx, ang] of [0, Math.PI * 0.67, Math.PI * 1.33].entries()) {
    const fil = makeMesh(`lure_filament_${fIdx + 1}`, filamentGeo, matLurePolyp, false);
    fil.position.set(Math.cos(ang) * L.rCore * 0.82, -L.rCore * 0.72, Math.sin(ang) * L.rCore * 0.82);
    corePivot.add(fil);
  }
  filamentGeo.dispose();

  if (L.hasProtectiveCage) {
    const cageRingGeo = new THREE.TorusGeometry(L.rBulb * 1.07, 0.011 * S, 8, 18);
    const cageRing = markNamedPart(makeMesh('lure_cage_equator_ring', cageRingGeo, matBrass));
    cageRing.rotation.x = Math.PI * 0.5;
    cageRing.position.set(0, bulbCenterY - 0.01 * S, 0);
    lurePivot.add(cageRing);
    cageRingGeo.dispose();

    for (const [rIdx, ang] of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5].entries()) {
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const ribPts = [
        [ca * 0.125 * S, lanternCapY - 0.075 * S, sa * 0.125 * S],
        [ca * (L.rBulb * 1.13), bulbCenterY + L.bulbH * 0.16, sa * (L.rBulb * 1.13)],
        [ca * (L.rBulb * 1.11), bulbCenterY - L.bulbH * 0.16, sa * (L.rBulb * 1.11)],
        [ca * 0.052 * S, finialY + 0.008 * S, sa * 0.052 * S]
      ];
      const ribGeo = makeTaperedTube(ribPts, [0.012 * S, 0.010 * S, 0.010 * S, 0.011 * S], 12, 8);
      const rib = makeMesh(`lure_cage_rib_${rIdx + 1}`, ribGeo, matBrass);
      lurePivot.add(rib);
      ribGeo.dispose();
    }
  }

  if (L.hasBarnacleCluster) {
    const barnacleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.058 * S, 0],
      [0.052 * S, 0.032 * S],
      [0.034 * S, 0.068 * S],
      [0.022 * S, 0.072 * S],
      [0, 0.052 * S]
    ], 10, null, 22));
    const polypGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);

    const clusterSpots = [
      [-0.22 * S, L.plinthH - 0.012 * S, 0.19 * S, 1.15, 0.18],
      [-0.27 * S, L.plinthH - 0.014 * S, 0.07 * S, 0.85, -0.14],
      [0.24 * S, L.plinthH - 0.012 * S, -0.16 * S, 1.05, 0.22],
      [0.19 * S, L.plinthH - 0.012 * S, -0.24 * S, 0.78, -0.18],
      [-0.18 * S, L.plinthH - 0.012 * S, -0.21 * S, 0.92, 0.12]
    ];
    for (const [bIdx, [bx, by, bz, bScale, bTilt]] of clusterSpots.entries()) {
      const barnacle = makeMesh(`lamp_barnacle_${bIdx + 1}`, barnacleGeo, matCoral);
      barnacle.position.set(bx, by, bz);
      barnacle.scale.setScalar(bScale);
      barnacle.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, bTilt);
      baseGroup.add(barnacle);

      if (bIdx < 3) {
        const polyp = makeMesh(`lamp_coral_polyp_${bIdx + 1}`, polypGeo, matLurePolyp, false);
        polyp.position.set(bx, by + 0.062 * S * bScale, bz);
        baseGroup.add(polyp);
      }
    }
    barnacleGeo.dispose();
    polypGeo.dispose();

    const coilGeo = new THREE.TorusGeometry(0.115 * S, 0.026 * S, 8, 16);
    const baseCoil = markNamedPart(makeMesh('lamp_base_rope_coil', coilGeo, matRope));
    baseCoil.rotation.x = Math.PI * 0.5;
    baseCoil.position.set(0.24 * S, 0.024 * S, 0.22 * S);
    baseGroup.add(baseCoil);
    coilGeo.dispose();
  }

  rivetGeo.dispose();

  addSocket('lure_fx', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('top_stack', animGroup, [0, L.crestY + 0.28 * S, L.crestZ + 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('base_slot_1', animGroup, [0.22 * S, L.plinthH, 0.22 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([baseGroup, stemMesh, hoodMesh, stalkMesh], {
    name: 'col_lamp_post',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lurePivot, {
    name: 'col_lure_lantern',
    type: 'sphere',
    parentNode: lurePivot,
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