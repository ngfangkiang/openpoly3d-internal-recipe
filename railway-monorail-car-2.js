// Asset: railway_monorail_car | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Streamlined straddle-beam urban monorail car with twin rubber-tired bogies,
// openable double-leaf sliding pocket doors, visible driver cab + 8-seat saloon, and roof HVAC pod.

export const meta = {
    id: 'railway_monorail_car',
    name: 'Railway Monorail Car',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'passenger_transit'],
    sceneTags: ['vehicle', 'monorail', 'train', 'transit', 'railway', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_skyline', options: ['metro_skyline', 'bullet_crimson', 'eco_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        carLength: { type: 'number', group: 'proportion', default: 6.3, min: 5.4, max: 7.2, step: 0.3 },
        hasRoofHvac: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Skyline Metro', values: { colorway: 'metro_skyline', accentColor: '', carLength: 6.3, hasRoofHvac: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Shuttle', values: { colorway: 'eco_emerald', accentColor: '', carLength: 5.4, hasRoofHvac: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Express Open', values: { colorway: 'metro_skyline', accentColor: '', carLength: 7.2, hasRoofHvac: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Express', values: { colorway: 'bullet_crimson', accentColor: '#00E5FF', carLength: 6.0, hasRoofHvac: true, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Commuter Open', values: { colorway: 'bullet_crimson', accentColor: '#FF9E2C', carLength: 6.6, hasRoofHvac: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['monorail_elevated_track', 'metro_station_platform', 'transit_ticket_kiosk', 'commuter_vinyl_conductor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, markNamedPart,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeStrutBetween,
        buildVehicleWheel, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_skyline', 'bullet_crimson', 'eco_emerald'], 'metro_skyline');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const carLength = clamp(options.carLength, 5.4, 7.2, 6.3);
    const hasRoofHvac = options.hasRoofHvac !== undefined ? Boolean(options.hasRoofHvac) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, carLength, hasRoofHvac, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        metro_skyline: { body: '#EEF4FA', accent: '#2F6FD6', trim: '#252B36', seat: '#355D96', rim: '#C2CDD8', caliper: '#2F6FD6', light: '#00E5FF', route: '01 SKYLINE EXP' },
        bullet_crimson: { body: '#F4F2EE', accent: '#C93B4B', trim: '#22262E', seat: '#8C333F', rim: '#D0D6DE', caliper: '#E63946', light: '#FF9E2C', route: '02 CRIMSON LTD' },
        eco_emerald: { body: '#EFF6F2', accent: '#3B8C5A', trim: '#242C29', seat: '#2F6D48', rim: '#B8C6C0', caliper: '#3B8C5A', light: '#5CE6A0', route: '03 GREEN LOOP' }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_skyline;
    const lightHex = resolveHex(accentColor, pal.light);
    const sm = roleProfile?.smoothness || 2.4;

    const L = strictLayout({
        S,
        length: carLength * S,
        halfL: carLength * 0.5 * S,
        width: 2.16 * S,
        halfW: 1.08 * S,
        rWheel: 0.34 * S,
        tireW: 0.24 * S,
        trackHalfW: 0.72 * S,
        frontAxleZ: carLength * 0.30 * S,
        rearAxleZ: -carLength * 0.30 * S,
        floorY: 0.80 * S,
        floorThick: 0.14 * S,
        beltlineY: 1.38 * S,
        windowTopY: 2.08 * S,
        roofY: 2.34 * S,
        roofCrownY: 2.50 * S,
        wallThick: 0.10 * S,
        noseLen: 1.08 * S,
        frontCabZ: carLength * 0.5 * S - 1.08 * S,
        rearWallZ: -carLength * 0.5 * S + 0.16 * S,
        doorHalfGap: 0.58 * S,
        doorSlideMax: 0.52 * S,
        hasRoofHvac
    });

    const matBody = makeMat('mat_mono_body', 'primary_surface', {
        color: pal.body, roughness: 0.22, metalness: 0.14, hdrClearcoat: 0.78, weathering: roleProfile?.weatheringPreset || 'subtle'
    });
    const matAccent = makeMat('mat_mono_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.28, metalness: 0.16, hdrClearcoat: 0.65
    });
    const matTrim = makeMat('mat_mono_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.06, microKind: 'panel_lines'
    });
    const matRubber = makeMat('mat_mono_rubber', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matTire = makeMat('mat_mono_tire', 'secondary_trim', {
        color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_mono_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_mono_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_mono_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.26, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_mono_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matInterior = makeMat('mat_mono_interior', 'secondary_trim', {
        color: '#D4DBE3', roughness: 0.72, metalness: 0.04
    });
    const matSeat = makeMat('mat_mono_seat', 'cloth_accent', {
        color: pal.seat, roughness: 0.82, metalness: 0.02, microKind: 'cloth'
    });
    const matGlass = makeMat('mat_mono_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_mono_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_mono_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.28, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matCabinLight = makeMat('mat_mono_cabin_light', 'emissive_core', {
        color: '#FFF3D6', roughness: 0.18, metalness: 0.02,
        emissive: '#FFF3D6', emissiveIntensity: nightMode ? 1.25 : 0.18,
        dayEmissive: '#FFF3D6', dayEmissiveIntensity: 0.18, nightEmissive: '#FFF3D6', nightEmissiveIntensity: 1.25, nightUseAccent: false
    });

    const decalDestMat = makeCanvasDecal('decal_dest_board', (ctx, w, h) => {
        ctx.fillStyle = '#11161E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 6;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = lightHex;
        ctx.font = 'bold 46px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.route, w * 0.5, h * 0.52, w - 36);
    }, {
        width: 512, height: 128, transparent: false, roughness: 0.18,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35, nightEmissive: lightHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const decalLiveryMat = makeCanvasDecal('decal_side_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(14, h * 0.24, w - 28, h * 0.52);
        ctx.fillStyle = '#EEF4FA';
        ctx.fillRect(28, h * 0.36, 92, h * 0.28);
        ctx.fillStyle = '#1F2530';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('M-01', 74, h * 0.51, 82);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('RAPID MONORAIL', 138, h * 0.51, w - 160);
    }, { width: 512, height: 160, roughness: 0.28, metalness: 0.10 });

    const decalRoofMat = makeCanvasDecal('decal_roof_unit', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252B36';
        ctx.font = 'bold 110px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('M-01', w * 0.5, h * 0.52, w - 32);
    }, { width: 256, height: 160, roughness: 0.42, metalness: 0.06 });

    const decalHudMat = makeCanvasDecal('decal_cab_hud', (ctx, w, h) => {
        ctx.fillStyle = '#0D131A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('82 KM/H', 22, 54, 140);
        ctx.fillStyle = '#5CE6A0';
        ctx.fillRect(22, 74, 148, 18);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(184, 30, 50, 62);
    }, {
        width: 256, height: 128, transparent: false, roughness: 0.16,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.1 : 0.45,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.45, nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.1
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_skyline;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_mono_body) matByName.mat_mono_body.color.set(p.body);
        if (matByName.mat_mono_accent) matByName.mat_mono_accent.color.set(p.accent);
        if (matByName.mat_mono_seat) matByName.mat_mono_seat.color.set(p.seat);
        if (matByName.mat_mono_rim) matByName.mat_mono_rim.color.set(p.rim);
        if (matByName.mat_mono_caliper) matByName.mat_mono_caliper.color.set(p.caliper);
        if (matByName.mat_mono_headlight) {
            matByName.mat_mono_headlight.color.set(lx);
            setDayEmissive(matByName.mat_mono_headlight, lx, 0.32);
            setNightEmissive(matByName.mat_mono_headlight, lx, 1.55);
        }
        if (matByName.mat_mono_taillight) {
            setDayEmissive(matByName.mat_mono_taillight, '#FF2A3C', 0.28);
            setNightEmissive(matByName.mat_mono_taillight, '#FF2A3C', 1.45);
        }
        if (matByName.mat_mono_cabin_light) {
            setDayEmissive(matByName.mat_mono_cabin_light, '#FFF3D6', 0.18);
            setNightEmissive(matByName.mat_mono_cabin_light, '#FFF3D6', 1.25);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-5, 5] }
    }));

    // 1. Floor Deck & Straddle-Beam Undercarriage
    const bodySpanZ = L.frontCabZ - L.rearWallZ;
    const bodyMidZ = (L.frontCabZ + L.rearWallZ) * 0.5;
    const floorDeck = markNamedPart(makeMesh('cabin_floor_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width - 0.04 * S, L.floorThick, bodySpanZ + 0.16 * S, 0.025 * S, 2, sm)),
        matTrim
    ));
    floorDeck.position.set(0, L.floorY - L.floorThick * 0.5, bodyMidZ + 0.04 * S);
    chassisPivot.add(floorDeck);

    const interiorFloorMat = makeMesh('cabin_interior_floor',
        makeRoundedBox(L.width - L.wallThick * 2 - 0.04 * S, 0.024 * S, bodySpanZ - 0.08 * S, 0.008 * S, 1, 2.4),
        matInterior
    );
    interiorFloorMat.position.set(0, L.floorY + 0.006 * S, bodyMidZ);
    chassisPivot.add(interiorFloorMat);

    // Center equipment skirts between front and rear bogies (leaves open straddle channel + bogie bays)
    const midSkirtLen = Math.max(0.8 * S, (L.frontAxleZ - L.rearAxleZ) - (L.rWheel * 2 + 0.42 * S));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skirt = makeMesh(`under_skirt_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.42 * S, midSkirtLen, 0.028 * S, 2, sm)),
            matTrim
        );
        skirt.position.set(sgn * (L.halfW - 0.27 * S), 0.50 * S, 0);
        chassisPivot.add(skirt);

        const louver = makeMesh(`inverter_louver_${tag}`,
            makeRecessedPanel(0.06 * S, 0.24 * S, midSkirtLen * 0.72, 0.024 * S, 0.028 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matSteel
        );
        louver.position.set(sgn * (L.halfW - 0.03 * S), 0.50 * S, 0);
        chassisPivot.add(louver);
    }

    // Twin Straddle-Beam Bogie Frames, Axles, Guide Rollers & Wheels
    const guideRollerGeo = makeLatheProfile([[0, -0.04 * S], [0.11 * S, -0.04 * S], [0.11 * S, 0.04 * S], [0, 0.04 * S]], 12);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        const bogieBeam = makeMesh(`bogie_frame_${axleTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.trackHalfW * 1.92, 0.16 * S, 0.72 * S, 0.022 * S, 2, 2.4)),
            matTrim
        );
        bogieBeam.position.set(0, L.rWheel + 0.30 * S, zPos);
        chassisPivot.add(bogieBeam);

        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.048 * S, matSteel, { parent: chassisPivot });

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            makeStrutBetween(`bogie_damper_${axleTag}${side}`,
                [sgn * (L.trackHalfW - 0.18 * S), L.rWheel + 0.04 * S, zPos],
                [sgn * (L.trackHalfW - 0.24 * S), L.floorY - 0.04 * S, zPos],
                0.034 * S, matSteel, { parent: chassisPivot }
            );

            // Horizontal straddle-beam guide wheel inside bogie channel
            const roller = makeMesh(`guide_roller_${axleTag}${side}`, guideRollerGeo, matRubber);
            roller.position.set(sgn * 0.34 * S, 0.22 * S, zPos + (axleTag === 'f' ? 0.28 * S : -0.28 * S));
            chassisPivot.add(roller);
            makeStrutBetween(`guide_arm_${axleTag}${side}`,
                [sgn * 0.34 * S, 0.24 * S, zPos + (axleTag === 'f' ? 0.28 * S : -0.28 * S)],
                [sgn * 0.34 * S, L.rWheel + 0.26 * S, zPos + (axleTag === 'f' ? 0.24 * S : -0.24 * S)],
                0.026 * S, matTrim, { parent: chassisPivot }
            );

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-14, 14] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host,
                canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos],
                { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } }
            );
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot,
                { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5 },
                { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper }
            );
        }
    }
    guideRollerGeo.dispose();

    // 2. Side Walls (Front & Rear Piers with Framed Panoramic Windows + Open Central Doorway Alcove)
    const frontPierLen = L.frontCabZ - L.doorHalfGap;
    const frontPierMidZ = (L.frontCabZ + L.doorHalfGap) * 0.5;
    const rearPierLen = -L.doorHalfGap - L.rearWallZ;
    const rearPierMidZ = (-L.doorHalfGap + L.rearWallZ) * 0.5;
    const lowerWallH = L.beltlineY - L.floorY;
    const winH = L.windowTopY - L.beltlineY;
    const upperHeaderH = L.roofY - L.windowTopY;

    const sideBodyMeshes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wallX = sgn * (L.halfW - L.wallThick * 0.5);

        // Continuous upper roof-line header beam
        const headerBeam = makeMesh(`side_header_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick, upperHeaderH, bodySpanZ, 0.018 * S, 2, sm)),
            matBody
        );
        headerBeam.position.set(wallX, L.windowTopY + upperHeaderH * 0.5, bodyMidZ);
        chassisPivot.add(headerBeam);

        // Doorway threshold step strip
        const stepSill = makeMesh(`door_sill_${tag}`,
            makeRoundedBox(L.wallThick + 0.04 * S, 0.036 * S, L.doorHalfGap * 2, 0.008 * S, 1, 2.4),
            matSteel
        );
        stepSill.position.set(sgn * (L.halfW - L.wallThick * 0.4), L.floorY + 0.018 * S, 0);
        chassisPivot.add(stepSill);

        for (const [secTag, pLen, pMidZ] of [['front', frontPierLen, frontPierMidZ], ['rear', rearPierLen, rearPierMidZ]]) {
            const lowerPanel = makeMesh(`side_lower_${secTag}_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick, lowerWallH, pLen, 0.020 * S, 2, sm)),
                matBody
            );
            lowerPanel.position.set(wallX, L.floorY + lowerWallH * 0.5, pMidZ);
            chassisPivot.add(lowerPanel);
            if (secTag === 'rear') sideBodyMeshes.push({ mesh: lowerPanel, sgn, tag });

            // Livery accent band proud of lower panel
            const stripe = makeMesh(`side_stripe_${secTag}_${tag}`,
                makeRoundedBox(0.014 * S, 0.16 * S, pLen - 0.04 * S, 0.005 * S, 1, 2.4),
                matAccent
            );
            stripe.position.set(sgn * (L.halfW + 0.006 * S), L.beltlineY - 0.14 * S, pMidZ);
            chassisPivot.add(stripe);

            // Window mullions (end posts + center divider) & recessed window glass
            const postW = 0.11 * S;
            for (const [mTag, mz] of [['a', pMidZ - pLen * 0.5 + postW * 0.5], ['b', pMidZ], ['c', pMidZ + pLen * 0.5 - postW * 0.5]]) {
                const post = makeMesh(`win_pillar_${secTag}_${mTag}_${tag}`,
                    makeRoundedBox(L.wallThick * 0.92, winH + 0.02 * S, postW, 0.014 * S, 1, 2.4),
                    matTrim
                );
                post.position.set(wallX, L.beltlineY + winH * 0.5, mz);
                chassisPivot.add(post);
            }

            const glassPane = makeMesh(`side_win_glass_${secTag}_${tag}`,
                makeRoundedBox(0.024 * S, winH - 0.02 * S, pLen - postW * 1.4, 0.006 * S, 1, 2.4),
                matGlass, false
            );
            glassPane.position.set(sgn * (L.halfW - L.wallThick * 0.55), L.beltlineY + winH * 0.5, pMidZ);
            chassisPivot.add(glassPane);
        }
    }

    // 3. Openable Double-Leaf Sliding Pocket Doors (Left & Right)
    const doorLeafLen = L.doorHalfGap - 0.012 * S;
    const doorTotalH = L.windowTopY - L.floorY + 0.04 * S;
    const doorLowerH = L.beltlineY - L.floorY;
    const doorGlassH = doorTotalH - doorLowerH - 0.12 * S;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const doorX = sgn * (L.halfW + 0.026 * S);

        for (const [leafKey, dirZ] of [[`door_${side}_pivot`, 1], [`door_${side}_rear_pivot`, -1]]) {
            const restZ = dirZ * (doorLeafLen * 0.5 + 0.006 * S);
            const dPivot = markNamedPart(mountPivotAtLocal(leafKey, chassisPivot, [doorX, L.floorY + doorTotalH * 0.5, restZ], {
                role: 'door_slide',
                kind: 'prismatic_slide',
                axes: ['z'],
                limitsMeters: { z: dirZ > 0 ? [0, L.doorSlideMax] : [-L.doorSlideMax, 0] },
                defaultOpenRatio: openAmount
            }));
            const dHost = makeOffsetGroup(dPivot, `${leafKey}_offset`, { pos: [0, 0, dirZ * openAmount * L.doorSlideMax] });

            // Lower door body
            const dLow = makeMesh(`${leafKey}_lower`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, doorLowerH, doorLeafLen, 0.012 * S, 2, sm)),
                matBody
            );
            dLow.position.set(0, -doorTotalH * 0.5 + doorLowerH * 0.5, 0);
            dHost.add(dLow);

            // Accent safety stripe on door
            const dStripe = makeMesh(`${leafKey}_stripe`,
                makeRoundedBox(0.012 * S, 0.16 * S, doorLeafLen - 0.04 * S, 0.004 * S, 1, 2.4),
                matAccent
            );
            dStripe.position.set(sgn * 0.022 * S, -doorTotalH * 0.5 + doorLowerH - 0.14 * S, 0);
            dHost.add(dStripe);

            // Upper door frame & window glass
            const dTopBar = makeMesh(`${leafKey}_top`,
                makeRoundedBox(0.044 * S, 0.10 * S, doorLeafLen, 0.010 * S, 1, 2.4),
                matBody
            );
            dTopBar.position.set(0, doorTotalH * 0.5 - 0.05 * S, 0);
            dHost.add(dTopBar);

            for (const endSgn of [-1, 1]) {
                const stile = makeMesh(`${leafKey}_stile_${endSgn > 0 ? 'f' : 'r'}`,
                    makeRoundedBox(0.042 * S, doorGlassH + 0.04 * S, 0.075 * S, 0.008 * S, 1, 2.4),
                    matBody
                );
                stile.position.set(0, doorTotalH * 0.5 - 0.10 * S - doorGlassH * 0.5, endSgn * (doorLeafLen * 0.5 - 0.038 * S));
                dHost.add(stile);
            }

            const dGlass = makeMesh(`${leafKey}_glass`,
                makeRoundedBox(0.018 * S, doorGlassH, doorLeafLen - 0.14 * S, 0.004 * S, 1, 2.4),
                matGlass, false
            );
            dGlass.position.set(0, doorTotalH * 0.5 - 0.10 * S - doorGlassH * 0.5, 0);
            dHost.add(dGlass);

            // Center rubber safety bumper edge
            const gasket = makeMesh(`${leafKey}_gasket`,
                makeRoundedBox(0.048 * S, doorTotalH - 0.02 * S, 0.024 * S, 0.006 * S, 1, 2.4),
                matRubber
            );
            gasket.position.set(0, 0, -dirZ * (doorLeafLen * 0.5 + 0.004 * S));
            dHost.add(gasket);
        }
    }

    // 4. Streamlined Aerodynamic Front Nose Cone (+Z)
    const nosePts = [
        [0, 1.48 * S, L.frontCabZ - 0.04 * S],
        [0, 1.40 * S, L.frontCabZ + L.noseLen * 0.36],
        [0, 1.24 * S, L.frontCabZ + L.noseLen * 0.72],
        [0, 1.02 * S, L.halfL - 0.06 * S],
        [0, 0.90 * S, L.halfL]
    ];
    const noseStations = [
        { t: 0.00, profile: 'rect', scaleX: L.halfW, scaleY: 0.86 * S },
        { t: 0.36, profile: 'rect', scaleX: L.halfW * 0.96, scaleY: 0.78 * S },
        { t: 0.72, profile: 'rect', scaleX: L.halfW * 0.84, scaleY: 0.58 * S },
        { t: 0.94, profile: 'rect', scaleX: L.halfW * 0.62, scaleY: 0.32 * S },
        { t: 1.00, profile: 'rect', scaleX: L.halfW * 0.38, scaleY: 0.14 * S }
    ];
    const noseShell = markNamedPart(makeMesh('monorail_front_nose',
        bakeConvexEdgeHighlight(makeLoftSurface(nosePts, noseStations, {
            tubularSeg: 14, radialSeg: 16, closed: false, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
        })),
        matBody
    ));
    chassisPivot.add(noseShell);

    // Panoramic Sloped Front Windshield + Dark Mask Bezel
    const wsMask = makeMesh('front_windshield_mask',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.84, 0.74 * S, 0.10 * S, 0.036 * S, 2, sm)),
        matTrim
    );
    wsMask.position.set(0, 1.80 * S, L.frontCabZ + L.noseLen * 0.44);
    wsMask.rotation.x = -0.44;
    chassisPivot.add(wsMask);

    const wsGlass = makeMesh('front_windshield_glass',
        makeRoundedBox(L.width * 0.76, 0.62 * S, 0.036 * S, 0.024 * S, 2, sm),
        matGlass, false
    );
    wsGlass.position.set(0, 1.81 * S, L.frontCabZ + L.noseLen * 0.44 + 0.044 * S);
    wsGlass.rotation.x = -0.44;
    chassisPivot.add(wsGlass);

    // Front Destination LED Display Box
    const destBoard = makeMesh('front_dest_board',
        makeRoundedBox(0.96 * S, 0.20 * S, 0.06 * S, 0.016 * S, 2, 2.4),
        matTrim
    );
    destBoard.position.set(0, 2.18 * S, L.frontCabZ + L.noseLen * 0.24);
    destBoard.rotation.x = -0.32;
    chassisPivot.add(destBoard);
    mountSurfaceDecal('decal_front_dest', destBoard, decalDestMat, [0.88 * S, 0.16 * S], { face: '+z', surfaceOffset: 0.0045 });

    // Front Bumper Apron, Headlights & Wiper
    const frontCowling = makeMesh('front_bumper_apron',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.86, 0.22 * S, 0.26 * S, 0.035 * S, 2, sm)),
        matTrim
    );
    frontCowling.position.set(0, 0.62 * S, L.halfL - 0.14 * S);
    chassisPivot.add(frontCowling);

    const noseAccentV = makeMesh('nose_accent_band',
        makeRoundedBox(L.width * 0.78, 0.12 * S, 0.06 * S, 0.018 * S, 2, 2.4),
        matAccent
    );
    noseAccentV.position.set(0, 1.12 * S, L.halfL - 0.14 * S);
    noseAccentV.rotation.x = -0.26;
    chassisPivot.add(noseAccentV);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_bezel_${tag}`,
            makeRecessedPanel(0.38 * S, 0.14 * S, 0.08 * S, 0.020 * S, 0.034 * S, 0.008 * S),
            matTrim
        );
        hlBezel.position.set(sgn * 0.56 * S, 0.96 * S, L.halfL - 0.07 * S);
        hlBezel.rotation.y = sgn * 0.18;
        const hlLens = makeMesh(`headlight_lens_${tag}`,
            makeRoundedBox(0.30 * S, 0.082 * S, 0.026 * S, 0.010 * S, 1, 2.6),
            matHeadlight, false
        );
        hlLens.position.set(sgn * 0.565 * S, 0.96 * S, L.halfL - 0.042 * S);
        hlLens.rotation.y = sgn * 0.18;
        chassisPivot.add(hlBezel, hlLens);
    }

    // Single Asymmetric Windshield Wiper
    makeStrutBetween('front_wiper_arm',
        [-0.22 * S, 1.48 * S, L.frontCabZ + L.noseLen * 0.60],
        [0.18 * S, 1.84 * S, L.frontCabZ + L.noseLen * 0.44],
        0.012 * S, matTrim, { parent: chassisPivot }
    );

    // 5. Rear Bulkhead, Accordion Gangway Bellows, Taillights & Coupler (-Z Back-3/4 Polish)
    const rearWall = markNamedPart(makeMesh('rear_bulkhead',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width - 0.04 * S, L.roofY - L.floorY, 0.16 * S, 0.026 * S, 2, sm)),
        matBody
    ));
    rearWall.position.set(0, (L.roofY + L.floorY) * 0.5, L.rearWallZ);
    chassisPivot.add(rearWall);

    // Inter-car rubber accordion gangway bellows
    for (let i = 0; i < 4; i++) {
        const rib = makeMesh(`gangway_bellows_${i}`,
            makeRoundedBox(0.96 * S, 1.38 * S, 0.042 * S, 0.016 * S, 1, 2.4),
            matRubber
        );
        rib.position.set(0, L.floorY + 0.72 * S, L.rearWallZ - 0.09 * S - i * 0.052 * S);
        chassisPivot.add(rib);
    }
    const rearPassWindow = makeMesh('rear_gangway_window',
        makeRoundedBox(0.46 * S, 0.62 * S, 0.03 * S, 0.014 * S, 1, 2.4),
        matGlass, false
    );
    rearPassWindow.position.set(0, L.floorY + 0.94 * S, L.rearWallZ - 0.27 * S);
    chassisPivot.add(rearPassWindow);

    // Rear Coupler & Twin Buffer Pads
    const rearBumper = makeMesh('rear_coupler_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.88, 0.20 * S, 0.18 * S, 0.024 * S, 2, 2.4)),
        matTrim
    );
    rearBumper.position.set(0, L.floorY - 0.16 * S, L.rearWallZ - 0.08 * S);
    chassisPivot.add(rearBumper);

    const couplerGeo = makeLatheProfile([
        [0, 0], [0.09 * S, 0], [0.09 * S, 0.16 * S], [0.13 * S, 0.22 * S], [0.11 * S, 0.28 * S], [0, 0.28 * S]
    ], 12);
    couplerGeo.rotateX(-Math.PI * 0.5);
    const couplerHead = makeMesh('rear_coupler_head', couplerGeo, matSteel);
    couplerHead.position.set(0, L.floorY - 0.18 * S, L.rearWallZ - 0.12 * S);
    chassisPivot.add(couplerHead);
    couplerGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`,
            makeRecessedPanel(0.14 * S, 0.44 * S, 0.06 * S, 0.018 * S, 0.026 * S, 0.006 * S),
            matTrim
        );
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.78 * S, L.beltlineY - 0.08 * S, L.rearWallZ - 0.072 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`,
            makeRoundedBox(0.085 * S, 0.36 * S, 0.024 * S, 0.008 * S, 1, 2.6),
            matTaillight, false
        );
        tlLens.position.set(sgn * 0.78 * S, L.beltlineY - 0.08 * S, L.rearWallZ - 0.096 * S);
        chassisPivot.add(tlBezel, tlLens);
    }

    // 6. Streamlined Roof Crown & Conditional HVAC Pod + Asymmetric Telemetry Mast
    const roofCrown = markNamedPart(makeMesh('monorail_roof_crown',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, L.roofCrownY - L.roofY + 0.06 * S, bodySpanZ + 0.14 * S, 0.065 * S, 2, sm)),
        matBody
    ));
    roofCrown.position.set(0, L.roofY + (L.roofCrownY - L.roofY) * 0.5 - 0.02 * S, bodyMidZ + 0.04 * S);
    chassisPivot.add(roofCrown);

    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`roof_drip_rail_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.05 * S, 0.045 * S, bodySpanZ - 0.16 * S, 0.010 * S, 1, 2.4),
            matTrim
        );
        rail.position.set(sgn * (L.halfW - 0.18 * S), L.roofCrownY - 0.01 * S, bodyMidZ);
        chassisPivot.add(rail);
    }

    if (L.hasRoofHvac) {
        const hvacPod = markNamedPart(makeMesh('roof_hvac_pod',
            bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.24 * S, 1.86 * S, 0.055 * S, 2, sm)),
            matBody
        ));
        hvacPod.position.set(0, L.roofCrownY + 0.10 * S, 0.06 * S);
        chassisPivot.add(hvacPod);

        const hvacGrille = makeMesh('roof_hvac_grille',
            makeRecessedPanel(0.86 * S, 0.06 * S, 1.32 * S, 0.045 * S, 0.032 * S, 0.008 * S, { upAxis: '+y' }),
            matTrim
        );
        hvacGrille.position.set(0, L.roofCrownY + 0.21 * S, 0.06 * S);
        chassisPivot.add(hvacGrille);

        const fanRingGeo = new THREE.TorusGeometry(0.24 * S, 0.026 * S, 6, 16);
        fanRingGeo.rotateX(Math.PI * 0.5);
        for (const fz of [-0.34 * S, 0.46 * S]) {
            const fanRing = makeMesh(`hvac_fan_${fz > 0 ? 'f' : 'r'}`, fanRingGeo, matSteel);
            fanRing.position.set(0, L.roofCrownY + 0.22 * S, fz);
            chassisPivot.add(fanRing);
        }
        fanRingGeo.dispose();

        // Asymmetric rooftop comms antenna & GPS dome on +X side
        const gpsGeo = makeLatheProfile([[0, 0], [0.12 * S, 0], [0.11 * S, 0.04 * S], [0.06 * S, 0.08 * S], [0, 0.09 * S]], 12);
        const gpsDome = makeMesh('roof_gps_dome', gpsGeo, matAccent);
        gpsDome.position.set(0.42 * S, L.roofCrownY - 0.01 * S, L.frontCabZ - 0.42 * S);
        chassisPivot.add(gpsDome);
        gpsGeo.dispose();

        makeStrutBetween('roof_comms_whip',
            [0.42 * S, L.roofCrownY + 0.06 * S, L.frontCabZ - 0.42 * S],
            [0.42 * S, L.roofCrownY + 0.36 * S, L.frontCabZ - 0.50 * S],
            [0.014 * S, 0.008 * S], matSteel, { parent: chassisPivot }
        );
    }

    // Roof Car ID Decal aft of HVAC pod (+V = -Z on +y face)
    mountSurfaceDecal('decal_roof_id', roofCrown, decalRoofMat, [0.58 * S, 0.36 * S], {
        face: '+y', surfaceOffset: 0.005, offsetUV: [0, 1.42 * S]
    });

    // Side Livery Decals
    for (const entry of sideBodyMeshes) {
        mountSurfaceDecal(`decal_livery_${entry.tag}`, entry.mesh, decalLiveryMat, [1.28 * S, 0.40 * S], {
            face: entry.sgn > 0 ? '+x' : '-x', surfaceOffset: 0.008, conformToSurface: 'auto'
        });
    }

    // 7. Visible Interior: Driver Cab, 8-Seat Saloon, Stanchion Grab Poles & Ceiling Light Strip
    const driverSeatPos = [0, L.floorY + 0.46 * S, L.frontCabZ - 0.22 * S];
    const cabDesk = makeMesh('cab_console_desk',
        bakeConvexEdgeHighlight(makeRoundedBox(1.24 * S, 0.56 * S, 0.48 * S, 0.032 * S, 2, 2.4)),
        matTrim
    );
    cabDesk.position.set(0, L.floorY + 0.28 * S, L.frontCabZ + 0.32 * S);
    chassisPivot.add(cabDesk);
    mountSurfaceDecal('decal_cab_display', cabDesk, decalHudMat, [0.46 * S, 0.22 * S], { face: '+y', surfaceOffset: 0.005 });

    makeStrutBetween('cab_throttle_lever',
        [-0.24 * S, L.floorY + 0.54 * S, L.frontCabZ + 0.24 * S],
        [-0.24 * S, L.floorY + 0.72 * S, L.frontCabZ + 0.16 * S],
        0.016 * S, matSteel, { parent: chassisPivot }
    );

    const driverCushion = makeMesh('driver_seat_base',
        makeRoundedBox(0.52 * S, 0.12 * S, 0.48 * S, 0.028 * S, 2, 2.4),
        matSeat
    );
    driverCushion.position.set(0, L.floorY + 0.36 * S, L.frontCabZ - 0.22 * S);
    const driverBack = makeMesh('driver_seat_back',
        makeRoundedBox(0.50 * S, 0.62 * S, 0.12 * S, 0.028 * S, 2, 2.4),
        matSeat
    );
    driverBack.position.set(0, L.floorY + 0.68 * S, L.frontCabZ - 0.42 * S);
    driverBack.rotation.x = -0.14;
    chassisPivot.add(driverCushion, driverBack);

    // Longitudinal Passenger Benches & 8 Passenger Seat Sockets
    let seatIndex = 1;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const benchX = sgn * (L.halfW - L.wallThick - 0.24 * S);
        for (const [secTag, pLen, pMidZ] of [['front', frontPierLen * 0.74, frontPierMidZ - 0.12 * S], ['rear', rearPierLen * 0.78, rearPierMidZ]]) {
            const benchBase = makeMesh(`bench_seat_${secTag}_${tag}`,
                makeRoundedBox(0.42 * S, 0.12 * S, pLen, 0.024 * S, 2, 2.4),
                matSeat
            );
            benchBase.position.set(benchX, L.floorY + 0.40 * S, pMidZ);
            const benchBack = makeMesh(`bench_back_${secTag}_${tag}`,
                makeRoundedBox(0.10 * S, 0.44 * S, pLen, 0.022 * S, 2, 2.4),
                matSeat
            );
            benchBack.position.set(sgn * (L.halfW - L.wallThick - 0.08 * S), L.floorY + 0.64 * S, pMidZ);
            chassisPivot.add(benchBase, benchBack);

            for (const subZ of [-pLen * 0.24, pLen * 0.24]) {
                addSocket(`passenger_seat_${seatIndex++}`, chassisPivot,
                    [benchX, L.floorY + 0.46 * S, pMidZ + subZ],
                    [0, sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5, 0],
                    { accepts: ['character_rider'] }
                );
            }
        }

        // Vertical stanchion grab poles flanking doorway vestibule
        for (const pz of [-L.doorHalfGap - 0.08 * S, L.doorHalfGap + 0.08 * S]) {
            makeStrutBetween(`grab_pole_${tag}_${pz > 0 ? 'f' : 'r'}`,
                [sgn * (L.halfW - 0.36 * S), L.floorY, pz],
                [sgn * (L.halfW - 0.36 * S), L.roofY - 0.06 * S, pz],
                0.018 * S, matSteel, { parent: chassisPivot }
            );
        }

        // Overhead longitudinal handrail
        makeStrutBetween(`overhead_rail_${tag}`,
            [sgn * 0.44 * S, L.roofY - 0.24 * S, L.rearWallZ + 0.30 * S],
            [sgn * 0.44 * S, L.roofY - 0.24 * S, L.frontCabZ - 0.30 * S],
            0.016 * S, matSteel, { parent: chassisPivot }
        );
    }

    // Localized Interior Ceiling Light Strip
    const ceilingLight = makeMesh('cabin_ceiling_light',
        makeRoundedBox(0.18 * S, 0.03 * S, bodySpanZ * 0.68, 0.008 * S, 1, 2.4),
        matCabinLight, false
    );
    ceilingLight.position.set(0, L.roofY - 0.05 * S, bodyMidZ);
    chassisPivot.add(ceilingLight);

    // 8. Primary Driver Socket & Analytical Vehicle Collider
    addSocket('driver_seat', chassisPivot, driverSeatPos, [0, 0, 0], { accepts: ['character_driver'] });
    addAutoCollider(chassisPivot, { name: 'col_monorail_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}