// Asset: mine_ventilation_duct | Pack: cave_mining | OpenPoly3D V1.0 Recipe
// Modular 2.0m industrial mine ventilation duct with hinged inspection hatch, internal blower fan, analog gauge, and warning beacon.
export const meta = {
    id: 'mine_ventilation_duct',
    name: 'Mine Ventilation Duct',
    pack: 'cave_mining',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_hatch', 'pipe_port', 'warning_beacon'],
    sceneTags: ['mine', 'cave', 'mining', 'ventilation', 'duct', 'industrial', 'modular', 'underground'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'galvanized_steel', 'rust_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ductHeight: { type: 'number', group: 'proportion', default: 1.6, min: 1.3, max: 2.0, step: 0.1 },
        ribCount: { type: 'integer', group: 'structure', default: 4, min: 2, max: 6, step: 2 },
        hasTopBeacon: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Hazard Yellow Vent Duct', values: { colorway: 'hazard_yellow', accentColor: '', ductHeight: 1.6, ribCount: 4, hasTopBeacon: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Bare Steel Duct', values: { colorway: 'galvanized_steel', accentColor: '', ductHeight: 1.3, ribCount: 2, hasTopBeacon: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'High Ribbed Open Blower', values: { colorway: 'hazard_yellow', accentColor: '', ductHeight: 2.0, ribCount: 6, hasTopBeacon: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Active Mine Shift Night', values: { colorway: 'galvanized_steel', accentColor: '#FF9E2C', ductHeight: 1.7, ribCount: 4, hasTopBeacon: true, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Deep Shaft Rust Duct', values: { colorway: 'rust_iron', accentColor: '#00E5FF', ductHeight: 1.5, ribCount: 6, hasTopBeacon: false, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['mine_support_beam', 'mine_cart_track_straight', 'mine_ore_chute', 'mine_junction_box'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'galvanized_steel', 'rust_iron'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ductHeight = clamp(options.ductHeight, 1.3, 2.0, 1.6);
    const ribCount = clampInt(options.ribCount, 2, 6, 4);
    const hasTopBeacon = options.hasTopBeacon !== undefined ? Boolean(options.hasTopBeacon) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, ductHeight, ribCount, hasTopBeacon, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_yellow: { duct: '#D69E2E', iron: '#3A414A', steel: '#A8B4C0', brass: '#D4A24C', rubber: '#2B3038', beacon: '#FF9E2C' },
        galvanized_steel: { duct: '#8A96A3', iron: '#363D47', steel: '#BCC7D2', brass: '#C89B48', rubber: '#282D34', beacon: '#00E5FF' },
        rust_iron: { duct: '#8B4A32', iron: '#3B3432', steel: '#8E8882', brass: '#C48E42', rubber: '#2A2726', beacon: '#FF6B2B' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const ductYVal = ductHeight - 0.56;
    const rDuctVal = 0.44;
    const houseHVal = rDuctVal * 2.06;
    const topYVal = ductYVal + houseHVal * 0.5 + (hasTopBeacon ? 0.34 : 0.22);

    const L = strictLayout({
        tileW: 2.0,
        ductY: ductYVal,
        rDuct: rDuctVal,
        rFlange: 0.52,
        flangeT: 0.06,
        rRib: rDuctVal + 0.032,
        skidX: 0.66,
        skidW: 0.20,
        skidH: 0.09,
        skidD: 0.86,
        padH: 0.05,
        houseW: 0.72,
        houseH: houseHVal,
        houseD: 0.80,
        bayW: 0.56,
        bayH: 0.58,
        bayD: 0.22,
        bayFrontZ: 0.60,
        rGauge: 0.075,
        rBeacon: 0.068,
        topY: topYVal
    });

    const aoRange = [0, L.topY];
    const smoothVal = roleProfile.smoothness || 2.55;

    const matDuct = makeMat('mat_vent_duct', 'primary_surface', {
        color: pal.duct, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.62,
        microKind: 'panel_lines', weathering: 'subtle', aoYRange: aoRange
    });
    const matIron = makeMat('mat_vent_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.38, metalness: 0.54, hdrMetalness: 0.82,
        weathering: 'subtle', aoYRange: aoRange
    });
    const matSteel = makeMat('mat_vent_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90,
        aoYRange: aoRange
    });
    const matBrass = makeMat('mat_vent_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_vent_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microKind: 'rubber', aoYRange: aoRange
    });
    const matGlass = makeMat('mat_vent_glass', 'glass_clear', {
        color: '#D4ECFA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false
    });
    const matBeacon = makeMat('mat_vent_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.32,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matLed = makeMat('mat_vent_led', 'emissive_core', {
        color: beaconHex, roughness: 0.16, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.28,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matHatchDecal = makeCanvasDecal('mat_vent_hatch_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#20252C';
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = '#F2B705';
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.save();
        ctx.beginPath();
        ctx.rect(32, 32, w - 64, 66);
        ctx.clip();
        ctx.fillStyle = '#F2B705';
        ctx.fillRect(32, 32, w - 64, 66);
        ctx.fillStyle = '#1A1E24';
        for (let sx = -60; sx < w + 60; sx += 44) {
            ctx.beginPath();
            ctx.moveTo(sx, 32);
            ctx.lineTo(sx + 22, 32);
            ctx.lineTo(sx - 6, 98);
            ctx.lineTo(sx - 28, 98);
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AIRFLOW', w * 0.5, h * 0.44, w - 96);
        ctx.fillStyle = '#F2B705';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('SECTOR 04', w * 0.5, h * 0.62, w - 96);
        ctx.fillStyle = '#E0483E';
        ctx.fillRect(64, h * 0.74, w - 128, 56);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('CAUTION: BLOWER', w * 0.5, h * 0.74 + 28, w - 144);
    }, { width: 512, height: 512, roughness: 0.52, metalness: 0.08 });

    const matGaugeDecal = makeCanvasDecal('mat_vent_gauge_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#F5F1E3';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2B3038';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.78, Math.PI * 0.75, Math.PI * 1.95);
        ctx.strokeStyle = '#3B8C5A';
        ctx.lineWidth = 16;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.78, Math.PI * 1.95, Math.PI * 2.25);
        ctx.strokeStyle = '#D93829';
        ctx.lineWidth = 16;
        ctx.stroke();
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx.strokeStyle = '#1E232A';
            ctx.lineWidth = i % 2 === 0 ? 6 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * rad * 0.62, cy + Math.sin(ang) * rad * 0.62);
            ctx.lineTo(cx + Math.cos(ang) * rad * 0.84, cy + Math.sin(ang) * rad * 0.84);
            ctx.stroke();
        }
        ctx.fillStyle = '#1E232A';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('kPa', cx, cy + rad * 0.44, rad * 0.9);
        ctx.strokeStyle = '#D93829';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(-0.65) * rad * 0.66, cy + Math.sin(-0.65) * rad * 0.66);
        ctx.stroke();
        ctx.fillStyle = '#2B3038';
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_vent_duct) matByName.mat_vent_duct.color.set(p.duct);
        if (matByName.mat_vent_iron) matByName.mat_vent_iron.color.set(p.iron);
        if (matByName.mat_vent_steel) matByName.mat_vent_steel.color.set(p.steel);
        if (matByName.mat_vent_brass) matByName.mat_vent_brass.color.set(p.brass);
        if (matByName.mat_vent_rubber) matByName.mat_vent_rubber.color.set(p.rubber);
        if (matByName.mat_vent_beacon) {
            matByName.mat_vent_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_vent_beacon, bHex, 0.32);
            setNightEmissive(matByName.mat_vent_beacon, bHex, 1.65);
        }
        if (matByName.mat_vent_led) {
            matByName.mat_vent_led.color.set(bHex);
            setDayEmissive(matByName.mat_vent_led, bHex, 0.28);
            setNightEmissive(matByName.mat_vent_led, bHex, 1.45);
        }
    });

    // 1. Main 2.000m Flanged Duct Barrel (flat mating faces strictly at x = -1.000 and +1.000)
    const barrelProfile = [
        [0, -1.0],
        [L.rFlange, -1.0],
        [L.rFlange, -1.0 + L.flangeT],
        [L.rDuct + 0.02, -1.0 + L.flangeT + 0.012],
        [L.rDuct, -1.0 + L.flangeT + 0.032],
        [L.rDuct, 1.0 - L.flangeT - 0.032],
        [L.rDuct + 0.02, 1.0 - L.flangeT - 0.012],
        [L.rFlange, 1.0 - L.flangeT],
        [L.rFlange, 1.0],
        [0, 1.0]
    ];
    const barrelGeo = makeLatheProfile(barrelProfile, lodSeg(24, 16), null, 38);
    const ductBarrel = markNamedPart(makeMesh('duct_main_barrel', barrelGeo, matDuct));
    ductBarrel.rotation.z = -Math.PI * 0.5;
    ductBarrel.position.set(0, L.ductY, 0);
    animGroup.add(ductBarrel);
    barrelGeo.dispose();

    // Flange inner-face bolts (strictly inboard of |x| <= 0.94 so mating faces stay flush at ±1.000)
    const boltGeo = makeLatheProfile([[0, -0.018], [0.018, -0.018], [0.018, 0.018], [0, 0.018]], 6);
    const boltRingR = (L.rDuct + L.rFlange) * 0.5 + 0.008;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        const boltX = sgn * (1.0 - L.flangeT - 0.014);
        for (let bi = 0; bi < 8; bi++) {
            const ang = (bi / 8) * Math.PI * 2 + Math.PI * 0.125;
            const bolt = makeMesh(`flange_bolt_${tag}_${bi + 1}`, boltGeo, matSteel);
            bolt.rotation.z = -Math.PI * 0.5;
            bolt.position.set(boltX, L.ductY + Math.sin(ang) * boltRingR, Math.cos(ang) * boltRingR);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // Reinforcing Circumferential Rib Collars (driven by ribCount structure knob)
    const ribProfile = [
        [L.rDuct - 0.012, -0.024],
        [L.rRib, -0.020],
        [L.rRib, 0.020],
        [L.rDuct - 0.012, 0.024],
        [L.rDuct - 0.012, -0.024]
    ];
    const ribGeo = makeLatheProfile(ribProfile, lodSeg(22, 14), null, 35);
    const halfRibs = Math.max(1, Math.floor(ribCount / 2));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        for (let ri = 0; ri < halfRibs; ri++) {
            const frac = halfRibs === 1 ? 0.5 : ri / (halfRibs - 1);
            const rx = sgn * (0.46 + frac * 0.36);
            const rib = makeMesh(`duct_rib_${tag}_${ri + 1}`, ribGeo, matIron);
            rib.rotation.z = -Math.PI * 0.5;
            rib.position.set(rx, L.ductY, 0);
            animGroup.add(rib);
        }
    }
    ribGeo.dispose();

    // 2. Floor-Anchored Skids, Tie-Beam & A-Frame Support Cradles
    const padGeo = makeRoundedBox(L.skidW + 0.04, L.padH, L.skidD + 0.06, 0.010, 1, smoothVal);
    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.012, 2, smoothVal));
    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.16, 0.74, 0.016, 2, smoothVal));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        const sx = sgn * L.skidX;

        const pad = makeMesh(`skid_pad_${tag}`, padGeo, matRubber);
        pad.position.set(sx, L.padH * 0.5, 0);
        animGroup.add(pad);

        const skid = markNamedPart(makeMesh(`support_skid_${tag}`, skidGeo, matIron));
        skid.position.set(sx, L.padH + L.skidH * 0.5, 0);
        animGroup.add(skid);

        const saddleY = L.ductY - L.rDuct * 0.86;
        const saddle = markNamedPart(makeMesh(`cradle_saddle_${tag}`, saddleGeo, matIron));
        saddle.position.set(sx, saddleY, 0);
        animGroup.add(saddle);

        const baseZ = L.skidD * 0.38;
        const topZ = 0.28;
        const baseY = L.padH + L.skidH * 0.85;
        makeStrutBetween(`cradle_strut_${tag}_f`, [sx, baseY, baseZ], [sx, saddleY + 0.02, topZ], [0.036, 0.030], matSteel, { embed: 0.024, parent: animGroup });
        makeStrutBetween(`cradle_strut_${tag}_b`, [sx, baseY, -baseZ], [sx, saddleY + 0.02, -topZ], [0.036, 0.030], matSteel, { embed: 0.024, parent: animGroup });
    }
    padGeo.dispose();
    skidGeo.dispose();
    saddleGeo.dispose();

    const tieBeam = markNamedPart(makeMesh('support_tie_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.skidX * 2.0, 0.068, 0.16, 0.010, 1, smoothVal)), matIron));
    tieBeam.position.set(0, L.padH + L.skidH * 0.5, 0);
    animGroup.add(tieBeam);

    // 3. Central Blower Housing & Recessed Front Inspection Bay
    const housingMesh = markNamedPart(makeMesh('blower_housing_shell', bakeConvexEdgeHighlight(makeRoundedBox(L.houseW, L.houseH, L.houseD, 0.032, 2, smoothVal)), matIron));
    housingMesh.position.set(0, L.ductY, 0);
    animGroup.add(housingMesh);

    const bayCenterZ = L.bayFrontZ - L.bayD * 0.5;
    const bayMesh = markNamedPart(makeMesh('inspection_recess_bay', makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.052, 0.18, 0.010, { upAxis: '+z' }), matSteel));
    bayMesh.position.set(0, L.ductY, bayCenterZ);
    bayMesh.userData.aoOccluder = false;
    animGroup.add(bayMesh);

    // Internal Blower Fan Impeller (visible inside recessed bay when hatch opens)
    const fanZ = L.bayFrontZ - 0.125;
    const hubGeo = makeLatheProfile([[0, -0.04], [0.072, -0.04], [0.068, 0.025], [0.042, 0.050], [0, 0.055]], lodSeg(16, 10));
    const fanHub = markNamedPart(makeMesh('blower_fan_hub', hubGeo, matBrass));
    fanHub.rotation.x = Math.PI * 0.5;
    fanHub.position.set(0, L.ductY, fanZ);
    animGroup.add(fanHub);
    hubGeo.dispose();

    const bladeGeo = makeBeveledExtrude([[0.04, -0.026], [0.195, -0.044], [0.205, 0.036], [0.04, 0.022]], 0.014, 0.004, { axis: 'z', cornerRadius: 0.006 });
    for (let fi = 0; fi < 6; fi++) {
        const ang = (fi / 6) * Math.PI * 2;
        const blade = makeMesh(`blower_fan_blade_${fi + 1}`, bladeGeo, matSteel);
        blade.position.set(0, L.ductY, fanZ);
        blade.rotation.set(0, 0, ang);
        blade.rotateX(0.32);
        animGroup.add(blade);
    }
    bladeGeo.dispose();

    const louverGeo = makeRoundedBox(L.bayW - 0.12, 0.018, 0.020, 0.004, 1, 2.5);
    for (const [li, ly] of [[1, -0.14], [2, 0], [3, 0.14]]) {
        const bar = makeMesh(`bay_guard_bar_${li}`, louverGeo, matIron);
        bar.position.set(0, L.ductY + ly, L.bayFrontZ - 0.045);
        animGroup.add(bar);
    }
    louverGeo.dispose();

    // Front Status LED Strip above inspection bay
    const frontLed = markNamedPart(makeMesh('front_status_led', makeRoundedBox(0.28, 0.026, 0.024, 0.006, 1, 2.5), matLed, false));
    frontLed.position.set(0, L.ductY + L.bayH * 0.5 + 0.052, L.houseD * 0.5 + 0.012);
    animGroup.add(frontLed);

    // 4. Hinged Front Inspection Hatch (Zeroed Rest Pose + makeOffsetGroup for openAmount)
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.bayW * 0.5 + 0.02, L.ductY, L.bayFrontZ + 0.006], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.45, 0] });

    const leafW = L.bayW - 0.04;
    const leafH = L.bayH - 0.04;
    const doorPanel = markNamedPart(makeMesh('hatch_door_panel', bakeConvexEdgeHighlight(makeRoundedBox(leafW, leafH, 0.042, 0.010, 2, smoothVal)), matDuct));
    doorPanel.position.set(leafW * 0.5, 0, 0.021);
    doorOff.add(doorPanel);

    mountSurfaceDecal('hatch_hazard_decal', doorPanel, matHatchDecal, [leafW * 0.78, leafH * 0.78], {
        face: '+z', surfaceOffset: 0.0045, parent: doorOff
    });

    const hingeGeo = makeRoundedBox(0.048, 0.056, 0.054, 0.008, 1, 2.6);
    for (const [hi, hy] of [[1, leafH * 0.30], [2, -leafH * 0.30]]) {
        const hMesh = makeMesh(`hatch_hinge_${hi}`, hingeGeo, matSteel);
        hMesh.position.set(0.012, hy, 0.022);
        doorOff.add(hMesh);
    }
    hingeGeo.dispose();

    const handleBar = makeMesh('hatch_handle_bar', makeRoundedBox(0.024, 0.14, 0.048, 0.006, 1, 2.5), matIron);
    handleBar.position.set(leafW - 0.055, 0, 0.056);
    doorOff.add(handleBar);

    // 5. Top Pressure Manifold, Bypass Pipe, Relief Valve & Circular Analog Gauge
    const houseTopY = L.ductY + L.houseH * 0.5;
    const manifold = markNamedPart(makeMesh('pressure_manifold', bakeConvexEdgeHighlight(makeRoundedBox(0.26, 0.14, 0.28, 0.016, 2, smoothVal)), matIron));
    manifold.position.set(0.16, houseTopY + 0.06, -0.02);
    animGroup.add(manifold);

    const bypassPts = [
        [0.26, houseTopY + 0.07, -0.02],
        [0.44, houseTopY + 0.07, -0.02],
        [0.54, houseTopY - 0.01, -0.02],
        [0.56, L.ductY + L.rDuct - 0.04, -0.02]
    ];
    const bypassGeo = makeTaperedTube(bypassPts, 0.030, lodSeg(14, 10), lodSeg(10, 8), { capEnds: true });
    const bypassPipe = markNamedPart(makeMesh('bypass_conduit_pipe', bypassGeo, matSteel));
    animGroup.add(bypassPipe);
    bypassGeo.dispose();

    const valveStem = makeMesh('relief_valve_stem', makeLatheProfile([[0, 0], [0.020, 0], [0.020, 0.065], [0, 0.065]], 10), matBrass);
    valveStem.position.set(0.16, houseTopY + 0.125, -0.02);
    animGroup.add(valveStem);

    const valveWheelGeo = new THREE.TorusGeometry(0.062, 0.012, 8, 16);
    const valveWheel = markNamedPart(makeMesh('relief_valve_wheel', valveWheelGeo, matBrass));
    valveWheel.rotation.x = Math.PI * 0.5;
    valveWheel.position.set(0.16, houseTopY + 0.19, -0.02);
    animGroup.add(valveWheel);
    valveWheelGeo.dispose();

    const gaugeGeo = makeLatheProfile([[0, -0.032], [L.rGauge, -0.032], [L.rGauge, 0.024], [L.rGauge * 0.88, 0.032], [0, 0.032]], lodSeg(18, 12), null, 40);
    const gaugeBezel = markNamedPart(makeMesh('pressure_gauge_bezel', gaugeGeo, matBrass));
    gaugeBezel.rotation.x = Math.PI * 0.5;
    gaugeBezel.position.set(0.16, houseTopY + 0.068, 0.135);
    animGroup.add(gaugeBezel);
    gaugeGeo.dispose();

    mountSurfaceDecal('pressure_gauge_dial', gaugeBezel, matGaugeDecal, [L.rGauge * 1.56, L.rGauge * 1.56], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    // 6. Optional Caged Warning Beacon (hasTopBeacon structure knob)
    if (hasTopBeacon) {
        const bx = -0.18;
        const bz = 0.0;
        const bBaseGeo = makeLatheProfile([[0, -0.015], [0.095, -0.015], [0.088, 0.055], [0.074, 0.072], [0, 0.072]], lodSeg(16, 10), null, 40);
        const bBase = markNamedPart(makeMesh('beacon_base', bBaseGeo, matIron));
        bBase.position.set(bx, houseTopY, bz);
        animGroup.add(bBase);
        bBaseGeo.dispose();

        const bCoreGeo = makeLatheProfile([[0, 0], [0.044, 0], [0.044, 0.105], [0.028, 0.145], [0, 0.155]], lodSeg(14, 10));
        const bCore = markNamedPart(makeMesh('beacon_emissive_core', bCoreGeo, matBeacon, false));
        bCore.position.set(bx, houseTopY + 0.068, bz);
        animGroup.add(bCore);
        bCoreGeo.dispose();

        const bGlassGeo = makeLatheProfile([[0, 0], [L.rBeacon, 0], [L.rBeacon, 0.125], [L.rBeacon * 0.72, 0.185], [0, 0.205]], lodSeg(16, 10));
        const bGlass = makeMesh('beacon_glass_lens', bGlassGeo, matGlass, false);
        bGlass.position.set(bx, houseTopY + 0.068, bz);
        animGroup.add(bGlass);
        bGlassGeo.dispose();

        const bCapGeo = makeLatheProfile([[0, 0], [0.076, 0], [0.068, 0.024], [0, 0.028]], lodSeg(14, 10));
        const bCap = makeMesh('beacon_cage_cap', bCapGeo, matIron);
        bCap.position.set(bx, houseTopY + 0.275, bz);
        animGroup.add(bCap);
        bCapGeo.dispose();

        for (let ci = 0; ci < 4; ci++) {
            const ang = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
            const cr = L.rBeacon + 0.012;
            const px = bx + Math.cos(ang) * cr;
            const pz = bz + Math.sin(ang) * cr;
            makeStrutBetween(`beacon_cage_bar_${ci + 1}`, [px, houseTopY + 0.062, pz], [px, houseTopY + 0.285, pz], 0.008, matSteel, { embed: 0.012, parent: animGroup });
        }
    }

    // 7. Rear Electrical Junction Box, Power Conduit & Exhaust Louvers (Back-3/4 Polish)
    const jBox = markNamedPart(makeMesh('rear_junction_box', bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.34, 0.14, 0.014, 2, smoothVal)), matIron));
    jBox.position.set(-0.14, L.ductY - 0.02, -L.houseD * 0.5 - 0.055);
    animGroup.add(jBox);

    const rearLed = makeMesh('rear_status_led', makeRoundedBox(0.14, 0.022, 0.020, 0.005, 1, 2.5), matLed, false);
    rearLed.position.set(-0.14, L.ductY + 0.11, -L.houseD * 0.5 - 0.122);
    animGroup.add(rearLed);

    const conduitPts = [
        [-0.14, L.ductY - 0.18, -L.houseD * 0.5 - 0.055],
        [-0.24, L.ductY - 0.34, -L.houseD * 0.5 - 0.055],
        [-0.58, L.padH + L.skidH + 0.14, -0.34],
        [-L.skidX, L.padH + L.skidH * 0.65, -0.28]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, 0.018, lodSeg(14, 10), 8, { capEnds: true });
    const powerConduit = makeMesh('rear_power_conduit', conduitGeo, matRubber);
    animGroup.add(powerConduit);
    conduitGeo.dispose();

    const rearGrille = markNamedPart(makeMesh('rear_exhaust_grille', makeRecessedPanel(0.26, 0.34, 0.06, 0.032, 0.04, 0.008, { upAxis: '-z' }), matSteel));
    rearGrille.position.set(0.17, L.ductY - 0.02, -L.houseD * 0.5 - 0.022);
    animGroup.add(rearGrille);

    // 8. Standard Sockets & Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_a', animGroup, [-1.0, L.ductY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [1.0, L.ductY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addAutoCollider(animGroup, { name: 'col_vent_duct_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}