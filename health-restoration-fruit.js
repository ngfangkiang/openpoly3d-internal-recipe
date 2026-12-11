// Asset: health_restoration_fruit | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)
// Stylized vinyl_chibi healing fruit with vitality core, sculpted foliage, dewdrops, optional nest & halo ring.

export const meta = {
    id: 'health_restoration_fruit',
    name: 'Health Restoration Fruit',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_health'],
    sceneTags: ['fruit', 'health', 'restoration', 'healing', 'food', 'pickup', 'powerup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasHaloRing: { type: 'boolean', group: 'structure', default: true },
        hasLeafNest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vitality Ruby Peach',
            values: { rarity: 'epic', accentColor: '', plumpness: 1.0, hasHaloRing: true, hasLeafNest: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Wild Berry Sprout',
            values: { rarity: 'common', accentColor: '', plumpness: 0.85, hasHaloRing: false, hasLeafNest: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Sovereign Elixir Fruit',
            values: { rarity: 'legendary', accentColor: '', plumpness: 1.20, hasHaloRing: true, hasLeafNest: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Moonlit Healing Glow',
            values: { rarity: 'epic', accentColor: '#FF4D79', plumpness: 1.05, hasHaloRing: true, hasLeafNest: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sunlit Golden Apple',
            values: { rarity: 'rare', accentColor: '#FFB347', plumpness: 0.95, hasHaloRing: false, hasLeafNest: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'mana_crystal_shard', 'stamina_honey_loaf', 'heart_container_relic'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        mountPivotAtLocal, makeOffsetGroup,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plumpness = clamp(options.plumpness, 0.85, 1.20, 1.0);
    const hasHaloRing = options.hasHaloRing !== undefined ? Boolean(options.hasHaloRing) : true;
    const hasLeafNest = options.hasLeafNest !== undefined ? Boolean(options.hasLeafNest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, plumpness, hasHaloRing, hasLeafNest, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        common: { skin: '#D94B57', blush: '#F4A08C', leaf: '#4B9E4C', core: '#FF6B7A', metal: '#B89B5E', bark: '#7D5333' },
        rare: { skin: '#E66B3C', blush: '#FFD18A', leaf: '#3D9956', core: '#FFAE42', metal: '#D4A24C', bark: '#724B2C' },
        epic: { skin: '#D93855', blush: '#FF94A1', leaf: '#3B8C5A', core: '#FF3B6B', metal: '#DFB054', bark: '#6E4726' },
        legendary: { skin: '#C92A4C', blush: '#FFD57A', leaf: '#2E7D52', core: '#FF5588', metal: '#F0C35A', bark: '#5F3C20' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);

    const nestH = hasLeafNest ? 0.036 * S : 0;
    const rBody = 0.135 * S * plumpness;
    const bodyH = 0.255 * S;
    const L = strictLayout({
        S,
        rBody,
        bodyH,
        baseY: nestH * 0.72,
        stemBaseY: nestH * 0.72 + bodyH * 0.89,
        stemH: 0.095 * S,
        rStem: 0.015 * S,
        rRing: rBody + 0.068 * S,
        rNest: rBody * 0.92,
        nestH
    });

    const matSkin = makeMat('mat_fruit_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.28, metalness: 0.02, clearcoat: 0.32, clearcoatRoughness: 0.18,
        aoMode: 'warm', aoBottom: 0.74, aoTop: 1.02
    });
    const matBlush = makeMat('mat_fruit_blush', 'organic_skin', {
        color: pal.blush, roughness: 0.46, metalness: 0.02, aoMode: 'warm', aoBottom: 0.78, aoTop: 1.02
    });
    const matLeaf = makeMat('mat_fruit_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.58, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matBark = makeMat('mat_fruit_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.84, metalness: 0.02, microKind: 'bark'
    });
    const matMetal = makeMat('mat_fruit_gold', 'metal_hardware', {
        color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_fruit_vitality_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.08,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.40,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.40,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matDew = makeMat('mat_fruit_dewdrop', 'glass_clear', {
        color: '#E6F9FF', roughness: 0.08, metalness: 0.10,
        transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false
    });
    const matCharmDecal = makeCanvasDecal('mat_fruit_charm_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#3B1D2A';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F2C96B';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = coreHex;
        ctx.fillRect(cx - w * 0.08, cy - h * 0.24, w * 0.16, h * 0.48);
        ctx.fillRect(cx - w * 0.24, cy - h * 0.08, w * 0.48, h * 0.16);
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.055, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.22, metalness: 0.20,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.15,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_fruit_skin) matByName.mat_fruit_skin.color.set(p.skin);
        if (matByName.mat_fruit_blush) matByName.mat_fruit_blush.color.set(p.blush);
        if (matByName.mat_fruit_leaf) matByName.mat_fruit_leaf.color.set(p.leaf);
        if (matByName.mat_fruit_bark) matByName.mat_fruit_bark.color.set(p.bark);
        if (matByName.mat_fruit_gold) matByName.mat_fruit_gold.color.set(p.metal);
        if (matByName.mat_fruit_vitality_core) {
            matByName.mat_fruit_vitality_core.color.set(g);
            setDayEmissive(matByName.mat_fruit_vitality_core, g, 0.40);
            setNightEmissive(matByName.mat_fruit_vitality_core, g, 1.45);
        }
        if (matByName.mat_fruit_charm_decal) {
            setDayEmissive(matByName.mat_fruit_charm_decal, g, 0.15);
            setNightEmissive(matByName.mat_fruit_charm_decal, g, 0.85);
        }
    });

    const evalOuterR = (u) => {
        const t = Math.max(0, Math.min(1, u));
        if (t < 0.15) return L.rBody * (0.42 + (t / 0.15) * 0.36);
        if (t < 0.52) return L.rBody * (0.78 + Math.sin(((t - 0.15) / 0.37) * Math.PI * 0.5) * 0.22);
        if (t < 0.88) return L.rBody * (1.0 - Math.pow((t - 0.52) / 0.36, 1.65) * 0.38);
        return L.rBody * (0.62 * (1.0 - (t - 0.88) / 0.12) + 0.14);
    };

    const fruitProfile = [
        [0, L.baseY + 0.008 * S],
        [L.rBody * 0.34, L.baseY],
        [L.rBody * 0.68, L.baseY + L.bodyH * 0.10],
        [L.rBody * 0.94, L.baseY + L.bodyH * 0.28],
        [L.rBody * 1.00, L.baseY + L.bodyH * 0.52],
        [L.rBody * 0.92, L.baseY + L.bodyH * 0.74],
        [L.rBody * 0.66, L.baseY + L.bodyH * 0.92],
        [L.rBody * 0.32, L.baseY + L.bodyH * 0.98],
        [L.rBody * 0.14, L.baseY + L.bodyH * 0.89],
        [0, L.baseY + L.bodyH * 0.87]
    ];
    const bodyGeo = makeLatheProfile(fruitProfile, 24);
    const fruitBody = markNamedPart(makeMesh('fruit_body_main', bodyGeo, matSkin));
    animGroup.add(fruitBody);
    bodyGeo.dispose();

    const lobeGeo = makeSmoothBlob(L.rBody * 0.58, {
        wSeg: 14, hSeg: 10, amp: 0.05, freq: 2.2, scaleX: 1.05, scaleY: 1.18, scaleZ: 0.96, seed: 17
    });
    for (const [lName, lx, ly, lz, ry] of [
        ['fruit_cheek_l', L.rBody * 0.44, L.baseY + L.bodyH * 0.54, L.rBody * 0.28, 0.45],
        ['fruit_cheek_r', -L.rBody * 0.44, L.baseY + L.bodyH * 0.54, L.rBody * 0.28, -0.45],
        ['fruit_cheek_back', 0, L.baseY + L.bodyH * 0.52, -L.rBody * 0.46, Math.PI]
    ]) {
        const lobe = makeMesh(lName, lobeGeo, matSkin);
        lobe.position.set(lx, ly, lz);
        lobe.rotation.y = ry;
        animGroup.add(lobe);
    }
    lobeGeo.dispose();

    const blushCapGeo = makeLatheProfile([
        [0, L.baseY + L.bodyH * 0.885],
        [L.rBody * 0.22, L.baseY + L.bodyH * 0.905],
        [L.rBody * 0.36, L.baseY + L.bodyH * 0.965],
        [L.rBody * 0.18, L.baseY + L.bodyH * 0.925],
        [0, L.baseY + L.bodyH * 0.900]
    ], 16);
    animGroup.add(makeMesh('fruit_crown_dimple', blushCapGeo, matBlush));
    blushCapGeo.dispose();

    const sepalPts = [
        [0, -0.008 * S], [0.022 * S, 0.008 * S], [0.018 * S, 0.036 * S],
        [0, 0.058 * S], [-0.018 * S, 0.036 * S], [-0.022 * S, 0.008 * S]
    ];
    const sepalGeo = makeBeveledExtrude(sepalPts, 0.008 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 });
    for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2 + 0.32;
        const sepal = makeMesh(`fruit_calyx_sepal_${i + 1}`, sepalGeo, matLeaf);
        const rSep = L.rBody * 0.36;
        sepal.position.set(Math.sin(a) * rSep, L.baseY + L.bodyH * 0.92, Math.cos(a) * rSep);
        sepal.rotation.set(-0.92 + (rand() - 0.5) * 0.08, a, 0);
        animGroup.add(sepal);
    }
    sepalGeo.dispose();

    const stemPts = [
        [0, L.stemBaseY - 0.014 * S, 0],
        [0.005 * S, L.stemBaseY + L.stemH * 0.34, -0.004 * S],
        [0.018 * S, L.stemBaseY + L.stemH * 0.72, -0.010 * S],
        [0.036 * S, L.stemBaseY + L.stemH, -0.016 * S]
    ];
    const stemGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        stemPts, [L.rStem * 1.15, L.rStem * 0.92, L.rStem * 0.85, L.rStem * 1.18], 10, 8
    ));
    animGroup.add(markNamedPart(makeMesh('fruit_stem_main', stemGeo, matBark)));
    stemGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.stemBaseY - 0.002 * S],
        [L.rStem * 1.65, L.stemBaseY - 0.002 * S],
        [L.rStem * 1.85, L.stemBaseY + 0.012 * S],
        [L.rStem * 1.50, L.stemBaseY + 0.024 * S],
        [0, L.stemBaseY + 0.024 * S]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('fruit_stem_collar', collarGeo, matMetal)));
    collarGeo.dispose();

    const leafPts = [
        [0, 0], [0.026 * S, 0.022 * S], [0.038 * S, 0.062 * S], [0.024 * S, 0.105 * S],
        [0, 0.135 * S], [-0.024 * S, 0.105 * S], [-0.038 * S, 0.062 * S], [-0.026 * S, 0.022 * S]
    ];
    const leafGeo = makeBeveledExtrude(leafPts, 0.009 * S, 0.0035 * S, { axis: 'z', bevelSegments: 2 });
    const leafSpineGeo = makeTaperedTube(
        [[0, 0.004 * S, 0.004 * S], [0, 0.065 * S, 0.006 * S], [0, 0.118 * S, 0.004 * S]],
        [0.0045 * S, 0.0032 * S, 0.0016 * S], 6, 6
    );
    const leafConfigs = [
        { name: 'fruit_leaf_main_l', pos: [0.012 * S, L.stemBaseY + L.stemH * 0.56, -0.006 * S], rot: [0.68, 0.55, -0.92], sc: 1.05 },
        { name: 'fruit_leaf_small_r', pos: [0.004 * S, L.stemBaseY + L.stemH * 0.44, -0.005 * S], rot: [0.82, -1.85, 0.84], sc: 0.76 }
    ];
    for (const lc of leafConfigs) {
        const leafGrp = new THREE.Group();
        leafGrp.name = `${lc.name}_grp`;
        leafGrp.position.set(lc.pos[0], lc.pos[1], lc.pos[2]);
        leafGrp.rotation.set(lc.rot[0], lc.rot[1], lc.rot[2]);
        leafGrp.scale.setScalar(lc.sc);
        leafGrp.add(markNamedPart(makeMesh(lc.name, leafGeo, matLeaf)));
        leafGrp.add(makeMesh(`${lc.name}_midrib`, leafSpineGeo, matBlush));
        animGroup.add(leafGrp);
    }
    leafGeo.dispose();
    leafSpineGeo.dispose();

    const coreY = L.baseY + L.bodyH * 0.56;
    const coreZ = evalOuterR(0.56) + 0.006 * S;
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreY, coreZ], {
        role: 'energy_core',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    });
    const heartPts = [
        [0, -0.030 * S], [0.026 * S, -0.004 * S], [0.032 * S, 0.018 * S],
        [0.016 * S, 0.030 * S], [0, 0.018 * S], [-0.016 * S, 0.030 * S],
        [-0.032 * S, 0.018 * S], [-0.026 * S, -0.004 * S]
    ];
    const heartGeo = makeFaceted(makeBeveledExtrude(heartPts, 0.018 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }));
    corePivot.add(markNamedPart(makeMesh('fruit_vitality_heart_gem', heartGeo, matCore)));
    heartGeo.dispose();

    const bezelPts = [
        [0, -0.037 * S], [0.033 * S, -0.006 * S], [0.039 * S, 0.021 * S],
        [0.019 * S, 0.037 * S], [0, 0.024 * S], [-0.019 * S, 0.037 * S],
        [-0.039 * S, 0.021 * S], [-0.033 * S, -0.006 * S]
    ];
    const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bezelPts, 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }));
    const bezelMesh = makeMesh('fruit_crest_bezel', bezelGeo, matMetal);
    bezelMesh.position.set(0, coreY, coreZ - 0.007 * S);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const backBudGeo = makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0));
    const backBud = makeMesh('fruit_back_vitality_bud', backBudGeo, matCore);
    backBud.position.set(0, L.baseY + L.bodyH * 0.56, -(evalOuterR(0.56) + 0.004 * S));
    backBud.scale.set(0.85, 1.15, 0.55);
    animGroup.add(backBud);
    backBudGeo.dispose();

    for (let v = 0; v < 3; v++) {
        const ang = (v / 3) * Math.PI * 2 + Math.PI / 3;
        const cs = Math.sin(ang), cc = Math.cos(ang);
        const veinPts = [];
        for (let k = 0; k <= 6; k++) {
            const u = 0.88 - (k / 6) * 0.62;
            const y = L.baseY + L.bodyH * u;
            const r = evalOuterR(u) + 0.0025 * S;
            const swirl = ang + Math.sin(k * 0.8) * 0.14;
            veinPts.push([Math.sin(swirl) * r, y, Math.cos(swirl) * r]);
        }
        const veinGeo = makeTaperedTube(veinPts, [0.0045 * S, 0.0038 * S, 0.0022 * S], 10, 6);
        animGroup.add(makeMesh(`fruit_vitality_vein_${v + 1}`, veinGeo, matCore));
        veinGeo.dispose();
    }

    const charmPts = [];
    const rCharm = 0.024 * S;
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        charmPts.push([Math.cos(a) * rCharm, Math.sin(a) * rCharm]);
    }
    const charmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(charmPts, 0.009 * S, 0.002 * S, { axis: 'z', bevelSegments: 2 }));
    const charmMesh = markNamedPart(makeMesh('fruit_charm_disc', charmGeo, matMetal));
    charmMesh.position.set(-L.rBody * 0.52, L.baseY + L.bodyH * 0.84, L.rBody * 0.58);
    charmMesh.rotation.set(-0.24, -0.58, 0.12);
    animGroup.add(charmMesh);
    charmGeo.dispose();

    const cordGeo = makeTaperedTube([
        [-L.rStem * 1.4, L.stemBaseY + 0.012 * S, L.rStem * 0.8],
        [-L.rBody * 0.34, L.baseY + L.bodyH * 0.93, L.rBody * 0.36],
        [-L.rBody * 0.50, L.baseY + L.bodyH * 0.86, L.rBody * 0.55]
    ], 0.0032 * S, 8, 6);
    animGroup.add(makeMesh('fruit_charm_cord', cordGeo, matMetal));
    cordGeo.dispose();

    mountSurfaceDecal('fruit_charm_crest_decal', charmMesh, matCharmDecal, [rCharm * 1.72, rCharm * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    const dewGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
    const dewSpecs = [
        [0.72, 0.42, 1.05], [0.64, -0.62, 0.82], [0.46, 0.96, 0.90],
        [0.68, 2.35, 0.95], [0.50, -2.18, 0.78]
    ];
    dewSpecs.forEach(([u, ang, sc], idx) => {
        const y = L.baseY + L.bodyH * u;
        const r = evalOuterR(u) + 0.003 * S;
        const dew = makeMesh(`fruit_dewdrop_${idx + 1}`, dewGeo, matDew, false);
        dew.position.set(Math.sin(ang) * r, y, Math.cos(ang) * r);
        dew.scale.set(sc, sc * 1.22, sc * 0.72);
        dew.rotation.y = ang;
        animGroup.add(dew);
    });
    dewGeo.dispose();

    if (hasLeafNest) {
        const nestPts = [];
        for (let i = 0; i < 20; i++) {
            const a = (i / 20) * Math.PI * 2;
            const r = L.rNest + Math.sin(i * 3) * 0.005 * S;
            nestPts.push([Math.cos(a) * r, L.nestH * 0.48, Math.sin(a) * r]);
        }
        const nestGeo = makeTaperedTube(nestPts, 0.016 * S, 24, 8, { closed: true });
        animGroup.add(markNamedPart(makeMesh('fruit_nest_vine_ring', nestGeo, matBark)));
        nestGeo.dispose();

        const nestLeafPts = [
            [0, 0], [0.024 * S, 0.022 * S], [0.032 * S, 0.062 * S],
            [0, 0.095 * S], [-0.032 * S, 0.062 * S], [-0.024 * S, 0.022 * S]
        ];
        const nestLeafGeo = makeBeveledExtrude(nestLeafPts, 0.008 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 });
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const nl = makeMesh(`fruit_nest_leaf_${i + 1}`, nestLeafGeo, matLeaf);
            nl.position.set(Math.sin(a) * L.rNest * 0.78, L.nestH * 0.45, Math.cos(a) * L.rNest * 0.78);
            nl.rotation.set(Math.PI * 0.42, a, (rand() - 0.5) * 0.08);
            animGroup.add(nl);
        }
        nestLeafGeo.dispose();

        const berryGeo = makeSmoothBlob(0.020 * S, { wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, seed: 31 });
        for (const [bi, ba] of [[1, 0.78], [2, 1.08], [3, -2.42]]) {
            const berry = makeMesh(`fruit_companion_berry_${bi}`, berryGeo, matSkin);
            berry.position.set(Math.sin(ba) * (L.rNest + 0.014 * S), 0.020 * S, Math.cos(ba) * (L.rNest + 0.014 * S));
            animGroup.add(berry);
        }
        berryGeo.dispose();
    }

    if (hasHaloRing) {
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.baseY + L.bodyH * 0.54, 0], {
            role: 'vfx_spinner',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: {
                spinRpm: roleProfile.idleMotion ? roleProfile.idleMotion.spinRpm : 16,
                spinAxis: 'y',
                bobAmpMeters: 0.015 * S,
                bobHz: 0.8
            }
        });
        const ringTilt = makeOffsetGroup(ringPivot, 'ring_1_tilt_offset', { rot: [0.30, 0, -0.22] });
        const ringPts = [];
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            ringPts.push([Math.cos(a) * L.rRing, 0, Math.sin(a) * L.rRing]);
        }
        const ringGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, 0.0055 * S, 24, 6, { closed: true }));
        const ringMesh = markNamedPart(makeMesh('fruit_vitality_halo_ring', ringGeo, matMetal, false));
        ringMesh.userData.allowFloat = true;
        ringTilt.add(ringMesh);
        ringGeo.dispose();

        const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0));
        for (let m = 0; m < 3; m++) {
            const ma = (m / 3) * Math.PI * 2;
            const mote = makeMesh(`fruit_vitality_mote_${m + 1}`, moteGeo, matCore, false);
            mote.position.set(Math.cos(ma) * L.rRing, 0.004 * S, Math.sin(ma) * L.rRing);
            mote.userData.allowFloat = true;
            ringTilt.add(mote);
        }
        moteGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.baseY + L.bodyH * 0.50, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_health_fruit_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}