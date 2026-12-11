// Asset: hardwood_beam | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'hardwood_beam',
  name: 'Hardwood Beam',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_material', 'stackable_surface', 'customizable_colorway'],
  sceneTags: ['crafting', 'resource', 'hardwood', 'beam', 'timber', 'woodworking', 'construction', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of hardwood beam for stacking additional beams, crates, or lanterns',
    slot_1: 'Left upper beam surface mount point for small workshop tools or hardware',
    slot_2: 'Right upper beam surface mount point for small workshop tools or hardware'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'seasoned_oak',
      options: ['seasoned_oak', 'smoked_walnut', 'aged_teak']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    beamLength: {
      type: 'number',
      group: 'proportion',
      default: 1.60,
      min: 1.10,
      max: 2.20,
      step: 0.10
    },
    strapCount: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 0,
      max: 4,
      step: 1
    },
    hasEndTenons: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Seasoned Oak Timber',
      values: { colorway: 'seasoned_oak', accentColor: '', beamLength: 1.60, strapCount: 2, hasEndTenons: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Short Bare Lumber',
      values: { colorway: 'aged_teak', accentColor: '', beamLength: 1.10, strapCount: 0, hasEndTenons: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Reinforced Girder',
      values: { colorway: 'smoked_walnut', accentColor: '', beamLength: 2.20, strapCount: 4, hasEndTenons: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Survey-Tagged Night Timber',
      values: { colorway: 'smoked_walnut', accentColor: '#FF9E2C', beamLength: 1.70, strapCount: 3, hasEndTenons: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Ironbound Flat-End Beam',
      values: { colorway: 'aged_teak', accentColor: '#00E5FF', beamLength: 1.40, strapCount: 2, hasEndTenons: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'rough_timber_plank_stack',
    'forged_iron_bracket_kit',
    'carpenter_sawhorse',
    'wooden_mallet_chisel_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['seasoned_oak', 'smoked_walnut', 'aged_teak'], 'seasoned_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const beamLength = clamp(options.beamLength, 1.10, 2.20, 1.60);
  const strapCount = clampInt(options.strapCount, 0, 4, 2);
  const hasEndTenons = options.hasEndTenons !== undefined ? Boolean(options.hasEndTenons) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, beamLength, strapCount, hasEndTenons, nightMode, scale: scaleVal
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
    seasoned_oak:  { wood: '#9C6B3F', darkWood: '#6E4726', lightWood: '#C2925E', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C' },
    smoked_walnut: { wood: '#69452C', darkWood: '#462C1B', lightWood: '#966A46', iron: '#30363F', brass: '#C99742', glow: '#FF9E2C' },
    aged_teak:     { wood: '#875534', darkWood: '#59361F', lightWood: '#B58052', iron: '#434A54', brass: '#DFB158', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.seasoned_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const beamL = beamLength * S;
  const beamH = 0.26 * S;
  const beamD = 0.28 * S;
  const skidH = 0.056 * S;
  const skidW = 0.105 * S;
  const skidD = beamD + 0.088 * S;
  const skidOffsetX = beamL * 0.34;
  const beamCenterY = skidH + beamH * 0.5 - 0.008 * S;
  const beamTopY = beamCenterY + beamH * 0.5;
  const tenonLen = 0.115 * S;
  const tenonH = beamH * 0.54;
  const tenonD = beamD * 0.56;
  const strapW = 0.056 * S;

  const L = strictLayout({
    S, beamL, beamH, beamD, skidH, skidW, skidD, skidOffsetX,
    beamCenterY, beamTopY, tenonLen, tenonH, tenonD, strapW,
    strapCount, hasEndTenons
  });

  const matWoodMain = makeMat('mat_beam_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_beam_wood_dark', 'wood_natural', {
    color: pal.darkWood,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matWoodLight = makeMat('mat_beam_wood_light', 'wood_natural', {
    color: pal.lightWood,
    roughness: 0.70,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matIron = makeMat('mat_beam_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_beam_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matGlowSeal = makeMat('mat_beam_glow_seal', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.18,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.seasoned_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_beam_wood) matByName.mat_beam_wood.color.set(p.wood);
    if (matByName.mat_beam_wood_dark) matByName.mat_beam_wood_dark.color.set(p.darkWood);
    if (matByName.mat_beam_wood_light) matByName.mat_beam_wood_light.color.set(p.lightWood);
    if (matByName.mat_beam_iron) matByName.mat_beam_iron.color.set(p.iron);
    if (matByName.mat_beam_brass) matByName.mat_beam_brass.color.set(p.brass);
    if (matByName.mat_beam_glow_seal) {
      matByName.mat_beam_glow_seal.color.set(gHex);
      setDayEmissive(matByName.mat_beam_glow_seal, gHex, 0.14);
      setNightEmissive(matByName.mat_beam_glow_seal, gHex, 1.35);
    }
  });

  // Primary: Main squared hardwood beam body
  const coreGeo = makeRoundedBox(L.beamL, L.beamH, L.beamD, 0.020 * S, 2, 2.35);
  const coreMesh = markNamedPart(makeMesh('beam_core', coreGeo, matWoodMain));
  coreMesh.position.set(0, L.beamCenterY, 0);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  // Floor dunnage skids + cradling timber chock wedges
  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.010 * S, 2, 2.4, 0.94);
  const wedgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.022 * S, 0], [0.026 * S, 0], [-0.022 * S, 0.036 * S]],
    L.skidW * 0.78, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'r' : 'l';
    const skidX = sx * L.skidOffsetX;
    const skid = markNamedPart(makeMesh(`beam_skid_${sideTag}`, skidGeo, matWoodDark));
    skid.position.set(skidX, L.skidH * 0.5, 0);
    skid.rotation.y = (rand() - 0.5) * 0.05;
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const wedge = makeMesh(`beam_chock_${sideTag}_${sz > 0 ? 'f' : 'b'}`, wedgeGeo, matWoodLight);
      wedge.position.set(skidX, L.skidH - 0.006 * S, sz * (L.beamD * 0.5 + 0.014 * S));
      wedge.rotation.y = sz > 0 ? 0 : Math.PI;
      animGroup.add(wedge);
    }
  }
  skidGeo.dispose();
  wedgeGeo.dispose();

  // End-grain heartwood caps & optional mortise-and-tenon joinery
  const endCapW = 0.018 * S;
  const endCapGeo = makeRoundedBox(endCapW, L.beamH - 0.044 * S, L.beamD - 0.044 * S, 0.008 * S, 1, 2.5);
  const tenonGeo = makeRoundedBox(L.tenonLen, L.tenonH, L.tenonD, 0.010 * S, 2, 2.4, 0.95);
  const drawboreGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.013 * S, 0.011 * S, L.tenonD + 0.026 * S, 8));

  let endDecalHostL = null;
  let endDecalHostR = null;

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'r' : 'l';
    const capMesh = markNamedPart(makeMesh(`beam_endcap_${sideTag}`, endCapGeo, matWoodDark));
    capMesh.position.set(sx * (L.beamL * 0.5 - endCapW * 0.5 + 0.007 * S), L.beamCenterY, 0);
    animGroup.add(capMesh);

    if (L.hasEndTenons) {
      const tenonMesh = markNamedPart(makeMesh(`beam_tenon_${sideTag}`, tenonGeo, matWoodMain));
      tenonMesh.position.set(sx * (L.beamL * 0.5 + L.tenonLen * 0.5 - 0.012 * S), L.beamCenterY, 0);
      animGroup.add(tenonMesh);

      const drawPeg = makeMesh(`beam_tenon_peg_${sideTag}`, drawboreGeo, matWoodLight);
      drawPeg.rotation.x = Math.PI * 0.5;
      drawPeg.rotation.z = (rand() - 0.5) * 0.06;
      drawPeg.position.set(sx * (L.beamL * 0.5 + L.tenonLen * 0.46), L.beamCenterY, 0);
      animGroup.add(drawPeg);

      if (sx < 0) endDecalHostL = tenonMesh;
      else endDecalHostR = tenonMesh;
    } else {
      if (sx < 0) endDecalHostL = capMesh;
      else endDecalHostR = capMesh;
    }
  }
  endCapGeo.dispose();
  tenonGeo.dispose();
  drawboreGeo.dispose();

  // Compute non-overlapping X positions for straps, mortise pockets, inlays, and plaque
  const STRAP_FRACS = {
    0: [],
    1: [0.0],
    2: [-0.34, 0.34],
    3: [-0.38, 0.0, 0.38],
    4: [-0.41, -0.17, 0.17, 0.41]
  };
  const strapFracs = STRAP_FRACS[L.strapCount] || [];

  const decalFrontX = L.strapCount === 4 ? 0.0 : (L.strapCount === 1 || L.strapCount === 3 ? -L.beamL * 0.19 : -L.beamL * 0.07);
  const plaqueX = L.strapCount === 4 ? L.beamL * 0.29 : (L.strapCount === 1 || L.strapCount === 3 ? L.beamL * 0.19 : L.beamL * 0.16);
  const mortiseTopXs = L.strapCount === 4 ? [-0.29, 0.29] : [-0.20, 0.20];
  const mortiseBackX = L.strapCount === 1 || L.strapCount === 3 ? -0.19 : 0.0;
  const bowtieTopX = L.strapCount === 1 || L.strapCount === 3 ? 0.20 : 0.0;

  // Recessed joinery mortise pockets on top (+Y) and back (-Z) faces (zero Z-fighting clearance)
  const mortiseTopGeo = makeRecessedPanel(0.115 * S, 0.026 * S, 0.072 * S, 0.016 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' });
  for (const [mIdx, mf] of mortiseTopXs.entries()) {
    const mTop = markNamedPart(makeMesh(`beam_mortise_top_${mIdx + 1}`, mortiseTopGeo, matWoodDark));
    mTop.position.set(mf * L.beamL, L.beamTopY + 0.003 * S, 0);
    animGroup.add(mTop);
  }
  mortiseTopGeo.dispose();

  const mortiseBackGeo = makeRecessedPanel(0.13 * S, 0.072 * S, 0.026 * S, 0.016 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' });
  const mBack = markNamedPart(makeMesh('beam_mortise_back', mortiseBackGeo, matWoodDark));
  mBack.position.set(mortiseBackX * L.beamL, L.beamCenterY, -(L.beamD * 0.5 + 0.003 * S));
  animGroup.add(mBack);
  mortiseBackGeo.dispose();

  // Artisan Dutchman bow-tie wooden keys inlaid on top, front, and back
  const bowtiePts = [
    [-0.042 * S, 0.024 * S], [0, 0.011 * S], [0.042 * S, 0.024 * S],
    [0.042 * S, -0.024 * S], [0, -0.011 * S], [-0.042 * S, -0.024 * S]
  ];
  const bowtieTopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bowtiePts, 0.016 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 }));
  const bowtieTop = markNamedPart(makeMesh('beam_bowtie_top', bowtieTopGeo, matWoodDark));
  bowtieTop.position.set(bowtieTopX * L.beamL, L.beamTopY + 0.001 * S, 0.055 * S);
  bowtieTop.rotation.y = (rand() - 0.5) * 0.05;
  animGroup.add(bowtieTop);
  bowtieTopGeo.dispose();

  const bowtieSideGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bowtiePts, 0.016 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }));
  const bowtieFront = makeMesh('beam_bowtie_front', bowtieSideGeo, matWoodDark);
  bowtieFront.position.set(L.strapCount === 4 ? -L.beamL * 0.29 : -L.beamL * 0.26, L.beamCenterY + 0.045 * S, L.beamD * 0.5 + 0.001 * S);
  bowtieFront.rotation.z = (rand() - 0.5) * 0.05;
  animGroup.add(bowtieFront);

  const bowtieBack = makeMesh('beam_bowtie_back', bowtieSideGeo, matWoodDark);
  bowtieBack.position.set(L.strapCount === 4 ? L.beamL * 0.29 : L.beamL * 0.22, L.beamCenterY - 0.038 * S, -(L.beamD * 0.5 + 0.001 * S));
  bowtieBack.rotation.z = (rand() - 0.5) * 0.05;
  animGroup.add(bowtieBack);
  bowtieSideGeo.dispose();

  // Driven wooden trunnel pegs on front and back near beam ends
  const pegGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.012 * S, 0.010 * S, 0.022 * S, 8));
  for (const sx of [-1, 1]) {
    const px = sx * (L.beamL * 0.455);
    for (const sz of [-1, 1]) {
      const peg = makeMesh(`beam_trunnel_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, pegGeo, matWoodLight);
      peg.rotation.x = Math.PI * 0.5;
      peg.position.set(px, L.beamCenterY + sx * 0.032 * S, sz * (L.beamD * 0.5 + 0.004 * S));
      animGroup.add(peg);
    }
  }
  pegGeo.dispose();

  // Forged iron reinforcement straps, rivets, and lifting eye-rings (Structure Knob)
  if (strapFracs.length > 0) {
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.strapW, L.beamH + 0.022 * S, L.beamD + 0.022 * S, 0.008 * S, 2, 2.6));
    const rivetGeo = new THREE.SphereGeometry(0.0105 * S, 8, 6);
    const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.028 * S, 0.034 * S, 0.006 * S, 1, 2.8));
    const ringGeo = new THREE.TorusGeometry(0.034 * S, 0.0085 * S, 8, 14);

    for (const [sIdx, frac] of strapFracs.entries()) {
      const sxPos = frac * L.beamL;
      const strap = markNamedPart(makeMesh(`beam_iron_strap_${sIdx + 1}`, strapGeo, matIron));
      strap.position.set(sxPos, L.beamCenterY, 0);
      animGroup.add(strap);

      for (const sz of [-1, 1]) {
        for (const ry of [-0.068 * S, 0.068 * S]) {
          const rivet = makeMesh(`beam_strap_${sIdx + 1}_rivet_${sz > 0 ? 'f' : 'b'}_${ry > 0 ? 't' : 'd'}`, rivetGeo, matBrass);
          rivet.position.set(sxPos, L.beamCenterY + ry, sz * (L.beamD * 0.5 + 0.013 * S));
          animGroup.add(rivet);
        }
      }

      const isOuterLiftStrap = (strapFracs.length >= 2) && (sIdx === 0 || sIdx === strapFracs.length - 1);
      if (isOuterLiftStrap) {
        const clevis = makeMesh(`beam_lift_clevis_${sIdx + 1}`, clevisGeo, matIron);
        clevis.position.set(sxPos, L.beamTopY + 0.019 * S, 0);
        animGroup.add(clevis);

        const liftRing = markNamedPart(makeMesh(`beam_lift_ring_${sIdx + 1}`, ringGeo, matBrass));
        liftRing.rotation.y = Math.PI * 0.5;
        liftRing.position.set(sxPos, L.beamTopY + 0.052 * S, 0);
        animGroup.add(liftRing);
      } else {
        for (const rz of [-0.072 * S, 0.072 * S]) {
          const topRivet = makeMesh(`beam_strap_${sIdx + 1}_top_rivet_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
          topRivet.position.set(sxPos, L.beamTopY + 0.013 * S, rz);
          animGroup.add(topRivet);
        }
      }
    }

    strapGeo.dispose();
    rivetGeo.dispose();
    clevisGeo.dispose();
    ringGeo.dispose();
  }

  // Asymmetric brass grade plaque + glowing survey seal (focal affordance & nightMode)
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.044 * S, 0.032 * S], [0.044 * S, 0.032 * S], [0.050 * S, 0], [0.044 * S, -0.032 * S], [-0.044 * S, -0.032 * S], [-0.050 * S, 0]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const plaque = markNamedPart(makeMesh('beam_grade_plaque', plaqueGeo, matBrass));
  plaque.position.set(plaqueX, L.beamCenterY - 0.012 * S, L.beamD * 0.5 + 0.006 * S);
  animGroup.add(plaque);
  plaqueGeo.dispose();

  const sealGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const sealGem = markNamedPart(makeMesh('beam_grade_seal', sealGeo, matGlowSeal, false));
  sealGem.position.set(plaqueX, L.beamCenterY - 0.012 * S, L.beamD * 0.5 + 0.018 * S);
  animGroup.add(sealGem);
  sealGeo.dispose();

  // Decals: Front mill-grade stencil, top carpenter rule marks, and circular end-grain rings
  const matFrontStencil = makeCanvasDecal('mat_beam_mill_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B2514';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#3B2514';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HW-01 · GRADE A', w * 0.5, h * 0.42, w - 36);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('KILN DRIED TIMBER', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.78, metalness: 0.02 });

  mountSurfaceDecal('beam_mill_stencil_decal', coreMesh, matFrontStencil, [0.22 * S, 0.105 * S], {
    face: '+z',
    offsetUV: [decalFrontX, -0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matTopRule = makeCanvasDecal('mat_beam_top_marks', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F5E7CE';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(16, h * 0.5);
    ctx2d.lineTo(w - 16, h * 0.5);
    ctx2d.stroke();
    for (let i = 0; i <= 8; i++) {
      const tx = 20 + ((w - 40) * i) / 8;
      const tickH = i % 2 === 0 ? 22 : 12;
      ctx2d.beginPath();
      ctx2d.moveTo(tx, h * 0.5 - tickH);
      ctx2d.lineTo(tx, h * 0.5 + tickH);
      ctx2d.stroke();
    }
  }, { width: 256, height: 64, roughness: 0.82, metalness: 0.0 });

  mountSurfaceDecal('beam_top_rule_decal', coreMesh, matTopRule, [0.26 * S, 0.058 * S], {
    face: '+y',
    offsetUV: [decalFrontX, 0.068 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matEndGrain = makeCanvasDecal('mat_beam_end_grain', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#7E5431';
    ctx2d.fillRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    for (let r = 10; r < w * 0.48; r += 11) {
      ctx2d.strokeStyle = r % 22 === 0 ? '#4B2F1A' : '#5E3D22';
      ctx2d.lineWidth = 3.5;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#3A2312';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + w * 0.32, cy - h * 0.14);
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx - w * 0.24, cy + h * 0.28);
    ctx2d.stroke();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.80, metalness: 0.02 });

  const endRingDiam = L.hasEndTenons ? Math.min(L.tenonH, L.tenonD) * 0.78 : Math.min(L.beamH - 0.044 * S, L.beamD - 0.044 * S) * 0.78;
  if (endDecalHostL) {
    mountSurfaceDecal('beam_end_grain_l', endDecalHostL, matEndGrain, [endRingDiam, endRingDiam], {
      face: '-x',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  if (endDecalHostR) {
    mountSurfaceDecal('beam_end_grain_r', endDecalHostR, matEndGrain, [endRingDiam, endRingDiam], {
      face: '+x',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.beamTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.beamL * 0.24, L.beamTopY, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.beamL * 0.24, L.beamTopY, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_hardwood_beam',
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