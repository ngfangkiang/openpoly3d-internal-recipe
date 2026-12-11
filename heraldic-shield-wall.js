// Asset: heraldic_shield_wall | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: wall-back

export const meta = {
  id: 'heraldic_shield_wall',
  name: 'Heraldic Shield Wall',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'decorative_trophy', 'arcane_ward', 'customizable_colorway'],
  sceneTags: ['dungeon', 'medieval', 'castle', 'shield', 'heraldry', 'wall_decor', 'trophy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front center of the heraldic shield for status VFX or removable crest medallions',
    top_stack: 'Top crown perch of the wall plaque for small decorative accents or ward effects'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_crimson',
      options: ['royal_crimson', 'azure_lion', 'emerald_stag']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shieldWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.52,
      max: 0.88,
      step: 0.04
    },
    hasCrossedSwords: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBannerDrape: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Crimson Wall Shield',
      values: {
        colorway: 'royal_crimson',
        accentColor: '',
        shieldWidth: 0.68,
        hasCrossedSwords: true,
        hasBannerDrape: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Guard Escutcheon',
      values: {
        colorway: 'azure_lion',
        accentColor: '',
        shieldWidth: 0.52,
        hasCrossedSwords: false,
        hasBannerDrape: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Sovereign Trophy',
      values: {
        colorway: 'emerald_stag',
        accentColor: '',
        shieldWidth: 0.88,
        hasCrossedSwords: true,
        hasBannerDrape: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Arcane Keep Ward Shield',
      values: {
        colorway: 'azure_lion',
        accentColor: '#00E5FF',
        shieldWidth: 0.72,
        hasCrossedSwords: true,
        hasBannerDrape: false,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Bannered Tournament Shield',
      values: {
        colorway: 'royal_crimson',
        accentColor: '#FF9E2C',
        shieldWidth: 0.64,
        hasCrossedSwords: false,
        hasBannerDrape: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'wall_mounted_torch',
    'medieval_weapon_rack',
    'knight_armor_stand',
    'royal_tapestry_banner'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, registerJoint,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeDiamondBlade,
    makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    buildSculptedWeaponGrip,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    bindAutoSkinByAxis,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_crimson', 'azure_lion', 'emerald_stag'], 'royal_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shieldWidth = clamp(options.shieldWidth, 0.52, 0.88, 0.68);
  const hasCrossedSwords = options.hasCrossedSwords !== undefined ? Boolean(options.hasCrossedSwords) : true;
  const hasBannerDrape = options.hasBannerDrape !== undefined ? Boolean(options.hasBannerDrape) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, shieldWidth, hasCrossedSwords, hasBannerDrape, nightMode, scale: scaleVal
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
    royal_crimson: {
      wood: '#7A4E2B',
      field: '#B8323F',
      fieldAlt: '#F0C75E',
      cloth: '#9E2634',
      steel: '#B8C4D0',
      brass: '#D4A24C',
      iron: '#3A414A',
      leather: '#5A3A22',
      gem: '#FF3B6B'
    },
    azure_lion: {
      wood: '#5E422E',
      field: '#2B5EA8',
      fieldAlt: '#E6C25A',
      cloth: '#214A86',
      steel: '#C2CDD8',
      brass: '#DDA94B',
      iron: '#333A44',
      leather: '#4B3220',
      gem: '#00E5FF'
    },
    emerald_stag: {
      wood: '#684729',
      field: '#2E744B',
      fieldAlt: '#E8C563',
      cloth: '#235B3A',
      steel: '#B4C0CC',
      brass: '#CFA048',
      iron: '#383F48',
      leather: '#543822',
      gem: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_crimson;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const shieldW = shieldWidth * S;
  const shieldH = shieldW * 1.24;
  const shieldD = 0.048 * S;
  const plaqueW = shieldW * 1.24;
  const plaqueH = shieldH * 1.22;
  const plaqueD = 0.048 * S;
  const cleatD = 0.018 * S;
  const plaqueCenterZ = cleatD - 0.004 * S + plaqueD * 0.5;
  const plaqueFrontZ = plaqueCenterZ + plaqueD * 0.5;
  const swordBackZ = plaqueFrontZ + 0.018 * S;
  const swordFrontZ = plaqueFrontZ + 0.040 * S;
  const shieldCenterZ = plaqueFrontZ + (hasCrossedSwords ? 0.086 * S : 0.056 * S);
  const shieldFrontZ = shieldCenterZ + shieldD * 0.5;
  const rimThick = 0.042 * S;
  const rimD = 0.026 * S;
  const crownY = shieldH * 0.5 + 0.068 * S;
  const bannerBarY = -plaqueH * 0.5 - 0.048 * S;
  const bannerW = plaqueW * 0.66;
  const bannerH = shieldH * 0.58;
  const rRivet = 0.014 * S;
  const rGem = 0.028 * S;
  const rBar = 0.014 * S;
  const smoothness = roleProfile.smoothness || 2.35;
  const bevelSeg = Math.max(2, roleProfile.bevelSegments || 2);

  const L = strictLayout({
    S, shieldW, shieldH, shieldD,
    plaqueW, plaqueH, plaqueD, cleatD,
    plaqueCenterZ, plaqueFrontZ,
    swordBackZ, swordFrontZ,
    shieldCenterZ, shieldFrontZ,
    rimThick, rimD, crownY,
    bannerBarY, bannerW, bannerH,
    rRivet, rGem, rBar, smoothness, bevelSeg
  });

  const matWood = makeMat('mat_shield_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood'
  });
  const matField = makeMat('mat_shield_field', 'primary_surface', {
    color: pal.field, roughness: 0.44, metalness: 0.06, aoMode: 'warm'
  });
  const matBrass = makeMat('mat_shield_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_shield_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_shield_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matCloth = makeMat('mat_shield_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_shield_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather'
  });
  const matGem = makeMat('mat_shield_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  const matHeraldryDecal = makeCanvasDecal('mat_shield_heraldry_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.field,
      primaryColor: pal.fieldAlt,
      accentColor: '#FFF6E5',
      transparentBg: false
    });
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = Math.round(w * 0.035);
    ctx2d.strokeRect(w * 0.04, h * 0.04, w * 0.92, h * 0.92);

    ctx2d.fillStyle = pal.fieldAlt;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.14);
    ctx2d.lineTo(w * 0.62, h * 0.24);
    ctx2d.lineTo(w * 0.57, h * 0.24);
    ctx2d.lineTo(w * 0.57, h * 0.32);
    ctx2d.lineTo(w * 0.43, h * 0.32);
    ctx2d.lineTo(w * 0.43, h * 0.24);
    ctx2d.lineTo(w * 0.38, h * 0.24);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 512, height: 512, roughness: 0.42, metalness: 0.08 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_shield_wood) matByName.mat_shield_wood.color.set(p.wood);
    if (matByName.mat_shield_field) matByName.mat_shield_field.color.set(p.field);
    if (matByName.mat_shield_brass) matByName.mat_shield_brass.color.set(p.brass);
    if (matByName.mat_shield_steel) matByName.mat_shield_steel.color.set(p.steel);
    if (matByName.mat_shield_iron) matByName.mat_shield_iron.color.set(p.iron);
    if (matByName.mat_shield_cloth) matByName.mat_shield_cloth.color.set(p.cloth);
    if (matByName.mat_shield_leather) matByName.mat_shield_leather.color.set(p.leather);
    if (matByName.mat_shield_gem) {
      matByName.mat_shield_gem.color.set(gHex);
      setDayEmissive(matByName.mat_shield_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_shield_gem, gHex, 1.4);
    }
  });

  // 1. Rear wall cleat & hanger plates (back-3/4 craftsmanship, flush at z=0)
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW * 0.62, L.plaqueH * 0.52, L.cleatD, 0.006 * S, 1, L.smoothness));
  const cleatMesh = markNamedPart(makeMesh('wall_mount_cleat', cleatGeo, matIron));
  cleatMesh.position.set(0, 0.02 * S, L.cleatD * 0.5);
  animGroup.add(cleatMesh);
  cleatGeo.dispose();

  const keyholeGeo = makeRoundedBox(0.068 * S, 0.11 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  for (const [kIdx, kx] of [-L.plaqueW * 0.22, L.plaqueW * 0.22].entries()) {
    const kh = makeMesh(`wall_keyhole_plate_${kIdx + 1}`, keyholeGeo, matBrass);
    kh.position.set(kx, L.plaqueH * 0.18, L.cleatD * 0.45);
    animGroup.add(kh);
  }
  keyholeGeo.dispose();

  // 2. Carved Oak Wall Plaque (heater escutcheon silhouette)
  const makeEscutcheonPts = (w, h) => [
    [-w * 0.48, h * 0.46],
    [-w * 0.24, h * 0.50],
    [0, h * 0.48],
    [w * 0.24, h * 0.50],
    [w * 0.48, h * 0.46],
    [w * 0.50, h * 0.12],
    [w * 0.41, -h * 0.18],
    [w * 0.22, -h * 0.39],
    [0, -h * 0.50],
    [-w * 0.22, -h * 0.39],
    [-w * 0.41, -h * 0.18],
    [-w * 0.50, h * 0.12]
  ];

  const plaquePts = makeEscutcheonPts(L.plaqueW, L.plaqueH);
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaquePts, L.plaqueD, 0.014 * S, {
    axis: 'z', cornerRadius: 0.022 * S, bevelSegments: L.bevelSeg
  }));
  const plaqueMesh = markNamedPart(makeMesh('oak_wall_plaque', plaqueGeo, matWood));
  plaqueMesh.position.set(0, 0, L.plaqueCenterZ);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const innerTrimOuter = makeEscutcheonPts(L.plaqueW * 0.90, L.plaqueH * 0.90);
  const innerTrimHole = makeEscutcheonPts(L.plaqueW * 0.80, L.plaqueH * 0.80).reverse();
  const plaqueMoldingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(innerTrimOuter, 0.016 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 1, holes: [innerTrimHole]
  }));
  const plaqueMolding = markNamedPart(makeMesh('plaque_brass_molding', plaqueMoldingGeo, matBrass));
  plaqueMolding.position.set(0, 0, L.plaqueFrontZ + 0.004 * S);
  animGroup.add(plaqueMolding);
  plaqueMoldingGeo.dispose();

  const rosetteGeo = makeLatheProfile([
    [0, 0], [L.rRivet * 1.45, 0], [L.rRivet * 1.45, 0.007 * S],
    [L.rRivet * 0.95, 0.014 * S], [0, 0.017 * S]
  ], lodSeg(10, 8));
  rosetteGeo.rotateX(Math.PI * 0.5);
  const plaqueCorners = [
    [-L.plaqueW * 0.39, L.plaqueH * 0.38],
    [L.plaqueW * 0.39, L.plaqueH * 0.38],
    [-L.plaqueW * 0.30, -L.plaqueH * 0.22],
    [L.plaqueW * 0.30, -L.plaqueH * 0.22]
  ];
  for (const [rIdx, [rx, ry]] of plaqueCorners.entries()) {
    const bolt = makeMesh(`plaque_rosette_${rIdx + 1}`, rosetteGeo, matBrass);
    bolt.position.set(rx, ry, L.plaqueFrontZ - 0.002 * S);
    animGroup.add(bolt);
  }
  rosetteGeo.dispose();

  // 3. Optional Crossed Broadswords behind the shield (stepped in Z to prevent coplanar clash)
  if (hasCrossedSwords) {
    const bladeLen = L.shieldH * 1.18;
    const swordTilt = 0.59;
    const swordConfigs = [
      { tag: 'l', ang: swordTilt, zPos: L.swordBackZ },
      { tag: 'r', ang: -swordTilt, zPos: L.swordFrontZ }
    ];
    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.026 * S, 0.028 * S, 0.008 * S, 1, L.smoothness));
    const quillionGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(bladeLen, 0.056 * S, 0.044 * S, 0.014 * S, 0.22));
    const fullerGeo = makeRoundedBox(0.014 * S, bladeLen * 0.68, 0.018 * S, 0.003 * S, 1, 2.2);

    for (const sc of swordConfigs) {
      const swordGroup = new THREE.Group();
      swordGroup.name = `crossed_sword_${sc.tag}`;
      swordGroup.position.set(0, 0.02 * S, sc.zPos);
      swordGroup.rotation.z = sc.ang;
      animGroup.add(swordGroup);

      const blade = markNamedPart(makeMesh(`sword_blade_${sc.tag}`, bladeGeo, matSteel));
      blade.position.set(0, -bladeLen * 0.28, 0);
      swordGroup.add(blade);

      const fuller = makeMesh(`sword_fuller_${sc.tag}`, fullerGeo, matIron);
      fuller.position.set(0, bladeLen * 0.08, 0);
      swordGroup.add(fuller);

      const guardY = -bladeLen * 0.29;
      const guard = makeMesh(`sword_guard_${sc.tag}`, guardGeo, matBrass);
      guard.position.set(0, guardY, 0);
      swordGroup.add(guard);

      for (const sx of [-1, 1]) {
        const qCap = makeMesh(`sword_quillion_${sc.tag}_${sx > 0 ? 'l' : 'r'}`, quillionGeo, matBrass);
        qCap.position.set(sx * 0.112 * S, guardY, 0);
        swordGroup.add(qCap);
      }

      const gripRes = buildSculptedWeaponGrip({
        grip: matLeather,
        metal: matBrass,
        gem: matGem
      }, {
        scale: S,
        length: 0.19 * S,
        radius: 0.018 * S,
        wrapStyle: 'leather_spiral',
        name: `sword_grip_${sc.tag}`
      });
      gripRes.group.position.set(0, guardY - 0.19 * S, 0);
      swordGroup.add(gripRes.group);

      // Forged iron mounting cradle struts connecting each sword to the oak plaque
      const sinA = Math.sin(sc.ang);
      const cosA = Math.cos(sc.ang);
      for (const [bIdx, localY] of [bladeLen * 0.24, -bladeLen * 0.18].entries()) {
        const wx = -localY * sinA;
        const wy = 0.02 * S + localY * cosA;
        makeStrutBetween(
          `sword_bracket_${sc.tag}_${bIdx + 1}`,
          [wx, wy, L.plaqueFrontZ - 0.008 * S],
          [wx, wy, sc.zPos],
          0.012 * S,
          matIron,
          { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
        );
      }
    }
    guardGeo.dispose();
    quillionGeo.dispose();
    bladeGeo.dispose();
    fullerGeo.dispose();
  }

  // 4. Central Forged Iron Mounting Hub (solid bridge between plaque and shield)
  const hubDepth = (L.shieldCenterZ - L.plaqueFrontZ) + 0.024 * S;
  const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shieldW * 0.28, L.shieldH * 0.28, hubDepth, 0.014 * S, 1, L.smoothness));
  const hubMesh = markNamedPart(makeMesh('shield_mount_hub', hubGeo, matIron));
  hubMesh.position.set(0, 0, (L.plaqueFrontZ + L.shieldCenterZ) * 0.5);
  animGroup.add(hubMesh);
  hubGeo.dispose();

  // 5. Hero Heraldic Heater Shield Body + Chamfered Steel Rim + Chunky Brass Rivets
  const shieldPts = makeEscutcheonPts(L.shieldW, L.shieldH);
  const shieldBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, L.shieldD, 0.012 * S, {
    axis: 'z', cornerRadius: 0.018 * S, bevelSegments: L.bevelSeg
  }));
  const shieldMesh = markNamedPart(makeMesh('heraldic_shield_body', shieldBodyGeo, matField));
  shieldMesh.position.set(0, 0, L.shieldCenterZ);
  animGroup.add(shieldMesh);
  shieldBodyGeo.dispose();

  const rimOuterPts = makeEscutcheonPts(L.shieldW + 0.022 * S, L.shieldH + 0.022 * S);
  const rimInnerPts = makeEscutcheonPts(L.shieldW - L.rimThick * 2, L.shieldH - L.rimThick * 2).reverse();
  const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rimOuterPts, L.rimD, 0.007 * S, {
    axis: 'z', cornerRadius: 0.016 * S, bevelSegments: L.bevelSeg, holes: [rimInnerPts]
  }));
  const rimMesh = markNamedPart(makeMesh('shield_steel_rim', rimGeo, matSteel));
  rimMesh.position.set(0, 0, L.shieldFrontZ - 0.002 * S);
  animGroup.add(rimMesh);
  rimGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const rimRivetCoords = [
    [-L.shieldW * 0.45, L.shieldH * 0.43],
    [0, L.shieldH * 0.46],
    [L.shieldW * 0.45, L.shieldH * 0.43],
    [-L.shieldW * 0.47, L.shieldH * 0.14],
    [L.shieldW * 0.47, L.shieldH * 0.14],
    [-L.shieldW * 0.39, -L.shieldH * 0.15],
    [L.shieldW * 0.39, -L.shieldH * 0.15],
    [-L.shieldW * 0.21, -L.shieldH * 0.36],
    [L.shieldW * 0.21, -L.shieldH * 0.36],
    [0, -L.shieldH * 0.47]
  ];
  for (const [rvIdx, [rx, ry]] of rimRivetCoords.entries()) {
    const rv = makeMesh(`shield_rim_rivet_${rvIdx + 1}`, rivetGeo, matBrass);
    rv.position.set(rx, ry, L.shieldFrontZ + L.rimD * 0.52);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // 6. Unobstructed 512px Heraldic Coat-of-Arms Decal on Shield Front Face
  mountSurfaceDecal('shield_heraldry_decal', shieldMesh, matHeraldryDecal, [L.shieldW * 0.66, L.shieldH * 0.64], {
    face: '+z',
    offsetUV: [0, 0.04 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Top Royal Crown Crest & Arcane Energy Core (core_pivot)
  const crownPts = [
    [-0.13 * S, -0.04 * S],
    [0.13 * S, -0.04 * S],
    [0.16 * S, 0.075 * S],
    [0.075 * S, 0.025 * S],
    [0, 0.105 * S],
    [-0.075 * S, 0.025 * S],
    [-0.16 * S, 0.075 * S]
  ];
  const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, 0.036 * S, 0.007 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const crownMesh = markNamedPart(makeMesh('shield_royal_crown', crownGeo, matBrass));
  crownMesh.position.set(0, L.crownY, L.shieldCenterZ);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  makeStrutBetween(
    'crown_plaque_bridge',
    [0, L.crownY - 0.01 * S, L.plaqueFrontZ - 0.012 * S],
    [0, L.crownY - 0.01 * S, L.shieldCenterZ],
    0.024 * S,
    matIron,
    { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
  );

  const finialGeo = new THREE.SphereGeometry(0.019 * S, 10, 8);
  for (const [fIdx, [fx, fy]] of [[-0.158 * S, 0.082 * S], [0, 0.112 * S], [0.158 * S, 0.082 * S]].entries()) {
    const fin = makeMesh(`crown_finial_${fIdx + 1}`, finialGeo, matBrass);
    fin.position.set(fx, L.crownY + fy, L.shieldCenterZ);
    animGroup.add(fin);
  }
  finialGeo.dispose();

  const bezelGeo = makeLatheProfile([
    [0, 0], [L.rGem * 1.38, 0], [L.rGem * 1.44, 0.012 * S],
    [L.rGem * 1.12, 0.018 * S], [0, 0.018 * S]
  ], lodSeg(12, 8));
  bezelGeo.rotateX(Math.PI * 0.5);
  const bezelMesh = makeMesh('crown_gem_bezel', bezelGeo, matSteel);
  bezelMesh.position.set(0, L.crownY + 0.012 * S, L.shieldCenterZ + 0.014 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crownY + 0.012 * S, L.shieldCenterZ + 0.032 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
  const gemMesh = markNamedPart(makeMesh('crown_arcane_gem', gemGeo, matGem, false));
  corePivot.add(gemMesh);
  gemGeo.dispose();

  const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
  for (const [pIdx, px] of [-0.072 * S, 0.072 * S].entries()) {
    const pip = makeMesh(`crown_rune_pip_${pIdx + 1}`, pipGeo, matGem, false);
    pip.position.set(px, L.crownY - 0.008 * S, L.shieldCenterZ + 0.022 * S);
    animGroup.add(pip);
  }
  pipGeo.dispose();

  // 8. Optional Hanging Heraldic Banner with Skinned Cloth Chain (flag_1..3_bone)
  if (hasBannerDrape) {
    const barZ = L.plaqueFrontZ + 0.022 * S;
    const barLen = L.bannerW + 0.14 * S;
    const barGeo = new THREE.CylinderGeometry(L.rBar, L.rBar, barLen, lodSeg(12, 8));
    barGeo.rotateZ(Math.PI * 0.5);
    const barMesh = markNamedPart(makeMesh('banner_crossbar', barGeo, matIron));
    barMesh.position.set(0, L.bannerBarY, barZ);
    animGroup.add(barMesh);
    barGeo.dispose();

    const barFinialGeo = makeLatheProfile([
      [0, 0], [L.rBar * 1.1, 0], [L.rBar * 1.85, 0.018 * S],
      [L.rBar * 1.5, 0.042 * S], [L.rBar * 0.5, 0.062 * S], [0, 0.070 * S]
    ], lodSeg(10, 8));
    for (const sx of [-1, 1]) {
      const bf = makeMesh(`banner_bar_finial_${sx > 0 ? 'l' : 'r'}`, barFinialGeo, matBrass);
      bf.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      bf.position.set(sx * (barLen * 0.5 - 0.004 * S), L.bannerBarY, barZ);
      animGroup.add(bf);

      makeStrutBetween(
        `banner_hanger_strut_${sx > 0 ? 'l' : 'r'}`,
        [sx * L.bannerW * 0.36, -L.plaqueH * 0.36, L.plaqueFrontZ - 0.008 * S],
        [sx * L.bannerW * 0.36, L.bannerBarY, barZ],
        0.011 * S,
        matIron,
        { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
      );
    }
    barFinialGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(L.rBar * 1.45, 0.005 * S, 8, 14);
    ringGeo.rotateY(Math.PI * 0.5);
    for (const [rgIdx, rgx] of [-L.bannerW * 0.38, -L.bannerW * 0.13, L.bannerW * 0.13, L.bannerW * 0.38].entries()) {
      const ring = makeMesh(`banner_ring_${rgIdx + 1}`, ringGeo, matBrass);
      ring.position.set(rgx, L.bannerBarY, barZ);
      animGroup.add(ring);
    }
    ringGeo.dispose();

    const bannerGeo = makeSubdividedSheet(L.bannerW, L.bannerH, 0.012 * S, {
      segX: 6,
      segY: 8,
      topWidthRatio: 1.0,
      bottomWidthRatio: 0.78,
      curveZ: 0.016 * S,
      pleatAmp: 0.007 * S,
      pleatCount: 2,
      centered: false
    });
    const bannerRig = bindAutoSkinByAxis('heraldic_banner_cloth', bannerGeo, matCloth, {
      boneCount: 3,
      bonePrefix: 'flag',
      axis: 'y',
      invert: true,
      pinRoot: true,
      parent: animGroup
    });
    bannerGeo.dispose();

    if (bannerRig) {
      bannerRig.group.position.set(0, L.bannerBarY - L.rBar * 0.6, barZ);
      for (const bone of bannerRig.bones) {
        registerJoint(bone, {
          role: 'cloth_chain',
          kind: 'skinned_bone',
          order: 'XYZ',
          axes: ['x', 'z'],
          limitsDeg: { x: [-20, 28], z: [-16, 16] }
        });
      }

      const fringeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bannerW * 0.78, 0.028 * S, 0.018 * S, 0.005 * S, 1, 2.4));
      const fringeMesh = makeMesh('banner_gold_fringe', fringeGeo, matBrass);
      fringeMesh.position.set(bannerRig.tipLocalPos[0], bannerRig.tipLocalPos[1] + 0.012 * S, bannerRig.tipLocalPos[2]);
      bannerRig.tipBone.add(fringeMesh);
      fringeGeo.dispose();
    }
  }

  // 9. Sockets & Analytical Collider
  addSocket('slot_1', animGroup, [0, 0, L.shieldFrontZ + 0.012 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.crownY + 0.125 * S, L.shieldCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_heraldic_shield_wall',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}