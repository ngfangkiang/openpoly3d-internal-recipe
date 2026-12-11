// Asset: golden_favor_charm | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi octagonal gilded favor talisman on a lacquered velvet cradle, faceted core gem, dual-sided filigree decals, optional orbiting halo ring & skinned silk tassel.
export const meta = {
    id: 'golden_favor_charm',
    name: 'Golden Favor Charm',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'blessing_talisman', 'buff_relic'],
    sceneTags: ['charm', 'talisman', 'amulet', 'gold', 'favor', 'luck', 'loot', 'pickup', 'relic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        charmThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.28, step: 0.05 },
        hasOrbitHalo: { type: 'boolean', group: 'structure', default: true },
        hasSilkTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sovereign Favor Charm',
            values: { rarity: 'legendary', accentColor: '', charmThickness: 1.0, hasOrbitHalo: true, hasSilkTassel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Token',
            values: { rarity: 'rare', accentColor: '', charmThickness: 0.80, hasOrbitHalo: false, hasSilkTassel: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Imperial Relic Medallion',
            values: { rarity: 'legendary', accentColor: '', charmThickness: 1.25, hasOrbitHalo: true, hasSilkTassel: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Radiant Night Blessing',
            values: { rarity: 'epic', accentColor: '#FF9E2C', charmThickness: 1.05, hasOrbitHalo: true, hasSilkTassel: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crimson Tassel Amulet',
            values: { rarity: 'epic', accentColor: '#FF3B6B', charmThickness: 0.90, hasOrbitHalo: false, hasSilkTassel: true, nightMode: false, scale: 1.08 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'stylized_treasure_chest', 'golden_aegis_greatsword', 'golden_arcane_vortex_rune'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
        makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup, makeBonePivot,
        makeSkinnedTube, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const charmThickness = clamp(options.charmThickness, 0.78, 1.28, 1.0);
    const hasOrbitHalo = options.hasOrbitHalo !== undefined ? Boolean(options.hasOrbitHalo) : true;
    const hasSilkTassel = options.hasSilkTassel !== undefined ? Boolean(options.hasSilkTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, charmThickness, hasOrbitHalo, hasSilkTassel, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { gold: '#C8A86B', trim: '#7A6852', velvet: '#2F5FA8', wood: '#5A3D28', gem: '#00E5FF' },
        epic: { gold: '#D8A648', trim: '#8F6230', velvet: '#7A2E6E', wood: '#563420', gem: '#FF3B6B' },
        legendary: { gold: '#E8B84B', trim: '#A8742A', velvet: '#B82E3E', wood: '#4E2E1B', gem: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const gemHex = resolveHex(accentColor, pal.gem);

    const plinthH = 0.068 * S;
    const rMed = 0.125 * S;
    const medD = 0.042 * S * charmThickness;
    const innerPlateD = medD + 0.016 * S;
    const medCenterY = plinthH + rMed + 0.020 * S;

    const L = strictLayout({
        S,
        plinthH,
        rPlinth: 0.116 * S,
        rMed,
        medD,
        innerPlateR: 0.094 * S,
        innerPlateD,
        medCenterY,
        rGem: 0.036 * S,
        rHalo: 0.236 * S,
        rHaloTube: 0.0085 * S,
        tasselAnchorX: 0.096 * S,
        tasselAnchorY: medCenterY - 0.078 * S,
        tasselAnchorZ: 0.014 * S
    });

    const matGold = makeMat('mat_charm_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_charm_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.84
    });
    const matWood = makeMat('mat_charm_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_charm_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_charm_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.16,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.38,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matHalo = makeMat('mat_charm_halo', 'metal_hardware', {
        color: pal.gold, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });

    const makeCrestDecalMat = (name, isBack) => makeCanvasDecal(name, (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F7DC8C';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.90, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.016;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.74, 0, Math.PI * 2);
        ctx.stroke();
        const rays = isBack ? 8 : 12;
        ctx.fillStyle = '#FFE8A3';
        for (let i = 0; i < rays; i++) {
            const a = (i / rays) * Math.PI * 2;
            const x0 = cx + Math.cos(a) * rad * 0.56;
            const y0 = cy + Math.sin(a) * rad * 0.56;
            const x1 = cx + Math.cos(a) * rad * 0.86;
            const y1 = cy + Math.sin(a) * rad * 0.86;
            ctx.beginPath();
            ctx.moveTo(x0, y0);
            ctx.lineTo(x1, y1);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a + Math.PI / rays) * rad * 0.82, cy + Math.sin(a + Math.PI / rays) * rad * 0.82, w * 0.018, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.48 });

    const matFrontDecal = makeCrestDecalMat('mat_charm_front_decal', false);
    const matBackDecal = makeCrestDecalMat('mat_charm_back_decal', true);

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_charm_gold) matByName.mat_charm_gold.color.set(p.gold);
        if (matByName.mat_charm_halo) matByName.mat_charm_halo.color.set(p.gold);
        if (matByName.mat_charm_trim) matByName.mat_charm_trim.color.set(p.trim);
        if (matByName.mat_charm_velvet) matByName.mat_charm_velvet.color.set(p.velvet);
        if (matByName.mat_charm_wood) matByName.mat_charm_wood.color.set(p.wood);
        if (matByName.mat_charm_gem) {
            matByName.mat_charm_gem.color.set(g);
            setDayEmissive(matByName.mat_charm_gem, g, 0.38);
            setNightEmissive(matByName.mat_charm_gem, g, 1.45);
        }
    });

    // 1. Stepped Display Plinth & Velvet Cradle
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth * 1.02, 0.014 * S],
        [L.rPlinth * 0.86, 0.026 * S], [L.rPlinth * 0.82, 0.048 * S],
        [L.rPlinth * 0.90, L.plinthH * 0.88], [L.rPlinth * 0.78, L.plinthH], [0, L.plinthH]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('charm_plinth_base', plinthGeo, matWood)));
    plinthGeo.dispose();

    const plinthRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.004 * S], [L.rPlinth * 1.045, 0.004 * S],
        [L.rPlinth * 1.045, 0.016 * S], [L.rPlinth * 0.96, 0.018 * S], [0, 0.014 * S]
    ], 16));
    animGroup.add(makeMesh('charm_plinth_rim', plinthRimGeo, matGold));
    plinthRimGeo.dispose();

    const cushionGeo = makeLatheProfile([
        [0, L.plinthH - 0.008 * S], [L.rPlinth * 0.72, L.plinthH - 0.008 * S],
        [L.rPlinth * 0.74, L.plinthH + 0.012 * S], [L.rPlinth * 0.52, L.plinthH + 0.022 * S],
        [0, L.plinthH + 0.016 * S]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('charm_plinth_cushion', cushionGeo, matVelvet)));
    cushionGeo.dispose();

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const prongPts = [
            [sgn * 0.036 * S, L.plinthH - 0.004 * S, 0],
            [sgn * 0.056 * S, L.plinthH + 0.028 * S, 0],
            [sgn * 0.046 * S, L.medCenterY - L.rMed * 0.76, 0]
        ];
        const prongGeo = makeTaperedTube(prongPts, [0.012 * S, 0.010 * S, 0.008 * S], 8, 6, { profile: 'd_trim' });
        animGroup.add(makeMesh(`charm_cradle_bracket_${side}`, prongGeo, matGold));
        prongGeo.dispose();
    }

    // 2. Octagonal Gilded Medallion Body & Recessed Inner Plate
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i + 0.5) * (Math.PI / 4);
        octPts.push([Math.cos(a) * L.rMed, Math.sin(a) * L.rMed]);
    }
    const medFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.medD, 0.009 * S, {
        cornerRadius: 0.018 * S, cornerSegments: 3, bevelSegments: 2
    }));
    const medFrameMesh = markNamedPart(makeMesh('charm_medallion_frame', medFrameGeo, matGold));
    medFrameMesh.position.set(0, L.medCenterY, 0);
    animGroup.add(medFrameMesh);
    medFrameGeo.dispose();

    const innerPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i + 0.5) * (Math.PI / 4);
        innerPts.push([Math.cos(a) * L.innerPlateR, Math.sin(a) * L.innerPlateR]);
    }
    const innerPlateGeo = makeBeveledExtrude(innerPts, L.innerPlateD, 0.005 * S, {
        cornerRadius: 0.012 * S, cornerSegments: 2, bevelSegments: 2
    });
    const innerPlateMesh = markNamedPart(makeMesh('charm_medallion_inner_plate', innerPlateGeo, matVelvet));
    innerPlateMesh.position.set(0, L.medCenterY, 0);
    animGroup.add(innerPlateMesh);
    innerPlateGeo.dispose();

    const decalD = L.innerPlateR * 1.66;
    mountSurfaceDecal('charm_front_emblem_decal', innerPlateMesh, matFrontDecal, [decalD, decalD], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S
    });
    mountSurfaceDecal('charm_back_emblem_decal', innerPlateMesh, matBackDecal, [decalD, decalD], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S
    });

    // 3. Central Energy Core Gem (core_pivot) & Pronged Bezel
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.medCenterY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y', 'z'],
        limitsDeg: { y: [-180, 180], z: [-25, 25] }
    });

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    const frontGem = markNamedPart(makeMesh('charm_center_gem', gemGeo, matGem, false));
    frontGem.position.set(0, 0, L.innerPlateD * 0.5 + 0.006 * S);
    frontGem.scale.set(1.0, 1.18, 0.58);
    corePivot.add(frontGem);

    const backGem = makeMesh('charm_back_gem', gemGeo, matGem, false);
    backGem.position.set(0, 0, -(L.innerPlateD * 0.5 + 0.006 * S));
    backGem.scale.set(0.76, 0.88, 0.45);
    corePivot.add(backGem);
    gemGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rGem * 0.82, 0], [L.rGem * 1.24, 0], [L.rGem * 1.18, 0.016 * S], [L.rGem * 0.78, 0.016 * S]
    ], 12));
    const frontBezel = makeMesh('charm_gem_bezel', bezelGeo, matGold);
    frontBezel.rotation.x = Math.PI * 0.5;
    frontBezel.position.set(0, 0, L.innerPlateD * 0.5 - 0.004 * S);
    corePivot.add(frontBezel);

    const backBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rGem * 0.62, 0], [L.rGem * 1.05, 0], [L.rGem * 0.96, 0.014 * S], [L.rGem * 0.60, 0.014 * S]
    ], 12));
    const backBoss = makeMesh('charm_back_boss', backBossGeo, matTrim);
    backBoss.rotation.x = -Math.PI * 0.5;
    backBoss.position.set(0, 0, -(L.innerPlateD * 0.5 - 0.004 * S));
    corePivot.add(backBoss);
    bezelGeo.dispose();
    backBossGeo.dispose();

    const prongGeo = makeRoundedBox(0.012 * S, 0.022 * S, 0.018 * S, 0.004 * S, 1, 2.3);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const p = makeMesh(`charm_gem_prong_${i + 1}`, prongGeo, matGold);
        p.position.set(Math.cos(a) * L.rGem * 1.08, Math.sin(a) * L.rGem * 1.08, L.innerPlateD * 0.5 + 0.006 * S);
        p.rotation.z = a;
        corePivot.add(p);
    }
    prongGeo.dispose();

    // 4. Sculpted Side Filigree Wings, Top Crown Bail & Corner Rivets
    const wingPts = [
        [0, -0.028 * S], [0.026 * S, -0.042 * S], [0.046 * S, -0.010 * S],
        [0.052 * S, 0.026 * S], [0.028 * S, 0.044 * S], [0, 0.022 * S]
    ];
    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, L.medD * 0.58, 0.005 * S, {
        cornerRadius: 0.006 * S, cornerSegments: 2, bevelSegments: 2
    }));
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const wing = markNamedPart(makeMesh(`charm_wing_${side}`, wingGeo, matGold));
        wing.position.set(sgn * (L.rMed - 0.010 * S), L.medCenterY + 0.006 * S, 0);
        if (sgn < 0) wing.rotation.y = Math.PI;
        animGroup.add(wing);
    }
    wingGeo.dispose();

    const bailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.044 * S, L.medD * 0.82, 0.010 * S, 2, 2.3, 0.78));
    const bailMesh = markNamedPart(makeMesh('charm_top_bail', bailGeo, matGold));
    bailMesh.position.set(0, L.medCenterY + L.rMed + 0.008 * S, 0);
    animGroup.add(bailMesh);
    bailGeo.dispose();

    const ringPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        ringPts.push([Math.cos(a) * 0.024 * S, Math.sin(a) * 0.024 * S, 0]);
    }
    const suspGeo = makeTaperedTube(ringPts, 0.0075 * S, 16, 6, { closed: true, normalHint: [0, 0, 1] });
    const suspMesh = markNamedPart(makeMesh('charm_suspension_ring', suspGeo, matTrim));
    suspMesh.position.set(0, L.medCenterY + L.rMed + 0.040 * S, 0);
    animGroup.add(suspMesh);
    suspGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    const finialMesh = makeMesh('charm_crown_finial', finialGeo, matGem, false);
    finialMesh.position.set(0, L.medCenterY + L.rMed + 0.068 * S, 0);
    animGroup.add(finialMesh);
    finialGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const sx = Math.cos(a) * (L.rMed - 0.016 * S);
        const sy = L.medCenterY + Math.sin(a) * (L.rMed - 0.016 * S);
        const stud = makeMesh(`charm_bezel_stud_${i + 1}`, studGeo, matTrim);
        stud.position.set(sx, sy, L.medD * 0.5 + 0.003 * S);
        animGroup.add(stud);
    }
    studGeo.dispose();

    // 5. Optional Orbiting Halo Ring (ring_1_pivot)
    if (hasOrbitHalo) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.medCenterY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.85 }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.22, 0, -0.16] });

        const haloPts = [];
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            haloPts.push([Math.cos(a) * L.rHalo, 0, Math.sin(a) * L.rHalo]);
        }
        const haloGeo = bakeConvexEdgeHighlight(makeTaperedTube(haloPts, L.rHaloTube, 24, 6, {
            closed: true, profile: 'd_trim', normalHint: [0, 1, 0]
        }));
        ring1Offset.add(markNamedPart(makeMesh('charm_halo_ring', haloGeo, matHalo)));
        haloGeo.dispose();

        const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const bead = makeMesh(`charm_halo_bead_${i + 1}`, beadGeo, i % 2 === 0 ? matGem : matGold, i % 2 !== 0);
            bead.position.set(Math.cos(a) * L.rHalo, 0, Math.sin(a) * L.rHalo);
            ring1Offset.add(bead);
        }
        beadGeo.dispose();
    }

    // 6. Optional Skinned Silk Tassel (tassel_pivot -> tassel_1..3_bone)
    if (hasSilkTassel) {
        const tasselPivot = makeBonePivot('tassel_pivot', animGroup, [L.tasselAnchorX, L.tasselAnchorY, L.tasselAnchorZ], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-24, 24], z: [-24, 24] }
        });

        const lugGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.018 * S, 0.006 * S, 1, 2.3);
        const lugMesh = makeMesh('charm_tassel_lug', lugGeo, matGold);
        lugMesh.position.set(-0.006 * S, 0.004 * S, -0.004 * S);
        tasselPivot.add(lugMesh);
        lugGeo.dispose();

        const knotGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
        const knotMesh = makeMesh('charm_tassel_knot', knotGeo, matVelvet);
        knotMesh.position.set(0.006 * S, -0.014 * S, 0.002 * S);
        tasselPivot.add(knotMesh);
        knotGeo.dispose();

        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.018 * S], [0.011 * S, -0.018 * S], [0.017 * S, -0.036 * S], [0, -0.036 * S]
        ], 10));
        const capMesh = makeMesh('charm_tassel_cap', capGeo, matGold);
        capMesh.position.set(0.008 * S, 0, 0.002 * S);
        tasselPivot.add(capMesh);
        capGeo.dispose();

        const tasselPts = [
            [0.008 * S, -0.030 * S, 0.002 * S],
            [0.016 * S, -0.056 * S, 0.005 * S],
            [0.024 * S, -0.082 * S, 0.007 * S],
            [0.030 * S, -0.104 * S, 0.008 * S]
        ];
        const tasselRig = makeSkinnedTube('charm_silk_tassel', tasselPts, [0.012 * S, 0.017 * S, 0.020 * S, 0.015 * S], matVelvet, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, tubularSeg: 12, radialSeg: 8
        });
        for (const bone of tasselRig.bones) {
            registerJoint(bone, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
                axes: ['x', 'z'], limitsDeg: { x: [-22, 22], z: [-22, 22] }
            });
        }
    }

    addSocket('pickup_center', animGroup, [0, L.medCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_charm_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}