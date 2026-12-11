// Asset: siege_ballista_bow | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (defense_turret_rts) | Rig: rotary_mechanism
// Features: Octagonal stone plinth, 360° slew yoke, elevating torsion bow, sliding recoil bolt

export const meta = {
    id: 'siege_ballista_bow',
    name: 'Siege Ballista Bow',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_aim', 'ballista_recoil', 'night_beacon'],
    sceneTags: ['ballista', 'siege', 'bow', 'turret', 'medieval', 'tower_defense', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_oak', options: ['royal_oak', 'iron_citadel', 'crimson_siege'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowSpan: { type: 'number', group: 'proportion', default: 2.35, min: 1.95, max: 2.75, step: 0.2 },
        hasMantletShield: { type: 'boolean', group: 'structure', default: true },
        hasBoltsQuiver: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Oak Ballista', values: { colorway: 'royal_oak', accentColor: '', bowSpan: 2.35, hasMantletShield: true, hasBoltsQuiver: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Field Ballista', values: { colorway: 'iron_citadel', accentColor: '', bowSpan: 1.95, hasMantletShield: false, hasBoltsQuiver: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Siege Battery', values: { colorway: 'crimson_siege', accentColor: '', bowSpan: 2.75, hasMantletShield: true, hasBoltsQuiver: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Watch Embers', values: { colorway: 'royal_oak', accentColor: '#FF9E2C', bowSpan: 2.15, hasMantletShield: true, hasBoltsQuiver: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Citadel Scorpius', values: { colorway: 'iron_citadel', accentColor: '#00E5FF', bowSpan: 2.55, hasMantletShield: false, hasBoltsQuiver: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['siege_bolt_bundle', 'medieval_watchtower_base', 'wooden_battering_ram', 'fortress_stone_battlement'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCogPoints, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_oak', 'iron_citadel', 'crimson_siege'], 'royal_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowSpan = clamp(options.bowSpan, 1.95, 2.75, 2.35);
    const hasMantletShield = options.hasMantletShield !== undefined ? Boolean(options.hasMantletShield) : true;
    const hasBoltsQuiver = options.hasBoltsQuiver !== undefined ? Boolean(options.hasBoltsQuiver) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bowSpan, hasMantletShield, hasBoltsQuiver, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_oak: { wood: '#9C6B3F', darkWood: '#6E4726', stone: '#78808C', iron: '#3A414A', brass: '#D4A24C', cloth: '#2F6FD6', glow: '#FF9E2C' },
        iron_citadel: { wood: '#7C5D43', darkWood: '#523B29', stone: '#646C78', iron: '#2F3640', brass: '#B8C4D0', cloth: '#3B8C5A', glow: '#00E5FF' },
        crimson_siege: { wood: '#8B5434', darkWood: '#5C341E', stone: '#6E737D', iron: '#343942', brass: '#DCAA48', cloth: '#C93B4B', glow: '#FF6B2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.08 * S,
        plinthH: 0.20 * S,
        plinthTopH: 0.14 * S,
        pedestalH: 0.40 * S,
        rPedestal: 0.44 * S,
        rSlew: 0.48 * S,
        yawY: 0.78 * S,
        rTurntable: 0.46 * S,
        cradleHalfW: 0.26 * S,
        trunnionLocalY: 0.38 * S,
        stockLen: 2.04 * S,
        stockW: 0.24 * S,
        stockH: 0.18 * S,
        crossZ: 0.74 * S,
        crossW: 1.08 * S,
        skeinX: 0.38 * S,
        rSkein: 0.088 * S,
        skeinH: 0.42 * S,
        bowHalfSpan: bowSpan * 0.5 * S,
        bowTipZ: 0.24 * S,
        winchZ: -0.78 * S,
        rWinch: 0.082 * S,
        recoilY: 0.125 * S,
        recoilStroke: 0.44 * S,
        boltLen: 1.56 * S,
        rBolt: 0.030 * S,
        hasMantletShield,
        hasBoltsQuiver
    });

    const matStone = makeMat('mat_ballista_stone', 'stone_mineral', {
        color: pal.stone, roughness: roleProfile.roughnessLadder?.primary ?? 0.88, metalness: 0.02
    });
    const matWood = makeMat('mat_ballista_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03
    });
    const matDarkWood = makeMat('mat_ballista_dark_wood', 'wood_natural', {
        color: pal.darkWood, roughness: 0.76, metalness: 0.03
    });
    const matRope = makeMat('mat_ballista_rope', 'cloth_accent', {
        color: '#C9B18A', roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
    });
    const matCloth = makeMat('mat_ballista_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matIron = makeMat('mat_ballista_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_ballista_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrassRadialY = makeMat('mat_ballista_slew_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matBrassRadialX = makeMat('mat_ballista_winch_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_ballista_steel', 'metal_hardware', {
        color: '#C2CEDB', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlow = makeMat('mat_ballista_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ballista_wood) matByName.mat_ballista_wood.color.set(p.wood);
        if (matByName.mat_ballista_dark_wood) matByName.mat_ballista_dark_wood.color.set(p.darkWood);
        if (matByName.mat_ballista_stone) matByName.mat_ballista_stone.color.set(p.stone);
        if (matByName.mat_ballista_iron) matByName.mat_ballista_iron.color.set(p.iron);
        if (matByName.mat_ballista_brass) matByName.mat_ballista_brass.color.set(p.brass);
        if (matByName.mat_ballista_slew_brass) matByName.mat_ballista_slew_brass.color.set(p.brass);
        if (matByName.mat_ballista_winch_brass) matByName.mat_ballista_winch_brass.color.set(p.brass);
        if (matByName.mat_ballista_cloth) matByName.mat_ballista_cloth.color.set(p.cloth);
        if (matByName.mat_ballista_glow) {
            matByName.mat_ballista_glow.color.set(g);
            setDayEmissive(matByName.mat_ballista_glow, g, 0.28);
            setNightEmissive(matByName.mat_ballista_glow, g, 1.55);
        }
    });

    const makeOctPts = (rad) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i + 0.5) * (Math.PI * 0.25);
            pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
        }
        return pts;
    };

    // --- 1. Static Octagonal Stone Plinth & Outrigger Pedestal ---
    const plinthBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPts(L.rPlinth), L.plinthH, 0.028 * S, { axis: 'y', cornerRadius: 0.06 * S, bevelSegments: 2 }));
    const plinthBase = markNamedPart(makeMesh('ballista_stone_plinth', plinthBaseGeo, matStone));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);
    plinthBaseGeo.dispose();

    const plinthTierGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPts(L.rPlinth * 0.82), L.plinthTopH, 0.022 * S, { axis: 'y', cornerRadius: 0.05 * S, bevelSegments: 2 }));
    const plinthTier = makeMesh('ballista_plinth_tier', plinthTierGeo, matStone);
    plinthTier.position.set(0, L.plinthH + L.plinthTopH * 0.5 - 0.012 * S, 0);
    animGroup.add(plinthTier);
    plinthTierGeo.dispose();

    const plinthTopY = L.plinthH + L.plinthTopH - 0.012 * S;
    const pedGeo = makeLatheProfile([
        [0, 0], [L.rPedestal * 1.18, 0], [L.rPedestal * 1.14, 0.08 * S],
        [L.rPedestal * 0.94, 0.14 * S], [L.rPedestal * 0.90, L.pedestalH - 0.05 * S],
        [L.rPedestal * 1.06, L.pedestalH], [0, L.pedestalH]
    ], 16);
    const pedestal = markNamedPart(makeMesh('ballista_pedestal_hub', pedGeo, matDarkWood));
    pedestal.position.set(0, plinthTopY - 0.015 * S, 0);
    animGroup.add(pedestal);
    pedGeo.dispose();

    const slewGeo = makeLatheProfile([
        [0, 0], [L.rSlew, 0], [L.rSlew, 0.065 * S], [L.rSlew * 0.88, 0.085 * S], [0, 0.085 * S]
    ], 20);
    const slewRing = markNamedPart(makeMesh('ballista_slew_ring', slewGeo, matBrassRadialY));
    slewRing.position.set(0, L.yawY - 0.075 * S, 0);
    animGroup.add(slewRing);
    slewGeo.dispose();

    const padGeo = makeRoundedBox(0.24 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * (Math.PI * 0.5);
        const px = Math.cos(ang) * (L.rPlinth * 0.70);
        const pz = Math.sin(ang) * (L.rPlinth * 0.70);
        const pad = makeMesh(`ballista_anchor_pad_${i + 1}`, padGeo, matIron);
        pad.position.set(px, plinthTopY + 0.03 * S, pz);
        pad.rotation.y = -ang;
        animGroup.add(pad);

        makeStrutBetween(
            `ballista_outrigger_${i + 1}`,
            [Math.cos(ang) * (L.rPedestal * 0.72), plinthTopY + L.pedestalH * 0.78, Math.sin(ang) * (L.rPedestal * 0.72)],
            [px, plinthTopY + 0.04 * S, pz],
            [0.056 * S, 0.068 * S], matWood, { parent: animGroup, embed: 0.025 * S, radialSeg: 8 }
        );
    }
    padGeo.dispose();

    const rivetGeo = makeRoundedBox(0.042 * S, 0.028 * S, 0.042 * S, 0.008 * S, 1, 2.6);
    for (let b = 0; b < 8; b++) {
        const a = b * (Math.PI * 0.25);
        const bolt = makeMesh(`ballista_slew_bolt_${b + 1}`, rivetGeo, matIron);
        bolt.position.set(Math.cos(a) * (L.rSlew * 0.88), L.yawY - 0.006 * S, Math.sin(a) * (L.rSlew * 0.88));
        bolt.rotation.y = -a;
        animGroup.add(bolt);
    }
    rivetGeo.dispose();

    // Static Low-Profile Asymmetric Accents (strictly below yawY - 0.08 * S for 360° sweep clearance)
    if (L.hasBoltsQuiver) {
        const qx = -0.58 * S, qz = -0.44 * S;
        const crate = markNamedPart(makeMesh('ballista_ammo_crate', makeRoundedBox(0.36 * S, 0.24 * S, 0.44 * S, 0.024 * S, 2, 2.5), matDarkWood));
        crate.position.set(qx, plinthTopY + 0.11 * S, qz);
        crate.rotation.y = 0.28;
        animGroup.add(crate);

        const crateBand = makeMesh('ballista_ammo_crate_band', makeRoundedBox(0.38 * S, 0.045 * S, 0.46 * S, 0.010 * S, 1, 2.6), matIron);
        crateBand.position.set(qx, plinthTopY + 0.18 * S, qz);
        crateBand.rotation.y = 0.28;
        animGroup.add(crateBand);

        const spareShaftGeo = makeLatheProfile([[0, -0.26 * S], [0.022 * S, -0.26 * S], [0.024 * S, 0.20 * S], [0.040 * S, 0.24 * S], [0, 0.34 * S]], 8);
        spareShaftGeo.rotateX(Math.PI * 0.5);
        for (let s = 0; s < 3; s++) {
            const sb = makeMesh(`ballista_spare_bolt_${s + 1}`, spareShaftGeo, s === 1 ? matSteel : matWood);
            sb.position.set(qx + (s - 1) * 0.08 * S, plinthTopY + 0.25 * S, qz + 0.04 * S);
            sb.rotation.set(-0.14, 0.28, 0);
            animGroup.add(sb);
        }
        spareShaftGeo.dispose();

        // Low-profile ember brazier on opposite front-left quadrant (top <= 0.64 * S < yawY - 0.12 * S)
        const bx = 0.58 * S, bz = 0.44 * S;
        const brazierBaseGeo = makeLatheProfile([
            [0, 0], [0.15 * S, 0], [0.12 * S, 0.06 * S], [0.09 * S, 0.16 * S],
            [0.16 * S, 0.24 * S], [0.14 * S, 0.28 * S], [0, 0.22 * S]
        ], 12);
        const brazier = markNamedPart(makeMesh('ballista_ember_brazier', brazierBaseGeo, matIron));
        brazier.position.set(bx, plinthTopY - 0.01 * S, bz);
        animGroup.add(brazier);
        brazierBaseGeo.dispose();

        const emberGeo = makeFaceted(makeLatheProfile([[0, 0], [0.11 * S, 0.02 * S], [0.09 * S, 0.08 * S], [0, 0.11 * S]], 8));
        const ember = makeMesh('ballista_ember_core', emberGeo, matGlow, false);
        ember.position.set(bx, plinthTopY + 0.20 * S, bz);
        animGroup.add(ember);
        emberGeo.dispose();
    }

    // --- 2. Traversing Turret Yoke (turret_yaw_pivot) ---
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deckGeo = makeLatheProfile([
        [0, 0], [L.rTurntable, 0], [L.rTurntable, 0.09 * S], [L.rTurntable * 0.92, 0.115 * S], [0, 0.115 * S]
    ], 18);
    const turntable = markNamedPart(makeMesh('ballista_turntable_deck', deckGeo, matWood));
    turretYawPivot.add(turntable);
    deckGeo.dispose();

    const trimRingGeo = new THREE.TorusGeometry(L.rTurntable * 0.96, 0.024 * S, 8, 20);
    trimRingGeo.rotateX(Math.PI * 0.5);
    const trimRing = makeMesh('ballista_turntable_trim', trimRingGeo, matBrassRadialY);
    trimRing.position.set(0, 0.06 * S, 0);
    turretYawPivot.add(trimRing);
    trimRingGeo.dispose();

    const cheekPts = [
        [-0.24 * S, 0], [0.24 * S, 0], [0.18 * S, L.trunnionLocalY + 0.04 * S],
        [0.09 * S, L.trunnionLocalY + 0.11 * S], [-0.09 * S, L.trunnionLocalY + 0.11 * S],
        [-0.20 * S, L.trunnionLocalY + 0.03 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.095 * S, 0.016 * S, { axis: 'x', cornerRadius: 0.025 * S, bevelSegments: 2 }));
    const capGeo = makeLatheProfile([[0, 0], [0.088 * S, 0], [0.088 * S, 0.045 * S], [0.055 * S, 0.072 * S], [0, 0.072 * S]], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`ballista_trunnion_cheek_${tag}`, cheekGeo, matDarkWood));
        cheek.position.set(sgn * L.cradleHalfW, 0.08 * S, 0);
        turretYawPivot.add(cheek);

        const cap = makeMesh(`ballista_trunnion_cap_${tag}`, capGeo, matBrass);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.cradleHalfW + 0.045 * S), L.trunnionLocalY, 0);
        turretYawPivot.add(cap);

        makeStrutBetween(
            `ballista_cheek_brace_${tag}`,
            [sgn * (L.cradleHalfW + 0.12 * S), 0.09 * S, -0.14 * S],
            [sgn * (L.cradleHalfW + 0.03 * S), L.trunnionLocalY * 0.78, -0.02 * S],
            0.026 * S, matIron, { parent: turretYawPivot, embed: 0.02 * S }
        );
    }
    cheekGeo.dispose();
    capGeo.dispose();

    const counterWeight = makeMesh('ballista_rear_counterweight', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.16 * S, 0.20 * S, 0.025 * S, 2, 2.5)), matIron);
    counterWeight.position.set(0, 0.16 * S, -0.34 * S);
    turretYawPivot.add(counterWeight);

    const elevArcPts = [];
    for (let k = 0; k <= 8; k++) {
        const a = -0.38 + (k / 8) * 0.92;
        elevArcPts.push([Math.sin(a) * 0.24 * S - 0.14 * S, Math.cos(a) * 0.24 * S + 0.02 * S]);
    }
    for (let k = 8; k >= 0; k--) {
        const a = -0.38 + (k / 8) * 0.92;
        elevArcPts.push([Math.sin(a) * 0.18 * S - 0.14 * S, Math.cos(a) * 0.18 * S + 0.02 * S]);
    }
    const elevArcGeo = makeBeveledExtrude(elevArcPts, 0.036 * S, 0.006 * S, { axis: 'x', bevelSegments: 1 });
    const elevArc = makeMesh('ballista_elevation_quadrant', elevArcGeo, matBrass);
    elevArc.position.set(-L.cradleHalfW + 0.072 * S, 0.12 * S, -0.12 * S);
    turretYawPivot.add(elevArc);
    elevArcGeo.dispose();

    // --- 3. Elevating Ballista Stock & Torsion Bow (barrel_pitch_pivot) ---
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, 0], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 8] }
    }));

    const mainStock = markNamedPart(makeMesh('ballista_main_stock', bakeConvexEdgeHighlight(makeRoundedBox(L.stockW, L.stockH, L.stockLen, 0.028 * S, 2, 2.5)), matWood));
    mainStock.position.set(0, 0, 0.10 * S);
    barrelPitchPivot.add(mainStock);

    const railGeo = makeRoundedBox(0.036 * S, 0.044 * S, L.stockLen * 0.86, 0.008 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`ballista_guide_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matSteel);
        rail.position.set(sgn * 0.068 * S, L.stockH * 0.5 + 0.012 * S, 0.14 * S);
        barrelPitchPivot.add(rail);
    }
    railGeo.dispose();

    const stockStrapsGeo = makeRoundedBox(L.stockW + 0.024 * S, L.stockH + 0.022 * S, 0.075 * S, 0.012 * S, 1, 2.6);
    for (const [idx, sz] of [[-0.50 * S], [0.0], [0.46 * S]].entries()) {
        const strap = makeMesh(`ballista_stock_strap_${idx + 1}`, stockStrapsGeo, matIron);
        strap.position.set(0, 0, sz);
        barrelPitchPivot.add(strap);
    }
    stockStrapsGeo.dispose();

    // Front Torsion Cross-Head Frame
    const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crossW, 0.095 * S, 0.24 * S, 0.020 * S, 2, 2.5));
    for (const [bIdx, by] of [[-0.21 * S], [0.21 * S]].entries()) {
        const beam = markNamedPart(makeMesh(`ballista_cross_beam_${bIdx === 0 ? 'bot' : 'top'}`, beamGeo, matDarkWood));
        beam.position.set(0, by, L.crossZ);
        barrelPitchPivot.add(beam);
    }
    beamGeo.dispose();

    const stanchionGeo = makeRoundedBox(0.068 * S, L.skeinH + 0.06 * S, 0.21 * S, 0.014 * S, 1, 2.6);
    for (const sx of [-0.50 * S, -0.25 * S, 0.25 * S, 0.50 * S]) {
        const st = makeMesh(`ballista_stanchion_${sx > 0 ? 'l' : 'r'}_${Math.abs(sx) > 0.35 * S ? 'out' : 'in'}`, stanchionGeo, matIron);
        st.position.set(sx, 0, L.crossZ);
        barrelPitchPivot.add(st);
    }
    stanchionGeo.dispose();

    // Twin Wound Torsion Skeins & Ratchet Caps
    const skeinGeo = makeLatheProfile([
        [0, -L.skeinH * 0.5], [L.rSkein, -L.skeinH * 0.5],
        [L.rSkein * 1.08, -L.skeinH * 0.34], [L.rSkein * 0.94, -L.skeinH * 0.18],
        [L.rSkein * 1.08, 0], [L.rSkein * 0.94, L.skeinH * 0.18],
        [L.rSkein * 1.08, L.skeinH * 0.34], [L.rSkein, L.skeinH * 0.5], [0, L.skeinH * 0.5]
    ], 14);
    const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rSkein * 1.25, L.rSkein * 0.94, 0.45), 0.052 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skein = markNamedPart(makeMesh(`ballista_torsion_skein_${tag}`, skeinGeo, matRope));
        skein.position.set(sgn * L.skeinX, 0, L.crossZ);
        barrelPitchPivot.add(skein);

        for (const [cyIdx, cy] of [[-0.275 * S], [0.275 * S]].entries()) {
            const rCap = makeMesh(`ballista_ratchet_${tag}_${cyIdx === 0 ? 'bot' : 'top'}`, ratchetGeo, matBrass);
            rCap.position.set(sgn * L.skeinX, cy, L.crossZ);
            barrelPitchPivot.add(rCap);
        }

        // Swept Composite Bow Arm
        const armPts = [
            [sgn * (L.skeinX - 0.04 * S), 0.02 * S, L.crossZ],
            [sgn * (L.skeinX + (L.bowHalfSpan - L.skeinX) * 0.36), 0.025 * S, L.crossZ - 0.09 * S],
            [sgn * (L.skeinX + (L.bowHalfSpan - L.skeinX) * 0.72), 0.022 * S, L.crossZ - 0.27 * S],
            [sgn * L.bowHalfSpan, 0.018 * S, L.bowTipZ]
        ];
        const armGeo = makeTaperedTube(armPts, [0.064 * S, 0.056 * S, 0.042 * S, 0.028 * S], 14, 10, {
            profile: 'rect', aspect: 1.35, normalHint: [0, 1, 0], capEnds: true
        });
        barrelPitchPivot.add(markNamedPart(makeMesh(`ballista_bow_arm_${tag}`, armGeo, matWood)));
        armGeo.dispose();

        for (const [bIdx, frac] of [[0.38], [0.72]].entries()) {
            const bx = sgn * (L.skeinX + (L.bowHalfSpan - L.skeinX) * frac);
            const bz = L.crossZ - (L.crossZ - L.bowTipZ) * (frac * frac * 0.92);
            const band = makeMesh(`ballista_arm_band_${tag}_${bIdx + 1}`, makeRoundedBox(0.065 * S, 0.135 * S, 0.105 * S, 0.014 * S, 1, 2.6), matBrass);
            band.position.set(bx, 0.022 * S, bz);
            band.rotation.y = sgn * (0.28 + frac * 0.25);
            barrelPitchPivot.add(band);
        }

        const nockTip = makeMesh(`ballista_bow_nock_${tag}`, makeRoundedBox(0.085 * S, 0.095 * S, 0.085 * S, 0.018 * S, 1, 2.5), matIron);
        nockTip.position.set(sgn * L.bowHalfSpan, 0.018 * S, L.bowTipZ);
        nockTip.rotation.y = sgn * 0.45;
        barrelPitchPivot.add(nockTip);

        // Taut Braided Bowstring from bow tip back to trigger nut
        makeStrutBetween(
            `ballista_bowstring_${tag}`,
            [sgn * L.bowHalfSpan, 0.03 * S, L.bowTipZ],
            [sgn * 0.03 * S, L.recoilY + 0.018 * S, -0.34 * S],
            0.015 * S, matRope, { parent: barrelPitchPivot, embed: 0.012 * S, radialSeg: 8 }
        );
    }
    skeinGeo.dispose();
    ratchetGeo.dispose();

    // Rear Windlass Winch & Crank (gear_pivot)
    const winchPivot = markNamedPart(mountPivotAtLocal('gear_pivot', barrelPitchPivot, [0, 0.02 * S, L.winchZ], {
        role: 'winch_drum', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const drumGeo = makeLatheProfile([
        [0, -0.17 * S], [L.rWinch * 1.15, -0.17 * S], [L.rWinch * 1.15, -0.13 * S],
        [L.rWinch, -0.12 * S], [L.rWinch, 0.12 * S],
        [L.rWinch * 1.15, 0.13 * S], [L.rWinch * 1.15, 0.17 * S], [0, 0.17 * S]
    ], 14);
    drumGeo.rotateZ(-Math.PI * 0.5);
    winchPivot.add(markNamedPart(makeMesh('ballista_winch_drum', drumGeo, matRope)));
    drumGeo.dispose();

    const winchGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rWinch * 1.55, L.rWinch * 1.20, 0.45), 0.042 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }));
    const winchGear = makeMesh('ballista_winch_ratchet', winchGearGeo, matBrassRadialX);
    winchGear.position.set(0.16 * S, 0, 0);
    winchPivot.add(winchGear);
    winchGearGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armY = sgn > 0 ? 0.18 * S : -0.18 * S;
        makeStrutBetween(`ballista_crank_arm_${tag}`, [sgn * 0.20 * S, 0, 0], [sgn * 0.22 * S, armY, 0], 0.022 * S, matIron, { parent: winchPivot, embed: 0.015 * S });
        const handle = makeMesh(`ballista_crank_handle_${tag}`, makeRoundedBox(0.11 * S, 0.038 * S, 0.038 * S, 0.010 * S, 1, 2.5), matWood);
        handle.position.set(sgn * 0.26 * S, armY, 0);
        winchPivot.add(handle);
    }

    // Optional Armored Front Mantlet Shield Wings + 512px Heraldry Decals
    if (L.hasMantletShield) {
        const heraldryMat = makeCanvasDecal('mat_ballista_heraldry', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
                bgColor: pal.darkWood, primaryColor: pal.brass, accentColor: pal.cloth
            });
        }, { width: 512, height: 512, roughness: 0.36, metalness: 0.20 });

        const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.56 * S, 0.068 * S, 0.022 * S, 2, 2.5));
        const trimGeo = makeRoundedBox(0.45 * S, 0.055 * S, 0.082 * S, 0.012 * S, 1, 2.6);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * 0.36 * S;
            const sz = L.crossZ + 0.19 * S;
            const shield = markNamedPart(makeMesh(`ballista_mantlet_shield_${tag}`, shieldGeo, matWood));
            shield.position.set(sx, 0.06 * S, sz);
            shield.rotation.y = -sgn * 0.18;
            barrelPitchPivot.add(shield);

            for (const ty of [-0.18 * S, 0.18 * S]) {
                const st = makeMesh(`ballista_mantlet_trim_${tag}_${ty > 0 ? 'top' : 'bot'}`, trimGeo, matIron);
                st.position.set(sx, 0.06 * S + ty, sz);
                st.rotation.y = -sgn * 0.18;
                barrelPitchPivot.add(st);
            }

            mountSurfaceDecal(`ballista_shield_crest_${tag}`, shield, heraldryMat, [0.28 * S, 0.28 * S], {
                face: '+z', surfaceOffset: 0.008 * S, parent: barrelPitchPivot
            });
        }
        shieldGeo.dispose();
        trimGeo.dispose();
    }

    // --- 4. Sliding Trigger Carriage & Loaded Siege Bolt (recoil_pivot) ---
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, L.recoilY, 0], {
        role: 'ballista_recoil', kind: 'prismatic_slide', axes: ['z'],
        slideAxis: [0, 0, -1], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const carriage = markNamedPart(makeMesh('ballista_trigger_carriage', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.075 * S, 0.26 * S, 0.016 * S, 2, 2.5)), matIron));
    carriage.position.set(0, -0.01 * S, -0.34 * S);
    recoilPivot.add(carriage);

    const triggerLever = makeMesh('ballista_trigger_lever', makeRoundedBox(0.042 * S, 0.085 * S, 0.16 * S, 0.010 * S, 1, 2.5), matBrass);
    triggerLever.position.set(0, 0.03 * S, -0.44 * S);
    triggerLever.rotation.x = 0.26;
    recoilPivot.add(triggerLever);

    // Loaded Hero Siege Bolt
    const shaftGeo = makeLatheProfile([
        [0, -0.34 * S], [L.rBolt * 0.92, -0.34 * S], [L.rBolt, 0.88 * S],
        [L.rBolt * 1.28, 0.92 * S], [L.rBolt * 1.18, 1.02 * S], [0, 1.04 * S]
    ], 12);
    shaftGeo.rotateX(Math.PI * 0.5);
    const boltShaft = markNamedPart(makeMesh('ballista_siege_bolt_shaft', shaftGeo, matWood));
    boltShaft.position.set(0, 0.036 * S, 0);
    recoilPivot.add(boltShaft);
    shaftGeo.dispose();

    const runeRingGeo = new THREE.TorusGeometry(L.rBolt * 1.22, 0.012 * S, 8, 14);
    const runeRing = makeMesh('ballista_bolt_ember_ring', runeRingGeo, matGlow, false);
    runeRing.position.set(0, 0.036 * S, 0.92 * S);
    recoilPivot.add(runeRing);
    runeRingGeo.dispose();

    const headPts = [
        [0, -0.04 * S], [0.095 * S, 0.05 * S], [0, 0.34 * S], [-0.095 * S, 0.05 * S]
    ];
    const headGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(headPts, 0.042 * S, 0.014 * S, { axis: 'y', bevelSegments: 1 })));
    const boltHead = markNamedPart(makeMesh('ballista_bolt_broadhead', headGeo, matSteel));
    boltHead.position.set(0, 0.036 * S, 0.98 * S);
    recoilPivot.add(boltHead);
    headGeo.dispose();

    const vanePts = [
        [-0.24 * S, 0], [-0.04 * S, 0], [-0.09 * S, 0.095 * S], [-0.27 * S, 0.075 * S]
    ];
    const vaneGeo = makeBeveledExtrude(vanePts, 0.012 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 });
    for (let f = 0; f < 3; f++) {
        const vane = makeMesh(`ballista_bolt_fletch_${f + 1}`, vaneGeo, matCloth);
        vane.position.set(0, 0.036 * S, -0.02 * S);
        vane.rotation.z = f * ((Math.PI * 2) / 3);
        recoilPivot.add(vane);
    }
    vaneGeo.dispose();

    // --- 5. Sockets & Analytical Colliders ---
    addSocket('turret_muzzle', recoilPivot, [0, 0.036 * S, 1.34 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('custom_bolt_rail', recoilPivot, [0, 0.036 * S, 0.16 * S], [0, 0, 0], { accepts: ['projectile'] });

    addAutoCollider([plinthBase, plinthTier, pedestal], { name: 'col_ballista_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_ballista_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}