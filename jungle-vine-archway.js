// Asset: jungle_vine_archway | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Vinyl Chibi mossy ruin archway with spiraling jungle vines, cloud-puff foliage, blossoms, and asymmetric lantern & totem.
// Static diorama with 3 walk-through architecture colliders, 4 sockets, and night bioluminescence.

export const meta = {
    id: 'jungle_vine_archway',
    name: 'Jungle Vine Archway',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['walkthrough_arch', 'night_glow', 'equippable_sockets'],
    sceneTags: ['jungle', 'vine', 'archway', 'ruins', 'tropical', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_moss', options: ['emerald_moss', 'golden_ruin', 'twilight_orchid'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archSpan: { type: 'number', group: 'proportion', default: 3.2, min: 2.6, max: 4.0, step: 0.2 },
        vineDensity: { type: 'select', group: 'structure', default: 'lush', options: ['sparse', 'lush', 'overgrown'] },
        hasLanternAndTotem: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Emerald Jungle Arch',
            values: { colorway: 'emerald_moss', accentColor: '', archSpan: 3.2, vineDensity: 'lush', hasLanternAndTotem: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Sparse Trail Gate',
            values: { colorway: 'emerald_moss', accentColor: '', archSpan: 2.6, vineDensity: 'sparse', hasLanternAndTotem: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Overgrown Temple Arch',
            values: { colorway: 'golden_ruin', accentColor: '', archSpan: 4.0, vineDensity: 'overgrown', hasLanternAndTotem: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Bioluminescent Canopy',
            values: { colorway: 'twilight_orchid', accentColor: '#00E5FF', archSpan: 3.4, vineDensity: 'lush', hasLanternAndTotem: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sunlit Ruin Span',
            values: { colorway: 'golden_ruin', accentColor: '#FF9E2C', archSpan: 3.6, vineDensity: 'overgrown', hasLanternAndTotem: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['mossy_jungle_totem', 'tropical_ruin_brazier', 'ancient_vine_bridge', 'jade_temple_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeTaperedTube,
        makeLoftSurface, makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_moss', 'golden_ruin', 'twilight_orchid'], 'emerald_moss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archSpan = clamp(options.archSpan, 2.6, 4.0, 3.2);
    const vineDensity = pick(options.vineDensity, ['sparse', 'lush', 'overgrown'], 'lush');
    const hasLanternAndTotem = options.hasLanternAndTotem !== undefined ? Boolean(options.hasLanternAndTotem) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archSpan, vineDensity, hasLanternAndTotem, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_moss: {
            stone: '#7E8782', stoneDark: '#59635E', earth: '#6A533B', vine: '#6E4A2B',
            foliage: '#3D8C46', foliageBright: '#66B84E', blossom: '#FF6B7A',
            brass: '#D4A24C', glow: '#FF9E2C', motifBg: '#4C5651'
        },
        golden_ruin: {
            stone: '#B69D76', stoneDark: '#87704F', earth: '#7A5B3A', vine: '#5E4124',
            foliage: '#468A3E', foliageBright: '#7CC04B', blossom: '#FF8A3D',
            brass: '#DFB153', glow: '#FFB838', motifBg: '#6B563A'
        },
        twilight_orchid: {
            stone: '#6B7482', stoneDark: '#48505E', earth: '#4E4652', vine: '#523B38',
            foliage: '#2B6E5C', foliageBright: '#49A386', blossom: '#D65DB1',
            brass: '#C99B58', glow: '#00E5FF', motifBg: '#3D4452'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_moss;
    const glowHex = resolveHex(accentColor, pal.glow);

    const pillarWVal = 0.82 * S;
    const pillarDVal = 0.92 * S;
    const pillarHVal = 2.35 * S;
    const moundWVal = 1.56 * S;
    const moundHVal = 0.28 * S;
    const moundDVal = 1.66 * S;
    const plinthHVal = 0.26 * S;
    const capHVal = 0.28 * S;
    const halfCenterXVal = (archSpan * 0.5 + 0.41) * S;
    const pillarBotYVal = moundHVal + plinthHVal - 0.06 * S;
    const archBaseYVal = pillarBotYVal + pillarHVal + capHVal - 0.12 * S;
    const archRyVal = Math.max(1.18, archSpan * 0.44) * S;
    const archThickVal = 0.46 * S;
    const archDepthVal = 0.78 * S;

    const L = strictLayout({
        S,
        clearSpan: archSpan * S,
        halfCenterX: halfCenterXVal,
        moundW: moundWVal,
        moundH: moundHVal,
        moundD: moundDVal,
        plinthW: 1.06 * S,
        plinthH: plinthHVal,
        plinthD: 1.14 * S,
        pillarW: pillarWVal,
        pillarH: pillarHVal,
        pillarD: pillarDVal,
        pillarBotY: pillarBotYVal,
        capW: 1.04 * S,
        capH: capHVal,
        capD: 1.12 * S,
        archBaseY: archBaseYVal,
        archRx: halfCenterXVal,
        archRy: archRyVal,
        archThick: archThickVal,
        archDepth: archDepthVal,
        archTopY: archBaseYVal + archRyVal + archThickVal * 0.5,
        isLush: vineDensity !== 'sparse',
        isOvergrown: vineDensity === 'overgrown',
        hasLanternAndTotem
    });

    const matStone = makeMat('mat_arch_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStoneDark = makeMat('mat_arch_stone_dark', 'secondary_trim', {
        color: pal.stoneDark, roughness: 0.84, metalness: 0.03, microKind: 'stone'
    });
    const matEarth = makeMat('mat_arch_earth', 'primary_surface', {
        color: pal.earth, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matVine = makeMat('mat_arch_vine', 'wood_natural', {
        color: pal.vine, roughness: 0.74, metalness: 0.02, microKind: 'bark'
    });
    const matFoliage = makeMat('mat_arch_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.54, metalness: 0.02
    });
    const matFoliageBright = makeMat('mat_arch_foliage_bright', 'cloth_accent', {
        color: pal.foliageBright, roughness: 0.46, metalness: 0.03
    });
    const matBlossom = makeMat('mat_arch_blossom', 'cloth_accent', {
        color: pal.blossom, roughness: 0.42, metalness: 0.04
    });
    const matBrass = makeMat('mat_arch_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_arch_biolum', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_moss;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arch_stone) matByName.mat_arch_stone.color.set(p.stone);
        if (matByName.mat_arch_stone_dark) matByName.mat_arch_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_arch_earth) matByName.mat_arch_earth.color.set(p.earth);
        if (matByName.mat_arch_vine) matByName.mat_arch_vine.color.set(p.vine);
        if (matByName.mat_arch_foliage) matByName.mat_arch_foliage.color.set(p.foliage);
        if (matByName.mat_arch_foliage_bright) matByName.mat_arch_foliage_bright.color.set(p.foliageBright);
        if (matByName.mat_arch_blossom) matByName.mat_arch_blossom.color.set(p.blossom);
        if (matByName.mat_arch_brass) matByName.mat_arch_brass.color.set(p.brass);
        if (matByName.mat_arch_biolum) {
            matByName.mat_arch_biolum.color.set(g);
            setDayEmissive(matByName.mat_arch_biolum, g, 0.22);
            setNightEmissive(matByName.mat_arch_biolum, g, 1.55);
        }
    });

    const motifMat = makeCanvasDecal('mat_arch_keystone_motif', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: pal.motifBg, primaryColor: '#E5C168', accentColor: pal.foliageBright
        });
    }, { width: 512, height: 512, roughness: 0.56, metalness: 0.14 });

    // --- 1. Flanking Earth Mounds, Stone Plinths, Tapered Pillars & Capitals ---
    const moundGeo = makeRoundedBox(L.moundW, L.moundH, L.moundD, 0.11 * S, 2, 2.35, 0.90);
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.45, 0.94));
    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH, L.pillarD, 0.06 * S, 2, 2.45, 0.88));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capD, 0.06 * S, 2, 2.45, 1.10));
    const bandGeo = makeRoundedBox(L.pillarW * 1.04, 0.16 * S, L.pillarD * 1.04, 0.04 * S, 2, 2.5);

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.halfCenterX;

        const mound = markNamedPart(makeMesh(`arch_mound_${side}`, moundGeo, matEarth));
        mound.position.set(px, L.moundH * 0.5, 0);
        animGroup.add(mound);

        const plinth = markNamedPart(makeMesh(`arch_plinth_${side}`, plinthGeo, matStoneDark));
        plinth.position.set(px, L.moundH + L.plinthH * 0.5 - 0.03 * S, 0);
        animGroup.add(plinth);

        const shaft = markNamedPart(makeMesh(`arch_pillar_${side}`, shaftGeo, matStone));
        shaft.position.set(px, L.pillarBotY + L.pillarH * 0.5, 0);
        animGroup.add(shaft);

        const midBandY = L.pillarBotY + L.pillarH * 0.48;
        const band = makeMesh(`arch_band_${side}`, bandGeo, matStoneDark);
        band.position.set(px, midBandY, 0);
        band.scale.set(0.95, 1.0, 0.95);
        animGroup.add(band);

        // Protruding carved ashlar quoins on front & back for 4-view polish
        const quoinGeo = makeRoundedBox(0.32 * S, 0.24 * S, 0.14 * S, 0.03 * S, 1, 2.5);
        for (const [qi, qyFrac, qxOff, qzSgn] of [
            [1, 0.24, sgn * 0.24 * S, 1],
            [2, 0.72, -sgn * 0.20 * S, 1],
            [3, 0.32, -sgn * 0.22 * S, -1],
            [4, 0.76, sgn * 0.22 * S, -1]
        ]) {
            const qY = L.pillarBotY + L.pillarH * qyFrac;
            const taperAtY = 1 - 0.12 * qyFrac;
            const q = makeMesh(`arch_quoin_${side}_${qi}`, quoinGeo, matStoneDark);
            q.position.set(px + qxOff, qY, qzSgn * (L.pillarD * 0.5 * taperAtY + 0.02 * S));
            q.rotation.z = (rand() - 0.5) * 0.05;
            animGroup.add(q);
        }
        quoinGeo.dispose();

        const cap = markNamedPart(makeMesh(`arch_capital_${side}`, capGeo, matStoneDark));
        cap.position.set(px, L.pillarBotY + L.pillarH + L.capH * 0.5 - 0.04 * S, 0);
        animGroup.add(cap);
    }
    moundGeo.dispose(); plinthGeo.dispose(); shaftGeo.dispose(); capGeo.dispose(); bandGeo.dispose();

    // Central stepping flagstones (flush-grounded, stepped heights to prevent coplanar overlap)
    const flagDefs = [
        { name: 'walk_flagstone_1', x: -0.32 * S, z: 0.46 * S, w: 0.92 * S, h: 0.08 * S, d: 0.62 * S, ry: 0.08 },
        { name: 'walk_flagstone_2', x: 0.28 * S, z: -0.04 * S, w: 1.04 * S, h: 0.09 * S, d: 0.68 * S, ry: -0.06 },
        { name: 'walk_flagstone_3', x: -0.18 * S, z: -0.56 * S, w: 0.86 * S, h: 0.075 * S, d: 0.56 * S, ry: 0.11 }
    ];
    for (const fd of flagDefs) {
        const fGeo = makeRoundedBox(fd.w, fd.h, fd.d, 0.03 * S, 2, 2.35);
        const fMesh = makeMesh(fd.name, fGeo, matStone);
        fMesh.position.set(fd.x, fd.h * 0.5, fd.z);
        fMesh.rotation.y = fd.ry;
        animGroup.add(fMesh);
    }

    // --- 2. Sculpted Stone Arch Vault, Chunky Voussoirs & Carved Keystone ---
    const archPath = [];
    const archSamples = 18;
    for (let i = 0; i <= archSamples; i++) {
        const u = -0.04 + (i / archSamples) * 1.08;
        const ang = u * Math.PI;
        archPath.push([Math.cos(ang) * L.archRx, L.archBaseY + Math.sin(ang) * L.archRy, 0]);
    }
    const archProfile = [
        [-0.78, -1.0], [0.78, -1.0], [1.0, -0.78], [1.0, 0.78],
        [0.78, 1.0], [-0.78, 1.0], [-1.0, 0.78], [-1.0, -0.78]
    ];
    const archVaultGeo = bakeConvexEdgeHighlight(makeLoftSurface(archPath, [
        { t: 0, profile: archProfile, scaleX: L.archThick * 0.50, scaleY: L.archDepth * 0.50 },
        { t: 0.5, profile: archProfile, scaleX: L.archThick * 0.54, scaleY: L.archDepth * 0.52 },
        { t: 1, profile: archProfile, scaleX: L.archThick * 0.50, scaleY: L.archDepth * 0.50 }
    ], { tubularSeg: 24, radialSeg: 8, binormalHint: [0, 0, 1], smoothCapNormals: false }));
    const archVault = markNamedPart(makeMesh('arch_stone_vault', archVaultGeo, matStone));
    animGroup.add(archVault);

    // 7 chunky beveled voussoir stones along the arch ring (index 3 = hero keystone)
    let keystoneMesh = null;
    const voussoirCount = 7;
    for (let i = 0; i < voussoirCount; i++) {
        const isKey = i === 3;
        const ang = (0.14 + (i / (voussoirCount - 1)) * 0.72) * Math.PI;
        const vx = Math.cos(ang) * L.archRx;
        const vy = L.archBaseY + Math.sin(ang) * L.archRy;
        const vw = (isKey ? 0.56 : 0.36) * S;
        const vh = (isKey ? L.archThick * 1.38 : L.archThick * 1.16);
        const vd = L.archDepth + (isKey ? 0.14 : 0.08) * S;
        const vGeo = bakeConvexEdgeHighlight(makeRoundedBox(vw, vh, vd, 0.045 * S, 2, 2.45, isKey ? 1.14 : 1.04));
        const vMesh = makeMesh(isKey ? 'arch_keystone' : `arch_voussoir_${i + 1}`, vGeo, isKey ? matStoneDark : matStone);
        vMesh.position.set(vx, vy + (isKey ? 0.04 * S : 0), 0);
        vMesh.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(vMesh);
        if (isKey) keystoneMesh = markNamedPart(vMesh);
    }

    if (keystoneMesh) {
        mountSurfaceDecal('keystone_motif_front', keystoneMesh, motifMat, [0.36 * S, 0.42 * S], {
            face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
        });
        mountSurfaceDecal('keystone_motif_back', keystoneMesh, motifMat, [0.36 * S, 0.42 * S], {
            face: '-z', surfaceOffset: 0.006 * S, parent: animGroup
        });

        const gemGeo = makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.85, scaleY: 1.25, scaleZ: 0.55 });
        for (const zs of [-1, 1]) {
            const gem = makeMesh(`keystone_rune_gem_${zs > 0 ? 'f' : 'b'}`, gemGeo, matGlow, false);
            gem.position.set(0, L.archBaseY + L.archRy + 0.04 * S, zs * (L.archDepth * 0.5 + 0.095 * S));
            animGroup.add(gem);
        }
        gemGeo.dispose();
    }

    // --- 3. Spiraling Gnarled Jungle Vines Wrapping Both Pillars & Arch Crown ---
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.halfCenterX;
        const rVineBase = 0.115 * S;
        const vinePts = [];
        const vineRads = [];

        // Root flare gripping earth mound
        vinePts.push([px + sgn * 0.52 * S, 0.04 * S, 0.42 * S]);
        vineRads.push(rVineBase * 1.35);

        // Spiral tightly around tapered pillar outer surface
        const spiralSteps = 12;
        for (let k = 0; k <= spiralSteps; k++) {
            const u = k / spiralSteps;
            const y = L.pillarBotY - 0.06 * S + u * (L.pillarH + L.capH * 0.7);
            const taperAtY = 1 - 0.12 * Math.min(1, u);
            const hx = L.pillarW * 0.5 * taperAtY;
            const hz = L.pillarD * 0.5 * taperAtY;
            const theta = (sgn > 0 ? 0.35 : Math.PI - 0.35) + sgn * u * Math.PI * 1.95;
            const cornerBoost = 1 + 0.12 * Math.abs(Math.sin(2 * theta));
            const rLocal = rVineBase * (1.0 - 0.25 * u);
            const vx = px + Math.cos(theta) * (hx * cornerBoost + rLocal * 0.52);
            const vz = Math.sin(theta) * (hz * cornerBoost + rLocal * 0.52);
            vinePts.push([vx, y, vz]);
            vineRads.push(rLocal);
        }

        // Continue climbing and weaving over the stone arch vault
        const archVineSteps = 8;
        for (let k = 1; k <= archVineSteps; k++) {
            const v = k / archVineSteps;
            const ang = sgn > 0 ? v * Math.PI * 0.58 : Math.PI - v * Math.PI * 0.58;
            const radOut = L.archThick * 0.54 + 0.04 * S;
            const vx = Math.cos(ang) * (L.archRx + radOut * 0.55);
            const vy = L.archBaseY + Math.sin(ang) * (L.archRy + radOut * 0.72);
            const vz = Math.sin(v * Math.PI * 2.0 + (sgn > 0 ? 0 : Math.PI)) * (L.archDepth * 0.44);
            vinePts.push([vx, vy, vz]);
            vineRads.push(rVineBase * (0.72 - 0.36 * v));
        }

        const vineGeo = makeTaperedTube(vinePts, vineRads, 24, 8);
        const vineMesh = markNamedPart(makeMesh(`jungle_vine_main_${side}`, vineGeo, matVine));
        animGroup.add(vineMesh);

        // Secondary climbing vine & hanging lianas when lush or overgrown
        if (L.isLush) {
            const secPts = [];
            const secRads = [];
            for (let k = 0; k <= 10; k++) {
                const u = k / 10;
                const y = L.pillarBotY + 0.08 * S + u * (L.pillarH * 0.96);
                const taperAtY = 1 - 0.12 * u;
                const theta = (sgn > 0 ? Math.PI + 0.4 : -0.4) - sgn * u * Math.PI * 1.45;
                const cornerBoost = 1 + 0.12 * Math.abs(Math.sin(2 * theta));
                const rSec = 0.062 * S * (1.0 - 0.32 * u);
                secPts.push([
                    px + Math.cos(theta) * (L.pillarW * 0.5 * taperAtY * cornerBoost + rSec * 0.5),
                    y,
                    Math.sin(theta) * (L.pillarD * 0.5 * taperAtY * cornerBoost + rSec * 0.5)
                ]);
                secRads.push(rSec);
            }
            const secGeo = makeTaperedTube(secPts, secRads, 16, 7);
            animGroup.add(makeMesh(`jungle_vine_secondary_${side}`, secGeo, matVine));

            // Hanging liana tendrils on outer arch shoulder (clear of walk-through center)
            const lianaAng = sgn > 0 ? 0.22 * Math.PI : 0.78 * Math.PI;
            const lx0 = Math.cos(lianaAng) * (L.archRx - 0.12 * S);
            const ly0 = L.archBaseY + Math.sin(lianaAng) * (L.archRy - 0.08 * S);
            const lianaLen = (L.isOvergrown ? 0.92 : 0.64) * S;
            for (const zs of [-1, 1]) {
                const lz = zs * (L.archDepth * 0.40);
                const lPts = [
                    [lx0, ly0 + 0.06 * S, lz],
                    [lx0 - sgn * 0.04 * S, ly0 - lianaLen * 0.35, lz + zs * 0.05 * S],
                    [lx0 + sgn * 0.03 * S, ly0 - lianaLen * 0.72, lz + zs * 0.03 * S],
                    [lx0, ly0 - lianaLen, lz + zs * 0.06 * S]
                ];
                const lGeo = makeTaperedTube(lPts, [0.036 * S, 0.028 * S, 0.022 * S, 0.014 * S], 10, 6);
                animGroup.add(makeMesh(`arch_liana_${side}_${zs > 0 ? 'f' : 'b'}`, lGeo, matVine));
            }
        }

        // Extra aerial root buttress & canopy vine drape in overgrown mode
        if (L.isOvergrown) {
            const rootPts = [
                [px + sgn * 0.24 * S, L.pillarBotY + 0.85 * S, -0.34 * S],
                [px + sgn * 0.44 * S, L.pillarBotY + 0.32 * S, -0.48 * S],
                [px + sgn * 0.56 * S, 0.06 * S, -0.54 * S]
            ];
            const rootGeo = makeTaperedTube(rootPts, [0.065 * S, 0.085 * S, 0.105 * S], 10, 7);
            animGroup.add(makeMesh(`arch_aerial_root_${side}`, rootGeo, matVine));
        }
    }

    // --- 4. Cloud-Puff Vinyl Foliage Canopies, Moss Cushions & Tropical Blossoms ---
    const crownPuffs = [
        { name: 'canopy_puff_apex_c', x: 0.12 * S, y: L.archTopY + 0.14 * S, z: 0.06 * S, r: 0.44 * S, sx: 1.45, sy: 0.72, sz: 1.15, bright: false },
        { name: 'canopy_puff_apex_l', x: 0.68 * S, y: L.archTopY - 0.02 * S, z: -0.08 * S, r: 0.38 * S, sx: 1.32, sy: 0.76, sz: 1.10, bright: true },
        { name: 'canopy_puff_apex_r', x: -0.62 * S, y: L.archTopY - 0.04 * S, z: 0.10 * S, r: 0.36 * S, sx: 1.28, sy: 0.74, sz: 1.08, bright: false },
        { name: 'canopy_puff_shoulder_l', x: L.archRx * 0.74, y: L.archBaseY + L.archRy * 0.76, z: 0.16 * S, r: 0.34 * S, sx: 1.20, sy: 0.78, sz: 1.05, bright: false },
        { name: 'canopy_puff_shoulder_r', x: -L.archRx * 0.72, y: L.archBaseY + L.archRy * 0.78, z: -0.14 * S, r: 0.35 * S, sx: 1.22, sy: 0.76, sz: 1.08, bright: true }
    ];
    if (L.isLush) {
        crownPuffs.push(
            { name: 'canopy_puff_cap_l', x: L.halfCenterX + 0.24 * S, y: L.archBaseY + 0.12 * S, z: 0.26 * S, r: 0.30 * S, sx: 1.18, sy: 0.74, sz: 1.12, bright: true },
            { name: 'canopy_puff_cap_r', x: -L.halfCenterX - 0.22 * S, y: L.archBaseY + 0.10 * S, z: -0.24 * S, r: 0.31 * S, sx: 1.22, sy: 0.72, sz: 1.10, bright: false }
        );
    }
    if (L.isOvergrown) {
        crownPuffs.push(
            { name: 'canopy_puff_over_l', x: L.archRx * 0.42, y: L.archTopY + 0.20 * S, z: -0.22 * S, r: 0.36 * S, sx: 1.25, sy: 0.78, sz: 1.06, bright: true },
            { name: 'canopy_puff_over_r', x: -L.archRx * 0.44, y: L.archTopY + 0.16 * S, z: 0.24 * S, r: 0.34 * S, sx: 1.20, sy: 0.76, sz: 1.04, bright: false },
            { name: 'canopy_puff_mid_l', x: L.halfCenterX + 0.34 * S, y: L.pillarBotY + L.pillarH * 0.56, z: -0.28 * S, r: 0.26 * S, sx: 1.15, sy: 0.80, sz: 1.08, bright: false },
            { name: 'canopy_puff_mid_r', x: -L.halfCenterX - 0.34 * S, y: L.pillarBotY + L.pillarH * 0.62, z: 0.28 * S, r: 0.27 * S, sx: 1.18, sy: 0.78, sz: 1.06, bright: true }
        );
    }
    for (let i = 0; i < crownPuffs.length; i++) {
        const cp = crownPuffs[i];
        const bGeo = makeSmoothBlob(cp.r, { wSeg: 10, hSeg: 8, amp: 0.13, scaleX: cp.sx, scaleY: cp.sy, scaleZ: cp.sz, seed: 101 + i * 17 });
        const bMesh = makeMesh(cp.name, bGeo, cp.bright ? matFoliageBright : matFoliage);
        bMesh.position.set(cp.x, cp.y, cp.z);
        bMesh.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI, (rand() - 0.5) * 0.14);
        if (i === 0) markNamedPart(bMesh);
        animGroup.add(bMesh);
    }

    // Grounded base foliage shrubs & mossy boulders strictly clamped inside left/right earth mounds
    const shrubGeo = makeSmoothBlob(0.28 * S, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.28, scaleY: 0.78, scaleZ: 1.12 });
    const rockGeo = makeSmoothBlob(0.22 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.30, scaleY: 0.76, scaleZ: 1.10 });
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.halfCenterX;

        const shrubF = makeMesh(`base_shrub_front_${side}`, shrubGeo, matFoliage);
        shrubF.position.set(px + sgn * 0.34 * S, L.moundH + 0.12 * S, 0.44 * S);
        animGroup.add(shrubF);

        const shrubB = makeMesh(`base_shrub_back_${side}`, shrubGeo, matFoliageBright);
        shrubB.position.set(px - sgn * 0.26 * S, L.moundH + 0.11 * S, -0.46 * S);
        shrubB.scale.set(0.88, 0.92, 0.90);
        animGroup.add(shrubB);

        const rock = makeMesh(`base_moss_rock_${side}`, rockGeo, matStoneDark);
        rock.position.set(px + sgn * 0.40 * S, L.moundH + 0.08 * S, -0.34 * S);
        rock.rotation.y = sgn * 0.6;
        animGroup.add(rock);
    }
    shrubGeo.dispose(); rockGeo.dispose();

    // Tropical vinyl blossoms tucked into foliage puffs
    if (L.isLush) {
        const blossomSpots = [
            [0.54 * S, L.archTopY + 0.08 * S, 0.34 * S],
            [-0.48 * S, L.archTopY + 0.04 * S, -0.32 * S],
            [L.archRx * 0.78, L.archBaseY + L.archRy * 0.68, 0.36 * S],
            [-L.archRx * 0.76, L.archBaseY + L.archRy * 0.70, 0.34 * S]
        ];
        if (L.isOvergrown) {
            blossomSpots.push(
                [0.08 * S, L.archTopY + 0.32 * S, 0.24 * S],
                [-L.halfCenterX - 0.30 * S, L.pillarBotY + L.pillarH * 0.64, 0.42 * S]
            );
        }
        const petalGeo = makeSmoothBlob(0.082 * S, { wSeg: 7, hSeg: 6, amp: 0.06, scaleX: 1.35, scaleY: 0.55, scaleZ: 1.05 });
        const stamenGeo = makeSmoothBlob(0.048 * S, { wSeg: 7, hSeg: 6, amp: 0.04 });
        for (let bi = 0; bi < blossomSpots.length; bi++) {
            const [bx, by, bz] = blossomSpots[bi];
            const fGrp = new THREE.Group();
            fGrp.name = `tropical_blossom_${bi + 1}`;
            fGrp.position.set(bx, by, bz);
            fGrp.rotation.set(bz > 0 ? 0.42 : -0.42, bi * 0.7, (rand() - 0.5) * 0.3);
            for (let p = 0; p < 5; p++) {
                const pa = (p / 5) * Math.PI * 2;
                const pet = makeMesh(`blossom_${bi + 1}_p${p + 1}`, petalGeo, matBlossom, false);
                pet.position.set(Math.cos(pa) * 0.075 * S, 0, Math.sin(pa) * 0.075 * S);
                pet.rotation.y = -pa;
                fGrp.add(pet);
            }
            const stam = makeMesh(`blossom_${bi + 1}_core`, stamenGeo, matBrass, false);
            stam.position.set(0, 0.025 * S, 0);
            fGrp.add(stam);
            animGroup.add(fGrp);
        }
        petalGeo.dispose(); stamenGeo.dispose();
    }

    // --- 5. Hero Asymmetry: Hanging Jungle Lantern (+X) & Carved Side Totem + Glowing Mushrooms (-X) ---
    if (L.hasLanternAndTotem) {
        // Left-side (+X) gnarled branch hook + brass jungle lantern hanging safely near inner shoulder
        const hookStartX = L.halfCenterX - L.pillarW * 0.24;
        const hookTipX = L.halfCenterX - L.pillarW * 0.5 - 0.34 * S;
        const hookY = L.archBaseY - 0.06 * S;
        const hookZ = 0.28 * S;
        const hookGeo = makeTaperedTube([
            [hookStartX + 0.14 * S, hookY - 0.04 * S, hookZ - 0.16 * S],
            [(hookStartX + hookTipX) * 0.5, hookY + 0.10 * S, hookZ],
            [hookTipX, hookY + 0.02 * S, hookZ + 0.04 * S]
        ], [0.075 * S, 0.056 * S, 0.042 * S], 12, 7);
        animGroup.add(makeMesh('lantern_vine_bracket', hookGeo, matVine));

        const lanCenterY = hookY - 0.48 * S;
        const lanZ = hookZ + 0.04 * S;
        // Twin iron chains bridging bracket tip to lantern cap
        for (const dz of [-0.03 * S, 0.03 * S]) {
            makeStrutBetween(
                `lantern_chain_${dz > 0 ? 'f' : 'b'}`,
                [hookTipX, hookY + 0.02 * S, lanZ + dz],
                [hookTipX, lanCenterY + 0.22 * S, lanZ + dz],
                0.014 * S, matBrass, { parent: animGroup, embed: 0.02 * S }
            );
        }

        const lanCapGeo = makeLatheProfile([
            [0, 0.24 * S], [0.06 * S, 0.22 * S], [0.18 * S, 0.14 * S], [0.21 * S, 0.11 * S], [0, 0.11 * S]
        ], 8);
        const lanCap = markNamedPart(makeMesh('arch_lantern_cap', lanCapGeo, matBrass));
        lanCap.position.set(hookTipX, lanCenterY, lanZ);
        animGroup.add(lanCap);

        const lanBaseGeo = makeLatheProfile([
            [0, -0.18 * S], [0.16 * S, -0.14 * S], [0.19 * S, -0.11 * S], [0, -0.11 * S]
        ], 8);
        const lanBase = makeMesh('arch_lantern_base', lanBaseGeo, matBrass);
        lanBase.position.set(hookTipX, lanCenterY, lanZ);
        animGroup.add(lanBase);

        const lanCoreGeo = makeLatheProfile([
            [0, -0.12 * S], [0.11 * S, -0.10 * S], [0.135 * S, 0], [0.11 * S, 0.10 * S], [0, 0.12 * S]
        ], 10);
        const lanCore = markNamedPart(makeMesh('arch_lantern_core', lanCoreGeo, matGlow, false));
        lanCore.position.set(hookTipX, lanCenterY, lanZ);
        animGroup.add(lanCore);

        for (let r = 0; r < 4; r++) {
            const ra = (r / 4) * Math.PI * 2 + Math.PI * 0.25;
            const rx = hookTipX + Math.cos(ra) * 0.155 * S;
            const rz = lanZ + Math.sin(ra) * 0.155 * S;
            makeStrutBetween(
                `lantern_cage_bar_${r + 1}`,
                [rx, lanCenterY - 0.13 * S, rz],
                [rx, lanCenterY + 0.13 * S, rz],
                0.015 * S, matBrass, { parent: animGroup, embed: 0.02 * S }
            );
        }

        // Right-side (-X) carved stone jungle totem + 3 glowing mushrooms clamped inside mound footprint
        const totX = -L.halfCenterX - 0.36 * S;
        const totZ = 0.36 * S;
        const totH = 0.86 * S;
        const totem = markNamedPart(makeMesh('jungle_side_totem', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, totH, 0.32 * S, 0.045 * S, 2, 2.45, 0.86)), matStone));
        totem.position.set(totX, L.moundH + totH * 0.5 - 0.04 * S, totZ);
        totem.rotation.set(-0.03, 0.28, 0.05);
        animGroup.add(totem);

        const totBrow = makeMesh('totem_brow_crest', makeRoundedBox(0.36 * S, 0.11 * S, 0.14 * S, 0.025 * S, 1, 2.5), matStoneDark);
        totBrow.position.set(totX + 0.02 * S, L.moundH + totH * 0.72, totZ + 0.12 * S);
        totBrow.rotation.set(-0.03, 0.28, 0.05);
        animGroup.add(totBrow);

        const eyeGeo = makeSmoothBlob(0.034 * S, { wSeg: 7, hSeg: 6, amp: 0.04 });
        for (const ex of [-0.065 * S, 0.065 * S]) {
            const eye = makeMesh(`totem_eye_${ex > 0 ? 'l' : 'r'}`, eyeGeo, matGlow, false);
            eye.position.set(totX + ex * Math.cos(0.28) + 0.14 * S * Math.sin(0.28), L.moundH + totH * 0.60, totZ - ex * Math.sin(0.28) + 0.14 * S * Math.cos(0.28));
            animGroup.add(eye);
        }
        eyeGeo.dispose();

        // 3 plump bioluminescent mushrooms seated on the right mound beside the totem
        const mushDefs = [
            { dx: 0.34 * S, dz: 0.22 * S, h: 0.24 * S, rCap: 0.11 * S },
            { dx: 0.46 * S, dz: 0.08 * S, h: 0.17 * S, rCap: 0.082 * S },
            { dx: 0.22 * S, dz: 0.32 * S, h: 0.14 * S, rCap: 0.068 * S }
        ];
        for (let mi = 0; mi < mushDefs.length; mi++) {
            const md = mushDefs[mi];
            const mx = totX + md.dx;
            const mz = totZ + md.dz;
            const mBaseY = L.moundH - 0.03 * S;
            const stemGeo = makeTaperedTube([
                [mx, mBaseY, mz],
                [mx + 0.02 * S, mBaseY + md.h * 0.55, mz + 0.015 * S],
                [mx + 0.01 * S, mBaseY + md.h, mz]
            ], [md.rCap * 0.34, md.rCap * 0.26, md.rCap * 0.22], 8, 6);
            animGroup.add(makeMesh(`glow_mushroom_stem_${mi + 1}`, stemGeo, matStone));

            const capMGeo = makeLatheProfile([
                [0, -0.01 * S],
                [md.rCap * 0.96, 0],
                [md.rCap, md.rCap * 0.28],
                [md.rCap * 0.72, md.rCap * 0.64],
                [0, md.rCap * 0.80]
            ], 10);
            const capM = makeMesh(`glow_mushroom_cap_${mi + 1}`, capMGeo, matGlow, false);
            capM.position.set(mx + 0.01 * S, mBaseY + md.h - 0.015 * S, mz);
            animGroup.add(capM);
        }
    }

    // --- 6. Standard Sockets & 3 Walkthrough Colliders ---
    addSocket('front_entry', animGroup, [0, 0.09 * S, L.moundD * 0.5 + 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.archTopY + 0.26 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('snap_left', animGroup, [L.halfCenterX + L.moundW * 0.5, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [-(L.halfCenterX + L.moundW * 0.5), 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });

    // 3 analytical colliders leaving the central archway passage open for walk-through gameplay
    const colPillarH = L.archBaseY + 0.12 * S;
    addCollider({
        name: 'col_arch_pillar_l', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [L.halfCenterX, colPillarH * 0.5, 0],
        halfExtents: [L.moundW * 0.5, colPillarH * 0.5, L.moundD * 0.5]
    });
    addCollider({
        name: 'col_arch_pillar_r', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [-L.halfCenterX, colPillarH * 0.5, 0],
        halfExtents: [L.moundW * 0.5, colPillarH * 0.5, L.moundD * 0.5]
    });
    const lintelH = L.archTopY - L.archBaseY + 0.36 * S;
    addCollider({
        name: 'col_arch_crown', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, L.archBaseY + lintelH * 0.5, 0],
        halfExtents: [L.halfCenterX + L.pillarW * 0.5, lintelH * 0.5, L.archDepth * 0.56]
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}