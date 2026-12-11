// Asset: mammoth_twin_barrel_tank | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Quad-Track Heavy Twin-Barrel Tank
// Hierarchy: anim_root -> chassis_pivot -> (wheel_fl/fr/rl/rr_pivot, turret_pivot -> barrel_pitch_pivot -> recoil_pivot)

export const meta = {
    id: 'mammoth_twin_barrel_tank',
    name: 'Mammoth Twin-Barrel Tank',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'rotating_turret', 'twin_cannon', 'tracked_heavy_armor'],
    sceneTags: ['tank', 'mammoth', 'military', 'heavy_armor', 'twin_barrel', 'tracked'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_sand', 'arctic_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 2.55, min: 2.05, max: 3.05, step: 0.25 },
        hasMissilePods: { type: 'boolean', group: 'structure', default: true },
        hasDozerBlade: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Mammoth Hero', values: { colorway: 'olive_drab', accentColor: '', barrelLength: 2.55, hasMissilePods: true, hasDozerBlade: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert Recon Stripped', values: { colorway: 'desert_sand', accentColor: '', barrelLength: 2.05, hasMissilePods: false, hasDozerBlade: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Siege Behemoth Max', values: { colorway: 'olive_drab', accentColor: '', barrelLength: 3.05, hasMissilePods: true, hasDozerBlade: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Arctic Night Ops', values: { colorway: 'arctic_obsidian', accentColor: '#00E5FF', barrelLength: 2.55, hasMissilePods: true, hasDozerBlade: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Breacher', values: { colorway: 'desert_sand', accentColor: '#FF9E2C', barrelLength: 2.8, hasMissilePods: false, hasDozerBlade: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['armored_command_apc', 'mobile_radar_truck', 'fortified_bunker_gate', 'heavy_artillery_shell'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeStrutBetween, buildTrackAssembly, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_sand', 'arctic_obsidian'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 2.05, 3.05, 2.55);
    const hasMissilePods = options.hasMissilePods !== undefined ? Boolean(options.hasMissilePods) : true;
    const hasDozerBlade = options.hasDozerBlade !== undefined ? Boolean(options.hasDozerBlade) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, hasMissilePods, hasDozerBlade, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: {
            armor: '#4E5D42', armorDark: '#333D2C', hub: '#44503A',
            warhead: '#C93B4B', optic: '#00E5FF', light: '#FFE4A8', decalBg: '#2C3426'
        },
        desert_sand: {
            armor: '#C6A97B', armorDark: '#8F7652', hub: '#A88E65',
            warhead: '#D4622A', optic: '#FF9E2C', light: '#FFF2CC', decalBg: '#6B573C'
        },
        arctic_obsidian: {
            armor: '#3A424E', armorDark: '#232830', hub: '#2F3640',
            warhead: '#2F6FD6', optic: '#00E5FF', light: '#B8F2FF', decalBg: '#1C2026'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const lightHex = resolveHex(accentColor, pal.light);
    const opticHex = resolveHex(accentColor, pal.optic);

    const L = strictLayout({
        S,
        hullLen: 4.56 * S,
        hullW: 2.12 * S,
        bellyY: 0.42 * S,
        hullDeckY: 1.32 * S,
        engineDeckY: 1.44 * S,
        rWheel: 0.32 * S,
        trackBeltW: 0.58 * S,
        trackBeltThick: 0.065 * S,
        trackCenterX: 1.44 * S,
        trackCenterY: 0.385 * S,
        frontPodFrontZ: 2.16 * S,
        frontPodRearZ: 0.56 * S,
        rearPodFrontZ: -0.56 * S,
        rearPodRearZ: -2.16 * S,
        frontAxleZ: 1.36 * S,
        rearAxleZ: -1.36 * S,
        turretZ: -0.06 * S,
        turretBaseY: 1.38 * S,
        turretH: 0.78 * S,
        turretW: 1.94 * S,
        turretLen: 2.42 * S,
        rTurretRing: 0.86 * S,
        mantletLocalY: 0.40 * S,
        mantletLocalZ: 1.06 * S,
        barrelSpreadX: 0.25 * S,
        barrelLen: barrelLength * S,
        recoilStroke: 0.26 * S,
        rCupola: 0.34 * S,
        hasMissilePods,
        hasDozerBlade
    });

    const matArmor = makeMat('mat_tank_armor', 'primary_surface', {
        color: pal.armor, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.46,
        metalness: 0.18, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matArmorDark = makeMat('mat_tank_armor_dark', 'secondary_trim', {
        color: pal.armorDark, roughness: 0.58, metalness: 0.22,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_tank_steel', 'metal_hardware', {
        color: '#48505A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matChrome = makeMat('mat_tank_chrome', 'metal_hardware', {
        color: '#C2CCD6', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_tank_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrackBelt = makeMat('mat_tank_track_belt', 'secondary_trim', {
        color: '#22262C', roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matTrackPad = makeMat('mat_tank_track_pad', 'metal_hardware', {
        color: '#3B424B', roughness: 0.52, metalness: 0.44, hdrMetalness: 0.74
    });
    const matWheelTire = makeMat('mat_tank_wheel_tire', 'secondary_trim', {
        color: '#1F2329', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matWheelHub = makeMat('mat_tank_wheel_hub', 'metal_hardware', {
        color: pal.hub, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.80, aoAxis: 'radial_x'
    });
    const matCloth = makeMat('mat_tank_cloth', 'cloth_accent', {
        color: '#6E634D', roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWarhead = makeMat('mat_tank_warhead', 'primary_surface', {
        color: pal.warhead, roughness: 0.36, metalness: 0.22
    });
    const matGlass = makeMat('mat_tank_glass', 'glass_clear', {
        color: '#7EC8EA', roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.62, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_tank_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matOptic = makeMat('mat_tank_optic', 'emissive_core', {
        color: opticHex, roughness: 0.10, metalness: 0.08,
        emissive: opticHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: opticHex, dayEmissiveIntensity: 0.35,
        nightEmissive: opticHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_tank_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalFrontMat = makeCanvasDecal('decal_tank_front', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(245, 240, 224, 0.92)';
        ctx.strokeStyle = 'rgba(30, 34, 30, 0.85)';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.14);
        ctx.lineTo(w * 0.84, h * 0.54);
        ctx.lineTo(w * 0.70, h * 0.54);
        ctx.lineTo(w * 0.5, h * 0.30);
        ctx.lineTo(w * 0.30, h * 0.54);
        ctx.lineTo(w * 0.16, h * 0.54);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.font = 'bold 92px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('M-01', w * 0.5, h * 0.78, w * 0.82);
    }, { width: 512, height: 512, roughness: 0.52, metalness: 0.05 });

    const decalTurretMat = makeCanvasDecal('decal_tank_turret', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(245, 240, 224, 0.92)';
        ctx.fillRect(w * 0.08, h * 0.18, w * 0.84, h * 0.09);
        ctx.fillRect(w * 0.08, h * 0.73, w * 0.84, h * 0.09);
        ctx.font = 'bold 148px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('01', w * 0.32, h * 0.50, w * 0.42);
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.moveTo(w * 0.72, h * 0.32);
        ctx.lineTo(w * 0.86, h * 0.50);
        ctx.lineTo(w * 0.72, h * 0.68);
        ctx.lineTo(w * 0.58, h * 0.50);
        ctx.closePath();
        ctx.fill();
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const lx = rHex(applied.accentColor, p.light);
        const ox = rHex(applied.accentColor, p.optic);
        if (matByName.mat_tank_armor) matByName.mat_tank_armor.color.set(p.armor);
        if (matByName.mat_tank_armor_dark) matByName.mat_tank_armor_dark.color.set(p.armorDark);
        if (matByName.mat_tank_wheel_hub) matByName.mat_tank_wheel_hub.color.set(p.hub);
        if (matByName.mat_tank_warhead) matByName.mat_tank_warhead.color.set(p.warhead);
        if (matByName.mat_tank_light) {
            matByName.mat_tank_light.color.set(lx);
            setDayEmissive(matByName.mat_tank_light, lx, 0.32);
            setNightEmissive(matByName.mat_tank_light, lx, 1.55);
        }
        if (matByName.mat_tank_optic) {
            matByName.mat_tank_optic.color.set(ox);
            setDayEmissive(matByName.mat_tank_optic, ox, 0.35);
            setNightEmissive(matByName.mat_tank_optic, ox, 1.45);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    // Central Sloped-Armor Hull (extruded along X: u -> +Z, v -> +Y)
    const hullProfile = [
        [-2.20 * S, L.bellyY + 0.16 * S],
        [-1.85 * S, L.bellyY],
        [1.76 * S, L.bellyY],
        [2.26 * S, L.bellyY + 0.44 * S],
        [1.36 * S, L.hullDeckY],
        [-0.95 * S, L.hullDeckY],
        [-1.12 * S, L.engineDeckY],
        [-2.14 * S, L.engineDeckY],
        [-2.28 * S, L.hullDeckY - 0.24 * S]
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hullProfile, L.hullW, 0.055 * S, {
        axis: 'x', cornerRadius: 0.045 * S, bevelSegments: 2
    }));
    const hullMesh = markNamedPart(makeMesh('tank_main_hull', hullGeo, matArmor));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    // Front Glacis Deck Plate & Emblem Decal Host
    const glacisPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.56 * S, 0.09 * S, 0.88 * S, 0.022 * S, 2, 2.4));
    const glacisPlate = makeMesh('front_glacis_plate', glacisPlateGeo, matArmorDark);
    glacisPlate.position.set(0, 1.12 * S, 1.76 * S);
    glacisPlate.rotation.x = 0.45;
    chassisPivot.add(glacisPlate);
    glacisPlateGeo.dispose();
    mountSurfaceDecal('decal_front_chevron', glacisPlate, decalFrontMat, [0.58 * S, 0.58 * S], {
        face: '+y', surfaceOffset: 0.005 * S, conformToSurface: 'auto', offsetUV: [0, 0]
    });

    // Driver Armored Viewport Hood & Periscope Glass
    const driverHood = makeMesh('driver_viewport_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.16 * S, 0.44 * S, 0.025 * S, 2, 2.4)), matArmor);
    driverHood.position.set(0, L.hullDeckY + 0.06 * S, 1.14 * S);
    const driverSlit = makeMesh('driver_viewport_slit', makeRecessedPanel(0.46 * S, 0.09 * S, 0.07 * S, 0.018 * S, 0.036 * S, 0.006 * S), matArmorDark);
    driverSlit.position.set(0, L.hullDeckY + 0.06 * S, 1.36 * S);
    const driverGlass = makeMesh('driver_viewport_glass', makeRoundedBox(0.38 * S, 0.052 * S, 0.024 * S, 0.006 * S, 1, 2.6), matOptic, false);
    driverGlass.position.set(0, L.hullDeckY + 0.06 * S, 1.385 * S);
    chassisPivot.add(driverHood, driverSlit, driverGlass);

    // Front ERA Reactive Armor Bricks, Headlights & Tow Shackles
    const eraGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.12 * S, 0.22 * S, 0.016 * S, 2, 2.4));
    for (const bx of [-0.66 * S, -0.34 * S, 0.34 * S, 0.66 * S]) {
        const era = makeMesh(`front_era_brick_${bx > 0 ? 'l' : 'r'}_${Math.abs(Math.round(bx * 100))}`, eraGeo, matArmor);
        era.position.set(bx, 0.94 * S, 2.12 * S);
        era.rotation.x = 0.48;
        chassisPivot.add(era);
    }
    eraGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBox = makeMesh(`headlight_housing_${tag}`, makeRecessedPanel(0.24 * S, 0.15 * S, 0.14 * S, 0.024 * S, 0.045 * S, 0.008 * S), matSteel);
        hlBox.position.set(sgn * 0.82 * S, 1.24 * S, 1.48 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.17 * S, 0.09 * S, 0.028 * S, 0.008 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.82 * S, 1.24 * S, 1.545 * S);
        const towHook = makeMesh(`front_tow_shackle_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.14 * S, 0.24 * S, 0.02 * S, 2, 2.4)), matSteel);
        towHook.position.set(sgn * 0.72 * S, 0.68 * S, 2.24 * S);
        chassisPivot.add(hlBox, hlLens, towHook);
    }

    // Optional Front Heavy Dozer Breaching Blade
    if (L.hasDozerBlade) {
        const dozerGroup = makeGroup('dozer_blade_assembly');
        const bladeProf = [
            [0, 0], [0.22 * S, 0.05 * S], [0.16 * S, 0.34 * S],
            [0.24 * S, 0.64 * S], [0.06 * S, 0.70 * S], [-0.08 * S, 0.36 * S]
        ];
        const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladeProf, 2.58 * S, 0.028 * S, {
            axis: 'x', cornerRadius: 0.02 * S, bevelSegments: 2
        }));
        const bladeMesh = markNamedPart(makeMesh('dozer_main_blade', bladeGeo, matArmorDark));
        bladeMesh.position.set(0, 0.16 * S, 2.52 * S);
        dozerGroup.add(bladeMesh);
        bladeGeo.dispose();

        const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.12 * S, 0.22 * S, 0.018 * S, 2, 2.4));
        for (const tx of [-1.02 * S, -0.51 * S, 0, 0.51 * S, 1.02 * S]) {
            const tooth = makeMesh(`dozer_tooth_${Math.round((tx + 2) * 10)}`, toothGeo, matSteel);
            tooth.position.set(tx, 0.20 * S, 2.66 * S);
            dozerGroup.add(tooth);
        }
        toothGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`dozer_push_arm_${tag}`, [sgn * 0.76 * S, 0.52 * S, 1.98 * S], [sgn * 0.88 * S, 0.34 * S, 2.56 * S], 0.068 * S, matSteel, { embed: 0.03 * S, parent: dozerGroup });
            makeStrutBetween(`dozer_hyd_ram_${tag}`, [sgn * 0.68 * S, 0.84 * S, 1.96 * S], [sgn * 0.84 * S, 0.68 * S, 2.54 * S], [0.048 * S, 0.034 * S], matChrome, { embed: 0.03 * S, parent: dozerGroup });
        }
        chassisPivot.add(dozerGroup);
    }

    // Rear Engine Deck: Twin Radiator Grilles, Armored Exhaust Stacks, Taillights & Asymmetric Fuel Drum
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const radGrille = makeMesh(`engine_radiator_grille_${tag}`, makeRecessedPanel(0.76 * S, 0.10 * S, 0.84 * S, 0.045 * S, 0.055 * S, 0.012 * S, { upAxis: '+y' }), matSteel);
        radGrille.position.set(sgn * 0.52 * S, L.engineDeckY + 0.03 * S, -1.62 * S);
        const exhaustBox = makeMesh(`rear_exhaust_muffler_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.36 * S, 0.026 * S, 2, 2.4)), matSteel);
        exhaustBox.position.set(sgn * 0.66 * S, 1.18 * S, -2.26 * S);
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.24 * S, 0.11 * S, 0.08 * S, 0.02 * S, 0.032 * S, 0.006 * S), matArmorDark);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.78 * S, 0.84 * S, -2.24 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.17 * S, 0.065 * S, 0.024 * S, 0.006 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.78 * S, 0.84 * S, -2.275 * S);
        chassisPivot.add(radGrille, exhaustBox, tlBezel, tlLens);
    }

    const exhaustPipeGeo = makeLatheProfile([
        [0, 0], [0.062 * S, 0], [0.066 * S, 0.24 * S], [0.056 * S, 0.26 * S],
        [0.044 * S, 0.26 * S], [0.044 * S, 0.18 * S], [0, 0.18 * S]
    ], 12);
    exhaustPipeGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tip = makeMesh(`rear_exhaust_pipe_${sgn > 0 ? 'l' : 'r'}`, exhaustPipeGeo, matChrome);
        tip.position.set(sgn * 0.66 * S, 1.22 * S, -2.38 * S);
        chassisPivot.add(tip);
    }
    exhaustPipeGeo.dispose();

    // Asymmetric External Aux Fuel Drum on Rear-Right Deck (-X)
    const drumGeo = makeLatheProfile([
        [0, -0.34 * S], [0.16 * S, -0.34 * S], [0.18 * S, -0.30 * S],
        [0.18 * S, -0.10 * S], [0.195 * S, -0.08 * S], [0.18 * S, -0.06 * S],
        [0.18 * S, 0.06 * S], [0.195 * S, 0.08 * S], [0.18 * S, 0.10 * S],
        [0.18 * S, 0.30 * S], [0.16 * S, 0.34 * S], [0, 0.34 * S]
    ], 14);
    drumGeo.rotateZ(Math.PI * 0.5);
    const auxFuelDrum = makeMesh('rear_aux_fuel_drum_r', drumGeo, matArmorDark);
    auxFuelDrum.position.set(-0.62 * S, L.engineDeckY + 0.18 * S, -2.14 * S);
    const drumCradle = makeMesh('rear_fuel_drum_cradle', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.14 * S, 0.26 * S, 0.016 * S, 2, 2.4)), matSteel);
    drumCradle.position.set(-0.62 * S, L.engineDeckY + 0.04 * S, -2.14 * S);
    chassisPivot.add(auxFuelDrum, drumCradle);
    drumGeo.dispose();

    // Quad-Track Mammoth Pods (Front-L, Front-R, Rear-L, Rear-R)
    const roadWheelGeo = makeLatheProfile([
        [0, -0.22 * S], [L.rWheel * 0.94, -0.22 * S], [L.rWheel, -0.17 * S],
        [L.rWheel, 0.17 * S], [L.rWheel * 0.94, 0.22 * S], [0, 0.22 * S]
    ], 16);
    roadWheelGeo.rotateZ(Math.PI * 0.5);
    const wheelHubGeo = makeLatheProfile([
        [0, -0.25 * S], [L.rWheel * 0.56, -0.25 * S], [L.rWheel * 0.62, -0.22 * S],
        [L.rWheel * 0.62, 0.22 * S], [L.rWheel * 0.56, 0.25 * S], [0, 0.25 * S]
    ], 14);
    wheelHubGeo.rotateZ(Math.PI * 0.5);

    const sponsonProf = [
        [-0.94 * S, 0.04 * S], [-0.74 * S, 0.34 * S],
        [0.74 * S, 0.34 * S], [0.94 * S, 0.04 * S],
        [0.82 * S, -0.04 * S], [-0.82 * S, -0.04 * S]
    ];
    const sponsonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sponsonProf, L.trackBeltW + 0.12 * S, 0.032 * S, {
        axis: 'x', cornerRadius: 0.025 * S, bevelSegments: 2
    }));

    const podConfigs = [
        { tag: 'fl', sgn: 1, zFront: L.frontPodFrontZ, zRear: L.frontPodRearZ, zMid: L.frontAxleZ },
        { tag: 'fr', sgn: -1, zFront: L.frontPodFrontZ, zRear: L.frontPodRearZ, zMid: L.frontAxleZ },
        { tag: 'rl', sgn: 1, zFront: L.rearPodFrontZ, zRear: L.rearPodRearZ, zMid: L.rearAxleZ },
        { tag: 'rr', sgn: -1, zFront: L.rearPodFrontZ, zRear: L.rearPodRearZ, zMid: L.rearAxleZ }
    ];

    for (const pod of podConfigs) {
        const px = pod.sgn * L.trackCenterX;
        const trackGrp = buildTrackAssembly(
            `track_pod_${pod.tag}`, chassisPivot,
            pod.zFront, pod.zRear, L.trackCenterY, L.rWheel,
            L.trackBeltW, L.trackBeltThick, 10, matTrackBelt, matTrackPad
        );
        trackGrp.position.x = px;

        // Armored Sponson Fender Hood over each Track Pod
        const sponson = makeMesh(`track_sponson_hood_${pod.tag}`, sponsonGeo, matArmor);
        sponson.position.set(px, L.trackCenterY + L.rWheel + 0.04 * S, pod.zMid);
        chassisPivot.add(sponson);

        // Side Armor Skirt Plate on Outer Track Face
        const skirt = makeMesh(`track_side_skirt_${pod.tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.36 * S, 1.56 * S, 0.018 * S, 2, 2.4)), matArmorDark);
        skirt.position.set(px + pod.sgn * (L.trackBeltW * 0.5 + 0.055 * S), L.trackCenterY + 0.16 * S, pod.zMid);
        chassisPivot.add(skirt);

        // Heavy Outrigger Axle Bridges into Central Hull (Zero Floating)
        makeStrutBetween(`outrigger_beam_fwd_${pod.tag}`, [pod.sgn * (L.hullW * 0.44), L.bellyY + 0.24 * S, pod.zMid + 0.38 * S], [px, L.trackCenterY + 0.18 * S, pod.zMid + 0.38 * S], 0.12 * S, matSteel, { embed: 0.04 * S, parent: chassisPivot });
        makeStrutBetween(`outrigger_beam_aft_${pod.tag}`, [pod.sgn * (L.hullW * 0.44), L.bellyY + 0.24 * S, pod.zMid - 0.38 * S], [px, L.trackCenterY + 0.18 * S, pod.zMid - 0.38 * S], 0.12 * S, matSteel, { embed: 0.04 * S, parent: chassisPivot });

        // Rotary Road Wheel Pivot (center wheel rolls via wheeled_vehicle rig; outer bogies sit inside track loop)
        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${pod.tag}_pivot`, chassisPivot, [px, L.trackCenterY, pod.zMid], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        wPivot.add(makeMesh(`road_wheel_mid_${pod.tag}`, roadWheelGeo, matWheelTire));
        wPivot.add(makeMesh(`road_wheel_hub_mid_${pod.tag}`, wheelHubGeo, matWheelHub));

        for (const [bTag, dz] of [['fwd', 0.56 * S], ['aft', -0.56 * S]]) {
            const bogieTire = makeMesh(`road_wheel_${bTag}_${pod.tag}`, roadWheelGeo, matWheelTire);
            bogieTire.position.set(px, L.trackCenterY, pod.zMid + dz);
            const bogieHub = makeMesh(`road_wheel_hub_${bTag}_${pod.tag}`, wheelHubGeo, matWheelHub);
            bogieHub.position.set(px, L.trackCenterY, pod.zMid + dz);
            chassisPivot.add(bogieTire, bogieHub);
        }
    }
    roadWheelGeo.dispose();
    wheelHubGeo.dispose();
    sponsonGeo.dispose();

    // Heavy Armored Turret Ring Collar
    const ringGeo = makeLatheProfile([
        [0, -0.05 * S], [L.rTurretRing + 0.08 * S, -0.05 * S],
        [L.rTurretRing + 0.08 * S, 0.08 * S], [L.rTurretRing, 0.14 * S], [0, 0.14 * S]
    ], 20);
    const turretRing = makeMesh('turret_slew_ring', ringGeo, matSteel);
    turretRing.position.set(0, L.hullDeckY, L.turretZ);
    chassisPivot.add(turretRing);
    ringGeo.dispose();

    // Turret Yaw Pivot (Zeroed Rest Pose)
    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.turretBaseY, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    // Main Octagonal Sloped Mammoth Turret Hull (extruded along Y)
    const turretPlan = [
        [-0.78 * S, 1.06 * S], [0.78 * S, 1.06 * S],
        [1.04 * S, 0.42 * S], [0.98 * S, -0.78 * S],
        [0.72 * S, -1.34 * S], [-0.72 * S, -1.34 * S],
        [-0.98 * S, -0.78 * S], [-1.04 * S, 0.42 * S]
    ];
    const turretBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(turretPlan, L.turretH, 0.075 * S, {
        axis: 'y', cornerRadius: 0.06 * S, bevelSegments: 2
    }));
    const turretBody = markNamedPart(makeMesh('turret_main_armor', turretBodyGeo, matArmor));
    turretBody.position.set(0, L.turretH * 0.5 + 0.04 * S, 0);
    turretPivot.add(turretBody);
    turretBodyGeo.dispose();

    // Heavy Cheek Composite Armor Slabs & Side Stencil Decals
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.56 * S, 1.24 * S, 0.028 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`turret_cheek_armor_${tag}`, cheekGeo, matArmorDark);
        cheek.position.set(sgn * 1.02 * S, 0.42 * S, -0.16 * S);
        turretPivot.add(cheek);
        mountSurfaceDecal(`decal_turret_side_${tag}`, cheek, decalTurretMat, [0.78 * S, 0.38 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, conformToSurface: 'auto'
        });
    }
    cheekGeo.dispose();

    // Rear Turret Bustle Rack & Stowed Canvas Bedroll (Back-3/4 Richness)
    const bustleRack = makeMesh('turret_bustle_rack', makeRecessedPanel(1.28 * S, 0.42 * S, 0.38 * S, 0.045 * S, 0.24 * S, 0.012 * S, { upAxis: '+y' }), matSteel);
    bustleRack.position.set(0, 0.52 * S, -1.50 * S);
    const bedrollGeo = makeLatheProfile([
        [0, -0.48 * S], [0.13 * S, -0.48 * S], [0.15 * S, -0.42 * S],
        [0.15 * S, 0.42 * S], [0.13 * S, 0.48 * S], [0, 0.48 * S]
    ], 12);
    bedrollGeo.rotateZ(Math.PI * 0.5);
    const bedroll = makeMesh('turret_bustle_bedroll', bedrollGeo, matCloth);
    bedroll.position.set(0, 0.58 * S, -1.50 * S);
    turretPivot.add(bustleRack, bedroll);
    bedrollGeo.dispose();

    // Commander's Offset Cupola (+X), Loader Hatch (-X), Thermal Sensor & Whip Antenna (Hero Asymmetry)
    const cupolaGeo = makeLatheProfile([
        [0, 0], [L.rCupola, 0], [L.rCupola, 0.16 * S],
        [L.rCupola * 0.86, 0.22 * S], [0, 0.22 * S]
    ], 16);
    const cupola = makeMesh('commander_cupola', cupolaGeo, matArmorDark);
    cupola.position.set(0.38 * S, L.turretH + 0.04 * S, -0.18 * S);
    const cupolaGlass = makeMesh('commander_periscope_ring', makeRoundedBox(0.32 * S, 0.07 * S, 0.14 * S, 0.012 * S, 1, 2.4), matGlass, false);
    cupolaGlass.position.set(0.38 * S, L.turretH + 0.15 * S, 0.12 * S);

    const loaderHatchGeo = makeLatheProfile([
        [0, 0], [0.26 * S, 0], [0.26 * S, 0.07 * S], [0.22 * S, 0.10 * S], [0, 0.10 * S]
    ], 14);
    const loaderHatch = makeMesh('loader_hatch', loaderHatchGeo, matArmorDark);
    loaderHatch.position.set(-0.42 * S, L.turretH + 0.04 * S, -0.22 * S);

    // CITV Thermal Optic Mast on Turret Roof
    const opticMast = makeMesh('turret_thermal_mast', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.24 * S, 0.28 * S, 0.025 * S, 2, 2.4)), matSteel);
    opticMast.position.set(-0.44 * S, L.turretH + 0.16 * S, 0.42 * S);
    const opticLens = makeMesh('turret_thermal_lens', makeRoundedBox(0.16 * S, 0.10 * S, 0.03 * S, 0.008 * S, 1, 2.6), matOptic, false);
    opticLens.position.set(-0.44 * S, L.turretH + 0.18 * S, 0.565 * S);

    // Tall Whip Radio Antenna on Rear-Left Turret Bustle (Rotates with Turret)
    const antBase = makeMesh('radio_antenna_base', bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.14 * S, 0.12 * S, 0.018 * S, 2, 2.4)), matSteel);
    antBase.position.set(0.62 * S, L.turretH + 0.08 * S, -1.06 * S);
    makeStrutBetween('radio_whip_antenna', [0.62 * S, L.turretH + 0.12 * S, -1.06 * S], [0.66 * S, L.turretH + 1.18 * S, -1.24 * S], [0.018 * S, 0.007 * S], matSteel, { embed: 0.02 * S, parent: turretPivot });

    turretPivot.add(cupola, cupolaGlass, loaderHatch, opticMast, opticLens, antBase);
    cupolaGeo.dispose();
    loaderHatchGeo.dispose();

    // Optional Twin Side-Mounted Tusk Missile Pods (Structure Knob)
    if (L.hasMissilePods) {
        const warheadGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.068 * S, 0.12 * S], [0.045 * S, 0.19 * S], [0, 0.23 * S]
        ], 10);
        warheadGeo.rotateX(Math.PI * 0.5);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const podX = sgn * 1.38 * S;
            const podY = 0.56 * S;
            const podZ = -0.24 * S;

            makeStrutBetween(`missile_pod_pylon_${tag}`, [sgn * 0.96 * S, 0.48 * S, podZ], [podX, podY, podZ], 0.095 * S, matSteel, { embed: 0.04 * S, parent: turretPivot });
            const podBody = markNamedPart(makeMesh(`missile_pod_housing_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.44 * S, 1.06 * S, 0.032 * S, 2, 2.4)), matArmor));
            podBody.position.set(podX, podY, podZ);
            const podFace = makeMesh(`missile_pod_face_${tag}`, makeRecessedPanel(0.44 * S, 0.36 * S, 0.08 * S, 0.025 * S, 0.045 * S, 0.008 * S), matArmorDark);
            podFace.position.set(podX, podY, podZ + 0.51 * S);
            const podVent = makeMesh(`missile_pod_vent_${tag}`, makeRecessedPanel(0.40 * S, 0.32 * S, 0.07 * S, 0.025 * S, 0.036 * S, 0.008 * S), matSteel);
            podVent.rotation.y = Math.PI;
            podVent.position.set(podX, podY, podZ - 0.51 * S);
            turretPivot.add(podBody, podFace, podVent);

            for (const rowY of [-0.085 * S, 0.085 * S]) {
                for (const colX of [-0.13 * S, 0, 0.13 * S]) {
                    const wh = makeMesh(`missile_warhead_${tag}_${Math.round((colX + 1) * 10)}_${rowY > 0 ? 't' : 'b'}`, warheadGeo, matWarhead);
                    wh.position.set(podX + colX, podY + rowY, podZ + 0.46 * S);
                    turretPivot.add(wh);
                }
            }
        }
        warheadGeo.dispose();
    }

    // Barrel Pitch Pivot -> Twin Mantlet & Recoil Slide Pivot
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, L.mantletLocalY, L.mantletLocalZ], {
        role: 'turret_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-22, 8] }
    }));

    const mantlet = markNamedPart(makeMesh('twin_gun_mantlet', bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.46 * S, 0.44 * S, 0.045 * S, 2, 2.4)), matArmorDark));
    mantlet.position.set(0, 0, 0.06 * S);
    const coaxPod = makeMesh('coaxial_laser_designator', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.36 * S, 0.018 * S, 2, 2.4)), matSteel);
    coaxPod.position.set(0, 0.06 * S, 0.24 * S);
    const coaxLens = makeMesh('coaxial_laser_lens', makeRoundedBox(0.08 * S, 0.06 * S, 0.025 * S, 0.006 * S, 1, 2.6), matOptic, false);
    coaxLens.position.set(0, 0.06 * S, 0.425 * S);
    barrelPitchPivot.add(mantlet, coaxPod, coaxLens);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0], {
        role: 'weapon_recoil', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, slideAxis: [0, 0, 1]
    }));

    // Sculpted Watertight Twin 155mm Cannons (Breech -> Thermal Sleeve -> Bore Evacuator -> Muzzle Brake)
    const bLen = L.barrelLen;
    const barrelProfile = [
        [0, 0],
        [0.145 * S, 0],
        [0.145 * S, bLen * 0.22],
        [0.115 * S, bLen * 0.26],
        [0.110 * S, bLen * 0.44],
        [0.148 * S, bLen * 0.48],
        [0.148 * S, bLen * 0.62],
        [0.102 * S, bLen * 0.65],
        [0.092 * S, bLen * 0.88],
        [0.132 * S, bLen * 0.90],
        [0.132 * S, bLen],
        [0.064 * S, bLen],
        [0.064 * S, bLen - 0.14 * S],
        [0, bLen - 0.14 * S]
    ];
    const barrelGeo = makeLatheProfile(barrelProfile, 16);
    barrelGeo.rotateX(Math.PI * 0.5);

    const muzzleBrakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.24 * S, 0.34 * S, 0.024 * S, 2, 2.4));
    const recuperatorGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.052 * S, bLen * 0.34], [0, bLen * 0.34]
    ], 10);
    recuperatorGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * L.barrelSpreadX;
        const barrel = markNamedPart(makeMesh(`main_cannon_barrel_${tag}`, barrelGeo, matSteel));
        barrel.position.set(bx, 0, 0.14 * S);
        const brake = makeMesh(`cannon_muzzle_brake_${tag}`, muzzleBrakeGeo, matArmorDark);
        brake.position.set(bx, 0, 0.14 * S + bLen - 0.14 * S);
        const recup = makeMesh(`cannon_recuperator_${tag}`, recuperatorGeo, matChrome);
        recup.position.set(bx, -0.14 * S, 0.16 * S);
        recoilPivot.add(barrel, brake, recup);
    }
    barrelGeo.dispose();
    muzzleBrakeGeo.dispose();
    recuperatorGeo.dispose();

    // Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, L.hullDeckY - 0.24 * S, 0.96 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, 0.14 * S + L.barrelLen + 0.04 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('pintle_mount', turretPivot, [0.38 * S, L.turretH + 0.28 * S, -0.04 * S], [0, 0, 0], { accepts: ['weapon_ranged'] });

    addAutoCollider(chassisPivot, { name: 'col_tank_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turretBody, { name: 'col_tank_turret', type: 'box', parentNode: turretPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_tank_barrels', type: 'box', parentNode: barrelPitchPivot,
        center: [0, 0, 0.14 * S + L.barrelLen * 0.5],
        halfExtents: [0.42 * S, 0.18 * S, L.barrelLen * 0.5],
        layer: 'vehicle'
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
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}