// Asset: military_radar_trailer | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Tactical tandem-axle military radar trailer with rotating mast, deployable outriggers, and dual dish/AESA modes.
// Exports: meta, buildAsset (16A_wheeled_aircraft · wheeled_vehicle · bottom-only)

export const meta = {
    id: 'military_radar_trailer',
    name: 'Military Radar Trailer',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['towable_trailer', 'rotating_radar', 'deployable_outriggers', 'night_beacons'],
    sceneTags: ['military', 'radar', 'trailer', 'tactical', 'comms', 'defense', 'wheeled_vehicle'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_tan', 'arctic_camo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trailerLength: { type: 'number', group: 'proportion', default: 3.4, min: 3.0, max: 3.9, step: 0.15 },
        radarStyle: { type: 'select', group: 'structure', default: 'parabolic_mesh', options: ['parabolic_mesh', 'phased_array'] },
        deployAmount: { type: 'number', group: 'state', default: 0.5, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tactical Olive Parabolic',
            values: { colorway: 'olive_drab', accentColor: '', trailerLength: 3.4, radarStyle: 'parabolic_mesh', deployAmount: 0.5, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Desert Stowed',
            values: { colorway: 'desert_tan', accentColor: '', trailerLength: 3.0, radarStyle: 'parabolic_mesh', deployAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy AESA Deployed',
            values: { colorway: 'olive_drab', accentColor: '', trailerLength: 3.9, radarStyle: 'phased_array', deployAmount: 1.0, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Arctic Night Watch',
            values: { colorway: 'arctic_camo', accentColor: '#00E5FF', trailerLength: 3.55, radarStyle: 'parabolic_mesh', deployAmount: 0.75, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Desert Phased Array',
            values: { colorway: 'desert_tan', accentColor: '#FF9E2C', trailerLength: 3.4, radarStyle: 'phased_array', deployAmount: 0.5, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['tactical_command_truck', 'mobile_sam_launcher', 'field_generator_skid', 'armored_recon_humvee'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleWheel, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'arctic_camo'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trailerLength = clamp(options.trailerLength, 3.0, 3.9, 3.4);
    const radarStyle = pick(options.radarStyle, ['parabolic_mesh', 'phased_array'], 'parabolic_mesh');
    const deployAmount = clamp(options.deployAmount, 0.0, 1.0, 0.5);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, trailerLength, radarStyle, deployAmount, nightMode, scale: S });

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
        olive_drab: {
            armor: '#4E5B42',
            dish: '#737E66',
            trim: '#2B302C',
            rim: '#5B6452',
            jerry: '#6E5C3E',
            beacon: '#FF9E2C',
            stencil: '#D8DFC8'
        },
        desert_tan: {
            armor: '#B69D74',
            dish: '#CEBC9B',
            trim: '#34302A',
            rim: '#8A785B',
            jerry: '#7B5836',
            beacon: '#FF9E2C',
            stencil: '#332C22'
        },
        arctic_camo: {
            armor: '#C8D3DC',
            dish: '#E2E9EF',
            trim: '#2D353E',
            rim: '#8C99A6',
            jerry: '#4F5D6B',
            beacon: '#00E5FF',
            stencil: '#222A33'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        S,
        length: trailerLength * S,
        width: 1.94 * S,
        groundClearance: 0.34 * S,
        deckY: 0.86 * S,
        rWheel: 0.41 * S,
        tireW: 0.30 * S,
        frontAxleZ: 0.22 * S,
        rearAxleZ: -0.76 * S,
        trackHalfW: 0.84 * S,
        tongueLen: 0.88 * S,
        shelterW: 1.56 * S,
        shelterH: 0.66 * S,
        shelterD: 0.84 * S,
        shelterZ: (trailerLength * 0.5 - 0.62) * S,
        turretZ: -0.26 * S,
        pedestalH: 0.88 * S,
        turretY: (0.86 + 0.88) * S,
        yokeH: 0.54 * S,
        rPedestal: 0.42 * S,
        rDish: 0.62 * S,
        rJockey: 0.11 * S
    });

    const matArmor = makeMat('mat_radar_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.62, metalness: 0.12, microKind: 'panel_lines'
    });
    const matDish = makeMat('mat_radar_dish', 'primary_surface', {
        color: pal.dish, roughness: 0.46, metalness: 0.24, microKind: 'carbon_weave'
    });
    const matTrim = makeMat('mat_radar_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.16, microKind: 'metal'
    });
    const matTire = makeMat('mat_radar_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_radar_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_radar_rotor', 'metal_hardware', {
        color: '#6A727C', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_radar_caliper', 'secondary_trim', {
        color: '#3A4048', roughness: 0.46, metalness: 0.30, aoAxis: 'radial_x'
    });
    const matRotary = makeMat('mat_radar_rotary', 'metal_hardware', {
        color: '#464E56', roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84, aoAxis: 'radial_y'
    });
    const matChrome = makeMat('mat_radar_chrome', 'metal_hardware', {
        color: '#CFD8E2', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matJerry = makeMat('mat_radar_jerry', 'cloth_accent', {
        color: pal.jerry, roughness: 0.76, metalness: 0.04, microKind: 'cloth'
    });
    const matGlass = makeMat('mat_radar_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matBeacon = makeMat('mat_radar_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.28,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_radar_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalScreen = makeCanvasDecal('decal_radar_scope', (ctx, w, h) => {
        ctx.fillStyle = '#091A16';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E5B48';
        ctx.lineWidth = 3;
        const cx = w * 0.36;
        const cy = h * 0.52;
        const rad = h * 0.36;
        for (const f of [0.33, 0.66, 1.0]) {
            ctx.beginPath();
            ctx.arc(cx, cy, rad * f, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(cx - rad, cy);
        ctx.lineTo(cx + rad, cy);
        ctx.moveTo(cx, cy - rad);
        ctx.lineTo(cx, cy + rad);
        ctx.stroke();
        ctx.fillStyle = 'rgba(0, 229, 170, 0.28)';
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, rad, -0.75, -0.15);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#00FFAA';
        for (const [bx, by] of [[cx + rad * 0.42, cy - rad * 0.36], [cx - rad * 0.28, cy + rad * 0.52], [cx + rad * 0.62, cy + rad * 0.18]]) {
            ctx.beginPath();
            ctx.arc(bx, by, 6, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = '#7CFFD4';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('AN/TPQ-74', w * 0.68, h * 0.24, w * 0.28);
        ctx.font = '20px monospace';
        ctx.fillText('LOCK: 03', w * 0.68, h * 0.42, w * 0.28);
        ctx.fillText('RPM : 12', w * 0.68, h * 0.58, w * 0.28);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillText('RF ACTIVE', w * 0.68, h * 0.78, w * 0.28);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.24, metalness: 0.05,
        dayEmissive: '#1FD99A', dayEmissiveIntensity: 0.35,
        nightEmissive: '#00FFAA', nightEmissiveIntensity: 1.25, nightUseAccent: false
    });

    const decalStencil = makeCanvasDecal('decal_unit_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#D89B2B';
        ctx.fillRect(16, 18, w - 32, 20);
        ctx.fillStyle = '#1C2024';
        for (let i = 0; i < 10; i++) {
            ctx.beginPath();
            ctx.moveTo(22 + i * 48, 18);
            ctx.lineTo(44 + i * 48, 18);
            ctx.lineTo(32 + i * 48, 38);
            ctx.lineTo(10 + i * 48, 38);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = pal.stencil;
        ctx.font = 'bold 54px monospace';
        ctx.fillText('RADAR-04', 24, 110, w - 48);
        ctx.font = 'bold 28px monospace';
        ctx.fillText('CAUTION: RF HAZARD', 24, 158, w - 48);
    }, { width: 512, height: 192, transparent: true, roughness: 0.72, metalness: 0.05 });

    const decalArrayFace = makeCanvasDecal('decal_aesa_grid', (ctx, w, h) => {
        ctx.fillStyle = '#2B3136';
        ctx.fillRect(0, 0, w, h);
        const cols = 12;
        const rows = 8;
        const padX = 28;
        const padY = 24;
        const cw = (w - padX * 2) / cols;
        const ch = (h - padY * 2) / rows;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                ctx.fillStyle = (r + c) % 2 === 0 ? '#4B545C' : '#3E464E';
                ctx.fillRect(padX + c * cw + 3, padY + r * ch + 3, cw - 6, ch - 6);
                ctx.fillStyle = '#7F8C96';
                ctx.fillRect(padX + c * cw + cw * 0.38, padY + r * ch + ch * 0.38, cw * 0.24, ch * 0.24);
            }
        }
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(12, 12, w - 24, h - 24);
    }, { width: 512, height: 320, transparent: false, roughness: 0.42, metalness: 0.32 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_radar_armor) matByName.mat_radar_armor.color.set(p.armor);
        if (matByName.mat_radar_dish) matByName.mat_radar_dish.color.set(p.dish);
        if (matByName.mat_radar_trim) matByName.mat_radar_trim.color.set(p.trim);
        if (matByName.mat_radar_rim) matByName.mat_radar_rim.color.set(p.rim);
        if (matByName.mat_radar_jerry) matByName.mat_radar_jerry.color.set(p.jerry);
        if (matByName.mat_radar_beacon) {
            matByName.mat_radar_beacon.color.set(bx);
            setDayEmissive(matByName.mat_radar_beacon, bx, 0.28);
            setNightEmissive(matByName.mat_radar_beacon, bx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.deckY,
        hoodSlopeDrop: 0.06 * S,
        trunkSlopeDrop: 0.06 * S,
        hoodLength: 0.36 * S,
        trunkLength: 0.36 * S,
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.062 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.062 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassisMesh = markNamedPart(makeMesh('trailer_lower_chassis', chassisGeo, matArmor));
    chassisPivot.add(lowerChassisMesh);
    chassisGeo.dispose();

    const deckPlate = makeMesh('trailer_deck_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.07 * S, L.length * 0.94, 0.016 * S, 2, 2.4)), matTrim);
    deckPlate.position.set(0, L.deckY + 0.025 * S, 0);
    chassisPivot.add(deckPlate);

    const frontBumper = makeMesh('front_bumper_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.16 * S, 0.16 * S, 0.02 * S, 2, 2.4)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.15 * S, L.length * 0.5 + 0.02 * S);
    const rearBumper = makeMesh('rear_bumper_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.18 * S, 0.18 * S, 0.02 * S, 2, 2.4)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.15 * S, -L.length * 0.5 - 0.02 * S);
    chassisPivot.add(frontBumper, rearBumper);

    const hitchZ = L.length * 0.5 + L.tongueLen;
    const hitchY = L.groundClearance + 0.14 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`tow_beam_${tag}`, [sgn * 0.56 * S, hitchY, L.length * 0.5 - 0.08 * S], [sgn * 0.08 * S, hitchY, hitchZ - 0.08 * S], [0.055 * S, 0.048 * S], matTrim, { parent: chassisPivot, embed: 0.02 * S });
    }
    makeStrutBetween('tow_crossbrace', [-0.32 * S, hitchY, L.length * 0.5 + L.tongueLen * 0.45], [0.32 * S, hitchY, L.length * 0.5 + L.tongueLen * 0.45], 0.036 * S, matTrim, { parent: chassisPivot, embed: 0.018 * S });

    const couplerBlock = makeMesh('tow_coupler_block', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.14 * S, 0.24 * S, 0.02 * S, 2, 2.4)), matTrim);
    couplerBlock.position.set(0, hitchY, hitchZ - 0.06 * S);
    const lunetteGeo = new THREE.TorusGeometry(0.082 * S, 0.024 * S, 8, 16);
    lunetteGeo.rotateX(Math.PI * 0.5);
    const lunetteRing = makeMesh('tow_lunette_ring', lunetteGeo, matChrome);
    lunetteRing.position.set(0, hitchY, hitchZ + 0.08 * S);
    lunetteGeo.dispose();
    chassisPivot.add(couplerBlock, lunetteRing);

    const jockeyZ = L.length * 0.5 + L.tongueLen * 0.45;
    const jockeyDrop = deployAmount * 0.22 * S;
    const jockeySleeve = makeMesh('jockey_jack_sleeve', makeRoundedBox(0.095 * S, 0.36 * S, 0.095 * S, 0.014 * S, 2, 2.4), matTrim);
    jockeySleeve.position.set(0, hitchY + 0.06 * S, jockeyZ);
    const jockeyLeg = makeMesh('jockey_jack_leg', makeRoundedBox(0.064 * S, 0.32 * S, 0.064 * S, 0.01 * S, 2, 2.4), matChrome);
    jockeyLeg.position.set(0, hitchY - 0.08 * S - jockeyDrop, jockeyZ);
    const jockeyFoot = makeMesh('jockey_jack_foot', makeRoundedBox(0.18 * S, 0.035 * S, 0.18 * S, 0.008 * S, 1, 2.5), matTrim);
    jockeyFoot.position.set(0, hitchY - 0.24 * S - jockeyDrop, jockeyZ);
    chassisPivot.add(jockeySleeve, jockeyLeg, jockeyFoot);

    const shelterMesh = markNamedPart(makeMesh(
        'electronics_shelter',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shelterW, L.shelterH, L.shelterD, 0.036 * S, 2, 2.3)),
        matArmor
    ));
    shelterMesh.position.set(0, L.deckY + L.shelterH * 0.5 + 0.04 * S, L.shelterZ);
    chassisPivot.add(shelterMesh);

    const shelterTopY = L.deckY + L.shelterH + 0.04 * S;
    const acUnit = makeMesh('shelter_ac_unit', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.18 * S, 0.48 * S, 0.024 * S, 2, 2.4)), matTrim);
    acUnit.position.set(-0.24 * S, shelterTopY + 0.08 * S, L.shelterZ);
    const acVent = makeMesh('shelter_ac_vent', makeRecessedPanel(0.46 * S, 0.04 * S, 0.34 * S, 0.025 * S, 0.02 * S, 0.006 * S, { upAxis: '+y' }), matRotary);
    acVent.position.set(-0.24 * S, shelterTopY + 0.17 * S, L.shelterZ);
    chassisPivot.add(acUnit, acVent);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const louver = makeMesh(`shelter_louver_${tag}`, makeRecessedPanel(0.06 * S, 0.34 * S, 0.48 * S, 0.028 * S, 0.032 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        louver.position.set(sgn * (L.shelterW * 0.5 + 0.012 * S), L.deckY + L.shelterH * 0.54 + 0.04 * S, L.shelterZ);
        chassisPivot.add(louver);
    }

    const consoleBezel = makeMesh('operator_console_bezel', makeRecessedPanel(0.54 * S, 0.32 * S, 0.07 * S, 0.028 * S, 0.036 * S, 0.008 * S, { upAxis: '+z' }), matTrim);
    consoleBezel.position.set(0.32 * S, L.deckY + L.shelterH * 0.56 + 0.04 * S, L.shelterZ + L.shelterD * 0.5 + 0.015 * S);
    const consoleVisor = makeMesh('operator_console_hood', makeRoundedBox(0.56 * S, 0.032 * S, 0.14 * S, 0.008 * S, 1, 2.5), matTrim);
    consoleVisor.position.set(0.32 * S, L.deckY + L.shelterH * 0.56 + 0.21 * S, L.shelterZ + L.shelterD * 0.5 + 0.06 * S);
    const consoleGlass = makeMesh('operator_console_glass', makeRoundedBox(0.46 * S, 0.24 * S, 0.016 * S, 0.004 * S, 1, 2.5), matGlass, false);
    consoleGlass.position.set(0.32 * S, L.deckY + L.shelterH * 0.56 + 0.04 * S, L.shelterZ + L.shelterD * 0.5 + 0.048 * S);
    chassisPivot.add(consoleBezel, consoleVisor, consoleGlass);
    mountSurfaceDecal('decal_operator_scope', consoleBezel, decalScreen, [0.46 * S, 0.24 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.024 * S, parent: chassisPivot
    });

    const antBase = makeMesh('comms_antenna_base', makeLatheProfile([[0, 0], [0.065 * S, 0], [0.055 * S, 0.10 * S], [0.032 * S, 0.14 * S], [0, 0.14 * S]], 10), matTrim);
    antBase.position.set(L.shelterW * 0.44, shelterTopY - 0.01 * S, L.shelterZ + L.shelterD * 0.36);
    const antMast = makeMesh('comms_antenna_whip', makeLatheProfile([[0, 0], [0.02 * S, 0], [0.012 * S, 0.72 * S], [0.006 * S, 1.38 * S], [0, 1.40 * S]], 8), matChrome);
    antMast.position.set(L.shelterW * 0.44, shelterTopY + 0.12 * S, L.shelterZ + L.shelterD * 0.36);
    chassisPivot.add(antBase, antMast);

    for (let i = 0; i < 2; i++) {
        const jCan = makeMesh(`fuel_jerrycan_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.36 * S, 0.28 * S, 0.024 * S, 2, 2.4)), matJerry);
        jCan.position.set(-L.width * 0.39, L.deckY + 0.22 * S, L.shelterZ - L.shelterD * 0.5 - 0.22 * S - i * 0.32 * S);
        chassisPivot.add(jCan);
    }
    const reelHubGeo = makeLatheProfile([[0, -0.14 * S], [0.22 * S, -0.14 * S], [0.22 * S, -0.11 * S], [0.12 * S, -0.11 * S], [0.12 * S, 0.11 * S], [0.22 * S, 0.11 * S], [0.22 * S, 0.14 * S], [0, 0.14 * S]], 14);
    reelHubGeo.rotateZ(Math.PI * 0.5);
    const cableReel = makeMesh('side_cable_reel', reelHubGeo, matTrim);
    cableReel.position.set(L.width * 0.39, L.deckY + 0.24 * S, L.shelterZ - L.shelterD * 0.5 - 0.34 * S);
    reelHubGeo.dispose();
    chassisPivot.add(cableReel);

    mountSurfaceDecal('decal_hull_l', lowerChassisMesh, decalStencil, [0.76 * S, 0.28 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0.0, 0.08 * S], parent: chassisPivot
    });
    mountSurfaceDecal('decal_hull_r', lowerChassisMesh, decalStencil, [0.76 * S, 0.28 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, offsetUV: [0.0, 0.08 * S], parent: chassisPivot
    });

    const pedBaseGeo = makeLatheProfile([
        [0, 0],
        [L.rPedestal * 1.18, 0],
        [L.rPedestal * 1.16, 0.12 * S],
        [L.rPedestal * 0.96, 0.20 * S],
        [L.rPedestal * 0.84, L.pedestalH - 0.10 * S],
        [L.rPedestal * 0.94, L.pedestalH - 0.06 * S],
        [L.rPedestal * 0.94, L.pedestalH + 0.02 * S],
        [0, L.pedestalH + 0.02 * S]
    ], 8);
    const pedBaseMesh = markNamedPart(makeMesh('radar_pedestal_base', pedBaseGeo, matArmor));
    pedBaseMesh.position.set(0, L.deckY + 0.02 * S, L.turretZ);
    pedBaseGeo.dispose();
    chassisPivot.add(pedBaseMesh);

    const slewRingGeo = makeLatheProfile([
        [0, 0], [L.rPedestal * 0.98, 0], [L.rPedestal * 0.98, 0.09 * S], [L.rPedestal * 0.88, 0.11 * S], [0, 0.11 * S]
    ], 16);
    const slewRing = makeMesh('radar_slew_ring', slewRingGeo, matRotary);
    slewRing.position.set(0, L.deckY + L.pedestalH - 0.02 * S, L.turretZ);
    slewRingGeo.dispose();
    chassisPivot.add(slewRing);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `power_conduit_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.24 * S, L.deckY + 0.24 * S, L.shelterZ - L.shelterD * 0.45],
            [sgn * 0.26 * S, L.deckY + 0.24 * S, L.turretZ + L.rPedestal * 0.72],
            0.032 * S,
            matTrim,
            { parent: chassisPivot, embed: 0.02 * S }
        );
    }

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.turretY, L.turretZ], {
        role: 'radar_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y' }
    }));

    const rotaryDrumGeo = makeLatheProfile([
        [0, -0.02 * S], [L.rPedestal * 0.86, -0.02 * S], [L.rPedestal * 0.84, 0.20 * S], [L.rPedestal * 0.72, 0.24 * S], [0, 0.24 * S]
    ], 14);
    const rotaryDrum = makeMesh('radar_turntable_drum', rotaryDrumGeo, matRotary);
    rotaryDrumGeo.dispose();
    turretPivot.add(rotaryDrum);

    const yokeBase = makeMesh('radar_yoke_deck', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.16 * S, 0.64 * S, 0.024 * S, 2, 2.4)), matArmor);
    yokeBase.position.set(0, 0.22 * S, 0);
    turretPivot.add(yokeBase);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`radar_trunnion_cheek_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.yokeH * 0.78, 0.30 * S, 0.02 * S, 2, 2.4)), matArmor);
        cheek.position.set(sgn * 0.31 * S, 0.24 * S + L.yokeH * 0.36, 0);
        const cap = makeMesh(`radar_trunnion_cap_${tag}`, makeRoundedBox(0.15 * S, 0.13 * S, 0.13 * S, 0.022 * S, 2, 2.4), matTrim);
        cap.position.set(sgn * 0.31 * S, L.yokeH, 0);
        turretPivot.add(cheek, cap);
    }

    const counterWeight = makeMesh('radar_counterweight', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.22 * S, 0.24 * S, 0.022 * S, 2, 2.4)), matTrim);
    counterWeight.position.set(0, 0.24 * S, -0.34 * S);
    const beaconBase = makeMesh('radar_beacon_base', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.062 * S, 0.06 * S], [0, 0.06 * S]], 10), matTrim);
    beaconBase.position.set(0.18 * S, 0.34 * S, -0.34 * S);
    const beaconDome = makeMesh('radar_beacon_dome', makeLatheProfile([[0, 0], [0.056 * S, 0], [0.054 * S, 0.075 * S], [0.036 * S, 0.11 * S], [0, 0.118 * S]], 10), matBeacon, false);
    beaconDome.position.set(0.18 * S, 0.39 * S, -0.34 * S);
    turretPivot.add(counterWeight, beaconBase, beaconDome);

    const radarPitchPivot = markNamedPart(mountPivotAtLocal('radar_pitch_pivot', turretPivot, [0, L.yokeH, 0], {
        role: 'radar_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-48, 12] }
    }));

    const pitchRestRad = -(0.12 + deployAmount * 0.44);
    const radarPitchOffset = makeOffsetGroup(radarPitchPivot, 'radar_pitch_offset', { rot: [pitchRestRad, 0, 0], pos: [0, 0, 0] });

    const trunnionAxle = makeMesh('radar_trunnion_axle', makeRoundedBox(0.56 * S, 0.12 * S, 0.12 * S, 0.02 * S, 2, 2.4), matTrim);
    radarPitchOffset.add(trunnionAxle);

    buildTelescopingPiston(
        'radar_elev_piston',
        turretPivot,
        [0, 0.26 * S, -0.22 * S],
        radarPitchOffset,
        [0, -0.18 * S, -0.22 * S],
        [0.032 * S, 0.020 * S],
        { cylinder: matTrim, rod: matChrome },
        { maxStrokeRatio: 2.1 }
    );

    if (radarStyle === 'parabolic_mesh') {
        const dishGroup = makeGroup('parabolic_dish_assembly');
        const dishPts = [];
        const steps = 10;
        const dishDepth = 0.24 * S;
        for (let i = 0; i <= steps; i++) {
            const u = i / steps;
            dishPts.push([u * L.rDish, u * u * dishDepth]);
        }
        for (let i = steps; i >= 0; i--) {
            const u = i / steps;
            dishPts.push([u * L.rDish * 0.99, u * u * dishDepth - 0.032 * S]);
        }
        const dishGeo = makeLatheProfile(dishPts, 20);
        dishGeo.rotateX(Math.PI * 0.5);
        const dishMesh = markNamedPart(makeMesh('radar_parabolic_dish', dishGeo, matDish));
        dishMesh.position.set(0, 0.14 * S, 0.06 * S);
        dishGeo.dispose();
        dishGroup.add(dishMesh);

        const rimGeo = new THREE.TorusGeometry(L.rDish, 0.032 * S, 8, 22);
        const rimMesh = makeMesh('radar_dish_rim', rimGeo, matTrim);
        rimMesh.position.set(0, 0.14 * S, 0.06 * S + dishDepth);
        rimGeo.dispose();
        dishGroup.add(rimMesh);

        const backHub = makeMesh('radar_dish_hub', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.34 * S, 0.22 * S, 0.028 * S, 2, 2.4)), matArmor);
        backHub.position.set(0, 0.10 * S, -0.06 * S);
        dishGroup.add(backHub);

        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            makeStrutBetween(
                `dish_back_rib_${i + 1}`,
                [0, 0.12 * S, -0.08 * S],
                [Math.cos(ang) * L.rDish * 0.84, 0.14 * S + Math.sin(ang) * L.rDish * 0.84, 0.06 * S + dishDepth * 0.68],
                0.024 * S,
                matTrim,
                { parent: dishGroup, embed: 0.015 * S }
            );
        }

        const feedZ = 0.06 * S + dishDepth + 0.42 * S;
        const feedHornGeo = makeLatheProfile([
            [0, -0.06 * S], [0.062 * S, -0.06 * S], [0.072 * S, 0.04 * S], [0.045 * S, 0.12 * S], [0, 0.13 * S]
        ], 12);
        feedHornGeo.rotateX(Math.PI * 0.5);
        const feedHorn = makeMesh('radar_feed_horn', feedHornGeo, matChrome);
        feedHorn.position.set(0, 0.14 * S, feedZ);
        feedHornGeo.dispose();
        dishGroup.add(feedHorn);

        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3 + Math.PI * 0.5;
            makeStrutBetween(
                `feed_tripod_${i + 1}`,
                [Math.cos(ang) * L.rDish * 0.86, 0.14 * S + Math.sin(ang) * L.rDish * 0.86, 0.06 * S + dishDepth * 0.85],
                [0, 0.14 * S, feedZ],
                0.016 * S,
                matChrome,
                { parent: dishGroup, embed: 0.014 * S }
            );
        }

        const iffBar = makeMesh('radar_iff_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.075 * S, 0.095 * S, 0.016 * S, 2, 2.4)), matTrim);
        iffBar.position.set(0, 0.14 * S + L.rDish + 0.10 * S, 0.06 * S + dishDepth * 0.72);
        makeStrutBetween('iff_post_l', [-0.26 * S, 0.14 * S + L.rDish - 0.04 * S, 0.06 * S + dishDepth * 0.72], [-0.26 * S, 0.14 * S + L.rDish + 0.09 * S, 0.06 * S + dishDepth * 0.72], 0.018 * S, matTrim, { parent: dishGroup });
        makeStrutBetween('iff_post_r', [0.26 * S, 0.14 * S + L.rDish - 0.04 * S, 0.06 * S + dishDepth * 0.72], [0.26 * S, 0.14 * S + L.rDish + 0.09 * S, 0.06 * S + dishDepth * 0.72], 0.018 * S, matTrim, { parent: dishGroup });
        dishGroup.add(iffBar);
        radarPitchOffset.add(dishGroup);
    } else {
        const arrayGroup = makeGroup('aesa_array_assembly');
        const aw = 0.74 * S;
        const ah = 0.48 * S;
        const ch = 0.14 * S;
        const octPts = [
            [-aw + ch, -ah], [aw - ch, -ah], [aw, -ah + ch], [aw, ah - ch],
            [aw - ch, ah], [-aw + ch, ah], [-aw, ah - ch], [-aw, -ah + ch]
        ];
        const aesaBodyGeo = makeBeveledExtrude(octPts, 0.22 * S, 0.024 * S, { axis: 'z', bevelSegments: 2 });
        const aesaBody = markNamedPart(makeMesh('radar_aesa_housing', aesaBodyGeo, matArmor));
        aesaBody.position.set(0, 0.16 * S, 0.02 * S);
        aesaBodyGeo.dispose();
        arrayGroup.add(aesaBody);

        const aesaFace = makeMesh('radar_aesa_face', makeRecessedPanel(1.24 * S, 0.76 * S, 0.06 * S, 0.036 * S, 0.024 * S, 0.008 * S, { upAxis: '+z' }), matDish);
        aesaFace.position.set(0, 0.16 * S, 0.13 * S);
        arrayGroup.add(aesaFace);
        mountSurfaceDecal('decal_aesa_cells', aesaFace, decalArrayFace, [1.14 * S, 0.66 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.018 * S, parent: arrayGroup
        });

        for (let i = -2; i <= 2; i++) {
            const fin = makeMesh(`aesa_heatsink_${i + 3}`, makeRoundedBox(0.06 * S, 0.68 * S, 0.16 * S, 0.01 * S, 1, 2.5), matTrim);
            fin.position.set(i * 0.24 * S, 0.16 * S, -0.14 * S);
            arrayGroup.add(fin);
        }

        const iffTop = makeMesh('aesa_iff_top', bakeConvexEdgeHighlight(makeRoundedBox(1.12 * S, 0.08 * S, 0.10 * S, 0.016 * S, 2, 2.4)), matTrim);
        iffTop.position.set(0, 0.16 * S + ah + 0.10 * S, 0.05 * S);
        makeStrutBetween('aesa_iff_l', [-0.36 * S, 0.16 * S + ah - 0.02 * S, 0.05 * S], [-0.36 * S, 0.16 * S + ah + 0.09 * S, 0.05 * S], 0.02 * S, matTrim, { parent: arrayGroup });
        makeStrutBetween('aesa_iff_r', [0.36 * S, 0.16 * S + ah - 0.02 * S, 0.05 * S], [0.36 * S, 0.16 * S + ah + 0.09 * S, 0.05 * S], 0.02 * S, matTrim, { parent: arrayGroup });
        arrayGroup.add(iffTop);

        for (const sgn of [-1, 1]) {
            const wg = makeMesh(`aesa_waveguide_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.10 * S, 0.28 * S, 0.18 * S, 0.016 * S, 2, 2.4), matRotary);
            wg.position.set(sgn * (aw + 0.03 * S), 0.16 * S, -0.02 * S);
            arrayGroup.add(wg);
        }
        radarPitchOffset.add(arrayGroup);
    }

    const outriggerZList = [['f', L.length * 0.5 - 0.24 * S], ['r', -L.length * 0.5 + 0.24 * S]];
    const outriggerSwing = 0.28 + deployAmount * 0.62;
    for (const [endTag, oz] of outriggerZList) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const house = makeMesh(`outrigger_housing_${endTag}${side}`, makeRoundedBox(0.16 * S, 0.18 * S, 0.18 * S, 0.02 * S, 2, 2.4), matTrim);
            house.position.set(sgn * (L.width * 0.5 + 0.02 * S), L.groundClearance + 0.16 * S, oz);
            chassisPivot.add(house);

            const oPivot = mountPivotAtLocal(`outrigger_${endTag}${side}_pivot`, chassisPivot, [sgn * (L.width * 0.5 + 0.04 * S), L.groundClearance + 0.16 * S, oz], {
                role: 'stabilizer_outrigger',
                axes: ['z'],
                limitsDeg: { z: sgn > 0 ? [-70, 10] : [-10, 70] }
            });
            const oOff = makeOffsetGroup(oPivot, `outrigger_${endTag}${side}_offset`, { rot: [0, 0, sgn * outriggerSwing], pos: [0, 0, 0] });
            const leg = makeMesh(`outrigger_leg_${endTag}${side}`, makeRoundedBox(0.08 * S, 0.54 * S, 0.08 * S, 0.014 * S, 2, 2.4), matArmor);
            leg.position.set(0, -0.25 * S, 0);
            const pad = makeMesh(`outrigger_pad_${endTag}${side}`, makeRoundedBox(0.22 * S, 0.045 * S, 0.22 * S, 0.01 * S, 1, 2.5), matTrim);
            pad.position.set(0, -0.52 * S, 0);
            oOff.add(leg, pad);
        }
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.12 * S, 0.06 * S, 0.02 * S, 0.028 * S, 0.006 * S, { upAxis: '-z' }), matTrim);
        tlBezel.position.set(sgn * 0.68 * S, L.groundClearance + 0.16 * S, -L.length * 0.5 - 0.09 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.22 * S, 0.07 * S, 0.022 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.68 * S, L.groundClearance + 0.16 * S, -L.length * 0.5 - 0.11 * S);
        const fmLens = makeMesh(`front_marker_${tag}`, makeRoundedBox(0.14 * S, 0.06 * S, 0.024 * S, 0.008 * S, 1, 2.6), matBeacon, false);
        fmLens.position.set(sgn * 0.78 * S, L.groundClearance + 0.16 * S, L.length * 0.5 + 0.10 * S);
        const mudflap = makeMesh(`rear_mudflap_${tag}`, makeRoundedBox(L.tireW * 1.05, 0.28 * S, 0.028 * S, 0.006 * S, 1, 2.5), matTrim);
        mudflap.position.set(sgn * L.trackHalfW, L.groundClearance - 0.06 * S, L.rearAxleZ - L.rWheel - 0.10 * S);
        chassisPivot.add(tlBezel, tlLens, fmLens, mudflap);
    }

    for (let i = 0; i < 3; i++) {
        const rung = makeMesh(`rear_step_rung_${i + 1}`, makeRoundedBox(0.38 * S, 0.036 * S, 0.08 * S, 0.008 * S, 1, 2.5), matTrim);
        rung.position.set(0, L.groundClearance + 0.16 * S + i * 0.24 * S, -L.length * 0.5 - 0.10 * S);
        chassisPivot.add(rung);
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.058 * S, 0.042 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos] of [['f', L.frontAxleZ], ['r', L.rearAxleZ]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.052 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.rWheel, zPos);
            const spring = makeMesh(`leaf_spring_${axleTag}${side}`, makeRoundedBox(0.08 * S, 0.06 * S, 0.52 * S, 0.01 * S, 1, 2.5), matTrim);
            spring.position.set(sgn * (L.trackHalfW - 0.24 * S), L.rWheel + 0.08 * S, zPos);
            chassisPivot.add(flare, spring);

            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, [0.32 * S, 0, L.shelterZ + L.shelterD * 0.5 + 0.42 * S], [0, Math.PI, 0], { accepts: ['character_driver'] });
    addSocket('tow_hitch', chassisPivot, [0, hitchY, hitchZ + 0.14 * S], [0, 0, 0], { accepts: ['prop_small'], provides: 'prop_small' });
    addSocket('power_port', chassisPivot, [-L.shelterW * 0.5 - 0.05 * S, L.deckY + 0.24 * S, L.shelterZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('radar_fx', radarPitchOffset, [0, 0.14 * S, 0.52 * S], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([lowerChassisMesh, shelterMesh], { name: 'col_trailer_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_tow_tongue', type: 'box', parentNode: chassisPivot,
        center: [0, hitchY, L.length * 0.5 + L.tongueLen * 0.5],
        halfExtents: [0.46 * S, 0.16 * S, L.tongueLen * 0.56],
        layer: 'vehicle'
    });
    addAutoCollider(radarPitchOffset, { name: 'col_radar_array', type: 'box', parentNode: radarPitchPivot, layer: 'vehicle' });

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
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}