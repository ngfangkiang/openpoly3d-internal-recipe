// Asset: alien_carved_obelisk | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Monumental carved alien monolith with stepped exoplanet plinth, recessed glyph niches, helical conduit, and optional levitating crown.

export const meta = {
    id: 'alien_carved_obelisk',
    name: 'Alien Carved Obelisk',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['monument_landmark', 'bioluminescent_glyphs', 'equippable_sockets'],
    sceneTags: ['alien', 'obelisk', 'monolith', 'exoplanet', 'ruins', 'carved', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_cyan', options: ['obsidian_cyan', 'basalt_amber', 'amethyst_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftHeight: { type: 'number', group: 'proportion', default: 4.4, min: 3.6, max: 5.4, step: 0.3 },
        glyphDensity: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasFloatingCrownAndShards: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Cyan Obelisk', values: { colorway: 'obsidian_cyan', accentColor: '', shaftHeight: 4.4, glyphDensity: 3, hasFloatingCrownAndShards: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Dormant Waystone', values: { colorway: 'obsidian_cyan', accentColor: '', shaftHeight: 3.6, glyphDensity: 2, hasFloatingCrownAndShards: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Amethyst Spire', values: { colorway: 'amethyst_jade', accentColor: '', shaftHeight: 5.4, glyphDensity: 4, hasFloatingCrownAndShards: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Awakened Night Beacon', values: { colorway: 'obsidian_cyan', accentColor: '#00E5FF', shaftHeight: 4.7, glyphDensity: 4, hasFloatingCrownAndShards: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Weathered Basalt Pillar', values: { colorway: 'basalt_amber', accentColor: '#FF9E2C', shaftHeight: 4.1, glyphDensity: 2, hasFloatingCrownAndShards: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['alien_crystal_cluster', 'exoplanet_spore_tree', 'alien_portal_arch', 'exoplanet_relic_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween, makeSmoothBlob,
        makeImplicitBlob, makeTaperedTube, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferWorldTerrainRoleProfile, registerStyleUpdater, registerMaterialEffect,
        mountPivotAtLocal, registerJoint, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_cyan', 'basalt_amber', 'amethyst_jade'], 'obsidian_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftHeight = clamp(options.shaftHeight, 3.6, 5.4, 4.4);
    const glyphDensity = clampInt(options.glyphDensity, 2, 4, 3);
    const hasFloatingCrownAndShards = options.hasFloatingCrownAndShards !== undefined ? Boolean(options.hasFloatingCrownAndShards) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, shaftHeight, glyphDensity, hasFloatingCrownAndShards, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_cyan: {
            stone: '#394250', plinth: '#566070', metal: '#A3B4C6',
            soil: '#3B665A', crystal: '#38D9F5', glow: '#00E5FF'
        },
        basalt_amber: {
            stone: '#48413D', plinth: '#665C54', metal: '#C99B50',
            soil: '#6B533B', crystal: '#FFB648', glow: '#FF9E2C'
        },
        amethyst_jade: {
            stone: '#443B54', plinth: '#5D5370', metal: '#98B8AE',
            soil: '#3D5E5C', crystal: '#4EE6A8', glow: '#38F2B0'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tier1H = 0.26 * S;
    const tier2H = 0.24 * S;
    const tier3H = 0.22 * S;
    const shaftBaseY = tier1H + tier2H + tier3H - 0.06 * S;
    const shaftH = shaftHeight * S;
    const shaftBotW = 1.26 * S;
    const shaftTaper = 0.62;
    const shaftTopW = shaftBotW * shaftTaper;
    const apexH = 0.88 * S;
    const apexBaseY = shaftBaseY + shaftH - 0.02 * S;
    const apexTopY = apexBaseY + apexH;

    const L = strictLayout({
        S,
        glyphDensity,
        hasFloatingCrownAndShards,
        tier1W: 3.30 * S, tier1H, tier1D: 3.30 * S,
        tier2W: 2.52 * S, tier2H, tier2D: 2.52 * S,
        tier3W: 1.82 * S, tier3H, tier3D: 1.82 * S,
        shaftBaseY,
        shaftH,
        shaftBotW,
        shaftTopW,
        shaftTaper,
        apexH,
        apexBaseY,
        apexTopY,
        crownY: apexTopY + 0.44 * S,
        rCrownRing: 0.68 * S
    });

    const matStone = makeMat('mat_obelisk_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.04,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle', aoBottom: 0.56
    });
    const matPlinth = makeMat('mat_obelisk_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle', aoBottom: 0.54
    });
    const matMetal = makeMat('mat_obelisk_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSoil = makeMat('mat_obelisk_soil', 'primary_surface', {
        color: pal.soil, roughness: 0.86, metalness: 0.02, aoBottom: 0.50
    });
    const matCrystal = makeMat('mat_obelisk_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.12, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    const matCore = makeMat('mat_obelisk_core', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.85, pulseAmpRange: [0.82, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_obelisk_stone) matByName.mat_obelisk_stone.color.set(p.stone);
        if (matByName.mat_obelisk_plinth) matByName.mat_obelisk_plinth.color.set(p.plinth);
        if (matByName.mat_obelisk_metal) matByName.mat_obelisk_metal.color.set(p.metal);
        if (matByName.mat_obelisk_soil) matByName.mat_obelisk_soil.color.set(p.soil);
        if (matByName.mat_obelisk_crystal) {
            matByName.mat_obelisk_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_obelisk_crystal, g, 0.18);
            setNightEmissive(matByName.mat_obelisk_crystal, g, 0.85);
        }
        if (matByName.mat_obelisk_core) {
            matByName.mat_obelisk_core.color.set(g);
            setDayEmissive(matByName.mat_obelisk_core, g, 0.35);
            setNightEmissive(matByName.mat_obelisk_core, g, 1.55);
        }
    });

    // Stepped Diorama Plinth (strictly stepped >= 0.28*S per tier for zero coplanar Z-fighting)
    const plinth1 = markNamedPart(makeMesh('obelisk_plinth_base', makeRoundedBox(L.tier1W, L.tier1H, L.tier1D, 0.08 * S, 2, 2.35, 0.94), matPlinth));
    plinth1.position.set(0, L.tier1H * 0.5, 0);
    animGroup.add(plinth1);

    const tier2Y = L.tier1H - 0.02 * S + L.tier2H * 0.5;
    const plinth2 = markNamedPart(makeMesh('obelisk_plinth_mid', makeRoundedBox(L.tier2W, L.tier2H, L.tier2D, 0.07 * S, 2, 2.40, 0.92), matStone));
    plinth2.position.set(0, tier2Y, 0);
    animGroup.add(plinth2);

    const tier3Y = L.tier1H + L.tier2H - 0.04 * S + L.tier3H * 0.5;
    const plinth3 = markNamedPart(makeMesh('obelisk_plinth_collar', makeRoundedBox(L.tier3W, L.tier3H, L.tier3D, 0.06 * S, 2, 2.45, 0.90), matPlinth));
    plinth3.position.set(0, tier3Y, 0);
    animGroup.add(plinth3);

    // Corner Buttresses & Chunky Alien Alloy Clamps
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.44 * S, 0.36 * S, 0.05 * S, 2, 2.45, 0.78));
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.24 * S, 0.03 * S, 1, 2.5));
    for (const [ci, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
        const bx = sx * (L.tier3W * 0.46);
        const bz = sz * (L.tier3D * 0.46);
        const but = makeMesh(`plinth_buttress_${ci}`, buttressGeo, matStone);
        but.position.set(bx, L.tier1H + L.tier2H * 0.65, bz);
        but.rotation.y = Math.atan2(sx, sz);
        const clp = makeMesh(`plinth_clamp_${ci}`, clampGeo, matMetal);
        clp.position.set(sx * (L.tier3W * 0.48), L.shaftBaseY + 0.06 * S, sz * (L.tier3D * 0.48));
        clp.rotation.y = Math.atan2(sx, sz);
        animGroup.add(but, clp);
    }
    buttressGeo.dispose();
    clampGeo.dispose();

    // Primary Carved Monolith Shaft
    const shaftMesh = markNamedPart(makeMesh('obelisk_shaft', makeRoundedBox(L.shaftBotW, L.shaftH, L.shaftBotW, 0.09 * S, 2, 2.35, L.shaftTaper), matStone));
    shaftMesh.position.set(0, L.shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    // 4 Corner Structural Alloy Ribs along the tapered edges
    for (const [ri, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
        const botOff = L.shaftBotW * 0.465;
        const topOff = L.shaftTopW * 0.465;
        makeStrutBetween(
            `shaft_corner_rib_${ri}`,
            [sx * botOff, L.shaftBaseY + 0.04 * S, sz * botOff],
            [sx * topOff, L.apexBaseY - 0.02 * S, sz * topOff],
            [0.058 * S, 0.042 * S],
            matMetal,
            { parent: animGroup, embed: 0.03 * S, radialSeg: 6 }
        );
    }

    // Capstone Collar & Faceted Pyramidion Apex
    const capCollar = markNamedPart(makeMesh('obelisk_capstone_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftTopW + 0.14 * S, 0.18 * S, L.shaftTopW + 0.14 * S, 0.04 * S, 2, 2.45)), matMetal));
    capCollar.position.set(0, L.apexBaseY, 0);
    animGroup.add(capCollar);

    const rApex = L.shaftTopW * 0.68;
    const pyrProfile = [
        [0, 0],
        [rApex, 0],
        [rApex * 0.72, L.apexH * 0.42],
        [rApex * 0.22, L.apexH * 0.86],
        [0, L.apexH]
    ];
    const pyrGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(pyrProfile, 4)));
    const pyramidion = markNamedPart(makeMesh('obelisk_pyramidion', pyrGeo, matStone));
    pyramidion.position.set(0, L.apexBaseY + 0.04 * S, 0);
    pyramidion.rotation.y = Math.PI * 0.25;
    animGroup.add(pyramidion);

    const apexLensGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([[0, 0], [0.15 * S, 0.05 * S], [0.10 * S, 0.14 * S], [0, 0.18 * S]], 6)));
    const apexLens = markNamedPart(makeMesh('obelisk_apex_lens', apexLensGeo, matCore, false));
    apexLens.position.set(0, L.apexTopY - 0.10 * S, 0);
    animGroup.add(apexLens);

    // Helical Alien Conduit Ribbon hugging the tapered shaft surface
    const evalShaftR = (y) => {
        const u = clamp((y - L.shaftBaseY) / L.shaftH, 0, 1, 0.5);
        const wAtY = L.shaftBotW * (1 - (1 - L.shaftTaper) * u);
        return wAtY * 0.535;
    };
    const helixGeo = wrapRibbonOnSurface(evalShaftR, L.shaftBaseY + 0.34 * S, L.apexBaseY - 0.28 * S, {
        turns: 1.25, samples: 38, thickness: 0.036 * S, width: 0.092 * S, embed: 0.014 * S, startDeg: 25, profile: 'strap'
    });
    const helixMesh = markNamedPart(makeMesh('obelisk_helical_conduit', helixGeo, matMetal));
    animGroup.add(helixMesh);

    // 512px Carved Alien Glyph Canvas Decal
    const glyphDecalMat = makeCanvasDecal('mat_obelisk_glyph_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: '#252B36', primaryColor: pal.metal, accentColor: glowHex
        });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.34, w * 0.15, 0, Math.PI * 2);
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.moveTo(w * 0.28, h * 0.62);
        ctx2d.lineTo(w * 0.5, h * 0.50);
        ctx2d.lineTo(w * 0.72, h * 0.62);
        ctx2d.stroke();
    }, {
        width: 512, height: 512, roughness: 0.42, metalness: 0.16,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.65 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    // Recessed Carved Glyph Niches (Front +Z, Back -Z) & Side Chevrons (+X, -X)
    const slopeRad = Math.atan2(L.shaftBotW * 0.5 * (1 - L.shaftTaper), L.shaftH);
    const sideBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.14 * S, 0.44 * S, 0.02 * S, 1, 2.5));
    for (let gi = 0; gi < L.glyphDensity; gi++) {
        const u = (gi + 0.55) / (L.glyphDensity + 0.15);
        const gy = L.shaftBaseY + L.shaftH * u;
        const halfWAtY = L.shaftBotW * 0.5 * (1 - (1 - L.shaftTaper) * u);
        const nicheW = Math.min(0.58 * S, halfWAtY * 1.18);
        const nicheH = Math.min(0.68 * S, (L.shaftH / (L.glyphDensity + 0.6)) * 0.72);
        const nicheD = 0.14 * S;
        const recessD = 0.06 * S;
        const zCenter = halfWAtY + recessD + 0.012 * S;

        for (const [tag, sgnZ, ry] of [['front', 1, 0], ['back', -1, Math.PI]]) {
            const nicheFrame = makeMesh(
                `obelisk_glyph_niche_${tag}_${gi + 1}`,
                makeRecessedPanel(nicheW, nicheH, nicheD, 0.065 * S, recessD, 0.016 * S),
                matPlinth
            );
            nicheFrame.position.set(0, gy, sgnZ * zCenter);
            nicheFrame.rotation.set(0, ry, 0);
            nicheFrame.rotateX(-slopeRad);
            animGroup.add(nicheFrame);

            const runeStrip = makeMesh(
                `obelisk_glyph_core_${tag}_${gi + 1}`,
                makeRoundedBox(nicheW * 0.20, nicheH * 0.62, 0.03 * S, 0.008 * S, 1, 2.5),
                matCore,
                false
            );
            runeStrip.position.set(0, gy, sgnZ * (zCenter + 0.028 * S));
            runeStrip.rotation.set(0, ry, 0);
            runeStrip.rotateX(-slopeRad);
            animGroup.add(runeStrip);

            if (gi === 0) {
                mountSurfaceDecal(
                    `obelisk_glyph_plaque_${tag}`,
                    nicheFrame,
                    glyphDecalMat,
                    [nicheW * 0.70, nicheH * 0.70],
                    { face: '+z', insideRecess: true, recessDepth: recessD, surfaceOffset: 0.005 * S, parent: animGroup }
                );
            }
        }

        for (const [sideTag, sgnX] of [['l', 1], ['r', -1]]) {
            const sideChev = makeMesh(`obelisk_side_chevron_${sideTag}_${gi + 1}`, sideBarGeo, matMetal);
            sideChev.position.set(sgnX * (halfWAtY + 0.025 * S), gy, 0);
            sideChev.rotation.z = sgnX * slopeRad;
            animGroup.add(sideChev);
        }
    }
    sideBarGeo.dispose();

    // Front Ceremonial Step & Asymmetric Waystone (clamped strictly inside plinth footprint)
    const frontStep = markNamedPart(makeMesh('obelisk_front_step', makeRoundedBox(1.38 * S, 0.16 * S, 0.56 * S, 0.04 * S, 2, 2.45), matPlinth));
    frontStep.position.set(0, L.tier1H + 0.06 * S, L.tier2D * 0.5 + 0.10 * S);
    animGroup.add(frontStep);

    const waystone = markNamedPart(makeMesh('obelisk_waystone_bollard', makeRoundedBox(0.32 * S, 0.66 * S, 0.32 * S, 0.04 * S, 2, 2.4, 0.76), matStone));
    waystone.position.set(1.06 * S, L.tier1H + 0.31 * S, 1.08 * S);
    waystone.rotation.set(0.03, 0.22, -0.04);
    const wayCap = makeMesh('obelisk_waystone_cap', makeRoundedBox(0.18 * S, 0.10 * S, 0.18 * S, 0.025 * S, 1, 2.5), matCore, false);
    wayCap.position.set(1.06 * S, L.tier1H + 0.65 * S, 1.08 * S);
    wayCap.rotation.y = 0.22;
    animGroup.add(waystone, wayCap);

    // Hero Asymmetry 1: Porous Alien Eroded Rock Outcrop (Left-Rear inside plinth bounds)
    const outcropGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', a: [-0.24 * S, 0.10 * S, -0.18 * S], b: [0.06 * S, 0.86 * S, -0.02 * S], r: [0.24 * S, 0.16 * S] },
        { op: 'add', a: [0.06 * S, 0.86 * S, -0.02 * S], b: [0.34 * S, 0.22 * S, 0.16 * S], r: [0.16 * S, 0.22 * S] },
        { op: 'sub', pos: [0.04 * S, 0.42 * S, 0.02 * S], r: 0.16 * S }
    ], { resolution: 18, blend: 0.14, noiseAmp: 0.024, seed: 41 })));
    const outcrop = markNamedPart(makeMesh('alien_eroded_arch', outcropGeo, matPlinth));
    outcrop.position.set(1.04 * S, L.tier1H - 0.04 * S, -0.96 * S);
    outcrop.rotation.y = -0.35;
    animGroup.add(outcrop);

    // Hero Asymmetry 2: Bioluminescent Exoplanet Crystal Cluster (Right-Front inside plinth bounds)
    const crystalSpecs = [
        [1, -1.04 * S, 0.96 * S, 0.16 * S, 0.78 * S, 0.16, 0.22, 0.14],
        [2, -0.82 * S, 1.14 * S, 0.12 * S, 0.54 * S, -0.20, 0.85, 0.18],
        [3, -1.20 * S, 0.74 * S, 0.11 * S, 0.48 * S, 0.24, -0.55, -0.16],
        [4, -0.98 * S, -1.08 * S, 0.13 * S, 0.58 * S, -0.14, 0.40, -0.18]
    ];
    for (const [ci, cx, cz, rCrys, hCrys, rx, ry, rz] of crystalSpecs) {
        const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [rCrys * 0.85, 0.02 * S], [rCrys, hCrys * 0.65], [rCrys * 0.45, hCrys * 0.88], [0, hCrys]
        ], 6)));
        const cMesh = makeMesh(`alien_crystal_${ci}`, cGeo, matCrystal);
        cMesh.position.set(cx, L.tier1H - 0.03 * S, cz);
        cMesh.rotation.set(rx + (rand() - 0.5) * 0.04, ry, rz + (rand() - 0.5) * 0.04);
        animGroup.add(cMesh);
    }

    // Exoplanet Moss Cushions on Plinth Corners
    const mossGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.35, scaleY: 0.55, scaleZ: 1.15 });
    for (const [mi, mx, mz] of [[1, -1.12 * S, 1.06 * S], [2, 1.12 * S, -1.10 * S], [3, -1.10 * S, -0.98 * S]]) {
        const moss = makeMesh(`alien_moss_mound_${mi}`, mossGeo, matSoil);
        moss.position.set(mx, L.tier1H + 0.04 * S, mz);
        moss.rotation.y = mi * 1.1;
        animGroup.add(moss);
    }
    mossGeo.dispose();

    // Optional Levitating Energy Crown & Orbiting Monolith Shards (Structure Knob)
    let emitterHost = animGroup;
    let emitterPos = [0, L.apexTopY + 0.08 * S, 0];

    if (L.hasFloatingCrownAndShards) {
        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.crownY, 0], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.06 * S, bobHz: 0.65 }
        });
        registerJoint(corePivot, {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.06 * S, bobHz: 0.65 }
        });

        const ringPts = [];
        for (let k = 0; k < 16; k++) {
            const ang = (k / 16) * Math.PI * 2;
            ringPts.push([Math.cos(ang) * L.rCrownRing, 0, Math.sin(ang) * L.rCrownRing]);
        }
        const crownRing = markNamedPart(makeMesh(
            'obelisk_crown_ring',
            makeTaperedTube(ringPts, 0.052 * S, 32, 8, { closed: true, profile: 'rect', aspect: 1.45, normalHint: [0, 1, 0] }),
            matMetal
        ));
        crownRing.userData.allowFloat = true;
        corePivot.add(crownRing);

        const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.24 * S, 0.14 * S, 0.02 * S, 1, 2.5));
        for (let fi = 0; fi < 4; fi++) {
            const a = (fi / 4) * Math.PI * 2 + Math.PI * 0.25;
            const fin = makeMesh(`crown_energy_fin_${fi + 1}`, finGeo, matCore, false);
            fin.position.set(Math.cos(a) * (L.rCrownRing * 0.84), 0, Math.sin(a) * (L.rCrownRing * 0.84));
            fin.rotation.y = -a;
            fin.userData.allowFloat = true;
            corePivot.add(fin);
        }
        finGeo.dispose();

        const apexCryGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.30 * S], [0.18 * S, -0.04 * S], [0.18 * S, 0.04 * S], [0, 0.34 * S]
        ], 6)));
        const apexCrystal = markNamedPart(makeMesh('obelisk_floating_crystal', apexCryGeo, matCrystal));
        apexCrystal.userData.allowFloat = true;
        corePivot.add(apexCrystal);

        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.26 * S], [0.12 * S, -0.06 * S], [0.10 * S, 0.14 * S], [0, 0.28 * S]
        ], 5)));
        for (let si = 0; si < 3; si++) {
            const ang = (si / 3) * Math.PI * 2 + 0.4;
            const rOrb = L.rCrownRing * 1.42;
            const shard = makeMesh(`obelisk_orbital_shard_${si + 1}`, shardGeo, matStone);
            shard.position.set(Math.cos(ang) * rOrb, -0.52 * S - si * 0.18 * S, Math.sin(ang) * rOrb);
            shard.rotation.set(0.18, -ang, 0.12);
            shard.userData.allowFloat = true;
            corePivot.add(shard);
        }
        shardGeo.dispose();

        emitterHost = corePivot;
        emitterPos = [0, 0, 0];
    }

    // Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.tier1H, L.tier1D * 0.5 + 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.apexTopY + 0.04 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('vfx_emitter', emitterHost, emitterPos, [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    const plinthTotalH = L.tier1H + L.tier2H + L.tier3H - 0.04 * S;
    addCollider({
        name: 'col_obelisk_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, plinthTotalH * 0.5, 0],
        halfExtents: [L.tier1W * 0.5, plinthTotalH * 0.5, L.tier1D * 0.5],
        layer: 'architecture'
    });
    const monoH = L.apexTopY - L.shaftBaseY;
    addCollider({
        name: 'col_obelisk_monolith',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.shaftBaseY + monoH * 0.5, 0],
        halfExtents: [L.shaftBotW * 0.52, monoH * 0.5, L.shaftBotW * 0.52],
        layer: 'architecture'
    });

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