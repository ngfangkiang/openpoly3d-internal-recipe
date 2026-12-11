// Asset: solid_cloud_platform | Pack: platformer | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked grid, top-center y=0) | Rig: static_diorama
// Sculpted vinyl-chibi cumulus deck with selectable celestial brass, rainbow ribbons, or bare cloud silhouette.

export const meta = {
    id: 'solid_cloud_platform',
    name: 'Solid Cloud Platform',
    pack: 'platformer',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'air', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_platform', 'floating_cloud', 'tiling_platform'],
    sceneTags: ['platformer', 'cloud', 'platform', 'sky', 'modular', 'solid', 'stylized'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cumulus_day', options: ['cumulus_day', 'sunset_peach', 'storm_indigo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        platformDepth: { type: 'number', group: 'proportion', default: 1.5, min: 1.2, max: 1.9, step: 0.1 },
        cloudThickness: { type: 'number', group: 'proportion', default: 0.78, min: 0.56, max: 1.04, step: 0.12 },
        trimStyle: { type: 'select', group: 'structure', default: 'celestial_brass', options: ['celestial_brass', 'rainbow_ribbons', 'bare_cumulus'] },
        hasUnderCrystals: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Celestial Cumulus', values: { colorway: 'cumulus_day', accentColor: '', platformDepth: 1.5, cloudThickness: 0.78, trimStyle: 'celestial_brass', hasUnderCrystals: true, nightMode: false } },
        compact_min: { label: 'Compact Bare Cloud', values: { colorway: 'cumulus_day', accentColor: '', platformDepth: 1.2, cloudThickness: 0.56, trimStyle: 'bare_cumulus', hasUnderCrystals: false, nightMode: false } },
        grand_max: { label: 'Grand Sunset Citadel', values: { colorway: 'sunset_peach', accentColor: '', platformDepth: 1.9, cloudThickness: 1.04, trimStyle: 'celestial_brass', hasUnderCrystals: true, nightMode: false } },
        night_or_state: { label: 'Storm Beacon Night', values: { colorway: 'storm_indigo', accentColor: '#00E5FF', platformDepth: 1.6, cloudThickness: 0.80, trimStyle: 'celestial_brass', hasUnderCrystals: true, nightMode: true } },
        alt_silhouette: { label: 'Rainbow Ribbon Cloud', values: { colorway: 'sunset_peach', accentColor: '#FF9E2C', platformDepth: 1.5, cloudThickness: 0.92, trimStyle: 'rainbow_ribbons', hasUnderCrystals: false, nightMode: false } }
    },
    relatedAssets: ['bouncy_mushroom_pad', 'sky_coin_arch', 'floating_star_checkpoint', 'wooden_sky_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeSmoothBlob, makeLatheProfile, makeBeveledExtrude,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cumulus_day', 'sunset_peach', 'storm_indigo'], 'cumulus_day');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const platformDepth = clamp(options.platformDepth, 1.2, 1.9, 1.5);
    const cloudThickness = clamp(options.cloudThickness, 0.56, 1.04, 0.78);
    const trimStyle = pick(options.trimStyle, ['celestial_brass', 'rainbow_ribbons', 'bare_cumulus'], 'celestial_brass');
    const hasUnderCrystals = options.hasUnderCrystals !== undefined ? Boolean(options.hasUnderCrystals) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, platformDepth, cloudThickness, trimStyle, hasUnderCrystals, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        cumulus_day: {
            cloud: '#EEF5FB',
            cloudUnder: '#D7E6F5',
            trim: '#E3ECF5',
            brass: '#D4A24C',
            ribbonA: '#FF6B8B',
            ribbonB: '#FFD166',
            ribbonC: '#4ECDC4',
            crystal: '#00E5FF',
            decalInk: '#8DB8E2'
        },
        sunset_peach: {
            cloud: '#FFF1E6',
            cloudUnder: '#F4C6A8',
            trim: '#F7D9C4',
            brass: '#D99B43',
            ribbonA: '#FF5E7E',
            ribbonB: '#FF9E2C',
            ribbonC: '#A66CFF',
            crystal: '#FF9E2C',
            decalInk: '#D98C6C'
        },
        storm_indigo: {
            cloud: '#8A9BB8',
            cloudUnder: '#5B6B8A',
            trim: '#6D7E9E',
            brass: '#B8C4D0',
            ribbonA: '#4E79FF',
            ribbonB: '#00E5FF',
            ribbonC: '#9B6BFF',
            crystal: '#00E5FF',
            decalInk: '#B8D0EC'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cumulus_day;
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const L = strictLayout({
        platW: 2.0,
        platD: platformDepth,
        deckH: 0.24,
        cloudH: cloudThickness,
        safeHalfX: 0.986,
        halfD: platformDepth * 0.5,
        bellyY: -cloudThickness * 0.56,
        collarY: -cloudThickness + 0.06,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.4)
    });

    const matCloud = makeMat('mat_cloud_primary', 'primary_surface', {
        color: pal.cloud,
        roughness: 0.86,
        metalness: 0.0,
        aoMode: 'warm',
        aoYRange: [-L.cloudH, 0.06],
        aoBottom: 0.82,
        aoTop: 1.0
    });
    const matCloudBelly = makeMat('mat_cloud_belly', 'primary_surface', {
        color: pal.cloudUnder,
        roughness: 0.88,
        metalness: 0.0,
        aoMode: 'cool',
        aoYRange: [-L.cloudH, 0.06],
        aoBottom: 0.78,
        aoTop: 0.98
    });
    const matTrimStone = makeMat('mat_cloud_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.54,
        metalness: 0.05,
        aoYRange: [-L.cloudH, 0.16]
    });
    const matBrass = makeMat('mat_sky_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matRibbonA = makeMat('mat_ribbon_a', 'cloth_accent', { color: pal.ribbonA, roughness: 0.44, metalness: 0.04 });
    const matRibbonB = makeMat('mat_ribbon_b', 'cloth_accent', { color: pal.ribbonB, roughness: 0.44, metalness: 0.04 });
    const matRibbonC = makeMat('mat_ribbon_c', 'cloth_accent', { color: pal.ribbonC, roughness: 0.44, metalness: 0.04 });
    const matCrystal = makeMat('mat_sky_crystal', 'emissive_core', {
        color: crystalHex,
        roughness: 0.12,
        metalness: 0.14,
        emissive: crystalHex,
        emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: crystalHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: crystalHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matTopDecal = makeCanvasDecal('mat_cloud_top_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = pal.decalInk;
        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.roundRect(w * 0.06, h * 0.10, w * 0.88, h * 0.80, 48);
        ctx.stroke();

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.arc(cx, cy, Math.min(w, h) * 0.25, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = crystalHex;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const rad = i % 2 === 0 ? Math.min(w, h) * 0.16 : Math.min(w, h) * 0.065;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = pal.decalInk;
        ctx.lineWidth = 8;
        for (const sgn of [-1, 1]) {
            const sx = cx + sgn * w * 0.28;
            ctx.beginPath();
            ctx.arc(sx, cy, h * 0.11, sgn > 0 ? -Math.PI * 0.65 : Math.PI * 0.35, sgn > 0 ? Math.PI * 0.65 : Math.PI * 1.65);
            ctx.stroke();
        }
    }, {
        width: 512,
        height: 256,
        roughness: 0.42,
        metalness: 0.12,
        alphaTest: 0.35,
        dayEmissive: crystalHex,
        dayEmissiveIntensity: 0.06,
        nightEmissive: crystalHex,
        nightEmissiveIntensity: 0.48,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cumulus_day;
        const cHex = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_cloud_primary) matByName.mat_cloud_primary.color.set(p.cloud);
        if (matByName.mat_cloud_belly) matByName.mat_cloud_belly.color.set(p.cloudUnder);
        if (matByName.mat_cloud_trim) matByName.mat_cloud_trim.color.set(p.trim);
        if (matByName.mat_sky_brass) matByName.mat_sky_brass.color.set(p.brass);
        if (matByName.mat_ribbon_a) matByName.mat_ribbon_a.color.set(p.ribbonA);
        if (matByName.mat_ribbon_b) matByName.mat_ribbon_b.color.set(p.ribbonB);
        if (matByName.mat_ribbon_c) matByName.mat_ribbon_c.color.set(p.ribbonC);
        if (matByName.mat_sky_crystal) {
            matByName.mat_sky_crystal.color.set(cHex);
            setDayEmissive(matByName.mat_sky_crystal, cHex, 0.28);
            setNightEmissive(matByName.mat_sky_crystal, cHex, 1.45);
        }
        if (matByName.mat_cloud_top_decal) {
            setDayEmissive(matByName.mat_cloud_top_decal, cHex, 0.06);
            setNightEmissive(matByName.mat_cloud_top_decal, cHex, 0.48);
        }
    });

    // Primary: 2.000m flat-mating solid walkable deck (top flush at y = 0.000)
    const deckGeo = makeRoundedBox(L.platW, L.deckH, L.platD, 0.048, {
        segments: 2,
        smoothness: L.smoothness,
        flatAxes: ['x']
    });
    const deckCore = markNamedPart(makeMesh('cloud_deck_core', deckGeo, matCloud));
    deckCore.position.set(0, -L.deckH * 0.5, 0);
    animGroup.add(deckCore);

    mountSurfaceDecal('cloud_top_medallion', deckCore, matTopDecal, [1.34, L.platD * 0.58], {
        face: '+y',
        surfaceOffset: 0.0045
    });

    // Front (+Z) and back (-Z) sculpted cumulus edge billows (strictly inset |x| <= 0.986)
    const edgeSpecs = [
        { x: -0.68, rPuff: 0.24, sx: 1.18, sy: 0.78, sz: 0.96, y: -0.17, zOff: 0.03 },
        { x: -0.34, rPuff: 0.28, sx: 1.16, sy: 0.84, sz: 1.05, y: -0.20, zOff: 0.07 },
        { x: 0.02, rPuff: 0.30, sx: 1.22, sy: 0.86, sz: 1.10, y: -0.22, zOff: 0.09 },
        { x: 0.38, rPuff: 0.27, sx: 1.15, sy: 0.82, sz: 1.02, y: -0.19, zOff: 0.06 },
        { x: 0.69, rPuff: 0.23, sx: 1.16, sy: 0.76, sz: 0.94, y: -0.17, zOff: 0.02 }
    ];
    for (const zSgn of [1, -1]) {
        const sideTag = zSgn > 0 ? 'f' : 'b';
        for (let i = 0; i < edgeSpecs.length; i++) {
            const sp = edgeSpecs[i];
            const puffX = clamp(sp.x, -(L.safeHalfX - sp.rPuff * sp.sx), L.safeHalfX - sp.rPuff * sp.sx, sp.x);
            const puffGeo = makeSmoothBlob(sp.rPuff, {
                wSeg: lodSeg(14, 8),
                hSeg: lodSeg(10, 6),
                amp: 0.04,
                freq: 2.1,
                scaleX: sp.sx,
                scaleY: sp.sy,
                scaleZ: sp.sz,
                seed: 101 + i * 17 + (zSgn > 0 ? 0 : 53)
            });
            const puff = makeMesh(`cloud_puff_${sideTag}_${i + 1}`, puffGeo, i % 2 === 0 ? matCloud : matCloudBelly);
            puff.position.set(puffX, sp.y - (L.cloudH - 0.78) * 0.14, zSgn * (L.halfD - 0.10 + sp.zOff));
            puff.rotation.set((rand() - 0.5) * 0.08, (rand() - 0.5) * 0.10, (rand() - 0.5) * 0.06);
            animGroup.add(puff);
            puffGeo.dispose();
        }
    }

    // Sculpted buoyant cumulus under-belly lobes
    const bellySpecs = [
        { name: 'cloud_belly_main', x: 0.0, y: -L.cloudH * 0.48, z: 0.0, rBlob: 0.48, sx: 1.48, sy: L.cloudH * 0.86, sz: L.platD * 0.54, seed: 301 },
        { name: 'cloud_belly_l', x: -0.52, y: -L.cloudH * 0.44, z: 0.06, rBlob: 0.34, sx: 1.24, sy: L.cloudH * 0.76, sz: L.platD * 0.44, seed: 317 },
        { name: 'cloud_belly_r', x: 0.52, y: -L.cloudH * 0.44, z: -0.05, rBlob: 0.34, sx: 1.24, sy: L.cloudH * 0.76, sz: L.platD * 0.44, seed: 333 },
        { name: 'cloud_belly_keel', x: 0.02, y: -L.cloudH * 0.68, z: 0.0, rBlob: 0.32, sx: 1.32, sy: L.cloudH * 0.56, sz: L.platD * 0.36, seed: 349 }
    ];
    for (const bs of bellySpecs) {
        const bGeo = makeSmoothBlob(bs.rBlob, {
            wSeg: lodSeg(14, 8),
            hSeg: lodSeg(10, 6),
            amp: 0.045,
            freq: 2.0,
            scaleX: bs.sx,
            scaleY: bs.sy,
            scaleZ: bs.sz,
            seed: bs.seed
        });
        const bMesh = markNamedPart(makeMesh(bs.name, bGeo, matCloudBelly));
        bMesh.position.set(bs.x, bs.y, bs.z);
        animGroup.add(bMesh);
        bGeo.dispose();
    }

    // Front & back carved fascia cloud plaques
    const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.26, 0.055], [0.26, 0.055], [0.20, -0.055], [-0.20, -0.055]],
        0.055,
        0.010,
        { axis: 'z', cornerRadius: 0.014 }
    ));
    for (const zSgn of [1, -1]) {
        const plaque = markNamedPart(makeMesh(`cloud_fascia_plaque_${zSgn > 0 ? 'f' : 'b'}`, plaqueGeo, matTrimStone));
        plaque.position.set(0, -0.105, zSgn * (L.halfD + 0.012));
        animGroup.add(plaque);
    }
    plaqueGeo.dispose();

    // Secondary: Structure-knob driven silhouette variants
    if (trimStyle === 'celestial_brass') {
        // Curved brass cradle ribs embracing the underside cloud belly
        for (const zSgn of [1, -1]) {
            const ribPts = [
                [-0.86, -0.08, zSgn * (L.halfD - 0.14)],
                [-0.56, -L.cloudH * 0.58, zSgn * (L.halfD * 0.62)],
                [0.0, -L.cloudH * 0.78, zSgn * (L.halfD * 0.34)],
                [0.56, -L.cloudH * 0.58, zSgn * (L.halfD * 0.62)],
                [0.86, -0.08, zSgn * (L.halfD - 0.14)]
            ];
            const ribGeo = makeTaperedTube(ribPts, [0.024, 0.032, 0.038, 0.032, 0.024], lodSeg(18, 10), 8, {
                profile: 'd_trim',
                normalHint: [0, 1, 0]
            });
            const rib = markNamedPart(makeMesh(`brass_cradle_rib_${zSgn > 0 ? 'f' : 'b'}`, ribGeo, matBrass));
            animGroup.add(rib);
            ribGeo.dispose();
        }

        // Cross-span underside brass keel straps
        for (const xSgn of [-1, 1]) {
            const strapPts = [
                [xSgn * 0.52, -0.10, -L.halfD + 0.12],
                [xSgn * 0.44, -L.cloudH * 0.64, 0.0],
                [xSgn * 0.52, -0.10, L.halfD - 0.12]
            ];
            const strapGeo = makeTaperedTube(strapPts, 0.024, lodSeg(14, 8), 8, { profile: 'strap', normalHint: [0, 1, 0] });
            const strap = makeMesh(`brass_keel_strap_${xSgn > 0 ? 'l' : 'r'}`, strapGeo, matBrass);
            animGroup.add(strap);
            strapGeo.dispose();
        }

        // 4 corner star-bollards with glowing faceted finials + side brackets
        const bollardProfile = [
            [0.0, 0.0], [0.064, 0.0], [0.068, 0.024], [0.044, 0.046],
            [0.036, 0.135], [0.052, 0.155], [0.042, 0.175], [0.0, 0.175]
        ];
        const bollardGeo = makeLatheProfile(bollardProfile, lodSeg(12, 8));
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.13, 0.14, 0.014, 1, 2.5));
        const finialGeo = makeFaceted(new THREE.OctahedronGeometry(0.046, 0));

        const cornerCoords = [
            ['fl', 0.84, L.halfD - 0.14],
            ['fr', -0.84, L.halfD - 0.14],
            ['bl', 0.84, -L.halfD + 0.14],
            ['br', -0.84, -L.halfD + 0.14]
        ];
        for (const [tag, cx, cz] of cornerCoords) {
            const bracket = makeMesh(`brass_corner_bracket_${tag}`, bracketGeo, matBrass);
            bracket.position.set(cx, -0.09, cz);
            animGroup.add(bracket);

            const post = markNamedPart(makeMesh(`sky_bollard_${tag}`, bollardGeo, matBrass));
            post.position.set(cx, -0.02, cz);
            animGroup.add(post);

            const finial = makeMesh(`sky_bollard_gem_${tag}`, finialGeo, matCrystal, false);
            finial.position.set(cx, 0.19, cz);
            finial.rotation.y = Math.PI * 0.25;
            animGroup.add(finial);
        }
        bollardGeo.dispose();
        bracketGeo.dispose();
        finialGeo.dispose();

        // Low sculpted brass edge-rails connecting back & front corner bollards (leaves center 1.4m wide open)
        for (const zSgn of [1, -1]) {
            const railMesh = makeMesh(
                `brass_curb_rail_${zSgn > 0 ? 'f' : 'b'}`,
                bakeConvexEdgeHighlight(makeRoundedBox(1.58, 0.032, 0.036, 0.008, 1, 2.6)),
                matBrass
            );
            railMesh.position.set(0, 0.082, zSgn * (L.halfD - 0.14));
            animGroup.add(railMesh);
        }
    } else if (trimStyle === 'rainbow_ribbons') {
        const ribbonMats = [matRibbonA, matRibbonB, matRibbonC];
        for (const zSgn of [1, -1]) {
            const sideTag = zSgn > 0 ? 'f' : 'b';
            for (let ri = 0; ri < 3; ri++) {
                const yOff = -0.06 - ri * 0.052;
                const zPush = zSgn * (L.halfD - 0.02 + ri * 0.024);
                const rPts = [
                    [-0.92, yOff - 0.04, zPush - zSgn * 0.04],
                    [-0.46, yOff + 0.03, zPush + zSgn * 0.04],
                    [0.0, yOff + 0.05, zPush + zSgn * 0.06],
                    [0.46, yOff + 0.03, zPush + zSgn * 0.04],
                    [0.92, yOff - 0.04, zPush - zSgn * 0.04]
                ];
                const rGeo = makeTaperedTube(rPts, 0.024, lodSeg(18, 10), 8, { profile: 'd_trim', normalHint: [0, 1, 0] });
                const rMesh = markNamedPart(makeMesh(`rainbow_band_${sideTag}_${ri + 1}`, rGeo, ribbonMats[ri]));
                animGroup.add(rMesh);
                rGeo.dispose();
            }
        }

        const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.075, 0.09], [0.075, 0.09], [0.095, -0.07], [-0.095, -0.07]],
            0.08,
            0.012,
            { axis: 'z', cornerRadius: 0.016 }
        ));
        for (const [tag, cx, cz] of [
            ['fl', 0.86, L.halfD - 0.06],
            ['fr', -0.86, L.halfD - 0.06],
            ['bl', 0.86, -L.halfD + 0.06],
            ['br', -0.86, -L.halfD + 0.06]
        ]) {
            const clasp = makeMesh(`ribbon_clasp_${tag}`, claspGeo, matBrass);
            clasp.position.set(cx, -0.12, cz);
            animGroup.add(clasp);
        }
        claspGeo.dispose();
    } else {
        // bare_cumulus: extra organic micro-puffs tucked cleanly along the silhouette
        const microSpecs = [
            [-0.78, -0.09, L.halfD * 0.62, 0.16],
            [0.78, -0.09, L.halfD * 0.62, 0.16],
            [-0.78, -0.09, -L.halfD * 0.62, 0.16],
            [0.78, -0.09, -L.halfD * 0.62, 0.16],
            [-0.24, -L.cloudH * 0.56, L.halfD * 0.32, 0.21],
            [0.24, -L.cloudH * 0.56, -L.halfD * 0.32, 0.21]
        ];
        for (let i = 0; i < microSpecs.length; i++) {
            const [mx, my, mz, rMicro] = microSpecs[i];
            const mGeo = makeSmoothBlob(rMicro, {
                wSeg: lodSeg(12, 8),
                hSeg: lodSeg(8, 6),
                amp: 0.04,
                freq: 2.3,
                scaleX: 1.15,
                scaleY: 0.84,
                scaleZ: 1.05,
                seed: 501 + i * 29
            });
            const mMesh = makeMesh(`cloud_micro_puff_${i + 1}`, mGeo, matCloud);
            mMesh.position.set(mx, my, mz);
            animGroup.add(mMesh);
            mGeo.dispose();
        }
    }

    // Tertiary: Underside sky-anchor crystal cluster & suspension collar
    if (hasUnderCrystals) {
        const collarProfile = [
            [0.0, 0.0], [0.16, 0.0], [0.18, 0.04], [0.13, 0.10], [0.15, 0.14], [0.0, 0.14]
        ];
        const collarGeo = makeLatheProfile(collarProfile, lodSeg(14, 8));
        const underCollar = markNamedPart(makeMesh('under_anchor_collar', collarGeo, matBrass));
        underCollar.position.set(0, L.collarY - 0.06, 0);
        animGroup.add(underCollar);
        collarGeo.dispose();

        const strutTargets = [
            [0.44, -L.cloudH * 0.42, L.halfD * 0.32],
            [-0.44, -L.cloudH * 0.42, L.halfD * 0.32],
            [0.44, -L.cloudH * 0.42, -L.halfD * 0.32],
            [-0.44, -L.cloudH * 0.42, -L.halfD * 0.32]
        ];
        for (let i = 0; i < strutTargets.length; i++) {
            makeStrutBetween(
                `under_anchor_strut_${i + 1}`,
                [0, L.collarY + 0.02, 0],
                strutTargets[i],
                [0.022, 0.020],
                matBrass,
                { embed: 0.025, radialSeg: 8, parent: animGroup }
            );
        }

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.collarY - 0.08, 0], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y' }
        }));

        const mainShardGeo = makeFaceted(new THREE.OctahedronGeometry(0.15, 0));
        mainShardGeo.scale(0.76, 1.55, 0.76);
        const mainCrystal = markNamedPart(makeMesh('under_crystal_main', mainShardGeo, matCrystal, false));
        mainCrystal.position.set(0, -0.10, 0);
        corePivot.add(mainCrystal);
        mainShardGeo.dispose();

        const satShardGeo = makeFaceted(new THREE.OctahedronGeometry(0.085, 0));
        satShardGeo.scale(0.68, 1.48, 0.68);
        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3 + 0.35;
            const sat = makeMesh(`under_crystal_sat_${i + 1}`, satShardGeo, matCrystal, false);
            sat.position.set(Math.cos(ang) * 0.11, -0.02, Math.sin(ang) * 0.11);
            sat.rotation.set(Math.sin(ang) * 0.42, ang, -Math.cos(ang) * 0.42);
            corePivot.add(sat);
        }
        satShardGeo.dispose();
    }

    // Standard modular 2m snap sockets + walkable top stack & underside VFX socket
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('top_stack', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('vfx_under', animGroup, [0, -L.cloudH - 0.16, 0], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_status'] });

    // Analytical physics colliders: exact flat top walkable deck + cumulus belly envelope
    addCollider({
        name: 'col_platform_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, -L.deckH * 0.5, 0],
        halfExtents: [L.platW * 0.5, L.deckH * 0.5, L.platD * 0.5],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_cloud_belly',
        type: 'box',
        parentNode: animGroup,
        center: [0, -L.cloudH * 0.55, 0],
        halfExtents: [0.84, L.cloudH * 0.42, L.platD * 0.44],
        layer: 'terrain'
    });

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