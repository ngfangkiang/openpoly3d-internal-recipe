// Asset: mounted_heavy_ballista | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (defense_turret_rts) | Rig: rotary_mechanism
// 360-deg sweep-safe octagonal siege pedestal -> yaw turntable -> pitching torsion ballista -> recoil bolt slide

export const meta = {
    id: 'mounted_heavy_ballista',
    name: 'Mounted Heavy Ballista',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_machinery', 'siege_weapon', 'night_beacon'],
    sceneTags: ['ballista', 'turret', 'siege', 'tower_defense', 'medieval', 'artillery', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_oak', options: ['iron_oak', 'royal_brass', 'obsidian_ember'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowSpan: { type: 'number', group: 'proportion', default: 2.1, min: 1.7, max: 2.5, step: 0.2 },
        hasMantletShield: { type: 'boolean', group: 'structure', default: true },
        hasBoltRackAndBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Iron Oak Bastion',
            values: { colorway: 'iron_oak', accentColor: '', bowSpan: 2.1, hasMantletShield: true, hasBoltRackAndBrazier: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Scout Ballista',
            values: { colorway: 'iron_oak', accentColor: '', bowSpan: 1.7, hasMantletShield: false, hasBoltRackAndBrazier: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Royal Siege Sovereign',
            values: { colorway: 'royal_brass', accentColor: '', bowSpan: 2.5, hasMantletShield: true, hasBoltRackAndBrazier: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Ember Battery',
            values: { colorway: 'obsidian_ember', accentColor: '#FF9E2C', bowSpan: 2.3, hasMantletShield: true, hasBoltRackAndBrazier: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open Frame Sniper',
            values: { colorway: 'royal_brass', accentColor: '#00E5FF', bowSpan: 2.3, hasMantletShield: false, hasBoltRackAndBrazier: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['siege_bolt_rack', 'fortified_stone_bastion', 'heavy_siege_bolt', 'brazier_fire_pot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_oak', 'royal_brass', 'obsidian_ember'], 'iron_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowSpan = clamp(options.bowSpan, 1.7, 2.5, 2.1);
    const hasMantletShield = options.hasMantletShield !== undefined ? Boolean(options.hasMantletShield) : true;
    const hasBoltRackAndBrazier = options.hasBoltRackAndBrazier !== undefined ? Boolean(options.hasBoltRackAndBrazier) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bowSpan, hasMantletShield, hasBoltRackAndBrazier, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        iron_oak: {
            wood: '#8F5E36', woodDark: '#5C3A1E', stone: '#767E8A', iron: '#3A414A',
            brass: '#D4A24C', steel: '#BCC8D4', rope: '#C8AE7E', leather: '#5A3A22',
            banner: '#B8343E', glow: '#FF9E2C'
        },
        royal_brass: {
            wood: '#7A4E2A', woodDark: '#4D2F18', stone: '#848C96', iron: '#344154',
            brass: '#E2B454', steel: '#C8D4E0', rope: '#D4BE92', leather: '#4B3120',
            banner: '#2F6FD6', glow: '#00E5FF'
        },
        obsidian_ember: {
            wood: '#564034', woodDark: '#362720', stone: '#4A505A', iron: '#2A2F38',
            brass: '#C48A42', steel: '#A8B4C2', rope: '#A69072', leather: '#3C281E',
            banner: '#9A2A38', glow: '#FF6A2B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bowSpanVal: bowSpan * S,
        halfBowSpan: bowSpan * 0.5 * S,
        hasMantletShield,
        hasBoltRackAndBrazier,
        rPlinth: 1.06 * S,
        plinthH: 0.22 * S,
        rPedestalBot: 0.64 * S,
        rPedestalTop: 0.54 * S,
        slewY: 0.90 * S,
        rSlew: 0.52 * S,
        rDeck: 0.58 * S,
        deckH: 0.11 * S,
        trunnionLocalY: 0.52 * S,
        cradleHalfW: 0.24 * S,
        stockLen: 2.02 * S,
        stockW: 0.24 * S,
        stockH: 0.18 * S,
        crossZ: 0.68 * S,
        crossW: 0.92 * S,
        rDrum: 0.115 * S,
        drumX: 0.34 * S,
        drumH: 0.30 * S,
        recoilY: 0.12 * S,
        boltLen: 1.46 * S,
        rBolt: 0.032 * S,
        muzzleZ: 1.44 * S
    });

    const matStone = makeMat('mat_bal_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matWood = makeMat('mat_bal_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
    const matWoodDark = makeMat('mat_bal_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.03 });
    const matRope = makeMat('mat_bal_rope', 'cloth_accent', { color: pal.rope, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket', aoAxis: 'radial_y' });
    const matLeather = makeMat('mat_bal_leather', 'secondary_trim', { color: pal.leather, roughness: 0.62, metalness: 0.04, microKind: 'leather' });
    const matBanner = makeMat('mat_bal_banner', 'cloth_accent', { color: pal.banner, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matIron = makeMat('mat_bal_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal' });
    const matBrass = makeMat('mat_bal_brass', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matBrassRadialY = makeMat('mat_bal_brass_radial_y', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y' });
    const matIronRadialX = makeMat('mat_bal_iron_radial_x', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matSteel = makeMat('mat_bal_steel', 'metal_hardware', { color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92 });
    const matGlow = makeMat('mat_bal_ember', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bal_stone) matByName.mat_bal_stone.color.set(p.stone);
        if (matByName.mat_bal_wood) matByName.mat_bal_wood.color.set(p.wood);
        if (matByName.mat_bal_wood_dark) matByName.mat_bal_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bal_rope) matByName.mat_bal_rope.color.set(p.rope);
        if (matByName.mat_bal_leather) matByName.mat_bal_leather.color.set(p.leather);
        if (matByName.mat_bal_banner) matByName.mat_bal_banner.color.set(p.banner);
        if (matByName.mat_bal_iron) matByName.mat_bal_iron.color.set(p.iron);
        if (matByName.mat_bal_iron_radial_x) matByName.mat_bal_iron_radial_x.color.set(p.iron);
        if (matByName.mat_bal_brass) matByName.mat_bal_brass.color.set(p.brass);
        if (matByName.mat_bal_brass_radial_y) matByName.mat_bal_brass_radial_y.color.set(p.brass);
        if (matByName.mat_bal_steel) matByName.mat_bal_steel.color.set(p.steel);
        if (matByName.mat_bal_ember) {
            matByName.mat_bal_ember.color.set(g);
            setDayEmissive(matByName.mat_bal_ember, g, 0.28);
            setNightEmissive(matByName.mat_bal_ember, g, 1.55);
        }
    });

    // ---- 1. Static Octagonal Stone Plinth & Reinforced Pedestal ----
    const baseGroup = makeGroup('ballista_static_base');
    animGroup.add(baseGroup);

    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
    }
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.03 * S, { axis: 'z', cornerRadius: 0.06 * S, bevelSegments: 2 }));
    plinthGeo.rotateX(Math.PI * 0.5);
    const plinthMesh = markNamedPart(makeMesh('ballista_stone_plinth', plinthGeo, matStone));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    baseGroup.add(plinthMesh);
    plinthGeo.dispose();

    const pedH = L.slewY - L.plinthH - 0.04 * S;
    const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPedestalBot, 0],
        [L.rPedestalBot, 0.08 * S],
        [L.rPedestalBot * 0.94, 0.14 * S],
        [L.rPedestalTop * 1.02, pedH - 0.08 * S],
        [L.rPedestalTop * 1.08, pedH - 0.04 * S],
        [L.rPedestalTop * 1.08, pedH],
        [0, pedH]
    ], 8));
    const pedMesh = markNamedPart(makeMesh('ballista_pedestal_drum', pedGeo, matStone));
    pedMesh.position.set(0, L.plinthH - 0.015 * S, 0);
    pedMesh.rotation.y = Math.PI / 8;
    baseGroup.add(pedMesh);
    pedGeo.dispose();

    // Iron reinforcing bands around pedestal
    for (const [bi, by, br] of [[1, L.plinthH + 0.16 * S, L.rPedestalBot * 0.96], [2, L.slewY - 0.16 * S, L.rPedestalTop * 1.07]]) {
        const bandGeo = makeLatheProfile([
            [br - 0.03 * S, -0.045 * S], [br + 0.028 * S, -0.045 * S],
            [br + 0.036 * S, -0.03 * S], [br + 0.036 * S, 0.03 * S],
            [br + 0.028 * S, 0.045 * S], [br - 0.03 * S, 0.045 * S]
        ], 16);
        const band = makeMesh(`ballista_pedestal_band_${bi}`, bandGeo, matIron);
        band.position.set(0, by, 0);
        baseGroup.add(band);
        bandGeo.dispose();
    }

    // 4 heavy timber-and-iron buttress legs clamped inside plinth
    const buttressPts = [[0, 0], [0.34 * S, 0], [0.34 * S, 0.10 * S], [0.06 * S, 0.42 * S], [0, 0.42 * S]];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.15 * S, 0.018 * S, { axis: 'z', cornerRadius: 0.02 * S, bevelSegments: 1 }));
    const boltGeo = makeRoundedBox(0.06 * S, 0.04 * S, 0.06 * S, 0.012 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const bGroup = makeGroup(`ballista_buttress_grp_${i + 1}`);
        bGroup.rotation.y = ang;
        const bMesh = makeMesh(`ballista_buttress_${i + 1}`, buttressGeo, matWoodDark);
        bMesh.position.set(L.rPedestalBot * 0.80, L.plinthH - 0.015 * S, 0);
        const anchorBolt = makeMesh(`ballista_anchor_bolt_${i + 1}`, boltGeo, matIron);
        anchorBolt.position.set(L.rPedestalBot * 0.80 + 0.26 * S, L.plinthH + 0.095 * S, 0);
        bGroup.add(bMesh, anchorBolt);
        baseGroup.add(bGroup);
    }
    buttressGeo.dispose();
    boltGeo.dispose();

    // Toothed brass slew-ring gear at top of pedestal
    const slewGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(24, L.rSlew, L.rSlew * 0.89, 0.46), 0.075 * S, 0.01 * S, { axis: 'z', bevelSegments: 1 }));
    slewGeo.rotateX(Math.PI * 0.5);
    const slewMesh = markNamedPart(makeMesh('ballista_slew_ring', slewGeo, matBrassRadialY));
    slewMesh.position.set(0, L.slewY - 0.03 * S, 0);
    baseGroup.add(slewMesh);
    slewGeo.dispose();

    // Low-profile asymmetric base props (strictly below slewY - 0.14*S for 360-deg turret sweep clearance)
    if (L.hasBoltRackAndBrazier) {
        // Low-profile ember fire-pot brazier at front-right (-X, +Z) inside plinth
        const brX = -0.66 * S, brZ = 0.44 * S;
        const potGeo = makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.11 * S, 0.08 * S], [0.19 * S, 0.26 * S],
            [0.21 * S, 0.30 * S], [0.16 * S, 0.30 * S], [0.13 * S, 0.22 * S], [0, 0.22 * S]
        ], 12);
        const firePot = markNamedPart(makeMesh('ballista_ember_brazier', potGeo, matIron));
        firePot.position.set(brX, L.plinthH - 0.015 * S, brZ);
        const coalsGeo = makeSmoothBlob(0.135 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.0, seed: 17 });
        const coals = makeMesh('ballista_brazier_coals', coalsGeo, matGlow, false);
        coals.position.set(brX, L.plinthH + 0.25 * S, brZ);
        baseGroup.add(firePot, coals);
        potGeo.dispose();
        coalsGeo.dispose();

        // Low-profile iron-bound supply crate at rear-left (+X, -Z) inside plinth
        const crX = 0.62 * S, crZ = -0.44 * S;
        const crate = makeMesh('ballista_supply_crate', makeRoundedBox(0.34 * S, 0.26 * S, 0.28 * S, 0.025 * S, 2, 2.5), matWood);
        crate.position.set(crX, L.plinthH + 0.12 * S, crZ);
        crate.rotation.y = -0.35;
        const crateBand = makeMesh('ballista_crate_band', makeRoundedBox(0.356 * S, 0.045 * S, 0.296 * S, 0.01 * S, 1, 2.5), matIron);
        crateBand.position.set(crX, L.plinthH + 0.12 * S, crZ);
        crateBand.rotation.y = -0.35;
        baseGroup.add(crate, crateBand);
    }

    // ---- 2. Turret Yaw Pivot & Rotating Carriage ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rDeck, 0], [L.rDeck, L.deckH * 0.78], [L.rDeck * 0.94, L.deckH], [0, L.deckH]
    ], 16));
    const deckMesh = markNamedPart(makeMesh('ballista_turntable_deck', deckGeo, matWoodDark));
    turretYawPivot.add(deckMesh);
    deckGeo.dispose();

    const deckRimGeo = makeLatheProfile([
        [L.rDeck - 0.02 * S, 0.01 * S], [L.rDeck + 0.022 * S, 0.01 * S],
        [L.rDeck + 0.022 * S, L.deckH * 0.72], [L.rDeck - 0.02 * S, L.deckH * 0.72]
    ], 16);
    turretYawPivot.add(makeMesh('ballista_deck_iron_rim', deckRimGeo, matIron));
    deckRimGeo.dispose();

    // Twin A-frame trunnion cheeks supporting barrel_pitch_pivot
    const cheekPts = [
        [-0.38 * S, 0], [0.34 * S, 0], [0.16 * S, L.trunnionLocalY + 0.08 * S],
        [-0.16 * S, L.trunnionLocalY + 0.08 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.11 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2 }));
    const trunnionCapGeo = makeLatheProfile([
        [0, -0.075 * S], [0.115 * S, -0.075 * S], [0.115 * S, 0.075 * S], [0.07 * S, 0.095 * S], [0, 0.095 * S]
    ], 12);
    trunnionCapGeo.rotateZ(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`ballista_trunnion_cheek_${tag}`, cheekGeo, matWood));
        cheek.position.set(sgn * L.cradleHalfW, L.deckH - 0.02 * S, 0);
        const cap = makeMesh(`ballista_trunnion_boss_${tag}`, trunnionCapGeo, matIron);
        cap.position.set(sgn * (L.cradleHalfW + 0.03 * S), L.trunnionLocalY, 0);
        turretYawPivot.add(cheek, cap);
    }
    cheekGeo.dispose();
    trunnionCapGeo.dispose();

    // Cross-tie brace & rear gunner traverse push-bar (back_34 detail)
    const tieBeam = makeMesh('ballista_cradle_tie_beam', makeRoundedBox(L.cradleHalfW * 2.0, 0.10 * S, 0.16 * S, 0.02 * S, 1, 2.5), matWoodDark);
    tieBeam.position.set(0, L.deckH + 0.07 * S, -0.26 * S);
    turretYawPivot.add(tieBeam);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `ballista_push_arm_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * L.cradleHalfW, L.deckH + 0.18 * S, -0.26 * S],
            [sgn * 0.30 * S, L.deckH + 0.28 * S, -0.64 * S],
            0.028 * S, matIron, { parent: turretYawPivot, embed: 0.02 * S }
        );
    }
    const pushGrip = makeMesh('ballista_traverse_handle', makeRoundedBox(0.68 * S, 0.055 * S, 0.055 * S, 0.018 * S, 2, 2.4), matWood);
    pushGrip.position.set(0, L.deckH + 0.28 * S, -0.64 * S);
    turretYawPivot.add(pushGrip);

    // Brass elevation quadrant arc behind right cheek
    const arcPts = [];
    for (let k = 0; k <= 10; k++) {
        const a = -0.35 + (k / 10) * 0.95;
        arcPts.push([0, L.trunnionLocalY - Math.sin(a) * 0.42 * S, -Math.cos(a) * 0.42 * S]);
    }
    const elevArc = makeMesh('ballista_elevation_arc', makeTaperedTube(arcPts, 0.022 * S, 12, 8, { profile: 'rect', aspect: 1.4 }), matBrass);
    elevArc.position.set(-L.cradleHalfW + 0.07 * S, 0, 0);
    turretYawPivot.add(elevArc);

    // Asymmetric side spare-bolt quiver mounted on left cheek (rotates with turret)
    if (L.hasBoltRackAndBrazier) {
        const quiverGrp = makeGroup('ballista_side_quiver');
        quiverGrp.position.set(L.cradleHalfW + 0.12 * S, L.deckH + 0.22 * S, -0.06 * S);
        quiverGrp.rotation.x = 0.22;
        const qBox = markNamedPart(makeMesh('ballista_quiver_box', makeRoundedBox(0.14 * S, 0.44 * S, 0.22 * S, 0.024 * S, 2, 2.5), matLeather));
        const qBand = makeMesh('ballista_quiver_strap', makeRoundedBox(0.156 * S, 0.06 * S, 0.236 * S, 0.012 * S, 1, 2.5), matBrass);
        qBand.position.set(0, 0.10 * S, 0);
        quiverGrp.add(qBox, qBand);

        const spareShaftGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.56 * S], [0.032 * S, 0.62 * S], [0, 0.72 * S]], 8);
        for (let b = 0; b < 3; b++) {
            const sb = makeMesh(`ballista_spare_bolt_${b + 1}`, spareShaftGeo, b === 1 ? matSteel : matWood);
            sb.position.set(0, -0.14 * S, (-0.055 + b * 0.055) * S);
            quiverGrp.add(sb);
        }
        spareShaftGeo.dispose();
        turretYawPivot.add(quiverGrp);
    }

    // ---- 3. Barrel Pitch Pivot (Tiller Stock, Torsion Skeins, Bow Arms, Winch, Mantlet) ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, 0], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 12] }
    }));

    // Main heavy tiller stock beam
    const stockBeam = markNamedPart(makeMesh('ballista_tiller_stock', bakeConvexEdgeHighlight(makeRoundedBox(L.stockW, L.stockH, L.stockLen, 0.028 * S, 2, 2.5)), matWood));
    stockBeam.position.set(0, 0, 0.06 * S);
    barrelPitchPivot.add(stockBeam);

    // Twin raised flight-groove guide rails on top of tiller stock
    const railGeo = makeRoundedBox(0.052 * S, 0.065 * S, L.stockLen * 0.90, 0.012 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`ballista_guide_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matWoodDark);
        rail.position.set(sgn * 0.078 * S, L.stockH * 0.5 + 0.025 * S, 0.12 * S);
        barrelPitchPivot.add(rail);
    }
    railGeo.dispose();

    // Recessed metal flight channel liner
    const channelLiner = makeMesh('ballista_flight_channel', makeRoundedBox(0.095 * S, 0.022 * S, L.stockLen * 0.88, 0.005 * S, 1, 2.6), matIron);
    channelLiner.position.set(0, L.stockH * 0.5 + 0.006 * S, 0.12 * S);
    barrelPitchPivot.add(channelLiner);

    // Heavy iron stock reinforcement straps along tiller
    const strapGeo = makeRoundedBox(L.stockW + 0.028 * S, L.stockH + 0.028 * S, 0.065 * S, 0.012 * S, 1, 2.5);
    for (const [si, sz] of [[1, -0.58 * S], [2, 0.02 * S], [3, 0.44 * S]]) {
        const st = makeMesh(`ballista_stock_strap_${si}`, strapGeo, matIron);
        st.position.set(0, 0, sz);
        barrelPitchPivot.add(st);
    }
    strapGeo.dispose();

    // Front Torsion Cross-Frame (top/bottom oak beams + 4 vertical stanchions)
    const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crossW, 0.095 * S, 0.28 * S, 0.022 * S, 2, 2.5));
    const crossTop = markNamedPart(makeMesh('ballista_crossbeam_top', crossBeamGeo, matWood));
    crossTop.position.set(0, 0.20 * S, L.crossZ);
    const crossBot = makeMesh('ballista_crossbeam_bot', crossBeamGeo, matWood);
    crossBot.position.set(0, -0.14 * S, L.crossZ);
    barrelPitchPivot.add(crossTop, crossBot);
    crossBeamGeo.dispose();

    const stanchionGeo = makeRoundedBox(0.085 * S, 0.40 * S, 0.24 * S, 0.018 * S, 2, 2.5);
    for (const [pi, px] of [[1, -L.crossW * 0.46], [2, -0.17 * S], [3, 0.17 * S], [4, L.crossW * 0.46]]) {
        const post = makeMesh(`ballista_frame_stanchion_${pi}`, stanchionGeo, matWoodDark);
        post.position.set(px, 0.03 * S, L.crossZ);
        barrelPitchPivot.add(post);
    }
    stanchionGeo.dispose();

    // Twin coiled rope torsion skein drums + brass ratchet tensioners
    const skeinGeo = makeLatheProfile([
        [0, -L.drumH * 0.5], [L.rDrum * 0.92, -L.drumH * 0.5], [L.rDrum, -L.drumH * 0.35],
        [L.rDrum * 0.94, 0], [L.rDrum, L.drumH * 0.35], [L.rDrum * 0.92, L.drumH * 0.5], [0, L.drumH * 0.5]
    ], 14);
    const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rDrum * 1.16, L.rDrum * 0.92, 0.48), 0.055 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    ratchetGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skein = markNamedPart(makeMesh(`ballista_torsion_skein_${tag}`, skeinGeo, matRope));
        skein.position.set(sgn * L.drumX, 0.03 * S, L.crossZ);
        const capTop = makeMesh(`ballista_ratchet_top_${tag}`, ratchetGeo, matBrassRadialY);
        capTop.position.set(sgn * L.drumX, 0.275 * S, L.crossZ);
        const capBot = makeMesh(`ballista_ratchet_bot_${tag}`, ratchetGeo, matBrassRadialY);
        capBot.position.set(sgn * L.drumX, -0.215 * S, L.crossZ);
        barrelPitchPivot.add(skein, capTop, capBot);
    }
    skeinGeo.dispose();
    ratchetGeo.dispose();

    // Swept composite bow arms (laminated wood + iron tip nocks) & taut bowstring
    const tipZ = 0.14 * S;
    const tipY = 0.08 * S;
    const nockGeo = makeLatheProfile([[0, -0.04 * S], [0.055 * S, -0.04 * S], [0.062 * S, 0.02 * S], [0.036 * S, 0.08 * S], [0, 0.095 * S]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armPts = [
            [sgn * L.drumX, 0.04 * S, L.crossZ],
            [sgn * (L.drumX + (L.halfBowSpan - L.drumX) * 0.36), 0.065 * S, L.crossZ - 0.12 * S],
            [sgn * (L.drumX + (L.halfBowSpan - L.drumX) * 0.72), 0.078 * S, L.crossZ - 0.30 * S],
            [sgn * L.halfBowSpan, tipY, tipZ]
        ];
        const armRadii = [0.068 * S, 0.058 * S, 0.046 * S, 0.034 * S];
        const armMesh = markNamedPart(makeMesh(
            `ballista_bow_arm_${tag}`,
            bakeConvexEdgeHighlight(makeTaperedTube(armPts, armRadii, 12, 8, { profile: 'rect', aspect: 0.72, normalHint: [0, 1, 0] })),
            matWood
        ));
        barrelPitchPivot.add(armMesh);

        // Mid-arm brass reinforcement collar
        const midPt = armPts[1];
        const midBand = makeMesh(`ballista_arm_band_${tag}`, makeRoundedBox(0.08 * S, 0.11 * S, 0.13 * S, 0.016 * S, 1, 2.5), matBrass);
        midBand.position.set(midPt[0], midPt[1], midPt[2]);
        midBand.rotation.y = sgn * 0.35;
        barrelPitchPivot.add(midBand);

        // Iron tip nock
        const nock = makeMesh(`ballista_bow_nock_${tag}`, nockGeo, matIron);
        nock.position.set(sgn * L.halfBowSpan, tipY, tipZ);
        nock.rotation.z = -sgn * Math.PI * 0.5;
        nock.rotation.y = sgn * 0.45;
        barrelPitchPivot.add(nock);

        // Taut braided bowstring from nock back to sliding trigger catch
        makeStrutBetween(
            `ballista_bowstring_${tag}`,
            [sgn * (L.halfBowSpan - 0.02 * S), tipY, tipZ],
            [0, L.recoilY + 0.02 * S, -0.34 * S],
            0.014 * S, matRope, { parent: barrelPitchPivot, embed: 0.01 * S }
        );
    }
    nockGeo.dispose();

    // Rear Windlass Winch & Rotary Ratchet Gear (gear_pivot)
    const winchZ = -0.84 * S;
    const winchCheekGeo = makeRoundedBox(0.06 * S, 0.24 * S, 0.20 * S, 0.014 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const wc = makeMesh(`ballista_winch_cheek_${sgn > 0 ? 'l' : 'r'}`, winchCheekGeo, matIron);
        wc.position.set(sgn * (L.stockW * 0.5 + 0.025 * S), 0.02 * S, winchZ);
        barrelPitchPivot.add(wc);
    }
    winchCheekGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', barrelPitchPivot, [0, 0.02 * S, winchZ], {
        role: 'winch_windlass', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const drumGeo = makeLatheProfile([[0, -0.15 * S], [0.068 * S, -0.15 * S], [0.068 * S, 0.15 * S], [0, 0.15 * S]], 12);
    drumGeo.rotateZ(Math.PI * 0.5);
    gearPivot.add(makeMesh('ballista_winch_drum', drumGeo, matRope));
    drumGeo.dispose();

    const winchCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, 0.14 * S, 0.11 * S, 0.48), 0.04 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }));
    const winchCog = markNamedPart(makeMesh('ballista_winch_ratchet', winchCogGeo, matIronRadialX));
    winchCog.position.set(-0.18 * S, 0, 0);
    gearPivot.add(winchCog);
    winchCogGeo.dispose();

    // Twin hand-crank levers on winch shaft
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const crankArm = makeMesh(`ballista_crank_arm_${tag}`, makeRoundedBox(0.036 * S, 0.24 * S, 0.042 * S, 0.008 * S, 1, 2.5), matIron);
        crankArm.position.set(sgn * 0.22 * S, sgn * 0.09 * S, 0);
        const crankHandle = makeMesh(`ballista_crank_handle_${tag}`, makeRoundedBox(0.14 * S, 0.044 * S, 0.044 * S, 0.014 * S, 1, 2.5), matWood);
        crankHandle.position.set(sgn * 0.29 * S, sgn * 0.19 * S, 0);
        gearPivot.add(crankArm, crankHandle);
    }

    // Optional Armored Front Mantlet Shield with 512px Heraldry Crest
    if (L.hasMantletShield) {
        const mantletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.56 * S, 0.07 * S, 0.018 * S, 2, 2.5));
        const trimGeo = makeRoundedBox(0.38 * S, 0.055 * S, 0.086 * S, 0.012 * S, 1, 2.5);
        const heraldryMat = makeCanvasDecal('mat_bal_heraldry', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.banner, primaryColor: pal.brass, accentColor: pal.woodDark });
        }, { width: 512, height: 512, roughness: 0.42, metalness: 0.16 });

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const wing = markNamedPart(makeMesh(`ballista_mantlet_${tag}`, mantletGeo, matWoodDark));
            wing.position.set(sgn * 0.30 * S, 0.08 * S, L.crossZ + 0.22 * S);
            wing.rotation.y = -sgn * 0.22;
            const topTrim = makeMesh(`ballista_mantlet_trim_${tag}`, trimGeo, matIron);
            topTrim.position.set(sgn * 0.30 * S, 0.33 * S, L.crossZ + 0.22 * S);
            topTrim.rotation.y = -sgn * 0.22;
            barrelPitchPivot.add(wing, topTrim);
            mountSurfaceDecal(`ballista_mantlet_crest_${tag}`, wing, heraldryMat, [0.24 * S, 0.28 * S], {
                face: '+z', offsetUV: [0, 0], surfaceOffset: 0.006 * S, parent: barrelPitchPivot
            });
        }
        mantletGeo.dispose();
        trimGeo.dispose();

        // Top armored brow hood bridging left & right mantlet wings above bolt groove
        const brow = makeMesh('ballista_mantlet_brow', makeRoundedBox(0.86 * S, 0.11 * S, 0.12 * S, 0.02 * S, 2, 2.5), matIron);
        brow.position.set(0, 0.34 * S, L.crossZ + 0.18 * S);
        barrelPitchPivot.add(brow);
    }

    // ---- 4. Recoil / Bolt Carriage Pivot (Prismatic Slide along -Z) ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, L.recoilY, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.28 * S, 0] }
    }));

    // Sliding iron trigger nut block
    const sliderBlock = markNamedPart(makeMesh('ballista_trigger_slider', makeRoundedBox(0.14 * S, 0.08 * S, 0.18 * S, 0.016 * S, 2, 2.5), matBrass));
    sliderBlock.position.set(0, 0.01 * S, -0.34 * S);
    recoilPivot.add(sliderBlock);

    // Loaded Heavy Siege Bolt (turned oak shaft + glowing rune collar + faceted steel broadhead + 3 vanes)
    const shaftGeo = makeLatheProfile([
        [0, -0.32 * S], [L.rBolt * 0.85, -0.32 * S], [L.rBolt, -0.22 * S],
        [L.rBolt, 1.12 * S], [L.rBolt * 1.15, 1.15 * S], [0, 1.15 * S]
    ], 10);
    shaftGeo.rotateX(Math.PI * 0.5);
    const boltShaft = markNamedPart(makeMesh('ballista_bolt_shaft', shaftGeo, matWood));
    boltShaft.position.set(0, 0.03 * S, 0);
    recoilPivot.add(boltShaft);
    shaftGeo.dispose();

    // Localized glowing ember/rune collar right behind broadhead (<5% surface area)
    const collarGeo = makeLatheProfile([[L.rBolt * 0.9, 0], [L.rBolt * 1.42, 0.02 * S], [L.rBolt * 1.42, 0.08 * S], [L.rBolt * 0.9, 0.10 * S]], 10);
    collarGeo.rotateX(Math.PI * 0.5);
    const runeCollar = makeMesh('ballista_bolt_ember_collar', collarGeo, matGlow, false);
    runeCollar.position.set(0, 0.03 * S, 1.04 * S);
    recoilPivot.add(runeCollar);
    collarGeo.dispose();

    // Faceted 4-flute armor-piercing broadhead
    const headGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rBolt * 1.35, 0], [L.rBolt * 2.25, 0.08 * S], [L.rBolt * 1.65, 0.16 * S], [0, 0.34 * S]
    ], 4)));
    headGeo.rotateX(Math.PI * 0.5);
    const boltHead = markNamedPart(makeMesh('ballista_bolt_broadhead', headGeo, matSteel));
    boltHead.position.set(0, 0.03 * S, 1.12 * S);
    recoilPivot.add(boltHead);
    headGeo.dispose();

    // 3 heavy fletching vanes at rear of bolt
    const vanePts = [[0, 0], [0.24 * S, 0], [0.20 * S, 0.075 * S], [0.02 * S, 0.06 * S]];
    const vaneGeo = makeBeveledExtrude(vanePts, 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 });
    for (let v = 0; v < 3; v++) {
        const vane = makeMesh(`ballista_bolt_vane_${v + 1}`, vaneGeo, matBanner);
        vane.position.set(0, 0.03 * S, -0.26 * S);
        vane.rotation.z = (v * Math.PI * 2) / 3;
        recoilPivot.add(vane);
    }
    vaneGeo.dispose();

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0.03 * S, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('vfx_status', turretYawPivot, [0, L.trunnionLocalY + 0.42 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(baseGroup, { name: 'col_ballista_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_ballista_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(barrelPitchPivot, { name: 'col_ballista_bow', type: 'box', parentNode: barrelPitchPivot, layer: 'mechanism' });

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