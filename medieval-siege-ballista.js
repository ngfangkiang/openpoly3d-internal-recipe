// Asset: medieval_siege_ballista | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (defense_turret_rts) | Rig: rotary_mechanism
// Features: 360-deg slew turret, elevating torsion bow, sliding bolt recoil, mantlet shields & ember brazier

export const meta = {
    id: 'medieval_siege_ballista',
    name: 'Medieval Siege Ballista',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_turret', 'siege_artillery', 'night_brazier'],
    sceneTags: ['ballista', 'siege', 'turret', 'medieval', 'artillery', 'crossbow', 'defense', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_oak', options: ['royal_oak', 'iron_vanguard', 'crimson_siege'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowSpan: { type: 'number', group: 'proportion', default: 2.1, min: 1.7, max: 2.5, step: 0.2 },
        hasMantletShield: { type: 'boolean', group: 'structure', default: true },
        hasFireBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Oak Ballista', values: { colorway: 'royal_oak', accentColor: '', bowSpan: 2.1, hasMantletShield: true, hasFireBrazier: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Scout Ballista', values: { colorway: 'iron_vanguard', accentColor: '', bowSpan: 1.7, hasMantletShield: false, hasFireBrazier: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Siege Battery', values: { colorway: 'crimson_siege', accentColor: '', bowSpan: 2.5, hasMantletShield: true, hasFireBrazier: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Fire-Bolt Battery', values: { colorway: 'crimson_siege', accentColor: '#FF6E2C', bowSpan: 2.3, hasMantletShield: true, hasFireBrazier: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Field Ironclad', values: { colorway: 'iron_vanguard', accentColor: '#D4A24C', bowSpan: 2.3, hasMantletShield: false, hasFireBrazier: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medieval_siege_trebuchet', 'medieval_battering_ram', 'medieval_stone_watchtower', 'medieval_wooden_palisade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeDiamondBlade, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_oak', 'iron_vanguard', 'crimson_siege'], 'royal_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowSpan = clamp(options.bowSpan, 1.7, 2.5, 2.1);
    const hasMantletShield = options.hasMantletShield !== undefined ? Boolean(options.hasMantletShield) : true;
    const hasFireBrazier = options.hasFireBrazier !== undefined ? Boolean(options.hasFireBrazier) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.18, 1.0);

    setAppliedOptions({ colorway, accentColor, bowSpan, hasMantletShield, hasFireBrazier, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_oak: { wood: '#9C6B3F', darkWood: '#6A4424', iron: '#3A414A', brass: '#D4A24C', banner: '#2F6FD6', glow: '#FF9E2C' },
        iron_vanguard: { wood: '#7D5C40', darkWood: '#4E3724', iron: '#48525E', brass: '#C6B48A', banner: '#3B8C5A', glow: '#FFB84D' },
        crimson_siege: { wood: '#875132', darkWood: '#522E1C', iron: '#323842', brass: '#DFAA46', banner: '#C93B4B', glow: '#FF6E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rWheel: 0.28 * S,
        wheelW: 0.14 * S,
        axleHalfX: 0.74 * S,
        axleZ: 0.64 * S,
        deckW: 1.24 * S,
        deckH: 0.12 * S,
        deckD: 1.48 * S,
        deckTopY: 0.56 * S,
        yawPivotY: 0.96 * S,
        trunnionLocalY: 0.34 * S,
        bowHalfSpan: bowSpan * 0.5 * S,
        rSkein: 0.092 * S,
        rBolt: 0.032 * S,
        recoilStroke: 0.36 * S
    });

    const matWood = makeMat('mat_ballista_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
    const matDarkWood = makeMat('mat_ballista_darkwood', 'wood_natural', { color: pal.darkWood, roughness: 0.78, metalness: 0.02 });
    const matWheelWood = makeMat('mat_ballista_wheel_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, aoAxis: 'radial_x' });
    const matIron = makeMat('mat_ballista_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
    const matWheelIron = makeMat('mat_ballista_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matSteel = makeMat('mat_ballista_steel', 'metal_hardware', { color: '#BCC8D4', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matBrass = makeMat('mat_ballista_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matRope = makeMat('mat_ballista_rope', 'cloth_accent', { color: '#C8A97E', roughness: 0.88, metalness: 0.02, microKind: 'woven_basket' });
    const matBanner = makeMat('mat_ballista_banner', 'cloth_accent', { color: pal.banner, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlow = makeMat('mat_ballista_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ballista_wood) matByName.mat_ballista_wood.color.set(p.wood);
        if (matByName.mat_ballista_wheel_wood) matByName.mat_ballista_wheel_wood.color.set(p.wood);
        if (matByName.mat_ballista_darkwood) matByName.mat_ballista_darkwood.color.set(p.darkWood);
        if (matByName.mat_ballista_iron) matByName.mat_ballista_iron.color.set(p.iron);
        if (matByName.mat_ballista_wheel_iron) matByName.mat_ballista_wheel_iron.color.set(p.iron);
        if (matByName.mat_ballista_brass) matByName.mat_ballista_brass.color.set(p.brass);
        if (matByName.mat_ballista_banner) matByName.mat_ballista_banner.color.set(p.banner);
        if (matByName.mat_ballista_glow) {
            matByName.mat_ballista_glow.color.set(g);
            setDayEmissive(matByName.mat_ballista_glow, g, 0.32);
            setNightEmissive(matByName.mat_ballista_glow, g, 1.65);
        }
    });

    // ---- 1. Grounded Wheeled Siege Carriage & Slew Pedestal (animGroup) ----
    const carriageParts = [];

    const wheelRimGeo = makeLatheProfile([
        [0, -L.wheelW * 0.5], [L.rWheel * 0.88, -L.wheelW * 0.5], [L.rWheel * 0.88, L.wheelW * 0.5], [0, L.wheelW * 0.5]
    ], 16);
    wheelRimGeo.rotateZ(Math.PI * 0.5);

    const tireGeo = makeLatheProfile([
        [L.rWheel * 0.86, -L.wheelW * 0.52], [L.rWheel, -L.wheelW * 0.48], [L.rWheel, L.wheelW * 0.48], [L.rWheel * 0.86, L.wheelW * 0.52]
    ], 16);
    tireGeo.rotateZ(Math.PI * 0.5);

    const hubGeo = makeLatheProfile([
        [0, -L.wheelW * 0.68], [0.09 * S, -L.wheelW * 0.68], [0.105 * S, -L.wheelW * 0.45],
        [0.105 * S, L.wheelW * 0.45], [0.09 * S, L.wheelW * 0.68], [0, L.wheelW * 0.68]
    ], 12);
    hubGeo.rotateZ(Math.PI * 0.5);

    const chockGeo = makeRoundedBox(0.16 * S, 0.09 * S, 0.14 * S, 0.016 * S, 1, 2.4);

    for (const [sx, xTag] of [[1, 'l'], [-1, 'r']]) {
        for (const [sz, zTag] of [[1, 'f'], [-1, 'b']]) {
            const wx = sx * L.axleHalfX;
            const wz = sz * L.axleZ;
            const wDisc = makeMesh(`carriage_wheel_wood_${xTag}_${zTag}`, wheelRimGeo, matWheelWood);
            wDisc.position.set(wx, L.rWheel, wz);
            const wTire = makeMesh(`carriage_wheel_iron_${xTag}_${zTag}`, tireGeo, matWheelIron);
            wTire.position.set(wx, L.rWheel, wz);
            const wHub = makeMesh(`carriage_wheel_hub_${xTag}_${zTag}`, hubGeo, matBrass);
            wHub.position.set(wx, L.rWheel, wz);
            const chock = makeMesh(`carriage_chock_${xTag}_${zTag}`, chockGeo, matDarkWood);
            chock.position.set(wx, 0.045 * S, wz + sz * (L.rWheel * 0.86));
            animGroup.add(wDisc, wTire, wHub, chock);
            carriageParts.push(wTire);
        }
    }
    wheelRimGeo.dispose(); tireGeo.dispose(); hubGeo.dispose(); chockGeo.dispose();

    const axleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.axleHalfX * 2 + 0.06 * S, 0.13 * S, 0.13 * S, 0.025 * S, 2, 2.5));
    for (const [sz, zTag] of [[1, 'f'], [-1, 'b']]) {
        const axle = makeMesh(`carriage_axle_${zTag}`, axleGeo, matDarkWood);
        axle.position.set(0, L.rWheel, sz * L.axleZ);
        animGroup.add(axle);
        carriageParts.push(axle);
    }
    axleGeo.dispose();

    const sideBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, L.deckD + 0.14 * S, 0.025 * S, 2, 2.5));
    for (const [sx, xTag] of [[1, 'l'], [-1, 'r']]) {
        const beam = makeMesh(`carriage_side_beam_${xTag}`, sideBeamGeo, matDarkWood);
        beam.position.set(sx * 0.52 * S, L.rWheel + 0.11 * S, 0);
        animGroup.add(beam);
    }
    sideBeamGeo.dispose();

    const carriageDeck = markNamedPart(makeMesh('carriage_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.028 * S, 2, 2.45)), matWood));
    carriageDeck.position.set(0, L.deckTopY - L.deckH * 0.5, 0);
    animGroup.add(carriageDeck);
    carriageParts.push(carriageDeck);

    const cornerBracketGeo = makeRoundedBox(0.18 * S, L.deckH + 0.022 * S, 0.18 * S, 0.018 * S, 1, 2.5);
    for (const [sx, xTag] of [[1, 'l'], [-1, 'r']]) {
        for (const [sz, zTag] of [[1, 'f'], [-1, 'b']]) {
            const br = makeMesh(`carriage_bracket_${xTag}_${zTag}`, cornerBracketGeo, matIron);
            br.position.set(sx * (L.deckW * 0.5 - 0.075 * S), L.deckTopY - L.deckH * 0.5, sz * (L.deckD * 0.5 - 0.075 * S));
            animGroup.add(br);
        }
    }
    cornerBracketGeo.dispose();

    const pedH = L.yawPivotY - L.deckTopY + 0.02 * S;
    const pedGeo = makeLatheProfile([
        [0, 0], [0.46 * S, 0], [0.44 * S, 0.08 * S], [0.34 * S, 0.12 * S],
        [0.30 * S, pedH - 0.08 * S], [0.38 * S, pedH - 0.06 * S], [0.38 * S, pedH], [0, pedH]
    ], 16);
    const slewPedestal = markNamedPart(makeMesh('slew_ring_pedestal', pedGeo, matDarkWood));
    slewPedestal.position.set(0, L.deckTopY - 0.02 * S, 0);
    animGroup.add(slewPedestal);
    pedGeo.dispose();

    const slewCollarGeo = makeLatheProfile([
        [0.31 * S, 0], [0.40 * S, 0], [0.40 * S, 0.065 * S], [0.31 * S, 0.065 * S]
    ], 16);
    const slewCollar = makeMesh('slew_iron_ring', slewCollarGeo, matIron);
    slewCollar.position.set(0, L.yawPivotY - 0.065 * S, 0);
    animGroup.add(slewCollar);
    slewCollarGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        makeStrutBetween(
            `pedestal_gusset_${i + 1}`,
            [Math.cos(ang) * 0.50 * S, L.deckTopY, Math.sin(ang) * 0.50 * S],
            [Math.cos(ang) * 0.28 * S, L.yawPivotY - 0.06 * S, Math.sin(ang) * 0.28 * S],
            0.042 * S, matDarkWood, { parent: animGroup, embed: 0.025 * S }
        );
    }

    const boltStudGeo = makeRoundedBox(0.04 * S, 0.03 * S, 0.04 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const stud = makeMesh(`slew_ring_bolt_${i + 1}`, boltStudGeo, matBrass);
        stud.position.set(Math.cos(ang) * 0.36 * S, L.yawPivotY - 0.03 * S, Math.sin(ang) * 0.36 * S);
        animGroup.add(stud);
    }
    boltStudGeo.dispose();

    // ---- 2. Asymmetric Carriage Deck Accents (Strictly Below yawPivotY - 0.14*S) ----
    if (hasFireBrazier) {
        const bx = 0.44 * S, bz = -0.52 * S;
        const bowlGeo = makeLatheProfile([
            [0, 0.08 * S], [0.10 * S, 0.09 * S], [0.15 * S, 0.19 * S], [0.17 * S, 0.21 * S],
            [0.14 * S, 0.21 * S], [0.11 * S, 0.13 * S], [0, 0.12 * S]
        ], 12);
        const brazierBowl = markNamedPart(makeMesh('carriage_fire_brazier', bowlGeo, matIron));
        brazierBowl.position.set(bx, L.deckTopY - 0.01 * S, bz);
        animGroup.add(brazierBowl);
        bowlGeo.dispose();

        for (let t = 0; t < 3; t++) {
            const ang = (t / 3) * Math.PI * 2 + 0.3;
            makeStrutBetween(
                `brazier_leg_${t + 1}`,
                [bx + Math.cos(ang) * 0.12 * S, L.deckTopY - 0.01 * S, bz + Math.sin(ang) * 0.12 * S],
                [bx + Math.cos(ang) * 0.08 * S, L.deckTopY + 0.12 * S, bz + Math.sin(ang) * 0.08 * S],
                0.018 * S, matIron, { parent: animGroup, embed: 0.015 * S }
            );
        }

        const emberGeo = makeSmoothBlob(0.105 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.05, scaleY: 0.52, scaleZ: 1.05 });
        const embers = makeMesh('brazier_glowing_embers', emberGeo, matGlow, false);
        embers.position.set(bx, L.deckTopY + 0.165 * S, bz);
        animGroup.add(embers);
        emberGeo.dispose();

        const qx = -0.44 * S, qz = -0.50 * S;
        const quiverBox = markNamedPart(makeMesh('carriage_bolt_quiver', makeRoundedBox(0.24 * S, 0.18 * S, 0.36 * S, 0.02 * S, 2, 2.5), matDarkWood));
        quiverBox.position.set(qx, L.deckTopY + 0.08 * S, qz);
        animGroup.add(quiverBox);

        const spareShaftGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.24 * S], [0.036 * S, 0.26 * S], [0, 0.34 * S]], 8);
        for (let b = -1; b <= 1; b++) {
            const spare = makeMesh(`quiver_spare_bolt_${b + 2}`, spareShaftGeo, matSteel);
            spare.position.set(qx + b * 0.062 * S, L.deckTopY + 0.14 * S, qz - 0.08 * S);
            spare.rotation.x = Math.PI * 0.36;
            animGroup.add(spare);
        }
        spareShaftGeo.dispose();
    }

    // ---- 3. Rotating 360-Deg Turret Yoke (turret_yaw_pivot) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const yokePlateGeo = makeLatheProfile([
        [0, 0], [0.34 * S, 0], [0.34 * S, 0.07 * S], [0.31 * S, 0.09 * S], [0, 0.09 * S]
    ], 16);
    turretYawPivot.add(markNamedPart(makeMesh('turret_yoke_plate', yokePlateGeo, matWood)));
    yokePlateGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.22 * S, 0.04 * S], [0.22 * S, 0.04 * S], [0.14 * S, L.trunnionLocalY + 0.09 * S], [-0.14 * S, L.trunnionLocalY + 0.09 * S]
    ], 0.085 * S, 0.015 * S, { axis: 'x', cornerRadius: 0.02 * S }));
    const trunCapGeo = makeLatheProfile([[0, -0.06 * S], [0.075 * S, -0.06 * S], [0.075 * S, 0.06 * S], [0, 0.06 * S]], 12);
    trunCapGeo.rotateZ(Math.PI * 0.5);

    for (const [sx, xTag] of [[1, 'l'], [-1, 'r']]) {
        const cheek = makeMesh(`turret_trunnion_cheek_${xTag}`, cheekGeo, matDarkWood);
        cheek.position.set(sx * 0.20 * S, 0, 0);
        const cap = makeMesh(`turret_trunnion_cap_${xTag}`, trunCapGeo, matBrass);
        cap.position.set(sx * 0.23 * S, L.trunnionLocalY, 0);
        turretYawPivot.add(cheek, cap);
    }
    cheekGeo.dispose(); trunCapGeo.dispose();

    const quadArcGeo = makeTaperedTube([
        [0, 0.08 * S, -0.24 * S], [0, 0.20 * S, -0.29 * S], [0, 0.34 * S, -0.26 * S]
    ], 0.024 * S, 10, 8, { profile: 'rect' });
    turretYawPivot.add(makeMesh('turret_elevation_arc', quadArcGeo, matBrass));
    quadArcGeo.dispose();

    // ---- 4. Elevating Ballista Stock, Torsion Frame & Bow Arms (barrel_pitch_pivot) ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, 0], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 12] }
    }));

    const stockBase = markNamedPart(makeMesh('ballista_stock_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.14 * S, 1.84 * S, 0.024 * S, 2, 2.5)), matWood));
    stockBase.position.set(0, 0, -0.04 * S);
    barrelPitchPivot.add(stockBase);

    const railGeo = makeRoundedBox(0.055 * S, 0.085 * S, 1.74 * S, 0.014 * S, 1, 2.5);
    for (const [sx, xTag] of [[1, 'l'], [-1, 'r']]) {
        const rail = makeMesh(`ballista_trough_rail_${xTag}`, railGeo, matDarkWood);
        rail.position.set(sx * 0.095 * S, 0.095 * S, -0.02 * S);
        barrelPitchPivot.add(rail);
    }
    railGeo.dispose();

    const bandGeo = makeRoundedBox(0.285 * S, 0.165 * S, 0.075 * S, 0.012 * S, 1, 2.6);
    for (const [bi, bz] of [[1, -0.72 * S], [2, -0.18 * S], [3, 0.32 * S], [4, 0.78 * S]]) {
        const band = makeMesh(`ballista_stock_band_${bi}`, bandGeo, matIron);
        band.position.set(0, 0, bz);
        barrelPitchPivot.add(band);
    }
    bandGeo.dispose();

    // Torsion Box Frame (z = +0.58*S)
    const torsionZ = 0.58 * S;
    const frameW = 1.06 * S;
    const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameW, 0.09 * S, 0.28 * S, 0.02 * S, 2, 2.5));
    const topCross = markNamedPart(makeMesh('torsion_frame_top', crossBeamGeo, matWood));
    topCross.position.set(0, 0.22 * S, torsionZ);
    const botCross = makeMesh('torsion_frame_bottom', crossBeamGeo, matWood);
    botCross.position.set(0, -0.15 * S, torsionZ);
    barrelPitchPivot.add(topCross, botCross);
    crossBeamGeo.dispose();

    const postGeo = makeRoundedBox(0.085 * S, 0.38 * S, 0.24 * S, 0.016 * S, 1, 2.5);
    for (const [pi, px] of [[1, -0.48 * S], [2, -0.18 * S], [3, 0.18 * S], [4, 0.48 * S]]) {
        const post = makeMesh(`torsion_stanchion_${pi}`, postGeo, matDarkWood);
        post.position.set(px, 0.035 * S, torsionZ);
        barrelPitchPivot.add(post);
    }
    postGeo.dispose();

    // Sinew Torsion Skeins & Ratchet Washers
    const skeinGeo = makeLatheProfile([
        [0, -0.15 * S], [L.rSkein * 0.88, -0.15 * S], [L.rSkein, -0.09 * S], [L.rSkein * 0.90, -0.04 * S],
        [L.rSkein, 0.02 * S], [L.rSkein * 0.90, 0.08 * S], [L.rSkein, 0.14 * S], [L.rSkein * 0.88, 0.19 * S], [0, 0.19 * S]
    ], 12);
    const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, 0.115 * S, 0.09 * S, 0.45), 0.045 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }));

    for (const [sx, xTag] of [[1, 'l'], [-1, 'r']]) {
        const sxPos = sx * 0.33 * S;
        const skein = markNamedPart(makeMesh(`torsion_rope_skein_${xTag}`, skeinGeo, matRope));
        skein.position.set(sxPos, 0.02 * S, torsionZ);
        const rTop = makeMesh(`torsion_ratchet_top_${xTag}`, ratchetGeo, matBrass);
        rTop.position.set(sxPos, 0.285 * S, torsionZ);
        const rBot = makeMesh(`torsion_ratchet_bot_${xTag}`, ratchetGeo, matBrass);
        rBot.position.set(sxPos, -0.215 * S, torsionZ);
        barrelPitchPivot.add(skein, rTop, rBot);
    }
    skeinGeo.dispose(); ratchetGeo.dispose();

    // Twin Swept Bow Arms & Taut Bowstring
    const stringNockZ = -0.44 * S;
    const armTipY = 0.09 * S;
    const armTipZ = torsionZ - 0.42 * S;

    for (const [sx, xTag] of [[1, 'l'], [-1, 'r']]) {
        const armPts = [
            [sx * 0.33 * S, 0.04 * S, torsionZ],
            [sx * (0.33 * S + (L.bowHalfSpan - 0.33 * S) * 0.38), 0.065 * S, torsionZ - 0.08 * S],
            [sx * (0.33 * S + (L.bowHalfSpan - 0.33 * S) * 0.74), 0.082 * S, torsionZ - 0.23 * S],
            [sx * L.bowHalfSpan, armTipY, armTipZ]
        ];
        const armGeo = makeTaperedTube(armPts, [0.068 * S, 0.056 * S, 0.044 * S, 0.032 * S], 14, 8, { profile: 'rect', aspect: 1.25 });
        barrelPitchPivot.add(markNamedPart(makeMesh(`ballista_bow_arm_${xTag}`, armGeo, matWood)));
        armGeo.dispose();

        const capGeo = makeLatheProfile([[0, -0.02 * S], [0.042 * S, -0.02 * S], [0.048 * S, 0.04 * S], [0.028 * S, 0.09 * S], [0, 0.09 * S]], 10);
        capGeo.rotateZ(-sx * Math.PI * 0.5);
        const tipCap = makeMesh(`bow_tip_nock_${xTag}`, capGeo, matBrass);
        tipCap.position.set(sx * L.bowHalfSpan, armTipY, armTipZ);
        barrelPitchPivot.add(tipCap);
        capGeo.dispose();

        makeStrutBetween(
            `ballista_bowstring_${xTag}`,
            [sx * (L.bowHalfSpan - 0.02 * S), armTipY, armTipZ],
            [0, 0.125 * S, stringNockZ],
            0.011 * S, matRope, { parent: barrelPitchPivot, embed: 0.015 * S }
        );
    }

    // Rear Windlass Winch (winch_pivot)
    const winchPivot = markNamedPart(mountPivotAtLocal('winch_pivot', barrelPitchPivot, [0, 0.05 * S, -0.84 * S], {
        role: 'valve_wheel', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const drumGeo = makeLatheProfile([
        [0, -0.18 * S], [0.065 * S, -0.18 * S], [0.072 * S, -0.12 * S], [0.072 * S, 0.12 * S], [0.065 * S, 0.18 * S], [0, 0.18 * S]
    ], 12);
    drumGeo.rotateZ(Math.PI * 0.5);
    winchPivot.add(makeMesh('winch_rope_drum', drumGeo, matRope));
    drumGeo.dispose();

    const crankGeo = makeRoundedBox(0.036 * S, 0.38 * S, 0.036 * S, 0.008 * S, 1, 2.5);
    for (const [sx, xTag] of [[1, 'l'], [-1, 'r']]) {
        const crank = makeMesh(`winch_crank_${xTag}`, crankGeo, matIron);
        crank.position.set(sx * 0.21 * S, 0, 0);
        if (sx < 0) crank.rotation.x = Math.PI * 0.5;
        winchPivot.add(crank);
    }
    crankGeo.dispose();

    // Optional Front Armored Mantlet Shields + 512px Heraldry Decal
    if (hasMantletShield) {
        const heraldryMat = makeCanvasDecal('mat_ballista_heraldry', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.darkWood, primaryColor: pal.brass, accentColor: pal.banner });
        }, { width: 512, height: 512, roughness: 0.42, metalness: 0.18 });

        const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.52 * S, 0.075 * S, 0.02 * S, 2, 2.45));
        const rimGeo = makeRoundedBox(0.44 * S, 0.055 * S, 0.092 * S, 0.012 * S, 1, 2.5);

        for (const [sx, xTag] of [[1, 'l'], [-1, 'r']]) {
            const sh = markNamedPart(makeMesh(`ballista_mantlet_shield_${xTag}`, shieldGeo, matWood));
            sh.position.set(sx * 0.37 * S, 0.08 * S, torsionZ + 0.19 * S);
            sh.rotation.y = -sx * 0.16;
            barrelPitchPivot.add(sh);

            const rimTop = makeMesh(`mantlet_rim_top_${xTag}`, rimGeo, matIron);
            rimTop.position.set(sx * 0.37 * S, 0.32 * S, torsionZ + 0.19 * S);
            rimTop.rotation.y = -sx * 0.16;
            const rimBot = makeMesh(`mantlet_rim_bot_${xTag}`, rimGeo, matIron);
            rimBot.position.set(sx * 0.37 * S, -0.16 * S, torsionZ + 0.19 * S);
            rimBot.rotation.y = -sx * 0.16;
            barrelPitchPivot.add(rimTop, rimBot);

            mountSurfaceDecal(`mantlet_heraldry_${xTag}`, sh, heraldryMat, [0.30 * S, 0.34 * S], {
                face: '+z', surfaceOffset: 0.005 * S, parent: barrelPitchPivot
            });
        }
        shieldGeo.dispose(); rimGeo.dispose();
    }

    // ---- 5. Sliding Trigger & Hero Siege Bolt (recoil_pivot) ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0.125 * S, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const triggerBlock = markNamedPart(makeMesh('ballista_trigger_claw', makeRoundedBox(0.14 * S, 0.08 * S, 0.15 * S, 0.016 * S, 2, 2.5), matBrass));
    triggerBlock.position.set(0, -0.01 * S, stringNockZ);
    recoilPivot.add(triggerBlock);

    const boltShaftGeo = makeLatheProfile([
        [0, -0.40 * S], [L.rBolt * 0.85, -0.40 * S], [L.rBolt, 0.10 * S], [L.rBolt * 1.05, 1.04 * S], [0, 1.04 * S]
    ], 10);
    boltShaftGeo.rotateX(Math.PI * 0.5);
    recoilPivot.add(markNamedPart(makeMesh('ballista_hero_bolt_shaft', boltShaftGeo, matDarkWood)));
    boltShaftGeo.dispose();

    const headGeo = makeDiamondBlade(0.36 * S, 0.11 * S, 0.13 * S, 0.036 * S, 0.72);
    headGeo.rotateX(Math.PI * 0.5);
    const boltHead = markNamedPart(makeMesh('ballista_bolt_spearhead', headGeo, matSteel));
    boltHead.position.set(0, 0, 1.02 * S);
    recoilPivot.add(boltHead);
    headGeo.dispose();

    const collarGeo = makeLatheProfile([[0, -0.06 * S], [0.048 * S, -0.06 * S], [0.052 * S, 0.06 * S], [0, 0.06 * S]], 10);
    collarGeo.rotateX(Math.PI * 0.5);
    const boltCollar = makeMesh('ballista_bolt_collar', collarGeo, hasFireBrazier ? matGlow : matBrass, !hasFireBrazier);
    boltCollar.position.set(0, 0, 0.99 * S);
    recoilPivot.add(boltCollar);
    collarGeo.dispose();

    const fletchGeo = makeBeveledExtrude([
        [-0.38 * S, 0.02 * S], [-0.12 * S, 0.02 * S], [-0.22 * S, 0.12 * S], [-0.36 * S, 0.11 * S]
    ], 0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S });
    for (let f = 0; f < 3; f++) {
        const vane = makeMesh(`ballista_bolt_fletch_${f + 1}`, fletchGeo, matBanner);
        vane.rotation.z = (f * Math.PI * 2) / 3;
        recoilPivot.add(vane);
    }
    fletchGeo.dispose();

    // ---- 6. Strongly-Bound Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, 1.38 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('slot_1', barrelPitchPivot, [0, 0.16 * S, 0.25 * S], [0, 0, 0], { accepts: ['projectile'] });

    addAutoCollider(carriageParts, { name: 'col_ballista_carriage', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(barrelPitchPivot, { name: 'col_ballista_bow', type: 'box', parentNode: barrelPitchPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}