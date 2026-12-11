// Asset: cane_flute | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// Artisan segmented cane flute with curved crook finial, brass keywork, tone chimneys, and skinned silk tassel.

export const meta = {
    id: 'cane_flute',
    name: 'Artisan Cane Flute',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'musical_instrument', 'energy_core'],
    sceneTags: ['flute', 'cane', 'instrument', 'bard', 'staff', 'woodwind', 'bamboo', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        caneFinish: { type: 'select', group: 'style', default: 'golden_bamboo', options: ['golden_bamboo', 'smoked_rattan', 'jade_lacquer'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fluteLength: { type: 'number', group: 'proportion', default: 0.92, min: 0.72, max: 1.16, step: 0.08 },
        collarWidth: { type: 'number', group: 'proportion', default: 0.15, min: 0.11, max: 0.20, step: 0.03 },
        hasKeyworkAndTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Golden Bamboo Flute',
            values: { caneFinish: 'golden_bamboo', accentColor: '', fluteLength: 0.92, collarWidth: 0.15, hasKeyworkAndTassel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Traveler Pocket Flute',
            values: { caneFinish: 'smoked_rattan', accentColor: '', fluteLength: 0.72, collarWidth: 0.11, hasKeyworkAndTassel: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Grand Bard Cane',
            values: { caneFinish: 'golden_bamboo', accentColor: '', fluteLength: 1.16, collarWidth: 0.20, hasKeyworkAndTassel: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Jade Flute',
            values: { caneFinish: 'jade_lacquer', accentColor: '#00E5FF', fluteLength: 0.96, collarWidth: 0.16, hasKeyworkAndTassel: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Smoked Rattan Crook',
            values: { caneFinish: 'smoked_rattan', accentColor: '#FF9E2C', fluteLength: 0.84, collarWidth: 0.19, hasKeyworkAndTassel: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['bard_lute_staff', 'woven_rattan_lantern', 'traveler_bamboo_hat', 'jade_resonance_chime'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const caneFinish = pick(options.caneFinish, ['golden_bamboo', 'smoked_rattan', 'jade_lacquer'], 'golden_bamboo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fluteLength = clamp(options.fluteLength, 0.72, 1.16, 0.92);
    const collarWidth = clamp(options.collarWidth, 0.11, 0.20, 0.15);
    const hasKeyworkAndTassel = options.hasKeyworkAndTassel !== undefined ? Boolean(options.hasKeyworkAndTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ caneFinish, accentColor, fluteLength, collarWidth, hasKeyworkAndTassel, nightMode, scale: S });

    inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags,
        rarity: hasKeyworkAndTassel ? 'epic' : 'rare'
    });

    const PALETTES = {
        golden_bamboo: { cane: '#C9974A', brass: '#D4A24C', dark: '#3A322C', grip: '#5A3A22', tassel: '#C93B4B', glow: '#34D399' },
        smoked_rattan: { cane: '#7D5432', brass: '#C48F44', dark: '#2E2A28', grip: '#422918', tassel: '#D97724', glow: '#FF9E2C' },
        jade_lacquer: { cane: '#2E7D63', brass: '#D8B25C', dark: '#1F2C2B', grip: '#2C3D36', tassel: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[caneFinish] || PALETTES.golden_bamboo;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.24 * S,
        rGrip: 0.023 * S,
        collarW: collarWidth * S,
        collarH: 0.068 * S,
        collarThickX: 0.064 * S,
        boreLen: fluteLength * 0.72 * S,
        rShaftBase: 0.029 * S,
        rShaftMid: 0.026 * S,
        rShaftTop: 0.028 * S,
        rToneHole: 0.0115 * S,
        crookLift: 0.145 * S,
        crookReachZ: 0.135 * S,
        rCrook: 0.024 * S,
        hasKeyworkAndTassel
    });

    const matCane = makeMat('mat_flute_cane', 'wood_natural', {
        color: pal.cane, roughness: 0.68, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_flute_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDark = makeMat('mat_flute_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
    });
    const matGrip = makeMat('mat_flute_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_flute_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_flute_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.caneFinish] || PALETTES.golden_bamboo;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_flute_cane) matByName.mat_flute_cane.color.set(p.cane);
        if (matByName.mat_flute_brass) matByName.mat_flute_brass.color.set(p.brass);
        if (matByName.mat_flute_dark) matByName.mat_flute_dark.color.set(p.dark);
        if (matByName.mat_flute_grip) matByName.mat_flute_grip.color.set(p.grip);
        if (matByName.mat_flute_tassel) matByName.mat_flute_tassel.color.set(p.tassel);
        if (matByName.mat_flute_gem) {
            matByName.mat_flute_gem.color.set(g);
            setDayEmissive(matByName.mat_flute_gem, g, 0.30);
            setNightEmissive(matByName.mat_flute_gem, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'flute_grip_assembly'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const footFerruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.095 * S], [0.015 * S, -0.095 * S], [0.022 * S, -0.068 * S],
        [0.032 * S, -0.032 * S], [0.035 * S, -0.008 * S], [0.028 * S, 0.012 * S], [0, 0.012 * S]
    ], 14), 0.12);
    const footFerrule = markNamedPart(makeMesh('flute_foot_ferrule', footFerruleGeo, matBrass));
    footFerrule.position.set(0, gripRes.pommelBottomY + 0.010 * S, 0);
    animGroup.add(footFerrule);
    footFerruleGeo.dispose();

    const footTipGeo = makeLatheProfile([
        [0, -0.052 * S], [0.014 * S, -0.048 * S], [0.019 * S, -0.026 * S],
        [0.017 * S, 0.006 * S], [0, 0.006 * S]
    ], 12);
    const footTip = markNamedPart(makeMesh('flute_foot_tip', footTipGeo, matDark));
    footTip.position.set(0, gripRes.pommelBottomY - 0.080 * S, 0);
    animGroup.add(footTip);
    footTipGeo.dispose();

    const collarY = gripRes.topY + 0.024 * S;
    const hw = L.collarW * 0.5;
    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.012 * S], [-hw * 0.68, -0.026 * S], [0, -0.036 * S],
        [hw * 0.68, -0.026 * S], [hw, 0.012 * S], [hw * 0.82, 0.040 * S],
        [hw * 0.34, 0.028 * S], [0, 0.046 * S], [-hw * 0.34, 0.028 * S], [-hw * 0.82, 0.040 * S]
    ], L.collarThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const collarMesh = markNamedPart(makeMesh('flute_collar_guard', collarGeo, matBrass));
    collarMesh.position.set(0, collarY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const collarHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarThickX * 0.88, 0.084 * S, 0.082 * S, 0.014 * S, 2, 2.5));
    const collarHub = markNamedPart(makeMesh('flute_collar_hub', collarHubGeo, matDark));
    collarHub.position.set(0, collarY + 0.044 * S, 0);
    animGroup.add(collarHub);
    collarHubGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const sz of [-1, 1]) {
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`flute_collar_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matCane);
            riv.position.set(sx * (L.collarThickX * 0.48), collarY + 0.008 * S, sz * (hw * 0.54));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const crestMat = makeCanvasDecal('mat_flute_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.dark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.24, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.62, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.lineTo(w * 0.38, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32 });
    mountSurfaceDecal('flute_collar_emblem', collarHub, crestMat, [0.056 * S, 0.056 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const shaftBaseY = collarY + 0.058 * S;
    const shaftTopY = shaftBaseY + L.boreLen;
    const segCount = 4;
    const shaftProfile = [[0, 0], [L.rShaftBase * 1.06, 0]];
    for (let i = 0; i < segCount; i++) {
        const t0 = i / segCount;
        const t1 = (i + 1) / segCount;
        const y0 = t0 * L.boreLen;
        const y1 = t1 * L.boreLen;
        const rMid = L.rShaftMid * (1.0 - 0.05 * Math.sin(t0 * Math.PI));
        shaftProfile.push([rMid * 1.04, y0 + (y1 - y0) * 0.10]);
        shaftProfile.push([rMid * 0.96, y0 + (y1 - y0) * 0.50]);
        shaftProfile.push([rMid * 1.03, y0 + (y1 - y0) * 0.88]);
        if (i < segCount - 1) {
            shaftProfile.push([rMid * 1.24, y1 - 0.008 * S]);
            shaftProfile.push([rMid * 1.28, y1]);
            shaftProfile.push([rMid * 1.22, y1 + 0.008 * S]);
        }
    }
    shaftProfile.push([L.rShaftTop * 1.12, L.boreLen], [0, L.boreLen]);

    const shaftGeo = makeLatheProfile(shaftProfile, 18);
    const shaftMesh = markNamedPart(makeMesh('flute_cane_shaft', shaftGeo, matCane));
    shaftMesh.position.set(0, shaftBaseY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const lashGeo = makeLatheProfile([
        [0, -0.014 * S], [L.rShaftMid * 1.20, -0.014 * S], [L.rShaftMid * 1.28, -0.007 * S],
        [L.rShaftMid * 1.22, 0], [L.rShaftMid * 1.28, 0.007 * S],
        [L.rShaftMid * 1.20, 0.014 * S], [0, 0.014 * S]
    ], 16);
    for (let i = 1; i < segCount; i++) {
        const lash = makeMesh(`flute_rattan_lash_${i}`, lashGeo, matGrip);
        lash.position.set(0, shaftBaseY + (i / segCount) * L.boreLen, 0);
        animGroup.add(lash);
    }
    lashGeo.dispose();

    const holeRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.006 * S], [L.rToneHole * 1.38, -0.006 * S], [L.rToneHole * 1.32, 0.006 * S],
        [L.rToneHole * 1.05, 0.010 * S], [0, 0.010 * S]
    ], 12), 0.10);
    const holeBoreGeo = makeLatheProfile([
        [0, -0.004 * S], [L.rToneHole * 0.86, -0.004 * S],
        [L.rToneHole * 0.86, 0.006 * S], [0, 0.006 * S]
    ], 10);

    const toneHoleYs = [];
    for (let i = 0; i < 6; i++) {
        const frac = 0.14 + i * 0.112;
        const hy = shaftBaseY + L.boreLen * frac;
        toneHoleYs.push(hy);
        const rim = makeMesh(`flute_tone_rim_${i}`, holeRimGeo, matBrass);
        rim.position.set(0, hy, L.rShaftMid * 0.82);
        rim.rotation.x = Math.PI * 0.5;
        animGroup.add(rim);

        const bore = makeMesh(`flute_tone_bore_${i}`, holeBoreGeo, matDark);
        bore.position.set(0, hy, L.rShaftMid * 0.82 + 0.007 * S);
        bore.rotation.x = Math.PI * 0.5;
        animGroup.add(bore);
    }

    const thumbY = shaftBaseY + L.boreLen * 0.54;
    const thumbRim = makeMesh('flute_thumb_rim', holeRimGeo, matBrass);
    thumbRim.position.set(0, thumbY, -L.rShaftMid * 0.82);
    thumbRim.rotation.x = -Math.PI * 0.5;
    animGroup.add(thumbRim);
    const thumbBore = makeMesh('flute_thumb_bore', holeBoreGeo, matDark);
    thumbBore.position.set(0, thumbY, -L.rShaftMid * 0.82 - 0.007 * S);
    thumbBore.rotation.x = -Math.PI * 0.5;
    animGroup.add(thumbBore);

    holeRimGeo.dispose();
    holeBoreGeo.dispose();

    const embY = shaftTopY - 0.072 * S;
    const lipPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.022 * S, 0.008 * S, 2, 2.4));
    const lipPlate = markNamedPart(makeMesh('flute_lip_plate', lipPlateGeo, matBrass));
    lipPlate.position.set(0, embY, L.rShaftTop * 0.94);
    animGroup.add(lipPlate);
    lipPlateGeo.dispose();

    const embBoreGeo = makeRoundedBox(0.022 * S, 0.015 * S, 0.012 * S, 0.005 * S, 2, 2.2);
    const embBore = makeMesh('flute_embouchure_bore', embBoreGeo, matDark);
    embBore.position.set(0, embY, L.rShaftTop * 0.94 + 0.010 * S);
    animGroup.add(embBore);
    embBoreGeo.dispose();

    const crownFerruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.028 * S], [L.rShaftTop * 1.18, -0.028 * S], [L.rShaftTop * 1.44, -0.010 * S],
        [L.rShaftTop * 1.50, 0.010 * S], [L.rShaftTop * 1.24, 0.028 * S], [0, 0.028 * S]
    ], 16), 0.14);
    const crownFerrule = markNamedPart(makeMesh('flute_crown_ferrule', crownFerruleGeo, matBrass));
    crownFerrule.position.set(0, shaftTopY, 0);
    animGroup.add(crownFerrule);
    crownFerruleGeo.dispose();

    const crookPts = [
        [0, shaftTopY - 0.012 * S, 0],
        [0, shaftTopY + L.crookLift * 0.58, -L.crookReachZ * 0.08],
        [0, shaftTopY + L.crookLift * 1.02, -L.crookReachZ * 0.52],
        [0, shaftTopY + L.crookLift * 0.86, -L.crookReachZ * 1.02],
        [0, shaftTopY + L.crookLift * 0.34, -L.crookReachZ * 1.16],
        [0, shaftTopY + L.crookLift * 0.08, -L.crookReachZ * 0.92]
    ];
    const crookGeo = makeTaperedTube(crookPts, [
        L.rCrook * 1.08, L.rCrook * 1.02, L.rCrook * 1.06, L.rCrook * 0.98, L.rCrook * 0.92, L.rCrook * 0.88
    ], 24, 14, { capEnds: true });
    const crookMesh = markNamedPart(makeMesh('flute_cane_crook', crookGeo, matCane));
    animGroup.add(crookMesh);
    crookGeo.dispose();

    const crookCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.020 * S], [L.rCrook * 1.15, -0.016 * S], [L.rCrook * 1.28, 0.004 * S],
        [L.rCrook * 0.88, 0.022 * S], [0, 0.026 * S]
    ], 12), 0.14);
    const crookCap = markNamedPart(makeMesh('flute_crook_finial', crookCapGeo, matBrass));
    crookCap.position.set(0, shaftTopY + L.crookLift * 0.08, -L.crookReachZ * 0.92);
    crookCap.rotation.x = Math.PI * 0.65;
    animGroup.add(crookCap);
    crookCapGeo.dispose();

    const coreY = shaftTopY + L.crookLift * 0.50;
    const coreZ = -L.crookReachZ * 0.56;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.9 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    corePivot.add(makeMesh('flute_resonance_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const cradleRingGeo = new THREE.TorusGeometry(0.044 * S, 0.006 * S, 8, 16);
    const cradleRing = makeMesh('flute_core_cradle', cradleRingGeo, matBrass);
    cradleRing.position.set(0, coreY, coreZ);
    cradleRing.rotation.y = Math.PI * 0.5;
    animGroup.add(cradleRing);
    cradleRingGeo.dispose();

    makeStrutBetween('flute_cradle_bridge', [0, coreY, -L.rShaftTop * 0.7], [0, coreY, coreZ + 0.036 * S], 0.007 * S, matBrass, {
        embed: 0.010 * S, radialSeg: 8, parent: animGroup
    });

    if (L.hasKeyworkAndTassel) {
        const rodX = L.rShaftMid + 0.018 * S;
        const rodY0 = toneHoleYs[0] - 0.016 * S;
        const rodY1 = toneHoleYs[4] + 0.016 * S;
        makeStrutBetween('flute_keywork_rod', [rodX, rodY0, 0.010 * S], [rodX, rodY1, 0.010 * S], 0.0045 * S, matBrass, {
            embed: 0.006 * S, radialSeg: 8, parent: animGroup
        });

        for (let i = 0; i < 3; i++) {
            const py = rodY0 + (i / 2) * (rodY1 - rodY0);
            makeStrutBetween(`flute_key_post_${i}`, [L.rShaftMid * 0.72, py, 0.008 * S], [rodX + 0.002 * S, py, 0.010 * S], 0.005 * S, matDark, {
                embed: 0.008 * S, radialSeg: 8, parent: animGroup
            });
        }

        const keyCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.004 * S], [0.015 * S, -0.004 * S], [0.016 * S, 0.004 * S],
            [0.011 * S, 0.009 * S], [0, 0.010 * S]
        ], 12), 0.12);
        const keyIndices = [0, 2, 4];
        for (const [kIdx, holeIdx] of keyIndices.entries()) {
            const ky = toneHoleYs[holeIdx];
            const cup = makeMesh(`flute_key_cup_${kIdx}`, keyCupGeo, matBrass);
            cup.position.set(0.018 * S, ky, L.rShaftMid + 0.006 * S);
            cup.rotation.x = Math.PI * 0.5;
            cup.rotation.z = -0.35;
            animGroup.add(cup);

            makeStrutBetween(`flute_key_arm_${kIdx}`, [rodX, ky, 0.010 * S], [0.018 * S, ky, L.rShaftMid + 0.008 * S], 0.0038 * S, matBrass, {
                embed: 0.006 * S, radialSeg: 6, parent: animGroup
            });
        }
        keyCupGeo.dispose();

        const pommelRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('flute_pommel_ring', pommelRingGeo, matBrass);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.118 * S, 0);
        animGroup.add(pommelRing);
        pommelRingGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.124 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));

        const beadGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
        const bead = makeMesh('flute_tassel_bead', beadGeo, matGem);
        bead.position.set(0, -0.010 * S, 0);
        tasselPivot.add(bead);
        beadGeo.dispose();

        const tassel = makeSkinnedTube('flute_silk_tassel', [
            [0, -0.006 * S, 0],
            [0.006 * S, -0.068 * S, -0.008 * S],
            [0.012 * S, -0.138 * S, -0.014 * S]
        ], [0.014 * S, 0.022 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.085 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, shaftTopY + L.crookLift * 1.05, -L.crookReachZ * 0.52], [0, 0, 0], {
        accepts: ['vfx_muzzle', 'vfx_trail']
    });

    addAutoCollider(animGroup, { name: 'col_cane_flute_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}