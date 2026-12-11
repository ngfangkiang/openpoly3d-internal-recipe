// Asset: siege_archery_target | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Reinforced medieval siege archery target with hinged recoil bullseye boss, iron reset lever,
// embedded arrows + side quiver, and optional pavise rain-hood with wrought-iron range lantern.

export const meta = {
  id: 'siege_archery_target',
  name: 'Siege Archery Target',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trigger', 'projectile_target', 'customizable_colorway'],
  sceneTags: ['siege', 'medieval', 'archery', 'target', 'range', 'trigger', 'training', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    target_bullseye: 'Front bullseye impact center on the hinged straw target for arrow or VFX hit attachment',
    top_stack: 'Top center of the timber crossbeam or rain-hood ridge for stacking flags or small props',
    slot_1: 'Side floor slot beside the left skid for mounting an ammo quiver or spare gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_tournament',
      options: ['royal_tournament', 'iron_bastion', 'ranger_camp']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    targetDiameter: {
      type: 'number',
      group: 'proportion',
      default: 1.10,
      min: 0.85,
      max: 1.35,
      step: 0.05
    },
    hasArrowsAndQuiver: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSiegeHood: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    triggered: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Tournament Target',
      values: {
        colorway: 'royal_tournament',
        accentColor: '',
        targetDiameter: 1.10,
        hasArrowsAndQuiver: true,
        hasSiegeHood: true,
        triggered: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Camp Target',
      values: {
        colorway: 'ranger_camp',
        accentColor: '',
        targetDiameter: 0.85,
        hasArrowsAndQuiver: false,
        hasSiegeHood: false,
        triggered: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Heavy Bastion Ballista Target',
      values: {
        colorway: 'iron_bastion',
        accentColor: '',
        targetDiameter: 1.35,
        hasArrowsAndQuiver: true,
        hasSiegeHood: true,
        triggered: 0.2,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Range Impact Recoil',
      values: {
        colorway: 'iron_bastion',
        accentColor: '#FF9E2C',
        targetDiameter: 1.15,
        hasArrowsAndQuiver: true,
        hasSiegeHood: true,
        triggered: 0.6,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Open-Frame Ranger Target',
      values: {
        colorway: 'ranger_camp',
        accentColor: '#00E5FF',
        targetDiameter: 1.00,
        hasArrowsAndQuiver: true,
        hasSiegeHood: false,
        triggered: 0.4,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'medieval_weapon_rack',
    'siege_arrow_quiver_bundle',
    'wooden_training_dummy',
    'castle_brazier_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeCogPoints,
    makeFlaredRoof, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_tournament', 'iron_bastion', 'ranger_camp'], 'royal_tournament');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const targetDiameter = clamp(options.targetDiameter, 0.85, 1.35, 1.10);
  const hasArrowsAndQuiver = options.hasArrowsAndQuiver !== undefined ? Boolean(options.hasArrowsAndQuiver) : true;
  const hasSiegeHood = options.hasSiegeHood !== undefined ? Boolean(options.hasSiegeHood) : true;
  const triggered = clamp(options.triggered, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, targetDiameter, hasArrowsAndQuiver, hasSiegeHood, triggered, nightMode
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
    royal_tournament: {
      timber: '#946239',
      timberDark: '#633E22',
      straw: '#DFC17B',
      iron: '#3A414A',
      brass: '#D4A24C',
      leather: '#5A3A22',
      cloth: '#C93B4B',
      glow: '#FF9E2C'
    },
    iron_bastion: {
      timber: '#6F5038',
      timberDark: '#473324',
      straw: '#D1B574',
      iron: '#2F3540',
      brass: '#B8C4D0',
      leather: '#432D1E',
      cloth: '#2F6FD6',
      glow: '#FF8A2B'
    },
    ranger_camp: {
      timber: '#8A603B',
      timberDark: '#593D24',
      straw: '#E4C886',
      iron: '#454C54',
      brass: '#CFA04E',
      leather: '#6B4427',
      cloth: '#3B8C5A',
      glow: '#FFAA33'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_tournament;
  const clothHex = resolveHex(accentColor, pal.cloth);
  const glowHex = resolveHex(accentColor, pal.glow);

  const rTarget = targetDiameter * 0.5;
  const targetThick = 0.20 + targetDiameter * 0.04;
  const skidH = 0.11;
  const skidW = 0.13;
  const skidL = 1.08;
  const skidZCenter = -0.08;
  const postW = 0.11;
  const postD = 0.11;
  const frameHalfW = rTarget + postW * 0.5 + 0.12;
  const targetCenterY = skidH + rTarget + 0.28;
  const topBeamY = targetCenterY + rTarget + 0.22;
  const postH = topBeamY - skidH * 0.65;
  const rearFootZ = -0.54;
  const frontFootZ = 0.36;
  const hoodPitchH = 0.23;
  const hoodDepth = 0.54;
  const rAxle = 0.032;
  const rRivet = 0.013;
  const rQuiver = 0.115;
  const quiverX = -frameHalfW - skidW * 0.5 - rQuiver - 0.035;
  const quiverZ = 0.16;

  const L = strictLayout({
    targetDiameter,
    rTarget,
    targetThick,
    skidH,
    skidW,
    skidL,
    skidZCenter,
    postW,
    postD,
    frameHalfW,
    targetCenterY,
    topBeamY,
    postH,
    rearFootZ,
    frontFootZ,
    hoodPitchH,
    hoodDepth,
    rAxle,
    rRivet,
    rQuiver,
    quiverX,
    quiverZ,
    hasArrowsAndQuiver,
    hasSiegeHood
  });

  const matTimber = makeMat('mat_timber_main', 'wood_natural', {
    color: pal.timber, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matTimberDark = makeMat('mat_timber_dark', 'wood_natural', {
    color: pal.timberDark, roughness: 0.78, metalness: 0.03, weathering: 'subtle'
  });
  const matStraw = makeMat('mat_straw_boss', 'primary_surface', {
    color: pal.straw, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket', normalScale: 0.85
  });
  const matIron = makeMat('mat_iron_forge', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_leather_wrap', 'secondary_trim', {
    color: pal.leather, roughness: 0.64, metalness: 0.04, microKind: 'leather'
  });
  const matCloth = makeMat('mat_cloth_banner', 'cloth_accent', {
    color: clothHex, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_glow_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_tournament;
    const cHex = rHex(applied.accentColor, p.cloth);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_timber_main) matByName.mat_timber_main.color.set(p.timber);
    if (matByName.mat_timber_dark) matByName.mat_timber_dark.color.set(p.timberDark);
    if (matByName.mat_straw_boss) matByName.mat_straw_boss.color.set(p.straw);
    if (matByName.mat_iron_forge) matByName.mat_iron_forge.color.set(p.iron);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_leather_wrap) matByName.mat_leather_wrap.color.set(p.leather);
    if (matByName.mat_cloth_banner) matByName.mat_cloth_banner.color.set(cHex);
    if (matByName.mat_glow_core) {
      matByName.mat_glow_core.color.set(gHex);
      setDayEmissive(matByName.mat_glow_core, gHex, 0.18);
      setNightEmissive(matByName.mat_glow_core, gHex, 1.55);
    }
  });

  // ---- Primary: Heavy Siege Timber A-Frame Trestle ----
  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.skidL, 0.016, 2, 2.5);
  const postGeo = makeRoundedBox(L.postW, L.postH, L.postD, 0.014, 2, 2.5);
  const shoeBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.022, L.skidH * 0.72, 0.16, 0.008, 1, 2.8));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.028, 0.11, L.postD + 0.028, 0.010, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.frameHalfW;

    const skid = markNamedPart(makeMesh(`base_skid_${tag}`, skidGeo, matTimberDark));
    skid.position.set(px, L.skidH * 0.5, L.skidZCenter);
    animGroup.add(skid);

    const post = markNamedPart(makeMesh(`upright_post_${tag}`, postGeo, matTimber));
    post.position.set(px, L.skidH * 0.65 + L.postH * 0.5, 0);
    animGroup.add(post);

    const shoe = makeMesh(`post_shoe_${tag}`, shoeBracketGeo, matIron);
    shoe.position.set(px, L.skidH * 0.56, 0);
    animGroup.add(shoe);

    const bearingCollar = makeMesh(`trunnion_collar_${tag}`, collarGeo, matIron);
    bearingCollar.position.set(px, L.targetCenterY, 0);
    animGroup.add(bearingCollar);

    for (const rz of [-1, 1]) {
      const rvt = makeMesh(`collar_rivet_${tag}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rvt.position.set(px + sx * (L.postW * 0.5 + 0.016), L.targetCenterY, rz * 0.036);
      animGroup.add(rvt);
    }

    // Rear A-frame buttress strut & front knee brace
    makeStrutBetween(
      `rear_buttress_${tag}`,
      [px, L.topBeamY - 0.14, -0.02],
      [px, L.skidH * 0.78, L.rearFootZ],
      [0.042, 0.048],
      matTimber,
      { embed: 0.035, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `front_knee_brace_${tag}`,
      [px, L.skidH + 0.34, 0.02],
      [px, L.skidH * 0.78, L.frontFootZ],
      [0.036, 0.040],
      matTimberDark,
      { embed: 0.030, radialSeg: 8, parent: animGroup }
    );
  }
  skidGeo.dispose();
  postGeo.dispose();
  shoeBracketGeo.dispose();
  collarGeo.dispose();

  // Horizontal ground tie-beams (inset in Y from skids to prevent coplanar Z-fighting)
  const tieSpan = L.frameHalfW * 2 - L.skidW * 0.6;
  const tieBeamGeo = makeRoundedBox(tieSpan, L.skidH * 0.78, 0.095, 0.012, 2, 2.5);
  const frontTie = markNamedPart(makeMesh('front_tie_beam', tieBeamGeo, matTimberDark));
  frontTie.position.set(0, L.skidH * 0.44, L.frontFootZ - 0.02);
  animGroup.add(frontTie);

  const rearTie = markNamedPart(makeMesh('rear_tie_beam', tieBeamGeo, matTimberDark));
  rearTie.position.set(0, L.skidH * 0.44, L.rearFootZ + 0.04);
  animGroup.add(rearTie);
  tieBeamGeo.dispose();

  // Rear counterweight ballast sandbags on rear tie-beam (back_34 & top_down silhouette)
  const bagGeo = makeSmoothBlob(0.14, { wSeg: 10, hSeg: 8, amp: 0.07, freq: 2.8, scaleX: 1.55, scaleY: 0.62, scaleZ: 0.92, seed: 11 });
  for (const [bi, bx] of [[-1, -0.24], [1, 0.24]]) {
    const bag = makeMesh(`ballast_sandbag_${bi > 0 ? 'l' : 'r'}`, bagGeo, matLeather);
    bag.position.set(bx, L.skidH * 0.82 + 0.065, L.rearFootZ + 0.04);
    bag.rotation.set((rand() - 0.5) * 0.06, (rand() - 0.5) * 0.14, (rand() - 0.5) * 0.06);
    animGroup.add(bag);
  }
  bagGeo.dispose();

  // Top siege crossbeam + iron end-straps
  const topBeamW = L.frameHalfW * 2 + 0.30;
  const topBeamGeo = makeRoundedBox(topBeamW, 0.125, 0.145, 0.016, 2, 2.5);
  const topBeam = markNamedPart(makeMesh('top_crossbeam', topBeamGeo, matTimber));
  topBeam.position.set(0, L.topBeamY, 0);
  animGroup.add(topBeam);
  topBeamGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065, 0.142, 0.162, 0.008, 1, 2.8));
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`top_beam_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matIron);
    strap.position.set(sx * L.frameHalfW, L.topBeamY, 0);
    animGroup.add(strap);

    const rvtTop = makeMesh(`top_strap_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    rvtTop.position.set(sx * L.frameHalfW, L.topBeamY, 0.084);
    animGroup.add(rvtTop);
  }
  strapGeo.dispose();

  // ---- Hinged Target Assembly (target_pivot -> target_recoil_offset) ----
  const targetPivot = markNamedPart(mountPivotAtLocal('target_pivot', animGroup, [0, L.targetCenterY, 0], {
    role: 'target_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-38, 12] },
    defaultOpenRatio: triggered
  }));
  const targetOffset = makeOffsetGroup(targetPivot, 'target_recoil_offset', {
    rot: [-triggered * 0.56, 0, 0]
  });

  // Watertight woven straw boss disc (lathe axis +Y rotated +90 deg X -> +Z front face)
  const halfT = L.targetThick * 0.5;
  const bossProfile = [
    [0, -halfT],
    [L.rTarget * 0.88, -halfT],
    [L.rTarget * 0.96, -halfT * 0.86],
    [L.rTarget, -halfT * 0.52],
    [L.rTarget * 0.985, -halfT * 0.20],
    [L.rTarget * 1.005, 0],
    [L.rTarget * 0.985, halfT * 0.24],
    [L.rTarget, halfT * 0.56],
    [L.rTarget * 0.95, halfT * 0.88],
    [L.rTarget * 0.87, halfT],
    [0, halfT]
  ];
  const bossGeo = makeLatheProfile(bossProfile, 32, null, 40);
  bossGeo.rotateX(Math.PI * 0.5);
  const strawBoss = markNamedPart(makeMesh('target_straw_boss', bossGeo, matStraw));
  targetOffset.add(strawBoss);
  bossGeo.dispose();

  // Heavy forged iron perimeter rim band around the straw boss
  const rimBandGeo = new THREE.TorusGeometry(L.rTarget + 0.008, 0.024, 10, 32);
  const rimBand = markNamedPart(makeMesh('target_iron_rim', rimBandGeo, matIron));
  targetOffset.add(rimBand);
  rimBandGeo.dispose();

  // 8 chunky brass rim studs
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const stud = makeMesh(`target_rim_stud_${i + 1}`, rivetGeo, matBrass);
    stud.position.set(Math.cos(ang) * (L.rTarget + 0.018), Math.sin(ang) * (L.rTarget + 0.018), 0.018);
    targetOffset.add(stud);
  }

  // Crown hit-indicator rune bezel at top of target rim (focal affordance + night glow)
  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.09, 0.055, 0.012, 1, 2.8));
  const runeBezel = makeMesh('target_crown_bezel', bezelGeo, matBrass);
  runeBezel.position.set(0, L.rTarget + 0.032, 0.025);
  targetOffset.add(runeBezel);
  bezelGeo.dispose();

  const runeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026, 0)));
  const runeGem = makeMesh('target_score_rune', runeGemGeo, matGlow, false);
  runeGem.position.set(0, L.rTarget + 0.034, 0.058);
  targetOffset.add(runeGem);
  runeGemGeo.dispose();

  // Rear oak cross-battens & iron center hub (rich back_34 detail, stepped in Z for zero Z-fighting)
  const backBattenHGeo = makeRoundedBox(L.rTarget * 1.72, 0.11, 0.042, 0.008, 1, 2.6);
  const backBattenH = makeMesh('target_back_batten_h', backBattenHGeo, matTimberDark);
  backBattenH.position.set(0, 0, -halfT - 0.014);
  targetOffset.add(backBattenH);
  backBattenHGeo.dispose();

  const backBattenVGeo = makeRoundedBox(0.11, L.rTarget * 1.66, 0.042, 0.008, 1, 2.6);
  const backBattenV = makeMesh('target_back_batten_v', backBattenVGeo, matTimber);
  backBattenV.position.set(0, 0, -halfT - 0.038);
  targetOffset.add(backBattenV);
  backBattenVGeo.dispose();

  const backHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19, 0.19, 0.048, 0.012, 1, 2.8));
  const backHub = makeMesh('target_back_hub', backHubGeo, matIron);
  backHub.position.set(0, 0, -halfT - 0.052);
  targetOffset.add(backHub);
  backHubGeo.dispose();

  // Iron trunnion axle shafts bridging target to both upright bearing collars
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `trunnion_axle_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.rTarget - 0.04), 0, 0],
      [sx * L.frameHalfW, 0, 0],
      [L.rAxle, L.rAxle],
      matIron,
      { embed: 0.035, radialSeg: 10, parent: targetOffset }
    );
  }

  // Painted circular tournament bullseye decal on front face (+Z)
  const matBullseyeDecal = makeCanvasDecal('mat_bullseye_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.48;
    const rings = [
      { r: 1.00, color: '#F5E9CE' },
      { r: 0.80, color: '#2A3444' },
      { r: 0.60, color: '#3366AA' },
      { r: 0.40, color: '#C6363C' },
      { r: 0.20, color: '#E8B63A' }
    ];
    for (const ring of rings) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * ring.r, 0, Math.PI * 2);
      ctx2d.fillStyle = ring.color;
      ctx2d.fill();
      ctx2d.lineWidth = 4;
      ctx2d.strokeStyle = '#3B2B1A';
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = 'rgba(59, 43, 26, 0.22)';
    ctx2d.lineWidth = 2;
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.22, cy + Math.sin(a) * rad * 0.22);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.98, cy + Math.sin(a) * rad * 0.98);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2B1D10';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('50', cx, cy, 56);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 22px serif';
    ctx2d.fillText('25', cx, cy - rad * 0.30, 48);
    ctx2d.fillText('10', cx, cy - rad * 0.70, 48);
  }, { size: 512, clipCircle: true, roughness: 0.74, metalness: 0.02 });

  const decalDiam = L.targetDiameter * 0.84;
  mountSurfaceDecal('target_bullseye_face', strawBoss, matBullseyeDecal, [decalDiam, decalDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.005,
    conformToSurface: 'auto',
    parent: targetOffset
  });

  // ---- Side Reset Lever (lever_pivot -> lever_pull_offset) ----
  const leverX = L.frameHalfW + L.postW * 0.5 + 0.018;
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverX, L.targetCenterY, 0], {
    role: 'reset_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 45] },
    defaultOpenRatio: triggered
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', {
    rot: [triggered * 0.65, 0, 0]
  });

  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, 0.088, 0.064, 0.46), 0.028, 0.004, {
    axis: 'x', bevelSegments: 1
  }));
  const ratchetCog = makeMesh('lever_ratchet_cog', cogGeo, matIron);
  ratchetCog.position.set(0.012, 0, 0);
  leverOffset.add(ratchetCog);
  cogGeo.dispose();

  makeStrutBetween(
    'lever_crank_arm',
    [0.024, 0, 0],
    [0.042, 0.28, 0.06],
    [0.016, 0.014],
    matIron,
    { embed: 0.015, radialSeg: 8, parent: leverOffset }
  );

  const gripGeo = makeLatheProfile([
    [0, -0.055],
    [0.022, -0.050],
    [0.028, -0.020],
    [0.026, 0.025],
    [0.022, 0.052],
    [0, 0.058]
  ], 14, null, 35);
  gripGeo.rotateZ(-Math.PI * 0.5);
  const leverGrip = markNamedPart(makeMesh('lever_grip_handle', gripGeo, matCloth));
  leverGrip.position.set(0.088, 0.28, 0.06);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  const gripCap = makeMesh('lever_grip_cap', rivetGeo, matBrass);
  gripCap.position.set(0.146, 0.28, 0.06);
  leverOffset.add(gripCap);

  // ---- Structure Knob 1: Embedded Siege Arrows & Side Quiver ----
  if (L.hasArrowsAndQuiver) {
    const fletchGeo = makeBeveledExtrude(
      [[0, 0], [0.095, 0.004], [0.075, 0.032], [0.012, 0.024]],
      0.004, 0.001, { axis: 'z', bevelSegments: 1 }
    );
    const arrowSpecs = [
      { id: 1, x: 0.02, y: 0.03, len: 0.46, tiltX: -0.07, tiltY: 0.05 },
      { id: 2, x: -L.rTarget * 0.34, y: L.rTarget * 0.24, len: 0.43, tiltX: 0.06, tiltY: -0.09 },
      { id: 3, x: L.rTarget * 0.26, y: -L.rTarget * 0.28, len: 0.45, tiltX: -0.05, tiltY: -0.06 }
    ];

    for (const arr of arrowSpecs) {
      const tipZ = halfT - 0.06;
      const endX = arr.x + Math.sin(arr.tiltY) * arr.len;
      const endY = arr.y + Math.sin(arr.tiltX) * arr.len;
      const endZ = halfT + arr.len;

      makeStrutBetween(
        `embedded_arrow_shaft_${arr.id}`,
        [arr.x, arr.y, tipZ],
        [endX, endY, endZ],
        [0.009, 0.008],
        matTimber,
        { embed: 0.01, radialSeg: 8, parent: targetOffset }
      );

      for (let f = 0; f < 3; f++) {
        const vane = makeMesh(`embedded_arrow_fletch_${arr.id}_${f + 1}`, fletchGeo, matCloth);
        vane.position.set(endX, endY, endZ - 0.11);
        vane.rotation.set(0, Math.PI * 0.5, (f / 3) * Math.PI * 2);
        targetOffset.add(vane);
      }

      const nock = makeMesh(`embedded_arrow_nock_${arr.id}`, rivetGeo, matBrass);
      nock.scale.setScalar(0.62);
      nock.position.set(endX, endY, endZ + 0.004);
      targetOffset.add(nock);
    }

    // Side floor quiver tub (sum-of-radii spaced cleanly outside left skid)
    const quiverH = 0.52;
    const quiverGeo = makeLatheProfile([
      [0, 0],
      [L.rQuiver * 0.86, 0],
      [L.rQuiver * 0.92, quiverH * 0.15],
      [L.rQuiver * 1.00, quiverH * 0.86],
      [L.rQuiver * 1.06, quiverH],
      [L.rQuiver * 0.88, quiverH],
      [L.rQuiver * 0.82, quiverH * 0.18],
      [0, quiverH * 0.18]
    ], 18, null, 35);
    const quiverMesh = markNamedPart(makeMesh('side_arrow_quiver', quiverGeo, matLeather));
    quiverMesh.position.set(L.quiverX, 0, L.quiverZ);
    animGroup.add(quiverMesh);
    quiverGeo.dispose();

    const qBandGeo = new THREE.TorusGeometry(L.rQuiver * 0.99, 0.011, 8, 20);
    qBandGeo.rotateX(Math.PI * 0.5);
    for (const [qi, qy] of [[1, quiverH * 0.28], [2, quiverH * 0.78]]) {
      const qBand = makeMesh(`quiver_brass_band_${qi}`, qBandGeo, matBrass);
      qBand.position.set(L.quiverX, qy, L.quiverZ);
      animGroup.add(qBand);
    }
    qBandGeo.dispose();

    // 4 spare arrows rising from the quiver
    for (let s = 0; s < 4; s++) {
      const ang = (s / 4) * Math.PI * 2 + 0.4;
      const sx0 = L.quiverX + Math.cos(ang) * 0.036;
      const sz0 = L.quiverZ + Math.sin(ang) * 0.036;
      const sx1 = L.quiverX + Math.cos(ang) * 0.068;
      const sz1 = L.quiverZ + Math.sin(ang) * 0.068;
      const topY = quiverH + 0.24 + (s % 2) * 0.04;
      makeStrutBetween(
        `quiver_spare_arrow_${s + 1}`,
        [sx0, 0.12, sz0],
        [sx1, topY, sz1],
        [0.008, 0.008],
        matTimber,
        { embed: 0.01, radialSeg: 6, parent: animGroup }
      );
      const qVane = makeMesh(`quiver_spare_fletch_${s + 1}`, fletchGeo, matCloth);
      qVane.position.set(sx1, topY - 0.06, sz1);
      qVane.rotation.set(0, ang, Math.PI * 0.5);
      animGroup.add(qVane);
    }
    fletchGeo.dispose();
  }

  // ---- Structure Knob 2: Pavise Siege Rain-Hood & Range Lantern ----
  if (L.hasSiegeHood) {
    const hoodW = topBeamW + 0.22;
    const roofGeo = makeFlaredRoof(hoodW, L.hoodPitchH, L.hoodDepth, 0.042, 0.035, { ridgeAxis: 'x' });
    const hoodRoof = markNamedPart(makeMesh('siege_pavise_hood', roofGeo, matTimberDark));
    hoodRoof.position.set(0, L.topBeamY + 0.055, 0);
    animGroup.add(hoodRoof);
    roofGeo.dispose();

    const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(hoodW + 0.04, 0.055, 0.068, 0.010, 1, 2.8));
    const ridgeCap = makeMesh('hood_ridge_cap', ridgeGeo, matIron);
    ridgeCap.position.set(0, L.topBeamY + 0.055 + L.hoodPitchH + 0.018, 0);
    animGroup.add(ridgeCap);
    ridgeGeo.dispose();

    // Twin finial spikes & heraldic tournament pennants at roof ends
    const finialGeo = makeLatheProfile([[0, 0], [0.022, 0.01], [0.014, 0.08], [0, 0.16]], 10, null, 35);
    const pennantGeo = makeBeveledExtrude(
      [[0, 0.055], [0.16, 0.018], [0, -0.055]],
      0.010, 0.002, { axis: 'z', bevelSegments: 1 }
    );
    for (const sx of [-1, 1]) {
      const fx = sx * (hoodW * 0.5 - 0.04);
      const fy = L.topBeamY + 0.055 + L.hoodPitchH + 0.032;
      const finial = makeMesh(`hood_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
      finial.position.set(fx, fy, 0);
      animGroup.add(finial);

      const pennant = makeMesh(`hood_pennant_${sx > 0 ? 'l' : 'r'}`, pennantGeo, matCloth);
      pennant.position.set(fx, fy + 0.065, 0);
      if (sx < 0) pennant.rotation.y = Math.PI;
      animGroup.add(pennant);
    }
    finialGeo.dispose();
    pennantGeo.dispose();

    // Wrought-iron lantern bracket + hanging siege range lantern on left upright (-X side)
    const lx = -L.frameHalfW - L.postW * 0.5 - 0.17;
    const lyArm = L.topBeamY - 0.14;
    makeStrutBetween(
      'lantern_bracket_arm',
      [-L.frameHalfW, lyArm, 0],
      [lx, lyArm, 0],
      [0.014, 0.012],
      matIron,
      { embed: 0.02, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      'lantern_bracket_brace',
      [-L.frameHalfW, lyArm - 0.16, 0],
      [lx + 0.06, lyArm, 0],
      [0.010, 0.010],
      matIron,
      { embed: 0.02, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      'lantern_hang_chain',
      [lx, lyArm, 0],
      [lx, lyArm - 0.11, 0],
      [0.008, 0.008],
      matBrass,
      { embed: 0.012, radialSeg: 6, parent: animGroup }
    );

    const lanternY = lyArm - 0.21;
    const lanternCapGeo = makeLatheProfile([
      [0, 0.095],
      [0.024, 0.088],
      [0.072, 0.045],
      [0.084, 0.032],
      [0.062, 0.032],
      [0, 0.032]
    ], 8, null, 40);
    const lanternCap = markNamedPart(makeMesh('range_lantern_cap', lanternCapGeo, matIron));
    lanternCap.position.set(lx, lanternY + 0.02, 0);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternBaseGeo = makeRoundedBox(0.13, 0.028, 0.13, 0.006, 1, 2.8);
    const lanternBase = makeMesh('range_lantern_base', lanternBaseGeo, matIron);
    lanternBase.position.set(lx, lanternY - 0.078, 0);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const lanternGlassGeo = makeRoundedBox(0.108, 0.118, 0.108, 0.008, 1, 2.4);
    const lanternGlass = makeMesh('range_lantern_glass', lanternGlassGeo, matGlass, false);
    lanternGlass.position.set(lx, lanternY - 0.006, 0);
    animGroup.add(lanternGlass);
    lanternGlassGeo.dispose();

    const flameGeo = makeSmoothBlob(0.032, { wSeg: 8, hSeg: 6, amp: 0.10, freq: 3.0, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: 3 });
    const lanternCore = markNamedPart(makeMesh('range_lantern_flame', flameGeo, matGlow, false));
    lanternCore.position.set(lx, lanternY - 0.012, 0);
    animGroup.add(lanternCore);
    flameGeo.dispose();
  }

  rivetGeo.dispose();

  // ---- Sockets & Colliders ----
  addSocket('target_bullseye', targetOffset, [0, 0, halfT + 0.012], [0, 0, 0], {
    accepts: ['projectile', 'vfx_impact', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.hasSiegeHood ? L.topBeamY + 0.055 + L.hoodPitchH + 0.05 : L.topBeamY + 0.065, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.quiverX, 0.02, L.quiverZ], [0, 0, 0], {
    accepts: ['ammo_quiver', 'prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_target_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(targetOffset, {
    name: 'col_target_disc',
    type: 'box',
    parentNode: targetOffset,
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