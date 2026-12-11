// Asset: runic_astrolabe_greatsword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi arcane greatsword with counter-rotating celestial astrolabe crossguard,
// faceted runic fuller blade, ergonomic wrapped grip, skinned pommel tassel & volumetric core.

export const meta = {
    id: 'runic_astrolabe_greatsword',
    name: 'Runic Astrolabe Greatsword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core', 'rotary_astrolabe'],
    sceneTags: ['weapon', 'sword', 'greatsword', 'astrolabe', 'runic', 'arcane', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.96, min: 0.76, max: 1.16, step: 0.08 },
        astrolabeRadius: { type: 'number', group: 'proportion', default: 0.145, min: 0.115, max: 0.175, step: 0.015 },
        ringCount: { type: 'select', group: 'structure', default: 'dual', options: ['single', 'dual', 'triple'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Celestial Astrolabe', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.96, astrolabeRadius: 0.145, ringCount: 'dual', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stargazer Bastard Sword', values: { rarity: 'rare', accentColor: '', bladeLength: 0.76, astrolabeRadius: 0.115, ringCount: 'single', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Sovereign Orrery Claymore', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.16, astrolabeRadius: 0.175, ringCount: 'triple', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Astral Eclipse Blade', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 1.00, astrolabeRadius: 0.150, ringCount: 'triple', nightMode: true, scale: 1.02 } },
        alt_silhouette: { label: 'Solar Meridian Cleaver', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.84, astrolabeRadius: 0.165, ringCount: 'single', nightMode: false, scale: 0.96 } }
    },
    relatedAssets: ['arcane_celestial_shield', 'astronomer_mage_staff', 'celestial_chrono_wings', 'runic_relic_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeFaceted,
        makeSkinnedTube, makeVolumetricShellPair, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.76, 1.16, 0.96);
    const astrolabeRadius = clamp(options.astrolabeRadius, 0.115, 0.175, 0.145);
    const ringCount = pick(options.ringCount, ['single', 'dual', 'triple'], 'dual');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, astrolabeRadius, ringCount, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C6D4E2', brass: '#A6B2C2', core: '#2A3342', grip: '#3B2D26', tassel: '#2F6FD6', glow: '#38B6FF' },
        epic: { blade: '#BFC9DC', brass: '#C89B54', core: '#242238', grip: '#36243A', tassel: '#7B42BC', glow: '#00E5FF' },
        legendary: { blade: '#DDE6F0', brass: '#D8A648', core: '#232B3A', grip: '#4E3120', tassel: '#B83344', glow: '#FFAE38' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rAstroScaled = astrolabeRadius * S;
    const L = strictLayout({
        S,
        gripLen: 0.28 * S,
        rGrip: 0.025 * S,
        rAstro: rAstroScaled,
        rHousingOut: rAstroScaled * 1.18,
        rHousingIn: rAstroScaled * 0.94,
        rRing1Out: rAstroScaled * 0.86,
        rRing1In: rAstroScaled * 0.73,
        rRing2Out: rAstroScaled * 0.66,
        rRing2In: rAstroScaled * 0.55,
        rRing3Out: rAstroScaled * 0.48,
        rRing3In: rAstroScaled * 0.39,
        rCore: rAstroScaled * 0.25,
        guardThickX: 0.068 * S,
        guardHalfW: rAstroScaled + 0.115 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.152 * S,
        bladeWShoulder: 0.184 * S,
        bladeThickX: 0.052 * S,
        ringTierCount: ringCount === 'triple' ? 3 : (ringCount === 'dual' ? 2 : 1)
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matBrass = makeMat('mat_wpn_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', { color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82 });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matRune = makeMat('mat_wpn_rune', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });
    const matHalo = makeMat('mat_wpn_halo', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.0,
        transparent: true, opacity: nightMode ? 0.28 : 0.12, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerMaterialEffect(matGem, { pulseHz: 1.2, pulseAmpRange: [0.85, 1.15] });
    registerMaterialEffect(matRune, { pulseHz: 0.8, pulseAmpRange: [0.82, 1.12] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        const isNight = Boolean(applied.nightMode);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_brass) matByName.mat_wpn_brass.color.set(p.brass);
        if (matByName.mat_wpn_core) matByName.mat_wpn_core.color.set(p.core);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.40);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.60);
        }
        if (matByName.mat_wpn_rune) {
            matByName.mat_wpn_rune.color.set(g);
            setDayEmissive(matByName.mat_wpn_rune, g, 0.25);
            setNightEmissive(matByName.mat_wpn_rune, g, 1.30);
        }
        if (matByName.mat_wpn_halo) {
            matByName.mat_wpn_halo.color.set(g);
            matByName.mat_wpn_halo.opacity = isNight ? 0.28 : 0.12;
            setDayEmissive(matByName.mat_wpn_halo, g, 0.35);
            setNightEmissive(matByName.mat_wpn_halo, g, 1.25);
        }
    });

    const circlePts = (radius, segs = 24) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
        }
        return pts;
    };

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const gripCollarGeo = makeLatheProfile([
        [0, 0], [L.rGrip * 1.15, 0], [L.rGrip * 1.55, 0.018 * S],
        [L.rGrip * 1.38, 0.036 * S], [L.rGrip * 1.85, 0.056 * S], [0, 0.056 * S]
    ], 14);
    const gripCollar = makeMesh('weapon_grip_collar', gripCollarGeo, matBrass);
    gripCollar.position.set(0, gripRes.topY - 0.014 * S, 0);
    animGroup.add(gripCollar);
    gripCollarGeo.dispose();

    const pommelCapGeo = makeLatheProfile([
        [0, -0.032 * S], [L.rGrip * 0.72, -0.022 * S], [L.rGrip * 1.12, -0.008 * S],
        [L.rGrip * 0.85, 0.014 * S], [0, 0.014 * S]
    ], 12);
    const pommelCap = makeMesh('weapon_pommel_finial', pommelCapGeo, matCore);
    pommelCap.position.set(0, gripRes.pommelBottomY + 0.006 * S, 0);
    animGroup.add(pommelCap);
    pommelCapGeo.dispose();

    const guardY = gripRes.topY + L.rHousingOut + 0.016 * S;

    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.90, 0.068 * S, 0.092 * S, 0.012 * S, 2, 2.5));
    const yoke = makeMesh('astrolabe_lower_yoke', yokeGeo, matCore);
    yoke.position.set(0, guardY - L.rHousingOut + 0.012 * S, 0);
    animGroup.add(yoke);
    yokeGeo.dispose();

    const housingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        circlePts(L.rHousingOut, 28), L.guardThickX, 0.009 * S,
        { axis: 'x', bevelSegments: 2, holes: [circlePts(L.rHousingIn, 24)] }
    ), 0.14);
    const housingMesh = markNamedPart(makeMesh('astrolabe_outer_housing', housingGeo, matBrass));
    housingMesh.position.set(0, guardY, 0);
    animGroup.add(housingMesh);
    housingGeo.dispose();

    const guardWingMeshes = [];
    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const zInner = sz * (L.rHousingIn * 0.92);
        const zMid = sz * (L.rHousingOut + 0.045 * S);
        const zTip = sz * L.guardHalfW;
        const wingPts = sz > 0 ? [
            [zInner, -0.036 * S], [zMid, -0.044 * S], [zTip, 0.022 * S],
            [zTip - 0.024 * S, 0.064 * S], [zMid, 0.034 * S], [zInner, 0.044 * S]
        ] : [
            [zInner, 0.044 * S], [zMid, 0.034 * S], [zTip + 0.024 * S, 0.064 * S],
            [zTip, 0.022 * S], [zMid, -0.044 * S], [zInner, -0.036 * S]
        ];
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, L.guardThickX * 0.88, 0.010 * S, {
            axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
        }), 0.14);
        const wingMesh = markNamedPart(makeMesh(`astrolabe_quillon_${tag}`, wingGeo, matCore));
        wingMesh.position.set(0, guardY, 0);
        animGroup.add(wingMesh);
        guardWingMeshes.push(wingMesh);
        wingGeo.dispose();

        const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.72, 0.048 * S, 0.042 * S, 0.011 * S, 2, 2.5));
        const tipCap = makeMesh(`quillon_tip_cap_${tag}`, tipCapGeo, matBrass);
        tipCap.position.set(0, guardY + 0.028 * S, zTip - sz * 0.012 * S);
        animGroup.add(tipCap);
        tipCapGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`quillon_rivet_${sx > 0 ? 'l' : 'r'}_${tag}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.46), guardY - 0.002 * S, sz * (L.rHousingOut + 0.042 * S));
            animGroup.add(riv);
        }

        makeStrutBetween(
            `astrolabe_trunnion_${tag}`,
            [0, guardY, sz * (L.rHousingOut * 0.96)],
            [0, guardY, sz * (L.rRing1Out * 0.94)],
            [0.009 * S, 0.009 * S], matBrass, { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
        );
    }

    const vernierGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.rHousingOut * 0.62, L.rHousingOut * 0.56],
        [L.rHousingOut * 1.06, L.rHousingOut * 0.72],
        [L.rHousingOut * 0.82, L.rHousingOut * 1.04],
        [L.rHousingOut * 0.48, L.rHousingOut * 0.82]
    ], L.guardThickX * 0.56, 0.006 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.12);
    const vernierPlate = makeMesh('astrolabe_vernier_quadrant', vernierGeo, matBrass);
    vernierPlate.position.set(0, guardY, 0);
    animGroup.add(vernierPlate);
    vernierGeo.dispose();

    const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, guardY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 12, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ring1Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        circlePts(L.rRing1Out, 24), L.guardThickX * 0.54, 0.006 * S,
        { axis: 'x', bevelSegments: 2, holes: [circlePts(L.rRing1In, 20)] }
    ), 0.14);
    ring1Pivot.add(makeMesh('astrolabe_ring_outer', ring1Geo, matBrass));
    ring1Geo.dispose();

    const r1Mid = (L.rRing1Out + L.rRing1In) * 0.5;
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const bead = makeMesh(`ring1_star_stud_${i}`, rivetGeo, matRune, false);
        bead.position.set(0, Math.sin(a) * r1Mid, Math.cos(a) * r1Mid);
        ring1Pivot.add(bead);
    }

    const pointerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.rRing1In * 0.96, -0.007 * S], [L.rRing1In * 0.96, -0.007 * S],
        [L.rRing1In * 0.96, 0.007 * S], [-L.rRing1In * 0.96, 0.007 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1 }), 0.12);
    const alidade = makeMesh('astrolabe_alidade_bar', pointerGeo, matCore);
    alidade.position.set(L.guardThickX * 0.34, 0, 0);
    alidade.rotation.x = 0.42;
    ring1Pivot.add(alidade);
    pointerGeo.dispose();

    if (L.ringTierCount >= 2) {
        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, guardY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_tilt_offset', { rot: [0.30, 0, 0.42] });
        const ring2Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            circlePts(L.rRing2Out, 22), L.guardThickX * 0.40, 0.005 * S,
            { axis: 'x', bevelSegments: 2, holes: [circlePts(L.rRing2In, 18)] }
        ), 0.14);
        ring2Offset.add(makeMesh('astrolabe_ring_ecliptic', ring2Geo, matBlade));
        ring2Geo.dispose();

        const r2Mid = (L.rRing2Out + L.rRing2In) * 0.5;
        for (const sgn of [-1, 1]) {
            const orb = makeMesh(`ring2_node_${sgn > 0 ? 'a' : 'b'}`, rivetGeo, matGem, false);
            orb.position.set(0, 0, sgn * r2Mid);
            ring2Offset.add(orb);
        }
    }

    if (L.ringTierCount >= 3) {
        const ring3Pivot = markNamedPart(mountPivotAtLocal('ring_3_pivot', animGroup, [0, guardY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring3Offset = makeOffsetGroup(ring3Pivot, 'ring_3_tilt_offset', { rot: [-0.42, 0, -0.34] });
        const ring3Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            circlePts(L.rRing3Out, 20), L.guardThickX * 0.30, 0.004 * S,
            { axis: 'x', bevelSegments: 2, holes: [circlePts(L.rRing3In, 16)] }
        ), 0.14);
        ring3Offset.add(makeMesh('astrolabe_ring_horizon', ring3Geo, matBrass));
        ring3Geo.dispose();
    }

    rivetGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    const corePair = makeVolumetricShellPair('astrolabe_star_core', coreGeo, matGem, matHalo, { coreScale: 0.78, gltfSafeOpaqueCore: true });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    corePivot.add(corePair.group);
    coreGeo.dispose();

    const ricassoY = guardY + L.rHousingOut + 0.036 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.92, 0.125 * S, L.bladeWBase * 1.18, 0.015 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso_bridge', ricassoGeo, matCore));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const finPts = sz > 0 ? [
            [L.bladeWBase * 0.42, -0.042 * S], [L.bladeWBase * 0.92, -0.020 * S],
            [L.bladeWBase * 1.02, 0.048 * S], [L.bladeWBase * 0.42, 0.052 * S]
        ] : [
            [-L.bladeWBase * 0.42, 0.052 * S], [-L.bladeWBase * 1.02, 0.048 * S],
            [-L.bladeWBase * 0.92, -0.020 * S], [-L.bladeWBase * 0.42, -0.042 * S]
        ];
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, L.guardThickX * 0.62, 0.008 * S, {
            axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
        }), 0.14);
        const fin = makeMesh(`ricasso_catcher_fin_${tag}`, finGeo, matBrass);
        fin.position.set(0, ricassoY + 0.010 * S, 0);
        animGroup.add(fin);
        finGeo.dispose();
    }

    const dialDecalMat = makeCanvasDecal('mat_astrolabe_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.31, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * w * 0.33, cy + Math.sin(a) * h * 0.33);
            ctx2d.lineTo(cx + Math.cos(a) * w * 0.42, cy + Math.sin(a) * h * 0.42);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const r = i % 2 === 0 ? w * 0.24 : w * 0.09;
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.26, metalness: 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    const dialSize = 0.092 * S;
    mountSurfaceDecal('ricasso_dial_l', ricasso, dialDecalMat, [dialSize, dialSize], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup });
    mountSurfaceDecal('ricasso_dial_r', ricasso, dialDecalMat, [dialSize, dialSize], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup });

    const bladeBaseY = ricassoY + 0.044 * S;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matRune }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore || true
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.bladeWBase * 0.26, 0], [L.bladeWBase * 0.26, 0],
        [L.bladeWBase * 0.16, L.bladeLen * 0.32], [0, L.bladeLen * 0.38], [-L.bladeWBase * 0.16, L.bladeLen * 0.32]
    ], 0.012 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`blade_runic_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matBrass);
        cheek.position.set(sx * (L.bladeThickX * 0.48), bladeBaseY + 0.012 * S, 0);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const spineStudGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    for (const sy of [0.46, 0.62]) {
        const stud = makeMesh(`blade_spine_rune_${Math.round(sy * 100)}`, spineStudGeo, matRune, false);
        stud.scale.set(0.65, 1.45, 0.95);
        stud.position.set(0, bladeBaseY + L.bladeLen * sy, 0);
        animGroup.add(stud);
    }
    spineStudGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
    const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matBrass);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.020 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.026 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('weapon_tassel', [
        [0, 0, 0], [0.008 * S, -0.072 * S, -0.010 * S], [0.014 * S, -0.148 * S, -0.016 * S]
    ], [0.016 * S, 0.024 * S, 0.008 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.105 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider([housingMesh, ...guardWingMeshes], { name: 'col_weapon_guard', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}