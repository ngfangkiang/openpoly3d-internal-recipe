// Asset: roadie_flight_case | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Blueprint: ATA touring roadie flight case with hollow base/lid, butterfly latches, caster wheels & interior audio gear.
// Rig: hinge_mechanism (lid_pivot at upper-rear rim, zeroed rest pose, preview openAmount sunk into lid_open_offset).

export const meta = {
  id: 'roadie_flight_case',
  name: 'Roadie Flight Case',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'stackable_surface', 'customizable_colorway'],
  sceneTags: ['music_stage', 'concert', 'touring', 'flight_case', 'roadie', 'audio', 'backstage', 'storage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside foam-lined case bay for audio gear, cables, or stage pickups',
    top_stack: 'Top center of lid between recessed caster stacking cups for stacked cases or props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tour_black',
      options: ['tour_black', 'road_cobalt', 'backstage_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.76,
      max: 1.20,
      step: 0.04
    },
    hasCasterWheels: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasInteriorGear: {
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
      label: 'Tour Black Road Case',
      values: {
        colorway: 'tour_black',
        accentColor: '',
        caseWidth: 0.96,
        hasCasterWheels: true,
        hasInteriorGear: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Pedal Case',
      values: {
        colorway: 'road_cobalt',
        accentColor: '',
        caseWidth: 0.76,
        hasCasterWheels: false,
        hasInteriorGear: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Touring Trunk',
      values: {
        colorway: 'backstage_crimson',
        accentColor: '',
        caseWidth: 1.20,
        hasCasterWheels: true,
        hasInteriorGear: true,
        openAmount: 0.7,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Backstage Tech Case',
      values: {
        colorway: 'tour_black',
        accentColor: '#00E5FF',
        caseWidth: 1.00,
        hasCasterWheels: true,
        hasInteriorGear: true,
        openAmount: 0.6,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Low-Profile Gear Chest',
      values: {
        colorway: 'road_cobalt',
        accentColor: '#FF9E2C',
        caseWidth: 1.08,
        hasCasterWheels: false,
        hasInteriorGear: true,
        openAmount: 0.4,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'stage_monitor_wedge',
    'dj_mixing_console',
    'guitar_amp_stack',
    'truss_spotlight_rig'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tour_black', 'road_cobalt', 'backstage_crimson'], 'tour_black');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseWidth = clamp(options.caseWidth, 0.76, 1.20, 0.96);
  const hasCasterWheels = options.hasCasterWheels !== undefined ? Boolean(options.hasCasterWheels) : true;
  const hasInteriorGear = options.hasInteriorGear !== undefined ? Boolean(options.hasInteriorGear) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, caseWidth, hasCasterWheels, hasInteriorGear, openAmount, nightMode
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
    tour_black:        { shell: '#2B3038', alu: '#C4CED8', steel: '#3C434E', accent: '#F2B83B', led: '#00E5FF', wheel: '#262B33' },
    road_cobalt:       { shell: '#264E86', alu: '#CAD4DE', steel: '#363E4A', accent: '#FF9E2C', led: '#00E5FF', wheel: '#252A32' },
    backstage_crimson: { shell: '#8A2835', alu: '#C8D0D8', steel: '#383E48', accent: '#F2C14E', led: '#FF9E2C', wheel: '#282C34' }
  };
  const pal = PALETTES[colorway] || PALETTES.tour_black;
  const accentHex = resolveHex(accentColor, pal.accent);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = 1.0;
  const caseW = caseWidth * S;
  const caseD = 0.54 * S;
  const baseH = 0.38 * S;
  const lidH = 0.15 * S;
  const wallT = 0.042 * S;
  const railW = 0.030 * S;
  const rBall = 0.029 * S;
  const rWheel = 0.046 * S;
  const wheelW = 0.032 * S;
  const casterBoardH = 0.022 * S;
  const underH = hasCasterWheels ? (rWheel * 2 + 0.024 * S + casterBoardH) : 0.032 * S;
  const baseCenterY = underH + baseH * 0.5;
  const lidHingeY = underH + baseH;
  const lidHingeZ = -caseD * 0.5;
  const innerW = caseW - wallT * 2 - 0.012 * S;
  const innerD = caseD - wallT * 2 - 0.012 * S;
  const cavityFloorY = underH + baseH * 0.20;

  const L = strictLayout({
    S, caseW, caseD, baseH, lidH, wallT, railW, rBall, rWheel, wheelW,
    casterBoardH, underH, baseCenterY, lidHingeY, lidHingeZ, innerW, innerD, cavityFloorY,
    hasCasterWheels, hasInteriorGear
  });

  const matShell = makeMat('mat_case_shell', 'primary_surface', {
    color: pal.shell,
    roughness: 0.68,
    metalness: 0.04,
    microTexture: true,
    microKind: 'carbon_weave',
    normalScale: 0.55,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matAlu = makeMat('mat_alu_frame', 'metal_hardware', {
    color: pal.alu,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_dark_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matFoam = makeMat('mat_foam_lining', 'cloth_accent', {
    color: '#262A30',
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.45
  });
  const matRubber = makeMat('mat_rubber_wheel', 'secondary_trim', {
    color: pal.wheel,
    roughness: 0.84,
    metalness: 0.02,
    aoAxis: 'radial_y',
    microTexture: true,
    microKind: 'rubber'
  });
  const matAccent = makeMat('mat_accent_trim', 'cloth_accent', {
    color: accentHex,
    roughness: 0.44,
    metalness: 0.08
  });
  const matLed = makeMat('mat_status_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_glass_lens', 'glass_clear', {
    color: '#8FD3F4',
    roughness: 0.10,
    metalness: 0.16,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tour_black;
    const aHex = rHex(applied.accentColor, p.accent);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_case_shell) matByName.mat_case_shell.color.set(p.shell);
    if (matByName.mat_alu_frame) matByName.mat_alu_frame.color.set(p.alu);
    if (matByName.mat_dark_steel) matByName.mat_dark_steel.color.set(p.steel);
    if (matByName.mat_accent_trim) matByName.mat_accent_trim.color.set(aHex);
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(lHex);
      setDayEmissive(matByName.mat_status_led, lHex, 0.22);
      setNightEmissive(matByName.mat_status_led, lHex, 1.45);
    }
  });

  // 1. Primary Hollow Base Shell
  const baseGeo = makeRecessedPanel(L.caseW, L.baseH, L.caseD, L.wallT, L.baseH * 0.80, 0.010 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('case_base', baseGeo, matShell));
  baseMesh.position.set(0, L.baseCenterY, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Interior foam floor lining
  const foamFloorGeo = makeRoundedBox(L.innerW, 0.024 * S, L.innerD, 0.006 * S, 1, 2.4);
  const foamFloor = makeMesh('case_foam_floor', foamFloorGeo, matFoam);
  foamFloor.position.set(0, L.cavityFloorY + 0.012 * S, 0);
  animGroup.add(foamFloor);
  foamFloorGeo.dispose();

  // 2. Aluminum Frame Rails, Valance & Ball Corners (Base)
  const vRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.baseH - 0.014 * S, L.railW, 0.006 * S, 2, 2.6));
  const hRailXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW - 0.028 * S, L.railW, L.railW, 0.006 * S, 2, 2.6));
  const hRailZGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railW, L.caseD - 0.028 * S, 0.006 * S, 2, 2.6));
  const valXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.014 * S, 0.024 * S, 0.024 * S, 0.005 * S, 1, 2.8));
  const valZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.024 * S, L.caseD + 0.014 * S, 0.005 * S, 1, 2.8));
  const ballGeo = new THREE.SphereGeometry(L.rBall, 12, 10);
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 7, 5);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const vr = makeMesh(`base_rail_v_${tag}`, vRailGeo, matAlu);
      vr.position.set(sx * (L.caseW * 0.5 - 0.008 * S), L.baseCenterY, sz * (L.caseD * 0.5 - 0.008 * S));
      animGroup.add(vr);

      const ball = makeMesh(`base_ball_${tag}`, ballGeo, matAlu);
      ball.position.set(sx * (L.caseW * 0.5 - 0.004 * S), L.underH + 0.006 * S, sz * (L.caseD * 0.5 - 0.004 * S));
      animGroup.add(ball);

      for (const ry of [0.22, 0.50, 0.78]) {
        const riv = makeMesh(`base_rivet_${tag}_${Math.round(ry * 10)}`, rivetGeo, matAlu);
        riv.position.set(
          sx * (L.caseW * 0.5 - 0.006 * S),
          L.underH + L.baseH * ry,
          sz * (L.caseD * 0.5 + 0.008 * S)
        );
        animGroup.add(riv);
      }
    }
    const brZ = makeMesh(`base_rail_bz_${sx > 0 ? 'l' : 'r'}`, hRailZGeo, matAlu);
    brZ.position.set(sx * (L.caseW * 0.5 - 0.008 * S), L.underH + 0.008 * S, 0);
    animGroup.add(brZ);

    const vz = makeMesh(`base_valance_z_${sx > 0 ? 'l' : 'r'}`, valZGeo, matAlu);
    vz.position.set(sx * (L.caseW * 0.5 - 0.004 * S), L.lidHingeY - 0.012 * S, 0);
    animGroup.add(vz);
  }
  for (const sz of [-1, 1]) {
    const brX = makeMesh(`base_rail_bx_${sz > 0 ? 'f' : 'b'}`, hRailXGeo, matAlu);
    brX.position.set(0, L.underH + 0.008 * S, sz * (L.caseD * 0.5 - 0.008 * S));
    animGroup.add(brX);

    const vx = makeMesh(`base_valance_x_${sz > 0 ? 'f' : 'b'}`, valXGeo, matAlu);
    vx.position.set(0, L.lidHingeY - 0.012 * S, sz * (L.caseD * 0.5 - 0.004 * S));
    animGroup.add(vx);
  }
  vRailGeo.dispose(); hRailXGeo.dispose(); hRailZGeo.dispose(); valXGeo.dispose(); valZGeo.dispose();

  // 3. Undercarriage: Heavy-Duty Swivel Casters OR Rubber Skid Feet
  if (L.hasCasterWheels) {
    const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW - 0.045 * S, L.casterBoardH, L.caseD - 0.045 * S, 0.006 * S, 2, 2.5));
    const casterBoard = markNamedPart(makeMesh('caster_board', boardGeo, matSteel));
    casterBoard.position.set(0, L.underH - L.casterBoardH * 0.5 + 0.004 * S, 0);
    animGroup.add(casterBoard);
    boardGeo.dispose();

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.012 * S, 0.088 * S, 0.003 * S, 1, 2.8));
    const wheelGeo = makeLatheProfile([
      [0, -L.wheelW * 0.5],
      [L.rWheel * 0.84, -L.wheelW * 0.5],
      [L.rWheel, -L.wheelW * 0.34],
      [L.rWheel, L.wheelW * 0.34],
      [L.rWheel * 0.84, L.wheelW * 0.5],
      [0, L.wheelW * 0.5]
    ], 18);
    wheelGeo.rotateZ(Math.PI * 0.5);
    const hubGeo = new THREE.CylinderGeometry(L.rWheel * 0.48, L.rWheel * 0.48, L.wheelW + 0.008 * S, 12);
    hubGeo.rotateZ(Math.PI * 0.5);
    const brakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.010 * S, 0.046 * S, 0.003 * S, 1, 2.6));

    const cxOff = L.caseW * 0.5 - 0.115 * S;
    const czOff = L.caseD * 0.5 - 0.105 * S;
    const plateY = L.underH - L.casterBoardH - 0.004 * S;

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const cx = sx * cxOff;
        const cz = sz * czOff;

        const plate = makeMesh(`caster_plate_${tag}`, plateGeo, matAlu);
        plate.position.set(cx, plateY, cz);
        animGroup.add(plate);

        const wheel = markNamedPart(makeMesh(`caster_wheel_${tag}`, wheelGeo, matRubber));
        wheel.position.set(cx, L.rWheel, cz);
        animGroup.add(wheel);

        const hub = makeMesh(`caster_hub_${tag}`, hubGeo, matAccent);
        hub.position.set(cx, L.rWheel, cz);
        animGroup.add(hub);

        for (const fs of [-1, 1]) {
          const fx = cx + fs * (L.wheelW * 0.5 + 0.008 * S);
          makeStrutBetween(
            `caster_fork_${tag}_${fs > 0 ? 'o' : 'i'}`,
            [fx, plateY, cz - 0.010 * S],
            [fx, L.rWheel, cz],
            0.008 * S,
            matSteel,
            { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
          );
        }

        if (sz > 0) {
          const brake = makeMesh(`caster_brake_${tag}`, brakeGeo, matAccent);
          brake.position.set(cx, L.rWheel + 0.036 * S, cz + 0.034 * S);
          brake.rotation.x = 0.25;
          animGroup.add(brake);
        }
      }
    }
    plateGeo.dispose(); wheelGeo.dispose(); hubGeo.dispose(); brakeGeo.dispose();
  } else {
    const footGeo = makeLatheProfile([
      [0, 0],
      [0.038 * S, 0],
      [0.035 * S, L.underH * 0.65],
      [0.028 * S, L.underH + 0.010 * S],
      [0, L.underH + 0.010 * S]
    ], 14);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`skid_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        foot.position.set(sx * (L.caseW * 0.5 - 0.085 * S), 0, sz * (L.caseD * 0.5 - 0.085 * S));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();
  }

  // 4. Front Face (+Z): Butterfly Latches, Status LED Bar & Stencil Decals
  const dishGeo = makeRecessedPanel(0.108 * S, 0.125 * S, 0.024 * S, 0.014 * S, 0.014 * S, 0.004 * S, { upAxis: '+z' });
  const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.028 * S, 0.010 * S], [0.028 * S, 0.010 * S], [0.022 * S, -0.010 * S], [-0.022 * S, -0.010 * S]],
    0.014 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const latchX = L.caseW * 0.27;
  for (const [idx, lx] of [-latchX, latchX].entries()) {
    const side = idx === 0 ? 'r' : 'l';
    const dish = markNamedPart(makeMesh(`butterfly_latch_${side}`, dishGeo, matSteel));
    dish.position.set(lx, L.lidHingeY - 0.072 * S, L.caseD * 0.5 + 0.006 * S);
    animGroup.add(dish);

    const wing = makeMesh(`butterfly_wing_${side}`, wingGeo, matAlu);
    wing.position.set(lx, L.lidHingeY - 0.078 * S, L.caseD * 0.5 + 0.014 * S);
    animGroup.add(wing);
  }
  dishGeo.dispose(); wingGeo.dispose();

  // Backstage LED indicator bezel (front-right upper corner)
  const ledBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.026 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  const ledBezel = makeMesh('case_led_bezel', ledBezelGeo, matSteel);
  ledBezel.position.set(L.caseW * 0.34, L.lidHingeY - 0.042 * S, L.caseD * 0.5 + 0.006 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledStripGeo = makeRoundedBox(0.068 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  const ledStrip = markNamedPart(makeMesh('case_led_strip', ledStripGeo, matLed, false));
  ledStrip.position.set(L.caseW * 0.34, L.lidHingeY - 0.042 * S, L.caseD * 0.5 + 0.013 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  // Front touring stencil decal + tilted VIP pass sticker
  const matFrontStencil = makeCanvasDecal('mat_front_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2F5F8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(24, 24, w - 48, 42);
    ctx2d.fillStyle = '#1B2028';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WORLD TOUR // AUDIO 04', w * 0.5, 46, w - 68);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('STAGE OPS', w * 0.5, 118, w - 64);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillStyle = '#D2DBE4';
    ctx2d.fillText('FRAGILE - THIS SIDE UP', w * 0.5, 166, w - 64);
    for (let i = 0; i < 18; i++) {
      ctx2d.fillStyle = i % 2 === 0 ? '#F2F5F8' : 'rgba(242,245,248,0.45)';
      ctx2d.fillRect(64 + i * 21, 198, (i % 3 === 0 ? 12 : 6), 28);
    }
  }, { width: 512, height: 256, roughness: 0.58, metalness: 0.06 });

  mountSurfaceDecal('case_front_stencil', baseMesh, matFrontStencil, [L.caseW * 0.36, L.baseH * 0.48], {
    face: '+z',
    offsetUV: [0, -0.048 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const matVipSticker = makeCanvasDecal('mat_vip_sticker', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(4, 4, w - 8, h - 8);
    ctx2d.strokeStyle = '#1D222B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#1D222B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VIP CREW', w * 0.5, h * 0.40, w - 36);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('ALL ACCESS', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.05 });

  mountSurfaceDecal('case_vip_sticker', baseMesh, matVipSticker, [0.135 * S, 0.068 * S], {
    face: '+z',
    offsetUV: [-L.caseW * 0.32, -0.092 * S],
    rollDeg: -8,
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 5. Side Faces (+X / -X): Recessed Spring-Loaded Carrying Handles
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const face = sx > 0 ? '+x' : '-x';
    const handleDishGeo = makeRecessedPanel(0.024 * S, 0.115 * S, 0.155 * S, 0.016 * S, 0.014 * S, 0.004 * S, { upAxis: face });
    const handleDish = markNamedPart(makeMesh(`side_handle_dish_${sideTag}`, handleDishGeo, matSteel));
    handleDish.position.set(sx * (L.caseW * 0.5 + 0.005 * S), L.baseCenterY + 0.025 * S, 0);
    animGroup.add(handleDish);
    handleDishGeo.dispose();

    const bailPts = [
      [sx * (L.caseW * 0.5 + 0.004 * S), L.baseCenterY + 0.048 * S, -0.052 * S],
      [sx * (L.caseW * 0.5 + 0.026 * S), L.baseCenterY + 0.018 * S, -0.052 * S],
      [sx * (L.caseW * 0.5 + 0.026 * S), L.baseCenterY + 0.018 * S,  0.052 * S],
      [sx * (L.caseW * 0.5 + 0.004 * S), L.baseCenterY + 0.048 * S,  0.052 * S]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.0085 * S, 16, 8);
    const bail = makeMesh(`side_handle_bail_${sideTag}`, bailGeo, matAlu);
    animGroup.add(bail);
    bailGeo.dispose();

    const gripGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.088 * S, 0.008 * S, 2, 2.4);
    const grip = makeMesh(`side_handle_grip_${sideTag}`, gripGeo, matRubber);
    grip.position.set(sx * (L.caseW * 0.5 + 0.026 * S), L.baseCenterY + 0.018 * S, 0);
    animGroup.add(grip);
    gripGeo.dispose();
  }

  // 6. Rear Face (-Z): Heavy-Duty Hinges, Cable Port & Rear Skid Rails
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.052 * S, 0.016 * S, 0.004 * S, 1, 2.8));
  const hingePinGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.076 * S, 10);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  const hingeXs = [-L.caseW * 0.32, 0, L.caseW * 0.32];
  for (const [hi, hx] of hingeXs.entries()) {
    const leaf = makeMesh(`rear_hinge_base_${hi + 1}`, hingeLeafGeo, matSteel);
    leaf.position.set(hx, L.lidHingeY - 0.030 * S, L.lidHingeZ - 0.008 * S);
    animGroup.add(leaf);

    const pin = makeMesh(`rear_hinge_pin_${hi + 1}`, hingePinGeo, matAlu);
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(pin);
  }
  hingePinGeo.dispose();

  const cableHatchGeo = makeRecessedPanel(0.16 * S, 0.11 * S, 0.022 * S, 0.015 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' });
  const cableHatch = markNamedPart(makeMesh('rear_cable_hatch', cableHatchGeo, matSteel));
  cableHatch.position.set(-L.caseW * 0.18, L.baseCenterY - 0.02 * S, L.lidHingeZ - 0.005 * S);
  animGroup.add(cableHatch);
  cableHatchGeo.dispose();

  const skidRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.baseH * 0.62, 0.022 * S, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const skid = makeMesh(`rear_skid_rail_${sx > 0 ? 'l' : 'r'}`, skidRailGeo, matRubber);
    skid.position.set(sx * (L.caseW * 0.36), L.baseCenterY - 0.02 * S, L.lidHingeZ - 0.008 * S);
    animGroup.add(skid);
  }
  skidRailGeo.dispose();

  const matRearPlate = makeCanvasDecal('mat_rear_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#202630';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C4CED8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EEF4';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATA-300 SPEC', w * 0.5, 42, w - 32);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillText('SN-8842 // 42 KG MAX', w * 0.5, 86, w - 32);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.20 });

  mountSurfaceDecal('case_rear_plate', baseMesh, matRearPlate, [0.18 * S, 0.09 * S], {
    face: '-z',
    offsetUV: [-L.caseW * 0.16, -0.02 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 7. Interior Foam Dividers & Optional Audio Gear Loadout
  const dividerGeo = makeRoundedBox(0.028 * S, L.baseH * 0.66, L.innerD - 0.012 * S, 0.006 * S, 1, 2.4);
  const divider = makeMesh('interior_foam_divider', dividerGeo, matFoam);
  divider.position.set(L.innerW * 0.18, L.cavityFloorY + L.baseH * 0.34, 0);
  animGroup.add(divider);
  dividerGeo.dispose();

  if (L.hasInteriorGear) {
    const recW = L.innerW * 0.58;
    const recH = 0.12 * S;
    const recD = 0.22 * S;
    const recX = -L.innerW * 0.14;
    const recZ = -L.innerD * 0.18;
    const recY = L.cavityFloorY + 0.024 * S + recH * 0.5;

    const recGeo = bakeConvexEdgeHighlight(makeRoundedBox(recW, recH, recD, 0.008 * S, 2, 2.6));
    const receiver = markNamedPart(makeMesh('gear_wireless_receiver', recGeo, matSteel));
    receiver.position.set(recX, recY, recZ);
    animGroup.add(receiver);
    recGeo.dispose();

    const oledLensGeo = makeRoundedBox(recW * 0.38, 0.012 * S, 0.056 * S, 0.003 * S, 1, 2.4);
    const oledLens = makeMesh('gear_receiver_oled', oledLensGeo, matGlass, false);
    oledLens.position.set(recX - recW * 0.16, recY + recH * 0.5 + 0.004 * S, recZ);
    animGroup.add(oledLens);
    oledLensGeo.dispose();

    const meterGeo = makeRoundedBox(recW * 0.30, 0.008 * S, 0.018 * S, 0.002 * S, 1, 2.4);
    const meter = makeMesh('gear_receiver_led', meterGeo, matLed, false);
    meter.position.set(recX - recW * 0.16, recY + recH * 0.5 + 0.002 * S, recZ);
    animGroup.add(meter);
    meterGeo.dispose();

    const knobGeo = makeLatheProfile([
      [0, 0], [0.014 * S, 0], [0.013 * S, 0.020 * S], [0.010 * S, 0.024 * S], [0, 0.024 * S]
    ], 12);
    for (let ki = 0; ki < 4; ki++) {
      const knob = makeMesh(`gear_knob_${ki + 1}`, knobGeo, matAlu);
      knob.position.set(recX + recW * (0.10 + ki * 0.10), recY + recH * 0.5 - 0.002 * S, recZ + (ki % 2 === 0 ? -0.028 * S : 0.028 * S));
      animGroup.add(knob);
    }
    knobGeo.dispose();

    // Dual handheld wireless microphones in front-left bay
    const micBodyGeo = makeLatheProfile([
      [0, 0], [0.014 * S, 0], [0.016 * S, 0.12 * S], [0.020 * S, 0.165 * S], [0, 0.165 * S]
    ], 12);
    micBodyGeo.rotateZ(-Math.PI * 0.5);
    const micHeadGeo = new THREE.SphereGeometry(0.026 * S, 12, 10);
    const micRingGeo = new THREE.TorusGeometry(0.018 * S, 0.004 * S, 6, 12);
    micRingGeo.rotateY(Math.PI * 0.5);

    for (const [mi, mz] of [L.innerD * 0.18, L.innerD * 0.32].entries()) {
      const micX = -L.innerW * 0.34;
      const micY = L.cavityFloorY + 0.056 * S;
      const micBody = markNamedPart(makeMesh(`gear_mic_body_${mi + 1}`, micBodyGeo, matSteel));
      micBody.position.set(micX, micY, mz);
      animGroup.add(micBody);

      const micHead = makeMesh(`gear_mic_head_${mi + 1}`, micHeadGeo, matAlu);
      micHead.position.set(micX + 0.182 * S, micY, mz);
      animGroup.add(micHead);

      const micRing = makeMesh(`gear_mic_ring_${mi + 1}`, micRingGeo, matAccent);
      micRing.position.set(micX + 0.155 * S, micY, mz);
      animGroup.add(micRing);
    }
    micBodyGeo.dispose(); micHeadGeo.dispose(); micRingGeo.dispose();

    // Coiled XLR stage cable in right foam bay
    const coilPts = [];
    const rCoil = Math.min(L.innerW * 0.11, 0.095 * S);
    const coilCx = L.innerW * 0.34;
    const coilY = L.cavityFloorY + 0.044 * S;
    for (let i = 0; i < 16; i++) {
      const ang = (i / 16) * Math.PI * 2;
      coilPts.push([coilCx + Math.cos(ang) * rCoil, coilY + Math.sin(ang * 2) * 0.005 * S, Math.sin(ang) * rCoil * 1.15]);
    }
    const xlrGeo = makeTaperedTube(coilPts, 0.011 * S, 28, 8, { closed: true });
    const xlrCoil = markNamedPart(makeMesh('gear_xlr_cable', xlrGeo, matRubber));
    animGroup.add(xlrCoil);
    xlrGeo.dispose();

    const plugGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.058 * S, 0.005 * S, 1, 2.6);
    const plug = makeMesh('gear_xlr_plug', plugGeo, matAlu);
    plug.position.set(coilCx, coilY + 0.014 * S, rCoil * 1.12);
    plug.rotation.y = 0.45;
    animGroup.add(plug);
    plugGeo.dispose();
  }

  // 8. Articulated Hinged Lid (Zeroed Rest Pose + Hollow Interior + Top Caster Cups)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeRecessedPanel(L.caseW, L.lidH, L.caseD, L.wallT, L.lidH * 0.72, 0.010 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('case_lid', lidGeo, matShell));
  lidMesh.position.set(0, L.lidH * 0.5, L.caseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Acoustic foam inside lid ceiling
  const lidFoamGeo = makeRoundedBox(L.innerW, 0.022 * S, L.innerD, 0.005 * S, 1, 2.4);
  const lidFoam = makeMesh('lid_foam_liner', lidFoamGeo, matFoam);
  lidFoam.position.set(0, L.lidH - 0.036 * S, L.caseD * 0.5);
  lidOffset.add(lidFoam);
  lidFoamGeo.dispose();

  // Lid aluminum rails, valance, ball corners & hinge upper leaves
  const lidVRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.lidH - 0.014 * S, L.railW, 0.006 * S, 2, 2.6));
  const lidHRailXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW - 0.028 * S, L.railW, L.railW, 0.006 * S, 2, 2.6));
  const lidHRailZGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railW, L.caseD - 0.028 * S, 0.006 * S, 2, 2.6));
  const lidValXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.014 * S, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.8));
  const lidValZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, L.caseD + 0.014 * S, 0.005 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const zPos = L.caseD * 0.5 + sz * (L.caseD * 0.5 - 0.008 * S);
      const lvr = makeMesh(`lid_rail_v_${tag}`, lidVRailGeo, matAlu);
      lvr.position.set(sx * (L.caseW * 0.5 - 0.008 * S), L.lidH * 0.5, zPos);
      lidOffset.add(lvr);

      const lball = makeMesh(`lid_ball_${tag}`, ballGeo, matAlu);
      lball.position.set(sx * (L.caseW * 0.5 - 0.004 * S), L.lidH - 0.006 * S, L.caseD * 0.5 + sz * (L.caseD * 0.5 - 0.004 * S));
      lidOffset.add(lball);
    }
    const lrz = makeMesh(`lid_rail_tz_${sx > 0 ? 'l' : 'r'}`, lidHRailZGeo, matAlu);
    lrz.position.set(sx * (L.caseW * 0.5 - 0.008 * S), L.lidH - 0.008 * S, L.caseD * 0.5);
    lidOffset.add(lrz);

    const lvz = makeMesh(`lid_valance_z_${sx > 0 ? 'l' : 'r'}`, lidValZGeo, matAlu);
    lvz.position.set(sx * (L.caseW * 0.5 - 0.004 * S), 0.012 * S, L.caseD * 0.5);
    lidOffset.add(lvz);
  }
  for (const sz of [-1, 1]) {
    const lrx = makeMesh(`lid_rail_tx_${sz > 0 ? 'f' : 'b'}`, lidHRailXGeo, matAlu);
    lrx.position.set(0, L.lidH - 0.008 * S, L.caseD * 0.5 + sz * (L.caseD * 0.5 - 0.008 * S));
    lidOffset.add(lrx);

    const lvx = makeMesh(`lid_valance_x_${sz > 0 ? 'f' : 'b'}`, lidValXGeo, matAlu);
    lvx.position.set(0, 0.012 * S, L.caseD * 0.5 + sz * (L.caseD * 0.5 - 0.004 * S));
    lidOffset.add(lvx);
  }
  lidVRailGeo.dispose(); lidHRailXGeo.dispose(); lidHRailZGeo.dispose(); lidValXGeo.dispose(); lidValZGeo.dispose();
  ballGeo.dispose(); rivetGeo.dispose();

  // Lid front latch catch keepers + rear hinge upper leaves
  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.018 * S, 0.004 * S, 1, 2.8));
  for (const [idx, lx] of [-latchX, latchX].entries()) {
    const keeper = makeMesh(`lid_latch_catch_${idx === 0 ? 'r' : 'l'}`, catchGeo, matSteel);
    keeper.position.set(lx, 0.028 * S, L.caseD + 0.008 * S);
    lidOffset.add(keeper);
  }
  catchGeo.dispose();

  for (const [hi, hx] of hingeXs.entries()) {
    const upperLeaf = makeMesh(`rear_hinge_lid_${hi + 1}`, hingeLeafGeo, matSteel);
    upperLeaf.position.set(hx, 0.030 * S, -0.008 * S);
    lidOffset.add(upperLeaf);
  }
  hingeLeafGeo.dispose();

  // Top-down detail: 4 recessed caster stacking cups on top lid
  const cupGeo = makeLatheProfile([
    [0, 0],
    [0.052 * S, 0],
    [0.056 * S, 0.012 * S],
    [0.044 * S, 0.012 * S],
    [0.038 * S, 0.004 * S],
    [0, 0.004 * S]
  ], 16);
  const cupXOff = L.caseW * 0.5 - 0.125 * S;
  const cupZOff = L.caseD * 0.5 - 0.115 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cup = makeMesh(`lid_stack_cup_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cupGeo, matSteel);
      cup.position.set(sx * cupXOff, L.lidH - 0.002 * S, L.caseD * 0.5 + sz * cupZOff);
      lidOffset.add(cup);
    }
  }
  cupGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_top_lid_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STAGE CREW // HEAVY', w * 0.5, h * 0.38, w - 56);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('STACK ALIGNMENT ZONE', w * 0.5, h * 0.70, w - 56);
  }, { width: 512, height: 192, roughness: 0.56, metalness: 0.08 });

  mountSurfaceDecal('case_top_decal', lidMesh, matTopDecal, [L.caseW * 0.44, L.caseD * 0.34], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: lidOffset
  });

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.baseH * 0.42, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.008 * S, L.caseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_flight_case_body',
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