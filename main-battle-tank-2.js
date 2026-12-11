// Asset: main_battle_tank | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Blueprint: 16A_wheeled_aircraft Main Battle Tank (tracked chassis, 360° turret, pitching recoil barrel, openable cupola hatch)
// Rig: wheeled_vehicle | Single-root chassis_pivot -> (wheel_fl/fr/rl/rr_pivot, turret_pivot -> barrel_pitch_pivot -> recoil_pivot, hatch_pivot)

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
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'rotating_turret', 'recoil_cannon', 'openable_hatch'],
    sceneTags: ['tank', 'battle_tank', 'military', 'armored', 'tracked', 'heavy_armor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_sand', 'arctic_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 2.35, min: 1.85, max: 2.85, step: 0.25 },
        hasSideSkirts: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Vanguard', values: { colorway: 'olive_drab', accentColor: '', barrelLength: 2.35, hasSideSkirts: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert Recon', values: { colorway: 'desert_sand', accentColor: '', barrelLength: 1.85, hasSideSkirts: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Siege Open', values: { colorway: 'olive_drab', accentColor: '', barrelLength: 2.85, hasSideSkirts: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Arctic Night Ops', values: { colorway: 'arctic_slate', accentColor: '#00E5FF', barrelLength: 2.35, hasSideSkirts: true, openAmount: 0.2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Sandstorm Striker', values: { colorway: 'desert_sand', accentColor: '#FF9E2C', barrelLength: 2.6, hasSideSkirts: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['armored_personnel_carrier', 'tank_shell_round', 'anti_tank_barricade', 'military_supply_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeBeveledExtrude, makeLoftSurface, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, buildTrackAssembly,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_sand', 'arctic_slate'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 1.85, 2.85, 2.35);
    const hasSideSkirts = options.hasSideSkirts !== undefined ? Boolean(options.hasSideSkirts) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, hasSideSkirts, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: { armor: '#4E5D46', armorAlt: '#3D4A36', trim: '#2A2F33', metal: '#58626C', rim: '#434E3D', tarp: '#7A684C', light: '#FFDC96', optic: '#00E5FF', decal: '#EEF3E6' },
        desert_sand: { armor: '#C9AE82', armorAlt: '#A88E64', trim: '#342E28', metal: '#665E54', rim: '#9C845C', tarp: '#6B583E', light: '#FFE4A8', optic: '#FF9E2C', decal: '#2C2620' },
        arctic_slate: { armor: '#7E8E9E', armorAlt: '#5C6C7C', trim: '#232A32', metal: '#92A2B2', rim: '#697988', tarp: '#485563', light: '#B8F2FF', optic: '#00E5FF', decal: '#F2F7FC' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const opticHex = resolveHex(accentColor, pal.optic);
    const headlightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        hullW: 1.54 * S,
        hullDeckY: 1.06 * S,
        hullBotY: 0.30 * S,
        trackX: 1.02 * S,
        beltW: 0.44 * S,
        beltThick: 0.065 * S,
        rRoadWheel: 0.28 * S,
        rSprocket: 0.30 * S,
        trackCenterY: 0.345 * S,
        zTrackFront: 1.66 * S,
        zTrackRear: -1.66 * S,
        sponsonX: 1.04 * S,
        sponsonW: 0.56 * S,
        turretZ: 0.06 * S,
        turretBaseY: 1.11 * S,
        turretH: 0.62 * S,
        rTurretRing: 0.76 * S,
        barrelLen: barrelLength * S,
        rBarrel: 0.072 * S,
        recoilStroke: 0.34 * S,
        rCupola: 0.28 * S,
        rDrum: 0.17 * S
    });

    const matArmor = makeMat('mat_tank_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.58, metalness: 0.16, hdrMetalness: 0.28, microKind: 'panel_lines'
    });
    const matArmorAlt = makeMat('mat_tank_armor_alt', 'secondary_trim', {
        color: pal.armorAlt, roughness: 0.64, metalness: 0.14, hdrMetalness: 0.24, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_tank_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.08, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_tank_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_tank_brass', 'metal_hardware', {
        color: '#C79B4B', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrackBelt = makeMat('mat_track_belt', 'secondary_trim', {
        color: '#25292E', roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matTrackPad = makeMat('mat_track_pad', 'metal_hardware', {
        color: '#3F464E', roughness: 0.52, metalness: 0.44, hdrMetalness: 0.74
    });
    const matWheelRubber = makeMat('mat_wheel_rubber', 'secondary_trim', {
        color: '#1E2227', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y'
    });
    const matWheelRim = makeMat('mat_wheel_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.78, aoAxis: 'radial_y'
    });
    const matTarp = makeMat('mat_tank_tarp', 'cloth_accent', {
        color: pal.tarp, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_tank_glass', 'glass_clear', {
        color: '#7EC8E8', roughness: 0.10, metalness: 0.22, transparent: true, opacity: 0.62, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_tank_headlight', 'emissive_core', {
        color: headlightHex, roughness: 0.14, metalness: 0.05,
        emissive: headlightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: headlightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: headlightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_tank_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.16, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });
    const matOptic = makeMat('mat_tank_optic', 'emissive_core', {
        color: opticHex, roughness: 0.12, metalness: 0.10,
        emissive: opticHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: opticHex, dayEmissiveIntensity: 0.35,
        nightEmissive: opticHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalTurretSide = makeCanvasDecal('decal_turret_marking', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.decal;
        ctx.fillStyle = pal.decal;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(44, h * 0.68);
        ctx.lineTo(116, h * 0.24);
        ctx.lineTo(188, h * 0.68);
        ctx.stroke();
        ctx.fillRect(216, h * 0.22, 12, h * 0.56);
        ctx.font = 'bold 118px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('04', 252, h * 0.52, 220);
    }, { width: 512, height: 256, roughness: 0.65, metalness: 0.05 });

    const decalGlacis = makeCanvasDecal('decal_glacis_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.decal;
        ctx.fillStyle = pal.decal;
        ctx.lineWidth = 8;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.font = 'bold 88px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('V-04', w * 0.5, h * 0.52, w - 80);
    }, { width: 512, height: 256, roughness: 0.68, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const ox = rHex(applied.accentColor, p.optic);
        const hx = rHex(applied.accentColor, p.light);
        if (matByName.mat_tank_armor) matByName.mat_tank_armor.color.set(p.armor);
        if (matByName.mat_tank_armor_alt) matByName.mat_tank_armor_alt.color.set(p.armorAlt);
        if (matByName.mat_wheel_rim) matByName.mat_wheel_rim.color.set(p.rim);
        if (matByName.mat_tank_tarp) matByName.mat_tank_tarp.color.set(p.tarp);
        if (matByName.mat_tank_headlight) {
            matByName.mat_tank_headlight.color.set(hx);
            setDayEmissive(matByName.mat_tank_headlight, hx, 0.28);
            setNightEmissive(matByName.mat_tank_headlight, hx, 1.55);
        }
        if (matByName.mat_tank_optic) {
            matByName.mat_tank_optic.color.set(ox);
            setDayEmissive(matByName.mat_tank_optic, ox, 0.35);
            setNightEmissive(matByName.mat_tank_optic, ox, 1.45);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const hullColliders = [];

    const hullProfile = [
        [-1.82 * S, L.hullBotY + 0.04 * S],
        [1.46 * S, L.hullBotY],
        [2.02 * S, 0.72 * S],
        [1.10 * S, L.hullDeckY],
        [-1.90 * S, L.hullDeckY],
        [-2.02 * S, 0.76 * S]
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hullProfile, L.hullW, 0.032 * S, {
        axis: 'x', cornerRadius: 0.035 * S, bevelSegments: 2
    }));
    const hullMesh = markNamedPart(makeMesh('tank_main_hull', hullGeo, matArmor));
    chassisPivot.add(hullMesh);
    hullColliders.push(hullMesh);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const trackAsm = buildTrackAssembly(
            `track_belt_${side}`, chassisPivot,
            L.zTrackFront, L.zTrackRear, L.trackCenterY, L.rRoadWheel,
            L.beltW, L.beltThick, 12, matTrackBelt, matTrackPad
        );
        trackAsm.position.x = sgn * L.trackX;
        hullColliders.push(trackAsm);

        const sponson = makeMesh(
            `hull_sponson_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.sponsonW, 0.24 * S, 3.86 * S, 0.028 * S, 2, 2.4)),
            matArmor
        );
        sponson.position.set(sgn * L.sponsonX, 0.90 * S, 0.0 * S);
        chassisPivot.add(sponson);
        hullColliders.push(sponson);

        const frontMudguard = makeMesh(
            `mudguard_front_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.sponsonW * 0.96, 0.055 * S, 0.34 * S, 0.012 * S, 2, 2.5)),
            matArmorAlt
        );
        frontMudguard.position.set(sgn * L.sponsonX, 0.78 * S, 1.98 * S);
        frontMudguard.rotation.x = 0.42;
        const rearMudguard = makeMesh(
            `mudguard_rear_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.sponsonW * 0.96, 0.055 * S, 0.30 * S, 0.012 * S, 2, 2.5)),
            matArmorAlt
        );
        rearMudguard.position.set(sgn * L.sponsonX, 0.79 * S, -1.96 * S);
        rearMudguard.rotation.x = -0.38;
        chassisPivot.add(frontMudguard, rearMudguard);

        if (hasSideSkirts) {
            const skirtRail = makeMesh(
                `side_skirt_rail_${side}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.05 * S, 0.38 * S, 3.56 * S, 0.012 * S, 2, 2.5)),
                matArmorAlt
            );
            skirtRail.position.set(sgn * (L.sponsonX + L.sponsonW * 0.5 - 0.015 * S), 0.64 * S, 0.0 * S);
            chassisPivot.add(skirtRail);

            for (let i = 0; i < 5; i++) {
                const zTile = -1.36 * S + i * 0.68 * S;
                const eraTile = makeMesh(
                    `era_skirt_${side}_${i}`,
                    bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.30 * S, 0.60 * S, 0.014 * S, 2, 2.4)),
                    matArmor
                );
                eraTile.position.set(sgn * (L.sponsonX + L.sponsonW * 0.5 + 0.025 * S), 0.64 * S, zTile);
                chassisPivot.add(eraTile);
            }
        }
    }

    const roadWheelGeo = makeLatheProfile([
        [0, -0.17 * S],
        [L.rRoadWheel * 0.78, -0.17 * S],
        [L.rRoadWheel, -0.15 * S],
        [L.rRoadWheel, 0.15 * S],
        [L.rRoadWheel * 0.78, 0.17 * S],
        [0, 0.17 * S]
    ], 16);
    const roadHubGeo = makeLatheProfile([
        [0, -0.185 * S],
        [L.rRoadWheel * 0.66, -0.185 * S],
        [L.rRoadWheel * 0.66, 0.185 * S],
        [L.rRoadWheel * 0.34, 0.215 * S],
        [0, 0.215 * S]
    ], 14);
    const sprocketGeo = makeLatheProfile([
        [0, -0.19 * S],
        [L.rSprocket, -0.18 * S],
        [L.rSprocket * 0.88, -0.06 * S],
        [L.rSprocket * 0.88, 0.06 * S],
        [L.rSprocket, 0.18 * S],
        [L.rSprocket * 0.45, 0.22 * S],
        [0, 0.22 * S]
    ], 14);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (const [endTag, zEnd, isDrive] of [['f', L.zTrackFront, false], ['r', L.zTrackRear, true]]) {
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${endTag}${side}_pivot`, chassisPivot, [sgn * L.trackX, L.trackCenterY, zEnd], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            const rimMesh = makeMesh(`wheel_${endTag}${side}_drum`, isDrive ? sprocketGeo : roadHubGeo, matWheelRim);
            rimMesh.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            wPivot.add(rimMesh);
            if (!isDrive) {
                const tireMesh = makeMesh(`wheel_${endTag}${side}_tire`, roadWheelGeo, matWheelRubber);
                tireMesh.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
                wPivot.add(tireMesh);
            }
            makeStrutBetween(`axle_${endTag}${side}`, [sgn * (L.hullW * 0.45), L.trackCenterY + 0.04 * S, zEnd], [sgn * L.trackX, L.trackCenterY, zEnd], 0.055 * S, matTrim, { parent: chassisPivot });
        }

        const midZs = [-1.06 * S, -0.53 * S, 0.0, 0.53 * S, 1.06 * S];
        for (let i = 0; i < midZs.length; i++) {
            const zm = midZs[i];
            const tire = makeMesh(`roadwheel_tire_${side}_${i}`, roadWheelGeo, matWheelRubber);
            tire.position.set(sgn * L.trackX, L.trackCenterY, zm);
            tire.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            const hub = makeMesh(`roadwheel_hub_${side}_${i}`, roadHubGeo, matWheelRim);
            hub.position.set(sgn * L.trackX, L.trackCenterY, zm);
            hub.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            chassisPivot.add(tire, hub);
            makeStrutBetween(`torsion_arm_${side}_${i}`, [sgn * (L.hullW * 0.46), L.trackCenterY + 0.07 * S, zm - 0.10 * S], [sgn * L.trackX, L.trackCenterY, zm], 0.042 * S, matTrim, { parent: chassisPivot });
        }
    }
    roadWheelGeo.dispose();
    roadHubGeo.dispose();
    sprocketGeo.dispose();

    const driverHood = makeMesh('driver_hatch_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.12 * S, 0.36 * S, 0.02 * S, 2, 2.5)), matArmorAlt);
    driverHood.position.set(0, L.hullDeckY + 0.03 * S, 1.18 * S);
    const driverVisor = makeMesh('driver_periscope_glass', makeRoundedBox(0.32 * S, 0.055 * S, 0.05 * S, 0.008 * S, 1, 2.6), matGlass, false);
    driverVisor.position.set(0, L.hullDeckY + 0.05 * S, 1.36 * S);
    chassisPivot.add(driverHood, driverVisor);

    const glacisBadgeHost = makeMesh('glacis_armor_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S, 0.04 * S, 0.34 * S, 0.008 * S, 2, 2.5)), matArmorAlt);
    glacisBadgeHost.position.set(0, 0.90 * S, 1.56 * S);
    glacisBadgeHost.rotation.x = 0.36;
    chassisPivot.add(glacisBadgeHost);
    mountSurfaceDecal('glacis_stencil_decal', glacisBadgeHost, decalGlacis, [0.46 * S, 0.22 * S], { face: '+y', surfaceOffset: 0.0045 });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hlHousing = makeMesh(`headlight_housing_${side}`, makeRecessedPanel(0.22 * S, 0.14 * S, 0.12 * S, 0.022 * S, 0.04 * S, 0.008 * S), matTrim);
        hlHousing.position.set(sgn * 0.94 * S, 1.05 * S, 1.84 * S);
        const hlLens = makeMesh(`headlight_lens_${side}`, makeRoundedBox(0.15 * S, 0.08 * S, 0.025 * S, 0.008 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.94 * S, 1.05 * S, 1.895 * S);

        const tlHousing = makeMesh(`taillight_housing_${side}`, makeRecessedPanel(0.20 * S, 0.11 * S, 0.08 * S, 0.018 * S, 0.03 * S, 0.006 * S), matTrim);
        tlHousing.rotation.y = Math.PI;
        tlHousing.position.set(sgn * 0.96 * S, 0.94 * S, -1.92 * S);
        const tlLens = makeMesh(`taillight_lens_${side}`, makeRoundedBox(0.14 * S, 0.06 * S, 0.022 * S, 0.006 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.96 * S, 0.94 * S, -1.96 * S);

        const shackle = makeMesh(`tow_shackle_${side}`, makeRoundedBox(0.10 * S, 0.14 * S, 0.16 * S, 0.02 * S, 2, 2.4), matMetal);
        shackle.position.set(sgn * 0.48 * S, 0.58 * S, 1.94 * S);

        const louver = makeMesh(`engine_louver_${side}`, makeRecessedPanel(0.56 * S, 0.045 * S, 0.68 * S, 0.035 * S, 0.025 * S, 0.006 * S, { upAxis: '+y' }), matTrim);
        louver.position.set(sgn * 0.36 * S, L.hullDeckY + 0.012 * S, -1.30 * S);

        const exhaust = makeMesh(`exhaust_muffler_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.16 * S, 0.52 * S, 0.025 * S, 2, 2.5)), matMetal);
        exhaust.position.set(sgn * 0.92 * S, 1.05 * S, -1.46 * S);

        chassisPivot.add(hlHousing, hlLens, tlHousing, tlLens, shackle, louver, exhaust);
    }

    const drumGeo = makeLatheProfile([
        [0, -0.26 * S],
        [L.rDrum, -0.25 * S],
        [L.rDrum, -0.09 * S],
        [L.rDrum * 1.06, -0.07 * S],
        [L.rDrum * 1.06, -0.04 * S],
        [L.rDrum, -0.02 * S],
        [L.rDrum, 0.02 * S],
        [L.rDrum * 1.06, 0.04 * S],
        [L.rDrum * 1.06, 0.07 * S],
        [L.rDrum, 0.09 * S],
        [L.rDrum, 0.25 * S],
        [0, 0.26 * S]
    ], 14);
    drumGeo.rotateZ(Math.PI * 0.5);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const drum = makeMesh(`rear_fuel_drum_${side}`, drumGeo, matArmorAlt);
        drum.position.set(sgn * 0.44 * S, 0.88 * S, -2.14 * S);
        chassisPivot.add(drum);
        makeStrutBetween(`drum_bracket_${side}`, [sgn * 0.44 * S, 0.88 * S, -1.94 * S], [sgn * 0.44 * S, 0.88 * S, -2.14 * S], 0.036 * S, matTrim, { parent: chassisPivot });
    }
    drumGeo.dispose();

    const hullStowBox = makeMesh('sponson_tool_box_r', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.18 * S, 0.72 * S, 0.02 * S, 2, 2.5)), matArmorAlt);
    hullStowBox.position.set(-1.04 * S, 1.09 * S, -0.42 * S);
    chassisPivot.add(hullStowBox);

    const ringGeo = makeLatheProfile([
        [0, 0], [L.rTurretRing, 0], [L.rTurretRing, 0.08 * S], [L.rTurretRing * 0.92, 0.09 * S], [0, 0.09 * S]
    ], 20);
    const turretRing = makeMesh('turret_slew_ring', ringGeo, matTrim);
    turretRing.position.set(0, L.hullDeckY - 0.02 * S, L.turretZ);
    chassisPivot.add(turretRing);
    ringGeo.dispose();

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.turretBaseY, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const mkTurretSec = (halfW, botY, topY, roofHalfW) => [
        [-halfW, botY + 0.06 * S],
        [-halfW * 0.86, botY],
        [halfW * 0.86, botY],
        [halfW, botY + 0.06 * S],
        [halfW * 0.94, topY * 0.62],
        [roofHalfW, topY],
        [-roofHalfW, topY],
        [-halfW * 0.94, topY * 0.62]
    ];
    const turretGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [
            [0, 0, -1.26 * S],
            [0, 0, -0.45 * S],
            [0, 0, 0.38 * S],
            [0, 0, 0.96 * S]
        ],
        [
            { t: 0.0, profile: mkTurretSec(0.76 * S, 0.10 * S, L.turretH * 0.92, 0.64 * S) },
            { t: 0.36, profile: mkTurretSec(0.96 * S, 0.0, L.turretH, 0.76 * S) },
            { t: 0.74, profile: mkTurretSec(0.92 * S, 0.0, L.turretH * 0.96, 0.68 * S) },
            { t: 1.0, profile: mkTurretSec(0.56 * S, 0.04 * S, L.turretH * 0.78, 0.42 * S) }
        ],
        { tubularSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    ));
    const turretMesh = markNamedPart(makeMesh('turret_armor_shell', turretGeo, matArmor));
    turretPivot.add(turretMesh);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheekPlate = makeMesh(
            `turret_cheek_plate_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.36 * S, 0.82 * S, 0.016 * S, 2, 2.5)),
            matArmorAlt
        );
        cheekPlate.position.set(sgn * 0.92 * S, L.turretH * 0.48, -0.08 * S);
        cheekPlate.rotation.z = sgn * 0.18;
        turretPivot.add(cheekPlate);
        mountSurfaceDecal(`turret_marking_${side}`, cheekPlate, decalTurretSide, [0.58 * S, 0.26 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005
        });

        const smokeBase = makeMesh(`smoke_launcher_base_${side}`, makeRoundedBox(0.14 * S, 0.12 * S, 0.22 * S, 0.015 * S, 2, 2.5), matTrim);
        smokeBase.position.set(sgn * 0.78 * S, L.turretH * 0.64, 0.56 * S);
        smokeBase.rotation.y = sgn * 0.38;
        turretPivot.add(smokeBase);

        const tubeGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.20 * S], [0.024 * S, 0.20 * S], [0, 0.14 * S]], 8);
        for (let k = 0; k < 3; k++) {
            const tube = makeMesh(`smoke_tube_${side}_${k}`, tubeGeo, matMetal);
            tube.position.set(sgn * (0.82 * S + k * 0.02 * S), L.turretH * 0.70, 0.52 * S + k * 0.055 * S);
            tube.rotation.set(0.68, sgn * 0.42, -sgn * 0.28);
            turretPivot.add(tube);
        }
        tubeGeo.dispose();
    }

    const bustleBox = makeMesh('turret_bustle_rack', makeRecessedPanel(1.24 * S, 0.26 * S, 0.34 * S, 0.04 * S, 0.16 * S, 0.01 * S, { upAxis: '+y' }), matTrim);
    bustleBox.position.set(0, L.turretH * 0.66, -1.34 * S);
    const tarpRoll = makeMesh('bustle_tarp_roll', makeTaperedTube([[-0.52 * S, L.turretH * 0.78, -1.34 * S], [0.18 * S, L.turretH * 0.80, -1.34 * S]], [0.11 * S, 0.105 * S], 10, 10, { capEnds: true }), matTarp);
    turretPivot.add(bustleBox, tarpRoll);

    const antenna = makeMesh('radio_whip_antenna', makeTaperedTube([[0.58 * S, L.turretH * 0.88, -1.04 * S], [0.60 * S, L.turretH + 0.56 * S, -1.08 * S], [0.64 * S, L.turretH + 1.08 * S, -1.16 * S]], [0.022 * S, 0.011 * S, 0.005 * S], 10, 8, { capEnds: true }), matTrim);
    turretPivot.add(antenna);

    const opticHousing = makeMesh('gunner_optic_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.22 * S, 0.30 * S, 0.02 * S, 2, 2.5)), matArmorAlt);
    opticHousing.position.set(-0.36 * S, L.turretH + 0.08 * S, 0.32 * S);
    const opticLens = makeMesh('gunner_optic_lens', makeRoundedBox(0.18 * S, 0.10 * S, 0.03 * S, 0.008 * S, 1, 2.6), matOptic, false);
    opticLens.position.set(-0.36 * S, L.turretH + 0.09 * S, 0.47 * S);
    turretPivot.add(opticHousing, opticLens);

    const cupolaGeo = makeLatheProfile([
        [0, 0], [L.rCupola, 0], [L.rCupola, 0.14 * S], [L.rCupola * 0.90, 0.15 * S], [0, 0.15 * S]
    ], 16);
    const cupolaMesh = makeMesh('commander_cupola', cupolaGeo, matArmorAlt);
    cupolaMesh.position.set(0.32 * S, L.turretH - 0.02 * S, -0.18 * S);
    turretPivot.add(cupolaMesh);
    cupolaGeo.dispose();

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', turretPivot, [0.32 * S, L.turretH + 0.13 * S, -0.18 * S - L.rCupola * 0.88], {
        role: 'hatch_hinge', axes: ['x'], limitsDeg: { x: [-110, 0] }
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_offset', { rot: [-openAmount * 1.65, 0, 0] });
    const hatchLidGeo = makeLatheProfile([
        [0, 0], [L.rCupola * 0.96, 0], [L.rCupola * 0.92, 0.055 * S], [0, 0.065 * S]
    ], 16);
    const hatchLid = makeMesh('commander_hatch_lid', hatchLidGeo, matArmor);
    hatchLid.position.set(0, 0, L.rCupola * 0.88);
    const hatchHandle = makeMesh('commander_hatch_handle', makeRoundedBox(0.14 * S, 0.03 * S, 0.035 * S, 0.008 * S, 1, 2.6), matMetal);
    hatchHandle.position.set(0, 0.075 * S, L.rCupola * 1.42);
    hatchOffset.add(hatchLid, hatchHandle);
    hatchLidGeo.dispose();

    const pintlePost = makeStrutBetween('pintle_post', [0.32 * S, L.turretH + 0.08 * S, 0.06 * S], [0.32 * S, L.turretH + 0.30 * S, 0.06 * S], 0.024 * S, matMetal, { parent: turretPivot });
    const mgReceiver = makeMesh('commander_mg_receiver', bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.10 * S, 0.42 * S, 0.012 * S, 2, 2.5)), matTrim);
    mgReceiver.position.set(0.32 * S, L.turretH + 0.33 * S, 0.10 * S);
    const mgAmmoBox = makeMesh('commander_mg_ammo', makeRoundedBox(0.11 * S, 0.13 * S, 0.18 * S, 0.012 * S, 2, 2.5), matBrass);
    mgAmmoBox.position.set(0.41 * S, L.turretH + 0.30 * S, 0.10 * S);
    const mgBarrel = makeMesh('commander_mg_barrel', makeTaperedTube([[0.32 * S, L.turretH + 0.34 * S, 0.30 * S], [0.32 * S, L.turretH + 0.34 * S, 0.72 * S]], [0.02 * S, 0.015 * S], 6, 8, { capEnds: true }), matMetal);
    turretPivot.add(pintlePost, mgReceiver, mgAmmoBox, mgBarrel);

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, L.turretH * 0.46, 0.84 * S], {
        role: 'barrel_pitch', axes: ['x'], limitsDeg: { x: [-22, 10] }
    }));

    const mantlet = markNamedPart(makeMesh('cannon_mantlet', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.36 * S, 0.34 * S, 0.032 * S, 2, 2.4)), matArmorAlt));
    mantlet.position.set(0, 0, 0.04 * S);
    barrelPitchPivot.add(mantlet);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0], {
        role: 'cannon_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const bl = L.barrelLen;
    const rb = L.rBarrel;
    const barrelGeo = makeLatheProfile([
        [0, 0.06 * S],
        [rb * 1.48, 0.08 * S],
        [rb * 1.42, bl * 0.24],
        [rb * 1.08, bl * 0.26],
        [rb * 1.02, bl * 0.44],
        [rb * 1.56, bl * 0.48],
        [rb * 1.56, bl * 0.64],
        [rb * 0.94, bl * 0.67],
        [rb * 0.84, bl * 0.92],
        [rb * 1.24, bl * 0.94],
        [rb * 1.24, bl],
        [rb * 0.62, bl],
        [rb * 0.56, bl - 0.14 * S],
        [0, bl - 0.16 * S]
    ], 16);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = markNamedPart(makeMesh('main_cannon_barrel', barrelGeo, matMetal));
    recoilPivot.add(barrelMesh);
    barrelGeo.dispose();

    const muzzleCollar = makeMesh('muzzle_brake_collar', bakeConvexEdgeHighlight(makeRoundedBox(rb * 2.75, rb * 2.15, 0.22 * S, 0.018 * S, 2, 2.5)), matTrim);
    muzzleCollar.position.set(0, 0, bl - 0.10 * S);
    recoilPivot.add(muzzleCollar);

    addSocket('driver_seat', chassisPivot, [0, 0.72 * S, 0.84 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, bl + 0.05 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('pintle_mount', turretPivot, [0.32 * S, L.turretH + 0.34 * S, 0.10 * S], [0, 0, 0], { accepts: ['weapon_ranged'] });

    addAutoCollider(hullColliders, { name: 'col_tank_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider([turretMesh, cupolaMesh], { name: 'col_tank_turret', type: 'box', parentNode: turretPivot, layer: 'vehicle' });
    addAutoCollider([barrelMesh, muzzleCollar], { name: 'col_tank_barrel', type: 'box', parentNode: recoilPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rRoadWheel.toFixed(4)),
            wheelbase: Number((L.zTrackFront - L.zTrackRear).toFixed(4))
        }
    });
}