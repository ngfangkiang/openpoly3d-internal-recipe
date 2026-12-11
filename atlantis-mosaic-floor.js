// Asset: atlantis_mosaic_floor | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2m Grid-Locked Atlantean Temple Mosaic Floor Tile (top-center y = 0, seamless mating)

export const meta = {
    id: 'atlantis_mosaic_floor',
    name: 'Atlantis Mosaic Floor',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    uvLayout: 'tiling',
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_floor', 'tiling_floor', 'water_caustics'],
    sceneTags: ['atlantis', 'mosaic', 'floor', 'modular', 'underwater', 'temple', 'ruin'],
    region: ['mediterranean'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunken_lapis', options: ['sunken_lapis', 'sunlit_travertine', 'abyssal_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabThick: { type: 'number', group: 'proportion', default: 0.24, min: 0.16, max: 0.34, step: 0.02 },
        medallionSize: { type: 'number', group: 'proportion', default: 0.50, min: 0.38, max: 0.60, step: 0.02 },
        cornerStyle: { type: 'select', group: 'structure', default: 'orichalcum_boss', options: ['orichalcum_boss', 'coral_relic', 'flush_stone'] },
        hasWaterChannel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Sunken Lapis Mosaic',
            values: { colorway: 'sunken_lapis', accentColor: '', slabThick: 0.24, medallionSize: 0.50, cornerStyle: 'orichalcum_boss', hasWaterChannel: true, nightMode: false }
        },
        compact_min: {
            label: 'Dry Travertine Slab',
            values: { colorway: 'sunlit_travertine', accentColor: '', slabThick: 0.16, medallionSize: 0.38, cornerStyle: 'flush_stone', hasWaterChannel: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Orichalcum Floor',
            values: { colorway: 'sunken_lapis', accentColor: '#00E5FF', slabThick: 0.34, medallionSize: 0.60, cornerStyle: 'orichalcum_boss', hasWaterChannel: true, nightMode: false }
        },
        night_or_state: {
            label: 'Bioluminescent Abyss',
            values: { colorway: 'abyssal_jade', accentColor: '#00E5FF', slabThick: 0.26, medallionSize: 0.52, cornerStyle: 'orichalcum_boss', hasWaterChannel: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Coral-Grown Ruin Tile',
            values: { colorway: 'abyssal_jade', accentColor: '#FF9E2C', slabThick: 0.28, medallionSize: 0.46, cornerStyle: 'coral_relic', hasWaterChannel: true, nightMode: false }
        }
    },
    relatedAssets: ['atlantis_fluted_pillar', 'atlantis_trident_archway', 'atlantis_orichalcum_brazier', 'atlantis_sunken_staircase'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeSubdividedSheet, makeSmoothBlob, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunken_lapis', 'sunlit_travertine', 'abyssal_jade'], 'sunken_lapis');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabThick = clamp(options.slabThick, 0.16, 0.34, 0.24);
    const medallionSize = clamp(options.medallionSize, 0.38, 0.60, 0.50);
    const cornerStyle = pick(options.cornerStyle, ['orichalcum_boss', 'coral_relic', 'flush_stone'], 'orichalcum_boss');
    const hasWaterChannel = options.hasWaterChannel !== undefined ? Boolean(options.hasWaterChannel) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, slabThick, medallionSize, cornerStyle, hasWaterChannel, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sunken_lapis: {
            stone: '#C6C2B6', trim: '#8A96A2', lapis: '#265E8A',
            bronze: '#D4A24C', water: '#4BC8E8', coral: '#E07A68', glow: '#00E5FF',
            mosaicBg: '#1C4B73', mosaicRing: '#E6D8B8'
        },
        sunlit_travertine: {
            stone: '#DDD0B4', trim: '#B39B74', lapis: '#2F6F96',
            bronze: '#C9963E', water: '#6CD4EA', coral: '#DF7A5E', glow: '#FF9E2C',
            mosaicBg: '#27597A', mosaicRing: '#F2E7CE'
        },
        abyssal_jade: {
            stone: '#7B8F8E', trim: '#536769', lapis: '#1E6B64',
            bronze: '#C49A52', water: '#32D1C0', coral: '#D96B84', glow: '#00E5FF',
            mosaicBg: '#164E4A', mosaicRing: '#C6DCD6'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sunken_lapis;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileW: 2.0,
        slabThick,
        borderW: 0.16,
        basinW: 1.68,
        recessDepth: 0.032,
        rMedallion: medallionSize,
        rDisc: medallionSize - 0.048,
        rCore: 0.075,
        waterY: -0.010,
        embedY: -0.040
    });

    const matStone = makeMat('mat_atl_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_atl_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.82, metalness: 0.04
    });
    const matLapis = makeMat('mat_atl_lapis', 'stone_mineral', {
        color: pal.lapis, roughness: 0.56, metalness: 0.06
    });
    const matBronze = makeMat('mat_atl_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCoral = makeMat('mat_atl_coral', 'organic_skin', {
        color: pal.coral, roughness: 0.72, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matCrystal = makeMat('mat_atl_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const causticsTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 256, wrap: 'repeat', seed: 42,
        colorRamp: ['#0B4C6A', pal.water, '#B6F5FF', '#FFFFFF']
    });
    const matWater = makeMat('mat_atl_water', 'glass_clear', {
        color: pal.water, map: causticsTex,
        roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.44, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.32 : 0.04,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.04,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.32, nightUseAccent: true
    });
    registerMaterialEffect(matWater, { scrollUV: [0.05, 0.03] });

    const matMosaicDecal = makeCanvasDecal('decal_atlantis_mosaic_mat', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.49;

        ctx.fillStyle = pal.mosaicBg;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.fill();

        // Outer marble tesserae ring
        ctx.strokeStyle = pal.mosaicRing;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        // Greek wave meander blocks around outer ring
        const segs = 24;
        for (let i = 0; i < segs; i++) {
            const a0 = (i / segs) * Math.PI * 2;
            const a1 = ((i + 0.58) / segs) * Math.PI * 2;
            ctx.strokeStyle = i % 2 === 0 ? pal.bronze : pal.mosaicBg;
            ctx.lineWidth = w * 0.026;
            ctx.beginPath();
            ctx.arc(cx, cy, rMax * 0.86, a0, a1);
            ctx.stroke();
        }

        // Inner orichalcum ring
        ctx.strokeStyle = pal.bronze;
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.72, 0, Math.PI * 2);
        ctx.stroke();

        // Concentric tesserae grout grid
        ctx.strokeStyle = 'rgba(12, 24, 38, 0.42)';
        ctx.lineWidth = 2.5;
        for (const frac of [0.34, 0.52, 0.68]) {
            ctx.beginPath();
            ctx.arc(cx, cy, rMax * frac, 0, Math.PI * 2);
            ctx.stroke();
        }

        // 8-point Atlantean compass star
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const isCard = i % 2 === 0;
            const rTip = rMax * (isCard ? 0.69 : 0.54);
            const rSide = rMax * 0.16;
            ctx.fillStyle = isCard ? pal.mosaicRing : pal.bronze;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * rTip, cy + Math.sin(ang) * rTip);
            ctx.lineTo(cx + Math.cos(ang + 0.32) * rSide, cy + Math.sin(ang + 0.32) * rSide);
            ctx.lineTo(cx, cy);
            ctx.lineTo(cx + Math.cos(ang - 0.32) * rSide, cy + Math.sin(ang - 0.32) * rSide);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
        }

        // Subtle cyan Atlantean ring dots
        ctx.fillStyle = glowHex;
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4 + Math.PI / 8;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(ang) * rMax * 0.60, cy + Math.sin(ang) * rMax * 0.60, w * 0.014, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        width: 512, height: 512, clipCircle: true,
        roughness: 0.48, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.38, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunken_lapis;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_atl_stone) matByName.mat_atl_stone.color.set(p.stone);
        if (matByName.mat_atl_trim) matByName.mat_atl_trim.color.set(p.trim);
        if (matByName.mat_atl_lapis) matByName.mat_atl_lapis.color.set(p.lapis);
        if (matByName.mat_atl_bronze) matByName.mat_atl_bronze.color.set(p.bronze);
        if (matByName.mat_atl_coral) matByName.mat_atl_coral.color.set(p.coral);
        if (matByName.mat_atl_crystal) {
            matByName.mat_atl_crystal.color.set(g);
            setDayEmissive(matByName.mat_atl_crystal, g, 0.30);
            setNightEmissive(matByName.mat_atl_crystal, g, 1.55);
        }
        if (matByName.mat_atl_water) {
            matByName.mat_atl_water.color.set(p.water);
            setDayEmissive(matByName.mat_atl_water, g, 0.04);
            setNightEmissive(matByName.mat_atl_water, g, 0.32);
        }
        if (matByName.decal_atlantis_mosaic_mat) {
            setDayEmissive(matByName.decal_atlantis_mosaic_mat, g, 0.06);
            setNightEmissive(matByName.decal_atlantis_mosaic_mat, g, 0.38);
        }
    });

    // 1. Primary 2.000m x 2.000m Recessed Floor Basin Frame (top flush at y = 0.000)
    const basinGeo = makeRecessedPanel(L.tileW, L.slabThick, L.tileW, L.borderW, L.recessDepth, 0.006, { upAxis: '+y' });
    const basinFrame = markNamedPart(makeMesh('floor_basin_frame', basinGeo, matStone));
    basinFrame.position.set(0, -L.slabThick * 0.5, 0);
    animGroup.add(basinFrame);
    basinGeo.dispose();

    // 2. Underside Masonry Plinth Courses (strictly inset <= 0.994m for back/side view silhouette)
    const sideCourseH = Math.max(0.05, L.slabThick * 0.34);
    const sideCourseGeo = makeRoundedBox(1.984, sideCourseH, 1.984, 0.010, 1, 2.5);
    const sideCourse = markNamedPart(makeMesh('floor_plinth_base', sideCourseGeo, matTrim));
    sideCourse.position.set(0, -L.slabThick + sideCourseH * 0.5 + 0.004, 0);
    animGroup.add(sideCourse);
    sideCourseGeo.dispose();

    // 3. Recessed Lapis Border Inlay Strips (N/S/E/W) & Raised Bronze Trim Fillets
    const inlaySpanNS = 1.50;
    const inlaySpanEW = 1.32;
    const inlayGeoNS = makeRoundedBox(inlaySpanNS, 0.026, 0.084, 0.006, 1, 2.4);
    const inlayGeoEW = makeRoundedBox(0.084, 0.026, inlaySpanEW, 0.006, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tagZ = sgn > 0 ? 's' : 'n';
        const stripZ = makeMesh(`border_inlay_${tagZ}`, inlayGeoNS, matLapis);
        stripZ.position.set(0, -0.026, sgn * 0.785);
        animGroup.add(stripZ);

        const tagX = sgn > 0 ? 'e' : 'w';
        const stripX = makeMesh(`border_inlay_${tagX}`, inlayGeoEW, matLapis);
        stripX.position.set(sgn * 0.785, -0.026, 0);
        animGroup.add(stripX);
    }
    inlayGeoNS.dispose();
    inlayGeoEW.dispose();

    const filletGeoNS = bakeConvexEdgeHighlight(makeRoundedBox(1.36, 0.034, 0.028, 0.005, 1, 2.5));
    const filletGeoEW = bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.034, 1.30, 0.005, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tagZ = sgn > 0 ? 's' : 'n';
        const filZ = makeMesh(`trim_fillet_${tagZ}`, filletGeoNS, matBronze);
        filZ.position.set(0, -0.023, sgn * 0.695);
        animGroup.add(filZ);

        const tagX = sgn > 0 ? 'e' : 'w';
        const filX = makeMesh(`trim_fillet_${tagX}`, filletGeoEW, matBronze);
        filX.position.set(sgn * 0.695, -0.023, 0);
        animGroup.add(filX);
    }
    filletGeoNS.dispose();
    filletGeoEW.dispose();

    // 4. Four Diagonal Structural Ribs (Medallion -> Corners)
    const spokeStart = L.rMedallion - 0.02;
    const spokeEnd = 0.94;
    const spokeLen = Math.max(0.18, spokeEnd - spokeStart);
    const spokeMid = (spokeStart + spokeEnd) * 0.5;
    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.034, spokeLen, 0.007, 1, 2.5));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const spoke = makeMesh(`mosaic_spoke_${i + 1}`, spokeGeo, matTrim);
        spoke.position.set(Math.sin(ang) * spokeMid, -0.023, Math.cos(ang) * spokeMid);
        spoke.rotation.y = ang;
        animGroup.add(spoke);
    }
    spokeGeo.dispose();

    // 5. Four Cardinal Submerged Lapis Quadrant Pavers (N/S/E/W)
    const quadDist = (L.rMedallion + 0.66) * 0.5;
    const quadDepth = Math.max(0.08, 0.63 - L.rMedallion);
    const quadGeo = makeRoundedBox(0.42, 0.024, quadDepth, 0.007, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const quad = makeMesh(`quadrant_paver_${i + 1}`, quadGeo, matLapis);
        quad.position.set(Math.sin(ang) * quadDist, -0.027, Math.cos(ang) * quadDist);
        quad.rotation.y = ang;
        animGroup.add(quad);
    }
    quadGeo.dispose();

    // 6. Central Atlantean Mosaic Medallion (Watertight Lathe Ring + Disc + 512px Decal + Core Crystal)
    const ringOuterR = L.rMedallion;
    const ringInnerR = L.rDisc - 0.006;
    const ringProfile = [
        [ringInnerR, -0.040],
        [ringOuterR, -0.040],
        [ringOuterR, -0.006],
        [ringOuterR - 0.010, -0.001],
        [ringInnerR + 0.008, -0.001],
        [ringInnerR, -0.006],
        [ringInnerR, -0.040]
    ];
    const medRingGeo = bakeConvexEdgeHighlight(makeLatheProfile(ringProfile, 24));
    const medRing = markNamedPart(makeMesh('medallion_outer_ring', medRingGeo, matBronze));
    animGroup.add(medRing);
    medRingGeo.dispose();

    const discProfile = [
        [0, -0.040],
        [L.rDisc, -0.040],
        [L.rDisc, -0.007],
        [L.rDisc - 0.006, -0.005],
        [0, -0.005]
    ];
    const medDiscGeo = makeLatheProfile(discProfile, 24);
    const medDisc = markNamedPart(makeMesh('medallion_inner_disc', medDiscGeo, matStone));
    animGroup.add(medDisc);
    medDiscGeo.dispose();

    const decalDia = (L.rDisc - 0.014) * 2.0 * 0.90;
    const mosaicDecal = mountSurfaceDecal('decal_atlantis_mosaic', medDisc, matMosaicDecal, [decalDia, decalDia], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0042, parent: animGroup
    });
    if (mosaicDecal) markNamedPart(mosaicDecal);

    const coreBezelGeo = makeLatheProfile([
        [0, -0.016], [L.rCore + 0.016, -0.016], [L.rCore + 0.014, -0.002],
        [L.rCore, -0.001], [0, -0.001]
    ], 12);
    const coreBezel = markNamedPart(makeMesh('medallion_core_bezel', coreBezelGeo, matBronze));
    animGroup.add(coreBezel);
    coreBezelGeo.dispose();

    const coreGemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.72, 0));
    coreGemGeo.scale(1.0, 0.36, 1.0);
    const coreGem = markNamedPart(makeMesh('medallion_core_crystal', coreGemGeo, matCrystal, false));
    coreGem.position.set(0, -0.002, 0);
    animGroup.add(coreGem);
    coreGemGeo.dispose();

    // 7. Structure Knob 1: Corner Architecture (orichalcum_boss | coral_relic | flush_stone)
    const cornerCoords = [[-0.755, -0.755], [0.755, -0.755], [0.755, 0.755], [-0.755, 0.755]];
    if (cornerStyle === 'orichalcum_boss') {
        const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.038, 0.15, 0.012, 1, 2.6));
        const runeGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.032, 0));
        runeGemGeo.scale(1.0, 0.35, 1.0);
        for (let i = 0; i < cornerCoords.length; i++) {
            const [cx, cz] = cornerCoords[i];
            const boss = makeMesh(`corner_boss_${i + 1}`, bossGeo, matBronze);
            boss.position.set(cx, -0.021, cz);
            const rune = makeMesh(`corner_rune_${i + 1}`, runeGemGeo, matCrystal, false);
            rune.position.set(cx, -0.001, cz);
            animGroup.add(boss, rune);
        }
        bossGeo.dispose();
        runeGemGeo.dispose();
    } else if (cornerStyle === 'coral_relic') {
        const baseGeo = makeRoundedBox(0.14, 0.034, 0.14, 0.010, 1, 2.4);
        for (let i = 0; i < cornerCoords.length; i++) {
            const [cx, cz] = cornerCoords[i];
            const pad = makeMesh(`corner_relic_pad_${i + 1}`, baseGeo, matBronze);
            pad.position.set(cx, -0.023, cz);
            animGroup.add(pad);

            // Asymmetric stylized coral clusters on 2 diagonal corners
            if (i === 0 || i === 2) {
                const sgn = i === 0 ? 1 : -1;
                const branchGeo = makeTaperedTube(
                    [[0, -0.016, 0], [sgn * 0.018, 0.028, sgn * 0.012], [sgn * 0.042, 0.068, -sgn * 0.010]],
                    [0.024, 0.016, 0.008], 6, 8
                );
                const coralBranch = makeMesh(`corner_coral_branch_${i + 1}`, branchGeo, matCoral);
                coralBranch.position.set(cx, -0.004, cz);
                animGroup.add(coralBranch);
                branchGeo.dispose();

                const polypGeo = makeSmoothBlob(0.038, { wSeg: 8, hSeg: 6, amp: 0.18, scaleY: 0.68, seed: 11 + i * 7 });
                const polyp = makeMesh(`corner_coral_polyp_${i + 1}`, polypGeo, matCoral);
                polyp.position.set(cx - sgn * 0.035, -0.006, cz + sgn * 0.025);
                animGroup.add(polyp);
                polypGeo.dispose();
            }
        }
        baseGeo.dispose();
    } else {
        const stoneCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.036, 0.16, 0.010, 1, 2.5));
        for (let i = 0; i < cornerCoords.length; i++) {
            const [cx, cz] = cornerCoords[i];
            const keyStone = makeMesh(`corner_keystone_${i + 1}`, stoneCornerGeo, matTrim);
            keyStone.position.set(cx, -0.022, cz);
            animGroup.add(keyStone);
        }
        stoneCornerGeo.dispose();
    }

    // 8. Structure Knob 2: Shallow Caustic Water Channel vs. Dry Excavated Conduit Covers
    if (hasWaterChannel) {
        const waterGeo = makeSubdividedSheet(1.64, 1.64, 0.002, { segX: 6, segY: 6, centered: true });
        const waterSheet = markNamedPart(makeMesh('water_caustics_surface', waterGeo, matWater, false));
        waterSheet.rotation.x = -Math.PI * 0.5;
        waterSheet.position.set(0, L.waterY, 0);
        animGroup.add(waterSheet);
        waterGeo.dispose();

        const pebbleCoords = [[-0.52, -0.18], [0.54, 0.22], [-0.20, 0.54], [0.24, -0.52]];
        for (let i = 0; i < pebbleCoords.length; i++) {
            const pGeo = makeSmoothBlob(0.032 + (i % 2) * 0.008, { wSeg: 7, hSeg: 5, amp: 0.14, scaleX: 1.25, scaleY: 0.45, seed: 30 + i * 5 });
            const pebble = makeMesh(`channel_pebble_${i + 1}`, pGeo, matTrim);
            pebble.position.set(pebbleCoords[i][0], -0.026, pebbleCoords[i][1]);
            pebble.rotation.y = (rand() - 0.5) * Math.PI;
            animGroup.add(pebble);
            pGeo.dispose();
        }
    } else {
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.028, 0.072, 0.006, 1, 2.5));
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5;
            const cap = makeMesh(`dry_channel_grate_${i + 1}`, capGeo, matBronze);
            cap.position.set(Math.sin(ang) * (L.rMedallion + 0.08), -0.022, Math.cos(ang) * (L.rMedallion + 0.08));
            cap.rotation.y = ang;
            animGroup.add(cap);
        }
        capGeo.dispose();
    }

    // 9. Standard Modular 2m Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_floor_slab', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}