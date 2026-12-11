// Asset: portable_sun_charger | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Hinged Solar Array + Folding Wings

export const meta = {
  id: 'portable_sun_charger',
  name: 'Portable Sun Charger',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'power_source', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'solar', 'charger', 'powerbank', 'energy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed top wireless charging bay for phones, camp lanterns, or battery pickups',
    top_stack: 'Top surface of the hinged solar array panel when closed for stacking small camp gear',
    slot_1: 'Front USB/DC output port dock for connecting power cables or portable camp tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'trail_orange',
      options: ['trail_orange', 'forest_ranger', 'arctic_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    unitWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.74,
      min: 0.56,
      max: 0.96,
      step: 0.04
    },
    hasSideWings: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Trail Orange Solar Station',
      values: { colorway: 'trail_orange', accentColor: '', unitWidth: 0.74, hasSideWings: true, openAmount: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Folded Field Bank',
      values: { colorway: 'arctic_slate', accentColor: '', unitWidth: 0.56, hasSideWings: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Expedition Tri-Panel Array',
      values: { colorway: 'forest_ranger', accentColor: '', unitWidth: 0.96, hasSideWings: true, openAmount: 0.80, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Camp Lantern Mode',
      values: { colorway: 'arctic_slate', accentColor: '#00E5FF', unitWidth: 0.78, hasSideWings: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Single-Panel Ranger',
      values: { colorway: 'forest_ranger', accentColor: '#FF9E2C', unitWidth: 0.86, hasSideWings: false, openAmount: 0.70, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camping_led_lantern',
    'insulated_trail_thermos',
    'portable_camp_stove',
    'rugged_first_aid_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['trail_orange', 'forest_ranger', 'arctic_slate'], 'trail_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const unitWidth = clamp(options.unitWidth, 0.56, 0.96, 0.74);
  const hasSideWings = options.hasSideWings !== undefined ? Boolean(options.hasSideWings) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, unitWidth, hasSideWings, openAmount, nightMode, scale: scaleVal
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
    trail_orange:  { body: '#DF6A28', rubber: '#2B3038', metal: '#B2BECB', brass: '#D4A24C', fabric: '#8F5B32', glow: '#FF9E2C' },
    forest_ranger: { body: '#3B7A57', rubber: '#262D2A', metal: '#A6B4BE', brass: '#CFA049', fabric: '#6E5034', glow: '#56E37A' },
    arctic_slate:  { body: '#4C6278', rubber: '#252B33', metal: '#C2CDD8', brass: '#D4A24C', fabric: '#465260', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.trail_orange;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = unitWidth * S;
  const baseH = 0.24 * S;
  const baseD = 0.48 * S;
  const footH = 0.030 * S;
  const lidThick = 0.042 * S;
  const wingThick = 0.028 * S;
  const wingW = baseW * 0.44;
  const wingD = baseD * 0.92;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5 + 0.012 * S;
  const bayFloorY = footH + baseH * 0.44;
  const rHinge = 0.017 * S;
  const rCell = 0.032 * S;
  const rBtn = 0.022 * S;
  const L = strictLayout({
    S, baseW, baseH, baseD, footH, lidThick, wingThick, wingW, wingD,
    lidHingeY, lidHingeZ, bayFloorY, rHinge, rCell, rBtn
  });

  const matBody = makeMat('mat_charger_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_charger_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microKind: 'rubber', weathering: 'subtle'
  });
  const matMetal = makeMat('mat_charger_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_charger_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFabric = makeMat('mat_charger_fabric', 'cloth_accent', {
    color: pal.fabric, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matSolarBacking = makeMat('mat_charger_solar_glass', 'glass_clear', {
    color: '#142D59', roughness: 0.12, metalness: 0.30, clearcoat: 0.7, clearcoatRoughness: 0.12
  });
  const matGlow = makeMat('mat_charger_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const drawSolarArray = (ctx2d, w, h, cols, rows) => {
    ctx2d.fillStyle = '#0F2244';
    ctx2d.fillRect(0, 0, w, h);
    const pad = 10;
    const cellW = (w - pad * 2) / cols;
    const cellH = (h - pad * 2) / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = pad + c * cellW + 3;
        const y = pad + r * cellH + 3;
        const cw = cellW - 6;
        const ch = cellH - 6;
        const grad = ctx2d.createLinearGradient(x, y, x + cw, y + ch);
        grad.addColorStop(0, '#1B4385');
        grad.addColorStop(0.5, '#133163');
        grad.addColorStop(1, '#1E4C96');
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(x, y, cw, ch);
        ctx2d.strokeStyle = 'rgba(180, 215, 255, 0.28)';
        ctx2d.lineWidth = 1.5;
        for (let k = 1; k <= 3; k++) {
          const ly = y + (ch * k) / 4;
          ctx2d.beginPath();
          ctx2d.moveTo(x, ly);
          ctx2d.lineTo(x + cw, ly);
          ctx2d.stroke();
        }
        ctx2d.fillStyle = '#CFDCE8';
        ctx2d.fillRect(x + cw * 0.28, y, 2, ch);
        ctx2d.fillRect(x + cw * 0.72, y, 2, ch);
        ctx2d.fillStyle = '#E6EEF6';
        const d = 5;
        for (const [cx, cy] of [[x, y], [x + cw, y], [x, y + ch], [x + cw, y + ch]]) {
          ctx2d.beginPath();
          ctx2d.moveTo(cx, cy - d);
          ctx2d.lineTo(cx + d, cy);
          ctx2d.lineTo(cx, cy + d);
          ctx2d.lineTo(cx - d, cy);
          ctx2d.closePath();
          ctx2d.fill();
        }
      }
    }
    ctx2d.strokeStyle = '#9FB4C9';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
  };

  const matSolarMainDecal = makeCanvasDecal('mat_solar_main_decal', (ctx2d, w, h) => {
    drawSolarArray(ctx2d, w, h, 6, 4);
  }, { width: 512, height: 384, roughness: 0.14, metalness: 0.24, transparent: false });

  const matSolarWingDecal = makeCanvasDecal('mat_solar_wing_decal', (ctx2d, w, h) => {
    drawSolarArray(ctx2d, w, h, 3, 4);
  }, { width: 256, height: 384, roughness: 0.14, metalness: 0.24, transparent: false });

  const matLcdDecal = makeCanvasDecal('mat_charger_lcd', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1724';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B4C6F';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFB547';
    ctx2d.beginPath();
    ctx2d.arc(46, 44, 14, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#6CE5FF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('SOLAR 65W', 74, 52, w - 92);
    ctx2d.fillStyle = '#9FE870';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('BAT 92%', 26, 108, w - 140);
    for (let i = 0; i < 5; i++) {
      ctx2d.fillStyle = i < 4 ? '#56E37A' : '#243B32';
      ctx2d.fillRect(w - 118 + i * 20, 74, 14, 36);
    }
  }, {
    width: 384, height: 144, roughness: 0.16, metalness: 0.08, transparent: false,
    emissive: '#38B8E0', emissiveIntensity: nightMode ? 0.95 : 0.22,
    dayEmissive: '#38B8E0', dayEmissiveIntensity: 0.22,
    nightEmissive: '#4CE0FF', nightEmissiveIntensity: 0.95
  });

  const matQiDecal = makeCanvasDecal('mat_charger_qi_pad', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#222830';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.20, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SUN QI', cx, cy + 10, w * 0.55);
  }, { width: 256, height: 256, roughness: 0.55, metalness: 0.12, clipCircle: true });

  const matSpecDecal = makeCanvasDecal('mat_charger_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8FA0B2';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6EEF6';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('SUN-CHARGER IP67', 22, 46, w - 44);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('240Wh LiFePO4  12V/5V', 22, 82, w - 44);
  }, { width: 320, height: 112, roughness: 0.34, metalness: 0.35, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.trail_orange;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_charger_body) matByName.mat_charger_body.color.set(p.body);
    if (matByName.mat_charger_rubber) matByName.mat_charger_rubber.color.set(p.rubber);
    if (matByName.mat_charger_metal) matByName.mat_charger_metal.color.set(p.metal);
    if (matByName.mat_charger_brass) matByName.mat_charger_brass.color.set(p.brass);
    if (matByName.mat_charger_fabric) matByName.mat_charger_fabric.color.set(p.fabric);
    if (matByName.mat_charger_glow) {
      matByName.mat_charger_glow.color.set(gHex);
      setDayEmissive(matByName.mat_charger_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_charger_glow, gHex, 1.45);
    }
    if (matByName.mat_charger_lcd) {
      setDayEmissive(matByName.mat_charger_lcd, '#38B8E0', 0.22);
      setNightEmissive(matByName.mat_charger_lcd, '#4CE0FF', 0.95);
    }
  });

  // 1. Primary Rugged Base Housing (hollow upward-opening charging tray)
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.048 * S, L.baseH * 0.56, 0.018 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('charger_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Lower skid chassis plate (stepped inset to prevent coplanar Z-fighting)
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.024 * S, 0.024 * S, L.baseD - 0.024 * S, 0.008 * S, 1, 2.4));
  const skidMesh = makeMesh('charger_skid_plate', skidGeo, matRubber);
  skidMesh.position.set(0, L.footH + 0.004 * S, 0);
  animGroup.add(skidMesh);
  skidGeo.dispose();

  // 4 Rubberized Corner Feet, Corner Armor Bumpers, & Domed Brass Bolts
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH + 0.010 * S, 0.115 * S, 0.014 * S, 1, 2.5));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.baseH * 0.88, 0.068 * S, 0.016 * S, 2, 2.3));
  const boltGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`charger_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.056 * S), (L.footH + 0.010 * S) * 0.5, sz * (L.baseD * 0.5 - 0.056 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`charger_bumper_${tag}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.018 * S), L.footH + L.baseH * 0.50, sz * (L.baseD * 0.5 - 0.018 * S));
      animGroup.add(bumper);

      const bolt = makeMesh(`charger_bolt_${tag}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.82, sz * (L.baseD * 0.5 + 0.014 * S));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose(); bumperGeo.dispose(); boltGeo.dispose();

  // 2. Interior Charging Bay Details (Wireless Pad + LiFePO4 Cell Modules + Core Pivot)
  const bayMatGeo = makeRoundedBox(L.baseW - 0.125 * S, 0.016 * S, L.baseD - 0.125 * S, 0.008 * S, 1, 2.4);
  const bayMatMesh = markNamedPart(makeMesh('charger_bay_mat', bayMatGeo, matRubber));
  bayMatMesh.position.set(0, L.bayFloorY + 0.008 * S, 0);
  animGroup.add(bayMatMesh);
  bayMatGeo.dispose();

  const qiPadRadius = Math.min(L.baseW * 0.22, L.baseD * 0.25);
  const qiPadGeo = makeLatheProfile([
    [0, 0], [qiPadRadius, 0], [qiPadRadius, 0.010 * S], [qiPadRadius * 0.92, 0.015 * S], [0, 0.015 * S]
  ], 18);
  const qiPadMesh = makeMesh('charger_qi_pad', qiPadGeo, matMetal);
  qiPadMesh.position.set(-L.baseW * 0.12, L.bayFloorY + 0.012 * S, 0.025 * S);
  animGroup.add(qiPadMesh);
  qiPadGeo.dispose();

  mountSurfaceDecal('charger_qi_decal', qiPadMesh, matQiDecal, [qiPadRadius * 1.72, qiPadRadius * 1.72], {
    face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const cellGeo = makeLatheProfile([
    [0, -0.075 * S], [L.rCell * 0.92, -0.075 * S], [L.rCell, -0.065 * S],
    [L.rCell, 0.065 * S], [L.rCell * 0.92, 0.075 * S], [0, 0.075 * S]
  ], 14);
  for (const [ci, cx] of [[1, L.baseW * 0.19], [2, L.baseW * 0.29]]) {
    const cell = makeMesh(`charger_cell_${ci}`, cellGeo, matMetal);
    cell.rotation.x = Math.PI * 0.5;
    cell.position.set(cx, L.bayFloorY + L.rCell + 0.010 * S, -0.03 * S);
    animGroup.add(cell);
  }
  cellGeo.dispose();

  const busbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.014 * S, 0.032 * S, 0.004 * S, 1, 2.6));
  const busbar = makeMesh('charger_cell_busbar', busbarGeo, matBrass);
  busbar.position.set(L.baseW * 0.24, L.bayFloorY + L.rCell * 2.0 + 0.006 * S, -0.03 * S);
  animGroup.add(busbar);
  busbarGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.baseW * 0.24, L.bayFloorY + 0.042 * S, 0.105 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));
  const coreBarGeo = makeRoundedBox(0.12 * S, 0.022 * S, 0.028 * S, 0.008 * S, 1, 2.3);
  const coreBar = makeMesh('charger_core_indicator', coreBarGeo, matGlow, false);
  corePivot.add(coreBar);
  coreBarGeo.dispose();

  // 3. Front Recessed Control Console (+Z face): LCD, Power Button, Output Ports, Lantern Bar
  const panelW = L.baseW * 0.72;
  const panelH = L.baseH * 0.56;
  const panelD = 0.030 * S;
  const frontPanelGeo = makeRecessedPanel(panelW, panelH, panelD, 0.016 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' });
  const frontPanel = markNamedPart(makeMesh('charger_front_panel', frontPanelGeo, matMetal));
  frontPanel.position.set(0, L.footH + L.baseH * 0.44, L.baseD * 0.5 + 0.006 * S);
  animGroup.add(frontPanel);
  frontPanelGeo.dispose();

  const lcdW = panelW * 0.46;
  const lcdH = panelH * 0.62;
  const lcdBackGeo = makeRoundedBox(lcdW, lcdH, 0.010 * S, 0.003 * S, 1, 2.8);
  const lcdBack = makeMesh('charger_lcd_screen', lcdBackGeo, matRubber);
  lcdBack.position.set(-panelW * 0.18, L.footH + L.baseH * 0.44, L.baseD * 0.5 + 0.012 * S);
  animGroup.add(lcdBack);
  lcdBackGeo.dispose();

  mountSurfaceDecal('charger_lcd_decal', lcdBack, matLcdDecal, [lcdW * 0.94, lcdH * 0.90], {
    face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const btnHousingGeo = makeLatheProfile([
    [0, 0], [L.rBtn * 1.15, 0], [L.rBtn * 1.15, 0.014 * S], [L.rBtn * 0.92, 0.018 * S], [0, 0.018 * S]
  ], 14);
  const btnHousing = makeMesh('charger_power_bezel', btnHousingGeo, matRubber);
  btnHousing.rotation.x = Math.PI * 0.5;
  btnHousing.position.set(panelW * 0.16, L.footH + L.baseH * 0.49, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(btnHousing);
  btnHousingGeo.dispose();

  const btnRing = makeMesh('charger_power_glow', new THREE.TorusGeometry(L.rBtn * 0.72, 0.0045 * S, 8, 16), matGlow, false);
  btnRing.position.set(panelW * 0.16, L.footH + L.baseH * 0.49, L.baseD * 0.5 + 0.026 * S);
  animGroup.add(btnRing);

  const portGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.016 * S, 0.004 * S, 1, 2.8));
  for (const [pi, px, py] of [
    [1, panelW * 0.34, L.footH + L.baseH * 0.54],
    [2, panelW * 0.34, L.footH + L.baseH * 0.34],
    [3, panelW * 0.16, L.footH + L.baseH * 0.33]
  ]) {
    const port = makeMesh(`charger_port_${pi}`, portGeo, pi === 3 ? matBrass : matRubber);
    port.position.set(px, py, L.baseD * 0.5 + 0.014 * S);
    animGroup.add(port);
  }
  portGeo.dispose();

  // Front-top Camp Lantern LED Bar + Protective Guard
  const lanternGeo = makeRoundedBox(panelW * 0.68, 0.024 * S, 0.020 * S, 0.008 * S, 1, 2.3);
  const lanternBar = markNamedPart(makeMesh('charger_lantern_bar', lanternGeo, matGlow, false));
  lanternBar.position.set(0, L.footH + L.baseH * 0.84, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(lanternBar);
  lanternGeo.dispose();

  // 4. Side Carry Handles, Intake Louvers & Asymmetric Carabiner Detail
  const ventGeoL = makeRecessedPanel(0.024 * S, L.baseH * 0.36, L.baseD * 0.42, 0.012 * S, 0.012 * S, 0.005 * S, { upAxis: '+x' });
  const ventL = makeMesh('charger_vent_l', ventGeoL, matRubber);
  ventL.position.set(L.baseW * 0.5 + 0.004 * S, L.footH + L.baseH * 0.42, 0);
  animGroup.add(ventL);
  ventGeoL.dispose();

  const ventGeoR = makeRecessedPanel(0.024 * S, L.baseH * 0.36, L.baseD * 0.42, 0.012 * S, 0.012 * S, 0.005 * S, { upAxis: '-x' });
  const ventR = makeMesh('charger_vent_r', ventGeoR, matRubber);
  ventR.position.set(-L.baseW * 0.5 - 0.004 * S, L.footH + L.baseH * 0.42, 0);
  animGroup.add(ventR);
  ventGeoR.dispose();

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const hX = sx * (L.baseW * 0.5 + 0.056 * S);
    const hY = L.footH + L.baseH * 0.66;
    const handlePts = [
      [sx * (L.baseW * 0.5 - 0.012 * S), hY, -L.baseD * 0.26],
      [hX, hY, -L.baseD * 0.22],
      [hX, hY, L.baseD * 0.22],
      [sx * (L.baseW * 0.5 - 0.012 * S), hY, L.baseD * 0.26]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.013 * S, 16, 8, { profile: 'round', capEnds: true });
    const handleMesh = markNamedPart(makeMesh(`charger_handle_${sideTag}`, handleGeo, matMetal));
    animGroup.add(handleMesh);
    handleGeo.dispose();
  }

  // Asymmetric woven paracord wrap on right handle + brass carabiner loop on left
  const wrapGeo = makeRoundedBox(0.034 * S, 0.034 * S, L.baseD * 0.24, 0.010 * S, 1, 2.3);
  const gripWrap = makeMesh('charger_handle_wrap_r', wrapGeo, matFabric);
  gripWrap.position.set(-(L.baseW * 0.5 + 0.056 * S), L.footH + L.baseH * 0.66, 0);
  animGroup.add(gripWrap);
  wrapGeo.dispose();

  const carabiner = makeMesh('charger_carabiner_l', new THREE.TorusGeometry(0.034 * S, 0.0075 * S, 8, 16), matBrass);
  carabiner.rotation.set(0.25, Math.PI * 0.42, 0.15);
  carabiner.position.set(L.baseW * 0.5 + 0.056 * S, L.footH + L.baseH * 0.52, L.baseD * 0.14);
  animGroup.add(carabiner);

  // 5. Rear Detail (-Z face): Heatsink Fins, Spec Nameplate, & Twin Rear Hinges
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.56, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.8));
  for (let fi = 0; fi < 4; fi++) {
    const fin = makeMesh(`charger_heatsink_${fi + 1}`, finGeo, matMetal);
    fin.position.set(0, L.footH + L.baseH * (0.24 + fi * 0.14), -(L.baseD * 0.5 + 0.008 * S));
    animGroup.add(fin);
  }
  finGeo.dispose();

  const specPlateGeo = makeRoundedBox(L.baseW * 0.34, 0.052 * S, 0.010 * S, 0.003 * S, 1, 2.8);
  const specPlate = makeMesh('charger_rear_plate', specPlateGeo, matMetal);
  specPlate.position.set(0, L.footH + L.baseH * 0.80, -(L.baseD * 0.5 + 0.006 * S));
  animGroup.add(specPlate);
  specPlateGeo.dispose();

  mountSurfaceDecal('charger_spec_decal', specPlate, matSpecDecal, [L.baseW * 0.31, 0.044 * S], {
    face: '-z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.042 * S], [L.rHinge, -0.042 * S], [L.rHinge, 0.042 * S], [0, 0.042 * S]
  ], 12);
  for (const [hTag, hx] of [['l', L.baseW * 0.30], ['r', -L.baseW * 0.30]]) {
    const knuckle = makeMesh(`charger_hinge_${hTag}`, hingeKnuckleGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // 6. Hinged Main Solar Array Lid (lid_pivot at upper-rear rim, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOpenRad = openAmount * 1.15;
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-lidOpenRad, 0, 0] });

  const lidFrameGeo = makeRecessedPanel(L.baseW, L.lidThick, L.baseD, 0.032 * S, L.lidThick * 0.44, 0.012 * S, { upAxis: '+y' });
  const lidFrame = markNamedPart(makeMesh('solar_lid_frame', lidFrameGeo, matMetal));
  lidFrame.position.set(0, L.lidThick * 0.5, L.baseD * 0.5 - 0.012 * S);
  lidOffset.add(lidFrame);
  lidFrameGeo.dispose();

  const mainCellW = L.baseW - 0.072 * S;
  const mainCellD = L.baseD - 0.072 * S;
  const mainCellGeo = makeRoundedBox(mainCellW, 0.012 * S, mainCellD, 0.004 * S, 1, 2.8);
  const mainCell = markNamedPart(makeMesh('solar_main_panel', mainCellGeo, matSolarBacking));
  mainCell.position.set(0, L.lidThick * 0.70, L.baseD * 0.5 - 0.012 * S);
  lidOffset.add(mainCell);
  mainCellGeo.dispose();

  mountSurfaceDecal('solar_main_decal', mainCell, matSolarMainDecal, [mainCellW * 0.96, mainCellD * 0.96], {
    face: '+y', surfaceOffset: 0.004 * S, parent: lidOffset
  });

  // Lid Underside Cable Organizer Pad & Front Latch Clasp
  const underPadGeo = makeRoundedBox(L.baseW * 0.68, 0.010 * S, L.baseD * 0.58, 0.004 * S, 1, 2.4);
  const underPad = makeMesh('solar_lid_underpad', underPadGeo, matRubber);
  underPad.position.set(0, 0.004 * S, L.baseD * 0.5 - 0.012 * S);
  lidOffset.add(underPad);
  underPadGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.044 * S, 0.026 * S, 0.008 * S, 1, 2.6));
  const latch = markNamedPart(makeMesh('solar_lid_latch', latchGeo, matBrass));
  latch.position.set(0, L.lidThick * 0.35, L.baseD - 0.004 * S);
  lidOffset.add(latch);
  latchGeo.dispose();

  // Optional Rear Telescoping Lid Stay Strut when open
  if (openAmount > 0.08) {
    const stayTopZ = L.baseD * 0.34;
    const stayTopY = Math.sin(lidOpenRad) * stayTopZ;
    const stayTopWorldZ = L.lidHingeZ + Math.cos(lidOpenRad) * stayTopZ;
    makeStrutBetween(
      'charger_lid_stay_l',
      [L.baseW * 0.38, L.bayFloorY + 0.025 * S, L.lidHingeZ + L.baseD * 0.42],
      [L.baseW * 0.38, L.lidHingeY + stayTopY, stayTopWorldZ],
      0.009 * S,
      matBrass,
      { embed: 0.014 * S, parent: animGroup }
    );
  }

  // 7. Foldable Side Solar Wings (structure knob: hasSideWings)
  if (hasSideWings) {
    const wingFoldRad = (1 - openAmount) * Math.PI;
    const wingFrameGeo = makeRecessedPanel(L.wingW, L.wingThick, L.wingD, 0.022 * S, L.wingThick * 0.42, 0.008 * S, { upAxis: '+y' });
    const wingCellGeo = makeRoundedBox(L.wingW - 0.052 * S, 0.010 * S, L.wingD - 0.052 * S, 0.003 * S, 1, 2.8);
    const wingBackGeo = makeRoundedBox(L.wingW * 0.72, 0.008 * S, L.wingD * 0.72, 0.004 * S, 1, 2.4);
    const wingHingeGeo = makeLatheProfile([
      [0, -0.028 * S], [0.010 * S, -0.028 * S], [0.010 * S, 0.028 * S], [0, 0.028 * S]
    ], 10);

    for (const [wTag, sx] of [['l', 1], ['r', -1]]) {
      const wPivot = markNamedPart(mountPivotAtLocal(`wing_${wTag}_pivot`, lidOffset, [
        sx * (L.baseW * 0.5), L.lidThick, L.baseD * 0.5 - 0.012 * S
      ], {
        role: 'wing_fold',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: sx > 0 ? [0, 180] : [-180, 0] },
        defaultOpenRatio: openAmount
      }));

      const wOffset = makeOffsetGroup(wPivot, `wing_${wTag}_offset`, { rot: [0, 0, sx * wingFoldRad] });

      const wFrame = markNamedPart(makeMesh(`solar_wing_${wTag}_frame`, wingFrameGeo, matBody));
      wFrame.position.set(sx * (L.wingW * 0.5 + 0.008 * S), -(L.wingThick * 0.5 + 0.005 * S), 0);
      wOffset.add(wFrame);

      const wCell = makeMesh(`solar_wing_${wTag}_cell`, wingCellGeo, matSolarBacking);
      wCell.position.set(sx * (L.wingW * 0.5 + 0.008 * S), -(L.wingThick * 0.30 + 0.005 * S), 0);
      wOffset.add(wCell);

      mountSurfaceDecal(`solar_wing_${wTag}_decal`, wCell, matSolarWingDecal, [L.wingW - 0.062 * S, L.wingD - 0.062 * S], {
        face: '+y', surfaceOffset: 0.004 * S, parent: wOffset
      });

      const wBack = makeMesh(`solar_wing_${wTag}_backpad`, wingBackGeo, matRubber);
      wBack.position.set(sx * (L.wingW * 0.5 + 0.008 * S), -(L.wingThick + 0.006 * S), 0);
      wOffset.add(wBack);

      for (const hz of [-L.wingD * 0.28, L.wingD * 0.28]) {
        const wHinge = makeMesh(`solar_wing_${wTag}_hinge_${hz > 0 ? 'f' : 'b'}`, wingHingeGeo, matMetal);
        wHinge.rotation.x = Math.PI * 0.5;
        wHinge.position.set(0, -0.004 * S, hz);
        wOffset.add(wHinge);
      }
    }

    wingFrameGeo.dispose(); wingCellGeo.dispose(); wingBackGeo.dispose(); wingHingeGeo.dispose();
  }

  // 8. Standard Hardware Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [-L.baseW * 0.12, L.bayFloorY + 0.028 * S, 0.025 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + (hasSideWings && openAmount < 0.08 ? L.wingThick + 0.008 * S : 0.004 * S), L.baseD * 0.5 - 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [panelW * 0.34, L.footH + L.baseH * 0.44, L.baseD * 0.5 + 0.024 * S], [0, 0, 0], {
    accepts: ['prop_small', 'tool', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_sun_charger_body',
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