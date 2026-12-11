// Asset: prison_cell_bars | Pack: prison_escape | OpenPoly3D V1.0 Recipe
// Modular 2.0m grid-locked prison cell bar front with hinged barred gate, pass-through hatch & security lockbox.

export const meta = {
    id: 'prison_cell_bars',
    name: 'Prison Cell Bars',
    pack: 'prison_escape',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall', 'security_lock'],
    sceneTags: ['prison', 'cell', 'bars', 'gate', 'modular', 'industrial', 'security'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'maximum_security', options: ['maximum_security', 'rusty_dungeon', 'detention_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        barCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 10, step: 2 },
        hasSecurityHardware: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Max-Sec Cell Front', values: { colorway: 'maximum_security', accentColor: '', wallHeight: 3.0, barCount: 8, hasSecurityHardware: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Bare Cell Bars', values: { colorway: 'maximum_security', accentColor: '', wallHeight: 2.6, barCount: 6, hasSecurityHardware: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Open Detention Gate', values: { colorway: 'detention_blue', accentColor: '', wallHeight: 3.4, barCount: 10, hasSecurityHardware: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Lockdown Night Alert', values: { colorway: 'maximum_security', accentColor: '#FF4757', wallHeight: 2.8, barCount: 8, hasSecurityHardware: true, openAmount: 0.2, nightMode: true } },
        alt_silhouette: { label: 'Rusty Old Cellblock', values: { colorway: 'rusty_dungeon', accentColor: '#FF9E2C', wallHeight: 3.2, barCount: 6, hasSecurityHardware: false, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['prison_bunk_bed', 'prison_guard_desk', 'prison_corridor_wall', 'prison_security_camera'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['maximum_security', 'rusty_dungeon', 'detention_blue'], 'maximum_security');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const barCount = clampInt(options.barCount, 6, 10, 8);
    const hasSecurityHardware = options.hasSecurityHardware !== undefined ? Boolean(options.hasSecurityHardware) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, barCount, hasSecurityHardware, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        maximum_security: {
            concrete: '#767E89',
            concreteTrim: '#565E69',
            steelFrame: '#363D47',
            steelBar: '#5C6673',
            brass: '#C99A49',
            led: '#00E5FF',
            hazard: '#E5A93B'
        },
        rusty_dungeon: {
            concrete: '#6D6861',
            concreteTrim: '#4E4A44',
            steelFrame: '#3E332D',
            steelBar: '#57473E',
            brass: '#B07D3E',
            led: '#FF9E2C',
            hazard: '#C97A3B'
        },
        detention_blue: {
            concrete: '#7E8A97',
            concreteTrim: '#566474',
            steelFrame: '#2F465E',
            steelBar: '#8598AB',
            brass: '#D4A24C',
            led: '#38D9A9',
            hazard: '#F2B84B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.maximum_security;
    const ledHex = resolveHex(accentColor, pal.led);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        pierW: 0.24,
        dadoH: 0.44,
        corniceH: 0.26,
        thresholdH: 0.08,
        doorH: Math.min(2.14, wallHeight - 0.48),
        openingW: 1.52,
        centerPostX: 0.22,
        centerPostW: 0.068,
        jambW: 0.044,
        gateFrameD: 0.064,
        rBar: 0.0145,
        rHinge: 0.022,
        rConduit: 0.016,
        rRivet: 0.009
    });

    const matConcrete = makeMat('mat_cell_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matConcreteTrim = makeMat('mat_cell_concrete_trim', 'stone_mineral', {
        color: pal.concreteTrim, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matSteelFrame = makeMat('mat_cell_steel_frame', 'primary_surface', {
        color: pal.steelFrame, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
        microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matSteelBar = makeMat('mat_cell_steel_bar', 'metal_hardware', {
        color: pal.steelBar, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_cell_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matLed = makeMat('mat_cell_led', 'emissive_core', {
        color: ledHex, roughness: 0.12, metalness: 0.06,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.38,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const decalCellSign = makeCanvasDecal('decal_cell_placard', (ctx, w, h) => {
        ctx.fillStyle = '#252B33';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.hazard;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.hazard;
        ctx.fillRect(16, 16, w - 32, 46);
        ctx.fillStyle = '#1B2026';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CELL BLOCK B', w * 0.5, 40, w - 48);
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 74px monospace';
        ctx.fillText('B-04', w * 0.5, h * 0.62, w - 48);
        ctx.fillStyle = '#9BA6B2';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('AUTHORIZED PERSONNEL ONLY', w * 0.5, h - 30, w - 48);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.15, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.maximum_security;
        const lHex = rHex(applied.accentColor, p.led);
        if (matByName.mat_cell_concrete) matByName.mat_cell_concrete.color.set(p.concrete);
        if (matByName.mat_cell_concrete_trim) matByName.mat_cell_concrete_trim.color.set(p.concreteTrim);
        if (matByName.mat_cell_steel_frame) matByName.mat_cell_steel_frame.color.set(p.steelFrame);
        if (matByName.mat_cell_steel_bar) matByName.mat_cell_steel_bar.color.set(p.steelBar);
        if (matByName.mat_cell_brass) matByName.mat_cell_brass.color.set(p.brass);
        if (matByName.mat_cell_led) {
            matByName.mat_cell_led.color.set(lHex);
            setDayEmissive(matByName.mat_cell_led, lHex, 0.38);
            setNightEmissive(matByName.mat_cell_led, lHex, 1.65);
        }
    });

    // ---- 1. Modular 2.000m Concrete Frame (Flat X-Mating Piers + Cornice) ----
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.pierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const dadoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.010, L.dadoH, L.wallD + 0.036, 0.012, 2, 2.5));
    const conduitGeo = new THREE.CylinderGeometry(L.rConduit, L.rConduit, pierH - 0.18, lodSeg(10, 6));
    const clampGeo = makeRoundedBox(0.056, 0.028, 0.044, 0.006, 1, 2.5);
    const piers = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        const pierX = sgn * (L.wallW * 0.5 - L.pierW * 0.5);
        const pier = markNamedPart(makeMesh(`cell_pier_${tag}`, pierGeo, matConcrete));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);
        piers.push(pier);

        const dado = makeMesh(`cell_dado_${tag}`, dadoGeo, matConcreteTrim);
        dado.position.set(pierX - sgn * 0.005, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        // Rear industrial steel conduit pipe & wall clamps for back_34 polish
        const conduit = makeMesh(`rear_conduit_${tag}`, conduitGeo, matSteelBar);
        conduit.position.set(pierX - sgn * 0.03, pierH * 0.5, -L.wallD * 0.5 - L.rConduit - 0.006);
        animGroup.add(conduit);

        for (const [ci, cy] of [[1, 0.65], [2, pierH - 0.45]]) {
            const cClamp = makeMesh(`rear_conduit_clamp_${tag}_${ci}`, clampGeo, matSteelFrame);
            cClamp.position.set(pierX - sgn * 0.03, cy, -L.wallD * 0.5 - 0.012);
            animGroup.add(cClamp);
        }

        // Inner steel jamb channel embedded cleanly against pier inner face
        const jamb = makeMesh(`cell_jamb_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.jambW, pierH - L.thresholdH, 0.13, 0.008, 1, 2.6)), matSteelFrame);
        jamb.position.set(sgn * (L.openingW * 0.5 - L.jambW * 0.5), L.thresholdH + (pierH - L.thresholdH) * 0.5, 0);
        animGroup.add(jamb);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    conduitGeo.dispose();
    clampGeo.dispose();

    const cornice = markNamedPart(makeMesh('cell_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matConcreteTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const corniceTrim = makeMesh('cell_cornice_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.012, 0.068, L.wallD + 0.044, 0.010, 2, 2.5)), matSteelFrame);
    corniceTrim.position.set(0, L.wallH - L.corniceH + 0.036, 0);
    animGroup.add(corniceTrim);

    // Top-down reinforcement anchor plates & bolts on cornice roof
    const topPlateGeo = makeRoundedBox(0.32, 0.018, 0.20, 0.005, 1, 2.5);
    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.016, 6);
    for (const [ti, tx] of [[1, -0.62], [2, 0.62]]) {
        const tPlate = makeMesh(`cornice_anchor_plate_${ti}`, topPlateGeo, matSteelFrame);
        tPlate.position.set(tx, L.wallH + 0.004, 0);
        animGroup.add(tPlate);
        for (const [ri, rx, rz] of [[1, -0.11, -0.055], [2, 0.11, -0.055], [3, -0.11, 0.055], [4, 0.11, 0.055]]) {
            const bolt = makeMesh(`cornice_anchor_bolt_${ti}_${ri}`, rivetGeo, matSteelBar);
            bolt.position.set(tx + rx, L.wallH + 0.014, rz);
            animGroup.add(bolt);
        }
    }
    topPlateGeo.dispose();

    // Floor threshold curb (stepped in Z vs piers to prevent coplanar Z-fighting)
    const threshold = markNamedPart(makeMesh('cell_threshold', makeRoundedBox(L.openingW + 0.016, L.thresholdH, L.wallD - 0.024, 0.010, 1, 2.5), matConcreteTrim));
    threshold.position.set(0, L.thresholdH * 0.5, 0);
    animGroup.add(threshold);

    const sillPlate = makeMesh('cell_threshold_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.openingW - 0.02, 0.018, 0.15, 0.005, 1, 2.6)), matSteelFrame);
    sillPlate.position.set(0, L.thresholdH + 0.004, 0);
    animGroup.add(sillPlate);

    // ---- 2. Center Lock Mullion & Upper Transom Grille ----
    const centerPostH = L.doorH - L.thresholdH + 0.02;
    const centerPost = markNamedPart(makeMesh('cell_center_post', bakeConvexEdgeHighlight(makeRoundedBox(L.centerPostW, centerPostH, 0.118, 0.009, 2, 2.6)), matSteelFrame));
    centerPost.position.set(L.centerPostX, L.thresholdH + centerPostH * 0.5 - 0.01, 0);
    animGroup.add(centerPost);

    const transomBeam = markNamedPart(makeMesh('cell_transom_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.openingW - 0.01, 0.088, 0.126, 0.010, 2, 2.6)), matSteelFrame));
    transomBeam.position.set(0, L.doorH + 0.044, 0);
    animGroup.add(transomBeam);

    const transomH = (L.wallH - L.corniceH) - (L.doorH + 0.072);
    if (transomH > 0.06) {
        const transomBarGeo = new THREE.CylinderGeometry(L.rBar * 0.92, L.rBar * 0.92, transomH + 0.03, lodSeg(10, 6));
        const tCount = barCount;
        const tSpan = L.openingW - L.jambW * 2 - 0.12;
        for (let i = 0; i < tCount; i++) {
            const bx = -tSpan * 0.5 + (tSpan / (tCount - 1)) * i;
            const tBar = makeMesh(`transom_bar_${i + 1}`, transomBarGeo, matSteelBar);
            tBar.position.set(bx, L.doorH + 0.072 + transomH * 0.5, 0);
            animGroup.add(tBar);
        }
        transomBarGeo.dispose();
    }

    // ---- 3. Fixed Right Side Barred Panel (Hollow Open Bars) ----
    const fixedLeftX = L.centerPostX + L.centerPostW * 0.5 - 0.006;
    const fixedRightX = L.openingW * 0.5 - L.jambW + 0.006;
    const fixedW = fixedRightX - fixedLeftX;
    const fixedCenterX = (fixedLeftX + fixedRightX) * 0.5;
    const fixedH = L.doorH - L.thresholdH;

    const fixedRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(fixedW, 0.056, 0.076, 0.008, 1, 2.6));
    for (const [fi, fy] of [[1, L.thresholdH + 0.036], [2, L.thresholdH + fixedH * 0.48], [3, L.doorH - 0.028]]) {
        const fRail = makeMesh(`fixed_panel_rail_${fi}`, fixedRailGeo, matSteelFrame);
        fRail.position.set(fixedCenterX, fy, 0);
        animGroup.add(fRail);
    }
    fixedRailGeo.dispose();

    const fixedBarCount = Math.max(2, Math.round(barCount * 0.34));
    const fixedBarGeo = new THREE.CylinderGeometry(L.rBar, L.rBar, fixedH - 0.02, lodSeg(10, 6));
    const fixedBarCollGeo = new THREE.CylinderGeometry(L.rBar * 1.48, L.rBar * 1.48, 0.036, lodSeg(10, 6));
    for (let i = 0; i < fixedBarCount; i++) {
        const u = (i + 1) / (fixedBarCount + 1);
        const bx = fixedLeftX + fixedW * u;
        const bar = makeMesh(`fixed_cell_bar_${i + 1}`, fixedBarGeo, matSteelBar);
        bar.position.set(bx, L.thresholdH + fixedH * 0.5, 0);
        animGroup.add(bar);

        const collar = makeMesh(`fixed_bar_collar_${i + 1}`, fixedBarCollGeo, matSteelFrame);
        collar.position.set(bx, L.thresholdH + fixedH * 0.48, 0);
        animGroup.add(collar);
    }
    fixedBarGeo.dispose();
    fixedBarCollGeo.dispose();

    // ---- 4. Hinged Barred Cell Gate (`door_l_pivot` -> `door_open_offset`) ----
    const hingeX = -L.openingW * 0.5 + L.jambW + 0.012;
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [hingeX, L.thresholdH + 0.012, 0.032], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

    const gateW = (L.centerPostX - L.centerPostW * 0.5 - 0.014) - hingeX;
    const gateH = L.doorH - L.thresholdH - 0.026;
    const stileW = 0.052;
    const railH = 0.058;
    const gateZ = -0.032;

    // Gate outer stiles & rails (stepped depths so rails and stiles never Z-fight)
    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, gateH, L.gateFrameD, 0.008, 2, 2.6));
    const hingeStile = markNamedPart(makeMesh('gate_stile_hinge', stileGeo, matSteelFrame));
    hingeStile.position.set(stileW * 0.5, gateH * 0.5, gateZ);
    const lockStile = markNamedPart(makeMesh('gate_stile_lock', stileGeo, matSteelFrame));
    lockStile.position.set(gateW - stileW * 0.5, gateH * 0.5, gateZ);
    doorOff.add(hingeStile, lockStile);
    stileGeo.dispose();

    const innerRailW = gateW - stileW * 2 + 0.012;
    const gateRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerRailW, railH, L.gateFrameD - 0.010, 0.007, 1, 2.6));
    const topRail = markNamedPart(makeMesh('gate_rail_top', gateRailGeo, matSteelFrame));
    topRail.position.set(gateW * 0.5, gateH - railH * 0.5, gateZ);
    const midRail = markNamedPart(makeMesh('gate_rail_mid', gateRailGeo, matSteelFrame));
    midRail.position.set(gateW * 0.5, gateH * 0.46, gateZ);
    const botRail = markNamedPart(makeMesh('gate_rail_bot', gateRailGeo, matSteelFrame));
    botRail.position.set(gateW * 0.5, railH * 0.5, gateZ);
    doorOff.add(topRail, midRail, botRail);
    gateRailGeo.dispose();

    // Vertical gate bars (driven by barCount)
    const gateBarCount = Math.max(4, barCount - fixedBarCount);
    const gateBarGeo = new THREE.CylinderGeometry(L.rBar, L.rBar, gateH - railH + 0.02, lodSeg(10, 6));
    const gateBarSpan = gateW - stileW * 2;
    for (let i = 0; i < gateBarCount; i++) {
        const u = (i + 1) / (gateBarCount + 1);
        const bx = stileW + gateBarSpan * u;
        // Leave a clean pass-through slot below midRail on the center bar if security hardware is active
        if (hasSecurityHardware && Math.abs(u - 0.5) < 0.14) {
            const upperSegH = (gateH - railH) - (gateH * 0.46 + 0.18);
            const upperBar = makeMesh(`gate_bar_upper_${i + 1}`, new THREE.CylinderGeometry(L.rBar, L.rBar, upperSegH + 0.04, lodSeg(10, 6)), matSteelBar);
            upperBar.position.set(bx, gateH * 0.46 + 0.18 + upperSegH * 0.5, gateZ);
            const lowerSegH = gateH * 0.46 - railH;
            const lowerBar = makeMesh(`gate_bar_lower_${i + 1}`, new THREE.CylinderGeometry(L.rBar, L.rBar, lowerSegH + 0.04, lodSeg(10, 6)), matSteelBar);
            lowerBar.position.set(bx, railH + lowerSegH * 0.5, gateZ);
            doorOff.add(upperBar, lowerBar);
        } else {
            const gBar = makeMesh(`gate_bar_${i + 1}`, gateBarGeo, matSteelBar);
            gBar.position.set(bx, gateH * 0.5, gateZ);
            doorOff.add(gBar);
        }
    }
    gateBarGeo.dispose();

    // 3 Heavy barrel hinge knuckles aligned on the pivot axis
    const knuckleGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.11, lodSeg(12, 8));
    const hingePinGeo = new THREE.CylinderGeometry(L.rHinge * 0.55, L.rHinge * 0.55, 0.135, lodSeg(10, 6));
    for (const [hi, hy] of [[1, 0.24], [2, gateH * 0.5], [3, gateH - 0.24]]) {
        const kn = makeMesh(`gate_hinge_knuckle_${hi}`, knuckleGeo, matSteelFrame);
        kn.position.set(0, hy, 0);
        const pin = makeMesh(`gate_hinge_pin_${hi}`, hingePinGeo, matBrass);
        pin.position.set(0, hy, 0);
        doorOff.add(kn, pin);
    }
    knuckleGeo.dispose();
    hingePinGeo.dispose();

    // Heavy mechanical deadbolt lock housing + front & rear pull handles
    const lockBox = markNamedPart(makeMesh('gate_lock_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.24, 0.094, 0.010, 2, 2.5)), matSteelFrame));
    lockBox.position.set(gateW - 0.072, gateH * 0.46, gateZ);
    doorOff.add(lockBox);

    const deadbolt = makeMesh('gate_deadbolt_tongue', makeRoundedBox(0.052, 0.036, 0.028, 0.005, 1, 2.5), matBrass);
    deadbolt.position.set(gateW + 0.006, gateH * 0.46, gateZ);
    doorOff.add(deadbolt);

    const keyholeEsc = makeMesh('gate_keyhole_plate', makeRoundedBox(0.038, 0.064, 0.014, 0.004, 1, 2.5), matBrass);
    keyholeEsc.position.set(gateW - 0.072, gateH * 0.46 - 0.04, gateZ + 0.048);
    doorOff.add(keyholeEsc);

    const handleBarGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.17, lodSeg(10, 6));
    const handlePostGeo = new THREE.CylinderGeometry(0.009, 0.009, 0.044, lodSeg(8, 6));
    for (const zSgn of [-1, 1]) {
        const hTag = zSgn > 0 ? 'front' : 'back';
        const hBar = makeMesh(`gate_handle_${hTag}`, handleBarGeo, matSteelBar);
        hBar.position.set(gateW - 0.072, gateH * 0.46 + 0.02, gateZ + zSgn * 0.082);
        doorOff.add(hBar);
        for (const [pi, py] of [[1, -0.068], [2, 0.068]]) {
            const hPost = makeMesh(`gate_handle_post_${hTag}_${pi}`, handlePostGeo, matSteelFrame);
            hPost.rotation.x = Math.PI * 0.5;
            hPost.position.set(gateW - 0.072, gateH * 0.46 + 0.02 + py, gateZ + zSgn * 0.062);
            doorOff.add(hPost);
        }
    }
    handleBarGeo.dispose();
    handlePostGeo.dispose();

    // ---- 5. Optional Security Hardware (Food-Tray Hatch, Electronic Lockbox, Overhead Lamp & Cell Sign) ----
    if (hasSecurityHardware) {
        const hatchW = 0.28;
        const hatchH = 0.15;
        const hatchFrame = markNamedPart(makeMesh('food_hatch_frame', makeRecessedPanel(hatchW + 0.05, hatchH + 0.05, 0.074, 0.026, 0.04, 0.006), matSteelFrame));
        hatchFrame.position.set(gateW * 0.5, gateH * 0.46 + 0.095, gateZ);
        doorOff.add(hatchFrame);

        const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', doorOff, [gateW * 0.5, gateH * 0.46 + 0.028, gateZ + 0.036], {
            role: 'food_hatch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [0, 95] }, defaultOpenRatio: 0.0
        }));
        const hatchFlap = makeMesh('food_hatch_flap', bakeConvexEdgeHighlight(makeRoundedBox(hatchW, hatchH, 0.018, 0.005, 1, 2.5)), matSteelBar);
        hatchFlap.position.set(0, hatchH * 0.5, 0.008);
        const hatchLatch = makeMesh('food_hatch_latch', makeRoundedBox(0.064, 0.022, 0.022, 0.004, 1, 2.5), matBrass);
        hatchLatch.position.set(0, hatchH - 0.026, 0.020);
        hatchPivot.add(hatchFlap, hatchLatch);

        // Electronic keycard lockbox + localized status LED on right pier
        const rightPierX = L.wallW * 0.5 - L.pierW * 0.5;
        const secBox = markNamedPart(makeMesh('security_lockbox', makeRecessedPanel(0.15, 0.22, 0.064, 0.020, 0.022, 0.008), matSteelFrame));
        secBox.position.set(rightPierX, 1.32, L.wallD * 0.5 + 0.026);
        animGroup.add(secBox);

        const secPad = makeMesh('security_keypad', makeRoundedBox(0.096, 0.11, 0.014, 0.004, 1, 2.5), matSteelBar);
        secPad.position.set(rightPierX, 1.29, L.wallD * 0.5 + 0.044);
        const secLed = makeMesh('security_status_led', makeRoundedBox(0.072, 0.024, 0.016, 0.006, 1, 2.4), matLed, false);
        secLed.position.set(rightPierX, 1.385, L.wallD * 0.5 + 0.052);
        animGroup.add(secPad, secLed);

        // Overhead hooded cell lamp on cornice front
        const lampHood = markNamedPart(makeMesh('cell_lamp_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.072, 0.11, 0.014, 2, 2.4)), matSteelFrame));
        lampHood.position.set(-0.56, L.wallH - 0.10, L.wallD * 0.5 + 0.048);
        const lampLens = makeMesh('cell_lamp_lens', makeRoundedBox(0.18, 0.036, 0.068, 0.012, 2, 2.4), matLed, false);
        lampLens.position.set(-0.56, L.wallH - 0.142, L.wallD * 0.5 + 0.054);
        animGroup.add(lampHood, lampLens);

        // Cell block number placard decal on cornice front
        const signPlate = makeMesh('cell_sign_plate', makeRoundedBox(0.46, 0.19, 0.016, 0.004, 1, 2.5), matSteelFrame);
        signPlate.position.set(0.14, L.wallH - L.corniceH * 0.5 + 0.01, L.wallD * 0.5 + 0.008);
        animGroup.add(signPlate);
        mountSurfaceDecal('cell_sign_decal', signPlate, decalCellSign, [0.43, 0.17], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }
    rivetGeo.dispose();

    // ---- 6. Modular 2.0m Snap Sockets & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [L.wallW * 0.5 - L.pierW * 0.5, 1.72, L.wallD * 0.5 + 0.012], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(piers[0], { name: 'col_pier_left', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([piers[1], centerPost], { name: 'col_fixed_grille_right', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorOff, { name: 'col_cell_gate', type: 'box', parentNode: doorOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}