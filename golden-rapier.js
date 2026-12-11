// Asset: golden_rapier | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl_chibi gilded cup-hilt duelist rapier with swept cage, heraldic ricasso, core_pivot gem, faceted tapering blade, and skinned silk tassel.
export const meta = {
    id: 'golden_rapier',
    name: 'Golden Rapier',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'piercing_thrust', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'rapier', 'duelist', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.94, min: 0.78, max: 1.14, step: 0.06 },
        guardStyle: { type: 'select', group: 'structure', default: 'royal_filigree', options: ['cup_hilt', 'swept_cage', 'royal_filigree'] },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Gilded Royal Rapier', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.94, guardStyle: 'royal_filigree', hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Duelist Smallsword', values: { rarity: 'rare', accentColor: '', bladeLength: 0.78, guardStyle: 'cup_hilt', hasPommelTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Estoc Rapier', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.14, guardStyle: 'royal_filigree', hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Astral Foil', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.98, guardStyle: 'swept_cage', hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cavalier Swept-Hilt', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.88, guardStyle: 'swept_cage', hasPommelTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['duelist_buckler_shield', 'gilded_cavalier_hat', 'royal_fencing_dummy', 'velvet_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.78, 1.14, 0.94);
    const guardStyle = pick(options.guardStyle, ['cup_hilt', 'swept_cage', 'royal_filigree'], 'royal_filigree');
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardStyle, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#CAD6E2', gold: '#C8A86B', trim: '#987E4E', core: '#2F3642', grip: '#423026', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { blade: '#C2CEDE', gold: '#D6A454', trim: '#7A5488', core: '#252834', grip: '#3A263A', tassel: '#A371F7', glow: '#A371F7' },
        legendary: { blade: '#E2E9F0', gold: '#E0AE48', trim: '#B6822E', core: '#2A303A', grip: '#5C2C2C', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.22 * S,
        rGrip: 0.023 * S,
        rCup: 0.084 * S,
        cupH: 0.086 * S,
        quillonHalfSpan: 0.148 * S,
        guardThickX: 0.058 * S,
        ricassoX: 0.050 * S,
        ricassoH: 0.088 * S,
        ricassoZ: 0.094 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.088 * S,
        bladeWShoulder: 0.068 * S,
        bladeThickX: 0.036 * S,
        hasSweptCage: guardStyle === 'swept_cage' || guardStyle === 'royal_filigree',
        hasFiligree: guardStyle === 'royal_filigree'
    });

    const matBlade = makeMat('mat_rapier_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matGold = makeMat('mat_rapier_gold', 'metal_hardware', { color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matTrim = makeMat('mat_rapier_trim', 'metal_hardware', { color: pal.trim, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.85 });
    const matCore = makeMat('mat_rapier_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matGrip = makeMat('mat_rapier_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_rapier_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_rapier_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rapier_blade) matByName.mat_rapier_blade.color.set(p.blade);
        if (matByName.mat_rapier_gold) matByName.mat_rapier_gold.color.set(p.gold);
        if (matByName.mat_rapier_trim) matByName.mat_rapier_trim.color.set(p.trim);
        if (matByName.mat_rapier_grip) matByName.mat_rapier_grip.color.set(p.grip);
        if (matByName.mat_rapier_tassel) matByName.mat_rapier_tassel.color.set(p.tassel);
        if (matByName.mat_rapier_gem) {
            matByName.mat_rapier_gem.color.set(g);
            setDayEmissive(matByName.mat_rapier_gem, g, 0.35);
            setNightEmissive(matByName.mat_rapier_gem, g, 1.50);
        }
    });

    // 1. Sculpted ergonomic grip + ornate urn pommel counterweight
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGold, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelCrownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.044 * S], [0.022 * S, 0.040 * S], [0.036 * S, 0.024 * S],
        [0.038 * S, 0.008 * S], [0.026 * S, -0.012 * S], [0.014 * S, -0.026 * S], [0, -0.032 * S]
    ], 14, null, 40), 0.12);
    const pommelCrown = markNamedPart(makeMesh('weapon_pommel_urn', pommelCrownGeo, matGold));
    pommelCrown.position.set(0, gripRes.pommelBottomY + 0.014 * S, 0);
    animGroup.add(pommelCrown);
    pommelCrownGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const pStud = makeMesh(`pommel_stud_${i}`, studGeo, matTrim);
        pStud.position.set(Math.cos(ang) * 0.036 * S, gripRes.pommelBottomY + 0.026 * S, Math.sin(ang) * 0.036 * S);
        animGroup.add(pStud);
    }

    // 2. Sculpted gilded cup-hilt bell guard + beaded rim + rivets
    const cupBotY = gripRes.topY - 0.030 * S;
    const cupTopY = cupBotY + L.cupH;
    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.cupH],
        [L.rCup * 0.28, L.cupH],
        [L.rCup * 0.56, L.cupH * 0.86],
        [L.rCup * 0.84, L.cupH * 0.56],
        [L.rCup * 0.98, L.cupH * 0.22],
        [L.rCup * 1.03, 0.008 * S],
        [L.rCup * 0.96, 0],
        [L.rCup * 0.88, 0.006 * S],
        [L.rCup * 0.82, L.cupH * 0.24],
        [L.rCup * 0.66, L.cupH * 0.54],
        [L.rCup * 0.38, L.cupH * 0.76],
        [0, L.cupH * 0.80]
    ], 18, null, 45), 0.14);
    const cupMesh = markNamedPart(makeMesh('weapon_cup_hilt', cupGeo, matGold));
    cupMesh.position.set(0, cupBotY, 0);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const cupRimGeo = new THREE.TorusGeometry(L.rCup * 0.98, 0.009 * S, 8, 20);
    cupRimGeo.rotateX(Math.PI * 0.5);
    const cupRim = markNamedPart(makeMesh('weapon_cup_rim', cupRimGeo, matTrim));
    cupRim.position.set(0, cupBotY + 0.006 * S, 0);
    animGroup.add(cupRim);
    cupRimGeo.dispose();

    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const cStud = makeMesh(`cup_rivet_${i}`, studGeo, matBlade);
        cStud.position.set(Math.cos(ang) * L.rCup * 0.95, cupBotY + L.cupH * 0.26, Math.sin(ang) * L.rCup * 0.95);
        animGroup.add(cStud);
    }
    studGeo.dispose();

    // 3. Crossguard quillon block + S-swept quillons + finials + pas-d'ane finger loops
    const quillonY = cupTopY + 0.012 * S;
    const quillonBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX, 0.056 * S, 0.088 * S, 0.012 * S, 2, 2.5), 0.12);
    const quillonBlock = markNamedPart(makeMesh('weapon_quillon_block', quillonBlockGeo, matGold));
    quillonBlock.position.set(0, quillonY, 0);
    animGroup.add(quillonBlock);
    quillonBlockGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.022 * S], [0.014 * S, 0.015 * S], [0.018 * S, 0], [0.012 * S, -0.014 * S], [0, -0.018 * S]
    ], 10, null, 40), 0.12);

    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const qPts = [
            [0, quillonY, sz * 0.028 * S],
            [0, quillonY + sz * 0.008 * S, sz * (L.quillonHalfSpan * 0.48)],
            [0, quillonY - sz * 0.012 * S, sz * (L.quillonHalfSpan * 0.82)],
            [0, quillonY + sz * 0.018 * S, sz * L.quillonHalfSpan]
        ];
        const qGeo = bakeConvexEdgeHighlight(makeTaperedTube(qPts, [0.014 * S, 0.011 * S, 0.009 * S, 0.012 * S], 12, 8), 0.12);
        animGroup.add(markNamedPart(makeMesh(`weapon_quillon_${tag}`, qGeo, matGold)));
        qGeo.dispose();

        const fin = makeMesh(`weapon_quillon_finial_${tag}`, finialGeo, matTrim);
        fin.position.set(0, quillonY + sz * 0.022 * S, sz * (L.quillonHalfSpan + 0.008 * S));
        animGroup.add(fin);

        const pasPts = [
            [0, cupTopY - 0.010 * S, sz * 0.026 * S],
            [0, quillonY + 0.036 * S, sz * 0.068 * S],
            [0, quillonY + 0.072 * S, sz * 0.056 * S],
            [0, quillonY + 0.088 * S, sz * 0.024 * S]
        ];
        const pasGeo = makeTaperedTube(pasPts, [0.008 * S, 0.009 * S, 0.008 * S, 0.007 * S], 10, 8);
        animGroup.add(makeMesh(`weapon_pasdane_${tag}`, pasGeo, matTrim));
        pasGeo.dispose();
    }
    finialGeo.dispose();

    // Optional swept knuckle-bow cage & royal filigree ribs (structure knob)
    if (L.hasSweptCage) {
        const bowPts = [
            [0, quillonY - 0.004 * S, 0.068 * S],
            [0, cupBotY + 0.012 * S, L.rCup * 1.18],
            [0, 0.010 * S, L.rCup * 1.12],
            [0, gripRes.pommelBottomY + 0.052 * S, L.rCup * 0.86],
            [0, gripRes.pommelBottomY + 0.022 * S, 0.022 * S]
        ];
        const bowGeo = bakeConvexEdgeHighlight(makeTaperedTube(bowPts, [0.011 * S, 0.012 * S, 0.011 * S, 0.010 * S, 0.009 * S], 16, 8), 0.14);
        animGroup.add(markNamedPart(makeMesh('weapon_knuckle_bow', bowGeo, matGold)));
        bowGeo.dispose();

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const sidePts = [
                [sx * L.rCup * 0.84, cupBotY + 0.018 * S, 0.018 * S],
                [sx * L.rCup * 0.94, cupBotY - 0.018 * S, 0.064 * S],
                [sx * L.rCup * 0.42, 0.012 * S, L.rCup * 1.06],
                [0, 0.010 * S, L.rCup * 1.10]
            ];
            const sideGeo = makeTaperedTube(sidePts, [0.008 * S, 0.009 * S, 0.008 * S, 0.008 * S], 12, 8);
            animGroup.add(makeMesh(`weapon_side_ring_${sideTag}`, sideGeo, matTrim));
            sideGeo.dispose();
        }
    }

    if (L.hasFiligree) {
        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const cx = Math.cos(ang);
            const cz = Math.sin(ang);
            const ribPts = [
                [cx * L.rCup * 0.26, cupTopY - 0.002 * S, cz * L.rCup * 0.26],
                [cx * L.rCup * 0.62, cupBotY + L.cupH * 0.78, cz * L.rCup * 0.62],
                [cx * L.rCup * 0.90, cupBotY + L.cupH * 0.44, cz * L.rCup * 0.90],
                [cx * L.rCup * 1.01, cupBotY + 0.010 * S, cz * L.rCup * 1.01]
            ];
            const ribGeo = makeTaperedTube(ribPts, [0.006 * S, 0.008 * S, 0.008 * S, 0.007 * S], 10, 6);
            animGroup.add(makeMesh(`weapon_cup_rib_${i}`, ribGeo, matTrim));
            ribGeo.dispose();
        }

        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.018 * S, -0.010 * S], [0.072 * S, 0.008 * S], [0.088 * S, 0.036 * S],
            [0.054 * S, 0.044 * S], [0.020 * S, 0.028 * S]
        ], 0.022 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
        for (const sz of [-1, 1]) {
            const wing = makeMesh(`weapon_ricasso_wing_${sz > 0 ? 'f' : 'b'}`, wingGeo, matGold);
            wing.position.set(0, quillonY + 0.018 * S, 0);
            if (sz < 0) wing.rotation.y = Math.PI;
            animGroup.add(wing);
        }
        wingGeo.dispose();
    }

    // 4. Core energy gem under core_pivot + twin bezels
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, quillonY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.035 * S, 0)), 0.15);
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(0.024 * S, 0.006 * S, 6, 12);
    bezelGeo.rotateY(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const bez = makeMesh(`weapon_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matTrim);
        bez.position.set(sx * (L.guardThickX * 0.50), quillonY, 0);
        animGroup.add(bez);
    }
    bezelGeo.dispose();

    // 5. Dark metallic ricasso + circular royal sunburst heraldic decals (both +X and -X)
    const ricassoY = quillonY + 0.068 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ricassoX, L.ricassoH, L.ricassoZ, 0.012 * S, 2, 2.5), 0.10);
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ricassoX * 1.12, 0.024 * S, L.ricassoZ * 1.06, 0.008 * S, 2, 2.5), 0.12);
    const ricassoCollar = makeMesh('weapon_ricasso_collar', collarGeo, matGold);
    ricassoCollar.position.set(0, ricassoY + L.ricassoH * 0.46, 0);
    animGroup.add(ricassoCollar);
    collarGeo.dispose();

    const crestMat = makeCanvasDecal('mat_rapier_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        for (let i = 0; i < 8; i++) {
            const r = i % 2 === 0 ? w * 0.32 : w * 0.13;
            const a = (i / 8) * Math.PI * 2 - Math.PI * 0.5;
            const px = w * 0.5 + Math.cos(a) * r;
            const py = h * 0.5 + Math.sin(a) * r;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.34, clipCircle: true });
    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.056 * S, 0.056 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.056 * S, 0.056 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 6. Faceted tapering rapier blade + gilded forte spurs
    const bladeBaseY = ricassoY + L.ricassoH * 0.42;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const spurGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.010 * S, -0.012 * S], [0.056 * S, 0.010 * S], [0.044 * S, 0.032 * S], [0.010 * S, 0.022 * S]
    ], 0.026 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
    for (const sz of [-1, 1]) {
        const spur = makeMesh(`weapon_forte_spur_${sz > 0 ? 'f' : 'b'}`, spurGeo, matTrim);
        spur.position.set(0, bladeBaseY + 0.045 * S, 0);
        if (sz < 0) spur.rotation.y = Math.PI;
        animGroup.add(spur);
    }
    spurGeo.dispose();

    // 7. Skinned silk duelist pommel tassel (structure knob)
    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGold);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.024 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.030 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.008 * S, -0.068 * S, -0.012 * S], [0.014 * S, -0.142 * S, -0.018 * S]
        ], [0.015 * S, 0.023 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 8. Standard weapon sockets & analytical capsule collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}