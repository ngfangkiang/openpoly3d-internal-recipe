// Asset: railgun_stealth_tank | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16A_wheeled_aircraft) | Rig: wheeled_vehicle
// Blueprint: Low-profile faceted stealth hull, twin-track suspension, asymmetric cupola/antenna turret, twin-rail electromagnetic cannon

export const meta = {
    id: 'railgun_stealth_tank',
    name: 'Railgun Stealth Tank',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'turret_aim', 'openable_hatch'],
    sceneTags: ['tank', 'railgun', 'stealth', 'military', 'tracked', 'heavy_armor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_stealth', options: ['obsidian_stealth', 'arctic_ghost', 'desert_viper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 4.8, min: 4.4, max: 5.4, step: 0.2 },
        hasActiveDefense: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Stealth', values: { colorway: 'obsidian_stealth', accentColor: '', hullLength: 4.8, hasActiveDefense: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Recon Viper', values: { colorway: 'desert_viper', accentColor: '', hullLength: 4.4, hasActiveDefense: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Siege Open', values: { colorway: 'obsidian_stealth', accentColor: '#00E5FF', hullLength: 5.4, hasActiveDefense: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Rail Charge', values: { colorway: 'obsidian_stealth', accentColor: '#00E5FF', hullLength: 5.0, hasActiveDefense: true, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Stripped', values: { colorway: 'arctic_ghost', accentColor: '#FF9E2C', hullLength: 4.8, hasActiveDefense: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_recon_drone', 'mobile_radar_truck', 'modular_concrete_barricade', 'heavy_mech_walker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, buildTrackAssembly,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_stealth', 'arctic_ghost', 'desert_viper'], 'obsidian_stealth');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 4.4, 5.4, 4.8);
    const hasActiveDefense = options.hasActiveDefense !== undefined ? Boolean(options.hasActiveDefense) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasActiveDefense, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_stealth: { armor: '#343B46', trim: '#1F242C', steel: '#636E7E', glow: '#00E5FF', decalInk: '#B8C4D0' },
        arctic_ghost: { armor: '#DCE4EC', trim: '#414B59', steel: '#8B98A8', glow: '#00E5FF', decalInk: '#252C36' },
        desert_viper: { armor: '#B89B72', trim: '#4A3E31', steel: '#6D655C', glow: '#FF9E2C', decalInk: '#2A231B' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_stealth;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hullLen: hullLength * S,
        hullHalfL: hullLength * 0.5 * S,
        hullCoreW: 1.84 * S,
        hullTotalW: 2.86 * S,
        hullBotY: 0.34 * S,
        hullTopY: 1.08 * S,
        rRoadWheel: 0.34 * S,
        trackW: 0.46 * S,
        trackThick: 0.055 * S,
        trackX: 1.16 * S,
        trackFrontZ: (hullLength * 0.5 - 0.52) * S,
        trackRearZ: -(hullLength * 0.5 - 0.52) * S,
        sponsonBotY: 0.78 * S,
        sponsonTopY: 1.04 * S,
        turretZ: -0.14 * S,
        turretW: 1.96 * S,
        turretH: 0.58 * S,
        turretLen: 2.34 * S,
        trunnionLocalY: 0.30 * S,
        trunnionLocalZ: 0.88 * S,
        barrelLen: (2.45 + (hullLength - 4.4) * 0.45) * S,
        rCupola: 0.28 * S,
        hasActiveDefense
    });

    const matArmor = makeMat('mat_tank_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.56, metalness: 0.16, hdrMetalness: 0.32, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_tank_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.10, microKind: 'carbon_weave'
    });
    const matTrackBelt = makeMat('mat_tank_track_belt', 'secondary_trim', {
        color: '#22262D', roughness: 0.90, metalness: 0.02, microKind: 'rubber'
    });
    const matTrackPad = makeMat('mat_tank_track_pad', 'metal_hardware', {
        color: '#3A414A', roughness: 0.42, metalness: 0.54, hdrMetalness: 0.84
    });
    const matRoadTire = makeMat('mat_tank_road_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y'
    });
    const matRoadHub = makeMat('mat_tank_road_hub', 'metal_hardware', {
        color: pal.steel, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_y'
    });
    const matSteel = makeMat('mat_tank_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCopper = makeMat('mat_tank_copper', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matOptic = makeMat('mat_tank_optic', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.25, transparent: true, opacity: 0.65,
        side: THREE.FrontSide, depthWrite: false
    });
    const matRailGlow = makeMat('mat_tank_rail_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : (0.35 + openAmount * 0.45),
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35 + openAmount * 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_tank_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.4 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });

    const matStencil = makeCanvasDecal('mat_tank_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.decalInk;
        ctx.fillStyle = pal.decalInk;
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(32, h * 0.5);
        ctx.lineTo(86, h * 0.22);
        ctx.lineTo(116, h * 0.22);
        ctx.lineTo(62, h * 0.5);
        ctx.lineTo(116, h * 0.78);
        ctx.lineTo(86, h * 0.78);
        ctx.closePath();
        ctx.fill();
        ctx.font = 'bold 84px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('RG-07', 138, h * 0.44, 330);
        ctx.fillStyle = glowHex;
        ctx.fillRect(140, h * 0.72, 240, 14);
        ctx.fillStyle = pal.decalInk;
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('HV RAILGUN', 140, h * 0.87, 260);
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.08, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_stealth;
        const gx = rHex(applied.accentColor, p.glow);
        const chargeBoost = clamp(applied.openAmount, 0, 1, 0) * 0.45;
        if (matByName.mat_tank_armor) matByName.mat_tank_armor.color.set(p.armor);
        if (matByName.mat_tank_trim) matByName.mat_tank_trim.color.set(p.trim);
        if (matByName.mat_tank_steel) matByName.mat_tank_steel.color.set(p.steel);
        if (matByName.mat_tank_road_hub) matByName.mat_tank_road_hub.color.set(p.steel);
        if (matByName.mat_tank_rail_glow) {
            matByName.mat_tank_rail_glow.color.set(gx);
            setDayEmissive(matByName.mat_tank_rail_glow, gx, 0.35 + chargeBoost);
            setNightEmissive(matByName.mat_tank_rail_glow, gx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    // 1. Stealth Faceted Main Hull
    const hullProfile = [
        [-L.hullHalfL + 0.16 * S, L.hullBotY],
        [L.hullHalfL - 0.56 * S, L.hullBotY],
        [L.hullHalfL, L.hullBotY + 0.34 * S],
        [L.hullHalfL - 0.84 * S, L.hullTopY],
        [-L.hullHalfL + 0.24 * S, L.hullTopY],
        [-L.hullHalfL, L.hullTopY - 0.28 * S],
        [-L.hullHalfL, L.hullBotY + 0.18 * S]
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hullProfile, L.hullCoreW, 0.032 * S, {
        axis: 'x', cornerRadius: 0.024 * S, bevelSegments: 2, creaseDeg: 34
    }));
    const hullMesh = markNamedPart(makeMesh('tank_main_hull', hullGeo, matArmor));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    // Front stealth chin plate & driver periscope bay
    const chinGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hullCoreW * 0.92, 0.14 * S, 0.34 * S, 0.018 * S, 2, 2.5));
    const chinPlate = makeMesh('front_chin_plate', chinGeo, matTrim);
    chinPlate.position.set(0, L.hullBotY + 0.14 * S, L.hullHalfL - 0.36 * S);
    chinPlate.rotation.x = 0.52;
    chassisPivot.add(chinPlate);
    chinGeo.dispose();

    const periscopeBezel = makeMesh('driver_periscope_bezel', makeRecessedPanel(0.46 * S, 0.12 * S, 0.18 * S, 0.025 * S, 0.045 * S, 0.008 * S), matTrim);
    periscopeBezel.position.set(0, L.hullTopY - 0.02 * S, L.hullHalfL - 0.92 * S);
    periscopeBezel.rotation.x = -0.22;
    const periscopeGlass = makeMesh('driver_periscope_glass', makeRoundedBox(0.36 * S, 0.055 * S, 0.03 * S, 0.008 * S, 1, 2.6), matOptic, false);
    periscopeGlass.position.set(0, L.hullTopY - 0.015 * S, L.hullHalfL - 0.84 * S);
    periscopeGlass.rotation.x = -0.22;
    chassisPivot.add(periscopeBezel, periscopeGlass);

    // Side sponsons over tracks
    const sponsonProfile = [
        [-L.hullHalfL + 0.04 * S, L.sponsonBotY],
        [L.hullHalfL - 0.08 * S, L.sponsonBotY],
        [L.hullHalfL + 0.04 * S, L.sponsonBotY + 0.12 * S],
        [L.hullHalfL - 0.42 * S, L.sponsonTopY],
        [-L.hullHalfL + 0.18 * S, L.sponsonTopY],
        [-L.hullHalfL - 0.02 * S, L.sponsonBotY + 0.12 * S]
    ];
    const sponsonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sponsonProfile, 0.56 * S, 0.022 * S, {
        axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2, creaseDeg: 34
    }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sponson = makeMesh(`hull_sponson_${tag}`, sponsonGeo, matArmor);
        sponson.position.set(sgn * (L.hullCoreW * 0.5 + 0.24 * S), 0, 0);
        chassisPivot.add(sponson);

        // Front armored slit headlights
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.095 * S, 0.09 * S, 0.018 * S, 0.035 * S, 0.006 * S), matTrim);
        hlBezel.position.set(sgn * 1.14 * S, L.sponsonBotY + 0.13 * S, L.hullHalfL - 0.12 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.21 * S, 0.045 * S, 0.024 * S, 0.006 * S, 1, 2.6), matRailGlow, false);
        hlLens.position.set(sgn * 1.14 * S, L.sponsonBotY + 0.13 * S, L.hullHalfL - 0.075 * S);

        // Rear stealth taillights
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.26 * S, 0.085 * S, 0.07 * S, 0.016 * S, 0.028 * S, 0.006 * S, { upAxis: '-z' }), matTrim);
        tlBezel.position.set(sgn * 1.12 * S, L.sponsonBotY + 0.12 * S, -L.hullHalfL + 0.02 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.19 * S, 0.038 * S, 0.022 * S, 0.006 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 1.12 * S, L.sponsonBotY + 0.12 * S, -L.hullHalfL - 0.012 * S);

        // Front tow shackles
        const hookGeo = makeTaperedTube([
            [0, 0, -0.06 * S], [0, -0.02 * S, 0.08 * S], [0, -0.09 * S, 0.09 * S], [0, -0.10 * S, -0.04 * S]
        ], 0.024 * S, 10, 6);
        const hook = makeMesh(`front_tow_hook_${tag}`, hookGeo, matSteel);
        hook.position.set(sgn * 0.62 * S, L.hullBotY + 0.24 * S, L.hullHalfL - 0.20 * S);
        hookGeo.dispose();

        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens, hook);
    }
    sponsonGeo.dispose();

    // Rear engine deck cooling louver + rear baffled thermal exhausts
    const deckGrille = makeMesh('rear_engine_louver', makeRecessedPanel(1.32 * S, 0.07 * S, 0.76 * S, 0.045 * S, 0.038 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
    deckGrille.position.set(0, L.hullTopY + 0.012 * S, -L.hullHalfL + 0.72 * S);
    chassisPivot.add(deckGrille);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const exhaust = makeMesh(`rear_exhaust_baffle_${tag}`, makeRecessedPanel(0.54 * S, 0.20 * S, 0.12 * S, 0.024 * S, 0.055 * S, 0.008 * S, { upAxis: '-z' }), matTrim);
        exhaust.position.set(sgn * 0.44 * S, L.hullBotY + 0.34 * S, -L.hullHalfL - 0.01 * S);
        chassisPivot.add(exhaust);
    }

    // 2. Twin-Track Undercarriage & Road Wheels
    const wheelTireGeo = makeLatheProfile([
        [0, -0.19 * S], [L.rRoadWheel * 0.72, -0.19 * S], [L.rRoadWheel, -0.15 * S],
        [L.rRoadWheel, 0.15 * S], [L.rRoadWheel * 0.72, 0.19 * S], [0, 0.19 * S]
    ], 14);
    wheelTireGeo.rotateZ(Math.PI * 0.5);

    const wheelHubGeo = makeLatheProfile([
        [0, -0.21 * S], [L.rRoadWheel * 0.56, -0.21 * S], [L.rRoadWheel * 0.62, -0.15 * S],
        [L.rRoadWheel * 0.62, 0.15 * S], [L.rRoadWheel * 0.56, 0.21 * S], [0, 0.21 * S]
    ], 12);
    wheelHubGeo.rotateZ(Math.PI * 0.5);

    const wheelZList = [
        L.trackFrontZ,
        L.trackFrontZ * 0.5,
        0,
        L.trackRearZ * 0.5,
        L.trackRearZ
    ];

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const trackGrp = buildTrackAssembly(
            `track_${side}`, chassisPivot,
            L.trackFrontZ, L.trackRearZ, L.rRoadWheel, L.rRoadWheel,
            L.trackW, L.trackThick, 12, matTrackBelt, matTrackPad
        );
        trackGrp.position.x = sgn * L.trackX;

        for (let i = 0; i < wheelZList.length; i++) {
            const zPos = wheelZList[i];
            makeStrutBetween(
                `suspension_arm_${side}_${i}`,
                [sgn * (L.hullCoreW * 0.45), L.hullBotY + 0.14 * S, zPos],
                [sgn * L.trackX, L.rRoadWheel, zPos],
                0.048 * S, matTrim, { embed: 0.025 * S, parent: chassisPivot }
            );

            const isEndWheel = i === 0 || i === wheelZList.length - 1;
            if (isEndWheel) {
                const posTag = i === 0 ? 'f' : 'r';
                const wPivot = markNamedPart(mountPivotAtLocal(
                    `wheel_${posTag}${side}_pivot`, chassisPivot,
                    [sgn * L.trackX, L.rRoadWheel, zPos],
                    { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } }
                ));
                wPivot.add(
                    makeMesh(`road_tire_${posTag}${side}`, wheelTireGeo, matRoadTire),
                    makeMesh(`road_hub_${posTag}${side}`, wheelHubGeo, matRoadHub)
                );
            } else {
                const tire = makeMesh(`road_tire_mid_${side}_${i}`, wheelTireGeo, matRoadTire);
                const hub = makeMesh(`road_hub_mid_${side}_${i}`, wheelHubGeo, matRoadHub);
                tire.position.set(sgn * L.trackX, L.rRoadWheel, zPos);
                hub.position.set(sgn * L.trackX, L.rRoadWheel, zPos);
                chassisPivot.add(tire, hub);
            }
        }
    }
    wheelTireGeo.dispose();
    wheelHubGeo.dispose();

    // Optional Active Defense Package: Segmented Stealth Side Skirts + Rear Capacitor Cells
    if (L.hasActiveDefense) {
        const skirtLen = (L.hullLen - 0.72 * S) / 3;
        const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.36 * S, skirtLen - 0.04 * S, 0.016 * S, 2, 2.6));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            for (let k = 0; k < 3; k++) {
                const zOff = (k - 1) * skirtLen;
                const skirt = makeMesh(`stealth_skirt_${tag}_${k}`, skirtGeo, matTrim);
                skirt.position.set(sgn * (L.trackX + L.trackW * 0.5 + 0.085 * S), L.sponsonBotY - 0.06 * S, zOff);
                skirt.rotation.z = -sgn * 0.14;
                chassisPivot.add(skirt);
            }
        }
        skirtGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, 0], [0.13 * S, 0], [0.145 * S, 0.04 * S], [0.145 * S, 0.42 * S], [0.11 * S, 0.46 * S], [0, 0.46 * S]
        ], 10);
        capGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cell = makeMesh(`rear_aux_capacitor_${tag}`, capGeo, matSteel);
            cell.position.set(sgn * 0.56 * S, L.hullTopY - 0.18 * S, -L.hullHalfL - 0.22 * S);
            chassisPivot.add(cell);
        }
        capGeo.dispose();
    }

    // 3. Stealth Turret Assembly (turret_pivot -> hatch_pivot / barrel_pitch_pivot -> recoil_pivot)
    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.hullTopY, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const ringGeo = makeLatheProfile([
        [0, -0.04 * S], [0.78 * S, -0.04 * S], [0.80 * S, 0.02 * S], [0.76 * S, 0.08 * S], [0, 0.08 * S]
    ], 18);
    turretPivot.add(makeMesh('turret_slew_ring', ringGeo, matTrim));
    ringGeo.dispose();

    const turretProfile = [
        [-1.16 * S, 0.04 * S],
        [0.98 * S, 0.04 * S],
        [1.14 * S, 0.26 * S],
        [0.74 * S, L.turretH],
        [-0.96 * S, L.turretH],
        [-1.22 * S, 0.34 * S]
    ];
    const turretCoreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(turretProfile, 1.38 * S, 0.032 * S, {
        axis: 'x', cornerRadius: 0.024 * S, bevelSegments: 2, creaseDeg: 32
    }));
    const turretCore = markNamedPart(makeMesh('turret_core_armor', turretCoreGeo, matArmor));
    turretPivot.add(turretCore);
    turretCoreGeo.dispose();

    // Angled stealth cheek armor modules + 512px tactical decals
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.44 * S, 1.62 * S, 0.022 * S, 2, 2.6, 0.84));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`turret_cheek_${tag}`, cheekGeo, matArmor);
        cheek.position.set(sgn * 0.78 * S, 0.29 * S, -0.04 * S);
        cheek.rotation.z = -sgn * 0.24;
        turretPivot.add(cheek);

        mountSurfaceDecal(`turret_decal_${tag}`, cheek, matStencil, [0.74 * S, 0.32 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: cheek
        });
    }
    cheekGeo.dispose();

    // Rear turret bustle capacitor housing & heatsink grille
    const bustleGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.48 * S, 0.36 * S, 0.44 * S, 0.022 * S, 2, 2.5));
    const bustle = makeMesh('turret_bustle_rack', bustleGeo, matTrim);
    bustle.position.set(0, 0.36 * S, -1.26 * S);
    const bustleGrille = makeMesh('turret_bustle_grille', makeRecessedPanel(1.18 * S, 0.22 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.006 * S, { upAxis: '-z' }), matSteel);
    bustleGrille.position.set(0, 0.36 * S, -1.48 * S);
    turretPivot.add(bustle, bustleGrille);
    bustleGeo.dispose();

    // Hero Asymmetry (Left): Commander Cupola + Articulated Hatch + Panoramic Thermal Sight
    const cupolaBaseGeo = makeLatheProfile([
        [0, 0], [L.rCupola, 0], [L.rCupola * 0.96, 0.11 * S], [L.rCupola * 0.78, 0.12 * S], [0, 0.12 * S]
    ], 14);
    const cupolaBase = makeMesh('commander_cupola_base', cupolaBaseGeo, matTrim);
    cupolaBase.position.set(0.36 * S, L.turretH - 0.02 * S, -0.18 * S);
    turretPivot.add(cupolaBase);
    cupolaBaseGeo.dispose();

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', turretPivot, [0.36 * S, L.turretH + 0.10 * S, -0.18 * S - L.rCupola * 0.88], {
        role: 'hatch_hinge', axes: ['x'], limitsDeg: { x: [-75, 0] }
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_offset', { rot: [-openAmount * 1.15, 0, 0] });
    const hatchLidGeo = makeLatheProfile([
        [0, 0], [L.rCupola * 0.92, 0], [L.rCupola * 0.88, 0.055 * S], [0, 0.055 * S]
    ], 14);
    const hatchLid = makeMesh('commander_hatch_lid', hatchLidGeo, matArmor);
    hatchLid.position.set(0, 0, L.rCupola * 0.88);
    hatchOffset.add(hatchLid);
    hatchLidGeo.dispose();

    const citvMast = makeMesh('citv_sight_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, 0.26 * S, 0.018 * S, 2, 2.6)), matTrim);
    citvMast.position.set(0.42 * S, L.turretH + 0.10 * S, 0.34 * S);
    const citvLens = makeMesh('citv_sight_lens', makeRoundedBox(0.16 * S, 0.11 * S, 0.03 * S, 0.008 * S, 1, 2.6), matOptic, false);
    citvLens.position.set(0.42 * S, L.turretH + 0.11 * S, 0.47 * S);
    turretPivot.add(citvMast, citvLens);

    // Hero Asymmetry (Right): Swept Stealth Comms Antenna Mast + Laser Warning Pod
    const antBase = makeMesh('comms_antenna_base', makeRoundedBox(0.14 * S, 0.10 * S, 0.16 * S, 0.014 * S, 2, 2.5), matTrim);
    antBase.position.set(-0.56 * S, L.turretH + 0.02 * S, -0.78 * S);
    const antWhipGeo = makeTaperedTube([
        [0, 0, 0], [0, 0.45 * S, -0.10 * S], [0, 0.98 * S, -0.26 * S]
    ], [0.022 * S, 0.012 * S, 0.005 * S], 10, 6);
    const antWhip = makeMesh('comms_antenna_whip', antWhipGeo, matSteel);
    antWhip.position.set(-0.56 * S, L.turretH + 0.06 * S, -0.78 * S);
    antWhipGeo.dispose();

    const laserPod = makeMesh('laser_warning_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, 0.22 * S, 0.016 * S, 2, 2.6)), matSteel);
    laserPod.position.set(-0.48 * S, L.turretH + 0.05 * S, 0.12 * S);
    turretPivot.add(antBase, antWhip, laserPod);

    // Optional Active Defense on Turret: Smoke Dischargers + Dorsal APS Radar
    if (L.hasActiveDefense) {
        const smokeTubeGeo = makeLatheProfile([
            [0, 0], [0.042 * S, 0], [0.042 * S, 0.24 * S], [0.032 * S, 0.24 * S], [0, 0.18 * S]
        ], 8);
        smokeTubeGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rack = makeMesh(`smoke_rack_${tag}`, makeRoundedBox(0.14 * S, 0.14 * S, 0.22 * S, 0.014 * S, 2, 2.5), matTrim);
            rack.position.set(sgn * 0.88 * S, 0.46 * S, 0.32 * S);
            rack.rotation.set(-0.35, sgn * 0.28, 0);
            turretPivot.add(rack);

            for (let m = 0; m < 2; m++) {
                const tube = makeMesh(`smoke_tube_${tag}_${m}`, smokeTubeGeo, matSteel);
                tube.position.set(sgn * 0.92 * S, 0.48 * S + (m - 0.5) * 0.075 * S, 0.38 * S);
                tube.rotation.set(-0.38, sgn * 0.30, 0);
                turretPivot.add(tube);
            }
        }
        smokeTubeGeo.dispose();

        const apsMast = makeMesh('aps_radar_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.16 * S, 0.24 * S, 0.022 * S, 2, 2.6)), matArmor);
        apsMast.position.set(0, L.turretH + 0.07 * S, -0.74 * S);
        const apsFace = makeMesh('aps_radar_array', makeRoundedBox(0.32 * S, 0.08 * S, 0.03 * S, 0.008 * S, 1, 2.6), matRailGlow, false);
        apsFace.position.set(0, L.turretH + 0.075 * S, -0.61 * S);
        turretPivot.add(apsMast, apsFace);
    }

    // 4. Twin-Rail Electromagnetic Cannon (barrel_pitch_pivot -> recoil_pivot)
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, L.trunnionLocalY, L.trunnionLocalZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-24, 6] }
    }));

    const mantletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S, 0.38 * S, 0.46 * S, 0.026 * S, 2, 2.5));
    const mantlet = makeMesh('railgun_mantlet', mantletGeo, matTrim);
    mantlet.position.set(0, 0, 0.08 * S);
    barrelPitchPivot.add(mantlet);
    mantletGeo.dispose();

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0.22 * S], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.32 * S, 0] }
    }));
    const recoilOffset = makeOffsetGroup(recoilPivot, 'recoil_offset', { pos: [0, 0, -openAmount * 0.14 * S] });

    // Upper & Lower Armored Stealth Rail Shrouds
    const railShroudProfile = [
        [0, 0],
        [L.barrelLen, 0],
        [L.barrelLen - 0.16 * S, 0.095 * S],
        [0.14 * S, 0.145 * S],
        [0, 0.12 * S]
    ];
    const upperRailGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(railShroudProfile, 0.26 * S, 0.016 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2, creaseDeg: 32
    }));
    const railUpper = markNamedPart(makeMesh('railgun_shroud_upper', upperRailGeo, matArmor));
    railUpper.position.set(0, 0.048 * S, 0);
    recoilOffset.add(railUpper);

    const railLower = makeMesh('railgun_shroud_lower', upperRailGeo, matArmor);
    railLower.rotation.z = Math.PI;
    railLower.position.set(0, -0.048 * S, 0);
    recoilOffset.add(railLower);
    upperRailGeo.dispose();

    // Inner conductive copper rails
    const innerRailGeo = makeRoundedBox(0.055 * S, 0.068 * S, L.barrelLen * 0.94, 0.008 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const conductor = makeMesh(`railgun_conductor_${sgn > 0 ? 'l' : 'r'}`, innerRailGeo, matCopper);
        conductor.position.set(sgn * 0.065 * S, 0, L.barrelLen * 0.48);
        recoilOffset.add(conductor);
    }
    innerRailGeo.dispose();

    // 5 Electromagnetic Induction Coil Gates + Localized Plasma Accelerator Slits
    const coilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.28 * S, 0.11 * S, 0.016 * S, 2, 2.6));
    const slitGeo = makeRoundedBox(0.18 * S, 0.042 * S, 0.30 * S, 0.008 * S, 1, 2.6);
    for (let c = 0; c < 5; c++) {
        const zCoil = 0.26 * S + c * ((L.barrelLen - 0.62 * S) / 4);
        const coil = makeMesh(`railgun_coil_${c}`, coilGeo, matSteel);
        coil.position.set(0, 0, zCoil);
        recoilOffset.add(coil);

        if (c < 4) {
            const slit = makeMesh(`railgun_plasma_slit_${c}`, slitGeo, matRailGlow, false);
            slit.position.set(0, 0, zCoil + ((L.barrelLen - 0.62 * S) / 8));
            recoilOffset.add(slit);
        }
    }
    coilGeo.dispose();
    slitGeo.dispose();

    // Forked Stealth Muzzle Flux Brake
    const brakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.24 * S, 0.24 * S, 0.014 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const prong = makeMesh(`muzzle_brake_prong_${sgn > 0 ? 'l' : 'r'}`, brakeGeo, matTrim);
        prong.position.set(sgn * 0.145 * S, 0, L.barrelLen - 0.04 * S);
        recoilOffset.add(prong);
    }
    brakeGeo.dispose();

    // 5. Standard Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, L.hullBotY + 0.42 * S, L.hullHalfL * 0.45], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('turret_muzzle', recoilOffset, [0, 0, L.barrelLen + 0.08 * S], [0, 0, 0], {
        accepts: ['vfx_muzzle']
    });
    addSocket('pintle_mount', turretPivot, [0.36 * S, L.turretH + 0.14 * S, 0.08 * S], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });

    addAutoCollider([hullMesh], { name: 'col_tank_hull', type: 'box', parentNode: chassisPivot, pad: 0.48 * S, layer: 'vehicle' });
    addAutoCollider([turretCore], { name: 'col_tank_turret', type: 'box', parentNode: turretPivot, pad: 0.16 * S, layer: 'vehicle' });
    addAutoCollider([railUpper, railLower], { name: 'col_railgun_barrel', type: 'box', parentNode: recoilOffset, pad: 0.04 * S, layer: 'vehicle' });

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
            wheelRadius: Number(L.rRoadWheel.toFixed(4)),
            wheelbase: Number((L.trackFrontZ - L.trackRearZ).toFixed(4))
        }
    });
}