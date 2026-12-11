// Asset: golden_katana | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi golden samurai katana with mokko tsuba, spiral ito tsuka, curved nagasa, and skinned pommel tassel.
// Rig: handheld_showcase (grip-center [0,0,0], core_pivot energy gem, optional 3-bone tassel chain).

export const meta = {
    id: 'golden_katana',
    name: 'Golden Katana',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'katana', 'sword', 'samurai', 'feudal_japan', 'golden', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.88, min: 0.68, max: 1.08, step: 0.08 },
        tsubaDiameter: { type: 'number', group: 'proportion', default: 0.16, min: 0.12, max: 0.22, step: 0.02 },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Shogun Golden Katana', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.88, tsubaDiameter: 0.16, hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wakizashi Shortblade', values: { rarity: 'rare', accentColor: '', bladeLength: 0.68, tsubaDiameter: 0.12, hasPommelTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Imperial Odachi', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.08, tsubaDiameter: 0.22, hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Spirit Blade', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.96, tsubaDiameter: 0.16, hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sunfire Guard Katana', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.80, tsubaDiameter: 0.20, hasPommelTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['samurai_shogun_armor', 'jade_wakizashi_dagger', 'golden_oni_kabuto', 'lacquer_katana_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeSmoothBlob, makeTaperedTube, makeFaceted,
        makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.68, 1.08, 0.88);
    const tsubaDiameter = clamp(options.tsubaDiameter, 0.12, 0.22, 0.16);
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, tsubaDiameter, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#D8E0EA', gold: '#C8A24A', core: '#2E3440', wrap: '#2A3F5F', samegawa: '#E8DFCF', tassel: '#2F6FD6', glow: '#38BDF8' },
        epic: { blade: '#E4D4A8', gold: '#B889E0', core: '#232533', wrap: '#3B2547', samegawa: '#F0E6D8', tassel: '#A371F7', glow: '#A371F7' },
        legendary: { blade: '#F2CC60', gold: '#D4A24C', core: '#2A2D34', wrap: '#7D1E28', samegawa: '#F5EAD6', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.28 * S,
        rGrip: 0.024 * S,
        rTsuba: tsubaDiameter * 0.5 * S,
        tsubaThickY: 0.022 * S,
        tsubaY: 0.175 * S,
        habakiH: 0.072 * S,
        habakiW: 0.048 * S,
        habakiD: 0.098 * S,
        bladeLen: bladeLength * S,
        bladeThickX: 0.036 * S,
        bladeBaseChord: 0.090 * S,
        bladeTipChord: 0.068 * S,
        soriMax: 0.058 * S
    });

    const matBlade = makeMat('mat_katana_blade', 'metal_hardware', { color: pal.blade, roughness: 0.20, metalness: 0.56, hdrMetalness: 0.94 });
    const matGold = makeMat('mat_katana_gold', 'metal_hardware', { color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
    const matCore = makeMat('mat_katana_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matWrap = makeMat('mat_katana_wrap', 'secondary_trim', { color: pal.wrap, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matSamegawa = makeMat('mat_katana_samegawa', 'primary_surface', { color: pal.samegawa, roughness: 0.78, metalness: 0.02, microKind: 'scales' });
    const matTassel = makeMat('mat_katana_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_katana_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_katana_blade) matByName.mat_katana_blade.color.set(p.blade);
        if (matByName.mat_katana_gold) matByName.mat_katana_gold.color.set(p.gold);
        if (matByName.mat_katana_wrap) matByName.mat_katana_wrap.color.set(p.wrap);
        if (matByName.mat_katana_samegawa) matByName.mat_katana_samegawa.color.set(p.samegawa);
        if (matByName.mat_katana_tassel) matByName.mat_katana_tassel.color.set(p.tassel);
        if (matByName.mat_katana_gem) {
            matByName.mat_katana_gem.color.set(g);
            setDayEmissive(matByName.mat_katana_gem, g, 0.35);
            setNightEmissive(matByName.mat_katana_gem, g, 1.45);
        }
    });

    const gripBotY = -L.gripLen * 0.5;
    const gripTopY = L.gripLen * 0.5;
    const tsukaCoreGeo = makeLatheProfile([
        [0, gripBotY],
        [L.rGrip * 1.06, gripBotY],
        [L.rGrip * 1.02, gripBotY + L.gripLen * 0.25],
        [L.rGrip * 0.96, 0],
        [L.rGrip * 1.02, gripTopY - L.gripLen * 0.25],
        [L.rGrip * 1.08, gripTopY],
        [0, gripTopY]
    ], 16, [0.84, 1.0, 1.18]);
    const tsukaCore = markNamedPart(makeMesh('katana_tsuka_core', tsukaCoreGeo, matSamegawa));
    animGroup.add(tsukaCore);
    tsukaCoreGeo.dispose();

    const evalGripR = (y) => {
        const u = Math.abs(y) / (L.gripLen * 0.5);
        return L.rGrip * (0.98 + 0.08 * u * u) * 1.04;
    };
    const wrapGeoA = wrapRibbonOnSurface(evalGripR, gripBotY + 0.022 * S, gripTopY - 0.022 * S, {
        turns: 4.5, samples: 48, thickness: 0.0055 * S, width: 0.015 * S, embed: 0.002 * S, startDeg: 0, profile: 'strap'
    });
    const wrapA = markNamedPart(makeMesh('katana_ito_wrap_a', wrapGeoA, matWrap));
    wrapA.scale.set(0.84, 1.0, 1.18);
    animGroup.add(wrapA);
    wrapGeoA.dispose();

    const wrapGeoB = wrapRibbonOnSurface(evalGripR, gripBotY + 0.022 * S, gripTopY - 0.022 * S, {
        turns: -4.5, samples: 48, thickness: 0.0050 * S, width: 0.014 * S, embed: 0.002 * S, startDeg: 180, profile: 'strap'
    });
    const wrapB = makeMesh('katana_ito_wrap_b', wrapGeoB, matWrap);
    wrapB.scale.set(0.84, 1.0, 1.18);
    animGroup.add(wrapB);
    wrapGeoB.dispose();

    const menukiGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.011 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 0.45, scaleY: 1.55, scaleZ: 0.85, seed: 17 }));
    for (const sx of [-1, 1]) {
        const menuki = makeMesh(`katana_menuki_${sx > 0 ? 'l' : 'r'}`, menukiGeo, matGold);
        menuki.position.set(sx * (L.rGrip * 0.88 + 0.003 * S), sx * 0.022 * S, 0);
        animGroup.add(menuki);
    }
    menukiGeo.dispose();

    const mekugiGeo = makeLatheProfile([
        [0, -0.024 * S], [0.0055 * S, -0.024 * S], [0.0055 * S, 0.024 * S], [0, 0.024 * S]
    ], 8);
    const mekugi = makeMesh('katana_mekugi_pin', mekugiGeo, matGold);
    mekugi.rotation.z = Math.PI * 0.5;
    mekugi.position.set(0, gripTopY - 0.042 * S, 0);
    animGroup.add(mekugi);
    mekugiGeo.dispose();

    const fuchiGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S], [L.rGrip * 1.14, -0.016 * S], [L.rGrip * 1.24, -0.008 * S],
        [L.rGrip * 1.26, 0.010 * S], [L.rGrip * 1.18, 0.016 * S], [0, 0.016 * S]
    ], 16, [0.88, 1.0, 1.22]));
    const fuchi = markNamedPart(makeMesh('katana_fuchi', fuchiGeo, matGold));
    fuchi.position.set(0, gripTopY + 0.002 * S, 0);
    animGroup.add(fuchi);
    fuchiGeo.dispose();

    const kashiraGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.024 * S], [L.rGrip * 0.72, -0.022 * S], [L.rGrip * 1.16, -0.010 * S],
        [L.rGrip * 1.24, 0.008 * S], [L.rGrip * 1.14, 0.016 * S], [0, 0.016 * S]
    ], 16, [0.88, 1.0, 1.22]));
    const kashira = markNamedPart(makeMesh('katana_kashira', kashiraGeo, matGold));
    const kashiraY = gripBotY - 0.006 * S;
    kashira.position.set(0, kashiraY, 0);
    animGroup.add(kashira);
    kashiraGeo.dispose();

    const kashiraBandGeo = makeLatheProfile([
        [0, -0.006 * S], [L.rGrip * 1.28, -0.006 * S], [L.rGrip * 1.28, 0.006 * S], [0, 0.006 * S]
    ], 16, [0.88, 1.0, 1.22]);
    const kashiraBand = makeMesh('katana_kashira_band', kashiraBandGeo, matCore);
    kashiraBand.position.set(0, kashiraY + 0.010 * S, 0);
    animGroup.add(kashiraBand);
    kashiraBandGeo.dispose();

    const seppaGeo = makeLatheProfile([
        [0, -0.006 * S], [L.rGrip * 1.48, -0.006 * S], [L.rGrip * 1.54, 0], [L.rGrip * 1.48, 0.006 * S], [0, 0.006 * S]
    ], 16, [0.92, 1.0, 1.32]);
    const seppaLower = makeMesh('katana_seppa_lower', seppaGeo, matCore);
    seppaLower.position.set(0, L.tsubaY - L.tsubaThickY * 0.5 - 0.004 * S, 0);
    animGroup.add(seppaLower);
    const seppaUpper = makeMesh('katana_seppa_upper', seppaGeo, matCore);
    seppaUpper.position.set(0, L.tsubaY + L.tsubaThickY * 0.5 + 0.004 * S, 0);
    animGroup.add(seppaUpper);
    seppaGeo.dispose();

    const tsubaPts = [];
    const tsubaSegs = 24;
    for (let i = 0; i < tsubaSegs; i++) {
        const ang = (i / tsubaSegs) * Math.PI * 2;
        const lobe = 1.0 - 0.14 * Math.pow(Math.abs(Math.sin(ang * 2)), 2.2);
        const rx = L.rTsuba * 0.90 * lobe;
        const rz = L.rTsuba * 1.08 * lobe;
        tsubaPts.push([Math.cos(ang) * rx, Math.sin(ang) * rz]);
    }
    const tsubaGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tsubaPts, L.tsubaThickY, 0.007 * S, {
        axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.15);
    const tsubaMesh = markNamedPart(makeMesh('katana_tsuba', tsubaGeo, matGold));
    tsubaMesh.position.set(0, L.tsubaY, 0);
    animGroup.add(tsubaMesh);
    tsubaGeo.dispose();

    const innerRingPts = [];
    for (let i = 0; i < 20; i++) {
        const ang = (i / 20) * Math.PI * 2;
        innerRingPts.push([Math.cos(ang) * L.rTsuba * 0.68, Math.sin(ang) * L.rTsuba * 0.80]);
    }
    const tsubaInnerGeo = makeBeveledExtrude(innerRingPts, L.tsubaThickY + 0.006 * S, 0.003 * S, {
        axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 2
    });
    const tsubaInner = makeMesh('katana_tsuba_inlay', tsubaInnerGeo, matCore);
    tsubaInner.position.set(0, L.tsubaY, 0);
    animGroup.add(tsubaInner);
    tsubaInnerGeo.dispose();

    const rStud = 0.011 * S;
    const studGeo = new THREE.SphereGeometry(rStud, 8, 6);
    const studOffsets = [
        [L.rTsuba * 0.72, 0], [-L.rTsuba * 0.72, 0],
        [0, L.rTsuba * 0.86], [0, -L.rTsuba * 0.86]
    ];
    for (let i = 0; i < studOffsets.length; i++) {
        const [sx, sz] = studOffsets[i];
        const stud = makeMesh(`katana_tsuba_stud_${i + 1}`, studGeo, matBlade);
        stud.position.set(sx, L.tsubaY + L.tsubaThickY * 0.5 + 0.002 * S, sz);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, 0.030 * S, 0.008 * S, 2, 2.5));
    const coreBezel = makeMesh('katana_core_bezel', bezelGeo, matGold);
    coreBezel.position.set(0, L.tsubaY, L.rTsuba * 1.02);
    animGroup.add(coreBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.tsubaY, L.rTsuba * 1.12], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    corePivot.add(makeMesh('katana_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const habakiBaseY = L.tsubaY + L.tsubaThickY * 0.5 + 0.006 * S;
    const habakiPts = [
        [-L.habakiD * 0.48, 0],
        [L.habakiD * 0.52, 0],
        [L.habakiD * 0.47, L.habakiH],
        [-L.habakiD * 0.44, L.habakiH]
    ];
    const habakiGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(habakiPts, L.habakiW, 0.007 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.14);
    const habakiMesh = markNamedPart(makeMesh('katana_habaki', habakiGeo, matGold));
    habakiMesh.position.set(0, habakiBaseY, 0);
    animGroup.add(habakiMesh);
    habakiGeo.dispose();

    const habakiRidgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.habakiW * 1.10, 0.016 * S, L.habakiD * 0.96, 0.005 * S, 2, 2.4));
    const habakiRidge = makeMesh('katana_habaki_ridge', habakiRidgeGeo, matCore);
    habakiRidge.position.set(0, habakiBaseY + L.habakiH - 0.006 * S, 0);
    animGroup.add(habakiRidge);
    habakiRidgeGeo.dispose();

    const crestMat = makeCanvasDecal('mat_katana_mon', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 10;
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.ellipse(cx + Math.cos(a) * w * 0.18, cy + Math.sin(a) * h * 0.18, w * 0.11, h * 0.055, a, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.fillStyle = pal.gold;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.30, clipCircle: true });
    mountSurfaceDecal('katana_habaki_mon_l', habakiMesh, crestMat, [0.038 * S, 0.038 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('katana_habaki_mon_r', habakiMesh, crestMat, [0.038 * S, 0.038 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    const bladeBaseY = habakiBaseY + L.habakiH - 0.020 * S;
    const evalSori = (t) => -L.soriMax * t * t;
    const evalChord = (t) => L.bladeBaseChord + (L.bladeTipChord - L.bladeBaseChord) * t;

    const spineEdgePts = [];
    const cuttingEdgePts = [];
    const segs = 12;
    for (let i = 0; i <= segs; i++) {
        const t = (i / segs) * 0.84;
        const sori = evalSori(t);
        const halfC = evalChord(t) * 0.5;
        spineEdgePts.push([sori - halfC * 0.92, t * L.bladeLen]);
        cuttingEdgePts.push([sori + halfC * 1.08, t * L.bladeLen]);
    }
    const kissakiSteps = [0.90, 0.95, 1.0];
    for (let i = 0; i < kissakiSteps.length; i++) {
        const t = kissakiSteps[i];
        const frac = (t - 0.84) / 0.16;
        const sori = evalSori(t);
        const halfC = evalChord(t) * 0.5;
        const spineZ = sori - halfC * 0.92;
        const frontZ = spineZ + (halfC * 2.0) * Math.pow(1.0 - frac, 0.65);
        if (i < kissakiSteps.length - 1) {
            spineEdgePts.push([spineZ, t * L.bladeLen]);
            cuttingEdgePts.push([frontZ, t * L.bladeLen]);
        } else {
            cuttingEdgePts.push([spineZ + 0.006 * S, t * L.bladeLen]);
        }
    }
    const bladePoly = [...cuttingEdgePts, ...spineEdgePts.reverse()];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePoly, L.bladeThickX, 0.009 * S, {
        axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2, bevelHighlight: 0.16
    }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('katana_blade_body', bladeGeo, matBlade));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const munePts = [];
    const muneRadii = [];
    for (let i = 0; i <= 10; i++) {
        const t = (i / 10) * 0.94;
        const sori = evalSori(t);
        const halfC = evalChord(t) * 0.5;
        munePts.push([0, bladeBaseY + t * L.bladeLen, sori - halfC * 0.92 - 0.004 * S]);
        muneRadii.push((0.0135 - 0.0045 * t) * S);
    }
    const muneGeo = makeTaperedTube(munePts, muneRadii, 18, 8, { profile: 'd_trim', aspect: 0.95, normalHint: [0, 0, -1] });
    const muneMesh = markNamedPart(makeMesh('katana_spine_mune', muneGeo, matCore));
    animGroup.add(muneMesh);
    muneGeo.dispose();

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const bohiPts = [];
        const bohiRadii = [];
        for (let i = 0; i <= 8; i++) {
            const t = 0.06 + (i / 8) * 0.72;
            const sori = evalSori(t);
            bohiPts.push([sx * (L.bladeThickX * 0.5 + 0.001 * S), bladeBaseY + t * L.bladeLen, sori - 0.010 * S]);
            bohiRadii.push((0.0052 - 0.0014 * (i / 8)) * S);
        }
        const bohiGeo = makeTaperedTube(bohiPts, bohiRadii, 14, 6, { profile: 'ribbon', aspect: 0.45, normalHint: [sx, 0, 0] });
        animGroup.add(makeMesh(`katana_bohi_${tag}`, bohiGeo, matCore));
        bohiGeo.dispose();

        if (roleProfile.enableEnergyCore) {
            const runePts = [];
            const runeRadii = [];
            for (let i = 0; i <= 6; i++) {
                const t = 0.12 + (i / 6) * 0.44;
                const sori = evalSori(t);
                runePts.push([sx * (L.bladeThickX * 0.5 + 0.002 * S), bladeBaseY + t * L.bladeLen, sori + 0.006 * S]);
                runeRadii.push(0.0036 * S);
            }
            const runeGeo = makeTaperedTube(runePts, runeRadii, 10, 6, { profile: 'ribbon', aspect: 0.40, normalHint: [sx, 0, 0] });
            animGroup.add(makeMesh(`katana_rune_${tag}`, runeGeo, matGem, false));
            runeGeo.dispose();
        }
    }

    if (hasPommelTassel) {
        const kashiraBotY = kashiraY - 0.022 * S;
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('katana_pommel_ring', ringGeo, matGold);
        pommelRing.position.set(0, kashiraBotY - 0.008 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const knotGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.10, freq: 3.0, seed: 41 });
        const tasselKnot = makeMesh('katana_tassel_knot', knotGeo, matGold);
        tasselKnot.position.set(0, kashiraBotY - 0.022 * S, 0);
        animGroup.add(tasselKnot);
        knotGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, kashiraBotY - 0.026 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('katana_tassel', [
            [0, 0, 0], [0.008 * S, -0.068 * S, -0.010 * S], [0.014 * S, -0.140 * S, -0.016 * S]
        ], [0.015 * S, 0.022 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    const tipWorldY = bladeBaseY + L.bladeLen;
    const tipWorldZ = evalSori(1.0) - L.bladeTipChord * 0.42;

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipWorldY, tipWorldZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_katana_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}