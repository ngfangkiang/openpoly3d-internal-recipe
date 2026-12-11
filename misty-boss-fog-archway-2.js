// Asset: misty_boss_fog_archway | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2m gothic boss fog archway with twin articulated iron ward gates,
// multi-layered scrolling misty fog veil, optional braziers, and top trim variants.

export const meta = {
    id: 'misty_boss_fog_archway',
    name: 'Misty Boss Fog Archway',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'boss_fog_barrier', 'tiling_wall'],
    sceneTags: ['dungeon', 'boss', 'fog', 'archway', 'portal', 'gothic', 'modular', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_mist', options: ['abyssal_mist', 'ashen_cathedral', 'eldritch_crypt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.8, max: 3.6, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'gothic_crown', options: ['gothic_crown', 'battlement', 'plain_cornice'] },
        hasBraziers: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Fog Gate',
            values: { colorway: 'abyssal_mist', accentColor: '', wallHeight: 3.2, topTrimStyle: 'gothic_crown', hasBraziers: true, openAmount: 0.2, nightMode: false }
        },
        compact_min: {
            label: 'Low Sealed Portal',
            values: { colorway: 'abyssal_mist', accentColor: '', wallHeight: 2.8, topTrimStyle: 'plain_cornice', hasBraziers: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Grand Open Boss Gate',
            values: { colorway: 'ashen_cathedral', accentColor: '', wallHeight: 3.6, topTrimStyle: 'gothic_crown', hasBraziers: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Awakened Boss Fog',
            values: { colorway: 'eldritch_crypt', accentColor: '#7CE8FF', wallHeight: 3.2, topTrimStyle: 'battlement', hasBraziers: true, openAmount: 0.6, nightMode: true }
        },
        alt_silhouette: {
            label: 'Ashen Battlement Arch',
            values: { colorway: 'ashen_cathedral', accentColor: '#FFB347', wallHeight: 3.4, topTrimStyle: 'battlement', hasBraziers: false, openAmount: 0.4, nightMode: false }
        }
    },
    relatedAssets: ['dungeon_boss_altar', 'cursed_brazier_pillar', 'gothic_crypt_wall_2m', 'arcane_boss_rune_seal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSubdividedSheet,
        makeSmoothBlob, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, registerMaterialEffect,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_mist', 'ashen_cathedral', 'eldritch_crypt'], 'abyssal_mist');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.8, 3.6, 3.2);
    const topTrimStyle = pick(options.topTrimStyle, ['gothic_crown', 'battlement', 'plain_cornice'], 'gothic_crown');
    const hasBraziers = options.hasBraziers !== undefined ? Boolean(options.hasBraziers) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasBraziers, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        abyssal_mist: {
            stone: '#5E6674',
            trim: '#404754',
            darkStone: '#323844',
            iron: '#2D333D',
            brass: '#C99B4E',
            fogBase: '#C8D8E8',
            fogGlow: '#9EC8FF',
            ember: '#FF9E2C'
        },
        ashen_cathedral: {
            stone: '#8B857B',
            trim: '#625D55',
            darkStone: '#46423C',
            iron: '#353941',
            brass: '#D4A24C',
            fogBase: '#E6DEC8',
            fogGlow: '#FFD992',
            ember: '#FFB347'
        },
        eldritch_crypt: {
            stone: '#4D5960',
            trim: '#354046',
            darkStone: '#262F35',
            iron: '#2A3139',
            brass: '#B6955A',
            fogBase: '#B7ECE3',
            fogGlow: '#6CE8D6',
            ember: '#7CE8FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_mist;
    const glowHex = resolveHex(accentColor, pal.fogGlow);
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.44,
        corniceH: 0.22,
        doorW: 1.16,
        doorH: 2.12,
        sillH: 0.055,
        pierW: (2.0 - 1.16) * 0.5,
        headerH: wallHeight - 0.22 - 2.12,
        gateClearance: 0.036,
        brazierX: 0.79,
        brazierY: 1.62,
        smoothness: roleProfile.smoothness || 2.45
    });

    const fogTexInner = makeVfxAlphaGradient('voronoi_caustics', {
        size: 256,
        wrap: 'repeat',
        steps: 6,
        seed: 71,
        colorRamp: [pal.darkStone, pal.fogBase, glowHex, '#FFFFFF']
    });
    const fogTexOuter = makeVfxAlphaGradient('soft_smoke_puff', {
        size: 256,
        wrap: 'repeat',
        steps: 5,
        seed: 109,
        colorRamp: [pal.fogBase, glowHex, '#FFFFFF', '#FFFFFF']
    });

    const matStone = makeMat('mat_arch_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.89,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_arch_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matDarkStone = makeMat('mat_arch_dark_stone', 'stone_mineral', {
        color: pal.darkStone,
        roughness: 0.86,
        metalness: 0.03,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_arch_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_arch_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.25,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matFogInner = makeMat('mat_boss_fog_inner', 'emissive_core', {
        color: pal.fogBase,
        map: fogTexInner,
        alphaTest: 0.28,
        side: THREE.DoubleSide,
        roughness: 0.22,
        metalness: 0.02,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 0.95 : 0.38,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });
    const matFogOuter = makeMat('mat_boss_fog_outer', 'glass_clear', {
        color: pal.fogBase,
        map: fogTexOuter,
        transparent: true,
        opacity: nightMode ? 0.64 : 0.54,
        depthWrite: false,
        side: THREE.DoubleSide,
        roughness: 0.18,
        metalness: 0.02,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 0.72 : 0.24,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.72,
        nightUseAccent: true,
        renderOrder: 6
    });
    const matFogWisp = makeMat('mat_boss_fog_wisp', 'stone_mineral', {
        color: pal.fogBase,
        roughness: 0.48,
        metalness: 0.02,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 0.55 : 0.16,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.55,
        nightUseAccent: true
    });
    const matEmber = makeMat('mat_arch_ember', 'emissive_core', {
        color: emberHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: emberHex,
        emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: emberHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: emberHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerMaterialEffect(matFogInner, { scrollUV: [0.04, 0.14], pulseHz: 0.45, pulseAmpRange: [0.72, 1.15] });
    registerMaterialEffect(matFogOuter, { scrollUV: [-0.06, 0.18], pulseHz: 0.35, pulseAmpRange: [0.68, 1.12] });

    const sigilDecalMat = makeCanvasDecal('mat_boss_sigil_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = Math.min(w, h) * 0.40;
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#E8E2D5';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.85);
        ctx.lineTo(cx + r * 0.72, cy + r * 0.48);
        ctx.lineTo(cx - r * 0.72, cy + r * 0.48);
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(cx, cy + r * 0.06, r * 0.18, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#F5F1E6';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('WARD', cx, cy - r * 0.22, w * 0.56);
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.32,
        metalness: 0.10,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.25 : 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_mist;
        const gHex = rHex(applied.accentColor, p.fogGlow);
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_arch_stone) matByName.mat_arch_stone.color.set(p.stone);
        if (matByName.mat_arch_trim) matByName.mat_arch_trim.color.set(p.trim);
        if (matByName.mat_arch_dark_stone) matByName.mat_arch_dark_stone.color.set(p.darkStone);
        if (matByName.mat_arch_iron) matByName.mat_arch_iron.color.set(p.iron);
        if (matByName.mat_arch_brass) matByName.mat_arch_brass.color.set(p.brass);
        if (matByName.mat_boss_fog_inner) {
            matByName.mat_boss_fog_inner.color.set(p.fogBase);
            setDayEmissive(matByName.mat_boss_fog_inner, gHex, 0.38);
            setNightEmissive(matByName.mat_boss_fog_inner, gHex, 0.95);
        }
        if (matByName.mat_boss_fog_outer) {
            matByName.mat_boss_fog_outer.color.set(p.fogBase);
            matByName.mat_boss_fog_outer.opacity = applied.nightMode ? 0.64 : 0.54;
            setDayEmissive(matByName.mat_boss_fog_outer, gHex, 0.24);
            setNightEmissive(matByName.mat_boss_fog_outer, gHex, 0.72);
        }
        if (matByName.mat_boss_fog_wisp) {
            matByName.mat_boss_fog_wisp.color.set(p.fogBase);
            setDayEmissive(matByName.mat_boss_fog_wisp, gHex, 0.16);
            setNightEmissive(matByName.mat_boss_fog_wisp, gHex, 0.55);
        }
        if (matByName.mat_arch_ember) {
            matByName.mat_arch_ember.color.set(eHex);
            setDayEmissive(matByName.mat_arch_ember, eHex, 0.42);
            setNightEmissive(matByName.mat_arch_ember, eHex, 1.65);
        }
        if (matByName.mat_boss_sigil_decal) {
            setDayEmissive(matByName.mat_boss_sigil_decal, gHex, 0.25);
            setNightEmissive(matByName.mat_boss_sigil_decal, gHex, 1.25);
        }
    });

    // ---- 1. Primary 2.000m Grid-Locked Masonry Piers, Header & Cornice ----
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.pierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.pierW - 0.010, L.dadoH, L.wallD + 0.044, 0.014, 1, L.smoothness);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, L.doorH + 0.08, L.wallD + 0.056, 0.014, 1, 2.5));
    const pilasterBaseGeo = makeRoundedBox(0.17, 0.16, L.wallD + 0.084, 0.012, 1, 2.5);
    const pilasterCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19, 0.13, L.wallD + 0.092, 0.012, 1, 2.5));
    const pierMeshes = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.pierW * 0.5);

        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);
        pierMeshes.push(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX - sgn * 0.005, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilX = sgn * (L.doorW * 0.5 + 0.068);
        const pilaster = markNamedPart(makeMesh(`arch_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(pilX, (L.doorH + 0.08) * 0.5, 0);
        animGroup.add(pilaster);

        const pilBase = makeMesh(`arch_pilaster_base_${tag}`, pilasterBaseGeo, matDarkStone);
        pilBase.position.set(pilX, 0.08, 0);
        animGroup.add(pilBase);

        const pilCap = makeMesh(`arch_pilaster_cap_${tag}`, pilasterCapGeo, matDarkStone);
        pilCap.position.set(pilX, L.doorH - 0.18, 0);
        animGroup.add(pilCap);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();
    pilasterBaseGeo.dispose();
    pilasterCapGeo.dispose();

    const headerMesh = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.doorW, L.headerH, L.wallD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    headerMesh.position.set(0, L.doorH + L.headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const corniceMesh = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.088, 0.016, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceMesh);

    const sillMesh = markNamedPart(makeMesh(
        'portal_threshold_sill',
        makeRoundedBox(L.doorW + 0.04, L.sillH, L.wallD + 0.08, 0.010, 1, 2.5),
        matDarkStone
    ));
    sillMesh.position.set(0, L.sillH * 0.5, 0);
    animGroup.add(sillMesh);

    // ---- 2. Sculpted Gothic Arch Voussoirs, Spandrel Gussets & Boss Keystone ----
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[0, 0], [0.24, 0], [0, -0.34]],
        L.wallD + 0.036,
        0.010,
        { axis: 'z', cornerRadius: 0.014 }
    ));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gMesh = makeMesh(`arch_spandrel_${tag}`, gussetGeo, matDarkStone);
        gMesh.position.set(sgn * (L.doorW * 0.5 - 0.008), L.doorH + 0.004, 0);
        if (sgn > 0) gMesh.rotation.y = Math.PI;
        animGroup.add(gMesh);
    }
    gussetGeo.dispose();

    const voussoirGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.085, 0.075], [0.085, 0.075], [0.068, -0.075], [-0.068, -0.075]],
        L.wallD + 0.072,
        0.010,
        { axis: 'z', cornerRadius: 0.010 }
    ));
    const archSpanX = L.doorW * 0.5 + 0.02;
    const voussoirCount = 6;
    for (let i = 0; i < voussoirCount; i++) {
        const frac = (i + 0.5) / voussoirCount;
        const ang = Math.PI * (0.14 + frac * 0.72);
        if (Math.abs(ang - Math.PI * 0.5) < 0.16) continue;
        const vx = Math.cos(ang) * archSpanX * 0.92;
        const vy = L.doorH - 0.16 + Math.sin(ang) * 0.34;
        const vMesh = makeMesh(`arch_voussoir_${i + 1}`, voussoirGeo, matTrim);
        vMesh.position.set(vx, vy, 0);
        vMesh.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(vMesh);
    }
    voussoirGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.14, 0.18], [0.14, 0.18], [0.095, -0.16], [-0.095, -0.16]],
        L.wallD + 0.105,
        0.014,
        { axis: 'z', cornerRadius: 0.014 }
    ));
    const keystoneMesh = markNamedPart(makeMesh('wall_arch_keystone', keystoneGeo, matDarkStone));
    keystoneMesh.position.set(0, L.doorH + 0.16, 0);
    animGroup.add(keystoneMesh);
    keystoneGeo.dispose();

    mountSurfaceDecal('boss_sigil_front', keystoneMesh, sigilDecalMat, [0.19, 0.19], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto'
    });
    mountSurfaceDecal('boss_sigil_back', keystoneMesh, sigilDecalMat, [0.19, 0.19], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto'
    });

    // ---- 3. Anti-Tiling Ashlar Relief Stones (Front & Back) ----
    const ashlarSpecs = [
        [-0.79, 0.96, L.wallD * 0.5 + 0.009, 0.22, 0.12],
        [0.80, 1.38, L.wallD * 0.5 + 0.009, 0.20, 0.13],
        [-0.78, 2.08, L.wallD * 0.5 + 0.009, 0.23, 0.12],
        [0.78, 0.86, -(L.wallD * 0.5 + 0.009), 0.22, 0.13],
        [-0.80, 1.54, -(L.wallD * 0.5 + 0.009), 0.20, 0.12],
        [0.79, 2.18, -(L.wallD * 0.5 + 0.009), 0.21, 0.12]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const aGeo = makeRoundedBox(aw, ah, 0.022, 0.006, 1, 2.5);
        const aMesh = makeMesh(`wall_ashlar_${i + 1}`, aGeo, i % 2 === 0 ? matTrim : matDarkStone);
        aMesh.position.set(ax, ay, az);
        aMesh.rotation.z = (rand() - 0.5) * 0.03;
        animGroup.add(aMesh);
        aGeo.dispose();
    }

    // ---- 4. Top Trim Structure Variants (All Strictly Inboard of |x| <= 0.94m) ----
    const topY = L.wallH;
    if (topTrimStyle === 'gothic_crown') {
        const pedimentGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.46, 0], [0.46, 0], [0.16, 0.28], [0, 0.42], [-0.16, 0.28]],
            L.wallD + 0.02,
            0.014,
            { axis: 'z', cornerRadius: 0.016 }
        ));
        const pediment = markNamedPart(makeMesh('crown_gothic_pediment', pedimentGeo, matDarkStone));
        pediment.position.set(0, topY - 0.015, 0);
        animGroup.add(pediment);
        pedimentGeo.dispose();

        const spireGeo = makeLatheProfile([
            [0, 0], [0.068, 0], [0.064, 0.08], [0.046, 0.18], [0.026, 0.30], [0.008, 0.38], [0, 0.40]
        ], 8, null, 28);
        for (const [idx, sx] of [-0.74, -0.44, 0.44, 0.74].entries()) {
            const spire = makeMesh(`crown_spire_${idx + 1}`, spireGeo, matTrim);
            spire.position.set(sx, topY - 0.012, 0);
            animGroup.add(spire);
        }
        spireGeo.dispose();

        const rOrb = 0.056;
        const orbCradle = makeMesh('crown_orb_cradle', new THREE.TorusGeometry(rOrb + 0.014, 0.010, 6, 14), matBrass);
        orbCradle.position.set(0, topY + 0.18, 0);
        animGroup.add(orbCradle);

        const crownOrb = markNamedPart(makeMesh('crown_boss_orb', makeFaceted(new THREE.OctahedronGeometry(rOrb, 1)), matEmber, false));
        crownOrb.position.set(0, topY + 0.18, 0);
        animGroup.add(crownOrb);
    } else if (topTrimStyle === 'battlement') {
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.24, L.wallD + 0.03, 0.014, 1, 2.5));
        for (const [idx, mx] of [-0.74, -0.25, 0.25, 0.74].entries()) {
            const merlon = makeMesh(`battlement_merlon_${idx + 1}`, merlonGeo, matDarkStone);
            merlon.position.set(mx, topY + 0.105, 0);
            animGroup.add(merlon);
        }
        merlonGeo.dispose();
    } else {
        const capMesh = makeMesh(
            'plain_cornice_cap',
            makeRoundedBox(1.88, 0.075, L.wallD + 0.04, 0.014, 1, 2.5),
            matDarkStone
        );
        capMesh.position.set(0, topY + 0.028, 0);
        animGroup.add(capMesh);
    }

    // ---- 5. Multi-Layered Misty Boss Fog Barrier (core_pivot) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.doorH * 0.5, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { bobAmpMeters: 0.018, bobHz: 0.45 }
    }));

    const fogInnerGeo = makeSubdividedSheet(L.doorW - 0.04, L.doorH - 0.06, 0.010, {
        segX: 12,
        segY: 16,
        curveZ: 0.032,
        pleatAmp: 0.020,
        pleatCount: 3,
        centered: true
    });
    const fogInner = markNamedPart(makeMesh('boss_fog_curtain_inner', fogInnerGeo, matFogInner, false));
    fogInner.receiveShadow = false;
    corePivot.add(fogInner);
    fogInnerGeo.dispose();

    const fogOuterGeo = makeSubdividedSheet(L.doorW - 0.02, L.doorH - 0.04, 0.008, {
        segX: 10,
        segY: 14,
        curveZ: -0.028,
        pleatAmp: 0.016,
        pleatCount: 2,
        centered: true
    });
    const fogOuter = markNamedPart(makeMesh('boss_fog_veil_outer', fogOuterGeo, matFogOuter, false));
    fogOuter.position.set(0, 0, 0.042);
    fogOuter.receiveShadow = false;
    corePivot.add(fogOuter);
    fogOuterGeo.dispose();

    const wispCurves = [
        [[-0.48, -0.92, 0.05], [-0.36, -0.42, 0.08], [-0.44, 0.14, 0.05], [-0.24, 0.68, 0.04]],
        [[0.48, -0.92, -0.05], [0.36, -0.38, -0.08], [0.42, 0.18, -0.05], [0.22, 0.68, -0.04]]
    ];
    for (let i = 0; i < wispCurves.length; i++) {
        const wGeo = makeTaperedTube(wispCurves[i], [0.055, 0.042, 0.032, 0.010], 12, 6, {
            profile: 'ribbon',
            aspect: 2.2,
            normalHint: [0, 0, 1]
        });
        const wMesh = makeMesh(`boss_fog_tendril_${i + 1}`, wGeo, matFogWisp, false);
        wMesh.receiveShadow = false;
        corePivot.add(wMesh);
        wGeo.dispose();
    }

    const bankSpecs = [
        [-0.32, L.sillH + 0.04, 0.13, 0.13, 1.45, 0.52, 0.88],
        [0.04, L.sillH + 0.05, 0.15, 0.14, 1.55, 0.56, 0.92],
        [0.34, L.sillH + 0.04, 0.12, 0.12, 1.38, 0.50, 0.85],
        [-0.18, L.sillH + 0.04, -0.14, 0.13, 1.50, 0.54, 0.90],
        [0.24, L.sillH + 0.04, -0.13, 0.12, 1.40, 0.48, 0.86]
    ];
    for (let i = 0; i < bankSpecs.length; i++) {
        const [bx, by, bz, rBlob, sx, sy, sz] = bankSpecs[i];
        const bGeo = makeSmoothBlob(rBlob, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.6, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 31 + i * 17 });
        const bMesh = makeMesh(`threshold_mist_bank_${i + 1}`, bGeo, matFogWisp, false);
        bMesh.position.set(bx, by, bz);
        animGroup.add(bMesh);
        bGeo.dispose();
    }

    // ---- 6. Twin Articulated Wrought-Iron Boss Ward Gates (door_l_pivot, door_r_pivot) ----
    const leafW = (L.doorW - L.gateClearance * 2) * 0.5 - 0.008;
    const leafH = L.doorH - L.sillH - 0.16;
    const gateBaseY = L.sillH + 0.015;
    const gateZ = L.wallD * 0.5 - 0.042;
    const maxOpenRad = 1.48;

    const spearGeo = makeFaceted(makeLatheProfile([
        [0, 0], [0.018, 0.025], [0.024, 0.055], [0.010, 0.105], [0, 0.13]
    ], 4, null, 20));
    const rRing = 0.044;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.009, 6, 12);

    for (const sgn of [-1, 1]) {
        const isLeft = sgn < 0;
        const tag = isLeft ? 'l' : 'r';
        const pivotX = sgn * (L.doorW * 0.5 - L.gateClearance);
        const dirX = isLeft ? 1 : -1;

        const gatePivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [pivotX, 0, gateZ], {
            role: 'door_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: isLeft ? { y: [-95, 0] } : { y: [0, 95] },
            defaultOpenRatio: openAmount
        }));

        const openRotY = isLeft ? -openAmount * maxOpenRad : openAmount * maxOpenRad;
        const gateOff = makeOffsetGroup(gatePivot, `door_${tag}_open_offset`, { rot: [0, openRotY, 0] });

        const outerStile = markNamedPart(makeMesh(
            `gate_stile_outer_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.044, leafH, 0.042, 0.006, 1, 2.6)),
            matIron
        ));
        outerStile.position.set(dirX * 0.022, gateBaseY + leafH * 0.5, 0);
        gateOff.add(outerStile);

        const innerStile = makeMesh(
            `gate_stile_inner_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.038, leafH, 0.040, 0.006, 1, 2.6)),
            matIron
        );
        innerStile.position.set(dirX * (leafW - 0.019), gateBaseY + leafH * 0.5, 0);
        gateOff.add(innerStile);

        for (const [ri, ry] of [gateBaseY + 0.06, gateBaseY + leafH * 0.48, gateBaseY + leafH - 0.05].entries()) {
            const rail = makeMesh(
                `gate_rail_${tag}_${ri + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(leafW - 0.02, 0.048, 0.046, 0.006, 1, 2.6)),
                matIron
            );
            rail.position.set(dirX * (leafW * 0.5), ry, 0);
            gateOff.add(rail);
        }

        const barCount = 3;
        for (let b = 0; b < barCount; b++) {
            const bx = dirX * (0.11 + b * ((leafW - 0.22) / (barCount - 1)));
            const bar = makeMesh(
                `gate_bar_${tag}_${b + 1}`,
                makeRoundedBox(0.022, leafH - 0.06, 0.024, 0.005, 1, 2.6),
                matIron
            );
            bar.position.set(bx, gateBaseY + leafH * 0.5, 0);
            gateOff.add(bar);

            const spear = makeMesh(`gate_spear_${tag}_${b + 1}`, spearGeo, matBrass);
            spear.position.set(bx, gateBaseY + leafH - 0.02, 0);
            gateOff.add(spear);
        }

        const lockPlate = makeMesh(
            `gate_lock_plate_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.18, 0.054, 0.008, 1, 2.6)),
            matBrass
        );
        lockPlate.position.set(dirX * (leafW - 0.065), gateBaseY + leafH * 0.48, 0);
        gateOff.add(lockPlate);

        const pullRing = makeMesh(`gate_pull_ring_${tag}`, ringGeo, matBrass);
        pullRing.position.set(dirX * (leafW - 0.065), gateBaseY + leafH * 0.44, 0.036);
        gateOff.add(pullRing);
    }
    spearGeo.dispose();
    ringGeo.dispose();

    // ---- 7. Optional Twin Iron Wall Braziers (Clear of Gate Swing Arc) ----
    if (hasBraziers) {
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.024, 0.005], [0.048, 0.035], [0.092, 0.088], [0.105, 0.118],
            [0.092, 0.125], [0.074, 0.105], [0.042, 0.068], [0, 0.058]
        ], 10, null, 28);
        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.058, 1));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * L.brazierX;
            const bz = L.wallD * 0.5 + 0.11;

            const wallPlate = makeMesh(
                `brazier_plate_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.22, 0.026, 0.008, 1, 2.6)),
                matIron
            );
            wallPlate.position.set(bx, L.brazierY, L.wallD * 0.5 + 0.008);
            animGroup.add(wallPlate);

            const arm = makeMesh(
                `brazier_arm_${tag}`,
                makeRoundedBox(0.034, 0.038, 0.13, 0.006, 1, 2.6),
                matIron
            );
            arm.position.set(bx, L.brazierY - 0.02, L.wallD * 0.5 + 0.065);
            animGroup.add(arm);

            const bowl = markNamedPart(makeMesh(`brazier_bowl_${tag}`, bowlGeo, matIron));
            bowl.position.set(bx, L.brazierY - 0.02, bz);
            animGroup.add(bowl);

            const brassBand = makeMesh(`brazier_band_${tag}`, new THREE.TorusGeometry(0.096, 0.009, 6, 12), matBrass);
            brassBand.rotation.x = Math.PI * 0.5;
            brassBand.position.set(bx, L.brazierY + 0.085, bz);
            animGroup.add(brassBand);

            const ember = markNamedPart(makeMesh(`brazier_ember_${tag}`, emberGeo, matEmber, false));
            ember.position.set(bx, L.brazierY + 0.115, bz);
            ember.scale.set(1.0, 1.25, 1.0);
            animGroup.add(ember);
        }
        bowlGeo.dispose();
        emberGeo.dispose();
    }

    // ---- 8. Standard Sockets & Passable Archway Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(pierMeshes[0], { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshes[1], { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headerMesh, corniceMesh], { name: 'col_header_cornice', type: 'box', parentNode: animGroup, layer: 'architecture' });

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