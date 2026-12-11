// Asset: apocalypse_heavy_tank | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Tracked Heavy Tank

export const meta = {
    id: 'apocalypse_heavy_tank',
    name: 'Apocalypse Heavy Tank',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'rotating_turret', 'tracked_armor'],
    sceneTags: ['tank', 'military', 'apocalypse', 'heavy_armor', 'tracked', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rust_iron', options: ['rust_iron', 'desert_sand', 'ash_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 4.4, min: 3.9, max: 4.9, step: 0.25 },
        hasDozerBlade: { type: 'boolean', group: 'structure', default: true },
        hasSideSkirts: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Wasteland Siege', values: { colorway: 'rust_iron', accentColor: '', hullLength: 4.4, hasDozerBlade: true, hasSideSkirts: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stripped Raider', values: { colorway: 'desert_sand', accentColor: '', hullLength: 3.9, hasDozerBlade: false, hasSideSkirts: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Juggernaut Max', values: { colorway: 'rust_iron', accentColor: '#FF6B2B', hullLength: 4.9, hasDozerBlade: true, hasSideSkirts: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Hunter', values: { colorway: 'ash_obsidian', accentColor: '#FF9E2C', hullLength: 4.4, hasDozerBlade: true, hasSideSkirts: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Assault', values: { colorway: 'desert_sand', accentColor: '#00E5FF', hullLength: 4.65, hasDozerBlade: false, hasSideSkirts: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['apocalypse_armored_apc', 'wasteland_scout_buggy', 'wasteland_fuel_depot', 'wasteland_heavy_gunner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, buildTrackAssembly, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rust_iron', 'desert_sand', 'ash_obsidian'], 'rust_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 3.9, 4.9, 4.4);
    const hasDozerBlade = options.hasDozerBlade !== undefined ? Boolean(options.hasDozerBlade) : true;
    const hasSideSkirts = options.hasSideSkirts !== undefined ? Boolean(options.hasSideSkirts) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasDozerBlade, hasSideSkirts, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rust_iron: { armor: '#4E544C', trim: '#2E3236', rust: '#7C452C', steel: '#8B959E', tarp: '#6A5B44', optic: '#FF9E2C', headlight: '#FFD480' },
        desert_sand: { armor: '#9C8461', trim: '#3B3630', rust: '#8B4F32', steel: '#959DA6', tarp: '#5C513D', optic: '#00E5FF', headlight: '#FFF0C2' },
        ash_obsidian: { armor: '#343942', trim: '#1E2228', rust: '#663B2A', steel: '#7D8794', tarp: '#484B52', optic: '#FF9E2C', headlight: '#FFBE55' }
    };
    const pal = PALETTES[colorway] || PALETTES.rust_iron;
    const opticHex = resolveHex(accentColor, pal.optic);
    const headlightHex = resolveHex(accentColor, pal.headlight);

    const hullLenS = hullLength * S;
    const L = strictLayout({
        S,
        hullLen: hullLenS,
        hullW: 1.50 * S,
        groundClearance: 0.34 * S,
        deckY: 1.24 * S,
        engineDeckY: 1.32 * S,
        rWheel: 0.32 * S,
        rSprocket: 0.33 * S,
        trackThick: 0.08 * S,
        trackW: 0.56 * S,
        trackCenterX: 1.06 * S,
        trackFrontZ: hullLenS * 0.43,
        trackRearZ: -hullLenS * 0.43,
        wheelY: 0.40 * S,
        sponsonY: 0.94 * S,
        sponsonW: 0.62 * S,
        turretZ: 0.10 * S,
        turretBaseY: 1.24 * S,
        turretH: 0.68 * S,
        turretHalfW: 0.96 * S,
        turretFrontZ: 1.02 * S,
        turretRearZ: -1.16 * S,
        barrelLen: 2.35 * S,
        rBarrel: 0.095 * S,
        recoilStroke: 0.28 * S,
        rCupola: 0.30 * S,
        rDrum: 0.17 * S
    });

    const matArmor = makeMat('mat_tank_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.56, metalness: 0.34, hdrMetalness: 0.56,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_tank_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.70, metalness: 0.42, hdrMetalness: 0.68,
        microKind: 'metal', weathering: 'subtle'
    });
    const matRust = makeMat('mat_tank_rust', 'secondary_trim', {
        color: pal.rust, roughness: 0.86, metalness: 0.12,
        microKind: 'stone', weathering: 'subtle'
    });
    const matTrack = makeMat('mat_tank_track', 'secondary_trim', {
        color: '#22252A', roughness: 0.90, metalness: 0.04,
        microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matTrackPad = makeMat('mat_tank_grouser', 'metal_hardware', {
        color: '#464C54', roughness: 0.48, metalness: 0.52, hdrMetalness: 0.78, aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_tank_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWheelSteel = makeMat('mat_tank_wheel_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matTarp = makeMat('mat_tank_tarp', 'cloth_accent', {
        color: pal.tarp, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matHeadlight = makeMat('mat_tank_headlight', 'emissive_core', {
        color: headlightHex, roughness: 0.12, metalness: 0.06,
        emissive: headlightHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: headlightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: headlightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matOptic = makeMat('mat_tank_optic', 'emissive_core', {
        color: opticHex, roughness: 0.10, metalness: 0.12,
        emissive: opticHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: opticHex, dayEmissiveIntensity: 0.35,
        nightEmissive: opticHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_tank_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalTurretSide = makeCanvasDecal('decal_turret_side', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#D99B26';
        for (let i = 0; i < 4; i++) {
            ctx.beginPath();
            ctx.moveTo(26 + i * 38, h * 0.24);
            ctx.lineTo(48 + i * 38, h * 0.24);
            ctx.lineTo(30 + i * 38, h * 0.76);
            ctx.lineTo(8 + i * 38, h * 0.76);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#EDE6D6';
        ctx.lineWidth = 8;
        ctx.strokeRect(195, h * 0.18, 128, h * 0.64);
        ctx.fillStyle = '#EDE6D6';
        ctx.font = 'bold 92px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', 259, h * 0.52, 114);
        ctx.fillStyle = '#D94336';
        for (let k = 0; k < 5; k++) {
            ctx.fillRect(352 + k * 24, h * 0.30, 12, h * 0.40);
        }
    }, { width: 512, height: 256, roughness: 0.72, metalness: 0.05, alphaTest: 0.35 });

    const decalHazard = makeCanvasDecal('decal_front_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#25272B';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E0A422';
        for (let x = -h; x < w + h; x += 64) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + 32, h);
            ctx.lineTo(x + 32 + h * 0.7, 0);
            ctx.lineTo(x + h * 0.7, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1D1F23';
        ctx.fillRect(w * 0.28, h * 0.18, w * 0.44, h * 0.64);
        ctx.fillStyle = '#F2EAD8';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('IRONCLAD', w * 0.5, h * 0.52, w * 0.38);
    }, { width: 512, height: 128, roughness: 0.74, metalness: 0.06, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rust_iron;
        const ox = rHex(applied.accentColor, p.optic);
        const hx = rHex(applied.accentColor, p.headlight);
        if (matByName.mat_tank_armor) matByName.mat_tank_armor.color.set(p.armor);
        if (matByName.mat_tank_trim) matByName.mat_tank_trim.color.set(p.trim);
        if (matByName.mat_tank_rust) matByName.mat_tank_rust.color.set(p.rust);
        if (matByName.mat_tank_steel) matByName.mat_tank_steel.color.set(p.steel);
        if (matByName.mat_tank_wheel_steel) matByName.mat_tank_wheel_steel.color.set(p.steel);
        if (matByName.mat_tank_tarp) matByName.mat_tank_tarp.color.set(p.tarp);
        if (matByName.mat_tank_optic) {
            matByName.mat_tank_optic.color.set(ox);
            setDayEmissive(matByName.mat_tank_optic, ox, 0.35);
            setNightEmissive(matByName.mat_tank_optic, ox, 1.55);
        }
        if (matByName.mat_tank_headlight) {
            matByName.mat_tank_headlight.color.set(hx);
            setDayEmissive(matByName.mat_tank_headlight, hx, 0.28);
            setNightEmissive(matByName.mat_tank_headlight, hx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 1. Sloped Heavy Armored Hull (axis: 'x' maps 2D (u, v) -> 3D (z, y))
    const halfLen = L.hullLen * 0.5;
    const hullProfile2D = [
        [-halfLen + 0.14 * S, L.groundClearance],
        [halfLen - 0.36 * S, L.groundClearance],
        [halfLen, L.groundClearance + 0.40 * S],
        [halfLen - 0.62 * S, L.deckY],
        [-halfLen + 0.88 * S, L.deckY],
        [-halfLen + 0.64 * S, L.engineDeckY],
        [-halfLen + 0.04 * S, L.engineDeckY],
        [-halfLen, L.groundClearance + 0.36 * S]
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hullProfile2D, L.hullW, 0.045 * S, {
        axis: 'x', cornerRadius: 0.035 * S, bevelSegments: 2
    }));
    const hullMesh = markNamedPart(makeMesh('tank_main_hull', hullGeo, matArmor));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    // Front Glacis Reinforced Nose Plate & Driver Periscope Hood
    const glacisPlate = makeMesh('front_glacis_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.84, 0.07 * S, 0.56 * S, 0.016 * S, 2, 2.4)), matRust);
    glacisPlate.position.set(0, L.groundClearance + 0.66 * S, halfLen - 0.34 * S);
    glacisPlate.rotation.x = 0.66;
    chassisPivot.add(glacisPlate);
    mountSurfaceDecal('front_glacis_hazard', glacisPlate, decalHazard, [L.hullW * 0.72, 0.18 * S], {
        face: '+y', surfaceOffset: 0.005 * S, offsetUV: [0, 0.12 * S], conformToSurface: 'auto'
    });

    const driverHood = makeMesh('driver_visor_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.17 * S, 0.32 * S, 0.025 * S, 2, 2.4)), matTrim);
    driverHood.position.set(0.28 * S, L.deckY + 0.055 * S, halfLen - 0.82 * S);
    const driverSlit = makeMesh('driver_optic_slit', makeRoundedBox(0.36 * S, 0.055 * S, 0.04 * S, 0.01 * S, 1, 2.6), matOptic, false);
    driverSlit.position.set(0.28 * S, L.deckY + 0.07 * S, halfLen - 0.66 * S);
    chassisPivot.add(driverHood, driverSlit);

    // Asymmetric Spare Track Links on Front-Right Glacis
    for (let i = 0; i < 3; i++) {
        const spareLink = makeMesh(`spare_link_f${i}`, makeRoundedBox(0.26 * S, 0.055 * S, 0.11 * S, 0.01 * S, 1, 2.4), matTrackPad);
        spareLink.position.set(-0.38 * S, L.groundClearance + 0.60 * S + i * 0.08 * S, halfLen - 0.24 * S - i * 0.11 * S);
        spareLink.rotation.x = 0.66;
        chassisPivot.add(spareLink);
    }

    // Armored Front Headlights with Cage Guards & Tow Shackles
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlX = sgn * (L.hullW * 0.42);
        const hlY = L.groundClearance + 0.56 * S;
        const hlZ = halfLen - 0.14 * S;
        const hlHousing = makeMesh(`headlight_housing_${tag}`, makeRecessedPanel(0.24 * S, 0.16 * S, 0.18 * S, 0.026 * S, 0.04 * S, 0.01 * S), matTrim);
        hlHousing.position.set(hlX, hlY, hlZ);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.16 * S, 0.095 * S, 0.03 * S, 0.008 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(hlX, hlY, hlZ + 0.075 * S);
        const guardTop = makeStrutBetween(`hl_guard_t_${tag}`, [hlX - 0.12 * S, hlY + 0.08 * S, hlZ + 0.11 * S], [hlX + 0.12 * S, hlY + 0.08 * S, hlZ + 0.11 * S], 0.012 * S, matSteel, { parent: chassisPivot });
        const guardBot = makeStrutBetween(`hl_guard_b_${tag}`, [hlX - 0.12 * S, hlY - 0.08 * S, hlZ + 0.11 * S], [hlX + 0.12 * S, hlY - 0.08 * S, hlZ + 0.11 * S], 0.012 * S, matSteel, { parent: chassisPivot });
        chassisPivot.add(hlHousing, hlLens, guardTop, guardBot);

        const towHook = makeMesh(`front_tow_shackle_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.14 * S, 0.18 * S, 0.02 * S, 1, 2.4)), matSteel);
        towHook.position.set(sgn * (L.hullW * 0.34), L.groundClearance + 0.24 * S, halfLen - 0.08 * S);
        chassisPivot.add(towHook);
    }

    // Rear Engine Deck Louvers, Twin Exhaust Stacks, Fuel Drums & Brake Lights
    const engineLouvers = makeMesh('engine_deck_louvers', makeRecessedPanel(L.hullW * 0.80, 0.10 * S, 0.88 * S, 0.06 * S, 0.05 * S, 0.012 * S, { upAxis: '+y' }), matTrim);
    engineLouvers.position.set(0, L.engineDeckY + 0.03 * S, -halfLen + 0.56 * S);
    chassisPivot.add(engineLouvers);
    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`engine_louver_slat_${i}`, makeRoundedBox(L.hullW * 0.68, 0.028 * S, 0.075 * S, 0.006 * S, 1, 2.4), matSteel);
        slat.position.set(0, L.engineDeckY + 0.065 * S, -halfLen + 0.28 * S + i * 0.19 * S);
        slat.rotation.x = 0.22;
        chassisPivot.add(slat);
    }

    const exhaustPipeGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.078 * S, 0.08 * S], [0.078 * S, 0.58 * S], [0.092 * S, 0.66 * S], [0.065 * S, 0.68 * S], [0, 0.68 * S]
    ], 10);
    const drumGeo = makeLatheProfile([
        [0, -0.30 * S], [L.rDrum * 0.94, -0.30 * S], [L.rDrum, -0.26 * S], [L.rDrum, -0.10 * S],
        [L.rDrum * 1.06, -0.08 * S], [L.rDrum, -0.06 * S], [L.rDrum, 0.06 * S],
        [L.rDrum * 1.06, 0.08 * S], [L.rDrum, 0.10 * S], [L.rDrum, 0.26 * S], [L.rDrum * 0.94, 0.30 * S], [0, 0.30 * S]
    ], 12);
    drumGeo.rotateZ(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stack = makeMesh(`exhaust_stack_${tag}`, exhaustPipeGeo, matRust);
        stack.position.set(sgn * (L.hullW * 0.44), L.engineDeckY - 0.18 * S, -halfLen + 0.24 * S);
        stack.rotation.x = -0.32;
        stack.rotation.z = -sgn * 0.16;
        chassisPivot.add(stack);

        const drum = makeMesh(`rear_fuel_drum_${tag}`, drumGeo, matRust);
        drum.position.set(sgn * 0.42 * S, L.engineDeckY - 0.26 * S, -halfLen - 0.14 * S);
        chassisPivot.add(drum);
        makeStrutBetween(`drum_bracket_${tag}`, [sgn * 0.42 * S, L.engineDeckY - 0.34 * S, -halfLen + 0.04 * S], [sgn * 0.42 * S, L.engineDeckY - 0.34 * S, -halfLen - 0.14 * S], 0.03 * S, matTrim, { parent: chassisPivot });

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.20 * S, 0.10 * S, 0.07 * S, 0.018 * S, 0.025 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * (L.trackCenterX), L.sponsonY + 0.04 * S, -halfLen + 0.02 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.14 * S, 0.055 * S, 0.024 * S, 0.006 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * (L.trackCenterX), L.sponsonY + 0.04 * S, -halfLen - 0.015 * S);
        chassisPivot.add(tlBezel, tlLens);
    }
    exhaustPipeGeo.dispose();
    drumGeo.dispose();

    // 2. Track Sponsons, Caterpillar Track Assemblies, Drive Sprockets & Road Wheels
    const wheelHubGeo = makeLatheProfile([
        [0, -0.22 * S], [L.rWheel * 0.88, -0.22 * S], [L.rWheel, -0.18 * S], [L.rWheel, 0.18 * S],
        [L.rWheel * 0.88, 0.22 * S], [L.rWheel * 0.62, 0.22 * S], [L.rWheel * 0.56, 0.16 * S],
        [L.rWheel * 0.34, 0.16 * S], [L.rWheel * 0.30, 0.24 * S], [0, 0.24 * S]
    ], 14);
    wheelHubGeo.rotateZ(Math.PI * 0.5);

    const sprocketGeo = makeLatheProfile([
        [0, -0.24 * S], [L.rSprocket, -0.22 * S], [L.rSprocket, 0.22 * S], [L.rSprocket * 0.52, 0.25 * S], [0, 0.25 * S]
    ], 12);
    sprocketGeo.rotateZ(Math.PI * 0.5);

    const sponsonMeshes = [];
    const midWheelZs = [L.trackFrontZ * 0.45, 0, L.trackRearZ * 0.45];

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sponson = markNamedPart(makeMesh(`track_sponson_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.sponsonW, 0.18 * S, L.hullLen * 0.98, 0.028 * S, 2, 2.4)), matArmor));
        sponson.position.set(sgn * L.trackCenterX, L.sponsonY, 0);
        chassisPivot.add(sponson);
        sponsonMeshes.push(sponson);

        const frontMudguard = makeMesh(`front_mudguard_${side}`, makeRoundedBox(L.sponsonW * 0.96, 0.08 * S, 0.34 * S, 0.015 * S, 1, 2.4), matTrim);
        frontMudguard.position.set(sgn * L.trackCenterX, L.sponsonY - 0.08 * S, halfLen + 0.04 * S);
        frontMudguard.rotation.x = 0.55;
        chassisPivot.add(frontMudguard);

        const trackAsm = buildTrackAssembly(
            `track_asm_${side}`, chassisPivot,
            L.trackFrontZ, L.trackRearZ, L.wheelY, L.rWheel,
            L.trackW, L.trackThick, 14, matTrack, matTrackPad
        );
        trackAsm.position.x = sgn * L.trackCenterX;

        // Articulated Front Drive Sprocket & Rear Idler Wheel
        for (const [axleTag, zPos, isFront] of [['f', L.trackFrontZ, true], ['r', L.trackRearZ, false]]) {
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackCenterX, L.wheelY, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            const wMesh = makeMesh(`wheel_${axleTag}${side}_mesh`, isFront ? sprocketGeo : wheelHubGeo, matWheelSteel);
            if (sgn < 0) wMesh.rotation.y = Math.PI;
            wPivot.add(wMesh);
            makeStrutBetween(`axle_${axleTag}${side}`, [sgn * (L.hullW * 0.42), L.wheelY, zPos], [sgn * L.trackCenterX, L.wheelY, zPos], 0.065 * S, matTrim, { parent: chassisPivot });
        }

        // Mid Bogie Road Wheels + Suspension Arms
        for (let i = 0; i < midWheelZs.length; i++) {
            const mz = midWheelZs[i];
            const bogie = makeMesh(`road_wheel_${side}_${i}`, wheelHubGeo, matWheelSteel);
            bogie.position.set(sgn * L.trackCenterX, L.wheelY, mz);
            if (sgn < 0) bogie.rotation.y = Math.PI;
            chassisPivot.add(bogie);
            makeStrutBetween(`bogie_axle_${side}_${i}`, [sgn * (L.hullW * 0.42), L.wheelY + 0.05 * S, mz], [sgn * L.trackCenterX, L.wheelY, mz], 0.055 * S, matTrim, { parent: chassisPivot });
        }

        // Structure Knob: Heavy Bolted Side Armor Skirts
        if (hasSideSkirts) {
            const skirtX = sgn * (L.trackCenterX + L.trackW * 0.5 + 0.055 * S);
            const segCount = 4;
            const segLen = (L.hullLen * 0.88) / segCount;
            for (let k = 0; k < segCount; k++) {
                const segZ = -L.hullLen * 0.44 + (k + 0.5) * segLen;
                const skirtPanel = makeMesh(`side_skirt_${side}_${k}`, bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.46 * S, segLen - 0.04 * S, 0.012 * S, 1, 2.4)), k % 2 === 0 ? matArmor : matRust);
                skirtPanel.position.set(skirtX, L.sponsonY - 0.24 * S, segZ);
                chassisPivot.add(skirtPanel);
                makeStrutBetween(`skirt_mount_${side}_${k}`, [sgn * L.trackCenterX, L.sponsonY - 0.04 * S, segZ], [skirtX, L.sponsonY - 0.08 * S, segZ], 0.025 * S, matTrim, { parent: chassisPivot });
            }
            const slatBar = makeMesh(`skirt_rebar_${side}`, makeRoundedBox(0.032 * S, 0.045 * S, L.hullLen * 0.86, 0.008 * S, 1, 2.4), matSteel);
            slatBar.position.set(skirtX + sgn * 0.048 * S, L.sponsonY - 0.34 * S, 0);
            chassisPivot.add(slatBar);
        }
    }
    wheelHubGeo.dispose();
    sprocketGeo.dispose();

    // Asymmetric Left-Sponson Armored Stowage Box & Rolled Tarp
    const stowBox = makeMesh('sponson_stowage_box_l', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.24 * S, 0.78 * S, 0.022 * S, 2, 2.4)), matTrim);
    stowBox.position.set(L.trackCenterX, L.sponsonY + 0.20 * S, -0.78 * S);
    const tarpRoll = makeMesh('sponson_tarp_roll_l', makeTaperedTube([[0, 0, -0.34 * S], [0, 0, 0.34 * S]], [0.095 * S, 0.105 * S], 8, 10), matTarp);
    tarpRoll.position.set(L.trackCenterX, L.sponsonY + 0.39 * S, -0.78 * S);
    chassisPivot.add(stowBox, tarpRoll);

    // 3. Structure Knob: Articulated Wasteland Dozer Ram Blade + Telescoping Hydraulic Pistons
    if (hasDozerBlade) {
        const dozerPivot = markNamedPart(mountPivotAtLocal('dozer_pivot', chassisPivot, [0, L.groundClearance + 0.08 * S, halfLen - 0.16 * S], {
            role: 'dozer_lift', axes: ['x'], limitsDeg: { x: [-18, 10] }
        }));
        const bladeW = (L.trackCenterX + L.trackW * 0.5) * 2.02;
        const bladeZ = 0.54 * S;
        const bladeProfile2D = [
            [bladeZ - 0.14 * S, -0.26 * S],
            [bladeZ + 0.08 * S, -0.26 * S],
            [bladeZ + 0.02 * S, 0.04 * S],
            [bladeZ + 0.16 * S, 0.36 * S],
            [bladeZ + 0.04 * S, 0.42 * S],
            [bladeZ - 0.12 * S, 0.06 * S]
        ];
        const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladeProfile2D, bladeW, 0.024 * S, {
            axis: 'x', cornerRadius: 0.02 * S, bevelSegments: 2
        }));
        const bladeMesh = markNamedPart(makeMesh('dozer_ram_blade', bladeGeo, matTrim));
        dozerPivot.add(bladeMesh);
        bladeGeo.dispose();

        // 5 Spiked Ram Teeth along Blade Bottom
        for (let i = -2; i <= 2; i++) {
            const toothX = i * (bladeW * 0.19);
            const tooth = makeMesh(`dozer_tooth_${i + 2}`, makeRoundedBox(0.11 * S, 0.14 * S, 0.24 * S, 0.015 * S, 1, 2.2, 0.55), matSteel);
            tooth.position.set(toothX, -0.20 * S, bladeZ + 0.12 * S);
            tooth.rotation.x = 0.18;
            dozerPivot.add(tooth);
        }

        // Push-Arms + Coupled Hydraulic Lift Pistons
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const armX = sgn * (L.hullW * 0.40);
            makeStrutBetween(`dozer_arm_${tag}`, [armX, 0, 0], [armX, -0.06 * S, bladeZ - 0.04 * S], 0.062 * S, matTrim, { parent: dozerPivot });
            buildTelescopingPiston(
                `dozer_piston_${tag}`,
                chassisPivot, [armX, L.groundClearance + 0.46 * S, halfLen - 0.16 * S],
                dozerPivot, [armX, 0.24 * S, bladeZ - 0.06 * S],
                [0.044 * S, 0.026 * S],
                { cylinder: matRust, rod: matSteel },
                { maxStrokeRatio: 1.6 }
            );
        }
    }

    // 4. Heavy Rotating Turret (turret_pivot -> barrel_pitch_pivot -> recoil_pivot)
    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.turretBaseY, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const ringGeo = makeLatheProfile([
        [0, -0.04 * S], [L.turretHalfW * 0.86, -0.04 * S], [L.turretHalfW * 0.88, 0.06 * S], [L.turretHalfW * 0.82, 0.08 * S], [0, 0.08 * S]
    ], 18);
    const turretRing = makeMesh('turret_slew_ring', ringGeo, matTrim);
    turretPivot.add(turretRing);
    ringGeo.dispose();

    // Wedge-Shaped Composite MBT Turret Shell (axis: 'y' planform)
    const turretPlan2D = [
        [-0.48 * S, L.turretFrontZ],
        [0.48 * S, L.turretFrontZ],
        [L.turretHalfW, 0.36 * S],
        [L.turretHalfW * 0.92, -0.66 * S],
        [0.64 * S, L.turretRearZ],
        [-0.64 * S, L.turretRearZ],
        [-L.turretHalfW * 0.92, -0.66 * S],
        [-L.turretHalfW, 0.36 * S]
    ];
    const turretGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(turretPlan2D, L.turretH, 0.065 * S, {
        axis: 'y', cornerRadius: 0.05 * S, bevelSegments: 2
    }));
    const turretBody = markNamedPart(makeMesh('turret_main_armor', turretGeo, matArmor));
    turretBody.position.set(0, L.turretH * 0.5 + 0.04 * S, 0);
    turretPivot.add(turretBody);
    turretGeo.dispose();

    // Side Cheek ERA Armor Blocks + Tactical 512px Turret Decals
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheekBlock = makeMesh(`turret_cheek_era_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.44 * S, 0.96 * S, 0.02 * S, 2, 2.4)), matRust);
        cheekBlock.position.set(sgn * (L.turretHalfW + 0.04 * S), L.turretH * 0.5 + 0.04 * S, -0.16 * S);
        turretPivot.add(cheekBlock);
        mountSurfaceDecal(`turret_emblem_${tag}`, cheekBlock, decalTurretSide, [0.84 * S, 0.36 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, conformToSurface: 'auto'
        });

        // 3-Tube Smoke Grenade Dischargers
        for (let b = 0; b < 3; b++) {
            const smokeTube = makeMesh(`smoke_launcher_${tag}_${b}`, makeRoundedBox(0.068 * S, 0.068 * S, 0.24 * S, 0.026 * S, 1, 2.6), matTrim);
            smokeTube.position.set(sgn * (0.76 * S + b * 0.055 * S), L.turretH * 0.62 + b * 0.04 * S, 0.64 * S - b * 0.06 * S);
            smokeTube.rotation.set(-0.42, sgn * 0.38, 0);
            turretPivot.add(smokeTube);
        }
    }

    // Rear Turret Bustle Stowage Rack + Whip Comms Antennas (rotate with turret -> zero sweep clip)
    const bustleRack = makeMesh('turret_bustle_rack', makeRecessedPanel(1.18 * S, 0.34 * S, 0.38 * S, 0.045 * S, 0.22 * S, 0.012 * S, { upAxis: '+y' }), matTrim);
    bustleRack.position.set(0, L.turretH * 0.54 + 0.04 * S, L.turretRearZ - 0.16 * S);
    const bustleCrate = makeMesh('turret_bustle_crate', makeRoundedBox(0.56 * S, 0.24 * S, 0.26 * S, 0.02 * S, 1, 2.4), matTarp);
    bustleCrate.position.set(-0.22 * S, L.turretH * 0.58 + 0.06 * S, L.turretRearZ - 0.16 * S);
    const bustleAmmo = makeMesh('turret_bustle_ammo', makeRoundedBox(0.38 * S, 0.22 * S, 0.24 * S, 0.016 * S, 1, 2.4), matRust);
    bustleAmmo.position.set(0.32 * S, L.turretH * 0.57 + 0.06 * S, L.turretRearZ - 0.16 * S);
    turretPivot.add(bustleRack, bustleCrate, bustleAmmo);

    const antBase = makeMesh('comms_antenna_base', makeRoundedBox(0.12 * S, 0.14 * S, 0.12 * S, 0.02 * S, 1, 2.4), matTrim);
    antBase.position.set(0.54 * S, L.turretH + 0.08 * S, L.turretRearZ + 0.16 * S);
    const antWhip = makeMesh('comms_whip_antenna', makeTaperedTube([
        [0.54 * S, L.turretH + 0.12 * S, L.turretRearZ + 0.16 * S],
        [0.58 * S, L.turretH + 0.72 * S, L.turretRearZ + 0.06 * S],
        [0.64 * S, L.turretH + 1.38 * S, L.turretRearZ - 0.10 * S]
    ], [0.018 * S, 0.010 * S, 0.005 * S], 8, 6), matSteel);
    turretPivot.add(antBase, antWhip);

    // Commander Cupola (+X Asymmetric), Openable Hatch, Pintle Heavy MG & Gunner Thermal Sight (-X)
    const cupolaX = 0.36 * S;
    const cupolaZ = -0.18 * S;
    const cupolaGeo = makeLatheProfile([
        [0, 0], [L.rCupola, 0], [L.rCupola * 0.96, 0.18 * S], [L.rCupola * 0.88, 0.22 * S], [0, 0.22 * S]
    ], 14);
    const cupola = markNamedPart(makeMesh('commander_cupola', cupolaGeo, matTrim));
    cupola.position.set(cupolaX, L.turretH + 0.02 * S, cupolaZ);
    turretPivot.add(cupola);
    cupolaGeo.dispose();

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', turretPivot, [cupolaX, L.turretH + 0.24 * S, cupolaZ - L.rCupola * 0.82], {
        role: 'hatch_hinge', axes: ['x'], limitsDeg: { x: [-105, 0] }
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_rest_offset', { rot: [-0.14, 0, 0] });
    const hatchLidGeo = makeLatheProfile([
        [0, 0], [L.rCupola * 0.84, 0], [L.rCupola * 0.80, 0.065 * S], [0, 0.075 * S]
    ], 14);
    const hatchLid = makeMesh('commander_hatch_lid', hatchLidGeo, matArmor);
    hatchLid.position.set(0, 0, L.rCupola * 0.82);
    hatchOffset.add(hatchLid);
    hatchLidGeo.dispose();

    // Pintle Heavy Machine Gun beside Cupola
    const pintlePost = makeStrutBetween('pintle_mg_post', [cupolaX + 0.24 * S, L.turretH + 0.06 * S, cupolaZ + 0.22 * S], [cupolaX + 0.24 * S, L.turretH + 0.34 * S, cupolaZ + 0.22 * S], 0.028 * S, matSteel, { parent: turretPivot });
    const mgReceiver = makeMesh('pintle_mg_receiver', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.13 * S, 0.42 * S, 0.018 * S, 1, 2.4)), matTrim);
    mgReceiver.position.set(cupolaX + 0.24 * S, L.turretH + 0.40 * S, cupolaZ + 0.30 * S);
    const mgBarrel = makeMesh('pintle_mg_barrel', makeRoundedBox(0.042 * S, 0.042 * S, 0.52 * S, 0.018 * S, 1, 2.6), matSteel);
    mgBarrel.position.set(cupolaX + 0.24 * S, L.turretH + 0.41 * S, cupolaZ + 0.72 * S);
    const mgAmmoBox = makeMesh('pintle_mg_ammo', makeRoundedBox(0.14 * S, 0.16 * S, 0.18 * S, 0.015 * S, 1, 2.4), matRust);
    mgAmmoBox.position.set(cupolaX + 0.36 * S, L.turretH + 0.36 * S, cupolaZ + 0.30 * S);
    turretPivot.add(pintlePost, mgReceiver, mgBarrel, mgAmmoBox);

    // Gunner's Armored Thermal Sight (-X side of turret roof)
    const sightHood = makeMesh('gunner_sight_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.24 * S, 0.34 * S, 0.024 * S, 2, 2.4)), matTrim);
    sightHood.position.set(-0.44 * S, L.turretH + 0.12 * S, 0.36 * S);
    const sightLens = makeMesh('gunner_sight_optic', makeRoundedBox(0.20 * S, 0.12 * S, 0.04 * S, 0.01 * S, 1, 2.6), matOptic, false);
    sightLens.position.set(-0.44 * S, L.turretH + 0.13 * S, 0.52 * S);
    turretPivot.add(sightHood, sightLens);

    // 5. Main Siege Cannon (barrel_pitch_pivot -> recoil_pivot)
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, L.turretH * 0.54 + 0.04 * S, L.turretFrontZ - 0.06 * S], {
        role: 'turret_pitch', axes: ['x'], limitsDeg: { x: [-25, 8] }
    }));

    const mantlet = markNamedPart(makeMesh('cannon_mantlet', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.42 * S, 0.40 * S, 0.055 * S, 2, 2.4)), matTrim));
    mantlet.position.set(0, 0, 0.12 * S);
    barrelPitchPivot.add(mantlet);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0.22 * S], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    // Main Barrel, Fume Evacuator & Stepped Thermal Sleeve (watertight lathe rotated along +Z)
    const barrelGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 1.48, 0], [L.rBarrel * 1.42, 0.48 * S],
        [L.rBarrel * 1.15, 0.52 * S], [L.rBarrel * 1.12, 0.94 * S],
        [L.rBarrel * 1.56, 1.00 * S], [L.rBarrel * 1.56, 1.42 * S],
        [L.rBarrel * 1.02, 1.48 * S], [L.rBarrel * 0.94, L.barrelLen - 0.36 * S],
        [L.rBarrel * 1.05, L.barrelLen - 0.34 * S], [L.rBarrel * 0.92, L.barrelLen - 0.30 * S], [0, L.barrelLen - 0.30 * S]
    ], 16);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = markNamedPart(makeMesh('main_cannon_barrel', barrelGeo, matSteel));
    recoilPivot.add(barrelMesh);
    barrelGeo.dispose();

    // Heavy Multi-Baffle Siege Muzzle Brake
    const muzzleBrake = markNamedPart(makeMesh('cannon_muzzle_brake', bakeConvexEdgeHighlight(makeRoundedBox(L.rBarrel * 3.1, L.rBarrel * 2.5, 0.42 * S, 0.025 * S, 2, 2.4)), matTrim));
    muzzleBrake.position.set(0, 0, L.barrelLen - 0.14 * S);
    const muzzleBore = makeMesh('cannon_muzzle_bore', makeRoundedBox(L.rBarrel * 1.5, L.rBarrel * 1.5, 0.06 * S, 0.04 * S, 1, 2.6), matTrack);
    muzzleBore.position.set(0, 0, L.barrelLen + 0.06 * S);
    recoilPivot.add(muzzleBrake, muzzleBore);

    // 6. Standard Hardware Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0.28 * S, L.groundClearance + 0.44 * S, halfLen - 1.10 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.10 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('pintle_mount', turretPivot, [cupolaX + 0.24 * S, L.turretH + 0.40 * S, cupolaZ + 0.30 * S], [0, 0, 0], { accepts: ['weapon_ranged'] });

    addAutoCollider([hullMesh, ...sponsonMeshes], { name: 'col_tank_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider([turretBody], { name: 'col_tank_turret', type: 'box', parentNode: turretPivot, layer: 'vehicle' });
    addAutoCollider([barrelMesh, muzzleBrake], { name: 'col_tank_barrel', type: 'box', parentNode: barrelPitchPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.trackFrontZ - L.trackRearZ).toFixed(4))
        }
    });
}