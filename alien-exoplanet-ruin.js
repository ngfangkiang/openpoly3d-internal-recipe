// Asset: alien_exoplanet_ruin | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi exoplanet ruin diorama with eroded implicit-blob portal arch, battered monoliths, recessed alien glyph tablets, and floating energy core.
// Rig: static_diorama + optional core_pivot energy core joint | Sockets: front_entry, roof_mount, vfx_emitter

export const meta = {
    id: 'alien_exoplanet_ruin',
    name: 'Alien Exoplanet Ruin',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_glow', 'energy_core', 'equippable_sockets'],
    sceneTags: ['alien', 'ruin', 'exoplanet', 'monolith', 'portal', 'scifi', 'bioluminescent', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_cyan', options: ['obsidian_cyan', 'sandstone_amber', 'jade_magenta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ruinWidth: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 5.0, step: 0.2 },
        hasEnergyCore: { type: 'boolean', group: 'structure', default: true },
        crystalDensity: { type: 'select', group: 'structure', default: 'standard', options: ['sparse', 'standard', 'overgrown'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Cyan Sanctum',
            values: { colorway: 'obsidian_cyan', accentColor: '', ruinWidth: 4.2, hasEnergyCore: true, crystalDensity: 'standard', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Dormant Waystone',
            values: { colorway: 'obsidian_cyan', accentColor: '', ruinWidth: 3.6, hasEnergyCore: false, crystalDensity: 'sparse', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Solar Monolith Gate',
            values: { colorway: 'sandstone_amber', accentColor: '', ruinWidth: 5.0, hasEnergyCore: true, crystalDensity: 'overgrown', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Bioluminescent Night',
            values: { colorway: 'jade_magenta', accentColor: '#FF3B6B', ruinWidth: 4.2, hasEnergyCore: true, crystalDensity: 'overgrown', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Overgrown Relic Arch',
            values: { colorway: 'sandstone_amber', accentColor: '#FF9E2C', ruinWidth: 4.6, hasEnergyCore: false, crystalDensity: 'overgrown', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['alien_spore_tree', 'exoplanet_crystal_cluster', 'scifi_survey_beacon', 'alien_hover_relic'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeImplicitBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        drawCivilizationMotif, mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_cyan', 'sandstone_amber', 'jade_magenta'], 'obsidian_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ruinWidth = clamp(options.ruinWidth, 3.6, 5.0, 4.2);
    const hasEnergyCore = options.hasEnergyCore !== undefined ? Boolean(options.hasEnergyCore) : true;
    const crystalDensity = pick(options.crystalDensity, ['sparse', 'standard', 'overgrown'], 'standard');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, ruinWidth, hasEnergyCore, crystalDensity, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_cyan: {
            basalt: '#3F4654', monolith: '#5A6374', alloy: '#C69A4B',
            flora: '#4C7A68', crystal: '#5EE6FF', glow: '#00E5FF', decalBg: '#272E3B'
        },
        sandstone_amber: {
            basalt: '#6F5846', monolith: '#B4916E', alloy: '#D4A24C',
            flora: '#5B804E', crystal: '#FFC15A', glow: '#FF9E2C', decalBg: '#46362B'
        },
        jade_magenta: {
            basalt: '#384B4A', monolith: '#52706B', alloy: '#B8C4D0',
            flora: '#784A7A', crystal: '#FF709A', glow: '#FF3B6B', decalBg: '#243332'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthW = (ruinWidth + 0.85) * S;
    const plinthH = 0.30 * S;
    const plinthD = 4.10 * S;
    const daisW = (ruinWidth - 0.15) * S;
    const daisH = 0.20 * S;
    const daisD = 2.95 * S;
    const daisTopY = plinthH + daisH - 0.02 * S;
    const pylonSpanX = ruinWidth * 0.34 * S;
    const pylonW = 0.92 * S;
    const pylonD = 0.96 * S;
    const pylonLH = 3.25 * S;
    const pylonRH = 2.65 * S;
    const archSpanY = daisTopY + pylonRH - 0.10 * S;
    const archTopY = archSpanY + 1.18 * S;
    const altarTopY = daisTopY + 0.56 * S;

    const L = strictLayout({
        S,
        plinthW, plinthH, plinthD,
        daisW, daisH, daisD, daisTopY,
        pylonSpanX, pylonW, pylonD, pylonLH, pylonRH,
        archSpanY, archTopY, altarTopY,
        coreCenterY: altarTopY + 0.82 * S,
        rCore: 0.28 * S,
        rRingOuter: 0.54 * S,
        rRingInner: 0.40 * S,
        rFloorRing: 0.82 * S
    });

    const matBasalt = makeMat('mat_ruin_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.89, metalness: 0.03,
        weathering: roleProfile.weatheringPreset || 'subtle', aoBottom: 0.58
    });
    const matMonolith = makeMat('mat_ruin_monolith', 'primary_surface', {
        color: pal.monolith, roughness: 0.84, metalness: 0.04,
        microKind: 'stone', weathering: 'subtle', aoBottom: 0.64
    });
    const matAlloy = makeMat('mat_ruin_alloy', 'metal_hardware', {
        color: pal.alloy, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matFlora = makeMat('mat_ruin_flora', 'secondary_trim', {
        color: pal.flora, roughness: 0.46, metalness: 0.04, aoBottom: 0.62
    });
    const matCrystal = makeMat('mat_ruin_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.14, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.45 : 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });
    const matGlow = makeMat('mat_ruin_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.75, pulseAmpRange: [0.78, 1.32] });

    const glyphDecalMat = makeCanvasDecal('mat_alien_glyph_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', {
            bgColor: pal.decalBg, primaryColor: pal.alloy, accentColor: glowHex
        });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.26, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, roughness: 0.32, metalness: 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const medallionDecalMat = makeCanvasDecal('mat_sanctum_medallion', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', {
            bgColor: pal.decalBg, primaryColor: pal.alloy, accentColor: glowHex
        });
        ctx2d.strokeStyle = pal.alloy;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.24, 0, Math.PI * 2);
        ctx2d.stroke();
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.36, metalness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.82, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ruin_basalt) matByName.mat_ruin_basalt.color.set(p.basalt);
        if (matByName.mat_ruin_monolith) matByName.mat_ruin_monolith.color.set(p.monolith);
        if (matByName.mat_ruin_alloy) matByName.mat_ruin_alloy.color.set(p.alloy);
        if (matByName.mat_ruin_flora) matByName.mat_ruin_flora.color.set(p.flora);
        if (matByName.mat_ruin_crystal) {
            matByName.mat_ruin_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_ruin_crystal, g, 0.10);
            setNightEmissive(matByName.mat_ruin_crystal, g, 0.45);
        }
        if (matByName.mat_ruin_glow) {
            matByName.mat_ruin_glow.color.set(g);
            setDayEmissive(matByName.mat_ruin_glow, g, 0.32);
            setNightEmissive(matByName.mat_ruin_glow, g, 1.55);
        }
        if (matByName.mat_alien_glyph_decal) {
            setDayEmissive(matByName.mat_alien_glyph_decal, g, 0.18);
            setNightEmissive(matByName.mat_alien_glyph_decal, g, 0.95);
        }
        if (matByName.mat_sanctum_medallion) {
            setDayEmissive(matByName.mat_sanctum_medallion, g, 0.14);
            setNightEmissive(matByName.mat_sanctum_medallion, g, 0.82);
        }
    });

    // 1. Stepped Exoplanet Plinth, Sanctum Dais & Ceremonial Steps
    const plinth = markNamedPart(makeMesh('ruin_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.35, 0.95), matBasalt));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const dais = markNamedPart(makeMesh('sanctum_dais', makeRoundedBox(L.daisW, L.daisH, L.daisD, 0.06 * S, 2, 2.45, 0.94), matMonolith));
    dais.position.set(0, L.plinthH + L.daisH * 0.5 - 0.02 * S, -0.08 * S);
    animGroup.add(dais);

    const step1 = makeMesh('sanctum_step_low', makeRoundedBox(1.66 * S, 0.11 * S, 0.42 * S, 0.03 * S, 2, 2.5), matMonolith);
    step1.position.set(0, L.plinthH + 0.045 * S, L.daisD * 0.5 + 0.18 * S);
    const step2 = makeMesh('sanctum_step_high', makeRoundedBox(1.38 * S, 0.11 * S, 0.32 * S, 0.03 * S, 2, 2.5), matMonolith);
    step2.position.set(0, L.plinthH + 0.13 * S, L.daisD * 0.5 + 0.02 * S);
    animGroup.add(step1, step2);

    const floorRingGeo = makeLatheProfile([
        [0, 0], [L.rFloorRing, 0], [L.rFloorRing, 0.036 * S],
        [L.rFloorRing * 0.86, 0.044 * S], [0, 0.044 * S]
    ], 24);
    const floorRing = markNamedPart(makeMesh('sanctum_floor_ring', floorRingGeo, matAlloy));
    floorRing.position.set(0, L.daisTopY - 0.01 * S, -0.08 * S);
    animGroup.add(floorRing);
    mountSurfaceDecal('sanctum_top_medallion', floorRing, medallionDecalMat, [L.rFloorRing * 1.48, L.rFloorRing * 1.48], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 2. Hero Asymmetric Monolith Pylons & Eroded Implicit-Blob Portal Arch
    const monolithL = markNamedPart(makeMesh(
        'monolith_pylon_l',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW, L.pylonLH, L.pylonD, 0.08 * S, 2, 2.4, 0.84)),
        matMonolith
    ));
    monolithL.position.set(L.pylonSpanX, L.daisTopY + L.pylonLH * 0.5 - 0.03 * S, -0.08 * S);
    animGroup.add(monolithL);

    const monolithR = markNamedPart(makeMesh(
        'monolith_pylon_r',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW, L.pylonRH, L.pylonD, 0.08 * S, 2, 2.4, 0.85)),
        matMonolith
    ));
    monolithR.position.set(-L.pylonSpanX, L.daisTopY + L.pylonRH * 0.5 - 0.03 * S, -0.08 * S);
    animGroup.add(monolithR);

    const plinthFootGeo = makeRoundedBox(L.pylonW + 0.22 * S, 0.28 * S, L.pylonD + 0.22 * S, 0.05 * S, 2, 2.5, 0.92);
    for (const [tag, px] of [['l', L.pylonSpanX], ['r', -L.pylonSpanX]]) {
        const foot = makeMesh(`monolith_foot_${tag}`, plinthFootGeo, matBasalt);
        foot.position.set(px, L.daisTopY + 0.12 * S, -0.08 * S);
        animGroup.add(foot);
    }
    plinthFootGeo.dispose();

    // Hero Left Spire Crown & Resonator Fin (Asymmetry Accent)
    const collarL = makeMesh('pylon_collar_l', bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW * 0.92, 0.20 * S, L.pylonD * 0.92, 0.04 * S, 2, 2.5)), matAlloy);
    collarL.position.set(L.pylonSpanX, L.daisTopY + L.pylonLH - 0.16 * S, -0.08 * S);
    const spireFinGeo = makeFaceted(makeLatheProfile([
        [0, 0], [0.24 * S, 0.08 * S], [0.16 * S, 0.62 * S], [0, 0.96 * S]
    ], 6));
    const spireFinL = markNamedPart(makeMesh('resonator_spire_l', spireFinGeo, matAlloy));
    spireFinL.position.set(L.pylonSpanX + 0.14 * S, L.daisTopY + L.pylonLH - 0.12 * S, -0.08 * S);
    spireFinL.rotation.z = -0.14;
    const spireGlowTip = makeMesh('resonator_tip_glow', makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleY: 1.5 }), matGlow, false);
    spireGlowTip.position.set(L.pylonSpanX + 0.26 * S, L.daisTopY + L.pylonLH + 0.72 * S, -0.08 * S);
    animGroup.add(collarL, spireFinL, spireGlowTip);

    // Hero Right Weathered Shear Cap & Fallen Monolith Fragment
    const collarR = makeMesh('pylon_collar_r', bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW * 0.92, 0.16 * S, L.pylonD * 0.92, 0.04 * S, 2, 2.5)), matAlloy);
    collarR.position.set(-L.pylonSpanX, L.daisTopY + L.pylonRH - 0.14 * S, -0.08 * S);
    animGroup.add(collarR);

    const fallenFrag = markNamedPart(makeMesh(
        'fallen_monolith_r',
        bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.56 * S, 0.86 * S, 0.07 * S, 2, 2.35, 0.88)),
        matMonolith
    ));
    fallenFrag.position.set(-L.pylonSpanX - 0.32 * S, L.plinthH + 0.24 * S, -L.daisD * 0.34);
    fallenFrag.rotation.set(0.18, 0.42, -0.26);
    animGroup.add(fallenFrag);

    // Organic Eroded Alien Capstone Arch via makeImplicitBlob
    const archSpanHalf = L.pylonSpanX * 0.96;
    const archGeo = makeFaceted(makeImplicitBlob([
        { op: 'add', a: [-archSpanHalf, -0.08 * S, 0], b: [-archSpanHalf * 0.42, 0.76 * S, 0], r: [0.42 * S, 0.36 * S] },
        { op: 'add', a: [-archSpanHalf * 0.42, 0.76 * S, 0], b: [archSpanHalf * 0.42, 0.92 * S, 0], r: [0.36 * S, 0.38 * S] },
        { op: 'add', a: [archSpanHalf * 0.42, 0.92 * S, 0], b: [archSpanHalf, 0.32 * S, 0], r: [0.38 * S, 0.44 * S] },
        { op: 'add', pos: [0.12 * S, 1.02 * S, 0], r: 0.42 * S },
        { op: 'sub', pos: [-archSpanHalf * 0.24, 0.66 * S, 0], r: 0.22 * S },
        { op: 'sub', pos: [archSpanHalf * 0.36, 0.72 * S, 0], r: 0.19 * S }
    ], { resolution: 24, blend: 0.18 * S, noiseAmp: 0.03 * S, noiseFreq: 2.2, seed: 42 }));
    const archMesh = markNamedPart(makeMesh('alien_portal_arch', archGeo, matMonolith));
    archMesh.position.set(0, L.archSpanY, -0.08 * S);
    animGroup.add(archMesh);

    // Keystone Alloy Emblem on Top of Arch
    const keystone = makeMesh('arch_keystone_alloy', bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.32 * S, 0.74 * S, 0.05 * S, 2, 2.45)), matAlloy);
    keystone.position.set(0.10 * S, L.archSpanY + 0.96 * S, -0.08 * S);
    const keystoneGem = makeMesh('arch_keystone_glow', makeSmoothBlob(0.12 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleZ: 1.4 }), matGlow, false);
    keystoneGem.position.set(0.10 * S, L.archSpanY + 0.96 * S, 0.28 * S);
    animGroup.add(keystone, keystoneGem);

    // 3. Recessed Alien Glyph Tablets on Front & Back Pylon Faces (Zero Occlusion)
    const tabletGeo = makeRecessedPanel(0.48 * S, 1.04 * S, 0.14 * S, 0.06 * S, 0.07 * S, 0.016 * S);
    const tabletConfigs = [
        ['glyph_tablet_lf', monolithL, '+z', 0.05 * S],
        ['glyph_tablet_lb', monolithL, '-z', 0.05 * S],
        ['glyph_tablet_rf', monolithR, '+z', -0.04 * S],
        ['glyph_tablet_rb', monolithR, '-z', -0.04 * S]
    ];
    for (const [tName, hostMonolith, face, yOff] of tabletConfigs) {
        const tablet = makeMesh(tName, tabletGeo, matAlloy);
        if (face === '-z') tablet.rotation.y = Math.PI;
        mountOnBounds(tablet, hostMonolith, face, 0.015 * S, [0, yOff, 0], animGroup);
        mountSurfaceDecal(`${tName}_decal`, tablet, glyphDecalMat, [0.34 * S, 0.86 * S], {
            face, insideRecess: true, recessDepth: 0.07 * S, surfaceOffset: 0.005 * S, parent: animGroup
        });
    }
    tabletGeo.dispose();

    // 4. Central Alien Altar Pedestal & Optional Floating Energy Core (core_pivot)
    const altarGeo = makeLatheProfile([
        [0, 0], [0.46 * S, 0], [0.42 * S, 0.14 * S], [0.30 * S, 0.28 * S],
        [0.34 * S, 0.48 * S], [0.44 * S, 0.56 * S], [0.32 * S, 0.58 * S],
        [0.24 * S, 0.48 * S], [0, 0.48 * S]
    ], 16);
    const altarPedestal = markNamedPart(makeMesh('alien_altar_pedestal', altarGeo, matBasalt));
    altarPedestal.position.set(0, L.daisTopY + 0.01 * S, -0.08 * S);
    animGroup.add(altarPedestal);

    const altarFinGeo = makeRoundedBox(0.08 * S, 0.42 * S, 0.26 * S, 0.02 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const ang = (f / 3) * Math.PI * 2 + Math.PI / 6;
        const fin = makeMesh(`altar_fin_${f + 1}`, altarFinGeo, matAlloy);
        fin.position.set(Math.sin(ang) * 0.34 * S, L.daisTopY + 0.28 * S, -0.08 * S + Math.cos(ang) * 0.34 * S);
        fin.rotation.y = ang;
        animGroup.add(fin);
    }
    altarFinGeo.dispose();

    const altarBowlGlow = makeMesh('altar_bowl_glow', makeLatheProfile([[0, 0], [0.22 * S, 0], [0.20 * S, 0.04 * S], [0, 0.04 * S]], 12), matGlow, false);
    altarBowlGlow.position.set(0, L.daisTopY + 0.48 * S, -0.08 * S);
    animGroup.add(altarBowlGlow);

    // 5. Rear Conduit Nexus & Structural Struts (Back-3/4 Polish)
    const rearNexus = markNamedPart(makeMesh('rear_power_nexus', makeRoundedBox(1.12 * S, 0.62 * S, 0.44 * S, 0.05 * S, 2, 2.45, 0.92), matBasalt));
    rearNexus.position.set(0, L.daisTopY + 0.29 * S, -L.daisD * 0.44);
    const rearStrip = makeMesh('rear_nexus_glow', makeRoundedBox(0.68 * S, 0.14 * S, 0.08 * S, 0.02 * S, 1, 2.5), matGlow, false);
    rearStrip.position.set(0, L.daisTopY + 0.34 * S, -L.daisD * 0.44 - 0.21 * S);
    animGroup.add(rearNexus, rearStrip);

    if (hasEnergyCore) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, -0.08 * S], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.05 * S, bobHz: 0.7 }
        }));

        const crystalCoreGeo = makeFaceted(makeLatheProfile([
            [0, -0.44 * S], [L.rCore, -0.08 * S], [L.rCore * 0.92, 0.10 * S], [0, 0.46 * S]
        ], 6));
        const coreCrystal = markNamedPart(makeMesh('energy_core_crystal', crystalCoreGeo, matGlow, false));
        coreCrystal.userData.allowFloat = true;
        corePivot.add(coreCrystal);

        const outerRingGeo = new THREE.TorusGeometry(L.rRingOuter, 0.036 * S, 8, 28);
        const outerRing = markNamedPart(makeMesh('core_ring_outer', outerRingGeo, matAlloy));
        outerRing.rotation.set(0.55, 0.22, 0.35);
        outerRing.userData.allowFloat = true;

        const innerRingGeo = new THREE.TorusGeometry(L.rRingInner, 0.026 * S, 8, 24);
        const innerRing = markNamedPart(makeMesh('core_ring_inner', innerRingGeo, matAlloy));
        innerRing.rotation.set(-0.68, 0.42, -0.25);
        innerRing.userData.allowFloat = true;
        corePivot.add(outerRing, innerRing);

        // Energy Conduit Struts Linking Rear Nexus to Both Monolith Pylons
        for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
            makeStrutBetween(
                `rear_conduit_${tag}`,
                [sgn * 0.46 * S, L.daisTopY + 0.42 * S, -L.daisD * 0.40],
                [sgn * L.pylonSpanX, L.daisTopY + 1.12 * S, -0.34 * S],
                0.055 * S, matAlloy, { parent: animGroup, embed: 0.04 * S }
            );
        }
    }

    // 6. Asymmetric Front-Left Glyph Stele (Clamped Strictly Inside Plinth)
    const stele = markNamedPart(makeMesh('alien_glyph_stele', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 1.18 * S, 0.28 * S, 0.04 * S, 2, 2.45, 0.86)), matMonolith));
    stele.position.set(L.plinthW * 0.34, L.plinthH + 0.56 * S, L.plinthD * 0.28);
    stele.rotation.y = -0.32;
    const steleCap = makeMesh('alien_stele_cap', makeRoundedBox(0.58 * S, 0.10 * S, 0.32 * S, 0.02 * S, 1, 2.5), matAlloy);
    steleCap.position.set(L.plinthW * 0.34, L.plinthH + 1.14 * S, L.plinthD * 0.28);
    steleCap.rotation.y = -0.32;
    animGroup.add(stele, steleCap);

    // 7. Bioluminescent Exoplanet Crystal Clusters & Vinyl Spore Flora (Density Knob)
    const rCrystal = 0.12 * S;
    const spireGeo = makeFaceted(makeLatheProfile([
        [0, 0], [rCrystal, 0.04 * S], [rCrystal * 0.86, 0.58 * S], [0, 0.82 * S]
    ], 6));
    const crystalSpots = [
        [-L.plinthW * 0.34, L.plinthH - 0.02 * S, L.plinthD * 0.26, 1.05, 0.16, -0.18],
        [-L.plinthW * 0.28, L.plinthH - 0.02 * S, L.plinthD * 0.32, 0.72, -0.24, 0.14],
        [L.plinthW * 0.35, L.plinthH - 0.02 * S, -L.plinthD * 0.28, 0.94, 0.18, 0.22],
        [-L.pylonSpanX - 0.28 * S, L.daisTopY + L.pylonRH - 0.18 * S, -0.12 * S, 0.80, -0.22, -0.28]
    ];
    if (crystalDensity !== 'sparse') {
        crystalSpots.push(
            [L.plinthW * 0.29, L.plinthH - 0.02 * S, -L.plinthD * 0.34, 0.64, -0.16, -0.15],
            [-L.plinthW * 0.36, L.plinthH - 0.02 * S, -L.plinthD * 0.22, 0.84, 0.20, -0.20]
        );
    }
    if (crystalDensity === 'overgrown') {
        crystalSpots.push(
            [L.plinthW * 0.38, L.plinthH - 0.02 * S, L.plinthD * 0.10, 0.78, 0.14, 0.24],
            [-L.plinthW * 0.18, L.plinthH - 0.02 * S, -L.plinthD * 0.36, 0.70, -0.22, 0.12],
            [L.plinthW * 0.18, L.plinthH - 0.02 * S, L.plinthD * 0.34, 0.62, 0.12, -0.16]
        );
    }
    for (let i = 0; i < crystalSpots.length; i++) {
        const [cx, cy, cz, sc, rx, rz] = crystalSpots[i];
        const crys = makeMesh(`xeno_crystal_${i + 1}`, spireGeo, matCrystal);
        crys.position.set(cx, cy, cz);
        crys.scale.setScalar(sc);
        crys.rotation.set(rx, rand() * Math.PI * 2, rz);
        animGroup.add(crys);
    }
    spireGeo.dispose();

    const rPod = 0.24 * S;
    const podGeo = makeSmoothBlob(rPod, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.2, scaleY: 0.76, scaleZ: 1.15 });
    const floraSpots = [
        [L.plinthW * 0.24, L.plinthH + 0.12 * S, L.plinthD * 0.33, 1.0],
        [-L.plinthW * 0.26, L.plinthH + 0.12 * S, -L.plinthD * 0.33, 1.12]
    ];
    if (crystalDensity !== 'sparse') {
        floraSpots.push([L.plinthW * 0.32, L.plinthH + 0.12 * S, -L.plinthD * 0.14, 0.88]);
    }
    if (crystalDensity === 'overgrown') {
        floraSpots.push(
            [-L.plinthW * 0.34, L.plinthH + 0.12 * S, L.plinthD * 0.06, 0.96],
            [0.42 * S, L.plinthH + 0.11 * S, -L.plinthD * 0.35, 0.84]
        );
    }
    for (let i = 0; i < floraSpots.length; i++) {
        const [fx, fy, fz, sc] = floraSpots[i];
        const pod = makeMesh(`alien_flora_pod_${i + 1}`, podGeo, matFlora);
        pod.position.set(fx, fy, fz);
        pod.scale.setScalar(sc);
        pod.rotation.y = rand() * Math.PI * 2;
        animGroup.add(pod);
    }
    podGeo.dispose();

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 - 0.12 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0.10 * S, L.archTopY, -0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_emitter', animGroup, [0, L.coreCenterY, -0.08 * S], [0, 0, 0], { accepts: ['vfx_status', 'pickup'] });

    addAutoCollider(plinth, { name: 'col_ruin_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(monolithL, { name: 'col_ruin_monolith_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(monolithR, { name: 'col_ruin_monolith_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(archMesh, { name: 'col_ruin_arch', type: 'box', parentNode: animGroup, layer: 'architecture' });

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