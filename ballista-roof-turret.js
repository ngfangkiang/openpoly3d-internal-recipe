// Asset: ballista_roof_turret | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Rotary roof-mounted medieval ballista turret with torsion drums, recoil bolt carriage, optional shingled roof canopy & side quiver.

export const meta = {
    id: 'ballista_roof_turret',
    name: 'Ballista Roof Turret',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_aim', 'prismatic_recoil', 'night_beacon'],
    sceneTags: ['ballista', 'turret', 'roof', 'tower_defense', 'medieval', 'siege', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_oak', options: ['royal_oak', 'iron_citadel', 'elven_gilded'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowSpan: { type: 'number', group: 'proportion', default: 2.1, min: 1.7, max: 2.5, step: 0.2 },
        hasShieldCanopy: { type: 'boolean', group: 'structure', default: true },
        hasSideQuiver: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Roof Ballista', values: { colorway: 'royal_oak', accentColor: '', bowSpan: 2.1, hasShieldCanopy: true, hasSideQuiver: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Open Light Emplacement', values: { colorway: 'iron_citadel', accentColor: '', bowSpan: 1.7, hasShieldCanopy: false, hasSideQuiver: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Gilded Heavy', values: { colorway: 'elven_gilded', accentColor: '', bowSpan: 2.5, hasShieldCanopy: true, hasSideQuiver: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Watch Beacon', values: { colorway: 'iron_citadel', accentColor: '#FF9E2C', bowSpan: 2.1, hasShieldCanopy: true, hasSideQuiver: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Open-Deck Siege', values: { colorway: 'royal_oak', accentColor: '#00E5FF', bowSpan: 2.3, hasShieldCanopy: false, hasSideQuiver: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['castle_gatehouse_tower', 'heavy_siege_bolt_bundle', 'medieval_stone_battlement', 'cannon_roof_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, mountOnBounds, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, makeDiamondBlade,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_oak', 'iron_citadel', 'elven_gilded'], 'royal_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowSpan = clamp(options.bowSpan, 1.7, 2.5, 2.1);
    const hasShieldCanopy = options.hasShieldCanopy !== undefined ? Boolean(options.hasShieldCanopy) : true;
    const hasSideQuiver = options.hasSideQuiver !== undefined ? Boolean(options.hasSideQuiver) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bowSpan, hasShieldCanopy, hasSideQuiver, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_oak: { stone: '#767E8A', wood: '#8E5E34', darkWood: '#5D3B1E', roof: '#34588A', iron: '#3C434E', brass: '#D4A24C', fletch: '#C93B4B', glow: '#FF9E2C' },
        iron_citadel: { stone: '#646B76', wood: '#6B492C', darkWood: '#462E1B', roof: '#7D2E38', iron: '#333942', brass: '#C49A48', fletch: '#E07A2E', glow: '#FF5A36' },
        elven_gilded: { stone: '#C9C4B8', wood: '#A47848', darkWood: '#6E4C2A', roof: '#2E6B52', iron: '#4B5563', brass: '#E2B857', fletch: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bowHalfSpan: bowSpan * 0.5 * S,
        plinthW: 1.96 * S,
        plinthLowerH: 0.16 * S,
        plinthUpperW: 1.74 * S,
        plinthUpperH: 0.14 * S,
        drumBaseY: 0.28 * S,
        drumH: 0.58 * S,
        rDrumBot: 0.70 * S,
        rDrumTop: 0.62 * S,
        slewY: 0.88 * S,
        rSlew: 0.58 * S,
        yawPivotY: 0.94 * S,
        rDeck: 0.66 * S,
        deckH: 0.12 * S,
        trunnionLocalY: 0.54 * S,
        trunnionLocalZ: 0.04 * S,
        cheekHalfX: 0.22 * S,
        stockLen: 1.66 * S,
        stockW: 0.24 * S,
        stockH: 0.15 * S,
        rTorsion: 0.14 * S,
        torsionH: 0.42 * S,
        torsionX: 0.36 * S,
        torsionZ: 0.54 * S,
        rWinch: 0.11 * S,
        rBolt: 0.036 * S,
        recoilStroke: 0.28 * S,
        canopyW: 1.26 * S,
        canopyD: 1.06 * S,
        canopyBaseY: 0.92 * S,
        canopyPitchH: 0.46 * S,
        canopyCenterZ: -0.22 * S
    });

    const matStone = makeMat('mat_turret_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matWood = makeMat('mat_turret_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
    const matDarkWood = makeMat('mat_turret_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.76, metalness: 0.03 });
    const matRoof = makeMat('mat_turret_roof', 'primary_surface', { color: pal.roof, roughness: 0.58, metalness: 0.06, microKind: 'roof_tiles' });
    const matRope = makeMat('mat_turret_rope', 'cloth_accent', { color: '#C6A97A', roughness: 0.84, metalness: 0.02, microKind: 'woven_basket' });
    const matFletch = makeMat('mat_turret_fletch', 'cloth_accent', { color: pal.fletch, roughness: 0.68, metalness: 0.02, microKind: 'cloth_fold' });
    const matIron = makeMat('mat_turret_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_y' });
    const matDeckWood = makeMat('mat_turret_deck_wood', 'wood_natural', { color: pal.wood, roughness: 0.70, metalness: 0.03, aoAxis: 'radial_y' });
    const matBrass = makeMat('mat_turret_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matSteel = makeMat('mat_turret_steel', 'metal_hardware', { color: '#C2CDD8', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92 });
    const matGlow = makeMat('mat_turret_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_turret_stone) matByName.mat_turret_stone.color.set(p.stone);
        if (matByName.mat_turret_wood) matByName.mat_turret_wood.color.set(p.wood);
        if (matByName.mat_turret_deck_wood) matByName.mat_turret_deck_wood.color.set(p.wood);
        if (matByName.mat_turret_dark_wood) matByName.mat_turret_dark_wood.color.set(p.darkWood);
        if (matByName.mat_turret_roof) matByName.mat_turret_roof.color.set(p.roof);
        if (matByName.mat_turret_iron) matByName.mat_turret_iron.color.set(p.iron);
        if (matByName.mat_turret_brass) matByName.mat_turret_brass.color.set(p.brass);
        if (matByName.mat_turret_fletch) matByName.mat_turret_fletch.color.set(p.fletch);
        if (matByName.mat_turret_glow) {
            matByName.mat_turret_glow.color.set(g);
            setDayEmissive(matByName.mat_turret_glow, g, 0.25);
            setNightEmissive(matByName.mat_turret_glow, g, 1.55);
        }
    });

    // ---- 1. Static Roof-Bastion Plinth & Tapered Drum (All static elements strictly < yawPivotY - 0.05*S) ----
    const plinthLower = markNamedPart(makeMesh('turret_plinth_lower', makeRoundedBox(L.plinthW, L.plinthLowerH, L.plinthW, 0.04 * S, 2, 2.45), matStone));
    plinthLower.position.set(0, L.plinthLowerH * 0.5, 0);
    animGroup.add(plinthLower);

    const plinthUpper = markNamedPart(makeMesh('turret_plinth_upper', makeRoundedBox(L.plinthUpperW, L.plinthUpperH, L.plinthUpperW, 0.035 * S, 2, 2.45, 0.96), matStone));
    plinthUpper.position.set(0, L.plinthLowerH + L.plinthUpperH * 0.5 - 0.01 * S, 0);
    animGroup.add(plinthUpper);

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.12 * S, 0.20 * S, 0.025 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const brk = makeMesh(`plinth_anchor_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clampGeo, matIron);
            brk.position.set(sx * (L.plinthW * 0.43), L.plinthLowerH + 0.02 * S, sz * (L.plinthW * 0.43));
            animGroup.add(brk);
        }
    }
    clampGeo.dispose();

    const drumGeo = makeLatheProfile([
        [0, 0],
        [L.rDrumBot + 0.04 * S, 0],
        [L.rDrumBot + 0.04 * S, 0.09 * S],
        [L.rDrumBot, 0.13 * S],
        [L.rDrumTop, L.drumH - 0.10 * S],
        [L.rDrumTop + 0.05 * S, L.drumH - 0.06 * S],
        [L.rDrumTop + 0.05 * S, L.drumH],
        [0, L.drumH]
    ], 8);
    const baseDrum = markNamedPart(makeMesh('turret_base_drum', drumGeo, matStone));
    baseDrum.position.set(0, L.drumBaseY, 0);
    baseDrum.rotation.y = Math.PI * 0.125;
    animGroup.add(baseDrum);

    const buttressGeo = makeRoundedBox(0.20 * S, 0.42 * S, 0.24 * S, 0.03 * S, 2, 2.45, 0.72);
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const b = makeMesh(`base_buttress_${i + 1}`, buttressGeo, matStone);
        b.position.set(Math.sin(ang) * (L.rDrumBot - 0.03 * S), L.drumBaseY + 0.21 * S, Math.cos(ang) * (L.rDrumBot - 0.03 * S));
        b.rotation.y = ang;
        animGroup.add(b);
    }
    buttressGeo.dispose();

    const ammoHatch = markNamedPart(makeMesh('base_ammo_hatch', makeRecessedPanel(0.42 * S, 0.36 * S, 0.12 * S, 0.055 * S, 0.055 * S, 0.014 * S), matIron));
    mountOnBounds(ammoHatch, baseDrum, '+z', 0.025 * S, [0, -0.02 * S, 0], animGroup);

    const matHeraldry = makeCanvasDecal('mat_turret_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.roof, primaryColor: pal.brass, accentColor: pal.fletch });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.20 });
    mountSurfaceDecal('base_hatch_crest', ammoHatch, matHeraldry, [0.27 * S, 0.23 * S], { face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup });

    const slewGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(16, L.rSlew + 0.04 * S, L.rSlew - 0.03 * S, 0.48), 0.07 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 }));
    const slewRing = markNamedPart(makeMesh('slew_ring_gear', slewGeo, matIron));
    slewRing.position.set(0, L.slewY, 0);
    animGroup.add(slewRing);
    slewGeo.dispose();

    // Optional Static Hero Asymmetry on Plinth (strictly below yawPivotY - 0.05*S & clamped inside plinth)
    if (hasSideQuiver) {
        const qX = -0.68 * S, qZ = -0.58 * S, qBaseY = L.plinthLowerH + L.plinthUpperH - 0.02 * S;
        const quiverBox = markNamedPart(makeMesh('side_quiver_box', makeRoundedBox(0.32 * S, 0.38 * S, 0.30 * S, 0.03 * S, 2, 2.45, 0.90), matDarkWood));
        quiverBox.position.set(qX, qBaseY + 0.19 * S, qZ);
        quiverBox.rotation.y = 0.22;
        animGroup.add(quiverBox);

        const quiverBand = makeMesh('side_quiver_band', makeRoundedBox(0.34 * S, 0.055 * S, 0.32 * S, 0.012 * S, 1, 2.5), matBrass);
        quiverBand.position.set(qX, qBaseY + 0.29 * S, qZ);
        quiverBand.rotation.y = 0.22;
        animGroup.add(quiverBand);

        const spareShaftGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.44 * S], [0, 0.44 * S]], 8);
        const spareFletchGeo = makeRoundedBox(0.08 * S, 0.11 * S, 0.016 * S, 0.004 * S, 1, 2.6);
        for (const [idx, ox, oz, tilt] of [[1, -0.06 * S, -0.04 * S, 0.08], [2, 0.06 * S, -0.02 * S, -0.06], [3, 0, 0.06 * S, 0.04]]) {
            const sp = makeMesh(`spare_bolt_${idx}`, spareShaftGeo, matWood);
            sp.position.set(qX + ox, qBaseY + 0.14 * S, qZ + oz);
            sp.rotation.z = tilt;
            const sf = makeMesh(`spare_bolt_fletch_${idx}`, spareFletchGeo, matFletch);
            sf.position.set(qX + ox - Math.sin(tilt) * 0.36 * S, qBaseY + 0.50 * S, qZ + oz);
            sf.rotation.z = tilt;
            animGroup.add(sp, sf);
        }
        spareShaftGeo.dispose(); spareFletchGeo.dispose();

        const bX = 0.68 * S, bZ = 0.62 * S;
        const brazierGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.15 * S, 0.06 * S], [0.09 * S, 0.14 * S],
            [0.08 * S, 0.34 * S], [0.18 * S, 0.42 * S], [0.18 * S, 0.47 * S],
            [0.13 * S, 0.47 * S], [0.11 * S, 0.40 * S], [0, 0.40 * S]
        ], 10);
        const brazierPed = markNamedPart(makeMesh('signal_brazier_pedestal', brazierGeo, matIron));
        brazierPed.position.set(bX, qBaseY, bZ);
        const emberCore = makeMesh('signal_brazier_ember', new THREE.SphereGeometry(0.105 * S, 10, 8), matGlow, false);
        emberCore.position.set(bX, qBaseY + 0.46 * S, bZ);
        emberCore.scale.set(1.0, 0.85, 1.0);
        animGroup.add(brazierPed, emberCore);
    }

    // ---- 2. Rotary Turret Yaw Pivot (Zeroed Rest Pose, 360-deg Y-Yaw) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deckGeo = makeLatheProfile([
        [0, 0], [L.rDeck, 0], [L.rDeck, L.deckH * 0.72],
        [L.rDeck - 0.03 * S, L.deckH], [0, L.deckH]
    ], 16);
    turretYaw.add(markNamedPart(makeMesh('turret_deck', deckGeo, matDeckWood)));

    const rimGeo = new THREE.TorusGeometry(L.rDeck - 0.01 * S, 0.038 * S, 8, 20);
    rimGeo.rotateX(Math.PI * 0.5);
    const deckRim = makeMesh('turret_deck_rim', rimGeo, matIron);
    deckRim.position.set(0, L.deckH * 0.52, 0);
    turretYaw.add(deckRim);
    rimGeo.dispose();

    const studGeo = makeRoundedBox(0.055 * S, 0.032 * S, 0.055 * S, 0.01 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const ang = i * (Math.PI / 3) + Math.PI / 6;
        const stud = makeMesh(`deck_bolt_${i + 1}`, studGeo, matBrass);
        stud.position.set(Math.sin(ang) * (L.rDeck - 0.08 * S), L.deckH + 0.01 * S, Math.cos(ang) * (L.rDeck - 0.08 * S));
        stud.rotation.y = ang;
        turretYaw.add(stud);
    }
    studGeo.dispose();

    // Twin U-Frame Trunnion Cheeks supporting barrel_pitch_pivot cleanly above deck
    const cheekPts = [
        [-0.38 * S, 0],
        [0.34 * S, 0],
        [0.24 * S, L.trunnionLocalY + 0.08 * S],
        [-0.12 * S, L.trunnionLocalY + 0.08 * S],
        [-0.34 * S, 0.34 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.095 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2 }));
    const axleCapGeo = makeLatheProfile([[0, 0], [0.085 * S, 0], [0.085 * S, 0.055 * S], [0.055 * S, 0.075 * S], [0, 0.075 * S]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`trunnion_cheek_${tag}`, cheekGeo, matDarkWood));
        cheek.position.set(sgn * L.cheekHalfX, L.deckH - 0.02 * S, 0);
        turretYaw.add(cheek);

        const cap = makeMesh(`trunnion_axle_cap_${tag}`, axleCapGeo, matBrass);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.cheekHalfX + 0.045 * S), L.trunnionLocalY, L.trunnionLocalZ);
        turretYaw.add(cap);
    }
    cheekGeo.dispose(); axleCapGeo.dispose();

    const crossBrace = makeMesh('trunnion_rear_brace', makeRoundedBox(L.cheekHalfX * 2.1, 0.14 * S, 0.14 * S, 0.025 * S, 2, 2.5), matIron);
    crossBrace.position.set(0, L.deckH + 0.18 * S, -0.26 * S);
    turretYaw.add(crossBrace);

    // Rear Winch Windlass & Asymmetric Crank Handle (Back-3/4 & Top-Down Detail)
    const winchGeo = makeLatheProfile([
        [0, -0.22 * S], [L.rWinch * 1.35, -0.22 * S], [L.rWinch * 1.35, -0.17 * S],
        [L.rWinch, -0.15 * S], [L.rWinch, 0.15 * S], [L.rWinch * 1.35, 0.17 * S],
        [L.rWinch * 1.35, 0.22 * S], [0, 0.22 * S]
    ], 12);
    winchGeo.rotateZ(Math.PI * 0.5);
    const winchDrum = markNamedPart(makeMesh('rear_winch_drum', winchGeo, matRope));
    winchDrum.position.set(0, L.deckH + 0.22 * S, -0.36 * S);
    turretYaw.add(winchDrum);

    const crankArm = makeMesh('winch_crank_arm', makeRoundedBox(0.05 * S, 0.24 * S, 0.06 * S, 0.012 * S, 1, 2.5), matIron);
    crankArm.position.set(L.cheekHalfX + 0.07 * S, L.deckH + 0.30 * S, -0.36 * S);
    const crankHandle = makeMesh('winch_crank_handle', makeRoundedBox(0.14 * S, 0.05 * S, 0.05 * S, 0.015 * S, 1, 2.5), matBrass);
    crankHandle.position.set(L.cheekHalfX + 0.13 * S, L.deckH + 0.40 * S, -0.36 * S);
    turretYaw.add(crankArm, crankHandle);

    // Optional Roof Canopy & Armored Front Mantlet Shields (Structure Knob: hasShieldCanopy)
    if (hasShieldCanopy) {
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, L.canopyBaseY - L.deckH + 0.08 * S, 0.09 * S, 0.018 * S, 1, 2.5));
        const postY = L.deckH + (L.canopyBaseY - L.deckH) * 0.5;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const px = sx * (L.canopyW * 0.36);
                const pz = L.canopyCenterZ + sz * (L.canopyD * 0.34);
                const post = makeMesh(`canopy_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matDarkWood);
                post.position.set(px, postY, pz);
                turretYaw.add(post);
            }
        }
        postGeo.dispose();

        const roofCanopy = markNamedPart(makeMesh('turret_roof_canopy', makeFlaredRoof(L.canopyW, L.canopyPitchH, L.canopyD, 0.10 * S, 0.06 * S, { ridgeAxis: 'x' }), matRoof));
        roofCanopy.position.set(0, L.canopyBaseY, L.canopyCenterZ);
        turretYaw.add(roofCanopy);

        const ridgeBeam = makeMesh('turret_roof_ridge', bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW + 0.10 * S, 0.11 * S, 0.12 * S, 0.025 * S, 2, 2.5)), matBrass);
        ridgeBeam.position.set(0, L.canopyBaseY + L.canopyPitchH + 0.02 * S, L.canopyCenterZ);
        turretYaw.add(ridgeBeam);

        const mantletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.50 * S, 0.075 * S, 0.022 * S, 2, 2.45));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const shield = markNamedPart(makeMesh(`turret_mantlet_${tag}`, mantletGeo, matRoof));
            shield.position.set(sgn * 0.36 * S, L.deckH + 0.27 * S, 0.26 * S);
            shield.rotation.y = sgn * 0.24;
            turretYaw.add(shield);
            mountSurfaceDecal(`mantlet_crest_${tag}`, shield, matHeraldry, [0.22 * S, 0.26 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: turretYaw });
        }
        mantletGeo.dispose();
    }

    // ---- 3. Elevating Ballista Stock & Torsion Bow (Zeroed barrel_pitch_pivot, X-Pitch) ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, L.trunnionLocalZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-32, 10] }
    }));

    const stockMain = markNamedPart(makeMesh('ballista_stock_main', bakeConvexEdgeHighlight(makeRoundedBox(L.stockW, L.stockH, L.stockLen, 0.028 * S, 2, 2.5)), matWood));
    stockMain.position.set(0, 0, 0.08 * S);
    barrelPitch.add(stockMain);

    const railGeo = makeRoundedBox(0.052 * S, 0.075 * S, L.stockLen - 0.14 * S, 0.012 * S, 1, 2.55);
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`ballista_guide_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matIron);
        rail.position.set(sgn * (L.stockW * 0.36), L.stockH * 0.5 + 0.025 * S, 0.08 * S);
        barrelPitch.add(rail);
    }
    railGeo.dispose();

    const frontProw = markNamedPart(makeMesh('ballista_front_prow', bakeConvexEdgeHighlight(makeRoundedBox(L.torsionX * 2.55, 0.22 * S, 0.30 * S, 0.035 * S, 2, 2.45)), matDarkWood));
    frontProw.position.set(0, 0, L.torsionZ);
    barrelPitch.add(frontProw);

    const triggerBox = makeMesh('ballista_trigger_housing', makeRoundedBox(L.stockW + 0.05 * S, 0.20 * S, 0.28 * S, 0.025 * S, 2, 2.5), matIron);
    triggerBox.position.set(0, 0.03 * S, -0.56 * S);
    barrelPitch.add(triggerBox);

    const sightRingGeo = new THREE.TorusGeometry(0.11 * S, 0.020 * S, 8, 16);
    const sightRing = makeMesh('ballista_sight_ring', sightRingGeo, matBrass);
    sightRing.position.set(0, 0.23 * S, L.torsionZ + 0.12 * S);
    barrelPitch.add(sightRing);
    sightRingGeo.dispose();

    // Elevation Arc Quadrants under Stock
    const arcGeo = makeBeveledExtrude([[0, 0], [0.22 * S, 0], [0.16 * S, -0.22 * S], [0.02 * S, -0.26 * S]], 0.036 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const arc = makeMesh(`elevation_arc_${sgn > 0 ? 'l' : 'r'}`, arcGeo, matBrass);
        arc.position.set(sgn * (L.stockW * 0.48), -L.stockH * 0.35, -0.14 * S);
        barrelPitch.add(arc);
    }
    arcGeo.dispose();

    // Twin Vertical Torsion Skein Drums & Swept Composite Bow Arms
    const torsionCoreGeo = makeLatheProfile([
        [0, -L.torsionH * 0.48], [L.rTorsion, -L.torsionH * 0.48],
        [L.rTorsion * 0.90, -L.torsionH * 0.25], [L.rTorsion * 0.96, 0],
        [L.rTorsion * 0.90, L.torsionH * 0.25], [L.rTorsion, L.torsionH * 0.48],
        [0, L.torsionH * 0.48]
    ], 12);
    const torsionCapGeo = makeLatheProfile([[0, 0], [L.rTorsion * 1.18, 0], [L.rTorsion * 1.18, 0.055 * S], [L.rTorsion * 0.85, 0.08 * S], [0, 0.08 * S]], 12);
    const stanchionGeo = makeRoundedBox(0.055 * S, L.torsionH + 0.08 * S, 0.075 * S, 0.012 * S, 1, 2.5);
    const nockGeo = makeRoundedBox(0.11 * S, 0.11 * S, 0.11 * S, 0.028 * S, 2, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const drum = markNamedPart(makeMesh(`torsion_drum_${tag}`, torsionCoreGeo, matRope));
        drum.position.set(sgn * L.torsionX, 0.02 * S, L.torsionZ);
        barrelPitch.add(drum);

        const capTop = makeMesh(`torsion_cap_top_${tag}`, torsionCapGeo, matBrass);
        capTop.position.set(sgn * L.torsionX, 0.02 * S + L.torsionH * 0.46, L.torsionZ);
        const capBot = makeMesh(`torsion_cap_bot_${tag}`, torsionCapGeo, matBrass);
        capBot.rotation.x = Math.PI;
        capBot.position.set(sgn * L.torsionX, 0.02 * S - L.torsionH * 0.46, L.torsionZ);
        barrelPitch.add(capTop, capBot);

        const stanchion = makeMesh(`torsion_stanchion_${tag}`, stanchionGeo, matIron);
        stanchion.position.set(sgn * (L.torsionX + L.rTorsion * 1.05), 0.02 * S, L.torsionZ);
        barrelPitch.add(stanchion);

        const tipX = sgn * L.bowHalfSpan;
        const tipZ = L.torsionZ - 0.34 * S;
        const armPts = [
            [sgn * (L.torsionX - 0.02 * S), 0.03 * S, L.torsionZ],
            [sgn * (L.torsionX + (L.bowHalfSpan - L.torsionX) * 0.42), 0.04 * S, L.torsionZ - 0.04 * S],
            [sgn * (L.torsionX + (L.bowHalfSpan - L.torsionX) * 0.78), 0.05 * S, L.torsionZ - 0.16 * S],
            [tipX, 0.06 * S, tipZ]
        ];
        const armGeo = makeTaperedTube(armPts, [0.068 * S, 0.058 * S, 0.046 * S, 0.032 * S], 14, 8, { profile: 'rect', aspect: 1.35, normalHint: [0, 1, 0] });
        barrelPitch.add(markNamedPart(makeMesh(`bow_arm_${tag}`, armGeo, matWood)));

        const nock = makeMesh(`bow_nock_${tag}`, nockGeo, matBrass);
        nock.position.set(tipX, 0.06 * S, tipZ);
        barrelPitch.add(nock);

        makeStrutBetween(`bowstring_${tag}`, [tipX, 0.06 * S, tipZ], [sgn * 0.04 * S, 0.09 * S, -0.44 * S], 0.016 * S, matRope, { parent: barrelPitch, embed: 0.02 * S });
    }
    torsionCoreGeo.dispose(); torsionCapGeo.dispose(); stanchionGeo.dispose(); nockGeo.dispose();

    // ---- 4. Prismatic Recoil Carriage & Heavy Siege Bolt (recoil_pivot, -Z slide) ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0.08 * S, 0], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, slideAxis: [0, 0, -1]
    }));

    const carriage = markNamedPart(makeMesh('bolt_carriage', makeRoundedBox(0.18 * S, 0.095 * S, 0.24 * S, 0.018 * S, 2, 2.5), matIron));
    carriage.position.set(0, 0.01 * S, -0.34 * S);
    recoilPivot.add(carriage);

    const boltShaftGeo = makeLatheProfile([
        [0, -0.46 * S], [L.rBolt * 0.85, -0.46 * S],
        [L.rBolt, -0.32 * S], [L.rBolt, 0.84 * S],
        [0, 0.84 * S]
    ], 10);
    boltShaftGeo.rotateX(Math.PI * 0.5);
    const boltShaft = markNamedPart(makeMesh('siege_bolt_shaft', boltShaftGeo, matDarkWood));
    boltShaft.position.set(0, 0.05 * S, 0);
    recoilPivot.add(boltShaft);

    const boltHeadGeo = makeDiamondBlade(0.38 * S, 0.11 * S, 0.14 * S, 0.065 * S, 0.72);
    boltHeadGeo.rotateX(Math.PI * 0.5);
    const boltHead = markNamedPart(makeMesh('siege_bolt_head', boltHeadGeo, matSteel));
    boltHead.position.set(0, 0.05 * S, 0.80 * S);
    recoilPivot.add(boltHead);

    const runeCollarGeo = makeLatheProfile([[0, -0.04 * S], [L.rBolt * 1.48, -0.04 * S], [L.rBolt * 1.48, 0.04 * S], [0, 0.04 * S]], 10);
    runeCollarGeo.rotateX(Math.PI * 0.5);
    const runeCollar = makeMesh('bolt_rune_collar', runeCollarGeo, matGlow, false);
    runeCollar.position.set(0, 0.05 * S, 0.78 * S);
    recoilPivot.add(runeCollar);

    const fletchGeo = makeRoundedBox(0.14 * S, 0.018 * S, 0.22 * S, 0.005 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const ang = f * (Math.PI * 2 / 3) + Math.PI / 6;
        const vane = makeMesh(`siege_bolt_fletch_${f + 1}`, fletchGeo, matFletch);
        vane.position.set(Math.cos(ang) * 0.065 * S, 0.05 * S + Math.sin(ang) * 0.065 * S, -0.32 * S);
        vane.rotation.z = ang;
        recoilPivot.add(vane);
    }
    fletchGeo.dispose();

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0.05 * S, 1.18 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('roof_mount', turretYaw, [0, hasShieldCanopy ? L.canopyBaseY + L.canopyPitchH + 0.09 * S : L.trunnionLocalY + 0.34 * S, hasShieldCanopy ? L.canopyCenterZ : 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider([plinthLower, plinthUpper, baseDrum], { name: 'col_turret_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYaw, { name: 'col_turret_head', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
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