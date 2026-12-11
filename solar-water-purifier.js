// Asset: solar_water_purifier | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Portable field solar UV-C & filtration water purification station with hinged photovoltaic lid.

export const meta = {
  id: 'solar_water_purifier',
  name: 'Solar Water Purifier',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'solar', 'water', 'purifier', 'survival', 'eco', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    cup_slot: 'Front drip-tray grate directly below the brass dispensing spigot for canteens or mugs',
    interior_socket: 'Inside top recessed filtration chamber for replaceable filter cartridges or UV VFX',
    top_stack: 'Top center of hinged solar panel lid when folded flat',
    pipe_intake: 'Rear raw-water brass intake barb for external hose connection'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'expedition_teal',
      options: ['expedition_teal', 'desert_sand', 'alpine_orange']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    unitWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 1.04,
      step: 0.06
    },
    hasSideFilterBank: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    solarTilt: {
      type: 'number',
      group: 'state',
      default: 0.45,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Expedition Solar Purifier',
      values: { colorway: 'expedition_teal', accentColor: '', unitWidth: 0.78, hasSideFilterBank: true, solarTilt: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Unit',
      values: { colorway: 'desert_sand', accentColor: '', unitWidth: 0.62, hasSideFilterBank: false, solarTilt: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Basecamp High-Flow Station',
      values: { colorway: 'alpine_orange', accentColor: '', unitWidth: 1.04, hasSideFilterBank: true, solarTilt: 0.80, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'UV-C Night Sterilizer',
      values: { colorway: 'expedition_teal', accentColor: '#00E5FF', unitWidth: 0.84, hasSideFilterBank: true, solarTilt: 0.60, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Field Tank',
      values: { colorway: 'desert_sand', accentColor: '#3FB950', unitWidth: 0.96, hasSideFilterBank: false, solarTilt: 0.35, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'portable_solar_lantern',
    'insulated_camp_canteen',
    'collapsible_water_jerrycan',
    'camp_utility_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, buildTelescopingPiston,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['expedition_teal', 'desert_sand', 'alpine_orange'], 'expedition_teal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const unitWidth = clamp(options.unitWidth, 0.62, 1.04, 0.78);
  const hasSideFilterBank = options.hasSideFilterBank !== undefined ? Boolean(options.hasSideFilterBank) : true;
  const solarTilt = clamp(options.solarTilt, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, unitWidth, hasSideFilterBank, solarTilt, nightMode, scale: scaleVal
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
    expedition_teal: { body: '#2D6E7E', trim: '#323942', steel: '#B8C4D0', brass: '#D4A24C', wood: '#9C6B3F', water: '#38C6E8', uv: '#00E5FF', valve: '#E05A47' },
    desert_sand:     { body: '#C6A472', trim: '#3E3A35', steel: '#AEB8C2', brass: '#C9963E', wood: '#7D5330', water: '#3AC0D8', uv: '#3FB950', valve: '#C93B4B' },
    alpine_orange:   { body: '#D96236', trim: '#2E343D', steel: '#C2CCD6', brass: '#D9A84E', wood: '#8F6038', water: '#40CCF0', uv: '#00E5FF', valve: '#F2B83B' }
  };
  const pal = PALETTES[colorway] || PALETTES.expedition_teal;
  const uvHex = resolveHex(accentColor, pal.uv);

  const S = scaleVal;
  const bodyW = unitWidth * S;
  const bodyH = 0.50 * S;
  const bodyD = 0.48 * S;
  const footH = 0.044 * S;
  const baseTopY = footH + bodyH;
  const cavityDepth = bodyH * 0.36;
  const cavityFloorY = baseTopY - cavityDepth;
  const lidW = bodyW * 0.98;
  const lidD = bodyD * 0.96;
  const lidThick = 0.040 * S;
  const lidHingeY = baseTopY + 0.012 * S;
  const lidHingeZ = -bodyD * 0.5 + 0.022 * S;

  const rTank = Math.min(bodyW * 0.145, 0.105 * S);
  const tankH = 0.27 * S;
  const tankX = -bodyW * 0.22;
  const tankZ = bodyD * 0.5 + rTank * 0.62;
  const tankBotY = footH + 0.095 * S;
  const tankMidY = tankBotY + tankH * 0.5;
  const tankTopY = tankBotY + tankH;

  const spigotX = bodyW * 0.22;
  const spigotY = footH + bodyH * 0.36;
  const dripTrayY = footH + 0.056 * S;
  const dripTrayZ = bodyD * 0.5 + 0.088 * S;

  const rFilter = 0.052 * S;
  const filterH = 0.24 * S;
  const filterX = -bodyW * 0.5 - rFilter - 0.022 * S;
  const rGauge = 0.036 * S;
  const smooth = clamp(roleProfile.smoothness, 2.20, 2.60, 2.40);

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, baseTopY, cavityDepth, cavityFloorY,
    lidW, lidD, lidThick, lidHingeY, lidHingeZ,
    rTank, tankH, tankX, tankZ, tankBotY, tankMidY, tankTopY,
    spigotX, spigotY, dripTrayY, dripTrayZ,
    rFilter, filterH, filterX, rGauge, smooth, hasSideFilterBank
  });

  const matBody = makeMat('mat_purifier_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_purifier_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.82, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_purifier_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_purifier_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSolarFrame = makeMat('mat_solar_frame', 'metal_hardware', {
    color: '#28303B', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
  });
  const matWood = makeMat('mat_handle_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matValve = makeMat('mat_valve_grip', 'cloth_accent', {
    color: pal.valve, roughness: 0.44, metalness: 0.04
  });
  const matGlass = makeMat('mat_chamber_glass', 'glass_clear', {
    color: '#BCEBFA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matWater = makeMat('mat_purified_water', 'emissive_core', {
    color: pal.water, roughness: 0.14, metalness: 0.08,
    emissive: pal.water, emissiveIntensity: nightMode ? 0.42 : 0.08,
    dayEmissive: pal.water, dayEmissiveIntensity: 0.08,
    nightEmissive: uvHex, nightEmissiveIntensity: 0.42,
    nightUseAccent: true
  });
  const matUvCore = makeMat('mat_uv_core', 'emissive_core', {
    color: uvHex, roughness: 0.10, metalness: 0.14,
    emissive: uvHex, emissiveIntensity: nightMode ? 1.50 : 0.22,
    dayEmissive: uvHex, dayEmissiveIntensity: 0.22,
    nightEmissive: uvHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  const matDisplayDecal = makeCanvasDecal('mat_oled_display', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E4A66';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('TDS 004 PPM', 16, 46, w - 32);
    ctx2d.fillStyle = '#56E39F';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('UV-C STERILE', 16, 78, w - 32);
    ctx2d.fillStyle = '#1A3447';
    ctx2d.fillRect(16, 92, w - 32, 18);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(18, 94, (w - 36) * 0.84, 14);
  }, {
    width: 256, height: 128, roughness: 0.20, metalness: 0.10, transparent: false,
    emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.15 : 0.28,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.28,
    nightEmissive: uvHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matSolarDecal = makeCanvasDecal('mat_solar_cells', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F223D';
    ctx2d.fillRect(0, 0, w, h);
    const cols = 6;
    const rows = 4;
    const pad = 12;
    const cw = (w - pad * 2) / cols;
    const ch = (h - pad * 2) / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = pad + c * cw + 3;
        const y = pad + r * ch + 3;
        const ww = cw - 6;
        const hh = ch - 6;
        ctx2d.fillStyle = (r + c) % 2 === 0 ? '#16345E' : '#132D52';
        ctx2d.fillRect(x, y, ww, hh);
        ctx2d.strokeStyle = '#6FA2D6';
        ctx2d.lineWidth = 1.5;
        ctx2d.strokeRect(x, y, ww, hh);
        ctx2d.fillStyle = '#9BC2E8';
        ctx2d.fillRect(x + ww * 0.32, y, 2, hh);
        ctx2d.fillRect(x + ww * 0.68, y, 2, hh);
      }
    }
    ctx2d.strokeStyle = '#C8D8E8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
  }, { width: 512, height: 384, roughness: 0.18, metalness: 0.35, transparent: false });

  const matSpecPlate = makeCanvasDecal('mat_rear_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('SOLAR-H2O MK.IV', 22, 48, w - 44);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('24V PV | 4.5 L/MIN UV-C', 22, 84, w - 44);
    ctx2d.fillStyle = '#9AA6B5';
    ctx2d.font = '15px monospace';
    ctx2d.fillText('FIELD POTABLE SYSTEM', 22, 110, w - 44);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.25, transparent: false });

  const matGaugeDecal = makeCanvasDecal('mat_pressure_gauge', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#F6F2E8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2E3540';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.72, Math.PI * 0.80, Math.PI * 1.75);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.72, Math.PI * 1.75, Math.PI * 2.15);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#1E242B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.52, cy - rad * 0.46);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#2E3540';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, cy + rad * 0.52, rad * 1.2);
  }, { width: 256, height: 256, roughness: 0.24, metalness: 0.10, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.expedition_teal;
    const uHex = rHex(applied.accentColor, p.uv);
    if (matByName.mat_purifier_body) matByName.mat_purifier_body.color.set(p.body);
    if (matByName.mat_purifier_trim) matByName.mat_purifier_trim.color.set(p.trim);
    if (matByName.mat_purifier_steel) matByName.mat_purifier_steel.color.set(p.steel);
    if (matByName.mat_purifier_brass) matByName.mat_purifier_brass.color.set(p.brass);
    if (matByName.mat_handle_wood) matByName.mat_handle_wood.color.set(p.wood);
    if (matByName.mat_valve_grip) matByName.mat_valve_grip.color.set(p.valve);
    if (matByName.mat_purified_water) {
      matByName.mat_purified_water.color.set(p.water);
      setDayEmissive(matByName.mat_purified_water, p.water, 0.08);
      setNightEmissive(matByName.mat_purified_water, uHex, 0.42);
    }
    if (matByName.mat_uv_core) {
      matByName.mat_uv_core.color.set(uHex);
      setDayEmissive(matByName.mat_uv_core, uHex, 0.22);
      setNightEmissive(matByName.mat_uv_core, uHex, 1.50);
    }
    if (matByName.mat_oled_display) {
      setDayEmissive(matByName.mat_oled_display, '#00E5FF', 0.28);
      setNightEmissive(matByName.mat_oled_display, uHex, 1.15);
    }
  });

  // --- Primary Base Housing & Rubberized Skids ---
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, 0.052 * S, L.cavityDepth, 0.020 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('purifier_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.014 * S, 2, L.smooth));
  const skidGeo = makeRoundedBox(0.068 * S, L.footH * 0.62, L.bodyD * 0.86, 0.012 * S, 2, L.smooth);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.bodyH - 0.032 * S, 0.056 * S, 0.012 * S, 2, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const skid = makeMesh(`base_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matWood);
    skid.position.set(sx * (L.bodyW * 0.5 - 0.064 * S), L.footH * 0.56, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const foot = makeMesh(`rubber_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.064 * S), L.footH * 0.5, sz * (L.bodyD * 0.5 - 0.064 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`corner_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matTrim);
      bumper.position.set(sx * (L.bodyW * 0.5 - 0.014 * S), L.footH + L.bodyH * 0.5, sz * (L.bodyD * 0.5 - 0.014 * S));
      animGroup.add(bumper);

      const rivet = makeMesh(`chassis_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.bodyW * 0.5 - 0.014 * S), L.baseTopY - 0.042 * S, sz * (L.bodyD * 0.5 + 0.015 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  skidGeo.dispose();
  bumperGeo.dispose();
  rivetGeo.dispose();

  // --- Recessed Top Filtration Cavity Internals (Visible when solar lid opens) ---
  const capGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.062 * S, 0.018 * S], [0.058 * S, 0.115 * S],
    [0.046 * S, 0.132 * S], [0.022 * S, 0.132 * S], [0.022 * S, 0.148 * S], [0, 0.148 * S]
  ], 16);
  for (const [idx, fx] of [[1, -L.bodyW * 0.20], [2, L.bodyW * 0.16]]) {
    const cap = markNamedPart(makeMesh(`internal_filter_cartridge_${idx}`, capGeo, idx === 1 ? matSteel : matBrass));
    cap.position.set(fx, L.cavityFloorY - 0.008 * S, -0.02 * S);
    animGroup.add(cap);
  }
  capGeo.dispose();

  const funnelGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.028 * S, 0.045 * S], [0.062 * S, 0.112 * S],
    [0.052 * S, 0.112 * S], [0.018 * S, 0.045 * S], [0, 0.045 * S]
  ], 16);
  const funnel = makeMesh('intake_strainer_funnel', funnelGeo, matTrim);
  funnel.position.set(-0.02 * S, L.cavityFloorY - 0.008 * S, 0.05 * S);
  animGroup.add(funnel);
  funnelGeo.dispose();

  const coilGeo = makeTaperedTube([
    [-L.bodyW * 0.20, L.cavityFloorY + 0.13 * S, -0.02 * S],
    [-L.bodyW * 0.08, L.cavityFloorY + 0.145 * S, 0.04 * S],
    [L.bodyW * 0.04, L.cavityFloorY + 0.145 * S, -0.05 * S],
    [L.bodyW * 0.16, L.cavityFloorY + 0.13 * S, -0.02 * S]
  ], 0.012 * S, 18, 8);
  const coilMesh = makeMesh('internal_manifold_tube', coilGeo, matBrass);
  animGroup.add(coilMesh);
  coilGeo.dispose();

  // --- Front-Left Clear Borosilicate Water Purification Chamber & UV-C Rod ---
  const tankCapGeo = makeLatheProfile([
    [0, 0], [L.rTank * 1.12, 0], [L.rTank * 1.16, 0.014 * S],
    [L.rTank * 1.08, 0.036 * S], [L.rTank * 0.88, 0.044 * S], [0, 0.044 * S]
  ], 20);
  const tankBotCap = markNamedPart(makeMesh('chamber_base_cap', tankCapGeo, matBrass));
  tankBotCap.position.set(L.tankX, L.tankBotY - 0.032 * S, L.tankZ);
  animGroup.add(tankBotCap);

  const tankTopCap = markNamedPart(makeMesh('chamber_top_cap', tankCapGeo, matBrass));
  tankTopCap.position.set(L.tankX, L.tankTopY + 0.032 * S, L.tankZ);
  tankTopCap.rotation.x = Math.PI;
  animGroup.add(tankTopCap);
  tankCapGeo.dispose();

  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rTank * 1.65, 0.032 * S, L.rTank * 1.55, 0.008 * S, 2, L.smooth));
  for (const [ci, cy] of [[1, L.tankBotY - 0.016 * S], [2, L.tankTopY + 0.016 * S]]) {
    const cradle = makeMesh(`chamber_bracket_${ci}`, cradleGeo, matTrim);
    cradle.position.set(L.tankX, cy, L.bodyD * 0.5 + L.rTank * 0.28);
    animGroup.add(cradle);
  }
  cradleGeo.dispose();

  const waterGeo = makeLatheProfile([
    [0, 0], [L.rTank * 0.82, 0], [L.rTank * 0.84, L.tankH * 0.82],
    [L.rTank * 0.78, L.tankH * 0.86], [0, L.tankH * 0.86]
  ], 20);
  const waterMesh = markNamedPart(makeMesh('purified_water_column', waterGeo, matWater, false));
  waterMesh.position.set(L.tankX, L.tankBotY + 0.006 * S, L.tankZ);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const uvRodGeo = makeLatheProfile([
    [0, 0], [L.rTank * 0.22, 0], [L.rTank * 0.22, L.tankH * 0.96], [0, L.tankH * 0.96]
  ], 12);
  const uvRod = markNamedPart(makeMesh('uv_sterilizer_rod', uvRodGeo, matUvCore, false));
  uvRod.position.set(L.tankX, L.tankBotY + 0.004 * S, L.tankZ);
  animGroup.add(uvRod);
  uvRodGeo.dispose();

  const glassGeo = makeLatheProfile([
    [0, 0], [L.rTank, 0], [L.rTank, L.tankH], [0, L.tankH]
  ], 24);
  const glassMesh = markNamedPart(makeMesh('purification_glass_chamber', glassGeo, matGlass, false));
  glassMesh.position.set(L.tankX, L.tankBotY, L.tankZ);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  for (const ang of [-0.95, 0.95]) {
    const gx = L.tankX + Math.sin(ang) * (L.rTank + 0.012 * S);
    const gz = L.tankZ + Math.cos(ang) * (L.rTank + 0.012 * S);
    makeStrutBetween(
      `chamber_guard_rod_${ang > 0 ? 'l' : 'r'}`,
      [gx, L.tankBotY - 0.012 * S, gz],
      [gx, L.tankTopY + 0.012 * S, gz],
      0.007 * S,
      matSteel,
      { embed: 0.012 * S, parent: animGroup }
    );
  }

  // --- Front-Right Recessed OLED Control Console & Status LED ---
  const ctrlW = L.bodyW * 0.34;
  const ctrlH = L.bodyH * 0.32;
  const ctrlGeo = makeRecessedPanel(ctrlW, ctrlH, 0.036 * S, 0.018 * S, 0.014 * S, 0.008 * S, { upAxis: '+z' });
  const ctrlMesh = markNamedPart(makeMesh('front_control_panel', ctrlGeo, matTrim));
  ctrlMesh.position.set(L.spigotX, L.footH + L.bodyH * 0.73, L.bodyD * 0.5 + 0.012 * S);
  animGroup.add(ctrlMesh);
  ctrlGeo.dispose();

  mountSurfaceDecal('oled_readout_decal', ctrlMesh, matDisplayDecal, [ctrlW - 0.044 * S, ctrlH - 0.044 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.014 * S,
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const ledGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);
  const statusLed = markNamedPart(makeMesh('uv_status_led', ledGeo, matUvCore, false));
  statusLed.position.set(L.spigotX + ctrlW * 0.38, L.footH + L.bodyH * 0.73 + ctrlH * 0.38, L.bodyD * 0.5 + 0.032 * S);
  animGroup.add(statusLed);
  ledGeo.dispose();

  // --- Brass Dispensing Spigot, Articulated Tap Lever & Drip Tray ---
  const flangeGeo = makeLatheProfile([
    [0, 0], [0.038 * S, 0], [0.038 * S, 0.016 * S], [0.022 * S, 0.024 * S], [0, 0.024 * S]
  ], 16);
  const flange = makeMesh('spigot_flange', flangeGeo, matBrass);
  flange.rotation.x = Math.PI * 0.5;
  flange.position.set(L.spigotX, L.spigotY, L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(flange);
  flangeGeo.dispose();

  const spoutGeo = makeTaperedTube([
    [L.spigotX, L.spigotY, L.bodyD * 0.5 - 0.004 * S],
    [L.spigotX, L.spigotY, L.bodyD * 0.5 + 0.072 * S],
    [L.spigotX, L.spigotY - 0.012 * S, L.bodyD * 0.5 + 0.098 * S],
    [L.spigotX, L.spigotY - 0.048 * S, L.bodyD * 0.5 + 0.104 * S]
  ], [0.016 * S, 0.015 * S, 0.013 * S, 0.011 * S], 16, 10);
  const spoutMesh = markNamedPart(makeMesh('dispensing_spout', spoutGeo, matBrass));
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.spigotX, L.spigotY + 0.022 * S, L.bodyD * 0.5 + 0.068 * S], {
    role: 'tap_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 0] }
  }));
  const leverStemGeo = makeRoundedBox(0.014 * S, 0.044 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const leverStem = makeMesh('tap_lever_stem', leverStemGeo, matSteel);
  leverStem.position.set(0, 0.020 * S, 0);
  leverPivot.add(leverStem);
  leverStemGeo.dispose();

  const leverPaddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.016 * S, 0.048 * S, 0.006 * S, 2, L.smooth));
  const leverPaddle = makeMesh('tap_lever_paddle', leverPaddleGeo, matValve);
  leverPaddle.position.set(0, 0.042 * S, 0.014 * S);
  leverPivot.add(leverPaddle);
  leverPaddleGeo.dispose();

  const trayGeo = makeRecessedPanel(0.18 * S, 0.036 * S, 0.17 * S, 0.016 * S, 0.018 * S, 0.008 * S, { upAxis: '+y' });
  const dripTray = markNamedPart(makeMesh('front_drip_tray', trayGeo, matTrim));
  dripTray.position.set(L.spigotX, L.dripTrayY, L.dripTrayZ);
  animGroup.add(dripTray);
  trayGeo.dispose();

  const grateGeo = makeRoundedBox(0.135 * S, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  for (const gz of [-0.042 * S, -0.014 * S, 0.014 * S, 0.042 * S]) {
    const bar = makeMesh(`drip_grate_bar_${gz > 0 ? 'f' : 'b'}_${Math.round(Math.abs(gz * 1000))}`, grateGeo, matSteel);
    bar.position.set(L.spigotX, L.dripTrayY + 0.014 * S, L.dripTrayZ + gz);
    animGroup.add(bar);
  }
  grateGeo.dispose();

  // --- Hinged Folding Photovoltaic Solar Lid (`lid_pivot` -> `lid_open_offset`) ---
  const hingeBarrelGeo = makeLatheProfile([
    [0, -0.042 * S], [0.018 * S, -0.042 * S], [0.018 * S, 0.042 * S], [0, 0.042 * S]
  ], 14);
  for (const [hi, hx] of [[1, -L.bodyW * 0.30], [2, L.bodyW * 0.30]]) {
    const barrel = makeMesh(`rear_hinge_barrel_${hi}`, hingeBarrelGeo, matSteel);
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(barrel);
  }
  hingeBarrelGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: solarTilt
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-solarTilt * 1.32, 0, 0] });

  const lidCenterZ = L.lidD * 0.5 - 0.014 * S;
  const lidGeo = makeRecessedPanel(L.lidW, L.lidThick, L.lidD, 0.032 * S, 0.014 * S, 0.010 * S, { upAxis: '+y' });
  const lidFrame = markNamedPart(makeMesh('solar_lid_frame', lidGeo, matSolarFrame));
  lidFrame.position.set(0, L.lidThick * 0.5, lidCenterZ);
  lidOffset.add(lidFrame);
  lidGeo.dispose();

  mountSurfaceDecal('solar_pv_array_decal', lidFrame, matSolarDecal, [L.lidW - 0.074 * S, L.lidD - 0.074 * S], {
    face: '+y',
    insideRecess: true,
    recessDepth: 0.014 * S,
    surfaceOffset: 0.002 * S,
    parent: lidOffset
  });

  const solarGlassGeo = makeRoundedBox(L.lidW - 0.068 * S, 0.006 * S, L.lidD - 0.068 * S, 0.002 * S, 1, 2.2);
  const solarGlass = makeMesh('solar_cover_glass', solarGlassGeo, matGlass, false);
  solarGlass.position.set(0, L.lidThick - 0.004 * S, lidCenterZ);
  lidOffset.add(solarGlass);
  solarGlassGeo.dispose();

  const baffleGeo = makeRoundedBox(L.lidW * 0.80, 0.008 * S, L.lidD * 0.74, 0.003 * S, 1, 2.4);
  const baffle = makeMesh('solar_lid_underside_baffle', baffleGeo, matSteel);
  baffle.position.set(0, -0.004 * S, lidCenterZ);
  lidOffset.add(baffle);
  baffleGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.024 * S, 0.007 * S, 2, L.smooth));
  const lidLatch = makeMesh('solar_lid_front_latch', latchGeo, matBrass);
  lidLatch.position.set(0, -0.008 * S, L.lidD - 0.006 * S);
  lidOffset.add(lidLatch);
  latchGeo.dispose();

  // Telescoping Lid Tilt-Stay Strut on +X Flank
  const stayBossGeo = makeRoundedBox(0.022 * S, 0.036 * S, 0.036 * S, 0.006 * S, 1, 2.4);
  const stayBoss = makeMesh('lid_stay_mount_boss', stayBossGeo, matTrim);
  stayBoss.position.set(L.bodyW * 0.5 + 0.006 * S, L.footH + L.bodyH * 0.68, -L.bodyD * 0.06);
  animGroup.add(stayBoss);
  stayBossGeo.dispose();

  buildTelescopingPiston(
    'solar_lid_stay',
    animGroup,
    [L.bodyW * 0.5 + 0.018 * S, L.footH + L.bodyH * 0.68, -L.bodyD * 0.06],
    lidOffset,
    [L.lidW * 0.5 + 0.014 * S, L.lidThick * 0.45, L.lidD * 0.44],
    [0.011 * S, 0.006 * S],
    { cylinder: matTrim, rod: matSteel },
    { embed: 0.008 * S, maxExtensionMeters: 0.48 * S }
  );

  // --- Back-3/4 Polish: Inverter Hatch, Louvers, Spec Plate & Intake Valve ---
  const hatchW = L.bodyW * 0.56;
  const hatchH = L.bodyH * 0.46;
  const hatchGeo = makeRecessedPanel(hatchW, hatchH, 0.034 * S, 0.018 * S, 0.012 * S, 0.008 * S, { upAxis: '-z' });
  const rearHatch = markNamedPart(makeMesh('rear_inverter_hatch', hatchGeo, matTrim));
  rearHatch.position.set(0, L.footH + L.bodyH * 0.56, -L.bodyD * 0.5 - 0.011 * S);
  animGroup.add(rearHatch);
  hatchGeo.dispose();

  mountSurfaceDecal('rear_spec_plate_decal', rearHatch, matSpecPlate, [hatchW * 0.48, hatchH * 0.56], {
    face: '-z',
    offsetUV: [hatchW * 0.18, 0],
    insideRecess: true,
    recessDepth: 0.012 * S,
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const louverGeo = makeRoundedBox(hatchW * 0.34, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.2);
  for (const [li, ly] of [[1, -0.044 * S], [2, 0], [3, 0.044 * S]]) {
    const slat = makeMesh(`rear_vent_louver_${li}`, louverGeo, matSteel);
    slat.position.set(-hatchW * 0.22, L.footH + L.bodyH * 0.56 + ly, -L.bodyD * 0.5 - 0.020 * S);
    slat.rotation.x = 0.32;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  const powerCableGeo = makeTaperedTube([
    [L.bodyW * 0.16, L.footH + L.bodyH * 0.74, -L.bodyD * 0.5 - 0.018 * S],
    [L.bodyW * 0.18, L.baseTopY - 0.02 * S, -L.bodyD * 0.5 - 0.038 * S],
    [L.bodyW * 0.18, L.lidHingeY, L.lidHingeZ - 0.012 * S]
  ], 0.010 * S, 14, 8);
  const powerCable = makeMesh('solar_power_conduit', powerCableGeo, matTrim);
  animGroup.add(powerCable);
  powerCableGeo.dispose();

  const intakeBarbGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.026 * S, 0.018 * S], [0.015 * S, 0.022 * S],
    [0.018 * S, 0.038 * S], [0.013 * S, 0.052 * S], [0, 0.052 * S]
  ], 14);
  const intakeBarb = markNamedPart(makeMesh('rear_intake_barb', intakeBarbGeo, matBrass));
  intakeBarb.rotation.x = -Math.PI * 0.5;
  intakeBarb.position.set(-L.bodyW * 0.24, L.footH + 0.11 * S, -L.bodyD * 0.5 + 0.008 * S);
  animGroup.add(intakeBarb);
  intakeBarbGeo.dispose();

  // --- Left Side (+X) Wooden-Grip Carry Handle ---
  const handleGripGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.19 * S, 0.010 * S, 2, L.smooth);
  const handleL = markNamedPart(makeMesh('carry_handle_l', handleGripGeo, matWood));
  handleL.position.set(L.bodyW * 0.5 + 0.048 * S, L.footH + L.bodyH * 0.46, 0);
  animGroup.add(handleL);
  for (const sz of [-1, 1]) {
    makeStrutBetween(
      `carry_handle_l_arm_${sz > 0 ? 'f' : 'b'}`,
      [L.bodyW * 0.5 - 0.010 * S, L.footH + L.bodyH * 0.46, sz * 0.082 * S],
      [L.bodyW * 0.5 + 0.048 * S, L.footH + L.bodyH * 0.46, sz * 0.082 * S],
      0.010 * S,
      matSteel,
      { embed: 0.010 * S, parent: animGroup }
    );
  }

  // --- Right Side (-X): Conditional Side Filter Bank vs. Clean Carry Handle ---
  if (hasSideFilterBank) {
    const fZ1 = -L.rFilter - 0.018 * S;
    const fZ2 = L.rFilter + 0.018 * S;
    const fBotY = L.footH + 0.10 * S;

    const canisterGeo = makeLatheProfile([
      [0, 0], [L.rFilter * 0.84, 0], [L.rFilter, 0.018 * S],
      [L.rFilter, L.filterH - 0.024 * S], [L.rFilter * 1.08, L.filterH - 0.018 * S],
      [L.rFilter * 1.08, L.filterH], [0, L.filterH]
    ], 18);

    for (const [fi, fz] of [[1, fZ1], [2, fZ2]]) {
      const canister = markNamedPart(makeMesh(`side_prefilter_canister_${fi}`, canisterGeo, matSteel));
      canister.position.set(L.filterX, fBotY, fz);
      animGroup.add(canister);

      makeStrutBetween(
        `filter_clamp_upper_${fi}`,
        [-L.bodyW * 0.5 + 0.012 * S, fBotY + L.filterH * 0.78, fz],
        [L.filterX, fBotY + L.filterH * 0.78, fz],
        0.012 * S,
        matTrim,
        { embed: 0.012 * S, parent: animGroup }
      );
      makeStrutBetween(
        `filter_clamp_lower_${fi}`,
        [-L.bodyW * 0.5 + 0.012 * S, fBotY + L.filterH * 0.22, fz],
        [L.filterX, fBotY + L.filterH * 0.22, fz],
        0.012 * S,
        matTrim,
        { embed: 0.012 * S, parent: animGroup }
      );
    }
    canisterGeo.dispose();

    const sidePipeGeo = makeTaperedTube([
      [L.filterX, fBotY + L.filterH - 0.006 * S, fZ1],
      [L.filterX, fBotY + L.filterH + 0.036 * S, fZ1],
      [L.filterX, fBotY + L.filterH + 0.036 * S, fZ2],
      [L.filterX, fBotY + L.filterH - 0.006 * S, fZ2]
    ], 0.013 * S, 18, 8);
    const sidePipe = makeMesh('side_filter_manifold_pipe', sidePipeGeo, matBrass);
    animGroup.add(sidePipe);
    sidePipeGeo.dispose();

    makeStrutBetween(
      'side_manifold_feed',
      [L.filterX, fBotY + L.filterH + 0.036 * S, 0],
      [-L.bodyW * 0.5 + 0.018 * S, fBotY + L.filterH + 0.036 * S, 0],
      0.014 * S,
      matBrass,
      { embed: 0.010 * S, parent: animGroup }
    );

    const gaugeGeo = makeLatheProfile([
      [0, -0.014 * S], [L.rGauge, -0.014 * S], [L.rGauge * 1.05, 0],
      [L.rGauge, 0.014 * S], [0, 0.014 * S]
    ], 20);
    const gaugeBody = markNamedPart(makeMesh('side_pressure_gauge', gaugeGeo, matBrass));
    gaugeBody.rotation.x = Math.PI * 0.5;
    gaugeBody.position.set(L.filterX, fBotY + L.filterH + 0.076 * S, fZ2);
    animGroup.add(gaugeBody);
    gaugeGeo.dispose();

    makeStrutBetween(
      'gauge_stem',
      [L.filterX, fBotY + L.filterH + 0.032 * S, fZ2],
      [L.filterX, fBotY + L.filterH + 0.056 * S, fZ2],
      0.009 * S,
      matBrass,
      { embed: 0.008 * S, parent: animGroup }
    );

    mountSurfaceDecal('pressure_gauge_dial', gaugeBody, matGaugeDecal, [L.rGauge * 1.78, L.rGauge * 1.78], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });
  } else {
    const handleR = markNamedPart(makeMesh('carry_handle_r', handleGripGeo, matWood));
    handleR.position.set(-L.bodyW * 0.5 - 0.048 * S, L.footH + L.bodyH * 0.46, 0);
    animGroup.add(handleR);
    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `carry_handle_r_arm_${sz > 0 ? 'f' : 'b'}`,
        [-L.bodyW * 0.5 + 0.010 * S, L.footH + L.bodyH * 0.46, sz * 0.082 * S],
        [-L.bodyW * 0.5 - 0.048 * S, L.footH + L.bodyH * 0.46, sz * 0.082 * S],
        0.010 * S,
        matSteel,
        { embed: 0.010 * S, parent: animGroup }
      );
    }
  }
  handleGripGeo.dispose();

  // --- Sockets & Analytical Colliders ---
  addSocket('cup_slot', animGroup, [L.spigotX, L.dripTrayY + 0.022 * S, L.dripTrayZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.006 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('pipe_intake', animGroup, [-L.bodyW * 0.24, L.footH + 0.11 * S, -L.bodyD * 0.5 - 0.044 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_purifier_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_solar_lid',
    type: 'box',
    parentNode: lidOffset,
    layer: 'mechanism'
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