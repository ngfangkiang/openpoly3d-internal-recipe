// Asset: steam_locomotive | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Front: +Z

export const meta = {
    id: 'steam_locomotive',
    name: 'Vintage Steam Locomotive',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors'],
    sceneTags: ['vehicle', 'train', 'locomotive', 'steam', 'railway', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_crimson', options: ['imperial_crimson', 'emerald_express', 'midnight_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boilerLength: { type: 'number', group: 'proportion', default: 5.4, min: 4.8, max: 6.1, step: 0.325 },
        hasCowcatcher: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial Express', values: { colorway: 'imperial_crimson', accentColor: '', boilerLength: 5.4, hasCowcatcher: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Yard Switcher', values: { colorway: 'emerald_express', accentColor: '', boilerLength: 4.8, hasCowcatcher: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Pacific Open', values: { colorway: 'imperial_crimson', accentColor: '', boilerLength: 6.1, hasCowcatcher: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Midnight Freight', values: { colorway: 'midnight_iron', accentColor: '#FF9E2C', boilerLength: 5.4, hasCowcatcher: true, openAmount: 0.0, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Emerald Commuter', values: { colorway: 'emerald_express', accentColor: '#00E5FF', boilerLength: 5.725, hasCowcatcher: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['vintage_passenger_coach', 'coal_tender_car', 'railway_signal_gantry', 'victorian_train_station'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_crimson', 'emerald_express', 'midnight_iron'], 'imperial_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boilerLength = clamp(options.boilerLength, 4.8, 6.1, 5.4);
    const hasCowcatcher = options.hasCowcatcher !== undefined ? Boolean(options.hasCowcatcher) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, boilerLength, hasCowcatcher, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        imperial_crimson: { body: '#A82634', trim: '#252A32', wheel: '#9B222F', brass: '#D4A24C', wood: '#7C4F2B', light: '#FF9E2C' },
        emerald_express: { body: '#236647', trim: '#20262B', wheel: '#1E543B', brass: '#D9AE58', wood: '#8C5B34', light: '#FFB547' },
        midnight_iron: { body: '#2D3542', trim: '#1A1E24', wheel: '#4B5563', brass: '#C99642', wood: '#634128', light: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_crimson;
    const lightHex = resolveHex(accentColor, pal.light);

    const totalLen = boilerLength * S;
    const halfL = totalLen * 0.5;
    const cabRearZ = -halfL + 0.14 * S;
    const cabLen = 1.44 * S;
    const cabFrontZ = cabRearZ + cabLen;
    const smokeFrontZ = halfL - (hasCowcatcher ? 0.62 * S : 0.34 * S);
    const smokeLen = 0.88 * S;
    const smokeRearZ = smokeFrontZ - smokeLen;
    const driveRearZ = cabFrontZ + 0.38 * S;
    const driveFrontZ = driveRearZ + 1.14 * S;
    const pilotZ = smokeFrontZ - 0.16 * S;
    const deckY = 1.04 * S;
    const rBoiler = 0.56 * S;
    const boilerCenterY = deckY + 0.54 * S;

    const L = strictLayout({
        S, totalLen, halfL,
        frameW: 1.10 * S, deckW: 1.92 * S, cabW: 1.88 * S,
        frameBotY: 0.36 * S, deckY, cabRoofY: 2.74 * S,
        cabRearZ, cabLen, cabFrontZ,
        smokeFrontZ, smokeLen, smokeRearZ,
        rBoiler, rSmoke: rBoiler + 0.022 * S, boilerCenterY,
        rDrive: 0.48 * S, rPilot: 0.28 * S, wheelThick: 0.14 * S,
        trackHalfW: 0.74 * S,
        driveRearZ, driveFrontZ, pilotZ,
        stackZ: smokeFrontZ - 0.38 * S,
        hasCowcatcher
    });

    const matBody = makeMat('mat_loco_body', 'primary_surface', {
        color: pal.body, roughness: 0.26, metalness: 0.24, hdrClearcoat: 0.65, hdrMetalness: 0.38,
        weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_loco_iron', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.44, hdrMetalness: 0.72, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_loco_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSteel = makeMat('mat_loco_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCopper = makeMat('mat_loco_copper', 'metal_hardware', {
        color: '#C26D41', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWheelTire = makeMat('mat_loco_wheel_tire', 'metal_hardware', {
        color: '#9AA5B2', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matWheelHub = makeMat('mat_loco_wheel_hub', 'primary_surface', {
        color: pal.wheel, roughness: 0.34, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matWood = makeMat('mat_loco_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matCoal = makeMat('mat_loco_coal', 'stone_mineral', {
        color: '#22252A', roughness: 0.88, metalness: 0.04, microKind: 'stone'
    });
    const matGlass = makeMat('mat_loco_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.52,
        side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlamp = makeMat('mat_loco_headlamp', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.85 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matFirebox = makeMat('mat_loco_firebox', 'emissive_core', {
        color: '#FF5A1F', roughness: 0.20, metalness: 0.04,
        emissive: '#FF5A1F', emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: '#FF5A1F', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FF5A1F', nightEmissiveIntensity: 1.65, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_loco_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });

    const decalSidePlate = makeCanvasDecal('decal_loco_sideplate', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E2229';
        ctx.fillRect(14, 18, w - 28, h - 36);
        ctx.strokeStyle = '#E0B25A';
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 28, w - 48, h - 56);
        ctx.strokeStyle = '#E0B25A';
        ctx.lineWidth = 3;
        ctx.strokeRect(38, 42, w - 76, h - 84);
        ctx.fillStyle = '#F7DF9C';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 110px Georgia, serif';
        ctx.fillText('NO. 42', w * 0.5, h * 0.44, w - 96);
        ctx.font = 'bold 42px Georgia, serif';
        ctx.fillText('PACIFIC EXPRESS', w * 0.5, h * 0.74, w - 96);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.45 });

    const decalFrontPlate = makeCanvasDecal('decal_loco_frontplate', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#1F232A';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E0B25A';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(cx, cy, r - 12, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F9E4A6';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 150px Georgia, serif';
        ctx.fillText('42', cx, cy + 8, w * 0.68);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.48 });

    const decalGauge = makeCanvasDecal('decal_pressure_gauge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.stroke();
        ctx.strokeStyle = '#252A32';
        ctx.lineWidth = 5;
        for (let i = 0; i <= 8; i++) {
            const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * (r * 0.66), cy + Math.sin(a) * (r * 0.66));
            ctx.lineTo(cx + Math.cos(a) * (r * 0.84), cy + Math.sin(a) * (r * 0.84));
            ctx.stroke();
        }
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.52, cy - r * 0.36);
        ctx.stroke();
        ctx.fillStyle = '#252A32';
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PSI', cx, cy + r * 0.48, r);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.05,
        emissive: '#FFE8B0', emissiveIntensity: nightMode ? 0.75 : 0.05,
        dayEmissive: '#FFE8B0', dayEmissiveIntensity: 0.05,
        nightEmissive: '#FFE8B0', nightEmissiveIntensity: 0.75, nightUseAccent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_crimson;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_loco_body) matByName.mat_loco_body.color.set(p.body);
        if (matByName.mat_loco_iron) matByName.mat_loco_iron.color.set(p.trim);
        if (matByName.mat_loco_wheel_hub) matByName.mat_loco_wheel_hub.color.set(p.wheel);
        if (matByName.mat_loco_brass) matByName.mat_loco_brass.color.set(p.brass);
        if (matByName.mat_loco_wood) matByName.mat_loco_wood.color.set(p.wood);
        if (matByName.mat_loco_headlamp) {
            matByName.mat_loco_headlamp.color.set(lx);
            setDayEmissive(matByName.mat_loco_headlamp, lx, 0.32);
            setNightEmissive(matByName.mat_loco_headlamp, lx, 1.85);
        }
    });

    // Single-root kinematic hierarchy
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    // 1. UNDERFRAME, RUNNING BOARDS & BUFFERS
    const frameSpan = (L.smokeFrontZ + 0.16 * S) - (L.cabRearZ - 0.10 * S);
    const frameCenterZ = ((L.smokeFrontZ + 0.16 * S) + (L.cabRearZ - 0.10 * S)) * 0.5;
    const mainChassis = markNamedPart(makeMesh(
        'underframe_chassis',
        bakeConvexEdgeHighlight(makeRoundedBox(L.frameW, 0.54 * S, frameSpan, 0.03 * S, 2, 2.4)),
        matIron
    ));
    mainChassis.position.set(0, L.frameBotY + 0.27 * S, frameCenterZ);
    chassisPivot.add(mainChassis);

    const footplate = markNamedPart(makeMesh(
        'running_board_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, 0.095 * S, frameSpan + 0.12 * S, 0.018 * S, 2, 2.5)),
        matIron
    ));
    footplate.position.set(0, L.deckY, frameCenterZ);
    chassisPivot.add(footplate);

    // Brass running-board edge trim strips
    for (const sgn of [-1, 1]) {
        const trimRail = makeMesh(
            `deck_brass_trim_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.032 * S, 0.042 * S, frameSpan + 0.08 * S, 0.008 * S, 1, 2.5),
            matBrass
        );
        trimRail.position.set(sgn * (L.deckW * 0.5 + 0.006 * S), L.deckY, frameCenterZ);
        chassisPivot.add(trimRail);
    }

    // Front & Rear Buffer Beams + Buffers + Couplers
    const frontBeamZ = L.smokeFrontZ + 0.22 * S;
    const rearBeamZ = L.cabRearZ - 0.12 * S;
    const frontBeam = markNamedPart(makeMesh(
        'front_buffer_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.04 * S, 0.26 * S, 0.16 * S, 0.022 * S, 2, 2.4)),
        matBody
    ));
    frontBeam.position.set(0, L.deckY - 0.16 * S, frontBeamZ);
    const rearBeam = markNamedPart(makeMesh(
        'rear_buffer_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.04 * S, 0.26 * S, 0.16 * S, 0.022 * S, 2, 2.4)),
        matBody
    ));
    rearBeam.position.set(0, L.deckY - 0.16 * S, rearBeamZ);
    chassisPivot.add(frontBeam, rearBeam);

    const bufferGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.04 * S], [0.062 * S, 0.06 * S],
        [0.056 * S, 0.19 * S], [0.115 * S, 0.21 * S], [0.115 * S, 0.245 * S], [0, 0.255 * S]
    ], 12);
    for (const [endTag, zPos, rotX] of [['f', frontBeamZ + 0.06 * S, Math.PI * 0.5], ['r', rearBeamZ - 0.06 * S, -Math.PI * 0.5]]) {
        for (const sgn of [-1, 1]) {
            const buf = makeMesh(`buffer_${endTag}_${sgn > 0 ? 'l' : 'r'}`, bufferGeo, matSteel);
            buf.rotation.x = rotX;
            buf.position.set(sgn * 0.64 * S, L.deckY - 0.16 * S, zPos);
            chassisPivot.add(buf);
        }
        const coupler = makeMesh(
            `coupler_hook_${endTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.10 * S, 0.22 * S, 0.02 * S, 2, 2.5)),
            matIron
        );
        coupler.position.set(0, L.deckY - 0.16 * S, zPos + (endTag === 'f' ? 0.08 * S : -0.08 * S));
        chassisPivot.add(coupler);
    }
    bufferGeo.dispose();

    // Optional Cowcatcher / Pilot Plow (structure knob)
    if (L.hasCowcatcher) {
        const cowGroup = markNamedPart(makeGroup('cowcatcher_assembly'));
        const cowApexZ = frontBeamZ + 0.56 * S;
        const cowBaseZ = frontBeamZ + 0.02 * S;
        const cowTopY = L.deckY - 0.26 * S;
        const cowBotY = 0.12 * S;
        const cowHalfW = L.deckW * 0.48;

        const plowShape = [
            [-cowHalfW, cowBaseZ], [cowHalfW, cowBaseZ], [0, cowApexZ]
        ];
        const lowerRail = makeMesh(
            'cowcatcher_lower_rail',
            makeBeveledExtrude(plowShape, 0.075 * S, 0.012 * S, { axis: 'y' }),
            matIron
        );
        lowerRail.position.set(0, cowBotY, 0);
        cowGroup.add(lowerRail);

        const upperRail = makeMesh(
            'cowcatcher_upper_rail',
            makeBeveledExtrude([[-cowHalfW * 0.94, cowBaseZ], [cowHalfW * 0.94, cowBaseZ], [0, cowBaseZ + 0.16 * S]], 0.065 * S, 0.010 * S, { axis: 'y' }),
            matIron
        );
        upperRail.position.set(0, cowTopY, 0);
        cowGroup.add(upperRail);

        for (let i = -3; i <= 3; i++) {
            const frac = i / 3;
            const bx = frac * cowHalfW * 0.90;
            const bz = cowApexZ - Math.abs(frac) * (cowApexZ - cowBaseZ);
            const tx = frac * cowHalfW * 0.84;
            const tz = cowBaseZ + (1 - Math.abs(frac)) * 0.14 * S;
            makeStrutBetween(
                `cowcatcher_bar_${i + 3}`,
                [bx, cowBotY + 0.02 * S, bz],
                [tx, cowTopY + 0.01 * S, tz],
                0.022 * S,
                i === 0 ? matBrass : matSteel,
                { embed: 0.02 * S, radialSeg: 8, parent: cowGroup }
            );
        }
        chassisPivot.add(cowGroup);
    }

    // 2. BOILER, SMOKEBOX, DOMES, SMOKESTACK & ARTICULATED SMOKEBOX DOOR
    const boilerLen = L.smokeRearZ - L.cabFrontZ;
    const boilerGeo = makeLatheProfile([
        [0, 0], [L.rBoiler, 0], [L.rBoiler, boilerLen], [0, boilerLen]
    ], 20);
    boilerGeo.rotateX(Math.PI * 0.5);
    const boilerBarrel = markNamedPart(makeMesh('boiler_barrel', boilerGeo, matBody));
    boilerBarrel.position.set(0, L.boilerCenterY, L.cabFrontZ);
    chassisPivot.add(boilerBarrel);
    boilerGeo.dispose();

    // Saddle support beneath boiler & smokebox
    const saddle = makeMesh(
        'boiler_saddle',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rBoiler * 1.55, 0.42 * S, boilerLen + L.smokeLen * 0.72, 0.03 * S, 2, 2.4)),
        matIron
    );
    saddle.position.set(0, L.deckY + 0.18 * S, (L.cabFrontZ + L.smokeFrontZ - 0.14 * S) * 0.5);
    chassisPivot.add(saddle);

    // 4 Brass Boiler Bands
    const bandGeo = new THREE.TorusGeometry(L.rBoiler + 0.012 * S, 0.018 * S, 8, 22);
    for (let i = 0; i < 4; i++) {
        const bz = L.cabFrontZ + boilerLen * (0.14 + i * 0.24);
        const band = makeMesh(`boiler_band_${i}`, bandGeo, matBrass);
        band.position.set(0, L.boilerCenterY, bz);
        chassisPivot.add(band);
    }
    bandGeo.dispose();

    // Matte Dark Iron Smokebox
    const smokeGeo = makeLatheProfile([
        [0, 0], [L.rSmoke, 0], [L.rSmoke, L.smokeLen], [0, L.smokeLen]
    ], 20);
    smokeGeo.rotateX(Math.PI * 0.5);
    const smokebox = markNamedPart(makeMesh('smokebox_drum', smokeGeo, matIron));
    smokebox.position.set(0, L.boilerCenterY, L.smokeRearZ);
    chassisPivot.add(smokebox);
    smokeGeo.dispose();

    // Smokebox Front Flange Ring + Recessed Boiler Tubesheet (revealed when smokebox door opens)
    const smokeFlange = makeMesh(
        'smokebox_front_flange',
        new THREE.TorusGeometry(L.rSmoke - 0.03 * S, 0.034 * S, 8, 22),
        matIron
    );
    smokeFlange.position.set(0, L.boilerCenterY, L.smokeFrontZ + 0.01 * S);
    chassisPivot.add(smokeFlange);

    const tubeGeo = new THREE.CylinderGeometry(0.038 * S, 0.038 * S, 0.04 * S, 8);
    tubeGeo.rotateX(Math.PI * 0.5);
    for (const [tx, ty] of [[-0.22, 0.16], [0, 0.22], [0.22, 0.16], [-0.18, -0.10], [0.18, -0.10]]) {
        const tube = makeMesh(`fire_tube_${Math.round((tx + 1) * 10)}_${Math.round((ty + 1) * 10)}`, tubeGeo, matSteel);
        tube.position.set(tx * S, L.boilerCenterY + ty * S, L.smokeFrontZ + 0.008 * S);
        chassisPivot.add(tube);
    }
    tubeGeo.dispose();

    // Articulated Smokebox Door (hinged on +X left side)
    const sbDoorPivot = markNamedPart(mountPivotAtLocal('smokebox_door_pivot', chassisPivot, [L.rSmoke * 0.84, L.boilerCenterY, L.smokeFrontZ + 0.03 * S], {
        role: 'hatch_door', axes: ['y'], limitsDeg: { y: [-105, 0] }
    }));
    const sbDoorHost = makeOffsetGroup(sbDoorPivot, 'smokebox_door_offset', { rot: [0, -openAmount * 0.65, 0] });
    const sbDoorGeo = makeLatheProfile([
        [0, 0], [L.rSmoke * 0.82, 0], [L.rSmoke * 0.82, 0.03 * S],
        [L.rSmoke * 0.70, 0.08 * S], [L.rSmoke * 0.34, 0.125 * S], [0, 0.135 * S]
    ], 18);
    sbDoorGeo.rotateX(Math.PI * 0.5);
    const sbDoorMesh = makeMesh('smokebox_door_lid', sbDoorGeo, matIron);
    sbDoorMesh.position.set(-L.rSmoke * 0.84, 0, 0);
    sbDoorHost.add(sbDoorMesh);
    sbDoorGeo.dispose();

    // Brass Smokebox Door Straps & Dart Handles
    for (const hy of [-0.22 * S, 0.22 * S]) {
        const strap = makeMesh(`smokebox_hinge_strap_${hy > 0 ? 't' : 'b'}`, makeRoundedBox(L.rSmoke * 0.72, 0.048 * S, 0.032 * S, 0.008 * S, 1, 2.5), matBrass);
        strap.position.set(-L.rSmoke * 0.38, hy, 0.055 * S);
        sbDoorHost.add(strap);
    }
    const dartBar = makeMesh('smokebox_dart_handle', makeRoundedBox(0.24 * S, 0.032 * S, 0.045 * S, 0.008 * S, 1, 2.5), matBrass);
    dartBar.position.set(-L.rSmoke * 0.84, 0, 0.145 * S);
    dartBar.rotation.z = 0.42;
    sbDoorHost.add(dartBar);

    // Circular Front Numberplate Decal on Smokebox Door
    const frontPlateHost = makeMesh('front_numberplate_disc', makeLatheProfile([[0, 0], [0.16 * S, 0], [0.16 * S, 0.022 * S], [0, 0.022 * S]], 16), matBrass);
    frontPlateHost.rotation.x = Math.PI * 0.5;
    frontPlateHost.position.set(-L.rSmoke * 0.84, -0.22 * S, 0.095 * S);
    sbDoorHost.add(frontPlateHost);
    mountSurfaceDecal('decal_front_42', frontPlateHost, decalFrontPlate, [0.27 * S, 0.27 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: sbDoorHost
    });

    // Flared Smokestack
    const stackGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.18 * S, 0.14 * S], [0.155 * S, 0.56 * S],
        [0.245 * S, 0.72 * S], [0.265 * S, 0.82 * S], [0.21 * S, 0.86 * S],
        [0.14 * S, 0.86 * S], [0.14 * S, 0.76 * S], [0, 0.76 * S]
    ], 16);
    const smokestack = markNamedPart(makeMesh('smokestack', stackGeo, matIron));
    smokestack.position.set(0, L.boilerCenterY + L.rSmoke - 0.08 * S, L.stackZ);
    chassisPivot.add(smokestack);
    stackGeo.dispose();

    const stackCrown = makeMesh('smokestack_brass_crown', new THREE.TorusGeometry(0.245 * S, 0.026 * S, 8, 18), matBrass);
    stackCrown.rotation.x = Math.PI * 0.5;
    stackCrown.position.set(0, L.boilerCenterY + L.rSmoke + 0.74 * S, L.stackZ);
    chassisPivot.add(stackCrown);

    // Steam Dome & Sand Dome
    const steamDomeZ = L.cabFrontZ + boilerLen * 0.34;
    const sandDomeZ = L.cabFrontZ + boilerLen * 0.72;
    const domeGeo = makeLatheProfile([
        [0, 0], [0.27 * S, 0], [0.25 * S, 0.10 * S], [0.22 * S, 0.32 * S],
        [0.19 * S, 0.42 * S], [0.10 * S, 0.48 * S], [0, 0.50 * S]
    ], 16);
    const steamDome = markNamedPart(makeMesh('steam_dome', domeGeo, matBody));
    steamDome.position.set(0, L.boilerCenterY + L.rBoiler - 0.08 * S, steamDomeZ);
    const sandDome = markNamedPart(makeMesh('sand_dome', domeGeo, matBody));
    sandDome.position.set(0, L.boilerCenterY + L.rBoiler - 0.08 * S, sandDomeZ);
    sandDome.scale.set(0.92, 0.82, 0.92);
    chassisPivot.add(steamDome, sandDome);
    domeGeo.dispose();

    for (const [tag, dz, yCap] of [['steam', steamDomeZ, 0.36 * S], ['sand', sandDomeZ, 0.28 * S]]) {
        const collar = makeMesh(`${tag}_dome_brass_collar`, new THREE.TorusGeometry(0.22 * S, 0.024 * S, 8, 16), matBrass);
        collar.rotation.x = Math.PI * 0.5;
        collar.position.set(0, L.boilerCenterY + L.rBoiler + yCap - 0.08 * S, dz);
        chassisPivot.add(collar);
    }

    // Swinging Brass Bell on Yoke between Sand Dome & Smokestack
    const bellZ = (sandDomeZ + L.stackZ) * 0.52;
    const bellBaseY = L.boilerCenterY + L.rBoiler - 0.04 * S;
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `bell_yoke_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.12 * S, bellBaseY, bellZ],
            [sgn * 0.14 * S, bellBaseY + 0.32 * S, bellZ],
            0.022 * S, matIron, { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot }
        );
    }
    const bellPivot = markNamedPart(mountPivotAtLocal('bell_pivot', chassisPivot, [0, bellBaseY + 0.30 * S, bellZ], {
        role: 'bell_swing', axes: ['x'], limitsDeg: { x: [-40, 40] }
    }));
    const bellGeo = makeLatheProfile([
        [0, 0], [0.045 * S, 0], [0.065 * S, -0.08 * S], [0.115 * S, -0.19 * S], [0.095 * S, -0.19 * S], [0, -0.14 * S]
    ], 14);
    const bellMesh = makeMesh('brass_bell', bellGeo, matBrass);
    bellPivot.add(bellMesh);
    bellGeo.dispose();

    // Cyclops Front Headlamp
    const hlY = L.boilerCenterY + L.rSmoke + 0.14 * S;
    const hlZ = L.smokeFrontZ + 0.04 * S;
    const hlBracket = makeMesh('headlamp_bracket', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.12 * S, 0.24 * S, 0.016 * S, 2, 2.5)), matIron);
    hlBracket.position.set(0, hlY - 0.16 * S, hlZ - 0.06 * S);
    const hlHousing = markNamedPart(makeMesh(
        'cyclops_headlamp_housing',
        makeRecessedPanel(0.32 * S, 0.32 * S, 0.30 * S, 0.036 * S, 0.055 * S, 0.016 * S),
        matBrass
    ));
    hlHousing.position.set(0, hlY, hlZ);
    const hlLens = makeMesh('cyclops_headlamp_lens', makeLatheProfile([[0, 0], [0.115 * S, 0], [0.115 * S, 0.03 * S], [0, 0.048 * S]], 14), matHeadlamp, false);
    hlLens.rotation.x = Math.PI * 0.5;
    hlLens.position.set(0, hlY, hlZ + 0.11 * S);
    chassisPivot.add(hlBracket, hlHousing, hlLens);

    // Asymmetric Hero Mechanical Accents: Left Air Compressor Pump & Copper Piping (+X), Right Whistle & Feedwater Pipe (-X)
    const pumpBody = markNamedPart(makeMesh(
        'air_compressor_pump',
        makeLatheProfile([[0, 0], [0.13 * S, 0], [0.13 * S, 0.34 * S], [0.09 * S, 0.38 * S], [0.11 * S, 0.46 * S], [0, 0.48 * S]], 12),
        matBrass
    ));
    pumpBody.position.set(L.rBoiler + 0.08 * S, L.deckY + 0.10 * S, L.cabFrontZ + boilerLen * 0.26);
    chassisPivot.add(pumpBody);

    const pipeLeftGeo = makeTaperedTube([
        [L.rBoiler + 0.08 * S, L.deckY + 0.54 * S, L.cabFrontZ + boilerLen * 0.26],
        [L.rBoiler + 0.06 * S, L.boilerCenterY + 0.08 * S, L.cabFrontZ + boilerLen * 0.52],
        [L.rBoiler + 0.05 * S, L.boilerCenterY + 0.04 * S, L.smokeRearZ + 0.10 * S]
    ], 0.026 * S, 12, 8);
    chassisPivot.add(makeMesh('copper_air_pipe_l', pipeLeftGeo, matCopper));
    pipeLeftGeo.dispose();

    const pipeRightGeo = makeTaperedTube([
        [-(L.rBoiler + 0.06 * S), L.boilerCenterY - 0.12 * S, L.cabFrontZ + 0.06 * S],
        [-(L.rBoiler + 0.07 * S), L.boilerCenterY - 0.12 * S, L.cabFrontZ + boilerLen * 0.65],
        [-(L.rBoiler + 0.04 * S), L.boilerCenterY + 0.02 * S, L.smokeRearZ + 0.18 * S]
    ], 0.028 * S, 12, 8);
    chassisPivot.add(makeMesh('copper_feed_pipe_r', pipeRightGeo, matCopper));
    pipeRightGeo.dispose();

    // Brass Steam Whistle (Right-of-center asymmetric near cab front)
    const whistle = makeMesh(
        'steam_whistle',
        makeLatheProfile([[0, 0], [0.045 * S, 0], [0.045 * S, 0.28 * S], [0.032 * S, 0.32 * S], [0, 0.33 * S]], 10),
        matBrass
    );
    whistle.position.set(-0.24 * S, L.boilerCenterY + L.rBoiler - 0.04 * S, L.cabFrontZ + 0.22 * S);
    chassisPivot.add(whistle);

    // Handrails along both sides of boiler
    for (const sgn of [-1, 1]) {
        const railX = sgn * (L.rBoiler + 0.11 * S);
        const railY = L.boilerCenterY + 0.26 * S;
        makeStrutBetween(
            `boiler_handrail_${sgn > 0 ? 'l' : 'r'}`,
            [railX, railY, L.cabFrontZ],
            [railX, railY, L.smokeFrontZ - 0.08 * S],
            0.016 * S, matBrass, { embed: 0.015 * S, radialSeg: 8, parent: chassisPivot }
        );
        for (const frac of [0.18, 0.54, 0.88]) {
            const pz = L.cabFrontZ + (L.smokeFrontZ - L.cabFrontZ) * frac;
            makeStrutBetween(
                `handrail_post_${sgn > 0 ? 'l' : 'r'}_${Math.round(frac * 100)}`,
                [sgn * (L.rBoiler - 0.04 * S), railY, pz],
                [railX, railY, pz],
                0.014 * S, matBrass, { embed: 0.015 * S, radialSeg: 6, parent: chassisPivot }
            );
        }
    }

    // 3. ENGINEER'S CAB, OPEN WINDOWS, ARTICULATED DOORS, INTERIOR & COAL BUNKER
    const cabWallT = 0.095 * S;
    const cabSillY = L.deckY + 0.86 * S;
    const cabHalfW = L.cabW * 0.5;
    const cabH = L.cabRoofY - L.deckY;

    // Front Spectacle Bulkhead + Twin Brass Spectacle Windows
    const cabFrontWall = markNamedPart(makeMesh(
        'cab_front_bulkhead',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, cabH, cabWallT, 0.02 * S, 2, 2.5)),
        matBody
    ));
    cabFrontWall.position.set(0, L.deckY + cabH * 0.5, L.cabFrontZ - cabWallT * 0.5);
    chassisPivot.add(cabFrontWall);

    for (const sgn of [-1, 1]) {
        const wx = sgn * 0.64 * S;
        const wy = L.deckY + cabH * 0.70;
        const rim = makeMesh(`spectacle_rim_${sgn > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.16 * S, 0.024 * S, 8, 16), matBrass);
        rim.position.set(wx, wy, L.cabFrontZ + 0.008 * S);
        const pane = makeMesh(`spectacle_glass_${sgn > 0 ? 'l' : 'r'}`, makeLatheProfile([[0, 0], [0.145 * S, 0], [0.145 * S, 0.02 * S], [0, 0.02 * S]], 14), matGlass, false);
        pane.rotation.x = Math.PI * 0.5;
        pane.position.set(wx, wy, L.cabFrontZ - 0.006 * S);
        chassisPivot.add(rim, pane);
    }

    // Cab Side Walls (Forward Fixed Window Bay + Rear Openable Door Aperture)
    const sideWinLen = L.cabLen * 0.58;
    const sideWinZ = L.cabFrontZ - sideWinLen * 0.5;
    const doorFrontZ = L.cabFrontZ - sideWinLen;
    const doorLen = doorFrontZ - (L.cabRearZ + 0.14 * S);
    const lowerSideH = cabSillY - L.deckY;
    const upperSideH = L.cabRoofY - cabSillY;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wallX = sgn * (cabHalfW - cabWallT * 0.5);

        // Lower solid cab side panel (hosts 512px numberplate decal)
        const lowerPanel = markNamedPart(makeMesh(
            `cab_side_lower_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(cabWallT, lowerSideH, sideWinLen, 0.016 * S, 2, 2.5)),
            matBody
        ));
        lowerPanel.position.set(wallX, L.deckY + lowerSideH * 0.5, sideWinZ);
        chassisPivot.add(lowerPanel);

        mountSurfaceDecal(`decal_cab_plate_${side}`, lowerPanel, decalSidePlate, [sideWinLen * 0.78, lowerSideH * 0.52], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005, parent: chassisPivot
        });

        // Window sill, corner pillars, header & clear glass pane
        const sill = makeMesh(`cab_win_sill_${side}`, makeRoundedBox(cabWallT + 0.028 * S, 0.055 * S, sideWinLen + 0.02 * S, 0.01 * S, 1, 2.5), matBrass);
        sill.position.set(wallX, cabSillY, sideWinZ);
        const midPillar = makeMesh(`cab_mid_pillar_${side}`, makeRoundedBox(cabWallT, upperSideH, 0.095 * S, 0.014 * S, 1, 2.5), matBody);
        midPillar.position.set(wallX, cabSillY + upperSideH * 0.5, doorFrontZ + 0.04 * S);
        const rearPillar = makeMesh(`cab_rear_pillar_${side}`, makeRoundedBox(cabWallT, cabH, 0.13 * S, 0.016 * S, 2, 2.5), matBody);
        rearPillar.position.set(wallX, L.deckY + cabH * 0.5, L.cabRearZ + 0.065 * S);
        const header = makeMesh(`cab_side_header_${side}`, makeRoundedBox(cabWallT, 0.14 * S, L.cabLen, 0.014 * S, 1, 2.5), matBody);
        header.position.set(wallX, L.cabRoofY - 0.07 * S, L.cabRearZ + L.cabLen * 0.5);
        const sideGlass = makeMesh(`cab_side_glass_${side}`, makeRoundedBox(0.022 * S, upperSideH - 0.16 * S, sideWinLen - 0.16 * S, 0.004 * S, 1, 2.5), matGlass, false);
        sideGlass.position.set(wallX, cabSillY + (upperSideH - 0.12 * S) * 0.5, sideWinZ + 0.02 * S);
        chassisPivot.add(sill, midPillar, rearPillar, header, sideGlass);

        // Articulated Lower Cab Side Entry Door (front-hinged at doorFrontZ, swings outward)
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, chassisPivot, [sgn * (cabHalfW - 0.02 * S), L.deckY + 0.02 * S, doorFrontZ], {
            role: 'cab_door', axes: ['y'], limitsDeg: { y: side === 'l' ? [-95, 0] : [0, 95] }
        }));
        const doorAng = (side === 'l' ? -1 : 1) * openAmount * 1.15;
        const doorHost = makeOffsetGroup(doorPivot, `door_${side}_offset`, { rot: [0, doorAng, 0] });
        const doorPanel = makeMesh(
            `cab_door_panel_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.07 * S, lowerSideH - 0.04 * S, doorLen - 0.02 * S, 0.014 * S, 2, 2.5)),
            matBody
        );
        doorPanel.position.set(-sgn * 0.025 * S, (lowerSideH - 0.04 * S) * 0.5, -doorLen * 0.5);
        const doorHandle = makeMesh(`cab_door_handle_${side}`, makeRoundedBox(0.036 * S, 0.14 * S, 0.036 * S, 0.008 * S, 1, 2.5), matBrass);
        doorHandle.position.set(sgn * 0.028 * S, lowerSideH * 0.68, -doorLen + 0.08 * S);
        doorHost.add(doorPanel, doorHandle);

        // External Cab Entry Grab Iron & Boarding Step
        makeStrutBetween(
            `cab_grab_rail_${side}`,
            [sgn * (cabHalfW + 0.055 * S), L.deckY + 0.12 * S, L.cabRearZ + 0.06 * S],
            [sgn * (cabHalfW + 0.055 * S), L.cabRoofY - 0.22 * S, L.cabRearZ + 0.06 * S],
            0.016 * S, matBrass, { embed: 0.015 * S, radialSeg: 8, parent: chassisPivot }
        );
        const step = makeMesh(`cab_step_${side}`, makeRoundedBox(0.18 * S, 0.042 * S, 0.36 * S, 0.008 * S, 1, 2.5), matIron);
        step.position.set(sgn * (cabHalfW - 0.04 * S), L.deckY - 0.34 * S, doorFrontZ - doorLen * 0.5);
        chassisPivot.add(step);
        for (const sz of [doorFrontZ - 0.08 * S, L.cabRearZ + 0.18 * S]) {
            makeStrutBetween(
                `step_hanger_${side}_${Math.round((sz + 10) * 10)}`,
                [sgn * (cabHalfW - 0.08 * S), L.deckY - 0.02 * S, sz],
                [sgn * (cabHalfW - 0.08 * S), L.deckY - 0.34 * S, sz],
                0.018 * S, matIron, { embed: 0.02 * S, radialSeg: 6, parent: chassisPivot }
            );
        }
    }

    // Sweeping Arched Cab Roof + Raised Clerestory Ventilator
    const roofW = L.cabW + 0.24 * S;
    const roofPts = [];
    for (let i = 0; i <= 10; i++) {
        const u = -1 + (i / 10) * 2;
        roofPts.push([u * roofW * 0.5, Math.cos(u * Math.PI * 0.48) * 0.24 * S]);
    }
    for (let i = 10; i >= 0; i--) {
        const u = -1 + (i / 10) * 2;
        roofPts.push([u * roofW * 0.5, Math.cos(u * Math.PI * 0.48) * 0.24 * S - 0.075 * S]);
    }
    const cabRoof = markNamedPart(makeMesh(
        'cab_arched_roof',
        makeBeveledExtrude(roofPts, L.cabLen + 0.34 * S, 0.016 * S, { axis: 'z' }),
        matIron
    ));
    cabRoof.position.set(0, L.cabRoofY + 0.02 * S, L.cabRearZ + L.cabLen * 0.5 - 0.05 * S);
    chassisPivot.add(cabRoof);

    const roofVent = makeMesh(
        'cab_roof_ventilator',
        bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.14 * S, 0.72 * S, 0.02 * S, 2, 2.5)),
        matBody
    );
    roofVent.position.set(0, L.cabRoofY + 0.28 * S, L.cabRearZ + L.cabLen * 0.52);
    chassisPivot.add(roofVent);

    // Cab Interior: Boiler Backhead, Glowing Firebox, Pressure Gauge, Regulator Lever & Engineer Seat
    const backhead = makeMesh(
        'cab_boiler_backhead',
        bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 1.04 * S, 0.28 * S, 0.05 * S, 2, 2.5)),
        matIron
    );
    backhead.position.set(0, L.deckY + 0.54 * S, L.cabFrontZ - 0.20 * S);
    const fireboxDoor = makeMesh('firebox_glow_door', makeRoundedBox(0.38 * S, 0.30 * S, 0.06 * S, 0.02 * S, 2, 2.5), matFirebox, false);
    fireboxDoor.position.set(0, L.deckY + 0.34 * S, L.cabFrontZ - 0.35 * S);
    const gaugeBody = makeMesh('steam_pressure_gauge', makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.045 * S], [0, 0.045 * S]], 14), matBrass);
    gaugeBody.rotation.x = -Math.PI * 0.5;
    gaugeBody.position.set(-0.24 * S, L.deckY + 0.86 * S, L.cabFrontZ - 0.34 * S);
    chassisPivot.add(backhead, fireboxDoor, gaugeBody);
    mountSurfaceDecal('decal_cab_gauge', gaugeBody, decalGauge, [0.18 * S, 0.18 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, parent: chassisPivot
    });

    makeStrutBetween(
        'regulator_lever',
        [0.24 * S, L.deckY + 0.74 * S, L.cabFrontZ - 0.32 * S],
        [0.32 * S, L.deckY + 1.04 * S, L.cabFrontZ - 0.44 * S],
        0.018 * S, matBrass, { embed: 0.015 * S, radialSeg: 8, parent: chassisPivot }
    );

    const engSeat = makeMesh('engineer_bench_seat', makeRoundedBox(0.42 * S, 0.10 * S, 0.44 * S, 0.02 * S, 2, 2.5), matWood);
    engSeat.position.set(-0.56 * S, L.deckY + 0.42 * S, L.cabRearZ + 0.72 * S);
    chassisPivot.add(engSeat);

    // Rear Integral Coal Bunker + Sculpted Coal Mound + Twin Rear Ruby Marker Lanterns (Back-3/4 Polish)
    const bunkerH = 0.86 * S;
    const bunkerD = 0.44 * S;
    const coalBunker = markNamedPart(makeMesh(
        'rear_coal_bunker',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.14 * S, bunkerH, bunkerD, 0.024 * S, 2, 2.5)),
        matIron
    ));
    coalBunker.position.set(0, L.deckY + bunkerH * 0.5, L.cabRearZ + bunkerD * 0.5);
    chassisPivot.add(coalBunker);

    const coalGeo = makeFaceted(makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 7, amp: 0.18, freq: 3.2, scaleX: 2.1, scaleY: 0.58, scaleZ: 0.62, seed: 42 }));
    const coalMound = makeMesh('coal_mound', coalGeo, matCoal);
    coalMound.position.set(0, L.deckY + bunkerH + 0.04 * S, L.cabRearZ + bunkerD * 0.5);
    chassisPivot.add(coalMound);

    for (const sgn of [-1, 1]) {
        const lanBody = makeMesh(`rear_lantern_body_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.14 * S, 0.18 * S, 0.14 * S, 0.02 * S, 2, 2.5), matBrass);
        lanBody.position.set(sgn * 0.68 * S, L.deckY + 0.62 * S, L.cabRearZ - 0.06 * S);
        const lanLens = makeMesh(`rear_lantern_lens_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.09 * S, 0.11 * S, 0.03 * S, 0.01 * S, 1, 2.5), matTailLight, false);
        lanLens.position.set(sgn * 0.68 * S, L.deckY + 0.62 * S, L.cabRearZ - 0.135 * S);
        chassisPivot.add(lanBody, lanLens);
    }

    // 4. STEAM CYLINDERS, SPOKED RAILWAY WHEELS, AXLES & COUPLING RODS
    const cylZ = L.driveFrontZ + 0.72 * S;
    const cylGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.22 * S, 0.66 * S], [0, 0.66 * S]
    ], 14);
    cylGeo.rotateX(Math.PI * 0.5);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cylX = sgn * (L.trackHalfW + 0.12 * S);
        const cyl = markNamedPart(makeMesh(`steam_cylinder_${side}`, cylGeo, matIron));
        cyl.position.set(cylX, L.rDrive + 0.02 * S, cylZ - 0.33 * S);
        const capF = makeMesh(`steam_cyl_cap_${side}`, new THREE.TorusGeometry(0.19 * S, 0.022 * S, 6, 14), matBrass);
        capF.position.set(cylX, L.rDrive + 0.02 * S, cylZ + 0.33 * S);
        chassisPivot.add(cyl, capF);

        // Main connecting rod & side coupling rod linking driving wheels
        makeStrutBetween(
            `connecting_rod_${side}`,
            [cylX, L.rDrive + 0.02 * S, cylZ - 0.28 * S],
            [sgn * (L.trackHalfW + 0.09 * S), L.rDrive - 0.16 * S, L.driveFrontZ],
            0.026 * S, matSteel, { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot }
        );
        makeStrutBetween(
            `coupling_rod_${side}`,
            [sgn * (L.trackHalfW + 0.105 * S), L.rDrive - 0.16 * S, L.driveFrontZ],
            [sgn * (L.trackHalfW + 0.105 * S), L.rDrive - 0.16 * S, L.driveRearZ],
            0.028 * S, matSteel, { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot }
        );
    }
    cylGeo.dispose();

    // Shared railway wheel builders (geometry-local X axle -> aoAxis: 'radial_x')
    const wheelSpecs = [
        ['f', L.pilotZ, L.rPilot, 6],
        ['m', L.driveFrontZ, L.rDrive, 10],
        ['r', L.driveRearZ, L.rDrive, 10]
    ];
    for (const [axleTag, zPos, rWheel, spokeCount] of wheelSpecs) {
        makeStrutBetween(
            `axle_shaft_${axleTag}`,
            [-L.trackHalfW, rWheel, zPos],
            [L.trackHalfW, rWheel, zPos],
            0.052 * S, matSteel, { embed: 0.02 * S, radialSeg: 10, parent: chassisPivot }
        );

        const tireGeo = makeLatheProfile([
            [rWheel * 0.78, -L.wheelThick * 0.5],
            [rWheel + 0.045 * S, -L.wheelThick * 0.5],
            [rWheel + 0.045 * S, -L.wheelThick * 0.28],
            [rWheel, -L.wheelThick * 0.22],
            [rWheel, L.wheelThick * 0.5],
            [rWheel * 0.78, L.wheelThick * 0.5],
            [rWheel * 0.78, -L.wheelThick * 0.5]
        ], 20);
        tireGeo.rotateZ(Math.PI * 0.5);

        const hubGeo = makeLatheProfile([
            [0, -L.wheelThick * 0.58], [rWheel * 0.28, -L.wheelThick * 0.58],
            [rWheel * 0.28, L.wheelThick * 0.58], [0, L.wheelThick * 0.58]
        ], 12);
        hubGeo.rotateZ(Math.PI * 0.5);

        const spokeGeo = makeRoundedBox(L.wheelThick * 0.44, rWheel * 0.62, 0.036 * S, 0.008 * S, 1, 2.5);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));

            const tireMesh = makeMesh(`wheel_tire_${axleTag}${side}`, tireGeo, matWheelTire);
            if (side === 'r') tireMesh.rotation.y = Math.PI;
            const hubMesh = makeMesh(`wheel_hub_${axleTag}${side}`, hubGeo, matWheelHub);
            wPivot.add(tireMesh, hubMesh);

            for (let k = 0; k < spokeCount; k++) {
                const ang = (k / spokeCount) * Math.PI * 2;
                const spoke = makeMesh(`wheel_spoke_${axleTag}${side}_${k}`, spokeGeo, matWheelHub);
                spoke.position.set(0, Math.cos(ang) * rWheel * 0.48, Math.sin(ang) * rWheel * 0.48);
                spoke.rotation.x = ang;
                wPivot.add(spoke);
            }

            if (axleTag !== 'f') {
                const crankPin = makeMesh(`crank_pin_${axleTag}${side}`, makeRoundedBox(0.08 * S, 0.07 * S, 0.07 * S, 0.012 * S, 1, 2.5), matBrass);
                crankPin.position.set(sgn * (L.wheelThick * 0.5 + 0.025 * S), -0.16 * S, 0);
                wPivot.add(crankPin);
            }
        }
        tireGeo.dispose();
        hubGeo.dispose();
        spokeGeo.dispose();
    }

    // Sockets & Analytical Collider
    addSocket('driver_seat', chassisPivot, [-0.56 * S, L.deckY + 0.48 * S, L.cabRearZ + 0.72 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('thruster_fx', chassisPivot, [0, L.boilerCenterY + L.rSmoke + 0.80 * S, L.stackZ], [-Math.PI * 0.5, 0, 0], {
        accepts: ['vfx_thruster']
    });
    addAutoCollider(chassisPivot, { name: 'col_steam_locomotive', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rDrive.toFixed(4)),
            wheelbase: Number((L.pilotZ - L.driveRearZ).toFixed(4))
        }
    });
}