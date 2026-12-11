// Asset: samurai_armor_display | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// O-Yoroi Samurai Armor Display Stand on Lacquered Yoroi-Bitsu Storage Chest (hinge_mechanism)
// Archetype: ergonomic_furniture | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'samurai_armor_display',
    name: 'Samurai Armor Display',
    pack: 'museum_gallery',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['museum_display', 'openable_drawer', 'armor_stand'],
    sceneTags: ['samurai', 'armor', 'yoroi', 'kabuto', 'feudal_japan', 'museum', 'gallery', 'display', 'vinyl_chibi'],
    region: ['east_asia', 'japan'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_shogun', options: ['crimson_shogun', 'obsidian_ronin', 'imperial_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        crestStyle: { type: 'select', group: 'structure', default: 'crescent_horns', options: ['crescent_horns', 'sun_disc', 'minimal_stud'] },
        hasKatanaRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Shogun O-Yoroi', values: { colorway: 'crimson_shogun', accentColor: '', crestStyle: 'crescent_horns', hasKatanaRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Ronin Stand', values: { colorway: 'obsidian_ronin', accentColor: '', crestStyle: 'minimal_stud', hasKatanaRack: false, openAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Imperial Grand Exhibit', values: { colorway: 'imperial_gold', accentColor: '', crestStyle: 'crescent_horns', hasKatanaRack: true, openAmount: 0.8, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'After-Hours Gallery', values: { colorway: 'crimson_shogun', accentColor: '#FF9E2C', crestStyle: 'sun_disc', hasKatanaRack: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sun Crest Ronin', values: { colorway: 'obsidian_ronin', accentColor: '#00E5FF', crestStyle: 'sun_disc', hasKatanaRack: false, openAmount: 0.2, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['feudal_katana_rack', 'japanese_torii_gate', 'museum_glass_vitrine', 'samurai_kabuto_helmet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeCurvedPatch, makeLoftSurface, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_shogun', 'obsidian_ronin', 'imperial_gold'], 'crimson_shogun');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crestStyle = pick(options.crestStyle, ['crescent_horns', 'sun_disc', 'minimal_stud'], 'crescent_horns');
    const hasKatanaRack = options.hasKatanaRack !== undefined ? Boolean(options.hasKatanaRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, crestStyle, hasKatanaRack, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_shogun: {
            lacquer: '#8C1D28', odoshi: '#C93B4B', wood: '#3B2318', iron: '#2A2F38',
            gold: '#D9A74A', velvet: '#4A1822', glow: '#FF9E2C'
        },
        obsidian_ronin: {
            lacquer: '#232832', odoshi: '#2F5FA8', wood: '#2B2420', iron: '#3A414A',
            gold: '#C4CDD8', velvet: '#1D293A', glow: '#00E5FF'
        },
        imperial_gold: {
            lacquer: '#1F2636', odoshi: '#D4A24C', wood: '#4D2C1B', iron: '#2C313B',
            gold: '#E5B952', velvet: '#5A1B28', glow: '#FFB84D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_shogun;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.4,
        plinthW: 0.78 * S, plinthH: 0.085 * S, plinthD: 0.64 * S,
        footH: 0.032 * S,
        chestW: 0.62 * S, chestH: 0.44 * S, chestD: 0.48 * S,
        chestBaseY: 0.105 * S,
        chestTopY: 0.545 * S,
        drawerW: 0.48 * S, drawerH: 0.16 * S, drawerD: 0.38 * S,
        drawerY: 0.25 * S, drawerStroke: 0.24 * S,
        rPost: 0.030 * S, postH: 0.96 * S,
        shoulderY: 1.24 * S, shoulderSpan: 0.56 * S, shoulderX: 0.275 * S,
        doBotY: 0.84 * S, doTopY: 1.24 * S, doH: 0.40 * S,
        doRx: 0.19 * S, doRz: 0.145 * S,
        kusazuriTopY: 0.85 * S, kusazuriH: 0.25 * S,
        kabutoY: 1.38 * S, rHelm: 0.155 * S, helmH: 0.19 * S
    });

    const matLacquer = makeMat('mat_armor_lacquer', 'primary_surface', {
        color: pal.lacquer, roughness: 0.34, metalness: 0.14, hdrMetalness: 0.28,
        clearcoat: 0.45, clearcoatRoughness: 0.22, weathering: 'subtle'
    });
    const matOdoshi = makeMat('mat_silk_odoshi', 'cloth_accent', {
        color: pal.odoshi, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_chest_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.03, weathering: 'subtle'
    });
    const matIron = makeMat('mat_dark_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matGold = makeMat('mat_gold_kanagu', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matVelvet = makeMat('mat_velvet_pad', 'cloth_accent', {
        color: pal.velvet, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_gallery_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalKamon = makeCanvasDecal('decal_kamon_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'east_asian_wadang', {
            bgColor: '#241814', primaryColor: '#E5B952', accentColor: '#C93B4B', transparentBg: false
        });
        ctx.strokeStyle = '#F5D57A';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 512, clipCircle: true, roughness: 0.28, metalness: 0.45 });

    const decalPlaque = makeCanvasDecal('decal_museum_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2B2118';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D9A74A';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#F3D68A';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('O-YOROI ARMOR', w * 0.5, h * 0.38, w * 0.84);
        ctx.fillStyle = '#C9B182';
        ctx.font = '28px Georgia, serif';
        ctx.fillText('FEUDAL GALLERY · EXHIBIT IV', w * 0.5, h * 0.68, w * 0.84);
    }, { width: 512, height: 192, roughness: 0.30, metalness: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_shogun;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_armor_lacquer) matByName.mat_armor_lacquer.color.set(p.lacquer);
        if (matByName.mat_silk_odoshi) matByName.mat_silk_odoshi.color.set(p.odoshi);
        if (matByName.mat_chest_wood) matByName.mat_chest_wood.color.set(p.wood);
        if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
        if (matByName.mat_gold_kanagu) matByName.mat_gold_kanagu.color.set(p.gold);
        if (matByName.mat_velvet_pad) matByName.mat_velvet_pad.color.set(p.velvet);
        if (matByName.mat_gallery_glow) {
            matByName.mat_gallery_glow.color.set(g);
            setDayEmissive(matByName.mat_gallery_glow, g, 0.18);
            setNightEmissive(matByName.mat_gallery_glow, g, 1.55);
        }
    });

    // ---- 1. Museum Plinth & Yoroi-Bitsu Storage Chest ----
    const baseGroup = makeGroup('yoroi_base_assembly');
    animGroup.add(baseGroup);

    const plinthBase = markNamedPart(makeMesh('museum_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.016 * S, 2, L.smooth)), matWood));
    plinthBase.position.set(0, L.footH + L.plinthH * 0.5 - 0.012 * S, 0);
    baseGroup.add(plinthBase);

    const plinthVelvet = makeMesh('museum_plinth_velvet',
        makeRoundedBox(L.plinthW - 0.05 * S, 0.018 * S, L.plinthD - 0.05 * S, 0.006 * S, 1, 2.5), matVelvet);
    plinthVelvet.position.set(0, L.chestBaseY + 0.004 * S, 0);
    baseGroup.add(plinthVelvet);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                makeRoundedBox(0.085 * S, L.footH + 0.012 * S, 0.085 * S, 0.010 * S, 1, 2.5), matIron);
            foot.position.set(sx * (L.plinthW * 0.5 - 0.075 * S), (L.footH + 0.012 * S) * 0.5, sz * (L.plinthD * 0.5 - 0.075 * S));
            baseGroup.add(foot);
        }
    }

    // Museum uplight pods on front plinth corners
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pod = makeMesh(`gallery_uplight_pod_${tag}`,
            makeLatheProfile([[0, 0], [0.026 * S, 0], [0.022 * S, 0.036 * S], [0.016 * S, 0.044 * S], [0, 0.044 * S]], 10), matGold);
        pod.position.set(sgn * (L.plinthW * 0.5 - 0.065 * S), L.chestBaseY + 0.002 * S, L.plinthD * 0.5 - 0.058 * S);
        pod.rotation.set(-0.35, sgn * -0.45, 0);
        const lens = makeMesh(`gallery_uplight_lens_${tag}`, new THREE.SphereGeometry(0.014 * S, 8, 6), matGlow, false);
        lens.position.set(0, 0.040 * S, 0);
        pod.add(lens);
        baseGroup.add(pod);
    }

    // Museum brass plaque mounted proud of plinth front
    const plaqueFrame = markNamedPart(makeMesh('museum_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.068 * S, 0.018 * S, 0.005 * S, 2, 2.5)), matGold));
    mountOnBounds(plaqueFrame, plinthBase, '+z', 0.002 * S, [0, 0.004 * S, 0], baseGroup);
    mountSurfaceDecal('museum_plaque_decal', plaqueFrame, decalPlaque, [0.215 * S, 0.054 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: baseGroup
    });

    // Main Yoroi-Bitsu chest carcass
    const chestBody = markNamedPart(makeMesh('yoroi_bitsu_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chestW, L.chestH, L.chestD, 0.016 * S, 2, L.smooth)), matWood));
    chestBody.position.set(0, L.chestBaseY + L.chestH * 0.5, 0);
    baseGroup.add(chestBody);

    const chestLidTrim = makeMesh('yoroi_bitsu_top_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chestW + 0.028 * S, 0.038 * S, L.chestD + 0.028 * S, 0.012 * S, 2, 2.5)), matLacquer);
    chestLidTrim.position.set(0, L.chestTopY - 0.014 * S, 0);
    baseGroup.add(chestLidTrim);

    // Recessed back & side wainscoting panels for 360-degree detail
    const chestBackPanel = markNamedPart(makeMesh('yoroi_bitsu_back_panel',
        makeRecessedPanel(L.chestW - 0.08 * S, L.chestH - 0.10 * S, 0.026 * S, 0.028 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }), matLacquer));
    chestBackPanel.position.set(0, L.chestBaseY + L.chestH * 0.5, -L.chestD * 0.5 - 0.008 * S);
    baseGroup.add(chestBackPanel);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = makeMesh(`yoroi_bitsu_side_panel_${tag}`,
            makeRecessedPanel(0.026 * S, L.chestH - 0.10 * S, L.chestD - 0.08 * S, 0.026 * S, 0.012 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matLacquer);
        sidePanel.position.set(sgn * (L.chestW * 0.5 + 0.008 * S), L.chestBaseY + L.chestH * 0.5, 0);
        const carryBar = makeMesh(`yoroi_bitsu_handle_${tag}`,
            makeTaperedTube([[0, 0.04 * S, -0.055 * S], [0, -0.02 * S, -0.04 * S], [0, -0.02 * S, 0.04 * S], [0, 0.04 * S, 0.055 * S]], 0.008 * S, 12, 8), matGold);
        carryBar.position.set(sgn * (L.chestW * 0.5 + 0.024 * S), L.chestBaseY + L.chestH * 0.55, 0);
        baseGroup.add(sidePanel, carryBar);
    }

    // Brass corner Kanagu brackets & front clan Kamon medallion
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            for (const py of [L.chestBaseY + 0.045 * S, L.chestTopY - 0.045 * S]) {
                const br = makeMesh(`kanagu_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${py > L.drawerY ? 't' : 'b'}`,
                    makeRoundedBox(0.058 * S, 0.052 * S, 0.058 * S, 0.008 * S, 1, 2.5), matGold);
                br.position.set(sx * (L.chestW * 0.5 - 0.016 * S), py, sz * (L.chestD * 0.5 - 0.016 * S));
                baseGroup.add(br);
            }
        }
    }

    const kamonBoss = markNamedPart(makeMesh('yoroi_bitsu_kamon_boss',
        makeLatheProfile([[0, 0], [0.072 * S, 0], [0.068 * S, 0.014 * S], [0, 0.014 * S]], 16), matGold));
    kamonBoss.rotation.x = Math.PI * 0.5;
    kamonBoss.position.set(0, L.chestTopY - 0.115 * S, L.chestD * 0.5 + 0.002 * S);
    baseGroup.add(kamonBoss);
    mountSurfaceDecal('yoroi_bitsu_kamon_decal', kamonBoss, decalKamon, [0.116 * S, 0.116 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: baseGroup
    });

    // ---- 2. Articulated Sliding Storage Drawer (prismatic_slide) ----
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, L.drawerY, L.chestD * 0.5 - 0.01 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh('yoroi_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('yoroi_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.020 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.007 * S, 2, 2.5)), matLacquer);
    drawerFront.position.set(0, 0, 0.010 * S);
    const drawerLock = makeMesh('yoroi_drawer_lock',
        makeRoundedBox(0.065 * S, 0.065 * S, 0.012 * S, 0.004 * S, 1, 2.5), matGold);
    drawerLock.position.set(0, 0, 0.024 * S);
    drawerOff.add(drawerBox, drawerFront, drawerLock);

    for (const sgn of [-1, 1]) {
        const pull = makeMesh(`yoroi_drawer_pull_${sgn > 0 ? 'l' : 'r'}`,
            makeTaperedTube([[-0.032 * S, 0, 0], [-0.028 * S, -0.022 * S, 0.014 * S], [0.028 * S, -0.022 * S, 0.014 * S], [0.032 * S, 0, 0]], 0.006 * S, 10, 6), matGold);
        pull.position.set(sgn * 0.145 * S, 0.008 * S, 0.024 * S);
        drawerOff.add(pull);
    }

    // Interior props inside drawer: folded silk obi + lacquer scroll
    const obiFold = makeMesh('drawer_folded_obi',
        makeRoundedBox(0.20 * S, 0.042 * S, 0.18 * S, 0.012 * S, 2, 2.3), matOdoshi);
    obiFold.position.set(-0.08 * S, -0.032 * S, -L.drawerD * 0.44);
    const scrollBody = makeMesh('drawer_clan_scroll',
        makeLatheProfile([[0, -0.11 * S], [0.020 * S, -0.11 * S], [0.020 * S, 0.11 * S], [0, 0.11 * S]], 10), matGold);
    scrollBody.rotation.z = Math.PI * 0.5;
    scrollBody.position.set(0.10 * S, -0.036 * S, -L.drawerD * 0.36);
    drawerOff.add(obiFold, scrollBody);

    // ---- 3. Wooden Yoroi-Kake Stand & Armor Assembly ----
    const armorGroup = makeGroup('samurai_armor_assembly');
    animGroup.add(armorGroup);

    const standPost = markNamedPart(makeMesh('yoroi_stand_post',
        makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.056 * S, 0.045 * S], [L.rPost, 0.08 * S],
            [L.rPost * 0.92, L.postH - 0.06 * S], [L.rPost * 1.15, L.postH], [0, L.postH]
        ], 14), matWood));
    standPost.position.set(0, L.chestTopY - 0.02 * S, -0.01 * S);
    armorGroup.add(standPost);

    const crossBar = markNamedPart(makeMesh('yoroi_stand_crossbar',
        makeRoundedBox(L.shoulderSpan + 0.08 * S, 0.042 * S, 0.044 * S, 0.010 * S, 2, 2.5), matWood));
    crossBar.position.set(0, L.shoulderY, -0.01 * S);
    armorGroup.add(crossBar);

    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`yoroi_stand_cap_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.034 * S, 0.048 * S, 0.050 * S, 0.008 * S, 1, 2.5), matGold);
        cap.position.set(sgn * (L.shoulderSpan * 0.5 + 0.045 * S), L.shoulderY, -0.01 * S);
        armorGroup.add(cap);
    }

    // ---- 4. Do (Sculpted Contoured Lamellar Cuirass) ----
    const doProfile = (rx, rz) => {
        const pts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            const ca = Math.cos(a), sa = Math.sin(a);
            const zScale = sa > 0 ? 1.08 : 0.92;
            pts.push([ca * rx, sa * rz * zScale]);
        }
        return pts;
    };
    const doGeo = makeLoftSurface(
        [[0, L.doBotY, 0], [0, L.doBotY + L.doH * 0.28, 0.006 * S], [0, L.doBotY + L.doH * 0.65, 0.012 * S], [0, L.doTopY, 0.004 * S]],
        [
            { t: 0.0, profile: doProfile(L.doRx * 0.90, L.doRz * 0.92), scale: 1.0 },
            { t: 0.30, profile: doProfile(L.doRx * 0.84, L.doRz * 0.88), scale: 1.0 },
            { t: 0.72, profile: doProfile(L.doRx * 1.06, L.doRz * 1.05), scale: 1.0 },
            { t: 1.0, profile: doProfile(L.doRx * 0.96, L.doRz * 0.92), scale: 1.0 }
        ],
        { tubularSeg: 14, radialSeg: 16, smoothCapNormals: true }
    );
    const doCore = markNamedPart(makeMesh('do_cuirass_core', doGeo, matLacquer));
    armorGroup.add(doCore);

    // 4 overlapping horizontal lamellar bands + silk odoshi lacing ribs
    for (let i = 0; i < 4; i++) {
        const frac = i / 3;
        const yBand = L.doBotY + (0.06 + frac * 0.27) * S;
        const stepOut = (0.010 + (3 - i) * 0.003) * S;
        const rx = L.doRx * (0.88 + frac * 0.14) + stepOut;
        const rz = L.doRz * (0.90 + frac * 0.12) + stepOut;
        const lameGeo = makeLoftSurface(
            [[0, yBand - 0.026 * S, 0.005 * S], [0, yBand + 0.026 * S, 0.005 * S]],
            [
                { t: 0, profile: doProfile(rx + 0.004 * S, rz + 0.004 * S), scale: 1 },
                { t: 1, profile: doProfile(rx - 0.004 * S, rz - 0.004 * S), scale: 1 }
            ],
            { tubularSeg: 2, radialSeg: 16 }
        );
        const lame = makeMesh(`do_lamellar_tier_${i}`, lameGeo, i % 2 === 0 ? matOdoshi : matLacquer);
        armorGroup.add(lame);
    }

    // Upper chest plate (Munaita) & waist obi sash
    const munaita = markNamedPart(makeMesh('do_munaita_plate',
        bakeConvexEdgeHighlight(makeCurvedPatch(0.32 * S, 0.105 * S, 0.018 * S, 0.95, 0.15, { segX: 10, segY: 4 })), matGold));
    munaita.position.set(0, L.doTopY - 0.045 * S, L.doRz * 1.05 + 0.014 * S);
    const chestGem = makeMesh('do_chest_crest_stud',
        makeLatheProfile([[0, 0], [0.032 * S, 0], [0.026 * S, 0.014 * S], [0, 0.016 * S]], 12), matLacquer);
    chestGem.rotation.x = Math.PI * 0.5;
    chestGem.position.set(0, L.doTopY - 0.045 * S, L.doRz * 1.05 + 0.026 * S);
    const waistObi = makeMesh('do_waist_obi_belt',
        makeRoundedBox(L.doRx * 1.98, 0.056 * S, L.doRz * 2.02, 0.018 * S, 2, 2.2), matOdoshi);
    waistObi.position.set(0, L.doBotY + 0.022 * S, 0.004 * S);
    armorGroup.add(munaita, chestGem, waistObi);

    // Shoulder straps (Watagami) arching over crossbar
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const strapGeo = makeTaperedTube([
            [sgn * 0.115 * S, L.doTopY - 0.04 * S, L.doRz * 0.85],
            [sgn * 0.125 * S, L.doTopY + 0.062 * S, 0.02 * S],
            [sgn * 0.115 * S, L.doTopY - 0.04 * S, -L.doRz * 0.85]
        ], 0.028 * S, 12, 8, { profile: 'strap', aspect: 0.42 });
        const strap = makeMesh(`do_watagami_strap_${tag}`, strapGeo, matLacquer);
        armorGroup.add(strap);
    }

    // Back focal accent: Agemaki ceremonial crimson bow & twin tassels (back_34 richness)
    const backKnot = markNamedPart(makeMesh('do_back_agemaki_knot',
        makeRoundedBox(0.088 * S, 0.044 * S, 0.034 * S, 0.014 * S, 2, 2.2), matOdoshi));
    backKnot.position.set(0, L.doTopY - 0.10 * S, -L.doRz * 0.98 - 0.024 * S);
    const backRing = makeMesh('do_back_agemaki_ring',
        makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.012 * S], [0, 0.012 * S]], 10), matGold);
    backRing.rotation.x = -Math.PI * 0.5;
    backRing.position.set(0, L.doTopY - 0.065 * S, -L.doRz * 0.98 - 0.012 * S);
    armorGroup.add(backKnot, backRing);
    for (const sgn of [-1, 1]) {
        const tassel = makeMesh(`do_back_tassel_${sgn > 0 ? 'l' : 'r'}`,
            makeTaperedTube([
                [sgn * 0.028 * S, L.doTopY - 0.11 * S, -L.doRz * 0.98 - 0.026 * S],
                [sgn * 0.045 * S, L.doTopY - 0.21 * S, -L.doRz * 0.98 - 0.036 * S],
                [sgn * 0.052 * S, L.doTopY - 0.31 * S, -L.doRz * 0.98 - 0.032 * S]
            ], [0.010 * S, 0.012 * S, 0.018 * S], 10, 8), matOdoshi);
        armorGroup.add(tassel);
    }

    // ---- 5. Kusazuri (4 Tiered Tasset Skirt Panels) ----
    const tassetDirs = [
        { tag: 'front', x: 0, z: L.doRz * 0.96, ry: 0, w: 0.26 * S },
        { tag: 'back', x: 0, z: -L.doRz * 0.94, ry: Math.PI, w: 0.26 * S },
        { tag: 'l', x: L.doRx * 0.92, z: 0, ry: Math.PI * 0.5, w: 0.21 * S },
        { tag: 'r', x: -L.doRx * 0.92, z: 0, ry: -Math.PI * 0.5, w: 0.21 * S }
    ];
    for (const td of tassetDirs) {
        const tGroup = makeGroup(`kusazuri_panel_${td.tag}`);
        tGroup.position.set(td.x, L.kusazuriTopY, td.z);
        tGroup.rotation.set(0, td.ry, 0);
        for (let tier = 0; tier < 3; tier++) {
            const tw = td.w * (1.0 + tier * 0.09);
            const ty = -(0.042 + tier * 0.074) * S;
            const tz = (0.016 + tier * 0.014) * S;
            const plate = makeMesh(`kusazuri_${td.tag}_tier_${tier}`,
                bakeConvexEdgeHighlight(makeCurvedPatch(tw, 0.076 * S, 0.014 * S, 0.55, 0.08, { segX: 8, segY: 3 })),
                tier === 1 ? matOdoshi : matLacquer);
            plate.position.set(0, ty, tz);
            plate.rotation.x = -0.14;
            tGroup.add(plate);
        }
        const trimBar = makeMesh(`kusazuri_${td.tag}_hem`,
            makeRoundedBox(td.w * 1.18, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.5), matGold);
        trimBar.position.set(0, -0.228 * S, 0.052 * S);
        tGroup.add(trimBar);
        armorGroup.add(tGroup);
    }

    // ---- 6. Sode (Articulated Layered Shoulder Pauldrons) ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sodePivot = markNamedPart(mountPivotAtLocal(`sode_${tag}_pivot`, armorGroup, [sgn * L.shoulderX, L.shoulderY + 0.01 * S, -0.005 * S], {
            role: 'pauldron_swing', kind: 'rigid_pivot', axes: ['z'],
            limitsDeg: { z: sgn > 0 ? [-10, 35] : [-35, 10] }
        }));
        const sodeOff = makeOffsetGroup(sodePivot, `sode_${tag}_offset`, { rot: [0, 0, sgn * 0.16] });
        const sodeCap = makeMesh(`sode_${tag}_top_cap`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.028 * S, 0.21 * S, 0.008 * S, 2, 2.5)), matGold);
        sodeCap.position.set(sgn * 0.022 * S, 0.016 * S, 0);
        sodeOff.add(sodeCap);

        for (let k = 0; k < 4; k++) {
            const pMesh = makeMesh(`sode_${tag}_lame_${k}`,
                bakeConvexEdgeHighlight(makeCurvedPatch(0.21 * S * (1 + k * 0.04), 0.072 * S, 0.014 * S, 0.65, 0.10, { segX: 8, segY: 3 })),
                k % 2 === 1 ? matOdoshi : matLacquer);
            pMesh.rotation.y = sgn * Math.PI * 0.5;
            pMesh.position.set(sgn * (0.042 + k * 0.009) * S, -(0.036 + k * 0.062) * S, 0);
            sodeOff.add(pMesh);
        }

        // Suspended Kote vambrace sleeve beneath Sode
        const kote = makeMesh(`kote_vambrace_${tag}`,
            makeLatheProfile([[0, 0], [0.046 * S, 0], [0.056 * S, 0.20 * S], [0.042 * S, 0.22 * S], [0, 0.22 * S]], 10), matIron);
        kote.position.set(sgn * 0.012 * S, -0.44 * S, 0.015 * S);
        sodeOff.add(kote);
    }

    // ---- 7. Kabuto Helmet, Shikoro Neck Guard, Menpo Mask & Crest ----
    const kabutoPivot = markNamedPart(mountPivotAtLocal('kabuto_pivot', armorGroup, [0, L.kabutoY, -0.005 * S], {
        role: 'helmet_turntable', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [-35, 35] }
    }));

    const hachiGeo = makeLatheProfile([
        [0, 0], [L.rHelm * 0.94, 0], [L.rHelm * 1.02, 0.04 * S],
        [L.rHelm * 0.96, 0.105 * S], [L.rHelm * 0.68, 0.158 * S],
        [L.rHelm * 0.28, L.helmH], [0, L.helmH]
    ], 18);
    const kabutoBowl = markNamedPart(makeMesh('kabuto_hachi_bowl', hachiGeo, matIron));
    kabutoPivot.add(kabutoBowl);

    // Top tehen brass ring & 8 forged radial ribs
    const tehenRing = makeMesh('kabuto_tehen_ring',
        makeLatheProfile([[0, 0], [0.042 * S, 0], [0.036 * S, 0.018 * S], [0, 0.018 * S]], 12), matGold);
    tehenRing.position.set(0, L.helmH - 0.004 * S, 0);
    kabutoPivot.add(tehenRing);

    for (let r = 0; r < 8; r++) {
        const ang = (r / 8) * Math.PI * 2;
        const rib = makeMesh(`kabuto_rib_${r}`,
            makeTaperedTube([
                [Math.sin(ang) * L.rHelm * 0.22, L.helmH - 0.004 * S, Math.cos(ang) * L.rHelm * 0.22],
                [Math.sin(ang) * L.rHelm * 0.82, 0.125 * S, Math.cos(ang) * L.rHelm * 0.82],
                [Math.sin(ang) * L.rHelm * 1.03, 0.025 * S, Math.cos(ang) * L.rHelm * 1.03]
            ], 0.006 * S, 8, 6), matGold);
        kabutoPivot.add(rib);
    }

    // Mabizashi front brow peak
    const mabizashi = markNamedPart(makeMesh('kabuto_mabizashi_peak',
        bakeConvexEdgeHighlight(makeCurvedPatch(0.24 * S, 0.068 * S, 0.014 * S, 1.35, 0.22, { segX: 10, segY: 3 })), matLacquer));
    mabizashi.position.set(0, 0.026 * S, L.rHelm * 0.98 + 0.016 * S);
    mabizashi.rotation.x = 0.42;
    kabutoPivot.add(mabizashi);

    // Sweeping Shikoro neck guard (3 cascading rear/side tiers)
    for (let t = 0; t < 3; t++) {
        const shikoroW = (0.36 + t * 0.055) * S;
        const shikoro = makeMesh(`kabuto_shikoro_tier_${t}`,
            bakeConvexEdgeHighlight(makeCurvedPatch(shikoroW, 0.062 * S, 0.012 * S, 1.65 - t * 0.14, 0.12, { segX: 12, segY: 3 })),
            t === 1 ? matOdoshi : matLacquer);
        shikoro.rotation.y = Math.PI;
        shikoro.rotation.x = 0.26;
        shikoro.position.set(0, -(0.008 + t * 0.044) * S, -(L.rHelm * 0.72 + t * 0.022 * S));
        kabutoPivot.add(shikoro);
    }

    // Menpo armored face mask & throat guard
    const menpo = markNamedPart(makeMesh('kabuto_menpo_mask',
        bakeConvexEdgeHighlight(makeCurvedPatch(0.165 * S, 0.095 * S, 0.016 * S, 2.1, 0.35, { segX: 10, segY: 4 })), matIron));
    menpo.position.set(0, -0.055 * S, L.rHelm * 0.72);
    const menpoTrim = makeMesh('kabuto_menpo_mustache',
        makeRoundedBox(0.12 * S, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.4), matGold);
    menpoTrim.position.set(0, -0.042 * S, L.rHelm * 0.72 + 0.024 * S);
    const throatGuard = makeMesh('kabuto_yodarekake_guard',
        makeCurvedPatch(0.15 * S, 0.065 * S, 0.012 * S, 1.2, 0.1, { segX: 8, segY: 3 }), matOdoshi);
    throatGuard.position.set(0, -0.118 * S, L.rHelm * 0.68);
    throatGuard.rotation.x = -0.22;
    kabutoPivot.add(menpo, menpoTrim, throatGuard);

    // Structural Crest Variations (crestStyle knob adds/removes meshes)
    const crestMount = makeMesh('kabuto_maedate_mount',
        bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.052 * S, 0.026 * S, 0.008 * S, 2, 2.5)), matGold);
    crestMount.position.set(0, 0.072 * S, L.rHelm * 0.96 + 0.010 * S);
    kabutoPivot.add(crestMount);

    if (crestStyle === 'crescent_horns') {
        const hornPts = [
            [0.01 * S, 0.0], [0.06 * S, 0.02 * S], [0.16 * S, 0.11 * S],
            [0.24 * S, 0.24 * S], [0.22 * S, 0.28 * S], [0.14 * S, 0.17 * S],
            [0.05 * S, 0.08 * S], [0.0, 0.05 * S]
        ];
        const hornGeoL = bakeConvexEdgeHighlight(makeBeveledExtrude(hornPts, 0.014 * S, 0.004 * S, { bevelSegments: 2 }));
        const hornPtsR = hornPts.map(([x, y]) => [-x, y]).reverse();
        const hornGeoR = bakeConvexEdgeHighlight(makeBeveledExtrude(hornPtsR, 0.014 * S, 0.004 * S, { bevelSegments: 2 }));
        const hornL = markNamedPart(makeMesh('kabuto_kuwagata_l', hornGeoL, matGold));
        const hornR = markNamedPart(makeMesh('kabuto_kuwagata_r', hornGeoR, matGold));
        hornL.position.set(0, 0.065 * S, L.rHelm * 0.98 + 0.016 * S);
        hornR.position.set(0, 0.065 * S, L.rHelm * 0.98 + 0.016 * S);
        const centerJewel = makeMesh('kabuto_maedate_jewel',
            makeLatheProfile([[0, 0], [0.026 * S, 0], [0.022 * S, 0.018 * S], [0, 0.022 * S]], 12), matLacquer);
        centerJewel.rotation.x = Math.PI * 0.5;
        centerJewel.position.set(0, 0.074 * S, L.rHelm * 0.98 + 0.024 * S);
        kabutoPivot.add(hornL, hornR, centerJewel);
    } else if (crestStyle === 'sun_disc') {
        const sunDisc = markNamedPart(makeMesh('kabuto_sun_disc',
            makeLatheProfile([[0, 0], [0.095 * S, 0], [0.092 * S, 0.016 * S], [0, 0.016 * S]], 20), matGold));
        sunDisc.rotation.x = Math.PI * 0.5;
        sunDisc.position.set(0, 0.145 * S, L.rHelm * 0.96 + 0.018 * S);
        const sunCore = makeMesh('kabuto_sun_core',
            makeLatheProfile([[0, 0], [0.048 * S, 0], [0.045 * S, 0.020 * S], [0, 0.020 * S]], 16), matLacquer);
        sunCore.rotation.x = Math.PI * 0.5;
        sunCore.position.set(0, 0.145 * S, L.rHelm * 0.96 + 0.022 * S);
        kabutoPivot.add(sunDisc, sunCore);
    } else {
        const stud = makeMesh('kabuto_minimal_stud',
            makeLatheProfile([[0, 0], [0.032 * S, 0], [0.024 * S, 0.022 * S], [0, 0.026 * S]], 12), matGold);
        stud.rotation.x = Math.PI * 0.5;
        stud.position.set(0, 0.072 * S, L.rHelm * 0.96 + 0.020 * S);
        kabutoPivot.add(stud);
    }

    // ---- 8. Asymmetric Side Katana Display Rack (hasKatanaRack knob) ----
    if (hasKatanaRack) {
        const rackX = -L.chestW * 0.5 - 0.075 * S;
        const katanaGroup = makeGroup('side_katana_display');
        animGroup.add(katanaGroup);

        makeStrutBetween('katana_bracket_low',
            [-L.chestW * 0.5 + 0.01 * S, L.chestBaseY + 0.10 * S, -0.05 * S],
            [rackX, L.chestBaseY + 0.10 * S, -0.05 * S], 0.014 * S, matIron, { parent: katanaGroup });
        makeStrutBetween('katana_bracket_high',
            [-L.chestW * 0.5 + 0.01 * S, L.chestTopY - 0.08 * S, 0.04 * S],
            [rackX, L.chestTopY - 0.08 * S, 0.04 * S], 0.014 * S, matIron, { parent: katanaGroup });

        const saya = markNamedPart(makeMesh('katana_scabbard_saya',
            makeTaperedTube([
                [rackX, L.chestBaseY + 0.02 * S, -0.10 * S],
                [rackX, L.chestTopY + 0.02 * S, 0.01 * S],
                [rackX, L.chestTopY + 0.24 * S, 0.12 * S]
            ], [0.015 * S, 0.018 * S, 0.019 * S], 14, 10, { profile: 'ribbon', aspect: 0.62 }), matLacquer));
        const tsuba = makeMesh('katana_tsuba_guard',
            makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.010 * S], [0, 0.010 * S]], 14), matGold);
        tsuba.position.set(rackX, L.chestTopY + 0.245 * S, 0.122 * S);
        tsuba.rotation.x = 0.45;
        const tsuka = makeMesh('katana_tsuka_hilt',
            makeTaperedTube([
                [rackX, L.chestTopY + 0.25 * S, 0.124 * S],
                [rackX, L.chestTopY + 0.44 * S, 0.215 * S]
            ], [0.016 * S, 0.018 * S], 8, 8, { profile: 'ribbon', aspect: 0.65 }), matOdoshi);
        const kashira = makeMesh('katana_kashira_pommel',
            makeRoundedBox(0.026 * S, 0.024 * S, 0.036 * S, 0.006 * S, 1, 2.4), matGold);
        kashira.position.set(rackX, L.chestTopY + 0.445 * S, 0.218 * S);
        kashira.rotation.x = 0.45;
        katanaGroup.add(saya, tsuba, tsuka, kashira);
    }

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.chestTopY + 0.005 * S, L.chestD * 0.34], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.42], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('top_stack', kabutoPivot, [0, L.helmH + 0.03 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(baseGroup, { name: 'col_yoroi_chest', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(armorGroup, { name: 'col_yoroi_armor', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}