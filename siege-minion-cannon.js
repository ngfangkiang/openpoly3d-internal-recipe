// Asset: siege_minion_cannon | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Wheeled vinyl-chibi siege minion cannon with articulated steering, spoked iron-oak wheels,
// elevated rotating turret, prismatic recoil barrel, arcane core, and modular armor/ammo racks.

export const meta = {
    id: 'siege_minion_cannon',
    name: 'Siege Minion Cannon',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'rotating_turret', 'recoil_cannon'],
    sceneTags: ['siege', 'cannon', 'minion', 'artillery', 'wheeled', 'fantasy_military', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'order_cobalt', options: ['order_cobalt', 'chaos_crimson', 'emerald_bastion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 1.20, min: 0.95, max: 1.45, step: 0.05 },
        hasArmorShield: { type: 'boolean', group: 'structure', default: true },
        hasAmmoRack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Order Siege Minion',
            values: { colorway: 'order_cobalt', accentColor: '', barrelLength: 1.20, hasArmorShield: true, hasAmmoRack: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Scout Mortar',
            values: { colorway: 'emerald_bastion', accentColor: '', barrelLength: 0.95, hasArmorShield: false, hasAmmoRack: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Crimson Bombard',
            values: { colorway: 'chaos_crimson', accentColor: '#FF9E2C', barrelLength: 1.45, hasArmorShield: true, hasAmmoRack: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Arcane Night Siege',
            values: { colorway: 'order_cobalt', accentColor: '#00E5FF', barrelLength: 1.25, hasArmorShield: true, hasAmmoRack: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open-Mantlet Bombard',
            values: { colorway: 'chaos_crimson', accentColor: '#FF3B6B', barrelLength: 1.35, hasArmorShield: false, hasAmmoRack: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['melee_minion_footman', 'caster_minion_mage', 'lane_defense_turret', 'siege_cannonball_ammo'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildElevatedTurret,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeCurvedPatch,
        makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['order_cobalt', 'chaos_crimson', 'emerald_bastion'], 'order_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.95, 1.45, 1.20);
    const hasArmorShield = options.hasArmorShield !== undefined ? Boolean(options.hasArmorShield) : true;
    const hasAmmoRack = options.hasAmmoRack !== undefined ? Boolean(options.hasAmmoRack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, hasArmorShield, hasAmmoRack, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        order_cobalt: { armor: '#2F6FD6', wood: '#9C6B3F', iron: '#3A414A', brass: '#D4A24C', leather: '#5A3A22', core: '#00E5FF' },
        chaos_crimson: { armor: '#C93B4B', wood: '#6E4726', iron: '#30363F', brass: '#E0AC4F', leather: '#472B19', core: '#FF9E2C' },
        emerald_bastion: { armor: '#3B8C5A', wood: '#8C6038', iron: '#3B4249', brass: '#C99A4E', leather: '#523724', core: '#38F2A6' }
    };
    const pal = PALETTES[colorway] || PALETTES.order_cobalt;
    const coreHex = resolveHex(accentColor, pal.core);

    const chassisLVal = 1.84 * S;
    const chassisWVal = 1.06 * S;
    const rWheelVal = 0.34 * S;
    const tireWVal = 0.16 * S;
    const barrelLenVal = barrelLength * S;

    const L = strictLayout({
        S,
        chassisL: chassisLVal,
        chassisW: chassisWVal,
        groundClearance: 0.24 * S,
        deckY: 0.68 * S,
        rWheel: rWheelVal,
        tireW: tireWVal,
        frontAxleZ: 0.56 * S,
        rearAxleZ: -0.56 * S,
        trackHalfW: 0.64 * S,
        turretZ: -0.06 * S,
        barrelLen: barrelLenVal,
        rBarrelBase: 0.195 * S,
        rBarrelMid: 0.155 * S,
        rBarrelMuzzle: 0.185 * S,
        rBall: 0.082 * S,
        rKeg: 0.115 * S,
        rCore: 0.092 * S,
        rEye: 0.044 * S,
        hasArmorShield,
        hasAmmoRack
    });

    const matArmor = makeMat('mat_siege_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.38, metalness: 0.18, hdrClearcoat: 0.35, weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_siege_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matIron = makeMat('mat_siege_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.44, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_siege_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matLeather = makeMat('mat_siege_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather'
    });
    const matWheelWood = makeMat('mat_wheel_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.78, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x'
    });
    const matWheelIron = makeMat('mat_wheel_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.46, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal', aoAxis: 'radial_x'
    });
    const matWheelBrass = makeMat('mat_wheel_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#AEE4FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matCore = makeMat('mat_arcane_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.05,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('decal_siege_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.armor, primaryColor: pal.brass, accentColor: coreHex, transparentBg: false
        });
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.16)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VII', w * 0.5, h * 0.78, w * 0.52);
    }, { size: 512, roughness: 0.36, metalness: 0.15, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.order_cobalt;
        const cx = rHex(applied.accentColor, p.core);
        if (matByName.mat_siege_armor) matByName.mat_siege_armor.color.set(p.armor);
        if (matByName.mat_siege_wood) matByName.mat_siege_wood.color.set(p.wood);
        if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.wood);
        if (matByName.mat_siege_iron) matByName.mat_siege_iron.color.set(p.iron);
        if (matByName.mat_wheel_iron) matByName.mat_wheel_iron.color.set(p.iron);
        if (matByName.mat_siege_brass) matByName.mat_siege_brass.color.set(p.brass);
        if (matByName.mat_wheel_brass) matByName.mat_wheel_brass.color.set(p.brass);
        if (matByName.mat_siege_leather) matByName.mat_siege_leather.color.set(p.leather);
        if (matByName.mat_arcane_core) {
            matByName.mat_arcane_core.color.set(cx);
            setDayEmissive(matByName.mat_arcane_core, cx, 0.35);
            setNightEmissive(matByName.mat_arcane_core, cx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.chassisL, width: L.chassisW, groundClearance: L.groundClearance, beltlineY: L.deckY,
        hoodSlopeDrop: 0.04 * S, trunkSlopeDrop: 0.03 * S, hoodLength: 0.28 * S, trunkLength: 0.24 * S,
        bevel: 0.025 * S, cornerRadius: 0.04 * S,
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    const chassisHull = markNamedPart(makeMesh('siege_oak_hull', chassisGeo, matWood));
    chassisPivot.add(chassisHull);
    chassisGeo.dispose();

    const deckPlank = makeMesh('siege_upper_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW * 0.94, 0.065 * S, L.chassisL * 0.88, 0.016 * S, 2, 2.5)), matIron);
    deckPlank.position.set(0, L.deckY + 0.018 * S, 0);
    chassisPivot.add(deckPlank);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`chassis_iron_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.085 * S, L.chassisL * 0.86, 0.014 * S, 2, 2.4)), matIron);
        rail.position.set(sgn * (L.chassisW * 0.5 + 0.008 * S), L.deckY - 0.055 * S, 0);
        chassisPivot.add(rail);

        for (const [zTag, zOff] of [['f', 0.42], ['r', -0.42]]) {
            const bracket = makeMesh(`corner_brass_bracket_${zTag}${tag}`, makeRoundedBox(0.075 * S, 0.11 * S, 0.12 * S, 0.015 * S, 2, 2.4), matBrass);
            bracket.position.set(sgn * (L.chassisW * 0.5 + 0.006 * S), L.deckY - 0.055 * S, zOff * L.chassisL);
            chassisPivot.add(bracket);
        }
    }

    const prowHood = markNamedPart(makeMesh('minion_prow_hood', bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW * 0.78, 0.34 * S, 0.38 * S, 0.055 * S, 2, 2.35, 0.86)), matArmor));
    prowHood.position.set(0, L.deckY + 0.14 * S, L.chassisL * 0.44);
    chassisPivot.add(prowHood);

    const visorRecess = makeMesh('minion_visor_recess', makeRecessedPanel(L.chassisW * 0.62, 0.14 * S, 0.075 * S, 0.022 * S, 0.042 * S, 0.008 * S), matIron);
    visorRecess.position.set(0, L.deckY + 0.145 * S, L.chassisL * 0.44 + 0.175 * S);
    chassisPivot.add(visorRecess);

    const eyeGeo = makeLatheProfile([[0, -L.rEye * 0.5], [L.rEye, -L.rEye * 0.15], [L.rEye, L.rEye * 0.25], [0, L.rEye * 0.55]], lodSeg(12, 8));
    eyeGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const eye = makeMesh(`minion_eye_${sgn > 0 ? 'l' : 'r'}`, eyeGeo, matCore, false);
        eye.position.set(sgn * 0.145 * S, L.deckY + 0.145 * S, L.chassisL * 0.44 + 0.195 * S);
        chassisPivot.add(eye);
    }
    eyeGeo.dispose();

    const ramBar = makeMesh('front_ram_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW * 0.96, 0.13 * S, 0.16 * S, 0.028 * S, 2, 2.4)), matIron);
    ramBar.position.set(0, L.groundClearance + 0.14 * S, L.chassisL * 0.5 + 0.045 * S);
    chassisPivot.add(ramBar);

    const spikeGeo = makeLatheProfile([[0, 0], [0.048 * S, 0.005 * S], [0.036 * S, 0.05 * S], [0, 0.155 * S]], lodSeg(8, 6));
    spikeGeo.rotateX(Math.PI * 0.5);
    for (const [idx, xOff] of [-0.32, 0, 0.32].entries()) {
        const spike = makeMesh(`ram_spike_${idx + 1}`, spikeGeo, matBrass);
        spike.position.set(xOff * S, L.groundClearance + 0.14 * S, L.chassisL * 0.5 + 0.105 * S);
        chassisPivot.add(spike);
    }
    spikeGeo.dispose();

    const medallionGeo = makeLatheProfile([[0, 0], [0.135 * S, 0], [0.135 * S, 0.022 * S], [0.118 * S, 0.032 * S], [0, 0.032 * S]], lodSeg(16, 10));
    medallionGeo.rotateX(Math.PI * 0.5);
    const frontMedallion = makeMesh('prow_crest_medallion', medallionGeo, matBrass);
    frontMedallion.position.set(0, L.groundClearance + 0.31 * S, L.chassisL * 0.5 + 0.006 * S);
    chassisPivot.add(frontMedallion);
    medallionGeo.dispose();
    mountSurfaceDecal('decal_front_crest', frontMedallion, crestDecalMat, [0.21 * S, 0.21 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto'
    });

    const footboard = makeMesh('rear_gunner_footboard', bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW * 0.82, 0.055 * S, 0.30 * S, 0.014 * S, 2, 2.5)), matWood);
    footboard.position.set(0, L.groundClearance + 0.09 * S, -L.chassisL * 0.5 - 0.10 * S);
    chassisPivot.add(footboard);

    const spadeBlade = makeMesh('rear_stabilizer_spade', bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW * 0.66, 0.16 * S, 0.055 * S, 0.012 * S, 2, 2.4)), matIron);
    spadeBlade.position.set(0, L.groundClearance - 0.02 * S, -L.chassisL * 0.5 - 0.28 * S);
    spadeBlade.rotation.x = 0.42;
    chassisPivot.add(spadeBlade);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`stabilizer_strut_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.24 * S, L.groundClearance + 0.12 * S, -L.chassisL * 0.46], [sgn * 0.22 * S, L.groundClearance - 0.01 * S, -L.chassisL * 0.5 - 0.26 * S], 0.028 * S, matIron, { parent: chassisPivot });
    }

    const turret = buildElevatedTurret(chassisPivot, {
        scale: S,
        baseY: L.deckY + 0.048 * S,
        turretZ: L.turretZ,
        pivotName: 'turret_pivot',
        maxDepressDeg: 10,
        barrelOffsetZ: 0.04 * S,
        trunnionHeight: 0.28 * S,
        cradleHalfW: 0.27 * S,
        autoCradle: true,
        recoilStroke: 0.18 * S
    }, { frame: matIron, trim: matBrass, armor: matArmor });
    markNamedPart(turret.turretYaw);
    markNamedPart(turret.barrelPitch);
    markNamedPart(turret.recoilPivot);

    const collarGeo = makeLatheProfile([
        [0.34 * S, 0], [0.38 * S, 0.02 * S], [0.38 * S, 0.075 * S], [0.34 * S, 0.095 * S],
        [0.30 * S, 0.095 * S], [0.30 * S, 0]
    ], lodSeg(18, 12));
    const turretCollar = makeMesh('turret_armor_collar', collarGeo, matArmor);
    turretCollar.position.set(0, 0.01 * S, 0);
    turret.turretYaw.add(turretCollar);
    collarGeo.dispose();

    const barrelProfile = [
        [0, -0.34 * S],
        [0.09 * S, -0.34 * S],
        [L.rBarrelBase * 0.88, -0.26 * S],
        [L.rBarrelBase, -0.16 * S],
        [L.rBarrelBase * 0.96, 0.08 * S],
        [L.rBarrelMid, L.barrelLen * 0.58],
        [L.rBarrelMid * 0.94, L.barrelLen * 0.78],
        [L.rBarrelMuzzle, L.barrelLen * 0.88],
        [L.rBarrelMuzzle * 1.04, L.barrelLen],
        [L.rBarrelMuzzle * 0.64, L.barrelLen],
        [L.rBarrelMuzzle * 0.58, L.barrelLen * 0.76],
        [0, L.barrelLen * 0.72]
    ];
    const barrelGeo = makeLatheProfile(barrelProfile, lodSeg(20, 12));
    barrelGeo.rotateX(Math.PI * 0.5);
    const cannonBarrel = markNamedPart(makeMesh('cannon_main_barrel', barrelGeo, matIron));
    turret.recoilPivot.add(cannonBarrel);
    barrelGeo.dispose();

    const bandSpec = [
        { name: 'barrel_band_breech', z: -0.14 * S, r: L.rBarrelBase + 0.018 * S, w: 0.068 * S },
        { name: 'barrel_band_mid', z: L.barrelLen * 0.34, r: L.rBarrelMid + 0.022 * S, w: 0.062 * S },
        { name: 'barrel_band_muzzle', z: L.barrelLen * 0.90, r: L.rBarrelMuzzle + 0.016 * S, w: 0.075 * S }
    ];
    for (const b of bandSpec) {
        const bGeo = makeLatheProfile([
            [b.r - 0.025 * S, -b.w * 0.5], [b.r, -b.w * 0.42], [b.r, b.w * 0.42], [b.r - 0.025 * S, b.w * 0.5]
        ], lodSeg(18, 12));
        bGeo.rotateX(Math.PI * 0.5);
        const bandMesh = makeMesh(b.name, bGeo, matBrass);
        bandMesh.position.set(0, 0, b.z);
        turret.recoilPivot.add(bandMesh);
        bGeo.dispose();
    }

    const cascabelGeo = makeLatheProfile([
        [0, -0.02 * S], [0.055 * S, 0], [0.042 * S, 0.045 * S], [0.078 * S, 0.085 * S], [0.068 * S, 0.135 * S], [0, 0.155 * S]
    ], lodSeg(12, 8));
    cascabelGeo.rotateX(-Math.PI * 0.5);
    const cascabel = makeMesh('cannon_breech_knob', cascabelGeo, matBrass);
    cascabel.position.set(0, 0, -0.33 * S);
    turret.recoilPivot.add(cascabel);
    cascabelGeo.dispose();

    const ironSight = makeMesh('cannon_front_sight', makeRoundedBox(0.036 * S, 0.075 * S, 0.065 * S, 0.008 * S, 1, 2.4), matBrass);
    ironSight.position.set(0, L.rBarrelMuzzle + 0.028 * S, L.barrelLen * 0.90);
    turret.recoilPivot.add(ironSight);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turret.recoilPivot, [0, L.rBarrelBase * 0.86, 0.02 * S], {
        role: 'energy_core', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));
    const coreRingGeo = makeLatheProfile([
        [0, -0.02 * S], [L.rCore * 1.15, -0.02 * S], [L.rCore * 1.15, 0.035 * S], [L.rCore * 0.82, 0.055 * S], [0, 0.055 * S]
    ], lodSeg(14, 10));
    const coreCradle = makeMesh('arcane_core_cradle', coreRingGeo, matBrass);
    const coreCrystalGeo = makeLatheProfile([
        [0, 0.025 * S], [L.rCore * 0.72, 0.055 * S], [L.rCore * 0.58, 0.115 * S], [0, 0.145 * S]
    ], lodSeg(8, 6));
    const coreCrystal = makeMesh('arcane_core_crystal', coreCrystalGeo, matCore, false);
    corePivot.add(coreCradle, coreCrystal);
    coreRingGeo.dispose();
    coreCrystalGeo.dispose();

    const muzzleGlowGeo = makeLatheProfile([[0, 0], [L.rBarrelMuzzle * 0.52, 0], [L.rBarrelMuzzle * 0.48, 0.02 * S], [0, 0.02 * S]], lodSeg(12, 8));
    muzzleGlowGeo.rotateX(Math.PI * 0.5);
    const muzzleGlow = makeMesh('cannon_bore_glow', muzzleGlowGeo, matCore, false);
    muzzleGlow.position.set(0, 0, L.barrelLen * 0.73);
    turret.recoilPivot.add(muzzleGlow);
    muzzleGlowGeo.dispose();

    if (L.hasArmorShield) {
        const mantletGeo = makeCurvedPatch(0.68 * S, 0.44 * S, 0.048 * S, 0.55, 0.18, { segX: 8, segY: 5, oval: 0.15 });
        const mantlet = markNamedPart(makeMesh('turret_gun_mantlet', mantletGeo, matArmor));
        mantlet.position.set(0, 0.04 * S, 0.34 * S);
        turret.barrelPitch.add(mantlet);
        mantletGeo.dispose();

        const crownPts = [
            [-0.18 * S, 0], [-0.20 * S, 0.11 * S], [-0.09 * S, 0.06 * S],
            [0, 0.15 * S], [0.09 * S, 0.06 * S], [0.20 * S, 0.11 * S], [0.18 * S, 0]
        ];
        const crownGeo = makeBeveledExtrude(crownPts, 0.042 * S, 0.008 * S, { axis: 'z', bevelSegments: 2 });
        const minionCrown = makeMesh('minion_mantlet_crown', crownGeo, matBrass);
        minionCrown.position.set(0, 0.24 * S, 0.33 * S);
        turret.barrelPitch.add(minionCrown);
        crownGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cheek = makeMesh(`turret_cheek_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.28 * S, 0.44 * S, 0.014 * S, 2, 2.4)), matArmor);
            cheek.position.set(sgn * (turret.cradleInnerHalfW + 0.055 * S), 0.18 * S, -0.02 * S);
            turret.turretYaw.add(cheek);

            const skirt = makeMesh(`chassis_armor_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.18 * S, 0.48 * S, 0.014 * S, 2, 2.4)), matArmor);
            skirt.position.set(sgn * (L.chassisW * 0.5 + 0.028 * S), L.groundClearance + 0.24 * S, 0);
            chassisPivot.add(skirt);

            const boss = makeMesh(`skirt_brass_boss_${tag}`, makeRoundedBox(0.026 * S, 0.075 * S, 0.075 * S, 0.010 * S, 1, 2.4), matBrass);
            boss.position.set(sgn * (L.chassisW * 0.5 + 0.054 * S), L.groundClearance + 0.24 * S, 0);
            chassisPivot.add(boss);
        }
    }

    if (L.hasAmmoRack) {
        const rackBase = makeMesh('ammo_rack_base', bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S, 0.045 * S, 0.22 * S, 0.012 * S, 2, 2.4)), matIron);
        rackBase.position.set(0, L.deckY + 0.065 * S, -L.chassisL * 0.40);
        chassisPivot.add(rackBase);

        const ballGeo = makeLatheProfile([
            [0, -L.rBall], [L.rBall * 0.72, -L.rBall * 0.70], [L.rBall, 0], [L.rBall * 0.72, L.rBall * 0.70], [0, L.rBall]
        ], lodSeg(12, 8));
        for (const [idx, bx] of [-0.18, 0, 0.18].entries()) {
            const ball = makeMesh(`cannonball_ammo_${idx + 1}`, ballGeo, matIron);
            ball.position.set(bx * S, L.deckY + 0.085 * S + L.rBall * 0.88, -L.chassisL * 0.40);
            chassisPivot.add(ball);
        }
        ballGeo.dispose();

        const kegGeo = makeLatheProfile([
            [0, -0.14 * S], [L.rKeg * 0.84, -0.14 * S], [L.rKeg, 0], [L.rKeg * 0.84, 0.14 * S], [0, 0.14 * S]
        ], lodSeg(14, 10));
        kegGeo.rotateX(Math.PI * 0.5);
        const kegGroup = makeGroup('side_powder_keg_l');
        kegGroup.position.set(L.chassisW * 0.5 + 0.095 * S, L.deckY + 0.02 * S, -0.02 * S);
        const kegMesh = makeMesh('powder_keg_body', kegGeo, matWood);
        const kegStrap = makeMesh('powder_keg_strap', makeRoundedBox(L.rKeg * 2.08, L.rKeg * 2.08, 0.048 * S, 0.015 * S, 2, 2.4), matLeather);
        kegGroup.add(kegMesh, kegStrap);
        chassisPivot.add(kegGroup);
        kegGeo.dispose();
        makeStrutBetween('keg_mount_bracket', [L.chassisW * 0.46, L.deckY + 0.02 * S, -0.02 * S], [L.chassisW * 0.5 + 0.07 * S, L.deckY + 0.02 * S, -0.02 * S], 0.026 * S, matIron, { parent: chassisPivot });

        const lanternGroup = makeGroup('side_siege_lantern_r');
        lanternGroup.position.set(-L.chassisW * 0.5 - 0.105 * S, L.deckY + 0.09 * S, 0.06 * S);
        const lanternCap = makeMesh('lantern_brass_cap', makeRoundedBox(0.11 * S, 0.036 * S, 0.11 * S, 0.010 * S, 1, 2.4), matBrass);
        lanternCap.position.set(0, 0.085 * S, 0);
        const lanternBase = makeMesh('lantern_brass_base', makeRoundedBox(0.105 * S, 0.032 * S, 0.105 * S, 0.010 * S, 1, 2.4), matBrass);
        lanternBase.position.set(0, -0.082 * S, 0);
        const lanternGlass = makeMesh('lantern_glass_pane', makeRoundedBox(0.086 * S, 0.135 * S, 0.086 * S, 0.012 * S, 1, 2.5), matGlass, false);
        const lanternWick = makeMesh('lantern_arcane_flame', makeRoundedBox(0.042 * S, 0.072 * S, 0.042 * S, 0.014 * S, 1, 2.4), matCore, false);
        lanternGroup.add(lanternCap, lanternBase, lanternGlass, lanternWick);
        chassisPivot.add(lanternGroup);
        makeStrutBetween('lantern_mount_arm', [-L.chassisW * 0.46, L.deckY + 0.16 * S, 0.06 * S], [-L.chassisW * 0.5 - 0.105 * S, L.deckY + 0.175 * S, 0.06 * S], 0.020 * S, matIron, { parent: chassisPivot });
    }

    const tireGeo = makeLatheProfile([
        [L.rWheel - 0.036 * S, -L.tireW * 0.5],
        [L.rWheel, -L.tireW * 0.44],
        [L.rWheel, L.tireW * 0.44],
        [L.rWheel - 0.036 * S, L.tireW * 0.5],
        [L.rWheel - 0.042 * S, L.tireW * 0.44],
        [L.rWheel - 0.042 * S, -L.tireW * 0.44]
    ], lodSeg(20, 14));
    tireGeo.rotateZ(Math.PI * 0.5);

    const felloeGeo = makeLatheProfile([
        [L.rWheel - 0.088 * S, -L.tireW * 0.40],
        [L.rWheel - 0.034 * S, -L.tireW * 0.40],
        [L.rWheel - 0.034 * S, L.tireW * 0.40],
        [L.rWheel - 0.088 * S, L.tireW * 0.40]
    ], lodSeg(18, 12));
    felloeGeo.rotateZ(Math.PI * 0.5);

    const hubGeo = makeLatheProfile([
        [0, -L.tireW * 0.58], [0.095 * S, -L.tireW * 0.54], [0.095 * S, L.tireW * 0.54], [0, L.tireW * 0.62]
    ], lodSeg(12, 8));
    hubGeo.rotateZ(Math.PI * 0.5);

    const spokeGeo = makeRoundedBox(L.tireW * 0.44, (L.rWheel - 0.065 * S) * 1.92, 0.048 * S, 0.010 * S, 1, 2.4);
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.062 * S, 0.032 * S, 6, lodSeg(14, 10), Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.042 * S, matIron, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`wheel_fender_${axleTag}${side}`, flareGeo, matIron);
            flare.position.set(sgn * (L.chassisW * 0.5 + 0.016 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            makeStrutBetween(`axle_bracket_${axleTag}${side}`, [sgn * (L.chassisW * 0.42), L.groundClearance + 0.05 * S, zPos], [sgn * (L.chassisW * 0.46), L.rWheel, zPos], 0.030 * S, matIron, { parent: chassisPivot });

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-28, 28] }
                })
                : chassisPivot;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));

            const tireMesh = makeMesh(`wheel_iron_tire_${axleTag}${side}`, tireGeo, matWheelIron);
            const felloeMesh = makeMesh(`wheel_oak_felloe_${axleTag}${side}`, felloeGeo, matWheelWood);
            const hubMesh = makeMesh(`wheel_brass_hub_${axleTag}${side}`, hubGeo, matWheelBrass);
            wPivot.add(tireMesh, felloeMesh, hubMesh);

            for (let k = 0; k < 3; k++) {
                const sp = makeMesh(`wheel_spoke_${axleTag}${side}_${k + 1}`, spokeGeo, matWheelWood);
                sp.rotation.x = (k * Math.PI) / 3;
                wPivot.add(sp);
            }
        }
    }
    tireGeo.dispose();
    felloeGeo.dispose();
    hubGeo.dispose();
    spokeGeo.dispose();
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, [0, L.groundClearance + 0.14 * S, -L.chassisL * 0.5 - 0.10 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', turret.recoilPivot, [0, 0, L.barrelLen + 0.02 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('top_stack', turret.turretYaw, [0, 0.48 * S, -0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(chassisPivot, { name: 'col_siege_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turret.recoilPivot, { name: 'col_siege_barrel', type: 'box', parentNode: turret.recoilPivot, layer: 'vehicle' });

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