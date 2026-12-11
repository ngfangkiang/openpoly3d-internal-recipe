// Asset: siege_shield_wall | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m medieval siege pavise shield wall with hinged armored firing shutters,
// optional front cheval-de-frise spikes, 3 top crest silhouettes, rear A-frame bracing, and night brazier.

export const meta = {
  id: 'siege_shield_wall',
  name: 'Siege Shield Wall',
  pack: 'boundary_fence',
  archetype: 'modular_2m_kit',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'cover_barrier', 'openable_embrasure', 'tiling_wall'],
  sceneTags: ['siege', 'shield', 'wall', 'barricade', 'medieval', 'fortification', 'fence', 'modular'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular wall mating anchor at x = -1.0m',
    snap_right: 'Right 2.0m modular wall mating anchor at x = +1.0m',
    wall_mount: 'Center firing embrasure port for weapon muzzle VFX or mounted banner props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_crimson',
      options: ['royal_crimson', 'iron_vanguard', 'emerald_ranger']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wallHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.95,
      min: 1.65,
      max: 2.35,
      step: 0.10
    },
    topTrimStyle: {
      type: 'select',
      group: 'structure',
      default: 'battlement',
      options: ['battlement', 'spiked_cheval', 'iron_crest']
    },
    hasFrontSpikes: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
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
      label: 'Royal Crimson Pavise Wall',
      values: {
        colorway: 'royal_crimson',
        accentColor: '',
        wallHeight: 1.95,
        topTrimStyle: 'battlement',
        hasFrontSpikes: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Low Iron Field Barricade',
      values: {
        colorway: 'iron_vanguard',
        accentColor: '',
        wallHeight: 1.65,
        topTrimStyle: 'iron_crest',
        hasFrontSpikes: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Tall Spiked Siege Bastion',
      values: {
        colorway: 'royal_crimson',
        accentColor: '',
        wallHeight: 2.35,
        topTrimStyle: 'spiked_cheval',
        hasFrontSpikes: true,
        openAmount: 0.8,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Watch Embrasure Open',
      values: {
        colorway: 'iron_vanguard',
        accentColor: '#FF9E2C',
        wallHeight: 2.05,
        topTrimStyle: 'battlement',
        hasFrontSpikes: true,
        openAmount: 0.6,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Ranger Spiked Palissade',
      values: {
        colorway: 'emerald_ranger',
        accentColor: '#3FB950',
        wallHeight: 1.85,
        topTrimStyle: 'spiked_cheval',
        hasFrontSpikes: false,
        openAmount: 0.4,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'siege_battering_ram',
    'medieval_cheval_de_frise',
    'wooden_watchtower_platform',
    'iron_siege_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart,
    addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_crimson', 'iron_vanguard', 'emerald_ranger'], 'royal_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wallHeight = clamp(options.wallHeight, 1.65, 2.35, 1.95);
  const topTrimStyle = pick(options.topTrimStyle, ['battlement', 'spiked_cheval', 'iron_crest'], 'battlement');
  const hasFrontSpikes = options.hasFrontSpikes !== undefined ? Boolean(options.hasFrontSpikes) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, wallHeight, topTrimStyle, hasFrontSpikes, openAmount, nightMode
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
      timber: '#6E4726',
      plank: '#8D5E36',
      paint: '#A82E3D',
      leather: '#523420',
      iron: '#3A414A',
      brass: '#D4A24C',
      ember: '#FF9E2C'
    },
    iron_vanguard: {
      timber: '#5A402A',
      plank: '#745338',
      paint: '#2F5597',
      leather: '#3E2A1E',
      iron: '#454E5A',
      brass: '#B8C4D0',
      ember: '#FF9E2C'
    },
    emerald_ranger: {
      timber: '#65462B',
      plank: '#86603B',
      paint: '#2E6F49',
      leather: '#5A3A22',
      iron: '#363E46',
      brass: '#CFA14A',
      ember: '#3FB950'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_crimson;
  const emberHex = resolveHex(accentColor, pal.ember);

  const sillH = 0.16;
  const tieH = 0.14;
  const tieY = wallHeight - 0.24;
  const portW = 0.48;
  const portH = 0.36;
  const portCenterY = Math.min(wallHeight - 0.56, Math.max(0.96, wallHeight * 0.58));
  const portBotY = portCenterY - portH * 0.5;
  const portTopY = portCenterY + portH * 0.5;

  const L = strictLayout({
    wallW: 2.0,
    wallH: wallHeight,
    sillH,
    sillD: 0.24,
    tieH,
    tieY,
    tieD: 0.18,
    postX: 0.90,
    postW: 0.16,
    postD: 0.20,
    innerPostX: 0.30,
    innerPostW: 0.10,
    sideShieldX: 0.64,
    sideShieldW: 0.56,
    sideShieldZ: 0.138,
    sideShieldD: 0.068,
    centerShieldW: 0.62,
    centerShieldZ: 0.146,
    centerShieldD: 0.072,
    portW,
    portH,
    portCenterY,
    portBotY,
    portTopY,
    shutterHingeZ: 0.194,
    rearBraceX: 0.56,
    rearFootZ: -0.66,
    stepY: 0.18,
    stepZ: -0.38,
    smooth: roleProfile.smoothness || 2.45
  });

  const matTimber = makeMat('mat_siege_timber', 'wood_natural', {
    color: pal.timber, roughness: 0.80, metalness: 0.02, aoYRange: [0, L.wallH]
  });
  const matPlank = makeMat('mat_siege_plank', 'wood_natural', {
    color: pal.plank, roughness: 0.72, metalness: 0.03, aoYRange: [0, L.wallH]
  });
  const matPaint = makeMat('mat_siege_paint', 'primary_surface', {
    color: pal.paint, roughness: 0.56, metalness: 0.04, microKind: 'wood', aoYRange: [0, L.wallH]
  });
  const matLeather = makeMat('mat_siege_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.68, metalness: 0.03, microKind: 'leather'
  });
  const matIron = makeMat('mat_siege_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_siege_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matEmber = makeMat('mat_siege_ember', 'emissive_core', {
    color: emberHex, roughness: 0.14, metalness: 0.06,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.25,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_siege_timber) matByName.mat_siege_timber.color.set(p.timber);
    if (matByName.mat_siege_plank) matByName.mat_siege_plank.color.set(p.plank);
    if (matByName.mat_siege_paint) matByName.mat_siege_paint.color.set(p.paint);
    if (matByName.mat_siege_leather) matByName.mat_siege_leather.color.set(p.leather);
    if (matByName.mat_siege_iron) matByName.mat_siege_iron.color.set(p.iron);
    if (matByName.mat_siege_brass) matByName.mat_siege_brass.color.set(p.brass);
    if (matByName.mat_siege_ember) {
      matByName.mat_siege_ember.color.set(eHex);
      setDayEmissive(matByName.mat_siege_ember, eHex, 0.25);
      setNightEmissive(matByName.mat_siege_ember, eHex, 1.55);
    }
  });

  // 1. Mating 2.000m Flat-Ended Horizontal Timber Rails (Seamless Tiling)
  const sillGeo = makeRoundedBox(L.wallW, L.sillH, L.sillD, 0.014, {
    segments: 1, smoothness: L.smooth, flatAxes: ['x']
  });
  const sillMesh = markNamedPart(makeMesh('wall_base_sill', sillGeo, matTimber));
  sillMesh.position.set(0, L.sillH * 0.5, 0);
  animGroup.add(sillMesh);
  sillGeo.dispose();

  const tieGeo = makeRoundedBox(L.wallW, L.tieH, L.tieD, 0.012, {
    segments: 1, smoothness: L.smooth, flatAxes: ['x']
  });
  const tieMesh = markNamedPart(makeMesh('wall_upper_tie_beam', tieGeo, matTimber));
  tieMesh.position.set(0, L.tieY, 0);
  animGroup.add(tieMesh);
  tieGeo.dispose();

  const midRailGeo = makeRoundedBox(L.wallW, 0.11, 0.14, 0.010, {
    segments: 1, smoothness: L.smooth, flatAxes: ['x']
  });
  const midRailMesh = makeMesh('wall_lower_tie_rail', midRailGeo, matTimber);
  midRailMesh.position.set(0, L.portBotY - 0.16, -0.02);
  animGroup.add(midRailMesh);
  midRailGeo.dispose();

  // 2. Vertical Structural Posts (Inset <= 0.985m for zero inter-tile Z-fighting)
  const endPostH = L.wallH - 0.10;
  const endPostGeo = makeRoundedBox(L.postW, endPostH, L.postD, 0.014, 2, L.smooth);
  const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.02, 0.07, L.postD + 0.02, 0.012, 1, 2.8));
  const innerPostH = L.wallH - 0.16;
  const innerPostGeo = makeRoundedBox(L.innerPostW, innerPostH, L.postD - 0.02, 0.010, 1, L.smooth);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const post = markNamedPart(makeMesh(`wall_end_post_${tag}`, endPostGeo, matTimber));
    post.position.set(sgn * L.postX, endPostH * 0.5 + 0.02, 0);
    animGroup.add(post);

    const cap = makeMesh(`wall_post_cap_${tag}`, postCapGeo, matIron);
    cap.position.set(sgn * L.postX, endPostH + 0.04, 0);
    animGroup.add(cap);

    const innerPost = makeMesh(`wall_inner_post_${tag}`, innerPostGeo, matTimber);
    innerPost.position.set(sgn * L.innerPostX, innerPostH * 0.5 + 0.04, 0);
    animGroup.add(innerPost);
  }
  endPostGeo.dispose();
  postCapGeo.dispose();
  innerPostGeo.dispose();

  // 3. Left & Right Interlocking Pavise Tower Shields (+Z Facade)
  const sideShieldH = L.wallH - 0.24;
  const sideShieldCenterY = L.sillH + sideShieldH * 0.5 - 0.02;
  const sideShieldGeo = makeRoundedBox(L.sideShieldW, sideShieldH, L.sideShieldD, 0.018, 2, L.smooth, 0.96);
  const sideBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sideShieldW + 0.016, 0.068, L.sideShieldD + 0.016, 0.010, 1, 2.8));
  const sideSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, sideShieldH - 0.08, 0.026, 0.008, 1, 2.6));
  const rBoss = 0.082;
  const bossGeo = bakeConvexEdgeHighlight(new THREE.SphereGeometry(rBoss, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55));
  const rRivet = 0.013;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  const matHeraldryDecal = makeCanvasDecal('mat_siege_heraldry_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.paint,
      primaryColor: pal.brass,
      accentColor: '#FFF6E5',
      transparentBg: false
    });
  }, { width: 256, height: 256, roughness: 0.48, metalness: 0.14 });

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sx = sgn * L.sideShieldX;
    const shield = markNamedPart(makeMesh(`pavise_shield_${tag}`, sideShieldGeo, matPaint));
    shield.position.set(sx, sideShieldCenterY, L.sideShieldZ);
    shield.rotation.z = (rand() - 0.5) * 0.018;
    animGroup.add(shield);

    const spine = makeMesh(`pavise_spine_${tag}`, sideSpineGeo, matPlank);
    spine.position.set(sx, sideShieldCenterY, L.sideShieldZ + L.sideShieldD * 0.5 + 0.006);
    animGroup.add(spine);

    for (const [bIdx, by] of [[1, L.sillH + 0.16], [2, sideShieldCenterY], [3, L.sillH + sideShieldH - 0.18]]) {
      const band = makeMesh(`pavise_band_${tag}_${bIdx}`, sideBandGeo, matIron);
      band.position.set(sx, by, L.sideShieldZ + 0.002);
      animGroup.add(band);

      for (const rx of [-L.sideShieldW * 0.40, L.sideShieldW * 0.40]) {
        const riv = makeMesh(`pavise_rivet_${tag}_${bIdx}_${rx > 0 ? 'a' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(sx + rx, by, L.sideShieldZ + L.sideShieldD * 0.5 + 0.012);
        animGroup.add(riv);
      }
    }

    const boss = markNamedPart(makeMesh(`pavise_boss_${tag}`, bossGeo, matBrass));
    boss.rotation.x = Math.PI * 0.5;
    boss.position.set(sx, sideShieldCenterY, L.sideShieldZ + L.sideShieldD * 0.5 + 0.014);
    animGroup.add(boss);

    mountSurfaceDecal(`pavise_crest_${tag}`, shield, matHeraldryDecal, [0.30, 0.30], {
      face: '+z',
      offsetUV: [0, sideShieldH * 0.22],
      surfaceOffset: 0.005,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }
  sideShieldGeo.dispose();
  sideBandGeo.dispose();
  sideSpineGeo.dispose();
  bossGeo.dispose();

  // 4. Center Siege Mantlet Shield with True Hollow Crossbow Embrasure
  const apronH = L.portBotY - L.sillH + 0.02;
  const apronGeo = makeRoundedBox(L.centerShieldW, apronH, L.centerShieldD, 0.014, 2, L.smooth);
  const apronMesh = markNamedPart(makeMesh('center_shield_apron', apronGeo, matPlank));
  apronMesh.position.set(0, L.sillH + apronH * 0.5 - 0.01, L.centerShieldZ);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  const browH = Math.max(0.24, L.wallH - 0.14 - L.portTopY);
  const browGeo = makeRoundedBox(L.centerShieldW, browH, L.centerShieldD, 0.014, 2, L.smooth);
  const browMesh = markNamedPart(makeMesh('center_shield_brow', browGeo, matPlank));
  browMesh.position.set(0, L.portTopY + browH * 0.5, L.centerShieldZ);
  animGroup.add(browMesh);
  browGeo.dispose();

  const cheekW = (L.centerShieldW - L.portW) * 0.5 + 0.01;
  const cheekGeo = makeRoundedBox(cheekW, L.portH + 0.04, L.centerShieldD, 0.010, 1, L.smooth);
  for (const sgn of [-1, 1]) {
    const cheek = makeMesh(`center_embrasure_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matPlank);
    cheek.position.set(sgn * (L.portW * 0.5 + cheekW * 0.5 - 0.005), L.portCenterY, L.centerShieldZ);
    cheek.userData.aoOccluder = false;
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  // Iron Embrasure Casing Frame (4-sided true through-aperture surround)
  const frameBarHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.portW + 0.12, 0.056, 0.11, 0.008, 1, 2.8));
  const frameBarVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.portH, 0.11, 0.008, 1, 2.8));
  const frameTop = makeMesh('embrasure_frame_top', frameBarHGeo, matIron);
  frameTop.position.set(0, L.portTopY + 0.022, L.centerShieldZ + 0.004);
  frameTop.userData.aoOccluder = false;
  const frameBot = makeMesh('embrasure_frame_bot', frameBarHGeo, matIron);
  frameBot.position.set(0, L.portBotY - 0.022, L.centerShieldZ + 0.004);
  frameBot.userData.aoOccluder = false;
  const frameL = makeMesh('embrasure_frame_l', frameBarVGeo, matIron);
  frameL.position.set(-L.portW * 0.5 - 0.022, L.portCenterY, L.centerShieldZ + 0.004);
  frameL.userData.aoOccluder = false;
  const frameR = makeMesh('embrasure_frame_r', frameBarVGeo, matIron);
  frameR.position.set(L.portW * 0.5 + 0.022, L.portCenterY, L.centerShieldZ + 0.004);
  frameR.userData.aoOccluder = false;
  animGroup.add(frameTop, frameBot, frameL, frameR);
  frameBarHGeo.dispose();
  frameBarVGeo.dispose();

  // Center Lower Iron Cross-Brace & Brass Medallion
  const apronBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.centerShieldW + 0.014, 0.064, L.centerShieldD + 0.014, 0.008, 1, 2.8));
  const apronBand = makeMesh('center_apron_band', apronBandGeo, matIron);
  apronBand.position.set(0, L.sillH + apronH * 0.46, L.centerShieldZ + 0.002);
  animGroup.add(apronBand);
  apronBandGeo.dispose();

  // 5. Twin Hinged Armored Firing Shutters (Zeroed Rest Pose + Offset Group)
  const leafW = L.portW * 0.5 - 0.008;
  const leafGeo = makeRoundedBox(leafW, L.portH - 0.016, 0.036, 0.008, 2, L.smooth);
  const shutterStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW * 0.86, 0.044, 0.048, 0.006, 1, 2.8));
  const rRing = 0.034;
  const ringGeo = new THREE.TorusGeometry(rRing, 0.008, 6, 12);

  // Left Shutter (viewer-left, hinge at -X, swings outward with negative Y)
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.portW * 0.5, L.portCenterY, L.shutterHingeZ], {
    role: 'shutter_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.65, 0] });
  const leafL = markNamedPart(makeMesh('embrasure_shutter_l', leafGeo, matPaint));
  leafL.position.set(leafW * 0.5 + 0.002, 0, 0.018);
  doorLOff.add(leafL);
  for (const [si, sy] of [[1, -0.095], [2, 0.095]]) {
    const st = makeMesh(`shutter_l_strap_${si}`, shutterStrapGeo, matIron);
    st.position.set(leafW * 0.5, sy, 0.018);
    doorLOff.add(st);
  }
  const astragalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, L.portH - 0.01, 0.016, 0.005, 1, 2.8));
  const astragal = makeMesh('shutter_center_astragal', astragalGeo, matBrass);
  astragal.position.set(leafW + 0.006, 0, 0.038);
  doorLOff.add(astragal);
  astragalGeo.dispose();
  const ringL = makeMesh('shutter_l_ring', ringGeo, matBrass);
  ringL.position.set(leafW * 0.74, 0, 0.042);
  doorLOff.add(ringL);

  // Right Shutter (viewer-right, hinge at +X, swings outward with positive Y)
  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [L.portW * 0.5, L.portCenterY, L.shutterHingeZ], {
    role: 'shutter_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 110] },
    defaultOpenRatio: openAmount
  }));
  const doorROff = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, openAmount * 1.65, 0] });
  const leafR = markNamedPart(makeMesh('embrasure_shutter_r', leafGeo, matPaint));
  leafR.position.set(-leafW * 0.5 - 0.002, 0, 0.018);
  doorROff.add(leafR);
  for (const [si, sy] of [[1, -0.095], [2, 0.095]]) {
    const st = makeMesh(`shutter_r_strap_${si}`, shutterStrapGeo, matIron);
    st.position.set(-leafW * 0.5, sy, 0.018);
    doorROff.add(st);
  }
  const ringR = makeMesh('shutter_r_ring', ringGeo, matBrass);
  ringR.position.set(-leafW * 0.74, 0, 0.042);
  doorROff.add(ringR);

  leafGeo.dispose();
  shutterStrapGeo.dispose();
  ringGeo.dispose();

  // 6. Structure Knob 1: Top Trim / Crest Silhouette (Strictly inside |x| <= 0.985m)
  if (topTrimStyle === 'battlement') {
    const merlonGeo = makeRoundedBox(0.46, 0.24, 0.12, 0.014, 2, L.smooth);
    const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.48, 0.045, 0.14, 0.008, 1, 2.8));
    for (const [mi, mx] of [[1, -0.66], [2, 0], [3, 0.66]]) {
      const m = markNamedPart(makeMesh(`top_merlon_${mi}`, merlonGeo, matPlank));
      m.position.set(mx, L.wallH + 0.04, 0.09);
      const mc = makeMesh(`top_merlon_cap_${mi}`, merlonCapGeo, matIron);
      mc.position.set(mx, L.wallH + 0.16, 0.09);
      animGroup.add(m, mc);
    }
    merlonGeo.dispose();
    merlonCapGeo.dispose();
  } else if (topTrimStyle === 'spiked_cheval') {
    const spikeRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.94, 0.075, 0.10, 0.010, 1, 2.8));
    const spikeRail = markNamedPart(makeMesh('top_spike_rail', spikeRailGeo, matIron));
    spikeRail.position.set(0, L.wallH - 0.04, 0.11);
    animGroup.add(spikeRail);
    spikeRailGeo.dispose();

    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.036, 0.30, 6)));
    for (let i = 0; i < 7; i++) {
      const sx = -0.81 + i * 0.27;
      const sp = makeMesh(`top_iron_spike_${i + 1}`, spikeGeo, matIron);
      sp.position.set(sx, L.wallH + 0.11, 0.12);
      sp.rotation.x = 0.24;
      animGroup.add(sp);
    }
    spikeGeo.dispose();
  } else {
    const crestShape = [
      [-0.94, 0], [-0.88, 0.16], [-0.42, 0.14], [0, 0.24],
      [0.42, 0.14], [0.88, 0.16], [0.94, 0]
    ];
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestShape, 0.068, 0.012, {
      axis: 'z', cornerRadius: 0.012, bevelSegments: 2
    }));
    const crest = markNamedPart(makeMesh('top_iron_crest', crestGeo, matIron));
    crest.position.set(0, L.wallH - 0.08, 0.11);
    animGroup.add(crest);
    crestGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052, 0)));
    for (const [fi, fx] of [[1, -0.88], [2, 0], [3, 0.88]]) {
      const fin = makeMesh(`top_crest_finial_${fi}`, finialGeo, matBrass);
      fin.position.set(fx, L.wallH + (fi === 2 ? 0.19 : 0.11), 0.11);
      animGroup.add(fin);
    }
    finialGeo.dispose();
  }

  // 7. Structure Knob 2: Optional Front Anti-Cavalry Cheval-de-Frise Spikes
  if (hasFrontSpikes) {
    const rStake = 0.038;
    const tipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(rStake * 0.96, 0.16, 6)));
    const collarGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(rStake * 1.24, rStake * 1.24, 0.06, 8));
    for (const [si, sx] of [[1, -0.74], [2, -0.26], [3, 0.26], [4, 0.74]]) {
      const pBase = [sx, 0.09, 0.08];
      const pTip = [sx, 0.44, 0.56];
      makeStrutBetween(`front_spike_shaft_${si}`, pBase, pTip, [rStake, rStake * 0.82], matTimber, {
        embed: 0.03, radialSeg: 8, parent: animGroup
      });
      const dir = new THREE.Vector3(pTip[0] - pBase[0], pTip[1] - pBase[1], pTip[2] - pBase[2]).normalize();
      const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);

      const tip = makeMesh(`front_spike_tip_${si}`, tipGeo, matIron);
      tip.position.set(pTip[0] + dir.x * 0.06, pTip[1] + dir.y * 0.06, pTip[2] + dir.z * 0.06);
      tip.quaternion.copy(quat);
      animGroup.add(tip);

      const collar = makeMesh(`front_spike_collar_${si}`, collarGeo, matIron);
      collar.position.set(pBase[0] + dir.x * 0.14, pBase[1] + dir.y * 0.14, pBase[2] + dir.z * 0.14);
      collar.quaternion.copy(quat);
      animGroup.add(collar);
    }
    tipGeo.dispose();
    collarGeo.dispose();
  }

  // 8. Rear A-Frame Siege Bracing & Defender Firing Step (-Z Back-3/4 Polish)
  const footBlockGeo = makeRoundedBox(0.18, 0.12, 0.26, 0.012, 1, L.smooth);
  const anchorStakeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.032, 0.22, 6)));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const bx = sgn * L.rearBraceX;

    const footBlock = markNamedPart(makeMesh(`rear_foot_block_${tag}`, footBlockGeo, matTimber));
    footBlock.position.set(bx, 0.06, L.rearFootZ);
    animGroup.add(footBlock);

    makeStrutBetween(`rear_diag_brace_${tag}`, [bx, L.wallH * 0.72, -0.06], [bx, 0.08, L.rearFootZ + 0.02], [0.052, 0.058], matTimber, {
      embed: 0.03, radialSeg: 8, parent: animGroup
    });
    makeStrutBetween(`rear_horiz_tie_${tag}`, [bx, 0.08, -0.06], [bx, 0.08, L.rearFootZ + 0.04], 0.044, matTimber, {
      embed: 0.03, radialSeg: 8, parent: animGroup
    });

    const stake = makeMesh(`rear_anchor_stake_${tag}`, anchorStakeGeo, matIron);
    stake.position.set(bx, 0.14, L.rearFootZ - 0.06);
    stake.rotation.x = Math.PI + 0.22;
    animGroup.add(stake);
  }
  footBlockGeo.dispose();
  anchorStakeGeo.dispose();

  const stepPlankGeo = makeRoundedBox(1.32, 0.055, 0.28, 0.010, 2, L.smooth);
  const stepPlank = markNamedPart(makeMesh('defender_firing_step', stepPlankGeo, matPlank));
  stepPlank.position.set(0, L.stepY, L.stepZ);
  animGroup.add(stepPlank);
  stepPlankGeo.dispose();

  const stepRiserGeo = makeRoundedBox(0.14, 0.16, 0.24, 0.010, 1, L.smooth);
  for (const sgn of [-1, 1]) {
    const riser = makeMesh(`step_riser_${sgn > 0 ? 'l' : 'r'}`, stepRiserGeo, matTimber);
    riser.position.set(sgn * 0.48, 0.08, L.stepZ);
    animGroup.add(riser);
  }
  stepRiserGeo.dispose();

  // 9. Asymmetric Rear Focal Accents: Night Watch Brazier (Right) & Bolt Quiver (Left)
  const brazierX = -0.78;
  const brazierY = L.wallH - 0.42;
  const brazierZ = -0.24;
  makeStrutBetween('brazier_arm', [-0.88, brazierY + 0.06, -0.08], [brazierX, brazierY + 0.06, brazierZ], 0.018, matIron, {
    embed: 0.02, radialSeg: 6, parent: animGroup
  });
  makeStrutBetween('brazier_brace', [-0.88, brazierY - 0.12, -0.08], [brazierX, brazierY + 0.04, brazierZ + 0.04], 0.014, matIron, {
    embed: 0.02, radialSeg: 6, parent: animGroup
  });

  const bowlGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.095, 0.055, 0.11, 8));
  const bowl = markNamedPart(makeMesh('rear_brazier_bowl', bowlGeo, matIron));
  bowl.position.set(brazierX, brazierY, brazierZ);
  animGroup.add(bowl);
  bowlGeo.dispose();

  const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.068, 0));
  const ember = markNamedPart(makeMesh('rear_brazier_ember', emberGeo, matEmber, false));
  ember.position.set(brazierX, brazierY + 0.085, brazierZ);
  ember.scale.set(1.0, 1.25, 1.0);
  animGroup.add(ember);
  emberGeo.dispose();

  const quiverGeo = makeRoundedBox(0.14, 0.34, 0.12, 0.018, 2, L.smooth, 0.88);
  const quiver = markNamedPart(makeMesh('rear_bolt_quiver', quiverGeo, matLeather));
  quiver.position.set(0.76, 0.82, -0.15);
  quiver.rotation.z = -0.14;
  animGroup.add(quiver);
  quiverGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.009, 0.009, 0.24, 6);
  for (const [bi, bx, bz] of [[1, -0.03, 0.01], [2, 0.0, -0.02], [3, 0.03, 0.01]]) {
    const bolt = makeMesh(`rear_quiver_bolt_${bi}`, boltGeo, matBrass);
    bolt.position.set(0.76 + bx - 0.03, 1.02, -0.15 + bz);
    bolt.rotation.z = -0.14 + (bi - 2) * 0.06;
    animGroup.add(bolt);
  }
  boltGeo.dispose();
  rivetGeo.dispose();

  // 10. Modular 2.0m Snap Sockets & Analytical Colliders
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('wall_mount', animGroup, [0, L.portCenterY, 0.22], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'prop_small']
  });

  addCollider({
    name: 'col_shield_wall_main',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.wallH * 0.5, 0.05],
    halfExtents: [1.0, L.wallH * 0.5, 0.18],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_rear_bracing',
    type: 'box',
    parentNode: animGroup,
    center: [0, 0.42, -0.44],
    halfExtents: [0.68, 0.42, 0.34],
    layer: 'architecture'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}