// Asset: rose_steel_buckler | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'rose_steel_buckler',
    name: 'Rose Steel Buckler',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'parry_buckler', 'energy_core'],
    sceneTags: ['weapon', 'shield', 'buckler', 'rose', 'steel', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'rose_steel', options: ['rose_steel', 'gilded_briar', 'obsidian_thorn'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bucklerRadius: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.36, step: 0.02 },
        bossDepth: { type: 'number', group: 'proportion', default: 0.085, min: 0.06, max: 0.12, step: 0.015 },
        rimDetail: { type: 'select', group: 'structure', default: 'thorns_and_ribbon', options: ['thorns_and_ribbon', 'thorns_only', 'smooth_rim'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rose Steel Buckler', values: { finish: 'rose_steel', accentColor: '', bucklerRadius: 0.28, bossDepth: 0.085, rimDetail: 'thorns_and_ribbon', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Duelist Fist Buckler', values: { finish: 'rose_steel', accentColor: '', bucklerRadius: 0.22, bossDepth: 0.06, rimDetail: 'smooth_rim', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Royal Briar Targe', values: { finish: 'gilded_briar', accentColor: '', bucklerRadius: 0.36, bossDepth: 0.12, rimDetail: 'thorns_and_ribbon', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Bloodmoon Thorn Buckler', values: { finish: 'obsidian_thorn', accentColor: '#FF3B6B', bucklerRadius: 0.30, bossDepth: 0.095, rimDetail: 'thorns_only', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Gilded Rose Guard', values: { finish: 'gilded_briar', accentColor: '#FF9E2C', bucklerRadius: 0.26, bossDepth: 0.105, rimDetail: 'thorns_only', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['rose_steel_rapier', 'thornguard_paladin', 'golden_aegis_greatsword', 'royal_rose_banner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeTaperedTube, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['rose_steel', 'gilded_briar', 'obsidian_thorn'], 'rose_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bucklerRadius = clamp(options.bucklerRadius, 0.22, 0.36, 0.28);
    const bossDepth = clamp(options.bossDepth, 0.06, 0.12, 0.085);
    const rimDetail = pick(options.rimDetail, ['thorns_and_ribbon', 'thorns_only', 'smooth_rim'], 'thorns_and_ribbon');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, bucklerRadius, bossDepth, rimDetail, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic' });

    const PALETTES = {
        rose_steel: { steel: '#D2A8B2', petal: '#DFB6C0', trim: '#D49A6A', iron: '#3A343E', leather: '#523228', ribbon: '#B82D48', glow: '#FF3B6B' },
        gilded_briar: { steel: '#D8C0AC', petal: '#E6C6A4', trim: '#D4A24C', iron: '#3E3630', leather: '#5A3A22', ribbon: '#C93B4B', glow: '#FF9E2C' },
        obsidian_thorn: { steel: '#4C4452', petal: '#7A4658', trim: '#B46A7C', iron: '#28242E', leather: '#382628', ribbon: '#8E1D3A', glow: '#FF3B6B' }
    };
    const pal = PALETTES[finish] || PALETTES.rose_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasThorns = rimDetail !== 'smooth_rim';
    const hasRibbon = rimDetail === 'thorns_and_ribbon';

    const L = strictLayout({
        S,
        rBuckler: bucklerRadius * S,
        rBoss: bucklerRadius * 0.34 * S,
        rGrip: 0.022 * S,
        gripLen: 0.155 * S,
        dishBackZ: 0.044 * S,
        dishFrontZ: 0.072 * S,
        rimThick: 0.030 * S,
        bossD: bossDepth * S,
        rRivet: 0.011 * S,
        hasThorns,
        hasRibbon
    });

    const matSteel = makeMat('mat_buckler_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matPetal = makeMat('mat_buckler_petal', 'primary_surface', {
        color: pal.petal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matTrim = makeMat('mat_buckler_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_buckler_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80
    });
    const matLeather = makeMat('mat_buckler_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matRibbon = makeMat('mat_buckler_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_buckler_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.rose_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_buckler_steel) matByName.mat_buckler_steel.color.set(p.steel);
        if (matByName.mat_buckler_petal) matByName.mat_buckler_petal.color.set(p.petal);
        if (matByName.mat_buckler_trim) matByName.mat_buckler_trim.color.set(p.trim);
        if (matByName.mat_buckler_iron) matByName.mat_buckler_iron.color.set(p.iron);
        if (matByName.mat_buckler_leather) matByName.mat_buckler_leather.color.set(p.leather);
        if (matByName.mat_buckler_ribbon) matByName.mat_buckler_ribbon.color.set(p.ribbon);
        if (matByName.mat_buckler_gem) {
            matByName.mat_buckler_gem.color.set(g);
            setDayEmissive(matByName.mat_buckler_gem, g, 0.30);
            setNightEmissive(matByName.mat_buckler_gem, g, 1.50);
        }
    });

    const radSeg = lodSeg(28, 16);

    // 1. Primary Sculpted Buckler Dish (watertight lathe rotated +90 deg X -> faces +Z)
    const dishGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.dishBackZ + 0.012 * S],
        [L.rBoss * 0.72, L.dishBackZ + 0.010 * S],
        [L.rBuckler * 0.62, L.dishBackZ],
        [L.rBuckler * 0.90, L.dishBackZ + 0.004 * S],
        [L.rBuckler * 0.98, L.dishBackZ + 0.016 * S],
        [L.rBuckler * 0.98, L.dishFrontZ + 0.004 * S],
        [L.rBuckler * 0.88, L.dishFrontZ + 0.008 * S],
        [L.rBuckler * 0.66, L.dishFrontZ - 0.002 * S],
        [L.rBoss * 0.95, L.dishFrontZ + 0.014 * S],
        [0, L.dishFrontZ + 0.018 * S]
    ], radSeg, null, 38), 0.12);
    const dishMesh = markNamedPart(makeMesh('buckler_main_dish', dishGeo, matSteel));
    dishMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(dishMesh);
    dishGeo.dispose();

    // 2. Rolled Sculpted Outer Rim & Dark Iron Inner Flange
    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBuckler * 0.87, L.dishBackZ + 0.002 * S],
        [L.rBuckler * 0.99, L.dishBackZ - 0.002 * S],
        [L.rBuckler * 1.045, L.dishBackZ + 0.012 * S],
        [L.rBuckler * 1.05, L.dishFrontZ + 0.006 * S],
        [L.rBuckler * 1.01, L.dishFrontZ + 0.018 * S],
        [L.rBuckler * 0.90, L.dishFrontZ + 0.015 * S],
        [L.rBuckler * 0.87, L.dishFrontZ + 0.004 * S],
        [L.rBuckler * 0.87, L.dishBackZ + 0.002 * S]
    ], radSeg, null, 36), 0.14);
    const rimMesh = markNamedPart(makeMesh('buckler_outer_rim', rimGeo, matTrim));
    rimMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(rimMesh);
    rimGeo.dispose();

    const bossCollarZ = L.dishFrontZ + 0.010 * S;
    const bossCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, bossCollarZ - 0.008 * S],
        [L.rBoss * 1.16, bossCollarZ - 0.006 * S],
        [L.rBoss * 1.18, bossCollarZ + 0.010 * S],
        [L.rBoss * 1.02, bossCollarZ + 0.022 * S],
        [L.rBoss * 0.86, bossCollarZ + L.bossD * 0.42],
        [0, bossCollarZ + L.bossD * 0.48]
    ], lodSeg(20, 12), null, 34), 0.12);
    const bossCollar = markNamedPart(makeMesh('buckler_boss_collar', bossCollarGeo, matIron));
    bossCollar.rotation.x = Math.PI * 0.5;
    animGroup.add(bossCollar);
    bossCollarGeo.dispose();

    // 3. Sculpted 3D Metallic Rose Blossom Boss (6 outer + 5 inner layered petals)
    const petalOuterW = L.rBoss * 0.62;
    const petalOuterH = L.rBoss * 0.82;
    const petalOuterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-petalOuterW * 0.36, 0],
        [petalOuterW * 0.36, 0],
        [petalOuterW * 0.58, petalOuterH * 0.54],
        [petalOuterW * 0.32, petalOuterH * 0.94],
        [0, petalOuterH],
        [-petalOuterW * 0.32, petalOuterH * 0.94],
        [-petalOuterW * 0.58, petalOuterH * 0.54]
    ], 0.016 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.15);

    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.22;
        const pHolder = new THREE.Group();
        pHolder.position.set(0, 0, bossCollarZ + 0.012 * S);
        pHolder.rotation.z = ang;
        const petal = makeMesh(`rose_petal_outer_${i}`, petalOuterGeo, matPetal);
        petal.position.set(0, L.rBoss * 0.26, 0.008 * S);
        petal.rotation.x = -0.58;
        pHolder.add(petal);
        animGroup.add(pHolder);
    }
    petalOuterGeo.dispose();

    const petalInnerW = L.rBoss * 0.46;
    const petalInnerH = L.rBoss * 0.60;
    const petalInnerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-petalInnerW * 0.34, 0],
        [petalInnerW * 0.34, 0],
        [petalInnerW * 0.54, petalInnerH * 0.58],
        [0, petalInnerH],
        [-petalInnerW * 0.54, petalInnerH * 0.58]
    ], 0.014 * S, 0.0045 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.16);

    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2 + 0.55;
        const pHolder = new THREE.Group();
        pHolder.position.set(0, 0, bossCollarZ + L.bossD * 0.32);
        pHolder.rotation.z = ang;
        const petal = makeMesh(`rose_petal_inner_${i}`, petalInnerGeo, matTrim);
        petal.position.set(0, L.rBoss * 0.14, 0.006 * S);
        petal.rotation.x = -0.96;
        pHolder.add(petal);
        animGroup.add(pHolder);
    }
    petalInnerGeo.dispose();

    // 4. Core Energy Gem under core_pivot
    const bossTipZ = bossCollarZ + L.bossD * 0.74;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, bossTipZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBoss * 0.34, 0)));
    gemGeo.scale(1.0, 1.0, 0.82);
    corePivot.add(makeMesh('buckler_rose_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 5. Radial Rose-Vine Ribs, Perimeter Clasps, Domed Rivets & Optional Thorn Spikes
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.044 * S, 0.044 * S, 0.010 * S, 2, 2.4));
    const thornGeo = L.hasThorns ? bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.016 * S, 0],
        [0.016 * S, 0],
        [0.010 * S, 0.036 * S],
        [0.018 * S, 0.064 * S],
        [0.003 * S, 0.072 * S],
        [-0.010 * S, 0.042 * S]
    ], 0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14) : null;

    const leafGeo = L.hasThorns ? bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0],
        [0.020 * S, 0.018 * S],
        [0.016 * S, 0.048 * S],
        [0, 0.062 * S],
        [-0.016 * S, 0.048 * S],
        [-0.020 * S, 0.018 * S]
    ], 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12) : null;

    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const cx = Math.cos(ang);
        const sy = Math.sin(ang);

        const clasp = makeMesh(`rim_clasp_${i}`, claspGeo, matIron);
        clasp.position.set(cx * (L.rBuckler * 0.96), sy * (L.rBuckler * 0.96), (L.dishBackZ + L.dishFrontZ) * 0.5 + 0.005 * S);
        clasp.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(clasp);

        const riv = makeMesh(`rim_rivet_${i}`, rivetGeo, matTrim);
        riv.position.set(cx * (L.rBuckler * 0.93), sy * (L.rBuckler * 0.93), L.dishFrontZ + 0.020 * S);
        animGroup.add(riv);

        if (i % 2 === 0) {
            const vinePts = [];
            for (let s = 0; s <= 4; s++) {
                const u = s / 4;
                const rad = L.rBoss * 0.92 + (L.rBuckler * 0.90 - L.rBoss * 0.92) * u;
                const sway = Math.sin(u * Math.PI) * 0.022 * S;
                const vx = cx * rad - sy * sway;
                const vy = sy * rad + cx * sway;
                const vz = L.dishFrontZ + 0.006 * S + (1 - u) * 0.006 * S;
                vinePts.push([vx, vy, vz]);
            }
            const vineGeo = makeTaperedTube(vinePts, [0.011 * S, 0.009 * S, 0.008 * S, 0.009 * S, 0.010 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 0, 1] });
            animGroup.add(makeMesh(`rose_vine_rib_${i / 2}`, vineGeo, matTrim));
            vineGeo.dispose();
        }

        if (L.hasThorns && thornGeo) {
            const spike = makeMesh(`rim_thorn_spike_${i}`, thornGeo, matPetal);
            spike.position.set(cx * (L.rBuckler * 0.98), sy * (L.rBuckler * 0.98), (L.dishBackZ + L.dishFrontZ) * 0.5 + 0.004 * S);
            spike.rotation.z = ang - Math.PI * 0.5;
            animGroup.add(spike);

            if (i % 2 === 1 && leafGeo) {
                const leaf = makeMesh(`rim_rose_leaf_${i}`, leafGeo, matTrim);
                leaf.position.set(cx * (L.rBuckler * 0.72), sy * (L.rBuckler * 0.72), L.dishFrontZ + 0.006 * S);
                leaf.rotation.z = ang - Math.PI * 0.5 + 0.25;
                animGroup.add(leaf);
            }
        }
    }
    claspGeo.dispose();
    if (thornGeo) thornGeo.dispose();
    if (leafGeo) leafGeo.dispose();

    // 6. Asymmetric Upper-Left Heraldic Rose Crest Plaque + Circular Decal (Unobstructed +Z face)
    const plaquePos = [L.rBuckler * 0.52, L.rBuckler * 0.52, L.dishFrontZ + 0.014 * S];
    const plaqueGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S],
        [0.044 * S, -0.012 * S],
        [0.048 * S, 0],
        [0.042 * S, 0.010 * S],
        [0, 0.010 * S]
    ], 16, null, 36), 0.12);
    const plaqueMesh = markNamedPart(makeMesh('buckler_heraldry_plaque', plaqueGeo, matIron));
    plaqueMesh.rotation.x = Math.PI * 0.5;
    plaqueMesh.position.set(plaquePos[0], plaquePos[1], plaquePos[2]);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const crestMat = makeCanvasDecal('mat_buckler_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        for (let k = 0; k < 5; k++) {
            const a = (k / 5) * Math.PI * 2 - Math.PI * 0.5;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5 + Math.cos(a) * w * 0.16, h * 0.5 + Math.sin(a) * h * 0.16, w * 0.13, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.fillStyle = pal.trim;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.09, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.25, clipCircle: true });
    mountSurfaceDecal('buckler_heraldry_decal', plaqueMesh, crestMat, [0.072 * S, 0.072 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 7. Rear (-Z) Ergonomic Anatomy: Structural X-Ribs, Quilted Cushion, Grip Bar & Forearm Straps
    const backRibW = L.rBuckler * 1.48;
    const ribGeoH = bakeConvexEdgeHighlight(makeRoundedBox(backRibW, 0.026 * S, 0.016 * S, 0.005 * S, 2, 2.3));
    const backRibH = markNamedPart(makeMesh('rear_brace_rib_h', ribGeoH, matIron));
    backRibH.position.set(0, 0, L.dishBackZ - 0.004 * S);
    animGroup.add(backRibH);
    ribGeoH.dispose();

    const ribGeoV = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, backRibW, 0.016 * S, 0.005 * S, 2, 2.3));
    const backRibV = markNamedPart(makeMesh('rear_brace_rib_v', ribGeoV, matIron));
    backRibV.position.set(0, 0, L.dishBackZ - 0.011 * S);
    animGroup.add(backRibV);
    ribGeoV.dispose();

    const padW = L.rBuckler * 0.92;
    const padH = L.rBuckler * 1.04;
    const padGeo = makeRoundedBox(padW, padH, 0.022 * S, 0.014 * S, 2, 2.5);
    const rearPad = markNamedPart(makeMesh('rear_knuckle_cushion', padGeo, matLeather));
    rearPad.position.set(0, 0, L.dishBackZ - 0.012 * S);
    animGroup.add(rearPad);
    padGeo.dispose();

    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const pRiv = makeMesh(`rear_pad_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matTrim);
            pRiv.position.set(sx * (padW * 0.36), sy * (padH * 0.38), L.dishBackZ - 0.022 * S);
            animGroup.add(pRiv);
        }
    }
    rivetGeo.dispose();

    // Central Vertical Fist Grip Bar centered strictly at [0, 0, 0]
    const gripCoreGeo = makeLatheProfile([
        [0, -L.gripLen * 0.5],
        [L.rGrip * 1.15, -L.gripLen * 0.46],
        [L.rGrip * 0.94, -L.gripLen * 0.30],
        [L.rGrip * 1.06, 0],
        [L.rGrip * 0.94, L.gripLen * 0.30],
        [L.rGrip * 1.15, L.gripLen * 0.46],
        [0, L.gripLen * 0.5]
    ], 14, null, 40);
    const gripBar = markNamedPart(makeMesh('buckler_grip_bar', gripCoreGeo, matLeather));
    animGroup.add(gripBar);
    gripCoreGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(L.rGrip * 1.02, -L.gripLen * 0.38, L.gripLen * 0.38, {
        turns: 4.5, width: 0.016 * S, thickness: 0.005 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(makeMesh('buckler_grip_wrap', wrapGeo, matTrim));
    wrapGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.026 * S, 0.036 * S, 0.008 * S, 2, 2.4));
    for (const sy of [-1, 1]) {
        const yEnd = sy * (L.gripLen * 0.5);
        const cap = makeMesh(`grip_bracket_cap_${sy > 0 ? 't' : 'b'}`, capGeo, matTrim);
        cap.position.set(0, yEnd, 0);
        animGroup.add(cap);

        makeStrutBetween(`grip_mount_strut_${sy > 0 ? 't' : 'b'}`,
            [0, yEnd, 0], [0, yEnd * 1.18, L.dishBackZ + 0.012 * S],
            [0.013 * S, 0.015 * S], matIron, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
        );
    }
    capGeo.dispose();

    // Twin Rear Curved Forearm Retaining Straps & Brass Buckles
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.030 * S, 0.016 * S, 0.004 * S, 2, 2.3));
    for (const sx of [-1, 1]) {
        const strapPts = [
            [sx * (L.rBuckler * 0.52), 0.068 * S, L.dishBackZ + 0.004 * S],
            [sx * (L.rBuckler * 0.58), 0.036 * S, L.dishBackZ - 0.034 * S],
            [sx * (L.rBuckler * 0.58), -0.036 * S, L.dishBackZ - 0.034 * S],
            [sx * (L.rBuckler * 0.52), -0.068 * S, L.dishBackZ + 0.004 * S]
        ];
        const strapGeo = makeTaperedTube(strapPts, 0.014 * S, 10, 6, { profile: 'strap', aspect: 0.35, normalHint: [0, 0, -1] });
        animGroup.add(makeMesh(`rear_arm_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matLeather));
        strapGeo.dispose();

        const buckle = makeMesh(`rear_strap_buckle_${sx > 0 ? 'l' : 'r'}`, buckleGeo, matTrim);
        buckle.position.set(sx * (L.rBuckler * 0.58), 0, L.dishBackZ - 0.036 * S);
        animGroup.add(buckle);
    }
    buckleGeo.dispose();

    // 8. Optional Skinned Rose-Silk Tassel on Lower Rim Ring
    if (L.hasRibbon) {
        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 6, 12);
        const bottomRing = makeMesh('buckler_tassel_ring', ringGeo, matTrim);
        bottomRing.position.set(0, -L.rBuckler * 1.03, (L.dishBackZ + L.dishFrontZ) * 0.5);
        animGroup.add(bottomRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -L.rBuckler * 1.045, (L.dishBackZ + L.dishFrontZ) * 0.5], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('buckler_rose_tassel', [
            [0, 0, 0], [0.008 * S, -0.068 * S, -0.010 * S], [0.014 * S, -0.142 * S, -0.018 * S]
        ], [0.016 * S, 0.025 * S, 0.008 * S], matRibbon, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 9. Standard Sockets & Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, 0, bossTipZ + 0.028 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_buckler_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}