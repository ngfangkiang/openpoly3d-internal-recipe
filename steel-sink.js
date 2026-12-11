// Asset: steel_sink | Pack: interior | OpenPoly3D V1.0 Recipe
// Commercial Stainless Steel Sink Workstation | Archetype: ergonomic_furniture | Rig: hinge_mechanism
// Proportions: 0.83m ergonomic counter height, recessed SUS-304 basin, gooseneck swivel faucet, P-trap plumbing, sliding utility caddy

export const meta = {
    id: 'steel_sink',
    name: 'Commercial Steel Sink',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['kitchen_workstation', 'washing_basin', 'openable_drawer', 'surface_placement'],
    sceneTags: ['sink', 'steel', 'kitchen', 'furniture', 'workstation', 'commercial', 'stainless', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brushed_steel', options: ['brushed_steel', 'matte_graphite', 'copper_bistro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.25, min: 0.95, max: 1.55, step: 0.15 },
        hasDrainboard: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Brushed SUS-304 Sink', values: { colorway: 'brushed_steel', accentColor: '', widthSpan: 1.25, hasDrainboard: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Prep Basin', values: { colorway: 'matte_graphite', accentColor: '', widthSpan: 0.95, hasDrainboard: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Bistro Copper Station', values: { colorway: 'copper_bistro', accentColor: '', widthSpan: 1.55, hasDrainboard: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Prep Shift', values: { colorway: 'brushed_steel', accentColor: '#00E5FF', widthSpan: 1.25, hasDrainboard: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Single Bowl', values: { colorway: 'matte_graphite', accentColor: '#FF9E2C', widthSpan: 1.40, hasDrainboard: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['steel_prep_table', 'commercial_gas_range', 'kitchen_wall_rack', 'rolling_utility_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brushed_steel', 'matte_graphite', 'copper_bistro'], 'brushed_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.95, 1.55, 1.25);
    const hasDrainboard = options.hasDrainboard !== undefined ? Boolean(options.hasDrainboard) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasDrainboard, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        brushed_steel: {
            steel: '#B8C4D0', frame: '#48515C', chrome: '#DCE6F0',
            rubber: '#2A2E35', accent: '#2F6FD6', soap: '#6AD4E8', glow: '#00E5FF', badgeBg: '#2C333C'
        },
        matte_graphite: {
            steel: '#5A636E', frame: '#2E343C', chrome: '#C2CDD8',
            rubber: '#1F2329', accent: '#E07A2F', soap: '#A8E063', glow: '#FF9E2C', badgeBg: '#1D2127'
        },
        copper_bistro: {
            steel: '#B9BFC6', frame: '#4C433E', chrome: '#D49A6A',
            rubber: '#2C2623', accent: '#C93B4B', soap: '#F4C67A', glow: '#FFAE42', badgeBg: '#3A2820'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.brushed_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const sinkW = widthSpan * S;
    const sinkD = 0.68 * S;
    const counterH = 0.83 * S;
    const splashH = 0.16 * S;
    const splashD = 0.044 * S;
    const apronH = 0.25 * S;
    const basinW = hasDrainboard ? sinkW * 0.48 : sinkW * 0.80;
    const basinD = sinkD - splashD - 0.11 * S;
    const basinH = 0.23 * S;
    const basinX = hasDrainboard ? -sinkW * 0.22 : 0;
    const basinZ = 0.025 * S;
    const basinFloorY = counterH - basinH + 0.032 * S;
    const shelfY = 0.21 * S;
    const caddyW = Math.min(0.42 * S, sinkW * 0.34);
    const caddyH = 0.11 * S;
    const caddyD = 0.48 * S;
    const caddyX = hasDrainboard ? sinkW * 0.25 : 0;
    const caddyY = counterH - apronH - caddyH * 0.5 - 0.018 * S;

    const L = strictLayout({
        S, sinkW, sinkD, counterH, splashH, splashD, apronH,
        basinW, basinD, basinH, basinX, basinZ, basinFloorY,
        shelfY, rLeg: 0.024 * S, rPipe: 0.022 * S, rSpout: 0.015 * S, rDrain: 0.048 * S,
        legInsetX: sinkW * 0.5 - 0.068 * S,
        legInsetZ: sinkD * 0.5 - 0.068 * S,
        faucetZ: -sinkD * 0.5 + splashD + 0.046 * S,
        caddyW, caddyH, caddyD, caddyX, caddyY,
        caddyStroke: 0.28 * S,
        trapOutY: 0.41 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matSteel = makeMat('mat_steel_primary', 'primary_surface', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_steel_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
        microKind: 'metal', weathering: 'subtle'
    });
    const matChrome = makeMat('mat_chrome_trim', 'metal_hardware', {
        color: pal.chrome, roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matRubber = makeMat('mat_rubber_feet', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matAccent = makeMat('mat_sink_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.44, metalness: 0.04
    });
    const matGlass = makeMat('mat_soap_glass', 'glass_clear', {
        color: pal.soap, roughness: 0.12, metalness: 0.08,
        transparent: true, opacity: 0.62, depthWrite: false
    });
    const matGlow = makeMat('mat_sink_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matBadge = makeCanvasDecal('mat_sink_badge', (ctx, w, h) => {
        ctx.fillStyle = pal.badgeBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.chrome;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SUS-304', w * 0.5, h * 0.38, w - 48);
        ctx.fillStyle = pal.chrome;
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('COMMERCIAL GRADE', w * 0.5, h * 0.72, w - 48);
    }, { width: 512, height: 256, transparent: false, roughness: 0.30, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_steel_primary) matByName.mat_steel_primary.color.set(p.steel);
        if (matByName.mat_steel_frame) matByName.mat_steel_frame.color.set(p.frame);
        if (matByName.mat_chrome_trim) matByName.mat_chrome_trim.color.set(p.chrome);
        if (matByName.mat_rubber_feet) matByName.mat_rubber_feet.color.set(p.rubber);
        if (matByName.mat_sink_accent) matByName.mat_sink_accent.color.set(p.accent);
        if (matByName.mat_soap_glass) matByName.mat_soap_glass.color.set(p.soap);
        if (matByName.mat_sink_led) {
            matByName.mat_sink_led.color.set(g);
            setDayEmissive(matByName.mat_sink_led, g, 0.22);
            setNightEmissive(matByName.mat_sink_led, g, 1.55);
        }
    });

    // --- 1. Primary Basin & Countertop Apron ---
    const basinBody = markNamedPart(makeMesh(
        'sink_basin_body',
        bakeConvexEdgeHighlight(makeRecessedPanel(
            L.basinW, L.basinH, L.basinD,
            0.032 * S, L.basinH - 0.032 * S, 0.008 * S, { upAxis: '+y' }
        )),
        matSteel
    ));
    basinBody.position.set(L.basinX, L.counterH - L.basinH * 0.5, L.basinZ);
    animGroup.add(basinBody);

    // Rolled anti-drip rim segments surrounding the basin & deck
    const rimH = 0.038 * S;
    const frontApron = markNamedPart(makeMesh(
        'sink_front_apron',
        bakeConvexEdgeHighlight(makeRoundedBox(L.sinkW, L.apronH, 0.036 * S, 0.012 * S, 2, L.smooth)),
        matSteel
    ));
    frontApron.position.set(0, L.counterH - L.apronH * 0.5, L.sinkD * 0.5 - 0.018 * S);
    animGroup.add(frontApron);

    mountSurfaceDecal('sink_spec_plate', frontApron, matBadge, [0.18 * S, 0.08 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [L.sinkW * 0.34, 0.03 * S]
    });

    const rearDeck = markNamedPart(makeMesh(
        'sink_rear_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.sinkW, rimH, L.splashD + 0.095 * S, 0.010 * S, 2, L.smooth)),
        matSteel
    ));
    rearDeck.position.set(0, L.counterH - rimH * 0.5, -L.sinkD * 0.5 + (L.splashD + 0.095 * S) * 0.5);
    animGroup.add(rearDeck);

    // Left and right side aprons framing the full depth
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = markNamedPart(makeMesh(
            `sink_side_apron_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.apronH, L.sinkD - 0.036 * S, 0.010 * S, 2, L.smooth)),
            matSteel
        ));
        sideApron.position.set(sgn * (L.sinkW * 0.5 - 0.018 * S), L.counterH - L.apronH * 0.5, 0);
        animGroup.add(sideApron);
    }

    // Rear lower apron & recessed service panel for Back 3/4 detail
    const rearApron = markNamedPart(makeMesh(
        'sink_rear_apron',
        makeRecessedPanel(L.sinkW - 0.06 * S, L.apronH - 0.02 * S, 0.036 * S, 0.028 * S, 0.016 * S, 0.006 * S, { face: '-z' }),
        matFrame
    ));
    rearApron.position.set(0, L.counterH - L.apronH * 0.5, -L.sinkD * 0.5 + 0.018 * S);
    animGroup.add(rearApron);

    // Side fill deck on left of basin (and right when no drainboard)
    const leftEdgeX = -L.sinkW * 0.5 + 0.026 * S;
    const basinLeftX = L.basinX - L.basinW * 0.5;
    const leftDeckW = Math.max(0.04 * S, basinLeftX - leftEdgeX + 0.02 * S);
    const leftDeck = makeMesh(
        'sink_left_deck',
        makeRoundedBox(leftDeckW, rimH, L.basinD + 0.03 * S, 0.008 * S, 2, L.smooth),
        matSteel
    );
    leftDeck.position.set(leftEdgeX + leftDeckW * 0.5 - 0.01 * S, L.counterH - rimH * 0.5, L.basinZ);
    animGroup.add(leftDeck);

    // --- 2. Backsplash, Rear Mount Brackets & Task LED ---
    const splashMesh = markNamedPart(makeMesh(
        'sink_backsplash',
        bakeConvexEdgeHighlight(makeRoundedBox(L.sinkW, L.splashH, L.splashD, 0.010 * S, 2, L.smooth)),
        matSteel
    ));
    splashMesh.position.set(0, L.counterH + L.splashH * 0.5 - 0.012 * S, -L.sinkD * 0.5 + L.splashD * 0.5);
    animGroup.add(splashMesh);

    const splashCap = makeMesh(
        'sink_backsplash_cap',
        makeRoundedBox(L.sinkW + 0.008 * S, 0.020 * S, L.splashD + 0.012 * S, 0.007 * S, 2, L.smooth),
        matChrome
    );
    splashCap.position.set(0, L.counterH + L.splashH - 0.008 * S, -L.sinkD * 0.5 + L.splashD * 0.5 + 0.004 * S);
    animGroup.add(splashCap);

    // Localized task LED strip under backsplash top lip (<= 10% accent area)
    const ledBar = markNamedPart(makeMesh(
        'sink_task_led',
        makeRoundedBox(L.basinW * 0.72, 0.010 * S, 0.012 * S, 0.004 * S, 1, 2.5),
        matGlow,
        false
    ));
    ledBar.position.set(L.basinX, L.counterH + L.splashH - 0.024 * S, -L.sinkD * 0.5 + L.splashD + 0.004 * S);
    animGroup.add(ledBar);

    // Twin rear wall mounting brackets on -Z face
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const brk = makeMesh(`sink_rear_bracket_${tag}`, makeRoundedBox(0.055 * S, 0.095 * S, 0.018 * S, 0.005 * S, 1, 2.5), matFrame);
        brk.position.set(sgn * (L.sinkW * 0.36), L.counterH + L.splashH * 0.42, -L.sinkD * 0.5 - 0.006 * S);
        animGroup.add(brk);
    }

    // --- 3. Drainboard Wing & Dish Rack (Structure Knob) OR Twin Side Ledge ---
    const basinRightX = L.basinX + L.basinW * 0.5;
    const rightEdgeX = L.sinkW * 0.5 - 0.026 * S;
    const rightDeckW = Math.max(0.05 * S, rightEdgeX - basinRightX + 0.02 * S);
    const rightDeckX = basinRightX + rightDeckW * 0.5 - 0.01 * S;

    const rightDeck = markNamedPart(makeMesh(
        'sink_right_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(rightDeckW, rimH, L.basinD + 0.03 * S, 0.008 * S, 2, L.smooth)),
        matSteel
    ));
    rightDeck.position.set(rightDeckX, L.counterH - rimH * 0.5, L.basinZ);
    animGroup.add(rightDeck);

    if (hasDrainboard) {
        // Raised parallel drainage ribs sloped visually toward basin
        const ribCount = 5;
        const ribW = rightDeckW * 0.76;
        for (let i = 0; i < ribCount; i++) {
            const frac = (i / (ribCount - 1)) - 0.5;
            const rz = L.basinZ + frac * (L.basinD * 0.68);
            const rib = makeMesh(
                `sink_drain_rib_${i}`,
                makeRoundedBox(ribW, 0.010 * S, 0.016 * S, 0.004 * S, 1, 2.5),
                matChrome
            );
            rib.position.set(rightDeckX, L.counterH + 0.004 * S, rz);
            animGroup.add(rib);
        }

        // Compact stainless dish-drying rack rail on rear-right of drainboard
        const rackW = rightDeckW * 0.58;
        const rackD = L.basinD * 0.42;
        const rackX = rightDeckX + rightDeckW * 0.08;
        const rackZ = L.basinZ - L.basinD * 0.16;
        const rackBase = markNamedPart(makeMesh(
            'sink_dish_rack_frame',
            makeRecessedPanel(rackW, 0.068 * S, rackD, 0.014 * S, 0.052 * S, 0.005 * S, { upAxis: '+y' }),
            matFrame
        ));
        rackBase.position.set(rackX, L.counterH + 0.032 * S, rackZ);
        animGroup.add(rackBase);

        for (let d = 0; d < 4; d++) {
            const dx = rackX + ((d / 3) - 0.5) * (rackW - 0.06 * S);
            makeStrutBetween(
                `sink_rack_bar_${d}`,
                [dx, L.counterH + 0.022 * S, rackZ - rackD * 0.42],
                [dx, L.counterH + 0.022 * S, rackZ + rackD * 0.42],
                0.005 * S, matChrome, { parent: animGroup, embed: 0.006 * S }
            );
        }

        // Translucent pump soap dispenser on front-right deck corner
        const soapX = rightDeckX + rightDeckW * 0.28;
        const soapZ = L.basinZ + L.basinD * 0.30;
        const bottleGeo = makeLatheProfile([
            [0, 0], [0.034 * S, 0], [0.038 * S, 0.015 * S],
            [0.038 * S, 0.105 * S], [0.022 * S, 0.132 * S],
            [0.022 * S, 0.145 * S], [0, 0.145 * S]
        ], 12);
        const soapBottle = markNamedPart(makeMesh('sink_soap_bottle', bottleGeo, matGlass));
        soapBottle.position.set(soapX, L.counterH - 0.002 * S, soapZ);
        bottleGeo.dispose();

        const pumpNeckGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.024 * S, 0.022 * S],
            [0.012 * S, 0.024 * S], [0.012 * S, 0.048 * S], [0, 0.048 * S]
        ], 10);
        const pumpNeck = makeMesh('sink_soap_pump_neck', pumpNeckGeo, matChrome);
        pumpNeck.position.set(soapX, L.counterH + 0.142 * S, soapZ);
        pumpNeckGeo.dispose();

        const pumpSpout = makeMesh('sink_soap_pump_spout', makeRoundedBox(0.052 * S, 0.014 * S, 0.016 * S, 0.005 * S, 1, 2.5), matAccent);
        pumpSpout.position.set(soapX - 0.018 * S, L.counterH + 0.186 * S, soapZ);
        animGroup.add(soapBottle, pumpNeck, pumpSpout);
    } else {
        // Compact countertop sponge tray on right ledge when drainboard is off
        const trayX = rightDeckX;
        const tray = makeMesh('sink_sponge_tray', makeRoundedBox(Math.min(0.08 * S, rightDeckW * 0.72), 0.018 * S, 0.14 * S, 0.006 * S, 1, 2.5), matRubber);
        tray.position.set(trayX, L.counterH + 0.008 * S, L.basinZ - 0.06 * S);
        const sponge = makeMesh('sink_sponge_block', makeRoundedBox(Math.min(0.056 * S, rightDeckW * 0.52), 0.028 * S, 0.095 * S, 0.009 * S, 2, 2.3), matAccent);
        sponge.position.set(trayX, L.counterH + 0.028 * S, L.basinZ - 0.06 * S);
        sponge.rotation.y = 0.08;
        animGroup.add(tray, sponge);
    }

    // --- 4. Basin Strainer, Stopper & Overflow ---
    const drainRingGeo = makeLatheProfile([
        [0, 0], [L.rDrain * 1.15, 0], [L.rDrain * 1.15, 0.010 * S],
        [L.rDrain * 0.78, 0.010 * S], [L.rDrain * 0.65, 0.002 * S], [0, 0.002 * S]
    ], 14);
    const drainStrainer = markNamedPart(makeMesh('sink_drain_strainer', drainRingGeo, matChrome));
    drainStrainer.position.set(L.basinX, L.basinFloorY - 0.002 * S, L.basinZ - 0.03 * S);
    drainRingGeo.dispose();

    const stopperGeo = makeLatheProfile([
        [0, 0], [L.rDrain * 0.66, 0], [L.rDrain * 0.72, 0.012 * S],
        [0.010 * S, 0.016 * S], [0.012 * S, 0.026 * S], [0, 0.026 * S]
    ], 12);
    const drainStopper = makeMesh('sink_drain_stopper', stopperGeo, matRubber);
    drainStopper.position.set(L.basinX + 0.095 * S, L.basinFloorY - 0.002 * S, L.basinZ + 0.055 * S);
    stopperGeo.dispose();

    const overflowPlate = makeMesh('sink_overflow_grate', makeRoundedBox(0.064 * S, 0.022 * S, 0.010 * S, 0.004 * S, 1, 2.5), matChrome);
    overflowPlate.position.set(L.basinX, L.counterH - 0.068 * S, L.basinZ - L.basinD * 0.5 + 0.036 * S);
    animGroup.add(drainStrainer, drainStopper, overflowPlate);

    // --- 5. Articulated High-Arc Gooseneck Faucet & Mixer Lever ---
    const faucetBaseGeo = makeLatheProfile([
        [0, 0], [0.040 * S, 0], [0.040 * S, 0.014 * S],
        [0.028 * S, 0.022 * S], [0.026 * S, 0.095 * S], [0, 0.095 * S]
    ], 14);
    const faucetBase = markNamedPart(makeMesh('sink_faucet_pedestal', faucetBaseGeo, matChrome));
    faucetBase.position.set(L.basinX, L.counterH - 0.004 * S, L.faucetZ);
    faucetBaseGeo.dispose();
    animGroup.add(faucetBase);

    const tempRing = makeMesh('sink_faucet_led_ring', new THREE.TorusGeometry(0.027 * S, 0.004 * S, 8, 16), matGlow, false);
    tempRing.rotation.x = Math.PI * 0.5;
    tempRing.position.set(L.basinX, L.counterH + 0.088 * S, L.faucetZ);
    animGroup.add(tempRing);

    const faucetSwivelPivot = markNamedPart(mountPivotAtLocal('faucet_swivel_pivot', animGroup, [L.basinX, L.counterH + 0.092 * S, L.faucetZ], {
        role: 'faucet_swivel', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-60, 60] }, defaultOpenRatio: openAmount
    }));
    const faucetSwivelOff = makeOffsetGroup(faucetSwivelPivot, 'faucet_swivel_offset', { rot: [0, openAmount * 0.45, 0] });

    const spoutPts = [
        [0, -0.012 * S, 0],
        [0, 0.145 * S, 0.008 * S],
        [0, 0.245 * S, 0.065 * S],
        [0, 0.258 * S, 0.145 * S],
        [0, 0.215 * S, 0.212 * S],
        [0, 0.148 * S, 0.228 * S]
    ];
    const spoutMesh = markNamedPart(makeMesh(
        'sink_faucet_gooseneck',
        makeTaperedTube(spoutPts, [L.rSpout * 1.15, L.rSpout, L.rSpout, L.rSpout * 0.96, L.rSpout * 0.96, L.rSpout * 1.10], 20, 12),
        matChrome
    ));
    const aeratorGeo = makeLatheProfile([
        [0, 0], [L.rSpout * 1.38, 0], [L.rSpout * 1.42, 0.018 * S],
        [L.rSpout * 1.15, 0.036 * S], [0, 0.036 * S]
    ], 12);
    const aerator = makeMesh('sink_faucet_aerator', aeratorGeo, matFrame);
    aerator.position.set(0, 0.122 * S, 0.228 * S);
    aeratorGeo.dispose();
    faucetSwivelOff.add(spoutMesh, aerator);

    // Side mixer lever handle
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.basinX + 0.032 * S, L.counterH + 0.056 * S, L.faucetZ], {
        role: 'faucet_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-35, 0] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 0.52, 0, 0] });
    const leverHubGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.024 * S], [0, 0.024 * S]], 10);
    const leverHub = makeMesh('sink_lever_hub', leverHubGeo, matChrome);
    leverHub.rotation.z = -Math.PI * 0.5;
    leverHubGeo.dispose();
    const leverBar = markNamedPart(makeMesh('sink_lever_handle', makeRoundedBox(0.016 * S, 0.095 * S, 0.018 * S, 0.006 * S, 2, 2.5), matChrome));
    leverBar.position.set(0.022 * S, 0.042 * S, 0);
    const leverTip = makeMesh('sink_lever_cap', makeRoundedBox(0.020 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.5), matAccent);
    leverTip.position.set(0.022 * S, 0.088 * S, 0);
    leverOff.add(leverHub, leverBar, leverTip);

    // --- 6. Legs, Rubber Leveling Feet & Lower Slatted Shelf ---
    const legGeo = makeLatheProfile([
        [0, 0.026 * S], [L.rLeg, 0.026 * S], [L.rLeg, L.counterH - L.apronH + 0.025 * S], [0, L.counterH - L.apronH + 0.025 * S]
    ], 12);
    const footGeo = makeLatheProfile([
        [0, 0], [L.rLeg * 1.48, 0], [L.rLeg * 1.48, 0.016 * S],
        [L.rLeg * 1.18, 0.034 * S], [0, 0.034 * S]
    ], 12);
    const gussetGeo = makeLatheProfile([
        [0, 0], [L.rLeg * 1.55, 0], [L.rLeg * 1.55, 0.052 * S], [0, 0.052 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legInsetX;
            const lz = sz * L.legInsetZ;
            const leg = markNamedPart(makeMesh(`sink_leg_${tag}`, legGeo, matFrame));
            leg.position.set(lx, 0, lz);
            const foot = makeMesh(`sink_foot_${tag}`, footGeo, matRubber);
            foot.position.set(lx, 0, lz);
            const gusset = makeMesh(`sink_gusset_${tag}`, gussetGeo, matChrome);
            gusset.position.set(lx, L.counterH - L.apronH - 0.032 * S, lz);
            const collar = makeMesh(`sink_shelf_collar_${tag}`, gussetGeo, matChrome);
            collar.position.set(lx, L.shelfY - 0.026 * S, lz);
            animGroup.add(leg, foot, gusset, collar);
        }
    }
    legGeo.dispose(); footGeo.dispose(); gussetGeo.dispose();

    // Lower shelf perimeter rails & slatted bars
    const shelfFrame = markNamedPart(makeMesh(
        'sink_lower_shelf_frame',
        makeRoundedBox(L.legInsetX * 2 + 0.01 * S, 0.032 * S, L.legInsetZ * 2 + 0.01 * S, 0.008 * S, 2, L.smooth),
        matSteel
    ));
    shelfFrame.position.set(0, L.shelfY, 0);
    animGroup.add(shelfFrame);

    for (let s = 0; s < 5; s++) {
        const frac = (s / 4) - 0.5;
        const sz = frac * (L.legInsetZ * 1.62);
        const slat = makeMesh(`sink_shelf_slat_${s}`, makeRoundedBox(L.legInsetX * 1.88, 0.012 * S, 0.034 * S, 0.004 * S, 1, 2.5), matFrame);
        slat.position.set(0, L.shelfY + 0.018 * S, sz);
        animGroup.add(slat);
    }

    // Rear cross-stretcher for structural rigidity & back detail
    makeStrutBetween(
        'sink_rear_stretcher',
        [-L.legInsetX, L.trapOutY + 0.08 * S, -L.legInsetZ],
        [L.legInsetX, L.trapOutY + 0.08 * S, -L.legInsetZ],
        0.014 * S, matFrame, { parent: animGroup, embed: 0.016 * S }
    );

    // --- 7. Under-Basin P-Trap Plumbing & Supply Lines ---
    const tailYTop = L.counterH - L.basinH + 0.012 * S;
    const trapPts = [
        [L.basinX, tailYTop, L.basinZ - 0.03 * S],
        [L.basinX, tailYTop - 0.14 * S, L.basinZ - 0.03 * S],
        [L.basinX, tailYTop - 0.24 * S, L.basinZ - 0.06 * S],
        [L.basinX, tailYTop - 0.25 * S, L.basinZ - 0.15 * S],
        [L.basinX, L.trapOutY, L.basinZ - 0.18 * S],
        [L.basinX, L.trapOutY, -L.sinkD * 0.5 + 0.02 * S]
    ];
    const pTrap = markNamedPart(makeMesh('sink_ptrap_pipe', makeTaperedTube(trapPts, L.rPipe, 22, 10), matFrame));
    animGroup.add(pTrap);

    const wallFlangeGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.044 * S, 0.012 * S], [0.026 * S, 0.020 * S], [0, 0.020 * S]
    ], 12);
    const wallFlange = makeMesh('sink_drain_wall_flange', wallFlangeGeo, matChrome);
    wallFlange.rotation.x = Math.PI * 0.5;
    wallFlange.position.set(L.basinX, L.trapOutY, -L.sinkD * 0.5 + 0.022 * S);
    wallFlangeGeo.dispose();
    animGroup.add(wallFlange);

    // Twin hot/cold supply hoses + rear shutoff valves
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'cold' : 'hot';
        const vx = L.basinX + sgn * 0.085 * S;
        const hosePts = [
            [L.basinX + sgn * 0.018 * S, L.counterH - 0.02 * S, L.faucetZ],
            [vx, L.counterH - 0.18 * S, L.faucetZ - 0.01 * S],
            [vx, L.trapOutY + 0.08 * S, -L.legInsetZ + 0.02 * S]
        ];
        const hose = makeMesh(`sink_supply_hose_${tag}`, makeTaperedTube(hosePts, 0.008 * S, 12, 8), matRubber);
        const valveWheel = makeMesh(`sink_shutoff_valve_${tag}`, makeRoundedBox(0.036 * S, 0.036 * S, 0.018 * S, 0.008 * S, 1, 2.5), sgn < 0 ? matAccent : matChrome);
        valveWheel.position.set(vx, L.trapOutY + 0.08 * S, -L.legInsetZ - 0.012 * S);
        animGroup.add(hose, valveWheel);
    }

    // --- 8. Sliding Under-Counter Utility Caddy (Prismatic Slide) ---
    const caddyPivot = markNamedPart(mountPivotAtLocal('drawer_caddy_pivot', animGroup, [L.caddyX, L.caddyY, L.sinkD * 0.5 - 0.04 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.caddyStroke] }, defaultOpenRatio: openAmount
    }));
    const caddyOff = makeOffsetGroup(caddyPivot, 'drawer_caddy_offset', { pos: [0, 0, openAmount * L.caddyStroke] });

    const caddyBox = markNamedPart(makeMesh(
        'sink_caddy_box',
        makeRecessedPanel(L.caddyW, L.caddyH, L.caddyD, 0.018 * S, L.caddyH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matSteel
    ));
    caddyBox.position.set(0, 0, -L.caddyD * 0.5);

    const caddyFront = makeMesh(
        'sink_caddy_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.caddyW + 0.016 * S, L.caddyH + 0.012 * S, 0.022 * S, 0.007 * S, 2, L.smooth)),
        matSteel
    );
    caddyFront.position.set(0, 0, 0.008 * S);

    const caddyPull = makeMesh(
        'sink_caddy_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.018 * S, 0.024 * S, 0.006 * S, 1, 2.6)),
        matChrome
    );
    caddyPull.position.set(0, 0, 0.026 * S);
    caddyOff.add(caddyBox, caddyFront, caddyPull);

    // Side slide rails anchoring caddy cleanly under the apron
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`sink_caddy_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.016 * S, 0.022 * S, L.caddyD + 0.04 * S, 0.004 * S, 1, 2.5), matFrame);
        rail.position.set(L.caddyX + sgn * (L.caddyW * 0.5 + 0.012 * S), L.caddyY, L.sinkD * 0.5 - L.caddyD * 0.5 - 0.04 * S);
        animGroup.add(rail);
    }

    // --- 9. Sockets & Analytical Colliders ---
    addSocket('tabletop_center', animGroup, [0, L.counterH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [L.basinX, L.basinFloorY + 0.01 * S, L.basinZ], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('interior_socket', caddyOff, [0, -0.01 * S, -L.caddyD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('pipe_drain', animGroup, [L.basinX, L.trapOutY, -L.sinkD * 0.5 + 0.02 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([frontApron, basinBody, shelfFrame], { name: 'col_sink_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(splashMesh, { name: 'col_sink_splash', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}