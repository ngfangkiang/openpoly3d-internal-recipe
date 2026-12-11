// Asset: siege_ballista_bow | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (defense_turret_rts) | Rig: rotary_mechanism
// Features: 360° yaw carriage, elevating composite torsion bow, prismatic draw slider & X-axis windlass winch.

export const meta = {
    id: 'siege_ballista_bow',
    name: 'Siege Ballista Bow',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.75, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_turret', 'siege_artillery', 'equippable_sockets'],
    sceneTags: ['ballista', 'siege', 'bow', 'crossbow', 'turret', 'medieval', 'tower_defense', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_oak', options: ['royal_oak', 'iron_bastion', 'obsidian_ember'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowSpan: { type: 'number', group: 'proportion', default: 2.4, min: 1.9, max: 3.0, step: 0.1 },
        drawTension: { type: 'number', group: 'proportion', default: 0.55, min: 0.15, max: 0.90, step: 0.05 },
        hasMantletShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Oak Ballista', values: { colorway: 'royal_oak', accentColor: '', bowSpan: 2.4, drawTension: 0.55, hasMantletShield: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Field Scorpion', values: { colorway: 'iron_bastion', accentColor: '', bowSpan: 1.9, drawTension: 0.20, hasMantletShield: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Siege Arbalest', values: { colorway: 'royal_oak', accentColor: '', bowSpan: 3.0, drawTension: 0.85, hasMantletShield: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Firebolt Siege', values: { colorway: 'obsidian_ember', accentColor: '#FF9E2C', bowSpan: 2.5, drawTension: 0.75, hasMantletShield: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Frame Iron Bow', values: { colorway: 'iron_bastion', accentColor: '#00E5FF', bowSpan: 2.7, drawTension: 0.40, hasMantletShield: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['siege_bolt_rack', 'medieval_stone_bastion_tower', 'heavy_siege_trebuchet', 'iron_brazier_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCogPoints, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_oak', 'iron_bastion', 'obsidian_ember'], 'royal_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowSpan = clamp(options.bowSpan, 1.9, 3.0, 2.4);
    const drawTension = clamp(options.drawTension, 0.15, 0.90, 0.55);
    const hasMantletShield = options.hasMantletShield !== undefined ? Boolean(options.hasMantletShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bowSpan, drawTension, hasMantletShield, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_oak: { wood: '#9C6B3F', woodDark: '#6A4424', stone: '#767E8A', iron: '#3A414A', brass: '#D4A24C', rope: '#C8AE82', cloth: '#C93B4B', glow: '#FF9E2C' },
        iron_bastion: { wood: '#7A5B3E', woodDark: '#4D3826', stone: '#68717D', iron: '#4B5563', brass: '#B8C4D0', rope: '#B8A482', cloth: '#2F6FD6', glow: '#00E5FF' },
        obsidian_ember: { wood: '#5A4336', woodDark: '#382A22', stone: '#4A4E58', iron: '#2A2E36', brass: '#D48A3B', rope: '#9C8466', cloth: '#8E2B3A', glow: '#FF6B2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const drawStrokeVal = 0.62 * S;
    const drawOffsetVal = drawTension * drawStrokeVal;
    const bowHalfSpanVal = bowSpan * 0.5 * S;

    const L = strictLayout({
        S,
        rPlinth: 1.08 * S,
        plinthH: 0.24 * S,
        rSlew: 0.58 * S,
        yawY: 0.58 * S,
        deckH: 0.12 * S,
        cheekH: 0.56 * S,
        cheekSpanX: 0.28 * S,
        trunnionOffsetY: 0.52 * S,
        stockLen: 2.08 * S,
        stockW: 0.28 * S,
        stockH: 0.19 * S,
        stockFrontZ: 0.96 * S,
        stockRearZ: -1.12 * S,
        torsionZ: 0.64 * S,
        torsionX: 0.36 * S,
        torsionH: 0.44 * S,
        rSkein: 0.088 * S,
        bowHalfSpan: bowHalfSpanVal,
        bowTipY: 0.06 * S,
        bowTipZ: 0.36 * S - drawTension * 0.18 * S,
        drawStroke: drawStrokeVal,
        drawOffset: drawOffsetVal,
        sliderRestZ: 0.18 * S,
        winchZ: -0.98 * S,
        winchY: 0.12 * S,
        rWinchGear: 0.17 * S,
        rBolt: 0.032 * S,
        boltLen: 1.62 * S
    });

    const matWood = makeMat('mat_ballista_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset });
    const matWoodDark = makeMat('mat_ballista_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.03 });
    const matStone = makeMat('mat_ballista_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matIron = makeMat('mat_ballista_iron', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
    const matBrass = makeMat('mat_ballista_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matWinchGear = makeMat('mat_ballista_winch_gear', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matRope = makeMat('mat_ballista_rope', 'cloth_accent', { color: pal.rope, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket' });
    const matCloth = makeMat('mat_ballista_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold' });
    const matEmber = makeMat('mat_ballista_ember', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ballista_wood) matByName.mat_ballista_wood.color.set(p.wood);
        if (matByName.mat_ballista_wood_dark) matByName.mat_ballista_wood_dark.color.set(p.woodDark);
        if (matByName.mat_ballista_stone) matByName.mat_ballista_stone.color.set(p.stone);
        if (matByName.mat_ballista_iron) matByName.mat_ballista_iron.color.set(p.iron);
        if (matByName.mat_ballista_winch_gear) matByName.mat_ballista_winch_gear.color.set(p.iron);
        if (matByName.mat_ballista_brass) matByName.mat_ballista_brass.color.set(p.brass);
        if (matByName.mat_ballista_rope) matByName.mat_ballista_rope.color.set(p.rope);
        if (matByName.mat_ballista_cloth) matByName.mat_ballista_cloth.color.set(p.cloth);
        if (matByName.mat_ballista_ember) {
            matByName.mat_ballista_ember.color.set(g);
            setDayEmissive(matByName.mat_ballista_ember, g, 0.35);
            setNightEmissive(matByName.mat_ballista_ember, g, 1.65);
        }
    });

    // --- 1. STATIC STONE PLINTH, TIMBER OUTRIGGERS & SLEW RING (animGroup) ---
    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth * 0.96, L.plinthH * 0.65],
        [L.rPlinth * 0.88, L.plinthH], [0, L.plinthH]
    ], 8)));
    const plinthMesh = markNamedPart(makeMesh('ballista_stone_plinth', plinthGeo, matStone));
    animGroup.add(plinthMesh);

    const pedestalGeo = makeLatheProfile([
        [0, L.plinthH - 0.02 * S], [L.rSlew * 1.18, L.plinthH - 0.02 * S],
        [L.rSlew * 1.08, L.yawY - 0.08 * S], [L.rSlew * 1.02, L.yawY - 0.04 * S], [0, L.yawY - 0.04 * S]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('ballista_base_pedestal', pedestalGeo, matWoodDark)));

    const slewRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.yawY - 0.06 * S], [L.rSlew * 1.06, L.yawY - 0.06 * S],
        [L.rSlew * 1.06, L.yawY + 0.01 * S], [L.rSlew * 0.90, L.yawY + 0.01 * S], [0, L.yawY + 0.01 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('ballista_slew_ring', slewRingGeo, matIron)));

    const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.16 * S, 0.56 * S, 0.025 * S, 2, 2.5));
    const shoeGeo = makeRoundedBox(0.22 * S, 0.12 * S, 0.16 * S, 0.02 * S, 1, 2.5);
    const rivetGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.024 * S, 0.026 * S], [0, 0.032 * S]], 8);
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const leg = makeMesh(`base_outrigger_${i + 1}`, legGeo, matWood);
        leg.position.set(Math.sin(ang) * 0.64 * S, L.plinthH + 0.08 * S, Math.cos(ang) * 0.64 * S);
        leg.rotation.y = ang;
        leg.rotation.x = 0.24;
        animGroup.add(leg);

        const shoe = makeMesh(`base_iron_shoe_${i + 1}`, shoeGeo, matIron);
        shoe.position.set(Math.sin(ang) * 0.84 * S, L.plinthH + 0.04 * S, Math.cos(ang) * 0.84 * S);
        shoe.rotation.y = ang;
        animGroup.add(shoe);

        const rivet = makeMesh(`base_shoe_rivet_${i + 1}`, rivetGeo, matBrass);
        rivet.position.set(Math.sin(ang) * 0.84 * S, L.plinthH + 0.095 * S, Math.cos(ang) * 0.84 * S);
        animGroup.add(rivet);
    }
    legGeo.dispose(); shoeGeo.dispose();

    // Asymmetric low-profile plinth props (strictly < L.yawY - 0.08 * S to guarantee 360° yaw clearance)
    const brazierX = 0.56 * S, brazierZ = 0.52 * S;
    const brazierPot = markNamedPart(makeMesh('plinth_firepot_brazier', makeLatheProfile([
        [0, L.plinthH - 0.01 * S], [0.13 * S, L.plinthH - 0.01 * S],
        [0.10 * S, L.plinthH + 0.08 * S], [0.16 * S, L.plinthH + 0.19 * S],
        [0.13 * S, L.plinthH + 0.21 * S], [0, L.plinthH + 0.16 * S]
    ], 10), matIron));
    brazierPot.position.set(brazierX, 0, brazierZ);
    animGroup.add(brazierPot);

    const emberCore = makeMesh('plinth_brazier_embers', makeFaceted(new THREE.OctahedronGeometry(0.085 * S, 1)), matEmber, false);
    emberCore.position.set(brazierX, L.plinthH + 0.19 * S, brazierZ);
    emberCore.scale.set(1.15, 0.72, 1.15);
    animGroup.add(emberCore);

    const crateX = -0.58 * S, crateZ = -0.44 * S;
    const ammoCrate = markNamedPart(makeMesh('plinth_ammo_crate', makeRecessedPanel(0.32 * S, 0.22 * S, 0.36 * S, 0.04 * S, 0.14 * S, 0.014 * S, { upAxis: '+y' }), matWoodDark));
    ammoCrate.position.set(crateX, L.plinthH + 0.10 * S, crateZ);
    ammoCrate.rotation.y = 0.35;
    animGroup.add(ammoCrate);

    const spareShaftGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.26 * S], [0, 0.32 * S]], 6);
    for (let b = 0; b < 3; b++) {
        const sb = makeMesh(`spare_bolt_stub_${b + 1}`, spareShaftGeo, matIron);
        sb.position.set(crateX + (b - 1) * 0.06 * S, L.plinthH + 0.14 * S, crateZ);
        sb.rotation.set(0.18, 0.35, (b - 1) * 0.14);
        animGroup.add(sb);
    }
    spareShaftGeo.dispose();

    // --- 2. ROTATING YOKE CARRIAGE (turret_yaw_pivot) ---
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rSlew * 0.94, 0], [L.rSlew * 0.94, L.deckH],
        [L.rSlew * 0.88, L.deckH + 0.02 * S], [0, L.deckH + 0.02 * S]
    ], 14));
    turretYawPivot.add(markNamedPart(makeMesh('carriage_turntable_deck', deckGeo, matWood)));

    const deckBandGeo = new THREE.TorusGeometry(L.rSlew * 0.93, 0.022 * S, 8, 20);
    deckBandGeo.rotateX(Math.PI * 0.5);
    const deckBand = makeMesh('carriage_deck_iron_band', deckBandGeo, matIron);
    deckBand.position.set(0, L.deckH * 0.55, 0);
    turretYawPivot.add(deckBand);
    deckBandGeo.dispose();

    const cheekPts = [
        [-0.36 * S, 0], [0.34 * S, 0], [0.22 * S, L.cheekH * 0.55],
        [0.14 * S, L.cheekH], [-0.14 * S, L.cheekH], [-0.26 * S, L.cheekH * 0.55]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.11 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.03 * S }));
    const trunnionCapGeo = makeLatheProfile([[0, -0.075 * S], [0.095 * S, -0.075 * S], [0.095 * S, 0.075 * S], [0, 0.075 * S]], 12);
    trunnionCapGeo.rotateZ(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`carriage_cheek_${side}`, cheekGeo, matWoodDark));
        cheek.position.set(sgn * L.cheekSpanX, L.deckH - 0.02 * S, 0);
        turretYawPivot.add(cheek);

        const cap = makeMesh(`trunnion_boss_${side}`, trunnionCapGeo, matBrass);
        cap.position.set(sgn * (L.cheekSpanX + 0.045 * S), L.trunnionOffsetY, 0);
        turretYawPivot.add(cap);

        makeStrutBetween(`carriage_brace_${side}`, [sgn * (L.cheekSpanX + 0.14 * S), L.deckH, -0.26 * S], [sgn * L.cheekSpanX, L.trunnionOffsetY - 0.12 * S, -0.10 * S], 0.028 * S, matIron, { parent: turretYawPivot, embed: 0.02 * S });
    }
    cheekGeo.dispose(); trunnionCapGeo.dispose();

    const yokeTie = makeMesh('carriage_cross_tie', makeRoundedBox(L.cheekSpanX * 2.1, 0.12 * S, 0.16 * S, 0.02 * S, 2, 2.5), matWood);
    yokeTie.position.set(0, L.deckH + 0.14 * S, -0.18 * S);
    turretYawPivot.add(yokeTie);

    // Elevation quadrant gear arc on right cheek
    const arcPts = [[-0.22 * S, 0.14 * S], [-0.30 * S, 0.24 * S], [-0.30 * S, 0.44 * S], [-0.22 * S, 0.48 * S], [-0.22 * S, 0.26 * S]];
    const elevArc = makeMesh('carriage_elev_quadrant', makeBeveledExtrude(arcPts, 0.035 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.01 * S }), matIron);
    elevArc.position.set(-L.cheekSpanX - 0.07 * S, L.deckH, 0);
    turretYawPivot.add(elevArc);

    // --- 3. ELEVATING TILLER, TORSION FRAME & COMPOSITE BOW (barrel_pitch_pivot) ---
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionOffsetY, 0], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 10] }
    }));

    const stockBase = markNamedPart(makeMesh('ballista_tiller_stock', bakeConvexEdgeHighlight(makeRoundedBox(L.stockW, L.stockH, L.stockLen, 0.028 * S, 2, 2.5)), matWood));
    stockBase.position.set(0, 0, (L.stockFrontZ + L.stockRearZ) * 0.5);
    barrelPitchPivot.add(stockBase);

    const railGroove = markNamedPart(makeMesh('ballista_bolt_channel', makeRecessedPanel(L.stockW * 0.86, 0.075 * S, L.stockLen * 0.86, 0.045 * S, 0.048 * S, 0.010 * S, { upAxis: '+y' }), matWoodDark));
    railGroove.position.set(0, L.stockH * 0.5 + 0.022 * S, (L.stockFrontZ + L.stockRearZ) * 0.5 + 0.06 * S);
    barrelPitchPivot.add(railGroove);

    // Iron side guide strips & brass rivets along tiller
    const sideRailGeo = makeRoundedBox(0.032 * S, 0.065 * S, L.stockLen * 0.92, 0.008 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`tiller_iron_rail_${side}`, sideRailGeo, matIron);
        rail.position.set(sgn * (L.stockW * 0.5 + 0.008 * S), 0.02 * S, (L.stockFrontZ + L.stockRearZ) * 0.5);
        barrelPitchPivot.add(rail);
    }
    sideRailGeo.dispose();

    // Front muzzle bolt rest collar
    const muzzleBridge = markNamedPart(makeMesh('ballista_muzzle_bridge', bakeConvexEdgeHighlight(makeRoundedBox(L.stockW + 0.10 * S, 0.14 * S, 0.14 * S, 0.02 * S, 2, 2.5)), matIron));
    muzzleBridge.position.set(0, 0.04 * S, L.stockFrontZ - 0.04 * S);
    barrelPitchPivot.add(muzzleBridge);

    // Torsion Field Frame (crossbeams + twin torsion boxes + twisted sinew skeins)
    const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.torsionX * 2 + 0.34 * S, 0.11 * S, 0.24 * S, 0.022 * S, 2, 2.5));
    const crossTop = markNamedPart(makeMesh('torsion_crossbeam_top', crossBeamGeo, matWoodDark));
    crossTop.position.set(0, L.torsionH * 0.5 + 0.05 * S, L.torsionZ);
    const crossBot = markNamedPart(makeMesh('torsion_crossbeam_bot', crossBeamGeo, matWoodDark));
    crossBot.position.set(0, -L.torsionH * 0.5 - 0.02 * S, L.torsionZ);
    barrelPitchPivot.add(crossTop, crossBot);
    crossBeamGeo.dispose();

    const postVertGeo = makeRoundedBox(0.095 * S, L.torsionH + 0.14 * S, 0.20 * S, 0.018 * S, 2, 2.5);
    const skeinGeo = makeLatheProfile([
        [0, -L.torsionH * 0.48], [L.rSkein * 0.92, -L.torsionH * 0.48],
        [L.rSkein * 1.05, -L.torsionH * 0.22], [L.rSkein * 0.88, 0],
        [L.rSkein * 1.05, L.torsionH * 0.22], [L.rSkein * 0.92, L.torsionH * 0.48], [0, L.torsionH * 0.48]
    ], 12);
    const ratchetCapGeo = makeLatheProfile([[0, 0], [0.125 * S, 0], [0.125 * S, 0.055 * S], [0.095 * S, 0.08 * S], [0, 0.08 * S]], 10);

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const outerPost = makeMesh(`torsion_post_outer_${side}`, postVertGeo, matWood);
        outerPost.position.set(sgn * (L.torsionX + 0.14 * S), 0.02 * S, L.torsionZ);
        const innerPost = makeMesh(`torsion_post_inner_${side}`, postVertGeo, matWood);
        innerPost.position.set(sgn * (L.torsionX - 0.14 * S), 0.02 * S, L.torsionZ);
        barrelPitchPivot.add(outerPost, innerPost);

        const skein = markNamedPart(makeMesh(`torsion_rope_skein_${side}`, skeinGeo, matRope));
        skein.position.set(sgn * L.torsionX, 0.02 * S, L.torsionZ);
        barrelPitchPivot.add(skein);

        const capTop = makeMesh(`torsion_ratchet_top_${side}`, ratchetCapGeo, matBrass);
        capTop.position.set(sgn * L.torsionX, L.torsionH * 0.5 + 0.10 * S, L.torsionZ);
        const capBot = makeMesh(`torsion_ratchet_bot_${side}`, ratchetCapGeo, matIron);
        capBot.position.set(sgn * L.torsionX, -L.torsionH * 0.5 - 0.07 * S, L.torsionZ);
        capBot.rotation.x = Math.PI;
        barrelPitchPivot.add(capTop, capBot);

        // Diagonal brace from torsion frame back to tiller
        makeStrutBetween(`torsion_tiller_brace_${side}`, [sgn * (L.torsionX + 0.08 * S), -0.10 * S, L.torsionZ - 0.06 * S], [sgn * (L.stockW * 0.45), -0.06 * S, 0.08 * S], 0.036 * S, matWoodDark, { parent: barrelPitchPivot, embed: 0.025 * S });
    }
    postVertGeo.dispose(); skeinGeo.dispose(); ratchetCapGeo.dispose();

    // Swept Composite Bow Arms + Iron Wraps + Brass Limb Nocks
    const nockGeo = makeLatheProfile([[0, -0.06 * S], [0.056 * S, -0.04 * S], [0.064 * S, 0.02 * S], [0.036 * S, 0.08 * S], [0, 0.10 * S]], 10);
    const armBandGeo = new THREE.TorusGeometry(0.062 * S, 0.016 * S, 6, 12);
    const tipAnchors = {};

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const p0 = [sgn * (L.torsionX - 0.02 * S), 0.04 * S, L.torsionZ];
        const p1 = [sgn * (L.torsionX + (L.bowHalfSpan - L.torsionX) * 0.36), 0.07 * S, L.torsionZ - 0.04 * S];
        const p2 = [sgn * (L.torsionX + (L.bowHalfSpan - L.torsionX) * 0.72), 0.08 * S, (L.torsionZ + L.bowTipZ) * 0.5 + 0.03 * S];
        const p3 = [sgn * L.bowHalfSpan, L.bowTipY, L.bowTipZ];
        tipAnchors[side] = p3;

        const armGeo = makeTaperedTube([p0, p1, p2, p3], [0.068 * S, 0.060 * S, 0.048 * S, 0.034 * S], 14, 10, {
            profile: 'rect', aspect: 1.35, normalHint: [0, 1, 0], capEnds: true
        });
        barrelPitchPivot.add(markNamedPart(makeMesh(`ballista_bow_arm_${side}`, armGeo, matWood)));

        const nock = makeMesh(`bow_limb_nock_${side}`, nockGeo, matBrass);
        nock.position.set(p3[0], p3[1], p3[2]);
        nock.rotation.z = -sgn * Math.PI * 0.5;
        nock.rotation.y = sgn * 0.38;
        barrelPitchPivot.add(nock);

        const band = makeMesh(`bow_arm_iron_wrap_${side}`, armBandGeo, matIron);
        band.position.set(p1[0], p1[1], p1[2]);
        band.rotation.y = Math.PI * 0.5 - sgn * 0.16;
        barrelPitchPivot.add(band);
    }
    nockGeo.dispose(); armBandGeo.dispose();

    // Optional Front Mantlet Shield + 512px Medieval Heraldry Decal
    const matHeraldry = makeCanvasDecal('mat_ballista_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.cloth, primaryColor: pal.brass, accentColor: pal.woodDark
        });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.18 });

    if (hasMantletShield) {
        const shieldW = 0.42 * S, shieldH = 0.52 * S, shieldD = 0.065 * S;
        const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(shieldW, shieldH, shieldD, 0.018 * S, 2, 2.5));
        const trimGeo = makeRoundedBox(shieldW + 0.03 * S, 0.055 * S, shieldD + 0.018 * S, 0.012 * S, 1, 2.6);
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const sh = markNamedPart(makeMesh(`mantlet_shield_${side}`, shieldGeo, matWood));
            sh.position.set(sgn * (L.torsionX + 0.02 * S), 0.10 * S, L.torsionZ + 0.16 * S);
            sh.rotation.y = -sgn * 0.22;
            barrelPitchPivot.add(sh);

            const trimTop = makeMesh(`mantlet_trim_top_${side}`, trimGeo, matIron);
            trimTop.position.set(sgn * (L.torsionX + 0.02 * S), 0.10 * S + shieldH * 0.44, L.torsionZ + 0.16 * S);
            trimTop.rotation.y = -sgn * 0.22;
            const trimBot = makeMesh(`mantlet_trim_bot_${side}`, trimGeo, matIron);
            trimBot.position.set(sgn * (L.torsionX + 0.02 * S), 0.10 * S - shieldH * 0.44, L.torsionZ + 0.16 * S);
            trimBot.rotation.y = -sgn * 0.22;
            barrelPitchPivot.add(trimTop, trimBot);

            mountSurfaceDecal(`mantlet_crest_${side}`, sh, matHeraldry, [0.28 * S, 0.28 * S], {
                face: '+z', surfaceOffset: 0.005 * S, parent: barrelPitchPivot
            });
        }
        shieldGeo.dispose(); trimGeo.dispose();
    } else {
        const plaque = markNamedPart(makeMesh('front_heraldry_plaque', makeRoundedBox(0.26 * S, 0.26 * S, 0.04 * S, 0.012 * S, 2, 2.5), matBrass));
        plaque.position.set(0, -0.14 * S, L.torsionZ + 0.14 * S);
        barrelPitchPivot.add(plaque);
        mountSurfaceDecal('front_plaque_crest', plaque, matHeraldry, [0.20 * S, 0.20 * S], {
            face: '+z', surfaceOffset: 0.005 * S, parent: barrelPitchPivot
        });
    }

    // Rear Windlass Winch & Ratchet Gear (gear_pivot rotating around X)
    const winchCheekGeo = makeRoundedBox(0.065 * S, 0.24 * S, 0.24 * S, 0.016 * S, 2, 2.5);
    for (const sgn of [-1, 1]) {
        const wc = makeMesh(`winch_bracket_${sgn > 0 ? 'l' : 'r'}`, winchCheekGeo, matIron);
        wc.position.set(sgn * (L.stockW * 0.5 + 0.02 * S), L.winchY - 0.04 * S, L.winchZ);
        barrelPitchPivot.add(wc);
    }
    winchCheekGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', barrelPitchPivot, [0, L.winchY, L.winchZ], {
        role: 'winch_drum', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));

    const drumGeo = makeLatheProfile([
        [0, -0.16 * S], [0.088 * S, -0.16 * S], [0.068 * S, -0.12 * S],
        [0.068 * S, 0.12 * S], [0.088 * S, 0.16 * S], [0, 0.16 * S]
    ], 12);
    drumGeo.rotateZ(Math.PI * 0.5);
    gearPivot.add(markNamedPart(makeMesh('winch_rope_drum', drumGeo, matRope)));
    drumGeo.dispose();

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rWinchGear, L.rWinchGear * 0.78, 0.48), 0.045 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }));
    const winchGear = markNamedPart(makeMesh('winch_ratchet_gear', cogGeo, matWinchGear));
    winchGear.position.set(L.stockW * 0.5 + 0.08 * S, 0, 0);
    gearPivot.add(winchGear);
    cogGeo.dispose();

    const crankArmGeo = makeRoundedBox(0.036 * S, 0.22 * S, 0.052 * S, 0.010 * S, 1, 2.5);
    const crankGripGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.032 * S, 0.07 * S], [0.026 * S, 0.14 * S], [0, 0.15 * S]], 8);
    crankGripGeo.rotateZ(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const arm = makeMesh(`winch_crank_arm_${side}`, crankArmGeo, matBrass);
        arm.position.set(sgn * (L.stockW * 0.5 + 0.13 * S), sgn * 0.08 * S, 0);
        gearPivot.add(arm);

        const grip = makeMesh(`winch_crank_grip_${side}`, crankGripGeo, matWoodDark);
        grip.position.set(sgn * (L.stockW * 0.5 + 0.14 * S), sgn * 0.17 * S, 0);
        if (sgn < 0) grip.rotation.y = Math.PI;
        gearPivot.add(grip);
    }
    crankArmGeo.dispose(); crankGripGeo.dispose();

    // --- 4. SLIDING TRIGGER CARRIAGE, BOWSTRING & HEAVY SIEGE BOLT (recoil_pivot) ---
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, L.stockH * 0.5 + 0.06 * S, L.sliderRestZ], {
        role: 'slider_recoil', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawStroke, 0] }, defaultOpenRatio: drawTension
    }));

    const sliderOffset = makeOffsetGroup(recoilPivot, 'slider_draw_offset', { rot: [0, 0, 0], pos: [0, 0, -L.drawOffset] });

    const sliderBlock = markNamedPart(makeMesh('trigger_slider_block', bakeConvexEdgeHighlight(makeRoundedBox(L.stockW * 0.82, 0.11 * S, 0.28 * S, 0.018 * S, 2, 2.5)), matIron));
    sliderOffset.add(sliderBlock);

    const clawNut = makeMesh('trigger_claw_nut', makeLatheProfile([[0, -0.055 * S], [0.055 * S, -0.055 * S], [0.055 * S, 0.055 * S], [0, 0.055 * S]], 10), matBrass);
    clawNut.rotation.z = Math.PI * 0.5;
    clawNut.position.set(0, 0.055 * S, 0.04 * S);
    sliderOffset.add(clawNut);

    // Heavy Siege Bolt riding on sliderOffset
    const boltGroup = makeGroup('siege_bolt_assembly');
    boltGroup.position.set(0, 0.065 * S, 0.10 * S);
    sliderOffset.add(boltGroup);

    const boltShaftGeo = makeLatheProfile([
        [0, 0], [L.rBolt * 0.85, 0], [L.rBolt, 0.12 * S],
        [L.rBolt * 1.05, L.boltLen * 0.72], [L.rBolt * 0.92, L.boltLen * 0.84], [0, L.boltLen * 0.84]
    ], 10);
    boltShaftGeo.rotateX(Math.PI * 0.5);
    boltGroup.add(markNamedPart(makeMesh('siege_bolt_shaft', boltShaftGeo, matWood)));
    boltShaftGeo.dispose();

    const ferruleGeo = makeLatheProfile([[0, 0], [L.rBolt * 1.28, 0], [L.rBolt * 1.22, 0.09 * S], [0, 0.09 * S]], 10);
    ferruleGeo.rotateX(Math.PI * 0.5);
    const ferrule = makeMesh('siege_bolt_ferrule', ferruleGeo, matBrass);
    ferrule.position.set(0, 0, L.boltLen * 0.78);
    boltGroup.add(ferrule);
    ferruleGeo.dispose();

    const headGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rBolt * 2.1, 0.06 * S], [L.rBolt * 1.7, 0.14 * S], [0, 0.34 * S]
    ], 4)));
    headGeo.rotateX(Math.PI * 0.5);
    const boltHead = markNamedPart(makeMesh('siege_bolt_broadhead', headGeo, matIron));
    boltHead.position.set(0, 0, L.boltLen * 0.82);
    boltGroup.add(boltHead);
    headGeo.dispose();

    // Glowing firebolt collar ring behind broadhead (active accent in nightMode)
    const emberCollar = makeMesh('siege_bolt_ember_ring', new THREE.TorusGeometry(L.rBolt * 1.36, 0.014 * S, 6, 12), matEmber, false);
    emberCollar.position.set(0, 0, L.boltLen * 0.81);
    boltGroup.add(emberCollar);

    const fletchPts = [[0, 0], [0.24 * S, 0], [0.16 * S, 0.09 * S], [-0.04 * S, 0.07 * S]];
    const fletchGeo = makeBeveledExtrude(fletchPts, 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S });
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`siege_bolt_fletch_${f + 1}`, fletchGeo, matCloth);
        fin.position.set(0, 0, 0.04 * S);
        fin.rotation.z = f * (Math.PI * 2 / 3);
        boltGroup.add(fin);
    }
    fletchGeo.dispose();

    // Taut Braided Bowstrings & Winch Draw Cable connected to exact drawn slider Z
    const sliderDrawZ = L.sliderRestZ - L.drawOffset;
    const stringHookPt = [0, L.stockH * 0.5 + 0.115 * S, sliderDrawZ + 0.04 * S];
    for (const side of ['l', 'r']) {
        makeStrutBetween(`ballista_bowstring_${side}`, tipAnchors[side], stringHookPt, 0.016 * S, matRope, {
            parent: barrelPitchPivot, embed: 0.015 * S, radialSeg: 8
        });
    }
    makeStrutBetween('winch_draw_cable', [0, L.winchY + 0.04 * S, L.winchZ + 0.05 * S], [0, L.stockH * 0.5 + 0.06 * S, sliderDrawZ - 0.10 * S], 0.014 * S, matRope, {
        parent: barrelPitchPivot, embed: 0.015 * S, radialSeg: 8
    });

    rivetGeo.dispose();

    // --- 5. SOCKETS & COLLIDERS ---
    addSocket('turret_muzzle', barrelPitchPivot, [0, L.stockH * 0.5 + 0.12 * S, L.stockFrontZ + 0.18 * S], [0, 0, 0], {
        accepts: ['vfx_muzzle']
    });
    addSocket('ammo_slot', sliderOffset, [0, 0.065 * S, 0.10 * S + L.boltLen * 0.85], [0, 0, 0], {
        accepts: ['projectile']
    });

    addAutoCollider(plinthMesh, { name: 'col_ballista_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_ballista_carriage', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(barrelPitchPivot, { name: 'col_ballista_bow', type: 'box', parentNode: barrelPitchPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}