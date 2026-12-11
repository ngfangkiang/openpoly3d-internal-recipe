// Asset: hepa_tower_air_purifier | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center
// Articulated rear HEPA H13 filter service door, top exhaust deflector lid, axial impeller & optional humidifier tank

export const meta = {
    id: 'hepa_tower_air_purifier',
    name: 'HEPA Tower Air Purifier',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['air_purifier', 'openable_filter_bay', 'articulated_louver', 'smart_appliance'],
    sceneTags: ['air_purifier', 'hepa', 'appliance', 'interior', 'smart_home', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ceramic_white', options: ['ceramic_white', 'obsidian_pro', 'sage_nordic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 0.74, min: 0.56, max: 0.92, step: 0.06 },
        hasHumidifierModule: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ceramic Pro Tower', values: { colorway: 'ceramic_white', accentColor: '', towerHeight: 0.74, hasHumidifierModule: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Mini', values: { colorway: 'sage_nordic', accentColor: '', towerHeight: 0.56, hasHumidifierModule: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Obsidian Filter Service', values: { colorway: 'obsidian_pro', accentColor: '', towerHeight: 0.92, hasHumidifierModule: true, openAmount: 0.85, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Sleep Mode Glow', values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', towerHeight: 0.68, hasHumidifierModule: true, openAmount: 0.25, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Slim Eco Tower', values: { colorway: 'ceramic_white', accentColor: '#3AE374', towerHeight: 0.80, hasHumidifierModule: false, openAmount: 0.50, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['smart_thermostat_hub', 'nordic_floor_lamp', 'ergonomic_home_desk', 'minimalist_robot_vacuum'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ceramic_white', 'obsidian_pro', 'sage_nordic'], 'ceramic_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 0.56, 0.92, 0.74);
    const hasHumidifierModule = options.hasHumidifierModule !== undefined ? Boolean(options.hasHumidifierModule) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasHumidifierModule, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ceramic_white: { shell: '#F2F4F7', upper: '#E7ECF1', trim: '#383E48', metal: '#C4CDD6', filter: '#EDE6DA', water: '#4BC6F0', glow: '#00E5FF' },
        obsidian_pro: { shell: '#2B303A', upper: '#353C48', trim: '#1D2129', metal: '#B8C4D0', filter: '#E4DEC9', water: '#38B6E8', glow: '#00E5FF' },
        sage_nordic: { shell: '#DCE5DC', upper: '#CFDAD0', trim: '#3E4A44', metal: '#D4A24C', filter: '#F0EAE0', water: '#5CD6C8', glow: '#3AE374' }
    };
    const pal = PALETTES[colorway] || PALETTES.ceramic_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalH = towerHeight * S;
    const footH = 0.018 * S;
    const plinthH = 0.044 * S;
    const plinthTopY = footH + plinthH - 0.006 * S;
    const collarH = 0.030 * S;
    const plenumH = 0.050 * S;
    const usableH = Math.max(0.36 * S, totalH - plinthTopY - collarH - plenumH);
    const lowerH = usableH * 0.56;
    const upperH = usableH * 0.44;
    const midCollarY = plinthTopY + lowerH + collarH * 0.5;
    const upperBotY = plinthTopY + lowerH + collarH;
    const towerTopY = upperBotY + upperH;

    const L = strictLayout({
        S, totalH, footH, plinthH, plinthTopY, collarH, plenumH,
        lowerH, upperH, midCollarY, upperBotY, towerTopY,
        baseW: 0.34 * S, baseD: 0.34 * S,
        bodyW: 0.31 * S, bodyD: 0.31 * S, bodyR: 0.056 * S,
        upperW: 0.285 * S, upperD: 0.285 * S, upperR: 0.052 * S,
        topW: 0.268 * S, topD: 0.268 * S,
        grilleW: 0.21 * S, grilleH: lowerH * 0.74,
        sideGrilleH: lowerH * 0.62, sideGrilleD: 0.16 * S,
        bayW: 0.21 * S, bayH: lowerH * 0.78,
        bayCenterY: plinthTopY + lowerH * 0.50,
        rearFaceZ: -0.155 * S,
        rFoot: 0.026 * S, rOled: 0.062 * S, rHub: 0.036 * S, rTank: 0.048 * S, rHinge: 0.010 * S,
        smooth: clamp(roleProfile.smoothness, 2.25, 2.60, 2.45)
    });

    const matShell = makeMat('mat_purifier_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.44, metalness: 0.04, weathering: 'none', aoMode: 'warm'
    });
    const matUpper = makeMat('mat_purifier_upper', 'primary_surface', {
        color: pal.upper, roughness: 0.40, metalness: 0.05, weathering: 'none', aoMode: 'warm'
    });
    const matTrim = makeMat('mat_purifier_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.04, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_purifier_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFilter = makeMat('mat_hepa_media', 'cloth_accent', {
        color: pal.filter, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_purifier_glass', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matWater = makeMat('mat_water_core', 'secondary_trim', {
        color: pal.water, roughness: 0.14, metalness: 0.08
    });
    const matGlow = makeMat('mat_aqi_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const oledDecalMat = makeCanvasDecal('decal_oled_aqi', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#0B1018';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.86, Math.PI * 0.78, Math.PI * 2.22); ctx.stroke();
        ctx.strokeStyle = '#253244';
        ctx.lineWidth = w * 0.022;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.86, Math.PI * 0.22, Math.PI * 0.78); ctx.stroke();
        ctx.fillStyle = '#8FA4BC';
        ctx.font = `700 ${Math.round(w * 0.085)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('PM2.5  µg/m³', cx, cy - h * 0.15, w * 0.62);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `800 ${Math.round(w * 0.25)}px sans-serif`;
        ctx.fillText('008', cx, cy + h * 0.09, w * 0.58);
        ctx.fillStyle = glowHex;
        ctx.font = `700 ${Math.round(w * 0.09)}px sans-serif`;
        ctx.fillText('AQI GOOD', cx, cy + h * 0.24, w * 0.58);
        ctx.fillStyle = '#6C8098';
        ctx.font = `600 ${Math.round(w * 0.062)}px sans-serif`;
        ctx.fillText('HEPA H13 · AUTO', cx, cy + h * 0.35, w * 0.56);
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.16, metalness: 0.05,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.35,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
    });

    const touchDecalMat = makeCanvasDecal('decal_top_touch_bar', (ctx, w, h) => {
        ctx.fillStyle = '#151B24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#384658';
        ctx.lineWidth = 4;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        const labels = ['PWR', 'AUTO', 'FAN', 'SLEEP'];
        ctx.textAlign = 'center';
        ctx.font = `700 ${Math.round(h * 0.34)}px sans-serif`;
        for (let i = 0; i < labels.length; i++) {
            const bx = w * (0.14 + i * 0.24);
            ctx.fillStyle = i === 0 ? glowHex : '#C8D6E5';
            ctx.beginPath(); ctx.arc(bx, h * 0.34, h * 0.12, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#DCE6F2';
            ctx.fillText(labels[i], bx, h * 0.80, w * 0.20);
        }
    }, {
        width: 512, height: 128, roughness: 0.22, metalness: 0.08,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.70 : 0.20,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.20,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.70
    });

    const specDecalMat = makeCanvasDecal('decal_rear_spec_plate', (ctx, w, h) => {
        ctx.fillStyle = '#202630';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#7A8899';
        ctx.lineWidth = 5;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#E8EEF5';
        ctx.textAlign = 'left';
        ctx.font = `800 ${Math.round(h * 0.17)}px sans-serif`;
        ctx.fillText('PUREFLOW H13-PRO', w * 0.08, h * 0.28, w * 0.84);
        ctx.fillStyle = '#9FB0C4';
        ctx.font = `600 ${Math.round(h * 0.12)}px monospace`;
        ctx.fillText('CADR: 480 m³/h · 360° INTAKE', w * 0.08, h * 0.50, w * 0.84);
        ctx.fillText('FILTER: TRUE HEPA H13 + CARBON', w * 0.08, h * 0.68, w * 0.84);
        ctx.fillText('220-240V ~ 50Hz · 38W MAX', w * 0.08, h * 0.86, w * 0.84);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ceramic_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_purifier_shell) matByName.mat_purifier_shell.color.set(p.shell);
        if (matByName.mat_purifier_upper) matByName.mat_purifier_upper.color.set(p.upper);
        if (matByName.mat_purifier_trim) matByName.mat_purifier_trim.color.set(p.trim);
        if (matByName.mat_purifier_metal) matByName.mat_purifier_metal.color.set(p.metal);
        if (matByName.mat_hepa_media) matByName.mat_hepa_media.color.set(p.filter);
        if (matByName.mat_water_core) matByName.mat_water_core.color.set(p.water);
        if (matByName.mat_aqi_glow) {
            matByName.mat_aqi_glow.color.set(g);
            setDayEmissive(matByName.mat_aqi_glow, g, 0.45);
            setNightEmissive(matByName.mat_aqi_glow, g, 1.55);
        }
    });

    const towerCollidables = [];

    // 1. Base Plinth & Anti-Slip Feet
    const footGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot * 0.94, L.footH * 0.65], [L.rFoot * 0.82, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`purifier_foot_${tag}`, footGeo, matTrim);
            foot.position.set(sx * (L.baseW * 0.34), 0, sz * (L.baseD * 0.34));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinth = markNamedPart(makeMesh('purifier_base_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.plinthH, L.baseD, 0.022 * S, 2, L.smooth)), matTrim));
    plinth.position.set(0, L.footH - 0.006 * S + L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    towerCollidables.push(plinth);

    const baseTrimRing = makeMesh('purifier_base_trim_ring', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.014 * S, 0.016 * S, L.bodyD + 0.014 * S, 0.048 * S, 2, 2.5)), matMetal);
    baseTrimRing.position.set(0, L.plinthTopY + 0.004 * S, 0);
    animGroup.add(baseTrimRing);

    // 2. Lower Intake Housing (Front + Side Louvers + Rear HEPA Bay)
    const lowerCoreD = L.bodyD - 0.056 * S;
    const lowerHousing = markNamedPart(makeMesh('purifier_lower_housing', makeRoundedBox(L.bodyW, L.lowerH + 0.012 * S, lowerCoreD, L.bodyR, 3, L.smooth), matShell));
    lowerHousing.position.set(0, L.plinthTopY + L.lowerH * 0.5, 0.028 * S);
    animGroup.add(lowerHousing);
    towerCollidables.push(lowerHousing);

    const frontBezel = markNamedPart(makeMesh('purifier_front_intake_bezel', makeRecessedPanel(L.grilleW, L.grilleH, 0.036 * S, 0.018 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }), matTrim));
    frontBezel.position.set(0, L.bayCenterY, L.bodyD * 0.5 + 0.006 * S);
    animGroup.add(frontBezel);

    const frontSlatCount = 6;
    const frontSlatGeo = makeRoundedBox(L.grilleW - 0.042 * S, 0.011 * S, 0.018 * S, 0.003 * S, 1, 2.5);
    for (let i = 0; i < frontSlatCount; i++) {
        const t = (i + 0.5) / frontSlatCount - 0.5;
        const slat = makeMesh(`purifier_front_louver_${i + 1}`, frontSlatGeo, matMetal);
        slat.position.set(0, L.bayCenterY + t * (L.grilleH - 0.056 * S), L.bodyD * 0.5 + 0.013 * S);
        slat.rotation.x = 0.24;
        animGroup.add(slat);
    }
    frontSlatGeo.dispose();

    const sideSlatGeo = makeRoundedBox(0.016 * S, 0.010 * S, L.sideGrilleD - 0.038 * S, 0.003 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideBezel = makeMesh(`purifier_side_intake_${tag}`, makeRecessedPanel(0.036 * S, L.sideGrilleH, L.sideGrilleD, 0.016 * S, 0.016 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        sideBezel.position.set(sgn * (L.bodyW * 0.5 + 0.006 * S), L.bayCenterY, 0.022 * S);
        animGroup.add(sideBezel);
        for (let i = 0; i < 4; i++) {
            const t = (i + 0.5) / 4 - 0.5;
            const sSlat = makeMesh(`purifier_side_louver_${tag}_${i + 1}`, sideSlatGeo, matMetal);
            sSlat.position.set(sgn * (L.bodyW * 0.5 + 0.012 * S), L.bayCenterY + t * (L.sideGrilleH - 0.048 * S), 0.022 * S);
            sSlat.rotation.z = -sgn * 0.22;
            animGroup.add(sSlat);
        }
    }
    sideSlatGeo.dispose();

    // Rear Recessed HEPA H13 Filter Bay & Pleated Filter Cartridge
    const rearBay = markNamedPart(makeMesh('purifier_rear_filter_bay', makeRecessedPanel(L.bodyW - 0.022 * S, L.lowerH + 0.008 * S, 0.072 * S, 0.038 * S, 0.058 * S, 0.008 * S, { upAxis: '-z' }), matShell));
    rearBay.position.set(0, L.bayCenterY, L.rearFaceZ + 0.036 * S);
    animGroup.add(rearBay);

    const filterGroup = makeGroup('hepa_filter_cartridge');
    filterGroup.position.set(0, L.bayCenterY, L.rearFaceZ + 0.036 * S);
    animGroup.add(filterGroup);

    const fW = L.bayW - 0.018 * S, fH = L.bayH - 0.024 * S, fD = 0.042 * S;
    const filterBack = makeMesh('hepa_carbon_backing', makeRoundedBox(fW, fH, 0.010 * S, 0.004 * S, 1, 2.5), matTrim);
    filterBack.position.set(0, 0, fD * 0.32);
    const gasketTop = makeMesh('hepa_gasket_top', makeRoundedBox(fW + 0.006 * S, 0.016 * S, fD, 0.005 * S, 1, 2.5), matTrim);
    gasketTop.position.set(0, fH * 0.5 - 0.008 * S, 0);
    const gasketBot = makeMesh('hepa_gasket_bot', makeRoundedBox(fW + 0.006 * S, 0.016 * S, fD, 0.005 * S, 1, 2.5), matTrim);
    gasketBot.position.set(0, -fH * 0.5 + 0.008 * S, 0);
    filterGroup.add(filterBack, gasketTop, gasketBot);

    const pleatCount = 8;
    const pleatW = (fW - 0.018 * S) / pleatCount;
    const pleatGeo = makeRoundedBox(pleatW * 0.72, fH - 0.032 * S, fD * 0.68, 0.003 * S, 1, 2.2);
    for (let i = 0; i < pleatCount; i++) {
        const px = -fW * 0.5 + 0.009 * S + (i + 0.5) * pleatW;
        const pleat = makeMesh(`hepa_pleat_${i + 1}`, pleatGeo, matFilter);
        pleat.position.set(px, 0, -0.003 * S);
        filterGroup.add(pleat);
    }
    pleatGeo.dispose();

    const pullTab = makeMesh('hepa_pull_tab', makeRoundedBox(0.044 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.5), matMetal);
    pullTab.position.set(0, fH * 0.5 - 0.008 * S, -fD * 0.5 - 0.004 * S);
    filterGroup.add(pullTab);

    // Articulated Rear Filter Service Door (hinged at -X on -Z face, opens outward toward -Z via -Y)
    const doorW = L.bayW + 0.022 * S;
    const doorH = L.bayH + 0.014 * S;
    const doorThick = 0.018 * S;
    const doorPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-doorW * 0.5, L.bayCenterY, L.rearFaceZ - 0.004 * S], {
        role: 'service_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'filter_door_offset', { rot: [0, -openAmount * 1.48, 0] });

    const doorPanel = markNamedPart(makeMesh('purifier_rear_door_panel', bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, doorThick, 0.008 * S, 2, L.smooth)), matShell));
    doorPanel.position.set(doorW * 0.5, 0, -doorThick * 0.5);
    doorOff.add(doorPanel);

    const doorHandle = makeMesh('purifier_rear_door_latch', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.064 * S, 0.016 * S, 0.005 * S, 1, 2.5)), matMetal);
    doorHandle.position.set(doorW - 0.022 * S, 0, -doorThick - 0.005 * S);
    doorOff.add(doorHandle);

    const hingeGeo = makeLatheProfile([[0, -0.014 * S], [L.rHinge, -0.014 * S], [L.rHinge, 0.014 * S], [0, 0.014 * S]], 8);
    for (const sy of [-1, 1]) {
        const hKnuckle = makeMesh(`purifier_door_hinge_${sy > 0 ? 'top' : 'bot'}`, hingeGeo, matMetal);
        hKnuckle.position.set(0.002 * S, sy * (doorH * 0.34), -0.004 * S);
        doorOff.add(hKnuckle);
    }
    hingeGeo.dispose();

    const specPlate = makeMesh('purifier_rear_spec_plate', makeRoundedBox(doorW * 0.68, doorH * 0.28, 0.008 * S, 0.003 * S, 1, 2.5), matTrim);
    specPlate.position.set(doorW * 0.5, -doorH * 0.24, -doorThick - 0.002 * S);
    doorOff.add(specPlate);
    mountSurfaceDecal('decal_spec_plate_face', specPlate, specDecalMat, [doorW * 0.62, doorH * 0.24], {
        face: '-z', surfaceOffset: 0.0045, parent: doorOff
    });

    // 3. Mid-Body Waist Collar & Localized AQI Glow Ring
    const waistCollar = markNamedPart(makeMesh('purifier_waist_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.014 * S, L.collarH + 0.012 * S, L.bodyD - 0.014 * S, 0.048 * S, 2, 2.5)), matTrim));
    waistCollar.position.set(0, L.midCollarY, 0);
    animGroup.add(waistCollar);

    const aqiStrip = markNamedPart(makeMesh('purifier_aqi_halo_strip', makeRoundedBox(L.bodyW - 0.004 * S, 0.010 * S, L.bodyD - 0.004 * S, 0.050 * S, 2, 2.5), matGlow, false));
    aqiStrip.position.set(0, L.midCollarY, 0);
    animGroup.add(aqiStrip);

    // 4. Upper Clean-Air Diffuser Tower & Smart OLED Display
    const upperHousing = markNamedPart(makeMesh('purifier_upper_housing', makeRoundedBox(L.upperW, L.upperH + 0.016 * S, L.upperD, L.upperR, 3, L.smooth, 0.96), matUpper));
    upperHousing.position.set(0, L.upperBotY + L.upperH * 0.5, 0);
    animGroup.add(upperHousing);
    towerCollidables.push(upperHousing);

    const oledY = L.upperBotY + L.upperH * 0.52;
    const oledBezelGeo = makeLatheProfile([
        [0, 0], [L.rOled + 0.008 * S, 0], [L.rOled + 0.008 * S, 0.014 * S],
        [L.rOled, 0.018 * S], [0, 0.018 * S]
    ], 20);
    const oledBezel = markNamedPart(makeMesh('purifier_oled_bezel', oledBezelGeo, matMetal));
    oledBezel.rotation.x = Math.PI * 0.5;
    oledBezel.position.set(0, oledY, L.upperD * 0.5 - 0.008 * S);
    animGroup.add(oledBezel);
    oledBezelGeo.dispose();

    const oledBacking = makeMesh('purifier_oled_backing', makeRoundedBox(L.rOled * 1.88, L.rOled * 1.88, 0.012 * S, L.rOled * 0.92, 2, 2.5), matTrim);
    oledBacking.position.set(0, oledY, L.upperD * 0.5 + 0.005 * S);
    animGroup.add(oledBacking);
    mountSurfaceDecal('decal_oled_screen', oledBacking, oledDecalMat, [L.rOled * 1.72, L.rOled * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    const oledLensGeo = makeLatheProfile([
        [0, 0], [L.rOled * 0.94, 0], [L.rOled * 0.92, 0.006 * S], [L.rOled * 0.60, 0.011 * S], [0, 0.013 * S]
    ], 18);
    const oledLens = makeMesh('purifier_oled_glass_lens', oledLensGeo, matGlass, false);
    oledLens.rotation.x = Math.PI * 0.5;
    oledLens.position.set(0, oledY, L.upperD * 0.5 + 0.012 * S);
    animGroup.add(oledLens);
    oledLensGeo.dispose();

    // Side Recessed Carry Handles
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gripPocket = makeMesh(`purifier_carry_handle_${tag}`, makeRecessedPanel(0.024 * S, 0.044 * S, 0.096 * S, 0.010 * S, 0.012 * S, 0.004 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        gripPocket.position.set(sgn * (L.upperW * 0.5 + 0.002 * S), L.upperBotY + L.upperH * 0.68, 0);
        animGroup.add(gripPocket);
    }

    // Rear Upper PM2.5 Laser Sensor Module & Bottom AC Power Inlet
    const sensorPod = makeMesh('purifier_rear_laser_sensor', makeRecessedPanel(0.092 * S, 0.056 * S, 0.026 * S, 0.010 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' }), matTrim);
    sensorPod.position.set(0, L.upperBotY + L.upperH * 0.52, -L.upperD * 0.5 - 0.003 * S);
    animGroup.add(sensorPod);

    const cordInlet = makeMesh('purifier_power_inlet', makeRoundedBox(0.042 * S, 0.030 * S, 0.022 * S, 0.006 * S, 1, 2.5), matTrim);
    cordInlet.position.set(0, L.plinthTopY - 0.016 * S, -L.baseD * 0.5 - 0.004 * S);
    const cordCollar = makeMesh('purifier_cord_strain_relief', makeTaperedTube([[0, 0, 0], [0, 0, -0.028 * S]], [0.009 * S, 0.006 * S], 6, 8), matTrim);
    cordCollar.position.set(0, L.plinthTopY - 0.016 * S, -L.baseD * 0.5 - 0.012 * S);
    animGroup.add(cordInlet, cordCollar);

    // 5. Top Exhaust Plenum, Spinning Axial Fan Impeller & Articulated Deflector Lid
    const topPlenum = markNamedPart(makeMesh('purifier_top_exhaust_plenum', makeRecessedPanel(L.topW, L.plenumH, L.topD, 0.026 * S, L.plenumH * 0.72, 0.008 * S, { upAxis: '+y' }), matTrim));
    topPlenum.position.set(0, L.towerTopY + L.plenumH * 0.42, 0);
    animGroup.add(topPlenum);
    towerCollidables.push(topPlenum);

    const fanPivot = markNamedPart(mountPivotAtLocal('fan_rotor_pivot', animGroup, [0, L.towerTopY + L.plenumH * 0.36, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 42, spinAxis: 'y' }
    }));
    const hubGeo = makeLatheProfile([[0, -0.012 * S], [L.rHub, -0.012 * S], [L.rHub * 0.92, 0.012 * S], [0, 0.016 * S]], 14);
    const fanHub = makeMesh('purifier_fan_hub', hubGeo, matMetal);
    fanPivot.add(fanHub);
    hubGeo.dispose();

    const bladeGeo = makeRoundedBox(0.032 * S, 0.006 * S, L.topW * 0.34, 0.002 * S, 1, 2.4);
    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2;
        const blade = makeMesh(`purifier_fan_blade_${i + 1}`, bladeGeo, matShell);
        const rMid = L.rHub + L.topW * 0.14;
        blade.position.set(Math.sin(ang) * rMid, 0.002 * S, Math.cos(ang) * rMid);
        blade.rotation.set(0, ang, 0.36);
        fanPivot.add(blade);
    }
    bladeGeo.dispose();

    // Articulated Top Deflector Lid (hinged at rear top rim, opens upward via -X)
    const lidW = L.topW - 0.024 * S;
    const lidD = L.topD - 0.024 * S;
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.towerTopY + L.plenumH * 0.88, -lidD * 0.5 + 0.012 * S], {
        role: 'exhaust_louver_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-52, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.76, 0, 0] });

    const lidPanel = markNamedPart(makeMesh('purifier_top_deflector_lid', bakeConvexEdgeHighlight(makeRoundedBox(lidW, 0.020 * S, lidD, 0.008 * S, 2, L.smooth)), matUpper));
    lidPanel.position.set(0, 0.010 * S, lidD * 0.5 - 0.012 * S);
    lidOff.add(lidPanel);

    const vaneGeo = makeRoundedBox(lidW - 0.040 * S, 0.012 * S, 0.008 * S, 0.002 * S, 1, 2.4);
    for (let i = 0; i < 3; i++) {
        const vane = makeMesh(`purifier_lid_vane_${i + 1}`, vaneGeo, matMetal);
        vane.position.set(0, -0.004 * S, lidD * (0.24 + i * 0.24));
        vane.rotation.x = 0.28;
        lidOff.add(vane);
    }
    vaneGeo.dispose();

    const touchPlate = makeMesh('purifier_top_touch_strip', makeRoundedBox(lidW * 0.72, 0.006 * S, 0.044 * S, 0.003 * S, 1, 2.5), matTrim);
    touchPlate.position.set(0, 0.021 * S, lidD * 0.78);
    lidOff.add(touchPlate);
    mountSurfaceDecal('decal_touch_controls', touchPlate, touchDecalMat, [lidW * 0.66, 0.036 * S], {
        face: '+y', surfaceOffset: 0.0045, parent: lidOff
    });

    // 6. Optional Side-Mounted Ultrasonic Humidifier Water Tank Module (+X Flank Asymmetry)
    if (hasHumidifierModule) {
        const tankGroup = makeGroup('humidifier_module_group');
        const tankX = L.bodyW * 0.5 + L.rTank + 0.016 * S;
        const tankBotY = L.plinthTopY + 0.06 * S;
        const tankH = Math.min(0.28 * S, L.lowerH * 0.88);
        tankGroup.position.set(tankX, tankBotY, 0.012 * S);
        animGroup.add(tankGroup);

        for (const frac of [0.18, 0.80]) {
            const bracket = makeMesh(`humidifier_dock_bracket_${frac > 0.5 ? 'top' : 'bot'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.024 * S, 0.044 * S, 0.006 * S, 1, 2.5)), matMetal);
            bracket.position.set(-L.rTank - 0.004 * S, tankH * frac, 0);
            tankGroup.add(bracket);
        }

        const tankBaseGeo = makeLatheProfile([[0, 0], [L.rTank * 1.04, 0], [L.rTank * 1.04, 0.028 * S], [L.rTank * 0.96, 0.034 * S], [0, 0.034 * S]], 16);
        const tankBase = makeMesh('humidifier_tank_base', tankBaseGeo, matTrim);
        tankGroup.add(tankBase);
        tankBaseGeo.dispose();

        const waterCoreGeo = makeLatheProfile([[0, 0.030 * S], [L.rTank * 0.82, 0.030 * S], [L.rTank * 0.82, tankH * 0.74], [0, tankH * 0.74]], 14);
        const waterCore = makeMesh('humidifier_water_column', waterCoreGeo, matWater);
        tankGroup.add(waterCore);
        waterCoreGeo.dispose();

        const tankGlassGeo = makeLatheProfile([
            [0, 0.028 * S], [L.rTank, 0.028 * S], [L.rTank, tankH - 0.028 * S],
            [L.rTank * 0.86, tankH - 0.010 * S], [0, tankH - 0.010 * S]
        ], 18);
        const tankGlass = markNamedPart(makeMesh('humidifier_water_tank_glass', tankGlassGeo, matGlass, false));
        tankGroup.add(tankGlass);
        tankGlassGeo.dispose();

        const mistCapGeo = makeLatheProfile([
            [0, 0], [L.rTank * 0.92, 0], [L.rTank * 0.90, 0.024 * S],
            [L.rTank * 0.42, 0.038 * S], [L.rTank * 0.36, 0.056 * S], [0, 0.056 * S]
        ], 16);
        const mistCap = markNamedPart(makeMesh('humidifier_mist_nozzle', mistCapGeo, matMetal));
        mistCap.position.set(0, tankH - 0.014 * S, 0);
        tankGroup.add(mistCap);
        mistCapGeo.dispose();

        const tankLed = makeMesh('humidifier_status_led', makeRoundedBox(0.018 * S, 0.008 * S, 0.018 * S, 0.003 * S, 1, 2.5), matGlow, false);
        tankLed.position.set(L.rTank * 0.98, 0.016 * S, 0);
        tankGroup.add(tankLed);

        addAutoCollider(tankGroup, { name: 'col_humidifier_tank', type: 'capsule', parentNode: animGroup, layer: 'prop' });
    }

    // 7. Standard Sockets & Physics Colliders
    addSocket('top_stack', lidOff, [0, 0.022 * S, lidD * 0.42], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.bayCenterY, L.rearFaceZ + 0.040 * S], [0, Math.PI, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('vfx_exhaust', animGroup, [0, L.towerTopY + L.plenumH * 0.92, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider(towerCollidables, { name: 'col_purifier_tower', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}