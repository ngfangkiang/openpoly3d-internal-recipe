// Asset: siege_cannon_barrel | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Heavy forged-iron siege bombard barrel on a rotary timber-and-iron trunnion carriage & octagonal bastion plinth.
// Rig: rotary_mechanism (turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot) | Socket: turret_muzzle, breech_fuse_fx.

export const meta = {
    id: 'siege_cannon_barrel',
    name: 'Siege Cannon Barrel',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_turret', 'pitch_elevation', 'recoil_slide', 'muzzle_vfx', 'night_embers'],
    sceneTags: ['cannon', 'siege', 'barrel', 'artillery', 'turret', 'medieval', 'tower_defense', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_brass', options: ['iron_brass', 'royal_bronze', 'obsidian_ember'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 2.35, min: 1.85, max: 2.85, step: 0.25 },
        bandCount: { type: 'integer', group: 'structure', default: 3, min: 2, max: 5, step: 1 },
        hasAmmoAndFuse: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Iron & Brass Bombard', values: { colorway: 'iron_brass', accentColor: '', barrelLength: 2.35, bandCount: 3, hasAmmoAndFuse: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short Fort Culverin', values: { colorway: 'iron_brass', accentColor: '', barrelLength: 1.85, bandCount: 2, hasAmmoAndFuse: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Siege Mortar', values: { colorway: 'royal_bronze', accentColor: '', barrelLength: 2.85, bandCount: 5, hasAmmoAndFuse: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember-Lit Night Siege', values: { colorway: 'obsidian_ember', accentColor: '#FF6A2A', barrelLength: 2.35, bandCount: 4, hasAmmoAndFuse: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Long Bronze Barrel', values: { colorway: 'royal_bronze', accentColor: '#FF9E2C', barrelLength: 2.60, bandCount: 2, hasAmmoAndFuse: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['siege_cannonball_stack', 'medieval_bastion_tower', 'powder_keg_cluster', 'siege_battering_ram'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeCogPoints, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_brass', 'royal_bronze', 'obsidian_ember'], 'iron_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 1.85, 2.85, 2.35);
    const bandCount = clampInt(options.bandCount, 2, 5, 3);
    const hasAmmoAndFuse = options.hasAmmoAndFuse !== undefined ? Boolean(options.hasAmmoAndFuse) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, bandCount, hasAmmoAndFuse, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        iron_brass: { barrel: '#3C434E', brass: '#D4A24C', oak: '#7A4E2A', stone: '#757D89', crest: '#A8323E', ember: '#FF8C24' },
        royal_bronze: { barrel: '#5E4B3A', brass: '#E2B659', oak: '#653D20', stone: '#868078', crest: '#2F5FA8', ember: '#FFAA33' },
        obsidian_ember: { barrel: '#2B2F38', brass: '#B87C44', oak: '#4E3424', stone: '#585E68', crest: '#B8332A', ember: '#FF5A1F' }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_brass;
    const emberHex = resolveHex(accentColor, pal.ember);

    const bLen = barrelLength * S;
    const plinthH = 0.28 * S;
    const trackH = 0.08 * S;
    const deckH = 0.14 * S;
    const yawPivotY = plinthH + trackH - 0.015 * S;
    const trunnionLocalY = deckH + 0.62 * S;
    const trunnionLocalZ = 0.18 * S;

    const L = strictLayout({
        S,
        bLen,
        bandCount,
        hasAmmoAndFuse,
        plinthH,
        rPlinthBot: 1.32 * S,
        rPlinthTop: 1.20 * S,
        trackH,
        rTrack: 0.98 * S,
        yawPivotY,
        deckW: 1.56 * S,
        deckH,
        deckD: 1.66 * S,
        cheekThick: 0.16 * S,
        cheekHalfX: 0.42 * S,
        cheekH: 0.68 * S,
        cheekFrontZ: 0.66 * S,
        cheekRearZ: -0.78 * S,
        trunnionLocalY,
        trunnionLocalZ,
        recoilStroke: 0.34 * S,
        breechZ: -bLen * 0.42,
        muzzleZ: bLen * 0.58,
        rBreech: 0.33 * S,
        rMid: 0.285 * S,
        rChase: 0.225 * S,
        rNeck: 0.20 * S,
        rMuzzle: 0.295 * S,
        rBore: 0.155 * S,
        rTrunnion: 0.088 * S,
        rBall: 0.125 * S
    });

    const matBarrel = makeMat('mat_cannon_iron', 'metal_hardware', {
        color: pal.barrel, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88,
        aoAxis: 'radial_y', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matBrass = makeMat('mat_cannon_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_y', weathering: 'none'
    });
    const matBore = makeMat('mat_cannon_bore', 'metal_hardware', {
        color: '#22262C', roughness: 0.52, metalness: 0.44, hdrMetalness: 0.72
    });
    const matOak = makeMat('mat_carriage_oak', 'wood_natural', {
        color: pal.oak, roughness: 0.74, metalness: 0.02, microKind: 'wood',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone',
        weathering: 'subtle'
    });
    const matFuse = makeMat('mat_rope_fuse', 'cloth_accent', {
        color: '#B89B72', roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_ember_glow', 'emissive_core', {
        color: emberHex, roughness: 0.16, metalness: 0.05,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.32,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_brass;
        const g = rHex(applied.accentColor, p.ember);
        if (matByName.mat_cannon_iron) matByName.mat_cannon_iron.color.set(p.barrel);
        if (matByName.mat_cannon_brass) matByName.mat_cannon_brass.color.set(p.brass);
        if (matByName.mat_carriage_oak) matByName.mat_carriage_oak.color.set(p.oak);
        if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
        if (matByName.mat_ember_glow) {
            matByName.mat_ember_glow.color.set(g);
            setDayEmissive(matByName.mat_ember_glow, g, 0.32);
            setNightEmissive(matByName.mat_ember_glow, g, 1.65);
        }
    });

    // ---- 1. Static Bastion Stone Plinth & Iron Traverse Ring (strictly below yawPivotY) ----
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinthBot, 0],
        [L.rPlinthBot, L.plinthH * 0.42],
        [L.rPlinthTop + 0.04 * S, L.plinthH * 0.56],
        [L.rPlinthTop, L.plinthH * 0.88],
        [L.rPlinthTop - 0.06 * S, L.plinthH],
        [0, L.plinthH]
    ], 8));
    const plinthMesh = markNamedPart(makeMesh('plinth_stone_base', plinthGeo, matStone));
    plinthMesh.rotation.y = Math.PI / 8;
    animGroup.add(plinthMesh);

    const trackGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rTrack, 0],
        [L.rTrack, L.trackH * 0.72],
        [L.rTrack - 0.05 * S, L.trackH],
        [L.rTrack - 0.16 * S, L.trackH],
        [L.rTrack - 0.18 * S, L.trackH * 0.45],
        [0, L.trackH * 0.45]
    ], lodSeg(24, 16)));
    const trackMesh = markNamedPart(makeMesh('traverse_track_ring', trackGeo, matBore));
    trackMesh.position.y = L.plinthH - 0.015 * S;
    animGroup.add(trackMesh);

    const rBolt = 0.036 * S;
    const boltGeo = makeLatheProfile([
        [0, 0], [rBolt, 0], [rBolt, 0.028 * S], [rBolt * 0.65, 0.042 * S], [0, 0.045 * S]
    ], 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const bolt = makeMesh(`plinth_anchor_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(Math.cos(ang) * (L.rPlinthTop - 0.13 * S), L.plinthH - 0.008 * S, Math.sin(ang) * (L.rPlinthTop - 0.13 * S));
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // ---- 2. Rotary Traverse Turntable & Medieval Siege Carriage (turret_yaw_pivot) ----
    const turretYawPivot = mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });

    const deckMesh = markNamedPart(makeMesh(
        'carriage_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.04 * S, 2, 2.35, 0.97)),
        matOak
    ));
    deckMesh.position.set(0, L.deckH * 0.5, -0.05 * S);
    turretYawPivot.add(deckMesh);

    // Corner iron deck plates
    const cornerPlateGeo = makeRoundedBox(0.24 * S, L.deckH + 0.014 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cp = makeMesh(`deck_corner_plate_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPlateGeo, matBore);
            cp.position.set(sx * (L.deckW * 0.46), L.deckH * 0.5, -0.05 * S + sz * (L.deckD * 0.46));
            turretYawPivot.add(cp);
        }
    }
    cornerPlateGeo.dispose();

    // Stepped medieval gun-carriage cheeks (axis: 'x' maps 2D [u, v] -> 3D [-w, v, u])
    const cheekPts = [
        [L.cheekRearZ, 0],
        [L.cheekFrontZ, 0],
        [L.cheekFrontZ, L.cheekH * 0.92],
        [L.trunnionLocalZ + 0.16 * S, L.cheekH],
        [L.trunnionLocalZ - 0.16 * S, L.cheekH],
        [-0.08 * S, L.cheekH * 0.82],
        [-0.36 * S, L.cheekH * 0.82],
        [-0.38 * S, L.cheekH * 0.62],
        [-0.60 * S, L.cheekH * 0.62],
        [-0.62 * S, L.cheekH * 0.42],
        [L.cheekRearZ, L.cheekH * 0.42]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.022 * S, {
        axis: 'x', cornerRadius: 0.025 * S, bevelSegments: 2
    }));
    const cheekStrapGeo = makeRoundedBox(L.cheekThick + 0.026 * S, 0.055 * S, 0.56 * S, 0.014 * S, 1, 2.5);
    const rivetGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.024 * S, 0.012 * S], [0.016 * S, 0.022 * S], [0, 0.025 * S]
    ], 8);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`carriage_cheek_${tag}`, cheekGeo, matOak));
        cheek.position.set(sgn * L.cheekHalfX, L.deckH - 0.02 * S, 0);
        turretYawPivot.add(cheek);

        const strap = makeMesh(`cheek_iron_strap_${tag}`, cheekStrapGeo, matBore);
        strap.position.set(sgn * L.cheekHalfX, L.deckH + L.cheekH * 0.32, 0.08 * S);
        turretYawPivot.add(strap);

        for (let r = 0; r < 3; r++) {
            const rv = makeMesh(`cheek_rivet_${tag}_${r + 1}`, rivetGeo, matBrass);
            rv.position.set(sgn * (L.cheekHalfX + L.cheekThick * 0.5 + 0.008 * S), L.deckH + L.cheekH * 0.32, -0.14 * S + r * 0.22 * S);
            rv.rotation.z = -sgn * Math.PI * 0.5;
            turretYawPivot.add(rv);
        }

        // Reinforced front cheek brace
        makeStrutBetween(
            `cheek_front_brace_${tag}`,
            [sgn * (L.cheekHalfX + 0.04 * S), L.deckH - 0.01 * S, L.cheekFrontZ + 0.08 * S],
            [sgn * L.cheekHalfX, L.deckH + L.cheekH * 0.55, L.cheekFrontZ - 0.06 * S],
            0.035 * S, matBore, { parent: turretYawPivot, embed: 0.02 * S }
        );
        void idx;
    }
    cheekGeo.dispose();
    cheekStrapGeo.dispose();

    // Cross transoms & elevating quoin bed
    const transomW = L.cheekHalfX * 2 - L.cheekThick * 0.4;
    const frontTransom = makeMesh('carriage_transom_front', makeRoundedBox(transomW, 0.26 * S, 0.20 * S, 0.025 * S, 2, 2.4), matOak);
    frontTransom.position.set(0, L.deckH + 0.13 * S, L.cheekFrontZ - 0.16 * S);
    const rearTransom = makeMesh('carriage_transom_rear', makeRoundedBox(transomW, 0.20 * S, 0.32 * S, 0.025 * S, 2, 2.4), matOak);
    rearTransom.position.set(0, L.deckH + 0.10 * S, -0.46 * S);
    turretYawPivot.add(frontTransom, rearTransom);

    // Elevating quoin wedge sitting on rear stool bed beneath the breech
    const quoinPts = [[-0.22 * S, 0], [0.22 * S, 0], [0.22 * S, 0.045 * S], [-0.22 * S, 0.17 * S]];
    const quoinMesh = markNamedPart(makeMesh(
        'elevating_quoin',
        makeBeveledExtrude(quoinPts, 0.28 * S, 0.016 * S, { axis: 'x', cornerRadius: 0.015 * S }),
        matOak
    ));
    quoinMesh.position.set(0, L.deckH + 0.185 * S, -0.46 * S);
    turretYawPivot.add(quoinMesh);

    const quoinHandle = makeMesh('quoin_handle', makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.018 * S, 0.07 * S], [0.042 * S, 0.095 * S], [0.036 * S, 0.13 * S], [0, 0.14 * S]
    ], 10), matBrass);
    quoinHandle.position.set(0, L.deckH + 0.265 * S, -0.66 * S);
    quoinHandle.rotation.x = -Math.PI * 0.5;
    turretYawPivot.add(quoinHandle);

    // Hero Asymmetry: Right-side brass traverse gear handwheel
    const gearWheelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, 0.18 * S, 0.135 * S, 0.46), 0.045 * S, 0.01 * S, {
        axis: 'x', bevelSegments: 2
    }));
    const gearWheel = markNamedPart(makeMesh('traverse_handwheel_r', gearWheelGeo, matBrass));
    gearWheel.position.set(-(L.cheekHalfX + L.cheekThick * 0.5 + 0.06 * S), L.deckH + 0.30 * S, -0.34 * S);
    turretYawPivot.add(gearWheel);
    makeStrutBetween(
        'traverse_axle_r',
        [-(L.cheekHalfX), L.deckH + 0.30 * S, -0.34 * S],
        [-(L.cheekHalfX + L.cheekThick * 0.5 + 0.09 * S), L.deckH + 0.30 * S, -0.34 * S],
        0.032 * S, matBore, { parent: turretYawPivot, embed: 0.02 * S }
    );

    // Optional Structure: Side Cannonball Pyramid Rack (left deck) + Ramrod & Linstock (right deck)
    if (L.hasAmmoAndFuse) {
        const trayX = L.cheekHalfX + 0.22 * S;
        const trayZ = -0.38 * S;
        const trayMesh = markNamedPart(makeMesh('ammo_tray_l', makeRoundedBox(0.42 * S, 0.06 * S, 0.42 * S, 0.018 * S, 1, 2.5), matBore));
        trayMesh.position.set(trayX, L.deckH + 0.02 * S, trayZ);
        turretYawPivot.add(trayMesh);

        const ballGeo = makeSmoothBlob(L.rBall, { wSeg: 12, hSeg: 10, amp: 0.012, seed: 17 });
        const ballBaseY = L.deckH + 0.042 * S + L.rBall;
        const triR = L.rBall * 1.18;
        for (let b = 0; b < 3; b++) {
            const ang = (b / 3) * Math.PI * 2 + Math.PI / 6;
            const ball = makeMesh(`cannonball_base_${b + 1}`, ballGeo, matBore);
            ball.position.set(trayX + Math.cos(ang) * triR, ballBaseY, trayZ + Math.sin(ang) * triR);
            turretYawPivot.add(ball);
        }
        const topBall = makeMesh('cannonball_top', ballGeo, matBore);
        topBall.position.set(trayX, ballBaseY + L.rBall * 1.62, trayZ);
        turretYawPivot.add(topBall);
        ballGeo.dispose();

        // Right-deck ramrod & sponge resting in twin iron brackets
        const rodX = -(L.cheekHalfX + 0.22 * S);
        const rodY = L.deckH + 0.14 * S;
        const ramrodMesh = markNamedPart(makeMesh(
            'siege_ramrod_staff',
            makeTaperedTube([[rodX, rodY, -0.78 * S], [rodX, rodY, 0.64 * S]], [0.024 * S, 0.022 * S], 10, 8),
            matOak
        ));
        turretYawPivot.add(ramrodMesh);

        const spongeHead = makeMesh('ramrod_sponge_head', makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.076 * S, 0.04 * S], [0.072 * S, 0.16 * S], [0.056 * S, 0.20 * S], [0, 0.20 * S]
        ], 12), matFuse);
        spongeHead.position.set(rodX, rodY, 0.56 * S);
        spongeHead.rotation.x = Math.PI * 0.5;
        turretYawPivot.add(spongeHead);

        const rammerCap = makeMesh('ramrod_butt_cap', makeLatheProfile([
            [0, 0], [0.052 * S, 0], [0.056 * S, 0.05 * S], [0.032 * S, 0.08 * S], [0, 0.08 * S]
        ], 10), matBrass);
        rammerCap.position.set(rodX, rodY, -0.76 * S);
        rammerCap.rotation.x = -Math.PI * 0.5;
        turretYawPivot.add(rammerCap);

        for (const [hi, hz] of [[1, -0.34 * S], [2, 0.30 * S]]) {
            makeStrutBetween(`ramrod_bracket_${hi}`, [rodX, L.deckH - 0.01 * S, hz], [rodX, rodY - 0.01 * S, hz], 0.020 * S, matBore, { parent: turretYawPivot, embed: 0.015 * S });
        }
    }

    // ---- 3. Pitch Elevation Pivot & Trunnions (barrel_pitch_pivot -> barrel_pitch_offset) ----
    const barrelPitchPivot = mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, L.trunnionLocalZ], {
        role: 'barrel_pitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 10] }
    });
    // Zeroed Rest Pose: sink subtle heroic elevation (-7.5 deg nose-up) into barrel_pitch_offset
    const barrelPitchOffset = makeOffsetGroup(barrelPitchPivot, 'barrel_pitch_offset', { rot: [-0.13, 0, 0] });

    // Trunnion bar & bolted brass cap-squares
    const trunnionSpan = L.cheekHalfX + L.cheekThick * 0.56;
    const trunnionGeo = makeLatheProfile([
        [0, -trunnionSpan], [L.rTrunnion, -trunnionSpan], [L.rTrunnion, trunnionSpan], [0, trunnionSpan]
    ], 14);
    const trunnionMesh = markNamedPart(makeMesh('cannon_trunnion_axle', trunnionGeo, matBarrel));
    trunnionMesh.rotation.z = Math.PI * 0.5;
    barrelPitchOffset.add(trunnionMesh);

    const capSquareGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekThick + 0.02 * S, 0.075 * S, 0.28 * S, 0.018 * S, 1, 2.4));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cap = makeMesh(`trunnion_cap_square_${tag}`, capSquareGeo, matBrass);
        cap.position.set(sgn * L.cheekHalfX, L.rTrunnion + 0.012 * S, 0);
        barrelPitchOffset.add(cap);
    }
    capSquareGeo.dispose();

    // ---- 4. Recoil Slide & Hero Siege Cannon Barrel (recoil_pivot) ----
    const recoilPivot = mountPivotAtLocal('recoil_pivot', barrelPitchOffset, [0, 0, 0], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, slideAxis: [0, 0, -1]
    });

    // Helper: evaluate barrel outer radius along local Z (from breechZ to muzzleZ)
    const zB = L.breechZ;
    const zM = L.muzzleZ;
    const barrelSpan = zM - zB;
    const zBreechFace = zB + 0.24 * S;
    const zFirstEnd = zBreechFace + barrelSpan * 0.30;
    const zSecondEnd = zBreechFace + barrelSpan * 0.56;
    const zNeck = zM - 0.30 * S;
    const zSwellPeak = zM - 0.14 * S;

    const evalBarrelRadiusAtZ = (z) => {
        if (z <= zFirstEnd) {
            const u = Math.max(0, Math.min(1, (z - zBreechFace) / Math.max(0.001, zFirstEnd - zBreechFace)));
            return L.rBreech - (L.rBreech - L.rMid) * 0.45 * u;
        }
        if (z <= zSecondEnd) {
            const u = (z - zFirstEnd) / Math.max(0.001, zSecondEnd - zFirstEnd);
            return L.rMid - (L.rMid - L.rChase) * 0.55 * u;
        }
        const u = Math.max(0, Math.min(1, (z - zSecondEnd) / Math.max(0.001, zNeck - zSecondEnd)));
        return (L.rMid - (L.rMid - L.rChase) * 0.55) * (1 - u) + L.rNeck * u;
    };

    // Sculpted watertight lathe profile with cascabel knob, tiered reinforces, tulip muzzle swell & deep recessed bore
    const barrelProfile = [
        [0, zB],
        [0.085 * S, zB + 0.015 * S],
        [0.125 * S, zB + 0.065 * S],
        [0.115 * S, zB + 0.125 * S],
        [0.078 * S, zB + 0.165 * S],
        [0.195 * S, zB + 0.205 * S],
        [L.rBreech + 0.032 * S, zBreechFace],
        [L.rBreech + 0.032 * S, zBreechFace + 0.055 * S],
        [L.rBreech, zBreechFace + 0.075 * S],
        [L.rBreech - 0.018 * S, zFirstEnd],
        [L.rMid + 0.018 * S, zFirstEnd + 0.02 * S],
        [L.rMid, zFirstEnd + 0.055 * S],
        [L.rMid - 0.025 * S, zSecondEnd],
        [L.rChase + 0.015 * S, zSecondEnd + 0.02 * S],
        [L.rChase, zSecondEnd + 0.05 * S],
        [L.rNeck, zNeck],
        [L.rNeck + 0.028 * S, zNeck + 0.045 * S],
        [L.rMuzzle, zSwellPeak],
        [L.rMuzzle * 0.96, zM - 0.035 * S],
        [L.rMuzzle * 0.84, zM],
        [L.rBore + 0.016 * S, zM],
        [L.rBore, zM - 0.025 * S],
        [L.rBore * 0.96, zM - 0.42 * S],
        [0, zM - 0.44 * S]
    ];
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile(barrelProfile, lodSeg(28, 20)));
    const barrelMesh = markNamedPart(makeMesh('cannon_barrel_body', barrelGeo, matBarrel));
    barrelMesh.rotation.x = Math.PI * 0.5;
    recoilPivot.add(barrelMesh);

    // Dark soot-lined bore sleeve & subtle deep ember core
    const boreLinerGeo = makeLatheProfile([
        [0, zM - 0.43 * S],
        [L.rBore * 0.94, zM - 0.41 * S],
        [L.rBore * 0.97, zM - 0.04 * S],
        [L.rBore * 0.92, zM - 0.04 * S],
        [0, zM - 0.40 * S]
    ], lodSeg(20, 14));
    const boreLiner = makeMesh('cannon_bore_liner', boreLinerGeo, matBore, false);
    boreLiner.rotation.x = Math.PI * 0.5;
    recoilPivot.add(boreLiner);

    const boreEmber = makeMesh('bore_ember_core', makeSmoothBlob(L.rBore * 0.52, { wSeg: 10, hSeg: 8, amp: 0.08, scaleZ: 0.45 }), matEmber, false);
    boreEmber.position.set(0, 0, zM - 0.36 * S);
    recoilPivot.add(boreEmber);

    // Muzzle brass crown collar
    const muzzleRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck + 0.005 * S, zNeck - 0.045 * S],
        [L.rNeck + 0.042 * S, zNeck - 0.032 * S],
        [L.rNeck + 0.042 * S, zNeck + 0.018 * S],
        [L.rNeck + 0.005 * S, zNeck + 0.030 * S]
    ], lodSeg(24, 16)));
    const muzzleRing = markNamedPart(makeMesh('muzzle_brass_collar', muzzleRingGeo, matBrass));
    muzzleRing.rotation.x = Math.PI * 0.5;
    recoilPivot.add(muzzleRing);

    // Dynamic Reinforcing Brass Astragal Bands + Oversized Rivets (bandCount: 2..5)
    for (let i = 0; i < L.bandCount; i++) {
        const u = L.bandCount === 1 ? 0.5 : i / (L.bandCount - 1);
        const zBand = (zBreechFace + 0.14 * S) + u * ((zNeck - 0.14 * S) - (zBreechFace + 0.14 * S));
        const rBase = evalBarrelRadiusAtZ(zBand);
        const rOuter = rBase + 0.034 * S;
        const halfW = 0.042 * S;
        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rBase - 0.012 * S, zBand - halfW],
            [rOuter, zBand - halfW * 0.72],
            [rOuter + 0.008 * S, zBand],
            [rOuter, zBand + halfW * 0.72],
            [rBase - 0.012 * S, zBand + halfW]
        ], lodSeg(24, 16)));
        const bandMesh = markNamedPart(makeMesh(`barrel_brass_band_${i + 1}`, bandGeo, matBrass));
        bandMesh.rotation.x = Math.PI * 0.5;
        recoilPivot.add(bandMesh);

        for (let r = 0; r < 6; r++) {
            const ang = (r / 6) * Math.PI * 2 + Math.PI / 6;
            const rv = makeMesh(`band_${i + 1}_rivet_${r + 1}`, rivetGeo, matBarrel);
            rv.position.set(Math.cos(ang) * (rOuter + 0.002 * S), Math.sin(ang) * (rOuter + 0.002 * S), zBand);
            rv.rotation.z = ang - Math.PI * 0.5;
            recoilPivot.add(rv);
        }
    }
    rivetGeo.dispose();

    // Ornate Brass Dolphin Lifting Handles atop the second reinforce
    const handleZ0 = -0.14 * S;
    const handleZ1 = 0.24 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hx = sgn * 0.105 * S;
        const baseY = evalBarrelRadiusAtZ(0.05 * S) - 0.025 * S;
        const pts = [
            [hx, baseY, handleZ0],
            [hx * 1.12, baseY + 0.125 * S, handleZ0 + 0.06 * S],
            [hx * 1.16, baseY + 0.155 * S, 0.05 * S],
            [hx * 1.12, baseY + 0.125 * S, handleZ1 - 0.06 * S],
            [hx, baseY, handleZ1]
        ];
        const handleMesh = markNamedPart(makeMesh(
            `dolphin_handle_${tag}`,
            makeTaperedTube(pts, [0.032 * S, 0.024 * S, 0.028 * S, 0.024 * S, 0.032 * S], 14, 8),
            matBrass
        ));
        recoilPivot.add(handleMesh);
    }

    // Touch-Hole Vent Pan, Breech Sight & Muzzle Foresight
    const ventZ = zBreechFace + 0.16 * S;
    const ventY = evalBarrelRadiusAtZ(ventZ) + 0.012 * S;
    const ventPan = markNamedPart(makeMesh('breech_vent_pan', makeRoundedBox(0.14 * S, 0.055 * S, 0.16 * S, 0.016 * S, 1, 2.4), matBrass));
    ventPan.position.set(0, ventY, ventZ);
    recoilPivot.add(ventPan);

    const frontSightPts = [[-0.055 * S, 0], [0.055 * S, 0], [0.012 * S, 0.075 * S], [-0.012 * S, 0.075 * S]];
    const frontSight = makeMesh('muzzle_front_sight', makeBeveledExtrude(frontSightPts, 0.032 * S, 0.006 * S, { axis: 'x' }), matBrass);
    frontSight.position.set(0, L.rMuzzle - 0.018 * S, zSwellPeak);
    recoilPivot.add(frontSight);

    if (L.hasAmmoAndFuse) {
        const fusePts = [
            [0, ventY + 0.01 * S, ventZ],
            [0.03 * S, ventY + 0.11 * S, ventZ - 0.05 * S],
            [0.10 * S, ventY + 0.15 * S, ventZ - 0.14 * S],
            [0.14 * S, ventY + 0.09 * S, ventZ - 0.24 * S]
        ];
        const fuseCord = markNamedPart(makeMesh('slow_match_fuse', makeTaperedTube(fusePts, [0.016 * S, 0.015 * S, 0.014 * S, 0.012 * S], 12, 8), matFuse));
        recoilPivot.add(fuseCord);

        const fuseEmber = makeMesh('fuse_ember_tip', makeSmoothBlob(0.030 * S, { wSeg: 10, hSeg: 8, amp: 0.16, seed: 9 }), matEmber, false);
        fuseEmber.position.set(0.14 * S, ventY + 0.09 * S, ventZ - 0.24 * S);
        recoilPivot.add(fuseEmber);
    }

    // Heraldic Siege Crest Escutcheon Plaque + 512px Canvas Decal on Top Chase
    const crestZ = (zFirstEnd + zSecondEnd) * 0.5;
    const crestY = evalBarrelRadiusAtZ(crestZ) - 0.008 * S;
    const crestPlate = markNamedPart(makeMesh('barrel_crest_plate', makeRoundedBox(0.24 * S, 0.045 * S, 0.28 * S, 0.014 * S, 1, 2.4), matBrass));
    crestPlate.position.set(0, crestY, crestZ);
    recoilPivot.add(crestPlate);

    const crestMat = makeCanvasDecal('mat_siege_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.crest, primaryColor: pal.brass, accentColor: '#FFF4DC'
        });
        ctx2d.fillStyle = '#FFF4DC';
        ctx2d.font = `bold ${Math.round(h * 0.16)}px serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('IX', w * 0.5, h * 0.80, w * 0.52);
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.22 });

    mountSurfaceDecal('barrel_crest_decal', crestPlate, crestMat, [0.19 * S, 0.22 * S], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: recoilPivot
    });

    // Subtle organic micro-tilt on a decorative stone chock wedge tucked beside plinth edge (stays inside plinth footprint)
    const chockAngle = (rand() - 0.5) * 0.08;
    const chock = makeMesh('plinth_iron_chock', makeRoundedBox(0.26 * S, 0.07 * S, 0.14 * S, 0.018 * S, 1, 2.5), matBore);
    chock.position.set(0.55 * S, L.plinthH + 0.025 * S, 0.84 * S);
    chock.rotation.y = 0.52 + chockAngle;
    animGroup.add(chock);

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, zM + 0.04 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('breech_fuse_fx', recoilPivot, [0, ventY + 0.04 * S, ventZ], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([plinthMesh, trackMesh], { name: 'col_siege_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([deckMesh, frontTransom, rearTransom], { name: 'col_siege_carriage', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider([barrelMesh], { name: 'col_siege_barrel', type: 'capsule', axis: 'z', parentNode: recoilPivot, layer: 'mechanism' });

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