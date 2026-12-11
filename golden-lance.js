// Asset: golden_lance | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)

export const meta = {
    id: 'golden_lance',
    name: 'Golden Lance',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.92, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'polearm_thrust', 'energy_core'],
    sceneTags: ['weapon', 'lance', 'jousting', 'paladin', 'knight', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lanceLength: { type: 'number', group: 'proportion', default: 1.48, min: 1.24, max: 1.72, step: 0.08 },
        vamplateRadius: { type: 'number', group: 'proportion', default: 0.165, min: 0.13, max: 0.20, step: 0.015 },
        hasPennant: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Paladin Lance', values: { rarity: 'legendary', accentColor: '', lanceLength: 1.48, vamplateRadius: 0.165, hasPennant: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Squire Cavalry Pike', values: { rarity: 'rare', accentColor: '', lanceLength: 1.24, vamplateRadius: 0.13, hasPennant: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Tournament Lance', values: { rarity: 'legendary', accentColor: '', lanceLength: 1.72, vamplateRadius: 0.20, hasPennant: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Astral Night Lance', values: { rarity: 'epic', accentColor: '#00E5FF', lanceLength: 1.56, vamplateRadius: 0.165, hasPennant: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Aegis Joust', values: { rarity: 'epic', accentColor: '#FF9E2C', lanceLength: 1.40, vamplateRadius: 0.19, hasPennant: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['royal_paladin_knight', 'golden_aegis_shield', 'armored_warhorse_mount', 'tournament_joust_barrier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeFaceted,
        makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lanceLength = clamp(options.lanceLength, 1.24, 1.72, 1.48);
    const vamplateRadius = clamp(options.vamplateRadius, 0.13, 0.20, 0.165);
    const hasPennant = options.hasPennant !== undefined ? Boolean(options.hasPennant) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, lanceLength, vamplateRadius, hasPennant, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { gold: '#B8C4D0', blade: '#DCE6F0', core: '#2E3440', grip: '#4A3222', pennant: '#2F6FD6', glow: '#2F81F7' },
        epic: { gold: '#B88EE0', blade: '#CFD8E8', core: '#242734', grip: '#3A2838', pennant: '#7A42C4', glow: '#A371F7' },
        legendary: { gold: '#E0AE46', blade: '#E4ECF2', core: '#2C313A', grip: '#5A3A22', pennant: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const gripLen = 0.26 * S;
    const vamplateH = 0.21 * S;
    const chamberH = 0.14 * S;
    const bladeLen = 0.36 * S;
    const shaftLen = Math.max(0.56 * S, lanceLength * S - vamplateH - chamberH - bladeLen);

    const L = strictLayout({
        S,
        gripLen,
        rGrip: 0.026 * S,
        rVamplate: vamplateRadius * S,
        vamplateH,
        chamberH,
        rShaftBase: 0.076 * S,
        rShaftTip: 0.032 * S,
        shaftLen,
        bladeLen,
        bladeWBase: 0.092 * S,
        bladeWShoulder: 0.124 * S,
        bladeThickX: 0.048 * S,
        buttLen: 0.20 * S,
        rButt: 0.046 * S
    });

    const matGold = makeMat('mat_wpn_gold', 'metal_hardware', { color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', { color: pal.blade, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94 });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', { color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80 });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matPennant = makeMat('mat_wpn_pennant', 'cloth_accent', { color: pal.pennant, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_gold) matByName.mat_wpn_gold.color.set(p.gold);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_pennant) matByName.mat_wpn_pennant.color.set(p.pennant);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.35);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGold, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'lance_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const buttTopY = gripRes.pommelBottomY + 0.015 * S;
    const buttGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.buttLen],
        [0.012 * S, -L.buttLen * 0.88],
        [L.rButt * 0.78, -L.buttLen * 0.62],
        [L.rButt, -L.buttLen * 0.38],
        [L.rButt * 0.84, -L.buttLen * 0.14],
        [L.rGrip * 1.12, 0],
        [0, 0]
    ], 16, null, 38), 0.12);
    const buttMesh = markNamedPart(makeMesh('lance_counterweight_butt', buttGeo, matGold));
    buttMesh.position.set(0, buttTopY, 0);
    animGroup.add(buttMesh);
    buttGeo.dispose();

    const buttBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.028 * S], [L.rButt * 1.06, -0.022 * S], [L.rButt * 1.08, 0.022 * S], [0, 0.028 * S]
    ], 16, null, 36), 0.12);
    const buttBand = makeMesh('lance_butt_band', buttBandGeo, matCore);
    buttBand.position.set(0, buttTopY - L.buttLen * 0.38, 0);
    animGroup.add(buttBand);
    buttBandGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
        const riv = makeMesh(`lance_butt_rivet_${i}`, rivetGeo, matGold);
        riv.position.set(Math.cos(ang) * L.rButt * 1.04, buttTopY - L.buttLen * 0.38, Math.sin(ang) * L.rButt * 1.04);
        animGroup.add(riv);
    }

    const vamplateY = gripRes.topY - 0.012 * S;
    const vamplateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rVamplate * 0.90, 0],
        [L.rVamplate, 0.020 * S],
        [L.rVamplate * 0.95, 0.042 * S],
        [L.rVamplate * 0.72, L.vamplateH * 0.48],
        [L.rShaftBase * 1.18, L.vamplateH * 0.88],
        [L.rShaftBase * 1.08, L.vamplateH],
        [0, L.vamplateH]
    ], 20, null, 40), 0.14);
    const vamplateMesh = markNamedPart(makeMesh('lance_vamplate_guard', vamplateGeo, matGold));
    vamplateMesh.position.set(0, vamplateY, 0);
    animGroup.add(vamplateMesh);
    vamplateGeo.dispose();

    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rVamplate * 1.04, 0.008 * S],
        [L.rVamplate * 1.05, 0.026 * S],
        [L.rVamplate * 0.96, 0.036 * S],
        [0, 0.036 * S]
    ], 20, null, 34), 0.12);
    const rimMesh = makeMesh('lance_vamplate_rim', rimGeo, matCore);
    rimMesh.position.set(0, vamplateY + 0.006 * S, 0);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    const ribProfile = [
        [L.rVamplate * 0.96, 0.018 * S],
        [L.rVamplate * 1.06, 0.024 * S],
        [L.rVamplate * 0.78, L.vamplateH * 0.52],
        [L.rShaftBase * 1.24, L.vamplateH * 0.92],
        [L.rShaftBase * 0.96, L.vamplateH * 0.94],
        [L.rVamplate * 0.68, L.vamplateH * 0.46]
    ];
    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribProfile, 0.022 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    for (let i = 0; i < 4; i++) {
        const rib = makeMesh(`lance_vamplate_rib_${i}`, ribGeo, matBlade);
        rib.position.set(0, vamplateY, 0);
        rib.rotation.y = i * Math.PI * 0.5;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    for (let i = 0; i < 8; i++) {
        const ang = i * Math.PI * 0.25 + Math.PI * 0.125;
        const riv = makeMesh(`lance_vamplate_rivet_${i}`, rivetGeo, matBlade);
        riv.position.set(Math.cos(ang) * L.rVamplate * 0.92, vamplateY + 0.034 * S, Math.sin(ang) * L.rVamplate * 0.92);
        animGroup.add(riv);
    }

    const chamberBotY = vamplateY + L.vamplateH - 0.010 * S;
    const chamberTopY = chamberBotY + L.chamberH;

    const lowerCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rShaftBase * 2.1, 0.044 * S, L.rShaftBase * 2.1, 0.012 * S, 2, 2.45), 0.12);
    const lowerCollar = markNamedPart(makeMesh('lance_chamber_collar_bot', lowerCollarGeo, matCore));
    lowerCollar.position.set(0, chamberBotY + 0.016 * S, 0);
    animGroup.add(lowerCollar);
    lowerCollarGeo.dispose();

    const upperCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rShaftBase * 2.02, 0.068 * S, L.rShaftBase * 2.02, 0.014 * S, 2, 2.45), 0.12);
    const upperCollar = markNamedPart(makeMesh('lance_chamber_collar_top', upperCollarGeo, matCore));
    upperCollar.position.set(0, chamberTopY + 0.018 * S, 0);
    animGroup.add(upperCollar);
    upperCollarGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
        const rIn = L.rShaftBase * 0.88;
        const pA = [Math.cos(ang) * rIn, chamberBotY + 0.016 * S, Math.sin(ang) * rIn];
        const pB = [Math.cos(ang) * rIn * 0.94, chamberTopY + 0.018 * S, Math.sin(ang) * rIn * 0.94];
        makeStrutBetween(`lance_core_cage_${i}`, pA, pB, [0.013 * S, 0.011 * S], matGold, { embed: 0.012 * S, parent: animGroup });
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, chamberBotY + L.chamberH * 0.52, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)), 0.12);
    corePivot.add(makeMesh('lance_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const crestMat = makeCanvasDecal('mat_lance_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        for (let i = 0; i < 8; i++) {
            const r = i % 2 === 0 ? w * 0.32 : w * 0.13;
            const a = (i * Math.PI) / 4 - Math.PI * 0.5;
            const px = w * 0.5 + Math.cos(a) * r;
            const py = h * 0.5 + Math.sin(a) * r;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.34, clipCircle: true });
    mountSurfaceDecal('lance_crest_l', upperCollar, crestMat, [0.056 * S, 0.056 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('lance_crest_r', upperCollar, crestMat, [0.056 * S, 0.056 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    const wingFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.088 * S, 0.016 * S], [0.118 * S, 0.072 * S], [0.064 * S, 0.128 * S], [0, 0.095 * S]
    ], 0.024 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    for (const sz of [-1, 1]) {
        const wing = makeMesh(`lance_collar_wing_${sz > 0 ? 'f' : 'b'}`, wingFinGeo, matGold);
        wing.position.set(0, chamberTopY - 0.015 * S, sz * (L.rShaftBase * 0.72));
        if (sz < 0) wing.rotation.y = Math.PI;
        animGroup.add(wing);
    }
    wingFinGeo.dispose();

    const shaftBotY = chamberTopY + 0.042 * S;
    const shaftTopY = shaftBotY + L.shaftLen;
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaftBase, 0],
        [L.rShaftBase * 0.75 + L.rShaftTip * 0.25, L.shaftLen * 0.25],
        [L.rShaftBase * 0.50 + L.rShaftTip * 0.50, L.shaftLen * 0.50],
        [L.rShaftBase * 0.25 + L.rShaftTip * 0.75, L.shaftLen * 0.75],
        [L.rShaftTip, L.shaftLen],
        [0, L.shaftLen]
    ], 16, null, 32), 0.14);
    const shaftMesh = markNamedPart(makeMesh('lance_fluted_shaft', shaftGeo, matGold));
    shaftMesh.position.set(0, shaftBotY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const spiralGeo = bakeConvexEdgeHighlight(wrapRibbonOnSurface(
        (_y, t) => L.rShaftBase + (L.rShaftTip - L.rShaftBase) * t,
        shaftBotY + 0.02 * S,
        shaftTopY - 0.03 * S,
        { turns: 2.5, samples: 44, thickness: 0.012 * S, width: 0.022 * S, embed: 0.004 * S, profile: 'strap' }
    ), 0.12);
    const spiralMesh = markNamedPart(makeMesh('lance_spiral_fluting', spiralGeo, matBlade));
    animGroup.add(spiralMesh);
    spiralGeo.dispose();

    const bandFracs = [0.34, 0.72];
    for (const [idx, frac] of bandFracs.entries()) {
        const yB = shaftBotY + L.shaftLen * frac;
        const rB = L.rShaftBase + (L.rShaftTip - L.rShaftBase) * frac;
        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.026 * S], [rB * 1.18, -0.020 * S], [rB * 1.22, 0], [rB * 1.16, 0.020 * S], [0, 0.026 * S]
        ], 16, null, 34), 0.12);
        const band = makeMesh(`lance_shaft_band_${idx}`, bandGeo, matCore);
        band.position.set(0, yB, 0);
        animGroup.add(band);
        bandGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`lance_band_rivet_${idx}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matGold);
            riv.position.set(sx * rB * 1.20, yB, 0);
            animGroup.add(riv);
        }
    }

    const headCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.024 * S], [L.rShaftTip * 1.38, -0.016 * S], [L.rShaftTip * 1.62, 0.018 * S], [L.rShaftTip * 1.24, 0.056 * S], [0, 0.062 * S]
    ], 16, null, 36), 0.14);
    const headCollar = markNamedPart(makeMesh('lance_spearhead_collar', headCollarGeo, matCore));
    headCollar.position.set(0, shaftTopY, 0);
    animGroup.add(headCollar);
    headCollarGeo.dispose();

    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore, name: 'lance_spearhead'
    });
    bladeRes.group.position.set(0, shaftTopY + 0.044 * S, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    if (hasPennant) {
        const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 6, 12);
        const penY = shaftTopY - 0.048 * S;
        const rPen = L.rShaftTip * 1.15;
        for (const [idx, dy] of [-0.036 * S, 0.022 * S].entries()) {
            const ring = makeMesh(`lance_pennant_ring_${idx}`, ringGeo, matGold);
            ring.position.set(0, penY + dy, -rPen - 0.010 * S);
            ring.rotation.y = Math.PI * 0.5;
            animGroup.add(ring);
        }
        ringGeo.dispose();

        makeStrutBetween('lance_pennant_bar', [0, penY + 0.022 * S, -rPen - 0.012 * S], [0, penY - 0.036 * S, -rPen - 0.012 * S], 0.006 * S, matGold, { embed: 0.008 * S, parent: animGroup });

        const pennantPivot = markNamedPart(makeBonePivot('pennant_pivot', animGroup, [0, penY - 0.004 * S, -rPen - 0.014 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-35, 35], y: [-45, 45], z: [-35, 35] }
        }));
        const pennant = makeSkinnedTube('lance_heraldic_pennant', [
            [0, 0, 0],
            [0.010 * S, -0.048 * S, -0.058 * S],
            [0.016 * S, -0.105 * S, -0.108 * S],
            [0.012 * S, -0.148 * S, -0.135 * S]
        ], [0.028 * S, 0.034 * S, 0.022 * S, 0.007 * S], matPennant, {
            boneCount: 3, bonePrefix: 'pennant', parent: pennantPivot, profile: 'ribbon', aspect: 0.22, normalHint: [1, 0, 0]
        });
        for (const b of pennant.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-30, 30], y: [-35, 35], z: [-30, 30] } });
        }
    }

    rivetGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.105 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, shaftTopY + 0.044 * S + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}