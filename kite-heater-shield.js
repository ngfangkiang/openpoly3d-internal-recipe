// Asset: kite_heater_shield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (aegis_shield) | Rig: handheld_showcase | Pivot: grip-center (+Z face)
export const meta = {
    id: 'kite_heater_shield',
    name: 'Kite Heater Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'blocking_aegis', 'energy_core'],
    sceneTags: ['shield', 'kite_shield', 'heater_shield', 'paladin', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldHeight: { type: 'number', group: 'proportion', default: 0.92, min: 0.72, max: 1.12, step: 0.08 },
        shieldWidth: { type: 'number', group: 'proportion', default: 0.58, min: 0.46, max: 0.68, step: 0.04 },
        hasReinforcedTrim: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Paladin Kite', values: { rarity: 'legendary', accentColor: '', shieldHeight: 0.92, shieldWidth: 0.58, hasReinforcedTrim: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Squire Heater Buckler', values: { rarity: 'rare', accentColor: '', shieldHeight: 0.72, shieldWidth: 0.46, hasReinforcedTrim: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Crusade Kite', values: { rarity: 'legendary', accentColor: '', shieldHeight: 1.12, shieldWidth: 0.68, hasReinforcedTrim: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runebound Aegis Night', values: { rarity: 'epic', accentColor: '#00E5FF', shieldHeight: 0.96, shieldWidth: 0.58, hasReinforcedTrim: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Broad Heater Vanguard', values: { rarity: 'epic', accentColor: '#FF9E2C', shieldHeight: 0.80, shieldWidth: 0.64, hasReinforcedTrim: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'paladin_knight_chibi', 'knight_crusader_helm', 'royal_banner_standard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeTaperedTube, makeFaceted, makeSkinnedTube,
        makeStrutBetween, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldHeight = clamp(options.shieldHeight, 0.72, 1.12, 0.92);
    const shieldWidth = clamp(options.shieldWidth, 0.46, 0.68, 0.58);
    const hasReinforcedTrim = options.hasReinforcedTrim !== undefined ? Boolean(options.hasReinforcedTrim) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldHeight, shieldWidth, hasReinforcedTrim, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { field: '#2F6FD6', trim: '#B8C4D0', iron: '#3A414A', wood: '#8B5E38', leather: '#523420', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { field: '#4E3878', trim: '#C2B2D8', iron: '#303442', wood: '#6E4726', leather: '#422B36', tassel: '#A371F7', glow: '#A371F7' },
        legendary: { field: '#254C96', trim: '#D4A24C', iron: '#383F48', wood: '#9C6B3F', leather: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const h = shieldHeight * S;
    const w = shieldWidth * S;
    const topY = h * 0.44;
    const botY = -h * 0.56;
    const centerY = (topY + botY) * 0.5;
    const coreCenterZ = 0.088 * S;
    const coreThickZ = 0.042 * S;
    const fieldThickZ = 0.016 * S;
    const fieldCenterZ = coreCenterZ + coreThickZ * 0.5 + 0.004 * S;
    const fieldFrontZ = fieldCenterZ + fieldThickZ * 0.5;
    const rimThickZ = 0.032 * S;
    const rimCenterZ = coreCenterZ + coreThickZ * 0.5 + 0.012 * S;
    const rimFrontZ = rimCenterZ + rimThickZ * 0.5;
    const backZ = coreCenterZ - coreThickZ * 0.5;
    const bossY = topY - h * 0.34;
    const rBoss = Math.min(w, h) * 0.165;
    const bossFrontZ = fieldFrontZ + 0.044 * S;

    const L = strictLayout({
        S, h, w, hw: w * 0.5, topY, botY, centerY,
        coreCenterZ, coreThickZ, fieldThickZ, fieldCenterZ, fieldFrontZ,
        rimThickZ, rimCenterZ, rimFrontZ, backZ,
        bossY, rBoss, bossFrontZ,
        gripLen: 0.165 * S, rGrip: 0.020 * S, rGem: 0.036 * S, rRivet: 0.011 * S
    });

    const matField = makeMat('mat_shield_field', 'primary_surface', {
        color: pal.field, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.30,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_shield_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_shield_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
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
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shield_field) matByName.mat_shield_field.color.set(p.field);
        if (matByName.mat_shield_trim) matByName.mat_shield_trim.color.set(p.trim);
        if (matByName.mat_shield_wood) matByName.mat_shield_wood.color.set(p.wood);
        if (matByName.mat_shield_tassel) matByName.mat_shield_tassel.color.set(p.tassel);
        if (matByName.mat_shield_gem) {
            matByName.mat_shield_gem.color.set(g);
            setDayEmissive(matByName.mat_shield_gem, g, 0.35);
            setNightEmissive(matByName.mat_shield_gem, g, 1.5);
        }
    });

    const outerPts = [
        [0, L.topY + 0.032 * S],
        [-L.hw * 0.88, L.topY],
        [-L.hw, L.topY - L.h * 0.16],
        [-L.hw * 0.86, L.topY - L.h * 0.44],
        [-L.hw * 0.52, L.botY + L.h * 0.22],
        [0, L.botY],
        [L.hw * 0.52, L.botY + L.h * 0.22],
        [L.hw * 0.86, L.topY - L.h * 0.44],
        [L.hw, L.topY - L.h * 0.16],
        [L.hw * 0.88, L.topY]
    ];
    const insetPts = (scaleFrac) => outerPts.map(([px, py]) => [px * scaleFrac, L.centerY + (py - L.centerY) * scaleFrac]);
    const innerHolePts = insetPts(0.80);
    const fieldPts = insetPts(0.835);

    const coreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.coreThickZ, 0.010 * S, {
        axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
    }), 0.08);
    const coreMesh = markNamedPart(makeMesh('shield_core_wood', coreGeo, matWood));
    coreMesh.position.set(0, 0, L.coreCenterZ);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const fieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(fieldPts, L.fieldThickZ, 0.005 * S, {
        axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.10);
    const fieldMesh = markNamedPart(makeMesh('shield_field_plate', fieldGeo, matField));
    fieldMesh.position.set(0, 0, L.fieldCenterZ);
    animGroup.add(fieldMesh);
    fieldGeo.dispose();

    const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.rimThickZ, 0.008 * S, {
        axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2, holes: [innerHolePts]
    }), 0.16);
    const rimMesh = markNamedPart(makeMesh('shield_rim_frame', rimGeo, matTrim));
    rimMesh.position.set(0, 0, L.rimCenterZ);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    const barThickZ = 0.016 * S;
    const barW = 0.036 * S;
    const barZ = L.fieldFrontZ + barThickZ * 0.36;
    const topArmLen = Math.max(0.06 * S, (L.topY - L.h * 0.08) - (L.bossY + L.rBoss * 0.85));
    const botArmLen = Math.max(0.08 * S, (L.bossY - L.rBoss * 0.85) - (L.botY + L.h * 0.12));
    const sideArmLen = Math.max(0.05 * S, (L.hw * 0.78) - (L.rBoss * 0.85));

    const topBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(barW, topArmLen, barThickZ, 0.006 * S, 2, 2.4), 0.12);
    const topBar = markNamedPart(makeMesh('shield_cross_bar_top', topBarGeo, matTrim));
    topBar.position.set(0, L.bossY + L.rBoss * 0.82 + topArmLen * 0.5, barZ);
    animGroup.add(topBar);
    topBarGeo.dispose();

    const botBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(barW * 0.92, botArmLen, barThickZ, 0.006 * S, 2, 2.4), 0.12);
    const botBar = markNamedPart(makeMesh('shield_cross_bar_bot', botBarGeo, matTrim));
    botBar.position.set(0, L.bossY - L.rBoss * 0.82 - botArmLen * 0.5, barZ);
    animGroup.add(botBar);
    botBarGeo.dispose();

    const sideBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(sideArmLen, barW * 0.90, barThickZ, 0.006 * S, 2, 2.4), 0.12);
    for (const sx of [-1, 1]) {
        const sBar = markNamedPart(makeMesh(`shield_cross_bar_${sx > 0 ? 'l' : 'r'}`, sideBarGeo, matTrim));
        sBar.position.set(sx * (L.rBoss * 0.82 + sideArmLen * 0.5), L.bossY, barZ);
        animGroup.add(sBar);
    }
    sideBarGeo.dispose();

    const bossProfile = [
        [0, 0],
        [L.rBoss * 1.12, 0],
        [L.rBoss * 1.14, 0.012 * S],
        [L.rBoss * 0.94, 0.022 * S],
        [L.rBoss * 0.78, 0.036 * S],
        [L.rBoss * 0.54, 0.044 * S],
        [0, 0.044 * S]
    ];
    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile(bossProfile, 20), 0.16);
    const bossMesh = markNamedPart(makeMesh('shield_central_boss', bossGeo, matTrim));
    bossMesh.rotation.x = Math.PI * 0.5;
    bossMesh.position.set(0, L.bossY, L.fieldFrontZ - 0.004 * S);
    animGroup.add(bossMesh);
    bossGeo.dispose();

    const bezelProfile = [
        [0, 0],
        [L.rBoss * 0.62, 0],
        [L.rBoss * 0.66, 0.010 * S],
        [L.rBoss * 0.52, 0.018 * S],
        [0, 0.018 * S]
    ];
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile(bezelProfile, 16), 0.14);
    const bezelMesh = markNamedPart(makeMesh('shield_boss_bezel', bezelGeo, matIron));
    bezelMesh.rotation.x = Math.PI * 0.5;
    bezelMesh.position.set(0, L.bossY, L.bossFrontZ - 0.010 * S);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const clawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.034 * S, 0.022 * S, 0.004 * S, 2, 2.3), 0.12);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const claw = makeMesh(`shield_boss_claw_${i}`, clawGeo, matTrim);
        claw.position.set(Math.cos(ang) * L.rBoss * 0.54, L.bossY + Math.sin(ang) * L.rBoss * 0.54, L.bossFrontZ + 0.004 * S);
        claw.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(claw);
    }
    clawGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bossY, L.bossFrontZ + 0.014 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), 0.12);
    const gemMesh = markNamedPart(makeMesh('shield_core_gem', gemGeo, matGem, false));
    gemMesh.scale.set(1.0, 1.25, 0.72);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    const heraldryMat = makeCanvasDecal('mat_shield_heraldry', (ctx2d, cw, ch) => {
        drawCivilizationMotif(ctx2d, cw, ch, 'medieval_heraldry', {
            bgColor: pal.field, primaryColor: pal.trim, accentColor: glowHex, transparentBg: false
        });
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cw * 0.5, ch * 0.5, cw * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, roughness: 0.34, metalness: 0.28, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.42, nightUseAccent: true
    });
    const decalDiam = Math.min(L.w * 0.22, L.h * 0.14);
    for (const sx of [-1, 1]) {
        mountSurfaceDecal(`shield_heraldry_seal_${sx > 0 ? 'l' : 'r'}`, fieldMesh, heraldryMat, [decalDiam, decalDiam], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S,
            offsetUV: [sx * L.hw * 0.44, L.topY - L.h * 0.20 - L.centerY],
            parent: animGroup
        });
    }

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetCoords = [
        [0, L.topY + 0.004 * S],
        [-L.hw * 0.78, L.topY - L.h * 0.03], [L.hw * 0.78, L.topY - L.h * 0.03],
        [-L.hw * 0.89, L.topY - L.h * 0.18], [L.hw * 0.89, L.topY - L.h * 0.18],
        [-L.hw * 0.77, L.topY - L.h * 0.43], [L.hw * 0.77, L.topY - L.h * 0.43],
        [-L.hw * 0.46, L.botY + L.h * 0.24], [L.hw * 0.46, L.botY + L.h * 0.24],
        [0, L.botY + L.h * 0.06]
    ];
    for (let i = 0; i < rivetCoords.length; i++) {
        const [rx, ry] = rivetCoords[i];
        const riv = makeMesh(`shield_rim_rivet_${i}`, rivetGeo, matIron);
        riv.scale.set(1, 1, 0.65);
        riv.position.set(rx, ry, L.rimFrontZ + 0.002 * S);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    if (hasReinforcedTrim) {
        const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.085 * S, -0.015 * S], [0.085 * S, -0.015 * S],
            [0.055 * S, 0.045 * S], [0, 0.072 * S], [-0.055 * S, 0.045 * S]
        ], 0.036 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.15);
        const crestMesh = markNamedPart(makeMesh('shield_top_crest', crestGeo, matTrim));
        crestMesh.position.set(0, L.topY + 0.022 * S, L.rimCenterZ + 0.004 * S);
        animGroup.add(crestMesh);
        crestGeo.dispose();

        const cornerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.055 * S, -0.062 * S], [0.055 * S, -0.042 * S],
            [0.068 * S, 0.046 * S], [-0.032 * S, 0.052 * S]
        ], 0.044 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.14);
        for (const sx of [-1, 1]) {
            const cg = markNamedPart(makeMesh(`shield_corner_guard_${sx > 0 ? 'l' : 'r'}`, cornerGeo, matIron));
            cg.position.set(sx * (L.hw * 0.84), L.topY - L.h * 0.06, L.rimCenterZ + 0.002 * S);
            cg.scale.x = sx;
            animGroup.add(cg);
        }
        cornerGeo.dispose();

        const chapeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.075 * S, 0.095 * S], [0.075 * S, 0.095 * S],
            [0.042 * S, 0.012 * S], [0, -0.048 * S], [-0.042 * S, 0.012 * S]
        ], 0.044 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.16);
        const chapeMesh = markNamedPart(makeMesh('shield_bottom_chape', chapeGeo, matTrim));
        chapeMesh.position.set(0, L.botY + 0.018 * S, L.rimCenterZ + 0.002 * S);
        animGroup.add(chapeMesh);
        chapeGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 12);
        const tasselRing = makeMesh('shield_chape_ring', ringGeo, matTrim);
        tasselRing.position.set(0, L.botY - 0.032 * S, L.coreCenterZ);
        animGroup.add(tasselRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.botY - 0.042 * S, L.coreCenterZ], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
        }));
        const tassel = makeSkinnedTube('shield_pennant_tassel', [
            [0, 0, 0], [0.006 * S, -0.065 * S, -0.008 * S], [0.012 * S, -0.140 * S, -0.014 * S]
        ], [0.018 * S, 0.028 * S, 0.009 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-32, 32], z: [-32, 32] } });
        }
    }

    const battenWTop = L.w * 0.74;
    const battenWBot = L.w * 0.56;
    const battenTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(battenWTop, 0.044 * S, 0.024 * S, 0.006 * S, 2, 2.3), 0.08);
    const battenTop = markNamedPart(makeMesh('rear_batten_top', battenTopGeo, matWood));
    battenTop.position.set(0, L.topY - L.h * 0.20, L.backZ - 0.006 * S);
    animGroup.add(battenTop);
    battenTopGeo.dispose();

    const battenBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(battenWBot, 0.042 * S, 0.024 * S, 0.006 * S, 2, 2.3), 0.08);
    const battenBot = markNamedPart(makeMesh('rear_batten_bot', battenBotGeo, matWood));
    battenBot.position.set(0, L.botY + L.h * 0.28, L.backZ - 0.006 * S);
    animGroup.add(battenBot);
    battenBotGeo.dispose();

    const battenStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.050 * S, 0.030 * S, 0.005 * S, 2, 2.3), 0.12);
    for (const sx of [-1, 1]) {
        const stTop = makeMesh(`rear_batten_strap_top_${sx > 0 ? 'l' : 'r'}`, battenStrapGeo, matIron);
        stTop.position.set(sx * battenWTop * 0.40, L.topY - L.h * 0.20, L.backZ - 0.008 * S);
        animGroup.add(stTop);
        const stBot = makeMesh(`rear_batten_strap_bot_${sx > 0 ? 'l' : 'r'}`, battenStrapGeo, matIron);
        stBot.position.set(sx * battenWBot * 0.38, L.botY + L.h * 0.28, L.backZ - 0.008 * S);
        animGroup.add(stBot);
    }
    battenStrapGeo.dispose();

    const cushionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.24 * S, 0.036 * S, 0.016 * S, 2, 2.5), 0.06);
    const cushionMesh = markNamedPart(makeMesh('rear_arm_cushion', cushionGeo, matLeather));
    cushionMesh.position.set(-0.085 * S, -0.02 * S, L.backZ - 0.012 * S);
    animGroup.add(cushionMesh);
    cushionGeo.dispose();

    const gripProfile = [
        [0, -L.gripLen * 0.5],
        [L.rGrip * 1.32, -L.gripLen * 0.5],
        [L.rGrip * 1.25, -L.gripLen * 0.42],
        [L.rGrip * 0.94, -L.gripLen * 0.22],
        [L.rGrip * 1.08, 0],
        [L.rGrip * 0.94, L.gripLen * 0.22],
        [L.rGrip * 1.25, L.gripLen * 0.42],
        [L.rGrip * 1.32, L.gripLen * 0.5],
        [0, L.gripLen * 0.5]
    ];
    const gripGeo = bakeConvexEdgeHighlight(makeLatheProfile(gripProfile, 14), 0.10);
    const gripMesh = markNamedPart(makeMesh('rear_grip_bar', gripGeo, matIron));
    gripMesh.position.set(0, 0, 0);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const gripWrapGeo = wrapRibbonOnSurface(L.rGrip * 1.04, -L.gripLen * 0.38, L.gripLen * 0.38, {
        turns: 5.5, thickness: 0.005 * S, width: 0.020 * S, embed: 0.002 * S, profile: 'strap'
    });
    const gripWrap = markNamedPart(makeMesh('rear_grip_leather_wrap', gripWrapGeo, matLeather));
    animGroup.add(gripWrap);
    gripWrapGeo.dispose();

    for (const sy of [-1, 1]) {
        const yEnd = sy * (L.gripLen * 0.44);
        makeStrutBetween(`rear_grip_bracket_${sy > 0 ? 'top' : 'bot'}`, [0, yEnd, 0], [0, yEnd + sy * 0.022 * S, L.backZ + 0.014 * S], [0.013 * S, 0.015 * S], matIron, {
            embed: 0.012 * S, radialSeg: 8, parent: animGroup
        });
    }

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.028 * S, 0.012 * S, 0.004 * S, 2, 2.3), 0.14);
    for (const [idx, sy] of [[-0.085 * S, 'bot'], [0.065 * S, 'top']].entries()) {
        const yPos = sy === 'top' ? 0.065 * S : -0.085 * S;
        const strapGeo = makeTaperedTube([
            [-0.165 * S, yPos, L.backZ + 0.008 * S],
            [-0.175 * S, yPos, L.backZ - 0.048 * S],
            [-0.095 * S, yPos, L.backZ - 0.072 * S],
            [-0.018 * S, yPos, L.backZ - 0.044 * S],
            [-0.022 * S, yPos, L.backZ + 0.008 * S]
        ], 0.018 * S, 14, 8, { profile: 'strap', aspect: 0.28, normalHint: [0, 1, 0] });
        const strapMesh = markNamedPart(makeMesh(`rear_arm_strap_${sy}`, strapGeo, matLeather));
        animGroup.add(strapMesh);
        strapGeo.dispose();

        const buckle = makeMesh(`rear_strap_buckle_${idx}`, buckleGeo, matTrim);
        buckle.position.set(-0.095 * S, yPos, L.backZ - 0.074 * S);
        animGroup.add(buckle);
    }
    buckleGeo.dispose();

    const carryRingGeo = new THREE.TorusGeometry(0.024 * S, 0.006 * S, 6, 12);
    const carryRing = makeMesh('rear_carry_ring', carryRingGeo, matIron);
    carryRing.position.set(0, L.topY - L.h * 0.10, L.backZ - 0.012 * S);
    animGroup.add(carryRing);
    carryRingGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, L.bossY, L.bossFrontZ + 0.052 * S], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_trail', 'vfx_muzzle'] });
    addAutoCollider(animGroup, { name: 'col_shield_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}