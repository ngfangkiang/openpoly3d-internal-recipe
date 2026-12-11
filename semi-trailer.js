// Asset: semi_trailer | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Articulated dry-van / reefer freight semi-trailer with tandem/tridem axles,
// retractable landing gear, aero skirts, 512px fleet livery, and openable rear barn doors.

export const meta = {
    id: 'semi_trailer',
    name: 'Semi Trailer',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 3.6,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['towed_trailer', 'openable_doors', 'cargo_container'],
    sceneTags: ['vehicle', 'truck', 'trailer', 'freight', 'logistics', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arctic_freight', options: ['arctic_freight', 'express_crimson', 'industrial_slate'] },
        trailerLength: { type: 'number', group: 'proportion', default: 6.4, min: 5.6, max: 7.2, step: 0.4 },
        axleCount: { type: 'number', group: 'structure', default: 2, min: 2, max: 3, step: 1 },
        hasReeferUnit: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arctic Reefer', values: { colorway: 'arctic_freight', trailerLength: 6.4, axleCount: 2, hasReeferUnit: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short Dry Van', values: { colorway: 'express_crimson', trailerLength: 5.6, axleCount: 2, hasReeferUnit: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Tridem Open', values: { colorway: 'arctic_freight', trailerLength: 7.2, axleCount: 3, hasReeferUnit: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Haul Tridem', values: { colorway: 'industrial_slate', trailerLength: 6.4, axleCount: 3, hasReeferUnit: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Express Open Bay', values: { colorway: 'express_crimson', trailerLength: 6.8, axleCount: 2, hasReeferUnit: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['semi_tractor_cab', 'shipping_container_40ft', 'warehouse_loading_dock', 'forklift_heavy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        buildVehicleWheel, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arctic_freight', 'express_crimson', 'industrial_slate'], 'arctic_freight');
    const trailerLength = clamp(options.trailerLength, 5.6, 7.2, 6.4);
    const axleCount = clampInt(options.axleCount, 2, 3, 2);
    const hasReeferUnit = options.hasReeferUnit !== undefined ? Boolean(options.hasReeferUnit) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, trailerLength, axleCount, hasReeferUnit, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        arctic_freight: { body: '#EEF5FB', stripe: '#2F6FD6', accent: '#FF9E2C', chassis: '#2D333D', rim: '#C4CFD9', caliper: '#E63946', code: 'AF-530' },
        express_crimson: { body: '#C93B4B', stripe: '#FFF6E5', accent: '#FFD166', chassis: '#262B33', rim: '#D4A24C', caliper: '#FF9E2C', code: 'EX-408' },
        industrial_slate: { body: '#525964', stripe: '#FF9E2C', accent: '#00E5FF', chassis: '#242930', rim: '#9AA5B2', caliper: '#00E5FF', code: 'IN-882' }
    };
    const pal = PALETTES[colorway] || PALETTES.arctic_freight;

    const L = strictLayout({
        S,
        length: trailerLength * S,
        halfL: trailerLength * 0.5 * S,
        width: 2.36 * S,
        halfW: 1.18 * S,
        wallT: 0.08 * S,
        bedY: 1.08 * S,
        boxH: 2.16 * S,
        roofY: 3.24 * S,
        rWheel: 0.44 * S,
        tireW: 0.34 * S,
        trackHalfW: 0.94 * S,
        axleSpacing: 1.02 * S,
        rearAxleBaseZ: -trailerLength * 0.5 * S + 0.92 * S,
        kingpinZ: trailerLength * 0.5 * S - 0.72 * S,
        landingGearZ: trailerLength * 0.5 * S - 1.72 * S,
        railHalfX: 0.52 * S,
        railH: 0.22 * S,
        railW: 0.11 * S,
        rKingpin: 0.055 * S,
        rTank: 0.13 * S,
        axleCount,
        hasReeferUnit
    });

    const rearAxleMidZ = L.rearAxleBaseZ + ((L.axleCount - 1) * L.axleSpacing * 0.5);

    const matBody = makeMat('mat_trailer_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint, metalness: 0.14,
        hdrClearcoat: 0.65, microKind: 'panel_lines'
    });
    const matChassis = makeMat('mat_trailer_chassis', 'secondary_trim', {
        color: pal.chassis, roughness: 0.74, metalness: 0.22, microKind: 'metal'
    });
    const matAlum = makeMat('mat_trailer_alum', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matChrome = makeMat('mat_trailer_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matWood = makeMat('mat_trailer_floor', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.76, metalness: 0.02, microKind: 'wood'
    });
    const matCrate = makeMat('mat_cargo_crate', 'wood_natural', {
        color: '#B6834D', roughness: 0.78, metalness: 0.02, microKind: 'wood'
    });
    const matRubber = makeMat('mat_trailer_rubber', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matTire = makeMat('mat_trailer_tire', 'secondary_trim', {
        color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_trailer_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_trailer_rotor', 'metal_hardware', {
        color: '#6C7480', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_trailer_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matAmber = makeMat('mat_marker_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.16, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matRedLight = makeMat('mat_taillight_red', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.65, nightUseAccent: false
    });
    const matStatusLed = makeMat('mat_reefer_status', 'emissive_core', {
        color: '#00E5FF', roughness: 0.12, metalness: 0.05,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.6, nightUseAccent: false
    });
    const matDomeLight = makeMat('mat_interior_dome', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.20, metalness: 0.04,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.35 : 0.15,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.15,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.35, nightUseAccent: false
    });
    const matGladRed = makeMat('mat_gladhand_red', 'cloth_accent', { color: '#C93B4B', roughness: 0.44, metalness: 0.12 });
    const matGladBlue = makeMat('mat_gladhand_blue', 'cloth_accent', { color: '#2F6FD6', roughness: 0.44, metalness: 0.12 });

    const sideDecalMat = makeCanvasDecal('decal_trailer_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.56, w, h * 0.18);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(0, h * 0.76, w, h * 0.06);
        ctx.beginPath();
        ctx.moveTo(w * 0.08, h * 0.52);
        ctx.lineTo(w * 0.22, h * 0.24);
        ctx.lineTo(w * 0.32, h * 0.24);
        ctx.lineTo(w * 0.18, h * 0.52);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('TRANS-LINE', w * 0.35, h * 0.36, w * 0.58);
        ctx.fillStyle = '#252A34';
        ctx.font = 'bold 28px monospace';
        ctx.fillText(`UNIT ${pal.code}`, w * 0.36, h * 0.65, w * 0.52);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.08 });

    const roofDecalMat = makeCanvasDecal('decal_roof_id', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 92px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.5, h * 0.52, w * 0.78);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.05 });

    const stripeDecalMat = makeCanvasDecal('decal_icc_stripe', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const seg = 8;
        const sw = w / seg;
        for (let i = 0; i < seg; i++) {
            ctx.fillStyle = i % 2 === 0 ? '#E63946' : '#EEF5FB';
            ctx.fillRect(i * sw, 0, sw, h);
        }
    }, { width: 256, height: 64, roughness: 0.25, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arctic_freight;
        if (matByName.mat_trailer_body) matByName.mat_trailer_body.color.set(p.body);
        if (matByName.mat_trailer_chassis) matByName.mat_trailer_chassis.color.set(p.chassis);
        if (matByName.mat_trailer_rim) matByName.mat_trailer_rim.color.set(p.rim);
        if (matByName.mat_trailer_caliper) matByName.mat_trailer_caliper.color.set(p.caliper);
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    // 1. Structural Steel Underframe, Crossmembers, Fifth-Wheel Apron & Kingpin
    const railY = L.bedY - L.railH * 0.5 - 0.02 * S;
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`chassis_rail_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, L.length * 0.94, 0.016 * S, 2, 2.4)), matChassis);
        rail.position.set(sgn * L.railHalfX, railY, 0);
        chassisPivot.add(rail);
    }
    for (let i = 0; i < 6; i++) {
        const tz = -L.halfL + 0.45 * S + (i / 5) * (L.length - 0.90 * S);
        const cross = makeMesh(`chassis_crossmember_${i + 1}`, makeRoundedBox(L.width * 0.88, 0.09 * S, 0.09 * S, 0.014 * S, 1, 2.4), matChassis);
        cross.position.set(0, L.bedY - 0.08 * S, tz);
        chassisPivot.add(cross);
    }
    const apron = makeMesh('fifth_wheel_apron', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.82, 0.07 * S, 1.12 * S, 0.016 * S, 2, 2.4)), matChassis);
    apron.position.set(0, L.bedY - 0.14 * S, L.kingpinZ);
    chassisPivot.add(apron);

    const kpGeo = makeLatheProfile([[0, 0], [L.rKingpin * 1.45, 0], [L.rKingpin * 1.45, 0.03 * S], [L.rKingpin, 0.04 * S], [L.rKingpin, 0.14 * S], [L.rKingpin * 1.25, 0.15 * S], [L.rKingpin * 1.25, 0.19 * S], [0, 0.19 * S]], 12);
    kpGeo.rotateX(Math.PI);
    const kingpin = markNamedPart(makeMesh('kingpin_coupler', kpGeo, matChrome));
    kingpin.position.set(0, L.bedY - 0.16 * S, L.kingpinZ);
    chassisPivot.add(kingpin);
    kpGeo.dispose();

    // 2. Retractable Landing Gear Assembly (Prismatic Slide Pivot, Rested on y = 0)
    const lgPivot = markNamedPart(mountPivotAtLocal('landing_gear_pivot', chassisPivot, [0, L.bedY - 0.18 * S, L.landingGearZ], {
        role: 'landing_gear', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [0, 0.28 * S] }
    }));
    const lgDrop = L.bedY - 0.18 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gx = sgn * 0.68 * S;
        const upperLeg = makeMesh(`landing_leg_upper_${tag}`, makeRoundedBox(0.13 * S, lgDrop * 0.58, 0.13 * S, 0.016 * S, 2, 2.4), matChassis);
        upperLeg.position.set(gx, -lgDrop * 0.27, 0);
        const lowerLeg = makeMesh(`landing_leg_lower_${tag}`, makeRoundedBox(0.095 * S, lgDrop * 0.50, 0.095 * S, 0.014 * S, 2, 2.4), matAlum);
        lowerLeg.position.set(gx, -lgDrop * 0.72, 0);
        const shoe = makeMesh(`landing_sand_shoe_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.06 * S, 0.30 * S, 0.014 * S, 2, 2.4)), matChassis);
        shoe.position.set(gx, -lgDrop + 0.03 * S, 0);
        lgPivot.add(upperLeg, lowerLeg, shoe);
        makeStrutBetween(`landing_brace_${tag}`, [gx, -lgDrop * 0.56, 0], [gx * 0.72, 0.04 * S, -0.44 * S], 0.026 * S, matChassis, { parent: lgPivot });
    }
    makeStrutBetween('landing_cross_bar', [-0.68 * S, -lgDrop * 0.52, 0], [0.68 * S, -lgDrop * 0.52, 0], 0.032 * S, matChassis, { parent: lgPivot });
    // Hero Asymmetry: Manual crank handle on +X side
    const crankArm = makeMesh('landing_crank_arm', makeRoundedBox(0.04 * S, 0.26 * S, 0.04 * S, 0.01 * S, 1, 2.4), matChrome);
    crankArm.position.set(0.80 * S, -lgDrop * 0.38, 0.06 * S);
    const crankGrip = makeMesh('landing_crank_grip', makeRoundedBox(0.14 * S, 0.042 * S, 0.042 * S, 0.012 * S, 1, 2.4), matRubber);
    crankGrip.position.set(0.86 * S, -lgDrop * 0.49, 0.06 * S);
    lgPivot.add(crankArm, crankGrip);

    // 3. Underside Asymmetric Utilities: Side Toolbox (-X), Air Tanks, Spare Tire Rack
    const toolbox = markNamedPart(makeMesh('side_utility_toolbox', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.36 * S, 0.76 * S, 0.022 * S, 2, 2.4)), matAlum));
    toolbox.position.set(-0.78 * S, L.bedY - 0.34 * S, 0.35 * S);
    const toolboxLatch = makeMesh('toolbox_latch', makeRoundedBox(0.03 * S, 0.08 * S, 0.14 * S, 0.008 * S, 1, 2.4), matChassis);
    toolboxLatch.position.set(-1.015 * S, L.bedY - 0.34 * S, 0.35 * S);
    chassisPivot.add(toolbox, toolboxLatch);

    const tankGeo = makeLatheProfile([[0, -0.32 * S], [L.rTank, -0.28 * S], [L.rTank, 0.28 * S], [0, 0.32 * S]], 12);
    tankGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tank = makeMesh(`air_brake_tank_${sgn > 0 ? 'l' : 'r'}`, tankGeo, matChassis);
        tank.position.set(sgn * 0.24 * S, L.bedY - 0.30 * S, -0.42 * S);
        chassisPivot.add(tank);
    }
    tankGeo.dispose();

    // 4. Hollow Cargo Box Body (Floor, Walls, Front Bulkhead, Roof, Ribs & Interior Freight)
    const floorDeck = markNamedPart(makeMesh('cargo_floor_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.width, 0.10 * S, L.length, 0.016 * S, 2, 2.4)), matWood));
    floorDeck.position.set(0, L.bedY + 0.03 * S, 0);
    chassisPivot.add(floorDeck);

    const wallH = L.boxH - 0.10 * S;
    const wallCenterY = L.bedY + 0.08 * S + wallH * 0.5;
    const sideWalls = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wall = makeMesh(`cargo_wall_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, wallH, L.length - 0.06 * S, 0.016 * S, 2, 2.4)), matBody);
        wall.position.set(sgn * (L.halfW - L.wallT * 0.5), wallCenterY, 0);
        wall.userData.aoOccluder = false;
        chassisPivot.add(wall);
        sideWalls[tag] = wall;

        const topRub = makeMesh(`rub_rail_top_${tag}`, makeRoundedBox(0.055 * S, 0.11 * S, L.length + 0.02 * S, 0.014 * S, 2, 2.4), matAlum);
        topRub.position.set(sgn * (L.halfW + 0.008 * S), L.roofY - 0.04 * S, 0);
        const botRub = makeMesh(`rub_rail_bot_${tag}`, makeRoundedBox(0.065 * S, 0.13 * S, L.length + 0.02 * S, 0.014 * S, 2, 2.4), matAlum);
        botRub.position.set(sgn * (L.halfW + 0.012 * S), L.bedY + 0.06 * S, 0);
        chassisPivot.add(topRub, botRub);

        for (let i = 0; i < 6; i++) {
            const rz = -L.halfL + 0.55 * S + (i / 5) * (L.length - 1.10 * S);
            const rib = makeMesh(`side_rib_${tag}_${i + 1}`, makeRoundedBox(0.022 * S, wallH - 0.18 * S, 0.065 * S, 0.006 * S, 1, 2.4), matBody);
            rib.position.set(sgn * (L.halfW + 0.006 * S), wallCenterY, rz);
            chassisPivot.add(rib);
        }

        for (let m = 0; m < 3; m++) {
            const mz = -L.halfL + 0.65 * S + (m / 2) * (L.length - 1.30 * S);
            const marker = makeMesh(`side_marker_${tag}_${m + 1}`, makeRoundedBox(0.028 * S, 0.045 * S, 0.11 * S, 0.008 * S, 1, 2.5), matAmber, false);
            marker.position.set(sgn * (L.halfW + 0.042 * S), L.bedY + 0.06 * S, mz);
            chassisPivot.add(marker);
        }

        const etrack = makeMesh(`interior_etrack_${tag}`, makeRoundedBox(0.024 * S, 0.12 * S, L.length - 0.40 * S, 0.006 * S, 1, 2.4), matAlum);
        etrack.position.set(sgn * (L.halfW - L.wallT - 0.012 * S), L.bedY + 0.96 * S, 0.08 * S);
        chassisPivot.add(etrack);
    }

    const frontWall = markNamedPart(makeMesh('cargo_front_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.width - 0.04 * S, wallH, L.wallT, 0.018 * S, 2, 2.4)), matBody));
    frontWall.position.set(0, wallCenterY, L.halfL - L.wallT * 0.5);
    chassisPivot.add(frontWall);

    const roofSlab = markNamedPart(makeMesh('cargo_roof_panel', bakeConvexEdgeHighlight(makeRoundedBox(L.width - 0.02 * S, 0.09 * S, L.length - 0.02 * S, 0.018 * S, 2, 2.4)), matAlum));
    roofSlab.position.set(0, L.roofY - 0.01 * S, 0);
    roofSlab.userData.aoOccluder = false;
    chassisPivot.add(roofSlab);

    for (let r = 0; r < 5; r++) {
        const bz = -L.halfL + 0.68 * S + (r / 4) * (L.length - 1.36 * S);
        const bow = makeMesh(`roof_bow_${r + 1}`, makeRoundedBox(L.width - 0.18 * S, 0.032 * S, 0.075 * S, 0.008 * S, 1, 2.4), matAlum);
        bow.position.set(0, L.roofY + 0.042 * S, bz);
        chassisPivot.add(bow);
    }

    const rearHeader = makeMesh('rear_frame_header', makeRoundedBox(L.width + 0.02 * S, 0.16 * S, 0.14 * S, 0.016 * S, 2, 2.4), matAlum);
    rearHeader.position.set(0, L.roofY - 0.06 * S, -L.halfL + 0.02 * S);
    const rearSill = makeMesh('rear_frame_sill', makeRoundedBox(L.width + 0.02 * S, 0.16 * S, 0.16 * S, 0.016 * S, 2, 2.4), matChassis);
    rearSill.position.set(0, L.bedY + 0.02 * S, -L.halfL + 0.02 * S);
    chassisPivot.add(rearHeader, rearSill);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const postF = makeMesh(`corner_post_f_${tag}`, makeRoundedBox(0.11 * S, L.boxH + 0.02 * S, 0.11 * S, 0.028 * S, 2, 2.4), matAlum);
        postF.position.set(sgn * (L.halfW - 0.01 * S), wallCenterY, L.halfL - 0.01 * S);
        const postR = makeMesh(`corner_post_r_${tag}`, makeRoundedBox(0.11 * S, L.boxH + 0.02 * S, 0.11 * S, 0.024 * S, 2, 2.4), matAlum);
        postR.position.set(sgn * (L.halfW - 0.01 * S), wallCenterY, -L.halfL + 0.01 * S);
        chassisPivot.add(postF, postR);
    }

    // Interior ceiling dome light + secured cargo crates (visible when rear doors open)
    const domeLight = makeMesh('interior_dome_light', makeRoundedBox(0.42 * S, 0.04 * S, 0.24 * S, 0.01 * S, 1, 2.5), matDomeLight, false);
    domeLight.position.set(0, L.roofY - 0.075 * S, -L.halfL + 1.45 * S);
    chassisPivot.add(domeLight);

    const crateSpecs = [
        { name: 'cargo_crate_front', pos: [-0.36 * S, L.bedY + 0.56 * S, L.halfL - 1.25 * S], size: [0.92 * S, 0.92 * S, 0.96 * S] },
        { name: 'cargo_crate_mid', pos: [0.40 * S, L.bedY + 0.48 * S, -0.35 * S], size: [0.84 * S, 0.78 * S, 0.90 * S] }
    ];
    for (const cs of crateSpecs) {
        const crate = makeMesh(cs.name, bakeConvexEdgeHighlight(makeRoundedBox(cs.size[0], cs.size[1], cs.size[2], 0.022 * S, 2, 2.4)), matCrate);
        crate.position.set(cs.pos[0], cs.pos[1], cs.pos[2]);
        chassisPivot.add(crate);
    }

    // Front Pneumatic Glad-Hand Couplers (Red Emergency + Blue Service)
    const gladRed = makeMesh('gladhand_emergency', makeRoundedBox(0.08 * S, 0.10 * S, 0.10 * S, 0.018 * S, 1, 2.4), matGladRed);
    gladRed.position.set(0.32 * S, L.bedY + 0.32 * S, L.halfL + 0.04 * S);
    const gladBlue = makeMesh('gladhand_service', makeRoundedBox(0.08 * S, 0.10 * S, 0.10 * S, 0.018 * S, 1, 2.4), matGladBlue);
    gladBlue.position.set(-0.32 * S, L.bedY + 0.32 * S, L.halfL + 0.04 * S);
    const elecPlug = makeMesh('front_elec_socket', makeRoundedBox(0.10 * S, 0.10 * S, 0.08 * S, 0.016 * S, 1, 2.4), matChassis);
    elecPlug.position.set(0, L.bedY + 0.32 * S, L.halfL + 0.03 * S);
    chassisPivot.add(gladRed, gladBlue, elecPlug);

    // 5. Optional Front Thermo-Reefer Unit & Aero Side Skirts (Structure Knob)
    if (hasReeferUnit) {
        const reeferW = 1.62 * S;
        const reeferH = 1.46 * S;
        const reeferD = 0.44 * S;
        const reeferY = L.roofY - reeferH * 0.5 - 0.14 * S;
        const reeferZ = L.halfL + reeferD * 0.5 - 0.02 * S;
        const reeferHousing = markNamedPart(makeMesh('reefer_unit_housing', bakeConvexEdgeHighlight(makeRoundedBox(reeferW, reeferH, reeferD, 0.06 * S, 2, 2.5)), matBody));
        reeferHousing.position.set(0, reeferY, reeferZ);
        const reeferGrille = makeMesh('reefer_condenser_grille', makeRecessedPanel(reeferW * 0.78, reeferH * 0.54, 0.07 * S, 0.035 * S, 0.04 * S, 0.01 * S), matChassis);
        reeferGrille.position.set(0, reeferY + 0.14 * S, L.halfL + reeferD - 0.015 * S);
        const reeferLed = makeMesh('reefer_status_led', makeRoundedBox(0.16 * S, 0.055 * S, 0.03 * S, 0.01 * S, 1, 2.6), matStatusLed, false);
        reeferLed.position.set(reeferW * 0.32, reeferY - 0.44 * S, L.halfL + reeferD - 0.005 * S);
        chassisPivot.add(reeferHousing, reeferGrille, reeferLed);

        const skirtFrontZ = L.landingGearZ - 0.46 * S;
        const skirtRearZ = L.rearAxleBaseZ + (L.axleCount - 1) * L.axleSpacing + L.rWheel + 0.24 * S;
        const skirtLen = Math.max(0.8 * S, skirtFrontZ - skirtRearZ);
        const skirtMidZ = (skirtFrontZ + skirtRearZ) * 0.5;
        for (const sgn of [-1, 1]) {
            const skirt = makeMesh(`aero_side_skirt_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.54 * S, skirtLen, 0.018 * S, 2, 2.4)), matBody);
            skirt.position.set(sgn * (L.halfW - 0.02 * S), L.bedY - 0.32 * S, skirtMidZ);
            chassisPivot.add(skirt);
        }
    }

    // 6. Articulated Rear Barn Doors (Zeroed Pivots + Offset Sink for openAmount)
    const doorH = wallH - 0.14 * S;
    const doorW = (L.width - 0.22 * S) * 0.5;
    const doorCenterY = L.bedY + 0.10 * S + doorH * 0.5;
    const openAngle = openAmount * (135 * Math.PI / 180);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hingeX = sgn * (L.halfW - 0.09 * S);
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, chassisPivot, [hingeX, doorCenterY, -L.halfL - 0.01 * S], {
            role: 'rear_cargo_door', axes: ['y'], limitsDeg: side === 'l' ? { y: [-150, 0] } : { y: [0, 150] }
        }));
        const doorHost = makeOffsetGroup(doorPivot, `door_${side}_offset`, { rot: [0, side === 'l' ? -openAngle : openAngle, 0] });

        const panelX = -sgn * (doorW * 0.5 - 0.008 * S);
        const doorSlab = makeMesh(`barn_door_panel_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(doorW - 0.016 * S, doorH, 0.075 * S, 0.014 * S, 2, 2.4)), matBody);
        doorSlab.position.set(panelX, 0, 0);
        doorHost.add(doorSlab);

        for (let r = 0; r < 2; r++) {
            const rx = panelX + (r === 0 ? -0.22 * S : 0.22 * S);
            const rod = makeMesh(`door_lock_rod_${side}_${r + 1}`, makeRoundedBox(0.028 * S, doorH - 0.08 * S, 0.028 * S, 0.008 * S, 1, 2.4), matChrome);
            rod.position.set(rx, 0, -0.052 * S);
            const handle = makeMesh(`door_cam_handle_${side}_${r + 1}`, makeRoundedBox(0.14 * S, 0.036 * S, 0.036 * S, 0.008 * S, 1, 2.4), matChassis);
            handle.position.set(rx + sgn * 0.05 * S, -doorH * 0.24, -0.072 * S);
            doorHost.add(rod, handle);
        }
        for (let h = 0; h < 3; h++) {
            const hy = -doorH * 0.36 + h * (doorH * 0.36);
            const hinge = makeMesh(`door_hinge_${side}_${h + 1}`, makeRoundedBox(0.12 * S, 0.055 * S, 0.045 * S, 0.008 * S, 1, 2.4), matAlum);
            hinge.position.set(-sgn * 0.04 * S, hy, -0.046 * S);
            doorHost.add(hinge);
        }
    }

    // 7. Rear ICC Underride Bumper, Taillight Clusters, Clearance Lights & Mudflaps
    const iccBar = markNamedPart(makeMesh('rear_icc_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.13 * S, 0.12 * S, 0.016 * S, 2, 2.4)), matChassis));
    iccBar.position.set(0, 0.44 * S, -L.halfL - 0.02 * S);
    chassisPivot.add(iccBar);
    mountSurfaceDecal('decal_icc_bumper_stripe', iccBar, stripeDecalMat, [L.width * 0.88, 0.095 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`icc_strut_${tag}`, [sgn * 0.68 * S, 0.46 * S, -L.halfL + 0.02 * S], [sgn * 0.68 * S, L.bedY - 0.06 * S, -L.halfL + 0.08 * S], 0.042 * S, matChassis, { parent: chassisPivot });
        makeStrutBetween(`icc_diag_${tag}`, [sgn * 0.68 * S, 0.46 * S, -L.halfL + 0.02 * S], [sgn * 0.68 * S, L.bedY - 0.06 * S, -L.halfL + 0.42 * S], 0.030 * S, matChassis, { parent: chassisPivot });

        const pod = makeMesh(`rear_light_pod_${tag}`, makeRecessedPanel(0.46 * S, 0.14 * S, 0.07 * S, 0.02 * S, 0.03 * S, 0.008 * S), matChassis);
        pod.rotation.y = Math.PI;
        pod.position.set(sgn * 0.78 * S, L.bedY - 0.04 * S, -L.halfL - 0.045 * S);
        const lens1 = makeMesh(`rear_taillight_outer_${tag}`, makeRoundedBox(0.16 * S, 0.075 * S, 0.026 * S, 0.01 * S, 1, 2.6), matRedLight, false);
        lens1.position.set(sgn * 0.88 * S, L.bedY - 0.04 * S, -L.halfL - 0.072 * S);
        const lens2 = makeMesh(`rear_taillight_inner_${tag}`, makeRoundedBox(0.16 * S, 0.075 * S, 0.026 * S, 0.01 * S, 1, 2.6), matAmber, false);
        lens2.position.set(sgn * 0.66 * S, L.bedY - 0.04 * S, -L.halfL - 0.072 * S);
        const mudflap = makeMesh(`rear_mudflap_${tag}`, makeRoundedBox(0.48 * S, 0.56 * S, 0.028 * S, 0.008 * S, 1, 2.4), matRubber);
        mudflap.position.set(sgn * L.trackHalfW, L.rWheel + 0.06 * S, L.rearAxleBaseZ - L.rWheel - 0.12 * S);
        chassisPivot.add(pod, lens1, lens2, mudflap);
    }

    for (let c = -1; c <= 1; c++) {
        const cl = makeMesh(`rear_clearance_light_${c + 2}`, makeRoundedBox(0.085 * S, 0.042 * S, 0.026 * S, 0.008 * S, 1, 2.6), matRedLight, false);
        cl.position.set(c * 0.18 * S, L.roofY - 0.055 * S, -L.halfL - 0.055 * S);
        chassisPivot.add(cl);
    }

    // 8. Tandem / Tridem Rear Axles, Suspension Hangers & Wheels (Radial X AO)
    for (let a = 0; a < L.axleCount; a++) {
        const az = L.rearAxleBaseZ + a * L.axleSpacing;
        makeStrutBetween(`axle_beam_r${a + 1}`, [-L.trackHalfW, L.rWheel, az], [L.trackHalfW, L.rWheel, az], 0.056 * S, matChassis, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const hanger = makeMesh(`suspension_hanger_r${a + 1}_${side}`, makeRoundedBox(0.12 * S, 0.44 * S, 0.24 * S, 0.016 * S, 1, 2.4), matChassis);
            hanger.position.set(sgn * L.railHalfX, L.rWheel + 0.28 * S, az);
            chassisPivot.add(hanger);

            const wPivot = mountPivotAtLocal(`wheel_r${a + 1}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, az], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_r${a + 1}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }

    // 9. 512px Livery Decals (Left, Right & Roof Top-Down)
    mountSurfaceDecal('decal_livery_l', sideWalls.l, sideDecalMat, [L.length * 0.56, wallH * 0.56], { face: '+x', surfaceOffset: 0.016 * S, conformToSurface: 'auto' });
    mountSurfaceDecal('decal_livery_r', sideWalls.r, sideDecalMat, [L.length * 0.56, wallH * 0.56], { face: '-x', surfaceOffset: 0.016 * S, conformToSurface: 'auto' });
    mountSurfaceDecal('decal_roof_unit', roofSlab, roofDecalMat, [L.width * 0.72, 1.15 * S], { face: '+y', surfaceOffset: 0.010 * S, offsetUV: [0, -L.halfL * 0.32], conformToSurface: 'auto' });

    // 10. Sockets & Analytical Colliders
    addSocket('cargo_slot_1', chassisPivot, [0, L.bedY + 0.09 * S, -L.halfL + 0.95 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_slot_2', chassisPivot, [0, L.bedY + 0.09 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_slot_3', chassisPivot, [0, L.bedY + 0.09 * S, L.halfL - 1.10 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', chassisPivot, [0, L.roofY + 0.04 * S, 0], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('custom_kingpin_hitch', chassisPivot, [0, L.bedY - 0.34 * S, L.kingpinZ], [0, 0, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });

    addCollider({
        name: 'col_trailer_cargo_box', type: 'box', parentNode: chassisPivot,
        center: [0, L.bedY + L.boxH * 0.5, 0], halfExtents: [L.halfW, L.boxH * 0.5, L.halfL], layer: 'vehicle'
    });
    addCollider({
        name: 'col_trailer_bogie', type: 'box', parentNode: chassisPivot,
        center: [0, L.rWheel, rearAxleMidZ], halfExtents: [L.trackHalfW + L.tireW * 0.5, L.rWheel, (L.axleCount - 1) * L.axleSpacing * 0.5 + L.rWheel], layer: 'vehicle'
    });
    addCollider({
        name: 'col_trailer_landing_gear', type: 'box', parentNode: chassisPivot,
        center: [0, lgDrop * 0.5, L.landingGearZ], halfExtents: [0.80 * S, lgDrop * 0.5, 0.22 * S], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.kingpinZ - rearAxleMidZ).toFixed(4))
        }
    });
}