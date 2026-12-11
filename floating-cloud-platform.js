// Asset: floating_cloud_platform | Pack: platformer | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m grid-locked modular floating cloud platform (top-center y=0) with sky-oak stepping deck,
// billowing vinyl cloud pillows, celestial brass trim, underside levitation crystal/rainbow keel, and asymmetric star lantern.

export const meta = {
    id: 'floating_cloud_platform',
    name: 'Floating Cloud Platform',
    pack: 'platformer',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'air', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_platform', 'floating_island', 'sky_beacon'],
    sceneTags: ['platformer', 'cloud', 'floating', 'sky', 'modular', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cumulus_day', options: ['cumulus_day', 'sunset_peach', 'thunder_nimbus'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckDepth: { type: 'number', group: 'proportion', default: 1.6, min: 1.2, max: 2.0, step: 0.2 },
        cloudPlumpness: { type: 'number', group: 'proportion', default: 0.52, min: 0.38, max: 0.68, step: 0.1 },
        hasSkyRailAndChimes: { type: 'boolean', group: 'structure', default: true },
        undersideStyle: { type: 'select', group: 'structure', default: 'crystal_keel', options: ['crystal_keel', 'rainbow_arch', 'bare_puff'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cumulus Sky Deck', values: { colorway: 'cumulus_day', accentColor: '', deckDepth: 1.6, cloudPlumpness: 0.52, hasSkyRailAndChimes: true, undersideStyle: 'crystal_keel', nightMode: false } },
        compact_min: { label: 'Narrow Bare Cloud', values: { colorway: 'cumulus_day', accentColor: '', deckDepth: 1.2, cloudPlumpness: 0.38, hasSkyRailAndChimes: false, undersideStyle: 'bare_puff', nightMode: false } },
        grand_max: { label: 'Wide Rainbow Platform', values: { colorway: 'sunset_peach', accentColor: '', deckDepth: 2.0, cloudPlumpness: 0.68, hasSkyRailAndChimes: true, undersideStyle: 'rainbow_arch', nightMode: false } },
        night_or_state: { label: 'Thunder Nimbus Night', values: { colorway: 'thunder_nimbus', accentColor: '#00E5FF', deckDepth: 1.6, cloudPlumpness: 0.58, hasSkyRailAndChimes: true, undersideStyle: 'crystal_keel', nightMode: true } },
        alt_silhouette: { label: 'Sunset Rainbow Bridge', values: { colorway: 'sunset_peach', accentColor: '#FF9E2C', deckDepth: 1.4, cloudPlumpness: 0.48, hasSkyRailAndChimes: false, undersideStyle: 'rainbow_arch', nightMode: false } }
    },
    relatedAssets: ['sky_bounce_mushroom_pad', 'cloud_bridge_arch_2m', 'floating_star_checkpoint', 'winged_sky_coin_pickup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeRoundedBox, makeSmoothBlob, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cumulus_day', 'sunset_peach', 'thunder_nimbus'], 'cumulus_day');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckDepth = clamp(options.deckDepth, 1.2, 2.0, 1.6);
    const cloudPlumpness = clamp(options.cloudPlumpness, 0.38, 0.68, 0.52);
    const hasSkyRailAndChimes = options.hasSkyRailAndChimes !== undefined ? Boolean(options.hasSkyRailAndChimes) : true;
    const undersideStyle = pick(options.undersideStyle, ['crystal_keel', 'rainbow_arch', 'bare_puff'], 'crystal_keel');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, deckDepth, cloudPlumpness, hasSkyRailAndChimes, undersideStyle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cumulus_day: {
            cloudTop: '#F4F7FC', cloudBelly: '#C8DFF7', wood: '#B07B47', woodDark: '#7C512B',
            brass: '#D4A24C', glow: '#00E5FF', glass: '#8FD3F4',
            rb1: '#FF6B8B', rb2: '#FFD166', rb3: '#4CC9F0'
        },
        sunset_peach: {
            cloudTop: '#FFF1E6', cloudBelly: '#F2B8A9', wood: '#9E613C', woodDark: '#6B3D24',
            brass: '#DDA358', glow: '#FF9E2C', glass: '#FFE3B3',
            rb1: '#FF5E7E', rb2: '#FFBE55', rb3: '#9B72F2'
        },
        thunder_nimbus: {
            cloudTop: '#7B879E', cloudBelly: '#4B556B', wood: '#665041', woodDark: '#423329',
            brass: '#B8C4D0', glow: '#00E5FF', glass: '#7CE8FF',
            rb1: '#7B61FF', rb2: '#00E5FF', rb3: '#50FA7B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cumulus_day;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deckH = 0.16;
    const totalDrop = deckH + cloudPlumpness + 0.34;

    const L = strictLayout({
        platW: 2.0,
        deckD: deckDepth,
        deckH,
        cloudH: cloudPlumpness,
        totalDrop,
        plankW: 0.33,
        plankH: 0.036,
        plankD: deckDepth * 0.72,
        railH: 0.34,
        rPost: 0.034,
        rCrystal: 0.15,
        rHalo: 0.28,
        rRivet: 0.014
    });

    const matCloudTop = makeMat('mat_cloud_top', 'primary_surface', {
        color: pal.cloudTop, roughness: 0.86, metalness: 0.0,
        aoMode: 'warm', aoYRange: [-L.totalDrop, 0], weathering: 'none'
    });
    const matCloudBelly = makeMat('mat_cloud_belly', 'secondary_trim', {
        color: pal.cloudBelly, roughness: 0.88, metalness: 0.0,
        aoMode: 'cool', aoYRange: [-L.totalDrop, 0], weathering: 'none'
    });
    const matWood = makeMat('mat_sky_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_sky_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03,
        microTexture: true, microKind: 'wood'
    });
    const matBrass = makeMat('mat_sky_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_sky_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matRb1 = makeMat('mat_rainbow_1', 'cloth_accent', { color: pal.rb1, roughness: 0.46, metalness: 0.04 });
    const matRb2 = makeMat('mat_rainbow_2', 'cloth_accent', { color: pal.rb2, roughness: 0.46, metalness: 0.04 });
    const matRb3 = makeMat('mat_rainbow_3', 'cloth_accent', { color: pal.rb3, roughness: 0.46, metalness: 0.04 });

    const matRuneDecal = makeCanvasDecal('mat_sky_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.31, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const rad = i % 2 === 0 ? w * 0.28 : w * 0.11;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#00E5FF';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.075, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.38, metalness: 0.25,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cumulus_day;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cloud_top) matByName.mat_cloud_top.color.set(p.cloudTop);
        if (matByName.mat_cloud_belly) matByName.mat_cloud_belly.color.set(p.cloudBelly);
        if (matByName.mat_sky_wood) matByName.mat_sky_wood.color.set(p.wood);
        if (matByName.mat_sky_wood_dark) matByName.mat_sky_wood_dark.color.set(p.woodDark);
        if (matByName.mat_sky_brass) matByName.mat_sky_brass.color.set(p.brass);
        if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
        if (matByName.mat_rainbow_1) matByName.mat_rainbow_1.color.set(p.rb1);
        if (matByName.mat_rainbow_2) matByName.mat_rainbow_2.color.set(p.rb2);
        if (matByName.mat_rainbow_3) matByName.mat_rainbow_3.color.set(p.rb3);
        if (matByName.mat_sky_glow) {
            matByName.mat_sky_glow.color.set(g);
            setDayEmissive(matByName.mat_sky_glow, g, 0.45);
            setNightEmissive(matByName.mat_sky_glow, g, 1.65);
        }
        if (matByName.mat_sky_rune_decal) {
            setDayEmissive(matByName.mat_sky_rune_decal, g, 0.18);
            setNightEmissive(matByName.mat_sky_rune_decal, g, 1.25);
        }
    });

    // 1. Primary Walkable 2.000m Grid-Locked Deck Slab (top face at y = 0.000, flat X mating edges)
    const deckSlabGeo = makeRoundedBox(L.platW, L.deckH, L.deckD * 0.86, 0.028, {
        segments: 2, smoothness: 2.35, flatAxes: ['x']
    });
    const deckSlab = markNamedPart(makeMesh('cloud_deck_core', deckSlabGeo, matCloudTop));
    deckSlab.position.set(0, -L.deckH * 0.5, 0);
    animGroup.add(deckSlab);
    deckSlabGeo.dispose();

    // Recessed wooden deck cradle framing inset cleanly within x in [-0.992, +0.992]
    const cradleGeo = makeRoundedBox(L.platW - 0.024, 0.044, L.plankD + 0.08, 0.012, { segments: 2, smoothness: 2.4 });
    const deckCradle = markNamedPart(makeMesh('deck_timber_cradle', cradleGeo, matWoodDark));
    deckCradle.position.set(0, -0.024, 0);
    animGroup.add(deckCradle);
    cradleGeo.dispose();

    // 5 Stepping Planks across top surface (y top = +0.004 so player stands cleanly on y = 0)
    const plankXs = [-0.74, -0.37, 0.0, 0.37, 0.74];
    let centerPlank = null;
    for (let i = 0; i < plankXs.length; i++) {
        const isCenter = i === 2;
        const pW = isCenter ? L.plankW + 0.06 : L.plankW;
        const pD = isCenter ? L.plankD + 0.03 : L.plankD - (i % 2) * 0.05;
        const pGeo = bakeConvexEdgeHighlight(makeRoundedBox(pW, L.plankH, pD, 0.010, { segments: 2, smoothness: 2.5 }));
        const plank = makeMesh(`deck_plank_${i + 1}`, pGeo, matWood);
        plank.position.set(plankXs[i], -L.plankH * 0.5 + 0.004, (i % 2 === 0 ? 0.0 : 0.015));
        if (!isCenter) plank.rotation.y = (rand() - 0.5) * 0.026;
        animGroup.add(plank);
        pGeo.dispose();
        if (isCenter) centerPlank = markNamedPart(plank);
    }

    if (centerPlank) {
        const decalSize = Math.min(0.36, L.plankD * 0.36);
        mountSurfaceDecal('deck_rune_decal', centerPlank, matRuneDecal, [decalSize, decalSize], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }

    // Front & rear brass deck rails + 4 chunky corner clasps + rivets (strictly inside |x| <= 0.992)
    const trimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.platW - 0.032, 0.046, 0.052, 0.010, { segments: 1, smoothness: 2.5 }));
    const zTrim = L.plankD * 0.5 + 0.044;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'front' : 'rear';
        const trim = markNamedPart(makeMesh(`deck_brass_trim_${tag}`, trimGeo, matBrass));
        trim.position.set(0, -0.024, sgn * zTrim);
        animGroup.add(trim);
    }
    trimGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.062, 0.088, 0.012, { segments: 1, smoothness: 2.4 }));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, lodSeg(8, 6), lodSeg(6, 5));
    let rivetIdx = 1;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const clasp = makeMesh(`corner_clasp_${cTag}`, claspGeo, matBrass);
            clasp.position.set(sx * 0.91, -0.026, sz * (zTrim - 0.008));
            animGroup.add(clasp);

            const rivet = makeMesh(`deck_rivet_${rivetIdx++}`, rivetGeo, matBrass);
            rivet.position.set(sx * 0.91, 0.004, sz * (zTrim - 0.008));
            animGroup.add(rivet);
        }
    }
    claspGeo.dispose();
    rivetGeo.dispose();

    // 2. Billowing Vinyl Cloud Pillows & Belly Massing (strictly clamped inside |x| <= 0.990)
    const segW = lodSeg(14, 10);
    const segH = lodSeg(10, 7);
    const bellyGeo = makeSmoothBlob(0.46, {
        wSeg: lodSeg(16, 12), hSeg: lodSeg(12, 8), amp: 0.055, freq: 2.3,
        scaleX: 1.88, scaleY: L.cloudH / 0.46, scaleZ: (L.deckD * 0.88) / 0.92, seed: 17
    });
    const cloudBelly = markNamedPart(makeMesh('cloud_belly_core', bellyGeo, matCloudBelly));
    cloudBelly.position.set(0, -L.deckH - L.cloudH * 0.28, 0);
    animGroup.add(cloudBelly);
    bellyGeo.dispose();

    const rimPuffs = [
        // Front +Z billowing puffs
        { x: -0.66, y: -0.15, z: L.deckD * 0.43, r: 0.24, sx: 1.18, sy: 0.82, sz: 0.96, top: true, seed: 21 },
        { x: -0.22, y: -0.16, z: L.deckD * 0.47, r: 0.27, sx: 1.24, sy: 0.86, sz: 0.98, top: true, seed: 22 },
        { x: 0.26, y: -0.15, z: L.deckD * 0.46, r: 0.25, sx: 1.22, sy: 0.84, sz: 0.96, top: true, seed: 23 },
        { x: 0.68, y: -0.16, z: L.deckD * 0.42, r: 0.23, sx: 1.16, sy: 0.80, sz: 0.94, top: true, seed: 24 },
        // Rear -Z billowing puffs (4-view back_34 richness)
        { x: -0.64, y: -0.16, z: -L.deckD * 0.43, r: 0.25, sx: 1.20, sy: 0.84, sz: 0.95, top: true, seed: 25 },
        { x: -0.18, y: -0.15, z: -L.deckD * 0.47, r: 0.27, sx: 1.25, sy: 0.86, sz: 0.96, top: true, seed: 26 },
        { x: 0.30, y: -0.16, z: -L.deckD * 0.45, r: 0.24, sx: 1.18, sy: 0.82, sz: 0.94, top: true, seed: 27 },
        { x: 0.68, y: -0.16, z: -L.deckD * 0.41, r: 0.23, sx: 1.14, sy: 0.80, sz: 0.92, top: true, seed: 28 },
        // Lower belly cushion puffs
        { x: -0.52, y: -L.deckH - L.cloudH * 0.44, z: L.deckD * 0.18, r: 0.26, sx: 1.22, sy: 0.85, sz: 1.05, top: false, seed: 29 },
        { x: 0.48, y: -L.deckH - L.cloudH * 0.46, z: -L.deckD * 0.14, r: 0.27, sx: 1.24, sy: 0.88, sz: 1.06, top: false, seed: 30 }
    ];

    for (let i = 0; i < rimPuffs.length; i++) {
        const pf = rimPuffs[i];
        const maxHalfX = pf.r * pf.sx * 1.07;
        const clampedX = Math.max(-0.985 + maxHalfX, Math.min(0.985 - maxHalfX, pf.x));
        const pGeo = makeSmoothBlob(pf.r, {
            wSeg: segW, hSeg: segH, amp: 0.055, freq: 2.5,
            scaleX: pf.sx, scaleY: pf.sy, scaleZ: pf.sz, seed: pf.seed
        });
        const puff = makeMesh(`cloud_puff_${i + 1}`, pGeo, pf.top ? matCloudTop : matCloudBelly);
        puff.position.set(clampedX, pf.y, pf.z);
        puff.rotation.y = (rand() - 0.5) * 0.18;
        animGroup.add(puff);
        pGeo.dispose();
    }

    // 3. Underside Structural Variation (crystal_keel | rainbow_arch | bare_puff)
    const bellyBottomY = -L.deckH - L.cloudH * 0.68;
    if (undersideStyle === 'crystal_keel') {
        const collarPts = [
            [0.0, 0.08], [0.22, 0.08], [0.24, 0.03], [0.19, -0.02], [0.15, -0.06], [0.0, -0.06]
        ];
        const collarGeo = makeLatheProfile(collarPts, lodSeg(16, 10));
        const collar = markNamedPart(makeMesh('keel_brass_collar', collarGeo, matBrass));
        collar.position.set(0, bellyBottomY + 0.05, 0);
        animGroup.add(collar);
        collarGeo.dispose();

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, bellyBottomY - 0.10, 0], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.025, bobHz: 0.7 }
        }));

        const mainCryGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCrystal, 0)));
        mainCryGeo.scale(0.76, 1.55, 0.76);
        const mainCry = markNamedPart(makeMesh('levitation_crystal_core', mainCryGeo, matGlow, false));
        mainCry.position.set(0, -0.03, 0);
        corePivot.add(mainCry);
        mainCryGeo.dispose();

        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCrystal * 0.52, 0)));
        shardGeo.scale(0.68, 1.42, 0.68);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const shard = makeMesh(`levitation_crystal_shard_${i + 1}`, shardGeo, matGlow, false);
            shard.position.set(Math.cos(ang) * 0.13, 0.04, Math.sin(ang) * 0.13);
            shard.rotation.set(Math.sin(ang) * 0.28, ang, -Math.cos(ang) * 0.28);
            corePivot.add(shard);
        }
        shardGeo.dispose();

        const haloGeo = new THREE.TorusGeometry(L.rHalo, 0.018, lodSeg(8, 6), lodSeg(24, 16));
        haloGeo.rotateX(Math.PI * 0.5);
        const haloRing = markNamedPart(makeMesh('levitation_halo_ring', haloGeo, matBrass));
        haloRing.position.set(0, 0.02, 0);
        corePivot.add(haloRing);
        haloGeo.dispose();
    } else if (undersideStyle === 'rainbow_arch') {
        const rbMats = [matRb1, matRb2, matRb3];
        const rbGroup = markNamedPart(makeGroup('underside_rainbow_arch'));
        for (let b = 0; b < 3; b++) {
            const drop = 0.24 + b * 0.062;
            const spanX = 0.78 - b * 0.04;
            const pts = [];
            for (let s = 0; s <= 10; s++) {
                const u = s / 10;
                const ang = u * Math.PI;
                const px = -Math.cos(ang) * spanX;
                const py = bellyBottomY + 0.10 - Math.sin(ang) * drop;
                const pz = (b - 1) * 0.012;
                pts.push([px, py, pz]);
            }
            const rbGeo = makeTaperedTube(pts, 0.032, lodSeg(20, 12), lodSeg(8, 6), {
                profile: 'ribbon', aspect: 1.5, normalHint: [0, 0, 1]
            });
            const band = makeMesh(`rainbow_band_${b + 1}`, rbGeo, rbMats[b]);
            rbGroup.add(band);
            rbGeo.dispose();
        }
        animGroup.add(rbGroup);
    } else {
        const tuftSpecs = [
            [-0.28, bellyBottomY - 0.02, 0.10, 0.24],
            [0.26, bellyBottomY - 0.04, -0.08, 0.25],
            [0.0, bellyBottomY - 0.08, 0.02, 0.28]
        ];
        for (let i = 0; i < tuftSpecs.length; i++) {
            const [tx, ty, tz, tr] = tuftSpecs[i];
            const tGeo = makeSmoothBlob(tr, { wSeg: segW, hSeg: segH, amp: 0.06, freq: 2.6, scaleX: 1.25, scaleY: 0.85, scaleZ: 1.1, seed: 41 + i });
            const tuft = makeMesh(`cloud_belly_tuft_${i + 1}`, tGeo, matCloudBelly);
            tuft.position.set(tx, ty, tz);
            animGroup.add(tuft);
            tGeo.dispose();
        }
    }

    // 4. Tertiary Hero Asymmetry: Back-Edge Sky Guard Rail, Star-Lantern Post & Hanging Brass Wind Chimes
    if (hasSkyRailAndChimes) {
        const railZ = -zTrim + 0.008;
        const railGroup = markNamedPart(makeGroup('sky_guard_rail'));

        const balusterPts = [
            [0, 0], [0.038, 0], [0.038, 0.04], [0.022, 0.09], [0.030, 0.18],
            [0.020, 0.26], [0.034, 0.30], [0.034, L.railH], [0, L.railH]
        ];
        const balusterGeo = makeLatheProfile(balusterPts, lodSeg(10, 8));
        const balusterXs = [-0.18, 0.28, 0.74];
        for (let i = 0; i < balusterXs.length; i++) {
            const post = makeMesh(`rail_baluster_${i + 1}`, balusterGeo, matBrass);
            post.position.set(balusterXs[i], -0.02, railZ);
            railGroup.add(post);
        }
        balusterGeo.dispose();

        const topBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.52, 0.048, 0.058, 0.012, { segments: 2, smoothness: 2.5 }));
        const topBar = makeMesh('rail_top_handrail', topBarGeo, matWood);
        topBar.position.set(0.06, L.railH - 0.01, railZ);
        railGroup.add(topBar);
        topBarGeo.dispose();

        // Asymmetric back-left celestial star-lantern shepherd's post
        const postX = -0.68;
        const postPts = [
            [postX, -0.03, railZ],
            [postX, 0.38, railZ],
            [postX, 0.72, railZ],
            [postX + 0.04, 0.90, railZ + 0.06],
            [postX + 0.14, 0.94, railZ + 0.16],
            [postX + 0.19, 0.84, railZ + 0.22]
        ];
        const hookGeo = makeTaperedTube(postPts, [L.rPost, L.rPost * 0.92, L.rPost * 0.84, L.rPost * 0.74, L.rPost * 0.65, L.rPost * 0.56], lodSeg(18, 12), lodSeg(8, 6));
        const lanternPost = markNamedPart(makeMesh('sky_lantern_post', hookGeo, matBrass));
        railGroup.add(lanternPost);
        hookGeo.dispose();

        const postBaseGeo = makeLatheProfile([[0, 0], [0.068, 0], [0.062, 0.05], [0.042, 0.11], [0, 0.11]], lodSeg(12, 8));
        const postBase = makeMesh('sky_lantern_base', postBaseGeo, matBrass);
        postBase.position.set(postX, -0.02, railZ);
        railGroup.add(postBase);
        postBaseGeo.dispose();

        // Suspended star lantern assembly
        const lanX = postX + 0.19;
        const lanY = 0.71;
        const lanZ = railZ + 0.22;
        const lanCapGeo = makeLatheProfile([[0, 0.09], [0.088, 0.04], [0.094, 0.015], [0, 0.015]], lodSeg(10, 8));
        const lanCap = makeMesh('sky_lantern_cap', lanCapGeo, matBrass);
        lanCap.position.set(lanX, lanY + 0.055, lanZ);
        railGroup.add(lanCap);
        lanCapGeo.dispose();

        const lanFootGeo = makeLatheProfile([[0, -0.05], [0.045, -0.025], [0.078, 0.01], [0, 0.01]], lodSeg(10, 8));
        const lanFoot = makeMesh('sky_lantern_foot', lanFootGeo, matBrass);
        lanFoot.position.set(lanX, lanY - 0.075, lanZ);
        railGroup.add(lanFoot);
        lanFootGeo.dispose();

        const lanGlassGeo = makeRoundedBox(0.135, 0.145, 0.135, 0.028, { segments: 2, smoothness: 2.2 });
        const lanGlass = makeMesh('sky_lantern_glass', lanGlassGeo, matGlass, false);
        lanGlass.position.set(lanX, lanY, lanZ);
        railGroup.add(lanGlass);
        lanGlassGeo.dispose();

        const lanCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.052, 0));
        const lanCore = markNamedPart(makeMesh('sky_lantern_core', lanCoreGeo, matGlow, false));
        lanCore.position.set(lanX, lanY, lanZ);
        railGroup.add(lanCore);
        lanCoreGeo.dispose();

        animGroup.add(railGroup);

        // Front-right underside brass wind chimes (tethered into belly, zero floating)
        const chimeBarGeo = makeRoundedBox(0.26, 0.036, 0.036, 0.008, { segments: 1, smoothness: 2.5 });
        const chimeBar = markNamedPart(makeMesh('chime_anchor_bar', chimeBarGeo, matBrass));
        chimeBar.position.set(0.52, bellyBottomY + 0.12, L.deckD * 0.24);
        animGroup.add(chimeBar);
        chimeBarGeo.dispose();

        const chimeLens = [0.22, 0.30, 0.18];
        for (let c = 0; c < chimeLens.length; c++) {
            const cLen = chimeLens[c];
            const cGeo = new THREE.CylinderGeometry(0.014, 0.016, cLen, lodSeg(8, 6));
            const chime = makeMesh(`brass_wind_chime_${c + 1}`, cGeo, matBrass);
            chime.position.set(0.44 + c * 0.08, bellyBottomY + 0.12 - cLen * 0.5, L.deckD * 0.24);
            animGroup.add(chime);
            cGeo.dispose();
        }
    }

    // 5. Tiny Levitating Accent Cloudlets (marked allowFloat = true, strictly within |x| <= 0.85)
    const wispSpecs = [
        { x: -0.76, y: bellyBottomY - 0.14, z: L.deckD * 0.22, r: 0.085, seed: 51 },
        { x: 0.74, y: bellyBottomY - 0.18, z: -L.deckD * 0.18, r: 0.075, seed: 52 }
    ];
    for (let i = 0; i < wispSpecs.length; i++) {
        const ws = wispSpecs[i];
        const wGeo = makeSmoothBlob(ws.r, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.06, freq: 2.6, scaleX: 1.35, scaleY: 0.72, scaleZ: 1.0, seed: ws.seed });
        const wisp = makeMesh(`floating_cloud_wisp_${i + 1}`, wGeo, matCloudTop, false);
        wisp.position.set(ws.x, ws.y, ws.z);
        wisp.userData.allowFloat = true;
        animGroup.add(wisp);
        wGeo.dispose();
    }

    // Standard Modular 2m Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_platform'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_platform'] });
    addSocket('top_stack', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([deckSlab, deckCradle, cloudBelly], {
        name: 'col_platform_walkable', type: 'box', parentNode: animGroup, layer: 'terrain'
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