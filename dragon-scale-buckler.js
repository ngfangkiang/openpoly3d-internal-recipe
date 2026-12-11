// Asset: dragon_scale_buckler | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (aegis_shield) | Rig: handheld_showcase | Pivot: grip-center (+Z face)

export const meta = {
    id: 'dragon_scale_buckler',
    name: 'Dragon Scale Buckler',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'parry_buckler', 'energy_core'],
    sceneTags: ['weapon', 'shield', 'buckler', 'dragon', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bucklerRadius: { type: 'number', group: 'proportion', default: 0.27, min: 0.22, max: 0.34, step: 0.02 },
        bossDepth: { type: 'number', group: 'proportion', default: 0.085, min: 0.06, max: 0.12, step: 0.01 },
        rimSpikes: { type: 'select', group: 'structure', default: 'crowned', options: ['none', 'quad', 'crowned'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Elder Buckler', values: { rarity: 'legendary', accentColor: '', bucklerRadius: 0.27, bossDepth: 0.085, rimSpikes: 'crowned', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cobalt Squire Targe', values: { rarity: 'rare', accentColor: '', bucklerRadius: 0.22, bossDepth: 0.06, rimSpikes: 'none', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Wyrmlord Great Buckler', values: { rarity: 'legendary', accentColor: '', bucklerRadius: 0.34, bossDepth: 0.12, rimSpikes: 'crowned', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember Drake Aegis', values: { rarity: 'epic', accentColor: '#FF5E1A', bucklerRadius: 0.29, bossDepth: 0.095, rimSpikes: 'crowned', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Amethyst Fang Parrier', values: { rarity: 'epic', accentColor: '#00E5FF', bucklerRadius: 0.26, bossDepth: 0.105, rimSpikes: 'quad', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['dragonbone_longsword', 'wyrm_knight_helm', 'drake_fang_dagger', 'obsidian_loot_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeLatheProfile, makeRoundedBox,
        makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bucklerRadius = clamp(options.bucklerRadius, 0.22, 0.34, 0.27);
    const bossDepth = clamp(options.bossDepth, 0.06, 0.12, 0.085);
    const rimSpikes = pick(options.rimSpikes, ['none', 'quad', 'crowned'], 'crowned');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bucklerRadius, bossDepth, rimSpikes, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { scales: '#2E5A88', scalesAlt: '#24476C', rim: '#9AA6B5', iron: '#2C333F', leather: '#4A3222', horn: '#D8CEB8', cloth: '#2F6FD6', glow: '#00E5FF' },
        epic: { scales: '#4E3268', scalesAlt: '#3B2352', rim: '#C49B54', iron: '#252330', leather: '#3C2832', horn: '#DDD2C4', cloth: '#8A3B6B', glow: '#FF3B6B' },
        legendary: { scales: '#9E2B35', scalesAlt: '#7C1F28', rim: '#D4A24C', iron: '#2C313A', leather: '#5A3A22', horn: '#E8DCC4', cloth: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rShield: bucklerRadius * S,
        plateZ: 0.062 * S,
        plateThick: 0.032 * S,
        bossD: bossDepth * S,
        rBoss: bucklerRadius * 0.35 * S,
        rRimIn: bucklerRadius * 0.82 * S,
        rRimOut: bucklerRadius * 1.03 * S,
        gripLen: 0.165 * S,
        rGrip: 0.021 * S
    });

    const matScales = makeMat('mat_buckler_scales', 'primary_surface', {
        color: pal.scales, roughness: 0.44, metalness: 0.08, microKind: 'scales', weathering: roleProfile.weatheringPreset
    });
    const matScalesAlt = makeMat('mat_buckler_scales_alt', 'primary_surface', {
        color: pal.scalesAlt, roughness: 0.48, metalness: 0.06, microKind: 'scales', weathering: roleProfile.weatheringPreset
    });
    const matRim = makeMat('mat_buckler_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_buckler_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matLeather = makeMat('mat_buckler_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matHorn = makeMat('mat_buckler_horn', 'organic_skin', {
        color: pal.horn, roughness: 0.58, metalness: 0.02, microKind: 'horn_bone'
    });
    const matCloth = makeMat('mat_buckler_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_buckler_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_buckler_scales) matByName.mat_buckler_scales.color.set(p.scales);
        if (matByName.mat_buckler_scales_alt) matByName.mat_buckler_scales_alt.color.set(p.scalesAlt);
        if (matByName.mat_buckler_rim) matByName.mat_buckler_rim.color.set(p.rim);
        if (matByName.mat_buckler_iron) matByName.mat_buckler_iron.color.set(p.iron);
        if (matByName.mat_buckler_leather) matByName.mat_buckler_leather.color.set(p.leather);
        if (matByName.mat_buckler_horn) matByName.mat_buckler_horn.color.set(p.horn);
        if (matByName.mat_buckler_cloth) matByName.mat_buckler_cloth.color.set(p.cloth);
        if (matByName.mat_buckler_gem) {
            matByName.mat_buckler_gem.color.set(g);
            setDayEmissive(matByName.mat_buckler_gem, g, 0.38);
            setNightEmissive(matByName.mat_buckler_gem, g, 1.50);
        }
    });

    // 1. Primary Convex Forged Backing Dome (+Z facing via rotation.x = +PI/2)
    const domeBackY = -L.plateThick * 0.5;
    const domeFrontY = L.plateThick * 0.5;
    const domeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, domeBackY],
        [L.rShield * 0.88, domeBackY],
        [L.rShield * 0.96, domeBackY + 0.008 * S],
        [L.rShield * 0.97, domeFrontY - 0.004 * S],
        [L.rShield * 0.82, domeFrontY + 0.014 * S],
        [L.rShield * 0.45, domeFrontY + 0.028 * S],
        [0, domeFrontY + 0.034 * S]
    ], 24), 0.12);
    const domeMesh = markNamedPart(makeMesh('buckler_body_dome', domeGeo, matIron));
    domeMesh.position.set(0, 0, L.plateZ);
    domeMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(domeMesh);
    domeGeo.dispose();

    // 2. Sculpted Scalloped Forged Outer Rim Ring
    const rimOuterPts = [];
    const rimInnerPts = [];
    const rimSegs = 24;
    for (let i = 0; i < rimSegs; i++) {
        const a = (i / rimSegs) * Math.PI * 2;
        const scallop = 1.0 + (i % 2 === 0 ? 0.032 : -0.012);
        rimOuterPts.push([Math.cos(a) * L.rRimOut * scallop, Math.sin(a) * L.rRimOut * scallop]);
        rimInnerPts.push([Math.cos(a) * L.rRimIn, Math.sin(a) * L.rRimIn]);
    }
    const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rimOuterPts, L.plateThick * 1.24, 0.010 * S, {
        axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2, holes: [rimInnerPts]
    }), 0.16);
    const rimMesh = markNamedPart(makeMesh('buckler_forged_rim', rimGeo, matRim));
    rimMesh.position.set(0, 0, L.plateZ + 0.004 * S);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    // Rim Domed Rivets + Asymmetric Battle-Scarred Clamp
    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const rMid = (L.rRimIn + L.rRimOut) * 0.5;
        const riv = makeMesh(`rim_rivet_${i}`, rivetGeo, matIron);
        riv.scale.set(1, 1, 0.65);
        riv.position.set(Math.cos(a) * rMid, Math.sin(a) * rMid, L.plateZ + L.plateThick * 0.66);
        animGroup.add(riv);
    }
    const clampAng = Math.PI * 0.75;
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, L.plateThick * 1.55, 0.010 * S, 2, 2.4));
    const clampMesh = markNamedPart(makeMesh('buckler_asymmetric_clamp', clampGeo, matRim));
    clampMesh.position.set(Math.cos(clampAng) * L.rShield * 0.92, Math.sin(clampAng) * L.rShield * 0.92, L.plateZ + 0.005 * S);
    clampMesh.rotation.z = clampAng - Math.PI * 0.5;
    animGroup.add(clampMesh);
    clampGeo.dispose();

    // 3. Layered Shingled Dragon Scales (Outer Ring + Inner Ring, Stepped in Z)
    const scaleOuterH = L.rShield * 0.44;
    const scaleOuterW = L.rShield * 0.30;
    const scaleOuterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, scaleOuterH * 0.58],
        [scaleOuterW * 0.52, scaleOuterH * 0.10],
        [scaleOuterW * 0.38, -scaleOuterH * 0.44],
        [0, -scaleOuterH * 0.54],
        [-scaleOuterW * 0.38, -scaleOuterH * 0.44],
        [-scaleOuterW * 0.52, scaleOuterH * 0.10]
    ], 0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.15);

    const outerCount = 10;
    for (let i = 0; i < outerCount; i++) {
        const a = (i / outerCount) * Math.PI * 2;
        const rPos = L.rShield * 0.62;
        const scMesh = makeMesh(`dragon_scale_outer_${i}`, scaleOuterGeo, i % 2 === 0 ? matScales : matScalesAlt);
        scMesh.position.set(Math.cos(a) * rPos, Math.sin(a) * rPos, L.plateZ + L.plateThick * 0.5 + 0.012 * S + (i % 2) * 0.004 * S);
        scMesh.rotation.set(0, 0, a - Math.PI * 0.5);
        scMesh.rotateX(-0.18);
        animGroup.add(scMesh);
    }
    scaleOuterGeo.dispose();

    const scaleInnerH = L.rShield * 0.34;
    const scaleInnerW = L.rShield * 0.24;
    const scaleInnerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, scaleInnerH * 0.56],
        [scaleInnerW * 0.50, scaleInnerH * 0.08],
        [scaleInnerW * 0.34, -scaleInnerH * 0.42],
        [0, -scaleInnerH * 0.50],
        [-scaleInnerW * 0.34, -scaleInnerH * 0.42],
        [-scaleInnerW * 0.50, scaleInnerH * 0.08]
    ], 0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.15);

    const innerCount = 6;
    for (let i = 0; i < innerCount; i++) {
        const a = (i / innerCount) * Math.PI * 2 + Math.PI / 6;
        const rPos = L.rShield * 0.40;
        const scMesh = makeMesh(`dragon_scale_inner_${i}`, scaleInnerGeo, i % 2 === 0 ? matScalesAlt : matScales);
        scMesh.position.set(Math.cos(a) * rPos, Math.sin(a) * rPos, L.plateZ + L.plateThick * 0.5 + 0.028 * S);
        scMesh.rotation.set(0, 0, a - Math.PI * 0.5);
        scMesh.rotateX(-0.22);
        animGroup.add(scMesh);
    }
    scaleInnerGeo.dispose();

    // 4. Central Forged Dragon Boss, 4 Claw Prongs & core_pivot Ember Eye
    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBoss * 1.15, 0],
        [L.rBoss * 1.12, L.bossD * 0.24],
        [L.rBoss * 0.92, L.bossD * 0.42],
        [L.rBoss * 0.80, L.bossD * 0.68],
        [L.rBoss * 0.58, L.bossD * 0.72],
        [0, L.bossD * 0.58]
    ], 16), 0.16);
    const bossMesh = markNamedPart(makeMesh('buckler_central_boss', bossGeo, matRim));
    bossMesh.position.set(0, 0, L.plateZ + L.plateThick * 0.5 + 0.016 * S);
    bossMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(bossMesh);
    bossGeo.dispose();

    const bossFrontZ = L.plateZ + L.plateThick * 0.5 + 0.016 * S + L.bossD * 0.66;
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        const clawPts = [
            [ca * L.rBoss * 1.02, sa * L.rBoss * 1.02, L.plateZ + L.plateThick * 0.5 + 0.022 * S],
            [ca * L.rBoss * 0.86, sa * L.rBoss * 0.86, bossFrontZ + 0.012 * S],
            [ca * L.rBoss * 0.42, sa * L.rBoss * 0.42, bossFrontZ + 0.026 * S]
        ];
        const clawGeo = bakeConvexEdgeHighlight(makeTaperedTube(clawPts, [0.018 * S, 0.014 * S, 0.005 * S], 10, 8, { profile: 'd_trim' }), 0.14);
        animGroup.add(makeMesh(`boss_claw_prong_${i}`, clawGeo, matIron));
        clawGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, bossFrontZ + 0.008 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBoss * 0.48, 0)));
    const gemMesh = makeMesh('buckler_dragon_eye_gem', gemGeo, matGem, false);
    gemMesh.scale.set(0.76, 1.12, 0.56);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    const slitGeo = makeRoundedBox(L.rBoss * 0.12, L.rBoss * 0.64, L.rBoss * 0.18, 0.004 * S, 2, 2.4);
    const slitMesh = makeMesh('buckler_eye_slit', slitGeo, matIron, false);
    slitMesh.position.set(0, 0, L.rBoss * 0.24);
    corePivot.add(slitMesh);
    slitGeo.dispose();

    // 5. Upper Rim Heraldic Crest Medallion + 256px Circular Decal
    const crestPlateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.046 * S, 0.012 * S], [0.040 * S, 0.018 * S], [0, 0.018 * S]
    ], 16), 0.14);
    const crestPlate = markNamedPart(makeMesh('buckler_crest_medallion', crestPlateGeo, matRim));
    crestPlate.position.set(0, L.rShield * 0.88, L.plateZ + L.plateThick * 0.5 + 0.008 * S);
    crestPlate.rotation.x = Math.PI * 0.5;
    animGroup.add(crestPlate);
    crestPlateGeo.dispose();

    const crestDecalMat = makeCanvasDecal('mat_buckler_crest_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.rim;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.72, h * 0.52);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.lineTo(w * 0.28, h * 0.52);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(w * 0.46, h * 0.30, w * 0.08, h * 0.40);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.32 });
    mountSurfaceDecal('buckler_crest_decal', crestPlate, crestDecalMat, [0.068 * S, 0.068 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 6. Conditional Structure Knob: Rim Dragon-Fang Spikes & Crown Horns
    if (rimSpikes === 'quad' || rimSpikes === 'crowned') {
        const spikeAngles = rimSpikes === 'crowned'
            ? [Math.PI * 0.36, Math.PI * 0.64, Math.PI * 0.05, Math.PI * 0.95, -Math.PI * 0.24, -Math.PI * 0.76, -Math.PI * 0.5]
            : [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.25, -Math.PI * 0.75];

        const collarGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.020 * S, 0.022 * S], [0.015 * S, 0.026 * S], [0, 0.026 * S]
        ], 10);

        for (let i = 0; i < spikeAngles.length; i++) {
            const a = spikeAngles[i];
            const isCrownHorn = rimSpikes === 'crowned' && i < 2;
            const len = (isCrownHorn ? 0.115 : 0.072) * S;
            const ca = Math.cos(a);
            const sa = Math.sin(a);
            const rStart = L.rRimOut * 0.92;
            const bendDir = isCrownHorn ? (i === 0 ? -1 : 1) : 0;
            const tx = -sa * bendDir;
            const ty = ca * bendDir;

            const collar = makeMesh(`rim_spike_collar_${i}`, collarGeo, matRim);
            collar.position.set(ca * rStart, sa * rStart, L.plateZ + 0.004 * S);
            collar.rotation.z = a - Math.PI * 0.5;
            animGroup.add(collar);

            const spPts = [
                [ca * (rStart - 0.006 * S), sa * (rStart - 0.006 * S), L.plateZ + 0.004 * S],
                [ca * (rStart + len * 0.55) + tx * 0.018 * S, sa * (rStart + len * 0.55) + ty * 0.018 * S, L.plateZ + 0.016 * S],
                [ca * (rStart + len) + tx * 0.008 * S, sa * (rStart + len) + ty * 0.008 * S, L.plateZ + 0.028 * S]
            ];
            const spGeo = bakeConvexEdgeHighlight(makeTaperedTube(spPts, [isCrownHorn ? 0.022 * S : 0.017 * S, 0.013 * S, 0.003 * S], 10, 8), 0.12);
            animGroup.add(makeMesh(`rim_dragon_fang_${i}`, spGeo, matHorn));
            spGeo.dispose();
        }
        collarGeo.dispose();
    }

    // 7. Skinned Bottom Dragon-Banner Tassel (<= 0.15 m)
    const tasselRingGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
    const tasselRing = makeMesh('buckler_tassel_ring', tasselRingGeo, matRim);
    tasselRing.position.set(0, -L.rRimOut - 0.008 * S, L.plateZ + 0.002 * S);
    animGroup.add(tasselRing);
    tasselRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -L.rRimOut - 0.016 * S, L.plateZ + 0.002 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('buckler_tassel', [
        [0, 0, 0], [0.008 * S, -0.068 * S, -0.008 * S], [0.012 * S, -0.138 * S, -0.014 * S]
    ], [0.022 * S, 0.032 * S, 0.010 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 8. Detailed -Z Rear Ergonomics: Grip Bar at [0,0,0], Iron Braces, Cushion & Leather Straps
    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matRim, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Twin Arched Forged Iron Grip Brackets (bridging grip at z=0 into rear plate at z=plateZ)
    for (const sy of [-1, 1]) {
        const bPts = [
            [0, sy * (L.gripLen * 0.44), -0.002 * S],
            [0, sy * (L.gripLen * 0.56), L.plateZ * 0.48],
            [0, sy * (L.gripLen * 0.72), L.plateZ]
        ];
        const bGeo = bakeConvexEdgeHighlight(makeTaperedTube(bPts, [0.015 * S, 0.016 * S, 0.018 * S], 10, 8, { profile: 'strap', aspect: 0.55 }), 0.12);
        animGroup.add(makeMesh(`rear_grip_bracket_${sy > 0 ? 'top' : 'bot'}`, bGeo, matIron));
        bGeo.dispose();
    }

    // Rear Cross-Brace Iron Ribs (stepped in Z to eliminate coplanar overlap)
    const braceVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.rShield * 1.56, 0.016 * S, 0.005 * S, 2, 2.4));
    const braceV = markNamedPart(makeMesh('rear_brace_vertical', braceVGeo, matIron));
    braceV.position.set(0, 0, L.plateZ - L.plateThick * 0.5 - 0.002 * S);
    animGroup.add(braceV);
    braceVGeo.dispose();

    const braceHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rShield * 1.56, 0.038 * S, 0.016 * S, 0.005 * S, 2, 2.4));
    const braceH = markNamedPart(makeMesh('rear_brace_horizontal', braceHGeo, matIron));
    braceH.position.set(0, 0, L.plateZ - L.plateThick * 0.5 - 0.009 * S);
    animGroup.add(braceH);
    braceHGeo.dispose();

    // Quilted Leather Forearm Cushion Pad + Twin Buckled Arm Straps on -Z
    const padGeo = makeRoundedBox(0.115 * S, 0.145 * S, 0.022 * S, 0.010 * S, 2, 2.4);
    const padMesh = markNamedPart(makeMesh('rear_forearm_cushion', padGeo, matLeather));
    padMesh.position.set(-L.rShield * 0.34, 0, L.plateZ - L.plateThick * 0.5 - 0.012 * S);
    animGroup.add(padMesh);
    padGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.034 * S, 0.014 * S, 0.004 * S, 2, 2.4));
    for (const sy of [-1, 1]) {
        const yS = sy * (L.rShield * 0.28);
        const strapPts = [
            [-L.rShield * 0.60, yS, L.plateZ - L.plateThick * 0.40],
            [-L.rShield * 0.48, yS, L.plateZ - L.plateThick * 0.5 - 0.048 * S],
            [-L.rShield * 0.20, yS, L.plateZ - L.plateThick * 0.5 - 0.048 * S],
            [-L.rShield * 0.08, yS, L.plateZ - L.plateThick * 0.40]
        ];
        const strapGeo = makeTaperedTube(strapPts, 0.016 * S, 12, 8, { profile: 'strap', aspect: 0.32 });
        animGroup.add(makeMesh(`rear_arm_strap_${sy > 0 ? 'top' : 'bot'}`, strapGeo, matLeather));
        strapGeo.dispose();

        const bkl = makeMesh(`rear_strap_buckle_${sy > 0 ? 'top' : 'bot'}`, buckleGeo, matRim);
        bkl.position.set(-L.rShield * 0.34, yS, L.plateZ - L.plateThick * 0.5 - 0.052 * S);
        animGroup.add(bkl);

        for (const sx of [-1, 1]) {
            const rRiv = makeMesh(`rear_brace_rivet_${sy > 0 ? 't' : 'b'}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matRim);
            rRiv.scale.set(1, 1, 0.6);
            rRiv.position.set(sx * L.rShield * 0.62, sy * 0.001, L.plateZ - L.plateThick * 0.5 - 0.016 * S);
            animGroup.add(rRiv);
        }
    }
    buckleGeo.dispose();
    rivetGeo.dispose();

    // 9. Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, 0, bossFrontZ + L.rBoss * 0.42], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_buckler_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}