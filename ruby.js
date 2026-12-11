// Asset: ruby | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase | Pivot: bottom-center
// Faceted octagonal crown ruby with inner fire core, velvet stone plinth, filigree claws & orbiting halo

export const meta = {
    id: 'ruby',
    name: 'Faceted Crown Ruby',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'treasure_gem'],
    sceneTags: ['ruby', 'gem', 'gemstone', 'crystal', 'loot', 'pickup', 'treasure', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gemHeight: { type: 'number', group: 'proportion', default: 0.34, min: 0.24, max: 0.44, step: 0.04 },
        hasFiligreeCradle: { type: 'boolean', group: 'structure', default: true },
        hasHaloRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Crown Ruby',
            values: { rarity: 'legendary', accentColor: '', gemHeight: 0.34, hasFiligreeCradle: true, hasHaloRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Raw Cut Shard',
            values: { rarity: 'rare', accentColor: '', gemHeight: 0.24, hasFiligreeCradle: false, hasHaloRing: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Imperial Relic Ruby',
            values: { rarity: 'legendary', accentColor: '', gemHeight: 0.44, hasFiligreeCradle: true, hasHaloRing: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Crimson Night Heart',
            values: { rarity: 'epic', accentColor: '#FF2A5F', gemHeight: 0.36, hasFiligreeCradle: true, hasHaloRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Floating Halo Gem',
            values: { rarity: 'epic', accentColor: '#E11D48', gemHeight: 0.38, hasFiligreeCradle: false, hasHaloRing: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['emerald_gem', 'sapphire_gem', 'stylized_treasure_chest', 'golden_elixir_flask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gemHeight = clamp(options.gemHeight, 0.24, 0.44, 0.34);
    const hasFiligreeCradle = options.hasFiligreeCradle !== undefined ? Boolean(options.hasFiligreeCradle) : true;
    const hasHaloRing = options.hasHaloRing !== undefined ? Boolean(options.hasHaloRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, gemHeight, hasFiligreeCradle, hasHaloRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { outer: '#C93B4B', core: '#FF4D6D', spark: '#FF99AC', metal: '#B8C4D0', trim: '#4A5568', stone: '#4A515C', velvet: '#5B1F2E' },
        epic: { outer: '#B81D46', core: '#FF3B6B', spark: '#FF85A1', metal: '#D49A6A', trim: '#523A32', stone: '#3E424D', velvet: '#4A1829' },
        legendary: { outer: '#A6112B', core: '#FF1E4D', spark: '#FF7A95', metal: '#D4A24C', trim: '#4F3B22', stone: '#363B44', velvet: '#6B1426' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const outerHex = resolveHex(accentColor, pal.outer);
    const coreHex = resolveHex(accentColor, pal.core);

    const gemH = gemHeight * S;
    const gemHalfH = gemH * 0.5;
    const plinthH = 0.056 * S;
    const rGirdle = Math.min(0.135 * S, gemH * 0.40);
    const rPlinth = rGirdle * 1.12;
    const gemCenterY = plinthH + 0.020 * S + gemHalfH;
    const rHalo = rGirdle + 0.054 * S;

    const L = strictLayout({
        S,
        gemH,
        gemHalfH,
        plinthH,
        rGirdle,
        rPlinth,
        gemCenterY,
        rHalo,
        rMedallion: 0.022 * S,
        rStud: 0.0085 * S
    });

    const matStone = makeMat('mat_ruby_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.04, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matVelvet = makeMat('mat_ruby_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_ruby_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matHalo = makeMat('mat_ruby_halo', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matTrim = makeMat('mat_ruby_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.78
    });
    const matFacet = makeMat('mat_ruby_facet', 'glass_clear', {
        color: outerHex, roughness: 0.09, metalness: 0.16,
        transparent: true, opacity: 0.72, side: THREE.FrontSide, depthWrite: false,
        clearcoat: 1.0, clearcoatRoughness: 0.06
    });
    const matCore = makeMat('mat_ruby_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.38,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matSpark = makeMat('mat_ruby_spark', 'emissive_core', {
        color: pal.spark, roughness: 0.12, metalness: 0.08,
        emissive: pal.spark, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: pal.spark, dayEmissiveIntensity: 0.42,
        nightEmissive: pal.spark, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCrest = makeCanvasDecal('mat_ruby_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#2B0B14';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FF3B6B';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.56);
        ctx.lineTo(cx + rad * 0.42, cy);
        ctx.lineTo(cx, cy + rad * 0.56);
        ctx.lineTo(cx - rad * 0.42, cy);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFD1DC';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.32);
        ctx.lineTo(cx + rad * 0.18, cy - rad * 0.04);
        ctx.lineTo(cx, cy + rad * 0.22);
        ctx.lineTo(cx - rad * 0.18, cy - rad * 0.04);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const oHex = rHex(applied.accentColor, p.outer);
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_ruby_stone) matByName.mat_ruby_stone.color.set(p.stone);
        if (matByName.mat_ruby_velvet) matByName.mat_ruby_velvet.color.set(p.velvet);
        if (matByName.mat_ruby_metal) matByName.mat_ruby_metal.color.set(p.metal);
        if (matByName.mat_ruby_halo) matByName.mat_ruby_halo.color.set(p.metal);
        if (matByName.mat_ruby_trim) matByName.mat_ruby_trim.color.set(p.trim);
        if (matByName.mat_ruby_facet) matByName.mat_ruby_facet.color.set(oHex);
        if (matByName.mat_ruby_core) {
            matByName.mat_ruby_core.color.set(cHex);
            setDayEmissive(matByName.mat_ruby_core, cHex, 0.38);
            setNightEmissive(matByName.mat_ruby_core, cHex, 1.45);
        }
        if (matByName.mat_ruby_spark) {
            matByName.mat_ruby_spark.color.set(p.spark);
            setDayEmissive(matByName.mat_ruby_spark, p.spark, 0.42);
            setNightEmissive(matByName.mat_ruby_spark, p.spark, 1.55);
        }
    });

    const evalGemRadius = (yLocal) => {
        const h = L.gemHalfH;
        const u = Math.max(-1, Math.min(1, yLocal / h));
        if (u <= -0.52) {
            const t = (u + 1) / 0.48;
            return L.rGirdle * 0.56 * t;
        }
        if (u <= -0.04) {
            const t = (u + 0.52) / 0.48;
            return L.rGirdle * (0.56 + 0.44 * t);
        }
        if (u <= 0.14) return L.rGirdle;
        if (u <= 0.62) {
            const t = (u - 0.14) / 0.48;
            return L.rGirdle * (1.0 - 0.22 * t);
        }
        const t = (u - 0.62) / 0.38;
        return L.rGirdle * (0.78 - 0.28 * t);
    };

    const plinthBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth * 0.92, L.plinthH * 0.72],
        [L.rPlinth * 0.80, L.plinthH],
        [0, L.plinthH]
    ], 16));
    const plinthBaseMesh = markNamedPart(makeMesh('ruby_plinth_base', plinthBaseGeo, matStone));
    animGroup.add(plinthBaseMesh);
    plinthBaseGeo.dispose();

    const plinthTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinth * 1.04, 0],
        [L.rPlinth * 1.04, L.plinthH * 0.26],
        [L.rPlinth * 0.97, L.plinthH * 0.36],
        [0, L.plinthH * 0.26]
    ], 16));
    animGroup.add(makeMesh('ruby_plinth_trim', plinthTrimGeo, matMetal));
    plinthTrimGeo.dispose();

    const velvetGeo = makeLatheProfile([
        [0, L.plinthH - 0.008 * S],
        [L.rPlinth * 0.72, L.plinthH - 0.008 * S],
        [L.rPlinth * 0.70, L.plinthH + 0.012 * S],
        [L.rPlinth * 0.54, L.plinthH + 0.022 * S],
        [0, L.plinthH + 0.024 * S]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('ruby_velvet_cushion', velvetGeo, matVelvet)));
    velvetGeo.dispose();

    const bezelCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH + 0.006 * S],
        [L.rGirdle * 0.56, L.plinthH + 0.006 * S],
        [L.rGirdle * 0.66, L.gemCenterY - L.gemHalfH * 0.44],
        [L.rGirdle * 0.52, L.gemCenterY - L.gemHalfH * 0.38],
        [0, L.gemCenterY - L.gemHalfH * 0.60]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('ruby_bezel_cup', bezelCupGeo, matTrim)));
    bezelCupGeo.dispose();

    const bezelRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rGirdle * 0.58, L.gemCenterY - L.gemHalfH * 0.52],
        [L.rGirdle * 0.70, L.gemCenterY - L.gemHalfH * 0.48],
        [L.rGirdle * 0.70, L.gemCenterY - L.gemHalfH * 0.38],
        [L.rGirdle * 0.56, L.gemCenterY - L.gemHalfH * 0.38]
    ], 16));
    animGroup.add(makeMesh('ruby_bezel_rim', bezelRimGeo, matMetal));
    bezelRimGeo.dispose();

    const studGeo = new THREE.SphereGeometry(L.rStud, 10, 8);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const stud = makeMesh(`ruby_plinth_rivet_${i + 1}`, studGeo, matMetal);
        stud.position.set(Math.cos(ang) * L.rPlinth * 0.94, L.plinthH * 0.54, Math.sin(ang) * L.rPlinth * 0.94);
        animGroup.add(stud);
    }

    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.006 * S],
        [L.rMedallion, -0.006 * S],
        [L.rMedallion * 1.06, 0.004 * S],
        [L.rMedallion * 0.94, 0.011 * S],
        [0, 0.011 * S]
    ], 16));
    medGeo.rotateX(Math.PI * 0.5);
    const medMesh = markNamedPart(makeMesh('ruby_front_medallion', medGeo, matMetal));
    medMesh.position.set(0, L.plinthH * 0.54, L.rPlinth * 0.91);
    animGroup.add(medMesh);
    medGeo.dispose();

    mountSurfaceDecal('ruby_crest_decal', medMesh, matCrest, [L.rMedallion * 1.66, L.rMedallion * 1.66], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    const shardRaw = makeLatheProfile([
        [0, 0],
        [0.017 * S, 0.008 * S],
        [0.022 * S, 0.036 * S],
        [0.012 * S, 0.068 * S],
        [0, 0.084 * S]
    ], 6);
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(shardRaw), 0.20);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const shard = makeMesh(`ruby_side_shard_${i + 1}`, shardGeo, matFacet, false);
        const rBase = L.rGirdle * 0.62;
        shard.position.set(Math.cos(ang) * rBase, L.plinthH + 0.008 * S, Math.sin(ang) * rBase);
        shard.rotation.set(Math.sin(ang) * 0.36, -ang, -Math.cos(ang) * 0.36);
        const sScale = i % 2 === 0 ? 1.0 : 0.82;
        shard.scale.set(sScale, sScale, sScale);
        animGroup.add(shard);
    }
    shardGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.gemCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    });

    const outerRaw = makeLatheProfile([
        [0, -L.gemHalfH],
        [L.rGirdle * 0.56, -L.gemHalfH * 0.52],
        [L.rGirdle, -L.gemHalfH * 0.04],
        [L.rGirdle, L.gemHalfH * 0.14],
        [L.rGirdle * 0.78, L.gemHalfH * 0.62],
        [L.rGirdle * 0.50, L.gemHalfH],
        [0, L.gemHalfH]
    ], 8);
    const outerGeo = bakeConvexEdgeHighlight(makeFaceted(outerRaw), 0.26);
    corePivot.add(markNamedPart(makeMesh('ruby_outer_crystal', outerGeo, matFacet, false)));
    outerGeo.dispose();

    const innerRaw = makeLatheProfile([
        [0, -L.gemHalfH * 0.56],
        [L.rGirdle * 0.54, 0.0],
        [L.rGirdle * 0.42, L.gemHalfH * 0.36],
        [0, L.gemHalfH * 0.60]
    ], 8);
    const innerGeo = bakeConvexEdgeHighlight(makeFaceted(innerRaw), 0.18);
    corePivot.add(markNamedPart(makeMesh('ruby_inner_fire_core', innerGeo, matCore, false)));
    innerGeo.dispose();

    const glintRaw = makeLatheProfile([
        [0, -0.018 * S],
        [0.014 * S, 0],
        [0, 0.022 * S]
    ], 6);
    const glintGeo = bakeConvexEdgeHighlight(makeFaceted(glintRaw), 0.16);
    for (const [gi, gx, gy, gz, gs] of [
        [1, 0.030, 0.30, 0.024, 1.0],
        [2, -0.028, 0.16, -0.022, 0.88],
        [3, 0.018, -0.14, -0.028, 0.82],
        [4, -0.024, 0.38, 0.016, 0.76]
    ]) {
        const glint = makeMesh(`ruby_inner_glint_${gi}`, glintGeo, matSpark, false);
        glint.position.set(gx * S, L.gemHalfH * gy, gz * S);
        glint.rotation.set(gi * 0.45, gi * 0.9, gi * 0.35);
        glint.scale.setScalar(gs);
        corePivot.add(glint);
    }
    glintGeo.dispose();

    if (hasFiligreeCradle) {
        const galleryY = L.gemCenterY - L.gemHalfH * 0.06;
        const rGallery = L.rGirdle + 0.011 * S;
        const galleryGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rGallery - 0.005 * S, galleryY - 0.010 * S],
            [rGallery + 0.006 * S, galleryY - 0.008 * S],
            [rGallery + 0.006 * S, galleryY + 0.008 * S],
            [rGallery - 0.005 * S, galleryY + 0.010 * S]
        ], 16));
        animGroup.add(markNamedPart(makeMesh('ruby_gallery_ring', galleryGeo, matMetal)));
        galleryGeo.dispose();

        const tipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.010 * S],
            [0.011 * S, -0.004 * S],
            [0.010 * S, 0.012 * S],
            [0, 0.018 * S]
        ], 8));

        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const clawPts = [];
            const yStart = L.plinthH + 0.004 * S;
            const yEnd = L.gemCenterY + L.gemHalfH * 0.24;
            for (let k = 0; k <= 6; k++) {
                const t = k / 6;
                const y = yStart + (yEnd - yStart) * t;
                const rSurf = evalGemRadius(y - L.gemCenterY);
                const rClaw = Math.max(L.rPlinth * 0.62 * (1 - t), rSurf) + 0.009 * S;
                clawPts.push([c * rClaw, y, s * rClaw]);
            }
            const clawGeo = makeTaperedTube(clawPts, [0.0095 * S, 0.008 * S, 0.0065 * S], 10, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`ruby_claw_${i + 1}`, clawGeo, matMetal));
            clawGeo.dispose();

            const tipPos = clawPts[clawPts.length - 1];
            const tip = makeMesh(`ruby_claw_tip_${i + 1}`, tipGeo, matMetal);
            tip.position.set(tipPos[0], tipPos[1], tipPos[2]);
            animGroup.add(tip);

            const gAng = ang + Math.PI * 0.25;
            const gStud = makeMesh(`ruby_gallery_stud_${i + 1}`, studGeo, matTrim);
            gStud.position.set(Math.cos(gAng) * (rGallery + 0.005 * S), galleryY, Math.sin(gAng) * (rGallery + 0.005 * S));
            animGroup.add(gStud);
        }
        tipGeo.dispose();
    }

    if (hasHaloRing) {
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.gemCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        });
        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.30, 0, 0.20] });

        const haloGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rHalo - 0.007 * S, -0.005 * S],
            [L.rHalo + 0.007 * S, -0.004 * S],
            [L.rHalo + 0.007 * S, 0.004 * S],
            [L.rHalo - 0.007 * S, 0.005 * S]
        ], 24));
        const haloMesh = markNamedPart(makeMesh('ruby_halo_ring', haloGeo, matHalo, false));
        haloMesh.userData.allowFloat = true;
        ringOffset.add(haloMesh);
        haloGeo.dispose();

        const pipRaw = makeLatheProfile([
            [0, -0.013 * S],
            [0.010 * S, 0],
            [0, 0.013 * S]
        ], 6);
        const pipGeo = bakeConvexEdgeHighlight(makeFaceted(pipRaw), 0.16);
        const claspGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.008 * S],
            [0.011 * S, -0.006 * S],
            [0.011 * S, 0.006 * S],
            [0, 0.008 * S]
        ], 8));

        for (let i = 0; i < 4; i++) {
            const pAng = i * Math.PI * 0.5;
            const pip = makeMesh(`ruby_halo_pip_${i + 1}`, pipGeo, matSpark, false);
            pip.position.set(Math.cos(pAng) * L.rHalo, 0, Math.sin(pAng) * L.rHalo);
            pip.userData.allowFloat = true;
            ringOffset.add(pip);

            const cAng = pAng + Math.PI * 0.25;
            const clasp = makeMesh(`ruby_halo_clasp_${i + 1}`, claspGeo, matTrim, false);
            clasp.position.set(Math.cos(cAng) * L.rHalo, 0, Math.sin(cAng) * L.rHalo);
            clasp.userData.allowFloat = true;
            ringOffset.add(clasp);
        }
        pipGeo.dispose();
        claspGeo.dispose();
    }

    studGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.gemCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_ruby_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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