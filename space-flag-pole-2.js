// Asset: space_flag_pole | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Deployable lunar/colony space flag pole with skinned banner, tripod stabilizers, and solar telemetry beacon.
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'space_flag_pole',
  name: 'Space Flag Pole',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'waypoint_marker', 'claim_beacon', 'customizable_colorway'],
  sceneTags: ['space', 'lunar', 'flag', 'pole', 'beacon', 'scifi', 'colony', 'signage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_beacon: 'Top telemetry emitter point for pulse rings or orbital ping VFX',
    mount_point_1: 'Mid-mast front accessory bracket for scanner pods or small plaques'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'apollo_white',
      options: ['apollo_white', 'mars_pioneer', 'orbital_stealth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.85,
      min: 2.20,
      max: 3.60,
      step: 0.10
    },
    flagWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    hasSolarBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasAnchorStruts: {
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
      label: 'Apollo Lunar Standard',
      values: {
        colorway: 'apollo_white',
        accentColor: '',
        poleHeight: 2.85,
        flagWidth: 1.05,
        hasSolarBeacon: true,
        hasAnchorStruts: true,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Survey Marker',
      values: {
        colorway: 'mars_pioneer',
        accentColor: '',
        poleHeight: 2.20,
        flagWidth: 0.75,
        hasSolarBeacon: false,
        hasAnchorStruts: false,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Colony Beacon',
      values: {
        colorway: 'apollo_white',
        accentColor: '#FF9E2C',
        poleHeight: 3.60,
        flagWidth: 1.35,
        hasSolarBeacon: true,
        hasAnchorStruts: true,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Orbital Night Relay',
      values: {
        colorway: 'orbital_stealth',
        accentColor: '#00E5FF',
        poleHeight: 2.95,
        flagWidth: 1.05,
        hasSolarBeacon: true,
        hasAnchorStruts: true,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Minimal Tripod Banner',
      values: {
        colorway: 'mars_pioneer',
        accentColor: '',
        poleHeight: 2.65,
        flagWidth: 1.25,
        hasSolarBeacon: false,
        hasAnchorStruts: true,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'lunar_comms_relay_beacon',
    'space_colony_supply_crate',
    'solar_charging_pylon',
    'eva_sample_collection_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeBonePivot,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['apollo_white', 'mars_pioneer', 'orbital_stealth'], 'apollo_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 2.20, 3.60, 2.85);
  const flagWidth = clamp(options.flagWidth, 0.75, 1.35, 1.05);
  const hasSolarBeacon = options.hasSolarBeacon !== undefined ? Boolean(options.hasSolarBeacon) : true;
  const hasAnchorStruts = options.hasAnchorStruts !== undefined ? Boolean(options.hasAnchorStruts) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, poleHeight, flagWidth, hasSolarBeacon, hasAnchorStruts, nightMode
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
    apollo_white: {
      hull: '#E8EDF2',
      trim: '#3C4450',
      metal: '#B8C4D0',
      gold: '#D4A24C',
      rock: '#7A828E',
      cloth: '#1E3A6D',
      stripe: '#C93B4B',
      bannerInk: '#FFF6E5',
      solar: '#1A3668',
      emissive: '#00E5FF'
    },
    mars_pioneer: {
      hull: '#E2C9A8',
      trim: '#4A362C',
      metal: '#C2B29F',
      gold: '#DF9B3E',
      rock: '#94573B',
      cloth: '#9E3428',
      stripe: '#E8A838',
      bannerInk: '#FFF6E5',
      solar: '#1F3A5E',
      emissive: '#FF9E2C'
    },
    orbital_stealth: {
      hull: '#4B5563',
      trim: '#252B34',
      metal: '#8F9BA8',
      gold: '#C49A45',
      rock: '#525964',
      cloth: '#1D2939',
      stripe: '#2F6FD6',
      bannerInk: '#E6F4FF',
      solar: '#142642',
      emissive: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.apollo_white;
  const glowHex = resolveHex(accentColor, pal.emissive);

  const flagH = clamp(flagWidth * 0.58, 0.46, 0.78, 0.62);
  const L = strictLayout({
    poleH: poleHeight,
    flagW: flagWidth,
    flagH,
    basePlateH: 0.064,
    baseHousingH: 0.24,
    rBasePlate: 0.27,
    rHousingBot: 0.17,
    rHousingTop: 0.125,
    rMastLower: 0.044,
    rMastCollar: 0.062,
    rMastUpper: 0.034,
    midCollarY: poleHeight * 0.48,
    crossbarY: poleHeight - 0.14,
    crossbarLen: flagWidth + 0.085,
    rCrossbar: 0.017,
    tripodRadius: 0.44,
    rFootPad: 0.082,
    footPadH: 0.032,
    rBeacon: 0.064,
    hasSolarBeacon,
    hasAnchorStruts
  });

  const matHull = makeMat('mat_pole_hull', 'primary_surface', {
    color: pal.hull,
    roughness: 0.44,
    metalness: 0.08,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_pole_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.64,
    metalness: 0.12,
    microKind: 'rubber',
    weathering: roleProfile.weatheringPreset
  });
  const matMetal = makeMat('mat_pole_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGold = makeMat('mat_pole_gold', 'metal_hardware', {
    color: pal.gold,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRock = makeMat('mat_pole_rock', 'stone_mineral', {
    color: pal.rock,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone'
  });
  const matCloth = makeMat('mat_flag_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matSolar = makeMat('mat_solar_panel', 'secondary_trim', {
    color: pal.solar,
    roughness: 0.18,
    metalness: 0.46,
    hdrMetalness: 0.72
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#A8E4FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matBeacon = makeMat('mat_beacon_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matFlagBanner = makeCanvasDecal('mat_flag_banner', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.cloth;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = pal.stripe;
    ctx2d.fillRect(0, h * 0.74, w, h * 0.12);
    ctx2d.fillStyle = pal.gold;
    ctx2d.fillRect(0, h * 0.88, w, h * 0.045);

    ctx2d.strokeStyle = pal.bannerInk;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    const cx = w * 0.34;
    const cy = h * 0.41;
    ctx2d.fillStyle = pal.bannerInk;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 42, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = pal.cloth;
    ctx2d.beginPath();
    ctx2d.arc(cx + 15, cy - 8, 34, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.gold;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.ellipse(cx, cy, 74, 22, -0.32, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.bannerInk;
    for (const [sx, sy, sr] of [[0.64, 0.28, 7], [0.76, 0.22, 5], [0.83, 0.38, 6], [0.69, 0.48, 4]]) {
      ctx2d.beginPath();
      ctx2d.arc(w * sx, h * sy, sr, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.fillStyle = pal.bannerInk;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('SECTOR 07', w * 0.56, h * 0.64, w * 0.36);
  }, {
    width: 512,
    height: 256,
    roughness: 0.78,
    metalness: 0.02,
    transparent: false,
    doubleSide: true,
    polygonOffset: false
  });

  const matScreenDecal = makeCanvasDecal('mat_diag_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1B2A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LINK OK', w * 0.5, h * 0.46, w - 32);
    ctx2d.fillStyle = '#E0F2FE';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('98.4% PWR', w * 0.5, h * 0.78, w - 32);
  }, {
    width: 256,
    height: 128,
    roughness: 0.16,
    metalness: 0.08,
    transparent: false,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.apollo_white;
    const gHex = rHex(applied.accentColor, p.emissive);
    if (matByName.mat_pole_hull) matByName.mat_pole_hull.color.set(p.hull);
    if (matByName.mat_pole_trim) matByName.mat_pole_trim.color.set(p.trim);
    if (matByName.mat_pole_metal) matByName.mat_pole_metal.color.set(p.metal);
    if (matByName.mat_pole_gold) matByName.mat_pole_gold.color.set(p.gold);
    if (matByName.mat_pole_rock) matByName.mat_pole_rock.color.set(p.rock);
    if (matByName.mat_flag_cloth) matByName.mat_flag_cloth.color.set(p.cloth);
    if (matByName.mat_solar_panel) matByName.mat_solar_panel.color.set(p.solar);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_core, gHex, 0.24);
      setNightEmissive(matByName.mat_beacon_core, gHex, 1.55);
    }
    if (matByName.mat_diag_screen) {
      setDayEmissive(matByName.mat_diag_screen, gHex, 0.16);
      setNightEmissive(matByName.mat_diag_screen, gHex, 0.85);
    }
  });

  // 1. Base Deployment Pedestal, Telemetry Box & Rear Power Pack
  const basePlateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBasePlate, 0],
    [L.rBasePlate, L.basePlateH * 0.58],
    [L.rBasePlate * 0.88, L.basePlateH],
    [0, L.basePlateH]
  ], 8));
  const basePlate = markNamedPart(makeMesh('base_anchor_plate', basePlateGeo, matTrim));
  animGroup.add(basePlate);
  basePlateGeo.dispose();

  const housingGeo = makeLatheProfile([
    [0, L.basePlateH - 0.01],
    [L.rHousingBot, L.basePlateH - 0.01],
    [L.rHousingBot, L.basePlateH + L.baseHousingH * 0.28],
    [L.rHousingTop, L.basePlateH + L.baseHousingH * 0.86],
    [L.rHousingTop * 0.84, L.basePlateH + L.baseHousingH],
    [0, L.basePlateH + L.baseHousingH]
  ], 16);
  const baseHousing = markNamedPart(makeMesh('base_deployment_housing', housingGeo, matHull));
  animGroup.add(baseHousing);
  housingGeo.dispose();

  const kaptonGeo = makeLatheProfile([
    [0, L.basePlateH + L.baseHousingH * 0.36],
    [L.rHousingBot * 0.96, L.basePlateH + L.baseHousingH * 0.36],
    [L.rHousingBot * 0.99, L.basePlateH + L.baseHousingH * 0.44],
    [L.rHousingTop * 1.12, L.basePlateH + L.baseHousingH * 0.66],
    [L.rHousingTop * 1.04, L.basePlateH + L.baseHousingH * 0.72],
    [0, L.basePlateH + L.baseHousingH * 0.72]
  ], 16);
  animGroup.add(makeMesh('base_kapton_collar', kaptonGeo, matGold));
  kaptonGeo.dispose();

  // Front (+Z) diagnostic console with recessed screen decal
  const diagBoxGeo = makeRecessedPanel(0.145, 0.11, 0.072, 0.016, 0.016, 0.008, { face: '+z' });
  const diagBox = markNamedPart(makeMesh('base_diag_console', diagBoxGeo, matTrim));
  diagBox.position.set(0, L.basePlateH + L.baseHousingH * 0.48, L.rHousingTop + 0.024);
  animGroup.add(diagBox);
  diagBoxGeo.dispose();

  mountSurfaceDecal('base_diag_screen', diagBox, matScreenDecal, [0.105, 0.068], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.016,
    surfaceOffset: 0.004,
    parent: animGroup
  });

  const statusLedGeo = new THREE.SphereGeometry(0.010, 8, 6);
  const statusLed = makeMesh('base_status_led', statusLedGeo, matBeacon, false);
  statusLed.position.set(0.048, L.basePlateH + L.baseHousingH * 0.86, L.rHousingTop + 0.014);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  // Back (-Z) battery pack & cooling fins for back_34 detail
  const batteryGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.15, 0.09, 0.016, 2, 2.35));
  const batteryPack = markNamedPart(makeMesh('base_rear_battery', batteryGeo, matTrim));
  batteryPack.position.set(0, L.basePlateH + L.baseHousingH * 0.46, -(L.rHousingTop + 0.032));
  animGroup.add(batteryPack);
  batteryGeo.dispose();

  const finGeo = makeRoundedBox(0.115, 0.014, 0.024, 0.004, 1, 2.5);
  for (let fi = 0; fi < 3; fi++) {
    const fin = makeMesh(`base_rear_fin_${fi + 1}`, finGeo, matMetal);
    fin.position.set(0, L.basePlateH + 0.075 + fi * 0.036, -(L.rHousingTop + 0.082));
    animGroup.add(fin);
  }
  finGeo.dispose();

  // Anchor ballast stones tucked on top of base lip (strictly y >= 0, zero floor lift)
  const ballastGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.052, 0)));
  for (const [bi, bx, bz, rotY] of [[1, -0.18, 0.14, 0.4], [2, 0.19, -0.11, 1.8]]) {
    const stone = makeMesh(`base_regolith_clump_${bi}`, ballastGeo, matRock);
    stone.scale.set(1.25, 0.62, 1.05);
    stone.position.set(bx, 0.032, bz);
    stone.rotation.set(0.12, rotY, -0.08);
    animGroup.add(stone);
  }
  ballastGeo.dispose();

  // 2. Optional Radial Tripod Stabilizer Struts (Structure Knob #1)
  if (L.hasAnchorStruts) {
    const padGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rFootPad, 0],
      [L.rFootPad * 0.94, L.footPadH * 0.55],
      [L.rFootPad * 0.64, L.footPadH],
      [0, L.footPadH]
    ], 10));
    const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.056, 0.056, 0.010, 1, 2.5));

    const anglesDeg = [42, 162, 282];
    for (let ti = 0; ti < anglesDeg.length; ti++) {
      const rad = (anglesDeg[ti] * Math.PI) / 180;
      const sx = Math.sin(rad);
      const sz = Math.cos(rad);
      const footX = sx * L.tripodRadius;
      const footZ = sz * L.tripodRadius;

      const pad = markNamedPart(makeMesh(`tripod_foot_${ti + 1}`, padGeo, matTrim));
      pad.position.set(footX, 0, footZ);
      animGroup.add(pad);

      const clevis = makeMesh(`tripod_clevis_${ti + 1}`, clevisGeo, matMetal);
      clevis.position.set(sx * (L.rHousingTop * 0.92), L.basePlateH + L.baseHousingH * 0.78, sz * (L.rHousingTop * 0.92));
      clevis.rotation.y = rad;
      animGroup.add(clevis);

      makeStrutBetween(
        `tripod_strut_${ti + 1}`,
        [sx * (L.rHousingTop * 0.88), L.basePlateH + L.baseHousingH * 0.78, sz * (L.rHousingTop * 0.88)],
        [footX, L.footPadH * 0.72, footZ],
        [0.020, 0.016],
        matMetal,
        { embed: 0.018, radialSeg: 8, parent: animGroup }
      );

      makeStrutBetween(
        `tripod_tie_${ti + 1}`,
        [sx * (L.rBasePlate * 0.82), L.basePlateH * 0.55, sz * (L.rBasePlate * 0.82)],
        [footX * 0.90, L.footPadH * 0.55, footZ * 0.90],
        0.012,
        matGold,
        { embed: 0.015, radialSeg: 6, parent: animGroup }
      );
    }
    padGeo.dispose();
    clevisGeo.dispose();
  }

  // 3. Telescoping Aerospace Mast & Rear Telemetry Cable Loom
  const mastBaseY = L.basePlateH + L.baseHousingH - 0.025;
  const mastLowerGeo = makeLatheProfile([
    [0, mastBaseY],
    [L.rMastLower, mastBaseY],
    [L.rMastLower * 0.94, L.midCollarY + 0.03],
    [0, L.midCollarY + 0.03]
  ], 14);
  const mastLower = markNamedPart(makeMesh('mast_lower_shaft', mastLowerGeo, matHull));
  animGroup.add(mastLower);
  mastLowerGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.midCollarY - 0.07],
    [L.rMastCollar * 0.92, L.midCollarY - 0.07],
    [L.rMastCollar, L.midCollarY - 0.045],
    [L.rMastCollar, L.midCollarY + 0.045],
    [L.rMastCollar * 0.86, L.midCollarY + 0.075],
    [0, L.midCollarY + 0.075]
  ], 12));
  const midCollar = markNamedPart(makeMesh('mast_telescoping_collar', collarGeo, matTrim));
  animGroup.add(midCollar);
  collarGeo.dispose();

  const collarBandGeo = makeLatheProfile([
    [0, L.midCollarY - 0.022],
    [L.rMastCollar + 0.008, L.midCollarY - 0.022],
    [L.rMastCollar + 0.008, L.midCollarY + 0.022],
    [0, L.midCollarY + 0.022]
  ], 12);
  animGroup.add(makeMesh('mast_collar_gold_band', collarBandGeo, matGold));
  collarBandGeo.dispose();

  const mastUpperGeo = makeLatheProfile([
    [0, L.midCollarY + 0.04],
    [L.rMastUpper, L.midCollarY + 0.04],
    [L.rMastUpper * 0.92, L.poleH],
    [0, L.poleH]
  ], 14);
  const mastUpper = markNamedPart(makeMesh('mast_upper_shaft', mastUpperGeo, matMetal));
  animGroup.add(mastUpper);
  mastUpperGeo.dispose();

  // Rear (-Z) telemetry cable loom with clamp rings
  const cableGeo = makeTaperedTube([
    [0, L.basePlateH + L.baseHousingH * 0.65, -(L.rHousingTop + 0.032)],
    [0, mastBaseY + 0.16, -(L.rMastLower + 0.020)],
    [0, L.midCollarY, -(L.rMastCollar + 0.014)],
    [0, L.crossbarY - 0.12, -(L.rMastUpper + 0.016)],
    [0, L.crossbarY, -(L.rMastUpper * 0.5)]
  ], 0.011, 20, 8, { capEnds: true });
  animGroup.add(makeMesh('mast_telemetry_cable', cableGeo, matTrim));
  cableGeo.dispose();

  const clampRingGeo = new THREE.TorusGeometry(L.rMastLower + 0.012, 0.008, 6, 12);
  for (const [ci, cy] of [[1, mastBaseY + 0.34], [2, L.midCollarY + (L.crossbarY - L.midCollarY) * 0.45]]) {
    const ring = makeMesh(`mast_cable_clamp_${ci}`, clampRingGeo, matGold);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(0, cy, -0.006);
    if (ci === 2) ring.scale.set(0.84, 0.84, 1.0);
    animGroup.add(ring);
  }
  clampRingGeo.dispose();

  // 4. Deployable Crossbar Boom, Truss Brace & Skinned Waving Flag
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, 0.11, 0.092, 0.016, 2, 2.4));
  const knuckle = markNamedPart(makeMesh('crossbar_knuckle', knuckleGeo, matTrim));
  knuckle.position.set(0.012, L.crossbarY, 0);
  animGroup.add(knuckle);
  knuckleGeo.dispose();

  const crossbarGeo = makeLatheProfile([
    [0, -0.02],
    [L.rCrossbar * 1.15, -0.02],
    [L.rCrossbar, L.crossbarLen * 0.45],
    [L.rCrossbar * 0.82, L.crossbarLen],
    [0, L.crossbarLen]
  ], 10);
  const crossbar = markNamedPart(makeMesh('crossbar_boom', crossbarGeo, matMetal));
  crossbar.rotation.z = -Math.PI * 0.5;
  crossbar.position.set(0, L.crossbarY, 0);
  animGroup.add(crossbar);
  crossbarGeo.dispose();

  const tipCapGeo = makeLatheProfile([
    [0, 0],
    [L.rCrossbar * 1.35, 0],
    [L.rCrossbar * 1.15, 0.032],
    [0, 0.052]
  ], 10);
  const tipCap = makeMesh('crossbar_tip_finial', tipCapGeo, matGold);
  tipCap.rotation.z = -Math.PI * 0.5;
  tipCap.position.set(L.crossbarLen - 0.006, L.crossbarY, 0);
  animGroup.add(tipCap);
  tipCapGeo.dispose();

  makeStrutBetween(
    'crossbar_support_brace',
    [L.rMastUpper * 0.65, L.crossbarY - 0.24, 0],
    [0.24, L.crossbarY - 0.004, 0],
    0.011,
    matGold,
    { embed: 0.015, radialSeg: 8, parent: animGroup }
  );

  // Hoist sleeve & crossbar grommet clips
  const sleeveGeo = makeRoundedBox(0.036, L.flagH + 0.018, 0.032, 0.009, 1, 2.4);
  const hoistSleeve = makeMesh('flag_hoist_sleeve', sleeveGeo, matCloth);
  hoistSleeve.position.set(L.rMastUpper + 0.016, L.crossbarY - 0.022 - L.flagH * 0.5, 0);
  animGroup.add(hoistSleeve);
  sleeveGeo.dispose();

  const grommetGeo = new THREE.TorusGeometry(L.rCrossbar + 0.008, 0.0055, 6, 10);
  for (let gi = 0; gi < 4; gi++) {
    const gx = L.rMastUpper + 0.06 + (gi / 3) * (L.flagW - 0.08);
    const grommet = makeMesh(`flag_grommet_${gi + 1}`, grommetGeo, matGold);
    grommet.rotation.y = Math.PI * 0.5;
    grommet.position.set(gx, L.crossbarY - 0.008, 0);
    animGroup.add(grommet);
  }
  grommetGeo.dispose();

  // Skinned waving banner via makeSubdividedSheet + bindAutoSkinByAxis
  const flagPivot = markNamedPart(makeBonePivot('flag_pivot', animGroup, [L.rMastUpper + 0.018, L.crossbarY - 0.022, 0], {
    role: 'cloth_chain',
    kind: 'skinned_bone',
    order: 'XYZ',
    axes: ['y', 'z'],
    limitsDeg: { y: [-24, 24], z: [-10, 10] }
  }));

  const flagGeo = makeSubdividedSheet(L.flagW, L.flagH, 0.010, {
    segX: 16,
    segY: 8,
    curveZ: 0.038,
    pleatAmp: 0.024,
    pleatCount: 2.5,
    centered: true
  });
  flagGeo.translate(L.flagW * 0.5, -L.flagH * 0.5, 0);
  const flagRig = bindAutoSkinByAxis('space_flag_banner', flagGeo, matFlagBanner, {
    boneCount: 4,
    bonePrefix: 'flag',
    axis: 'x',
    pinRoot: true,
    parent: flagPivot
  });
  if (flagRig && flagRig.mesh) {
    flagRig.mesh.receiveShadow = false;
  }

  // 5. Optional Top Telemetry Beacon & Side Solar Wing (Structure Knob #2)
  let beaconSocketParent = animGroup;
  let beaconSocketPos = [0, L.poleH + 0.12, 0];

  if (L.hasSolarBeacon) {
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.poleH + 0.085, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 14, spinAxis: 'y' }
    }));
    beaconSocketParent = corePivot;
    beaconSocketPos = [0, 0.09, 0];

    const emitterBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.105],
      [L.rMastUpper * 1.28, -0.105],
      [L.rBeacon * 1.06, -0.068],
      [L.rBeacon * 0.96, -0.026],
      [0, -0.026]
    ], 12));
    corePivot.add(makeMesh('beacon_emitter_base', emitterBaseGeo, matTrim));
    emitterBaseGeo.dispose();

    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038, 0)));
    corePivot.add(markNamedPart(makeMesh('beacon_core_crystal', coreCrystalGeo, matBeacon, false)));
    coreCrystalGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, -0.032],
      [L.rBeacon * 0.88, -0.032],
      [L.rBeacon, 0.008],
      [L.rBeacon * 0.82, 0.052],
      [L.rBeacon * 0.42, 0.076],
      [0, 0.084]
    ], 14);
    corePivot.add(markNamedPart(makeMesh('beacon_glass_dome', domeGeo, matGlass, false)));
    domeGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(L.rBeacon * 1.12, 0.008, 8, 16);
    const cageRing = makeMesh('beacon_guard_ring', cageRingGeo, matGold);
    cageRing.rotation.x = Math.PI * 0.5;
    cageRing.position.set(0, 0.006, 0);
    corePivot.add(cageRing);
    cageRingGeo.dispose();

    for (let bi = 0; bi < 3; bi++) {
      const ang = (bi * Math.PI * 2) / 3;
      makeStrutBetween(
        `beacon_cage_strut_${bi + 1}`,
        [Math.sin(ang) * L.rBeacon * 0.95, -0.042, Math.cos(ang) * L.rBeacon * 0.95],
        [Math.sin(ang) * L.rBeacon * 1.12, 0.006, Math.cos(ang) * L.rBeacon * 1.12],
        0.006,
        matMetal,
        { embed: 0.008, radialSeg: 6, parent: corePivot }
      );
    }

    // Asymmetric side-mounted solar wing (-X) balancing the +X flag
    const solarPos = [-0.26, L.midCollarY + 0.14, -0.02];
    makeStrutBetween(
      'solar_mount_arm',
      [-L.rMastCollar * 0.82, L.midCollarY + 0.01, -0.01],
      [solarPos[0] + 0.06, solarPos[1] - 0.02, solarPos[2]],
      0.014,
      matMetal,
      { embed: 0.016, radialSeg: 8, parent: animGroup }
    );

    const solarFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.024, 0.22, 0.007, 1, 2.6));
    const solarFrame = markNamedPart(makeMesh('solar_wing_panel', solarFrameGeo, matMetal));
    solarFrame.position.set(solarPos[0], solarPos[1], solarPos[2]);
    solarFrame.rotation.set(0.34, 0, 0.24);
    animGroup.add(solarFrame);
    solarFrameGeo.dispose();

    const matSolarDecal = makeCanvasDecal('mat_solar_cells', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.solar;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#60A5FA';
      ctx2d.lineWidth = 4;
      for (let gx = 1; gx < 4; gx++) {
        ctx2d.beginPath();
        ctx2d.moveTo((w * gx) / 4, 0);
        ctx2d.lineTo((w * gx) / 4, h);
        ctx2d.stroke();
      }
      for (let gy = 1; gy < 3; gy++) {
        ctx2d.beginPath();
        ctx2d.moveTo(0, (h * gy) / 3);
        ctx2d.lineTo(w, (h * gy) / 3);
        ctx2d.stroke();
      }
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(4, 4, w - 8, h - 8);
    }, { width: 256, height: 192, roughness: 0.16, metalness: 0.42, transparent: false });

    const solarCellGeo = makeRoundedBox(0.285, 0.008, 0.185, 0.002, 1, 2.4);
    const solarCells = makeMesh('solar_cell_plate', solarCellGeo, matSolarDecal);
    solarCells.position.set(0, 0.014, 0);
    solarFrame.add(solarCells);
    solarCellGeo.dispose();

    // Compact telemetry dish on -X below crossbar
    const dishPos = [-0.145, L.crossbarY - 0.14, 0.03];
    makeStrutBetween(
      'telemetry_dish_arm',
      [-L.rMastUpper * 0.72, L.crossbarY - 0.18, 0],
      [dishPos[0] + 0.02, dishPos[1], dishPos[2] - 0.01],
      0.011,
      matTrim,
      { embed: 0.014, radialSeg: 6, parent: animGroup }
    );
    const dishGeo = makeLatheProfile([
      [0, -0.016],
      [0.032, -0.012],
      [0.088, 0.028],
      [0.082, 0.034],
      [0.028, 0.002],
      [0, 0.002]
    ], 14);
    const dish = markNamedPart(makeMesh('telemetry_comm_dish', dishGeo, matHull));
    dish.position.set(dishPos[0], dishPos[1], dishPos[2]);
    dish.rotation.set(0.65, 0, 0.55);
    animGroup.add(dish);
    dishGeo.dispose();

    const feedGeo = makeLatheProfile([[0, 0], [0.009, 0], [0.014, 0.048], [0, 0.056]], 8);
    const feedHorn = makeMesh('telemetry_dish_feed', feedGeo, matGold);
    dish.add(feedHorn);
    feedGeo.dispose();
  } else {
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.poleH - 0.02],
      [L.rMastUpper * 1.24, L.poleH - 0.02],
      [L.rMastUpper * 1.48, L.poleH + 0.038],
      [L.rMastUpper * 1.20, L.poleH + 0.082],
      [0.012, L.poleH + 0.105],
      [0, L.poleH + 0.165]
    ], 12));
    animGroup.add(markNamedPart(makeMesh('mast_finial_cap', finialGeo, matGold)));
    finialGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('vfx_beacon', beaconSocketParent, beaconSocketPos, [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('mount_point_1', animGroup, [0, L.midCollarY, L.rMastCollar + 0.012], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  const colBaseHalfW = L.hasAnchorStruts ? L.tripodRadius + L.rFootPad : L.rBasePlate;
  addCollider({
    name: 'col_flagpole_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.basePlateH + L.baseHousingH) * 0.5, 0],
    halfExtents: [colBaseHalfW, (L.basePlateH + L.baseHousingH) * 0.5, colBaseHalfW],
    layer: 'prop'
  });
  addCollider({
    name: 'col_flagpole_mast',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.poleH * 0.5, 0],
    radius: L.rMastCollar * 1.15,
    height: L.poleH,
    axis: 'y',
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