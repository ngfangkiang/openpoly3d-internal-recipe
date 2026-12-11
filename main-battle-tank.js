// Asset: main_battle_tank | Pack: military_tactics | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'main_battle_tank',
    name: 'Main Battle Tank',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'rotating_turret', 'recoil_cannon', 'openable_hatch'],
    sceneTags: ['tank', 'military', 'armor', 'tracked', 'vehicle', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_tan', 'arctic_splinter'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 2.55, min: 2.05, max: 3.05, step: 0.25 },
        hasReactiveArmor: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Frontline', values: { colorway: 'olive_drab', accentColor: '', barrelLength: 2.55, hasReactiveArmor: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert Recon', values: { colorway: 'desert_tan', accentColor: '', barrelLength: 2.05, hasReactiveArmor: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Siege Open', values: { colorway: 'olive_drab', accentColor: '', barrelLength: 3.05, hasReactiveArmor: true, openAmount: 0.85, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Arctic Night Ops', values: { colorway: 'arctic_splinter', accentColor: '#00E5FF', barrelLength: 2.55, hasReactiveArmor: true, openAmount: 0.0, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Desert Striker', values: { colorway: 'desert_tan', accentColor: '#FF9E2C', barrelLength: 2.8, hasReactiveArmor: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['armored_apc_transport', 'tactical_radar_truck', 'military_command_bunker', 'heavy_artillery_shell'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, buildTrackAssembly,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'arctic_splinter'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 2.05, 3.05, 2.55);
    const hasReactiveArmor = options.hasReactiveArmor !== undefined ? Boolean(options.hasReactiveArmor) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, hasReactiveArmor, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: { armor: '#4E5D46', armorAlt: '#3D4A37', trim: '#2A2F35', cloth: '#6D644B', light: '#FF9E2C', stencil: '#E6DFC8' },
        desert_tan: { armor: '#C2A87D', armorAlt: '#9E855F', trim: '#38342F', cloth: '#7A6345', light: '#FF9E2C', stencil: '#2B2620' },
        arctic_splinter: { armor: '#CFD7DF', armorAlt: '#7C8A99', trim: '#27303A', cloth: '#4C5A68', light: '#00E5FF', stencil: '#1E252D' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const lightHex = resolveHex(accentColor, pal.light);
    const sm = roleProfile.smoothness || 2.35;

    const L = strictLayout({
        S,
        hullLen: 4.5 * S,
        hullCoreW: 1.56 * S,
        hullUpperW: 2.66 * S,
        groundClearance: 0.36 * S,
        deckY: 1.16 * S,
        engineDeckY: 1.24 * S,
        trackX: 1.08 * S,
        trackW: 0.54 * S,
        trackBeltThick: 0.055 * S,
        trackFrontZ: 1.72 * S,
        trackRearZ: -1.72 * S,
        rRoadWheel: 0.30 * S,
        yRoadWheel: 0.355 * S,
        rSprocket: 0.27 * S,
        rIdler: 0.25 * S,
        turretBaseY: 1.28 * S,
        turretZ: 0.14 * S,
        turretH: 0.64 * S,
        turretW: 1.78 * S,
        turretLen: 2.18 * S,
        trunnionLocalY: 0.30 * S,
        trunnionLocalZ: 0.96 * S,
        barrelLen: barrelLength * S,
        rBarrel: 0.072 * S,
        rCupola: 0.30 * S,
        recoilStroke: 0.34 * S
    });

    const matArmor = makeMat('mat_tank_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.58, metalness: 0.14, microKind: 'panel_lines'
    });
    const matArmorAlt = makeMat('mat_tank_armor_alt', 'secondary_trim', {
        color: pal.armorAlt, roughness: 0.64, metalness: 0.16, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_tank_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.18, microKind: 'metal'
    });
    const matRubber = makeMat('mat_tank_rubber', 'secondary_trim', {
        color: '#20242A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matWheelHub = makeMat('mat_tank_wheel_hub', 'metal_hardware', {
        color: pal.armorAlt, roughness: 0.36, metalness: 0.44, hdrMetalness: 0.72, aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_tank_steel', 'metal_hardware', {
        color: '#5B6470', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCloth = makeMat('mat_tank_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_tank_glass', 'glass_clear', {
        color: '#6FC8E8', roughness: 0.10, metalness: 0.25,
        transparent: true, opacity: 0.68, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_tank_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_tank_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matSensor = makeMat('mat_tank_sensor', 'emissive_core', {
        color: '#00E5FF', roughness: 0.12, metalness: 0.10,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.25,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalUnitMat = makeCanvasDecal('decal_tank_unit', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stencil;
        ctx.fillStyle = pal.stencil;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.moveTo(46, h * 0.72);
        ctx.lineTo(118, h * 0.24);
        ctx.lineTo(190, h * 0.72);
        ctx.stroke();
        ctx.fillRect(216, h * 0.22, 10, h * 0.56);
        ctx.font = 'bold 124px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('04', 246, h * 0.54, 230);
        ctx.fillRect(42, h * 0.84, w - 84, 10);
    }, { width: 512, height: 256, roughness: 0.65, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_tank_armor) matByName.mat_tank_armor.color.set(p.armor);
        if (matByName.mat_tank_armor_alt) matByName.mat_tank_armor_alt.color.set(p.armorAlt);
        if (matByName.mat_tank_wheel_hub) matByName.mat_tank_wheel_hub.color.set(p.armorAlt);
        if (matByName.mat_tank_trim) matByName.mat_tank_trim.color.set(p.trim);
        if (matByName.mat_tank_cloth) matByName.mat_tank_cloth.color.set(p.cloth);
        if (matByName.mat_tank_headlight) {
            matByName.mat_tank_headlight.color.set(lx);
            setDayEmissive(matByName.mat_tank_headlight, lx, 0.28);
            setNightEmissive(matByName.mat_tank_headlight, lx, 1.55);
        }
        if (matByName.mat_tank_sensor) {
            setDayEmissive(matByName.mat_tank_sensor, lx, 0.25);
            setNightEmissive(matByName.mat_tank_sensor, lx, 1.35);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const hullSideProfile = [
        [-2.08 * S, L.groundClearance + 0.14 * S],
        [-1.78 * S, L.groundClearance],
        [1.56 * S, L.groundClearance],
        [2.24 * S, 0.78 * S],
        [1.36 * S, L.deckY],
        [-0.95 * S, L.deckY],
        [-1.12 * S, L.engineDeckY],
        [-2.18 * S, L.engineDeckY - 0.04 * S],
        [-2.24 * S, 0.76 * S]
    ];
    const hullCoreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hullSideProfile, L.hullCoreW, 0.045 * S, {
        axis: 'x', cornerRadius: 0.04 * S, bevelSegments: 2
    }));
    const hullCoreMesh = markNamedPart(makeMesh('tank_hull_core', hullCoreGeo, matArmor));
    chassisPivot.add(hullCoreMesh);
    hullCoreGeo.dispose();

    const sponsonProfile = [
        [-2.16 * S, 0.80 * S],
        [2.16 * S, 0.80 * S],
        [2.26 * S, 0.96 * S],
        [1.48 * S, L.deckY - 0.02 * S],
        [-1.08 * S, L.deckY - 0.02 * S],
        [-1.22 * S, L.engineDeckY - 0.02 * S],
        [-2.16 * S, L.engineDeckY - 0.06 * S]
    ];
    const sponsonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sponsonProfile, L.hullUpperW, 0.032 * S, {
        axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2
    }));
    const hullUpperMesh = markNamedPart(makeMesh('tank_hull_sponsons', sponsonGeo, matArmor));
    chassisPivot.add(hullUpperMesh);
    sponsonGeo.dispose();

    const glacisPlate = makeMesh('glacis_composite_plate', bakeConvexEdgeHighlight(makeRoundedBox(1.44 * S, 0.09 * S, 0.86 * S, 0.022 * S, 2, sm)), matArmorAlt);
    glacisPlate.position.set(0, 0.99 * S, 1.72 * S);
    glacisPlate.rotation.x = 0.40;
    chassisPivot.add(glacisPlate);

    const driverHood = makeMesh('driver_visor_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.14 * S, 0.42 * S, 0.022 * S, 2, sm)), matArmorAlt);
    driverHood.position.set(0, L.deckY + 0.05 * S, 1.38 * S);
    const driverPeriscope = makeMesh('driver_periscope_glass', makeRoundedBox(0.36 * S, 0.065 * S, 0.06 * S, 0.01 * S, 1, 2.4), matGlass, false);
    driverPeriscope.position.set(0, L.deckY + 0.06 * S, 1.58 * S);
    chassisPivot.add(driverHood, driverPeriscope);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skirt = makeMesh(`side_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.42 * S, 4.16 * S, 0.018 * S, 2, sm)), matArmorAlt);
        skirt.position.set(sgn * (L.hullUpperW * 0.5 + 0.015 * S), 0.72 * S, 0.02 * S);
        chassisPivot.add(skirt);

        const mudguard = makeMesh(`front_fender_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.trackW + 0.10 * S, 0.06 * S, 0.44 * S, 0.014 * S, 2, sm)), matTrim);
        mudguard.position.set(sgn * L.trackX, 0.88 * S, 2.18 * S);
        mudguard.rotation.x = 0.34;
        chassisPivot.add(mudguard);

        const rearFlap = makeMesh(`rear_mudflap_${tag}`, makeRoundedBox(L.trackW + 0.06 * S, 0.34 * S, 0.045 * S, 0.01 * S, 1, 2.4), matRubber);
        rearFlap.position.set(sgn * L.trackX, 0.64 * S, -2.18 * S);
        rearFlap.rotation.x = -0.18;
        chassisPivot.add(rearFlap);

        const hlGuard = makeMesh(`headlight_guard_${tag}`, makeRecessedPanel(0.24 * S, 0.16 * S, 0.14 * S, 0.024 * S, 0.05 * S, 0.008 * S), matTrim);
        hlGuard.position.set(sgn * 0.98 * S, 1.00 * S, 2.12 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.16 * S, 0.085 * S, 0.03 * S, 0.008 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.98 * S, 1.00 * S, 2.18 * S);
        chassisPivot.add(hlGuard, hlLens);

        const tlGuard = makeMesh(`taillight_guard_${tag}`, makeRecessedPanel(0.22 * S, 0.12 * S, 0.09 * S, 0.02 * S, 0.03 * S, 0.006 * S), matTrim);
        tlGuard.rotation.y = Math.PI;
        tlGuard.position.set(sgn * 1.02 * S, 1.04 * S, -2.18 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.14 * S, 0.065 * S, 0.026 * S, 0.006 * S, 1, 2.6), matTaillight, false);
        tlLens.position.set(sgn * 1.02 * S, 1.04 * S, -2.22 * S);
        chassisPivot.add(tlGuard, tlLens);

        const shackle = makeMesh(`tow_shackle_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.14 * S, 0.22 * S, 0.022 * S, 2, 2.2)), matSteel);
        shackle.position.set(sgn * 0.56 * S, 0.68 * S, 2.22 * S);
        chassisPivot.add(shackle);

        if (hasReactiveArmor) {
            for (let i = 0; i < 5; i++) {
                const zEra = (1.38 - i * 0.66) * S;
                const eraBrick = makeMesh(`era_skirt_${tag}_${i}`, bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.30 * S, 0.54 * S, 0.016 * S, 2, 2.2)), matArmor);
                eraBrick.position.set(sgn * (L.hullUpperW * 0.5 + 0.075 * S), 0.74 * S, zEra);
                chassisPivot.add(eraBrick);
            }
        }
    }

    if (hasReactiveArmor) {
        for (let i = -1; i <= 1; i++) {
            const glacisEra = makeMesh(`era_glacis_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.40 * S, 0.08 * S, 0.34 * S, 0.014 * S, 2, 2.2)), matArmor);
            glacisEra.position.set(i * 0.46 * S, 1.02 * S, 1.80 * S);
            glacisEra.rotation.x = 0.40;
            chassisPivot.add(glacisEra);
        }
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const grille = makeMesh(`engine_grille_${tag}`, makeRecessedPanel(0.76 * S, 0.07 * S, 0.86 * S, 0.045 * S, 0.036 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
        grille.position.set(sgn * 0.46 * S, L.engineDeckY + 0.012 * S, -1.60 * S);
        chassisPivot.add(grille);

        const exhaust = makeMesh(`rear_exhaust_${tag}`, makeRecessedPanel(0.46 * S, 0.22 * S, 0.12 * S, 0.026 * S, 0.05 * S, 0.008 * S), matSteel);
        exhaust.rotation.y = Math.PI;
        exhaust.position.set(sgn * 0.46 * S, 0.96 * S, -2.20 * S);
        chassisPivot.add(exhaust);
    }

    const drumGeo = makeLatheProfile([
        [0, -0.34 * S], [0.16 * S, -0.34 * S], [0.18 * S, -0.31 * S],
        [0.18 * S, -0.11 * S], [0.195 * S, -0.10 * S], [0.195 * S, -0.07 * S], [0.18 * S, -0.06 * S],
        [0.18 * S, 0.06 * S], [0.195 * S, 0.07 * S], [0.195 * S, 0.10 * S], [0.18 * S, 0.11 * S],
        [0.18 * S, 0.31 * S], [0.16 * S, 0.34 * S], [0, 0.34 * S]
    ], 14);
    drumGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const drum = makeMesh(`rear_fuel_drum_${tag}`, drumGeo, matArmorAlt);
        drum.position.set(sgn * 0.46 * S, 0.72 * S, -2.36 * S);
        chassisPivot.add(drum);
        makeStrutBetween(`fuel_bracket_${tag}`, [sgn * 0.46 * S, 0.74 * S, -2.14 * S], [sgn * 0.46 * S, 0.72 * S, -2.36 * S], 0.032 * S, matTrim, { parent: chassisPivot });
    }
    drumGeo.dispose();

    const trackL = markNamedPart(buildTrackAssembly('track_l', chassisPivot, L.trackFrontZ, L.trackRearZ, L.yRoadWheel, L.rRoadWheel, L.trackW, L.trackBeltThick, 12, matRubber, matTrim));
    trackL.position.x = L.trackX;
    const trackR = markNamedPart(buildTrackAssembly('track_r', chassisPivot, L.trackFrontZ, L.trackRearZ, L.yRoadWheel, L.rRoadWheel, L.trackW, L.trackBeltThick, 12, matRubber, matTrim));
    trackR.position.x = -L.trackX;

    const roadWheelGeo = makeLatheProfile([
        [0, -0.18 * S], [L.rRoadWheel * 0.84, -0.18 * S], [L.rRoadWheel, -0.15 * S],
        [L.rRoadWheel, 0.15 * S], [L.rRoadWheel * 0.84, 0.18 * S], [0, 0.18 * S]
    ], 16);
    roadWheelGeo.rotateZ(Math.PI * 0.5);
    const hubCapGeo = makeLatheProfile([
        [0, -0.21 * S], [L.rRoadWheel * 0.46, -0.21 * S], [L.rRoadWheel * 0.52, -0.16 * S],
        [L.rRoadWheel * 0.52, 0.16 * S], [L.rRoadWheel * 0.46, 0.21 * S], [0, 0.21 * S]
    ], 12);
    hubCapGeo.rotateZ(Math.PI * 0.5);

    const wheelZList = [L.trackFrontZ - 0.14 * S, 0.78 * S, 0.0, -0.78 * S, L.trackRearZ + 0.14 * S];
    for (const [idx, zW] of wheelZList.entries()) {
        makeStrutBetween(`torsion_axle_${idx}`, [-L.trackX, L.yRoadWheel, zW], [L.trackX, L.yRoadWheel, zW], 0.048 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const isHeroPivot = idx === 0 || idx === wheelZList.length - 1;
            const pivotName = idx === 0 ? `wheel_f${side}_pivot` : (idx === wheelZList.length - 1 ? `wheel_r${side}_pivot` : null);
            const host = isHeroPivot
                ? mountPivotAtLocal(pivotName, chassisPivot, [sgn * L.trackX, L.yRoadWheel, zW], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } })
                : chassisPivot;
            const wGroup = makeGroup(`roadwheel_${side}_${idx}`);
            if (!isHeroPivot) wGroup.position.set(sgn * L.trackX, L.yRoadWheel, zW);
            wGroup.add(
                makeMesh(`roadwheel_tire_${side}_${idx}`, roadWheelGeo, matRubber),
                makeMesh(`roadwheel_hub_${side}_${idx}`, hubCapGeo, matWheelHub)
            );
            host.add(wGroup);
        }
    }
    roadWheelGeo.dispose();
    hubCapGeo.dispose();

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.turretBaseY, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const slewRingGeo = makeLatheProfile([
        [0, -0.05 * S], [0.76 * S, -0.05 * S], [0.78 * S, 0.05 * S], [0.72 * S, 0.08 * S], [0, 0.08 * S]
    ], 20);
    turretPivot.add(makeMesh('turret_slew_ring', slewRingGeo, matTrim));
    slewRingGeo.dispose();

    const turretSideProfile = [
        [-1.12 * S, 0.05 * S],
        [0.98 * S, 0.04 * S],
        [1.16 * S, 0.28 * S],
        [0.72 * S, L.turretH],
        [-0.98 * S, L.turretH],
        [-1.18 * S, 0.44 * S]
    ];
    const turretMainGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(turretSideProfile, L.turretW * 0.78, 0.05 * S, {
        axis: 'x', cornerRadius: 0.05 * S, bevelSegments: 2
    }));
    const turretBodyMesh = markNamedPart(makeMesh('turret_armor_body', turretMainGeo, matArmor));
    turretPivot.add(turretBodyMesh);
    turretMainGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`turret_cheek_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.50 * S, 1.32 * S, 0.036 * S, 2, sm)), matArmor);
        cheek.position.set(sgn * 0.76 * S, 0.32 * S, 0.14 * S);
        cheek.rotation.y = -sgn * 0.16;
        turretPivot.add(cheek);

        const sidePlate = makeMesh(`turret_side_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.44 * S, 1.18 * S, 0.018 * S, 2, sm)), matArmorAlt);
        sidePlate.position.set(sgn * 0.94 * S, 0.34 * S, -0.26 * S);
        turretPivot.add(sidePlate);
        mountSurfaceDecal(`decal_turret_${tag}`, sidePlate, decalUnitMat, [0.76 * S, 0.34 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, conformToSurface: 'auto'
        });

        const smokeBank = makeGroup(`smoke_bank_${tag}`);
        smokeBank.position.set(sgn * 0.94 * S, 0.42 * S, 0.56 * S);
        smokeBank.rotation.y = sgn * 0.45;
        smokeBank.rotation.x = -0.52;
        const tubeGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.034 * S, 0.22 * S], [0, 0.22 * S]], 8);
        tubeGeo.rotateX(Math.PI * 0.5);
        for (let k = 0; k < 3; k++) {
            const pod = makeMesh(`smoke_tube_${tag}_${k}`, tubeGeo, matSteel);
            pod.position.set(0, (k - 1) * 0.062 * S, k * 0.025 * S);
            smokeBank.add(pod);
        }
        tubeGeo.dispose();
        turretPivot.add(smokeBank);

        if (hasReactiveArmor) {
            for (let b = 0; b < 2; b++) {
                const cheekEra = makeMesh(`era_turret_${tag}_${b}`, bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.32 * S, 0.42 * S, 0.016 * S, 2, 2.2)), matArmor);
                cheekEra.position.set(sgn * 0.95 * S, 0.33 * S, (0.48 - b * 0.46) * S);
                cheekEra.rotation.y = -sgn * 0.16;
                turretPivot.add(cheekEra);
            }
        }
    }

    const bustleRack = makeMesh('turret_bustle_rack', makeRecessedPanel(1.36 * S, 0.34 * S, 0.48 * S, 0.045 * S, 0.16 * S, 0.012 * S, { upAxis: '+y' }), matTrim);
    bustleRack.position.set(0, 0.38 * S, -1.36 * S);
    const stowageRoll = makeMesh('bustle_tarp_roll', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.24 * S, 0.28 * S, 0.08 * S, 2, 2.1)), matCloth);
    stowageRoll.position.set(-0.14 * S, 0.48 * S, -1.36 * S);
    const ammoCrate = makeMesh('bustle_ammo_box', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.22 * S, 0.26 * S, 0.018 * S, 2, 2.4)), matArmorAlt);
    ammoCrate.position.set(0.46 * S, 0.46 * S, -1.36 * S);
    turretPivot.add(bustleRack, stowageRoll, ammoCrate);

    const antennaGeo = makeTaperedTube([
        [0.64 * S, L.turretH - 0.04 * S, -1.04 * S],
        [0.66 * S, L.turretH + 0.56 * S, -1.10 * S],
        [0.69 * S, L.turretH + 1.18 * S, -1.24 * S]
    ], [0.024 * S, 0.014 * S, 0.007 * S], 10, 6);
    turretPivot.add(makeMesh('comms_whip_antenna', antennaGeo, matTrim));
    antennaGeo.dispose();

    const sightBox = makeMesh('gunner_thermal_sight', makeRecessedPanel(0.34 * S, 0.26 * S, 0.38 * S, 0.032 * S, 0.07 * S, 0.012 * S), matArmorAlt);
    sightBox.position.set(0.46 * S, L.turretH + 0.11 * S, 0.36 * S);
    const sightGlass = makeMesh('gunner_sight_lens', makeRoundedBox(0.24 * S, 0.15 * S, 0.03 * S, 0.008 * S, 1, 2.5), matGlass, false);
    sightGlass.position.set(0.46 * S, L.turretH + 0.11 * S, 0.54 * S);
    const sightDot = makeMesh('gunner_laser_dot', makeRoundedBox(0.055 * S, 0.055 * S, 0.025 * S, 0.01 * S, 1, 2.2), matSensor, false);
    sightDot.position.set(0.54 * S, L.turretH + 0.15 * S, 0.55 * S);
    turretPivot.add(sightBox, sightGlass, sightDot);

    const cupolaGeo = makeLatheProfile([
        [0, 0], [L.rCupola * 1.06, 0], [L.rCupola, 0.16 * S], [L.rCupola * 0.92, 0.18 * S], [0, 0.18 * S]
    ], 16);
    const cupolaMesh = makeMesh('commander_cupola', cupolaGeo, matArmorAlt);
    cupolaMesh.position.set(-0.40 * S, L.turretH - 0.02 * S, -0.14 * S);
    turretPivot.add(cupolaMesh);
    cupolaGeo.dispose();

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', turretPivot, [-0.40 * S, L.turretH + 0.16 * S, -0.14 * S - L.rCupola * 0.88], {
        role: 'hatch_lid', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-110, 0] }
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_offset', { rot: [-openAmount * 1.48, 0, 0] });
    const hatchLidGeo = makeLatheProfile([
        [0, 0], [L.rCupola * 0.94, 0], [L.rCupola * 0.90, 0.065 * S], [0, 0.075 * S]
    ], 16);
    const hatchLid = makeMesh('commander_hatch_lid', hatchLidGeo, matArmor);
    hatchLid.position.set(0, 0, L.rCupola * 0.88);
    hatchOffset.add(hatchLid);
    hatchLidGeo.dispose();

    const mgMount = makeGroup('pintle_mg_assembly');
    mgMount.position.set(-0.42 * S, L.turretH + 0.22 * S, 0.22 * S);
    const mgPost = makeMesh('mg_pintle_post', makeRoundedBox(0.065 * S, 0.22 * S, 0.065 * S, 0.012 * S, 1, 2.4), matSteel);
    const mgReceiver = makeMesh('mg_receiver', bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.13 * S, 0.42 * S, 0.016 * S, 2, 2.4)), matTrim);
    mgReceiver.position.set(0, 0.12 * S, 0.08 * S);
    const mgBarrelGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.020 * S, 0.52 * S], [0.028 * S, 0.56 * S], [0, 0.56 * S]], 10);
    mgBarrelGeo.rotateX(Math.PI * 0.5);
    const mgBarrel = makeMesh('mg_barrel', mgBarrelGeo, matSteel);
    mgBarrel.position.set(0, 0.13 * S, 0.26 * S);
    const mgAmmoBox = makeMesh('mg_ammo_can', makeRoundedBox(0.11 * S, 0.14 * S, 0.18 * S, 0.014 * S, 1, 2.4), matArmorAlt);
    mgAmmoBox.position.set(0.10 * S, 0.10 * S, 0.08 * S);
    mgMount.add(mgPost, mgReceiver, mgBarrel, mgAmmoBox);
    turretPivot.add(mgMount);
    mgBarrelGeo.dispose();

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, L.trunnionLocalY, L.trunnionLocalZ], {
        role: 'turret_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-22, 8] }
    }));
    const mantlet = makeMesh('gun_mantlet', bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S, 0.36 * S, 0.38 * S, 0.04 * S, 2, sm)), matArmorAlt);
    mantlet.position.set(0, 0, 0.06 * S);
    barrelPitchPivot.add(mantlet);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0.16 * S], {
        role: 'cannon_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));
    const bLen = L.barrelLen;
    const rB = L.rBarrel;
    const barrelGeo = makeLatheProfile([
        [0, -0.06 * S],
        [rB * 1.48, -0.06 * S],
        [rB * 1.45, bLen * 0.14],
        [rB * 1.12, bLen * 0.18],
        [rB * 1.08, bLen * 0.42],
        [rB * 1.62, bLen * 0.45],
        [rB * 1.66, bLen * 0.62],
        [rB * 1.04, bLen * 0.65],
        [rB * 0.92, bLen * 0.90],
        [rB * 1.24, bLen * 0.92],
        [rB * 1.24, bLen],
        [rB * 0.72, bLen],
        [0, bLen - 0.04 * S]
    ], 16);
    barrelGeo.rotateX(Math.PI * 0.5);
    const cannonMesh = markNamedPart(makeMesh('main_cannon_barrel', barrelGeo, matSteel));
    recoilPivot.add(cannonMesh);
    barrelGeo.dispose();

    const mrsMast = makeMesh('muzzle_ref_sensor', makeRoundedBox(0.032 * S, 0.08 * S, 0.04 * S, 0.006 * S, 1, 2.2), matTrim);
    mrsMast.position.set(0, rB * 1.42, bLen - 0.08 * S);
    recoilPivot.add(mrsMast);

    addSocket('driver_seat', chassisPivot, [0, 0.78 * S, 1.18 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, bLen + 0.03 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('pintle_mount', turretPivot, [-0.42 * S, L.turretH + 0.36 * S, 0.22 * S], [0, 0, 0], { accepts: ['weapon_ranged', 'prop_small'] });

    addAutoCollider([hullCoreMesh, hullUpperMesh, trackL, trackR], { name: 'col_tank_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turretBodyMesh, { name: 'col_tank_turret', type: 'box', parentNode: turretPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_tank_barrel', type: 'capsule', parentNode: recoilPivot,
        center: [0, 0, bLen * 0.5], radius: rB * 1.35, height: bLen, axis: 'z', layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rRoadWheel.toFixed(4)),
            wheelbase: Number((L.trackFrontZ - L.trackRearZ).toFixed(4))
        }
    });
}