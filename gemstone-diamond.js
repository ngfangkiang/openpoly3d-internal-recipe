// Asset: gemstone_diamond | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase
// Stylized multi-layered faceted diamond relic with optional gilded prong plinth & orbiting halo.

export const meta = {
    id: 'gemstone_diamond',
    name: 'Gemstone Diamond',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'currency_gem', 'relic_socketable'],
    sceneTags: ['gem', 'diamond', 'crystal', 'loot', 'pickup', 'treasure', 'relic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        cutStyle: { type: 'select', group: 'structure', default: 'brilliant', options: ['brilliant', 'marquise', 'royal_octagon'] },
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        crownRatio: { type: 'number', group: 'proportion', default: 0.34, min: 0.24, max: 0.44, step: 0.02 },
        hasProngSetting: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Brilliant Diamond',
            values: { cutStyle: 'brilliant', rarity: 'legendary', accentColor: '', crownRatio: 0.34, hasProngSetting: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Raw Marquise Shard',
            values: { cutStyle: 'marquise', rarity: 'rare', accentColor: '', crownRatio: 0.26, hasProngSetting: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Crown Octagon',
            values: { cutStyle: 'royal_octagon', rarity: 'legendary', accentColor: '', crownRatio: 0.42, hasProngSetting: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Astral Night Diamond',
            values: { cutStyle: 'brilliant', rarity: 'epic', accentColor: '#00E5FF', crownRatio: 0.36, hasProngSetting: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Uncut Crimson Prism',
            values: { cutStyle: 'royal_octagon', rarity: 'common', accentColor: '#FF3B6B', crownRatio: 0.30, hasProngSetting: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['ruby_heart_gem', 'emerald_prism_shard', 'sapphire_crown_jewel', 'velvet_gem_display_case'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        mountPivotAtLocal, makeOffsetGroup, makeMat, makeMesh,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeTaperedTube, makeRoundedBox, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const cutStyle = pick(options.cutStyle, ['brilliant', 'marquise', 'royal_octagon'], 'brilliant');
    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crownRatio = clamp(options.crownRatio, 0.24, 0.44, 0.34);
    const hasProngSetting = options.hasProngSetting !== undefined ? Boolean(options.hasProngSetting) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.78, 1.25, 1.0);

    setAppliedOptions({ cutStyle, rarity, accentColor, crownRatio, hasProngSetting, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        common: { shell: '#E8F4FA', core: '#9BD8F4', fire: '#D0F0FF', metal: '#9AA6B4', stone: '#5E6672', velvet: '#3A465C' },
        rare: { shell: '#C8F0FF', core: '#2F9BFF', fire: '#7BE3FF', metal: '#B8C4D0', stone: '#4E5868', velvet: '#244A80' },
        epic: { shell: '#E2D0FF', core: '#A371F7', fire: '#E29BFF', metal: '#D4A24C', stone: '#4B4458', velvet: '#4E2A6E' },
        legendary: { shell: '#E6FAFF', core: '#4CE8FF', fire: '#FFF2B2', metal: '#E2B454', stone: '#4A4E5A', velvet: '#7E2236' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const coreHex = resolveHex(accentColor, pal.core);
    const fireHex = resolveHex(accentColor, pal.fire);

    const cutConfig = cutStyle === 'marquise'
        ? { segs: 6, rScale: 0.86, hScale: 1.12, tableRatio: 0.48, prongCount: 4 }
        : cutStyle === 'royal_octagon'
            ? { segs: 10, rScale: 1.08, hScale: 0.96, tableRatio: 0.60, prongCount: 4 }
            : { segs: 8, rScale: 1.0, hScale: 1.0, tableRatio: 0.56, prongCount: 4 };

    const gemH = 0.28 * cutConfig.hScale * S;
    const rGirdle = 0.145 * cutConfig.rScale * S;
    const plinthH = hasProngSetting ? 0.088 * S : 0.036 * S;
    const gemBottomY = hasProngSetting ? plinthH + 0.018 * S : plinthH - 0.008 * S;
    const girdleOffsetY = gemH * (1.0 - crownRatio);
    const gemCenterY = gemBottomY + girdleOffsetY;

    const L = strictLayout({
        S,
        segs: cutConfig.segs,
        prongCount: cutConfig.prongCount,
        gemH,
        rGirdle,
        rTable: rGirdle * cutConfig.tableRatio,
        rCulet: 0.012 * S,
        girdleBandH: 0.018 * S,
        pavilionH: girdleOffsetY,
        crownH: gemH - girdleOffsetY,
        plinthH,
        rPlinth: rGirdle * 0.92,
        gemBottomY,
        gemCenterY,
        rRingInner: rGirdle + 0.036 * S,
        rRingOuter: rGirdle + 0.054 * S,
        rStud: 0.009 * S
    });

    const matOuter = makeMat('mat_diamond_outer', 'glass_clear', {
        color: pal.shell,
        roughness: 0.08,
        metalness: 0.16,
        hdrClearcoat: 1.0,
        hdrClearcoatRoughness: 0.04,
        transparent: true,
        opacity: 0.54,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matCore = makeMat('mat_diamond_core', 'emissive_core', {
        color: coreHex,
        roughness: 0.12,
        metalness: 0.14,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.45 : 0.34,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.34,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matFire = makeMat('mat_diamond_fire', 'primary_surface', {
        color: fireHex,
        roughness: 0.10,
        metalness: 0.34,
        hdrMetalness: 0.62,
        emissive: fireHex,
        emissiveIntensity: nightMode ? 0.55 : 0.10,
        dayEmissive: fireHex,
        dayEmissiveIntensity: 0.10,
        nightEmissive: fireHex,
        nightEmissiveIntensity: 0.55,
        nightUseAccent: true
    });
    const matMetal = makeMat('mat_setting_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.25,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.03,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matVelvet = makeMat('mat_plinth_velvet', 'cloth_accent', {
        color: pal.velvet,
        roughness: 0.78,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });

    const crestDecalMat = makeCanvasDecal('mat_plinth_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = Math.max(4, w * 0.035);
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.80, h * 0.44);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.20, h * 0.44);
        ctx2d.closePath();
        ctx2d.fillStyle = 'rgba(255, 246, 229, 0.16)';
        ctx2d.fill();
        ctx2d.stroke();

        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.20, h * 0.44);
        ctx2d.lineTo(w * 0.80, h * 0.44);
        ctx2d.moveTo(w * 0.35, h * 0.29);
        ctx2d.lineTo(w * 0.50, h * 0.86);
        ctx2d.lineTo(w * 0.65, h * 0.29);
        ctx2d.stroke();

        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = `bold ${Math.round(h * 0.14)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(rarity.toUpperCase(), w * 0.5, h * 0.93, w * 0.86);
    }, {
        width: 256,
        height: 256,
        roughness: 0.32,
        metalness: 0.45,
        transparent: true,
        alphaTest: 0.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const cHex = rHex(applied.accentColor, p.core);
        const fHex = rHex(applied.accentColor, p.fire);
        if (matByName.mat_diamond_outer) matByName.mat_diamond_outer.color.set(p.shell);
        if (matByName.mat_setting_metal) matByName.mat_setting_metal.color.set(p.metal);
        if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
        if (matByName.mat_plinth_velvet) matByName.mat_plinth_velvet.color.set(p.velvet);
        if (matByName.mat_diamond_core) {
            matByName.mat_diamond_core.color.set(cHex);
            setDayEmissive(matByName.mat_diamond_core, cHex, 0.34);
            setNightEmissive(matByName.mat_diamond_core, cHex, 1.45);
        }
        if (matByName.mat_diamond_fire) {
            matByName.mat_diamond_fire.color.set(fHex);
            setDayEmissive(matByName.mat_diamond_fire, fHex, 0.10);
            setNightEmissive(matByName.mat_diamond_fire, fHex, 0.55);
        }
    });

    const evalGemLocalR = (yLocal) => {
        const yBot = -L.pavilionH;
        const yGirdleBot = -L.girdleBandH * 0.5;
        const yGirdleTop = L.girdleBandH * 0.5;
        const yTop = L.crownH;
        if (yLocal <= yBot) return L.rCulet;
        if (yLocal < yGirdleBot) {
            const t = (yLocal - yBot) / Math.max(1e-4, yGirdleBot - yBot);
            return L.rCulet + (L.rGirdle - L.rCulet) * Math.pow(t, 0.88);
        }
        if (yLocal <= yGirdleTop) return L.rGirdle;
        if (yLocal < yTop) {
            const t = (yLocal - yGirdleTop) / Math.max(1e-4, yTop - yGirdleTop);
            return L.rGirdle + (L.rTable - L.rGirdle) * t;
        }
        return L.rTable;
    };

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.gemCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    });

    const outerPts = [
        [0, -L.pavilionH],
        [L.rCulet, -L.pavilionH + 0.006 * S],
        [L.rGirdle * 0.58, -L.pavilionH * 0.48],
        [L.rGirdle, -L.girdleBandH * 0.5],
        [L.rGirdle, L.girdleBandH * 0.5],
        [L.rGirdle * 0.80, L.crownH * 0.54],
        [L.rTable, L.crownH],
        [0, L.crownH]
    ];
    const outerGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(outerPts, L.segs)), 0.16);
    corePivot.add(markNamedPart(makeMesh('diamond_outer_shell', outerGeo, matOuter, false)));
    outerGeo.dispose();

    const innerScale = 0.72;
    const innerPts = outerPts.map(([r, y]) => [r * innerScale, y * innerScale]);
    const innerGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(innerPts, L.segs)), 0.14);
    corePivot.add(markNamedPart(makeMesh('diamond_inner_core', innerGeo, matCore, false)));
    innerGeo.dispose();

    const culetGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.pavilionH * 0.90],
        [L.rGirdle * 0.22, -L.pavilionH * 0.64],
        [0, -L.pavilionH * 0.42]
    ], L.segs)), 0.14);
    corePivot.add(makeMesh('diamond_culet_heart', culetGeo, matFire, false));
    culetGeo.dispose();

    const tableCapGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.crownH * 0.70],
        [L.rTable * 0.76, L.crownH * 0.76],
        [L.rTable * 0.52, L.crownH * 0.86],
        [0, L.crownH * 0.86]
    ], L.segs)), 0.15);
    corePivot.add(makeMesh('diamond_table_star', tableCapGeo, matFire, false));
    tableCapGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.042 * S],
        [0.022 * S, 0],
        [0, 0.048 * S]
    ], 6)), 0.14);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const rOff = L.rGirdle * 0.34;
        const shard = makeMesh(`diamond_fire_shard_${i + 1}`, shardGeo, matFire, false);
        shard.position.set(Math.cos(ang) * rOff, (i % 2 === 0 ? 0.012 : -0.014) * S, Math.sin(ang) * rOff);
        shard.rotation.set(0.32 * (i % 2 === 0 ? 1 : -1), ang, 0.28);
        corePivot.add(shard);
    }
    shardGeo.dispose();

    for (let i = 0; i < L.segs; i++) {
        const ang = (i / L.segs) * Math.PI * 2;
        const c = Math.cos(ang), s = Math.sin(ang);
        const pavPts = [
            [c * L.rCulet * 0.8, -L.pavilionH * 0.86, s * L.rCulet * 0.8],
            [c * L.rGirdle * 0.52, -L.pavilionH * 0.44, s * L.rGirdle * 0.52],
            [c * L.rGirdle * 0.86, -L.girdleBandH * 0.35, s * L.rGirdle * 0.86]
        ];
        const pavRibGeo = makeTaperedTube(pavPts, [0.0035 * S, 0.0055 * S, 0.004 * S], 8, 6, { profile: 'd_trim' });
        corePivot.add(makeMesh(`diamond_pavilion_rib_${i + 1}`, pavRibGeo, matFire, false));
        pavRibGeo.dispose();

        const crnPts = [
            [c * L.rGirdle * 0.86, L.girdleBandH * 0.35, s * L.rGirdle * 0.86],
            [c * L.rGirdle * 0.70, L.crownH * 0.50, s * L.rGirdle * 0.70],
            [c * L.rTable * 0.84, L.crownH * 0.86, s * L.rTable * 0.84]
        ];
        const crnRibGeo = makeTaperedTube(crnPts, [0.004 * S, 0.005 * S, 0.0032 * S], 6, 6, { profile: 'd_trim' });
        corePivot.add(makeMesh(`diamond_crown_rib_${i + 1}`, crnRibGeo, matFire, false));
        crnRibGeo.dispose();
    }

    if (hasProngSetting) {
        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPlinth * 1.92, L.plinthH * 0.72, L.rPlinth * 1.92, 0.016 * S, 2, 2.35, 0.90), 0.12);
        const plinthMesh = markNamedPart(makeMesh('diamond_plinth_base', plinthGeo, matStone));
        plinthMesh.position.set(0, L.plinthH * 0.36, 0);
        animGroup.add(plinthMesh);
        plinthGeo.dispose();

        mountSurfaceDecal('diamond_plinth_emblem', plinthMesh, crestDecalMat, [0.056 * S, 0.056 * S], {
            face: '+z',
            surfaceOffset: 0.0045 * S,
            conformToSurface: 'auto'
        });

        const trimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.plinthH * 0.68],
            [L.rPlinth * 0.96, L.plinthH * 0.68],
            [L.rPlinth * 1.02, L.plinthH * 0.84],
            [L.rPlinth * 0.86, L.plinthH * 0.94],
            [0, L.plinthH * 0.94]
        ], 8), 0.14);
        animGroup.add(markNamedPart(makeMesh('diamond_plinth_collar', trimGeo, matMetal)));
        trimGeo.dispose();

        const velvetGeo = makeLatheProfile([
            [0, L.plinthH * 0.90],
            [L.rPlinth * 0.74, L.plinthH * 0.90],
            [L.rPlinth * 0.68, L.plinthH * 1.06],
            [0, L.plinthH * 1.12]
        ], 14);
        animGroup.add(markNamedPart(makeMesh('diamond_velvet_pad', velvetGeo, matVelvet)));
        velvetGeo.dispose();

        const yGalleryWorld = L.gemCenterY - L.pavilionH * 0.36;
        const rGallery = evalGemLocalR(-L.pavilionH * 0.36) + 0.011 * S;
        const galleryGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rGallery - 0.008 * S, yGalleryWorld - 0.010 * S],
            [rGallery + 0.009 * S, yGalleryWorld - 0.008 * S],
            [rGallery + 0.009 * S, yGalleryWorld + 0.008 * S],
            [rGallery - 0.008 * S, yGalleryWorld + 0.010 * S]
        ], 16), 0.14);
        animGroup.add(markNamedPart(makeMesh('diamond_gallery_ring', galleryGeo, matMetal)));
        galleryGeo.dispose();

        const tipGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
        const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
        for (let i = 0; i < L.prongCount; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const y0 = L.plinthH * 0.76;
            const y1 = yGalleryWorld;
            const y2 = L.gemCenterY;
            const y3 = L.gemCenterY + L.crownH * 0.42;
            const r0 = L.rPlinth * 0.78;
            const r1 = evalGemLocalR(y1 - L.gemCenterY) + 0.012 * S;
            const r2 = L.rGirdle + 0.012 * S;
            const r3 = evalGemLocalR(L.crownH * 0.42) + 0.009 * S;

            const prongGeo = makeTaperedTube([
                [c * r0, y0, s * r0],
                [c * r1, y1, s * r1],
                [c * r2, y2, s * r2],
                [c * r3, y3, s * r3]
            ], [0.011 * S, 0.0095 * S, 0.0085 * S, 0.007 * S], 12, 8, { profile: 'strap' });
            animGroup.add(makeMesh(`diamond_prong_claw_${i + 1}`, prongGeo, matMetal));
            prongGeo.dispose();

            const tip = makeMesh(`diamond_prong_tip_${i + 1}`, tipGeo, matMetal);
            tip.position.set(c * r3, y3 + 0.004 * S, s * r3);
            animGroup.add(tip);

            const studAng = ang + Math.PI * 0.25;
            const stud = makeMesh(`diamond_gallery_stud_${i + 1}`, studGeo, matMetal);
            stud.position.set(Math.cos(studAng) * (rGallery + 0.009 * S), yGalleryWorld, Math.sin(studAng) * (rGallery + 0.009 * S));
            animGroup.add(stud);
        }
        tipGeo.dispose();
        studGeo.dispose();

        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.gemCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.8 }
        });
        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.24, 0, 0.14] });
        const haloGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [L.rRingInner, -0.006 * S],
            [L.rRingOuter, 0],
            [L.rRingInner, 0.006 * S],
            [L.rRingInner - 0.003 * S, 0],
            [L.rRingInner, -0.006 * S]
        ], 16)), 0.14);
        const haloMesh = markNamedPart(makeMesh('diamond_orbit_ring', haloGeo, matMetal, false));
        haloMesh.userData.allowFloat = true;
        ringOffset.add(haloMesh);
        haloGeo.dispose();

        const pipGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.014 * S],
            [0.009 * S, 0],
            [0, 0.014 * S]
        ], 6)), 0.12);
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const pip = makeMesh(`diamond_orbit_pip_${i + 1}`, pipGeo, matCore, false);
            pip.position.set(Math.cos(a) * L.rRingOuter, 0, Math.sin(a) * L.rRingOuter);
            pip.userData.allowFloat = true;
            ringOffset.add(pip);
        }
        pipGeo.dispose();
    } else {
        const rockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPlinth * 1.28, L.plinthH, L.rPlinth * 1.28, 0.012 * S, 2, 2.25, 0.78), 0.12);
        const rockMesh = markNamedPart(makeMesh('diamond_raw_matrix_base', rockGeo, matStone));
        rockMesh.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(rockMesh);
        rockGeo.dispose();

        const miniCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [0.024 * S, 0.012 * S],
            [0.020 * S, 0.064 * S],
            [0, 0.088 * S]
        ], 6)), 0.14);
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.2) * Math.PI;
            const mini = makeMesh(`diamond_base_shard_${i + 1}`, miniCrystalGeo, i % 2 === 0 ? matFire : matCore, false);
            mini.position.set(Math.cos(a) * L.rPlinth * 0.50, L.plinthH * 0.45, Math.sin(a) * L.rPlinth * 0.50);
            mini.rotation.set(Math.sin(a) * 0.46, a, -Math.cos(a) * 0.46);
            mini.scale.setScalar(0.75 + (i % 2) * 0.22);
            animGroup.add(mini);
        }
        miniCrystalGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.gemCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_diamond_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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