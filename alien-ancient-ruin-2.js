// Asset: alien_ancient_ruin | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center
// Sculpted stepped alien sanctum plinth, twin tapered monolith pylons, swept arch/spire, ritual altar, porous exo-rocks & bioluminescent crystals.

export const meta = {
    id: 'alien_ancient_ruin',
    name: 'Alien Ancient Ruin',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_ruin', 'ancient_sanctum', 'bioluminescent_glyphs', 'equippable_sockets'],
    sceneTags: ['ruin', 'alien', 'ancient', 'monolith', 'exoplanet', 'arch', 'crystal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_cyan', options: ['obsidian_cyan', 'sandstone_amber', 'amethyst_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archSpan: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.2, step: 0.2 },
        ruinIntegrity: { type: 'select', group: 'structure', default: 'intact_arch', options: ['intact_arch', 'shattered_crest', 'crowned_spire'] },
        hasCrystalGrove: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Sanctum Arch',
            values: { colorway: 'obsidian_cyan', accentColor: '', archSpan: 4.4, ruinIntegrity: 'intact_arch', hasCrystalGrove: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Shattered Outpost',
            values: { colorway: 'sandstone_amber', accentColor: '', archSpan: 3.8, ruinIntegrity: 'shattered_crest', hasCrystalGrove: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Resonator Spire',
            values: { colorway: 'amethyst_violet', accentColor: '', archSpan: 5.2, ruinIntegrity: 'crowned_spire', hasCrystalGrove: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Awakened Night Sanctum',
            values: { colorway: 'obsidian_cyan', accentColor: '#00E5FF', archSpan: 4.6, ruinIntegrity: 'crowned_spire', hasCrystalGrove: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Dune Ruin Relic',
            values: { colorway: 'sandstone_amber', accentColor: '#FF9E2C', archSpan: 4.2, ruinIntegrity: 'shattered_crest', hasCrystalGrove: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['alien_crystal_cluster', 'exoplanet_spore_tree', 'alien_obelisk_beacon', 'exoplanet_hover_rover'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeSmoothBlob, makeImplicitBlob,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_cyan', 'sandstone_amber', 'amethyst_violet'], 'obsidian_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archSpan = clamp(options.archSpan, 3.8, 5.2, 4.4);
    const ruinIntegrity = pick(options.ruinIntegrity, ['intact_arch', 'shattered_crest', 'crowned_spire'], 'intact_arch');
    const hasCrystalGrove = options.hasCrystalGrove !== undefined ? Boolean(options.hasCrystalGrove) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archSpan, ruinIntegrity, hasCrystalGrove, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_cyan: {
            soil: '#363A46', stone: '#495062', trim: '#667085',
            alloy: '#A88E5A', moss: '#3B8F7C', crystal: '#28CBE8', glow: '#00E5FF'
        },
        sandstone_amber: {
            soil: '#5A4A3E', stone: '#8B725B', trim: '#A98E72',
            alloy: '#C99A4E', moss: '#5D8C54', crystal: '#F0A43C', glow: '#FF9E2C'
        },
        amethyst_violet: {
            soil: '#3B344D', stone: '#534A6B', trim: '#736891',
            alloy: '#CBB276', moss: '#478E86', crystal: '#B866FF', glow: '#D45BFF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthW = (archSpan + 1.55) * S;
    const plinthH = 0.28 * S;
    const plinthD = 4.55 * S;
    const dais1H = 0.22 * S;
    const dais2H = 0.18 * S;
    const wallBaseY = plinthH + dais1H - 0.04 * S;
    const pylonX = archSpan * 0.41 * S;
    const pylonW = 0.96 * S;
    const pylonH = 3.25 * S;
    const pylonD = 1.08 * S;
    const archSpringY = wallBaseY + pylonH - 0.18 * S;
    const archCrownY = archSpringY + 1.18 * S;
    const dais2TopY = plinthH + dais1H + dais2H - 0.05 * S;
    const altarTopY = dais2TopY + 0.88 * S;

    const L = strictLayout({
        S, archSpan: archSpan * S,
        plinthW, plinthH, plinthD,
        dais1W: plinthW - 0.78 * S, dais1H, dais1D: plinthD - 0.82 * S,
        dais2W: archSpan * 0.80 * S, dais2H, dais2D: 2.35 * S,
        wallBaseY, dais2TopY, altarTopY,
        pylonX, pylonW, pylonH, pylonD,
        archSpringY, archCrownY,
        archD: 0.78 * S, archThick: 0.56 * S,
        rAltarBase: 0.52 * S, rAltarTop: 0.44 * S,
        rCore: 0.24 * S
    });

    const matSoil = makeMat('mat_ruin_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.01, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matStone = makeMat('mat_ruin_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_ruin_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.08, microKind: 'stone', weathering: 'subtle'
    });
    const matAlloy = makeMat('mat_ruin_alloy', 'metal_hardware', {
        color: pal.alloy, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'panel_lines'
    });
    const matMoss = makeMat('mat_ruin_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.82, metalness: 0.02, aoBottom: 0.54
    });
    const matCrystal = makeMat('mat_ruin_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.14, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.88 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.88, nightUseAccent: true
    });
    const matGlow = makeMat('mat_ruin_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.55, pulseAmpRange: [0.80, 1.20] });

    const glyphDecalMat = makeCanvasDecal('mat_ruin_glyph_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: pal.soil, primaryColor: pal.alloy, accentColor: glowHex
        });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = Math.max(4, w * 0.018);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.26, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.12);
        ctx2d.lineTo(w * 0.5, h * 0.88);
        ctx2d.stroke();
    }, {
        width: 512, height: 512, roughness: 0.36, metalness: 0.16,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const starMapMat = makeCanvasDecal('mat_ruin_starmap_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.soil;
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.strokeStyle = pal.alloy;
        ctx2d.lineWidth = w * 0.022;
        for (const frac of [0.42, 0.30, 0.16]) {
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * frac, 0, Math.PI * 2);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.016;
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * w * 0.16, cy + Math.sin(a) * w * 0.16);
            ctx2d.lineTo(cx + Math.cos(a) * w * 0.42, cy + Math.sin(a) * w * 0.42);
            ctx2d.stroke();
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.arc(cx + Math.cos(a + 0.52) * w * 0.30, cy + Math.sin(a + 0.52) * w * 0.30, w * 0.028, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.06, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.32, metalness: 0.22,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.05 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ruin_soil) matByName.mat_ruin_soil.color.set(p.soil);
        if (matByName.mat_ruin_stone) matByName.mat_ruin_stone.color.set(p.stone);
        if (matByName.mat_ruin_trim) matByName.mat_ruin_trim.color.set(p.trim);
        if (matByName.mat_ruin_alloy) matByName.mat_ruin_alloy.color.set(p.alloy);
        if (matByName.mat_ruin_moss) matByName.mat_ruin_moss.color.set(p.moss);
        if (matByName.mat_ruin_crystal) {
            matByName.mat_ruin_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_ruin_crystal, g, 0.18);
            setNightEmissive(matByName.mat_ruin_crystal, g, 0.88);
        }
        if (matByName.mat_ruin_glow) {
            matByName.mat_ruin_glow.color.set(g);
            setDayEmissive(matByName.mat_ruin_glow, g, 0.28);
            setNightEmissive(matByName.mat_ruin_glow, g, 1.55);
        }
        if (matByName.mat_ruin_glyph_decal) {
            setDayEmissive(matByName.mat_ruin_glyph_decal, g, 0.18);
            setNightEmissive(matByName.mat_ruin_glyph_decal, g, 0.95);
        }
        if (matByName.mat_ruin_starmap_decal) {
            setDayEmissive(matByName.mat_ruin_starmap_decal, g, 0.20);
            setNightEmissive(matByName.mat_ruin_starmap_decal, g, 1.05);
        }
    });

    // 1. Stepped Plinth, Sanctum Dais & Non-Overlapping Entry Steps
    const plinth = markNamedPart(makeMesh('ruin_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, 2.35, 0.96), matSoil));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const dais1 = markNamedPart(makeMesh('ruin_dais_tier1', makeRoundedBox(L.dais1W, L.dais1H, L.dais1D, 0.08 * S, 2, 2.45, 0.95), matStone));
    dais1.position.set(0, L.plinthH + L.dais1H * 0.5 - 0.02 * S, 0);
    animGroup.add(dais1);

    const dais2 = markNamedPart(makeMesh('ruin_dais_tier2', makeRoundedBox(L.dais2W, L.dais2H, L.dais2D, 0.06 * S, 2, 2.50, 0.94), matTrim));
    dais2.position.set(0, L.plinthH + L.dais1H + L.dais2H * 0.5 - 0.04 * S, 0);
    animGroup.add(dais2);

    const step1 = makeMesh('ruin_front_step_low', makeRoundedBox(1.92 * S, 0.18 * S, 0.48 * S, 0.04 * S, 2, 2.45), matTrim);
    step1.position.set(0, L.plinthH + 0.07 * S, L.dais1D * 0.5 + 0.14 * S);
    const step2 = makeMesh('ruin_front_step_high', makeRoundedBox(1.56 * S, 0.16 * S, 0.44 * S, 0.04 * S, 2, 2.45), matTrim);
    step2.position.set(0, L.plinthH + L.dais1H + 0.04 * S, L.dais2D * 0.5 + 0.18 * S);
    animGroup.add(step1, step2);

    const rearStep = makeMesh('ruin_rear_terrace', makeRoundedBox(1.85 * S, 0.16 * S, 0.46 * S, 0.04 * S, 2, 2.45), matStone);
    rearStep.position.set(0, L.plinthH + 0.06 * S, -(L.dais1D * 0.5 + 0.12 * S));
    animGroup.add(rearStep);

    // 2. Twin Tapered Monolith Pylons, Alloy Ribs & Proud Recessed Glyph Bays
    const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW, L.pylonH, L.pylonD, 0.08 * S, 2, 2.45, 0.78));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW + 0.24 * S, 0.32 * S, L.pylonD + 0.24 * S, 0.06 * S, 2, 2.45, 0.92));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW * 0.92, 0.24 * S, L.pylonD * 0.92, 0.05 * S, 2, 2.50, 1.06));
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.pylonH * 0.74, 0.26 * S, 0.03 * S, 2, 2.55, 0.88));
    const panelFGeo = makeRecessedPanel(0.48 * S, 1.42 * S, 0.14 * S, 0.06 * S, 0.07 * S, 0.016 * S, { face: '+z' });
    const panelBGeo = makeRecessedPanel(0.48 * S, 1.42 * S, 0.14 * S, 0.06 * S, 0.07 * S, 0.016 * S, { face: '-z' });

    const pylons = [];
    const panelY = L.wallBaseY + L.pylonH * 0.52;
    const taperAtPanel = 1 - 0.22 * ((panelY - L.wallBaseY) / L.pylonH);
    const zWallPanel = L.pylonD * 0.5 * taperAtPanel;

    for (const [idx, sx] of [-1, 1].entries()) {
        const tag = sx < 0 ? 'l' : 'r';
        const px = sx * L.pylonX;
        const pylon = markNamedPart(makeMesh(`ruin_pylon_${tag}`, pylonGeo, matStone));
        pylon.position.set(px, L.wallBaseY + L.pylonH * 0.5, 0);
        animGroup.add(pylon);
        pylons.push(pylon);

        const collar = makeMesh(`ruin_pylon_collar_${tag}`, collarGeo, matTrim);
        collar.position.set(px, L.wallBaseY + 0.14 * S, 0);
        const cap = makeMesh(`ruin_pylon_cap_${tag}`, capGeo, matTrim);
        cap.position.set(px, L.wallBaseY + L.pylonH - 0.04 * S, 0);
        animGroup.add(collar, cap);

        const outerRib = makeMesh(`ruin_pylon_rib_outer_${tag}`, ribGeo, matAlloy);
        outerRib.position.set(px + sx * (L.pylonW * 0.46), L.wallBaseY + L.pylonH * 0.48, 0);
        outerRib.rotation.z = sx * 0.065;
        const bandRing = makeMesh(`ruin_pylon_band_${tag}`, makeRoundedBox(L.pylonW * 0.90, 0.12 * S, L.pylonD * 0.90, 0.025 * S, 1, 2.55), matAlloy);
        bandRing.position.set(px, L.wallBaseY + L.pylonH * 0.78, 0);
        animGroup.add(outerRib, bandRing);

        const pFront = makeMesh(`ruin_glyph_bay_f_${tag}`, panelFGeo, matTrim);
        pFront.position.set(px, panelY, zWallPanel + 0.062 * S);
        const pBack = makeMesh(`ruin_glyph_bay_b_${tag}`, panelBGeo, matTrim);
        pBack.position.set(px, panelY, -(zWallPanel + 0.062 * S));
        animGroup.add(pFront, pBack);

        mountSurfaceDecal(`ruin_glyph_f_${tag}`, pFront, glyphDecalMat, [0.34 * S, 1.24 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.07 * S, surfaceOffset: 0.005 * S, parent: animGroup
        });
        mountSurfaceDecal(`ruin_glyph_b_${tag}`, pBack, glyphDecalMat, [0.34 * S, 1.24 * S], {
            face: '-z', insideRecess: true, recessDepth: 0.07 * S, surfaceOffset: 0.005 * S, parent: animGroup
        });

        const glowSlot = makeMesh(`ruin_pylon_conduit_${tag}`, makeRoundedBox(0.08 * S, 0.85 * S, 0.08 * S, 0.02 * S, 1, 2.5), matGlow, false);
        glowSlot.position.set(px - sx * (L.pylonW * 0.43), L.wallBaseY + L.pylonH * 0.56, 0);
        animGroup.add(glowSlot);

        if (idx === 0) {
            const mossCap = makeMesh('ruin_pylon_moss_l', makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.4, scaleY: 0.55, scaleZ: 1.2, seed: 11 }), matMoss);
            mossCap.position.set(px - 0.16 * S, L.wallBaseY + 0.30 * S, L.pylonD * 0.34);
            animGroup.add(mossCap);
        }
    }
    pylonGeo.dispose(); collarGeo.dispose(); capGeo.dispose(); ribGeo.dispose(); panelFGeo.dispose(); panelBGeo.dispose();

    // 3. Structural Variant: Intact Arch / Shattered Crest / Crowned Spire
    let archColliderTarget = null;
    let roofMountY = L.archCrownY + L.archThick * 0.65;

    if (ruinIntegrity === 'shattered_crest') {
        const stubPts = [
            [-0.42 * S, -0.26 * S], [0.58 * S, -0.14 * S], [0.88 * S, 0.18 * S],
            [0.64 * S, 0.42 * S], [0.18 * S, 0.48 * S], [-0.42 * S, 0.32 * S]
        ];
        const stubGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stubPts, L.archD * 0.92, 0.04 * S, { axis: 'z', cornerRadius: 0.03 * S }));
        const stubL = markNamedPart(makeMesh('ruin_broken_arch_l', stubGeo, matStone));
        stubL.position.set(-L.pylonX + 0.18 * S, L.archSpringY + 0.18 * S, 0);
        stubL.rotation.z = 0.24;
        const stubR = markNamedPart(makeMesh('ruin_broken_arch_r', stubGeo, matStone));
        stubR.position.set(L.pylonX - 0.18 * S, L.archSpringY + 0.12 * S, 0);
        stubR.rotation.y = Math.PI;
        stubR.rotation.z = 0.18;
        animGroup.add(stubL, stubR);
        stubGeo.dispose();

        const fallenStone = markNamedPart(makeMesh('ruin_fallen_keystone', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.42 * S, 0.68 * S, 0.06 * S, 2, 2.4)), matTrim));
        fallenStone.position.set(L.pylonX * 0.56, L.plinthH + 0.20 * S, L.dais1D * 0.34);
        fallenStone.rotation.set(0.06, -0.42, 0.08);
        const fallenSeam = makeMesh('ruin_fallen_seam', makeRoundedBox(0.46 * S, 0.06 * S, 0.72 * S, 0.015 * S, 1, 2.5), matGlow, false);
        fallenSeam.position.set(L.pylonX * 0.56, L.plinthH + 0.22 * S, L.dais1D * 0.34);
        fallenSeam.rotation.set(0.06, -0.42, 0.08);
        animGroup.add(fallenStone, fallenSeam);
        roofMountY = L.archSpringY + 0.64 * S;
    } else {
        const archPts = [];
        for (let i = 0; i <= 6; i++) {
            const u = i / 6;
            const ang = Math.PI * (1 - u);
            const ax = Math.cos(ang) * (L.pylonX + 0.04 * S);
            const ay = L.archSpringY + Math.sin(ang) * (L.archCrownY - L.archSpringY);
            archPts.push([ax, ay, 0]);
        }
        const archProfile = [
            [-0.50, -0.34], [-0.34, -0.50], [0.34, -0.50], [0.50, -0.34],
            [0.50, 0.34], [0.34, 0.50], [-0.34, 0.50], [-0.50, 0.34]
        ];
        const archGeo = bakeConvexEdgeHighlight(makeLoftSurface(archPts, [
            { t: 0.0, profile: archProfile, scaleX: L.archD * 1.04, scaleY: L.archThick * 1.15 },
            { t: 0.25, profile: archProfile, scaleX: L.archD * 0.96, scaleY: L.archThick * 1.00 },
            { t: 0.50, profile: archProfile, scaleX: L.archD * 1.14, scaleY: L.archThick * 1.24 },
            { t: 0.75, profile: archProfile, scaleX: L.archD * 0.96, scaleY: L.archThick * 1.00 },
            { t: 1.0, profile: archProfile, scaleX: L.archD * 1.04, scaleY: L.archThick * 1.15 }
        ], { tubularSeg: lodSeg(20, 12), radialSeg: 8, normalHint: [0, 0, 1], smoothCapNormals: true }));
        const archMesh = markNamedPart(makeMesh('ruin_monolith_arch', archGeo, matStone));
        animGroup.add(archMesh);
        archColliderTarget = archMesh;

        const keystone = markNamedPart(makeMesh('ruin_arch_keystone', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.84 * S, L.archD * 1.24, 0.06 * S, 2, 2.45, 0.86)), matTrim));
        keystone.position.set(0, L.archCrownY + 0.06 * S, 0);
        animGroup.add(keystone);

        const keyBadgeF = makeMesh('ruin_keystone_bay_f', makeRecessedPanel(0.46 * S, 0.52 * S, 0.12 * S, 0.05 * S, 0.05 * S, 0.014 * S, { face: '+z' }), matAlloy);
        keyBadgeF.position.set(0, L.archCrownY + 0.06 * S, L.archD * 0.62 + 0.045 * S);
        const keyBadgeB = makeMesh('ruin_keystone_bay_b', makeRecessedPanel(0.46 * S, 0.52 * S, 0.12 * S, 0.05 * S, 0.05 * S, 0.014 * S, { face: '-z' }), matAlloy);
        keyBadgeB.position.set(0, L.archCrownY + 0.06 * S, -(L.archD * 0.62 + 0.045 * S));
        animGroup.add(keyBadgeF, keyBadgeB);

        mountSurfaceDecal('ruin_keystone_glyph_f', keyBadgeF, glyphDecalMat, [0.32 * S, 0.38 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.05 * S, surfaceOffset: 0.005 * S, parent: animGroup
        });
        mountSurfaceDecal('ruin_keystone_glyph_b', keyBadgeB, glyphDecalMat, [0.32 * S, 0.38 * S], {
            face: '-z', insideRecess: true, recessDepth: 0.05 * S, surfaceOffset: 0.005 * S, parent: animGroup
        });

        for (const sx of [-1, 1]) {
            const shoulderClamp = makeMesh(`ruin_arch_clamp_${sx < 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.72 * S, L.archD * 1.12, 0.04 * S, 2, 2.5)), matAlloy);
            shoulderClamp.position.set(sx * L.pylonX * 0.62, L.archSpringY + 0.86 * S, 0);
            shoulderClamp.rotation.z = sx * 0.42;
            animGroup.add(shoulderClamp);
        }

        if (ruinIntegrity === 'crowned_spire') {
            const crownBaseY = L.archCrownY + 0.46 * S;
            const haloGeo = makeLatheProfile([
                [0, 0], [0.58 * S, 0], [0.64 * S, 0.10 * S], [0.44 * S, 0.18 * S], [0, 0.18 * S]
            ], lodSeg(16, 10));
            const crownBase = markNamedPart(makeMesh('ruin_spire_crown_base', haloGeo, matAlloy));
            crownBase.position.set(0, crownBaseY, 0);
            animGroup.add(crownBase);

            for (const sx of [-1, 1]) {
                const prong = makeMesh(`ruin_spire_prong_${sx < 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 1.05 * S, 0.22 * S, 0.03 * S, 2, 2.5, 0.52)), matTrim);
                prong.position.set(sx * 0.48 * S, crownBaseY + 0.56 * S, 0);
                prong.rotation.z = sx * 0.16;
                animGroup.add(prong);
            }

            const coreY = crownBaseY + 0.68 * S;
            const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
                role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
                limitsDeg: { y: [-360, 360] },
                idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.05 * S, bobHz: 0.65 }
            });
            const coreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, -L.rCore * 1.45], [L.rCore, 0], [0, L.rCore * 1.45]
            ], 6)));
            const coreMesh = markNamedPart(makeMesh('ruin_resonator_core', coreGeo, matGlow, false));
            coreMesh.userData.allowFloat = true;
            corePivot.add(coreMesh);
            roofMountY = coreY + L.rCore * 1.6;
        }
    }

    // 4. Central Ritual Altar Pedestal & Star-Map Seal
    const altarBaseGeo = makeLatheProfile([
        [0, 0], [L.rAltarBase, 0], [L.rAltarBase * 0.94, 0.16 * S],
        [L.rAltarBase * 0.66, 0.34 * S], [L.rAltarBase * 0.72, 0.62 * S],
        [L.rAltarTop, 0.78 * S], [L.rAltarTop, 0.88 * S], [0, 0.88 * S]
    ], lodSeg(12, 8));
    const altarBase = markNamedPart(makeMesh('ruin_altar_pedestal', bakeConvexEdgeHighlight(altarBaseGeo), matStone));
    altarBase.position.set(0, L.dais2TopY - 0.02 * S, 0);
    animGroup.add(altarBase);

    const altarRing = makeMesh('ruin_altar_glow_ring', makeLatheProfile([
        [0, 0], [L.rAltarTop * 0.96, 0], [L.rAltarTop * 1.02, 0.045 * S], [L.rAltarTop * 0.96, 0.09 * S], [0, 0.09 * S]
    ], lodSeg(16, 10)), matGlow, false);
    altarRing.position.set(0, L.dais2TopY + 0.64 * S, 0);
    animGroup.add(altarRing);

    for (let c = 0; c < 4; c++) {
        const ang = (c / 4) * Math.PI * 2 + Math.PI * 0.25;
        const pA = [Math.cos(ang) * L.rAltarBase * 0.88, L.dais2TopY + 0.08 * S, Math.sin(ang) * L.rAltarBase * 0.88];
        const pB = [Math.cos(ang) * L.rAltarTop * 0.98, L.dais2TopY + 0.82 * S, Math.sin(ang) * L.rAltarTop * 0.98];
        makeStrutBetween(`ruin_altar_claw_${c + 1}`, pA, pB, [0.055 * S, 0.036 * S], matAlloy, { parent: animGroup, embed: 0.03 * S });
    }

    mountSurfaceDecal('ruin_altar_starmap', altarBase, starMapMat, [L.rAltarTop * 1.72, L.rAltarTop * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 5. Hero Asymmetry: Tilted Alien Rune Stele, Rear Broken Drum & Porous Exo-Rocks
    const steleX = -(L.plinthW * 0.5 - 0.68 * S);
    const steleZ = L.plinthD * 0.5 - 0.86 * S;
    const sideStele = markNamedPart(makeMesh('ruin_side_stele', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 1.78 * S, 0.28 * S, 0.05 * S, 2, 2.45, 0.82)), matStone));
    sideStele.position.set(steleX, L.plinthH + 0.84 * S, steleZ);
    sideStele.rotation.set(0.05, 0.34, -0.09);
    animGroup.add(sideStele);

    const steleTrim = makeMesh('ruin_side_stele_collar', makeRoundedBox(0.68 * S, 0.22 * S, 0.40 * S, 0.04 * S, 2, 2.45), matAlloy);
    steleTrim.position.set(steleX + 0.04 * S, L.plinthH + 0.10 * S, steleZ);
    steleTrim.rotation.y = 0.34;
    animGroup.add(steleTrim);

    mountSurfaceDecal('ruin_side_stele_glyph', sideStele, glyphDecalMat, [0.34 * S, 1.12 * S], {
        face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
    });

    const drumGeo = makeLatheProfile([
        [0, 0], [0.34 * S, 0], [0.36 * S, 0.12 * S], [0.32 * S, 0.58 * S], [0, 0.58 * S]
    ], lodSeg(10, 8));
    const rearDrum = markNamedPart(makeMesh('ruin_rear_column_drum', bakeConvexEdgeHighlight(drumGeo), matTrim));
    rearDrum.position.set(L.plinthW * 0.5 - 0.86 * S, L.plinthH + 0.26 * S, -(L.plinthD * 0.5 - 0.82 * S));
    rearDrum.rotation.set(0.18, 0.45, 1.38);
    animGroup.add(rearDrum);

    const rockGeo1 = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.12 * S, 0], r: 0.42 * S },
        { op: 'add', pos: [0.28 * S, 0.02 * S, 0.14 * S], r: 0.32 * S },
        { op: 'add', pos: [-0.22 * S, 0.24 * S, -0.10 * S], r: 0.28 * S },
        { op: 'sub', pos: [0.08 * S, 0.28 * S, 0.28 * S], r: 0.18 * S }
    ], { resolution: lodSeg(16, 12), blend: 0.16, noiseAmp: 0.024, noiseFreq: 3.0, seed: 23 })));
    const exoRockL = markNamedPart(makeMesh('ruin_exo_rock_rear_l', rockGeo1, matSoil));
    exoRockL.position.set(-(L.plinthW * 0.5 - 0.78 * S), L.plinthH + 0.24 * S, -(L.plinthD * 0.5 - 0.92 * S));
    animGroup.add(exoRockL);

    const rockGeo2 = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.08 * S, 0], r: 0.36 * S },
        { op: 'add', pos: [-0.24 * S, 0.18 * S, 0.12 * S], r: 0.26 * S },
        { op: 'sub', pos: [0.16 * S, 0.22 * S, 0.18 * S], r: 0.15 * S }
    ], { resolution: lodSeg(14, 10), blend: 0.15, noiseAmp: 0.022, noiseFreq: 3.2, seed: 41 })));
    const exoRockR = makeMesh('ruin_exo_rock_front_r', rockGeo2, matSoil);
    exoRockR.position.set(L.plinthW * 0.5 - 0.74 * S, L.plinthH + 0.18 * S, L.plinthD * 0.5 - 0.78 * S);
    animGroup.add(exoRockR);

    const mossGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.58, scaleZ: 1.15, seed: 7 });
    const mossSpots = [
        [-(L.pylonX + 0.42 * S), L.plinthH + 0.12 * S, 0.56 * S, 1.0],
        [L.pylonX + 0.38 * S, L.plinthH + 0.12 * S, -0.52 * S, 0.92],
        [-0.86 * S, L.plinthH + L.dais1H + 0.06 * S, -(L.dais2D * 0.48), 0.85]
    ];
    for (const [mi, [mx, my, mz, ms]] of mossSpots.entries()) {
        const m = makeMesh(`ruin_moss_patch_${mi + 1}`, mossGeo, matMoss);
        m.position.set(mx, my, mz);
        m.scale.set(ms, ms, ms);
        m.rotation.y = (rand() - 0.5) * 1.4;
        animGroup.add(m);
    }
    mossGeo.dispose();

    // 6. Optional Bioluminescent Crystal Grove, Conduits & Corner Beacons
    if (hasCrystalGrove) {
        const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.16 * S, 0.56 * S], [0.11 * S, 0.82 * S], [0, 1.06 * S]
        ], 6)));

        const frontBaseX = L.plinthW * 0.5 - 0.82 * S;
        const frontBaseZ = 0.78 * S;
        const frontCrystals = [
            [0, 0, 1.18, 0.12, -0.18],
            [0.20 * S, 0.14 * S, 0.82, 0.28, -0.32],
            [-0.18 * S, 0.16 * S, 0.74, 0.22, 0.26],
            [0.10 * S, -0.20 * S, 0.66, -0.26, -0.20],
            [-0.14 * S, -0.16 * S, 0.54, -0.18, 0.34]
        ];
        for (const [ci, [dx, dz, hs, rx, rz]] of frontCrystals.entries()) {
            const cr = makeMesh(`ruin_crystal_front_${ci + 1}`, crystalGeo, matCrystal);
            cr.position.set(frontBaseX + dx, L.plinthH - 0.04 * S, frontBaseZ + dz);
            cr.scale.set(hs * 0.85, hs, hs * 0.85);
            cr.rotation.set(rx, ci * 0.9, rz);
            animGroup.add(cr);
        }

        const rearBaseX = -(L.pylonX * 0.66);
        const rearBaseZ = -(L.dais1D * 0.5 + 0.02 * S);
        const rearCrystals = [
            [0, 0, 0.92, -0.22, 0.18],
            [0.18 * S, -0.08 * S, 0.64, -0.28, -0.24],
            [-0.16 * S, 0.10 * S, 0.58, 0.16, 0.30]
        ];
        for (const [ci, [dx, dz, hs, rx, rz]] of rearCrystals.entries()) {
            const cr = makeMesh(`ruin_crystal_rear_${ci + 1}`, crystalGeo, matCrystal);
            cr.position.set(rearBaseX + dx, L.plinthH - 0.04 * S, rearBaseZ + dz);
            cr.scale.set(hs * 0.82, hs, hs * 0.82);
            cr.rotation.set(rx, ci * 1.1, rz);
            animGroup.add(cr);
        }
        crystalGeo.dispose();

        const conduitPts = [
            [frontBaseX - 0.08 * S, L.plinthH + 0.04 * S, frontBaseZ],
            [frontBaseX - 0.42 * S, L.plinthH + 0.44 * S, frontBaseZ * 0.65],
            [L.dais2W * 0.44, L.dais2TopY - 0.04 * S, 0.24 * S]
        ];
        const conduit = makeMesh('ruin_energy_conduit', makeTaperedTube(conduitPts, [0.065 * S, 0.055 * S, 0.048 * S], lodSeg(14, 8), 8), matAlloy);
        animGroup.add(conduit);

        const beaconBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.58 * S, 0.36 * S, 0.04 * S, 2, 2.5, 0.84));
        const beaconCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.12 * S, 0.42 * S, 0.03 * S, 1, 2.5));
        const beaconCoreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([[0, -0.14 * S], [0.11 * S, 0], [0, 0.18 * S]], 6)));
        const bX = Math.min(L.plinthW * 0.5 - 0.38 * S, 1.56 * S);
        const bZ = L.plinthD * 0.5 - 0.38 * S;
        for (const sx of [-1, 1]) {
            const tag = sx < 0 ? 'l' : 'r';
            const bBase = markNamedPart(makeMesh(`ruin_beacon_base_${tag}`, beaconBaseGeo, matStone));
            bBase.position.set(sx * bX, L.plinthH + 0.27 * S, bZ);
            const bCap = makeMesh(`ruin_beacon_cap_${tag}`, beaconCapGeo, matAlloy);
            bCap.position.set(sx * bX, L.plinthH + 0.58 * S, bZ);
            const bCore = makeMesh(`ruin_beacon_core_${tag}`, beaconCoreGeo, matGlow, false);
            bCore.position.set(sx * bX, L.plinthH + 0.76 * S, bZ);
            animGroup.add(bBase, bCap, bCore);
        }
        beaconBaseGeo.dispose(); beaconCapGeo.dispose(); beaconCoreGeo.dispose();
    }

    // 7. Standard Hardware Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 - 0.12 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, roofMountY, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('tabletop_center', animGroup, [0, L.altarTopY, 0], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'tome', 'vfx_status']
    });

    addAutoCollider([plinth, dais1, dais2], { name: 'col_ruin_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(pylons[0], { name: 'col_ruin_pylon_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pylons[1], { name: 'col_ruin_pylon_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(altarBase, { name: 'col_ruin_altar', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (archColliderTarget) {
        addAutoCollider(archColliderTarget, { name: 'col_ruin_arch', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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