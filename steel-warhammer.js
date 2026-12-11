// Asset: steel_warhammer | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Dwarf-forged two-handed steel warhammer with chamfered ram, curved war-pick beak, lantern ember crown, and skinned pommel tassel.

export const meta = {
    id: 'steel_warhammer',
    name: 'Steel Warhammer',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'warhammer', 'hammer', 'steel', 'dwarf', 'blacksmith', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.72, min: 0.52, max: 0.92, step: 0.08 },
        headMass: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.24, step: 0.06 },
        hasBackBeak: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forge-Lord Warhammer', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.72, headMass: 1.0, hasBackBeak: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ironclad One-Hand Maul', values: { rarity: 'rare', accentColor: '', shaftLength: 0.52, headMass: 0.82, hasBackBeak: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Siege Breaker', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.92, headMass: 1.24, hasBackBeak: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember-Rune Nightmaul', values: { rarity: 'epic', accentColor: '#FF6B00', shaftLength: 0.76, headMass: 1.06, hasBackBeak: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Runic Twin-Face Maul', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 0.68, headMass: 1.18, hasBackBeak: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['dwarf_forge_warrior', 'ironbound_tower_shield', 'blacksmith_anvil_station', 'runic_battle_axe'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.52, 0.92, 0.72);
    const headMass = clamp(options.headMass, 0.82, 1.24, 1.0);
    const hasBackBeak = options.hasBackBeak !== undefined ? Boolean(options.hasBackBeak) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, headMass, hasBackBeak, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { steel: '#BAC6D2', iron: '#3A424D', brass: '#9AA4B0', wood: '#6E4726', grip: '#4A3120', tassel: '#2F6FD6', glow: '#38B6FF' },
        epic: { steel: '#B2C0D0', iron: '#313644', brass: '#8D74B2', wood: '#5A3A28', grip: '#3A2634', tassel: '#8E44AD', glow: '#FF6B00' },
        legendary: { steel: '#C8D3DE', iron: '#3A414A', brass: '#D4A24C', wood: '#724927', grip: '#523420', tassel: '#C93B4B', glow: '#FF6B00' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hm = headMass;
    const L = strictLayout({
        S,
        gripLen: 0.28 * S,
        rGrip: 0.026 * S,
        shaftLen: shaftLength * S,
        rShaft: 0.024 * S,
        headThickX: 0.132 * hm * S,
        headH: 0.168 * hm * S,
        headCoreD: 0.165 * hm * S,
        strikeReachZ: 0.195 * hm * S,
        strikeFaceW: 0.146 * hm * S,
        strikeFaceH: 0.184 * hm * S,
        beakReachZ: 0.255 * hm * S,
        beakDropY: 0.095 * hm * S,
        crownH: 0.115 * hm * S,
        spikeH: 0.135 * hm * S,
        rRivet: 0.0095 * S,
        rGem: 0.032 * hm * S
    });

    const matSteel = makeMat('mat_wh_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matIron = makeMat('mat_wh_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matBrass = makeMat('mat_wh_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_wh_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_wh_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_wh_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_wh_ember', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wh_steel) matByName.mat_wh_steel.color.set(p.steel);
        if (matByName.mat_wh_iron) matByName.mat_wh_iron.color.set(p.iron);
        if (matByName.mat_wh_brass) matByName.mat_wh_brass.color.set(p.brass);
        if (matByName.mat_wh_wood) matByName.mat_wh_wood.color.set(p.wood);
        if (matByName.mat_wh_grip) matByName.mat_wh_grip.color.set(p.grip);
        if (matByName.mat_wh_tassel) matByName.mat_wh_tassel.color.set(p.tassel);
        if (matByName.mat_wh_ember) {
            matByName.mat_wh_ember.color.set(g);
            setDayEmissive(matByName.mat_wh_ember, g, 0.32);
            setNightEmissive(matByName.mat_wh_ember, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matEmber }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const shaftStartY = gripRes.topY - 0.022 * S;
    const headCenterY = shaftStartY + L.shaftLen;
    const shaftTopY = headCenterY + L.headH * 0.42;
    const shaftH = shaftTopY - shaftStartY;

    const shaftGeo = makeLatheProfile([
        [0, 0],
        [L.rShaft * 0.92, 0.008 * S],
        [L.rShaft * 0.96, shaftH * 0.18],
        [L.rShaft * 1.04, shaftH * 0.55],
        [L.rShaft * 1.18, shaftH * 0.84],
        [L.rShaft * 1.24, shaftH * 0.96],
        [0, shaftH]
    ], 10);
    const shaftMesh = markNamedPart(makeMesh('warhammer_haft_wood', shaftGeo, matWood));
    shaftMesh.position.set(0, shaftStartY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const bandYPositions = [gripRes.topY + 0.018 * S, shaftStartY + L.shaftLen * 0.48];
    for (const [idx, by] of bandYPositions.entries()) {
        const rBand = L.rShaft * (idx === 0 ? 1.18 : 1.24);
        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.024 * S],
            [rBand * 0.92, -0.022 * S],
            [rBand * 1.12, -0.012 * S],
            [rBand * 1.06, 0],
            [rBand * 1.12, 0.012 * S],
            [rBand * 0.92, 0.022 * S],
            [0, 0.024 * S]
        ], 12), 0.12);
        const band = makeMesh(`haft_collar_band_${idx + 1}`, bandGeo, idx === 0 ? matBrass : matIron);
        band.position.set(0, by, 0);
        animGroup.add(band);
        bandGeo.dispose();
    }

    const langetLen = L.shaftLen * 0.42;
    const langetTopY = headCenterY - L.headH * 0.44;
    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, langetLen, 0.028 * S, 0.004 * S, 2, 2.4), 0.12);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const langet = markNamedPart(makeMesh(`haft_langet_${sx > 0 ? 'l' : 'r'}`, langetGeo, matIron));
        langet.position.set(sx * (L.rShaft * 1.06), langetTopY - langetLen * 0.45, 0);
        animGroup.add(langet);
        for (let i = 0; i < 3; i++) {
            const ry = langetTopY - langetLen * (0.18 + i * 0.30);
            const riv = makeMesh(`langet_rivet_${sx > 0 ? 'l' : 'r'}_${i + 1}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.rShaft * 1.06 + 0.008 * S), ry, 0);
            animGroup.add(riv);
        }
    }
    langetGeo.dispose();

    const neckCollarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.headCoreD * 0.44, 0.026 * S],
        [-L.rShaft * 1.68, -0.036 * S],
        [L.rShaft * 1.68, -0.036 * S],
        [L.headCoreD * 0.44, 0.026 * S]
    ], L.headThickX * 0.86, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const neckCollar = markNamedPart(makeMesh('warhammer_neck_collar', neckCollarGeo, matBrass));
    neckCollar.position.set(0, headCenterY - L.headH * 0.54, 0);
    animGroup.add(neckCollar);
    neckCollarGeo.dispose();

    const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX, L.headH, L.headCoreD, 0.018 * S, 2, 2.45), 0.15);
    const hubMesh = markNamedPart(makeMesh('warhammer_head_hub', hubGeo, matIron));
    hubMesh.position.set(0, headCenterY, 0);
    animGroup.add(hubMesh);
    hubGeo.dispose();

    const cheekDecalMat = makeCanvasDecal('mat_wh_rune_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.moveTo(w * 0.28, h * 0.36);
        ctx2d.lineTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.72, h * 0.36);
        ctx2d.moveTo(w * 0.32, h * 0.62);
        ctx2d.lineTo(w * 0.5, h * 0.46);
        ctx2d.lineTo(w * 0.68, h * 0.62);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, roughness: 0.28, metalness: 0.30,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const cheekDepth = 0.022 * S;
    const cheekH = L.headH * 0.72;
    const cheekD = L.headCoreD * 0.74;
    for (const sx of [-1, 1]) {
        const faceName = sx > 0 ? '+x' : '-x';
        const cheekGeo = bakeConvexEdgeHighlight(makeRecessedPanel(cheekDepth, cheekH, cheekD, 0.016 * S, 0.008 * S, 0.004 * S, { upAxis: faceName }), 0.12);
        const cheek = markNamedPart(makeMesh(`warhammer_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matBrass));
        cheek.position.set(sx * (L.headThickX * 0.5 + 0.005 * S), headCenterY, 0);
        animGroup.add(cheek);
        cheekGeo.dispose();

        mountSurfaceDecal(`warhammer_rune_${sx > 0 ? 'l' : 'r'}`, cheek, cheekDecalMat, [cheekD * 0.68, cheekH * 0.68], {
            face: faceName, insideRecess: true, recessDepth: 0.008 * S, surfaceOffset: 0.004 * S, parent: animGroup
        });
    }

    const neckBridgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.headCoreD * 0.38, -L.headH * 0.36],
        [L.strikeReachZ * 0.68, -L.strikeFaceH * 0.44],
        [L.strikeReachZ * 0.68, L.strikeFaceH * 0.44],
        [L.headCoreD * 0.38, L.headH * 0.36]
    ], L.headThickX * 0.84, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.15);
    const neckBridge = markNamedPart(makeMesh('warhammer_strike_neck', neckBridgeGeo, matSteel));
    neckBridge.position.set(0, headCenterY, 0);
    animGroup.add(neckBridge);
    neckBridgeGeo.dispose();

    const strikeCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.strikeFaceW * 0.94, L.strikeFaceH * 0.94, 0.032 * hm * S, 0.010 * S, 2, 2.4), 0.14);
    const strikeCollar = markNamedPart(makeMesh('warhammer_strike_collar', strikeCollarGeo, matBrass));
    strikeCollar.position.set(0, headCenterY, L.strikeReachZ * 0.58);
    animGroup.add(strikeCollar);
    strikeCollarGeo.dispose();

    const ramDepth = 0.088 * hm * S;
    const ramZ = L.strikeReachZ * 0.78;
    const strikeRamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.strikeFaceW, L.strikeFaceH, ramDepth, 0.020 * S, 2, 2.45), 0.18);
    const strikeRam = markNamedPart(makeMesh('warhammer_strike_ram', strikeRamGeo, matSteel));
    strikeRam.position.set(0, headCenterY, ramZ);
    animGroup.add(strikeRam);
    strikeRamGeo.dispose();

    const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.024 * hm * S, 0.034 * hm * S, 4)), 0.18);
    studGeo.rotateX(Math.PI * 0.5);
    const strikeFrontZ = ramZ + ramDepth * 0.5;
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const stud = makeMesh(`strike_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, studGeo, matSteel);
            stud.position.set(sx * (L.strikeFaceW * 0.24), headCenterY + sy * (L.strikeFaceH * 0.25), strikeFrontZ + 0.008 * hm * S);
            animGroup.add(stud);

            const collarRiv = makeMesh(`strike_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matSteel);
            collarRiv.position.set(sx * (L.strikeFaceW * 0.47), headCenterY + sy * (L.strikeFaceH * 0.28), L.strikeReachZ * 0.58);
            animGroup.add(collarRiv);
        }
    }
    studGeo.dispose();

    if (hasBackBeak) {
        const beakCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 0.82, L.headH * 0.76, 0.034 * hm * S, 0.010 * S, 2, 2.4), 0.14);
        const beakCollar = markNamedPart(makeMesh('warhammer_beak_collar', beakCollarGeo, matBrass));
        beakCollar.position.set(0, headCenterY, -L.headCoreD * 0.48);
        animGroup.add(beakCollar);
        beakCollarGeo.dispose();

        const beakGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-L.headCoreD * 0.42, L.headH * 0.34],
            [-L.beakReachZ * 0.58, L.headH * 0.28],
            [-L.beakReachZ * 0.88, L.headH * 0.04],
            [-L.beakReachZ, -L.beakDropY],
            [-L.beakReachZ * 0.74, -L.headH * 0.16],
            [-L.headCoreD * 0.42, -L.headH * 0.32]
        ], L.headThickX * 0.56, 0.014 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.18);
        const beakMesh = markNamedPart(makeMesh('warhammer_warpick_beak', beakGeo, matSteel));
        beakMesh.position.set(0, headCenterY, 0);
        animGroup.add(beakMesh);
        beakGeo.dispose();

        const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-L.headCoreD * 0.46, L.headH * 0.20],
            [-L.beakReachZ * 0.62, L.headH * 0.12],
            [-L.beakReachZ * 0.54, -L.headH * 0.14],
            [-L.headCoreD * 0.46, -L.headH * 0.18]
        ], 0.018 * hm * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
        for (const sx of [-1, 1]) {
            const gusset = makeMesh(`beak_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matIron);
            gusset.position.set(sx * (L.headThickX * 0.28), headCenterY, 0);
            animGroup.add(gusset);
            const bRiv = makeMesh(`beak_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matSteel);
            bRiv.position.set(sx * (L.headThickX * 0.42), headCenterY, -L.headCoreD * 0.48);
            animGroup.add(bRiv);
        }
        gussetGeo.dispose();
    } else {
        const rearCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.strikeFaceW * 0.88, L.strikeFaceH * 0.88, 0.072 * hm * S, 0.018 * S, 2, 2.45), 0.16);
        const rearCap = markNamedPart(makeMesh('warhammer_rear_maul_cap', rearCapGeo, matSteel));
        rearCap.position.set(0, headCenterY, -(L.headCoreD * 0.5 + 0.024 * hm * S));
        animGroup.add(rearCap);
        rearCapGeo.dispose();

        const rearBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.044 * hm * S, 0.004 * S],
            [0.036 * hm * S, 0.022 * hm * S],
            [0.018 * hm * S, 0.034 * hm * S],
            [0, 0.038 * hm * S]
        ], 10), 0.14);
        rearBossGeo.rotateX(-Math.PI * 0.5);
        const rearBoss = markNamedPart(makeMesh('warhammer_rear_boss', rearBossGeo, matBrass));
        rearBoss.position.set(0, headCenterY, -(L.headCoreD * 0.5 + 0.056 * hm * S));
        animGroup.add(rearBoss);
        rearBossGeo.dispose();
    }
    rivetGeo.dispose();

    const crownBaseY = headCenterY + L.headH * 0.5 - 0.008 * S;
    const crownPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 0.86, 0.036 * hm * S, L.headCoreD * 0.78, 0.010 * S, 2, 2.4), 0.14);
    const crownPlinth = markNamedPart(makeMesh('warhammer_crown_plinth', crownPlinthGeo, matBrass));
    crownPlinth.position.set(0, crownBaseY + 0.014 * hm * S, 0);
    animGroup.add(crownPlinth);
    crownPlinthGeo.dispose();

    const archSpanH = L.crownH;
    const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * hm * S, 0],
        [0.022 * hm * S, 0],
        [0.026 * hm * S, archSpanH * 0.52],
        [0.016 * hm * S, archSpanH],
        [-0.016 * hm * S, archSpanH],
        [-0.026 * hm * S, archSpanH * 0.52]
    ], 0.018 * hm * S, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    for (const sx of [-1, 1]) {
        const strut = makeMesh(`crown_arch_${sx > 0 ? 'l' : 'r'}`, archGeo, matBrass);
        strut.position.set(sx * (L.headThickX * 0.34), crownBaseY + 0.022 * hm * S, 0);
        animGroup.add(strut);
    }
    archGeo.dispose();

    const crownCapY = crownBaseY + 0.022 * hm * S + archSpanH;
    const crownCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 0.76, 0.028 * hm * S, 0.068 * hm * S, 0.008 * S, 2, 2.4), 0.14);
    const crownCap = markNamedPart(makeMesh('warhammer_crown_cap', crownCapGeo, matIron));
    crownCap.position.set(0, crownCapY, 0);
    animGroup.add(crownCap);
    crownCapGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, crownBaseY + 0.022 * hm * S + archSpanH * 0.5, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), 0.16);
    corePivot.add(makeMesh('warhammer_ember_core', gemGeo, matEmber, false));
    gemGeo.dispose();

    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.034 * hm * S, L.spikeH, 4)), 0.20);
    const spikeMesh = markNamedPart(makeMesh('warhammer_crown_spike', spikeGeo, matSteel));
    spikeMesh.position.set(0, crownCapY + L.spikeH * 0.48, 0);
    animGroup.add(spikeMesh);
    spikeGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    const pommelRing = makeMesh('warhammer_pommel_ring', ringGeo, matBrass);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.011 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.017 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('warhammer_tassel', [
        [0, 0, 0],
        [0.007 * S, -0.068 * S, -0.010 * S],
        [0.013 * S, -0.140 * S, -0.016 * S]
    ], [0.015 * S, 0.022 * S, 0.007 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    const tipTopY = crownCapY + L.spikeH * 0.98;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, shaftStartY + L.shaftLen * 0.42, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipTopY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_impact'] });

    addAutoCollider([shaftMesh, gripRes.group], { name: 'col_warhammer_haft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider([hubMesh, strikeRam, spikeMesh], { name: 'col_warhammer_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}