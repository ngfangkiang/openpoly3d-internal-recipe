// Asset: steel_round_shield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi chunky steel round shield with domed umbo, core_pivot gem,
// asymmetric 512px heraldic medallion, 3 rim styles, and full -Z grip + forearm strap assembly.

export const meta = {
    id: 'steel_round_shield',
    name: 'Steel Round Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'block_guard', 'energy_core'],
    sceneTags: ['weapon', 'shield', 'round_shield', 'steel', 'knight', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldRadius: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.44, step: 0.04 },
        rimThickness: { type: 'number', group: 'proportion', default: 0.055, min: 0.042, max: 0.072, step: 0.006 },
        rimStyle: { type: 'select', group: 'structure', default: 'riveted_band', options: ['riveted_band', 'spiked_rim', 'fluted_boss'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Steel Shield', values: { rarity: 'epic', accentColor: '', shieldRadius: 0.36, rimThickness: 0.055, rimStyle: 'riveted_band', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Skirmisher Buckler', values: { rarity: 'rare', accentColor: '', shieldRadius: 0.28, rimThickness: 0.042, rimStyle: 'riveted_band', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Aegis Sovereign', values: { rarity: 'legendary', accentColor: '', shieldRadius: 0.44, rimThickness: 0.072, rimStyle: 'fluted_boss', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runeforged Nightguard', values: { rarity: 'epic', accentColor: '#00E5FF', shieldRadius: 0.36, rimThickness: 0.060, rimStyle: 'fluted_boss', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Breaker Spike Shield', values: { rarity: 'legendary', accentColor: '#FF9E2C', shieldRadius: 0.40, rimThickness: 0.060, rimStyle: 'spiked_rim', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'golden_vinyl_ranger', 'iron_battle_axe', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeTaperedTube, makeFaceted, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldRadius = clamp(options.shieldRadius, 0.28, 0.44, 0.36);
    const rimThickness = clamp(options.rimThickness, 0.042, 0.072, 0.055);
    const rimStyle = pick(options.rimStyle, ['riveted_band', 'spiked_rim', 'fluted_boss'], 'riveted_band');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldRadius, rimThickness, rimStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { steel: '#B8C4D0', trim: '#8E99A8', iron: '#3A414A', leather: '#5A3A22', wood: '#7C512E', cloth: '#2F6FD6', glow: '#2F81F7' },
        epic: { steel: '#C4D0DC', trim: '#D4A24C', iron: '#343A44', leather: '#5E3820', wood: '#8A5A32', cloth: '#C93B4B', glow: '#F2A93B' },
        legendary: { steel: '#DCE4EC', trim: '#E0B252', iron: '#2B313B', leather: '#4D2C1A', wood: '#6E4726', cloth: '#8B2635', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rShield = shieldRadius * S;
    const rimT = rimThickness * S;
    const backZ = 0.056 * S;
    const plateThick = 0.034 * S;
    const dishRise = 0.038 * S;
    const bossDepth = 0.076 * S;
    const frontCenterZ = backZ + plateThick + dishRise;
    const bossFrontZ = frontCenterZ + bossDepth;

    const L = strictLayout({
        S,
        rShield,
        rimT,
        backZ,
        plateThick,
        dishRise,
        frontCenterZ,
        rBoss: rShield * 0.28,
        rBossCollar: rShield * 0.34,
        bossDepth,
        bossFrontZ,
        bossTipZ: bossFrontZ + 0.036 * S,
        gripLen: 0.175 * S,
        rGrip: 0.019 * S,
        rPlaque: rShield * 0.165,
        rRivet: 0.0125 * S
    });

    const matSteel = makeMat('mat_shield_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_shield_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_shield_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80
    });
    const matWood = makeMat('mat_shield_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03
    });
    const matLeather = makeMat('mat_shield_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_shield_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_shield_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shield_steel) matByName.mat_shield_steel.color.set(p.steel);
        if (matByName.mat_shield_trim) matByName.mat_shield_trim.color.set(p.trim);
        if (matByName.mat_shield_iron) matByName.mat_shield_iron.color.set(p.iron);
        if (matByName.mat_shield_leather) matByName.mat_shield_leather.color.set(p.leather);
        if (matByName.mat_shield_cloth) matByName.mat_shield_cloth.color.set(p.cloth);
        if (matByName.mat_shield_gem) {
            matByName.mat_shield_gem.color.set(g);
            setDayEmissive(matByName.mat_shield_gem, g, 0.30);
            setNightEmissive(matByName.mat_shield_gem, g, 1.50);
        }
    });

    const evalDomeFrontZ = (r) => {
        const u = clamp(r / L.rShield, 0, 1, 0);
        return L.backZ + L.plateThick + L.dishRise * (1 - u * u * 0.85);
    };

    const segMain = lodSeg(32, 18);
    const bodyProfile = [
        [0, L.backZ + 0.004 * S],
        [L.rShield * 0.45, L.backZ + 0.002 * S],
        [L.rShield * 0.82, L.backZ - 0.004 * S],
        [L.rShield * 0.94, L.backZ - 0.002 * S],
        [L.rShield * 0.96, L.backZ + L.plateThick * 0.65],
        [L.rShield * 0.90, evalDomeFrontZ(L.rShield * 0.90)],
        [L.rShield * 0.72, evalDomeFrontZ(L.rShield * 0.72)],
        [L.rShield * 0.50, evalDomeFrontZ(L.rShield * 0.50)],
        [L.rShield * 0.25, evalDomeFrontZ(L.rShield * 0.25)],
        [0, L.frontCenterZ]
    ];
    const bodyGeo = bakeConvexEdgeHighlight(makeLatheProfile(bodyProfile, segMain), 0.14);
    const shieldBody = markNamedPart(makeMesh('shield_body_steel', bodyGeo, matSteel));
    shieldBody.rotation.x = Math.PI * 0.5;
    animGroup.add(shieldBody);
    bodyGeo.dispose();

    const rRimIn = L.rShield - L.rimT * 0.72;
    const rRimOut = L.rShield + L.rimT * 0.28;
    const rimBackZ = L.backZ - 0.012 * S;
    const rimFrontZ = evalDomeFrontZ(L.rShield * 0.90) + 0.014 * S;
    const rimMidZ = (rimBackZ + rimFrontZ) * 0.5;
    const rimProfile = [
        [rRimIn, rimBackZ + 0.006 * S],
        [rRimOut - 0.008 * S, rimBackZ],
        [rRimOut, rimMidZ - 0.008 * S],
        [rRimOut, rimMidZ + 0.008 * S],
        [rRimOut - 0.008 * S, rimFrontZ],
        [rRimIn, rimFrontZ - 0.004 * S],
        [rRimIn - 0.006 * S, rimMidZ],
        [rRimIn, rimBackZ + 0.006 * S]
    ];
    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile(rimProfile, segMain), 0.16);
    const shieldRim = markNamedPart(makeMesh('shield_rim_ring', rimGeo, matTrim));
    shieldRim.rotation.x = Math.PI * 0.5;
    animGroup.add(shieldRim);
    rimGeo.dispose();

    const backPlateGeo = makeLatheProfile([
        [0, L.backZ - 0.010 * S],
        [L.rShield * 0.74, L.backZ - 0.010 * S],
        [L.rShield * 0.78, L.backZ + 0.004 * S],
        [0, L.backZ + 0.006 * S]
    ], lodSeg(24, 14));
    const backPlate = markNamedPart(makeMesh('shield_inner_backing', backPlateGeo, matIron));
    backPlate.rotation.x = Math.PI * 0.5;
    animGroup.add(backPlate);
    backPlateGeo.dispose();

    const bossProfile = [
        [0, L.frontCenterZ - 0.012 * S],
        [L.rBoss, L.frontCenterZ - 0.012 * S],
        [L.rBoss * 0.96, L.frontCenterZ + L.bossDepth * 0.28],
        [L.rBoss * 0.78, L.frontCenterZ + L.bossDepth * 0.68],
        [L.rBoss * 0.46, L.frontCenterZ + L.bossDepth * 0.94],
        [L.rBoss * 0.24, L.bossFrontZ],
        [0, L.bossFrontZ]
    ];
    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile(bossProfile, lodSeg(24, 14)), 0.16);
    const bossMesh = markNamedPart(makeMesh('shield_boss_dome', bossGeo, matSteel));
    bossMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(bossMesh);
    bossGeo.dispose();

    const collarPts = [];
    const collarSides = 12;
    for (let i = 0; i < collarSides; i++) {
        const a = (i / collarSides) * Math.PI * 2;
        const r = i % 2 === 0 ? L.rBossCollar : L.rBossCollar * 0.93;
        collarPts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(collarPts, 0.022 * S, 0.007 * S, {
        axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.14);
    const bossCollar = markNamedPart(makeMesh('shield_boss_collar', collarGeo, matTrim));
    bossCollar.position.set(0, 0, L.frontCenterZ - 0.006 * S);
    animGroup.add(bossCollar);
    collarGeo.dispose();

    const bandLen = L.rShield - L.rimT * 0.55 - L.rBoss * 0.85;
    const bandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, 0], [0.022 * S, 0], [0.030 * S, bandLen], [-0.030 * S, bandLen]
    ], 0.016 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const band = makeMesh(`shield_front_band_${i}`, bandGeo, matIron);
        const rMid = L.rBoss * 0.82;
        band.position.set(Math.sin(ang) * rMid, Math.cos(ang) * rMid, evalDomeFrontZ(L.rShield * 0.55) + 0.003 * S);
        band.rotation.z = -ang;
        const tilt = Math.atan2(L.dishRise * 0.72, L.rShield);
        band.rotation.x = Math.cos(ang) * tilt;
        band.rotation.y = -Math.sin(ang) * tilt;
        animGroup.add(band);
    }
    bandGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetCount = rimStyle === 'spiked_rim' ? 8 : 12;
    const rRivetRing = L.rShield - L.rimT * 0.24;
    for (let i = 0; i < rivetCount; i++) {
        const a = (i / rivetCount) * Math.PI * 2 + (rimStyle === 'spiked_rim' ? Math.PI / 8 : 0);
        const riv = makeMesh(`rim_rivet_${i}`, rivetGeo, matSteel);
        riv.position.set(Math.cos(a) * rRivetRing, Math.sin(a) * rRivetRing, rimFrontZ + 0.002 * S);
        riv.scale.set(1, 1, 0.65);
        animGroup.add(riv);
    }
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const bRiv = makeMesh(`boss_rivet_${i}`, rivetGeo, matSteel);
        bRiv.position.set(Math.cos(a) * (L.rBossCollar * 0.86), Math.sin(a) * (L.rBossCollar * 0.86), L.frontCenterZ + 0.008 * S);
        bRiv.scale.set(0.82, 0.82, 0.62);
        animGroup.add(bRiv);
    }
    rivetGeo.dispose();

    if (rimStyle === 'riveted_band') {
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, rimFrontZ - rimBackZ + 0.016 * S, 0.009 * S, 2, 2.4));
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5 + Math.PI * 0.25;
            const cl = makeMesh(`rim_clamp_${i}`, clampGeo, matIron);
            cl.position.set(Math.cos(a) * (L.rShield - L.rimT * 0.12), Math.sin(a) * (L.rShield - L.rimT * 0.12), rimMidZ);
            cl.rotation.z = a;
            animGroup.add(cl);
        }
        clampGeo.dispose();
    } else if (rimStyle === 'spiked_rim') {
        const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.014 * S], [0.022 * S, -0.014 * S], [0.020 * S, 0.008 * S],
            [0.011 * S, 0.042 * S], [0.003 * S, 0.068 * S], [0, 0.072 * S]
        ], 6)), 0.16);
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const sp = makeMesh(`rim_spike_${i}`, spikeGeo, matSteel);
            sp.position.set(Math.cos(a) * (rRimOut - 0.006 * S), Math.sin(a) * (rRimOut - 0.006 * S), rimMidZ);
            sp.rotation.z = a - Math.PI * 0.5;
            animGroup.add(sp);
        }
        spikeGeo.dispose();
    } else if (rimStyle === 'fluted_boss') {
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
            const ca = Math.cos(a);
            const sa = Math.sin(a);
            const r0 = L.rBossCollar * 0.90;
            const r1 = L.rShield * 0.62;
            const r2 = L.rShield - L.rimT * 0.62;
            const fluteGeo = bakeConvexEdgeHighlight(makeTaperedTube([
                [ca * r0, sa * r0, evalDomeFrontZ(r0) + 0.008 * S],
                [ca * r1, sa * r1, evalDomeFrontZ(r1) + 0.012 * S],
                [ca * r2, sa * r2, evalDomeFrontZ(r2) + 0.006 * S]
            ], [0.013 * S, 0.016 * S, 0.009 * S], 8, 6, { profile: 'd_trim', normalHint: [0, 0, 1] }), 0.14);
            animGroup.add(makeMesh(`boss_flute_${i}`, fluteGeo, matTrim));
            fluteGeo.dispose();
        }
    }

    const plaqueR = L.rPlaque;
    const plaqueGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S],
        [plaqueR, -0.012 * S],
        [plaqueR * 1.03, 0.006 * S],
        [plaqueR * 0.92, 0.014 * S],
        [0, 0.014 * S]
    ], lodSeg(20, 12)), 0.14);
    const plaqueMesh = markNamedPart(makeMesh('shield_crest_plaque', plaqueGeo, matTrim));
    const plaqueRad = L.rShield * 0.56;
    const plaqueAng = Math.PI * 0.75;
    plaqueMesh.position.set(Math.cos(plaqueAng) * plaqueRad, Math.sin(plaqueAng) * plaqueRad, evalDomeFrontZ(plaqueRad) + 0.006 * S);
    plaqueMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const crestDecalMat = makeCanvasDecal('mat_shield_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.iron, primaryColor: pal.trim, accentColor: glowHex, transparentBg: false
        });
    }, { width: 512, height: 512, roughness: 0.30, metalness: 0.28, clipCircle: true });
    const decalDiam = plaqueR * 1.66;
    mountSurfaceDecal('shield_crest_decal', plaqueMesh, crestDecalMat, [decalDiam, decalDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.bossFrontZ + 0.008 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    const gemMesh = makeMesh('shield_core_gem', gemGeo, matGem, false);
    gemMesh.scale.set(1.0, 1.0, 0.72);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.022 * S, 0.024 * S, 0.004 * S, 2, 2.3));
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5 + Math.PI * 0.25;
        const prong = makeMesh(`boss_prong_${i}`, prongGeo, matTrim);
        prong.position.set(Math.cos(a) * 0.028 * S, Math.sin(a) * 0.028 * S, L.bossFrontZ + 0.003 * S);
        prong.rotation.z = a;
        animGroup.add(prong);
    }
    prongGeo.dispose();

    const gripCoreGeo = makeLatheProfile([
        [0, -L.gripLen * 0.5],
        [L.rGrip * 1.15, -L.gripLen * 0.48],
        [L.rGrip * 0.92, -L.gripLen * 0.28],
        [L.rGrip * 1.06, 0],
        [L.rGrip * 0.92, L.gripLen * 0.28],
        [L.rGrip * 1.15, L.gripLen * 0.48],
        [0, L.gripLen * 0.5]
    ], lodSeg(14, 10));
    const gripCore = markNamedPart(makeMesh('shield_grip_handle', gripCoreGeo, matWood));
    animGroup.add(gripCore);
    gripCoreGeo.dispose();

    const gripWrapGeo = wrapRibbonOnSurface(L.rGrip * 1.04, -L.gripLen * 0.40, L.gripLen * 0.40, {
        turns: 5, samples: 40, thickness: 0.0045 * S, width: 0.018 * S, profile: 'strap'
    });
    animGroup.add(makeMesh('shield_grip_wrap', gripWrapGeo, matLeather));
    gripWrapGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.028 * S, L.backZ + 0.024 * S, 0.006 * S, 2, 2.3));
    for (const sy of [-1, 1]) {
        const brk = makeMesh(`shield_grip_bracket_${sy > 0 ? 'top' : 'bot'}`, bracketGeo, matIron);
        brk.position.set(0, sy * (L.gripLen * 0.48), (L.backZ + 0.012 * S) * 0.5);
        animGroup.add(brk);
    }
    bracketGeo.dispose();

    const braceHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rShield * 1.38, 0.036 * S, 0.016 * S, 0.005 * S, 2, 2.3));
    const braceH = markNamedPart(makeMesh('shield_back_brace_h', braceHGeo, matIron));
    braceH.position.set(0, 0, L.backZ - 0.012 * S);
    animGroup.add(braceH);
    braceHGeo.dispose();

    const braceVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.rShield * 1.38, 0.016 * S, 0.005 * S, 2, 2.3));
    const braceV = markNamedPart(makeMesh('shield_back_brace_v', braceVGeo, matIron));
    braceV.position.set(0, 0, L.backZ - 0.020 * S);
    animGroup.add(braceV);
    braceVGeo.dispose();

    const padX = L.rShield * 0.38;
    const padGeo = makeRoundedBox(L.rShield * 0.34, L.rShield * 0.54, 0.026 * S, 0.012 * S, 2, 2.5);
    const armPad = markNamedPart(makeMesh('shield_arm_pad', padGeo, matCloth));
    armPad.position.set(padX, 0, L.backZ - 0.024 * S);
    animGroup.add(armPad);
    padGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.030 * S, 0.014 * S, 0.004 * S, 2, 2.3));
    for (const [idx, sy] of [-1, 1].entries()) {
        const strapY = sy * (L.rShield * 0.16);
        const strapPts = [
            [padX - L.rShield * 0.18, strapY, L.backZ - 0.012 * S],
            [padX - L.rShield * 0.14, strapY, -0.006 * S],
            [padX, strapY, -0.022 * S],
            [padX + L.rShield * 0.14, strapY, -0.006 * S],
            [padX + L.rShield * 0.18, strapY, L.backZ - 0.012 * S]
        ];
        const strapGeo = makeTaperedTube(strapPts, 0.015 * S, 14, 6, { profile: 'strap', aspect: 0.28, normalHint: [0, 0, -1] });
        animGroup.add(makeMesh(`shield_arm_strap_${idx}`, strapGeo, matLeather));
        strapGeo.dispose();

        const bkl = makeMesh(`shield_strap_buckle_${idx}`, buckleGeo, matTrim);
        bkl.position.set(padX + L.rShield * 0.12, strapY, -0.006 * S);
        animGroup.add(bkl);
    }
    buckleGeo.dispose();

    const slingLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.034 * S, 0.024 * S, 0.006 * S, 2, 2.3));
    const slingLug = makeMesh('shield_sling_lug', slingLugGeo, matIron);
    slingLug.position.set(0, -L.rShield * 0.68, L.backZ - 0.018 * S);
    animGroup.add(slingLug);
    slingLugGeo.dispose();

    const slingRingGeo = new THREE.TorusGeometry(0.024 * S, 0.006 * S, 6, 14);
    const slingRing = makeMesh('shield_sling_ring', slingRingGeo, matTrim);
    slingRing.position.set(0, -L.rShield * 0.72, L.backZ - 0.028 * S);
    animGroup.add(slingRing);
    slingRingGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, 0, L.bossTipZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_shield_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}