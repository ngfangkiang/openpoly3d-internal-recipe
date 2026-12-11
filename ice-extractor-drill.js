// Asset: ice_extractor_drill | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Twin-mast cryo-bore derrick with spinning helical auger, outriggers, telemetry console & optional cryo-slurry tank.

export const meta = {
    id: 'ice_extractor_drill',
    name: 'Ice Extractor Drill',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'arctic_extraction'],
    sceneTags: ['ice', 'extractor', 'drill', 'arctic', 'cryo', 'machinery', 'industrial', 'mining', 'auger'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'polar_hazard', options: ['polar_hazard', 'cryo_white', 'foundry_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        augerFlutes: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        hasCryoTank: { type: 'boolean', group: 'structure', default: true },
        hasWorkLights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Polar Hazard Extractor',
            values: { colorway: 'polar_hazard', accentColor: '', augerFlutes: 2, hasCryoTank: true, hasWorkLights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Bore',
            values: { colorway: 'foundry_steel', accentColor: '', augerFlutes: 1, hasCryoTank: false, hasWorkLights: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Deep-Core Rig',
            values: { colorway: 'cryo_white', accentColor: '', augerFlutes: 3, hasCryoTank: true, hasWorkLights: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Arctic Shift',
            values: { colorway: 'polar_hazard', accentColor: '#00E5FF', augerFlutes: 2, hasCryoTank: true, hasWorkLights: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Expedition Light Derrick',
            values: { colorway: 'cryo_white', accentColor: '#FF9E2C', augerFlutes: 3, hasCryoTank: false, hasWorkLights: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['cryo_storage_silo', 'arctic_power_generator', 'heated_slurry_pipeline', 'tracked_ice_hauler'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg, rand,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeRecessedPanel, makeFaceted, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['polar_hazard', 'cryo_white', 'foundry_steel'], 'polar_hazard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const augerFlutes = clampInt(options.augerFlutes, 1, 3, 2);
    const hasCryoTank = options.hasCryoTank !== undefined ? Boolean(options.hasCryoTank) : true;
    const hasWorkLights = options.hasWorkLights !== undefined ? Boolean(options.hasWorkLights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, augerFlutes, hasCryoTank, hasWorkLights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        polar_hazard: { armor: '#E0A42B', frame: '#363E4A', steel: '#B8C4D0', brass: '#D4A24C', base: '#252A33', glow: '#00E5FF', lamp: '#FFE6A8' },
        cryo_white:   { armor: '#DCE6F0', frame: '#2E435A', steel: '#C2CEDB', brass: '#CFA052', base: '#222832', glow: '#38BDF8', lamp: '#FFF2CC' },
        foundry_steel:{ armor: '#4F5A68', frame: '#2E343D', steel: '#B2BECB', brass: '#D49A42', base: '#20242B', glow: '#FF9E2C', lamp: '#FFD88A' }
    };
    const pal = PALETTES[colorway] || PALETTES.polar_hazard;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        augerFlutes,
        hasCryoTank,
        hasWorkLights,
        baseW: 1.12 * S,
        baseH: 0.16 * S,
        baseD: 1.12 * S,
        rCollarIn: 0.21 * S,
        rCollarOut: 0.32 * S,
        mastX: 0.46 * S,
        mastW: 0.14 * S,
        mastD: 0.18 * S,
        mastBotY: 0.14 * S,
        mastTopY: 2.12 * S,
        railX: 0.35 * S,
        crownW: 1.18 * S,
        crownH: 0.24 * S,
        crownD: 0.34 * S,
        crownY: 2.22 * S,
        carriageY: 1.48 * S,
        rSpindleTop: 0.082 * S,
        rSpindleBot: 0.036 * S,
        augerLen: 1.18 * S,
        rDriveGear: 0.19 * S,
        rTank: 0.155 * S,
        tankX: 0.76 * S,
        consoleX: -0.68 * S,
        rGauge: 0.095 * S,
        portY: 0.56 * S,
        genZ: -0.46 * S
    });

    const matArmor = makeMat('mat_drill_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.62,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_drill_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matAuger = makeMat('mat_drill_auger', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matChrome = makeMat('mat_drill_chrome', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_drill_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matValve = makeMat('mat_drill_valve', 'metal_hardware', {
        color: '#C93B4B', roughness: 0.34, metalness: 0.42, hdrMetalness: 0.70,
        aoAxis: 'radial_z'
    });
    const matBase = makeMat('mat_drill_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matIce = makeMat('mat_drill_ice', 'stone_mineral', {
        color: '#D8F1FF', roughness: 0.18, metalness: 0.06
    });
    const matGlass = makeMat('mat_drill_glass', 'glass_clear', {
        color: '#9EE4FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false
    });
    const matCryo = makeMat('mat_drill_cryo', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });
    const matLamp = makeMat('mat_drill_lamp', 'emissive_core', {
        color: pal.lamp, roughness: 0.12, metalness: 0.06,
        emissive: pal.lamp, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: pal.lamp, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.lamp, nightEmissiveIntensity: 1.65
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.polar_hazard;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_drill_armor) matByName.mat_drill_armor.color.set(p.armor);
        if (matByName.mat_drill_frame) matByName.mat_drill_frame.color.set(p.frame);
        if (matByName.mat_drill_auger) matByName.mat_drill_auger.color.set(p.steel);
        if (matByName.mat_drill_chrome) matByName.mat_drill_chrome.color.set(p.steel);
        if (matByName.mat_drill_brass) matByName.mat_drill_brass.color.set(p.brass);
        if (matByName.mat_drill_base) matByName.mat_drill_base.color.set(p.base);
        if (matByName.mat_drill_cryo) {
            matByName.mat_drill_cryo.color.set(g);
            setDayEmissive(matByName.mat_drill_cryo, g, 0.32);
            setNightEmissive(matByName.mat_drill_cryo, g, 1.50);
        }
        if (matByName.mat_drill_lamp) {
            matByName.mat_drill_lamp.color.set(p.lamp);
            setDayEmissive(matByName.mat_drill_lamp, p.lamp, 0.22);
            setNightEmissive(matByName.mat_drill_lamp, p.lamp, 1.65);
        }
    });

    // ---- 1. Stabilizer Base Platform, Outriggers & Bore Collar ----
    const baseParts = [];
    const baseDeck = markNamedPart(makeMesh(
        'drill_base_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.45)),
        matFrame
    ));
    baseDeck.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseDeck);
    baseParts.push(baseDeck);

    const rubberSkirt = makeMesh(
        'drill_base_skirt',
        makeRoundedBox(L.baseW * 0.94, 0.05 * S, L.baseD * 0.94, 0.014 * S, 1, 2.5),
        matBase
    );
    rubberSkirt.position.set(0, 0.025 * S, 0);
    animGroup.add(rubberSkirt);
    baseParts.push(rubberSkirt);

    const collarProfile = [
        [L.rCollarIn, 0.04 * S],
        [L.rCollarOut + 0.04 * S, 0.04 * S],
        [L.rCollarOut + 0.04 * S, 0.14 * S],
        [L.rCollarOut, 0.16 * S],
        [L.rCollarOut, 0.25 * S],
        [L.rCollarIn + 0.02 * S, 0.25 * S],
        [L.rCollarIn, 0.22 * S],
        [L.rCollarIn, 0.04 * S]
    ];
    const boreCollar = markNamedPart(makeMesh(
        'drill_bore_collar',
        bakeConvexEdgeHighlight(makeLatheProfile(collarProfile, lodSeg(18, 12))),
        matArmor
    ));
    animGroup.add(boreCollar);
    baseParts.push(boreCollar);

    const iceSpecs = [
        { ang: 0.45, dist: 0.34 * S, rx: 0.11 * S, ry: 0.14 * S, rz: 0.09 * S },
        { ang: 2.35, dist: 0.33 * S, rx: 0.09 * S, ry: 0.11 * S, rz: 0.10 * S },
        { ang: 4.10, dist: 0.35 * S, rx: 0.10 * S, ry: 0.12 * S, rz: 0.08 * S }
    ];
    for (let i = 0; i < iceSpecs.length; i++) {
        const sp = iceSpecs[i];
        const rawIce = makeRoundedBox(sp.rx * 2, sp.ry * 2, sp.rz * 2, 0.015 * S, 1, 2.0, 0.65);
        const facetedIce = bakeConvexEdgeHighlight(makeFaceted(rawIce));
        const chunk = makeMesh(`drill_ice_crust_${i + 1}`, facetedIce, matIce);
        chunk.position.set(Math.cos(sp.ang) * sp.dist, L.baseH + sp.ry * 0.35, Math.sin(sp.ang) * sp.dist);
        chunk.rotation.set((rand() - 0.5) * 0.22, sp.ang + 0.3, (rand() - 0.5) * 0.22);
        animGroup.add(chunk);
    }

    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.065 * S, 0.24 * S, 0.016 * S, 2, 2.5));
    const jackGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.055 * S, 0.15 * S], [0.072 * S, 0.16 * S], [0.072 * S, 0.23 * S], [0, 0.23 * S]
    ], lodSeg(12, 8));
    for (let i = 0; i < 4; i++) {
        const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);
        const rInner = 0.48 * S;
        const rOuter = 0.86 * S;

        const arm = makeStrutBetween(
            `drill_outrigger_arm_${i + 1}`,
            [cx * rInner, 0.13 * S, cz * rInner],
            [cx * rOuter, 0.18 * S, cz * rOuter],
            [0.058 * S, 0.048 * S],
            matArmor,
            { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
        );
        baseParts.push(arm);

        const jack = makeMesh(`drill_outrigger_jack_${i + 1}`, jackGeo, matChrome);
        jack.position.set(cx * rOuter, 0.045 * S, cz * rOuter);
        animGroup.add(jack);
        baseParts.push(jack);

        const pad = makeMesh(`drill_outrigger_pad_${i + 1}`, footPadGeo, matBase);
        pad.position.set(cx * rOuter, 0.0325 * S, cz * rOuter);
        pad.rotation.y = ang;
        animGroup.add(pad);
        baseParts.push(pad);

        const brace = makeStrutBetween(
            `drill_outrigger_brace_${i + 1}`,
            [cx * 0.44 * S, 0.46 * S, cz * 0.36 * S],
            [cx * (rOuter - 0.05 * S), 0.18 * S, cz * (rOuter - 0.05 * S)],
            0.026 * S,
            matFrame,
            { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );
        baseParts.push(brace);
    }
    footPadGeo.dispose();
    jackGeo.dispose();

    // ---- 2. Twin-Mast Gantry Derrick, Guide Rails & Crown Block ----
    const gantryParts = [];
    const mastH = L.mastTopY - L.mastBotY;
    const mastGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mastW, mastH, L.mastD, 0.022 * S, 2, 2.5));
    const railGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.028 * S, mastH - 0.04 * S], [0, mastH - 0.04 * S]
    ], lodSeg(10, 8));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const mast = markNamedPart(makeMesh(`drill_gantry_mast_${tag}`, mastGeo, matFrame));
        mast.position.set(sgn * L.mastX, L.mastBotY + mastH * 0.5, 0);
        animGroup.add(mast);
        gantryParts.push(mast);

        const rail = makeMesh(`drill_guide_rail_${tag}`, railGeo, matChrome);
        rail.position.set(sgn * L.railX, L.mastBotY + 0.02 * S, 0);
        animGroup.add(rail);
        gantryParts.push(rail);

        for (const yCap of [0.36 * S, 1.92 * S]) {
            const tie = makeStrutBetween(
                `drill_rail_tie_${tag}_${yCap > S ? 'top' : 'bot'}`,
                [sgn * L.mastX, yCap, 0],
                [sgn * L.railX, yCap, 0],
                0.022 * S,
                matBrass,
                { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
            );
            gantryParts.push(tie);
        }
    }
    mastGeo.dispose();
    railGeo.dispose();

    // Rear gantry cross-braces (strictly aft of carriage/auger sweep at z = -0.26 * S)
    const rearBraceZ = -0.26 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const standTop = makeStrutBetween(
            `drill_rear_standoff_top_${tag}`,
            [sgn * L.mastX, 1.88 * S, -0.06 * S],
            [sgn * L.mastX, 1.88 * S, rearBraceZ],
            0.024 * S,
            matFrame,
            { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
        );
        const standMid = makeStrutBetween(
            `drill_rear_standoff_mid_${tag}`,
            [sgn * L.mastX, 0.96 * S, -0.06 * S],
            [sgn * L.mastX, 0.96 * S, rearBraceZ],
            0.024 * S,
            matFrame,
            { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
        );
        gantryParts.push(standTop, standMid);
    }
    gantryParts.push(
        makeStrutBetween('drill_rear_xbrace_1', [-L.mastX, 0.96 * S, rearBraceZ], [L.mastX, 1.88 * S, rearBraceZ], 0.022 * S, matFrame, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }),
        makeStrutBetween('drill_rear_xbrace_2', [L.mastX, 0.96 * S, rearBraceZ - 0.018 * S], [-L.mastX, 1.88 * S, rearBraceZ - 0.018 * S], 0.022 * S, matFrame, { embed: 0.015 * S, radialSeg: 8, parent: animGroup })
    );

    const crownBlock = markNamedPart(makeMesh(
        'drill_crown_block',
        bakeConvexEdgeHighlight(makeRoundedBox(L.crownW, L.crownH, L.crownD, 0.032 * S, 2, 2.5)),
        matArmor
    ));
    crownBlock.position.set(0, L.crownY, 0);
    animGroup.add(crownBlock);
    gantryParts.push(crownBlock);

    const liftHookGeo = makeTaperedTube(
        [[-0.08 * S, 0, 0], [-0.07 * S, 0.14 * S, 0], [0, 0.18 * S, 0], [0.07 * S, 0.14 * S, 0], [0.08 * S, 0, 0]],
        0.022 * S, 12, 8
    );
    const liftHook = makeMesh('drill_crown_shackle', liftHookGeo, matBrass);
    liftHook.position.set(0, L.crownY + L.crownH * 0.45, 0);
    animGroup.add(liftHook);
    liftHookGeo.dispose();

    const beaconBase = makeMesh(
        'drill_beacon_base',
        makeLatheProfile([[0, 0], [0.078 * S, 0], [0.078 * S, 0.04 * S], [0.058 * S, 0.065 * S], [0, 0.065 * S]], lodSeg(12, 8)),
        matFrame
    );
    beaconBase.position.set(0.38 * S, L.crownY + L.crownH * 0.46, 0);
    const beaconDome = markNamedPart(makeMesh(
        'drill_status_beacon',
        makeLatheProfile([[0, 0], [0.056 * S, 0], [0.062 * S, 0.05 * S], [0.048 * S, 0.095 * S], [0, 0.115 * S]], lodSeg(12, 8)),
        matCryo,
        false
    ));
    beaconDome.position.set(0.38 * S, L.crownY + L.crownH * 0.46 + 0.055 * S, 0);
    animGroup.add(beaconBase, beaconDome);

    if (hasWorkLights) {
        const lightBar = makeMesh(
            'drill_worklight_bar',
            makeRoundedBox(0.84 * S, 0.05 * S, 0.08 * S, 0.012 * S, 1, 2.5),
            matFrame
        );
        lightBar.position.set(0, L.crownY + L.crownH * 0.42, 0.19 * S);
        animGroup.add(lightBar);

        const lampHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.11 * S, 0.11 * S, 0.018 * S, 1, 2.4));
        const lampLensGeo = makeRoundedBox(0.14 * S, 0.075 * S, 0.026 * S, 0.008 * S, 1, 2.4);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lampHead = makeMesh(`drill_worklight_head_${tag}`, lampHousingGeo, matFrame);
            lampHead.position.set(sgn * 0.30 * S, L.crownY + L.crownH * 0.56, 0.21 * S);
            lampHead.rotation.x = 0.24;
            animGroup.add(lampHead);

            const lampLens = makeMesh(`drill_worklight_lens_${tag}`, lampLensGeo, matLamp, false);
            lampLens.position.set(sgn * 0.30 * S, L.crownY + L.crownH * 0.545, 0.258 * S);
            lampLens.rotation.x = 0.24;
            animGroup.add(lampLens);
        }
        lampHousingGeo.dispose();
        lampLensGeo.dispose();
    }

    // ---- 3. Prismatic Drill Carriage & Concentric Rotary Auger ----
    const carriagePivot = markNamedPart(mountPivotAtLocal('drill_carriage_pivot', animGroup, [0, L.carriageY, 0], {
        role: 'drill_feed',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-0.42 * S, 0.14 * S] },
        defaultOpenRatio: 0
    }));

    const gearbox = markNamedPart(makeMesh(
        'drill_gearbox_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.60 * S, 0.36 * S, 0.38 * S, 0.034 * S, 2, 2.5)),
        matArmor
    ));
    gearbox.position.set(0, 0.08 * S, 0);
    carriagePivot.add(gearbox);

    const motorCap = makeMesh(
        'drill_motor_dome',
        makeLatheProfile([
            [0, 0], [0.19 * S, 0], [0.19 * S, 0.12 * S], [0.15 * S, 0.18 * S], [0, 0.19 * S]
        ], lodSeg(16, 10)),
        matFrame
    );
    motorCap.position.set(0, 0.25 * S, 0);
    carriagePivot.add(motorCap);

    const sleeveGeo = makeLatheProfile([
        [0, -0.15 * S], [0.056 * S, -0.15 * S], [0.056 * S, 0.15 * S], [0, 0.15 * S]
    ], lodSeg(12, 8));
    for (const sgn of [-1, 1]) {
        const sleeve = makeMesh(`drill_rail_bushing_${sgn > 0 ? 'l' : 'r'}`, sleeveGeo, matBrass);
        sleeve.position.set(sgn * L.railX, 0.08 * S, 0);
        carriagePivot.add(sleeve);
    }
    sleeveGeo.dispose();

    const matHazard = makeCanvasDecal('mat_drill_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A823';
        for (let x = -h; x < w + h; x += 40) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h);
            ctx2d.lineTo(x + 20, h);
            ctx2d.lineTo(x + 20 + h * 0.45, h * 0.56);
            ctx2d.lineTo(x + h * 0.45, h * 0.56);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CRYO-04', w * 0.5, h * 0.29, w * 0.88);
    }, { width: 256, height: 128, roughness: 0.45, metalness: 0.15 });
    mountSurfaceDecal('drill_gearbox_stencil', gearbox, matHazard, [0.42 * S, 0.19 * S], {
        face: '+z', offsetUV: [0, 0.01 * S], surfaceOffset: 0.0045 * S, parent: carriagePivot
    });

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', carriagePivot, [0, -0.10 * S, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const driveGearGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeCogPoints(10 + augerFlutes * 2, L.rDriveGear, L.rDriveGear * 0.80, 0.48), 0.075 * S, 0.010 * S, { axis: 'y', bevelSegments: 1 })
    );
    const driveGear = markNamedPart(makeMesh('drill_drive_gear', driveGearGeo, matAuger));
    driveGear.position.set(0, -0.04 * S, 0);
    rotorPivot.add(driveGear);
    driveGearGeo.dispose();

    const spindleGeo = makeLatheProfile([
        [0, 0.06 * S],
        [L.rSpindleTop, 0.06 * S],
        [L.rSpindleTop, -0.14 * S],
        [L.rSpindleTop * 0.88, -0.22 * S],
        [L.rSpindleBot * 1.45, -0.96 * S],
        [L.rSpindleBot, -1.06 * S],
        [0, -L.augerLen]
    ], lodSeg(16, 10));
    const spindle = markNamedPart(makeMesh('drill_auger_spindle', spindleGeo, matAuger));
    rotorPivot.add(spindle);
    spindleGeo.dispose();

    const evalSpindleR = (yVal) => {
        const t = clamp((-0.18 * S - yVal) / (0.80 * S), 0, 1, 0);
        return (L.rSpindleTop * 0.88) * (1 - t) + (L.rSpindleBot * 1.45) * t;
    };
    for (let f = 0; f < augerFlutes; f++) {
        const helixGeo = wrapRibbonOnSurface(evalSpindleR, -0.96 * S, -0.18 * S, {
            turns: 2.6,
            samples: lodSeg(42, 24),
            thickness: 0.018 * S,
            width: 0.072 * S,
            embed: 0.014 * S,
            startDeg: (f * 360) / augerFlutes,
            profile: 'ribbon'
        });
        const blade = markNamedPart(makeMesh(`drill_auger_flight_${f + 1}`, helixGeo, matAuger));
        rotorPivot.add(blade);
    }

    const cutterCrownGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeCogPoints(6 + augerFlutes * 2, 0.135 * S, 0.088 * S, 0.52), 0.055 * S, 0.009 * S, { axis: 'y', bevelSegments: 1 })
    );
    const cutterCrown = makeMesh('drill_cutter_crown', cutterCrownGeo, matAuger);
    cutterCrown.position.set(0, -0.98 * S, 0);
    rotorPivot.add(cutterCrown);
    cutterCrownGeo.dispose();

    // ---- 4. Left Side (+X): Cryo-Slurry Extraction Tank & Port A ----
    const flangeGeo = makeLatheProfile([
        [0.065 * S, 0], [0.13 * S, 0], [0.13 * S, 0.036 * S],
        [0.095 * S, 0.036 * S], [0.095 * S, 0.15 * S], [0.065 * S, 0.15 * S]
    ], lodSeg(14, 10));

    if (hasCryoTank) {
        const tankStand = makeMesh(
            'drill_cryo_tank_cradle',
            makeRoundedBox(0.36 * S, 0.14 * S, 0.34 * S, 0.02 * S, 1, 2.5),
            matFrame
        );
        tankStand.position.set(L.tankX - 0.04 * S, 0.21 * S, 0);
        animGroup.add(tankStand);

        const capGeo = makeLatheProfile([
            [0, 0], [L.rTank + 0.022 * S, 0], [L.rTank + 0.022 * S, 0.065 * S],
            [L.rTank * 0.78, 0.10 * S], [0, 0.10 * S]
        ], lodSeg(16, 10));
        const botCap = makeMesh('drill_cryo_tank_botcap', capGeo, matBrass);
        botCap.position.set(L.tankX, 0.27 * S, 0);
        const topCap = makeMesh('drill_cryo_tank_topcap', capGeo, matBrass);
        topCap.rotation.z = Math.PI;
        topCap.position.set(L.tankX, 1.24 * S, 0);
        animGroup.add(botCap, topCap);
        capGeo.dispose();

        const glassCylGeo = makeLatheProfile([
            [0, 0], [L.rTank, 0], [L.rTank, 0.84 * S], [0, 0.84 * S]
        ], lodSeg(18, 12));
        const cryoGlass = markNamedPart(makeMesh('drill_cryo_sight_glass', glassCylGeo, matGlass, false));
        cryoGlass.position.set(L.tankX, 0.34 * S, 0);
        animGroup.add(cryoGlass);
        glassCylGeo.dispose();

        const coreCylGeo = makeLatheProfile([
            [0, 0], [L.rTank * 0.76, 0], [L.rTank * 0.76, 0.62 * S], [0, 0.62 * S]
        ], lodSeg(14, 10));
        const cryoCore = markNamedPart(makeMesh('drill_cryo_slurry_core', coreCylGeo, matCryo, false));
        cryoCore.position.set(L.tankX, 0.38 * S, 0);
        animGroup.add(cryoCore);
        coreCylGeo.dispose();

        const transferPipeGeo = makeTaperedTube([
            [L.rCollarOut - 0.02 * S, 0.18 * S, 0.04 * S],
            [0.50 * S, 0.24 * S, 0.12 * S],
            [L.tankX, 0.30 * S, 0.08 * S]
        ], 0.036 * S, 12, 8);
        animGroup.add(makeMesh('drill_slurry_manifold_pipe', transferPipeGeo, matChrome));
        transferPipeGeo.dispose();

        for (const yBrace of [0.58 * S, 1.02 * S]) {
            makeStrutBetween(`drill_tank_tie_${yBrace > 0.8 * S ? 'top' : 'bot'}`, [L.mastX, yBrace, 0], [L.tankX - L.rTank * 0.8, yBrace, 0], 0.024 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
        }

        const portA = makeMesh('drill_pipe_flange_a', flangeGeo, matFrame);
        portA.rotation.z = -Math.PI * 0.5;
        portA.position.set(L.tankX + L.rTank - 0.02 * S, L.portY, 0);
        animGroup.add(portA);
    } else {
        const portA = makeMesh('drill_pipe_flange_a', flangeGeo, matFrame);
        portA.rotation.z = -Math.PI * 0.5;
        portA.position.set(L.mastX + L.mastW * 0.45, L.portY, 0);
        animGroup.add(portA);
    }

    // ---- 5. Right Side (-X): Control Console, Pressure Gauge & Valve Wheel ----
    const consoleCabinet = markNamedPart(makeMesh(
        'drill_control_console',
        makeRecessedPanel(0.34 * S, 0.50 * S, 0.24 * S, 0.035 * S, 0.03 * S, 0.012 * S, { face: '+z' }),
        matFrame
    ));
    consoleCabinet.position.set(L.consoleX, 0.88 * S, 0.02 * S);
    animGroup.add(consoleCabinet);

    makeStrutBetween('drill_console_bracket_top', [-L.mastX, 1.04 * S, 0], [L.consoleX + 0.14 * S, 1.04 * S, 0.02 * S], 0.026 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('drill_console_bracket_bot', [-L.mastX, 0.72 * S, 0], [L.consoleX + 0.14 * S, 0.72 * S, 0.02 * S], 0.026 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });

    const matTelemetry = makeCanvasDecal('mat_drill_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1724';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('DEPTH -42.8m', 24, 58, w - 48);
        ctx2d.fillStyle = '#E2F1FF';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('TEMP  -68 C', 24, 102, w - 48);
        ctx2d.fillStyle = '#1E3A5F';
        ctx2d.fillRect(24, 134, w - 48, 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(24, 134, (w - 48) * 0.72, 28);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('AUGER ACTIVE', 24, 210, w - 48);
    }, {
        width: 256, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('drill_telemetry_screen', consoleCabinet, matTelemetry, [0.24 * S, 0.36 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.03 * S, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const gaugeDrumGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rGauge, -0.04 * S], [L.rGauge, 0.04 * S], [0, 0.04 * S]
    ], lodSeg(16, 10));
    gaugeDrumGeo.rotateX(Math.PI * 0.5);
    const gaugeDrum = markNamedPart(makeMesh('drill_pressure_gauge_drum', gaugeDrumGeo, matBrass));
    gaugeDrum.position.set(L.consoleX, 1.24 * S, 0.04 * S);
    animGroup.add(gaugeDrum);
    gaugeDrumGeo.dispose();

    makeStrutBetween('drill_gauge_stem', [L.consoleX, 1.12 * S, 0.04 * S], [L.consoleX, 1.18 * S, 0.04 * S], 0.020 * S, matBrass, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });

    const matGauge = makeCanvasDecal('mat_drill_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE6F0';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 1.1, Math.PI * 1.85); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });
    const gaugeDialSize = L.rGauge * 1.72;
    mountSurfaceDecal('drill_pressure_gauge_dial', gaugeDrum, matGauge, [gaugeDialSize, gaugeDialSize], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const valvePivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.consoleX, 0.56 * S, 0.16 * S], {
        role: 'valve_wheel', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const valveRimGeo = new THREE.TorusGeometry(0.11 * S, 0.018 * S, 8, lodSeg(16, 10));
    valvePivot.add(makeMesh('drill_valve_rim', valveRimGeo, matValve));
    valveRimGeo.dispose();
    const valveSpokeGeo = makeRoundedBox(0.20 * S, 0.020 * S, 0.020 * S, 0.005 * S, 1, 2.5);
    const vSpoke1 = makeMesh('drill_valve_spoke_1', valveSpokeGeo, matValve);
    const vSpoke2 = makeMesh('drill_valve_spoke_2', valveSpokeGeo, matValve);
    vSpoke2.rotation.z = Math.PI * 0.5;
    valvePivot.add(vSpoke1, vSpoke2);
    valveSpokeGeo.dispose();
    makeStrutBetween('drill_valve_stem', [-L.mastX, 0.56 * S, 0.06 * S], [L.consoleX, 0.56 * S, 0.14 * S], 0.022 * S, matBrass, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });

    const portB = makeMesh('drill_pipe_flange_b', flangeGeo, matFrame);
    portB.rotation.z = Math.PI * 0.5;
    portB.position.set(L.consoleX - 0.10 * S, L.portY, 0);
    animGroup.add(portB);
    flangeGeo.dispose();

    // ---- 6. Rear (-Z): Power Generator, Cooling Fins & Exhaust Stack ----
    const genBox = markNamedPart(makeMesh(
        'drill_rear_generator',
        bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.54 * S, 0.34 * S, 0.03 * S, 2, 2.5)),
        matFrame
    ));
    genBox.position.set(0, L.baseH + 0.25 * S, L.genZ);
    animGroup.add(genBox);
    baseParts.push(genBox);

    const finGeo = makeRoundedBox(0.54 * S, 0.028 * S, 0.06 * S, 0.007 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`drill_gen_cooling_fin_${f + 1}`, finGeo, matArmor);
        fin.position.set(0, L.baseH + 0.10 * S + f * 0.105 * S, L.genZ - 0.18 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const exhaustPipeGeo = makeTaperedTube([
        [0.22 * S, L.baseH + 0.50 * S, L.genZ],
        [0.22 * S, 1.24 * S, L.genZ],
        [0.25 * S, 1.38 * S, L.genZ - 0.05 * S]
    ], [0.044 * S, 0.042 * S, 0.038 * S], 12, 10);
    animGroup.add(makeMesh('drill_exhaust_stack', exhaustPipeGeo, matChrome));
    exhaustPipeGeo.dispose();

    const mufflerGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.072 * S, 0.26 * S], [0, 0.26 * S]
    ], lodSeg(12, 8));
    const muffler = makeMesh('drill_exhaust_muffler', mufflerGeo, matFrame);
    muffler.position.set(0.22 * S, 0.86 * S, L.genZ);
    animGroup.add(muffler);
    mufflerGeo.dispose();

    const cableGeo = makeTaperedTube([
        [-0.20 * S, L.baseH + 0.50 * S, L.genZ],
        [-L.mastX - 0.03 * S, 0.88 * S, -0.18 * S],
        [-L.mastX - 0.03 * S, 1.56 * S, -0.12 * S],
        [-0.24 * S, 1.62 * S, -0.12 * S]
    ], 0.022 * S, 16, 8);
    animGroup.add(makeMesh('drill_power_conduit', cableGeo, matBase));
    cableGeo.dispose();

    // ---- 7. Sockets & Analytical Colliders ----
    const portAX = hasCryoTank ? (L.tankX + L.rTank + 0.13 * S) : (L.mastX + L.mastW * 0.45 + 0.15 * S);
    addSocket('port_a', animGroup, [portAX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.consoleX - 0.25 * S, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_origin', animGroup, [0, 0.10 * S, 0], [0, 0, 0], { accepts: ['vfx_impact'] });

    addAutoCollider(baseParts, { name: 'col_drill_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(gantryParts, { name: 'col_drill_gantry', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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