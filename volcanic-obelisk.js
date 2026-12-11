// Asset: volcanic_obelisk | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Monumental obsidian-and-basalt volcanic obelisk with stepped plinth, runic tablets, helical magma conduit, and toggleable braziers.
export const meta = {
    id: 'volcanic_obelisk',
    name: 'Volcanic Obelisk',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_monument', 'night_glow', 'equippable_sockets'],
    sceneTags: ['volcanic', 'obelisk', 'lava', 'monument', 'obsidian', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_magma', options: ['obsidian_magma', 'ash_amber', 'sulfur_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.8, max: 6.0, step: 0.4 },
        hasRunicBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Magma Spire', values: { colorway: 'obsidian_magma', accentColor: '', spireHeight: 4.8, hasRunicBraziers: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Ash Monolith', values: { colorway: 'ash_amber', accentColor: '', spireHeight: 3.8, hasRunicBraziers: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Caldera Obelisk', values: { colorway: 'obsidian_magma', accentColor: '', spireHeight: 6.0, hasRunicBraziers: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Eruption Night Spire', values: { colorway: 'sulfur_cobalt', accentColor: '#FF5A1F', spireHeight: 5.2, hasRunicBraziers: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Amber Pillar', values: { colorway: 'ash_amber', accentColor: '#FF9E2C', spireHeight: 4.4, hasRunicBraziers: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['volcanic_lava_bridge', 'obsidian_fire_brazier', 'magma_crystal_cluster', 'lava_golem_guardian'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeImplicitBlob, makeSmoothBlob, makeFaceted, makeStrutBetween,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, registerStyleUpdater,
        registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_magma', 'ash_amber', 'sulfur_cobalt'], 'obsidian_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 3.8, 6.0, 4.8);
    const hasRunicBraziers = options.hasRunicBraziers !== undefined ? Boolean(options.hasRunicBraziers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, hasRunicBraziers, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_magma: {
            obsidian: '#262A34', basalt: '#404550', ash: '#645E5A',
            bronze: '#C28E44', iron: '#353A44', magma: '#FF5A1F', crystal: '#FF7D3B'
        },
        ash_amber: {
            obsidian: '#332F2D', basalt: '#544E4A', ash: '#7C7268',
            bronze: '#D4A24C', iron: '#3E3B39', magma: '#FF9E2C', crystal: '#FFB84D'
        },
        sulfur_cobalt: {
            obsidian: '#1F2536', basalt: '#363E4F', ash: '#586272',
            bronze: '#9BB2C2', iron: '#2D3442', magma: '#00E5FF', crystal: '#5CEEFF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_magma;
    const magmaHex = resolveHex(accentColor, pal.magma);

    const plinthH = 0.34 * S;
    const tier2H = 0.36 * S;
    const collarH = 0.34 * S;
    const shaftBotY = plinthH + tier2H + collarH - 0.08 * S;
    const shaftH = spireHeight * S;
    const shaftTopY = shaftBotY + shaftH;
    const pyrH = 1.15 * S;
    const apexY = shaftTopY + 0.38 * S + pyrH;

    const L = strictLayout({
        S,
        plinthW: 3.8 * S, plinthH, plinthD: 3.8 * S,
        tier2W: 2.75 * S, tier2H, tier2D: 2.75 * S,
        collarW: 1.92 * S, collarH, collarD: 1.92 * S,
        shaftW: 1.46 * S, shaftH, shaftD: 1.46 * S, shaftTaper: 0.58,
        shaftBotY, shaftTopY, pyrH, apexY,
        hasRunicBraziers
    });

    const matObsidian = makeMat('mat_obelisk_obsidian', 'primary_surface', {
        color: pal.obsidian, roughness: 0.34, metalness: 0.14, hdrClearcoat: 0.35, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matBasalt = makeMat('mat_obelisk_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.88, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
    });
    const matAsh = makeMat('mat_obelisk_ash', 'stone_mineral', {
        color: pal.ash, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matBronze = makeMat('mat_obelisk_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_obelisk_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matMagma = makeMat('mat_obelisk_magma', 'emissive_core', {
        color: magmaHex, roughness: 0.14, metalness: 0.05,
        emissive: magmaHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.38,
        nightEmissive: magmaHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matMagma, { pulseHz: 0.65, pulseAmpRange: [0.84, 1.16] });

    const matCrystal = makeMat('mat_obelisk_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.78, depthWrite: false,
        emissive: magmaHex, emissiveIntensity: nightMode ? 0.65 : 0.14,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.14,
        nightEmissive: magmaHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    const runeDecalMat = makeCanvasDecal('mat_obelisk_rune_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: pal.obsidian, primaryColor: pal.bronze, accentColor: magmaHex
        });
        ctx2d.strokeStyle = magmaHex;
        ctx2d.lineWidth = Math.max(4, w * 0.022);
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.68, h * 0.44);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.32, h * 0.44);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.46, w * 0.11, 0, Math.PI * 2);
        ctx2d.stroke();
    }, {
        width: 512, height: 512, roughness: 0.34, metalness: 0.24,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.18,
        nightEmissive: magmaHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_magma;
        const g = rHex(applied.accentColor, p.magma);
        if (matByName.mat_obelisk_obsidian) matByName.mat_obelisk_obsidian.color.set(p.obsidian);
        if (matByName.mat_obelisk_basalt) matByName.mat_obelisk_basalt.color.set(p.basalt);
        if (matByName.mat_obelisk_ash) matByName.mat_obelisk_ash.color.set(p.ash);
        if (matByName.mat_obelisk_bronze) matByName.mat_obelisk_bronze.color.set(p.bronze);
        if (matByName.mat_obelisk_iron) matByName.mat_obelisk_iron.color.set(p.iron);
        if (matByName.mat_obelisk_magma) {
            matByName.mat_obelisk_magma.color.set(g);
            setDayEmissive(matByName.mat_obelisk_magma, g, 0.38);
            setNightEmissive(matByName.mat_obelisk_magma, g, 1.55);
        }
        if (matByName.mat_obelisk_crystal) {
            matByName.mat_obelisk_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_obelisk_crystal, g, 0.14);
            setNightEmissive(matByName.mat_obelisk_crystal, g, 0.65);
        }
        if (matByName.mat_obelisk_rune_plaque) {
            setDayEmissive(matByName.mat_obelisk_rune_plaque, g, 0.18);
            setNightEmissive(matByName.mat_obelisk_rune_plaque, g, 1.15);
        }
    });

    const evalShaftHalfW = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.shaftBotY) / L.shaftH));
        return L.shaftW * 0.5 * (1 - (1 - L.shaftTaper) * u);
    };

    const plinthNodes = [];
    const shaftNodes = [];

    // 1. Stepped Volcanic Plinth & Ceremonial Steps
    const plinthBase = markNamedPart(makeMesh('obelisk_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.11 * S, 2, 2.38, 0.94), matBasalt));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);
    plinthNodes.push(plinthBase);

    const tier2Y = L.plinthH - 0.03 * S + L.tier2H * 0.5;
    const plinthTier2 = markNamedPart(makeMesh('obelisk_plinth_tier2', makeRoundedBox(L.tier2W, L.tier2H, L.tier2D, 0.09 * S, 2, 2.42, 0.92), matAsh));
    plinthTier2.position.set(0, tier2Y, 0);
    animGroup.add(plinthTier2);
    plinthNodes.push(plinthTier2);

    const collarY = L.plinthH + L.tier2H - 0.05 * S + L.collarH * 0.5;
    const plinthCollar = markNamedPart(makeMesh('obelisk_pedestal_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.07 * S, 2, 2.48, 0.90)), matBasalt));
    plinthCollar.position.set(0, collarY, 0);
    animGroup.add(plinthCollar);
    plinthNodes.push(plinthCollar);

    const collarTrim = makeMesh('obelisk_collar_bronze_rim', bakeConvexEdgeHighlight(makeRoundedBox(L.collarW - 0.06 * S, 0.09 * S, L.collarD - 0.06 * S, 0.025 * S, 2, 2.5)), matBronze);
    collarTrim.position.set(0, L.plinthH + L.tier2H + L.collarH - 0.08 * S, 0);
    animGroup.add(collarTrim);

    const buttGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.58 * S, 0.36 * S, 0.04 * S, 2, 2.45, 0.78));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`plinth_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttGeo, matBasalt);
            b.position.set(sx * (L.tier2W * 0.44), L.plinthH + 0.24 * S, sz * (L.tier2D * 0.44));
            b.rotation.y = Math.PI * 0.25;
            animGroup.add(b);
        }
    }
    buttGeo.dispose();

    const step1 = markNamedPart(makeMesh('obelisk_step_low', makeRoundedBox(1.52 * S, 0.22 * S, 0.56 * S, 0.04 * S, 2, 2.45), matBasalt));
    step1.position.set(0, 0.11 * S, L.plinthD * 0.5 - 0.12 * S);
    const step2 = makeMesh('obelisk_step_high', makeRoundedBox(1.24 * S, 0.24 * S, 0.48 * S, 0.04 * S, 2, 2.45), matAsh);
    step2.position.set(0, L.plinthH + 0.08 * S, L.tier2D * 0.5 + 0.08 * S);
    animGroup.add(step1, step2);
    plinthNodes.push(step1);

    const chanGeo = makeRoundedBox(0.14 * S, 0.06 * S, 0.54 * S, 0.02 * S, 1, 2.5);
    for (const [ci, cx, cz, ry] of [
        [1, 0, L.collarD * 0.5 + 0.14 * S, 0],
        [2, 0, -(L.collarD * 0.5 + 0.14 * S), 0],
        [3, L.collarW * 0.5 + 0.14 * S, 0, Math.PI * 0.5],
        [4, -(L.collarW * 0.5 + 0.14 * S), 0, Math.PI * 0.5]
    ]) {
        const ch = makeMesh(`magma_channel_${ci}`, chanGeo, matMagma, false);
        ch.position.set(cx, L.plinthH + L.tier2H - 0.02 * S, cz);
        ch.rotation.y = ry;
        animGroup.add(ch);
    }
    chanGeo.dispose();

    // 2. Tapered Monolithic Obsidian Shaft, Corner Ribs, Bands & Helical Conduit
    const shaftMesh = markNamedPart(makeMesh('obelisk_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.09 * S, 2, 2.45, L.shaftTaper)), matObsidian));
    shaftMesh.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);
    shaftNodes.push(shaftMesh);

    const rRibBot = evalShaftHalfW(L.shaftBotY + 0.06 * S) - 0.05 * S;
    const rRibTop = evalShaftHalfW(L.shaftTopY - 0.10 * S) - 0.04 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `shaft_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * rRibBot, L.shaftBotY + 0.04 * S, sz * rRibBot],
                [sx * rRibTop, L.shaftTopY - 0.08 * S, sz * rRibTop],
                [0.095 * S, 0.068 * S],
                matBasalt,
                { parent: animGroup, embed: 0.05 * S, radialSeg: 8 }
            );
        }
    }

    const rivetGeo = makeSmoothBlob(0.048 * S, { wSeg: 8, hSeg: 6, amp: 0.04 });
    for (const [bi, frac] of [[1, 0.24], [2, 0.72]]) {
        const by = L.shaftBotY + L.shaftH * frac;
        const bw = evalShaftHalfW(by) * 2 + 0.11 * S;
        const band = markNamedPart(makeMesh(`obelisk_bronze_band_${bi}`, bakeConvexEdgeHighlight(makeRoundedBox(bw, 0.18 * S, bw, 0.03 * S, 2, 2.5)), matBronze));
        band.position.set(0, by, 0);
        animGroup.add(band);
        const rOff = bw * 0.5 + 0.01 * S;
        for (const [ri, rx, rz] of [[1, 0, rOff], [2, 0, -rOff], [3, rOff, 0], [4, -rOff, 0]]) {
            const rv = makeMesh(`band_${bi}_rivet_${ri}`, rivetGeo, matIron);
            rv.position.set(rx, by, rz);
            animGroup.add(rv);
        }
    }
    rivetGeo.dispose();

    const spiralGeo = wrapRibbonOnSurface(
        (y) => evalShaftHalfW(y) * 1.18,
        L.shaftBotY + L.shaftH * 0.14,
        L.shaftBotY + L.shaftH * 0.86,
        { turns: 1.25, samples: 44, thickness: 0.048 * S, width: 0.095 * S, embed: 0.018 * S, startDeg: 35, profile: 'strap' }
    );
    const spiralTrim = markNamedPart(makeMesh('obelisk_magma_spiral', spiralGeo, matBronze));
    animGroup.add(spiralTrim);

    // 3. Recessed Runic Tablets (+Z Hero Front & -Z Back) + Side Lava Vents (±X)
    const slopeZ = Math.atan2(L.shaftD * 0.5 * (1 - L.shaftTaper), L.shaftH);
    const tabY = L.shaftBotY + L.shaftH * 0.48;
    const tabH = 1.06 * S, tabW = 0.68 * S, tabD = 0.14 * S;
    const tabWallZ = evalShaftHalfW(tabY - tabH * 0.5);
    const tabGeo = makeRecessedPanel(tabW, tabH, tabD, 0.08 * S, 0.07 * S, 0.018 * S);

    const frontTablet = markNamedPart(makeMesh('obelisk_rune_tablet_front', tabGeo, matBasalt));
    frontTablet.position.set(0, tabY, tabWallZ + tabD * 0.5 - 0.03 * S);
    frontTablet.rotation.x = -slopeZ;
    animGroup.add(frontTablet);
    mountSurfaceDecal('obelisk_front_rune_decal', frontTablet, runeDecalMat, [0.46 * S, 0.82 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.008 * S, parent: animGroup
    });

    const backTablet = markNamedPart(makeMesh('obelisk_rune_tablet_back', tabGeo, matBasalt));
    backTablet.position.set(0, tabY, -(tabWallZ + tabD * 0.5 - 0.03 * S));
    backTablet.rotation.set(0, Math.PI, 0);
    backTablet.rotateX(-slopeZ);
    animGroup.add(backTablet);
    mountSurfaceDecal('obelisk_back_rune_decal', backTablet, runeDecalMat, [0.46 * S, 0.82 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.008 * S, parent: animGroup
    });
    tabGeo.dispose();

    const ventY = L.shaftBotY + L.shaftH * 0.48;
    const ventH = 1.18 * S, ventW = 0.34 * S, ventD = 0.12 * S;
    const ventWallX = evalShaftHalfW(ventY - ventH * 0.5);
    const ventFrameGeo = makeRecessedPanel(ventD, ventH, ventW, 0.06 * S, 0.06 * S, 0.015 * S, { upAxis: '+x' });
    const ventCoreGeo = makeRoundedBox(0.05 * S, ventH - 0.18 * S, ventW - 0.16 * S, 0.015 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const vf = makeMesh(`obelisk_lava_vent_${sgn > 0 ? 'l' : 'r'}`, ventFrameGeo, matIron);
        vf.position.set(sgn * (ventWallX + ventD * 0.5 - 0.03 * S), ventY, 0);
        if (sgn < 0) vf.rotation.y = Math.PI;
        vf.rotation.z = sgn * slopeZ;
        const vc = makeMesh(`obelisk_vent_core_${sgn > 0 ? 'l' : 'r'}`, ventCoreGeo, matMagma, false);
        vc.position.set(sgn * (ventWallX + 0.025 * S), ventY, 0);
        vc.rotation.z = sgn * slopeZ;
        animGroup.add(vf, vc);
    }
    ventFrameGeo.dispose(); ventCoreGeo.dispose();

    // 4. Crown Collar, Glowing Magma Beacon Core & Faceted Obsidian Pyramidion
    const topHalfW = evalShaftHalfW(L.shaftTopY);
    const crownCollar = markNamedPart(makeMesh('obelisk_crown_collar', bakeConvexEdgeHighlight(makeRoundedBox(topHalfW * 2 + 0.24 * S, 0.22 * S, topHalfW * 2 + 0.24 * S, 0.04 * S, 2, 2.48, 1.08)), matBronze));
    crownCollar.position.set(0, L.shaftTopY + 0.06 * S, 0);
    animGroup.add(crownCollar);
    shaftNodes.push(crownCollar);

    const coreCenterY = L.shaftTopY + 0.36 * S;
    const beaconPivot = mountPivotAtLocal('beacon_core_pivot', animGroup, [0, coreCenterY, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 0.7 }
    });
    const coreGeo = makeFaceted(makeSmoothBlob(0.26 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.0, scaleY: 1.35, scaleZ: 1.0 }));
    const coreGem = markNamedPart(makeMesh('obelisk_magma_core', coreGeo, matMagma, false));
    coreGem.userData.allowFloat = true;
    beaconPivot.add(coreGem);

    const prongRBot = topHalfW + 0.04 * S;
    const prongRTop = topHalfW * 0.78;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `crown_prong_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * prongRBot, L.shaftTopY + 0.10 * S, sz * prongRBot],
                [sx * prongRTop, L.shaftTopY + 0.56 * S, sz * prongRTop],
                [0.085 * S, 0.065 * S],
                matIron,
                { parent: animGroup, embed: 0.04 * S, radialSeg: 8 }
            );
        }
    }

    const rPyrBase = topHalfW * 1.38;
    const pyrLathe = makeLatheProfile([
        [0, 0],
        [rPyrBase, 0.04 * S],
        [rPyrBase * 0.86, 0.22 * S],
        [rPyrBase * 0.12, L.pyrH - 0.05 * S],
        [0, L.pyrH]
    ], 4);
    const pyrGeo = bakeConvexEdgeHighlight(makeFaceted(pyrLathe));
    const pyramidion = markNamedPart(makeMesh('obelisk_pyramidion', pyrGeo, matObsidian));
    pyramidion.position.set(0, L.shaftTopY + 0.50 * S, 0);
    pyramidion.rotation.y = Math.PI * 0.25;
    animGroup.add(pyramidion);
    shaftNodes.push(pyramidion);

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.11 * S, 0.05 * S], [0.07 * S, 0.16 * S], [0.02 * S, 0.34 * S], [0, 0.38 * S]
    ], 8));
    const finial = makeMesh('obelisk_apex_finial', finialGeo, matBronze);
    finial.position.set(0, L.shaftTopY + 0.50 * S + L.pyrH - 0.04 * S, 0);
    animGroup.add(finial);
    shaftNodes.push(finial);

    // 5. Hero Asymmetric Volcanic Boulder Outcrop & Crystal Shards (Clamped Inside Plinth)
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.24 * S, 0], r: 0.34 * S },
        { op: 'add', pos: [0.22 * S, 0.16 * S, 0.14 * S], r: 0.24 * S },
        { op: 'add', pos: [-0.18 * S, 0.18 * S, -0.14 * S], r: 0.22 * S },
        { op: 'sub', pos: [0.08 * S, 0.38 * S, 0.12 * S], r: 0.14 * S }
    ], { resolution: 16, blend: 0.14, noiseAmp: 0.025, seed: 17 })));
    const boulderOutcrop = markNamedPart(makeMesh('volcanic_boulder_outcrop', rockGeo, matBasalt));
    boulderOutcrop.position.set(-L.plinthW * 0.34, L.plinthH - 0.04 * S, L.plinthD * 0.22);
    boulderOutcrop.rotation.y = 0.42;
    animGroup.add(boulderOutcrop);

    const shardGeo = makeFaceted(makeLatheProfile([
        [0, 0], [0.11 * S, 0.10 * S], [0.09 * S, 0.48 * S], [0.02 * S, 0.68 * S], [0, 0.72 * S]
    ], 5));
    for (const [si, sx, sy, sz, rx, rz, sc] of [
        [1, -L.plinthW * 0.33, L.plinthH + 0.16 * S, L.plinthD * 0.24, 0.22, 0.28, 1.0],
        [2, -L.plinthW * 0.27, L.plinthH + 0.12 * S, L.plinthD * 0.30, -0.18, -0.24, 0.76]
    ]) {
        const sh = makeMesh(`volcanic_crystal_shard_${si}`, shardGeo, matCrystal, false);
        sh.position.set(sx, sy, sz);
        sh.rotation.set(rx, si * 0.9, rz);
        sh.scale.setScalar(sc);
        animGroup.add(sh);
    }

    const cairnGeo = makeFaceted(makeSmoothBlob(0.28 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.3, scaleY: 0.78, scaleZ: 1.1, seed: 31 }));
    const backCairn = makeMesh('volcanic_back_cairn', cairnGeo, matAsh);
    backCairn.position.set(L.plinthW * 0.32, L.plinthH + 0.10 * S, -L.plinthD * 0.30);
    backCairn.rotation.y = (rand() - 0.5) * 0.5;
    animGroup.add(backCairn);

    // 6. Toggleable Structure Knob: Twin Runic Braziers, Anchor Chains & Side Stele
    if (L.hasRunicBraziers) {
        const brazierGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.24 * S, 0.02 * S],
            [0.18 * S, 0.14 * S],
            [0.12 * S, 0.42 * S],
            [0.28 * S, 0.66 * S],
            [0.31 * S, 0.76 * S],
            [0.22 * S, 0.78 * S],
            [0, 0.64 * S]
        ], 8));
        const emberGeo = makeFaceted(makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.0, scaleY: 0.62, scaleZ: 1.0, seed: 9 }));
        const bxAbs = L.plinthW * 0.5 - 0.44 * S;
        const bzFront = L.plinthD * 0.5 - 0.44 * S;
        const bandLowY = L.shaftBotY + L.shaftH * 0.24;
        const bandLowHalf = evalShaftHalfW(bandLowY) + 0.04 * S;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * bxAbs;
            const brazier = markNamedPart(makeMesh(`runic_brazier_${tag}`, brazierGeo, matBronze));
            brazier.position.set(bx, L.plinthH - 0.03 * S, bzFront);
            const ember = makeMesh(`brazier_ember_${tag}`, emberGeo, matMagma, false);
            ember.position.set(bx, L.plinthH + 0.69 * S, bzFront);
            animGroup.add(brazier, ember);

            makeStrutBetween(
                `brazier_anchor_chain_${tag}`,
                [bx, L.plinthH + 0.54 * S, bzFront],
                [sgn * bandLowHalf, bandLowY, bandLowHalf],
                0.024 * S,
                matIron,
                { parent: animGroup, embed: 0.03 * S, radialSeg: 6 }
            );
        }
        brazierGeo.dispose(); emberGeo.dispose();

        const sideStele = markNamedPart(makeMesh('volcanic_side_stele', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 1.18 * S, 0.22 * S, 0.04 * S, 2, 2.45, 0.76)), matObsidian));
        sideStele.position.set(L.plinthW * 0.34, L.plinthH + 0.52 * S, -0.10 * S);
        sideStele.rotation.set(0.04, -0.32, -0.06);
        animGroup.add(sideStele);

        const extraShard = makeMesh('volcanic_stele_crystal', shardGeo, matCrystal, false);
        extraShard.position.set(L.plinthW * 0.31, L.plinthH + 0.06 * S, 0.16 * S);
        extraShard.rotation.set(-0.24, 0.5, -0.22);
        extraShard.scale.setScalar(0.82);
        animGroup.add(extraShard);
    }
    shardGeo.dispose();

    // 7. Standard Building/Monument Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.18 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.apexY + 0.34 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthNodes, { name: 'col_obelisk_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(shaftNodes, { name: 'col_obelisk_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}