// Asset: siege_ballista_bow | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: rotary_mechanism | Pivot: bottom-center
// Primary: Octagonal plinth + turntable carriage + torsion box + recurve bow arms + bolt rail

export const meta = {
    id: 'siege_ballista_bow',
    name: 'Siege Ballista Bow',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_machinery', 'siege_weapon'],
    sceneTags: ['ballista', 'siege', 'bow', 'turret', 'medieval', 'tower_defense', 'crossbow', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_oak', options: ['royal_oak', 'iron_citadel', 'ranger_forest'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowSpan: { type: 'number', group: 'proportion', default: 2.3, min: 1.8, max: 2.8, step: 0.25 },
        hasMantletShield: { type: 'boolean', group: 'structure', default: true },
        hasFireBolt: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Oak Siege Ballista',
            values: { colorway: 'royal_oak', accentColor: '', bowSpan: 2.3, hasMantletShield: true, hasFireBolt: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Light Ballista',
            values: { colorway: 'ranger_forest', accentColor: '', bowSpan: 1.8, hasMantletShield: false, hasFireBolt: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Citadel Scorpion',
            values: { colorway: 'iron_citadel', accentColor: '', bowSpan: 2.8, hasMantletShield: true, hasFireBolt: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Siege Fire-Bolt',
            values: { colorway: 'royal_oak', accentColor: '#FF9E2C', bowSpan: 2.55, hasMantletShield: true, hasFireBolt: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open-Deck Scout Ballista',
            values: { colorway: 'ranger_forest', accentColor: '#FF9E2C', bowSpan: 2.05, hasMantletShield: false, hasFireBolt: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['siege_battering_ram', 'medieval_watchtower_turret', 'ballista_bolt_rack', 'castle_stone_bastion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeCogPoints,
        makeTaperedTube, makeDiamondBlade, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_oak', 'iron_citadel', 'ranger_forest'], 'royal_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowSpan = clamp(options.bowSpan, 1.8, 2.8, 2.3);
    const hasMantletShield = options.hasMantletShield !== undefined ? Boolean(options.hasMantletShield) : true;
    const hasFireBolt = options.hasFireBolt !== undefined ? Boolean(options.hasFireBolt) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bowSpan, hasMantletShield, hasFireBolt, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_oak: {
            wood: '#9C6B3F', darkWood: '#6A4424', stone: '#78808C',
            iron: '#3A414A', brass: '#D4A24C', steel: '#B8C4D0',
            rope: '#C9B18A', crest: '#C93B4B', glow: '#FF9E2C'
        },
        iron_citadel: {
            wood: '#7A5434', darkWood: '#4E341E', stone: '#666E7A',
            iron: '#2E343D', brass: '#C49442', steel: '#C2CDD8',
            rope: '#B8A27E', crest: '#2F6FD6', glow: '#FF6B2B'
        },
        ranger_forest: {
            wood: '#8E643B', darkWood: '#5A3D22', stone: '#727A76',
            iron: '#3E4644', brass: '#CFA04A', steel: '#B4C0C8',
            rope: '#D0BA92', crest: '#3B8C5A', glow: '#FFAE38'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.22 * S,
        plinthH: 0.22 * S,
        pedestalH: 0.62 * S,
        slewY: 0.96 * S,
        rSlew: 0.44 * S,
        trunnionLocalY: 0.44 * S,
        stockLen: 2.28 * S,
        stockW: 0.28 * S,
        stockH: 0.16 * S,
        torsionZ: 0.84 * S,
        torsionHalfW: 0.50 * S,
        torsionCoilX: 0.34 * S,
        rTorsionCoil: 0.115 * S,
        bowHalfSpan: bowSpan * 0.5 * S,
        bowTipZ: 0.28 * S,
        sliderRestZ: -0.52 * S,
        recoilStroke: 0.34 * S,
        winchZ: -1.04 * S,
        rDrum: 0.095 * S,
        rBolt: 0.036 * S
    });

    const matStone = makeMat('mat_ballista_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matWood = makeMat('mat_ballista_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
    const matDarkWood = makeMat('mat_ballista_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.78, metalness: 0.03 });
    const matRope = makeMat('mat_ballista_rope', 'cloth_accent', { color: pal.rope, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket' });
    const matIron = makeMat('mat_ballista_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_ballista_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y' });
    const matSteel = makeMat('mat_ballista_steel', 'metal_hardware', { color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matDrum = makeMat('mat_ballista_drum', 'wood_natural', { color: pal.darkWood, roughness: 0.74, metalness: 0.03, aoAxis: 'radial_x' });
    const matGlow = makeMat('mat_ballista_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ballista_wood) matByName.mat_ballista_wood.color.set(p.wood);
        if (matByName.mat_ballista_dark_wood) matByName.mat_ballista_dark_wood.color.set(p.darkWood);
        if (matByName.mat_ballista_drum) matByName.mat_ballista_drum.color.set(p.darkWood);
        if (matByName.mat_ballista_stone) matByName.mat_ballista_stone.color.set(p.stone);
        if (matByName.mat_ballista_iron) matByName.mat_ballista_iron.color.set(p.iron);
        if (matByName.mat_ballista_brass) matByName.mat_ballista_brass.color.set(p.brass);
        if (matByName.mat_ballista_steel) matByName.mat_ballista_steel.color.set(p.steel);
        if (matByName.mat_ballista_rope) matByName.mat_ballista_rope.color.set(p.rope);
        if (matByName.mat_ballista_glow) {
            matByName.mat_ballista_glow.color.set(g);
            setDayEmissive(matByName.mat_ballista_glow, g, 0.32);
            setNightEmissive(matByName.mat_ballista_glow, g, 1.65);
        }
    });

    // ---- 1. STATIONARY OCTAGONAL PLINTH & PEDESTAL (strictly below L.slewY) ----
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i + 0.5) * Math.PI * 0.25;
        octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
    }
    const plinthGeo = makeBeveledExtrude(octPts, L.plinthH, 0.035 * S, { axis: 'y', cornerRadius: 0.06 * S, bevelSegments: 2 });
    const plinth = markNamedPart(makeMesh('ballista_stone_plinth', plinthGeo, matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const plinthStepGeo = makeLatheProfile([
        [0, 0], [L.rPlinth * 0.80, 0], [L.rPlinth * 0.77, 0.08 * S], [0, 0.08 * S]
    ], 8);
    const plinthStep = makeMesh('ballista_plinth_step', plinthStepGeo, matStone);
    plinthStep.position.set(0, L.plinthH - 0.01 * S, 0);
    plinthStep.rotation.y = Math.PI * 0.125;
    animGroup.add(plinthStep);
    plinthStepGeo.dispose();

    const pedestal = markNamedPart(makeMesh('ballista_pedestal_core',
        makeRoundedBox(0.64 * S, L.pedestalH, 0.64 * S, 0.05 * S, 2, 2.45, 0.84), matDarkWood));
    pedestal.position.set(0, L.plinthH + 0.05 * S + L.pedestalH * 0.5, 0);
    animGroup.add(pedestal);

    for (const [bi, by, bw] of [[1, L.plinthH + 0.20 * S, 0.68 * S], [2, L.plinthH + 0.52 * S, 0.60 * S]]) {
        const band = makeMesh(`ballista_pedestal_band_${bi}`,
            bakeConvexEdgeHighlight(makeRoundedBox(bw, 0.075 * S, bw, 0.018 * S, 1, 2.5)), matIron);
        band.position.set(0, by, 0);
        animGroup.add(band);
    }

    const outriggerGeo = makeRoundedBox(0.18 * S, 0.13 * S, 0.78 * S, 0.025 * S, 1, 2.5);
    const stakeGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.058 * S, 0.16 * S], [0.036 * S, 0.20 * S], [0, 0.20 * S]], 8);
    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * Math.PI * 0.5;
        const dx = Math.sin(ang), dz = Math.cos(ang);
        const beam = makeMesh(`ballista_outrigger_${i + 1}`, outriggerGeo, matWood);
        beam.position.set(dx * 0.62 * S, L.plinthH + 0.065 * S, dz * 0.62 * S);
        beam.rotation.y = ang;
        animGroup.add(beam);

        const stake = makeMesh(`ballista_anchor_stake_${i + 1}`, stakeGeo, matIron);
        stake.position.set(dx * 0.92 * S, L.plinthH - 0.01 * S, dz * 0.92 * S);
        animGroup.add(stake);

        makeStrutBetween(`ballista_pedestal_brace_${i + 1}`,
            [dx * 0.72 * S, L.plinthH + 0.10 * S, dz * 0.72 * S],
            [dx * 0.26 * S, L.plinthH + 0.54 * S, dz * 0.26 * S],
            0.052 * S, matWood, { parent: animGroup, embed: 0.03 * S });
    }
    outriggerGeo.dispose();
    stakeGeo.dispose();

    const slewBaseGeo = makeLatheProfile([
        [0, 0], [L.rSlew + 0.04 * S, 0], [L.rSlew + 0.04 * S, 0.055 * S],
        [L.rSlew - 0.02 * S, 0.095 * S], [0, 0.095 * S]
    ], lodSeg(18, 12));
    const slewBase = markNamedPart(makeMesh('ballista_slew_ring', slewBaseGeo, matIron));
    slewBase.position.set(0, L.slewY - 0.10 * S, 0);
    animGroup.add(slewBase);
    slewBaseGeo.dispose();

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(16, L.rSlew + 0.02 * S, L.rSlew - 0.045 * S, 0.46), 0.05 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const slewGear = makeMesh('ballista_slew_gear', slewGearGeo, matBrass);
    slewGear.position.set(0, L.slewY - 0.035 * S, 0);
    animGroup.add(slewGear);
    slewGearGeo.dispose();

    // Asymmetric low-profile plinth props (strictly below L.slewY - 0.25*S for 360-deg turret clearance)
    const crateX = 0.64 * S, crateZ = -0.50 * S;
    const ammoCrate = markNamedPart(makeMesh('ballista_ammo_crate',
        makeRoundedBox(0.42 * S, 0.26 * S, 0.34 * S, 0.025 * S, 1, 2.5), matWood));
    ammoCrate.position.set(crateX, L.plinthH + 0.12 * S, crateZ);
    ammoCrate.rotation.y = 0.38;
    animGroup.add(ammoCrate);

    const spareBoltGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.36 * S], [0.042 * S, 0.40 * S], [0, 0.48 * S]], 8);
    for (let sb = 0; sb < 3; sb++) {
        const sp = makeMesh(`ballista_spare_bolt_${sb + 1}`, spareBoltGeo, matSteel);
        sp.position.set(crateX + (sb - 1) * 0.09 * S, L.plinthH + 0.16 * S, crateZ);
        sp.rotation.set(-0.22, 0.38, (sb - 1) * 0.12);
        animGroup.add(sp);
    }
    spareBoltGeo.dispose();

    const brazX = -0.68 * S, brazZ = 0.48 * S;
    const brazBowlGeo = makeLatheProfile([
        [0, 0], [0.10 * S, 0], [0.19 * S, 0.12 * S], [0.21 * S, 0.17 * S],
        [0.17 * S, 0.17 * S], [0.14 * S, 0.07 * S], [0, 0.07 * S]
    ], 12);
    const brazBowl = markNamedPart(makeMesh('ballista_ground_brazier', brazBowlGeo, matIron));
    brazBowl.position.set(brazX, L.plinthH + 0.20 * S, brazZ);
    animGroup.add(brazBowl);
    brazBowlGeo.dispose();

    for (let l = 0; l < 3; l++) {
        const la = l * (Math.PI * 2 / 3) + 0.4;
        makeStrutBetween(`ballista_brazier_leg_${l + 1}`,
            [brazX + Math.cos(la) * 0.17 * S, L.plinthH - 0.01 * S, brazZ + Math.sin(la) * 0.17 * S],
            [brazX + Math.cos(la) * 0.11 * S, L.plinthH + 0.24 * S, brazZ + Math.sin(la) * 0.11 * S],
            0.022 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    }
    const coalMesh = makeMesh('ballista_brazier_embers',
        makeSmoothBlob(0.115 * S, { wSeg: 10, hSeg: 8, amp: 0.18, scaleX: 1.15, scaleY: 0.65, scaleZ: 1.15 }), matGlow, false);
    coalMesh.position.set(brazX, L.plinthH + 0.34 * S, brazZ);
    animGroup.add(coalMesh);

    const heraldryMat = makeCanvasDecal('mat_ballista_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.darkWood, primaryColor: pal.brass, accentColor: pal.crest });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });

    // ---- 2. ROTATING TURRET CARRIAGE (turret_yaw_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deck = markNamedPart(makeMesh('ballista_turntable_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.14 * S, 1.06 * S, 0.03 * S, 2, 2.5)), matWood));
    deck.position.set(0, 0.06 * S, -0.04 * S);
    turretYaw.add(deck);

    mountSurfaceDecal('ballista_deck_plaque', deck, heraldryMat, [0.24 * S, 0.10 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.006 * S, parent: turretYaw
    });

    const cheekPts = [
        [-0.38 * S, 0], [0.36 * S, 0], [0.20 * S, L.trunnionLocalY + 0.08 * S],
        [0.06 * S, L.trunnionLocalY + 0.12 * S], [-0.10 * S, L.trunnionLocalY + 0.12 * S],
        [-0.24 * S, L.trunnionLocalY + 0.06 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.11 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 1 }));
    const strapGeo = makeRoundedBox(0.135 * S, 0.34 * S, 0.10 * S, 0.012 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`ballista_cheek_${tag}`, cheekGeo, matDarkWood);
        cheek.position.set(sgn * 0.33 * S, 0.10 * S, -0.02 * S);
        turretYaw.add(cheek);

        const strap = makeMesh(`ballista_cheek_strap_${tag}`, strapGeo, matIron);
        strap.position.set(sgn * 0.33 * S, 0.30 * S, -0.02 * S);
        turretYaw.add(strap);
    }
    cheekGeo.dispose();
    strapGeo.dispose();

    const trunnionAxleGeo = makeLatheProfile([[0, -0.44 * S], [0.055 * S, -0.44 * S], [0.055 * S, 0.44 * S], [0, 0.44 * S]], 10);
    trunnionAxleGeo.rotateZ(Math.PI * 0.5);
    const trunnionAxle = makeMesh('ballista_trunnion_axle', trunnionAxleGeo, matBrass);
    trunnionAxle.position.set(0, L.trunnionLocalY, 0);
    turretYaw.add(trunnionAxle);
    trunnionAxleGeo.dispose();

    const elevWheelGeo = new THREE.TorusGeometry(0.16 * S, 0.022 * S, 8, 16);
    elevWheelGeo.rotateY(Math.PI * 0.5);
    const elevWheel = makeMesh('ballista_elev_handwheel', elevWheelGeo, matBrass);
    elevWheel.position.set(-0.45 * S, L.trunnionLocalY, 0);
    turretYaw.add(elevWheel);
    elevWheelGeo.dispose();

    const elevArcGeo = new THREE.TorusGeometry(0.36 * S, 0.026 * S, 8, 14, Math.PI * 0.55);
    elevArcGeo.rotateY(Math.PI * 0.5);
    const elevArc = makeMesh('ballista_elev_sector', elevArcGeo, matIron);
    elevArc.position.set(0, L.trunnionLocalY - 0.04 * S, -0.18 * S);
    elevArc.rotation.x = Math.PI * 0.72;
    turretYaw.add(elevArc);
    elevArcGeo.dispose();

    if (hasMantletShield) {
        const shieldPts = [
            [-0.56 * S, 0], [0.56 * S, 0], [0.50 * S, 0.74 * S],
            [0.24 * S, 0.74 * S], [0.22 * S, 0.30 * S], [-0.22 * S, 0.30 * S],
            [-0.24 * S, 0.74 * S], [-0.50 * S, 0.74 * S]
        ];
        const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.08 * S, 0.016 * S, { axis: 'z', cornerRadius: 0.025 * S, bevelSegments: 1 }));
        const mantlet = markNamedPart(makeMesh('ballista_mantlet_shield', shieldGeo, matWood));
        mantlet.position.set(0, 0.10 * S, 0.50 * S);
        mantlet.rotation.x = -0.16;
        turretYaw.add(mantlet);
        shieldGeo.dispose();

        const rimGeo = makeRoundedBox(0.08 * S, 0.68 * S, 0.11 * S, 0.014 * S, 1, 2.5);
        const rivetGeo = new THREE.SphereGeometry(0.026 * S, 8, 6);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rim = makeMesh(`ballista_mantlet_rim_${tag}`, rimGeo, matIron);
            rim.position.set(sgn * 0.51 * S, 0.45 * S, 0.45 * S);
            rim.rotation.x = -0.16;
            turretYaw.add(rim);

            makeStrutBetween(`ballista_mantlet_brace_${tag}`,
                [sgn * 0.34 * S, 0.12 * S, 0.30 * S],
                [sgn * 0.42 * S, 0.48 * S, 0.44 * S],
                0.028 * S, matIron, { parent: turretYaw, embed: 0.02 * S });

            for (const [ri, ry] of [[1, 0.24 * S], [2, 0.62 * S]]) {
                const rv = makeMesh(`ballista_mantlet_rivet_${tag}_${ri}`, rivetGeo, matBrass);
                rv.position.set(sgn * 0.38 * S, ry, 0.52 * S - (ry - 0.10 * S) * 0.16);
                turretYaw.add(rv);
            }
        }
        rimGeo.dispose();
        rivetGeo.dispose();

        mountSurfaceDecal('ballista_mantlet_crest', mantlet, heraldryMat, [0.34 * S, 0.24 * S], {
            face: '+z', offsetUV: [0, -0.22 * S], surfaceOffset: 0.008 * S, parent: turretYaw
        });
    }

    // ---- 3. PITCHING BALLISTA STOCK & TORSION BOW (barrel_pitch_pivot) ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, 0], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 8] }
    }));

    const stockMain = markNamedPart(makeMesh('ballista_stock_main',
        bakeConvexEdgeHighlight(makeRoundedBox(L.stockW, L.stockH, L.stockLen, 0.028 * S, 2, 2.5)), matWood));
    stockMain.position.set(0, 0, -0.06 * S);
    barrelPitch.add(stockMain);

    const railGeo = makeRoundedBox(0.065 * S, 0.068 * S, L.stockLen - 0.14 * S, 0.012 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`ballista_trough_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matDarkWood);
        rail.position.set(sgn * 0.105 * S, L.stockH * 0.5 + 0.024 * S, -0.02 * S);
        barrelPitch.add(rail);
    }
    railGeo.dispose();

    const bandGeo = makeRoundedBox(L.stockW + 0.04 * S, L.stockH + 0.03 * S, 0.075 * S, 0.012 * S, 1, 2.5);
    for (const [bi, bz] of [[1, -0.82 * S], [2, -0.14 * S], [3, 0.52 * S]]) {
        const b = makeMesh(`ballista_stock_band_${bi}`, bandGeo, matIron);
        b.position.set(0, 0, bz);
        barrelPitch.add(b);
    }
    bandGeo.dispose();

    // Front Torsion Spring Box
    const tBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.torsionHalfW * 2 + 0.16 * S, 0.11 * S, 0.30 * S, 0.022 * S, 2, 2.5));
    for (const [ti, ty] of [['bot', -0.18 * S], ['top', 0.28 * S]]) {
        const tb = markNamedPart(makeMesh(`ballista_torsion_beam_${ti}`, tBeamGeo, matDarkWood));
        tb.position.set(0, ty, L.torsionZ);
        barrelPitch.add(tb);
    }
    tBeamGeo.dispose();

    const stanchionGeo = makeRoundedBox(0.085 * S, 0.48 * S, 0.24 * S, 0.016 * S, 1, 2.5);
    for (const [si, sx] of [[1, -L.torsionHalfW], [2, -0.18 * S], [3, 0.18 * S], [4, L.torsionHalfW]]) {
        const st = makeMesh(`ballista_torsion_stanchion_${si}`, stanchionGeo, matIron);
        st.position.set(sx, 0.05 * S, L.torsionZ);
        barrelPitch.add(st);
    }
    stanchionGeo.dispose();

    // Ribbed Torsion Rope Skein Coils + Brass Ratchet Washers
    const coilProfile = [[0, -0.16 * S]];
    for (let k = 0; k <= 10; k++) {
        const y = -0.16 * S + (k / 10) * 0.42 * S;
        const r = L.rTorsionCoil * (k % 2 === 0 ? 1.0 : 0.86);
        coilProfile.push([r, y]);
    }
    coilProfile.push([0, 0.26 * S]);
    const coilGeo = makeLatheProfile(coilProfile, 12);
    const washerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(10, L.rTorsionCoil * 1.12, L.rTorsionCoil * 0.84, 0.45), 0.055 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }
    ));

    // Twin Swept Recurve Bow Arms + Collars + Tip Nocks + Tensioned Bowstring
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const coil = markNamedPart(makeMesh(`ballista_torsion_coil_${tag}`, coilGeo, matRope));
        coil.position.set(sgn * L.torsionCoilX, 0, L.torsionZ);
        barrelPitch.add(coil);

        for (const [wi, wy] of [['top', 0.36 * S], ['bot', -0.25 * S]]) {
            const wMesh = makeMesh(`ballista_torsion_cap_${tag}_${wi}`, washerGeo, matBrass);
            wMesh.position.set(sgn * L.torsionCoilX, wy, L.torsionZ);
            barrelPitch.add(wMesh);
        }

        const armPts = [
            [sgn * (L.torsionCoilX - 0.02 * S), 0.08 * S, L.torsionZ],
            [sgn * (L.torsionCoilX + (L.bowHalfSpan - L.torsionCoilX) * 0.34), 0.095 * S, L.torsionZ - 0.06 * S],
            [sgn * (L.torsionCoilX + (L.bowHalfSpan - L.torsionCoilX) * 0.72), 0.105 * S, L.bowTipZ + 0.24 * S],
            [sgn * L.bowHalfSpan, 0.11 * S, L.bowTipZ]
        ];
        const armGeo = makeTaperedTube(armPts, [0.082 * S, 0.072 * S, 0.056 * S, 0.040 * S], lodSeg(14, 10), 8, {
            profile: 'rect', aspect: 0.78, normalHint: [0, 1, 0], capEnds: true
        });
        barrelPitch.add(markNamedPart(makeMesh(`ballista_bow_arm_${tag}`, armGeo, matWood)));
        armGeo.dispose();

        const collarGeo = makeLatheProfile([[0, -0.03 * S], [0.078 * S, -0.03 * S], [0.078 * S, 0.03 * S], [0, 0.03 * S]], 10);
        collarGeo.rotateZ(Math.PI * 0.5);
        const colMid = makeMesh(`ballista_bow_collar_${tag}`, collarGeo, matIron);
        colMid.position.set(sgn * (L.torsionCoilX + (L.bowHalfSpan - L.torsionCoilX) * 0.45), 0.098 * S, L.torsionZ - 0.16 * S);
        colMid.rotation.y = sgn * 0.44;
        barrelPitch.add(colMid);
        collarGeo.dispose();

        const nockGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.056 * S, 0.05 * S], [0.038 * S, 0.09 * S], [0, 0.12 * S]], 10);
        const nock = makeMesh(`ballista_bow_nock_${tag}`, nockGeo, matBrass);
        nock.position.set(sgn * L.bowHalfSpan, 0.11 * S, L.bowTipZ);
        nock.rotation.z = -sgn * Math.PI * 0.5;
        nock.rotation.y = sgn * 0.48;
        barrelPitch.add(nock);
        nockGeo.dispose();

        makeStrutBetween(`ballista_bowstring_${tag}`,
            [sgn * L.bowHalfSpan, 0.11 * S, L.bowTipZ - 0.02 * S],
            [0, 0.125 * S, L.sliderRestZ + 0.02 * S],
            0.016 * S, matRope, { parent: barrelPitch, embed: 0.015 * S });
    }
    coilGeo.dispose();
    washerGeo.dispose();

    // Rear Windlass Winch Assembly (back_34 hero detail)
    const winchPlateGeo = makeRoundedBox(0.055 * S, 0.28 * S, 0.24 * S, 0.012 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wp = makeMesh(`ballista_winch_plate_${tag}`, winchPlateGeo, matIron);
        wp.position.set(sgn * 0.175 * S, 0.06 * S, L.winchZ);
        barrelPitch.add(wp);

        makeStrutBetween(`ballista_winch_crank_arm_${tag}`,
            [sgn * 0.22 * S, 0.08 * S, L.winchZ],
            [sgn * 0.25 * S, 0.08 * S + sgn * 0.22 * S, L.winchZ - 0.06 * S],
            0.022 * S, matIron, { parent: barrelPitch, embed: 0.015 * S });

        const gripGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.032 * S, 0.14 * S], [0, 0.15 * S]], 8);
        const grip = makeMesh(`ballista_winch_grip_${tag}`, gripGeo, matWood);
        grip.position.set(sgn * 0.25 * S, 0.08 * S + sgn * 0.22 * S, L.winchZ - 0.06 * S);
        grip.rotation.z = -sgn * Math.PI * 0.5;
        barrelPitch.add(grip);
        gripGeo.dispose();
    }
    winchPlateGeo.dispose();

    const drumGeo = makeLatheProfile([[0, -0.22 * S], [L.rDrum, -0.22 * S], [L.rDrum * 0.92, 0], [L.rDrum, 0.22 * S], [0, 0.22 * S]], 12);
    drumGeo.rotateZ(Math.PI * 0.5);
    const winchDrum = markNamedPart(makeMesh('ballista_winch_drum', drumGeo, matDrum));
    winchDrum.position.set(0, 0.08 * S, L.winchZ);
    barrelPitch.add(winchDrum);
    drumGeo.dispose();

    const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, 0.135 * S, 0.105 * S, 0.44), 0.04 * S, 0.006 * S, { axis: 'x', bevelSegments: 1 }
    ));
    const ratchet = makeMesh('ballista_winch_ratchet', ratchetGeo, matBrass);
    ratchet.position.set(0.215 * S, 0.08 * S, L.winchZ);
    barrelPitch.add(ratchet);
    ratchetGeo.dispose();

    makeStrutBetween('ballista_winch_rope',
        [0, 0.11 * S, L.winchZ + 0.06 * S],
        [0, 0.115 * S, L.sliderRestZ - 0.06 * S],
        0.016 * S, matRope, { parent: barrelPitch, embed: 0.015 * S });

    // ---- 4. PRISMATIC RECOIL SLIDER & SIEGE BOLT (recoil_pivot) ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0.11 * S, 0], {
        role: 'recoil_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, slideAxis: [0, 0, -1]
    }));
    const recoilHost = makeOffsetGroup(recoilPivot, 'recoil_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const sliderBlock = markNamedPart(makeMesh('ballista_slider_carriage',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.10 * S, 0.24 * S, 0.018 * S, 1, 2.5)), matIron));
    sliderBlock.position.set(0, 0.01 * S, L.sliderRestZ - 0.04 * S);
    recoilHost.add(sliderBlock);

    const clawGeo = makeRoundedBox(0.036 * S, 0.075 * S, 0.095 * S, 0.008 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const claw = makeMesh(`ballista_trigger_claw_${sgn > 0 ? 'l' : 'r'}`, clawGeo, matBrass);
        claw.position.set(sgn * 0.055 * S, 0.042 * S, L.sliderRestZ + 0.03 * S);
        recoilHost.add(claw);
    }
    clawGeo.dispose();

    if (hasFireBolt) {
        const shaftGeo = makeLatheProfile([
            [0, -0.48 * S], [L.rBolt * 0.88, -0.48 * S],
            [L.rBolt, 0.40 * S], [L.rBolt * 1.08, 1.06 * S], [0, 1.06 * S]
        ], 10);
        shaftGeo.rotateX(Math.PI * 0.5);
        const boltShaft = markNamedPart(makeMesh('ballista_bolt_shaft', shaftGeo, matWood));
        boltShaft.position.set(0, 0.035 * S, 0);
        recoilHost.add(boltShaft);
        shaftGeo.dispose();

        const finPts = [
            [-0.44 * S, 0], [-0.14 * S, 0], [-0.20 * S, 0.095 * S], [-0.42 * S, 0.075 * S]
        ];
        const finGeo = makeBeveledExtrude(finPts, 0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 });
        for (let f = 0; f < 3; f++) {
            const fin = makeMesh(`ballista_bolt_fletching_${f + 1}`, finGeo, matBrass);
            fin.position.set(0, 0.035 * S, 0);
            fin.rotation.z = f * (Math.PI * 2 / 3);
            recoilHost.add(fin);
        }
        finGeo.dispose();

        const headGeo = makeDiamondBlade(0.36 * S, 0.048 * S, 0.105 * S, 0.042 * S, 0.28);
        headGeo.rotateX(Math.PI * 0.5);
        const boltHead = markNamedPart(makeMesh('ballista_bolt_broadhead', bakeConvexEdgeHighlight(headGeo), matSteel));
        boltHead.position.set(0, 0.035 * S, 1.04 * S);
        recoilHost.add(boltHead);
        headGeo.dispose();

        const cageRingGeo = new THREE.TorusGeometry(0.068 * S, 0.012 * S, 6, 12);
        for (const [ci, cz] of [[1, 0.84 * S], [2, 1.02 * S]]) {
            const cr = makeMesh(`ballista_fire_cage_ring_${ci}`, cageRingGeo, matIron);
            cr.position.set(0, 0.035 * S, cz);
            recoilHost.add(cr);
        }
        cageRingGeo.dispose();

        const emberCore = makeMesh('ballista_bolt_fire_core',
            makeSmoothBlob(0.062 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.0, scaleY: 1.0, scaleZ: 1.55 }), matGlow, false);
        emberCore.position.set(0, 0.035 * S, 0.93 * S);
        recoilHost.add(emberCore);
    }

    // ---- 5. SOCKETS, COLLIDERS & FINALIZATION ----
    addSocket('turret_muzzle', recoilPivot, [0, 0.035 * S, 1.40 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('bolt_slot', recoilPivot, [0, 0.035 * S, 0.24 * S], [0, 0, 0], { accepts: ['projectile'] });
    addAutoCollider(animGroup, { name: 'col_ballista_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(barrelPitch, { name: 'col_ballista_bow', type: 'box', parentNode: barrelPitch, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}