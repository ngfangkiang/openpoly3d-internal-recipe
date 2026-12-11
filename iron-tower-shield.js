// Asset: iron_tower_shield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky hero forged-iron tower shield with recessed armor bay, heraldic escutcheon, central rune boss, and full rear grip/strap harness.

export const meta = {
    id: 'iron_tower_shield',
    name: 'Iron Tower Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'heavy_defense', 'energy_core'],
    sceneTags: ['weapon', 'shield', 'tower_shield', 'iron', 'knight', 'paladin', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldHeight: { type: 'number', group: 'proportion', default: 1.14, min: 0.94, max: 1.34, step: 0.08 },
        shieldWidth: { type: 'number', group: 'proportion', default: 0.56, min: 0.46, max: 0.66, step: 0.04 },
        hasRamSpikes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Bastion Iron Tower', values: { rarity: 'rare', accentColor: '', shieldHeight: 1.14, shieldWidth: 0.56, hasRamSpikes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Militia Pavise', values: { rarity: 'common', accentColor: '', shieldHeight: 0.94, shieldWidth: 0.46, hasRamSpikes: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Fortress Greatshield', values: { rarity: 'legendary', accentColor: '', shieldHeight: 1.34, shieldWidth: 0.66, hasRamSpikes: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Runeforged Aegis', values: { rarity: 'epic', accentColor: '#00E5FF', shieldHeight: 1.18, shieldWidth: 0.56, hasRamSpikes: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Royal Bulwark', values: { rarity: 'legendary', accentColor: '#FF9E2C', shieldHeight: 1.06, shieldWidth: 0.64, hasRamSpikes: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['iron_tower_halberd', 'paladin_war_hammer', 'fortress_knight_helm', 'iron_bound_supply_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldHeight = clamp(options.shieldHeight, 0.94, 1.34, 1.14);
    const shieldWidth = clamp(options.shieldWidth, 0.46, 0.66, 0.56);
    const hasRamSpikes = options.hasRamSpikes !== undefined ? Boolean(options.hasRamSpikes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldHeight, shieldWidth, hasRamSpikes, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { iron: '#4A515C', steel: '#8B95A3', trim: '#6B727D', wood: '#6E4726', leather: '#523420', crestBg: '#2F3640', glow: '#FF9E2C' },
        rare: { iron: '#3E4652', steel: '#B4C0CE', trim: '#C89B48', wood: '#744B28', leather: '#5A3A22', crestBg: '#283852', glow: '#38B6FF' },
        epic: { iron: '#35394A', steel: '#AEB6CC', trim: '#9B7BD4', wood: '#583A28', leather: '#442C36', crestBg: '#32264A', glow: '#A371F7' },
        legendary: { iron: '#3A414A', steel: '#D0DCE8', trim: '#D8A648', wood: '#6E4726', leather: '#6A2E2A', crestBg: '#5C222B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        h: shieldHeight * S,
        w: shieldWidth * S,
        halfH: shieldHeight * 0.5 * S,
        halfW: shieldWidth * 0.5 * S,
        woodZ: 0.060 * S,
        woodThick: 0.028 * S,
        coreZ: 0.094 * S,
        coreThick: 0.044 * S,
        recessZ: 0.126 * S,
        recessThick: 0.028 * S,
        recessDepth: 0.012 * S,
        bossY: 0.08 * S,
        rBoss: 0.105 * S,
        gripLen: 0.21 * S,
        rGrip: 0.021 * S,
        armPadX: 0.085 * S,
        armPadY: 0.03 * S,
        frontZ: 0.140 * S,
        hasRamSpikes
    });

    const matIron = makeMat('mat_shield_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_shield_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_shield_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_shield_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matLeather = makeMat('mat_shield_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.78, metalness: 0.04, microKind: 'leather'
    });
    const matDark = makeMat('mat_shield_slit', 'metal_hardware', {
        color: '#1C2026', roughness: 0.44, metalness: 0.46, hdrMetalness: 0.72
    });
    const matCore = makeMat('mat_shield_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shield_iron) matByName.mat_shield_iron.color.set(p.iron);
        if (matByName.mat_shield_steel) matByName.mat_shield_steel.color.set(p.steel);
        if (matByName.mat_shield_trim) matByName.mat_shield_trim.color.set(p.trim);
        if (matByName.mat_shield_wood) matByName.mat_shield_wood.color.set(p.wood);
        if (matByName.mat_shield_leather) matByName.mat_shield_leather.color.set(p.leather);
        if (matByName.mat_shield_core) {
            matByName.mat_shield_core.color.set(g);
            setDayEmissive(matByName.mat_shield_core, g, 0.30);
            setNightEmissive(matByName.mat_shield_core, g, 1.55);
        }
    });

    const shieldPts = [
        [-L.halfW * 0.72, -L.halfH],
        [L.halfW * 0.72, -L.halfH],
        [L.halfW * 0.92, -L.halfH * 0.72],
        [L.halfW * 0.96, 0.0],
        [L.halfW, L.halfH * 0.74],
        [L.halfW * 0.84, L.halfH * 0.96],
        [0, L.halfH * 1.03],
        [-L.halfW * 0.84, L.halfH * 0.96],
        [-L.halfW, L.halfH * 0.74],
        [-L.halfW * 0.96, 0.0],
        [-L.halfW * 0.92, -L.halfH * 0.72]
    ];

    const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, L.coreThick, 0.012 * S, {
        axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2
    }), 0.14);
    const bodyMesh = markNamedPart(makeMesh('shield_iron_body', bodyGeo, matIron));
    bodyMesh.position.set(0, 0, L.coreZ);
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    const woodPts = shieldPts.map(([px, py]) => [px * 0.86, py * 0.88]);
    const woodGeo = makeBeveledExtrude(woodPts, L.woodThick, 0.006 * S, {
        axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
    });
    const woodMesh = markNamedPart(makeMesh('shield_wood_backing', woodGeo, matWood));
    woodMesh.position.set(0, 0, L.woodZ);
    animGroup.add(woodMesh);
    woodGeo.dispose();

    const recessW = L.w * 0.78;
    const recessH = L.h * 0.76;
    const recessGeo = bakeConvexEdgeHighlight(makeRecessedPanel(recessW, recessH, L.recessThick, 0.048 * S, L.recessDepth, 0.008 * S, {
        face: '+z', omitBack: false
    }), 0.12);
    const recessMesh = markNamedPart(makeMesh('shield_front_armor_bay', recessGeo, matSteel));
    recessMesh.position.set(0, -0.02 * S, L.recessZ);
    animGroup.add(recessMesh);
    recessGeo.dispose();

    for (const [idx, by] of [L.halfH * 0.44, -L.halfH * 0.44].entries()) {
        const bandW = idx === 0 ? L.w * 0.94 : L.w * 0.86;
        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(bandW, 0.062 * S, 0.014 * S, 0.006 * S, 2, 2.4));
        const band = makeMesh(`shield_front_band_${idx === 0 ? 'top' : 'bot'}`, bandGeo, matIron);
        band.position.set(0, by, L.frontZ - 0.002 * S);
        animGroup.add(band);
        bandGeo.dispose();
    }

    const spineTopH = L.halfH * 0.42;
    const spineTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, spineTopH, 0.018 * S, 0.008 * S, 2, 2.4));
    const spineTop = makeMesh('shield_spine_upper', spineTopGeo, matSteel);
    spineTop.position.set(0, L.bossY + L.rBoss + spineTopH * 0.44, L.frontZ + 0.002 * S);
    animGroup.add(spineTop);
    spineTopGeo.dispose();

    const spineBotH = L.halfH * 0.24;
    const spineBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, spineBotH, 0.018 * S, 0.008 * S, 2, 2.4));
    const spineBot = makeMesh('shield_spine_lower', spineBotGeo, matSteel);
    spineBot.position.set(0, -L.halfH * 0.72, L.frontZ + 0.002 * S);
    animGroup.add(spineBot);
    spineBotGeo.dispose();

    const browPts = [
        [-L.halfW * 0.86, 0], [L.halfW * 0.86, 0],
        [L.halfW * 0.76, 0.072 * S], [0, 0.115 * S], [-L.halfW * 0.76, 0.072 * S]
    ];
    const browGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(browPts, 0.056 * S, 0.010 * S, {
        axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
    }), 0.14);
    const browMesh = markNamedPart(makeMesh('shield_top_brow', browGeo, matSteel));
    browMesh.position.set(0, L.halfH * 0.90, L.coreZ + 0.008 * S);
    animGroup.add(browMesh);
    browGeo.dispose();

    const slitFrameGeo = makeRecessedPanel(L.w * 0.36, 0.064 * S, 0.022 * S, 0.014 * S, 0.012 * S, 0.004 * S, { face: '+z' });
    const slitFrame = makeMesh('shield_visor_slit_frame', slitFrameGeo, matTrim);
    slitFrame.position.set(0, L.halfH * 0.72, L.frontZ + 0.001 * S);
    animGroup.add(slitFrame);
    slitFrameGeo.dispose();

    const slitBackGeo = makeRoundedBox(L.w * 0.30, 0.026 * S, 0.006 * S, 0.002 * S, 2, 2.2);
    const slitBack = makeMesh('shield_visor_slit_core', slitBackGeo, matDark);
    slitBack.position.set(0, L.halfH * 0.72, L.frontZ + 0.003 * S);
    animGroup.add(slitBack);
    slitBackGeo.dispose();

    const shoePts = [
        [-L.halfW * 0.68, -0.055 * S], [L.halfW * 0.68, -0.055 * S],
        [L.halfW * 0.84, 0.045 * S], [-L.halfW * 0.84, 0.045 * S]
    ];
    const shoeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shoePts, 0.058 * S, 0.010 * S, {
        axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
    }), 0.14);
    const shoeMesh = markNamedPart(makeMesh('shield_bottom_shoe', shoeGeo, matSteel));
    shoeMesh.position.set(0, -L.halfH + 0.032 * S, L.coreZ + 0.008 * S);
    animGroup.add(shoeMesh);
    shoeGeo.dispose();

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.h * 0.56, 0.058 * S, 0.010 * S, 2, 2.4));
        const rail = makeMesh(`shield_side_flange_${tag}`, railGeo, matSteel);
        rail.position.set(sx * (L.halfW * 0.96), 0.02 * S, L.coreZ + 0.006 * S);
        animGroup.add(rail);
        railGeo.dispose();

        for (const [sy, vtag, xMul, yPos] of [
            [1, 'top', 0.92, L.halfH * 0.78],
            [-1, 'bot', 0.84, -L.halfH * 0.72]
        ]) {
            const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.11 * S, 0.064 * S, 0.012 * S, 2, 2.4));
            const bumper = makeMesh(`shield_corner_${vtag}_${tag}`, bumperGeo, matTrim);
            bumper.position.set(sx * (L.halfW * xMul), yPos, L.coreZ + 0.008 * S);
            bumper.rotation.z = sx * sy * -0.10;
            animGroup.add(bumper);
            bumperGeo.dispose();
        }
    }

    const bossCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBoss * 1.16, 0], [L.rBoss * 1.18, 0.016 * S],
        [L.rBoss * 0.98, 0.032 * S], [L.rBoss * 0.68, 0.046 * S], [0, 0.046 * S]
    ], 16), 0.14);
    const bossCollar = markNamedPart(makeMesh('shield_boss_collar', bossCollarGeo, matTrim));
    bossCollar.position.set(0, L.bossY, L.frontZ - 0.010 * S);
    bossCollar.rotation.x = Math.PI * 0.5;
    animGroup.add(bossCollar);
    bossCollarGeo.dispose();

    const bossDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBoss * 0.78, 0], [L.rBoss * 0.74, 0.022 * S],
        [L.rBoss * 0.46, 0.048 * S], [0, 0.056 * S]
    ], 12), 0.16);
    const bossDome = markNamedPart(makeMesh('shield_boss_dome', bossDomeGeo, matSteel));
    bossDome.position.set(0, L.bossY, L.frontZ + 0.012 * S);
    bossDome.rotation.x = Math.PI * 0.5;
    animGroup.add(bossDome);
    bossDomeGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bossY, L.frontZ + 0.066 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    corePivot.add(makeMesh('shield_core_gem', gemGeo, matCore, false));
    gemGeo.dispose();

    const escW = L.w * 0.44;
    const escH = L.h * 0.22;
    const escGeo = bakeConvexEdgeHighlight(makeRoundedBox(escW, escH, 0.014 * S, 0.008 * S, 2, 2.3));
    const escMesh = markNamedPart(makeMesh('shield_heraldry_plate', escGeo, matIron));
    escMesh.position.set(0, -L.halfH * 0.34, L.frontZ - 0.004 * S);
    animGroup.add(escMesh);
    escGeo.dispose();

    const heraldryMat = makeCanvasDecal('mat_shield_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg, primaryColor: pal.trim, accentColor: pal.steel
        });
        ctx2d.fillStyle = pal.steel;
        const tw = w * 0.30;
        const th = h * 0.42;
        const tx = (w - tw) * 0.5;
        const ty = h * 0.34;
        ctx2d.fillRect(tx, ty, tw, th);
        const mw = tw / 5;
        for (let i = 0; i < 5; i += 2) {
            ctx2d.fillRect(tx + i * mw, ty - h * 0.09, mw, h * 0.10);
        }
        ctx2d.fillStyle = pal.crestBg;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, ty + th * 0.72, tw * 0.22, Math.PI, 0);
        ctx2d.lineTo(w * 0.5 + tw * 0.22, ty + th);
        ctx2d.lineTo(w * 0.5 - tw * 0.22, ty + th);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
    }, {
        width: 512, height: 512, roughness: 0.34, metalness: 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.28, nightUseAccent: true
    });
    mountSurfaceDecal('shield_heraldry_decal', escMesh, heraldryMat, [escW * 0.84, escH * 0.84], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    const rivetCoords = [
        [-L.halfW * 0.68, L.halfH * 0.44], [L.halfW * 0.68, L.halfH * 0.44],
        [-L.halfW * 0.62, -L.halfH * 0.44], [L.halfW * 0.62, -L.halfH * 0.44],
        [-L.halfW * 0.78, L.halfH * 0.18], [L.halfW * 0.78, L.halfH * 0.18],
        [-L.halfW * 0.78, -L.halfH * 0.16], [L.halfW * 0.78, -L.halfH * 0.16],
        [-L.halfW * 0.46, L.halfH * 0.90], [L.halfW * 0.46, L.halfH * 0.90],
        [-L.halfW * 0.42, -L.halfH + 0.036 * S], [L.halfW * 0.42, -L.halfH + 0.036 * S]
    ];
    for (const [idx, [rx, ry]] of rivetCoords.entries()) {
        const riv = makeMesh(`shield_front_rivet_${idx}`, rivetGeo, matTrim);
        riv.position.set(rx, ry, L.frontZ + 0.005 * S);
        animGroup.add(riv);
    }

    if (L.hasRamSpikes) {
        const gSpikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.020 * S, -0.045 * S], [0.007 * S, -0.105 * S], [0, -0.125 * S]
        ], 10), 0.14);
        for (const sx of [-1, 1]) {
            const gSpike = makeMesh(`shield_ground_spike_${sx > 0 ? 'l' : 'r'}`, gSpikeGeo, matSteel);
            gSpike.position.set(sx * L.halfW * 0.44, -L.halfH - 0.002 * S, L.coreZ + 0.008 * S);
            animGroup.add(gSpike);
        }
        gSpikeGeo.dispose();

        const bStudGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.017 * S, 0], [0.012 * S, 0.024 * S], [0, 0.044 * S]
        ], 8), 0.14);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const stud = makeMesh(`shield_boss_spike_${i}`, bStudGeo, matSteel);
            stud.position.set(Math.cos(ang) * L.rBoss * 1.02, L.bossY + Math.sin(ang) * L.rBoss * 1.02, L.frontZ + 0.004 * S);
            stud.rotation.x = Math.PI * 0.5;
            animGroup.add(stud);
        }
        bStudGeo.dispose();

        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.068 * S, 0.048 * S, 0.010 * S, 2, 2.3));
        for (const sx of [-1, 1]) {
            const merlon = makeMesh(`shield_brow_merlon_${sx > 0 ? 'l' : 'r'}`, merlonGeo, matIron);
            merlon.position.set(sx * L.halfW * 0.52, L.halfH * 1.02, L.coreZ + 0.008 * S);
            animGroup.add(merlon);
        }
        merlonGeo.dispose();
    }

    for (const [idx, rby] of [L.halfH * 0.52, 0.0, -L.halfH * 0.52].entries()) {
        const rBarGeo = makeRoundedBox(L.w * 0.72, 0.048 * S, 0.014 * S, 0.005 * S, 2, 2.3);
        const rBar = makeMesh(`shield_rear_crossbar_${idx}`, rBarGeo, matIron);
        rBar.position.set(0, rby, L.woodZ - L.woodThick * 0.5 - 0.004 * S);
        animGroup.add(rBar);
        rBarGeo.dispose();
    }

    const padGeo = makeRoundedBox(0.14 * S, 0.28 * S, 0.032 * S, 0.014 * S, 2, 2.5);
    const padMesh = markNamedPart(makeMesh('shield_rear_arm_cushion', padGeo, matLeather));
    padMesh.position.set(L.armPadX, L.armPadY, L.woodZ - L.woodThick * 0.5 - 0.012 * S);
    animGroup.add(padMesh);
    padGeo.dispose();

    const gripGeo = makeLatheProfile([
        [0, -L.gripLen * 0.5],
        [L.rGrip * 1.25, -L.gripLen * 0.5],
        [L.rGrip * 1.10, -L.gripLen * 0.36],
        [L.rGrip, 0],
        [L.rGrip * 1.10, L.gripLen * 0.36],
        [L.rGrip * 1.25, L.gripLen * 0.5],
        [0, L.gripLen * 0.5]
    ], 12);
    const gripMesh = markNamedPart(makeMesh('shield_rear_grip_bar', gripGeo, matSteel));
    gripMesh.position.set(0, 0, 0);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(L.rGrip, -L.gripLen * 0.34, L.gripLen * 0.34, {
        turns: 4.5, width: 0.022 * S, thickness: 0.005 * S, embed: 0.002 * S, profile: 'strap'
    });
    const wrapMesh = makeMesh('shield_rear_grip_wrap', wrapGeo, matLeather);
    wrapMesh.position.set(0, 0, 0);
    animGroup.add(wrapMesh);
    wrapGeo.dispose();

    for (const sy of [-1, 1]) {
        const brkGeo = makeRoundedBox(0.044 * S, 0.032 * S, 0.074 * S, 0.006 * S, 2, 2.3);
        const brk = makeMesh(`shield_grip_bracket_${sy > 0 ? 'top' : 'bot'}`, brkGeo, matIron);
        brk.position.set(0, sy * (L.gripLen * 0.44), 0.024 * S);
        animGroup.add(brk);
        brkGeo.dispose();

        const rRiv = makeMesh(`shield_rear_bracket_rivet_${sy > 0 ? 'top' : 'bot'}`, rivetGeo, matTrim);
        rRiv.position.set(0, sy * (L.gripLen * 0.44), -0.012 * S);
        animGroup.add(rRiv);
    }

    const strapAnchorZ = L.woodZ - L.woodThick * 0.5 + 0.008 * S;
    const strapGeo = makeTaperedTube([
        [L.armPadX - 0.058 * S, L.armPadY, strapAnchorZ],
        [L.armPadX - 0.052 * S, L.armPadY, -0.048 * S],
        [L.armPadX, L.armPadY, -0.072 * S],
        [L.armPadX + 0.052 * S, L.armPadY, -0.048 * S],
        [L.armPadX + 0.058 * S, L.armPadY, strapAnchorZ]
    ], 0.022 * S, 16, 8, { profile: 'strap', aspect: 0.28, normalHint: [0, 1, 0] });
    const strapMesh = markNamedPart(makeMesh('shield_rear_forearm_strap', strapGeo, matLeather));
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const buckleGeo = makeRoundedBox(0.034 * S, 0.052 * S, 0.016 * S, 0.005 * S, 2, 2.3);
    const buckleMesh = makeMesh('shield_strap_buckle', buckleGeo, matTrim);
    buckleMesh.position.set(L.armPadX, L.armPadY, -0.074 * S);
    animGroup.add(buckleMesh);
    buckleGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.026 * S, 0.007 * S, 6, 12);
    const slingRing = makeMesh('shield_rear_sling_ring', ringGeo, matTrim);
    slingRing.position.set(-0.08 * S, -L.halfH * 0.52, L.woodZ - L.woodThick * 0.5 - 0.016 * S);
    animGroup.add(slingRing);
    ringGeo.dispose();
    rivetGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, L.bossY, L.frontZ + 0.085 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_shield_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}