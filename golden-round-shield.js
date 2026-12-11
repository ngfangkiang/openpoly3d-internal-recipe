// Asset: golden_round_shield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (aegis_shield) | Rig: handheld_showcase | Pivot: grip-center (+Z face)
// 5-Layer Vinyl-Chibi Hero Shield: Enamel Dish, Stepped Gold Rim/Spikes, Solar Boss/Core, Sculpted Rear Grip & Straps, Skinned Tassel

export const meta = {
    id: 'golden_round_shield',
    name: 'Golden Round Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'block_guard', 'energy_core'],
    sceneTags: ['shield', 'round_shield', 'buckler', 'paladin', 'golden', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldRadius: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.03 },
        rimSpikes: { type: 'select', group: 'structure', default: 'sunburst', options: ['none', 'riveted', 'sunburst'] },
        hasBackTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Solar Aegis',
            values: { rarity: 'legendary', accentColor: '', shieldRadius: 0.34, rimSpikes: 'sunburst', hasBackTassel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Gilded Buckler',
            values: { rarity: 'rare', accentColor: '', shieldRadius: 0.26, rimSpikes: 'none', hasBackTassel: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Sovereign Bulwark',
            values: { rarity: 'legendary', accentColor: '', shieldRadius: 0.44, rimSpikes: 'sunburst', hasBackTassel: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Astral Nightward',
            values: { rarity: 'epic', accentColor: '#00E5FF', shieldRadius: 0.36, rimSpikes: 'sunburst', hasBackTassel: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Vanguard Ironclad',
            values: { rarity: 'epic', accentColor: '#FF9E2C', shieldRadius: 0.32, rimSpikes: 'riveted', hasBackTassel: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['golden_aegis_greatsword', 'golden_vinyl_paladin', 'golden_aegis_wings', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldRadius = clamp(options.shieldRadius, 0.26, 0.44, 0.34);
    const rimSpikes = pick(options.rimSpikes, ['none', 'riveted', 'sunburst'], 'sunburst');
    const hasBackTassel = options.hasBackTassel !== undefined ? Boolean(options.hasBackTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldRadius, rimSpikes, hasBackTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { gold: '#C9A154', trim: '#DCE4EC', field: '#2B5EA8', iron: '#3A424E', wood: '#7D532F', leather: '#523420', tassel: '#2F6FD6', glow: '#3AA6FF' },
        epic: { gold: '#D1A046', trim: '#E5C67E', field: '#4E316E', iron: '#2F3240', wood: '#6E4728', leather: '#472B36', tassel: '#8E5AD6', glow: '#B37CFF' },
        legendary: { gold: '#DCAC4A', trim: '#F4D37E', field: '#A62D3E', iron: '#383E47', wood: '#845730', leather: '#5A3A22', tassel: '#C93B4B', glow: '#FFB833' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rShield: shieldRadius * S,
        rInnerField: shieldRadius * 0.81 * S,
        rBoss: shieldRadius * 0.28 * S,
        bodyBackZ: 0.058 * S,
        bodyThick: 0.036 * S,
        dishCrown: 0.022 * S,
        rimThick: 0.056 * S,
        bossDepth: 0.068 * S,
        gripLen: 0.172 * S,
        rGrip: 0.019 * S,
        bossTipZ: (0.058 + 0.036 + 0.022 + 0.068) * S
    });

    const matGold = makeMat('mat_shield_gold', 'primary_surface', {
        color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_shield_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
    });
    const matField = makeMat('mat_shield_field', 'secondary_trim', {
        color: pal.field, roughness: 0.44, metalness: 0.08
    });
    const matIron = makeMat('mat_shield_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82
    });
    const matWood = makeMat('mat_shield_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matLeather = makeMat('mat_shield_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_shield_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_shield_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shield_gold) matByName.mat_shield_gold.color.set(p.gold);
        if (matByName.mat_shield_trim) matByName.mat_shield_trim.color.set(p.trim);
        if (matByName.mat_shield_field) matByName.mat_shield_field.color.set(p.field);
        if (matByName.mat_shield_iron) matByName.mat_shield_iron.color.set(p.iron);
        if (matByName.mat_shield_leather) matByName.mat_shield_leather.color.set(p.leather);
        if (matByName.mat_shield_tassel) matByName.mat_shield_tassel.color.set(p.tassel);
        if (matByName.mat_shield_gem) {
            matByName.mat_shield_gem.color.set(g);
            setDayEmissive(matByName.mat_shield_gem, g, 0.38);
            setNightEmissive(matByName.mat_shield_gem, g, 1.45);
        }
    });

    const ringSegs = lodSeg(32, 20);

    // Layer 1: Convex domed enamel shield dish (+Z forward via rotation.x = +PI/2)
    const dishGeo = makeLatheProfile([
        [0, 0],
        [L.rInnerField * 0.65, 0],
        [L.rInnerField + 0.012 * S, 0.004 * S],
        [L.rInnerField + 0.012 * S, L.bodyThick],
        [L.rInnerField * 0.72, L.bodyThick + L.dishCrown * 0.52],
        [L.rInnerField * 0.36, L.bodyThick + L.dishCrown * 0.88],
        [0, L.bodyThick + L.dishCrown]
    ], ringSegs);
    const dishMesh = markNamedPart(makeMesh('shield_body_dish', dishGeo, matField));
    dishMesh.rotation.x = Math.PI * 0.5;
    dishMesh.position.set(0, 0, L.bodyBackZ);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    // Layer 2: Chunky stepped golden outer rim wrapping the dish edge (zero Z-fighting step >= 0.009*S)
    const rRimIn = L.rInnerField - 0.006 * S;
    const rRimOut = L.rShield;
    const rimBack = -0.009 * S;
    const rimFront = L.bodyThick + 0.011 * S;
    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [rRimIn, rimBack],
        [rRimOut - 0.014 * S, rimBack],
        [rRimOut, rimBack + 0.012 * S],
        [rRimOut, rimFront - 0.012 * S],
        [rRimOut - 0.012 * S, rimFront],
        [rRimIn + 0.010 * S, rimFront + 0.004 * S],
        [rRimIn, rimFront - 0.004 * S],
        [rRimIn, rimBack]
    ], ringSegs), 0.14);
    const rimMesh = markNamedPart(makeMesh('shield_outer_rim', rimGeo, matGold));
    rimMesh.rotation.x = Math.PI * 0.5;
    rimMesh.position.set(0, 0, L.bodyBackZ);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    // Inner bright-gold filigree bezel ring
    const rBezIn = L.rInnerField * 0.86;
    const rBezOut = L.rInnerField * 0.94;
    const bezBack = L.bodyThick - 0.004 * S;
    const bezFront = L.bodyThick + 0.013 * S;
    const innerBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [rBezIn, bezBack],
        [rBezOut, bezBack],
        [rBezOut, bezFront - 0.004 * S],
        [rBezOut - 0.005 * S, bezFront],
        [rBezIn + 0.005 * S, bezFront],
        [rBezIn, bezFront - 0.004 * S],
        [rBezIn, bezBack]
    ], ringSegs), 0.12);
    const innerBezelMesh = markNamedPart(makeMesh('shield_inner_bezel', innerBezelGeo, matTrim));
    innerBezelMesh.rotation.x = Math.PI * 0.5;
    innerBezelMesh.position.set(0, 0, L.bodyBackZ);
    animGroup.add(innerBezelMesh);
    innerBezelGeo.dispose();

    // High-res 512px circular heraldry decal on front dish
    const heraldryMat = makeCanvasDecal('mat_shield_heraldry', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.clearRect(0, 0, w, h);

        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.37, 0, Math.PI * 2);
        ctx2d.stroke();

        for (let i = 0; i < 16; i++) {
            const ang = (i / 16) * Math.PI * 2;
            const isMajor = i % 2 === 0;
            const r0 = w * 0.18;
            const r1 = w * (isMajor ? 0.42 : 0.34);
            ctx2d.strokeStyle = isMajor ? pal.trim : pal.gold;
            ctx2d.lineWidth = isMajor ? 10 : 5;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
            ctx2d.stroke();
        }

        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
            const rx = cx + Math.cos(ang) * w * 0.39;
            const ry = cy + Math.sin(ang) * w * 0.39;
            ctx2d.fillStyle = pal.trim;
            ctx2d.beginPath();
            ctx2d.arc(rx, ry, 7, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, { width: 512, height: 512, clipCircle: true, transparent: true, roughness: 0.28, metalness: 0.40 });

    const decalDia = L.rInnerField * 1.72;
    mountSurfaceDecal('shield_heraldry_decal', dishMesh, heraldryMat, [decalDia, decalDia], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // Layer 3: Sculpted central boss (umbo), iron collar, cardinal spokes & energy core
    const bossBaseZ = L.bodyBackZ + L.bodyThick + L.dishCrown - 0.012 * S;
    const bossCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBoss * 0.72, 0],
        [L.rBoss * 1.24, 0],
        [L.rBoss * 1.24, 0.016 * S],
        [L.rBoss * 1.12, 0.024 * S],
        [L.rBoss * 0.72, 0.024 * S],
        [L.rBoss * 0.72, 0]
    ], lodSeg(24, 16)), 0.12);
    const bossCollar = markNamedPart(makeMesh('shield_boss_collar', bossCollarGeo, matIron));
    bossCollar.rotation.x = Math.PI * 0.5;
    bossCollar.position.set(0, 0, bossBaseZ);
    animGroup.add(bossCollar);
    bossCollarGeo.dispose();

    const bossDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.006 * S],
        [L.rBoss * 1.04, 0.006 * S],
        [L.rBoss * 0.96, 0.024 * S],
        [L.rBoss * 0.82, 0.044 * S],
        [L.rBoss * 0.56, L.bossDepth * 0.86],
        [L.rBoss * 0.26, L.bossDepth * 0.98],
        [0, L.bossDepth]
    ], lodSeg(24, 16)), 0.14);
    const bossDome = markNamedPart(makeMesh('shield_boss_dome', bossDomeGeo, matGold));
    bossDome.rotation.x = Math.PI * 0.5;
    bossDome.position.set(0, 0, bossBaseZ);
    animGroup.add(bossDome);
    bossDomeGeo.dispose();

    const smallRivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const riv = makeMesh(`boss_collar_rivet_${i}`, smallRivetGeo, matTrim);
        riv.position.set(
            Math.cos(ang) * L.rBoss * 1.14,
            Math.sin(ang) * L.rBoss * 1.14,
            bossBaseZ + 0.018 * S
        );
        animGroup.add(riv);
    }

    // 4 sculpted cardinal crest bars + glowing rune inlays
    const spokeLen = L.rInnerField * 0.92 - L.rBoss * 0.92;
    const spokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.019 * S, 0],
        [0.019 * S, 0],
        [0.013 * S, spokeLen],
        [0, spokeLen + 0.018 * S],
        [-0.013 * S, spokeLen]
    ], 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2;
        const spoke = makeMesh(`shield_cardinal_spoke_${i}`, spokeGeo, matTrim);
        spoke.rotation.z = ang - Math.PI * 0.5;
        spoke.position.set(
            Math.cos(ang) * (L.rBoss * 0.96),
            Math.sin(ang) * (L.rBoss * 0.96),
            L.bodyBackZ + L.bodyThick + L.dishCrown * 0.45
        );
        animGroup.add(spoke);

        const rune = makeMesh(`shield_cardinal_rune_${i}`, runeGeo, matGem, false);
        rune.scale.set(0.85, 0.85, 0.55);
        rune.position.set(
            Math.cos(ang) * (L.rBoss + spokeLen * 0.52),
            Math.sin(ang) * (L.rBoss + spokeLen * 0.52),
            L.bodyBackZ + L.bodyThick + L.dishCrown * 0.45 + 0.011 * S
        );
        animGroup.add(rune);
    }
    spokeGeo.dispose();
    runeGeo.dispose();

    // Central gem bezel + 4 golden prongs + core_pivot energy crystal
    const gemZ = bossBaseZ + L.bossDepth - 0.006 * S;
    const gemBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0.032 * S, -0.010 * S],
        [0.052 * S, -0.010 * S],
        [0.052 * S, 0.008 * S],
        [0.044 * S, 0.014 * S],
        [0.032 * S, 0.010 * S],
        [0.032 * S, -0.010 * S]
    ], lodSeg(18, 12)), 0.14);
    const gemBezel = markNamedPart(makeMesh('shield_gem_bezel', gemBezelGeo, matTrim));
    gemBezel.rotation.x = Math.PI * 0.5;
    gemBezel.position.set(0, 0, gemZ);
    animGroup.add(gemBezel);
    gemBezelGeo.dispose();

    const prongGeo = makeRoundedBox(0.014 * S, 0.022 * S, 0.022 * S, 0.004 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
        const prong = makeMesh(`shield_gem_prong_${i}`, prongGeo, matGold);
        prong.rotation.z = ang;
        prong.position.set(Math.cos(ang) * 0.040 * S, Math.sin(ang) * 0.040 * S, gemZ + 0.008 * S);
        animGroup.add(prong);
    }
    prongGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, gemZ + 0.010 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
    const coreGemMesh = makeMesh('shield_core_gem', coreGemGeo, matGem, false);
    coreGemMesh.scale.set(1.0, 1.0, 0.62);
    corePivot.add(coreGemMesh);
    coreGemGeo.dispose();

    // Outer rim structural hardware (driven by rimSpikes structure knob)
    if (rimSpikes !== 'none') {
        const rimRivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
        const rMidRim = (rRimIn + rRimOut) * 0.5;
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            const riv = makeMesh(`rim_rivet_${i}`, rimRivetGeo, matTrim);
            riv.position.set(
                Math.cos(ang) * rMidRim,
                Math.sin(ang) * rMidRim,
                L.bodyBackZ + rimFront + 0.002 * S
            );
            animGroup.add(riv);
        }
        rimRivetGeo.dispose();
    }

    if (rimSpikes === 'riveted') {
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.048 * S, L.rimThick + 0.016 * S, 0.009 * S, 2, 2.5), 0.12);
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            const cl = makeMesh(`rim_armor_clamp_${i}`, clampGeo, matIron);
            cl.rotation.z = ang;
            cl.position.set(
                Math.cos(ang) * (L.rShield - 0.010 * S),
                Math.sin(ang) * (L.rShield - 0.010 * S),
                L.bodyBackZ + (rimBack + rimFront) * 0.5
            );
            animGroup.add(cl);
        }
        clampGeo.dispose();
    } else if (rimSpikes === 'sunburst') {
        const majorRayGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.028 * S, 0],
            [0.028 * S, 0],
            [0.018 * S, 0.042 * S],
            [0, 0.078 * S],
            [-0.018 * S, 0.042 * S]
        ], 0.028 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.15);
        const minorRayGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.020 * S, 0],
            [0.020 * S, 0],
            [0.012 * S, 0.028 * S],
            [0, 0.052 * S],
            [-0.012 * S, 0.028 * S]
        ], 0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            const isMajor = i % 2 === 0;
            const ray = makeMesh(`rim_sunburst_fin_${i}`, isMajor ? majorRayGeo : minorRayGeo, isMajor ? matGold : matTrim);
            ray.rotation.z = ang - Math.PI * 0.5;
            ray.position.set(
                Math.cos(ang) * (L.rShield - 0.022 * S),
                Math.sin(ang) * (L.rShield - 0.022 * S),
                L.bodyBackZ + L.bodyThick * 0.50
            );
            animGroup.add(ray);
        }
        majorRayGeo.dispose();
        minorRayGeo.dispose();
    }

    // Layer 4: -Z Rear Ergonomic Assembly (Oak Backing, Iron Battens, Forearm Pad/Strap, Grip at [0,0,0])
    const backWoodGeo = makeLatheProfile([
        [0, -0.012 * S],
        [L.rInnerField * 0.94, -0.012 * S],
        [L.rInnerField * 0.98, 0.004 * S],
        [0, 0.004 * S]
    ], ringSegs);
    const backWoodMesh = markNamedPart(makeMesh('shield_back_wood', backWoodGeo, matWood));
    backWoodMesh.rotation.x = Math.PI * 0.5;
    backWoodMesh.position.set(0, 0, L.bodyBackZ);
    animGroup.add(backWoodMesh);
    backWoodGeo.dispose();

    const battenOffsets = [-L.rInnerField * 0.48, 0, L.rInnerField * 0.48];
    for (const [idx, by] of battenOffsets.entries()) {
        const chordHalf = Math.sqrt(Math.max(0.01, L.rInnerField * L.rInnerField - by * by)) * 0.90;
        const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(chordHalf * 2, 0.028 * S, 0.014 * S, 0.004 * S, 2, 2.4), 0.10);
        const batten = makeMesh(`shield_back_batten_${idx}`, battenGeo, matIron);
        batten.position.set(0, by, L.bodyBackZ - 0.014 * S);
        animGroup.add(batten);
        battenGeo.dispose();

        for (const sx of [-1, 1]) {
            const bRiv = makeMesh(`batten_rivet_${idx}_${sx > 0 ? 'l' : 'r'}`, smallRivetGeo, matTrim);
            bRiv.position.set(sx * (chordHalf - 0.022 * S), by, L.bodyBackZ - 0.021 * S);
            animGroup.add(bRiv);
        }
    }
    smallRivetGeo.dispose();

    // Quilted leather forearm cushion on -X side of rear face
    const padX = -L.rInnerField * 0.42;
    const padGeo = makeRoundedBox(0.095 * S, 0.155 * S, 0.028 * S, 0.012 * S, 2, 2.4);
    const armPad = markNamedPart(makeMesh('shield_arm_cushion', padGeo, matLeather));
    armPad.position.set(padX, 0, L.bodyBackZ - 0.022 * S);
    animGroup.add(armPad);
    padGeo.dispose();

    // Arched leather forearm strap + twin iron brackets + golden buckle
    const strapPts = [
        [padX, 0.088 * S, L.bodyBackZ - 0.004 * S],
        [padX, 0.068 * S, -0.008 * S],
        [padX, 0, -0.024 * S],
        [padX, -0.068 * S, -0.008 * S],
        [padX, -0.088 * S, L.bodyBackZ - 0.004 * S]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.015 * S, 14, 8, {
        profile: 'strap', aspect: 0.36, normalHint: [0, 0, -1], widthHint: [1, 0, 0]
    });
    const armStrap = markNamedPart(makeMesh('shield_forearm_strap', strapGeo, matLeather));
    animGroup.add(armStrap);
    strapGeo.dispose();

    const bracketGeo = makeRoundedBox(0.044 * S, 0.024 * S, 0.020 * S, 0.005 * S, 2, 2.4);
    for (const sy of [-1, 1]) {
        const brk = makeMesh(`strap_anchor_${sy > 0 ? 'top' : 'bot'}`, bracketGeo, matIron);
        brk.position.set(padX, sy * 0.090 * S, L.bodyBackZ - 0.014 * S);
        animGroup.add(brk);
    }
    bracketGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.030 * S, 0.014 * S, 0.005 * S, 2, 2.5), 0.12);
    const buckle = makeMesh('shield_strap_buckle', buckleGeo, matGold);
    buckle.position.set(padX, 0, -0.026 * S);
    animGroup.add(buckle);
    buckleGeo.dispose();

    // Sculpted ergonomic grip bar strictly centered at [0, 0, 0] + gooseneck iron bridges into shield back
    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matGold, gem: matTrim }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'shield_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const flangeGeo = makeRoundedBox(0.046 * S, 0.036 * S, 0.022 * S, 0.006 * S, 2, 2.4);
    for (const sy of [-1, 1]) {
        const standGeo = makeTaperedTube([
            [0, sy * (L.gripLen * 0.44), 0],
            [0, sy * (L.gripLen * 0.50), L.bodyBackZ * 0.45],
            [0, sy * (L.gripLen * 0.56), L.bodyBackZ + 0.008 * S]
        ], [0.013 * S, 0.012 * S, 0.015 * S], 10, 8, { profile: 'round' });
        const stand = makeMesh(`grip_standoff_${sy > 0 ? 'top' : 'bot'}`, standGeo, matIron);
        animGroup.add(stand);
        standGeo.dispose();

        const flange = makeMesh(`grip_flange_${sy > 0 ? 'top' : 'bot'}`, flangeGeo, matIron);
        flange.position.set(0, sy * (L.gripLen * 0.56), L.bodyBackZ - 0.010 * S);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    // Layer 5: Skinned bottom heraldic tassel (driven by hasBackTassel structure knob)
    if (hasBackTassel) {
        const ringY = -(L.rShield - 0.004 * S);
        const ringZ = L.bodyBackZ + L.bodyThick * 0.45;
        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const bottomRing = makeMesh('shield_bottom_ring', ringGeo, matGold);
        bottomRing.position.set(0, ringY, ringZ);
        animGroup.add(bottomRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, ringY - 0.016 * S, ringZ], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('shield_heraldic_tassel', [
            [0, 0, 0],
            [0.008 * S, -0.068 * S, -0.010 * S],
            [0.014 * S, -0.142 * S, -0.016 * S]
        ], [0.018 * S, 0.026 * S, 0.010 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // Standard sockets & analytical collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, 0, L.bossTipZ + 0.025 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_shield_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}