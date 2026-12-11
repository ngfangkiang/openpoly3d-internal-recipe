// Asset: siege_bronze_cannon | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Rig: rotary_mechanism (turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot)
// Style: vinyl_chibi miniature siege artillery on octagonal bastion turntable

export const meta = {
    id: 'siege_bronze_cannon',
    name: 'Siege Bronze Cannon',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_artillery', 'night_embers'],
    sceneTags: ['cannon', 'siege', 'bronze', 'medieval', 'artillery', 'turret', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_bronze', options: ['royal_bronze', 'oxidized_verdigris', 'obsidian_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 1.75, min: 1.45, max: 2.15, step: 0.1 },
        hasShieldAndAmmo: { type: 'boolean', group: 'structure', default: true },
        hasBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Siege Bronze',
            values: { colorway: 'royal_bronze', accentColor: '', barrelLength: 1.75, hasShieldAndAmmo: true, hasBrazier: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Field Culverin',
            values: { colorway: 'oxidized_verdigris', accentColor: '', barrelLength: 1.45, hasShieldAndAmmo: false, hasBrazier: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Fortress Bombard',
            values: { colorway: 'royal_bronze', accentColor: '', barrelLength: 2.15, hasShieldAndAmmo: true, hasBrazier: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Watch Embers',
            values: { colorway: 'obsidian_iron', accentColor: '#FF8A2B', barrelLength: 1.85, hasShieldAndAmmo: true, hasBrazier: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Deck Battery',
            values: { colorway: 'oxidized_verdigris', accentColor: '#00E5FF', barrelLength: 2.05, hasShieldAndAmmo: false, hasBrazier: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['golden_medieval_tavern', 'medieval_ballista_tower', 'medieval_ammo_wagon', 'medieval_stone_bastion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_bronze', 'oxidized_verdigris', 'obsidian_iron'], 'royal_bronze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 1.45, 2.15, 1.75);
    const hasShieldAndAmmo = options.hasShieldAndAmmo !== undefined ? Boolean(options.hasShieldAndAmmo) : true;
    const hasBrazier = options.hasBrazier !== undefined ? Boolean(options.hasBrazier) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, hasShieldAndAmmo, hasBrazier, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_bronze: {
            bronze: '#C88D44', brass: '#E4B654', wood: '#7A4E2A', woodDark: '#5A371C',
            stone: '#78808C', iron: '#363C44', crestAccent: '#B8323C', glow: '#FF8A2B'
        },
        oxidized_verdigris: {
            bronze: '#4E8A78', brass: '#C8A85A', wood: '#664B36', woodDark: '#4A3626',
            stone: '#808884', iron: '#323A40', crestAccent: '#2B6E8C', glow: '#00E5FF'
        },
        obsidian_iron: {
            bronze: '#665E6A', brass: '#D49240', wood: '#4D3525', woodDark: '#362318',
            stone: '#4A4E58', iron: '#282C34', crestAccent: '#A82E3E', glow: '#FF3B4E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_bronze;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthR: 1.48 * S,
        plinthH: 0.26 * S,
        deckR: 1.18 * S,
        deckH: 0.11 * S,
        yawPivotY: 0.27 * S,
        cheekX: 0.33 * S,
        cheekThick: 0.11 * S,
        rWheelFront: 0.30 * S,
        rWheelRear: 0.22 * S,
        wheelX: 0.46 * S,
        wheelThick: 0.11 * S,
        frontAxleZ: 0.34 * S,
        rearAxleZ: -0.44 * S,
        trunnionLocalY: 0.84 * S,
        trunnionZ: 0.10 * S,
        breechLen: 0.56 * S,
        chaseLen: (barrelLength - 0.56) * S,
        recoilStroke: 0.26 * S,
        rShot: 0.095 * S,
        rBrazier: 0.17 * S
    });

    const matStone = makeMat('mat_cannon_stone', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.02, weathering: 'subtle' });
    const matWood = makeMat('mat_cannon_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle' });
    const matWoodDark = makeMat('mat_cannon_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.03 });
    const matIron = makeMat('mat_cannon_iron', 'metal_hardware', { color: pal.iron, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal' });
    const matBronze = makeMat('mat_cannon_bronze', 'primary_surface', { color: pal.bronze, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal' });
    const matBrass = makeMat('mat_cannon_brass', 'secondary_trim', { color: pal.brass, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92 });
    const matWheelWood = makeMat('mat_cannon_wheel_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, aoAxis: 'radial_x' });
    const matWheelIron = makeMat('mat_cannon_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.40, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matGlow = makeMat('mat_cannon_ember', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_bronze;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cannon_bronze) matByName.mat_cannon_bronze.color.set(p.bronze);
        if (matByName.mat_cannon_brass) matByName.mat_cannon_brass.color.set(p.brass);
        if (matByName.mat_cannon_wood) matByName.mat_cannon_wood.color.set(p.wood);
        if (matByName.mat_cannon_wheel_wood) matByName.mat_cannon_wheel_wood.color.set(p.wood);
        if (matByName.mat_cannon_wood_dark) matByName.mat_cannon_wood_dark.color.set(p.woodDark);
        if (matByName.mat_cannon_stone) matByName.mat_cannon_stone.color.set(p.stone);
        if (matByName.mat_cannon_iron) matByName.mat_cannon_iron.color.set(p.iron);
        if (matByName.mat_cannon_wheel_iron) matByName.mat_cannon_wheel_iron.color.set(p.iron);
        if (matByName.mat_cannon_ember) {
            matByName.mat_cannon_ember.color.set(g);
            setDayEmissive(matByName.mat_cannon_ember, g, 0.35);
            setNightEmissive(matByName.mat_cannon_ember, g, 1.65);
        }
    });

    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        octPts.push([Math.cos(a) * L.plinthR, Math.sin(a) * L.plinthR]);
    }
    const plinthBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.032 * S, { axis: 'y', bevelSegments: 2, cornerRadius: 0.06 * S }));
    const plinthBase = markNamedPart(makeMesh('cannon_bastion_plinth', plinthBaseGeo, matStone));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);
    plinthBaseGeo.dispose();

    const railRingGeo = new THREE.TorusGeometry(L.deckR * 0.94, 0.028 * S, 8, 28);
    railRingGeo.rotateX(Math.PI * 0.5);
    const railRing = markNamedPart(makeMesh('cannon_traverse_rail', railRingGeo, matIron));
    railRing.position.set(0, L.plinthH + 0.012 * S, 0);
    animGroup.add(railRing);
    railRingGeo.dispose();

    const anchorGeo = makeRoundedBox(0.08 * S, 0.04 * S, 0.08 * S, 0.012 * S, 1, 2.5);
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const anchor = makeMesh(`cannon_rail_clamp_${i + 1}`, anchorGeo, matBrass);
        anchor.position.set(Math.cos(a) * L.deckR * 0.94, L.plinthH + 0.018 * S, Math.sin(a) * L.deckR * 0.94);
        anchor.rotation.y = -a;
        animGroup.add(anchor);
    }
    anchorGeo.dispose();

    const curbGeo = makeRoundedBox(0.32 * S, 0.08 * S, 0.16 * S, 0.025 * S, 2, 2.45);
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rCurb = L.plinthR * 0.84;
        const curb = makeMesh(`cannon_plinth_chock_${i + 1}`, curbGeo, matStone);
        curb.position.set(Math.cos(a) * rCurb, L.plinthH + 0.032 * S, Math.sin(a) * rCurb);
        curb.rotation.y = -a + Math.PI * 0.5 + (rand() - 0.5) * 0.04;
        animGroup.add(curb);
    }
    curbGeo.dispose();

    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deckGeo = makeLatheProfile([
        [0, 0], [L.deckR * 0.98, 0], [L.deckR, 0.02 * S],
        [L.deckR, L.deckH - 0.02 * S], [L.deckR * 0.96, L.deckH], [0, L.deckH]
    ], 24);
    const deckMesh = markNamedPart(makeMesh('cannon_turntable_deck', deckGeo, matWoodDark));
    turretYaw.add(deckMesh);
    deckGeo.dispose();

    const deckBandGeo = new THREE.TorusGeometry(L.deckR * 0.995, 0.020 * S, 8, 28);
    deckBandGeo.rotateX(Math.PI * 0.5);
    const deckBand = makeMesh('cannon_deck_iron_band', deckBandGeo, matIron);
    deckBand.position.set(0, L.deckH * 0.52, 0);
    turretYaw.add(deckBand);
    deckBandGeo.dispose();

    const deckY = L.deckH;
    const cheekBotY = deckY + 0.18 * S;
    const cheekPts = [
        [-0.72 * S, cheekBotY + 0.06 * S],
        [0.54 * S, cheekBotY],
        [0.54 * S, L.trunnionLocalY + 0.02 * S],
        [0.24 * S, L.trunnionLocalY + 0.05 * S],
        [-0.08 * S, L.trunnionLocalY + 0.05 * S],
        [-0.12 * S, L.trunnionLocalY - 0.07 * S],
        [-0.34 * S, L.trunnionLocalY - 0.07 * S],
        [-0.38 * S, L.trunnionLocalY - 0.19 * S],
        [-0.58 * S, L.trunnionLocalY - 0.19 * S],
        [-0.64 * S, L.trunnionLocalY - 0.30 * S],
        [-0.74 * S, L.trunnionLocalY - 0.30 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.018 * S, { axis: 'x', bevelSegments: 2, cornerRadius: 0.018 * S }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`cannon_carriage_cheek_${tag}`, cheekGeo, matWood));
        cheek.position.set(sgn * L.cheekX, 0, 0);
        turretYaw.add(cheek);

        const strapFront = makeMesh(`cannon_cheek_strap_f_${tag}`, makeRoundedBox(L.cheekThick + 0.022 * S, 0.52 * S, 0.065 * S, 0.010 * S, 1, 2.5), matIron);
        strapFront.position.set(sgn * L.cheekX, cheekBotY + 0.28 * S, 0.34 * S);
        const strapMid = makeMesh(`cannon_cheek_strap_m_${tag}`, makeRoundedBox(L.cheekThick + 0.022 * S, 0.54 * S, 0.065 * S, 0.010 * S, 1, 2.5), matIron);
        strapMid.position.set(sgn * L.cheekX, cheekBotY + 0.30 * S, L.trunnionZ);
        const strapRear = makeMesh(`cannon_cheek_strap_b_${tag}`, makeRoundedBox(L.cheekThick + 0.022 * S, 0.34 * S, 0.065 * S, 0.010 * S, 1, 2.5), matIron);
        strapRear.position.set(sgn * L.cheekX, cheekBotY + 0.22 * S, -0.44 * S);
        turretYaw.add(strapFront, strapMid, strapRear);

        const capsquare = makeMesh(`cannon_trunnion_cap_${tag}`, makeRoundedBox(L.cheekThick + 0.026 * S, 0.065 * S, 0.20 * S, 0.014 * S, 2, 2.4), matIron);
        capsquare.position.set(sgn * L.cheekX, L.trunnionLocalY + 0.075 * S, L.trunnionZ);
        turretYaw.add(capsquare);
    }
    cheekGeo.dispose();

    const innerSpan = L.cheekX * 2 - L.cheekThick + 0.04 * S;
    const frontTransom = makeMesh('cannon_front_transom', bakeConvexEdgeHighlight(makeRoundedBox(innerSpan, 0.24 * S, 0.16 * S, 0.020 * S, 2, 2.5)), matWoodDark);
    frontTransom.position.set(0, cheekBotY + 0.14 * S, 0.42 * S);
    const bedTransom = makeMesh('cannon_bed_transom', bakeConvexEdgeHighlight(makeRoundedBox(innerSpan, 0.12 * S, 0.46 * S, 0.018 * S, 2, 2.5)), matWoodDark);
    bedTransom.position.set(0, cheekBotY + 0.10 * S, -0.18 * S);
    const rearTransom = makeMesh('cannon_rear_transom', bakeConvexEdgeHighlight(makeRoundedBox(innerSpan, 0.20 * S, 0.16 * S, 0.020 * S, 2, 2.5)), matWoodDark);
    rearTransom.position.set(0, cheekBotY + 0.15 * S, -0.58 * S);
    turretYaw.add(frontTransom, bedTransom, rearTransom);

    const screwGeo = makeLatheProfile([
        [0, 0], [0.09 * S, 0], [0.09 * S, 0.05 * S], [0.045 * S, 0.06 * S],
        [0.045 * S, 0.28 * S], [0.08 * S, 0.30 * S], [0.08 * S, 0.34 * S], [0, 0.34 * S]
    ], 12);
    const elevScrew = makeMesh('cannon_elev_screw', screwGeo, matBrass);
    elevScrew.position.set(0, cheekBotY + 0.14 * S, -0.34 * S);
    turretYaw.add(elevScrew);
    screwGeo.dispose();

    const handWheelGeo = new THREE.TorusGeometry(0.11 * S, 0.016 * S, 8, 16);
    handWheelGeo.rotateX(Math.PI * 0.5);
    const elevWheel = makeMesh('cannon_elev_handwheel', handWheelGeo, matIron);
    elevWheel.position.set(0, cheekBotY + 0.28 * S, -0.34 * S);
    turretYaw.add(elevWheel);
    handWheelGeo.dispose();

    const buildWheelPair = (prefix, zPos, rWheel) => {
        const axleY = deckY + rWheel;
        const axleBar = makeMesh(`cannon_axle_${prefix}`, makeRoundedBox(L.wheelX * 2 + 0.14 * S, 0.11 * S, 0.11 * S, 0.022 * S, 2, 2.5), matWoodDark);
        axleBar.position.set(0, axleY, zPos);
        turretYaw.add(axleBar);

        const felloeGeo = makeLatheProfile([
            [rWheel * 0.72, -L.wheelThick * 0.46], [rWheel * 0.92, -L.wheelThick * 0.46],
            [rWheel * 0.92, L.wheelThick * 0.46], [rWheel * 0.72, L.wheelThick * 0.46],
            [rWheel * 0.72, -L.wheelThick * 0.46]
        ], 18);
        felloeGeo.rotateZ(Math.PI * 0.5);

        const tireGeo = makeLatheProfile([
            [rWheel * 0.91, -L.wheelThick * 0.50], [rWheel, -L.wheelThick * 0.48],
            [rWheel, L.wheelThick * 0.48], [rWheel * 0.91, L.wheelThick * 0.50],
            [rWheel * 0.91, -L.wheelThick * 0.50]
        ], 18);
        tireGeo.rotateZ(Math.PI * 0.5);

        const hubGeo = makeLatheProfile([
            [0, -L.wheelThick * 0.70], [rWheel * 0.30, -L.wheelThick * 0.65],
            [rWheel * 0.34, 0], [rWheel * 0.30, L.wheelThick * 0.65],
            [rWheel * 0.18, L.wheelThick * 0.85], [0, L.wheelThick * 0.85]
        ], 14);
        hubGeo.rotateZ(Math.PI * 0.5);

        const spokeGeo = makeRoundedBox(L.wheelThick * 0.52, rWheel * 1.56, 0.044 * S, 0.010 * S, 1, 2.5);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const wGroup = new THREE.Group();
            wGroup.name = `cannon_wheel_${prefix}_${tag}`;
            wGroup.position.set(sgn * L.wheelX, axleY, zPos);
            if (sgn < 0) wGroup.rotation.y = Math.PI;
            wGroup.add(makeMesh(`wheel_felloe_${prefix}_${tag}`, felloeGeo, matWheelWood));
            wGroup.add(makeMesh(`wheel_tire_${prefix}_${tag}`, tireGeo, matWheelIron));
            wGroup.add(makeMesh(`wheel_hub_${prefix}_${tag}`, hubGeo, matBrass));
            for (let sp = 0; sp < 3; sp++) {
                const spoke = makeMesh(`wheel_spoke_${prefix}_${tag}_${sp + 1}`, spokeGeo, matWheelWood);
                spoke.rotation.x = (sp / 3) * Math.PI;
                wGroup.add(spoke);
            }
            turretYaw.add(wGroup);
        }
        felloeGeo.dispose(); tireGeo.dispose(); hubGeo.dispose(); spokeGeo.dispose();
    };

    buildWheelPair('front', L.frontAxleZ, L.rWheelFront);
    buildWheelPair('rear', L.rearAxleZ, L.rWheelRear);

    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, L.trunnionZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-30, 8] }
    }));
    const barrelElevOffset = makeOffsetGroup(barrelPitch, 'barrel_elev_offset', { rot: [-0.14, 0, 0] });

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelElevOffset, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const barrelPairs = [
        [0, -L.breechLen - 0.03 * S],
        [0.068 * S, -L.breechLen - 0.015 * S],
        [0.096 * S, -L.breechLen + 0.045 * S],
        [0.052 * S, -L.breechLen + 0.11 * S],
        [0.195 * S, -L.breechLen + 0.14 * S],
        [0.252 * S, -L.breechLen + 0.19 * S],
        [0.252 * S, -L.breechLen + 0.23 * S],
        [0.226 * S, -L.breechLen + 0.25 * S],
        [0.214 * S, -0.05 * S],
        [0.232 * S, -0.03 * S],
        [0.206 * S, 0.00 * S],
        [0.188 * S, L.chaseLen * 0.42],
        [0.208 * S, L.chaseLen * 0.44],
        [0.176 * S, L.chaseLen * 0.47],
        [0.152 * S, L.chaseLen * 0.84],
        [0.198 * S, L.chaseLen * 0.91],
        [0.186 * S, L.chaseLen * 0.97],
        [0.165 * S, L.chaseLen],
        [0.112 * S, L.chaseLen],
        [0.106 * S, L.chaseLen - 0.34 * S],
        [0, L.chaseLen - 0.36 * S]
    ];
    const barrelGeo = makeLatheProfile(barrelPairs, 24);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = markNamedPart(makeMesh('cannon_bronze_barrel', barrelGeo, matBronze));
    recoilPivot.add(barrelMesh);
    barrelGeo.dispose();

    const trunnionGeo = makeLatheProfile([
        [0, -0.39 * S], [0.068 * S, -0.39 * S], [0.068 * S, 0.39 * S], [0, 0.39 * S]
    ], 14);
    trunnionGeo.rotateZ(Math.PI * 0.5);
    const trunnionMesh = markNamedPart(makeMesh('cannon_trunnion_bar', trunnionGeo, matBrass));
    recoilPivot.add(trunnionMesh);
    trunnionGeo.dispose();

    const bandGeo = new THREE.TorusGeometry(0.212 * S, 0.018 * S, 8, 22);
    const bandMid = makeMesh('cannon_reinforce_band_1', bandGeo, matBrass);
    bandMid.position.set(0, 0, -0.03 * S);
    recoilPivot.add(bandMid);
    bandGeo.dispose();

    const bandChaseGeo = new THREE.TorusGeometry(0.184 * S, 0.016 * S, 8, 22);
    const bandChase = makeMesh('cannon_reinforce_band_2', bandChaseGeo, matBrass);
    bandChase.position.set(0, 0, L.chaseLen * 0.44);
    recoilPivot.add(bandChase);
    bandChaseGeo.dispose();

    for (const sgn of [-1, 1]) {
        const handlePts = [
            [sgn * 0.08 * S, 0.16 * S, 0.04 * S],
            [sgn * 0.09 * S, 0.255 * S, 0.12 * S],
            [sgn * 0.09 * S, 0.255 * S, 0.24 * S],
            [sgn * 0.08 * S, 0.15 * S, 0.32 * S]
        ];
        const handleGeo = makeTaperedTube(handlePts, [0.024 * S, 0.028 * S, 0.028 * S, 0.024 * S], 12, 8);
        recoilPivot.add(makeMesh(`cannon_dolphin_handle_${sgn > 0 ? 'l' : 'r'}`, handleGeo, matBrass));
        handleGeo.dispose();
    }

    const ventPan = makeMesh('cannon_vent_pan', makeRoundedBox(0.08 * S, 0.045 * S, 0.09 * S, 0.012 * S, 1, 2.5), matBrass);
    ventPan.position.set(0, 0.228 * S, -L.breechLen + 0.29 * S);
    const fuseTip = makeMesh('cannon_fuse_ember', makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.12 }), matGlow, false);
    fuseTip.position.set(0, 0.262 * S, -L.breechLen + 0.29 * S);
    recoilPivot.add(ventPan, fuseTip);

    const crestMat = makeCanvasDecal('mat_cannon_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.woodDark, primaryColor: pal.brass, accentColor: pal.crestAccent
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22 });

    if (hasShieldAndAmmo) {
        const shieldZ = 0.68 * S;
        const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.40 * S, 0.76 * S, 0.085 * S, 0.020 * S, 2, 2.45));
        const wingTrimGeo = makeRoundedBox(0.43 * S, 0.065 * S, 0.105 * S, 0.012 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const wing = markNamedPart(makeMesh(`cannon_gun_shield_${tag}`, wingGeo, matWood));
            wing.position.set(sgn * 0.44 * S, deckY + 0.56 * S, shieldZ);
            wing.rotation.x = -0.14;
            turretYaw.add(wing);

            const trimTop = makeMesh(`cannon_shield_trim_top_${tag}`, wingTrimGeo, matIron);
            trimTop.position.set(sgn * 0.44 * S, deckY + 0.88 * S, shieldZ - 0.045 * S);
            trimTop.rotation.x = -0.14;
            const trimBot = makeMesh(`cannon_shield_trim_bot_${tag}`, wingTrimGeo, matIron);
            trimBot.position.set(sgn * 0.44 * S, deckY + 0.24 * S, shieldZ + 0.045 * S);
            trimBot.rotation.x = -0.14;
            turretYaw.add(trimTop, trimBot);

            makeStrutBetween(
                `cannon_shield_brace_${tag}`,
                [sgn * L.cheekX, cheekBotY + 0.34 * S, 0.48 * S],
                [sgn * 0.36 * S, deckY + 0.56 * S, shieldZ - 0.03 * S],
                0.028 * S, matIron, { parent: turretYaw, embed: 0.025 * S }
            );
            if (sgn > 0) {
                mountSurfaceDecal('cannon_shield_heraldry', wing, crestMat, [0.30 * S, 0.34 * S], {
                    face: '+z', surfaceOffset: 0.008 * S, parent: turretYaw
                });
            }
        }
        wingGeo.dispose(); wingTrimGeo.dispose();

        const rackX = 0.76 * S, rackZ = -0.12 * S;
        const ammoTray = markNamedPart(makeMesh('cannon_ammo_tray', makeRoundedBox(0.36 * S, 0.06 * S, 0.36 * S, 0.015 * S, 2, 2.5), matWoodDark));
        ammoTray.position.set(rackX, deckY + 0.03 * S, rackZ);
        turretYaw.add(ammoTray);

        const shotGeo = makeSmoothBlob(L.rShot, { wSeg: 10, hSeg: 8, amp: 0.03 });
        const shotY0 = deckY + 0.055 * S + L.rShot;
        const shotOffsets = [
            [-0.095 * S, 0, -0.06 * S],
            [0.095 * S, 0, -0.06 * S],
            [0, 0, 0.105 * S],
            [0, L.rShot * 1.62, 0.0]
        ];
        shotOffsets.forEach(([dx, dy, dz], idx) => {
            const shot = makeMesh(`cannon_iron_ball_${idx + 1}`, shotGeo, matIron);
            shot.position.set(rackX + dx, shotY0 + dy, rackZ + dz);
            turretYaw.add(shot);
        });
        shotGeo.dispose();

        makeStrutBetween(
            'cannon_rammer_pole',
            [0.82 * S, deckY + 0.10 * S, -0.62 * S],
            [0.82 * S, deckY + 0.24 * S, 0.38 * S],
            0.022 * S, matWood, { parent: turretYaw, embed: 0.01 * S }
        );
        const ramHead = makeMesh('cannon_rammer_head', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.14 * S], [0, 0.14 * S]], 12), matBrass);
        ramHead.rotation.x = Math.PI * 0.5 - 0.14;
        ramHead.position.set(0.82 * S, deckY + 0.24 * S, 0.36 * S);
        turretYaw.add(ramHead);
    } else {
        mountSurfaceDecal('cannon_barrel_heraldry', barrelMesh, crestMat, [0.22 * S, 0.22 * S], {
            face: '+y', offsetUV: [0, 0.24 * S], surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: recoilPivot
        });
    }

    if (hasBrazier) {
        const bx = -0.78 * S, bz = -0.30 * S;
        const bowlY = deckY + 0.44 * S;
        const bowlGeo = makeLatheProfile([
            [0, 0], [L.rBrazier * 0.55, 0.02 * S], [L.rBrazier, 0.14 * S],
            [L.rBrazier * 1.08, 0.18 * S], [L.rBrazier * 0.88, 0.18 * S],
            [L.rBrazier * 0.65, 0.07 * S], [0, 0.07 * S]
        ], 14);
        const brazierBowl = markNamedPart(makeMesh('cannon_ember_brazier', bowlGeo, matIron));
        brazierBowl.position.set(bx, bowlY, bz);
        turretYaw.add(brazierBowl);
        bowlGeo.dispose();

        for (let leg = 0; leg < 3; leg++) {
            const a = (leg / 3) * Math.PI * 2 + 0.35;
            makeStrutBetween(
                `cannon_brazier_leg_${leg + 1}`,
                [bx + Math.cos(a) * L.rBrazier * 0.72, bowlY + 0.04 * S, bz + Math.sin(a) * L.rBrazier * 0.72],
                [bx + Math.cos(a) * L.rBrazier * 1.15, deckY, bz + Math.sin(a) * L.rBrazier * 1.15],
                0.020 * S, matIron, { parent: turretYaw, embed: 0.02 * S }
            );
        }

        const coalGeo = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.18 });
        for (const [ci, dx, dy, dz] of [[1, 0, 0.14 * S, 0], [2, 0.06 * S, 0.11 * S, 0.04 * S], [3, -0.055 * S, 0.11 * S, -0.045 * S]]) {
            const coal = makeMesh(`cannon_hot_coal_${ci}`, coalGeo, matGlow, false);
            coal.position.set(bx + dx, bowlY + dy, bz + dz);
            turretYaw.add(coal);
        }
        coalGeo.dispose();

        const kegGeo = makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.175 * S, 0.18 * S], [0.14 * S, 0.36 * S], [0, 0.36 * S]
        ], 14);
        const powderKeg = markNamedPart(makeMesh('cannon_powder_keg', kegGeo, matWood));
        powderKeg.position.set(-0.74 * S, deckY, 0.24 * S);
        turretYaw.add(powderKeg);
        kegGeo.dispose();

        const hoopGeo = new THREE.TorusGeometry(0.166 * S, 0.012 * S, 8, 18);
        hoopGeo.rotateX(Math.PI * 0.5);
        for (const [hi, hy] of [[1, 0.08 * S], [2, 0.28 * S]]) {
            const hoop = makeMesh(`cannon_keg_hoop_${hi}`, hoopGeo, matBrass);
            hoop.position.set(-0.74 * S, deckY + hy, 0.24 * S);
            turretYaw.add(hoop);
        }
        hoopGeo.dispose();
    }

    addSocket('turret_muzzle', recoilPivot, [0, 0, L.chaseLen + 0.02 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addAutoCollider(plinthBase, { name: 'col_cannon_plinth', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYaw, { name: 'col_cannon_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}