// Asset: mounted_ballista | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Blueprint: Octagonal stone plinth + 4-leg oak pedestal -> 360-deg yaw yoke -> pitching torsion bow + winch + sliding hero bolt
// Rig: rotary_mechanism (turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot + gear_pivot)

export const meta = {
    id: 'mounted_ballista',
    name: 'Mounted Siege Ballista',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_machinery', 'ranged_siege', 'equippable_sockets'],
    sceneTags: ['ballista', 'turret', 'siege', 'tower_defense', 'medieval', 'crossbow', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_oak', options: ['royal_oak', 'iron_fortress', 'elven_gilt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowSpan: { type: 'number', group: 'proportion', default: 2.1, min: 1.7, max: 2.5, step: 0.2 },
        hasArmorShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Oak Siege', values: { colorway: 'royal_oak', accentColor: '', bowSpan: 2.1, hasArmorShield: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Scout Scorpius', values: { colorway: 'iron_fortress', accentColor: '', bowSpan: 1.7, hasArmorShield: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Gilt Ballista', values: { colorway: 'elven_gilt', accentColor: '', bowSpan: 2.5, hasArmorShield: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Fire-Bolt Night Watch', values: { colorway: 'royal_oak', accentColor: '#FF9E2C', bowSpan: 2.1, hasArmorShield: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Frame Ironbow', values: { colorway: 'iron_fortress', accentColor: '#00E5FF', bowSpan: 2.3, hasArmorShield: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['heavy_siege_trebuchet', 'stone_watchtower_bastion', 'alchemist_flame_tower', 'iron_barricade_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeDiamondBlade,
        makeCogPoints, makeBeveledExtrude, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_oak', 'iron_fortress', 'elven_gilt'], 'royal_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowSpan = clamp(options.bowSpan, 1.7, 2.5, 2.1);
    const hasArmorShield = options.hasArmorShield !== undefined ? Boolean(options.hasArmorShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bowSpan, hasArmorShield, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_oak: { wood: '#9C6B3F', darkWood: '#6E4726', stone: '#7A828E', iron: '#3A414A', brass: '#D4A24C', cloth: '#C93B4B', rope: '#C8A878', glow: '#FF9E2C' },
        iron_fortress: { wood: '#6B5644', darkWood: '#4A392C', stone: '#5E6570', iron: '#2F3640', brass: '#A9B6C4', cloth: '#2F6FD6', rope: '#B8A68C', glow: '#00E5FF' },
        elven_gilt: { wood: '#B48854', darkWood: '#7D5832', stone: '#D8D4C8', iron: '#4B5563', brass: '#E6B84C', cloth: '#3B8C5A', rope: '#E2D0A8', glow: '#38E8B0' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthH: 0.24 * S,
        rPlinth: 1.08 * S,
        rSlew: 0.42 * S,
        yawY: 0.96 * S,
        trunnionY: 0.44 * S,
        yokeHalfX: 0.25 * S,
        stockLen: 1.78 * S,
        stockW: 0.28 * S,
        stockH: 0.16 * S,
        bowHalfX: bowSpan * 0.5 * S,
        torsionZ: 0.56 * S,
        torsionX: bowSpan * 0.23 * S,
        rSkein: 0.115 * S,
        rRatchet: 0.135 * S,
        rBolt: 0.032 * S,
        recoilStroke: 0.36 * S
    });

    const matStone = makeMat('mat_bal_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matWood = makeMat('mat_bal_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matDarkWood = makeMat('mat_bal_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.76, metalness: 0.03, microKind: 'wood' });
    const matRope = makeMat('mat_bal_rope', 'cloth_accent', { color: pal.rope, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matCloth = makeMat('mat_bal_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'leather' });
    const matIron = makeMat('mat_bal_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, microKind: 'panel_lines' });
    const matBrass = makeMat('mat_bal_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matGearBrass = makeMat('mat_bal_gear_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x' });
    const matSteel = makeMat('mat_bal_steel', 'metal_hardware', { color: '#C2CEDB', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94 });
    const matEmber = makeMat('mat_bal_ember', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bal_stone) matByName.mat_bal_stone.color.set(p.stone);
        if (matByName.mat_bal_wood) matByName.mat_bal_wood.color.set(p.wood);
        if (matByName.mat_bal_dark_wood) matByName.mat_bal_dark_wood.color.set(p.darkWood);
        if (matByName.mat_bal_rope) matByName.mat_bal_rope.color.set(p.rope);
        if (matByName.mat_bal_cloth) matByName.mat_bal_cloth.color.set(p.cloth);
        if (matByName.mat_bal_iron) matByName.mat_bal_iron.color.set(p.iron);
        if (matByName.mat_bal_brass) matByName.mat_bal_brass.color.set(p.brass);
        if (matByName.mat_bal_gear_brass) matByName.mat_bal_gear_brass.color.set(p.brass);
        if (matByName.mat_bal_ember) {
            matByName.mat_bal_ember.color.set(g);
            setDayEmissive(matByName.mat_bal_ember, g, 0.25);
            setNightEmissive(matByName.mat_bal_ember, g, 1.55);
        }
    });

    // ---- 1. Static Stone Bastion Plinth & Pedestal Base (strictly below yawY) ----
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth, L.plinthH * 0.58],
        [L.rPlinth * 0.93, L.plinthH * 0.66], [L.rPlinth * 0.93, L.plinthH * 0.94],
        [L.rPlinth * 0.88, L.plinthH], [0, L.plinthH]
    ], 8));
    const plinth = markNamedPart(makeMesh('ballista_stone_plinth', plinthGeo, matStone));
    animGroup.add(plinth);
    plinthGeo.dispose();

    const plinthRingGeo = makeLatheProfile([
        [L.rPlinth * 0.62, L.plinthH - 0.01 * S], [L.rPlinth * 0.78, L.plinthH - 0.01 * S],
        [L.rPlinth * 0.78, L.plinthH + 0.04 * S], [L.rPlinth * 0.60, L.plinthH + 0.04 * S],
        [0, L.plinthH + 0.04 * S], [0, L.plinthH - 0.01 * S]
    ], 8);
    animGroup.add(makeMesh('ballista_plinth_pad', plinthRingGeo, matIron));
    plinthRingGeo.dispose();

    const corePostGeo = makeLatheProfile([
        [0, L.plinthH - 0.02 * S], [0.24 * S, L.plinthH - 0.02 * S],
        [0.21 * S, L.yawY - 0.14 * S], [0.28 * S, L.yawY - 0.12 * S],
        [0.28 * S, L.yawY - 0.04 * S], [0, L.yawY - 0.04 * S]
    ], 10);
    animGroup.add(markNamedPart(makeMesh('ballista_center_column', corePostGeo, matDarkWood)));
    corePostGeo.dispose();

    const slewGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.yawY - 0.15 * S], [L.rSlew * 1.06, L.yawY - 0.15 * S],
        [L.rSlew * 1.06, L.yawY - 0.08 * S], [L.rSlew * 0.96, L.yawY - 0.06 * S],
        [L.rSlew * 0.96, L.yawY + 0.01 * S], [0, L.yawY + 0.01 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('ballista_slew_ring', slewGeo, matIron)));
    slewGeo.dispose();

    const legFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.12 * S, 0.22 * S, 0.025 * S, 2, 2.5));
    const boltHeadGeo = makeRoundedBox(0.052 * S, 0.036 * S, 0.052 * S, 0.010 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const fx = Math.cos(ang) * (L.rPlinth * 0.68);
        const fz = Math.sin(ang) * (L.rPlinth * 0.68);
        const tx = Math.cos(ang) * (0.24 * S);
        const tz = Math.sin(ang) * (0.24 * S);
        makeStrutBetween(`pedestal_leg_${i + 1}`, [fx, L.plinthH + 0.02 * S, fz], [tx, L.yawY - 0.12 * S, tz], [0.068 * S, 0.056 * S], matWood, { parent: animGroup, embed: 0.03 * S, radialSeg: 8 });
        makeStrutBetween(`pedestal_brace_${i + 1}`, [fx * 0.84, L.plinthH + 0.18 * S, fz * 0.84], [tx * 0.6, L.plinthH + 0.18 * S, tz * 0.6], 0.038 * S, matDarkWood, { parent: animGroup, embed: 0.025 * S, radialSeg: 8 });
        const foot = makeMesh(`pedestal_foot_${i + 1}`, legFootGeo, matIron);
        foot.position.set(fx, L.plinthH + 0.05 * S, fz);
        foot.rotation.y = -ang;
        animGroup.add(foot);
        const capBolt = makeMesh(`pedestal_bolt_${i + 1}`, boltHeadGeo, matBrass);
        capBolt.position.set(fx * 1.03, L.plinthH + 0.115 * S, fz * 1.03);
        animGroup.add(capBolt);
    }
    legFootGeo.dispose();

    for (let b = 0; b < 8; b++) {
        const ba = (b / 8) * Math.PI * 2;
        const sb = makeMesh(`slew_rivet_${b + 1}`, boltHeadGeo, matBrass);
        sb.position.set(Math.cos(ba) * (L.rSlew * 1.02), L.yawY - 0.08 * S, Math.sin(ba) * (L.rSlew * 1.02));
        animGroup.add(sb);
    }
    boltHeadGeo.dispose();

    // Low-profile asymmetric static bolt-supply crate on rear-left plinth (strictly below yawY - 0.30*S)
    const supplyCrate = markNamedPart(makeMesh('plinth_ammo_crate', makeRoundedBox(0.34 * S, 0.24 * S, 0.28 * S, 0.025 * S, 2, 2.45), matDarkWood));
    supplyCrate.position.set(0.46 * S, L.plinthH + 0.11 * S, -0.44 * S);
    supplyCrate.rotation.y = 0.34;
    const crateStrap = makeMesh('plinth_ammo_crate_strap', makeRoundedBox(0.36 * S, 0.05 * S, 0.30 * S, 0.01 * S, 1, 2.5), matIron);
    crateStrap.position.set(0.46 * S, L.plinthH + 0.14 * S, -0.44 * S);
    crateStrap.rotation.y = 0.34;
    animGroup.add(supplyCrate, crateStrap);

    // ---- 2. 360-Deg Rotating Turret Yoke (turret_yaw_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.01 * S], [L.rSlew * 1.10, -0.01 * S],
        [L.rSlew * 1.14, 0.04 * S], [L.rSlew * 1.08, 0.11 * S],
        [0, 0.11 * S]
    ], 14));
    turretYaw.add(markNamedPart(makeMesh('turret_turntable_deck', deckGeo, matWood)));
    deckGeo.dispose();

    const deckBandGeo = makeLatheProfile([
        [L.rSlew * 1.09, 0.01 * S], [L.rSlew * 1.16, 0.01 * S],
        [L.rSlew * 1.16, 0.075 * S], [L.rSlew * 1.09, 0.075 * S]
    ], 14);
    turretYaw.add(makeMesh('turret_deck_rim', deckBandGeo, matBrass));
    deckBandGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.48 * S, 0.34 * S, 0.025 * S, 2, 2.45, 0.84));
    const trunnionCapGeo = makeLatheProfile([[0, -0.05 * S], [0.095 * S, -0.05 * S], [0.095 * S, 0.05 * S], [0.06 * S, 0.07 * S], [0, 0.07 * S]], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`yoke_cheek_${tag}`, cheekGeo, matWood));
        cheek.position.set(sgn * L.yokeHalfX, 0.30 * S, 0);
        turretYaw.add(cheek);

        const strap = makeMesh(`yoke_strap_${tag}`, makeRoundedBox(0.13 * S, 0.08 * S, 0.36 * S, 0.014 * S, 1, 2.5), matIron);
        strap.position.set(sgn * L.yokeHalfX, 0.22 * S, 0);
        turretYaw.add(strap);

        const tCap = makeMesh(`yoke_trunnion_cap_${tag}`, trunnionCapGeo, matBrass);
        tCap.rotation.z = -sgn * Math.PI * 0.5;
        tCap.position.set(sgn * (L.yokeHalfX + 0.055 * S), L.trunnionY, 0);
        turretYaw.add(tCap);
    }
    cheekGeo.dispose();
    trunnionCapGeo.dispose();

    // Asymmetric Accent A (Left/+X): Side bolt quiver rack rotating with turret
    makeStrutBetween('quiver_mount_arm', [L.yokeHalfX, 0.16 * S, -0.08 * S], [0.42 * S, 0.22 * S, -0.10 * S], 0.026 * S, matIron, { parent: turretYaw, embed: 0.025 * S });
    const quiverBody = markNamedPart(makeMesh('turret_side_quiver', makeRoundedBox(0.16 * S, 0.40 * S, 0.18 * S, 0.035 * S, 2, 2.4), matCloth));
    quiverBody.position.set(0.42 * S, 0.26 * S, -0.10 * S);
    quiverBody.rotation.z = -0.18;
    turretYaw.add(quiverBody);
    const quiverRim = makeMesh('turret_quiver_rim', makeRoundedBox(0.18 * S, 0.06 * S, 0.20 * S, 0.014 * S, 1, 2.5), matBrass);
    quiverRim.position.set(0.45 * S, 0.44 * S, -0.10 * S);
    quiverRim.rotation.z = -0.18;
    turretYaw.add(quiverRim);
    const spareShaftGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.46 * S], [0, 0.46 * S]], 8);
    const spareTipGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0, 0.12 * S]], 6);
    for (let q = 0; q < 3; q++) {
        const qz = -0.15 * S + q * 0.05 * S;
        const sp = makeMesh(`quiver_spare_bolt_${q + 1}`, spareShaftGeo, matDarkWood);
        sp.position.set(0.42 * S, 0.18 * S, qz);
        sp.rotation.z = -0.18;
        const st = makeMesh(`quiver_spare_tip_${q + 1}`, spareTipGeo, matSteel);
        st.position.set(0.50 * S, 0.62 * S, qz);
        st.rotation.z = -0.18;
        turretYaw.add(sp, st);
    }
    spareShaftGeo.dispose();
    spareTipGeo.dispose();

    // Asymmetric Accent B (Right/-X): Hanging fire-bolt brazier lantern on jib arm
    makeStrutBetween('brazier_jib_arm', [-L.yokeHalfX, 0.16 * S, -0.06 * S], [-0.46 * S, 0.28 * S, -0.06 * S], 0.022 * S, matIron, { parent: turretYaw, embed: 0.025 * S });
    const brazierBowlGeo = makeLatheProfile([[0, 0], [0.08 * S, 0.02 * S], [0.115 * S, 0.11 * S], [0.095 * S, 0.12 * S], [0, 0.09 * S]], 10);
    const brazierBowl = markNamedPart(makeMesh('turret_brazier_bowl', brazierBowlGeo, matIron));
    brazierBowl.position.set(-0.46 * S, 0.24 * S, -0.06 * S);
    const brazierEmber = makeMesh('turret_brazier_embers', new THREE.SphereGeometry(0.078 * S, 10, 8), matEmber, false);
    brazierEmber.scale.set(1.0, 0.72, 1.0);
    brazierEmber.position.set(-0.46 * S, 0.34 * S, -0.06 * S);
    turretYaw.add(brazierBowl, brazierEmber);
    brazierBowlGeo.dispose();

    // ---- 3. Pitching Ballista Carriage & Torsion Bow (barrel_pitch_pivot) ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionY, 0], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 12] }
    }));

    const stockMesh = markNamedPart(makeMesh('ballista_main_stock', bakeConvexEdgeHighlight(makeRoundedBox(L.stockW, L.stockH, L.stockLen, 0.03 * S, 2, 2.45)), matWood));
    stockMesh.position.set(0, 0, -0.03 * S);
    barrelPitch.add(stockMesh);

    const buttCap = makeMesh('ballista_butt_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.stockW + 0.05 * S, L.stockH + 0.05 * S, 0.12 * S, 0.02 * S, 2, 2.5)), matIron);
    buttCap.position.set(0, 0, -0.92 * S);
    barrelPitch.add(buttCap);

    // Twin elevated steel-capped bolt guide rails forming deep central trough
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.095 * S, 1.54 * S, 0.016 * S, 2, 2.5));
    const railCapGeo = makeRoundedBox(0.052 * S, 0.024 * S, 1.50 * S, 0.006 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`ballista_rail_${tag}`, railGeo, matDarkWood);
        rail.position.set(sgn * 0.092 * S, 0.115 * S, 0.06 * S);
        const cap = makeMesh(`ballista_rail_cap_${tag}`, railCapGeo, matSteel);
        cap.position.set(sgn * 0.092 * S, 0.168 * S, 0.06 * S);
        barrelPitch.add(rail, cap);
    }
    railGeo.dispose();
    railCapGeo.dispose();

    // Torsion Spring Frame (Upper & lower crossbeams, stanchions, twin ribbed rope skeins)
    const frameW = L.torsionX * 2.95;
    const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameW, 0.11 * S, 0.24 * S, 0.025 * S, 2, 2.45));
    const beamTop = markNamedPart(makeMesh('torsion_beam_top', crossBeamGeo, matWood));
    beamTop.position.set(0, 0.30 * S, L.torsionZ);
    const beamBot = markNamedPart(makeMesh('torsion_beam_bot', crossBeamGeo, matWood));
    beamBot.position.set(0, -0.14 * S, L.torsionZ);
    barrelPitch.add(beamTop, beamBot);
    crossBeamGeo.dispose();

    const skeinGeo = makeLatheProfile([
        [0, -0.19 * S], [L.rSkein * 0.92, -0.19 * S],
        [L.rSkein * 1.06, -0.12 * S], [L.rSkein * 0.94, -0.06 * S],
        [L.rSkein * 1.08, 0.0], [L.rSkein * 0.94, 0.06 * S],
        [L.rSkein * 1.06, 0.12 * S], [L.rSkein * 0.92, 0.19 * S], [0, 0.19 * S]
    ], 12);
    const skeinCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rSkein * 1.18, 0], [L.rSkein * 1.18, 0.055 * S],
        [L.rSkein * 0.78, 0.08 * S], [0, 0.08 * S]
    ], 10));
    const stanchionGeo = makeRoundedBox(0.085 * S, 0.44 * S, 0.18 * S, 0.018 * S, 2, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * L.torsionX;
        const skein = markNamedPart(makeMesh(`torsion_skein_${tag}`, skeinGeo, matRope));
        skein.position.set(sx, 0.08 * S, L.torsionZ);
        barrelPitch.add(skein);

        const capTop = makeMesh(`torsion_cap_top_${tag}`, skeinCapGeo, matBrass);
        capTop.position.set(sx, 0.35 * S, L.torsionZ);
        const capBot = makeMesh(`torsion_cap_bot_${tag}`, skeinCapGeo, matIron);
        capBot.rotation.x = Math.PI;
        capBot.position.set(sx, -0.19 * S, L.torsionZ);
        barrelPitch.add(capTop, capBot);

        const stOuter = makeMesh(`torsion_stanchion_outer_${tag}`, stanchionGeo, matIron);
        stOuter.position.set(sgn * (L.torsionX * 1.38), 0.08 * S, L.torsionZ);
        const stInner = makeMesh(`torsion_stanchion_inner_${tag}`, stanchionGeo, matDarkWood);
        stInner.position.set(sgn * (L.torsionX * 0.56), 0.08 * S, L.torsionZ);
        barrelPitch.add(stOuter, stInner);

        // Swept tapered oak bow arm + steel tip ferrule + taut bowstring
        const armPts = [
            [sx * 0.96, 0.08 * S, L.torsionZ],
            [sx + sgn * (L.bowHalfX - L.torsionX) * 0.42, 0.085 * S, L.torsionZ - 0.05 * S],
            [sx + sgn * (L.bowHalfX - L.torsionX) * 0.78, 0.095 * S, L.torsionZ - 0.17 * S],
            [sgn * L.bowHalfX, 0.105 * S, L.torsionZ - 0.34 * S]
        ];
        const armGeo = makeTaperedTube(armPts, [0.068 * S, 0.058 * S, 0.044 * S, 0.032 * S], 14, 8, { profile: 'rect', aspect: 1.35, normalHint: [0, 1, 0] });
        barrelPitch.add(markNamedPart(makeMesh(`ballista_bow_arm_${tag}`, armGeo, matWood)));
        armGeo.dispose();

        const tipCap = makeMesh(`bow_tip_cap_${tag}`, makeRoundedBox(0.09 * S, 0.09 * S, 0.09 * S, 0.02 * S, 1, 2.5), matBrass);
        tipCap.position.set(sgn * L.bowHalfX, 0.105 * S, L.torsionZ - 0.34 * S);
        barrelPitch.add(tipCap);

        makeStrutBetween(`ballista_bowstring_${tag}`, [sgn * L.bowHalfX, 0.105 * S, L.torsionZ - 0.34 * S], [sgn * 0.05 * S, 0.115 * S, -0.44 * S], 0.014 * S, matRope, { parent: barrelPitch, embed: 0.015 * S, radialSeg: 6 });
    }
    skeinGeo.dispose();
    skeinCapGeo.dispose();
    stanchionGeo.dispose();

    // Rear Winch Drum, Haul Ropes, Iron Sight & Trigger Lever
    const winchDrumGeo = makeLatheProfile([[0, -0.15 * S], [0.065 * S, -0.15 * S], [0.065 * S, 0.15 * S], [0, 0.15 * S]], 12);
    winchDrumGeo.rotateZ(Math.PI * 0.5);
    const winchDrum = markNamedPart(makeMesh('ballista_winch_drum', winchDrumGeo, matDarkWood));
    winchDrum.position.set(0, -0.02 * S, -0.82 * S);
    barrelPitch.add(winchDrum);
    winchDrumGeo.dispose();

    for (const sgn of [-1, 1]) {
        makeStrutBetween(`winch_rope_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.08 * S, 0.03 * S, -0.82 * S], [sgn * 0.06 * S, 0.10 * S, -0.46 * S], 0.010 * S, matRope, { parent: barrelPitch, embed: 0.015 * S, radialSeg: 6 });
    }

    const sightRingGeo = new THREE.TorusGeometry(0.075 * S, 0.014 * S, 8, 16);
    const sightRing = markNamedPart(makeMesh('ballista_rear_sight', sightRingGeo, matBrass));
    sightRing.position.set(0, 0.25 * S, -0.82 * S);
    const sightBead = makeMesh('ballista_sight_bead', new THREE.SphereGeometry(0.022 * S, 8, 8), matEmber, false);
    sightBead.position.set(0, 0.25 * S, -0.82 * S);
    barrelPitch.add(sightRing, sightBead);
    sightRingGeo.dispose();

    makeStrutBetween('ballista_trigger_lever', [0, -0.06 * S, -0.56 * S], [0, -0.22 * S, -0.74 * S], 0.018 * S, matBrass, { parent: barrelPitch, embed: 0.02 * S });

    // Articulated Side Winch Ratchet & Crank (gear_pivot with radial_x AO)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', barrelPitch, [-0.21 * S, -0.02 * S, -0.82 * S], {
        role: 'winch_crank', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rRatchet, L.rRatchet * 0.76, 0.45), 0.048 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('winch_ratchet_gear', ratchetGeo, matGearBrass)));
    ratchetGeo.dispose();
    const crankArm = makeMesh('winch_crank_arm', makeRoundedBox(0.04 * S, 0.24 * S, 0.055 * S, 0.01 * S, 1, 2.5), matIron);
    crankArm.position.set(-0.045 * S, 0.10 * S, 0);
    const crankHandleGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.032 * S, 0.08 * S], [0.024 * S, 0.16 * S], [0, 0.16 * S]], 10);
    crankHandleGeo.rotateZ(Math.PI * 0.5);
    const crankHandle = makeMesh('winch_crank_handle', crankHandleGeo, matWood);
    crankHandle.position.set(-0.055 * S, 0.20 * S, 0);
    gearPivot.add(crankArm, crankHandle);
    crankHandleGeo.dispose();

    // Optional Front Armored Mantlet Shield + 512px Heraldry Crest Decal
    if (hasArmorShield) {
        const shieldPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.torsionX * 1.12, 0.54 * S, 0.065 * S, 0.018 * S, 2, 2.45));
        const shieldTrimGeo = makeRoundedBox(L.torsionX * 1.14, 0.065 * S, 0.082 * S, 0.012 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sh = markNamedPart(makeMesh(`mantlet_shield_${tag}`, shieldPlateGeo, matDarkWood));
            sh.position.set(sgn * (L.torsionX * 0.96), 0.10 * S, L.torsionZ + 0.20 * S);
            sh.rotation.y = -sgn * 0.20;
            const trTop = makeMesh(`mantlet_trim_top_${tag}`, shieldTrimGeo, matIron);
            trTop.position.set(sgn * (L.torsionX * 0.96), 0.34 * S, L.torsionZ + 0.20 * S);
            trTop.rotation.y = -sgn * 0.20;
            const trBot = makeMesh(`mantlet_trim_bot_${tag}`, shieldTrimGeo, matIron);
            trBot.position.set(sgn * (L.torsionX * 0.96), -0.14 * S, L.torsionZ + 0.20 * S);
            trBot.rotation.y = -sgn * 0.20;
            barrelPitch.add(sh, trTop, trBot);

            if (sgn > 0) {
                const crestMat = makeCanvasDecal('mat_bal_heraldry', (ctx2d, w, h) => {
                    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.darkWood, primaryColor: pal.brass, accentColor: pal.cloth });
                }, { width: 512, height: 512, roughness: 0.38, metalness: 0.18 });
                mountSurfaceDecal('mantlet_heraldry_crest', sh, crestMat, [0.30 * S, 0.30 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: barrelPitch });
            }
        }
        shieldPlateGeo.dispose();
        shieldTrimGeo.dispose();
    }

    // ---- 4. Prismatic Sliding Carriage & Loaded Hero Bolt (recoil_pivot) ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0.12 * S, 0.10 * S], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const sliderBlock = markNamedPart(makeMesh('ballista_draw_slider', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.095 * S, 0.24 * S, 0.018 * S, 2, 2.5)), matIron));
    sliderBlock.position.set(0, -0.01 * S, -0.54 * S);
    const nutLatch = makeMesh('ballista_nut_latch', makeRoundedBox(0.09 * S, 0.075 * S, 0.09 * S, 0.016 * S, 1, 2.5), matBrass);
    nutLatch.position.set(0, 0.035 * S, -0.52 * S);
    recoilPivot.add(sliderBlock, nutLatch);

    const boltShaftGeo = makeLatheProfile([
        [0, -0.52 * S], [L.rBolt * 0.90, -0.52 * S],
        [L.rBolt * 1.05, 0.10 * S], [L.rBolt * 1.12, 0.72 * S], [0, 0.72 * S]
    ], 10);
    boltShaftGeo.rotateX(Math.PI * 0.5);
    recoilPivot.add(markNamedPart(makeMesh('hero_bolt_shaft', boltShaftGeo, matDarkWood)));
    boltShaftGeo.dispose();

    const ferruleGeo = makeLatheProfile([[0, 0.66 * S], [L.rBolt * 1.48, 0.66 * S], [L.rBolt * 1.38, 0.77 * S], [0, 0.77 * S]], 10);
    ferruleGeo.rotateX(Math.PI * 0.5);
    recoilPivot.add(makeMesh('hero_bolt_ferrule', ferruleGeo, matBrass));
    ferruleGeo.dispose();

    const broadheadGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.36 * S, 0.125 * S, 0.155 * S, 0.048 * S, 0.34));
    broadheadGeo.rotateX(Math.PI * 0.5);
    const broadhead = markNamedPart(makeMesh('hero_bolt_broadhead', broadheadGeo, matSteel));
    broadhead.position.set(0, 0, 0.75 * S);
    recoilPivot.add(broadhead);
    broadheadGeo.dispose();

    const emberBandGeo = makeLatheProfile([[L.rBolt * 1.35, 0.72 * S], [L.rBolt * 1.62, 0.75 * S], [L.rBolt * 1.40, 0.80 * S], [0, 0.80 * S]], 8);
    emberBandGeo.rotateX(Math.PI * 0.5);
    recoilPivot.add(makeMesh('hero_bolt_fire_wrap', emberBandGeo, matEmber, false));
    emberBandGeo.dispose();

    const fletchGeo = makeRoundedBox(0.016 * S, 0.105 * S, 0.24 * S, 0.005 * S, 1, 2.6);
    for (let f = 0; f < 3; f++) {
        const fa = (f / 3) * Math.PI * 2;
        const fin = makeMesh(`hero_bolt_fletching_${f + 1}`, fletchGeo, matCloth);
        fin.position.set(Math.sin(fa) * 0.055 * S, Math.cos(fa) * 0.055 * S, -0.34 * S);
        fin.rotation.z = -fa;
        recoilPivot.add(fin);
    }
    fletchGeo.dispose();

    // ---- 5. Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, 1.12 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('ammo_quiver', turretYaw, [0.42 * S, 0.38 * S, -0.10 * S], [0, Math.PI * 0.5, 0], { accepts: ['ammo_quiver', 'projectile'] });

    addAutoCollider([plinth], { name: 'col_ballista_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([turretYaw], { name: 'col_ballista_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}