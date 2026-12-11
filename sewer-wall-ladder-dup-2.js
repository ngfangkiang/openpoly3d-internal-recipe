// Asset: sewer_wall_ladder | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Wall-mounted stylized industrial sewer access ladder with gooseneck handrails, optional fall-arrest cage & bulkhead lamp.
// Uses wall-back pivot, zero-floating standoff embeds, day/night emissive lamp, and high-contrast PBR roughness ladder.

export const meta = {
  id: 'sewer_wall_ladder',
  name: 'Sewer Wall Ladder',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.52,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'climbable_access', 'light_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'sewer', 'ladder', 'industrial', 'wall_prop', 'underground'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Center wall-back anchor plane for mounting flush onto sewer or dungeon masonry',
    top_stack: 'Upper access landing anchor at the top of the gooseneck handrails',
    slot_1: 'Upper-left side rail utility hook for hanging lanterns, keys, or small tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rusted_iron',
      options: ['rusted_iron', 'galvanized_steel', 'brass_sewer']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ladderHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.4,
      min: 1.8,
      max: 3.4,
      step: 0.2
    },
    rungCount: {
      type: 'integer',
      group: 'structure',
      default: 7,
      min: 5,
      max: 9,
      step: 1
    },
    hasSafetyCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasUtilityFixture: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Municipal Sewer Ladder',
      values: { colorway: 'rusted_iron', accentColor: '', ladderHeight: 2.4, rungCount: 7, hasSafetyCage: true, hasUtilityFixture: true, nightMode: false }
    },
    compact_min: {
      label: 'Compact Manhole Ladder',
      values: { colorway: 'galvanized_steel', accentColor: '', ladderHeight: 1.8, rungCount: 5, hasSafetyCage: false, hasUtilityFixture: false, nightMode: false }
    },
    grand_max: {
      label: 'Deep Shaft Caged Ladder',
      values: { colorway: 'brass_sewer', accentColor: '', ladderHeight: 3.4, rungCount: 9, hasSafetyCage: true, hasUtilityFixture: true, nightMode: false }
    },
    night_or_state: {
      label: 'Night Utility Access',
      values: { colorway: 'rusted_iron', accentColor: '#00E5FF', ladderHeight: 2.6, rungCount: 7, hasSafetyCage: true, hasUtilityFixture: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Service Ladder',
      values: { colorway: 'galvanized_steel', accentColor: '#FF9E2C', ladderHeight: 2.2, rungCount: 6, hasSafetyCage: false, hasUtilityFixture: true, nightMode: false }
    }
  },
  relatedAssets: [
    'sewer_grate_drain',
    'cast_iron_manhole_cover',
    'wall_mounted_valve_pipe',
    'industrial_bulkhead_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeGroup,
    makeMat, makeMesh, makeRoundedBox, makeTaperedTube, makeStrutBetween,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rusted_iron', 'galvanized_steel', 'brass_sewer'], 'rusted_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ladderHeight = clamp(options.ladderHeight, 1.8, 3.4, 2.4);
  const rungCount = clampInt(options.rungCount, 5, 9, 7);
  const hasSafetyCage = options.hasSafetyCage !== undefined ? Boolean(options.hasSafetyCage) : true;
  const hasUtilityFixture = options.hasUtilityFixture !== undefined ? Boolean(options.hasUtilityFixture) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, ladderHeight, rungCount, hasSafetyCage, hasUtilityFixture, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    rusted_iron:      { rail: '#4B4441', hardware: '#B57B42', grip: '#2C3036', cage: '#C48A34', plaque: '#3B424C', glow: '#FF9E2C' },
    galvanized_steel: { rail: '#7E8A97', hardware: '#B8C4D0', grip: '#2D323A', cage: '#D9A738', plaque: '#323A44', glow: '#00E5FF' },
    brass_sewer:      { rail: '#46524C', hardware: '#D4A24C', grip: '#3A2E25', cage: '#8F7B48', plaque: '#2F3834', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.rusted_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const halfW = 0.24;
  const railW = 0.046;
  const railD = 0.056;
  const railZ = 0.165;
  const flangeD = 0.026;
  const flangeW = 0.105;
  const flangeH = 0.135;
  const gooseneckRise = 0.17;
  const rRung = 0.017;
  const rGrip = 0.022;
  const rBolt = 0.011;
  const cageDepth = 0.46;
  const rHoop = 0.014;
  const L = strictLayout({
    ladderHeight,
    rungCount,
    halfW,
    railW,
    railD,
    railZ,
    flangeD,
    flangeW,
    flangeH,
    gooseneckRise,
    rRung,
    rGrip,
    rBolt,
    cageDepth,
    rHoop
  });

  const smooth = roleProfile ? clamp(roleProfile.smoothness, 2.2, 2.7, 2.45) : 2.45;
  const weather = 'subtle';

  const matRail = makeMat('mat_ladder_rail', 'primary_surface', {
    color: pal.rail, roughness: 0.52, metalness: 0.48, hdrMetalness: 0.80,
    microKind: 'metal', weathering: weather
  });
  const matHardware = makeMat('mat_ladder_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    weathering: weather
  });
  const matGrip = makeMat('mat_rung_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.86, metalness: 0.04,
    microKind: 'knurled_grip'
  });
  const matCage = makeMat('mat_cage_steel', 'secondary_trim', {
    color: pal.cage, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.78,
    microKind: 'metal', weathering: weather
  });
  const matPlaque = makeMat('mat_sewer_plaque', 'metal_hardware', {
    color: pal.plaque, roughness: 0.68, metalness: 0.24, hdrMetalness: 0.55,
    microKind: 'panel_lines'
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: '#CFE8F5', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lamp_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rusted_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ladder_rail) matByName.mat_ladder_rail.color.set(p.rail);
    if (matByName.mat_ladder_hardware) matByName.mat_ladder_hardware.color.set(p.hardware);
    if (matByName.mat_rung_grip) matByName.mat_rung_grip.color.set(p.grip);
    if (matByName.mat_cage_steel) matByName.mat_cage_steel.color.set(p.cage);
    if (matByName.mat_sewer_plaque) matByName.mat_sewer_plaque.color.set(p.plaque);
    if (matByName.mat_lamp_core) {
      matByName.mat_lamp_core.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lamp_core, gHex, 1.55);
    }
  });

  const frameGroup = makeGroup('ladder_frame_group');
  animGroup.add(frameGroup);

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.ladderHeight, L.railD, 0.012, 2, smooth));
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW + 0.016, 0.042, L.railD + 0.016, 0.010, 2, smooth));
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flangeW, L.flangeH, L.flangeD, 0.008, 2, smooth));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW + 0.018, 0.058, L.railD + 0.018, 0.009, 1, 2.6));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.08, 0.016, 6);
  boltGeo.rotateX(Math.PI / 2);

  const bracketYs = [0.24, L.ladderHeight * 0.50, L.ladderHeight - 0.24];
  const topReturnY = L.ladderHeight + L.gooseneckRise;

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const rx = sx * L.halfW;

    const rail = markNamedPart(makeMesh(`ladder_rail_${side}`, railGeo, matRail));
    rail.position.set(rx, L.ladderHeight * 0.5, L.railZ);
    frameGroup.add(rail);

    const foot = makeMesh(`ladder_foot_${side}`, footGeo, matGrip);
    foot.position.set(rx, 0.021, L.railZ);
    frameGroup.add(foot);

    const gooseneckPts = [
      [rx, L.ladderHeight - 0.02, L.railZ],
      [rx, L.ladderHeight + L.gooseneckRise * 0.65, L.railZ],
      [rx, topReturnY, L.railZ * 0.62],
      [rx, topReturnY, L.flangeD * 0.5]
    ];
    const gooseneckGeo = makeTaperedTube(gooseneckPts, [0.024, 0.023, 0.022, 0.022], 14, 10, {
      profile: 'round', capEnds: true
    });
    const gooseneck = markNamedPart(makeMesh(`ladder_gooseneck_${side}`, gooseneckGeo, matRail));
    frameGroup.add(gooseneck);
    gooseneckGeo.dispose();

    const topFlange = makeMesh(`top_flange_${side}`, flangeGeo, matHardware);
    topFlange.position.set(rx, topReturnY, L.flangeD * 0.5);
    frameGroup.add(topFlange);

    for (const [bIdx, by] of bracketYs.entries()) {
      const flange = makeMesh(`wall_flange_${side}_${bIdx + 1}`, flangeGeo, matHardware);
      flange.position.set(rx, by, L.flangeD * 0.5);
      frameGroup.add(flange);

      makeStrutBetween(
        `wall_standoff_${side}_${bIdx + 1}`,
        [rx, by, L.flangeD * 0.6],
        [rx, by, L.railZ],
        [0.022, 0.019],
        matRail,
        { embed: 0.015, radialSeg: 8, parent: frameGroup }
      );

      const collar = makeMesh(`rail_collar_${side}_${bIdx + 1}`, collarGeo, matHardware);
      collar.position.set(rx, by, L.railZ);
      frameGroup.add(collar);

      for (const [boltIdx, boY] of [-0.042, 0.042].entries()) {
        const bolt = makeMesh(`wall_bolt_${side}_${bIdx + 1}_${boltIdx + 1}`, boltGeo, matGrip);
        bolt.position.set(rx + sx * 0.028, by + boY, L.flangeD + 0.005);
        frameGroup.add(bolt);
      }
    }
  }
  railGeo.dispose(); footGeo.dispose(); flangeGeo.dispose(); collarGeo.dispose(); boltGeo.dispose();

  const rungSpan = L.halfW * 2 + 0.012;
  const rungGeo = new THREE.CylinderGeometry(L.rRung, L.rRung, rungSpan, 10);
  rungGeo.rotateZ(Math.PI / 2);
  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.halfW * 2 - 0.11, L.rGrip * 2, L.rGrip * 2, 0.008, 1, 2.5));

  const rungStartY = 0.24;
  const rungEndY = L.ladderHeight - 0.24;
  for (let i = 0; i < L.rungCount; i++) {
    const t = L.rungCount > 1 ? i / (L.rungCount - 1) : 0.5;
    const ry = rungStartY + t * (rungEndY - rungStartY);

    const rung = makeMesh(`ladder_rung_${i + 1}`, rungGeo, matHardware);
    rung.position.set(0, ry, L.railZ);
    frameGroup.add(rung);

    const grip = makeMesh(`ladder_rung_grip_${i + 1}`, gripGeo, matGrip);
    grip.position.set(0, ry, L.railZ);
    frameGroup.add(grip);
  }
  rungGeo.dispose(); gripGeo.dispose();

  let cageGroup = null;
  if (hasSafetyCage) {
    cageGroup = makeGroup('safety_cage_group');
    animGroup.add(cageGroup);

    const hoopYs = [
      L.ladderHeight * 0.44,
      L.ladderHeight * 0.70,
      L.ladderHeight - 0.06
    ];
    const hoopArcPts = (hy, radPad) => {
      const pts = [];
      const rxArch = L.halfW + 0.11 + radPad;
      const rzArch = L.cageDepth + radPad;
      const segs = 12;
      pts.push([-L.halfW, hy, L.railZ]);
      for (let s = 0; s <= segs; s++) {
        const ang = Math.PI - (s / segs) * Math.PI;
        const px = Math.cos(ang) * rxArch;
        const pz = L.railZ + 0.04 + Math.sin(ang) * rzArch;
        pts.push([px, hy, pz]);
      }
      pts.push([L.halfW, hy, L.railZ]);
      return pts;
    };

    for (const [hIdx, hy] of hoopYs.entries()) {
      const hoopGeo = makeTaperedTube(hoopArcPts(hy, 0), L.rHoop, 20, 8, {
        profile: 'strap', aspect: 2.1, normalHint: [0, 1, 0], capEnds: true
      });
      const hoop = markNamedPart(makeMesh(`cage_hoop_${hIdx + 1}`, hoopGeo, matCage));
      cageGroup.add(hoop);
      hoopGeo.dispose();
    }

    const spineAngles = [
      ['l', Math.PI * 0.74],
      ['c', Math.PI * 0.50],
      ['r', Math.PI * 0.26]
    ];
    const spineY0 = hoopYs[0] - 0.035;
    const spineY1 = hoopYs[hoopYs.length - 1] + 0.035;
    const spineH = spineY1 - spineY0;
    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, spineH, 0.014, 0.004, 1, 2.5));

    for (const [tag, ang] of spineAngles) {
      const rxArch = L.halfW + 0.11 + 0.013;
      const rzArch = L.cageDepth + 0.013;
      const sxPos = Math.cos(ang) * rxArch;
      const szPos = L.railZ + 0.04 + Math.sin(ang) * rzArch;
      const spine = makeMesh(`cage_spine_${tag}`, spineGeo, matCage);
      spine.position.set(sxPos, (spineY0 + spineY1) * 0.5, szPos);
      spine.rotation.y = Math.atan2(sxPos, szPos - L.railZ);
      cageGroup.add(spine);
    }
    spineGeo.dispose();
  }

  if (hasUtilityFixture) {
    const lampY = L.ladderHeight * 0.78;
    const lampX = -L.halfW - 0.135;
    const lampZ = L.railZ + 0.035;

    makeStrutBetween(
      'lamp_mount_arm',
      [-L.halfW, lampY, L.railZ],
      [lampX, lampY, lampZ],
      [0.016, 0.014],
      matHardware,
      { embed: 0.015, radialSeg: 8, parent: frameGroup }
    );

    const lampBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.15, 0.044, 0.014, 2, smooth));
    const lampBase = markNamedPart(makeMesh('utility_lamp_housing', lampBaseGeo, matRail));
    lampBase.position.set(lampX, lampY, lampZ);
    frameGroup.add(lampBase);
    lampBaseGeo.dispose();

    const lampCoreGeo = new THREE.SphereGeometry(0.034, 10, 8);
    const lampCore = markNamedPart(makeMesh('utility_lamp_core', lampCoreGeo, matGlow, false));
    lampCore.scale.set(0.9, 1.25, 0.85);
    lampCore.position.set(lampX, lampY, lampZ + 0.034);
    frameGroup.add(lampCore);
    lampCoreGeo.dispose();

    const lampGlassGeo = new THREE.SphereGeometry(0.052, 12, 10);
    const lampGlass = makeMesh('utility_lamp_glass', lampGlassGeo, matGlass, false);
    lampGlass.scale.set(0.88, 1.24, 0.82);
    lampGlass.position.set(lampX, lampY, lampZ + 0.034);
    frameGroup.add(lampGlass);
    lampGlassGeo.dispose();

    const guardRingGeo = new THREE.TorusGeometry(0.056, 0.006, 6, 14);
    const guardRing = makeMesh('utility_lamp_guard', guardRingGeo, matHardware);
    guardRing.scale.set(0.92, 1.24, 1.0);
    guardRing.position.set(lampX, lampY, lampZ + 0.038);
    frameGroup.add(guardRing);
    guardRingGeo.dispose();

    const plaqueY = L.ladderHeight * 0.64;
    const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.17, 0.075], [0.17, 0.075], [0.19, 0.052], [0.19, -0.052], [0.17, -0.075], [-0.17, -0.075], [-0.19, -0.052], [-0.19, 0.052]],
      0.022, 0.005, { axis: 'z', cornerRadius: 0.006, bevelSegments: 1 }
    ));
    const plaque = markNamedPart(makeMesh('sewer_sector_plaque', plaqueGeo, matPlaque));
    plaque.position.set(0, plaqueY, L.flangeD + 0.011);
    frameGroup.add(plaque);
    plaqueGeo.dispose();

    makeStrutBetween('plaque_brace_l', [-L.halfW, plaqueY, L.flangeD * 0.7], [-0.16, plaqueY, L.flangeD + 0.011], 0.012, matHardware, { embed: 0.014, radialSeg: 6, parent: frameGroup });
    makeStrutBetween('plaque_brace_r', [L.halfW, plaqueY, L.flangeD * 0.7], [0.16, plaqueY, L.flangeD + 0.011], 0.012, matHardware, { embed: 0.014, radialSeg: 6, parent: frameGroup });

    const matSectorDecal = makeCanvasDecal('mat_sewer_sector_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B313A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#D9A738';
      ctx2d.fillRect(8, 8, w - 16, 16);
      ctx2d.fillRect(8, h - 24, w - 16, 16);
      ctx2d.fillStyle = '#1F242B';
      for (let sx = -20; sx < w + 20; sx += 28) {
        ctx2d.beginPath();
        ctx2d.moveTo(sx, 8);
        ctx2d.lineTo(sx + 14, 8);
        ctx2d.lineTo(sx + 4, 24);
        ctx2d.lineTo(sx - 10, 24);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.fillStyle = '#EEF5FB';
      ctx2d.font = 'bold 34px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SEC-04', w * 0.5, h * 0.52, w - 36);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.18 });

    mountSurfaceDecal('sewer_sector_stencil', plaque, matSectorDecal, [0.31, 0.125], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: frameGroup
    });

    const hookPts = [
      [L.halfW + 0.012, L.ladderHeight * 0.72, L.railZ],
      [L.halfW + 0.068, L.ladderHeight * 0.71, L.railZ + 0.015],
      [L.halfW + 0.072, L.ladderHeight * 0.66, L.railZ + 0.025],
      [L.halfW + 0.048, L.ladderHeight * 0.65, L.railZ + 0.020]
    ];
    const hookGeo = makeTaperedTube(hookPts, [0.011, 0.010, 0.009, 0.008], 10, 8, { profile: 'round', capEnds: true });
    const hook = makeMesh('rail_utility_hook', hookGeo, matHardware);
    frameGroup.add(hook);
    hookGeo.dispose();
  }

  addSocket('wall_mount', animGroup, [0, L.ladderHeight * 0.5, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, topReturnY, L.railZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.halfW + 0.068, L.ladderHeight * 0.68, L.railZ + 0.02], [0, 0, 0], {
    accepts: ['tool', 'pickup', 'prop_small']
  });

  addAutoCollider(frameGroup, {
    name: 'col_ladder_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  if (cageGroup) {
    addAutoCollider(cageGroup, {
      name: 'col_safety_cage',
      type: 'box',
      parentNode: animGroup,
      layer: 'architecture'
    });
  }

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