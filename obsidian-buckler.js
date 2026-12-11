// Asset: obsidian_buckler | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (aegis_shield) | Rig: handheld_showcase | Pivot: grip-center

export const meta = {
    id: 'obsidian_buckler',
    name: 'Obsidian Buckler',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'parry_buckler', 'energy_core'],
    sceneTags: ['weapon', 'shield', 'buckler', 'obsidian', 'volcanic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldRadius: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.36, step: 0.02 },
        rimSpikes: { type: 'boolean', group: 'structure', default: true },
        hasBossCore: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Magma-Veined Buckler', values: { rarity: 'epic', accentColor: '', shieldRadius: 0.28, rimSpikes: true, hasBossCore: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Duelist Parry Buckler', values: { rarity: 'rare', accentColor: '', shieldRadius: 0.22, rimSpikes: false, hasBossCore: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Volcanic Targe', values: { rarity: 'legendary', accentColor: '', shieldRadius: 0.36, rimSpikes: true, hasBossCore: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember-Core Aegis', values: { rarity: 'legendary', accentColor: '#FF5E1A', shieldRadius: 0.30, rimSpikes: true, hasBossCore: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Smooth Ritual Buckler', values: { rarity: 'epic', accentColor: '#A371F7', shieldRadius: 0.28, rimSpikes: false, hasBossCore: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['obsidian_war_cleaver', 'volcanic_kite_shield', 'ember_knight_gauntlet', 'runed_obsidian_dagger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldRadius = clamp(options.shieldRadius, 0.22, 0.36, 0.28);
    const rimSpikes = options.rimSpikes !== undefined ? Boolean(options.rimSpikes) : true;
    const hasBossCore = options.hasBossCore !== undefined ? Boolean(options.hasBossCore) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldRadius, rimSpikes, hasBossCore, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { obsidian: '#282C38', basalt: '#3A404E', rim: '#8E99A8', leather: '#4A3222', glow: '#00E5FF' },
        epic: { obsidian: '#211F2B', basalt: '#333544', rim: '#6E5A7A', leather: '#5A3A22', glow: '#FF6B2B' },
        legendary: { obsidian: '#1B1924', basalt: '#2E2B38', rim: '#D4A24C', leather: '#522E1E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rShield = shieldRadius * S;
    const bodyThick = 0.044 * S;
    const bodyBackZ = 0.056 * S;
    const bodyZ = bodyBackZ + bodyThick * 0.5;
    const bodyFrontZ = bodyBackZ + bodyThick;
    const frontPlateThick = 0.018 * S;
    const frontPlateFrontZ = bodyFrontZ + frontPlateThick * 0.72;
    const bossFrontZ = frontPlateFrontZ + (hasBossCore ? 0.068 * S : 0.076 * S);

    const L = strictLayout({
        S,
        rShield,
        rFrontPlate: rShield * 0.81,
        rBackPlate: rShield * 0.80,
        rRimOuter: rShield * 1.06,
        rRimInner: rShield * 0.88,
        rBoss: rShield * 0.31,
        rCore: rShield * 0.145,
        bodyThick,
        bodyBackZ,
        bodyZ,
        bodyFrontZ,
        frontPlateThick,
        frontPlateFrontZ,
        bossFrontZ,
        gripLen: 0.175 * S,
        rGrip: 0.022 * S,
        decalDiam: rShield * 0.27,
        decalY: rShield * 0.54
    });

    const matObsidian = makeMat('mat_buckler_obsidian', 'primary_surface', {
        color: pal.obsidian, roughness: 0.24, metalness: 0.28, hdrMetalness: 0.48,
        clearcoat: 0.55, clearcoatRoughness: 0.16, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matBasalt = makeMat('mat_buckler_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.86, metalness: 0.04, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matRim = makeMat('mat_buckler_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_buckler_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matLeather = makeMat('mat_buckler_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matCore = makeMat('mat_buckler_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_buckler_obsidian) matByName.mat_buckler_obsidian.color.set(p.obsidian);
        if (matByName.mat_buckler_basalt) matByName.mat_buckler_basalt.color.set(p.basalt);
        if (matByName.mat_buckler_rim) matByName.mat_buckler_rim.color.set(p.rim);
        if (matByName.mat_buckler_leather) matByName.mat_buckler_leather.color.set(p.leather);
        if (matByName.mat_buckler_core) {
            matByName.mat_buckler_core.color.set(g);
            setDayEmissive(matByName.mat_buckler_core, g, 0.38);
            setNightEmissive(matByName.mat_buckler_core, g, 1.55);
        }
    });

    const octPts = (radius, notchRatio = 1.0) => {
        const pts = [];
        for (let i = 0; i < 16; i++) {
            const ang = (i / 16) * Math.PI * 2 + Math.PI / 16;
            const r = (i % 2 === 0) ? radius : radius * notchRatio;
            pts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
        }
        return pts;
    };

    const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts(L.rShield, 0.965), L.bodyThick, 0.010 * S, {
        axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
    }), 0.16);
    const bodyMesh = markNamedPart(makeMesh('shield_obsidian_body', bodyGeo, matObsidian));
    bodyMesh.position.set(0, 0, L.bodyZ);
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    const frontPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts(L.rFrontPlate, 0.95), L.frontPlateThick, 0.008 * S, {
        axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.18);
    const frontPlate = markNamedPart(makeMesh('shield_front_plate', frontPlateGeo, matObsidian));
    frontPlate.position.set(0, 0, L.bodyFrontZ + L.frontPlateThick * 0.22);
    animGroup.add(frontPlate);
    frontPlateGeo.dispose();

    const rimOuterPts = octPts(L.rRimOuter, 0.975);
    const rimInnerPts = octPts(L.rRimInner, 0.975).reverse();
    const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rimOuterPts, L.bodyThick * 1.24, 0.009 * S, {
        axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2, holes: [rimInnerPts]
    }), 0.14);
    const rimMesh = markNamedPart(makeMesh('shield_metal_rim', rimGeo, matRim));
    rimMesh.position.set(0, 0, L.bodyZ);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, L.bodyThick * 1.48, 0.010 * S, 2, 2.4));
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const cx = Math.cos(ang) * (L.rShield * 0.96);
        const cy = Math.sin(ang) * (L.rShield * 0.96);
        const clampMesh = makeMesh(`shield_rim_clamp_${i}`, clampGeo, matRim);
        clampMesh.position.set(cx, cy, L.bodyZ);
        clampMesh.rotation.z = ang + Math.PI * 0.5;
        animGroup.add(clampMesh);

        for (const sz of [-1, 1]) {
            const riv = makeMesh(`shield_rim_rivet_${i}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
            riv.position.set(cx * 0.985, cy * 0.985, L.bodyZ + sz * (L.bodyThick * 0.74));
            animGroup.add(riv);
        }
    }
    clampGeo.dispose();
    rivetGeo.dispose();

    const crestMat = makeCanvasDecal('mat_buckler_seal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.basalt;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.rim;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, h * 0.18);
        ctx2d.lineTo(w * 0.72, cy);
        ctx2d.lineTo(cx, h * 0.82);
        ctx2d.lineTo(w * 0.28, cy);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = pal.obsidian;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, h * 0.28);
        ctx2d.lineTo(cx, h * 0.72);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14, nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });
    mountSurfaceDecal('shield_obsidian_seal', frontPlate, crestMat, [L.decalDiam, L.decalDiam], {
        face: '+z', shape: 'circle', offsetUV: [0, L.decalY], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const bossCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBoss * 1.06, 0], [L.rBoss * 1.06, 0.012 * S],
        [L.rBoss * 0.94, 0.024 * S], [L.rBoss * 0.80, 0.028 * S], [0, 0.024 * S]
    ], 16), 0.14);
    const bossCollar = markNamedPart(makeMesh('shield_boss_collar', bossCollarGeo, matRim));
    bossCollar.rotation.x = Math.PI * 0.5;
    bossCollar.position.set(0, 0, L.frontPlateFrontZ - 0.006 * S);
    animGroup.add(bossCollar);
    bossCollarGeo.dispose();

    if (hasBossCore) {
        const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.014 * S, -0.010 * S], [0.014 * S, -0.010 * S], [0.008 * S, 0.044 * S], [-0.008 * S, 0.044 * S]
        ], 0.020 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const prong = makeMesh(`shield_boss_prong_${i}`, prongGeo, matIron);
            prong.position.set(Math.cos(ang) * (L.rBoss * 0.66), Math.sin(ang) * (L.rBoss * 0.66), L.frontPlateFrontZ + 0.022 * S);
            prong.rotation.z = ang - Math.PI * 0.5;
            prong.rotation.x = 0.28;
            animGroup.add(prong);
        }
        prongGeo.dispose();

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.frontPlateFrontZ + 0.036 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
        gemGeo.scale(1.0, 1.0, 0.85);
        corePivot.add(makeMesh('shield_core_crystal', gemGeo, matCore, false));
        gemGeo.dispose();

        const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
        studGeo.scale(1.0, 1.0, 0.55);
        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const stud = makeMesh(`shield_rune_stud_${i}`, studGeo, matCore, false);
            stud.position.set(Math.cos(ang) * (L.rShield * 0.56), Math.sin(ang) * (L.rShield * 0.56), L.frontPlateFrontZ + 0.005 * S);
            stud.rotation.z = ang;
            animGroup.add(stud);
        }
        studGeo.dispose();
    } else {
        const domeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rBoss * 0.82, 0], [L.rBoss * 0.78, 0.018 * S],
            [L.rBoss * 0.58, 0.044 * S], [L.rBoss * 0.28, 0.064 * S], [0.006 * S, 0.076 * S], [0, 0.078 * S]
        ], 16), 0.16);
        const bossDome = markNamedPart(makeMesh('shield_boss_umbo', domeGeo, matIron));
        bossDome.rotation.x = Math.PI * 0.5;
        bossDome.position.set(0, 0, L.frontPlateFrontZ + 0.008 * S);
        animGroup.add(bossDome);
        domeGeo.dispose();
    }

    if (rimSpikes) {
        const fangGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.022 * S, -0.016 * S], [0.022 * S, -0.016 * S], [0.008 * S, 0.056 * S], [0, 0.072 * S], [-0.008 * S, 0.056 * S]
        ], 0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.18);
        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2;
            const fang = makeMesh(`shield_rim_spike_${i}`, fangGeo, matObsidian);
            const rAnchor = L.rRimOuter - 0.014 * S;
            fang.position.set(Math.cos(ang) * rAnchor, Math.sin(ang) * rAnchor, L.bodyZ);
            fang.rotation.z = ang - Math.PI * 0.5;
            if (i === 1) fang.scale.set(1.18, 1.24, 1.08);
            animGroup.add(fang);
        }
        fangGeo.dispose();
    }

    const backPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts(L.rBackPlate, 0.96), 0.014 * S, 0.004 * S, {
        axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.08);
    const backPlate = markNamedPart(makeMesh('shield_back_plate', backPlateGeo, matBasalt));
    backPlate.position.set(0, 0, L.bodyBackZ - 0.002 * S);
    animGroup.add(backPlate);
    backPlateGeo.dispose();

    const ribHGeo = makeRoundedBox(L.rBackPlate * 1.72, 0.032 * S, 0.014 * S, 0.005 * S, 2, 2.4);
    const ribH = markNamedPart(makeMesh('shield_back_rib_h', ribHGeo, matIron));
    ribH.position.set(0, 0, L.bodyBackZ - 0.008 * S);
    animGroup.add(ribH);
    ribHGeo.dispose();

    const ribVGeo = makeRoundedBox(0.032 * S, L.rBackPlate * 1.72, 0.014 * S, 0.005 * S, 2, 2.4);
    const ribV = markNamedPart(makeMesh('shield_back_rib_v', ribVGeo, matIron));
    ribV.position.set(0, 0, L.bodyBackZ - 0.015 * S);
    animGroup.add(ribV);
    ribVGeo.dispose();

    const padGeo = makeRoundedBox(0.095 * S, 0.125 * S, 0.018 * S, 0.008 * S, 2, 2.4);
    const knucklePad = markNamedPart(makeMesh('shield_knuckle_pad', padGeo, matLeather));
    knucklePad.position.set(0, 0, L.bodyBackZ - 0.022 * S);
    animGroup.add(knucklePad);
    padGeo.dispose();

    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matRim, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    for (const sy of [-1, 1]) {
        const bracketGeo = makeTaperedTube([
            [0, sy * (L.gripLen * 0.44), 0.0],
            [0, sy * (L.gripLen * 0.56), 0.024 * S],
            [0, sy * (L.gripLen * 0.64), L.bodyBackZ + 0.008 * S]
        ], [0.014 * S, 0.015 * S, 0.016 * S], 10, 8, { profile: 'strap', aspect: 0.45, normalHint: [1, 0, 0] });
        animGroup.add(makeMesh(`shield_grip_bracket_${sy > 0 ? 'top' : 'bot'}`, bracketGeo, matIron));
        bracketGeo.dispose();
    }

    const buckleGeo = makeRoundedBox(0.022 * S, 0.030 * S, 0.012 * S, 0.004 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const strapX = sx * (L.rBackPlate * 0.46);
        const strapGeo = makeTaperedTube([
            [strapX, -0.062 * S, L.bodyBackZ + 0.002 * S],
            [strapX, -0.032 * S, L.bodyBackZ - 0.036 * S],
            [strapX, 0.032 * S, L.bodyBackZ - 0.036 * S],
            [strapX, 0.062 * S, L.bodyBackZ + 0.002 * S]
        ], 0.015 * S, 12, 8, { profile: 'strap', aspect: 0.32, normalHint: [0, 0, 1] });
        animGroup.add(makeMesh(`shield_rear_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matLeather));
        strapGeo.dispose();

        const buckle = makeMesh(`shield_strap_buckle_${sx > 0 ? 'l' : 'r'}`, buckleGeo, matRim);
        buckle.position.set(strapX, 0, L.bodyBackZ - 0.038 * S);
        animGroup.add(buckle);
    }
    buckleGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, 0, L.bossFrontZ + 0.024 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_buckler_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}