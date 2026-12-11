// Asset: cyber_bike | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16A_wheeled_aircraft) | Rig: wheeled_vehicle
// Sculpted futuristic cyber superbike with inverted forks, telescoping monoshock, hinged fusion core hatch, and 512px HUD/livery.

export const meta = {
    id: 'cyber_bike',
    name: 'Cyber Bike',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.45,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['driveable_vehicle', 'steerable_fork', 'openable_core_hatch'],
    sceneTags: ['vehicle', 'motorcycle', 'cyberpunk', 'superbike', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'neo_crimson',
            options: ['neo_crimson', 'cyber_obsidian', 'cobalt_pulse']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        wheelbase: { type: 'number', group: 'proportion', default: 1.68, min: 1.52, max: 1.88, step: 0.06 },
        hasAeroWingpack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Neo Crimson Aero',
            values: { colorway: 'neo_crimson', accentColor: '', wheelbase: 1.68, hasAeroWingpack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Streetfighter Compact',
            values: { colorway: 'cobalt_pulse', accentColor: '', wheelbase: 1.52, hasAeroWingpack: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Longbase Core Open',
            values: { colorway: 'neo_crimson', accentColor: '', wheelbase: 1.88, hasAeroWingpack: true, openAmount: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Obsidian Night Run',
            values: { colorway: 'cyber_obsidian', accentColor: '#00E5FF', wheelbase: 1.74, hasAeroWingpack: true, openAmount: 0.2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Cobalt Naked Service',
            values: { colorway: 'cobalt_pulse', accentColor: '#FF9E2C', wheelbase: 1.62, hasAeroWingpack: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['neon_cyber_hovercar', 'cyber_street_charging_dock', 'cyberpunk_street_rider', 'neo_city_expressway'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        buildVehicleWheel, buildTelescopingPiston,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeCurvedPatch, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neo_crimson', 'cyber_obsidian', 'cobalt_pulse'], 'neo_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wheelbase = clamp(options.wheelbase, 1.52, 1.88, 1.68);
    const hasAeroWingpack = options.hasAeroWingpack !== undefined ? Boolean(options.hasAeroWingpack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wheelbase, hasAeroWingpack, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft',
        rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        neo_crimson: {
            body: '#C93B4B',
            secondary: '#262B35',
            frame: '#3A414A',
            fork: '#D4A24C',
            rim: '#B8C4D0',
            caliper: '#FF9E2C',
            seat: '#2C3038',
            neon: '#00E5FF',
            code: 'CYB-09'
        },
        cyber_obsidian: {
            body: '#2C323E',
            secondary: '#1B1F27',
            frame: '#434B58',
            fork: '#9BA6B4',
            rim: '#7E8896',
            caliper: '#00E5FF',
            seat: '#1E222A',
            neon: '#00E5FF',
            code: 'OBS-77'
        },
        cobalt_pulse: {
            body: '#2F6FD6',
            secondary: '#222833',
            frame: '#3E4652',
            fork: '#D4A24C',
            rim: '#C8D3DE',
            caliper: '#FF3B6B',
            seat: '#2A2E37',
            neon: '#FF9E2C',
            code: 'PLS-42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.neo_crimson;
    const neonHex = resolveHex(accentColor, pal.neon);

    const wb = wheelbase * S;
    const L = strictLayout({
        S,
        wb,
        rFrontWheel: 0.36 * S,
        rRearWheel: 0.39 * S,
        tireWFront: 0.21 * S,
        tireWRear: 0.28 * S,
        frontAxleZ: wb * 0.52,
        rearAxleZ: -wb * 0.48,
        groundClearance: 0.19 * S,
        bodyHalfW: 0.27 * S,
        seatY: 0.78 * S,
        seatZ: -wb * 0.16,
        tankTopY: 1.03 * S,
        tankZ: wb * 0.14,
        steerPivotY: 0.94 * S,
        steerPivotZ: wb * 0.34,
        swingarmPivotY: 0.43 * S,
        swingarmPivotZ: -wb * 0.12,
        tailTipZ: -wb * 0.64,
        noseTipZ: wb * 0.68,
        rForkUpper: 0.032 * S,
        rForkLower: 0.025 * S,
        rGrip: 0.024 * S,
        rCore: 0.056 * S,
        hasAeroWingpack,
        openAmount
    });

    const matBody = makeMat('mat_bike_body', 'primary_surface', {
        color: pal.body,
        roughness: roleProfile.roughnessLadder.armorOrPaint || 0.22,
        metalness: 0.18,
        hdrClearcoat: 0.84,
        hdrClearcoatRoughness: 0.12
    });
    const matCarbon = makeMat('mat_bike_carbon', 'secondary_trim', {
        color: pal.secondary,
        roughness: 0.62,
        metalness: 0.10,
        microKind: 'carbon_weave'
    });
    const matFrame = makeMat('mat_bike_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.32,
        metalness: 0.54,
        hdrMetalness: 0.86,
        microKind: 'panel_lines'
    });
    const matForkGold = makeMat('mat_bike_fork_gold', 'metal_hardware', {
        color: pal.fork,
        roughness: 0.22,
        metalness: 0.56,
        hdrMetalness: 0.92
    });
    const matChrome = makeMat('mat_bike_chrome', 'metal_hardware', {
        color: '#D6DFE8',
        roughness: 0.16,
        metalness: 0.58,
        hdrMetalness: 0.94
    });
    const matSeat = makeMat('mat_bike_seat', 'cloth_accent', {
        color: pal.seat,
        roughness: 0.74,
        metalness: 0.04,
        microKind: 'leather'
    });
    const matGrip = makeMat('mat_bike_grip', 'secondary_trim', {
        color: '#1D2128',
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'knurled_grip'
    });
    const matTire = makeMat('mat_bike_tire', 'secondary_trim', {
        color: '#1E2229',
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber',
        aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_bike_rim', 'metal_hardware', {
        color: pal.rim,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_bike_rotor', 'metal_hardware', {
        color: '#6C7480',
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.86,
        aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_bike_caliper', 'primary_surface', {
        color: pal.caliper,
        roughness: 0.26,
        metalness: 0.22,
        aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_bike_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.09,
        metalness: 0.14,
        transparent: true,
        opacity: 0.50,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matNeon = makeMat('mat_bike_neon', 'emissive_core', {
        color: neonHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: neonHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: neonHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: neonHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true,
        aoAxis: 'radial_x'
    });
    const matTailLed = makeMat('mat_bike_tail_led', 'emissive_core', {
        color: '#FF2A44',
        roughness: 0.14,
        metalness: 0.05,
        emissive: '#FF2A44',
        emissiveIntensity: nightMode ? 1.5 : 0.30,
        dayEmissive: '#FF2A44',
        dayEmissiveIntensity: 0.30,
        nightEmissive: '#FF2A44',
        nightEmissiveIntensity: 1.5,
        nightUseAccent: false
    });

    const hudDecalMat = makeCanvasDecal('mat_bike_hud', (ctx, w, h) => {
        ctx.fillStyle = '#0B1018';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = neonHex;
        ctx.lineWidth = 5;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#182436';
        for (let i = 0; i < 12; i++) {
            const bx = 28 + i * 24;
            const bh = 22 + i * 5;
            ctx.fillStyle = i < 9 ? neonHex : '#FF3B6B';
            ctx.fillRect(bx, h - 42 - bh, 16, bh);
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 74px monospace';
        ctx.textAlign = 'right';
        ctx.fillText('288', w - 26, 118, 175);
        ctx.fillStyle = neonHex;
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('KM/H  GEAR 6', w - 26, 152, 180);
        ctx.textAlign = 'left';
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('CORE 98%', 28, 56, 180);
    }, {
        width: 512,
        height: 256,
        transparent: false,
        roughness: 0.12,
        metalness: 0.05,
        emissive: '#FFFFFF',
        emissiveIntensity: nightMode ? 0.85 : 0.25,
        dayEmissive: '#FFFFFF',
        dayEmissiveIntensity: 0.25,
        nightEmissive: '#FFFFFF',
        nightEmissiveIntensity: 0.85
    });

    const liveryDecalMat = makeCanvasDecal('mat_bike_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#EEF5FB';
        ctx.beginPath();
        ctx.moveTo(28, 44);
        ctx.lineTo(w - 86, 44);
        ctx.lineTo(w - 46, 96);
        ctx.lineTo(68, 96);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = neonHex;
        ctx.fillRect(46, 112, w - 110, 16);
        ctx.fillStyle = '#181C24';
        ctx.font = 'bold 46px monospace';
        ctx.textAlign = 'left';
        ctx.fillText(pal.code, 76, 86, w - 160);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('APEX-V10 DRIVE', 54, 168, w - 110);
    }, { width: 512, height: 256, transparent: true, roughness: 0.30, metalness: 0.12 });

    const plateDecalMat = makeCanvasDecal('mat_bike_plate', (ctx, w, h) => {
        ctx.fillStyle = '#141923';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = neonHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 66px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('NEO-2099', w * 0.5, h * 0.62, w - 44);
    }, { width: 256, height: 128, transparent: false, roughness: 0.36, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neo_crimson;
        const nx = rHex(applied.accentColor, p.neon);
        if (matByName.mat_bike_body) matByName.mat_bike_body.color.set(p.body);
        if (matByName.mat_bike_carbon) matByName.mat_bike_carbon.color.set(p.secondary);
        if (matByName.mat_bike_frame) matByName.mat_bike_frame.color.set(p.frame);
        if (matByName.mat_bike_fork_gold) matByName.mat_bike_fork_gold.color.set(p.fork);
        if (matByName.mat_bike_rim) matByName.mat_bike_rim.color.set(p.rim);
        if (matByName.mat_bike_caliper) matByName.mat_bike_caliper.color.set(p.caliper);
        if (matByName.mat_bike_seat) matByName.mat_bike_seat.color.set(p.seat);
        if (matByName.mat_bike_neon) {
            matByName.mat_bike_neon.color.set(nx);
            setDayEmissive(matByName.mat_bike_neon, nx, 0.35);
            setNightEmissive(matByName.mat_bike_neon, nx, 1.55);
        }
    });

    // ---- 1. Single-Root Kinematic Tree: anim_root -> chassis_pivot ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis',
        order: 'YXZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-8, 8], z: [-28, 28] }
    }));

    // ---- 2. Main Sculpted Spine Chassis, Engine Core & Belly Pan ----
    const spinePath = [
        [0, L.seatY - 0.04 * S, L.rearAxleZ + 0.16 * S],
        [0, L.seatY - 0.06 * S, L.seatZ],
        [0, L.tankTopY - 0.12 * S, L.tankZ],
        [0, L.steerPivotY - 0.02 * S, L.steerPivotZ - 0.04 * S]
    ];
    const spineStations = [
        { t: 0.0, profile: 'd_trim', scaleX: 0.11 * S, scaleY: 0.16 * S },
        { t: 0.35, profile: 'd_trim', scaleX: 0.14 * S, scaleY: 0.21 * S },
        { t: 0.72, profile: 'd_trim', scaleX: 0.18 * S, scaleY: 0.25 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.13 * S, scaleY: 0.17 * S }
    ];
    const spineGeo = makeLoftSurface(spinePath, spineStations, {
        tubularSeg: lodSeg(14, 10),
        radialSeg: lodSeg(12, 8),
        normalHint: [0, 1, 0],
        binormalHint: [1, 0, 0]
    });
    chassisPivot.add(markNamedPart(makeMesh('bike_spine_tank', bakeConvexEdgeHighlight(spineGeo), matBody)));
    spineGeo.dispose();

    const engineCore = makeMesh(
        'bike_engine_block',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.34 * S, 0.56 * S, 0.028 * S, 2, 2.4)),
        matFrame
    );
    engineCore.position.set(0, L.groundClearance + 0.23 * S, L.tankZ - 0.16 * S);
    chassisPivot.add(markNamedPart(engineCore));

    for (let i = 0; i < 4; i++) {
        const finY = L.groundClearance + (0.14 + i * 0.055) * S;
        const fin = makeMesh(
            `engine_cooling_fin_${i + 1}`,
            makeRoundedBox(0.36 * S, 0.016 * S, 0.44 * S, 0.005 * S, 1, 2.4),
            matChrome
        );
        fin.position.set(0, finY, L.tankZ - 0.16 * S);
        chassisPivot.add(fin);
    }

    const bellyProfile = [
        [L.swingarmPivotZ - 0.06 * S, L.groundClearance + 0.02 * S],
        [L.tankZ + 0.18 * S, L.groundClearance],
        [L.steerPivotZ + 0.08 * S, L.groundClearance + 0.14 * S],
        [L.steerPivotZ - 0.04 * S, L.groundClearance + 0.24 * S],
        [L.swingarmPivotZ + 0.04 * S, L.groundClearance + 0.18 * S]
    ];
    const bellyGeo = makeBeveledExtrude(bellyProfile, 0.34 * S, 0.016 * S, { axis: 'x', bevelSegments: 2 });
    chassisPivot.add(markNamedPart(makeMesh('bike_belly_pan', bakeConvexEdgeHighlight(bellyGeo), matCarbon)));
    bellyGeo.dispose();

    // Sculpted Side Fairings + Recessed Air Intakes + 512px Livery
    const fairingProfile = [
        [L.swingarmPivotZ + 0.06 * S, L.groundClearance + 0.24 * S],
        [L.steerPivotZ + 0.14 * S, L.groundClearance + 0.30 * S],
        [L.noseTipZ - 0.06 * S, L.steerPivotY - 0.16 * S],
        [L.steerPivotZ + 0.04 * S, L.tankTopY - 0.06 * S],
        [L.tankZ - 0.08 * S, L.tankTopY - 0.04 * S],
        [L.swingarmPivotZ + 0.02 * S, L.seatY - 0.06 * S]
    ];
    const fairingGeo = makeBeveledExtrude(fairingProfile, 0.075 * S, 0.016 * S, { axis: 'x', bevelSegments: 2 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fairing = makeMesh(`side_fairing_${tag}`, bakeConvexEdgeHighlight(fairingGeo), matBody);
        fairing.position.set(sgn * (L.bodyHalfW - 0.025 * S), 0, 0);
        chassisPivot.add(markNamedPart(fairing));

        const intake = makeMesh(
            `side_air_intake_${tag}`,
            makeRecessedPanel(0.055 * S, 0.14 * S, 0.28 * S, 0.018 * S, 0.028 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matCarbon
        );
        intake.position.set(sgn * (L.bodyHalfW + 0.016 * S), L.groundClearance + 0.44 * S, L.tankZ + 0.10 * S);
        chassisPivot.add(intake);

        mountSurfaceDecal(`fairing_livery_${tag}`, fairing, liveryDecalMat, [0.34 * S, 0.17 * S], {
            face: sgn > 0 ? '+x' : '-x',
            surfaceOffset: 0.0045,
            offsetUV: [0.02 * S, 0.03 * S],
            conformToSurface: 'auto',
            parent: chassisPivot
        });

        const frameSpar = makeStrutBetween(
            `chassis_trellis_${tag}`,
            [sgn * 0.15 * S, L.steerPivotY - 0.04 * S, L.steerPivotZ - 0.05 * S],
            [sgn * 0.16 * S, L.swingarmPivotY + 0.04 * S, L.swingarmPivotZ],
            0.024 * S,
            matFrame,
            { embed: 0.02 * S, parent: chassisPivot }
        );
        frameSpar.castShadow = true;

        const conduitPts = [
            [sgn * 0.17 * S, L.groundClearance + 0.32 * S, L.tankZ + 0.04 * S],
            [sgn * 0.19 * S, L.groundClearance + 0.28 * S, L.tankZ - 0.16 * S],
            [sgn * 0.17 * S, L.swingarmPivotY + 0.06 * S, L.swingarmPivotZ - 0.02 * S]
        ];
        const conduitGeo = makeTaperedTube(conduitPts, 0.013 * S, lodSeg(10, 6), 8);
        chassisPivot.add(makeMesh(`hv_conduit_${tag}`, conduitGeo, matForkGold));
        conduitGeo.dispose();

        // Rider Footpegs & Controls
        makeStrutBetween(
            `rider_footpeg_${tag}`,
            [sgn * 0.16 * S, L.groundClearance + 0.18 * S, L.seatZ + 0.06 * S],
            [sgn * 0.30 * S, L.groundClearance + 0.18 * S, L.seatZ + 0.06 * S],
            0.016 * S,
            matChrome,
            { embed: 0.015 * S, parent: chassisPivot }
        );
        const pegTip = makeMesh(`footpeg_rubber_${tag}`, makeRoundedBox(0.07 * S, 0.032 * S, 0.034 * S, 0.008 * S, 1, 2.2), matGrip);
        pegTip.position.set(sgn * 0.28 * S, L.groundClearance + 0.18 * S, L.seatZ + 0.06 * S);
        chassisPivot.add(pegTip);
    }
    fairingGeo.dispose();

    // ---- 3. Contoured Rider Saddle & Cantilevered Cyber Tail Cowl ----
    const saddleMain = makeMesh(
        'rider_saddle_cushion',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.095 * S, 0.42 * S, 0.036 * S, 2, 2.4, 0.90)),
        matSeat
    );
    saddleMain.position.set(0, L.seatY, L.seatZ);
    const saddleBolster = makeMesh(
        'rider_saddle_bolster',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.11 * S, 0.14 * S, 0.032 * S, 2, 2.4)),
        matSeat
    );
    saddleBolster.position.set(0, L.seatY + 0.045 * S, L.seatZ - 0.20 * S);
    saddleBolster.rotation.x = -0.35;
    chassisPivot.add(markNamedPart(saddleMain), saddleBolster);

    const tailProfile = [
        [L.seatZ - 0.14 * S, L.seatY - 0.08 * S],
        [L.rearAxleZ + 0.12 * S, L.seatY + 0.02 * S],
        [L.tailTipZ, L.seatY + 0.18 * S],
        [L.tailTipZ + 0.08 * S, L.seatY + 0.24 * S],
        [L.seatZ - 0.12 * S, L.seatY + 0.06 * S]
    ];
    const tailGeo = makeBeveledExtrude(tailProfile, 0.26 * S, 0.022 * S, { axis: 'x', bevelSegments: 2 });
    const tailCowl = makeMesh('bike_tail_cowl', bakeConvexEdgeHighlight(tailGeo), matBody);
    chassisPivot.add(markNamedPart(tailCowl));
    tailGeo.dispose();

    const tailLightBar = makeMesh('tail_led_blade', makeRoundedBox(0.24 * S, 0.036 * S, 0.055 * S, 0.010 * S, 1, 2.4), matTailLed, false);
    tailLightBar.position.set(0, L.seatY + 0.19 * S, L.tailTipZ + 0.02 * S);
    chassisPivot.add(tailLightBar);

    const plateBracket = makeStrutBetween(
        'rear_plate_bracket',
        [0, L.seatY + 0.10 * S, L.tailTipZ + 0.12 * S],
        [0, L.rRearWheel + 0.28 * S, L.tailTipZ + 0.04 * S],
        0.016 * S,
        matCarbon,
        { embed: 0.02 * S, parent: chassisPivot }
    );
    plateBracket.castShadow = true;
    const rearPlate = makeMesh('rear_cyber_plate', makeRoundedBox(0.18 * S, 0.095 * S, 0.018 * S, 0.005 * S, 1, 2.2), matCarbon);
    rearPlate.position.set(0, L.rRearWheel + 0.27 * S, L.tailTipZ + 0.025 * S);
    rearPlate.rotation.x = 0.28;
    chassisPivot.add(rearPlate);
    mountSurfaceDecal('rear_plate_decal', rearPlate, plateDecalMat, [0.16 * S, 0.08 * S], {
        face: '-z',
        surfaceOffset: 0.004,
        parent: rearPlate
    });

    // ---- 4. Top-Spine Recessed Fusion Core Bay + Hinged core_hatch_pivot + core_pivot ----
    const bayPanel = makeMesh(
        'fusion_core_bay',
        makeRecessedPanel(0.22 * S, 0.075 * S, 0.28 * S, 0.024 * S, 0.048 * S, 0.008 * S, { upAxis: '+y' }),
        matCarbon
    );
    bayPanel.position.set(0, L.tankTopY - 0.01 * S, L.tankZ - 0.02 * S);
    chassisPivot.add(markNamedPart(bayPanel));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', chassisPivot, [0, L.tankTopY - 0.005 * S, L.tankZ - 0.02 * S], {
        role: 'energy_core',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z' }
    }));
    const coreGeo = makeLatheProfile([
        [0, -0.095 * S],
        [L.rCore * 0.85, -0.095 * S],
        [L.rCore, -0.075 * S],
        [L.rCore, 0.075 * S],
        [L.rCore * 0.85, 0.095 * S],
        [0, 0.095 * S]
    ], lodSeg(14, 10));
    coreGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('fusion_core_cell', coreGeo, matNeon, false));
    coreGeo.dispose();
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`core_cap_${sgn > 0 ? 'f' : 'r'}`, makeRoundedBox(0.11 * S, 0.075 * S, 0.03 * S, 0.012 * S, 1, 2.2), matForkGold);
        cap.position.set(0, 0, sgn * 0.085 * S);
        corePivot.add(cap);
    }

    const coreHatchPivot = markNamedPart(mountPivotAtLocal('core_hatch_pivot', chassisPivot, [0, L.tankTopY + 0.032 * S, L.tankZ - 0.16 * S], {
        role: 'hatch_hinge',
        axes: ['x'],
        limitsDeg: { x: [-58, 0] },
        defaultOpenRatio: openAmount
    }));
    const coreHatchOffset = makeOffsetGroup(coreHatchPivot, 'core_hatch_offset', { rot: [-openAmount * 0.92, 0, 0] });
    const hatchLid = makeMesh(
        'fusion_core_hatch_lid',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.032 * S, 0.29 * S, 0.012 * S, 2, 2.4)),
        matBody
    );
    hatchLid.position.set(0, 0.014 * S, 0.14 * S);
    const hatchGlass = makeMesh('fusion_core_window', makeRoundedBox(0.10 * S, 0.022 * S, 0.18 * S, 0.006 * S, 1, 2.2), matGlass, false);
    hatchGlass.position.set(0, 0.026 * S, 0.14 * S);
    coreHatchOffset.add(hatchLid, hatchGlass);

    // ---- 5. Front Steerable Fork Assembly (steer_f_pivot -> wheel_f_pivot) ----
    const steerFPivot = markNamedPart(mountPivotAtLocal('steer_f_pivot', chassisPivot, [0, L.steerPivotY, L.steerPivotZ], {
        role: 'wheel_steer',
        axes: ['y'],
        limitsDeg: { y: [-34, 34] }
    }));

    const localFrontWheelY = L.rFrontWheel - L.steerPivotY;
    const localFrontWheelZ = L.frontAxleZ - L.steerPivotZ;

    // Upper & Lower Triple-Tree Clamps
    const upperClamp = makeMesh('triple_tree_upper', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.038 * S, 0.12 * S, 0.010 * S, 2, 2.4)), matFrame);
    upperClamp.position.set(0, 0.04 * S, 0);
    const lowerClamp = makeMesh('triple_tree_lower', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.042 * S, 0.12 * S, 0.010 * S, 2, 2.4)), matFrame);
    lowerClamp.position.set(0, -0.14 * S, 0.05 * S);
    steerFPivot.add(upperClamp, lowerClamp);

    // Twin Inverted Telescopic Front Fork Stanchions + Axle Lugs
    const forkHalfX = L.tireWFront * 0.5 + 0.048 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const forkTop = [sgn * forkHalfX, 0.06 * S, -0.01 * S];
        const forkMid = [sgn * forkHalfX, localFrontWheelY * 0.56, localFrontWheelZ * 0.56];
        const forkBot = [sgn * forkHalfX, localFrontWheelY, localFrontWheelZ];
        makeStrutBetween(`fork_upper_${tag}`, forkTop, forkMid, L.rForkUpper, matForkGold, { embed: 0.02 * S, parent: steerFPivot });
        makeStrutBetween(`fork_lower_${tag}`, forkMid, forkBot, L.rForkLower, matChrome, { embed: 0.025 * S, parent: steerFPivot });

        const axleLug = makeMesh(`front_axle_lug_${tag}`, makeRoundedBox(0.045 * S, 0.085 * S, 0.095 * S, 0.012 * S, 1, 2.2), matFrame);
        axleLug.position.set(sgn * forkHalfX, localFrontWheelY, localFrontWheelZ);
        steerFPivot.add(axleLug);

        // Clip-on Handlebars, Grips, Brake Levers & Bar-End Mirrors
        const barPts = [
            [sgn * 0.11 * S, 0.06 * S, -0.01 * S],
            [sgn * 0.24 * S, 0.05 * S, -0.06 * S],
            [sgn * 0.37 * S, 0.02 * S, -0.11 * S]
        ];
        const barGeo = makeTaperedTube(barPts, 0.016 * S, 8, 8);
        steerFPivot.add(makeMesh(`handlebar_${tag}`, barGeo, matFrame));
        barGeo.dispose();

        const gripPts = [
            [sgn * 0.24 * S, 0.05 * S, -0.06 * S],
            [sgn * 0.37 * S, 0.02 * S, -0.11 * S]
        ];
        const gripGeo = makeTaperedTube(gripPts, L.rGrip, 6, 10);
        steerFPivot.add(makeMesh(`handlebar_grip_${tag}`, gripGeo, matGrip));
        gripGeo.dispose();

        const lever = makeMesh(`brake_lever_${tag}`, makeRoundedBox(0.11 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.0), matChrome);
        lever.position.set(sgn * 0.29 * S, 0.032 * S, -0.03 * S);
        lever.rotation.y = sgn * 0.26;
        steerFPivot.add(lever);

        makeStrutBetween(
            `mirror_arm_${tag}`,
            [sgn * 0.36 * S, 0.02 * S, -0.11 * S],
            [sgn * 0.42 * S, 0.11 * S, -0.08 * S],
            0.009 * S,
            matCarbon,
            { embed: 0.012 * S, parent: steerFPivot }
        );
        const mirrorCap = makeMesh(`mirror_cap_${tag}`, makeRoundedBox(0.095 * S, 0.048 * S, 0.034 * S, 0.012 * S, 1, 2.4), matBody);
        mirrorCap.position.set(sgn * 0.43 * S, 0.115 * S, -0.08 * S);
        steerFPivot.add(mirrorCap);
    }

    // Front Axle Shaft
    makeStrutBetween(
        'front_axle_shaft',
        [-forkHalfX, localFrontWheelY, localFrontWheelZ],
        [forkHalfX, localFrontWheelY, localFrontWheelZ],
        0.024 * S,
        matChrome,
        { embed: 0.01 * S, parent: steerFPivot }
    );

    // Front Nose Cowl, Twin-Slit LED Headlights, Aero Windscreen & 512px HUD Pod
    const nosePath = [
        [0, -0.04 * S, 0.02 * S],
        [0, -0.08 * S, 0.20 * S],
        [0, -0.15 * S, 0.36 * S]
    ];
    const noseStations = [
        { t: 0.0, profile: 'd_trim', scaleX: 0.14 * S, scaleY: 0.22 * S },
        { t: 0.55, profile: 'd_trim', scaleX: 0.12 * S, scaleY: 0.19 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.05 * S, scaleY: 0.11 * S }
    ];
    const noseGeo = makeLoftSurface(nosePath, noseStations, {
        tubularSeg: lodSeg(10, 8),
        radialSeg: lodSeg(12, 8),
        normalHint: [0, 1, 0],
        binormalHint: [1, 0, 0]
    });
    steerFPivot.add(markNamedPart(makeMesh('front_nose_cowl', bakeConvexEdgeHighlight(noseGeo), matBody)));
    noseGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBlade = makeMesh(`headlight_blade_${tag}`, makeRoundedBox(0.11 * S, 0.026 * S, 0.07 * S, 0.008 * S, 1, 2.4), matNeon, false);
        hlBlade.position.set(sgn * 0.085 * S, -0.11 * S, 0.31 * S);
        hlBlade.rotation.set(0.18, sgn * 0.34, sgn * -0.16);
        steerFPivot.add(hlBlade);
    }

    const windscreenGeo = makeCurvedPatch(0.32 * S, 0.28 * S, 0.016 * S, 0.12 * S, 0.04 * S, { segX: 10, segY: 8, oval: 0.55 });
    const windscreen = makeMesh('aero_windscreen', windscreenGeo, matGlass, false);
    windscreen.position.set(0, 0.14 * S, 0.14 * S);
    windscreen.rotation.x = -0.78;
    steerFPivot.add(markNamedPart(windscreen));
    windscreenGeo.dispose();

    const hudPod = makeMesh('cockpit_hud_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.11 * S, 0.045 * S, 0.012 * S, 2, 2.4)), matCarbon);
    hudPod.position.set(0, 0.12 * S, 0.04 * S);
    hudPod.rotation.x = -0.52;
    steerFPivot.add(markNamedPart(hudPod));
    mountSurfaceDecal('cockpit_hud_screen', hudPod, hudDecalMat, [0.19 * S, 0.088 * S], {
        face: '-z',
        surfaceOffset: 0.004,
        parent: hudPod
    });

    // Sculpted Front Fender (clears front tire by >= 0.045 * S)
    const frontFenderGeo = new THREE.TorusGeometry(L.rFrontWheel + 0.052 * S, 0.032 * S, 6, lodSeg(14, 10), Math.PI * 0.62);
    frontFenderGeo.rotateY(Math.PI * 0.5);
    frontFenderGeo.scale(2.8, 1.0, 1.0);
    const frontFender = makeMesh('front_hugger_fender', frontFenderGeo, matCarbon);
    frontFender.position.set(0, localFrontWheelY, localFrontWheelZ);
    frontFender.rotation.x = -0.35;
    steerFPivot.add(frontFender);
    frontFenderGeo.dispose();

    // Front Wheel Pivot
    const wheelFPivot = markNamedPart(mountPivotAtLocal('wheel_f_pivot', steerFPivot, [0, localFrontWheelY, localFrontWheelZ], {
        role: 'wheel_roll',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_front', wheelFPivot, {
        scale: S,
        wheelR: L.rFrontWheel,
        tireW: L.tireWFront,
        side: 'l',
        spokeCount: 5
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    const frontRimGlowGeo = new THREE.TorusGeometry(L.rFrontWheel * 0.66, 0.011 * S, 6, lodSeg(20, 14));
    frontRimGlowGeo.rotateY(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const ring = makeMesh(`front_rim_glow_${sgn > 0 ? 'l' : 'r'}`, frontRimGlowGeo, matNeon, false);
        ring.position.set(sgn * (L.tireWFront * 0.48), 0, 0);
        wheelFPivot.add(ring);
    }
    frontRimGlowGeo.dispose();

    // ---- 6. Rear Swingarm + Telescoping Monoshock + Rear Wheel ----
    const swingarmPivot = markNamedPart(mountPivotAtLocal('swingarm_pivot', chassisPivot, [0, L.swingarmPivotY, L.swingarmPivotZ], {
        role: 'rear_suspension',
        axes: ['x'],
        limitsDeg: { x: [-12, 12] }
    }));

    const localRearWheelY = L.rRearWheel - L.swingarmPivotY;
    const localRearWheelZ = L.rearAxleZ - L.swingarmPivotZ;
    const swingHalfX = L.tireWRear * 0.5 + 0.048 * S;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `swingarm_beam_${tag}`,
            [sgn * 0.15 * S, 0, 0],
            [sgn * swingHalfX, localRearWheelY, localRearWheelZ],
            [0.038 * S, 0.030 * S],
            matFrame,
            { embed: 0.02 * S, parent: swingarmPivot }
        );
        const rearAxleBlock = makeMesh(`rear_axle_block_${tag}`, makeRoundedBox(0.052 * S, 0.092 * S, 0.11 * S, 0.014 * S, 1, 2.2), matFrame);
        rearAxleBlock.position.set(sgn * swingHalfX, localRearWheelY, localRearWheelZ);
        swingarmPivot.add(rearAxleBlock);
    }
    makeStrutBetween(
        'swingarm_cross_brace',
        [-0.16 * S, 0.02 * S, -0.06 * S],
        [0.16 * S, 0.02 * S, -0.06 * S],
        0.032 * S,
        matFrame,
        { embed: 0.02 * S, parent: swingarmPivot }
    );
    makeStrutBetween(
        'rear_axle_shaft',
        [-swingHalfX, localRearWheelY, localRearWheelZ],
        [swingHalfX, localRearWheelY, localRearWheelZ],
        0.026 * S,
        matChrome,
        { embed: 0.01 * S, parent: swingarmPivot }
    );

    const driveGuard = makeMesh('rear_belt_guard', makeRoundedBox(0.036 * S, 0.095 * S, Math.abs(localRearWheelZ) * 0.86, 0.012 * S, 1, 2.2), matCarbon);
    driveGuard.position.set(-swingHalfX - 0.018 * S, localRearWheelY * 0.45 + 0.05 * S, localRearWheelZ * 0.5);
    swingarmPivot.add(driveGuard);

    // Real Telescoping Hydraulic Monoshock (chassisPivot -> swingarmPivot)
    buildTelescopingPiston(
        'rear_monoshock',
        chassisPivot,
        [0, L.seatY - 0.12 * S, L.swingarmPivotZ + 0.06 * S],
        swingarmPivot,
        [0, 0.04 * S, localRearWheelZ * 0.36],
        [0.032 * S, 0.019 * S],
        { cylinder: matForkGold, rod: matChrome },
        { embed: 0.018 * S, maxStrokeRatio: 1.6 }
    );

    // Rear Wheel Pivot
    const wheelRPivot = markNamedPart(mountPivotAtLocal('wheel_r_pivot', swingarmPivot, [0, localRearWheelY, localRearWheelZ], {
        role: 'wheel_roll',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_rear', wheelRPivot, {
        scale: S,
        wheelR: L.rRearWheel,
        tireW: L.tireWRear,
        side: 'r',
        spokeCount: 5
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    const rearRimGlowGeo = new THREE.TorusGeometry(L.rRearWheel * 0.66, 0.012 * S, 6, lodSeg(20, 14));
    rearRimGlowGeo.rotateY(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const ring = makeMesh(`rear_rim_glow_${sgn > 0 ? 'l' : 'r'}`, rearRimGlowGeo, matNeon, false);
        ring.position.set(sgn * (L.tireWRear * 0.48), 0, 0);
        wheelRPivot.add(ring);
    }
    rearRimGlowGeo.dispose();

    // ---- 7. Hero Asymmetry: Left Kickstand, Left Data-Pod & Comms Antenna, Right Cyber Muffler ----
    const kickstandPivot = markNamedPart(mountPivotAtLocal('kickstand_pivot', chassisPivot, [0.18 * S, L.groundClearance + 0.04 * S, L.swingarmPivotZ + 0.12 * S], {
        role: 'kickstand_hinge',
        axes: ['z'],
        limitsDeg: { z: [-5, 58] },
        defaultOpenRatio: openAmount
    }));
    const kickstandOffset = makeOffsetGroup(kickstandPivot, 'kickstand_offset', { rot: [0, 0, openAmount * 0.42] });
    makeStrutBetween('kickstand_leg', [0, 0, 0], [0.06 * S, -0.02 * S, -0.28 * S], 0.014 * S, matFrame, { embed: 0.015 * S, parent: kickstandOffset });
    const kickPad = makeMesh('kickstand_foot_pad', makeRoundedBox(0.055 * S, 0.016 * S, 0.065 * S, 0.005 * S, 1, 2.0), matCarbon);
    kickPad.position.set(0.06 * S, -0.025 * S, -0.28 * S);
    kickstandOffset.add(kickPad);

    // Left-Side Asymmetric Cyber Data-Pod & Angled Comms Antenna (+X)
    const dataPod = makeMesh('side_data_pod_l', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.16 * S, 0.26 * S, 0.020 * S, 2, 2.4)), matCarbon);
    dataPod.position.set(L.bodyHalfW - 0.05 * S, L.seatY - 0.10 * S, L.rearAxleZ + 0.24 * S);
    const dataPodLatch = makeMesh('data_pod_latch_l', makeRoundedBox(0.026 * S, 0.042 * S, 0.09 * S, 0.006 * S, 1, 2.2), matForkGold);
    dataPodLatch.position.set(L.bodyHalfW + 0.004 * S, L.seatY - 0.08 * S, L.rearAxleZ + 0.24 * S);
    chassisPivot.add(dataPod, dataPodLatch);

    makeStrutBetween(
        'comms_antenna_l',
        [0.12 * S, L.seatY + 0.18 * S, L.tailTipZ + 0.18 * S],
        [0.17 * S, L.seatY + 0.44 * S, L.tailTipZ + 0.04 * S],
        [0.010 * S, 0.005 * S],
        matChrome,
        { embed: 0.02 * S, parent: chassisPivot }
    );
    const antTip = makeMesh('comms_antenna_beacon', new THREE.SphereGeometry(0.014 * S, 8, 6), matNeon, false);
    antTip.position.set(0.17 * S, L.seatY + 0.44 * S, L.tailTipZ + 0.04 * S);
    chassisPivot.add(antTip);

    // Right-Side Asymmetric Side-Mounted Cyber Muffler (-X)
    const headerPts = [
        [-0.14 * S, L.groundClearance + 0.18 * S, L.tankZ - 0.02 * S],
        [-0.23 * S, L.groundClearance + 0.12 * S, L.swingarmPivotZ + 0.04 * S],
        [-0.24 * S, L.rRearWheel - 0.02 * S, L.rearAxleZ + 0.26 * S]
    ];
    const headerGeo = makeTaperedTube(headerPts, 0.026 * S, lodSeg(12, 8), 10);
    chassisPivot.add(makeMesh('exhaust_header_r', headerGeo, matChrome));
    headerGeo.dispose();

    const mufflerGeo = makeLatheProfile([
        [0, 0],
        [0.032 * S, 0],
        [0.056 * S, 0.05 * S],
        [0.062 * S, 0.34 * S],
        [0.048 * S, 0.38 * S],
        [0, 0.38 * S]
    ], lodSeg(12, 8));
    mufflerGeo.rotateX(-Math.PI * 0.5);
    const muffler = makeMesh('side_cyber_muffler_r', mufflerGeo, matFrame);
    muffler.position.set(-0.24 * S, L.rRearWheel - 0.02 * S, L.rearAxleZ + 0.28 * S);
    muffler.rotation.x = -0.22;
    chassisPivot.add(markNamedPart(muffler));
    mufflerGeo.dispose();

    // ---- 8. Structural Toggle: Aero Wingpack (Front Winglets, Rear Wing & Twin Under-Tail Boosters) ----
    if (hasAeroWingpack) {
        const wingletStations = [
            { t: 0.0, profile: 'airfoil', thickness: 0.024 * S, chord: 0.22 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.014 * S, chord: 0.12 * S }
        ];
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const wingGeo = makeLoftSurface(
                [
                    [sgn * (L.bodyHalfW - 0.02 * S), L.groundClearance + 0.42 * S, L.steerPivotZ + 0.12 * S],
                    [sgn * (L.bodyHalfW + 0.16 * S), L.groundClearance + 0.38 * S, L.steerPivotZ + 0.04 * S]
                ],
                wingletStations,
                { tubularSeg: 6, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
            );
            chassisPivot.add(makeMesh(`front_aero_winglet_${tag}`, bakeConvexEdgeHighlight(wingGeo), matCarbon));
            wingGeo.dispose();

            const endplate = makeMesh(`winglet_endplate_${tag}`, makeRoundedBox(0.014 * S, 0.075 * S, 0.14 * S, 0.004 * S, 1, 2.0), matBody);
            endplate.position.set(sgn * (L.bodyHalfW + 0.16 * S), L.groundClearance + 0.39 * S, L.steerPivotZ + 0.04 * S);
            chassisPivot.add(endplate);
        }

        const rearWingBlade = makeMesh(
            'rear_aero_spoiler',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.026 * S, 0.13 * S, 0.008 * S, 2, 2.4)),
            matCarbon
        );
        rearWingBlade.position.set(0, L.seatY + 0.31 * S, L.tailTipZ + 0.04 * S);
        rearWingBlade.rotation.x = 0.16;
        chassisPivot.add(markNamedPart(rearWingBlade));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `spoiler_pylon_${tag}`,
                [sgn * 0.10 * S, L.seatY + 0.21 * S, L.tailTipZ + 0.09 * S],
                [sgn * 0.12 * S, L.seatY + 0.31 * S, L.tailTipZ + 0.05 * S],
                0.014 * S,
                matFrame,
                { embed: 0.015 * S, parent: chassisPivot }
            );

            const nozzleGeo = makeLatheProfile([
                [0, 0],
                [0.046 * S, 0],
                [0.052 * S, 0.06 * S],
                [0.038 * S, 0.15 * S],
                [0, 0.15 * S]
            ], lodSeg(12, 8));
            nozzleGeo.rotateX(-Math.PI * 0.5);
            const nozzle = makeMesh(`plasma_booster_${tag}`, nozzleGeo, matFrame);
            nozzle.position.set(sgn * 0.085 * S, L.seatY + 0.10 * S, L.tailTipZ + 0.16 * S);
            chassisPivot.add(nozzle);
            nozzleGeo.dispose();

            const glowDisk = makeMesh(`booster_core_${tag}`, new THREE.CylinderGeometry(0.032 * S, 0.032 * S, 0.016 * S, 10), matNeon, false);
            glowDisk.rotation.x = Math.PI * 0.5;
            glowDisk.position.set(sgn * 0.085 * S, L.seatY + 0.10 * S, L.tailTipZ + 0.015 * S);
            chassisPivot.add(glowDisk);
        }
    }

    // ---- 9. Strongly-Bound Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.seatY + 0.05 * S, L.seatZ], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('thruster_fx_1', chassisPivot, [0.085 * S, L.seatY + 0.10 * S, L.tailTipZ], [0, Math.PI, 0], {
        accepts: ['vfx_thruster']
    });
    addSocket('thruster_fx_2', chassisPivot, [-0.085 * S, L.seatY + 0.10 * S, L.tailTipZ], [0, Math.PI, 0], {
        accepts: ['vfx_thruster']
    });
    addSocket('saddlebag_l', chassisPivot, [L.bodyHalfW + 0.02 * S, L.seatY - 0.10 * S, L.rearAxleZ + 0.24 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(chassisPivot, { name: 'col_cyber_bike_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(steerFPivot, { name: 'col_cyber_bike_fork', type: 'box', parentNode: steerFPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(((L.rFrontWheel + L.rRearWheel) * 0.5).toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}