// Asset: portable_solar_panel | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Tri-fold expedition solar array with articulated wings, A-frame kickstand, MPPT telemetry hub, and companion power station.

export const meta = {
  id: 'portable_solar_panel',
  name: 'Portable Solar Panel',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'foldable_array', 'power_source', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'solar', 'energy', 'expedition', 'tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Shaded bay behind the array for placing a portable power brick or camp gear',
    top_stack: 'Top handle rail for clipping a camp lantern, carabiner, or small sensor',
    slot_1: 'Rear DC/USB power output port anchor for attaching charging cables or devices'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'expedition_orange',
      options: ['expedition_orange', 'tactical_olive', 'alpine_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    panelWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.56,
      step: 0.04
    },
    hasPowerStation: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.85,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Expedition Camp Array',
      values: { colorway: 'expedition_orange', accentColor: '', panelWidth: 0.44, hasPowerStation: true, openAmount: 0.85, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Folded Travel Panel',
      values: { colorway: 'alpine_slate', accentColor: '', panelWidth: 0.36, hasPowerStation: false, openAmount: 0.2, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Basecamp High-Output Kit',
      values: { colorway: 'tactical_olive', accentColor: '', panelWidth: 0.56, hasPowerStation: true, openAmount: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Telemetry Charge',
      values: { colorway: 'alpine_slate', accentColor: '#00E5FF', panelWidth: 0.48, hasPowerStation: true, openAmount: 0.9, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Field Array Only',
      values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', panelWidth: 0.52, hasPowerStation: false, openAmount: 0.65, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camp_power_lantern',
    'folding_camp_table',
    'expedition_storage_crate',
    'portable_water_filter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['expedition_orange', 'tactical_olive', 'alpine_slate'], 'expedition_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const panelWidth = clamp(options.panelWidth, 0.36, 0.56, 0.44);
  const hasPowerStation = options.hasPowerStation !== undefined ? Boolean(options.hasPowerStation) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.85);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, panelWidth, hasPowerStation, openAmount, nightMode, scale: scaleVal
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
    expedition_orange: {
      shell: '#E06B2B',
      rubber: '#2B3038',
      fabric: '#4B5563',
      metal: '#B8C4D0',
      brass: '#D4A24C',
      led: '#2EF2A0',
      lantern: '#FF9E2C'
    },
    tactical_olive: {
      shell: '#4F6344',
      rubber: '#272C26',
      fabric: '#5C5846',
      metal: '#9CA6B0',
      brass: '#C99846',
      led: '#FFB02E',
      lantern: '#FF9E2C'
    },
    alpine_slate: {
      shell: '#3B6E8C',
      rubber: '#252B33',
      fabric: '#44505E',
      metal: '#C2CDD8',
      brass: '#D4A24C',
      led: '#00E5FF',
      lantern: '#8FD3F4'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.expedition_orange;
  const ledHex = resolveHex(accentColor, pal.led);
  const lanternHex = resolveHex(accentColor, pal.lantern);

  const S = scaleVal;
  const panelW = panelWidth * S;
  const panelH = 0.56 * S;
  const panelD = 0.032 * S;
  const wingW = panelW * 0.92;
  const footH = 0.032 * S;
  const tiltRad = 0.46;
  const zFront = 0.16 * S;
  const foldRad = (1.0 - openAmount) * 1.22;
  const rTube = 0.011 * S;
  const rHinge = 0.012 * S;
  const rCable = 0.0075 * S;
  const rLed = 0.0065 * S;
  const rPin = 0.006 * S;
  const kickHalfW = panelW * 0.42;
  const kickFootZ = -0.30 * S;
  const uKick = panelH * 0.72;
  const kickHingeY = footH + uKick * Math.cos(tiltRad);
  const kickHingeZ = zFront - uKick * Math.sin(tiltRad) - panelD * 0.5 * Math.cos(tiltRad);
  const hubW = panelW * 0.54;
  const hubH = 0.145 * S;
  const hubD = 0.048 * S;
  const stationW = Math.min(0.24 * S, panelW * 0.58);
  const stationH = 0.175 * S;
  const stationD = 0.155 * S;
  const stationFootH = 0.014 * S;
  const stationZ = -0.165 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const L = strictLayout({
    S, panelW, panelH, panelD, wingW, footH, tiltRad, zFront, foldRad,
    rTube, rHinge, rCable, rLed, rPin,
    kickHalfW, kickFootZ, uKick, kickHingeY, kickHingeZ,
    hubW, hubH, hubD,
    stationW, stationH, stationD, stationFootH, stationZ,
    smooth
  });

  const matShell = makeMat('mat_solar_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.46, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_solar_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', weathering: roleProfile.weatheringPreset
  });
  const matFabric = makeMat('mat_solar_fabric', 'cloth_accent', {
    color: pal.fabric, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matMetal = makeMat('mat_solar_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_solar_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_solar_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.16,
    transparent: true, opacity: 0.22, depthWrite: false
  });
  const matLed = makeMat('mat_solar_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLantern = makeMat('mat_station_lantern', 'emissive_core', {
    color: lanternHex, roughness: 0.16, metalness: 0.08,
    emissive: lanternHex, emissiveIntensity: nightMode ? 1.55 : 0.12,
    dayEmissive: lanternHex, dayEmissiveIntensity: 0.12,
    nightEmissive: lanternHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matCellDecal = makeCanvasDecal('mat_solar_cells_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1B38';
    ctx2d.fillRect(0, 0, w, h);
    const cols = 4;
    const rows = 6;
    const pad = 12;
    const cellW = (w - pad * (cols + 1)) / cols;
    const cellH = (h - pad * (rows + 1)) / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = pad + c * (cellW + pad);
        const y = pad + r * (cellH + pad);
        const grad = ctx2d.createLinearGradient(x, y, x + cellW, y + cellH);
        grad.addColorStop(0, '#14316B');
        grad.addColorStop(0.5, '#1A428A');
        grad.addColorStop(1, '#102857');
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(x, y, cellW, cellH);

        ctx2d.strokeStyle = 'rgba(184, 214, 248, 0.24)';
        ctx2d.lineWidth = 1.5;
        for (let k = 1; k <= 5; k++) {
          const fy = y + (cellH * k) / 6;
          ctx2d.beginPath();
          ctx2d.moveTo(x + 2, fy);
          ctx2d.lineTo(x + cellW - 2, fy);
          ctx2d.stroke();
        }
        ctx2d.fillStyle = '#C9D8E8';
        ctx2d.fillRect(x + cellW * 0.28, y, 2.5, cellH);
        ctx2d.fillRect(x + cellW * 0.72, y, 2.5, cellH);
      }
    }
    ctx2d.fillStyle = '#DCE6F2';
    for (let r = 0; r <= rows; r++) {
      for (let c = 0; c <= cols; c++) {
        const cx = pad * 0.5 + c * (cellW + pad);
        const cy = pad * 0.5 + r * (cellH + pad);
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - 5);
        ctx2d.lineTo(cx + 5, cy);
        ctx2d.lineTo(cx, cy + 5);
        ctx2d.lineTo(cx - 5, cy);
        ctx2d.closePath();
        ctx2d.fill();
      }
    }
  }, { width: 512, height: 512, roughness: 0.20, metalness: 0.28, transparent: false });

  const matHubLcd = makeCanvasDecal('mat_hub_lcd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2E4C66';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 54px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('180W', 26, 78, w - 52);
    ctx2d.fillStyle = '#2EF2A0';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('19.4V  MPPT OK', 26, 124, w - 52);
    ctx2d.fillStyle = '#1E3A52';
    ctx2d.fillRect(26, 148, w - 52, 26);
    ctx2d.fillStyle = '#2EF2A0';
    ctx2d.fillRect(30, 152, (w - 60) * 0.84, 18);
    ctx2d.fillStyle = '#9FB7CC';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('SOLAR INPUT ACTIVE', 26, 214, w - 52);
  }, {
    width: 384, height: 256, roughness: 0.16, metalness: 0.10, transparent: false,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matStationLcd = makeCanvasDecal('mat_station_lcd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D141C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B5166';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2EF2A0';
    ctx2d.font = 'bold 64px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('88%', 24, 86, w * 0.55);
    ctx2d.fillStyle = '#FFB02E';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('IN 142W', 24, 134, w - 48);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('LiFePO4 1024Wh', 24, 178, w - 48);
  }, {
    width: 320, height: 224, roughness: 0.16, metalness: 0.10, transparent: false,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.05 : 0.18,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.expedition_orange;
    const lHex = rHex(applied.accentColor, p.led);
    const lanHex = rHex(applied.accentColor, p.lantern);
    if (matByName.mat_solar_shell) matByName.mat_solar_shell.color.set(p.shell);
    if (matByName.mat_solar_rubber) matByName.mat_solar_rubber.color.set(p.rubber);
    if (matByName.mat_solar_fabric) matByName.mat_solar_fabric.color.set(p.fabric);
    if (matByName.mat_solar_metal) matByName.mat_solar_metal.color.set(p.metal);
    if (matByName.mat_solar_brass) matByName.mat_solar_brass.color.set(p.brass);
    if (matByName.mat_solar_led) {
      matByName.mat_solar_led.color.set(lHex);
      setDayEmissive(matByName.mat_solar_led, lHex, 0.28);
      setNightEmissive(matByName.mat_solar_led, lHex, 1.45);
    }
    if (matByName.mat_station_lantern) {
      matByName.mat_station_lantern.color.set(lanHex);
      setDayEmissive(matByName.mat_station_lantern, lanHex, 0.12);
      setNightEmissive(matByName.mat_station_lantern, lanHex, 1.55);
    }
    if (matByName.mat_hub_lcd_decal) {
      setDayEmissive(matByName.mat_hub_lcd_decal, lHex, 0.22);
      setNightEmissive(matByName.mat_hub_lcd_decal, lHex, 1.15);
    }
    if (matByName.mat_station_lcd_decal) {
      setDayEmissive(matByName.mat_station_lcd_decal, lHex, 0.18);
      setNightEmissive(matByName.mat_station_lcd_decal, lHex, 1.05);
    }
  });

  // Ground skid feet under center panel bottom rail
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.footH, 0.088 * S, 0.010 * S, 2, L.smooth));
  for (const [idx, sx] of [-1, 1].entries()) {
    const foot = markNamedPart(makeMesh(`skid_foot_${idx === 0 ? 'r' : 'l'}`, footGeo, matRubber));
    foot.position.set(sx * (L.panelW * 0.34), L.footH * 0.5, L.zFront);
    animGroup.add(foot);
  }
  footGeo.dispose();

  // Tilted array reference offset group (Zeroed Rest Pose preserved on all child pivots)
  const tiltOffset = makeOffsetGroup(animGroup, 'panel_tilt_offset', {
    rot: [-L.tiltRad, 0, 0],
    pos: [0, L.footH, L.zFront]
  });

  const buildSolarSection = (prefix, parent, w, h, centerX, cornerMask) => {
    const frameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(w, h, L.panelD, 0.022 * S, 0.012 * S, 0.006 * S, { face: '+z' }));
    const frameMesh = markNamedPart(makeMesh(`${prefix}_frame`, frameGeo, matShell));
    frameMesh.position.set(centerX, 0, 0);
    parent.add(frameMesh);
    frameGeo.dispose();

    const backingGeo = makeRoundedBox(w - 0.044 * S, h - 0.044 * S, 0.004 * S, 0.002 * S, 1, 2.2);
    const backingMesh = makeMesh(`${prefix}_cells_plate`, backingGeo, matRubber);
    backingMesh.position.set(centerX, 0, L.panelD * 0.5 - 0.010 * S);
    parent.add(backingMesh);
    backingGeo.dispose();

    mountSurfaceDecal(`${prefix}_cells_decal`, backingMesh, matCellDecal, [w - 0.052 * S, h - 0.052 * S], {
      face: '+z',
      surfaceOffset: 0.0025 * S,
      parent
    });

    const glassGeo = makeRoundedBox(w - 0.042 * S, h - 0.042 * S, 0.003 * S, 0.002 * S, 1, 2.2);
    const glassMesh = makeMesh(`${prefix}_glass`, glassGeo, matGlass, false);
    glassMesh.position.set(centerX, 0, L.panelD * 0.5 - 0.0015 * S);
    parent.add(glassMesh);
    glassGeo.dispose();

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.042 * S, L.panelD + 0.012 * S, 0.009 * S, 2, L.smooth));
    for (const [cx, cy] of cornerMask) {
      const b = makeMesh(`${prefix}_bumper_${cx > 0 ? 'l' : 'r'}_${cy > 0 ? 't' : 'b'}`, bumperGeo, matRubber);
      b.position.set(centerX + cx * (w * 0.5 - 0.012 * S), cy * (h * 0.5 - 0.012 * S), 0);
      parent.add(b);
    }
    bumperGeo.dispose();

    return frameMesh;
  };

  // Center solar section (mounted at y = L.panelH * 0.5 inside tiltOffset)
  const centerGroup = makeOffsetGroup(tiltOffset, 'panel_center_group', { pos: [0, L.panelH * 0.5, 0] });
  buildSolarSection('panel_center', centerGroup, L.panelW, L.panelH, 0, [[-1, 1], [1, 1], [-1, -1], [1, -1]]);

  // Top carry handle + asymmetric sun-angle lux sensor & brass carabiner
  const handlePts = [
    [-0.095 * S, L.panelH * 0.5 - 0.008 * S, 0],
    [-0.088 * S, L.panelH * 0.5 + 0.042 * S, 0],
    [0, L.panelH * 0.5 + 0.052 * S, 0],
    [0.088 * S, L.panelH * 0.5 + 0.042 * S, 0],
    [0.095 * S, L.panelH * 0.5 - 0.008 * S, 0]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.011 * S, 16, 8, { profile: 'strap', aspect: 1.35, normalHint: [0, 0, 1] });
  const handleMesh = markNamedPart(makeMesh('panel_carry_handle', handleGeo, matRubber));
  centerGroup.add(handleMesh);
  handleGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.024 * S, L.panelD + 0.010 * S, 0.005 * S, 1, L.smooth));
  for (const sx of [-1, 1]) {
    const br = makeMesh(`handle_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matMetal);
    br.position.set(sx * 0.095 * S, L.panelH * 0.5 + 0.002 * S, 0);
    centerGroup.add(br);
  }
  bracketGeo.dispose();

  // Asymmetric top-left Sun-Angle Lux Sensor Pod & Brass Carabiner
  const sensorBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.032 * S, 0.038 * S, 0.006 * S, 2, L.smooth));
  const sensorBase = markNamedPart(makeMesh('solar_lux_sensor', sensorBaseGeo, matRubber));
  sensorBase.position.set(L.panelW * 0.34, L.panelH * 0.5 + 0.012 * S, 0.004 * S);
  centerGroup.add(sensorBase);
  sensorBaseGeo.dispose();

  const sensorDomeGeo = new THREE.SphereGeometry(0.014 * S, 12, 8);
  const sensorDome = makeMesh('solar_lux_dome', sensorDomeGeo, matGlass, false);
  sensorDome.position.set(L.panelW * 0.34, L.panelH * 0.5 + 0.028 * S, 0.008 * S);
  centerGroup.add(sensorDome);
  sensorDomeGeo.dispose();

  const carabinerGeo = new THREE.TorusGeometry(0.020 * S, 0.0045 * S, 8, 14);
  const carabiner = makeMesh('panel_brass_carabiner', carabinerGeo, matBrass);
  carabiner.position.set(-L.panelW * 0.36, L.panelH * 0.5 + 0.018 * S, -0.004 * S);
  carabiner.rotation.set(0.18, 0.35, -0.22);
  centerGroup.add(carabiner);
  carabinerGeo.dispose();

  // Articulated Hinge Knuckles & Folding Wings (door_l_pivot, door_r_pivot)
  const hingeBarrelGeo = makeLatheProfile([
    [0, -0.032 * S],
    [L.rHinge, -0.032 * S],
    [L.rHinge * 1.15, -0.022 * S],
    [L.rHinge * 1.15, 0.022 * S],
    [L.rHinge, 0.032 * S],
    [0, 0.032 * S]
  ], 10);
  const hingePinGeo = makeLatheProfile([
    [0, -0.038 * S],
    [L.rPin, -0.038 * S],
    [L.rPin, 0.038 * S],
    [0, 0.038 * S]
  ], 8);

  const buildWing = (side) => {
    const sgn = side === 'l' ? 1 : -1;
    const pivotName = `door_${side}_pivot`;
    const pivot = markNamedPart(mountPivotAtLocal(pivotName, tiltOffset, [sgn * (L.panelW * 0.5 + 0.008 * S), L.panelH * 0.5, 0], {
      role: 'wing_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: sgn > 0 ? [-75, 0] : [0, 75] },
      defaultOpenRatio: openAmount
    }));

    const foldOffset = makeOffsetGroup(pivot, `door_${side}_fold_offset`, {
      rot: [0, -sgn * L.foldRad, 0]
    });

    buildSolarSection(
      `panel_wing_${side}`,
      foldOffset,
      L.wingW,
      L.panelH * 0.96,
      sgn * (L.wingW * 0.5 + 0.006 * S),
      [[sgn, 1], [sgn, -1]]
    );

    for (const hy of [-L.panelH * 0.28, L.panelH * 0.28]) {
      const barrel = makeMesh(`hinge_barrel_${side}_${hy > 0 ? 't' : 'b'}`, hingeBarrelGeo, matMetal);
      barrel.position.set(0, hy, 0);
      pivot.add(barrel);

      const pin = makeMesh(`hinge_pin_${side}_${hy > 0 ? 't' : 'b'}`, hingePinGeo, matBrass);
      pin.position.set(0, hy, 0);
      pivot.add(pin);
    }

    // Back-side ripstop nylon utility pouch on left wing for 4-view detail
    if (side === 'l') {
      const pouchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wingW * 0.72, L.panelH * 0.42, 0.022 * S, 0.008 * S, 2, L.smooth));
      const pouch = markNamedPart(makeMesh('wing_back_pouch', pouchGeo, matFabric));
      pouch.position.set(L.wingW * 0.5 + 0.006 * S, -L.panelH * 0.14, -L.panelD * 0.5 - 0.009 * S);
      foldOffset.add(pouch);
      pouchGeo.dispose();

      const strapGeo = makeRoundedBox(L.wingW * 0.74, 0.024 * S, 0.026 * S, 0.004 * S, 1, 2.2);
      const strap = makeMesh('wing_pouch_strap', strapGeo, matRubber);
      strap.position.set(L.wingW * 0.5 + 0.006 * S, -L.panelH * 0.04, -L.panelD * 0.5 - 0.011 * S);
      foldOffset.add(strap);
      strapGeo.dispose();

      const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.030 * S, 0.012 * S, 0.004 * S, 1, 2.4));
      const buckle = makeMesh('wing_pouch_buckle', buckleGeo, matBrass);
      buckle.position.set(L.wingW * 0.5 + 0.006 * S, -L.panelH * 0.04, -L.panelD * 0.5 - 0.022 * S);
      foldOffset.add(buckle);
      buckleGeo.dispose();
    }
  };

  buildWing('l');
  buildWing('r');
  hingeBarrelGeo.dispose();
  hingePinGeo.dispose();

  // Rear MPPT Charge Controller Junction Box on Center Panel Back
  const hubY = L.panelH * 0.06;
  const hubZ = -L.panelD * 0.5 - L.hubD * 0.5 + 0.006 * S;
  const hubGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.hubW, L.hubH, L.hubD, 0.015 * S, 0.010 * S, 0.006 * S, { face: '-z' }));
  const hubMesh = markNamedPart(makeMesh('mppt_junction_hub', hubGeo, matRubber));
  hubMesh.position.set(0, hubY, hubZ);
  centerGroup.add(hubMesh);
  hubGeo.dispose();

  const lcdPlateGeo = makeRoundedBox(L.hubW * 0.56, L.hubH * 0.52, 0.004 * S, 0.002 * S, 1, 2.2);
  const lcdPlate = makeMesh('mppt_lcd_plate', lcdPlateGeo, matRubber);
  lcdPlate.position.set(-L.hubW * 0.14, hubY + 0.008 * S, hubZ - L.hubD * 0.5 + 0.011 * S);
  centerGroup.add(lcdPlate);
  lcdPlateGeo.dispose();

  mountSurfaceDecal('mppt_lcd_decal', lcdPlate, matHubLcd, [L.hubW * 0.52, L.hubH * 0.46], {
    face: '-z',
    surfaceOffset: 0.0028 * S,
    parent: centerGroup
  });

  // 4-LED Charge Status Bar + USB-A / USB-C Port Bezels
  const ledGeo = new THREE.SphereGeometry(L.rLed, 8, 6);
  for (let i = 0; i < 4; i++) {
    const pip = makeMesh(`mppt_led_${i + 1}`, ledGeo, matLed, false);
    pip.position.set(L.hubW * 0.28, hubY + (0.036 - i * 0.018) * S, hubZ - L.hubD * 0.5 + 0.009 * S);
    centerGroup.add(pip);
  }
  ledGeo.dispose();

  const portGeo = makeRoundedBox(0.024 * S, 0.013 * S, 0.014 * S, 0.002 * S, 1, 2.2);
  for (const [pi, px] of [-0.032 * S, 0.010 * S].entries()) {
    const port = makeMesh(`mppt_usb_port_${pi + 1}`, portGeo, matMetal);
    port.position.set(px, hubY - L.hubH * 0.34, hubZ - L.hubD * 0.5 + 0.006 * S);
    centerGroup.add(port);
  }
  portGeo.dispose();

  // Hinged Weatherproof Lid on MPPT Junction Box (lid_pivot, upper-rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', centerGroup, [0, hubY + L.hubH * 0.5 - 0.004 * S, hubZ - L.hubD * 0.5], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOpenOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [-openAmount * 1.18, 0, 0]
  });
  const weatherLidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hubW * 0.94, L.hubH * 0.88, 0.012 * S, 0.005 * S, 1, L.smooth));
  const weatherLid = markNamedPart(makeMesh('mppt_weather_lid', weatherLidGeo, matShell));
  weatherLid.position.set(0, -L.hubH * 0.44, -0.006 * S);
  lidOpenOffset.add(weatherLid);
  weatherLidGeo.dispose();

  // Rear Tubular A-Frame Kickstand (rests strictly at y = 0)
  const kickstandPivot = markNamedPart(mountPivotAtLocal('kickstand_pivot', animGroup, [0, L.kickHingeY, L.kickHingeZ], {
    role: 'kickstand_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-36, 10] }
  }));

  const kickEndY = L.rTube - L.kickHingeY;
  const kickEndZ = L.kickFootZ - L.kickHingeZ;
  const kickMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.034 * S, 0.028 * S, 0.006 * S, 1, L.smooth));
  for (const sx of [-1, 1]) {
    const km = makeMesh(`kickstand_mount_${sx > 0 ? 'l' : 'r'}`, kickMountGeo, matMetal);
    km.position.set(sx * L.kickHalfW, 0, 0.006 * S);
    kickstandPivot.add(km);

    makeStrutBetween(
      `kickstand_strut_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.kickHalfW, 0, 0.006 * S],
      [sx * L.kickHalfW, kickEndY, kickEndZ],
      L.rTube,
      matMetal,
      { embed: 0.012 * S, radialSeg: 10, parent: kickstandPivot }
    );
  }
  kickMountGeo.dispose();

  // Wide rear rubberized ground foot bar resting at y = 0
  const kickFootBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.kickHalfW * 2 + 0.044 * S, L.rTube * 2, 0.042 * S, 0.008 * S, 2, L.smooth));
  const kickFootBar = markNamedPart(makeMesh('kickstand_ground_bar', kickFootBarGeo, matRubber));
  kickFootBar.position.set(0, kickEndY, kickEndZ);
  kickstandPivot.add(kickFootBar);
  kickFootBarGeo.dispose();

  // Cross-brace strut connecting kickstand legs midway
  makeStrutBetween(
    'kickstand_cross_brace',
    [-L.kickHalfW, kickEndY * 0.55, kickEndZ * 0.55],
    [L.kickHalfW, kickEndY * 0.55, kickEndZ * 0.55],
    L.rTube * 0.78,
    matMetal,
    { embed: 0.010 * S, radialSeg: 8, parent: kickstandPivot }
  );

  // Companion Portable Power Station (shaded beneath tilted array, zero clipping)
  if (hasPowerStation) {
    const stY = L.stationFootH + L.stationH * 0.5;
    const stBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stationW, L.stationH, L.stationD, 0.018 * S, 2, L.smooth));
    const stBody = markNamedPart(makeMesh('power_station_body', stBodyGeo, matRubber));
    stBody.position.set(0, stY, L.stationZ);
    animGroup.add(stBody);
    stBodyGeo.dispose();

    const stCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stationW + 0.010 * S, L.stationH * 0.24, L.stationD + 0.010 * S, 0.012 * S, 2, L.smooth));
    const stCollar = makeMesh('power_station_collar', stCollarGeo, matShell);
    stCollar.position.set(0, L.stationFootH + L.stationH * 0.84, L.stationZ);
    animGroup.add(stCollar);
    stCollarGeo.dispose();

    const stFootGeo = makeRoundedBox(0.036 * S, L.stationFootH, 0.036 * S, 0.004 * S, 1, 2.2);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const sf = makeMesh(`station_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, stFootGeo, matMetal);
        sf.position.set(sx * (L.stationW * 0.5 - 0.026 * S), L.stationFootH * 0.5, L.stationZ + sz * (L.stationD * 0.5 - 0.026 * S));
        animGroup.add(sf);
      }
    }
    stFootGeo.dispose();

    // Top carry handle on power station
    const stHandlePts = [
      [-L.stationW * 0.34, L.stationFootH + L.stationH - 0.008 * S, L.stationZ],
      [-L.stationW * 0.30, L.stationFootH + L.stationH + 0.032 * S, L.stationZ],
      [0, L.stationFootH + L.stationH + 0.038 * S, L.stationZ],
      [L.stationW * 0.30, L.stationFootH + L.stationH + 0.032 * S, L.stationZ],
      [L.stationW * 0.34, L.stationFootH + L.stationH - 0.008 * S, L.stationZ]
    ];
    const stHandleGeo = makeTaperedTube(stHandlePts, 0.010 * S, 14, 8, { profile: 'strap', aspect: 1.3, normalHint: [0, 0, 1] });
    const stHandle = makeMesh('power_station_handle', stHandleGeo, matMetal);
    animGroup.add(stHandle);
    stHandleGeo.dispose();

    // Rear-facing Power Station LCD readout & glowing camp lantern strip
    mountSurfaceDecal('power_station_lcd', stBody, matStationLcd, [L.stationW * 0.56, L.stationH * 0.42], {
      face: '-z',
      offsetUV: [-L.stationW * 0.14, 0.008 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const lanternGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stationW * 0.22, L.stationH * 0.52, 0.014 * S, 0.005 * S, 1, 2.4));
    const lanternBar = markNamedPart(makeMesh('power_station_lantern_bar', lanternGeo, matLantern, false));
    lanternBar.position.set(L.stationW * 0.30, stY, L.stationZ - L.stationD * 0.5 - 0.003 * S);
    animGroup.add(lanternBar);
    lanternGeo.dispose();

    // Braided DC power cable connecting rear MPPT hub to power station top input
    const hubOutLocalY = L.panelH * 0.5 + hubY - L.hubH * 0.46;
    const hubOutLocalZ = hubZ;
    const cableStartX = L.hubW * 0.32;
    const cableStartY = L.footH + hubOutLocalY * Math.cos(L.tiltRad) + hubOutLocalZ * Math.sin(L.tiltRad);
    const cableStartZ = L.zFront - hubOutLocalY * Math.sin(L.tiltRad) + hubOutLocalZ * Math.cos(L.tiltRad);
    const cableEndX = L.stationW * 0.24;
    const cableEndY = L.stationFootH + L.stationH - 0.006 * S;
    const cableEndZ = L.stationZ + L.stationD * 0.26;

    const cablePts = [
      [cableStartX, cableStartY, cableStartZ],
      [cableStartX + 0.024 * S, cableStartY - 0.055 * S, cableStartZ - 0.045 * S],
      [cableEndX + 0.022 * S, cableEndY + 0.055 * S, (cableStartZ + cableEndZ) * 0.5],
      [cableEndX, cableEndY, cableEndZ]
    ];
    const cableGeo = makeTaperedTube(cablePts, L.rCable, 18, 8, { profile: 'round' });
    const cableMesh = markNamedPart(makeMesh('dc_power_cable', cableGeo, matShell));
    animGroup.add(cableMesh);
    cableGeo.dispose();

    const plugGeo = makeLatheProfile([
      [0, 0],
      [0.014 * S, 0],
      [0.014 * S, 0.022 * S],
      [0.010 * S, 0.026 * S],
      [0, 0.026 * S]
    ], 8);
    const plug = makeMesh('dc_input_plug', plugGeo, matBrass);
    plug.position.set(cableEndX, cableEndY - 0.002 * S, cableEndZ);
    animGroup.add(plug);
    plugGeo.dispose();

    addAutoCollider(stBody, {
      name: 'col_power_station',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  // Standard Sockets & Primary Collider
  addSocket('interior_socket', animGroup, [0, hasPowerStation ? L.stationFootH + L.stationH + 0.005 * S : 0.01 * S, L.stationZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', centerGroup, [0, L.panelH * 0.5 + 0.055 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', centerGroup, [0, hubY - L.hubH * 0.34, hubZ - L.hubD * 0.5 - 0.01 * S], [0, Math.PI, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(tiltOffset, {
    name: 'col_solar_array',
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