// Asset: tactical_weapon_rack_wall | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Modular 2.0m armored armory wall with twin hinged security cage doors, slide-out ammo drawer, and racked loadout.

export const meta = {
  id: 'tactical_weapon_rack_wall',
  name: 'Tactical Weapon Rack Wall',
  pack: 'warehouse_logistics',
  archetype: 'modular_2m_kit',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'openable_cage', 'weapon_storage', 'tiling_wall', 'customizable_colorway'],
  sceneTags: ['tactical', 'armory', 'weapon_rack', 'wall', 'modular', 'warehouse', 'industrial', 'security'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular wall mating face (-X)',
    snap_right: 'Right 2.0m modular wall mating face (+X)',
    slot_1: 'Upper weapon rack mount inside armored bay',
    slot_2: 'Lower weapon rack mount inside armored bay',
    interior_socket: 'Inside slide-out lower tactical ammo drawer'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tactical_olive',
      options: ['tactical_olive', 'obsidian_swat', 'desert_ops']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wallHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.4,
      max: 3.2,
      step: 0.2
    },
    hasWeaponLoadout: {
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
      label: 'Tactical Olive Armory',
      values: { colorway: 'tactical_olive', accentColor: '', wallHeight: 2.8, hasWeaponLoadout: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Vault',
      values: { colorway: 'obsidian_swat', accentColor: '', wallHeight: 2.4, hasWeaponLoadout: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Open Desert Rack',
      values: { colorway: 'desert_ops', accentColor: '', wallHeight: 3.2, hasWeaponLoadout: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Night Watch Armory',
      values: { colorway: 'obsidian_swat', accentColor: '#00E5FF', wallHeight: 2.6, hasWeaponLoadout: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Tall Stripped Outpost',
      values: { colorway: 'desert_ops', accentColor: '#FF9E2C', wallHeight: 3.0, hasWeaponLoadout: false, openAmount: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'tactical_ammo_crate_stack',
    'armory_workbench_station',
    'modular_bunker_blast_door',
    'tactical_security_locker'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tactical_olive', 'obsidian_swat', 'desert_ops'], 'tactical_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wallHeight = clamp(options.wallHeight, 2.4, 3.2, 2.8);
  const hasWeaponLoadout = options.hasWeaponLoadout !== undefined ? Boolean(options.hasWeaponLoadout) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, wallHeight, hasWeaponLoadout, openAmount, nightMode });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    tactical_olive: {
      wall: '#4D5748', trim: '#343B34', steel: '#5B6470', darkMetal: '#2B313A',
      polymer: '#3A3E44', brass: '#D4A24C', crate: '#5A6847', led: '#00E5FF', hazard: '#E8A828'
    },
    obsidian_swat: {
      wall: '#39404A', trim: '#252A32', steel: '#6C7684', darkMetal: '#1F242B',
      polymer: '#2C3138', brass: '#C79B4B', crate: '#3E4752', led: '#00E5FF', hazard: '#F0B429'
    },
    desert_ops: {
      wall: '#9A886D', trim: '#5B5041', steel: '#656B72', darkMetal: '#32363C',
      polymer: '#47423B', brass: '#D6A448', crate: '#7B6D54', led: '#FF9E2C', hazard: '#D98B26'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tactical_olive;
  const ledHex = resolveHex(accentColor, pal.led);

  const wallW = 2.0;
  const wallH = wallHeight;
  const wallD = 0.30;
  const dadoH = 0.56;
  const corniceH = 0.22;
  const mainH = wallH - dadoH - corniceH;
  const mainTopY = wallH - corniceH;
  const wallBackZ = -0.20;
  const wallFrontZ = wallBackZ + wallD;

  const bayW = 1.64;
  const bayBotY = dadoH + 0.06;
  const bayH = Math.min(1.66, mainTopY - bayBotY - 0.14);
  const bayTopY = bayBotY + bayH;
  const bayD = 0.26;
  const bayBorder = 0.065;
  const bayRecessD = 0.215;
  const bayCenterZ = wallFrontZ - 0.02 + bayD * 0.5;
  const bayFrontZ = bayCenterZ + bayD * 0.5;
  const bayInnerBackZ = bayFrontZ - bayRecessD;
  const bayInnerHalfW = bayW * 0.5 - bayBorder;

  const drawerW = 1.48;
  const drawerH = 0.36;
  const drawerD = 0.28;
  const drawerCenterY = 0.28;
  const drawerAlcoveFrontZ = wallFrontZ + 0.06;

  const L = strictLayout({
    wallW, wallH, wallD, dadoH, corniceH, mainH, mainTopY, wallBackZ, wallFrontZ,
    bayW, bayBotY, bayH, bayTopY, bayD, bayBorder, bayRecessD, bayCenterZ, bayFrontZ,
    bayInnerBackZ, bayInnerHalfW,
    drawerW, drawerH, drawerD, drawerCenterY, drawerAlcoveFrontZ,
    smooth: roleProfile.smoothness || 2.5
  });

  const matWall = makeMat('mat_rack_wall', 'primary_surface', {
    color: pal.wall, roughness: 0.72, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', aoYRange: [0, L.wallH]
  });
  const matTrim = makeMat('mat_rack_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.62, metalness: 0.24, aoYRange: [0, L.wallH]
  });
  const matSteel = makeMat('mat_rack_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matDarkMetal = makeMat('mat_rack_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84
  });
  const matPolymer = makeMat('mat_weapon_polymer', 'secondary_trim', {
    color: pal.polymer, roughness: 0.78, metalness: 0.04,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matCrate = makeMat('mat_tactical_crate', 'primary_surface', {
    color: pal.crate, roughness: 0.74, metalness: 0.06
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_optic_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
    transparent: true, opacity: 0.72, depthWrite: false
  });
  const matLed = makeMat('mat_armory_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
    const eHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_rack_wall) matByName.mat_rack_wall.color.set(p.wall);
    if (matByName.mat_rack_trim) matByName.mat_rack_trim.color.set(p.trim);
    if (matByName.mat_rack_steel) matByName.mat_rack_steel.color.set(p.steel);
    if (matByName.mat_rack_dark_metal) matByName.mat_rack_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_weapon_polymer) matByName.mat_weapon_polymer.color.set(p.polymer);
    if (matByName.mat_tactical_crate) matByName.mat_tactical_crate.color.set(p.crate);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_armory_led) {
      matByName.mat_armory_led.color.set(eHex);
      setDayEmissive(matByName.mat_armory_led, eHex, 0.18);
      setNightEmissive(matByName.mat_armory_led, eHex, 1.55);
    }
  });

  // 1. Primary 2.000m Grid-Locked 3-Tier Structural Wall (Flat X mating faces, zero overlap)
  const dadoGeo = makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.08, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
  const dadoMesh = markNamedPart(makeMesh('wall_dado_base', dadoGeo, matTrim));
  dadoMesh.position.set(0, L.dadoH * 0.5, L.wallBackZ + (L.wallD + 0.08) * 0.5 - 0.01);
  animGroup.add(dadoMesh);
  dadoGeo.dispose();

  const mainWallGeo = makeRoundedBox(L.wallW, L.mainH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
  const mainWallMesh = markNamedPart(makeMesh('wall_main_bulkhead', mainWallGeo, matWall));
  mainWallMesh.position.set(0, L.dadoH + L.mainH * 0.5, L.wallBackZ + L.wallD * 0.5);
  animGroup.add(mainWallMesh);
  mainWallGeo.dispose();

  const corniceGeo = makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.10, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
  const corniceMesh = markNamedPart(makeMesh('wall_top_cornice', corniceGeo, matTrim));
  corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, L.wallBackZ + (L.wallD + 0.10) * 0.5 - 0.01);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  // Side armored pilasters (strictly inset inside |x| <= 0.985)
  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.mainH - 0.04, 0.06, 0.012, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.012, 8, 6);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pil = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
    pil.position.set(sgn * 0.915, L.dadoH + L.mainH * 0.5, L.wallFrontZ + 0.02);
    animGroup.add(pil);

    for (const [ri, ry] of [[1, L.dadoH + 0.18], [2, L.dadoH + L.mainH * 0.5], [3, L.mainTopY - 0.18]]) {
      const rv = makeMesh(`pilaster_rivet_${tag}_${ri}`, rivetGeo, matBrass);
      rv.position.set(sgn * 0.915, ry, L.wallFrontZ + 0.052);
      animGroup.add(rv);
    }

    const beaconBase = makeMesh(`security_beacon_base_${tag}`, makeRoundedBox(0.08, 0.05, 0.07, 0.008, 1, 2.6), matDarkMetal);
    beaconBase.position.set(sgn * 0.84, L.wallH - L.corniceH * 0.5, L.wallFrontZ + 0.10);
    animGroup.add(beaconBase);

    const beaconLed = makeMesh(`security_beacon_led_${tag}`, makeRoundedBox(0.052, 0.024, 0.022, 0.006, 1, 2.4), matLed, false);
    beaconLed.position.set(sgn * 0.84, L.wallH - L.corniceH * 0.5, L.wallFrontZ + 0.136);
    animGroup.add(beaconLed);
  }
  pilasterGeo.dispose();

  // 2. Recessed Upper Armory Weapon Bay
  const bayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, L.bayBorder, L.bayRecessD, 0.014, { face: '+z' });
  const bayMesh = markNamedPart(makeMesh('armory_bay_housing', bayGeo, matDarkMetal));
  bayMesh.position.set(0, L.bayBotY + L.bayH * 0.5, L.bayCenterZ);
  bayMesh.userData.aoOccluder = false;
  animGroup.add(bayMesh);
  bayGeo.dispose();

  // Pegboard backing plate & horizontal Molle/Picatinny rails inside recessed bay
  const pegW = L.bayW - L.bayBorder * 2 - 0.016;
  const pegH = L.bayH - L.bayBorder * 2 - 0.016;
  const pegPlate = markNamedPart(makeMesh('rack_pegboard_panel', makeRoundedBox(pegW, pegH, 0.016, 0.004, 1, 2.6), matWall));
  pegPlate.position.set(0, L.bayBotY + L.bayH * 0.5, L.bayInnerBackZ + 0.010);
  animGroup.add(pegPlate);

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(pegW - 0.04, 0.036, 0.022, 0.006, 1, 2.8));
  const railYs = [L.bayBotY + L.bayH * 0.78, L.bayBotY + L.bayH * 0.56, L.bayBotY + L.bayH * 0.34];
  for (let i = 0; i < railYs.length; i++) {
    const rail = makeMesh(`rack_mount_rail_${i + 1}`, railGeo, matSteel);
    rail.position.set(0, railYs[i], L.bayInnerBackZ + 0.024);
    animGroup.add(rail);
  }
  railGeo.dispose();

  // Internal bottom equipment shelf inside upper bay
  const shelfMesh = markNamedPart(makeMesh('rack_lower_shelf', makeRoundedBox(pegW - 0.01, 0.028, L.bayRecessD - 0.04, 0.006, 1, 2.6), matSteel));
  shelfMesh.position.set(0, L.bayBotY + L.bayBorder + 0.022, L.bayInnerBackZ + (L.bayRecessD - 0.04) * 0.5 + 0.008);
  animGroup.add(shelfMesh);

  // Overhead bay LED light bar inside top soffit
  const ledHousing = makeMesh('bay_led_housing', makeRoundedBox(pegW * 0.78, 0.026, 0.048, 0.006, 1, 2.6), matDarkMetal);
  ledHousing.position.set(0, L.bayTopY - L.bayBorder - 0.016, L.bayFrontZ - 0.065);
  animGroup.add(ledHousing);
  const ledStrip = markNamedPart(makeMesh('bay_led_strip', makeRoundedBox(pegW * 0.72, 0.014, 0.026, 0.004, 1, 2.4), matLed, false));
  ledStrip.position.set(0, L.bayTopY - L.bayBorder - 0.030, L.bayFrontZ - 0.065);
  animGroup.add(ledStrip);

  // Pegboard grid perforation decal
  const matPegDecal = makeCanvasDecal('mat_pegboard_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1C2127';
    for (let gx = 18; gx < w - 12; gx += 22) {
      for (let gy = 18; gy < h - 12; gy += 22) {
        ctx2d.beginPath();
        ctx2d.arc(gx, gy, 4.2, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }
    ctx2d.strokeStyle = 'rgba(212, 162, 76, 0.35)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
  }, { width: 512, height: 512, roughness: 0.78, metalness: 0.1, alphaTest: 0.25 });
  mountSurfaceDecal('rack_pegboard_holes', pegPlate, matPegDecal, [pegW * 0.94, pegH * 0.92], {
    face: '+z', surfaceOffset: 0.0045, parent: animGroup
  });

  // 3. Stylized Tactical Weapon Loadout (Conditional Structure Knob)
  if (hasWeaponLoadout) {
    const hookGeo = makeRoundedBox(0.026, 0.056, 0.072, 0.006, 1, 2.6);
    const buildRifleOnRack = (idx, yCenter, xShift) => {
      const zRifle = L.bayInnerBackZ + 0.072;
      for (const hx of [-0.26, 0.24]) {
        const hook = makeMesh(`rifle_${idx}_hook_${hx < 0 ? 'l' : 'r'}`, hookGeo, matBrass);
        hook.position.set(xShift + hx, yCenter - 0.032, L.bayInnerBackZ + 0.052);
        animGroup.add(hook);
      }
      const receiver = markNamedPart(makeMesh(`tactical_rifle_${idx}_receiver`, bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.088, 0.052, 0.010, 1, 2.8)), matDarkMetal));
      receiver.position.set(xShift, yCenter, zRifle);
      animGroup.add(receiver);

      const handguard = makeMesh(`tactical_rifle_${idx}_handguard`, makeRoundedBox(0.34, 0.064, 0.048, 0.008, 1, 2.8), matPolymer);
      handguard.position.set(xShift + 0.30, yCenter + 0.004, zRifle);
      animGroup.add(handguard);

      const rBarrel = 0.015;
      const barrel = makeMesh(`tactical_rifle_${idx}_barrel`, new THREE.CylinderGeometry(rBarrel, rBarrel, 0.24, 10), matSteel);
      barrel.rotation.z = Math.PI * 0.5;
      barrel.position.set(xShift + 0.54, yCenter + 0.006, zRifle);
      animGroup.add(barrel);

      const muzzle = makeMesh(`tactical_rifle_${idx}_muzzle`, bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.038, 0.038, 0.006, 1, 2.8)), matDarkMetal);
      muzzle.position.set(xShift + 0.65, yCenter + 0.006, zRifle);
      animGroup.add(muzzle);

      const stockGeo = makeBeveledExtrude(
        [[-0.24, 0.036], [0.02, 0.032], [0.02, -0.026], [-0.14, -0.048], [-0.24, -0.072]],
        0.044, 0.006, { axis: 'z', cornerRadius: 0.008 }
      );
      const stock = makeMesh(`tactical_rifle_${idx}_stock`, stockGeo, matPolymer);
      stock.position.set(xShift - 0.16, yCenter - 0.004, zRifle);
      animGroup.add(stock);
      stockGeo.dispose();

      const grip = makeMesh(`tactical_rifle_${idx}_grip`, makeRoundedBox(0.044, 0.11, 0.036, 0.008, 1, 2.6), matPolymer);
      grip.position.set(xShift - 0.09, yCenter - 0.076, zRifle);
      grip.rotation.z = -0.26;
      animGroup.add(grip);

      const mag = makeMesh(`tactical_rifle_${idx}_mag`, makeRoundedBox(0.064, 0.145, 0.038, 0.008, 1, 2.6), matTrim);
      mag.position.set(xShift + 0.065, yCenter - 0.095, zRifle);
      mag.rotation.z = 0.16;
      animGroup.add(mag);

      const opticBody = makeMesh(`tactical_rifle_${idx}_optic`, makeRoundedBox(0.11, 0.046, 0.042, 0.008, 1, 2.6), matDarkMetal);
      opticBody.position.set(xShift + 0.01, yCenter + 0.066, zRifle);
      animGroup.add(opticBody);

      const opticLens = makeMesh(`tactical_rifle_${idx}_lens`, new THREE.CylinderGeometry(0.016, 0.016, 0.012, 10), matGlass, false);
      opticLens.rotation.z = Math.PI * 0.5;
      opticLens.position.set(xShift + 0.066, yCenter + 0.066, zRifle);
      animGroup.add(opticLens);
    };

    buildRifleOnRack(1, railYs[0] + 0.01, -0.18);
    buildRifleOnRack(2, railYs[1] + 0.01, -0.18);

    // Sidearm pistols mounted on right vertical rack column
    for (const [pi, py] of [[1, railYs[0] + 0.02], [2, railYs[1] + 0.02]]) {
      const px = 0.58;
      const pz = L.bayInnerBackZ + 0.068;
      const pHook = makeMesh(`pistol_${pi}_hook`, hookGeo, matBrass);
      pHook.position.set(px, py - 0.028, L.bayInnerBackZ + 0.048);
      animGroup.add(pHook);

      const slide = makeMesh(`tactical_pistol_${pi}_slide`, bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.046, 0.034, 0.007, 1, 2.8)), matSteel);
      slide.position.set(px, py + 0.016, pz);
      animGroup.add(slide);

      const pGrip = makeMesh(`tactical_pistol_${pi}_grip`, makeRoundedBox(0.042, 0.105, 0.030, 0.007, 1, 2.6), matPolymer);
      pGrip.position.set(px - 0.062, py - 0.044, pz);
      pGrip.rotation.z = -0.22;
      animGroup.add(pGrip);
    }
    hookGeo.dispose();

    // Twin tactical gear cases seated flush on lower shelf (embed 0.008m)
    const caseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.19, 0.145, 0.016, 1, 2.6));
    const latchGeo = makeRoundedBox(0.036, 0.052, 0.020, 0.005, 1, 2.6);
    const shelfTopY = L.bayBotY + L.bayBorder + 0.036;
    for (const [ci, cx] of [[1, -0.38], [2, 0.34]]) {
      const tCase = markNamedPart(makeMesh(`tactical_gear_case_${ci}`, caseGeo, matCrate));
      tCase.position.set(cx, shelfTopY + 0.19 * 0.5 - 0.008, L.bayInnerBackZ + 0.095);
      animGroup.add(tCase);

      for (const lx of [-0.12, 0.12]) {
        const latch = makeMesh(`gear_case_${ci}_latch_${lx < 0 ? 'l' : 'r'}`, latchGeo, matBrass);
        latch.position.set(cx + lx, shelfTopY + 0.12, L.bayInnerBackZ + 0.172);
        animGroup.add(latch);
      }
    }
    caseGeo.dispose();
    latchGeo.dispose();
  }

  // 4. Twin Hinged Security Mesh Doors (door_l_pivot & door_r_pivot, zeroed rest pose)
  const leafW = L.bayInnerHalfW - 0.018;
  const leafH = L.bayH - L.bayBorder * 2 - 0.016;
  const doorFrameT = 0.038;
  const doorDepth = 0.032;

  const buildCageDoor = (side) => {
    const isLeft = side === 'l';
    const dir = isLeft ? 1 : -1;
    const pivotName = isLeft ? 'door_l_pivot' : 'door_r_pivot';
    const hingeX = isLeft ? -L.bayInnerHalfW + 0.008 : L.bayInnerHalfW - 0.008;
    const limits = isLeft ? { y: [-110, 0] } : { y: [0, 110] };
    const openRad = isLeft ? -openAmount * 1.65 : openAmount * 1.65;

    const pivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [hingeX, L.bayBotY + L.bayBorder + 0.008, L.bayFrontZ - 0.006], {
      role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
      limitsDeg: limits, defaultOpenRatio: openAmount
    }));
    const offset = makeOffsetGroup(pivot, `door_${side}_open_offset`, { rot: [0, openRad, 0] });

    // Hinge knuckles connecting bay frame to door leaf
    const rPin = 0.014;
    for (const [hi, hy] of [[1, 0.18], [2, leafH - 0.18]]) {
      const knuckle = makeMesh(`door_${side}_hinge_${hi}`, new THREE.CylinderGeometry(rPin, rPin, 0.085, 8), matBrass);
      knuckle.position.set(0, hy, 0);
      offset.add(knuckle);
    }

    // Outer perimeter steel frame (non-overlapping top/bot vs left/right stiles)
    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorFrameT, leafH, doorDepth, 0.006, 1, 2.8));
    const railHGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW - doorFrameT * 2, doorFrameT, doorDepth, 0.006, 1, 2.8));

    const stileOuter = makeMesh(`door_${side}_stile_hinge`, stileGeo, matDarkMetal);
    stileOuter.position.set(dir * (doorFrameT * 0.5), leafH * 0.5, 0);
    offset.add(stileOuter);

    const stileInner = makeMesh(`door_${side}_stile_latch`, stileGeo, matDarkMetal);
    stileInner.position.set(dir * (leafW - doorFrameT * 0.5), leafH * 0.5, 0);
    offset.add(stileInner);

    const railBot = makeMesh(`door_${side}_rail_bot`, railHGeo, matDarkMetal);
    railBot.position.set(dir * (leafW * 0.5), doorFrameT * 0.5, 0);
    offset.add(railBot);

    const railTop = makeMesh(`door_${side}_rail_top`, railHGeo, matDarkMetal);
    railTop.position.set(dir * (leafW * 0.5), leafH - doorFrameT * 0.5, 0);
    offset.add(railTop);

    // Mid horizontal crossbar (stepped in Z behind vertical cage bars to prevent Z-fighting)
    const midBar = makeMesh(`door_${side}_mid_bar`, makeRoundedBox(leafW - doorFrameT * 2 + 0.01, 0.028, 0.014, 0.004, 1, 2.6), matSteel);
    midBar.position.set(dir * (leafW * 0.5), leafH * 0.5, -0.007);
    offset.add(midBar);

    // Vertical security cage bars (stepped in +Z from midBar)
    const barCount = 5;
    const barGeo = new THREE.CylinderGeometry(0.0075, 0.0075, leafH - doorFrameT * 1.8, 8);
    for (let bi = 1; bi <= barCount; bi++) {
      const bx = dir * (doorFrameT + ((leafW - doorFrameT * 2) * bi) / (barCount + 1));
      const bar = makeMesh(`door_${side}_cage_bar_${bi}`, barGeo, matSteel);
      bar.position.set(bx, leafH * 0.5, 0.006);
      offset.add(bar);
    }
    barGeo.dispose();

    // Armored handle & biometric keypad plate near center seam
    const plateX = dir * (leafW - doorFrameT - 0.055);
    const lockPlate = markNamedPart(makeMesh(`door_${side}_lock_plate`, bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.24, 0.022, 0.006, 1, 2.6)), matTrim));
    lockPlate.position.set(plateX, leafH * 0.5, 0.014);
    offset.add(lockPlate);

    const handleBar = makeStrutBetween(
      `door_${side}_handle`,
      [plateX - dir * 0.018, leafH * 0.5 - 0.065, 0.042],
      [plateX - dir * 0.018, leafH * 0.5 + 0.065, 0.042],
      0.010, matBrass, { parent: offset }
    );
    const handlePostTop = makeStrutBetween(
      `door_${side}_handle_top`,
      [plateX - dir * 0.018, leafH * 0.5 + 0.060, 0.018],
      [plateX - dir * 0.018, leafH * 0.5 + 0.060, 0.044],
      0.009, matBrass, { parent: offset }
    );
    const handlePostBot = makeStrutBetween(
      `door_${side}_handle_bot`,
      [plateX - dir * 0.018, leafH * 0.5 - 0.060, 0.018],
      [plateX - dir * 0.018, leafH * 0.5 - 0.060, 0.044],
      0.009, matBrass, { parent: offset }
    );
    if (!isLeft) {
      const statusLed = makeMesh('keypad_status_led', makeRoundedBox(0.046, 0.022, 0.014, 0.004, 1, 2.4), matLed, false);
      statusLed.position.set(plateX + 0.016, leafH * 0.5 + 0.072, 0.028);
      offset.add(statusLed);
    }

    stileGeo.dispose();
    railHGeo.dispose();
    return { pivot, offset, handleBar, handlePostTop, handlePostBot };
  };

  const doorL = buildCageDoor('l');
  const doorR = buildCageDoor('r');

  // 5. Lower Slide-Out Tactical Ammo Drawer (prismatic_slide)
  const lowerHousingGeo = makeRecessedPanel(L.drawerW + 0.12, L.drawerH + 0.10, 0.24, 0.052, 0.20, 0.012, { face: '+z' });
  const lowerHousing = markNamedPart(makeMesh('ammo_drawer_housing', lowerHousingGeo, matDarkMetal));
  lowerHousing.position.set(0, L.drawerCenterY, L.wallFrontZ + 0.04);
  lowerHousing.userData.aoOccluder = false;
  animGroup.add(lowerHousing);
  lowerHousingGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_ammo_pivot', animGroup, [0, L.drawerCenterY, L.wallFrontZ + 0.06], {
    role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
    limitsMeters: { z: [0, 0.30] }, defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_ammo_offset', [0, 0, 0], [0, 0, openAmount * 0.24]);

  const drawerTrayGeo = makeRecessedPanel(L.drawerW, L.drawerH - 0.02, L.drawerD, 0.036, L.drawerH - 0.08, 0.008, { upAxis: '+y' });
  const drawerTray = markNamedPart(makeMesh('ammo_drawer_tray', drawerTrayGeo, matWall));
  drawerTray.position.set(0, 0, -0.02);
  drawerTray.userData.aoOccluder = false;
  drawerOffset.add(drawerTray);
  drawerTrayGeo.dispose();

  const drawerFace = makeMesh('ammo_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.03, L.drawerH, 0.032, 0.010, 1, 2.8)), matTrim);
  drawerFace.position.set(0, 0, L.drawerD * 0.5 - 0.012);
  drawerOffset.add(drawerFace);

  const pullBar = makeStrutBetween('ammo_drawer_handle', [-0.22, 0.05, L.drawerD * 0.5 + 0.032], [0.22, 0.05, L.drawerD * 0.5 + 0.032], 0.011, matBrass, { parent: drawerOffset });
  makeStrutBetween('ammo_drawer_post_l', [-0.20, 0.05, L.drawerD * 0.5], [-0.20, 0.05, L.drawerD * 0.5 + 0.034], 0.009, matBrass, { parent: drawerOffset });
  makeStrutBetween('ammo_drawer_post_r', [0.20, 0.05, L.drawerD * 0.5], [0.20, 0.05, L.drawerD * 0.5 + 0.034], 0.009, matBrass, { parent: drawerOffset });

  // Internal ammo cans seated inside drawer tray
  const ammoCanGeo = makeRoundedBox(0.24, 0.16, 0.14, 0.010, 1, 2.6);
  for (let ai = 0; ai < 4; ai++) {
    const can = makeMesh(`drawer_ammo_can_${ai + 1}`, ammoCanGeo, matCrate);
    can.position.set(-0.45 + ai * 0.30, -0.03, -0.01);
    drawerOffset.add(can);
  }
  ammoCanGeo.dispose();

  // 6. Crisp Armory Signage & Hazard Decals
  const matHeaderDecal = makeCanvasDecal('mat_armory_header_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20252C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.hazard;
    for (let sx = -h; sx < 92; sx += 26) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, h);
      ctx2d.lineTo(sx + 14, h);
      ctx2d.lineTo(sx + 42, 0);
      ctx2d.lineTo(sx + 28, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#6C7684';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARMORY BAY 04', w * 0.56, h * 0.52, w * 0.72);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.18 });
  mountSurfaceDecal('armory_header_stencil', corniceMesh, matHeaderDecal, [0.96, 0.155], {
    face: '+z', surfaceOffset: 0.005, parent: animGroup
  });

  const matHazardDecal = makeCanvasDecal('mat_drawer_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2329';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.hazard;
    ctx2d.fillRect(0, 0, w, 18);
    ctx2d.fillRect(0, h - 18, w, 18);
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AMMO // LOCKED', w * 0.5, h * 0.52, w - 24);
  }, { width: 256, height: 128, roughness: 0.44, metalness: 0.14 });
  mountSurfaceDecal('drawer_hazard_stencil', drawerFace, matHazardDecal, [0.46, 0.12], {
    face: '+z', offsetUV: [0, -0.06], surfaceOffset: 0.0045, parent: drawerOffset
  });

  // 7. Back-3/4 & Top-Down Structural Detailing (4-View Polish)
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, L.mainH - 0.08, 0.045, 0.008, 1, 2.8));
  for (const [ri, rx] of [[1, -0.68], [2, 0.0], [3, 0.68]]) {
    const rib = makeMesh(`rear_armor_rib_${ri}`, ribGeo, matTrim);
    rib.position.set(rx, L.dadoH + L.mainH * 0.5, L.wallBackZ - 0.015);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const junctionGeo = makeRecessedPanel(0.42, 0.34, 0.08, 0.036, 0.045, 0.008, { face: '-z' });
  const junctionBox = markNamedPart(makeMesh('rear_conduit_box', junctionGeo, matDarkMetal));
  junctionBox.position.set(-0.34, L.dadoH + L.mainH * 0.55, L.wallBackZ - 0.03);
  animGroup.add(junctionBox);
  junctionGeo.dispose();

  const rConduit = 0.018;
  const conduitGeo = makeTaperedTube(
    [[-0.34, L.dadoH + L.mainH * 0.55 + 0.14, L.wallBackZ - 0.04], [-0.34, L.mainTopY - 0.16, L.wallBackZ - 0.04], [0.34, L.mainTopY - 0.16, L.wallBackZ - 0.04], [0.34, L.wallH - 0.10, L.wallBackZ - 0.04]],
    rConduit, 14, 8
  );
  const conduit = makeMesh('rear_power_conduit', conduitGeo, matSteel);
  animGroup.add(conduit);
  conduitGeo.dispose();

  // Top-down lifting tie-down brackets & vent louver plates (inset within |x| <= 0.85)
  const ventGeo = makeRoundedBox(0.46, 0.024, 0.22, 0.006, 1, 2.6);
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06, 0.055, 0.10, 0.008, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const vent = makeMesh(`top_vent_plate_${tag}`, ventGeo, matDarkMetal);
    vent.position.set(sgn * 0.36, L.wallH + 0.008, L.wallBackZ + L.wallD * 0.5);
    animGroup.add(vent);

    const lug = makeMesh(`top_tie_lug_${tag}`, lugGeo, matBrass);
    lug.position.set(sgn * 0.78, L.wallH + 0.022, L.wallBackZ + L.wallD * 0.5);
    animGroup.add(lug);
  }
  ventGeo.dispose();
  lugGeo.dispose();
  rivetGeo.dispose();

  // 8. Modular Snap Sockets, Weapon Rack Slots & Analytical Colliders
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('slot_1', animGroup, [-0.18, railYs[0] + 0.01, L.bayInnerBackZ + 0.08], [0, 0, 0], {
    accepts: ['weapon_ranged', 'weapon_melee', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-0.18, railYs[1] + 0.01, L.bayInnerBackZ + 0.08], [0, 0, 0], {
    accepts: ['weapon_ranged', 'weapon_melee', 'prop_small']
  });
  addSocket('interior_socket', drawerOffset, [0, 0.04, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([dadoMesh, mainWallMesh, corniceMesh, bayMesh], {
    name: 'col_armory_wall_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(doorL.offset, {
    name: 'col_cage_door_l',
    type: 'box',
    parentNode: doorL.offset,
    layer: 'mechanism'
  });
  addAutoCollider(doorR.offset, {
    name: 'col_cage_door_r',
    type: 'box',
    parentNode: doorR.offset,
    layer: 'mechanism'
  });

  void pullBar;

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