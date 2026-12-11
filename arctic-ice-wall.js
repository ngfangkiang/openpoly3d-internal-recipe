// Asset: arctic_ice_wall | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center
// Sculpted glacial ice rampart on permafrost plinth with back catwalk, rune alcove & asymmetric brazier/banner

export const meta = {
    id: 'arctic_ice_wall',
    name: 'Arctic Ice Wall',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defensive_barrier', 'glacial_fortification', 'night_glow', 'equippable_sockets'],
    sceneTags: ['arctic', 'ice', 'wall', 'glacier', 'barrier', 'tundra', 'winter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacial_cyan', options: ['glacial_cyan', 'aurora_violet', 'frostbite_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.6, max: 3.8, step: 0.3 },
        hasBrazierAndBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Glacial Rampart', values: { colorway: 'glacial_cyan', accentColor: '', wallHeight: 3.2, hasBrazierAndBanner: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low Frost Barrier', values: { colorway: 'glacial_cyan', accentColor: '', wallHeight: 2.6, hasBrazierAndBanner: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Aurora Citadel Wall', values: { colorway: 'aurora_violet', accentColor: '', wallHeight: 3.8, hasBrazierAndBanner: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Rune Lit Polar Night', values: { colorway: 'glacial_cyan', accentColor: '#00E5FF', wallHeight: 3.5, hasBrazierAndBanner: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Slate Glacier Wall', values: { colorway: 'frostbite_slate', accentColor: '#6EE7FF', wallHeight: 2.9, hasBrazierAndBanner: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['arctic_ice_gatehouse', 'arctic_frost_watchtower', 'arctic_glacier_arch', 'arctic_tundra_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeSmoothBlob, makeSubdividedSheet, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacial_cyan', 'aurora_violet', 'frostbite_slate'], 'glacial_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.8, 3.2);
    const hasBrazierAndBanner = options.hasBrazierAndBanner !== undefined ? Boolean(options.hasBrazierAndBanner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasBrazierAndBanner, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        glacial_cyan: {
            iceMain: '#7CCCE8', iceDeep: '#4B9BC2', iceGlaze: '#B6EEFF',
            snow: '#EEF5FB', rock: '#5A6778', wood: '#6E4F38',
            iron: '#363E4A', banner: '#2E6299', glow: '#00E5FF'
        },
        aurora_violet: {
            iceMain: '#8EB8EC', iceDeep: '#586BA8', iceGlaze: '#C5DEFF',
            snow: '#F0F3FC', rock: '#565972', wood: '#5D463B',
            iron: '#353748', banner: '#6C3C9C', glow: '#66F0FF'
        },
        frostbite_slate: {
            iceMain: '#8AB0C4', iceDeep: '#547387', iceGlaze: '#CBE3F0',
            snow: '#E9F0F5', rock: '#4E5864', wood: '#634936',
            iron: '#2F3640', banner: '#3B6678', glow: '#7CEBFF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.glacial_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 4.9 * S,
        plinthH: 0.28 * S,
        plinthD: 2.6 * S,
        wallW: 3.9 * S,
        wallH: wallHeight * S,
        wallD: 0.96 * S,
        bastionW: 1.04 * S,
        bastionH: (wallHeight + 0.34) * S,
        bastionD: 1.24 * S,
        bastionX: 1.54 * S,
        taper: 0.90,
        catwalkY: (wallHeight * 0.56) * S,
        catwalkD: 0.68 * S,
        hasBrazierAndBanner
    });

    const matIceMain = makeMat('mat_ice_main', 'primary_surface', {
        color: pal.iceMain, roughness: 0.26, metalness: 0.08,
        clearcoat: 0.45, clearcoatRoughness: 0.22, aoMode: 'cool',
        weathering: roleProfile.weatheringPreset
    });
    const matIceDeep = makeMat('mat_ice_deep', 'secondary_trim', {
        color: pal.iceDeep, roughness: 0.32, metalness: 0.08,
        clearcoat: 0.35, clearcoatRoughness: 0.26, aoMode: 'cool'
    });
    const matIceGlaze = makeMat('mat_ice_glaze', 'glass_clear', {
        color: pal.iceGlaze, roughness: 0.14, metalness: 0.12,
        clearcoat: 0.72, clearcoatRoughness: 0.12, aoMode: 'cool'
    });
    const matSnow = makeMat('mat_arctic_snow', 'primary_surface', {
        color: pal.snow, roughness: 0.90, metalness: 0.0, aoMode: 'cool'
    });
    const matRock = makeMat('mat_permafrost_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.04, aoMode: 'cool'
    });
    const matWood = makeMat('mat_frost_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02
    });
    const matIron = makeMat('mat_wrought_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBanner = makeMat('mat_frost_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matGlow = makeMat('mat_rune_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacial_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ice_main) matByName.mat_ice_main.color.set(p.iceMain);
        if (matByName.mat_ice_deep) matByName.mat_ice_deep.color.set(p.iceDeep);
        if (matByName.mat_ice_glaze) matByName.mat_ice_glaze.color.set(p.iceGlaze);
        if (matByName.mat_arctic_snow) matByName.mat_arctic_snow.color.set(p.snow);
        if (matByName.mat_permafrost_rock) matByName.mat_permafrost_rock.color.set(p.rock);
        if (matByName.mat_frost_wood) matByName.mat_frost_wood.color.set(p.wood);
        if (matByName.mat_frost_banner) matByName.mat_frost_banner.color.set(p.banner);
        if (matByName.mat_rune_glow) {
            matByName.mat_rune_glow.color.set(g);
            setDayEmissive(matByName.mat_rune_glow, g, 0.25);
            setNightEmissive(matByName.mat_rune_glow, g, 1.55);
        }
    });

    // 1. Permafrost & Snow Plinth (stepped tiers, zero coplanar faces)
    const plinthRock = markNamedPart(makeMesh(
        'plinth_permafrost',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.45),
        matRock
    ));
    plinthRock.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthRock);

    const snowCapH = 0.10 * S;
    const plinthSnow = markNamedPart(makeMesh(
        'plinth_snow_cap',
        makeRoundedBox(L.plinthW - 0.16 * S, snowCapH, L.plinthD - 0.16 * S, 0.04 * S, 2, 2.4),
        matSnow
    ));
    plinthSnow.position.set(0, L.plinthH + snowCapH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinthSnow);

    const groundTopY = L.plinthH + snowCapH - 0.02 * S;

    // 2. Primary Glacial Wall Core & Flanking Bastions
    const wallCore = markNamedPart(makeMesh(
        'ice_wall_core',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.4 * S, L.wallH, L.wallD, 0.08 * S, 2, 2.4, L.taper)),
        matIceMain
    ));
    wallCore.position.set(0, groundTopY + L.wallH * 0.5 - 0.04 * S, 0);
    animGroup.add(wallCore);

    const dadoBase = markNamedPart(makeMesh(
        'ice_wall_rock_dado',
        makeRoundedBox(L.wallW - 0.24 * S, 0.52 * S, L.wallD + 0.12 * S, 0.06 * S, 2, 2.5, 0.94),
        matRock
    ));
    dadoBase.position.set(0, groundTopY + 0.24 * S, 0);
    animGroup.add(dadoBase);

    const bastionGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bastionW, L.bastionH, L.bastionD, 0.09 * S, 2, 2.38, 0.88));
    const bastionBaseGeo = makeRoundedBox(L.bastionW + 0.12 * S, 0.56 * S, L.bastionD + 0.12 * S, 0.07 * S, 2, 2.5, 0.94);
    const bastionL = markNamedPart(makeMesh('ice_bastion_l', bastionGeo, matIceDeep));
    bastionL.position.set(L.bastionX, groundTopY + L.bastionH * 0.5 - 0.04 * S, 0);
    const bastionR = markNamedPart(makeMesh('ice_bastion_r', bastionGeo, matIceDeep));
    bastionR.position.set(-L.bastionX, groundTopY + L.bastionH * 0.5 - 0.04 * S, 0);
    animGroup.add(bastionL, bastionR);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bBase = makeMesh(`bastion_rock_base_${tag}`, bastionBaseGeo, matRock);
        bBase.position.set(sgn * L.bastionX, groundTopY + 0.26 * S, 0);
        animGroup.add(bBase);
    }
    bastionGeo.dispose();
    bastionBaseGeo.dispose();

    // 3. Overhanging Glacial Ice Cornice & Chiseled Crystal Crest Spires
    const corniceY = groundTopY + L.wallH - 0.26 * S;
    const corniceFront = markNamedPart(makeMesh(
        'ice_cornice_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.96 * S, 0.24 * S, L.wallD * 0.96 + 0.24 * S, 0.05 * S, 2, 2.35)),
        matIceGlaze
    ));
    corniceFront.position.set(0, corniceY, 0.06 * S);
    animGroup.add(corniceFront);

    const spireConfigs = [
        { x: -1.62 * S, z: 0.12 * S, h: 0.88 * S, w: 0.42 * S, d: 0.36 * S, rz: 0.08, mat: matIceGlaze, yBase: groundTopY + L.bastionH - 0.16 * S },
        { x: -1.32 * S, z: -0.10 * S, h: 0.64 * S, w: 0.34 * S, d: 0.30 * S, rz: -0.06, mat: matIceMain, yBase: groundTopY + L.bastionH - 0.18 * S },
        { x: -0.72 * S, z: 0.04 * S, h: 0.78 * S, w: 0.44 * S, d: 0.38 * S, rz: 0.05, mat: matIceGlaze, yBase: groundTopY + L.wallH - 0.18 * S },
        { x: 0.0, z: 0.02 * S, h: 1.02 * S, w: 0.54 * S, d: 0.44 * S, rz: -0.02, mat: matIceGlaze, yBase: groundTopY + L.wallH - 0.20 * S },
        { x: 0.70 * S, z: -0.04 * S, h: 0.72 * S, w: 0.40 * S, d: 0.36 * S, rz: -0.07, mat: matIceMain, yBase: groundTopY + L.wallH - 0.18 * S },
        { x: 1.38 * S, z: 0.10 * S, h: 0.68 * S, w: 0.36 * S, d: 0.32 * S, rz: 0.05, mat: matIceMain, yBase: groundTopY + L.bastionH - 0.18 * S },
        { x: 1.66 * S, z: -0.08 * S, h: 0.92 * S, w: 0.44 * S, d: 0.38 * S, rz: -0.09, mat: matIceGlaze, yBase: groundTopY + L.bastionH - 0.16 * S }
    ];
    for (let i = 0; i < spireConfigs.length; i++) {
        const sc = spireConfigs[i];
        const pts = [
            [-sc.w * 0.5, 0],
            [-sc.w * 0.36, sc.h * 0.62],
            [0.02 * S, sc.h],
            [sc.w * 0.38, sc.h * 0.56],
            [sc.w * 0.5, 0]
        ];
        const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(pts, sc.d, 0.025 * S, { axis: 'z', cornerRadius: 0.015 * S })));
        const spire = makeMesh(`ice_crest_spire_${i + 1}`, sGeo, sc.mat);
        spire.position.set(sc.x, sc.yBase, sc.z);
        spire.rotation.set((rand() - 0.5) * 0.06, (rand() - 0.5) * 0.16, sc.rz);
        animGroup.add(spire);
    }

    // 4. Sculpted Front Crystalline Buttresses & Watertight Hanging Icicles
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const buttPts = [
            [-0.22 * S, 0],
            [-0.14 * S, L.wallH * 0.64],
            [0.14 * S, L.wallH * 0.52],
            [0.24 * S, 0]
        ];
        const buttGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(buttPts, 0.34 * S, 0.02 * S, { axis: 'z', cornerRadius: 0.014 * S })));
        const butt = makeMesh(`ice_buttress_${tag}`, buttGeo, matIceGlaze);
        butt.position.set(sgn * 0.88 * S, groundTopY - 0.02 * S, L.wallD * 0.5 + 0.06 * S);
        butt.rotation.y = sgn * -0.18;
        animGroup.add(butt);
    }

    const rIcicle = 0.055 * S;
    const icicleGeo = makeLatheProfile([
        [0, 0.04 * S],
        [rIcicle, 0.02 * S],
        [rIcicle * 0.72, -0.14 * S],
        [rIcicle * 0.32, -0.32 * S],
        [0, -0.44 * S]
    ], 7);
    const icicleX = [-0.94 * S, -0.52 * S, -0.18 * S, 0.22 * S, 0.58 * S, 0.92 * S];
    for (let i = 0; i < icicleX.length; i++) {
        const ic = makeMesh(`ice_icicle_${i + 1}`, icicleGeo, matIceGlaze);
        const lenScale = 0.72 + (i % 3) * 0.22;
        ic.position.set(icicleX[i], corniceY - 0.10 * S, L.wallD * 0.5 + 0.10 * S);
        ic.scale.set(0.85 + (i % 2) * 0.2, lenScale, 0.85 + (i % 2) * 0.2);
        animGroup.add(ic);
    }
    icicleGeo.dispose();

    // 5. Recessed Front Rune Alcove, Glowing Core Crystal & 512px Frost Seal Decal
    const alcoveY = groundTopY + L.wallH * 0.50;
    const taperAtAlcove = 1 - (1 - L.taper) * ((alcoveY - groundTopY) / L.wallH);
    const frontWallZ = L.wallD * 0.5 * taperAtAlcove;
    const alcoveD = 0.22 * S;
    const runeAlcove = markNamedPart(makeMesh(
        'front_rune_alcove',
        makeRecessedPanel(0.92 * S, 1.06 * S, alcoveD, 0.11 * S, 0.12 * S, 0.02 * S),
        matIceDeep
    ));
    runeAlcove.position.set(0, alcoveY, frontWallZ + 0.06 * S);
    animGroup.add(runeAlcove);

    const runeSealMat = makeCanvasDecal('mat_frost_rune_seal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.iceDeep, primaryColor: '#DFF7FF', accentColor: glowHex
        });
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = w * 0.024;
        ctx2d.beginPath();
        for (let k = 0; k < 6; k++) {
            const ang = (k * Math.PI) / 3;
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.34, h * 0.5 + Math.sin(ang) * h * 0.34);
        }
        ctx2d.stroke();
    }, { width: 512, height: 512, roughness: 0.32, metalness: 0.14 });
    mountSurfaceDecal('frost_rune_plaque', runeAlcove, runeSealMat, [0.64 * S, 0.78 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.12 * S, surfaceOffset: 0.008 * S, parent: animGroup
    });

    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.14 * S, 0)));
    const coreCrystal = markNamedPart(makeMesh('rune_core_crystal', coreCrystalGeo, matGlow, false));
    coreCrystal.position.set(0, alcoveY, frontWallZ + 0.08 * S);
    coreCrystal.scale.set(0.75, 1.45, 0.65);
    animGroup.add(coreCrystal);
    coreCrystalGeo.dispose();

    // Localized glowing frost veins (<= 8% area for crisp night_or_state)
    const veinGeo = makeRoundedBox(0.055 * S, 0.58 * S, 0.04 * S, 0.012 * S, 1, 2.5);
    for (const [vi, vx, vy, vz, rz] of [
        [1, -0.58 * S, groundTopY + L.wallH * 0.42, frontWallZ + 0.03 * S, 0.16],
        [2, 0.58 * S, groundTopY + L.wallH * 0.42, frontWallZ + 0.03 * S, -0.16],
        [3, 0, groundTopY + L.wallH * 0.80, L.wallD * 0.5 * 0.92 + 0.05 * S, 0]
    ]) {
        const vein = makeMesh(`frost_glow_vein_${vi}`, veinGeo, matGlow, false);
        vein.position.set(vx, vy, vz);
        vein.rotation.z = rz;
        animGroup.add(vein);
    }
    veinGeo.dispose();

    // 6. Plump Vinyl Snowdrifts & Top Snow Caps (strictly inside plinth bounds)
    const driftGeo = makeSmoothBlob(0.38 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.55, scaleY: 0.62, scaleZ: 1.05 });
    for (const [di, dx, dz, sx] of [
        [1, -1.48 * S, 0.72 * S, 1.05],
        [2, 0.18 * S, 0.66 * S, 1.15],
        [3, 1.42 * S, 0.74 * S, 0.95],
        [4, -1.52 * S, -0.74 * S, 0.92]
    ]) {
        const drift = makeMesh(`snow_drift_${di}`, driftGeo, matSnow);
        drift.position.set(dx, groundTopY + 0.10 * S, dz);
        drift.scale.set(sx, 1.0, 0.95);
        animGroup.add(drift);
    }
    driftGeo.dispose();

    const snowTopGeo = makeSmoothBlob(0.34 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.6, scaleY: 0.45, scaleZ: 1.2 });
    for (const [ti, tx, ty] of [
        [1, -L.bastionX, groundTopY + L.bastionH - 0.04 * S],
        [2, L.bastionX, groundTopY + L.bastionH - 0.04 * S],
        [3, -0.42 * S, groundTopY + L.wallH - 0.05 * S],
        [4, 0.46 * S, groundTopY + L.wallH - 0.05 * S]
    ]) {
        const cap = makeMesh(`wall_snow_cap_${ti}`, snowTopGeo, matSnow);
        cap.position.set(tx, ty, 0);
        animGroup.add(cap);
    }
    snowTopGeo.dispose();

    // 7. Back-Side (-Z) Defender's Timber Catwalk, Support Struts & Ladder (Back-3/4 + Top-Down Polish)
    const catwalkZ = -(L.wallD * 0.5 + L.catwalkD * 0.5 - 0.06 * S);
    const catwalkDeck = markNamedPart(makeMesh(
        'back_catwalk_deck',
        makeRoundedBox(2.26 * S, 0.12 * S, L.catwalkD, 0.025 * S, 2, 2.5),
        matWood
    ));
    catwalkDeck.position.set(0, groundTopY + L.catwalkY, catwalkZ);
    animGroup.add(catwalkDeck);

    const railPostGeo = makeRoundedBox(0.09 * S, 0.66 * S, 0.09 * S, 0.018 * S, 1, 2.6);
    for (const [pi, px] of [[1, -0.96 * S], [2, 0.0], [3, 0.96 * S]]) {
        const post = makeMesh(`catwalk_post_${pi}`, railPostGeo, matWood);
        post.position.set(px, groundTopY + L.catwalkY + 0.34 * S, catwalkZ - L.catwalkD * 0.42);
        animGroup.add(post);
        makeStrutBetween(
            `catwalk_brace_${pi}`,
            [px, groundTopY + L.catwalkY - 0.56 * S, -L.wallD * 0.42],
            [px, groundTopY + L.catwalkY - 0.02 * S, catwalkZ - L.catwalkD * 0.36],
            0.052 * S, matWood, { parent: animGroup, embed: 0.04 * S }
        );
    }
    railPostGeo.dispose();

    const handrail = makeMesh(
        'catwalk_handrail',
        makeRoundedBox(2.14 * S, 0.08 * S, 0.09 * S, 0.02 * S, 1, 2.6),
        matWood
    );
    handrail.position.set(0, groundTopY + L.catwalkY + 0.64 * S, catwalkZ - L.catwalkD * 0.42);
    animGroup.add(handrail);

    // Timber access ladder anchored from plinth to catwalk deck
    const ladX = 0.62 * S;
    const ladBotZ = catwalkZ - L.catwalkD * 0.56;
    const ladTopZ = catwalkZ - L.catwalkD * 0.36;
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `ladder_rail_${sgn > 0 ? 'l' : 'r'}`,
            [ladX + sgn * 0.18 * S, groundTopY - 0.02 * S, ladBotZ],
            [ladX + sgn * 0.18 * S, groundTopY + L.catwalkY + 0.04 * S, ladTopZ],
            0.032 * S, matWood, { parent: animGroup, embed: 0.03 * S }
        );
    }
    for (let r = 1; r <= 4; r++) {
        const t = r / 5;
        const ry = groundTopY + L.catwalkY * t;
        const rz = ladBotZ + (ladTopZ - ladBotZ) * t;
        makeStrutBetween(
            `ladder_rung_${r}`,
            [ladX - 0.18 * S, ry, rz],
            [ladX + 0.18 * S, ry, rz],
            0.022 * S, matWood, { parent: animGroup, embed: 0.02 * S }
        );
    }

    // Back-side supply crate grounded on plinth
    const supplyCrate = markNamedPart(makeMesh(
        'back_supply_crate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.46 * S, 0.50 * S, 0.03 * S, 2, 2.5)),
        matWood
    ));
    supplyCrate.position.set(-0.68 * S, groundTopY + 0.21 * S, -0.76 * S);
    supplyCrate.rotation.y = 0.22;
    animGroup.add(supplyCrate);

    const crateBand = makeMesh(
        'back_crate_iron_band',
        makeRoundedBox(0.59 * S, 0.09 * S, 0.53 * S, 0.015 * S, 1, 2.6),
        matIron
    );
    crateBand.position.set(-0.68 * S, groundTopY + 0.21 * S, -0.76 * S);
    crateBand.rotation.y = 0.22;
    animGroup.add(crateBand);

    // 8. Hero Asymmetry Structure Toggle: Left Rune Brazier + Right Frost-Clan Banner & Shield Boss
    if (L.hasBrazierAndBanner) {
        const brazX = L.bastionX;
        const brazY = groundTopY + L.bastionH - 0.06 * S;
        const brazZ = 0.22 * S;
        const rBrazier = 0.24 * S;

        const brazPost = markNamedPart(makeMesh(
            'brazier_iron_pedestal',
            makeRoundedBox(0.18 * S, 0.52 * S, 0.18 * S, 0.03 * S, 1, 2.6, 0.82),
            matIron
        ));
        brazPost.position.set(brazX, brazY + 0.22 * S, brazZ);
        animGroup.add(brazPost);

        const brazBowlGeo = makeLatheProfile([
            [0, 0],
            [rBrazier * 0.52, 0.02 * S],
            [rBrazier * 0.96, 0.16 * S],
            [rBrazier, 0.24 * S],
            [rBrazier * 0.78, 0.24 * S],
            [rBrazier * 0.55, 0.10 * S],
            [0, 0.09 * S]
        ], 10);
        const brazBowl = markNamedPart(makeMesh('brazier_iron_bowl', brazBowlGeo, matIron));
        brazBowl.position.set(brazX, brazY + 0.44 * S, brazZ);
        animGroup.add(brazBowl);
        brazBowlGeo.dispose();

        const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.15 * S, 0)));
        const brazEmber = markNamedPart(makeMesh('brazier_frost_ember', emberGeo, matGlow, false));
        brazEmber.position.set(brazX, brazY + 0.64 * S, brazZ);
        brazEmber.scale.set(0.95, 1.35, 0.95);
        animGroup.add(brazEmber);
        emberGeo.dispose();

        // Right bastion: tilted timber banner pole + sculpted frost-clan banner + shield crest
        const poleX = -L.bastionX - 0.14 * S;
        const poleZ = 0.26 * S;
        const poleBotY = groundTopY + L.bastionH - 0.18 * S;
        const poleTopY = poleBotY + 1.48 * S;

        makeStrutBetween(
            'banner_pole_mast',
            [poleX, poleBotY, poleZ],
            [poleX - 0.10 * S, poleTopY, poleZ + 0.08 * S],
            0.045 * S, matWood, { parent: animGroup, embed: 0.06 * S }
        );
        makeStrutBetween(
            'banner_crossbar',
            [poleX - 0.42 * S, poleTopY - 0.14 * S, poleZ + 0.12 * S],
            [poleX + 0.22 * S, poleTopY - 0.14 * S, poleZ + 0.12 * S],
            0.028 * S, matIron, { parent: animGroup, embed: 0.02 * S }
        );

        const bannerGeo = makeSubdividedSheet(0.54 * S, 0.92 * S, 0.022 * S, {
            segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.78,
            curveZ: 0.08 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: false
        });
        const bannerMesh = markNamedPart(makeMesh('frost_clan_banner', bannerGeo, matBanner));
        bannerMesh.position.set(poleX - 0.10 * S, poleTopY - 0.15 * S, poleZ + 0.14 * S);
        bannerMesh.receiveShadow = false;
        animGroup.add(bannerMesh);
        bannerGeo.dispose();

        // Circular riveted iron shield boss on right bastion front face with 512px crest decal
        const shieldBossGeo = makeLatheProfile([
            [0, -0.05 * S],
            [0.28 * S, -0.05 * S],
            [0.28 * S, 0.04 * S],
            [0.24 * S, 0.06 * S],
            [0, 0.06 * S]
        ], 14);
        const shieldBoss = markNamedPart(makeMesh('bastion_shield_boss', shieldBossGeo, matIron));
        shieldBoss.rotation.x = Math.PI * 0.5;
        shieldBoss.position.set(-L.bastionX, groundTopY + L.bastionH * 0.56, L.bastionD * 0.5 * 0.93 + 0.04 * S);
        animGroup.add(shieldBoss);
        shieldBossGeo.dispose();

        const shieldDecalMat = makeCanvasDecal('mat_arctic_shield_crest', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
                bgColor: pal.banner, primaryColor: '#E6F7FF', accentColor: glowHex
            });
        }, { width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.22 });
        mountSurfaceDecal('bastion_shield_emblem', shieldBoss, shieldDecalMat, [0.42 * S, 0.42 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
        });
    }

    // 9. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, groundTopY, L.plinthD * 0.5 - 0.14 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, groundTopY + L.wallH + 0.08 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('wall_mount', animGroup, [0, alcoveY, frontWallZ + 0.18 * S], [0, 0, 0], {
        accepts: ['shield', 'prop_small']
    });

    addAutoCollider([plinthRock, plinthSnow], {
        name: 'col_ice_wall_plinth', type: 'box', parentNode: animGroup, layer: 'terrain'
    });
    addAutoCollider([wallCore, bastionL, bastionR], {
        name: 'col_ice_wall_rampart', type: 'box', parentNode: animGroup, layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}