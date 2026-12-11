// Asset: rts_scout_bike | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Tactical RTS reconnaissance motorcycle with inverted forks, armored fairings, and modular recon/gunner loadouts.
export const meta = {
    id: 'rts_scout_bike',
    name: 'RTS Scout Bike',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'recon_scanner'],
    sceneTags: ['vehicle', 'motorcycle', 'scout', 'rts', 'military', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_recon', options: ['olive_recon', 'desert_raider', 'urban_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wheelbaseScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.14, step: 0.065 },
        reconLoadout: { type: 'select', group: 'structure', default: 'radar_pack', options: ['light_scout', 'radar_pack', 'heavy_gunner'] },
        hasSideArmor: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Recon', values: { colorway: 'olive_recon', accentColor: '', wheelbaseScale: 1.0, reconLoadout: 'radar_pack', hasSideArmor: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert Outrider', values: { colorway: 'desert_raider', accentColor: '', wheelbaseScale: 0.88, reconLoadout: 'light_scout', hasSideArmor: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Gunner', values: { colorway: 'olive_recon', accentColor: '', wheelbaseScale: 1.14, reconLoadout: 'heavy_gunner', hasSideArmor: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Stealth', values: { colorway: 'urban_stealth', accentColor: '#00E5FF', wheelbaseScale: 1.0, reconLoadout: 'radar_pack', hasSideArmor: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Raider Striker', values: { colorway: 'desert_raider', accentColor: '#FF9E2C', wheelbaseScale: 1.065, reconLoadout: 'heavy_gunner', hasSideArmor: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_mobile_radar_truck', 'rts_field_command_tent', 'rts_recon_trooper', 'rts_portable_comms_relay'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        buildVehicleWheel, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_recon', 'desert_raider', 'urban_stealth'], 'olive_recon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wheelbaseScale = clamp(options.wheelbaseScale, 0.88, 1.14, 1.0);
    const reconLoadout = pick(options.reconLoadout, ['light_scout', 'radar_pack', 'heavy_gunner'], 'radar_pack');
    const hasSideArmor = options.hasSideArmor !== undefined ? Boolean(options.hasSideArmor) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wheelbaseScale, reconLoadout, hasSideArmor, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_recon: { armor: '#4B5D46', trim: '#252B26', rim: '#5B645D', caliper: '#D4A24C', leather: '#4A3628', light: '#00E5FF', stencil: '#E6DEC8' },
        desert_raider: { armor: '#B89B72', trim: '#342C24', rim: '#6B6053', caliper: '#E06D2B', leather: '#5A3A22', light: '#FF9E2C', stencil: '#2B241E' },
        urban_stealth: { armor: '#343B46', trim: '#1C2028', rim: '#7C8798', caliper: '#00E5FF', leather: '#2A2D34', light: '#00E5FF', stencil: '#D4DCE6' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_recon;
    const lightHex = resolveHex(accentColor, pal.light);
    const wbS = wheelbaseScale * S;

    const L = strictLayout({
        S, wbS,
        rWheelFront: 0.36 * S,
        rWheelRear: 0.39 * S,
        tireWFront: 0.22 * S,
        tireWRear: 0.28 * S,
        frontAxleZ: 0.82 * wbS,
        rearAxleZ: -0.78 * wbS,
        groundClearance: 0.27 * S,
        seatY: 0.80 * S,
        tankTopY: 1.06 * S,
        forkHeadY: 0.96 * S,
        forkHeadZ: 0.50 * wbS,
        forkHalfW: 0.145 * S,
        frameHalfW: 0.18 * S,
        swingHalfW: 0.195 * S,
        rForkTube: 0.028 * S
    });

    const matArmor = makeMat('mat_bike_armor', 'primary_surface', {
        color: pal.armor, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.44, metalness: 0.14,
        hdrClearcoat: 0.28, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_bike_frame', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.12, microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_bike_metal', 'metal_hardware', {
        color: '#9AA4B0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_bike_brass', 'metal_hardware', {
        color: '#C89B4B', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matLeather = makeMat('mat_bike_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.78, metalness: 0.03, microKind: 'leather'
    });
    const matTire = makeMat('mat_bike_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_bike_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_bike_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_bike_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_bike_glass', 'glass_clear', {
        color: '#7EC8E3', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_bike_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_bike_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matDecalLivery = makeCanvasDecal('mat_bike_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stencil;
        ctx.fillRect(28, 34, 92, 16);
        ctx.fillRect(28, 60, 56, 10);
        ctx.beginPath();
        ctx.moveTo(148, 28);
        ctx.lineTo(188, 28);
        ctx.lineTo(164, 88);
        ctx.lineTo(124, 88);
        ctx.closePath();
        ctx.fill();
        ctx.font = 'bold 54px monospace';
        ctx.fillStyle = pal.stencil;
        ctx.fillText('RECON-07', 210, 76, 280);
        ctx.fillStyle = lightHex;
        ctx.fillRect(28, 108, w - 56, 12);
        ctx.font = 'bold 26px sans-serif';
        ctx.fillStyle = pal.stencil;
        ctx.fillText('TACTICAL SCOUT UNIT', 28, 162, 440);
        for (let i = 0; i < 6; i++) {
            ctx.fillRect(28 + i * 28, 186, 14, 24);
        }
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.06, transparent: true });

    const matDecalHud = makeCanvasDecal('mat_bike_hud', (ctx, w, h) => {
        ctx.fillStyle = '#0D171E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = lightHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.beginPath();
        ctx.arc(w * 0.34, h * 0.54, 52, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.34, h * 0.54, 26, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.34, h * 0.54);
        ctx.lineTo(w * 0.34 + 38, h * 0.54 - 32);
        ctx.stroke();
        ctx.fillStyle = '#FF9E2C';
        ctx.beginPath();
        ctx.arc(w * 0.34 + 22, h * 0.54 - 16, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = lightHex;
        ctx.font = 'bold 42px monospace';
        ctx.fillText('94', 152, 118, 84);
        ctx.font = 'bold 18px monospace';
        ctx.fillText('KM/H', 152, 146, 84);
        ctx.fillText('SCAN OK', 142, 198, 96);
    }, {
        width: 256, height: 256, roughness: 0.16, metalness: 0.05, transparent: false,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.25 : 0.45,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.45,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_recon;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_bike_armor) matByName.mat_bike_armor.color.set(p.armor);
        if (matByName.mat_bike_frame) matByName.mat_bike_frame.color.set(p.trim);
        if (matByName.mat_bike_rim) matByName.mat_bike_rim.color.set(p.rim);
        if (matByName.mat_bike_caliper) matByName.mat_bike_caliper.color.set(p.caliper);
        if (matByName.mat_bike_leather) matByName.mat_bike_leather.color.set(p.leather);
        if (matByName.mat_bike_light) {
            matByName.mat_bike_light.color.set(lx);
            setDayEmissive(matByName.mat_bike_light, lx, 0.32);
            setNightEmissive(matByName.mat_bike_light, lx, 1.55);
        }
        if (matByName.mat_bike_hud) {
            setDayEmissive(matByName.mat_bike_hud, lx, 0.45);
            setNightEmissive(matByName.mat_bike_hud, lx, 1.25);
        }
    });

    // ---- Single-Root Kinematic Hierarchy: chassis_pivot ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-18, 18] }
    }));

    // 1. Sculpted Central Chassis Spine & Fuel Tank Loft
    const spinePath = [
        [0, 0.88 * S, -0.84 * wbS],
        [0, 0.82 * S, -0.44 * wbS],
        [0, 0.72 * S, -0.10 * wbS],
        [0, 0.84 * S, 0.24 * wbS],
        [0, 0.90 * S, 0.52 * wbS]
    ];
    const spineStations = [
        { t: 0.0, profile: 'rect', scaleX: 0.14 * S, scaleY: 0.09 * S },
        { t: 0.28, profile: 'rect', scaleX: 0.19 * S, scaleY: 0.15 * S },
        { t: 0.55, profile: 'rect', scaleX: 0.16 * S, scaleY: 0.18 * S },
        { t: 0.80, profile: 'rect', scaleX: 0.24 * S, scaleY: 0.22 * S },
        { t: 1.0, profile: 'rect', scaleX: 0.15 * S, scaleY: 0.16 * S }
    ];
    const spineGeo = bakeConvexEdgeHighlight(makeLoftSurface(spinePath, spineStations, {
        tubularSeg: 16, radialSeg: 8, closed: false, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    }));
    chassisPivot.add(markNamedPart(makeMesh('chassis_spine', spineGeo, matFrame)));
    spineGeo.dispose();

    // Sculpted Fuel Tank Cowling
    const tankMesh = markNamedPart(makeMesh('fuel_tank_hull', bakeConvexEdgeHighlight(
        makeRoundedBox(0.42 * S, 0.26 * S, 0.56 * wbS, 0.055 * S, { segments: 2, smoothness: 2.35, taper: 0.82 })
    ), matArmor));
    tankMesh.position.set(0, 0.93 * S, 0.22 * wbS);
    tankMesh.rotation.x = 0.12;
    chassisPivot.add(tankMesh);

    // Top Fuel Cap (Watertight Lathe)
    const capGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.055 * S, 0.018 * S], [0.044 * S, 0.028 * S], [0, 0.028 * S]
    ], 12);
    const fuelCap = makeMesh('fuel_filler_cap', capGeo, matMetal);
    fuelCap.position.set(0, 1.055 * S, 0.28 * wbS);
    chassisPivot.add(fuelCap);
    capGeo.dispose();

    // Side Livery Decals on Fuel Tank
    mountSurfaceDecal('livery_tank_l', tankMesh, matDecalLivery, [0.36 * wbS, 0.14 * S], { face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto' });
    mountSurfaceDecal('livery_tank_r', tankMesh, matDecalLivery, [0.36 * wbS, 0.14 * S], { face: '-x', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    // 2. Engine Core, Recessed Cooling Vents & Belly Skid Plate
    const engineCore = markNamedPart(makeMesh('engine_powerpack', bakeConvexEdgeHighlight(
        makeRoundedBox(0.36 * S, 0.38 * S, 0.52 * wbS, 0.032 * S, 2, 2.5)
    ), matFrame));
    engineCore.position.set(0, 0.52 * S, 0.06 * wbS);
    chassisPivot.add(engineCore);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const vent = makeMesh(`engine_intake_${tag}`, makeRecessedPanel(
            0.05 * S, 0.22 * S, 0.34 * wbS, 0.022 * S, 0.028 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }
        ), matMetal);
        vent.position.set(sgn * 0.185 * S, 0.53 * S, 0.06 * wbS);
        chassisPivot.add(vent);

        // Tubular trellis frame struts
        makeStrutBetween(`frame_upper_rail_${tag}`, [sgn * 0.13 * S, 0.94 * S, 0.46 * wbS], [sgn * 0.17 * S, 0.66 * S, -0.24 * wbS], 0.022 * S, matMetal, { parent: chassisPivot, embed: 0.02 * S });
        makeStrutBetween(`frame_lower_cradle_${tag}`, [sgn * 0.13 * S, 0.72 * S, 0.42 * wbS], [sgn * 0.16 * S, 0.34 * S, 0.24 * wbS], 0.020 * S, matFrame, { parent: chassisPivot, embed: 0.02 * S });
        makeStrutBetween(`frame_mid_brace_${tag}`, [sgn * 0.16 * S, 0.34 * S, 0.24 * wbS], [sgn * 0.17 * S, 0.42 * S, -0.26 * wbS], 0.020 * S, matFrame, { parent: chassisPivot, embed: 0.02 * S });

        // Rider Footpegs & Knurled Peg Bar
        makeStrutBetween(`footpeg_bar_${tag}`, [sgn * 0.16 * S, 0.36 * S, -0.06 * wbS], [sgn * 0.33 * S, 0.35 * S, -0.06 * wbS], 0.018 * S, matMetal, { parent: chassisPivot, embed: 0.015 * S });
        const pegGuard = makeMesh(`footpeg_guard_${tag}`, makeRoundedBox(0.03 * S, 0.09 * S, 0.12 * S, 0.008 * S, 1, 2.5), matArmor);
        pegGuard.position.set(sgn * 0.20 * S, 0.40 * S, -0.06 * wbS);
        chassisPivot.add(pegGuard);
    }

    const skidPts = [
        [-0.26 * wbS, 0.29 * S],
        [0.24 * wbS, 0.28 * S],
        [0.42 * wbS, 0.44 * S],
        [0.39 * wbS, 0.49 * S],
        [0.22 * wbS, 0.34 * S],
        [-0.26 * wbS, 0.35 * S]
    ];
    const skidGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(skidPts, 0.30 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.02 * S }));
    const skidPlate = makeMesh('belly_skid_plate', skidGeo, matMetal);
    skidPlate.position.set(0, 0, 0);
    chassisPivot.add(skidPlate);
    skidGeo.dispose();

    // 3. Ergonomic Rider Saddle & Tail Cowling
    const saddleBase = markNamedPart(makeMesh('rider_saddle_base', bakeConvexEdgeHighlight(
        makeRoundedBox(0.32 * S, 0.10 * S, 0.56 * wbS, 0.035 * S, 2, 2.4)
    ), matLeather));
    saddleBase.position.set(0, L.seatY, -0.18 * wbS);
    saddleBase.rotation.x = -0.06;
    const saddleBolster = makeMesh('rider_saddle_bolster', makeRoundedBox(0.30 * S, 0.11 * S, 0.18 * wbS, 0.036 * S, 2, 2.4), matLeather);
    saddleBolster.position.set(0, L.seatY + 0.055 * S, -0.42 * wbS);
    saddleBolster.rotation.x = 0.28;
    chassisPivot.add(saddleBase, saddleBolster);

    const tailFairing = markNamedPart(makeMesh('rear_tail_cowling', bakeConvexEdgeHighlight(
        makeRoundedBox(0.36 * S, 0.17 * S, 0.56 * wbS, 0.038 * S, { segments: 2, smoothness: 2.4, taper: 0.78 })
    ), matArmor));
    tailFairing.position.set(0, 0.90 * S, -0.68 * wbS);
    tailFairing.rotation.x = -0.14;
    chassisPivot.add(tailFairing);

    // Recessed Tail Brake Light
    const tlBezel = makeMesh('taillight_bezel', makeRecessedPanel(0.24 * S, 0.075 * S, 0.06 * S, 0.016 * S, 0.028 * S, 0.006 * S), matFrame);
    tlBezel.rotation.y = Math.PI;
    tlBezel.position.set(0, 0.91 * S, -0.95 * wbS);
    const tlLens = makeMesh('taillight_lens', makeRoundedBox(0.19 * S, 0.038 * S, 0.022 * S, 0.008 * S, 1, 2.6), matTailLight, false);
    tlLens.position.set(0, 0.91 * S, -0.975 * wbS);
    chassisPivot.add(tlBezel, tlLens);

    // 4. Rear Swingarm, Monoshock, Hugger & Rear Wheel
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`rear_swingarm_${tag}`, [sgn * 0.15 * S, 0.42 * S, -0.24 * wbS], [sgn * L.swingHalfW, L.rWheelRear, L.rearAxleZ], [0.036 * S, 0.028 * S], matFrame, { parent: chassisPivot, embed: 0.025 * S });
        const axleCap = makeMesh(`rear_axle_block_${tag}`, makeRoundedBox(0.045 * S, 0.08 * S, 0.10 * S, 0.012 * S, 1, 2.5), matMetal);
        axleCap.position.set(sgn * (L.swingHalfW + 0.01 * S), L.rWheelRear, L.rearAxleZ);
        chassisPivot.add(axleCap);
    }
    makeStrutBetween('rear_axle_shaft', [-L.swingHalfW, L.rWheelRear, L.rearAxleZ], [L.swingHalfW, L.rWheelRear, L.rearAxleZ], 0.028 * S, matMetal, { parent: chassisPivot });
    makeStrutBetween('rear_monoshock_body', [0, 0.68 * S, -0.32 * wbS], [0, 0.44 * S, -0.50 * wbS], 0.034 * S, matBrass, { parent: chassisPivot, embed: 0.02 * S });
    makeStrutBetween('rear_monoshock_rod', [0, 0.44 * S, -0.50 * wbS], [0, 0.39 * S, -0.58 * wbS], 0.018 * S, matMetal, { parent: chassisPivot, embed: 0.02 * S });

    // Rear Fender Hugger
    const rearFenderGeo = new THREE.TorusGeometry(L.rWheelRear + 0.055 * S, 0.032 * S, 6, 14, Math.PI * 0.58);
    rearFenderGeo.rotateY(Math.PI * 0.5);
    rearFenderGeo.scale(2.8, 1.0, 1.0);
    const rearFender = makeMesh('rear_mudguard', rearFenderGeo, matFrame);
    rearFender.position.set(0, L.rWheelRear, L.rearAxleZ);
    rearFender.rotation.x = 0.25;
    chassisPivot.add(rearFender);
    rearFenderGeo.dispose();

    const wheelRPivot = markNamedPart(mountPivotAtLocal('wheel_r_pivot', chassisPivot, [0, L.rWheelRear, L.rearAxleZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_rear', wheelRPivot, {
        scale: S, wheelR: L.rWheelRear, tireW: L.tireWRear, side: 'l', spokeCount: 5
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    // 5. Hero Asymmetry: Left Tactical Saddlebag + Right High-Mounted Exhaust & Tool Canister
    const saddlebagL = markNamedPart(makeMesh('tactical_saddlebag_l', bakeConvexEdgeHighlight(
        makeRoundedBox(0.16 * S, 0.24 * S, 0.36 * wbS, 0.032 * S, 2, 2.3)
    ), matLeather));
    saddlebagL.position.set(0.25 * S, 0.72 * S, -0.56 * wbS);
    const bagClasp = makeMesh('saddlebag_clasp_l', makeRoundedBox(0.035 * S, 0.06 * S, 0.08 * S, 0.008 * S, 1, 2.5), matBrass);
    bagClasp.position.set(0.33 * S, 0.75 * S, -0.56 * wbS);
    makeStrutBetween('saddlebag_rack_l', [0.16 * S, 0.82 * S, -0.56 * wbS], [0.24 * S, 0.74 * S, -0.56 * wbS], 0.016 * S, matFrame, { parent: chassisPivot, embed: 0.02 * S });
    chassisPivot.add(saddlebagL, bagClasp);

    // Right High-Mount Upswept Exhaust Pipe & Muffler (Watertight Lathe)
    makeStrutBetween('exhaust_header_r', [-0.14 * S, 0.44 * S, 0.12 * wbS], [-0.24 * S, 0.56 * S, -0.36 * wbS], 0.026 * S, matMetal, { parent: chassisPivot, embed: 0.02 * S });
    const mufflerGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.056 * S, 0.06 * S], [0.056 * S, 0.44 * wbS], [0.038 * S, 0.48 * wbS], [0, 0.48 * wbS]
    ], 12);
    mufflerGeo.rotateX(-Math.PI * 0.5);
    const mufflerR = markNamedPart(makeMesh('exhaust_muffler_r', mufflerGeo, matMetal));
    mufflerR.position.set(-0.24 * S, 0.58 * S, -0.34 * wbS);
    mufflerR.rotation.x = 0.24;
    chassisPivot.add(mufflerR);
    mufflerGeo.dispose();

    const heatShieldR = makeMesh('exhaust_heatshield_r', makeRoundedBox(0.03 * S, 0.09 * S, 0.30 * wbS, 0.008 * S, 1, 2.5), matFrame);
    heatShieldR.position.set(-0.295 * S, 0.63 * S, -0.54 * wbS);
    heatShieldR.rotation.x = 0.24;
    chassisPivot.add(heatShieldR);

    // Steering Head Collar bridging chassis spine to front fork
    const headCollarGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.22 * S], [0, 0.22 * S]
    ], 12);
    const headCollar = makeMesh('steering_head_collar', headCollarGeo, matFrame);
    headCollar.position.set(0, L.forkHeadY - 0.12 * S, L.forkHeadZ);
    headCollar.rotation.x = 0.40;
    chassisPivot.add(headCollar);
    headCollarGeo.dispose();

    // 6. Front Steering Assembly: steer_f_pivot -> wheel_f_pivot
    const steerFPivot = markNamedPart(mountPivotAtLocal('steer_f_pivot', chassisPivot, [0, L.rWheelFront, L.frontAxleZ], {
        role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] }
    }));

    const wheelFPivot = markNamedPart(mountPivotAtLocal('wheel_f_pivot', steerFPivot, [0, 0, 0], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_front', wheelFPivot, {
        scale: S, wheelR: L.rWheelFront, tireW: L.tireWFront, side: 'l', spokeCount: 5
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    // Local coordinates relative to steerFPivot ([0, L.rWheelFront, L.frontAxleZ])
    const topForkY = L.forkHeadY - L.rWheelFront + 0.14 * S;
    const topForkZ = L.forkHeadZ - L.frontAxleZ;
    const midForkY = topForkY * 0.56;
    const midForkZ = topForkZ * 0.56;

    makeStrutBetween('front_axle_shaft', [-L.forkHalfW - 0.015 * S, 0, 0], [L.forkHalfW + 0.015 * S, 0, 0], 0.024 * S, matMetal, { parent: steerFPivot });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        // Lower fork slider & upper anodized brass stanchion
        makeStrutBetween(`fork_lower_${tag}`, [sgn * L.forkHalfW, 0, 0], [sgn * L.forkHalfW, midForkY, midForkZ], L.rForkTube * 1.15, matFrame, { parent: steerFPivot, embed: 0.02 * S });
        makeStrutBetween(`fork_upper_${tag}`, [sgn * L.forkHalfW, midForkY, midForkZ], [sgn * L.forkHalfW, topForkY, topForkZ], L.rForkTube, matBrass, { parent: steerFPivot, embed: 0.02 * S });
    }

    // Upper & Lower Triple-Tree Clamps
    const lowerClamp = makeMesh('fork_lower_clamp', makeRoundedBox(L.forkHalfW * 2.4, 0.055 * S, 0.10 * S, 0.012 * S, 1, 2.5), matFrame);
    lowerClamp.position.set(0, midForkY + 0.05 * S, midForkZ - 0.02 * S);
    const upperClamp = makeMesh('fork_upper_clamp', makeRoundedBox(L.forkHalfW * 2.5, 0.055 * S, 0.11 * S, 0.012 * S, 1, 2.5), matMetal);
    upperClamp.position.set(0, topForkY - 0.02 * S, topForkZ);
    steerFPivot.add(lowerClamp, upperClamp);

    // Front Fender Mudguard
    const frontFenderGeo = new THREE.TorusGeometry(L.rWheelFront + 0.052 * S, 0.028 * S, 6, 14, Math.PI * 0.62);
    frontFenderGeo.rotateY(Math.PI * 0.5);
    frontFenderGeo.scale(2.4, 1.0, 1.0);
    const frontFender = makeMesh('front_mudguard', frontFenderGeo, matArmor);
    frontFender.position.set(0, 0, 0);
    frontFender.rotation.x = -0.18;
    steerFPivot.add(frontFender);
    frontFenderGeo.dispose();

    // Front Tactical Headlight Cowl & Windscreen
    const noseCowl = markNamedPart(makeMesh('front_headlight_cowl', bakeConvexEdgeHighlight(
        makeRoundedBox(0.38 * S, 0.28 * S, 0.26 * S, 0.042 * S, { segments: 2, smoothness: 2.35, taper: 0.84 })
    ), matArmor));
    noseCowl.position.set(0, topForkY - 0.08 * S, topForkZ + 0.13 * S);
    noseCowl.rotation.x = 0.24;
    steerFPivot.add(noseCowl);

    const hlBezel = makeMesh('headlight_bezel', makeRecessedPanel(0.28 * S, 0.11 * S, 0.06 * S, 0.018 * S, 0.028 * S, 0.006 * S), matFrame);
    hlBezel.position.set(0, topForkY - 0.10 * S, topForkZ + 0.25 * S);
    hlBezel.rotation.x = 0.18;
    const hlLens = makeMesh('headlight_lens', makeRoundedBox(0.22 * S, 0.062 * S, 0.024 * S, 0.008 * S, 1, 2.6), matLight, false);
    hlLens.position.set(0, topForkY - 0.10 * S, topForkZ + 0.275 * S);
    hlLens.rotation.x = 0.18;

    const windscreen = makeMesh('front_windscreen', makeRoundedBox(0.32 * S, 0.22 * S, 0.022 * S, 0.008 * S, 2, 2.4), matGlass, false);
    windscreen.position.set(0, topForkY + 0.12 * S, topForkZ + 0.11 * S);
    windscreen.rotation.x = -0.54;
    steerFPivot.add(hlBezel, hlLens, windscreen);

    // Swept Handlebars, Grips, Handguards & Tactical HUD Console
    const barPts = [
        [-0.38 * S, topForkY + 0.07 * S, topForkZ - 0.11 * S],
        [-0.22 * S, topForkY + 0.08 * S, topForkZ - 0.04 * S],
        [0, topForkY + 0.06 * S, topForkZ - 0.01 * S],
        [0.22 * S, topForkY + 0.08 * S, topForkZ - 0.04 * S],
        [0.38 * S, topForkY + 0.07 * S, topForkZ - 0.11 * S]
    ];
    const barGeo = makeTaperedTube(barPts, 0.016 * S, 16, 8);
    steerFPivot.add(markNamedPart(makeMesh('handlebar_tube', barGeo, matMetal)));
    barGeo.dispose();

    const gripGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.024 * S, 0.015 * S], [0.023 * S, 0.11 * S], [0.026 * S, 0.125 * S], [0, 0.125 * S]
    ], 10);
    gripGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const grip = makeMesh(`handle_grip_${tag}`, gripGeo, matFrame);
        grip.position.set(sgn * 0.34 * S, topForkY + 0.072 * S, topForkZ - 0.095 * S);
        grip.rotation.y = sgn * 0.34;
        const guard = makeMesh(`handguard_${tag}`, makeRoundedBox(0.14 * S, 0.075 * S, 0.032 * S, 0.012 * S, 1, 2.4), matArmor);
        guard.position.set(sgn * 0.34 * S, topForkY + 0.08 * S, topForkZ - 0.03 * S);
        guard.rotation.y = sgn * 0.34;
        steerFPivot.add(grip, guard);
    }
    gripGeo.dispose();

    const hudHousing = makeMesh('cockpit_hud_console', makeRoundedBox(0.20 * S, 0.13 * S, 0.045 * S, 0.012 * S, 1, 2.5), matFrame);
    hudHousing.position.set(0, topForkY + 0.07 * S, topForkZ + 0.055 * S);
    hudHousing.rotation.x = -0.62;
    steerFPivot.add(hudHousing);
    mountSurfaceDecal('cockpit_hud_screen', hudHousing, matDecalHud, [0.16 * S, 0.098 * S], { face: '-z', surfaceOffset: 0.0045 });

    // 7. Structure Knob 1: Optional Side Armor Fairings & Front Brush Guard
    if (hasSideArmor) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const shield = markNamedPart(makeMesh(`side_armor_fairing_${tag}`, bakeConvexEdgeHighlight(
                makeRoundedBox(0.065 * S, 0.36 * S, 0.56 * wbS, 0.020 * S, { segments: 2, smoothness: 2.4, taper: 0.86 })
            ), matArmor));
            shield.position.set(sgn * 0.255 * S, 0.68 * S, 0.24 * wbS);
            shield.rotation.z = sgn * -0.14;
            shield.rotation.y = sgn * 0.10;
            chassisPivot.add(shield);

            makeStrutBetween(`armor_mount_strut_${tag}`, [sgn * 0.16 * S, 0.66 * S, 0.24 * wbS], [sgn * 0.24 * S, 0.68 * S, 0.24 * wbS], 0.016 * S, matFrame, { parent: chassisPivot, embed: 0.02 * S });
            makeStrutBetween(`front_bullbar_arm_${tag}`, [sgn * 0.18 * S, 0.62 * S, 0.44 * wbS], [sgn * 0.24 * S, 0.72 * S, 0.68 * wbS], 0.018 * S, matFrame, { parent: chassisPivot, embed: 0.02 * S });
        }
        makeStrutBetween('front_bullbar_cross', [-0.24 * S, 0.72 * S, 0.68 * wbS], [0.24 * S, 0.72 * S, 0.68 * wbS], 0.020 * S, matFrame, { parent: chassisPivot, embed: 0.015 * S });
    }

    // 8. Structure Knob 2: Modular Recon Loadout (light_scout / radar_pack / heavy_gunner)
    let muzzleHost = chassisPivot;
    let muzzleLocalPos = [0, 0.88 * S, 0.78 * wbS];

    if (reconLoadout === 'light_scout') {
        const cargoPack = markNamedPart(makeMesh('rear_cargo_pack', bakeConvexEdgeHighlight(
            makeRoundedBox(0.32 * S, 0.16 * S, 0.34 * wbS, 0.036 * S, 2, 2.3)
        ), matLeather));
        cargoPack.position.set(0, 1.05 * S, -0.68 * wbS);
        const tailFin = makeMesh('rear_aero_fin', bakeConvexEdgeHighlight(
            makeRoundedBox(0.04 * S, 0.22 * S, 0.26 * wbS, 0.012 * S, 2, 2.4)
        ), matArmor);
        tailFin.position.set(0, 1.10 * S, -0.86 * wbS);
        tailFin.rotation.x = -0.35;
        chassisPivot.add(cargoPack, tailFin);
    } else {
        // Rear Recon Equipment Box + Articulated Radar Scanner Mast
        const reconPod = markNamedPart(makeMesh('rear_recon_pod', bakeConvexEdgeHighlight(
            makeRoundedBox(0.34 * S, 0.18 * S, 0.38 * wbS, 0.028 * S, 2, 2.4)
        ), matFrame));
        reconPod.position.set(0, 1.05 * S, -0.70 * wbS);
        chassisPivot.add(reconPod);

        const mastHeight = reconLoadout === 'radar_pack' ? 0.56 * S : 0.38 * S;
        const mastPivot = markNamedPart(mountPivotAtLocal('sensor_mast_pivot', chassisPivot, [0, 1.12 * S, -0.76 * wbS], {
            role: 'radar_scan', axes: ['y'], limitsDeg: { y: [-180, 180] },
            idleMotion: { spinRpm: 14, spinAxis: 'y' }
        }));

        makeStrutBetween('sensor_mast_pole', [0, -0.02 * S, 0], [0, mastHeight, 0], [0.024 * S, 0.018 * S], matMetal, { parent: mastPivot, embed: 0.015 * S });
        const sensorHead = makeMesh('sensor_head_housing', bakeConvexEdgeHighlight(
            makeRoundedBox(0.18 * S, 0.12 * S, 0.16 * S, 0.022 * S, 2, 2.4)
        ), matArmor);
        sensorHead.position.set(0, mastHeight + 0.04 * S, 0);
        const opticLens = makeMesh('sensor_optic_lens', makeRoundedBox(0.12 * S, 0.055 * S, 0.026 * S, 0.010 * S, 1, 2.6), matLight, false);
        opticLens.position.set(0, mastHeight + 0.04 * S, 0.078 * S);
        mastPivot.add(sensorHead, opticLens);

        if (reconLoadout === 'radar_pack') {
            const dishGeo = makeLatheProfile([
                [0, 0], [0.08 * S, 0.012 * S], [0.17 * S, 0.045 * S], [0.18 * S, 0.062 * S],
                [0.15 * S, 0.064 * S], [0.06 * S, 0.032 * S], [0, 0.024 * S]
            ], 16);
            dishGeo.rotateX(Math.PI * 0.5);
            const radarDish = markNamedPart(makeMesh('recon_radar_dish', dishGeo, matArmor));
            radarDish.position.set(0, mastHeight + 0.16 * S, -0.03 * S);
            radarDish.rotation.x = -0.22;
            const feedHorn = makeMesh('radar_feed_horn', makeRoundedBox(0.032 * S, 0.032 * S, 0.09 * S, 0.008 * S, 1, 2.4), matBrass);
            feedHorn.position.set(0, mastHeight + 0.16 * S, 0.04 * S);
            mastPivot.add(radarDish, feedHorn);
            dishGeo.dispose();
        }

        // Offset Left-Rear Comms Whip Antenna (Hero Asymmetry)
        const whipPts = [
            [0.14 * S, 1.12 * S, -0.82 * wbS],
            [0.16 * S, 1.48 * S, -0.90 * wbS],
            [0.18 * S, 1.82 * S, -1.04 * wbS]
        ];
        const whipGeo = makeTaperedTube(whipPts, [0.012 * S, 0.007 * S, 0.004 * S], 10, 6);
        chassisPivot.add(makeMesh('comms_whip_antenna', whipGeo, matFrame));
        whipGeo.dispose();
    }

    if (reconLoadout === 'heavy_gunner') {
        const weaponPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', chassisPivot, [0, 0.80 * S, 0.42 * wbS], {
            role: 'weapon_pitch', axes: ['x'], limitsDeg: { x: [-15, 10] }
        }));
        const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', weaponPitchPivot, [0, 0, 0], {
            role: 'weapon_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.08 * S, 0] }
        }));
        const recoilOffset = makeOffsetGroup(recoilPivot, 'recoil_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

        const barrelGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.022 * S, 0.36 * S], [0.028 * S, 0.38 * S],
            [0.028 * S, 0.44 * S], [0.018 * S, 0.44 * S], [0, 0.44 * S]
        ], 10);
        barrelGeo.rotateX(Math.PI * 0.5);

        const drumGeo = makeLatheProfile([
            [0, 0], [0.065 * S, 0], [0.068 * S, 0.015 * S], [0.068 * S, 0.095 * S], [0.065 * S, 0.11 * S], [0, 0.11 * S]
        ], 12);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`gun_mount_arm_${tag}`, [sgn * 0.16 * S, 0, 0], [sgn * 0.32 * S, 0, 0.04 * S], 0.020 * S, matFrame, { parent: weaponPitchPivot, embed: 0.02 * S });
            const receiver = markNamedPart(makeMesh(`autocannon_receiver_${tag}`, bakeConvexEdgeHighlight(
                makeRoundedBox(0.11 * S, 0.13 * S, 0.34 * S, 0.018 * S, 2, 2.5)
            ), matFrame));
            receiver.position.set(sgn * 0.32 * S, 0, 0.08 * S);

            const barrel = makeMesh(`autocannon_barrel_${tag}`, barrelGeo, matMetal);
            barrel.position.set(sgn * 0.32 * S, 0.015 * S, 0.24 * S);

            const drum = makeMesh(`autocannon_ammo_drum_${tag}`, drumGeo, matArmor);
            drum.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            drum.position.set(sgn * 0.36 * S, -0.02 * S, 0.06 * S);

            recoilOffset.add(receiver, barrel, drum);
        }
        barrelGeo.dispose();
        drumGeo.dispose();

        muzzleHost = recoilOffset;
        muzzleLocalPos = [0.32 * S, 0.015 * S, 0.68 * S];
    }

    // ---- Sockets & Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.seatY + 0.05 * S, -0.16 * wbS], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', muzzleHost, muzzleLocalPos, [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('thruster_fx', chassisPivot, [-0.24 * S, 0.69 * S, -0.82 * wbS], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('saddlebag_l', chassisPivot, [0.33 * S, 0.72 * S, -0.56 * wbS], [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'ammo_quiver'] });

    addAutoCollider(chassisPivot, { name: 'col_bike_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(steerFPivot, { name: 'col_front_fork', type: 'box', parentNode: steerFPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheelRear.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}