// Asset: cannon_limber_cart | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Two-wheeled horse-drawn artillery ammunition limber cart with 10-spoke iron-shod wheels,
// hinged hollow ammo chest, forward draft pole with splinter bar, rear pintle hook, and field gear.

export const meta = {
    id: 'cannon_limber_cart',
    name: 'Cannon Limber Cart',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_container', 'tow_hitch'],
    sceneTags: ['artillery', 'limber', 'cart', 'cannon_support', 'military', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'field_olive', options: ['field_olive', 'imperial_oak', 'ironclad_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        draftLength: { type: 'number', group: 'proportion', default: 2.15, min: 1.75, max: 2.55, step: 0.2 },
        hasFieldGear: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Field Olive Limber', values: { colorway: 'field_olive', accentColor: '', draftLength: 2.15, hasFieldGear: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Oak Scout', values: { colorway: 'imperial_oak', accentColor: '', draftLength: 1.75, hasFieldGear: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Battery Open', values: { colorway: 'field_olive', accentColor: '', draftLength: 2.55, hasFieldGear: true, openAmount: 0.85, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Watch Lantern', values: { colorway: 'ironclad_slate', accentColor: '#FF9E2C', draftLength: 2.15, hasFieldGear: true, openAmount: 0.0, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Imperial Oak Open', values: { colorway: 'imperial_oak', accentColor: '#C93B4B', draftLength: 2.35, hasFieldGear: false, openAmount: 0.65, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['field_brass_cannon', 'artillery_caisson_wagon', 'gunpowder_barrel_stack', 'artillery_crew_gunner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['field_olive', 'imperial_oak', 'ironclad_slate'], 'field_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const draftLength = clamp(options.draftLength, 1.75, 2.55, 2.15);
    const hasFieldGear = options.hasFieldGear !== undefined ? Boolean(options.hasFieldGear) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, draftLength, hasFieldGear, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        field_olive: {
            wood: '#5A6E46', woodTrim: '#6E4726', iron: '#3A414A', brass: '#D4A24C',
            copper: '#9E6240', leather: '#5A3A22', canvas: '#DDD0B4', glow: '#FF9E2C', stripe: '#D4A24C'
        },
        imperial_oak: {
            wood: '#9C6B3F', woodTrim: '#5C3A1E', iron: '#343A44', brass: '#E2B454',
            copper: '#B56E45', leather: '#4D2E1B', canvas: '#E8DEC8', glow: '#FFB347', stripe: '#C93B4B'
        },
        ironclad_slate: {
            wood: '#4A5360', woodTrim: '#323842', iron: '#2B3038', brass: '#C49A52',
            copper: '#7D6A58', leather: '#3E2B20', canvas: '#CFD6DE', glow: '#00E5FF', stripe: '#B8C4D0'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.field_olive;
    const glowHex = resolveHex(accentColor, pal.glow);
    const stripeHex = resolveHex(accentColor, pal.stripe);

    const L = strictLayout({
        S,
        rWheel: 0.64 * S,
        tireW: 0.11 * S,
        felloeThick: 0.072 * S,
        trackHalfW: 0.82 * S,
        axleY: 0.64 * S,
        axleZ: 0.0,
        axleBedW: 1.38 * S,
        axleBedH: 0.14 * S,
        axleBedD: 0.16 * S,
        chestW: 1.16 * S,
        chestH: 0.48 * S,
        chestD: 0.64 * S,
        chestZ: -0.02 * S,
        chestBotY: 0.78 * S,
        chestTopY: 1.26 * S,
        lidH: 0.075 * S,
        houndY: 0.74 * S,
        splinterZ: 0.76 * S,
        splinterW: 1.54 * S,
        footboardZ: 0.56 * S,
        pintleZ: -0.54 * S,
        draftLen: draftLength * S,
        draftTipZ: 0.44 * S + draftLength * S,
        rHub: 0.115 * S,
        rSpoke: 0.024 * S,
        rBall: 0.078 * S
    });

    const matWood = makeMat('mat_limber_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matWoodTrim = makeMat('mat_limber_wood_trim', 'secondary_trim', {
        color: pal.woodTrim, roughness: 0.76, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matIron = makeMat('mat_limber_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_limber_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCopper = makeMat('mat_limber_copper', 'primary_surface', {
        color: pal.copper, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.82
    });
    const matLeather = makeMat('mat_limber_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.03,
        microTexture: true, microKind: 'leather'
    });
    const matCanvas = makeMat('mat_limber_canvas', 'cloth_accent', {
        color: pal.canvas, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matWheelWood = makeMat('mat_wheel_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03,
        microTexture: true, microKind: 'wood', aoAxis: 'radial_x'
    });
    const matWheelIron = makeMat('mat_wheel_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86,
        aoAxis: 'radial_x'
    });
    const matHubWood = makeMat('mat_hub_wood', 'wood_natural', {
        color: pal.woodTrim, roughness: 0.74, metalness: 0.03,
        microTexture: true, microKind: 'wood', aoAxis: 'radial_y'
    });
    const matHubBrass = makeMat('mat_hub_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#E6F4FA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    const decalBatteryMat = makeCanvasDecal('decal_battery_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = stripeHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.lineWidth = 4;
        ctx.strokeRect(34, 34, w - 68, h - 68);

        ctx.save();
        ctx.translate(w * 0.5, h * 0.42);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 14;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-78, -32);
        ctx.lineTo(78, 32);
        ctx.moveTo(78, -32);
        ctx.lineTo(-78, 32);
        ctx.stroke();
        ctx.fillStyle = stripeHex;
        ctx.beginPath();
        ctx.arc(0, 0, 18, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('3RD BTY · NO. 04', w * 0.5, h * 0.78, w - 84);
    }, { width: 512, height: 256, roughness: 0.78, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.field_olive;
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_limber_wood) matByName.mat_limber_wood.color.set(p.wood);
        if (matByName.mat_limber_wood_trim) matByName.mat_limber_wood_trim.color.set(p.woodTrim);
        if (matByName.mat_limber_iron) matByName.mat_limber_iron.color.set(p.iron);
        if (matByName.mat_limber_brass) matByName.mat_limber_brass.color.set(p.brass);
        if (matByName.mat_limber_copper) matByName.mat_limber_copper.color.set(p.copper);
        if (matByName.mat_limber_leather) matByName.mat_limber_leather.color.set(p.leather);
        if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.wood);
        if (matByName.mat_wheel_iron) matByName.mat_wheel_iron.color.set(p.iron);
        if (matByName.mat_hub_wood) matByName.mat_hub_wood.color.set(p.woodTrim);
        if (matByName.mat_hub_brass) matByName.mat_hub_brass.color.set(p.brass);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(gx);
            setDayEmissive(matByName.mat_lantern_glow, gx, 0.22);
            setNightEmissive(matByName.mat_lantern_glow, gx, 1.85);
        }
    });

    // ---- 1. Single-Root Kinematic Chassis Pivot ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-6, 6] }
    }));

    // Axletree wooden bed + forged iron axle shaft & clamping bands
    const axleBed = markNamedPart(makeMesh(
        'axletree_bed',
        bakeConvexEdgeHighlight(makeRoundedBox(L.axleBedW, L.axleBedH, L.axleBedD, 0.022 * S, 2, 2.4)),
        matWood
    ));
    axleBed.position.set(0, L.axleY, L.axleZ);
    chassisPivot.add(axleBed);

    makeStrutBetween('axle_iron_shaft', [-L.trackHalfW - 0.04 * S, L.axleY, L.axleZ], [L.trackHalfW + 0.04 * S, L.axleY, L.axleZ], 0.042 * S, matIron, {
        parent: chassisPivot, radialSeg: lodSeg(12, 8)
    });

    for (const [i, xOff] of [-0.52 * S, -0.18 * S, 0.18 * S, 0.52 * S].entries()) {
        const band = makeMesh(
            `axle_clamp_band_${i + 1}`,
            makeRoundedBox(0.055 * S, L.axleBedH + 0.022 * S, L.axleBedD + 0.022 * S, 0.008 * S, 1, 2.5),
            matIron
        );
        band.position.set(xOff, L.axleY, L.axleZ);
        chassisPivot.add(band);
    }

    // Longitudinal hounds (futchels) supporting chest, footboard, and draft pole
    const centerHound = makeMesh(
        'center_hound_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.11 * S, 1.30 * S, 0.018 * S, 2, 2.4)),
        matWoodTrim
    );
    centerHound.position.set(0, L.houndY, 0.11 * S);
    chassisPivot.add(centerHound);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hound = makeMesh(
            `side_hound_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.10 * S, 1.24 * S, 0.016 * S, 2, 2.4)),
            matWood
        );
        hound.position.set(sgn * 0.44 * S, L.houndY, 0.12 * S);
        hound.rotation.y = -sgn * 0.07;
        chassisPivot.add(hound);

        const kneeBrace = makeStrutBetween(
            `hound_brace_${tag}`,
            [sgn * 0.52 * S, L.axleY + 0.02 * S, 0.02 * S],
            [sgn * 0.40 * S, L.houndY + 0.01 * S, L.splinterZ - 0.04 * S],
            0.026 * S, matIron, { parent: chassisPivot, embed: 0.02 * S }
        );
        chassisPivot.add(kneeBrace);
    }

    // Front footboard & splinter bar (doubletree) with swingletrees and trace hooks
    const footboard = markNamedPart(makeMesh(
        'cannoneer_footboard',
        bakeConvexEdgeHighlight(makeRoundedBox(1.22 * S, 0.045 * S, 0.24 * S, 0.012 * S, 2, 2.4)),
        matWoodTrim
    ));
    footboard.position.set(0, L.houndY + 0.072 * S, L.footboardZ);
    footboard.rotation.x = 0.14;
    chassisPivot.add(footboard);

    const splinterBar = markNamedPart(makeMesh(
        'splinter_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.splinterW, 0.095 * S, 0.11 * S, 0.020 * S, 2, 2.4)),
        matWood
    ));
    splinterBar.position.set(0, L.houndY + 0.015 * S, L.splinterZ);
    chassisPivot.add(splinterBar);

    const hookGeo = makeTaperedTube(
        [[0, 0, -0.02 * S], [0, 0, 0.065 * S], [0, 0.045 * S, 0.082 * S], [0, 0.058 * S, 0.042 * S]],
        [0.015 * S, 0.013 * S, 0.011 * S, 0.009 * S], 10, 6
    );
    for (const [i, xH] of [-0.66 * S, -0.26 * S, 0.26 * S, 0.66 * S].entries()) {
        const hook = makeMesh(`trace_hook_${i + 1}`, hookGeo, matIron);
        hook.position.set(xH, L.houndY + 0.015 * S, L.splinterZ + 0.04 * S);
        chassisPivot.add(hook);
    }
    hookGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const swingle = makeMesh(
            `swingletree_${tag}`,
            makeRoundedBox(0.46 * S, 0.055 * S, 0.062 * S, 0.014 * S, 2, 2.4),
            matWoodTrim
        );
        swingle.position.set(sgn * 0.46 * S, L.houndY + 0.015 * S, L.splinterZ + 0.13 * S);
        chassisPivot.add(swingle);

        const clevis = makeMesh(
            `swingle_clevis_${tag}`,
            new THREE.TorusGeometry(0.036 * S, 0.010 * S, 6, 12),
            matIron
        );
        clevis.rotation.x = Math.PI * 0.5;
        clevis.position.set(sgn * 0.46 * S, L.houndY + 0.015 * S, L.splinterZ + 0.08 * S);
        chassisPivot.add(clevis);
    }

    // Forward Draft Pole (Tongue) + Iron Ferrule + Neck Yoke Ring + Stowed Prop Leg
    const draftPoleGeo = makeTaperedTube(
        [
            [0, L.houndY + 0.01 * S, 0.44 * S],
            [0, L.houndY + 0.015 * S, 0.44 * S + L.draftLen * 0.45],
            [0, L.houndY - 0.03 * S, L.draftTipZ]
        ],
        [0.058 * S, 0.048 * S, 0.036 * S],
        lodSeg(12, 8), lodSeg(10, 6), { profile: 'round' }
    );
    const draftPole = markNamedPart(makeMesh('draft_pole_tongue', draftPoleGeo, matWoodTrim));
    chassisPivot.add(draftPole);

    const poleSocketCollar = makeMesh(
        'pole_socket_collar',
        makeRoundedBox(0.15 * S, 0.125 * S, 0.22 * S, 0.014 * S, 2, 2.5),
        matIron
    );
    poleSocketCollar.position.set(0, L.houndY + 0.012 * S, L.splinterZ + 0.01 * S);
    chassisPivot.add(poleSocketCollar);

    const poleFerruleGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.042 * S, 0.14 * S], [0.034 * S, 0.18 * S], [0, 0.18 * S]
    ], lodSeg(12, 8));
    poleFerruleGeo.rotateX(Math.PI * 0.5);
    const poleFerrule = makeMesh('draft_pole_ferrule', poleFerruleGeo, matBrass);
    poleFerrule.position.set(0, L.houndY - 0.028 * S, L.draftTipZ - 0.12 * S);
    chassisPivot.add(poleFerrule);
    poleFerruleGeo.dispose();

    const yokeRing = makeMesh('pole_yoke_ring', new THREE.TorusGeometry(0.058 * S, 0.012 * S, 6, 14), matIron);
    yokeRing.position.set(0, L.houndY - 0.08 * S, L.draftTipZ - 0.04 * S);
    chassisPivot.add(yokeRing);

    const propLeg = makeStrutBetween(
        'draft_pole_prop_stand',
        [0, L.houndY - 0.01 * S, L.splinterZ + L.draftLen * 0.42],
        [0, 0.025 * S, L.splinterZ + L.draftLen * 0.48],
        [0.024 * S, 0.020 * S], matWoodTrim, { parent: chassisPivot, embedA: 0.025 * S, embedB: 0.0 }
    );
    chassisPivot.add(propLeg);

    const propFoot = makeMesh('prop_stand_shoe', makeRoundedBox(0.095 * S, 0.035 * S, 0.095 * S, 0.008 * S, 1, 2.4), matIron);
    propFoot.position.set(0, 0.018 * S, L.splinterZ + L.draftLen * 0.48);
    chassisPivot.add(propFoot);

    // Rear Pintle Hook Assembly (for hitching field cannon trail)
    const pintlePlate = markNamedPart(makeMesh(
        'pintle_bolster_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.20 * S, 0.10 * S, 0.016 * S, 2, 2.5)),
        matIron
    ));
    pintlePlate.position.set(0, L.axleY + 0.04 * S, L.pintleZ + 0.06 * S);
    chassisPivot.add(pintlePlate);

    const pintleHookGeo = makeTaperedTube(
        [
            [0, L.axleY + 0.02 * S, L.pintleZ + 0.04 * S],
            [0, L.axleY + 0.02 * S, L.pintleZ - 0.08 * S],
            [0, L.axleY + 0.13 * S, L.pintleZ - 0.12 * S],
            [0, L.axleY + 0.21 * S, L.pintleZ - 0.06 * S]
        ],
        [0.034 * S, 0.030 * S, 0.026 * S, 0.018 * S],
        lodSeg(14, 8), lodSeg(8, 6)
    );
    const pintleHook = markNamedPart(makeMesh('rear_pintle_hook', pintleHookGeo, matIron));
    chassisPivot.add(pintleHook);

    const pintleKeyRing = makeMesh('pintle_lock_ring', new THREE.TorusGeometry(0.032 * S, 0.008 * S, 6, 12), matBrass);
    pintleKeyRing.position.set(0.065 * S, L.axleY + 0.16 * S, L.pintleZ - 0.04 * S);
    pintleKeyRing.rotation.y = Math.PI * 0.35;
    chassisPivot.add(pintleKeyRing);

    // ---- 2. Hollow Ammunition Chest + Ordnance Interior + Regimental Decals ----
    const chestBodyGeo = makeRecessedPanel(
        L.chestW, L.chestH, L.chestD,
        0.055 * S, L.chestH - 0.075 * S, 0.014 * S,
        { upAxis: '+y' }
    );
    const chestBody = markNamedPart(makeMesh('ammo_chest_body', chestBodyGeo, matWood));
    chestBody.position.set(0, L.chestBotY + L.chestH * 0.5, L.chestZ);
    chassisPivot.add(chestBody);

    // Chest iron reinforcement bands, corner brackets, rivets, and front brass hasp
    for (const [i, yBand] of [L.chestBotY + 0.06 * S, L.chestTopY - 0.065 * S].entries()) {
        const band = makeMesh(
            `chest_iron_band_${i + 1}`,
            makeRoundedBox(L.chestW + 0.020 * S, 0.042 * S, L.chestD + 0.020 * S, 0.008 * S, 1, 2.5),
            matIron
        );
        band.position.set(0, yBand, L.chestZ);
        chassisPivot.add(band);
    }

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const corner = makeMesh(
                `chest_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                makeRoundedBox(0.068 * S, L.chestH - 0.02 * S, 0.068 * S, 0.010 * S, 1, 2.5),
                matIron
            );
            corner.position.set(
                sx * (L.chestW * 0.5 - 0.022 * S),
                L.chestBotY + L.chestH * 0.5,
                L.chestZ + sz * (L.chestD * 0.5 - 0.022 * S)
            );
            chassisPivot.add(corner);
        }
    }

    const frontHasp = makeMesh('chest_front_hasp', makeRoundedBox(0.11 * S, 0.14 * S, 0.032 * S, 0.008 * S, 1, 2.4), matBrass);
    frontHasp.position.set(0, L.chestTopY - 0.075 * S, L.chestZ + L.chestD * 0.5 + 0.014 * S);
    chassisPivot.add(frontHasp);

    // Side tubular iron seat guardrails (armrests for seated gunners)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railGeo = makeTaperedTube(
            [
                [sgn * (L.chestW * 0.5 - 0.03 * S), L.chestTopY - 0.01 * S, L.chestZ - L.chestD * 0.36],
                [sgn * (L.chestW * 0.5 + 0.025 * S), L.chestTopY + 0.21 * S, L.chestZ - L.chestD * 0.36],
                [sgn * (L.chestW * 0.5 + 0.025 * S), L.chestTopY + 0.21 * S, L.chestZ + L.chestD * 0.36],
                [sgn * (L.chestW * 0.5 - 0.03 * S), L.chestTopY - 0.01 * S, L.chestZ + L.chestD * 0.36]
            ],
            0.018 * S, lodSeg(14, 8), lodSeg(8, 6)
        );
        const rail = markNamedPart(makeMesh(`seat_guardrail_${tag}`, railGeo, matIron));
        chassisPivot.add(rail);
    }

    // Rear & front 512px regimental stencil decals
    mountSurfaceDecal('decal_chest_rear', chestBody, decalBatteryMat, [0.56 * S, 0.26 * S], {
        face: '-z', surfaceOffset: 0.014 * S, conformToSurface: 'auto', parent: chassisPivot
    });
    mountSurfaceDecal('decal_chest_front', chestBody, decalBatteryMat, [0.46 * S, 0.22 * S], {
        face: '+z', surfaceOffset: 0.014 * S, offsetUV: [0, -0.02 * S], conformToSurface: 'auto', parent: chassisPivot
    });

    // Internal Chest Dividers & Artillery Ordnance (Cannonballs + Powder Cartridges + Fuse Box)
    const innerFloorY = L.chestBotY + 0.075 * S;
    for (const [i, xDiv] of [-0.18 * S, 0.18 * S].entries()) {
        const div = makeMesh(
            `chest_divider_${i + 1}`,
            makeRoundedBox(0.028 * S, L.chestH - 0.11 * S, L.chestD - 0.12 * S, 0.005 * S, 1, 2.4),
            matWoodTrim
        );
        div.position.set(xDiv, innerFloorY + (L.chestH - 0.11 * S) * 0.5, L.chestZ);
        chassisPivot.add(div);
    }

    const ballGeo = new THREE.SphereGeometry(L.rBall, lodSeg(12, 8), lodSeg(10, 6));
    const ballOffsets = [
        [0.37 * S, -0.11 * S], [0.37 * S, 0.09 * S],
        [0.29 * S, -0.01 * S], [0.44 * S, -0.01 * S]
    ];
    for (const [i, [bx, bz]] of ballOffsets.entries()) {
        const ball = makeMesh(`cannonball_${i + 1}`, ballGeo, matIron);
        ball.position.set(bx, innerFloorY + L.rBall, L.chestZ + bz);
        chassisPivot.add(ball);
    }
    ballGeo.dispose();

    const cartGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.056 * S, 0.03 * S],
        [0.054 * S, 0.26 * S], [0.044 * S, 0.30 * S], [0, 0.30 * S]
    ], lodSeg(10, 8));
    for (const [i, [cx, cz]] of [[-0.06 * S, -0.09 * S], [0.06 * S, -0.09 * S], [0, 0.08 * S]].entries()) {
        const cartridge = makeMesh(`powder_cartridge_${i + 1}`, cartGeo, matCanvas);
        cartridge.position.set(cx, innerFloorY, L.chestZ + cz);
        chassisPivot.add(cartridge);
    }
    cartGeo.dispose();

    const fuseBox = makeMesh('fuse_priming_box', makeRoundedBox(0.24 * S, 0.18 * S, 0.34 * S, 0.012 * S, 1, 2.4), matBrass);
    fuseBox.position.set(-0.36 * S, innerFloorY + 0.09 * S, L.chestZ);
    chassisPivot.add(fuseBox);

    // ---- 3. Hinged Ammunition Chest Lid (Zeroed Rest Pose + Offset Sink) ----
    const lidPivot = markNamedPart(mountPivotAtLocal(
        'lid_pivot',
        chassisPivot,
        [0, L.chestTopY, L.chestZ - L.chestD * 0.5 + 0.015 * S],
        { role: 'lid_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount }
    ));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_offset', { rot: [-openAmount * 1.48, 0, 0] });

    const lidTimber = markNamedPart(makeMesh(
        'ammo_chest_lid',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chestW + 0.04 * S, L.lidH, L.chestD + 0.04 * S, 0.018 * S, 2, 2.4)),
        matWood
    ));
    lidTimber.position.set(0, L.lidH * 0.5, L.chestD * 0.5 - 0.015 * S);
    lidOffset.add(lidTimber);

    const lidCopperCap = makeMesh(
        'lid_copper_sheathing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chestW + 0.02 * S, 0.028 * S, L.chestD + 0.02 * S, 0.010 * S, 2, 2.4)),
        matCopper
    );
    lidCopperCap.position.set(0, L.lidH + 0.010 * S, L.chestD * 0.5 - 0.015 * S);
    lidOffset.add(lidCopperCap);

    const seatCushion = makeMesh(
        'gunner_seat_cushion',
        makeRoundedBox(L.chestW * 0.84, 0.046 * S, L.chestD * 0.72, 0.018 * S, 2, 2.2),
        matLeather
    );
    seatCushion.position.set(0, L.lidH + 0.042 * S, L.chestD * 0.5 - 0.015 * S);
    lidOffset.add(seatCushion);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeStrap = makeMesh(
            `lid_hinge_strap_${tag}`,
            makeRoundedBox(0.055 * S, 0.020 * S, 0.26 * S, 0.005 * S, 1, 2.5),
            matIron
        );
        hingeStrap.position.set(sgn * 0.36 * S, L.lidH + 0.026 * S, 0.11 * S);
        lidOffset.add(hingeStrap);
    }

    const lidLatch = makeMesh('lid_front_latch', makeRoundedBox(0.075 * S, 0.055 * S, 0.028 * S, 0.006 * S, 1, 2.4), matBrass);
    lidLatch.position.set(0, 0.015 * S, L.chestD + 0.008 * S);
    lidOffset.add(lidLatch);

    // ---- 4. Articulated 10-Spoke Artillery Wheels (wheel_rl_pivot, wheel_rr_pivot) ----
    const rFelloeMid = L.rWheel - L.felloeThick * 0.5 - 0.018 * S;
    const felloeGeo = new THREE.TorusGeometry(rFelloeMid, L.felloeThick * 0.56, lodSeg(10, 8), lodSeg(24, 16));
    felloeGeo.rotateY(Math.PI * 0.5);

    const ironTireGeo = new THREE.TorusGeometry(L.rWheel - 0.018 * S, 0.022 * S, lodSeg(8, 6), lodSeg(24, 16));
    ironTireGeo.rotateY(Math.PI * 0.5);

    const hubProfile = [
        [0, -0.145 * S], [0.068 * S, -0.145 * S], [0.095 * S, -0.095 * S],
        [L.rHub, -0.055 * S], [L.rHub, 0.055 * S], [0.088 * S, 0.105 * S],
        [0.062 * S, 0.155 * S], [0, 0.155 * S]
    ];
    const hubGeo = makeLatheProfile(hubProfile, lodSeg(14, 10));

    const hubBandGeo = makeLatheProfile([
        [0, -0.020 * S], [L.rHub + 0.010 * S, -0.020 * S], [L.rHub + 0.010 * S, 0.020 * S], [0, 0.020 * S]
    ], lodSeg(14, 10));

    const spokeCount = 10;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wPivot = markNamedPart(mountPivotAtLocal(
            `wheel_r${side}_pivot`,
            chassisPivot,
            [sgn * L.trackHalfW, L.rWheel, L.axleZ],
            { role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] } }
        ));

        const felloe = makeMesh(`wheel_felloe_${side}`, felloeGeo, matWheelWood);
        const ironTire = makeMesh(`wheel_tire_${side}`, ironTireGeo, matWheelIron);
        wPivot.add(felloe, ironTire);

        const hub = makeMesh(`wheel_hub_${side}`, hubGeo, matHubWood);
        hub.rotation.z = -sgn * Math.PI * 0.5;
        wPivot.add(hub);

        for (const [bi, xBand] of [-0.072 * S, 0.072 * S].entries()) {
            const band = makeMesh(`wheel_hub_band_${side}_${bi + 1}`, hubBandGeo, matHubBrass);
            band.rotation.z = -sgn * Math.PI * 0.5;
            band.position.set(xBand, 0, 0);
            wPivot.add(band);
        }

        const linchpin = makeMesh(`wheel_linchpin_${side}`, makeRoundedBox(0.022 * S, 0.085 * S, 0.022 * S, 0.005 * S, 1, 2.4), matWheelIron);
        linchpin.position.set(sgn * 0.165 * S, 0, 0);
        wPivot.add(linchpin);

        for (let k = 0; k < spokeCount; k++) {
            const ang = (k / spokeCount) * Math.PI * 2;
            const cy = Math.cos(ang);
            const cz = Math.sin(ang);
            makeStrutBetween(
                `wheel_spoke_${side}_${k + 1}`,
                [0, cy * (L.rHub * 0.72), cz * (L.rHub * 0.72)],
                [sgn * 0.015 * S, cy * (rFelloeMid + 0.01 * S), cz * (rFelloeMid + 0.01 * S)],
                [L.rSpoke * 1.15, L.rSpoke * 0.85],
                matWheelWood,
                { parent: wPivot, embed: 0.012 * S, radialSeg: 6 }
            );
        }
    }
    felloeGeo.dispose();
    ironTireGeo.dispose();
    hubGeo.dispose();
    hubBandGeo.dispose();

    // ---- 5. Asymmetric Field Gear (Left Brass Lantern, Right Sponge/Rammer & Satchel, Under-Rear Bucket) ----
    if (hasFieldGear) {
        // Left side: Brass field lantern on forged iron swan-neck bracket
        const lanternGrp = makeGroup('field_lantern_group');
        const lanternX = L.chestW * 0.5 + 0.13 * S;
        const lanternY = L.chestBotY + 0.34 * S;
        const lanternZ = L.chestZ + L.chestD * 0.34;

        const bracket = makeStrutBetween(
            'lantern_bracket',
            [L.chestW * 0.5 - 0.02 * S, lanternY - 0.08 * S, lanternZ],
            [lanternX, lanternY - 0.08 * S, lanternZ],
            0.014 * S, matIron, { parent: lanternGrp }
        );
        lanternGrp.add(bracket);

        const lBaseGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.062 * S, 0.048 * S], [0.052 * S, 0.06 * S], [0, 0.06 * S]
        ], 10);
        const lBase = makeMesh('lantern_base', lBaseGeo, matBrass);
        lBase.position.set(lanternX, lanternY - 0.08 * S, lanternZ);
        lanternGrp.add(lBase);
        lBaseGeo.dispose();

        const lGlassGeo = makeLatheProfile([
            [0, 0], [0.048 * S, 0], [0.054 * S, 0.07 * S], [0.048 * S, 0.14 * S], [0, 0.14 * S]
        ], 10);
        const lGlass = makeMesh('lantern_glass', lGlassGeo, matGlass, false);
        lGlass.position.set(lanternX, lanternY - 0.022 * S, lanternZ);
        lanternGrp.add(lGlass);
        lGlassGeo.dispose();

        const lFlame = makeMesh('lantern_flame_core', new THREE.SphereGeometry(0.026 * S, 8, 8), matGlow, false);
        lFlame.scale.set(0.85, 1.45, 0.85);
        lFlame.position.set(lanternX, lanternY + 0.042 * S, lanternZ);
        lanternGrp.add(lFlame);

        const lCapGeo = makeLatheProfile([
            [0, 0], [0.072 * S, 0], [0.058 * S, 0.036 * S], [0.026 * S, 0.078 * S], [0, 0.09 * S]
        ], 10);
        const lCap = makeMesh('lantern_cap', lCapGeo, matBrass);
        lCap.position.set(lanternX, lanternY + 0.115 * S, lanternZ);
        lanternGrp.add(lCap);
        lCapGeo.dispose();
        chassisPivot.add(lanternGrp);

        // Right side: Strapped cannon sponge/rammer staff + leather primer satchel
        const staffX = -L.chestW * 0.5 - 0.08 * S;
        const staffY = L.chestBotY + 0.08 * S;
        const staff = makeStrutBetween(
            'artillery_rammer_staff',
            [staffX, staffY, L.chestZ - 0.68 * S],
            [staffX, staffY, L.chestZ + 0.78 * S],
            0.020 * S, matWoodTrim, { parent: chassisPivot, radialSeg: 8 }
        );
        chassisPivot.add(staff);

        const spongeGeo = makeLatheProfile([
            [0, 0], [0.054 * S, 0.015 * S], [0.058 * S, 0.12 * S], [0.052 * S, 0.22 * S], [0, 0.23 * S]
        ], 10);
        spongeGeo.rotateX(Math.PI * 0.5);
        const spongeHead = makeMesh('rammer_sponge_head', spongeGeo, matCanvas);
        spongeHead.position.set(staffX, staffY, L.chestZ + 0.74 * S);
        chassisPivot.add(spongeHead);
        spongeGeo.dispose();

        const rammerCapGeo = makeLatheProfile([
            [0, 0], [0.042 * S, 0], [0.046 * S, 0.11 * S], [0.036 * S, 0.13 * S], [0, 0.13 * S]
        ], 10);
        rammerCapGeo.rotateX(-Math.PI * 0.5);
        const rammerHead = makeMesh('rammer_brass_head', rammerCapGeo, matBrass);
        rammerHead.position.set(staffX, staffY, L.chestZ - 0.66 * S);
        chassisPivot.add(rammerHead);
        rammerCapGeo.dispose();

        const satchel = makeMesh(
            'primer_leather_satchel',
            bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.20 * S, 0.24 * S, 0.022 * S, 2, 2.3)),
            matLeather
        );
        satchel.position.set(-L.chestW * 0.5 - 0.042 * S, L.chestBotY + 0.30 * S, L.chestZ - 0.06 * S);
        satchel.rotation.z = (rand() - 0.5) * 0.05;
        chassisPivot.add(satchel);

        const satchelBuckle = makeMesh('satchel_brass_buckle', makeRoundedBox(0.022 * S, 0.044 * S, 0.044 * S, 0.005 * S, 1, 2.4), matBrass);
        satchelBuckle.position.set(-L.chestW * 0.5 - 0.082 * S, L.chestBotY + 0.29 * S, L.chestZ - 0.06 * S);
        chassisPivot.add(satchelBuckle);

        // Under-rear off-center hanging water/tar bucket
        const bucketX = 0.28 * S;
        const bucketY = L.axleY - 0.30 * S;
        const bucketZ = L.pintleZ + 0.06 * S;
        const bucketGeo = makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.125 * S, 0.23 * S], [0.112 * S, 0.23 * S], [0.086 * S, 0.02 * S], [0, 0.02 * S]
        ], lodSeg(12, 8));
        const bucket = makeMesh('artillery_water_bucket', bucketGeo, matWoodTrim);
        bucket.position.set(bucketX, bucketY, bucketZ);
        chassisPivot.add(bucket);
        bucketGeo.dispose();

        const bucketHoop = makeMesh('bucket_iron_hoop', new THREE.TorusGeometry(0.116 * S, 0.009 * S, 6, 14), matIron);
        bucketHoop.rotation.x = Math.PI * 0.5;
        bucketHoop.position.set(bucketX, bucketY + 0.16 * S, bucketZ);
        chassisPivot.add(bucketHoop);

        const bucketBail = makeStrutBetween(
            'bucket_hang_link',
            [bucketX, L.axleY - 0.03 * S, bucketZ],
            [bucketX, bucketY + 0.22 * S, bucketZ],
            0.010 * S, matIron, { parent: chassisPivot }
        );
        chassisPivot.add(bucketBail);
    }

    // ---- 6. Strongly-Bound Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.chestTopY + L.lidH + 0.05 * S, L.chestZ], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('pintle_mount', chassisPivot, [0, L.axleY + 0.12 * S, L.pintleZ - 0.09 * S], [0, Math.PI, 0], {
        accepts: ['prop_small']
    });
    addSocket('reins_anchor', chassisPivot, [0, L.houndY + 0.04 * S, L.splinterZ + 0.16 * S], [0, 0, 0], {
        accepts: ['reins_anchor']
    });
    addSocket('cargo_slot_1', chassisPivot, [0, innerFloorY + 0.04 * S, L.chestZ], [0, 0, 0], {
        accepts: ['projectile', 'ammo_quiver']
    });

    addAutoCollider([axleBed, chestBody, footboard], {
        name: 'col_limber_carriage', type: 'box', parentNode: chassisPivot, pad: 0.04 * S, layer: 'vehicle'
    });
    addAutoCollider(draftPole, {
        name: 'col_draft_pole', type: 'box', parentNode: chassisPivot, pad: 0.02 * S, layer: 'vehicle'
    });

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
            wheelbase: Number((L.draftTipZ - L.axleZ).toFixed(4))
        }
    });
}