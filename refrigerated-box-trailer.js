// Asset: refrigerated_box_trailer | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Cold-Chain Reefer Semi-Trailer
// Features: Insulated Hollow Cargo Bay, Articulated Rear Barn Doors, Nose Reefer Unit, Tandem/Tridem Bogie

export const meta = {
    id: 'refrigerated_box_trailer',
    name: 'Refrigerated Box Trailer',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['towable_trailer', 'openable_doors', 'cargo_storage'],
    sceneTags: ['vehicle', 'trailer', 'truck', 'refrigerated', 'logistics', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arctic_white', options: ['arctic_white', 'glacier_blue', 'express_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trailerLength: { type: 'number', group: 'proportion', default: 6.4, min: 5.6, max: 7.6, step: 0.4 },
        hasAeroSkirts: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arctic Cold-Chain', values: { colorway: 'arctic_white', accentColor: '', trailerLength: 6.4, hasAeroSkirts: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'City Delivery Short', values: { colorway: 'glacier_blue', accentColor: '', trailerLength: 5.6, hasAeroSkirts: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Tridem Long-Haul Open', values: { colorway: 'arctic_white', accentColor: '#00E5FF', trailerLength: 7.6, hasAeroSkirts: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Freight Run', values: { colorway: 'glacier_blue', accentColor: '#00E5FF', trailerLength: 6.8, hasAeroSkirts: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Express Open Unload', values: { colorway: 'express_amber', accentColor: '#FF9E2C', trailerLength: 6.0, hasAeroSkirts: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['semi_tractor_cab', 'loading_dock_bay', 'pallet_jack_electric', 'insulated_cargo_pallet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        buildVehicleWheel, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arctic_white', 'glacier_blue', 'express_amber'], 'arctic_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trailerLength = clamp(options.trailerLength, 5.6, 7.6, 6.4);
    const hasAeroSkirts = options.hasAeroSkirts !== undefined ? Boolean(options.hasAeroSkirts) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, trailerLength, hasAeroSkirts, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        arctic_white: { body: '#EDF3F8', stripe: '#1E6FD9', reefer: '#DCE6F0', frame: '#2E343E', rim: '#C4CFD9', accent: '#00E5FF', brand: 'ARCTIC LINE' },
        glacier_blue: { body: '#D9E8F5', stripe: '#184E8E', reefer: '#C5D8EA', frame: '#262C36', rim: '#B8C4D0', accent: '#00E5FF', brand: 'FROST FREIGHT' },
        express_amber: { body: '#F4F1EA', stripe: '#D96B1E', reefer: '#E6DEC8', frame: '#32363E', rim: '#D4A24C', accent: '#FF9E2C', brand: 'THERMO EXPRESS' }
    };
    const pal = PALETTES[colorway] || PALETTES.arctic_white;
    const accentHex = resolveHex(accentColor, pal.accent);
    const axleCount = trailerLength >= 7.2 ? 3 : 2;

    const L = strictLayout({
        S,
        boxL: trailerLength * S,
        halfL: trailerLength * 0.5 * S,
        boxW: 2.24 * S,
        halfW: 1.12 * S,
        boxBotY: 1.12 * S,
        boxH: 2.34 * S,
        boxTopY: 3.46 * S,
        wallT: 0.10 * S,
        floorT: 0.14 * S,
        roofT: 0.11 * S,
        rWheel: 0.44 * S,
        tireW: 0.28 * S,
        trackHalfW: 0.88 * S,
        axleSpacing: 1.04 * S,
        axleCount,
        rearAxle1Z: (-trailerLength * 0.5 + 1.02) * S,
        kingpinZ: (trailerLength * 0.5 - 0.72) * S,
        landingGearZ: (trailerLength * 0.5 - 1.56) * S,
        reeferW: 1.52 * S,
        reeferH: 1.44 * S,
        reeferD: 0.54 * S,
        rTank: 0.22 * S,
        tankLen: 1.26 * S,
        rKingpin: 0.055 * S,
        hasAeroSkirts: hasAeroSkirts ? 1 : 0
    });

    const matBody = makeMat('mat_trailer_body', 'primary_surface', { color: pal.body, roughness: 0.34, metalness: 0.10, hdrClearcoat: 0.48, microKind: 'panel_lines' });
    const matReefer = makeMat('mat_reefer_shroud', 'primary_surface', { color: pal.reefer, roughness: 0.28, metalness: 0.14, hdrClearcoat: 0.55 });
    const matInterior = makeMat('mat_cargo_liner', 'secondary_trim', { color: '#D6DEE6', roughness: 0.56, metalness: 0.06, microKind: 'panel_lines' });
    const matFloorAlum = makeMat('mat_cargo_floor', 'metal_hardware', { color: '#9AA6B4', roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82 });
    const matFrame = makeMat('mat_chassis_frame', 'secondary_trim', { color: pal.frame, roughness: 0.72, metalness: 0.18, microKind: 'metal' });
    const matSteel = makeMat('mat_stainless_hw', 'metal_hardware', { color: '#C6D0DA', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matRubber = makeMat('mat_rubber_trim', 'secondary_trim', { color: '#22262E', roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matTire = makeMat('mat_trailer_tire', 'secondary_trim', { color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_trailer_rim', 'metal_hardware', { color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_trailer_rotor', 'metal_hardware', { color: '#6E7682', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_trailer_caliper', 'primary_surface', { color: pal.stripe, roughness: 0.28, metalness: 0.22, aoAxis: 'radial_x' });
    const matAmber = makeMat('mat_marker_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.14, metalness: 0.04,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_trailer_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.04,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matAccentGlow = makeMat('mat_reefer_glow', 'emissive_core', {
        color: accentHex, roughness: 0.12, metalness: 0.04,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.5 : 0.35,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.35, nightEmissive: accentHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });
    const matInteriorLight = makeMat('mat_cargo_led', 'emissive_core', {
        color: '#E6F8FF', roughness: 0.14, metalness: 0.02,
        emissive: '#B8ECFF', emissiveIntensity: (nightMode || openAmount > 0.1) ? 1.25 : 0.18,
        dayEmissive: '#B8ECFF', dayEmissiveIntensity: openAmount > 0.1 ? 1.15 : 0.18,
        nightEmissive: '#B8ECFF', nightEmissiveIntensity: 1.35, nightUseAccent: false
    });

    const matSideLivery = makeCanvasDecal('mat_side_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.62, w, h * 0.16);
        ctx.fillStyle = accentHex;
        ctx.fillRect(0, h * 0.79, w, h * 0.05);
        ctx.save();
        ctx.translate(w * 0.16, h * 0.38);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 7;
        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI) / 3;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(Math.cos(ang) * 44, Math.sin(ang) * 44);
            ctx.stroke();
        }
        ctx.fillStyle = accentHex;
        ctx.beginPath();
        ctx.arc(0, 0, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        ctx.fillStyle = '#1E2530';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(pal.brand, w * 0.30, h * 0.42, w * 0.66);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('COLD CHAIN  -22°C', w * 0.30, h * 0.56, w * 0.64);
    }, { width: 512, height: 256, roughness: 0.38, metalness: 0.05 });

    const matReeferScreen = makeCanvasDecal('mat_reefer_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0D1722';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = accentHex;
        ctx.font = 'bold 64px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('-18.5°C', w * 0.5, h * 0.54, w * 0.86);
        ctx.fillStyle = '#6CE5A0';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('ACTIVE COOLING', w * 0.5, h * 0.82, w * 0.84);
    }, {
        width: 256, height: 128, transparent: false, roughness: 0.16, metalness: 0.05,
        emissive: accentHex, emissiveIntensity: nightMode ? 0.95 : 0.35,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.35, nightEmissive: accentHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matRearChevron = makeCanvasDecal('mat_rear_chevron', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#E63946';
        ctx.fillRect(0, h * 0.72, w, h * 0.22);
        ctx.fillStyle = '#FFFFFF';
        for (let i = 0; i < 6; i++) {
            ctx.fillRect(i * (w / 6) + 4, h * 0.72, w / 12, h * 0.22);
        }
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('CAUTION', w * 0.5, h * 0.36, w * 0.88);
        ctx.fillStyle = '#252C36';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('WIDE TURNS', w * 0.5, h * 0.58, w * 0.88);
    }, { width: 256, height: 192, roughness: 0.42, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arctic_white;
        const ax = rHex(applied.accentColor, p.accent);
        if (matByName.mat_trailer_body) matByName.mat_trailer_body.color.set(p.body);
        if (matByName.mat_reefer_shroud) matByName.mat_reefer_shroud.color.set(p.reefer);
        if (matByName.mat_chassis_frame) matByName.mat_chassis_frame.color.set(p.frame);
        if (matByName.mat_trailer_rim) matByName.mat_trailer_rim.color.set(p.rim);
        if (matByName.mat_trailer_caliper) matByName.mat_trailer_caliper.color.set(p.stripe);
        if (matByName.mat_reefer_glow) {
            matByName.mat_reefer_glow.color.set(ax);
            setDayEmissive(matByName.mat_reefer_glow, ax, 0.35);
            setNightEmissive(matByName.mat_reefer_glow, ax, 1.5);
        }
        if (matByName.mat_reefer_screen) {
            setDayEmissive(matByName.mat_reefer_screen, ax, 0.35);
            setNightEmissive(matByName.mat_reefer_screen, ax, 0.95);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 1. Underbody Steel Subframe, Kingpin Apron & Landing Gear
    const frameY = L.boxBotY - 0.11 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`frame_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.22 * S, L.boxL - 0.22 * S, 0.015 * S, 2, 2.5)), matFrame);
        rail.position.set(sgn * 0.52 * S, frameY, 0);
        chassisPivot.add(rail);
    }
    for (let i = 0; i < 5; i++) {
        const zCross = -L.halfL + 0.45 * S + (i / 4) * (L.boxL - 0.90 * S);
        const cross = makeMesh(`frame_cross_${i}`, makeRoundedBox(L.boxW - 0.18 * S, 0.10 * S, 0.12 * S, 0.012 * S, 1, 2.5), matFrame);
        cross.position.set(0, L.boxBotY - 0.06 * S, zCross);
        chassisPivot.add(cross);
    }

    const kingpinApron = makeMesh('kingpin_apron', bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.86, 0.08 * S, 1.12 * S, 0.014 * S, 2, 2.5)), matFrame);
    kingpinApron.position.set(0, L.boxBotY - 0.06 * S, L.kingpinZ);
    const kingpinGeo = makeLatheProfile([
        [0, 0], [L.rKingpin * 1.15, 0], [L.rKingpin * 1.15, 0.04 * S],
        [L.rKingpin * 0.72, 0.05 * S], [L.rKingpin * 0.72, 0.11 * S],
        [L.rKingpin * 1.35, 0.12 * S], [L.rKingpin * 1.35, 0.16 * S], [0, 0.16 * S]
    ], 12);
    const kingpinStud = makeMesh('kingpin_stud', kingpinGeo, matSteel);
    kingpinStud.position.set(0, L.boxBotY - 0.24 * S, L.kingpinZ);
    kingpinGeo.dispose();
    chassisPivot.add(kingpinApron, kingpinStud);

    // Retractable Landing Gear Legs (grounded on y = 0)
    const gearX = 0.68 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const upperLeg = makeMesh(`landing_leg_upper_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.66 * S, 0.14 * S, 0.018 * S, 2, 2.4)), matFrame);
        upperLeg.position.set(sgn * gearX, L.boxBotY - 0.38 * S, L.landingGearZ);
        const lowerLeg = makeMesh(`landing_leg_lower_${tag}`, makeRoundedBox(0.10 * S, 0.44 * S, 0.10 * S, 0.012 * S, 2, 2.4), matSteel);
        lowerLeg.position.set(sgn * gearX, 0.26 * S, L.landingGearZ);
        const sandShoe = makeMesh(`landing_shoe_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.07 * S, 0.30 * S, 0.014 * S, 2, 2.5)), matFrame);
        sandShoe.position.set(sgn * gearX, 0.035 * S, L.landingGearZ);
        chassisPivot.add(upperLeg, lowerLeg, sandShoe);
        makeStrutBetween(`landing_brace_${tag}`, [sgn * gearX, 0.56 * S, L.landingGearZ], [sgn * gearX, L.boxBotY - 0.04 * S, L.landingGearZ - 0.56 * S], 0.024 * S, matFrame, { parent: chassisPivot });
    }
    makeStrutBetween('landing_cross_bar', [-gearX, 0.52 * S, L.landingGearZ], [gearX, 0.52 * S, L.landingGearZ], 0.026 * S, matFrame, { parent: chassisPivot });
    // Asymmetric landing gear hand-crank on curbside (-X)
    makeStrutBetween('landing_crank_shaft', [-gearX, 0.72 * S, L.landingGearZ], [-L.halfW + 0.06 * S, 0.72 * S, L.landingGearZ], 0.02 * S, matSteel, { parent: chassisPivot });
    const crankArm = makeMesh('landing_crank_handle', makeRoundedBox(0.04 * S, 0.22 * S, 0.05 * S, 0.01 * S, 1, 2.4), matSteel);
    crankArm.position.set(-L.halfW + 0.04 * S, 0.63 * S, L.landingGearZ);
    chassisPivot.add(crankArm);

    // Asymmetric Underbody Accessories: Reefer Diesel Fuel Tank (+X) & Side Toolbox (-X)
    const tankZ = L.landingGearZ - 1.10 * S;
    const tankGeo = makeLatheProfile([
        [0, -L.tankLen * 0.5], [L.rTank * 0.85, -L.tankLen * 0.5], [L.rTank, -L.tankLen * 0.44],
        [L.rTank, L.tankLen * 0.44], [L.rTank * 0.85, L.tankLen * 0.5], [0, L.tankLen * 0.5]
    ], 16);
    tankGeo.rotateX(Math.PI * 0.5);
    const fuelTank = makeMesh('reefer_fuel_tank', tankGeo, matSteel);
    fuelTank.position.set(0.66 * S, L.boxBotY - 0.36 * S, tankZ);
    tankGeo.dispose();
    chassisPivot.add(fuelTank);
    for (const dz of [-0.36 * S, 0.36 * S]) {
        const strap = makeMesh(`tank_strap_${dz > 0 ? 'f' : 'r'}`, makeRoundedBox(L.rTank * 2.08, L.rTank * 2.12, 0.045 * S, 0.012 * S, 1, 2.4), matFrame);
        strap.position.set(0.66 * S, L.boxBotY - 0.34 * S, tankZ + dz);
        chassisPivot.add(strap);
    }
    const fuelCap = makeMesh('fuel_tank_cap', makeRoundedBox(0.07 * S, 0.06 * S, 0.07 * S, 0.015 * S, 1, 2.4), matRubber);
    fuelCap.position.set(0.76 * S, L.boxBotY - 0.14 * S, tankZ + 0.34 * S);
    const sideToolbox = makeMesh('underbody_toolbox', makeRecessedPanel(0.46 * S, 0.42 * S, 0.86 * S, 0.03 * S, 0.035 * S, 0.01 * S, { upAxis: '-x' }), matFrame);
    sideToolbox.position.set(-0.68 * S, L.boxBotY - 0.34 * S, tankZ);
    chassisPivot.add(fuelCap, sideToolbox);

    // Optional Aerodynamic Side Skirts (Structure Knob)
    if (hasAeroSkirts) {
        const skirtFrontZ = L.landingGearZ - 0.24 * S;
        const skirtRearZ = L.rearAxle1Z + (L.axleCount - 1) * L.axleSpacing + L.rWheel + 0.16 * S;
        const skirtLen = Math.max(1.2 * S, skirtFrontZ - skirtRearZ);
        const skirtMidZ = (skirtFrontZ + skirtRearZ) * 0.5;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const skirt = makeMesh(`aero_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.56 * S, skirtLen, 0.014 * S, 2, 2.5)), matBody);
            skirt.position.set(sgn * (L.halfW - 0.05 * S), L.boxBotY - 0.36 * S, skirtMidZ);
            chassisPivot.add(skirt);
            for (const dz of [-skirtLen * 0.34, skirtLen * 0.34]) {
                makeStrutBetween(`skirt_bracket_${tag}_${dz > 0 ? 'f' : 'r'}`, [sgn * 0.56 * S, L.boxBotY - 0.16 * S, skirtMidZ + dz], [sgn * (L.halfW - 0.08 * S), L.boxBotY - 0.44 * S, skirtMidZ + dz], 0.02 * S, matFrame, { parent: chassisPivot });
            }
        }
    }

    // 2. Insulated Hollow Refrigerated Cargo Box (5 Thick Walls + Portal Frame + Interior)
    const cargoFloor = makeMesh('cargo_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.boxW - 0.02 * S, L.floorT, L.boxL, 0.018 * S, 2, 2.5)), matFloorAlum);
    cargoFloor.position.set(0, L.boxBotY + L.floorT * 0.5, 0);
    const cargoRoof = makeMesh('cargo_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.boxW - 0.02 * S, L.roofT, L.boxL, 0.02 * S, 2, 2.5)), matBody);
    cargoRoof.position.set(0, L.boxTopY - L.roofT * 0.5, 0);
    const innerH = L.boxH - L.floorT - L.roofT + 0.02 * S;
    const wallMidY = L.boxBotY + L.floorT + innerH * 0.5 - 0.01 * S;

    const wallL = markNamedPart(makeMesh('cargo_wall_l', bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, innerH, L.boxL - 0.04 * S, 0.018 * S, 2, 2.5)), matBody));
    wallL.position.set(L.halfW - L.wallT * 0.5, wallMidY, 0);
    const wallR = markNamedPart(makeMesh('cargo_wall_r', bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, innerH, L.boxL - 0.04 * S, 0.018 * S, 2, 2.5)), matBody));
    wallR.position.set(-(L.halfW - L.wallT * 0.5), wallMidY, 0);
    const wallFront = markNamedPart(makeMesh('cargo_wall_front', bakeConvexEdgeHighlight(makeRoundedBox(L.boxW - L.wallT * 1.6, innerH, L.wallT, 0.018 * S, 2, 2.5)), matBody));
    wallFront.position.set(0, wallMidY, L.halfL - L.wallT * 0.5);
    chassisPivot.add(cargoFloor, cargoRoof, wallL, wallR, wallFront);

    // Interior Cold-Chain Detail (Visible when rear barn doors open)
    const evapBulkhead = makeMesh('interior_evaporator', makeRecessedPanel(1.32 * S, 0.42 * S, 0.24 * S, 0.03 * S, 0.04 * S, 0.008 * S), matInterior);
    evapBulkhead.rotation.y = Math.PI;
    evapBulkhead.position.set(0, L.boxTopY - L.roofT - 0.24 * S, L.halfL - L.wallT - 0.11 * S);
    const ceilingLed = makeMesh('interior_ceiling_led', makeRoundedBox(0.18 * S, 0.04 * S, L.boxL * 0.68, 0.01 * S, 1, 2.4), matInteriorLight, false);
    ceilingLed.position.set(0, L.boxTopY - L.roofT - 0.02 * S, -0.10 * S);
    chassisPivot.add(evapBulkhead, ceilingLed);
    for (let i = 0; i < 4; i++) {
        const zRib = -L.halfL + 0.9 * S + (i / 3) * (L.boxL - 1.8 * S);
        const floorRib = makeMesh(`interior_floor_rib_${i}`, makeRoundedBox(L.boxW - L.wallT * 2.2, 0.025 * S, 0.08 * S, 0.006 * S, 1, 2.4), matSteel);
        floorRib.position.set(0, L.boxBotY + L.floorT + 0.01 * S, zRib);
        chassisPivot.add(floorRib);
    }

    // Exterior Aluminum Corner Castings, Roof Rails, Side Stiffeners & Roof Bows
    for (const sx of [-1, 1]) {
        const tagX = sx > 0 ? 'l' : 'r';
        const topRail = makeMesh(`top_rail_${tagX}`, makeRoundedBox(0.065 * S, 0.085 * S, L.boxL + 0.02 * S, 0.014 * S, 2, 2.4), matSteel);
        topRail.position.set(sx * (L.halfW + 0.008 * S), L.boxTopY - 0.04 * S, 0);
        const botRail = makeMesh(`bot_rail_${tagX}`, makeRoundedBox(0.065 * S, 0.095 * S, L.boxL + 0.02 * S, 0.014 * S, 2, 2.4), matSteel);
        botRail.position.set(sx * (L.halfW + 0.008 * S), L.boxBotY + 0.05 * S, 0);
        chassisPivot.add(topRail, botRail);
        for (const sz of [-1, 1]) {
            const post = makeMesh(`corner_post_${sz > 0 ? 'f' : 'r'}${tagX}`, makeRoundedBox(0.095 * S, L.boxH + 0.01 * S, 0.095 * S, 0.018 * S, 2, 2.4), matSteel);
            post.position.set(sx * (L.halfW - 0.02 * S), L.boxBotY + L.boxH * 0.5, sz * (L.halfL - 0.02 * S));
            chassisPivot.add(post);
        }
        // Subtle vertical wall ribs outside decal zone (front & rear thirds)
        for (const zFrac of [-0.42, -0.34, 0.34, 0.42]) {
            const sideRib = makeMesh(`wall_rib_${tagX}_${Math.round((zFrac + 0.5) * 100)}`, makeRoundedBox(0.024 * S, innerH - 0.16 * S, 0.045 * S, 0.006 * S, 1, 2.4), matReefer);
            sideRib.position.set(sx * (L.halfW + 0.01 * S), wallMidY, zFrac * L.boxL);
            chassisPivot.add(sideRib);
        }
    }
    for (let i = 0; i < 5; i++) {
        const zBow = -L.halfL + 0.60 * S + (i / 4) * (L.boxL - 1.20 * S);
        const bow = makeMesh(`roof_bow_${i}`, makeRoundedBox(L.boxW - 0.12 * S, 0.032 * S, 0.065 * S, 0.008 * S, 1, 2.4), matSteel);
        bow.position.set(0, L.boxTopY + 0.012 * S, zBow);
        chassisPivot.add(bow);
    }

    // 512px Side Cold-Chain Livery Decals (Mounted cleanly on unobstructed mid-wall spans)
    mountSurfaceDecal('livery_decal_l', wallL, matSideLivery, [L.boxL * 0.56, L.boxH * 0.62], { face: '+x', surfaceOffset: 0.005, conformToSurface: 'auto', parent: chassisPivot });
    mountSurfaceDecal('livery_decal_r', wallR, matSideLivery, [L.boxL * 0.56, L.boxH * 0.62], { face: '-x', surfaceOffset: 0.005, conformToSurface: 'auto', parent: chassisPivot });

    // 3. Front-Mounted Transport Refrigeration Unit (Reefer Nose Unit at +Z)
    const reeferY = L.boxTopY - L.reeferH * 0.5 - 0.18 * S;
    const reeferZ = L.halfL + L.reeferD * 0.5 - 0.04 * S;
    const reeferBody = markNamedPart(makeMesh('reefer_unit_body', bakeConvexEdgeHighlight(makeRoundedBox(L.reeferW, L.reeferH, L.reeferD, 0.08 * S, 3, 2.5)), matReefer));
    reeferBody.position.set(0, reeferY, reeferZ);
    const reeferGrille = makeMesh('reefer_condenser_grille', makeRecessedPanel(L.reeferW * 0.72, 0.54 * S, 0.10 * S, 0.035 * S, 0.055 * S, 0.01 * S), matFrame);
    reeferGrille.position.set(0, reeferY + 0.24 * S, L.halfL + L.reeferD - 0.05 * S);
    const fanShroudGeo = makeLatheProfile([[0.18 * S, 0], [0.22 * S, 0], [0.22 * S, 0.05 * S], [0.18 * S, 0.05 * S]], 14);
    fanShroudGeo.rotateX(Math.PI * 0.5);
    const fanShroud = makeMesh('reefer_fan_shroud', fanShroudGeo, matSteel);
    fanShroud.position.set(0, reeferY + 0.24 * S, L.halfL + L.reeferD - 0.07 * S);
    fanShroudGeo.dispose();
    const fanHub = makeMesh('reefer_fan_hub', makeRoundedBox(0.11 * S, 0.11 * S, 0.06 * S, 0.03 * S, 2, 2.2), matAccentGlow, false);
    fanHub.position.set(0, reeferY + 0.24 * S, L.halfL + L.reeferD - 0.06 * S);

    const screenBezel = makeMesh('reefer_screen_bezel', makeRoundedBox(0.46 * S, 0.24 * S, 0.06 * S, 0.016 * S, 2, 2.5), matFrame);
    screenBezel.position.set(0.32 * S, reeferY - 0.36 * S, L.halfL + L.reeferD - 0.03 * S);
    const lowerIntake = makeMesh('reefer_lower_intake', makeRecessedPanel(0.56 * S, 0.26 * S, 0.08 * S, 0.025 * S, 0.04 * S, 0.008 * S), matFrame);
    lowerIntake.position.set(-0.28 * S, reeferY - 0.36 * S, L.halfL + L.reeferD - 0.04 * S);
    const reeferCap = makeMesh('reefer_top_fairing', bakeConvexEdgeHighlight(makeRoundedBox(L.reeferW * 0.88, 0.16 * S, L.reeferD * 0.86, 0.04 * S, 2, 2.4)), matBody);
    reeferCap.position.set(0, reeferY + L.reeferH * 0.5 + 0.05 * S, reeferZ - 0.03 * S);
    chassisPivot.add(reeferBody, reeferGrille, fanShroud, fanHub, screenBezel, lowerIntake, reeferCap);
    mountSurfaceDecal('reefer_telemetry_screen', screenBezel, matReeferScreen, [0.40 * S, 0.19 * S], { face: '+z', surfaceOffset: 0.004, parent: chassisPivot });

    // Front Gladhand Air-Brake Couplers & Front Clearance Lights
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gladhand = makeMesh(`gladhand_coupler_${tag}`, makeRoundedBox(0.09 * S, 0.11 * S, 0.10 * S, 0.018 * S, 1, 2.4), sgn > 0 ? matTailLight : matCaliper);
        gladhand.position.set(sgn * 0.28 * S, L.boxBotY + 0.36 * S, L.halfL + 0.04 * S);
        const frontMarker = makeMesh(`front_marker_${tag}`, makeRoundedBox(0.14 * S, 0.06 * S, 0.05 * S, 0.012 * S, 1, 2.5), matAmber, false);
        frontMarker.position.set(sgn * (L.halfW - 0.16 * S), L.boxTopY - 0.06 * S, L.halfL + 0.02 * S);
        const sideMarker = makeMesh(`side_marker_${tag}`, makeRoundedBox(0.04 * S, 0.05 * S, 0.16 * S, 0.01 * S, 1, 2.5), matAmber, false);
        sideMarker.position.set(sgn * (L.halfW + 0.028 * S), L.boxBotY + 0.05 * S, 0);
        chassisPivot.add(gladhand, frontMarker, sideMarker);
    }

    // 4. Articulated Rear Insulated Barn Doors (Zeroed Pivots + Outward Swing Offset)
    const doorW = (L.boxW - L.wallT * 2.0 - 0.02 * S) * 0.5;
    const doorH = innerH - 0.02 * S;
    const doorT = 0.085 * S;
    const openRad = openAmount * (130 * Math.PI / 180);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hingeX = sgn * (L.halfW - L.wallT * 0.9);
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, chassisPivot, [hingeX, wallMidY, -L.halfL + 0.01 * S], {
            role: 'door_hinge', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: sgn > 0 ? [-135, 0] : [0, 135] },
            defaultOpenRatio: openAmount
        }));
        const doorHost = makeOffsetGroup(doorPivot, `door_${side}_offset`, { rot: [0, sgn > 0 ? -openRad : openRad, 0] });
        const leafCenterX = -sgn * (doorW * 0.5);

        const doorSlab = makeMesh(`rear_door_slab_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(doorW - 0.012 * S, doorH, doorT, 0.016 * S, 2, 2.5)), matBody);
        doorSlab.position.set(leafCenterX, 0, -doorT * 0.5);
        const doorGasket = makeMesh(`rear_door_gasket_${side}`, makeRoundedBox(doorW, doorH + 0.02 * S, 0.025 * S, 0.008 * S, 1, 2.4), matRubber);
        doorGasket.position.set(leafCenterX, 0, 0.005 * S);
        doorHost.add(doorSlab, doorGasket);

        // 3 Stainless Hinges per Door
        for (const hy of [-doorH * 0.36, 0, doorH * 0.36]) {
            const hinge = makeMesh(`door_hinge_${side}_${Math.round((hy + 2) * 10)}`, makeRoundedBox(0.14 * S, 0.08 * S, 0.05 * S, 0.012 * S, 1, 2.4), matSteel);
            hinge.position.set(-sgn * 0.06 * S, hy, -doorT - 0.015 * S);
            doorHost.add(hinge);
        }
        // Vertical Cam-Lock Rod & Handle
        const rodX = -sgn * (doorW * 0.66);
        makeStrutBetween(`door_lock_rod_${side}`, [rodX, -doorH * 0.46, -doorT - 0.032 * S], [rodX, doorH * 0.46, -doorT - 0.032 * S], 0.018 * S, matSteel, { parent: doorHost });
        const lockHandle = makeMesh(`door_lock_handle_${side}`, makeRoundedBox(0.24 * S, 0.055 * S, 0.045 * S, 0.012 * S, 1, 2.4), matRubber);
        lockHandle.position.set(rodX + sgn * 0.10 * S, -doorH * 0.16, -doorT - 0.05 * S);
        doorHost.add(lockHandle);

        mountSurfaceDecal(`rear_chevron_${side}`, doorSlab, matRearChevron, [doorW * 0.78, doorH * 0.34], { face: '-z', surfaceOffset: 0.005, offsetUV: [0, -0.28 * S], parent: doorHost });
    }

    // 5. Rear ICC Underride Bumper, Dock Bumpers, Taillights & Clearance Markers
    const bumperY = 0.48 * S;
    const bumperZ = -L.halfL - 0.05 * S;
    const iccBar = makeMesh('rear_icc_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.boxW - 0.14 * S, 0.14 * S, 0.12 * S, 0.018 * S, 2, 2.5)), matFrame);
    iccBar.position.set(0, bumperY, bumperZ);
    chassisPivot.add(iccBar);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`icc_strut_${tag}`, [sgn * 0.62 * S, bumperY, bumperZ + 0.02 * S], [sgn * 0.62 * S, L.boxBotY - 0.04 * S, -L.halfL + 0.10 * S], 0.045 * S, matFrame, { parent: chassisPivot });
        const dockBumper = makeMesh(`dock_bumper_${tag}`, makeRoundedBox(0.14 * S, 0.22 * S, 0.11 * S, 0.02 * S, 2, 2.4), matRubber);
        dockBumper.position.set(sgn * (L.halfW - 0.14 * S), L.boxBotY + 0.04 * S, -L.halfL - 0.05 * S);
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.46 * S, 0.13 * S, 0.07 * S, 0.02 * S, 0.03 * S, 0.008 * S), matFrame);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * (L.halfW - 0.44 * S), L.boxBotY - 0.01 * S, -L.halfL - 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.38 * S, 0.075 * S, 0.026 * S, 0.01 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * (L.halfW - 0.44 * S), L.boxBotY - 0.01 * S, -L.halfL - 0.042 * S);
        const rearMarker = makeMesh(`rear_marker_${tag}`, makeRoundedBox(0.14 * S, 0.06 * S, 0.05 * S, 0.012 * S, 1, 2.5), matTailLight, false);
        rearMarker.position.set(sgn * (L.halfW - 0.18 * S), L.boxTopY - 0.05 * S, -L.halfL - 0.02 * S);
        const mudflap = makeMesh(`rear_mudflap_${tag}`, makeRoundedBox(0.44 * S, 0.56 * S, 0.03 * S, 0.008 * S, 1, 2.4), matRubber);
        mudflap.position.set(sgn * L.trackHalfW, 0.44 * S, L.rearAxle1Z - L.rWheel - 0.12 * S);
        chassisPivot.add(dockBumper, tlBezel, tlLens, rearMarker, mudflap);
    }

    // 6. Rear Tandem / Tridem Wheel Bogie (Radial-X AO Protected)
    const bogieGroup = makeGroup('rear_bogie_subframe');
    const axleZList = [];
    for (let i = 0; i < L.axleCount; i++) {
        axleZList.push(L.rearAxle1Z + i * L.axleSpacing);
    }
    const bogieMidZ = axleZList.reduce((acc, v) => acc + v, 0) / axleZList.length;
    const bogieSpan = (L.axleCount - 1) * L.axleSpacing + 0.90 * S;
    for (const sgn of [-1, 1]) {
        const bogieRail = makeMesh(`bogie_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.12 * S, 0.24 * S, bogieSpan, 0.014 * S, 2, 2.5), matFrame);
        bogieRail.position.set(sgn * 0.56 * S, L.boxBotY - 0.28 * S, bogieMidZ);
        bogieGroup.add(bogieRail);
    }
    chassisPivot.add(bogieGroup);

    for (let idx = 0; idx < axleZList.length; idx++) {
        const zAxle = axleZList[idx];
        const axleNum = idx + 1;
        makeStrutBetween(`axle_shaft_r${axleNum}`, [-L.trackHalfW, L.rWheel, zAxle], [L.trackHalfW, L.rWheel, zAxle], 0.055 * S, matFrame, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const airBag = makeMesh(`suspension_bag_r${axleNum}_${side}`, makeRoundedBox(0.16 * S, 0.26 * S, 0.18 * S, 0.05 * S, 2, 2.2), matRubber);
            airBag.position.set(sgn * 0.56 * S, L.rWheel + 0.22 * S, zAxle);
            chassisPivot.add(airBag);

            const wPivot = mountPivotAtLocal(`wheel_r${axleNum}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zAxle], {
                role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_r${axleNum}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }

    // 7. Standard Blind-Plug Sockets & Analytical Physics Colliders
    const cargoFloorTopY = L.boxBotY + L.floorT + 0.02 * S;
    for (let i = 0; i < 3; i++) {
        const zSlot = -L.halfL + 1.35 * S + i * ((L.boxL - 2.70 * S) / 2);
        addSocket(`cargo_slot_${i + 1}`, chassisPivot, [0, cargoFloorTopY, zSlot], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }
    addSocket('custom_kingpin_hitch', chassisPivot, [0, L.boxBotY - 0.18 * S, L.kingpinZ], [0, 0, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });

    addAutoCollider(chassisPivot, { name: 'col_trailer_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_reefer_nose', type: 'box', parentNode: chassisPivot,
        center: [0, reeferY, reeferZ],
        halfExtents: [L.reeferW * 0.5, L.reeferH * 0.5, L.reeferD * 0.5],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_rear_bogie', type: 'box', parentNode: chassisPivot,
        center: [0, L.rWheel, bogieMidZ],
        halfExtents: [L.trackHalfW + L.tireW * 0.5, L.rWheel, bogieSpan * 0.5],
        layer: 'vehicle'
    });

    const wheelbase = Number((L.kingpinZ - bogieMidZ).toFixed(4));

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase }
    });
}