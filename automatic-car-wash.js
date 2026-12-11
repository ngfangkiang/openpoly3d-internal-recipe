// Asset: automatic_car_wash | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Drive-through automatic car wash gantry with spinning overhead & side brush rollers,
// foam spray arch, detergent tank manifold, optional payment kiosk, and rear air-dryer hood.

export const meta = {
    id: 'automatic_car_wash',
    name: 'Automatic Drive-Through Car Wash',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'night_signage', 'vehicle_drive_through'],
    sceneTags: ['car_wash', 'auto_wash', 'gantry', 'machinery', 'city', 'vehicle_service', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aqua_express', options: ['aqua_express', 'retro_coral', 'eco_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bayWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.0, step: 0.3 },
        brushDensity: { type: 'number', group: 'proportion', default: 7, min: 5, max: 9, step: 1 },
        hasKioskAndDryer: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Aqua Express Tunnel',
            values: { colorway: 'aqua_express', accentColor: '', bayWidth: 4.4, brushDensity: 7, hasKioskAndDryer: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Eco Bay',
            values: { colorway: 'eco_mint', accentColor: '', bayWidth: 3.8, brushDensity: 5, hasKioskAndDryer: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Deluxe Coral Wash',
            values: { colorway: 'retro_coral', accentColor: '', bayWidth: 5.0, brushDensity: 9, hasKioskAndDryer: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Neon Night Wash',
            values: { colorway: 'aqua_express', accentColor: '#00E5FF', bayWidth: 4.4, brushDensity: 8, hasKioskAndDryer: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Brush Gantry',
            values: { colorway: 'retro_coral', accentColor: '#FF9E2C', bayWidth: 4.7, brushDensity: 6, hasKioskAndDryer: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['self_service_vacuum_station', 'gas_station_fuel_pump', 'city_compact_hatchback', 'traffic_barrier_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aqua_express', 'retro_coral', 'eco_mint'], 'aqua_express');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bayWidth = clamp(options.bayWidth, 3.8, 5.0, 4.4);
    const brushDensity = clampInt(options.brushDensity, 5, 9, 7);
    const hasKioskAndDryer = options.hasKioskAndDryer !== undefined ? Boolean(options.hasKioskAndDryer) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bayWidth, brushDensity, hasKioskAndDryer, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        aqua_express: {
            body: '#EEF4FA',
            stripe: '#228BE6',
            brush: '#2F6FD6',
            brushAlt: '#38D9A9',
            slab: '#525964',
            hazard: '#F5B82E',
            glow: '#00E5FF',
            tankA: '#22B8CF',
            tankB: '#FF5C8A'
        },
        retro_coral: {
            body: '#FFF6E8',
            stripe: '#E04F5F',
            brush: '#FF6B6B',
            brushAlt: '#FFD166',
            slab: '#4C525C',
            hazard: '#F5A623',
            glow: '#FF9E2C',
            tankA: '#FF6B6B',
            tankB: '#4ECDC4'
        },
        eco_mint: {
            body: '#F0F7F4',
            stripe: '#2E9E6B',
            brush: '#3B8C5A',
            brushAlt: '#63E6BE',
            slab: '#4E5754',
            hazard: '#E9C46A',
            glow: '#3FB950',
            tankA: '#38D9A9',
            tankB: '#4DABF7'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.aqua_express;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        slabW: (bayWidth + 1.30) * S,
        slabH: 0.16 * S,
        slabD: 4.85 * S,
        bayClearW: (bayWidth - 1.15) * S,
        towerW: 0.62 * S,
        towerH: 3.10 * S,
        towerD: 2.55 * S,
        towerX: (bayWidth * 0.5 - 0.24) * S,
        canopyW: (bayWidth + 0.68) * S,
        canopyH: 0.56 * S,
        canopyD: 3.45 * S,
        rTopBrush: 0.34 * S,
        rSideBrush: 0.30 * S,
        rTank: 0.20 * S,
        rPipe: 0.048 * S,
        topBrushY: 2.48 * S,
        topBrushZ: 0.26 * S,
        sideBrushY: 1.46 * S,
        sideBrushZ: -0.52 * S,
        sideBrushH: 1.72 * S,
        sprayArchZ: 1.56 * S,
        portY: 0.96 * S
    });

    const matSlab = makeMat('mat_cw_slab', 'stone_mineral', { color: pal.slab, roughness: 0.88, metalness: 0.04 });
    const matBody = makeMat('mat_cw_body', 'primary_surface', { color: pal.body, roughness: 0.42, metalness: 0.06, microKind: 'panel_lines' });
    const matStripe = makeMat('mat_cw_stripe', 'secondary_trim', { color: pal.stripe, roughness: 0.36, metalness: 0.10 });
    const matHazard = makeMat('mat_cw_hazard', 'secondary_trim', { color: pal.hazard, roughness: 0.44, metalness: 0.08 });
    const matRubber = makeMat('mat_cw_rubber', 'secondary_trim', { color: '#2B3038', roughness: 0.84, metalness: 0.04, microKind: 'rubber' });
    const matSteel = makeMat('mat_cw_steel', 'metal_hardware', { color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matDarkIron = makeMat('mat_cw_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84 });
    const matBrass = makeMat('mat_cw_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matBrushTop = makeMat('mat_cw_brush_top', 'cloth_accent', { color: pal.brush, roughness: 0.72, metalness: 0.02, aoAxis: 'radial_x' });
    const matBrushSide = makeMat('mat_cw_brush_side', 'cloth_accent', { color: pal.brushAlt, roughness: 0.72, metalness: 0.02, aoAxis: 'radial_y' });
    const matTankA = makeMat('mat_cw_tank_a', 'primary_surface', { color: pal.tankA, roughness: 0.28, metalness: 0.06 });
    const matTankB = makeMat('mat_cw_tank_b', 'primary_surface', { color: pal.tankB, roughness: 0.28, metalness: 0.06 });
    const matGlass = makeMat('mat_cw_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.56, depthWrite: false });
    const matGlow = makeMat('mat_cw_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aqua_express;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cw_body) matByName.mat_cw_body.color.set(p.body);
        if (matByName.mat_cw_stripe) matByName.mat_cw_stripe.color.set(p.stripe);
        if (matByName.mat_cw_slab) matByName.mat_cw_slab.color.set(p.slab);
        if (matByName.mat_cw_hazard) matByName.mat_cw_hazard.color.set(p.hazard);
        if (matByName.mat_cw_brush_top) matByName.mat_cw_brush_top.color.set(p.brush);
        if (matByName.mat_cw_brush_side) matByName.mat_cw_brush_side.color.set(p.brushAlt);
        if (matByName.mat_cw_tank_a) matByName.mat_cw_tank_a.color.set(p.tankA);
        if (matByName.mat_cw_tank_b) matByName.mat_cw_tank_b.color.set(p.tankB);
        if (matByName.mat_cw_glow) {
            matByName.mat_cw_glow.color.set(g);
            setDayEmissive(matByName.mat_cw_glow, g, 0.30);
            setNightEmissive(matByName.mat_cw_glow, g, 1.55);
        }
    });

    // 1. Concrete Drive-Through Bay Slab, Wheel Guide Rails & Recessed Drainage Grate
    const slab = markNamedPart(makeMesh('carwash_bay_slab', makeRoundedBox(L.slabW, L.slabH, L.slabD, 0.045 * S, 2, 2.45), matSlab));
    slab.position.set(0, L.slabH * 0.5, 0);
    animGroup.add(slab);

    const drainRecess = makeMesh('carwash_drain_recess', makeRecessedPanel(L.bayClearW * 0.72, 0.06 * S, 2.85 * S, 0.08 * S, 0.035 * S, 0.012 * S, { upAxis: '+y' }), matDarkIron);
    drainRecess.position.set(0, L.slabH + 0.014 * S, 0);
    animGroup.add(drainRecess);

    const grateBarGeo = makeRoundedBox(L.bayClearW * 0.62, 0.024 * S, 0.07 * S, 0.006 * S, 1, 2.5);
    for (let gi = -4; gi <= 4; gi++) {
        const bar = makeMesh(`carwash_drain_bar_${gi + 5}`, grateBarGeo, matSteel);
        bar.position.set(0, L.slabH + 0.028 * S, gi * 0.28 * S);
        animGroup.add(bar);
    }
    grateBarGeo.dispose();

    const guideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.11 * S, L.slabD - 0.52 * S, 0.025 * S, 2, 2.5));
    const guideX = L.bayClearW * 0.44;
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`carwash_guide_rail_${sgn > 0 ? 'l' : 'r'}`, guideGeo, matHazard);
        rail.position.set(sgn * guideX, L.slabH + 0.042 * S, 0);
        animGroup.add(rail);
    }
    guideGeo.dispose();

    // 2. Twin Gantry Side Towers, Service Hatches & Overhead Canopy
    const towerBaseY = L.slabH - 0.02 * S;
    const towerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.07 * S, 2, 2.45, 0.94));
    const plinthPadGeo = makeRoundedBox(L.towerW + 0.16 * S, 0.16 * S, L.towerD + 0.16 * S, 0.04 * S, 2, 2.5);
    const bandGeo = makeRoundedBox(L.towerW + 0.06 * S, 0.24 * S, L.towerD + 0.06 * S, 0.03 * S, 1, 2.5);
    const towerMeshes = {};

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tx = sgn * L.towerX;
        const footing = makeMesh(`gantry_footing_${tag}`, plinthPadGeo, matDarkIron);
        footing.position.set(tx, towerBaseY + 0.08 * S, 0);
        const tower = markNamedPart(makeMesh(`gantry_tower_${tag}`, towerGeo, matBody));
        tower.position.set(tx, towerBaseY + L.towerH * 0.5, 0);
        const band = makeMesh(`gantry_stripe_${tag}`, bandGeo, matStripe);
        band.position.set(tx, towerBaseY + 0.78 * S, 0);
        animGroup.add(footing, tower, band);
        towerMeshes[tag] = tower;

        // Recessed side service panel on outer flank
        const hatchFace = sgn > 0 ? '+x' : '-x';
        const hatch = makeMesh(`gantry_hatch_${tag}`, makeRecessedPanel(0.12 * S, 0.92 * S, 0.86 * S, 0.07 * S, 0.055 * S, 0.014 * S, { upAxis: hatchFace }), matDarkIron);
        hatch.position.set(tx + sgn * (L.towerW * 0.5 + 0.02 * S), towerBaseY + 1.56 * S, 0.18 * S);
        animGroup.add(hatch);

        // Front & rear vertical LED status strips on tower edges
        const ledGeo = makeRoundedBox(0.07 * S, 1.38 * S, 0.055 * S, 0.015 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            const led = makeMesh(`gantry_led_${tag}_${sz > 0 ? 'f' : 'b'}`, ledGeo, matGlow, false);
            led.position.set(tx - sgn * (L.towerW * 0.24), towerBaseY + 1.72 * S, sz * (L.towerD * 0.5 + 0.012 * S));
            animGroup.add(led);
        }
        ledGeo.dispose();

        // Inner glass viewing window into wash bay
        const winFrame = makeMesh(`gantry_win_frame_${tag}`, makeRecessedPanel(0.10 * S, 0.84 * S, 1.18 * S, 0.06 * S, 0.045 * S, 0.012 * S, { upAxis: sgn > 0 ? '-x' : '+x' }), matStripe);
        winFrame.position.set(tx - sgn * (L.towerW * 0.5 + 0.015 * S), towerBaseY + 1.74 * S, 0);
        const winGlass = makeMesh(`gantry_win_glass_${tag}`, makeRoundedBox(0.03 * S, 0.68 * S, 1.00 * S, 0.008 * S, 1, 2.5), matGlass, false);
        winGlass.position.set(tx - sgn * (L.towerW * 0.5 + 0.025 * S), towerBaseY + 1.74 * S, 0);
        animGroup.add(winFrame, winGlass);
    }
    towerGeo.dispose(); plinthPadGeo.dispose(); bandGeo.dispose();

    const canopyY = towerBaseY + L.towerH + L.canopyH * 0.5 - 0.06 * S;
    const canopyMain = markNamedPart(makeMesh('carwash_canopy_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW, L.canopyH, L.canopyD, 0.09 * S, 2, 2.45)), matBody));
    canopyMain.position.set(0, canopyY, 0);
    animGroup.add(canopyMain);

    const canopyFascia = makeMesh('carwash_canopy_fascia', makeRoundedBox(L.canopyW + 0.08 * S, 0.18 * S, L.canopyD + 0.08 * S, 0.04 * S, 2, 2.5), matStripe);
    canopyFascia.position.set(0, canopyY - 0.02 * S, 0);
    animGroup.add(canopyFascia);

    const roofCap = makeMesh('carwash_roof_cap', makeRoundedBox(L.canopyW - 0.36 * S, 0.14 * S, L.canopyD - 0.36 * S, 0.05 * S, 2, 2.5), matDarkIron);
    roofCap.position.set(0, canopyY + L.canopyH * 0.5 + 0.05 * S, 0);
    animGroup.add(roofCap);

    // Top-down mechanical equipment: dual HVAC blower boxes & rooftop water manifold
    const hvacGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.38 * S, 0.78 * S, 0.05 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const hvac = makeMesh(`roof_blower_unit_${sgn > 0 ? 'l' : 'r'}`, hvacGeo, matSteel);
        hvac.position.set(sgn * (L.canopyW * 0.24), canopyY + L.canopyH * 0.5 + 0.26 * S, -0.35 * S);
        animGroup.add(hvac);
    }
    hvacGeo.dispose();

    const roofPipeGeo = makeTaperedTube([
        [-L.canopyW * 0.28, canopyY + L.canopyH * 0.5 + 0.24 * S, 0.42 * S],
        [0, canopyY + L.canopyH * 0.5 + 0.24 * S, 0.42 * S],
        [L.canopyW * 0.28, canopyY + L.canopyH * 0.5 + 0.24 * S, 0.42 * S]
    ], L.rPipe, 12, 8);
    animGroup.add(makeMesh('roof_water_manifold', roofPipeGeo, matBrass));
    roofPipeGeo.dispose();

    // Front Illuminated "CAR WASH" Marquee Sign & Rear "EXIT / DRY" Sign
    const marqueeW = Math.min(L.canopyW * 0.72, 3.4 * S);
    const marqueeH = 0.62 * S;
    const marqueeBox = markNamedPart(makeMesh('carwash_marquee_box', bakeConvexEdgeHighlight(makeRoundedBox(marqueeW, marqueeH, 0.24 * S, 0.05 * S, 2, 2.5)), matDarkIron));
    marqueeBox.position.set(0, canopyY + L.canopyH * 0.5 + marqueeH * 0.5 - 0.02 * S, L.canopyD * 0.40);
    animGroup.add(marqueeBox);

    const matFrontSign = makeCanvasDecal('mat_cw_sign_front', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141B26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 82px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CAR WASH', w * 0.5, h * 0.52, w - 56);
    }, {
        width: 512, height: 192, roughness: 0.22, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('carwash_marquee_decal', marqueeBox, matFrontSign, [marqueeW * 0.90, marqueeH * 0.78], {
        face: '+z', surfaceOffset: 0.010 * S, parent: animGroup
    });

    const rearSignBox = makeMesh('carwash_rear_sign_box', makeRoundedBox(marqueeW * 0.66, 0.36 * S, 0.16 * S, 0.04 * S, 2, 2.5), matDarkIron);
    rearSignBox.position.set(0, canopyY + 0.04 * S, -(L.canopyD * 0.5 + 0.05 * S));
    animGroup.add(rearSignBox);

    const matRearSign = makeCanvasDecal('mat_cw_sign_rear', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161E2B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = 'bold 70px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('EXIT • DRY', w * 0.5, h * 0.52, w - 48);
    }, {
        width: 512, height: 160, roughness: 0.24, metalness: 0.08,
        dayEmissive: pal.hazard, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.hazard, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('carwash_rear_sign_decal', rearSignBox, matRearSign, [marqueeW * 0.58, 0.28 * S], {
        face: '-z', surfaceOffset: 0.010 * S, parent: animGroup
    });

    // 3. Overhead Horizontal Top Brush Roller (Mandatory `rotor_pivot`, X-axis spin, `radial_x` AO)
    const beamBottomY = canopyY - L.canopyH * 0.5 + 0.04 * S;
    const topSpanHalfX = L.towerX - L.towerW * 0.5 - 0.12 * S;
    for (const sgn of [-1, 1]) {
        const hanger = makeMesh(`top_brush_hanger_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.14 * S, beamBottomY - L.topBrushY + 0.18 * S, 0.18 * S, 0.025 * S, 1, 2.5), matSteel);
        hanger.position.set(sgn * topSpanHalfX, (beamBottomY + L.topBrushY) * 0.5 + 0.02 * S, L.topBrushZ);
        animGroup.add(hanger);
    }

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.topBrushY, L.topBrushZ], {
        role: 'brush_roller_top', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const topAxleLen = topSpanHalfX * 2 + 0.12 * S;
    const topAxleGeo = makeLatheProfile([
        [0, -topAxleLen * 0.5],
        [0.085 * S, -topAxleLen * 0.5],
        [0.085 * S, topAxleLen * 0.5],
        [0, topAxleLen * 0.5]
    ], 12);
    topAxleGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(makeMesh('top_brush_axle', topAxleGeo, matSteel));
    topAxleGeo.dispose();

    const topDrumSpan = topSpanHalfX * 2 - 0.24 * S;
    const discThickness = (topDrumSpan / brushDensity) * 0.78;
    const topDiscGeo = makeLatheProfile([
        [0, -discThickness * 0.5],
        [L.rTopBrush * 0.92, -discThickness * 0.5],
        [L.rTopBrush, -discThickness * 0.22],
        [L.rTopBrush, discThickness * 0.22],
        [L.rTopBrush * 0.92, discThickness * 0.5],
        [0, discThickness * 0.5]
    ], 16);
    topDiscGeo.rotateZ(-Math.PI * 0.5);
    for (let i = 0; i < brushDensity; i++) {
        const u = brushDensity === 1 ? 0 : (i / (brushDensity - 1)) - 0.5;
        const disc = makeMesh(`top_brush_disc_${i + 1}`, topDiscGeo, matBrushTop);
        disc.position.set(u * (topDrumSpan - discThickness), 0, 0);
        rotorPivot.add(disc);
    }
    topDiscGeo.dispose();

    const topFinGeo = makeRoundedBox(topDrumSpan * 0.96, 0.055 * S, 0.095 * S, 0.016 * S, 1, 2.5);
    for (let fi = 0; fi < 6; fi++) {
        const ang = (fi / 6) * Math.PI * 2;
        const fin = makeMesh(`top_brush_rib_${fi + 1}`, topFinGeo, matBrushTop);
        fin.position.set(0, Math.cos(ang) * (L.rTopBrush - 0.02 * S), Math.sin(ang) * (L.rTopBrush - 0.02 * S));
        fin.rotation.x = ang;
        rotorPivot.add(fin);
    }
    topFinGeo.dispose();

    // 4. Twin Vertical Side Scrubbing Brushes (`brush_l_pivot`, `brush_r_pivot`, Y-axis spin, `radial_y` AO)
    const sideBrushX = L.towerX - L.towerW * 0.5 - L.rSideBrush - 0.14 * S;
    const sideBrushTopY = L.sideBrushY + L.sideBrushH * 0.5;
    const sideSpindleGeo = makeLatheProfile([
        [0, -L.sideBrushH * 0.5 - 0.04 * S],
        [0.075 * S, -L.sideBrushH * 0.5 - 0.04 * S],
        [0.075 * S, L.sideBrushH * 0.5 + 0.08 * S],
        [0, L.sideBrushH * 0.5 + 0.08 * S]
    ], 12);
    const sideTierH = (L.sideBrushH / brushDensity) * 0.78;
    const sideDiscGeo = makeLatheProfile([
        [0, -sideTierH * 0.5],
        [L.rSideBrush * 0.92, -sideTierH * 0.5],
        [L.rSideBrush, -sideTierH * 0.22],
        [L.rSideBrush, sideTierH * 0.22],
        [L.rSideBrush * 0.92, sideTierH * 0.5],
        [0, sideTierH * 0.5]
    ], 14);
    const sideMotorGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.24 * S], [0.12 * S, 0.30 * S], [0, 0.30 * S]
    ], 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * sideBrushX;

        // Overhead drive motor & steel bridge arm into canopy/tower
        const motor = makeMesh(`side_brush_motor_${tag}`, sideMotorGeo, matDarkIron);
        motor.position.set(bx, sideBrushTopY + 0.06 * S, L.sideBrushZ);
        animGroup.add(motor);

        makeStrutBetween(`side_brush_arm_${tag}`,
            [sgn * L.towerX, sideBrushTopY + 0.22 * S, L.sideBrushZ],
            [bx, sideBrushTopY + 0.22 * S, L.sideBrushZ],
            0.055 * S, matSteel, { parent: animGroup, embed: 0.03 * S }
        );
        makeStrutBetween(`side_brush_hang_${tag}`,
            [bx, beamBottomY + 0.04 * S, L.sideBrushZ],
            [bx, sideBrushTopY + 0.28 * S, L.sideBrushZ],
            0.050 * S, matSteel, { parent: animGroup, embed: 0.03 * S }
        );

        const sidePivot = markNamedPart(mountPivotAtLocal(`brush_${tag}_pivot`, animGroup, [bx, L.sideBrushY, L.sideBrushZ], {
            role: `brush_roller_${tag}`, order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: sgn > 0 ? 48 : -48, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        sidePivot.add(makeMesh(`side_brush_spindle_${tag}`, sideSpindleGeo, matSteel));
        for (let ti = 0; ti < brushDensity; ti++) {
            const u = brushDensity === 1 ? 0 : (ti / (brushDensity - 1)) - 0.5;
            const sd = makeMesh(`side_brush_tier_${tag}_${ti + 1}`, sideDiscGeo, matBrushSide);
            sd.position.set(0, u * (L.sideBrushH - sideTierH), 0);
            sidePivot.add(sd);
        }
    }
    sideSpindleGeo.dispose(); sideDiscGeo.dispose(); sideMotorGeo.dispose();

    // 5. Front High-Pressure Foam & Rinse Spray Arch + Brass Nozzles
    const archHalfX = L.towerX - 0.08 * S;
    const archTopY = beamBottomY - 0.14 * S;
    const archPts = [
        [-archHalfX, L.slabH - 0.04 * S, L.sprayArchZ],
        [-archHalfX, archTopY - 0.35 * S, L.sprayArchZ],
        [-archHalfX + 0.36 * S, archTopY, L.sprayArchZ],
        [0, archTopY + 0.08 * S, L.sprayArchZ],
        [archHalfX - 0.36 * S, archTopY, L.sprayArchZ],
        [archHalfX, archTopY - 0.35 * S, L.sprayArchZ],
        [archHalfX, L.slabH - 0.04 * S, L.sprayArchZ]
    ];
    const sprayArchGeo = makeTaperedTube(archPts, 0.062 * S, 24, 10);
    animGroup.add(markNamedPart(makeMesh('carwash_spray_arch', sprayArchGeo, matSteel)));
    sprayArchGeo.dispose();

    const nozzleGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.032 * S, 0.09 * S], [0.052 * S, 0.13 * S], [0, 0.13 * S]
    ], 10);
    for (let ni = -2; ni <= 2; ni++) {
        const nx = ni * (archHalfX * 0.36);
        const ny = archTopY + 0.04 * S - Math.abs(ni) * 0.025 * S;
        const nozzle = makeMesh(`spray_nozzle_${ni + 3}`, nozzleGeo, matBrass);
        nozzle.position.set(nx, ny, L.sprayArchZ);
        nozzle.rotation.x = Math.PI * 0.88;
        animGroup.add(nozzle);
    }
    nozzleGeo.dispose();

    // 6. Asymmetric Left-Side Detergent Tanks, Pressure Gauge & Flanged Water Intake Ports (`port_a`, `port_b`)
    const tankBaseX = L.towerX + L.towerW * 0.5 + L.rTank + 0.06 * S;
    const tankGeo = makeLatheProfile([
        [0, 0], [L.rTank, 0], [L.rTank, 0.94 * S], [L.rTank * 0.72, 1.06 * S], [L.rTank * 0.34, 1.12 * S], [0, 1.12 * S]
    ], 14);
    const tankA = markNamedPart(makeMesh('detergent_tank_foam', tankGeo, matTankA));
    tankA.position.set(tankBaseX, L.slabH - 0.01 * S, -0.58 * S);
    const tankB = markNamedPart(makeMesh('detergent_tank_wax', tankGeo, matTankB));
    tankB.position.set(tankBaseX, L.slabH - 0.01 * S, -0.08 * S);
    animGroup.add(tankA, tankB);
    tankGeo.dispose();

    makeStrutBetween('tank_pipe_a', [L.towerX + L.towerW * 0.44, L.slabH + 0.92 * S, -0.58 * S], [tankBaseX, L.slabH + 0.92 * S, -0.58 * S], 0.032 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('tank_pipe_b', [L.towerX + L.towerW * 0.44, L.slabH + 0.92 * S, -0.08 * S], [tankBaseX, L.slabH + 0.92 * S, -0.08 * S], 0.032 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

    // Circular Pressure Gauge mounted on front of left tower
    const gaugeBodyGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.13 * S, 0.07 * S], [0.11 * S, 0.085 * S], [0, 0.085 * S]], 14);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = makeMesh('carwash_pressure_gauge_body', gaugeBodyGeo, matBrass);
    gaugeBody.position.set(L.towerX, L.slabH + 1.48 * S, L.towerD * 0.5 + 0.01 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_cw_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F7F9FC';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E242E';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#E03131';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.18, metalness: 0.05 });
    mountSurfaceDecal('carwash_pressure_gauge_dial', gaugeBody, matGaugeDial, [0.19 * S, 0.19 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // Flanged Water Supply Ports (`port_a` on -X, `port_b` on +X)
    const flangeGeo = makeLatheProfile([
        [0.06 * S, 0], [0.145 * S, 0], [0.145 * S, 0.04 * S], [0.105 * S, 0.04 * S], [0.105 * S, 0.16 * S], [0.06 * S, 0.16 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const flange = makeMesh(`carwash_water_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matBrass);
        flange.rotation.z = -sgn * Math.PI * 0.5;
        flange.position.set(sgn * (L.towerX + L.towerW * 0.5 - 0.02 * S), L.portY, -0.82 * S);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    // 7. Optional Structure Extension: Front-Right Payment Kiosk + Bollard + Rear Air-Dryer Blower Hood
    if (hasKioskAndDryer) {
        const kioskX = -(L.towerX + 0.06 * S);
        const kioskZ = L.slabD * 0.5 - 0.58 * S;
        const kioskPedestal = markNamedPart(makeMesh('payment_kiosk_body', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 1.48 * S, 0.46 * S, 0.05 * S, 2, 2.45)), matBody));
        kioskPedestal.position.set(kioskX, L.slabH + 0.73 * S, kioskZ);
        const kioskHood = makeMesh('payment_kiosk_hood', makeRoundedBox(0.62 * S, 0.14 * S, 0.56 * S, 0.03 * S, 2, 2.5), matStripe);
        kioskHood.position.set(kioskX, L.slabH + 1.48 * S, kioskZ + 0.04 * S);
        animGroup.add(kioskPedestal, kioskHood);

        const matKioskUi = makeCanvasDecal('mat_cw_kiosk_ui', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#121926';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(20, 20, w - 40, 46);
            ctx2d.fillStyle = '#0F1520';
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('SELECT WASH', w * 0.5, 44, w - 52);
            const labels = ['BASIC  $8', 'DELUXE $12', 'WAX+   $16'];
            labels.forEach((lbl, idx) => {
                const by = 88 + idx * 52;
                ctx2d.fillStyle = idx === 1 ? pal.stripe : '#243044';
                ctx2d.fillRect(24, by, w - 48, 38);
                ctx2d.fillStyle = '#FFFFFF';
                ctx2d.font = 'bold 22px sans-serif';
                ctx2d.fillText(lbl, w * 0.5, by + 20, w - 64);
            });
        }, {
            width: 256, height: 256, transparent: false, roughness: 0.14, metalness: 0.05,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
        });
        mountSurfaceDecal('payment_kiosk_screen', kioskPedestal, matKioskUi, [0.40 * S, 0.42 * S], {
            face: '+z', offsetUV: [0, 0.22 * S], surfaceOffset: 0.008 * S, parent: animGroup
        });

        const bollardGeo = makeLatheProfile([[0, 0], [0.09 * S, 0], [0.09 * S, 0.72 * S], [0.065 * S, 0.78 * S], [0, 0.78 * S]], 12);
        const bollard = makeMesh('kiosk_guard_bollard', bollardGeo, matHazard);
        bollard.position.set(kioskX + 0.44 * S, L.slabH - 0.01 * S, kioskZ + 0.14 * S);
        animGroup.add(bollard);
        bollardGeo.dispose();

        // Rear Overhead Air-Dryer Blower Hood & Twin Turbine Nozzles
        const dryerZ = -(L.canopyD * 0.5 + 0.18 * S);
        const dryerHood = markNamedPart(makeMesh('rear_dryer_hood', bakeConvexEdgeHighlight(makeRoundedBox(L.bayClearW * 0.92, 0.42 * S, 0.54 * S, 0.06 * S, 2, 2.45)), matStripe));
        dryerHood.position.set(0, beamBottomY - 0.16 * S, dryerZ);
        animGroup.add(dryerHood);

        const nozzleDuctGeo = makeRoundedBox(0.54 * S, 0.28 * S, 0.28 * S, 0.04 * S, 2, 2.5, 0.78);
        for (const sgn of [-1, 1]) {
            const duct = makeMesh(`rear_dryer_duct_${sgn > 0 ? 'l' : 'r'}`, nozzleDuctGeo, matDarkIron);
            duct.position.set(sgn * (L.bayClearW * 0.26), beamBottomY - 0.44 * S, dryerZ - 0.04 * S);
            duct.rotation.x = 0.22;
            animGroup.add(duct);
        }
        nozzleDuctGeo.dispose();

        // Entry Traffic Signal Beacon on Front-Left Tower
        const signalBox = makeMesh('entry_traffic_signal', makeRoundedBox(0.22 * S, 0.52 * S, 0.20 * S, 0.035 * S, 2, 2.5), matRubber);
        signalBox.position.set(L.towerX, L.slabH + 2.28 * S, L.towerD * 0.5 + 0.10 * S);
        const signalLens = makeMesh('entry_signal_lens', new THREE.SphereGeometry(0.068 * S, 10, 8), matGlow, false);
        signalLens.position.set(L.towerX, L.slabH + 2.38 * S, L.towerD * 0.5 + 0.19 * S);
        animGroup.add(signalBox, signalLens);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.towerX + L.towerW * 0.5 + 0.15 * S), L.portY, -0.82 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.towerX + L.towerW * 0.5 + 0.15 * S, L.portY, -0.82 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('roof_mount', animGroup, [0, canopyY + L.canopyH * 0.5 + 0.14 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(slab, { name: 'col_carwash_slab', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(towerMeshes.l, { name: 'col_carwash_tower_l', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(towerMeshes.r, { name: 'col_carwash_tower_r', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(canopyMain, { name: 'col_carwash_canopy', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}