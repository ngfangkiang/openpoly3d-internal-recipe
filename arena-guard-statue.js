// Asset: arena_guard_statue | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Monumental Greco-Roman Arena Guard Statue on stepped travertine plinth with optional braziers, crest, hoplon shield & spear.

export const meta = {
    id: 'arena_guard_statue',
    name: 'Arena Guard Statue',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_statue', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['statue', 'arena', 'guard', 'greco_roman', 'monument', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carrara_bronze', options: ['carrara_bronze', 'sandstone_gold', 'obsidian_ember'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plinthHeight: { type: 'number', group: 'proportion', default: 1.25, min: 0.95, max: 1.55, step: 0.15 },
        hasBraziersAndCrest: { type: 'boolean', group: 'structure', default: true },
        hasShieldAndSpear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Carrara Arena Guard', values: { colorway: 'carrara_bronze', accentColor: '', plinthHeight: 1.25, hasBraziersAndCrest: true, hasShieldAndSpear: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Stone Sentinel', values: { colorway: 'carrara_bronze', accentColor: '', plinthHeight: 0.95, hasBraziersAndCrest: false, hasShieldAndSpear: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Sun-Gold Colossus', values: { colorway: 'sandstone_gold', accentColor: '', plinthHeight: 1.55, hasBraziersAndCrest: true, hasShieldAndSpear: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Torchlit Obsidian Guard', values: { colorway: 'obsidian_ember', accentColor: '#FF9E2C', plinthHeight: 1.25, hasBraziersAndCrest: true, hasShieldAndSpear: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Uncrested Shield Bearer', values: { colorway: 'sandstone_gold', accentColor: '#FF9E2C', plinthHeight: 1.1, hasBraziersAndCrest: false, hasShieldAndSpear: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['greco_roman_colonnade_arch', 'arena_victory_brazier', 'gladiator_weapon_rack', 'imperial_laurel_fountain'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeCurvedPatch, makeSubdividedSheet, makeTaperedTube, makeSmoothBlob,
        makeVinylHead, makeHelmetShell, makeDiamondBlade, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carrara_bronze', 'sandstone_gold', 'obsidian_ember'], 'carrara_bronze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plinthHeight = clamp(options.plinthHeight, 0.95, 1.55, 1.25);
    const hasBraziersAndCrest = options.hasBraziersAndCrest !== undefined ? Boolean(options.hasBraziersAndCrest) : true;
    const hasShieldAndSpear = options.hasShieldAndSpear !== undefined ? Boolean(options.hasShieldAndSpear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, plinthHeight, hasBraziersAndCrest, hasShieldAndSpear, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        carrara_bronze: {
            marble: '#E9E4DA', plinth: '#C8C0B2', bronze: '#7E613E', gold: '#D4A24C',
            cloak: '#A9343E', glow: '#FF9E2C'
        },
        sandstone_gold: {
            marble: '#DEC49A', plinth: '#BFA174', bronze: '#6A4E31', gold: '#E2B44E',
            cloak: '#2E5E82', glow: '#FFB838'
        },
        obsidian_ember: {
            marble: '#4B505A', plinth: '#363A42', bronze: '#8C6A44', gold: '#D89E46',
            cloak: '#8F2936', glow: '#FF7A24'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.carrara_bronze;
    const glowHex = resolveHex(accentColor, pal.glow);

    const step1H = 0.22 * S;
    const step2H = 0.20 * S;
    const corniceH = 0.22 * S;
    const plinthBodyH = Math.max(0.45 * S, plinthHeight * S - step1H - step2H - corniceH);
    const plinthTopY = step1H + step2H + plinthBodyH + corniceH - 0.04 * S;
    const subplinthH = 0.14 * S;
    const statueBaseY = plinthTopY + subplinthH - 0.02 * S;
    const legH = 0.88 * S;
    const torsoH = 0.92 * S;
    const headH = 0.56 * S;
    const hipY = statueBaseY + legH;
    const shoulderY = hipY + torsoH - 0.10 * S;
    const headBaseY = hipY + torsoH + 0.06 * S;
    const statueTopY = headBaseY + headH + (hasBraziersAndCrest ? 0.34 * S : 0.08 * S);

    const L = strictLayout({
        S,
        plinthW: 2.55 * S, plinthD: 2.55 * S,
        step1H, step2H,
        step2W: 2.08 * S, step2D: 2.08 * S,
        plinthCoreW: 1.62 * S, plinthCoreD: 1.62 * S, plinthBodyH,
        corniceW: 1.92 * S, corniceD: 1.92 * S, corniceH,
        plinthTopY,
        subplinthW: 1.44 * S, subplinthD: 1.38 * S, subplinthH,
        statueBaseY,
        legH, torsoH, headH,
        hipY, shoulderY, headBaseY, statueTopY,
        stanceHalfX: 0.26 * S,
        torsoW: 0.82 * S, torsoD: 0.52 * S,
        rShield: 0.62 * S,
        rSpear: 0.036 * S,
        rBrazier: 0.22 * S,
        brazierX: 0.96 * S,
        brazierZ: 0.96 * S,
        hasBraziersAndCrest,
        hasShieldAndSpear
    });

    const matMarble = makeMat('mat_statue_marble', 'stone_mineral', {
        color: pal.marble, roughness: 0.84, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matPlinth = makeMat('mat_plinth_stone', 'stone_mineral', {
        color: pal.plinth, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle'
    });
    const matBronze = makeMat('mat_armor_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal'
    });
    const matGold = makeMat('mat_trim_gold', 'secondary_trim', {
        color: pal.gold, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matCloak = makeMat('mat_cloak_cloth', 'cloth_accent', {
        color: pal.cloak, roughness: 0.78, metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matFlame = makeMat('mat_brazier_flame', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const plaqueMat = makeCanvasDecal('mat_arena_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#3B2C1E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D8AE56';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(28, 28, w - 56, h - 56);
        ctx2d.fillStyle = '#E8C56E';
        ctx2d.font = 'bold 46px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CUSTOS ARENAE', w * 0.5, h * 0.42, w - 84);
        ctx2d.font = 'bold 28px Georgia, serif';
        ctx2d.fillStyle = '#C99B48';
        ctx2d.fillText('SPQR · INVICTUS', w * 0.5, h * 0.68, w - 104);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.42 });

    const shieldDecalMat = makeCanvasDecal('mat_shield_emblem_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.48;
        ctx2d.fillStyle = '#7D2832';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#E0B24C';
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E8C262';
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            ctx2d.save();
            ctx2d.translate(cx, cy);
            ctx2d.rotate(ang);
            ctx2d.beginPath();
            ctx2d.moveTo(0, -r * 0.22);
            ctx2d.lineTo(14, -r * 0.56);
            ctx2d.lineTo(0, -r * 0.66);
            ctx2d.lineTo(-14, -r * 0.56);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.restore();
        }
        ctx2d.fillStyle = '#F2D27A';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.22, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.30, metalness: 0.36 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carrara_bronze;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_statue_marble) matByName.mat_statue_marble.color.set(p.marble);
        if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.plinth);
        if (matByName.mat_armor_bronze) matByName.mat_armor_bronze.color.set(p.bronze);
        if (matByName.mat_trim_gold) matByName.mat_trim_gold.color.set(p.gold);
        if (matByName.mat_cloak_cloth) matByName.mat_cloak_cloth.color.set(p.cloak);
        if (matByName.mat_brazier_flame) {
            matByName.mat_brazier_flame.color.set(g);
            setDayEmissive(matByName.mat_brazier_flame, g, 0.25);
            setNightEmissive(matByName.mat_brazier_flame, g, 1.65);
        }
    });

    const plinthGroup = makeGroup('plinth_group');
    const statueGroup = makeGroup('statue_group');
    animGroup.add(plinthGroup, statueGroup);

    const step1 = markNamedPart(makeMesh('plinth_step_1', makeRoundedBox(L.plinthW, L.step1H, L.plinthD, 0.05 * S, 2, 2.45), matPlinth));
    step1.position.set(0, L.step1H * 0.5, 0);
    plinthGroup.add(step1);

    const step2Y = L.step1H - 0.015 * S;
    const step2 = markNamedPart(makeMesh('plinth_step_2', makeRoundedBox(L.step2W, L.step2H, L.step2D, 0.045 * S, 2, 2.45), matPlinth));
    step2.position.set(0, step2Y + L.step2H * 0.5, 0);
    plinthGroup.add(step2);

    const coreBaseY = step2Y + L.step2H - 0.015 * S;
    const plinthCore = markNamedPart(makeMesh('plinth_core', makeRoundedBox(L.plinthCoreW, L.plinthBodyH, L.plinthCoreD, 0.045 * S, 2, 2.45, 0.94), matPlinth));
    plinthCore.position.set(0, coreBaseY + L.plinthBodyH * 0.5, 0);
    plinthGroup.add(plinthCore);

    const rCol = 0.11 * S;
    const colGeo = makeLatheProfile([
        [0, 0], [rCol * 1.32, 0], [rCol * 1.32, 0.06 * S], [rCol * 1.05, 0.11 * S],
        [rCol * 0.96, L.plinthBodyH * 0.5], [rCol * 0.90, L.plinthBodyH - 0.11 * S],
        [rCol * 1.28, L.plinthBodyH - 0.05 * S], [rCol * 1.34, L.plinthBodyH], [0, L.plinthBodyH]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const col = makeMesh(`plinth_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, colGeo, matMarble);
            col.position.set(sx * (L.plinthCoreW * 0.47), coreBaseY, sz * (L.plinthCoreD * 0.47));
            plinthGroup.add(col);
        }
    }
    colGeo.dispose();

    const corniceBaseY = coreBaseY + L.plinthBodyH - 0.015 * S;
    const neckMolding = makeMesh('plinth_cornice_collar', makeRoundedBox(L.plinthCoreW + 0.12 * S, 0.08 * S, L.plinthCoreD + 0.12 * S, 0.025 * S, 2, 2.5), matBronze);
    neckMolding.position.set(0, corniceBaseY + 0.02 * S, 0);
    const cornice = markNamedPart(makeMesh('plinth_cornice', makeRoundedBox(L.corniceW, L.corniceH, L.corniceD, 0.05 * S, 2, 2.45, 1.04), matPlinth));
    cornice.position.set(0, corniceBaseY + L.corniceH * 0.5, 0);
    plinthGroup.add(neckMolding, cornice);

    const nicheH = Math.min(L.plinthBodyH * 0.68, 0.56 * S);
    const frontNiche = markNamedPart(makeMesh('plinth_front_niche', makeRecessedPanel(1.02 * S, nicheH, 0.14 * S, 0.08 * S, 0.07 * S, 0.018 * S), matBronze));
    frontNiche.position.set(0, coreBaseY + L.plinthBodyH * 0.52, L.plinthCoreD * 0.5 + 0.03 * S);
    plinthGroup.add(frontNiche);
    mountSurfaceDecal('plinth_front_plaque', frontNiche, plaqueMat, [0.80 * S, nicheH * 0.72], {
        face: '+z', insideRecess: true, recessDepth: 0.07 * S, surfaceOffset: 0.006 * S, parent: plinthGroup
    });

    const backNiche = makeMesh('plinth_back_niche', makeRecessedPanel(0.88 * S, nicheH * 0.86, 0.12 * S, 0.08 * S, 0.06 * S, 0.018 * S), matBronze);
    backNiche.position.set(0, coreBaseY + L.plinthBodyH * 0.52, -(L.plinthCoreD * 0.5 + 0.03 * S));
    backNiche.rotation.y = Math.PI;
    const backBoss = makeMesh('plinth_back_medallion', makeLatheProfile([
        [0, 0], [0.18 * S, 0], [0.20 * S, 0.03 * S], [0.14 * S, 0.06 * S], [0, 0.07 * S]
    ], 16), matGold);
    backBoss.position.set(0, coreBaseY + L.plinthBodyH * 0.52, -(L.plinthCoreD * 0.5 + 0.05 * S));
    backBoss.rotation.x = -Math.PI * 0.5;
    plinthGroup.add(backNiche, backBoss);

    const sideReliefGeo = makeRoundedBox(0.10 * S, nicheH * 0.72, 0.72 * S, 0.02 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const sr = makeMesh(`plinth_side_relief_${sx > 0 ? 'l' : 'r'}`, sideReliefGeo, matBronze);
        sr.position.set(sx * (L.plinthCoreW * 0.5 + 0.01 * S), coreBaseY + L.plinthBodyH * 0.52, 0);
        plinthGroup.add(sr);
    }
    sideReliefGeo.dispose();

    const subplinth = markNamedPart(makeMesh('statue_subplinth', makeRoundedBox(L.subplinthW, L.subplinthH, L.subplinthD, 0.035 * S, 2, 2.45), matMarble));
    subplinth.position.set(0, L.plinthTopY + L.subplinthH * 0.5 - 0.02 * S, 0);
    statueGroup.add(subplinth);

    const calfGeo = makeLatheProfile([
        [0, 0], [0.12 * S, 0], [0.145 * S, 0.24 * S], [0.13 * S, 0.52 * S],
        [0.165 * S, 0.74 * S], [0.175 * S, L.legH + 0.06 * S], [0, L.legH + 0.06 * S]
    ], 14);
    const bootGeo = makeRoundedBox(0.24 * S, 0.16 * S, 0.36 * S, 0.045 * S, 2, 2.35);
    const greaveGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.24 * S, 0.44 * S, 0.032 * S, 0.85, 0.12, { segX: 8, segY: 6, oval: 0.25 }));
    const kneeGeo = makeSmoothBlob(0.105 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.05, scaleY: 1.12, scaleZ: 0.78 });

    for (const [side, sx, zOff, yawFoot] of [['l', 1, 0.05 * S, 0.14], ['r', -1, -0.02 * S, -0.14]]) {
        const lx = sx * L.stanceHalfX;
        const boot = makeMesh(`statue_boot_${side}`, bootGeo, matBronze);
        boot.position.set(lx, L.statueBaseY + 0.07 * S, zOff + 0.05 * S);
        boot.rotation.y = yawFoot;
        const leg = markNamedPart(makeMesh(`statue_leg_${side}`, calfGeo, matMarble));
        leg.position.set(lx, L.statueBaseY + 0.04 * S, zOff);
        const greave = makeMesh(`statue_greave_${side}`, greaveGeo, matBronze);
        greave.position.set(lx, L.statueBaseY + 0.34 * S, zOff + 0.145 * S);
        greave.rotation.y = yawFoot * 0.5;
        const knee = makeMesh(`statue_knee_${side}`, kneeGeo, matGold);
        knee.position.set(lx, L.statueBaseY + 0.56 * S, zOff + 0.135 * S);
        statueGroup.add(boot, leg, greave, knee);
    }
    calfGeo.dispose(); bootGeo.dispose(); greaveGeo.dispose(); kneeGeo.dispose();

    const skirtBell = makeMesh('statue_tunic_skirt', makeLatheProfile([
        [0, 0], [0.46 * S, 0], [0.43 * S, 0.18 * S], [0.37 * S, 0.40 * S], [0, 0.40 * S]
    ], 16, [1.08, 1.0, 0.82]), matCloak);
    skirtBell.position.set(0, L.hipY - 0.30 * S, 0.01 * S);
    statueGroup.add(skirtBell);

    const lappetGeo = makeRoundedBox(0.14 * S, 0.34 * S, 0.045 * S, 0.016 * S, 2, 2.45, 0.88);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const lap = makeMesh(`statue_pteruges_${i + 1}`, lappetGeo, i % 2 === 0 ? matBronze : matMarble);
        lap.position.set(Math.sin(ang) * 0.42 * S, L.hipY - 0.14 * S, Math.cos(ang) * 0.32 * S);
        lap.rotation.y = ang;
        lap.rotation.x = -0.14;
        statueGroup.add(lap);
    }
    lappetGeo.dispose();

    const torso = markNamedPart(makeMesh('statue_cuirass_torso', makeRoundedBox(L.torsoW, L.torsoH, L.torsoD, 0.12 * S, 2, 2.35, 1.18), matBronze));
    torso.position.set(0, L.hipY + L.torsoH * 0.5 - 0.04 * S, 0);
    statueGroup.add(torso);

    const pecGeo = makeCurvedPatch(0.32 * S, 0.24 * S, 0.045 * S, 0.45, 0.35, { segX: 8, segY: 6, oval: 0.35 });
    for (const sx of [-1, 1]) {
        const pec = makeMesh(`statue_pec_plate_${sx > 0 ? 'l' : 'r'}`, pecGeo, matGold);
        pec.position.set(sx * 0.19 * S, L.hipY + L.torsoH * 0.66, L.torsoD * 0.5 + 0.04 * S);
        pec.rotation.y = sx * 0.16;
        statueGroup.add(pec);
    }
    pecGeo.dispose();

    const belt = makeMesh('statue_waist_belt', makeRoundedBox(L.torsoW * 0.94, 0.14 * S, L.torsoD * 1.06, 0.03 * S, 2, 2.45), matGold);
    belt.position.set(0, L.hipY + 0.05 * S, 0);
    const buckle = makeMesh('statue_belt_buckle', makeRoundedBox(0.18 * S, 0.18 * S, 0.07 * S, 0.025 * S, 2, 2.5), matGold);
    buckle.position.set(0, L.hipY + 0.05 * S, L.torsoD * 0.53 + 0.02 * S);
    statueGroup.add(belt, buckle);

    const cloakBack = markNamedPart(makeMesh('statue_chlamys_cloak', makeSubdividedSheet(0.92 * S, 1.38 * S, 0.055 * S, {
        segX: 12, segY: 12, topWidthRatio: 0.72, bottomWidthRatio: 1.18,
        curveZ: -0.14 * S, slopeZ: -0.10 * S, wrapCurvX: 0.85, pleatAmp: 0.038 * S, pleatCount: 4, centered: false
    }), matCloak));
    cloakBack.position.set(0.06 * S, L.shoulderY + 0.08 * S, -(L.torsoD * 0.5 + 0.02 * S));
    cloakBack.rotation.z = -0.06;
    statueGroup.add(cloakBack);

    const shoulderDrape = makeMesh('statue_shoulder_drape', makeTaperedTube([
        [0.44 * S, L.shoulderY + 0.04 * S, -0.22 * S],
        [0.36 * S, L.shoulderY + 0.12 * S, 0.02 * S],
        [0.24 * S, L.shoulderY + 0.04 * S, 0.28 * S],
        [-0.18 * S, L.shoulderY - 0.16 * S, 0.30 * S]
    ], [0.09 * S, 0.11 * S, 0.10 * S, 0.07 * S], 14, 10, { profile: 'strap', aspect: 0.48 }), matCloak);
    const fibulaClasp = makeMesh('statue_fibula_clasp', makeLatheProfile([
        [0, 0], [0.085 * S, 0], [0.095 * S, 0.028 * S], [0.06 * S, 0.052 * S], [0, 0.058 * S]
    ], 14), matGold);
    fibulaClasp.position.set(0.28 * S, L.shoulderY + 0.04 * S, L.torsoD * 0.5 + 0.06 * S);
    fibulaClasp.rotation.x = Math.PI * 0.5;
    statueGroup.add(shoulderDrape, fibulaClasp);

    const pauldronUpperGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.36 * S, 0.30 * S, 0.045 * S, 0.92, 0.42, { segX: 8, segY: 6, oval: 0.35 }));
    const pauldronLowerGeo = makeCurvedPatch(0.32 * S, 0.22 * S, 0.036 * S, 0.85, 0.28, { segX: 8, segY: 5, oval: 0.3 });
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
        const pTop = makeMesh(`statue_pauldron_top_${side}`, pauldronUpperGeo, matGold);
        pTop.position.set(sx * (L.torsoW * 0.56 + 0.06 * S), L.shoulderY + 0.02 * S, 0);
        pTop.rotation.set(0, sx * Math.PI * 0.5, -sx * 0.28);
        const pLow = makeMesh(`statue_pauldron_low_${side}`, pauldronLowerGeo, matBronze);
        pLow.position.set(sx * (L.torsoW * 0.58 + 0.09 * S), L.shoulderY - 0.12 * S, 0);
        pLow.rotation.set(0, sx * Math.PI * 0.5, -sx * 0.16);
        statueGroup.add(pTop, pLow);
    }
    pauldronUpperGeo.dispose(); pauldronLowerGeo.dispose();

    const armLeft = markNamedPart(makeMesh('statue_arm_l', makeTaperedTube([
        [L.torsoW * 0.46, L.shoulderY - 0.04 * S, 0],
        [L.torsoW * 0.64, L.shoulderY - 0.34 * S, 0.08 * S],
        [L.torsoW * 0.62, L.shoulderY - 0.58 * S, 0.28 * S]
    ], [0.135 * S, 0.115 * S, 0.105 * S], 12, 10), matMarble));
    const handLeft = makeMesh('statue_gauntlet_l', makeRoundedBox(0.18 * S, 0.18 * S, 0.20 * S, 0.04 * S, 2, 2.35), matBronze);
    handLeft.position.set(L.torsoW * 0.62, L.shoulderY - 0.59 * S, 0.31 * S);
    statueGroup.add(armLeft, handLeft);

    const spearX = -(L.torsoW * 0.68);
    const spearZ = 0.24 * S;
    const armRight = markNamedPart(makeMesh('statue_arm_r', makeTaperedTube([
        [-(L.torsoW * 0.46), L.shoulderY - 0.04 * S, 0],
        [-(L.torsoW * 0.64), L.shoulderY - 0.30 * S, 0.06 * S],
        [spearX, L.shoulderY - 0.44 * S, spearZ]
    ], [0.135 * S, 0.115 * S, 0.105 * S], 12, 10), matMarble));
    const handRight = makeMesh('statue_gauntlet_r', makeRoundedBox(0.19 * S, 0.19 * S, 0.20 * S, 0.04 * S, 2, 2.35), matBronze);
    handRight.position.set(spearX, L.shoulderY - 0.45 * S, spearZ);
    statueGroup.add(armRight, handRight);

    const neck = makeMesh('statue_neck', makeLatheProfile([
        [0, 0], [0.17 * S, 0], [0.145 * S, 0.14 * S], [0.155 * S, 0.26 * S], [0, 0.26 * S]
    ], 12), matMarble);
    neck.position.set(0, L.hipY + L.torsoH - 0.10 * S, 0.01 * S);
    statueGroup.add(neck);

    const headCenterY = L.headBaseY + L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('statue_head', makeVinylHead(L.headH, 18), matMarble));
    headMesh.position.set(0, headCenterY, 0.02 * S);
    statueGroup.add(headMesh);

    const browBar = makeMesh('statue_brow_ridge', makeRoundedBox(L.headH * 0.44, 0.055 * S, 0.08 * S, 0.015 * S, 2, 2.4), matMarble);
    browBar.position.set(0, headCenterY + L.headH * 0.08, L.headH * 0.41);
    const noseBar = makeMesh('statue_nose_bridge', makeRoundedBox(0.065 * S, 0.13 * S, 0.08 * S, 0.018 * S, 2, 2.4), matMarble);
    noseBar.position.set(0, headCenterY - L.headH * 0.04, L.headH * 0.43);
    statueGroup.add(browBar, noseBar);

    const helmMesh = markNamedPart(makeMesh('statue_corinthian_helm', makeHelmetShell(L.headH, {
        style: 'combat_helm',
        expand: 0.032 * S,
        crownExpand: 0.048 * S,
        wallThick: 0.026 * S,
        faceOpenHalfWDeg: 50,
        faceTopElevDeg: 18,
        faceBotElevDeg: -38,
        browPeak: 0.028 * S,
        browOverhang: 0.022 * S,
        napeFlare: 0.038 * S
    }), matBronze));
    helmMesh.position.set(0, headCenterY, 0.02 * S);
    statueGroup.add(helmMesh);

    const helmNoseGuard = makeMesh('statue_helm_nasal', bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.18 * S, 0.045 * S, 0.012 * S, 2, 2.5)), matGold);
    helmNoseGuard.position.set(0, headCenterY + 0.03 * S, L.headH * 0.49);
    const helmRimBand = makeMesh('statue_helm_brow_trim', makeCurvedPatch(L.headH * 0.62, 0.065 * S, 0.028 * S, 1.35, 0.12, { segX: 10, segY: 3 }), matGold);
    helmRimBand.position.set(0, headCenterY + L.headH * 0.16, L.headH * 0.47);
    statueGroup.add(helmNoseGuard, helmRimBand);

    if (hasBraziersAndCrest) {
        const crestMount = makeMesh('statue_crest_holder', makeRoundedBox(0.08 * S, 0.14 * S, 0.34 * S, 0.02 * S, 2, 2.5), matGold);
        crestMount.position.set(0, headCenterY + L.headH * 0.56, -0.02 * S);
        const crestPts = [
            [-0.22 * S, 0], [-0.14 * S, 0.24 * S], [0.02 * S, 0.32 * S],
            [0.24 * S, 0.28 * S], [0.42 * S, 0.12 * S], [0.48 * S, -0.18 * S],
            [0.36 * S, -0.22 * S], [0.24 * S, 0.02 * S], [0.06 * S, 0.06 * S], [-0.16 * S, 0.02 * S]
        ];
        const crestPlume = markNamedPart(makeMesh('statue_helm_crest', makeBeveledExtrude(crestPts, 0.095 * S, 0.022 * S, {
            axis: 'x', cornerRadius: 0.02 * S
        }), matCloak));
        crestPlume.position.set(0, headCenterY + L.headH * 0.56, 0.02 * S);
        crestPlume.rotation.y = Math.PI;
        statueGroup.add(crestMount, crestPlume);

        const brazierPedGeo = makeLatheProfile([
            [0, 0], [L.rBrazier * 0.96, 0], [L.rBrazier * 0.92, 0.08 * S],
            [L.rBrazier * 0.62, 0.16 * S], [L.rBrazier * 0.54, 0.56 * S],
            [L.rBrazier * 0.84, 0.64 * S], [L.rBrazier * 0.84, 0.70 * S], [0, 0.70 * S]
        ], 12);
        const brazierBowlGeo = makeLatheProfile([
            [0, 0], [L.rBrazier * 0.45, 0], [L.rBrazier * 1.05, 0.14 * S],
            [L.rBrazier * 1.12, 0.22 * S], [L.rBrazier * 0.88, 0.22 * S],
            [L.rBrazier * 0.72, 0.10 * S], [0, 0.08 * S]
        ], 14);
        const flameGeo = makeSmoothBlob(0.115 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 0.92, scaleY: 1.65, scaleZ: 0.92 });
        const bBaseY = L.step1H - 0.015 * S;
        for (const [side, sx] of [['l', 1], ['r', -1]]) {
            const bx = sx * L.brazierX;
            const bz = L.brazierZ;
            const ped = markNamedPart(makeMesh(`arena_brazier_pedestal_${side}`, brazierPedGeo, matPlinth));
            ped.position.set(bx, bBaseY, bz);
            const bowl = makeMesh(`arena_brazier_bowl_${side}`, brazierBowlGeo, matBronze);
            bowl.position.set(bx, bBaseY + 0.68 * S, bz);
            const flame = markNamedPart(makeMesh(`arena_brazier_flame_${side}`, flameGeo, matFlame, false));
            flame.position.set(bx, bBaseY + 0.96 * S, bz);
            plinthGroup.add(ped, bowl, flame);
            for (let k = 0; k < 3; k++) {
                const ang = (k / 3) * Math.PI * 2 + Math.PI / 6;
                makeStrutBetween(
                    `brazier_strut_${side}_${k + 1}`,
                    [bx + Math.cos(ang) * L.rBrazier * 0.50, bBaseY + 0.46 * S, bz + Math.sin(ang) * L.rBrazier * 0.50],
                    [bx + Math.cos(ang) * L.rBrazier * 0.96, bBaseY + 0.84 * S, bz + Math.sin(ang) * L.rBrazier * 0.96],
                    0.018 * S, matGold, { parent: plinthGroup, embed: 0.018 * S }
                );
            }
            addSocket(`vfx_brazier_${side}`, animGroup, [bx, bBaseY + 1.06 * S, bz], [0, 0, 0], { accepts: ['vfx_status'] });
        }
        brazierPedGeo.dispose(); brazierBowlGeo.dispose(); flameGeo.dispose();
    }

    if (hasShieldAndSpear) {
        const shieldGroup = makeGroup('statue_shield_group');
        const shieldDish = markNamedPart(makeMesh('statue_hoplon_shield', makeLatheProfile([
            [0, -0.04 * S], [L.rShield * 0.86, -0.02 * S], [L.rShield, 0.02 * S],
            [L.rShield, 0.08 * S], [L.rShield * 0.86, 0.10 * S], [0, 0.14 * S]
        ], 24), matBronze));
        shieldDish.rotation.x = Math.PI * 0.5;
        const shieldRim = makeMesh('statue_shield_rim', makeLatheProfile([
            [L.rShield * 0.88, 0.01 * S], [L.rShield * 1.03, 0.01 * S],
            [L.rShield * 1.03, 0.095 * S], [L.rShield * 0.88, 0.095 * S], [L.rShield * 0.88, 0.01 * S]
        ], 24), matGold);
        shieldRim.rotation.x = Math.PI * 0.5;
        const shieldBoss = makeMesh('statue_shield_boss', makeLatheProfile([
            [0, 0.12 * S], [0.14 * S, 0.12 * S], [0.12 * S, 0.18 * S], [0, 0.21 * S]
        ], 16), matGold);
        shieldBoss.rotation.x = Math.PI * 0.5;
        shieldGroup.add(shieldDish, shieldRim, shieldBoss);
        shieldGroup.position.set(L.torsoW * 0.64, L.statueBaseY + L.rShield - 0.02 * S, 0.42 * S);
        shieldGroup.rotation.y = 0.42;
        statueGroup.add(shieldGroup);

        mountSurfaceDecal('statue_shield_emblem', shieldDish, shieldDecalMat, [L.rShield * 1.64, L.rShield * 1.64], {
            face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, conformToSurface: 'auto', parent: shieldGroup
        });

        const spearLen = 2.58 * S;
        const spearShaft = markNamedPart(makeMesh('statue_spear_shaft', makeLatheProfile([
            [0, 0], [L.rSpear * 1.4, 0], [L.rSpear * 1.15, 0.14 * S],
            [L.rSpear, 0.22 * S], [L.rSpear, spearLen - 0.10 * S],
            [L.rSpear * 1.55, spearLen], [0, spearLen]
        ], 12), matBronze));
        spearShaft.position.set(spearX, L.statueBaseY - 0.015 * S, spearZ);

        const spearRuneRing = makeMesh('statue_spear_rune_ring', makeLatheProfile([
            [0, 0], [L.rSpear * 1.48, 0], [L.rSpear * 1.48, 0.09 * S], [0, 0.09 * S]
        ], 12), matFlame, false);
        spearRuneRing.position.set(spearX, L.statueBaseY + spearLen - 0.16 * S, spearZ);

        const spearHead = markNamedPart(makeMesh('statue_spear_blade', bakeConvexEdgeHighlight(
            makeDiamondBlade(0.56 * S, 0.055 * S, 0.135 * S, 0.038 * S, 0.28)
        ), matGold));
        spearHead.position.set(spearX, L.statueBaseY + spearLen - 0.02 * S, spearZ);
        statueGroup.add(spearShaft, spearRuneRing, spearHead);
    }

    addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.18 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.statueTopY + 0.04 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(plinthGroup, { name: 'col_arena_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(statueGroup, { name: 'col_arena_statue', type: 'box', parentNode: animGroup, layer: 'architecture' });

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