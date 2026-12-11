// Asset: two_wheel_rickshaw | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Traditional Two-Wheel Pulled Rickshaw with Spoked Carriage Wheels, Leaf Springs, Folding Canopy & Brass Lanterns
export const meta = {
    id: 'two_wheel_rickshaw',
    name: 'Two-Wheel Rickshaw',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'foldable_canopy', 'night_lanterns'],
    sceneTags: ['vehicle', 'rickshaw', 'carriage', 'two_wheel', 'vintage', 'east_asian'],
    region: ['east_asia', 'southeast_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_lacquer', options: ['crimson_lacquer', 'imperial_jade', 'midnight_indigo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.55, min: 1.30, max: 1.80, step: 0.10 },
        hasCanopy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Classic', values: { colorway: 'crimson_lacquer', accentColor: '', shaftLength: 1.55, hasCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Open Parade', values: { colorway: 'imperial_jade', accentColor: '', shaftLength: 1.30, hasCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Touring', values: { colorway: 'crimson_lacquer', accentColor: '#FFB703', shaftLength: 1.80, hasCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Lanterns', values: { colorway: 'midnight_indigo', accentColor: '#FF9E2C', shaftLength: 1.45, hasCanopy: true, openAmount: 0.25, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Folded Canopy', values: { colorway: 'imperial_jade', accentColor: '', shaftLength: 1.65, hasCanopy: true, openAmount: 0.9, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['street_lantern_post', 'teahouse_wooden_sign', 'vintage_luggage_trunk', 'cobblestone_market_road'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_lacquer', 'imperial_jade', 'midnight_indigo'], 'crimson_lacquer');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 1.30, 1.80, 1.55);
    const hasCanopy = options.hasCanopy !== undefined ? Boolean(options.hasCanopy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, shaftLength, hasCanopy, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_lacquer: { body: '#A8242C', canopy: '#F4EBDC', cushion: '#6B1F24', wood: '#5A3821', lantern: '#FF9E2C', silk: '#D9383A' },
        imperial_jade: { body: '#276652', canopy: '#F3EFE4', cushion: '#4B2E1E', wood: '#6A4428', lantern: '#FFB703', silk: '#C93B4B' },
        midnight_indigo: { body: '#243554', canopy: '#E8E3D5', cushion: '#5C262E', wood: '#462C1B', lantern: '#FF9E2C', silk: '#E0483E' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_lacquer;
    const glowHex = resolveHex(accentColor, pal.lantern);

    const L = strictLayout({
        S,
        rWheel: 0.56 * S,
        tireW: 0.072 * S,
        trackHalfW: 0.63 * S,
        axleZ: -0.18 * S,
        bodyHalfW: 0.45 * S,
        bodyRearZ: -0.66 * S,
        bodyFrontZ: 0.42 * S,
        floorY: 0.72 * S,
        footwellY: 0.48 * S,
        seatTopY: 0.98 * S,
        seatZ: -0.22 * S,
        armrestTopY: 1.24 * S,
        backrestTopY: 1.54 * S,
        canopyHingeZ: -0.32 * S,
        canopyRibLen: 0.96 * S,
        shaftFrontZ: (0.42 + shaftLength) * S,
        shaftSpreadX: 0.34 * S,
        handleY: 0.88 * S,
        hasCanopy,
        openAmount
    });

    const matBody = makeMat('mat_rickshaw_body', 'primary_surface', { color: pal.body, roughness: 0.26, metalness: 0.08, hdrClearcoat: 0.75 });
    const matCanopy = makeMat('mat_rickshaw_canopy', 'cloth_accent', { color: pal.canopy, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matCushion = makeMat('mat_rickshaw_cushion', 'cloth_accent', { color: pal.cushion, roughness: 0.64, metalness: 0.04, microKind: 'leather' });
    const matWood = makeMat('mat_rickshaw_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matBrass = makeMat('mat_rickshaw_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_rickshaw_iron', 'secondary_trim', { color: '#343A42', roughness: 0.44, metalness: 0.52, hdrMetalness: 0.80 });
    const matTire = makeMat('mat_rickshaw_tire', 'secondary_trim', { color: '#22262C', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRimWood = makeMat('mat_rickshaw_rim', 'wood_natural', { color: pal.wood, roughness: 0.68, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x' });
    const matHubBrass = makeMat('mat_rickshaw_hub', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matSilk = makeMat('mat_rickshaw_silk', 'cloth_accent', {
        color: pal.silk, roughness: 0.58, metalness: 0.02, microKind: 'cloth',
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    const matSatchel = makeMat('mat_rickshaw_satchel', 'secondary_trim', { color: '#7A4B2A', roughness: 0.68, metalness: 0.03, microKind: 'leather' });
    const matGlass = makeMat('mat_rickshaw_glass', 'glass_clear', { color: '#FFF4DC', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false });
    const matGlow = makeMat('mat_rickshaw_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.6 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('decal_rickshaw_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'east_asian_wadang', {
            bgColor: pal.body, primaryColor: '#D4A24C', accentColor: '#FFF6E5', transparentBg: false
        });
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.14)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NO.08', w * 0.5, h * 0.52, w * 0.56);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_lacquer;
        const gx = rHex(applied.accentColor, p.lantern);
        if (matByName.mat_rickshaw_body) matByName.mat_rickshaw_body.color.set(p.body);
        if (matByName.mat_rickshaw_canopy) matByName.mat_rickshaw_canopy.color.set(p.canopy);
        if (matByName.mat_rickshaw_cushion) matByName.mat_rickshaw_cushion.color.set(p.cushion);
        if (matByName.mat_rickshaw_wood) matByName.mat_rickshaw_wood.color.set(p.wood);
        if (matByName.mat_rickshaw_rim) matByName.mat_rickshaw_rim.color.set(p.wood);
        if (matByName.mat_rickshaw_silk) {
            matByName.mat_rickshaw_silk.color.set(p.silk);
            setDayEmissive(matByName.mat_rickshaw_silk, '#000000', 0.0);
            setNightEmissive(matByName.mat_rickshaw_silk, gx, 0.85);
        }
        if (matByName.mat_rickshaw_glow) {
            matByName.mat_rickshaw_glow.color.set(gx);
            setDayEmissive(matByName.mat_rickshaw_glow, gx, 0.28);
            setNightEmissive(matByName.mat_rickshaw_glow, gx, 1.6);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-6, 6] }
    }));

    // --- 1. Undercarriage: Axle, Leaf Springs & Fenders ---
    makeStrutBetween('main_axle_shaft', [-L.trackHalfW, L.rWheel, L.axleZ], [L.trackHalfW, L.rWheel, L.axleZ], 0.026 * S, matIron, { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot });

    const springCurvePts = [
        [0, L.floorY - 0.03 * S, L.axleZ - 0.34 * S],
        [0, L.rWheel + 0.035 * S, L.axleZ],
        [0, L.floorY - 0.03 * S, L.axleZ + 0.34 * S]
    ];
    const springGeo = makeTaperedTube(springCurvePts, [0.018 * S, 0.022 * S, 0.018 * S], 12, 6, { profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] });

    const fenderPts = [];
    const rFenderIn = L.rWheel + 0.052 * S;
    const rFenderOut = rFenderIn + 0.028 * S;
    for (let i = 0; i <= 12; i++) {
        const a = Math.PI * 0.14 + (i / 12) * Math.PI * 0.72;
        fenderPts.push([Math.cos(a) * rFenderOut, Math.sin(a) * rFenderOut]);
    }
    for (let i = 12; i >= 0; i--) {
        const a = Math.PI * 0.14 + (i / 12) * Math.PI * 0.72;
        fenderPts.push([Math.cos(a) * rFenderIn, Math.sin(a) * rFenderIn]);
    }
    const fenderGeo = makeBeveledExtrude(fenderPts, 0.125 * S, 0.008 * S, { axis: 'x', bevelSegments: 2 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.bodyHalfW - 0.07 * S);
        const spring = makeMesh(`leaf_spring_${tag}`, springGeo, matIron);
        spring.position.set(sx, 0, 0);
        chassisPivot.add(spring);

        const clampBlock = makeMesh(`axle_clamp_${tag}`, makeRoundedBox(0.068 * S, 0.075 * S, 0.075 * S, 0.010 * S, 1, 2.4), matIron);
        clampBlock.position.set(sx, L.rWheel + 0.02 * S, L.axleZ);
        chassisPivot.add(clampBlock);

        for (const zOff of [-0.34 * S, 0.34 * S]) {
            const shackle = makeMesh(`spring_shackle_${tag}_${zOff > 0 ? 'f' : 'r'}`, makeRoundedBox(0.055 * S, 0.06 * S, 0.06 * S, 0.008 * S, 1, 2.4), matBrass);
            shackle.position.set(sx, L.floorY - 0.03 * S, L.axleZ + zOff);
            chassisPivot.add(shackle);
        }

        const fender = makeMesh(`wheel_fender_${tag}`, fenderGeo, matBody);
        fender.position.set(sgn * L.trackHalfW, L.rWheel, L.axleZ);
        chassisPivot.add(fender);

        makeStrutBetween(`fender_stay_f_${tag}`, [sgn * (L.bodyHalfW - 0.02 * S), L.floorY + 0.06 * S, L.axleZ + 0.28 * S], [sgn * L.trackHalfW, L.rWheel + rFenderIn * 0.72, L.axleZ + rFenderIn * 0.68], 0.011 * S, matIron, { embed: 0.016 * S, radialSeg: 6, parent: chassisPivot });
        makeStrutBetween(`fender_stay_r_${tag}`, [sgn * (L.bodyHalfW - 0.02 * S), L.floorY + 0.08 * S, L.axleZ - 0.28 * S], [sgn * L.trackHalfW, L.rWheel + rFenderIn * 0.72, L.axleZ - rFenderIn * 0.68], 0.011 * S, matIron, { embed: 0.016 * S, radialSeg: 6, parent: chassisPivot });
    }
    springGeo.dispose();
    fenderGeo.dispose();

    // --- 2. Two Tall Spoked Carriage Wheels ---
    const rTireOut = L.rWheel;
    const rTireIn = L.rWheel - 0.042 * S;
    const rFelloeIn = L.rWheel - 0.082 * S;
    const hwTire = L.tireW * 0.5;
    const hwRim = L.tireW * 0.42;

    const tireGeo = makeLatheProfile([
        [rTireIn, -hwTire * 0.78], [rTireOut - 0.01 * S, -hwTire], [rTireOut, -hwTire * 0.52],
        [rTireOut, hwTire * 0.52], [rTireOut - 0.01 * S, hwTire], [rTireIn, hwTire * 0.78],
        [rTireIn, -hwTire * 0.78]
    ], 24);
    tireGeo.rotateZ(Math.PI * 0.5);

    const felloeGeo = makeLatheProfile([
        [rFelloeIn, -hwRim], [rTireIn + 0.006 * S, -hwRim], [rTireIn + 0.006 * S, hwRim],
        [rFelloeIn, hwRim], [rFelloeIn, -hwRim]
    ], 24);
    felloeGeo.rotateZ(Math.PI * 0.5);

    const hubGeo = makeLatheProfile([
        [0, -0.075 * S], [0.048 * S, -0.075 * S], [0.068 * S, -0.045 * S], [0.074 * S, 0],
        [0.068 * S, 0.045 * S], [0.052 * S, 0.082 * S], [0.036 * S, 0.105 * S], [0, 0.112 * S]
    ], 14);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, L.axleZ], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        wPivot.add(makeMesh(`wheel_tire_${side}`, tireGeo, matTire));
        wPivot.add(makeMesh(`wheel_felloe_${side}`, felloeGeo, matRimWood));

        const hubMesh = makeMesh(`wheel_hub_${side}`, hubGeo, matHubBrass);
        hubMesh.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        wPivot.add(hubMesh);

        const spokeCount = 10;
        const rSpokeEnd = rFelloeIn + 0.012 * S;
        for (let i = 0; i < spokeCount; i++) {
            const ang = (i / spokeCount) * Math.PI * 2;
            const sy = Math.cos(ang) * rSpokeEnd;
            const sz = Math.sin(ang) * rSpokeEnd;
            makeStrutBetween(`wheel_spoke_${side}_${i}`, [0, 0, 0], [0, sy, sz], [0.015 * S, 0.011 * S], matRimWood, { embed: 0.014 * S, radialSeg: 6, parent: wPivot });
        }
    }
    tireGeo.dispose();
    felloeGeo.dispose();
    hubGeo.dispose();

    // --- 3. Sculpted Carriage Body, Seat Cushions & Rear Crest ---
    const seatBase = markNamedPart(makeMesh('carriage_seat_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyHalfW * 2, 0.14 * S, 0.72 * S, 0.022 * S, 2, 2.4)), matBody));
    seatBase.position.set(0, L.floorY + 0.06 * S, -0.26 * S);
    chassisPivot.add(seatBase);

    const footwellDeck = makeMesh('carriage_footwell', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyHalfW * 1.84, 0.075 * S, 0.44 * S, 0.016 * S, 2, 2.4)), matWood);
    footwellDeck.position.set(0, L.footwellY, 0.24 * S);
    chassisPivot.add(footwellDeck);

    const footRiser = makeMesh('carriage_foot_riser', makeRoundedBox(L.bodyHalfW * 1.88, 0.26 * S, 0.08 * S, 0.014 * S, 2, 2.4), matBody);
    footRiser.position.set(0, (L.floorY + L.footwellY) * 0.5, 0.06 * S);
    chassisPivot.add(footRiser);

    const boardStep = makeMesh('boarding_step', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.045 * S, 0.16 * S, 0.012 * S, 2, 2.4)), matBrass);
    boardStep.position.set(0, 0.28 * S, 0.44 * S);
    chassisPivot.add(boardStep);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`step_hanger_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.18 * S, L.footwellY, 0.36 * S], [sgn * 0.18 * S, 0.28 * S, 0.44 * S], 0.012 * S, matIron, { embed: 0.015 * S, radialSeg: 6, parent: chassisPivot });
    }

    const frontApron = makeMesh('front_splashboard', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyHalfW * 1.92, 0.44 * S, 0.065 * S, 0.018 * S, 2, 2.5)), matBody);
    frontApron.position.set(0, L.footwellY + 0.22 * S, L.bodyFrontZ + 0.02 * S);
    frontApron.rotation.x = 0.22;
    chassisPivot.add(frontApron);

    const apronTrim = makeMesh('front_apron_brass_rail', makeRoundedBox(L.bodyHalfW * 1.96, 0.036 * S, 0.082 * S, 0.012 * S, 2, 2.5), matBrass);
    apronTrim.position.set(0, L.footwellY + 0.43 * S, L.bodyFrontZ + 0.07 * S);
    chassisPivot.add(apronTrim);

    const sideProfilePts = [
        [-0.64 * S, L.floorY],
        [0.08 * S, L.floorY],
        [0.10 * S, L.footwellY],
        [0.42 * S, L.footwellY],
        [0.44 * S, L.footwellY + 0.32 * S],
        [0.14 * S, L.armrestTopY - 0.08 * S],
        [0.06 * S, L.armrestTopY],
        [-0.58 * S, L.armrestTopY],
        [-0.68 * S, L.backrestTopY - 0.04 * S],
        [-0.72 * S, L.floorY + 0.04 * S]
    ];
    const sideWallGeo = makeBeveledExtrude(sideProfilePts, 0.068 * S, 0.014 * S, { axis: 'x', bevelSegments: 2 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wall = makeMesh(`carriage_side_wall_${tag}`, sideWallGeo, matBody);
        wall.position.set(sgn * (L.bodyHalfW - 0.025 * S), 0, 0);
        chassisPivot.add(wall);

        const armCap = makeMesh(`armrest_cap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.048 * S, 0.66 * S, 0.016 * S, 2, 2.6)), matBrass);
        armCap.position.set(sgn * (L.bodyHalfW - 0.02 * S), L.armrestTopY + 0.015 * S, -0.26 * S);
        chassisPivot.add(armCap);
    }
    sideWallGeo.dispose();

    const backrest = markNamedPart(makeMesh('carriage_backrest', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyHalfW * 2.02, L.backrestTopY - L.floorY, 0.095 * S, 0.024 * S, 2, 2.4)), matBody));
    backrest.position.set(0, (L.backrestTopY + L.floorY) * 0.5, L.bodyRearZ);
    backrest.rotation.x = -0.14;
    chassisPivot.add(backrest);

    const backCrownTrim = makeMesh('backrest_top_rail', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyHalfW * 2.08, 0.055 * S, 0.115 * S, 0.018 * S, 2, 2.6)), matBrass);
    backCrownTrim.position.set(0, L.backrestTopY + 0.01 * S, L.bodyRearZ - 0.055 * S);
    chassisPivot.add(backCrownTrim);

    mountSurfaceDecal('rear_crest_decal', backrest, matCrestDecal, [0.38 * S, 0.38 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto', parent: chassisPivot
    });

    const seatCushion = makeMesh('seat_cushion', makeRoundedBox(L.bodyHalfW * 1.76, 0.18 * S, 0.58 * S, 0.055 * S, 2, 2.6), matCushion);
    seatCushion.position.set(0, L.seatTopY - 0.09 * S, L.seatZ + 0.02 * S);
    const backCushion = makeMesh('back_cushion', makeRoundedBox(L.bodyHalfW * 1.74, 0.54 * S, 0.14 * S, 0.048 * S, 2, 2.6), matCushion);
    backCushion.position.set(0, L.seatTopY + 0.24 * S, L.bodyRearZ + 0.08 * S);
    backCushion.rotation.x = -0.14;
    const bolster = makeMesh('lumbar_bolster', makeLatheProfile([[0, -0.34 * S], [0.062 * S, -0.32 * S], [0.068 * S, 0], [0.062 * S, 0.32 * S], [0, 0.34 * S]], 12), matCushion);
    bolster.rotation.z = Math.PI * 0.5;
    bolster.position.set(0, L.seatTopY + 0.04 * S, L.bodyRearZ + 0.15 * S);
    chassisPivot.add(seatCushion, backCushion, bolster);

    const studGeo = makeLatheProfile([[0, 0], [0.016 * S, 0.004 * S], [0.012 * S, 0.014 * S], [0, 0.018 * S]], 8);
    studGeo.rotateX(Math.PI * 0.5);
    for (const bx of [-0.22 * S, 0, 0.22 * S]) {
        const stud = makeMesh(`cushion_tuft_${bx.toFixed(2)}`, studGeo, matBrass);
        stud.position.set(bx, L.seatTopY + 0.28 * S, L.bodyRearZ + 0.145 * S);
        chassisPivot.add(stud);
    }
    studGeo.dispose();

    // --- 4. Twin Curved Pulling Shafts, Crossbar, Kickstands & Asymmetric Brass Bell ---
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sxRear = sgn * (L.bodyHalfW - 0.09 * S);
        const sxFront = sgn * L.shaftSpreadX;
        const shaftPts = [
            [sxRear, L.floorY - 0.02 * S, -0.42 * S],
            [sxRear, L.footwellY - 0.02 * S, 0.28 * S],
            [sxFront * 1.04, L.footwellY + 0.18 * S, 0.85 * S],
            [sxFront, L.handleY - 0.03 * S, L.shaftFrontZ - 0.35 * S],
            [sxFront, L.handleY, L.shaftFrontZ]
        ];
        const shaftGeo = makeTaperedTube(shaftPts, [0.030 * S, 0.028 * S, 0.026 * S, 0.024 * S, 0.022 * S], 18, 8);
        chassisPivot.add(markNamedPart(makeMesh(`pull_shaft_${tag}`, shaftGeo, matWood)));
        shaftGeo.dispose();

        const gripGeo = makeLatheProfile([[0, 0], [0.028 * S, 0.01 * S], [0.028 * S, 0.26 * S], [0, 0.27 * S]], 10);
        gripGeo.rotateX(Math.PI * 0.5);
        const grip = makeMesh(`shaft_grip_${tag}`, gripGeo, matCushion);
        grip.position.set(sxFront, L.handleY - 0.005 * S, L.shaftFrontZ - 0.28 * S);
        chassisPivot.add(grip);
        gripGeo.dispose();

        const ferruleGeo = makeLatheProfile([[0, 0], [0.026 * S, 0.005 * S], [0.024 * S, 0.055 * S], [0, 0.068 * S]], 10);
        ferruleGeo.rotateX(Math.PI * 0.5);
        const ferrule = makeMesh(`shaft_ferrule_${tag}`, ferruleGeo, matBrass);
        ferrule.position.set(sxFront, L.handleY, L.shaftFrontZ - 0.01 * S);
        chassisPivot.add(ferrule);
        ferruleGeo.dispose();

        makeStrutBetween(`shaft_kickstand_${tag}`, [sxFront * 1.03, L.footwellY + 0.12 * S, 0.72 * S], [sxFront * 1.05, L.footwellY - 0.14 * S, 0.58 * S], 0.014 * S, matIron, { embed: 0.016 * S, radialSeg: 6, parent: chassisPivot });
    }

    makeStrutBetween('shaft_crossbar_front', [-L.shaftSpreadX, L.handleY - 0.01 * S, L.shaftFrontZ - 0.08 * S], [L.shaftSpreadX, L.handleY - 0.01 * S, L.shaftFrontZ - 0.08 * S], 0.020 * S, matWood, { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot });
    makeStrutBetween('shaft_crossbar_mid', [-L.shaftSpreadX * 1.04, L.footwellY + 0.14 * S, 0.78 * S], [L.shaftSpreadX * 1.04, L.footwellY + 0.14 * S, 0.78 * S], 0.018 * S, matIron, { embed: 0.02 * S, radialSeg: 6, parent: chassisPivot });

    // Asymmetric hero accent #1: Brass hand-bell on right (-X) shaft
    const bellDomeGeo = makeLatheProfile([[0, 0], [0.036 * S, 0.004 * S], [0.034 * S, 0.022 * S], [0.018 * S, 0.036 * S], [0, 0.042 * S]], 12);
    const bellMesh = makeMesh('shaft_brass_bell', bellDomeGeo, matBrass);
    bellMesh.position.set(-L.shaftSpreadX, L.handleY + 0.022 * S, L.shaftFrontZ - 0.34 * S);
    const bellClamp = makeMesh('shaft_bell_clamp', makeRoundedBox(0.056 * S, 0.056 * S, 0.044 * S, 0.010 * S, 1, 2.4), matIron);
    bellClamp.position.set(-L.shaftSpreadX, L.handleY - 0.006 * S, L.shaftFrontZ - 0.34 * S);
    chassisPivot.add(bellMesh, bellClamp);
    bellDomeGeo.dispose();

    // --- 5. Twin Front Carriage Lamps & Asymmetric Hanging Silk Lantern ---
    const lampCapGeo = makeLatheProfile([[0, 0], [0.058 * S, 0.006 * S], [0.042 * S, 0.038 * S], [0.014 * S, 0.062 * S], [0, 0.072 * S]], 10);
    const lampBaseGeo = makeLatheProfile([[0, -0.055 * S], [0.016 * S, -0.042 * S], [0.046 * S, 0], [0, 0.008 * S]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lx = sgn * (L.bodyHalfW + 0.08 * S);
        const ly = L.armrestTopY - 0.14 * S;
        const lz = L.bodyFrontZ - 0.02 * S;
        makeStrutBetween(`lamp_bracket_${tag}`, [sgn * (L.bodyHalfW - 0.02 * S), ly - 0.08 * S, lz - 0.04 * S], [lx, ly - 0.05 * S, lz], 0.012 * S, matBrass, { embed: 0.015 * S, radialSeg: 6, parent: chassisPivot });
        const lampBase = makeMesh(`carriage_lamp_base_${tag}`, lampBaseGeo, matBrass);
        lampBase.position.set(lx, ly - 0.045 * S, lz);
        const lampGlass = makeMesh(`carriage_lamp_glass_${tag}`, makeRoundedBox(0.088 * S, 0.105 * S, 0.088 * S, 0.016 * S, 1, 2.4), matGlass, false);
        lampGlass.position.set(lx, ly + 0.012 * S, lz);
        const lampCore = makeMesh(`carriage_lamp_core_${tag}`, makeRoundedBox(0.046 * S, 0.068 * S, 0.046 * S, 0.014 * S, 1, 2.6), matGlow, false);
        lampCore.position.set(lx, ly + 0.012 * S, lz);
        const lampCap = makeMesh(`carriage_lamp_cap_${tag}`, lampCapGeo, matBrass);
        lampCap.position.set(lx, ly + 0.062 * S, lz);
        chassisPivot.add(lampBase, lampGlass, lampCore, lampCap);
    }
    lampCapGeo.dispose();
    lampBaseGeo.dispose();

    // Asymmetric hero accent #2: Hanging glowing red silk lantern on left (+X) front bracket
    const hookPts = [
        [L.bodyHalfW - 0.02 * S, L.armrestTopY + 0.02 * S, 0.04 * S],
        [L.bodyHalfW + 0.12 * S, L.armrestTopY + 0.24 * S, 0.14 * S],
        [L.bodyHalfW + 0.20 * S, L.armrestTopY + 0.28 * S, 0.22 * S],
        [L.bodyHalfW + 0.20 * S, L.armrestTopY + 0.22 * S, 0.24 * S]
    ];
    const hookGeo = makeTaperedTube(hookPts, 0.011 * S, 10, 6);
    chassisPivot.add(makeMesh('hanging_lantern_hook', hookGeo, matBrass));
    hookGeo.dispose();

    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_l_pivot', chassisPivot, [L.bodyHalfW + 0.20 * S, L.armrestTopY + 0.22 * S, 0.24 * S], {
        role: 'lantern_sway', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-22, 22], z: [-22, 22] }
    }));
    const silkBodyGeo = makeLatheProfile([
        [0, -0.22 * S], [0.044 * S, -0.21 * S], [0.088 * S, -0.15 * S], [0.098 * S, -0.11 * S],
        [0.088 * S, -0.07 * S], [0.044 * S, -0.02 * S], [0, -0.01 * S]
    ], 14);
    const silkCapGeo = makeLatheProfile([[0, 0], [0.052 * S, 0.004 * S], [0.048 * S, 0.024 * S], [0, 0.028 * S]], 10);
    const tasselGeo = makeLatheProfile([[0, -0.11 * S], [0.022 * S, -0.10 * S], [0.010 * S, -0.02 * S], [0, 0]], 8);
    lanternPivot.add(makeMesh('hanging_lantern_silk', silkBodyGeo, matSilk));
    const capTop = makeMesh('hanging_lantern_cap_top', silkCapGeo, matBrass);
    capTop.position.set(0, -0.028 * S, 0);
    const capBot = makeMesh('hanging_lantern_cap_bot', silkCapGeo, matBrass);
    capBot.position.set(0, -0.232 * S, 0);
    const tassel = makeMesh('hanging_lantern_tassel', tasselGeo, matSilk);
    tassel.position.set(0, -0.23 * S, 0);
    lanternPivot.add(capTop, capBot, tassel);
    silkBodyGeo.dispose();
    silkCapGeo.dispose();
    tasselGeo.dispose();

    // --- 6. Rear Luggage Rack & Asymmetric Vintage Leather Satchel ---
    const rackZ = L.bodyRearZ - 0.20 * S;
    const rackY = L.floorY + 0.06 * S;
    const rackFrame = makeMesh('rear_luggage_rack', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.036 * S, 0.30 * S, 0.010 * S, 1, 2.4)), matIron);
    rackFrame.position.set(0, rackY, rackZ);
    chassisPivot.add(rackFrame);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`rack_brace_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.32 * S, L.floorY - 0.02 * S, L.bodyRearZ + 0.06 * S], [sgn * 0.32 * S, rackY, rackZ - 0.10 * S], 0.012 * S, matIron, { embed: 0.015 * S, radialSeg: 6, parent: chassisPivot });
    }
    for (const sz of [-0.08 * S, 0, 0.08 * S]) {
        const slat = makeMesh(`rack_slat_${sz.toFixed(2)}`, makeRoundedBox(0.70 * S, 0.024 * S, 0.044 * S, 0.006 * S, 1, 2.4), matWood);
        slat.position.set(0, rackY + 0.024 * S, rackZ + sz);
        chassisPivot.add(slat);
    }

    const satchelGroup = makeGroup('rear_satchel_group');
    satchelGroup.position.set(-0.14 * S, rackY + 0.14 * S, rackZ - 0.01 * S);
    satchelGroup.rotation.y = 0.12;
    satchelGroup.add(makeMesh('satchel_body', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.22 * S, 0.18 * S, 0.026 * S, 2, 2.5)), matSatchel));
    for (const bx of [-0.10 * S, 0.10 * S]) {
        const strap = makeMesh(`satchel_strap_${bx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, 0.235 * S, 0.192 * S, 0.006 * S, 1, 2.4), matWood);
        strap.position.set(bx, 0, 0);
        const buckle = makeMesh(`satchel_buckle_${bx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.046 * S, 0.036 * S, 0.022 * S, 0.006 * S, 1, 2.4), matBrass);
        buckle.position.set(bx, -0.02 * S, -0.095 * S);
        satchelGroup.add(strap, buckle);
    }
    chassisPivot.add(satchelGroup);

    // --- 7. Articulated Folding Canopy Hood (Structure Knob) ---
    if (L.hasCanopy) {
        const canopyPivot = markNamedPart(mountPivotAtLocal('canopy_pivot', chassisPivot, [0, L.armrestTopY, L.canopyHingeZ], {
            role: 'canopy_fold', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-75, 0] }, defaultOpenRatio: 0
        }));
        const canopyHost = makeOffsetGroup(canopyPivot, 'canopy_offset', { rot: [-L.openAmount * 1.15, 0, 0] });

        const halfW = L.bodyHalfW + 0.02 * S;
        const ribLen = L.canopyRibLen;
        const fanAngles = [-0.26, 0.08, 0.42, 0.76];

        const archOuter = [];
        const archInner = [];
        const thick = 0.028 * S;
        for (let i = 0; i <= 14; i++) {
            const a = (i / 14) * Math.PI;
            const cx = Math.cos(a) * halfW;
            const cy = Math.sin(a) * ribLen;
            archOuter.push([cx, cy]);
            archInner.push([Math.cos(a) * (halfW - thick), Math.sin(a) * (ribLen - thick)]);
        }
        const hoodBayPts = [...archOuter, ...archInner.reverse()];

        for (let k = 0; k < fanAngles.length; k++) {
            const fa = fanAngles[k];
            const ribPts = [];
            for (let i = 0; i <= 12; i++) {
                const a = (i / 12) * Math.PI;
                const rx = Math.cos(a) * (halfW + 0.004 * S);
                const ry = Math.sin(a) * ribLen;
                ribPts.push([rx, ry * Math.cos(fa), ry * Math.sin(fa)]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.015 * S, 16, 6);
            canopyHost.add(makeMesh(`canopy_rib_${k}`, ribGeo, matBrass));
            ribGeo.dispose();

            if (k < fanAngles.length - 1) {
                const midFa = (fanAngles[k] + fanAngles[k + 1]) * 0.5;
                const spanArc = ribLen * (fanAngles[k + 1] - fanAngles[k]) + 0.04 * S;
                const bayGeo = makeBeveledExtrude(hoodBayPts, spanArc, 0.008 * S, { axis: 'z', bevelSegments: 1 });
                const bayMesh = makeMesh(`canopy_fabric_bay_${k}`, bayGeo, matCanopy);
                bayMesh.rotation.x = midFa;
                canopyHost.add(bayMesh);
                bayGeo.dispose();
            }
        }

        const valanceGeo = makeBeveledExtrude(hoodBayPts, 0.065 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 });
        const valance = makeMesh('canopy_front_valance', valanceGeo, matBody);
        valance.rotation.x = fanAngles[fanAngles.length - 1] + 0.04;
        canopyHost.add(valance);
        valanceGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const hingeBoss = makeMesh(`canopy_hinge_boss_${tag}`, makeRoundedBox(0.052 * S, 0.064 * S, 0.064 * S, 0.012 * S, 1, 2.4), matBrass);
            hingeBoss.position.set(sgn * halfW, 0, 0);
            canopyHost.add(hingeBoss);

            const stayA = [sgn * (halfW + 0.018 * S), 0.14 * S, -0.04 * S];
            const stayB = [sgn * (halfW + 0.018 * S), 0.44 * S, 0.28 * S];
            makeStrutBetween(`canopy_stay_${tag}`, stayA, stayB, 0.010 * S, matBrass, { embed: 0.012 * S, radialSeg: 6, parent: canopyHost });
        }
    }

    // --- 8. Sockets & Colliders ---
    addSocket('driver_seat', chassisPivot, [0, L.seatTopY, L.seatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0.18 * S, rackY + 0.04 * S, rackZ], [0, Math.PI, 0], { accepts: ['pickup', 'prop_small', 'backpack'] });

    addAutoCollider(chassisPivot, { name: 'col_rickshaw_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.shaftFrontZ - L.axleZ).toFixed(4))
        }
    });
}