// Asset: alien_warp_portal | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Sculpted alien exoplanet warp gateway with counter-rotating glyph rings, glTF-safe vortex core, and asymmetric dialing console.

export const meta = {
    id: 'alien_warp_portal',
    name: 'Alien Warp Portal',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_portal', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['alien', 'portal', 'warp', 'exoplanet', 'monolith', 'scifi', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_cyan', options: ['obsidian_cyan', 'amethyst_void', 'emerald_xeno'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        portalRadius: { type: 'number', group: 'proportion', default: 1.55, min: 1.25, max: 1.85, step: 0.15 },
        hasPylonsAndCrystals: { type: 'boolean', group: 'structure', default: true },
        ringTiers: { type: 'select', group: 'structure', default: 'dual', options: ['single', 'dual'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Cyan Gate',
            values: { colorway: 'obsidian_cyan', accentColor: '', portalRadius: 1.55, hasPylonsAndCrystals: true, ringTiers: 'dual', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Waypoint Ring',
            values: { colorway: 'obsidian_cyan', accentColor: '', portalRadius: 1.25, hasPylonsAndCrystals: false, ringTiers: 'single', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Void Stargate',
            values: { colorway: 'amethyst_void', accentColor: '', portalRadius: 1.85, hasPylonsAndCrystals: true, ringTiers: 'dual', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Active Warp Surge',
            values: { colorway: 'emerald_xeno', accentColor: '#00E5FF', portalRadius: 1.7, hasPylonsAndCrystals: true, ringTiers: 'dual', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Monolith Arch',
            values: { colorway: 'amethyst_void', accentColor: '#FF3B6B', portalRadius: 1.7, hasPylonsAndCrystals: false, ringTiers: 'dual', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['alien_crystal_cluster', 'exoplanet_spore_tree', 'alien_hover_beacon', 'exoplanet_scout_rover'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        mountPivotAtLocal, makeOffsetGroup,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeCogPoints,
        makeRecessedPanel, makeTaperedTube, makeSmoothBlob, makeFaceted,
        makeErodedVortexGeo, makeShockwaveRingGeo, makeVolumetricShellPair,
        makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_cyan', 'amethyst_void', 'emerald_xeno'], 'obsidian_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const portalRadius = clamp(options.portalRadius, 1.25, 1.85, 1.55);
    const hasPylonsAndCrystals = options.hasPylonsAndCrystals !== undefined ? Boolean(options.hasPylonsAndCrystals) : true;
    const ringTiers = pick(options.ringTiers, ['single', 'dual'], 'dual');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, portalRadius, hasPylonsAndCrystals, ringTiers, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_cyan: {
            stone: '#3B4254', trim: '#5B6780', metal: '#A4B4C8', moss: '#3B7A6C',
            glow: '#00E5FF', glowCore: '#E6FFFF',
            ramp: ['#FFFFFF', '#99F6FF', '#00B8FF', '#1A145E']
        },
        amethyst_void: {
            stone: '#3D334D', trim: '#64547A', metal: '#C6A668', moss: '#5C3E75',
            glow: '#E040FB', glowCore: '#FFE8FF',
            ramp: ['#FFFFFF', '#F5A6FF', '#C026D3', '#2E084A']
        },
        emerald_xeno: {
            stone: '#32423D', trim: '#516E63', metal: '#B8C4A8', moss: '#2E8B57',
            glow: '#22F59E', glowCore: '#E8FFF5',
            ramp: ['#FFFFFF', '#A7FFD8', '#10B981', '#063B2C']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rPortal = portalRadius * S;
    const plinthH1 = 0.26 * S;
    const plinthH2 = 0.22 * S;
    const daisTopY = plinthH1 + plinthH2 - 0.02 * S;
    const archThick = 0.44 * S;
    const ringCenterY = daisTopY + rPortal + 0.34 * S;

    const L = strictLayout({
        S,
        rPortal,
        rArchOuter: rPortal + archThick,
        rOuterRing: rPortal + 0.08 * S,
        rInnerRing: rPortal - 0.14 * S,
        rVortex: rPortal - 0.22 * S,
        rCore: Math.max(0.32 * S, rPortal * 0.26),
        archThick,
        archDepth: 0.68 * S,
        plinthW: (portalRadius * 2 + 2.25) * S,
        plinthD: 3.25 * S,
        plinthH1,
        plinthH2,
        daisW: (portalRadius * 2 + 1.55) * S,
        daisD: 2.55 * S,
        daisTopY,
        ringCenterY,
        crownY: ringCenterY + rPortal + archThick + 0.14 * S,
        floatY: ringCenterY + rPortal + archThick + 0.64 * S,
        smoothness: roleProfile.smoothness || 2.38
    });

    const matStone = makeMat('mat_portal_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_portal_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.08, microKind: 'panel_lines'
    });
    const matAlloy = makeMat('mat_portal_alloy', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matMoss = makeMat('mat_portal_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02
    });
    const matCrystal = makeMat('mat_portal_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matCoreOpaque = makeMat('mat_portal_core_inner', 'emissive_core', {
        color: pal.glowCore, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });
    const matCoreHalo = makeMat('mat_portal_core_halo', 'glass_clear', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        transparent: true, opacity: 0.34, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    const vortexTex = makeVfxAlphaGradient('arcane_glyph_band', {
        size: 256, wrap: 'repeat', steps: 4, colorRamp: pal.ramp
    });
    const matVortex = makeMat('mat_portal_vortex', 'emissive_core', {
        color: '#FFFFFF', map: vortexTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.02, vfxVertexFade: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    registerMaterialEffect(matVortex, { scrollUV: [0, -1.15], pulseHz: 1.35, pulseAmpRange: [0.78, 1.32] });

    const arcTex = makeVfxAlphaGradient('rune_ring', {
        size: 256, wrap: 'repeat', steps: 4, colorRamp: pal.ramp
    });
    const matEnergyArc = makeMat('mat_portal_arc', 'emissive_core', {
        color: '#FFFFFF', map: arcTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.16, metalness: 0.02, vfxVertexFade: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.5,
        nightUseAccent: true
    });
    registerMaterialEffect(matEnergyArc, { scrollUV: [0.8, 0], pulseHz: 1.8, pulseAmpRange: [0.8, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_portal_stone) matByName.mat_portal_stone.color.set(p.stone);
        if (matByName.mat_portal_trim) matByName.mat_portal_trim.color.set(p.trim);
        if (matByName.mat_portal_alloy) matByName.mat_portal_alloy.color.set(p.metal);
        if (matByName.mat_portal_moss) matByName.mat_portal_moss.color.set(p.moss);
        if (matByName.mat_portal_crystal) {
            matByName.mat_portal_crystal.color.set(g);
            setDayEmissive(matByName.mat_portal_crystal, g, 0.45);
            setNightEmissive(matByName.mat_portal_crystal, g, 1.55);
        }
        if (matByName.mat_portal_core_inner) {
            matByName.mat_portal_core_inner.color.set(p.glowCore);
            setDayEmissive(matByName.mat_portal_core_inner, g, 0.85);
            setNightEmissive(matByName.mat_portal_core_inner, g, 1.85);
        }
        if (matByName.mat_portal_core_halo) {
            matByName.mat_portal_core_halo.color.set(g);
            setDayEmissive(matByName.mat_portal_core_halo, g, 0.42);
            setNightEmissive(matByName.mat_portal_core_halo, g, 1.15);
        }
        if (matByName.mat_portal_vortex) {
            setDayEmissive(matByName.mat_portal_vortex, g, 0.65);
            setNightEmissive(matByName.mat_portal_vortex, g, 1.45);
        }
        if (matByName.mat_portal_arc) {
            setDayEmissive(matByName.mat_portal_arc, g, 0.72);
            setNightEmissive(matByName.mat_portal_arc, g, 1.5);
        }
    });

    // ---- 1. Stepped Alien Plinth, Entry Steps & Sigil Floor ----
    const plinthBase = markNamedPart(makeMesh(
        'portal_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH1, L.plinthD, 0.12 * S, 2, L.smoothness, 0.96),
        matStone
    ));
    plinthBase.position.set(0, L.plinthH1 * 0.5, 0);
    animGroup.add(plinthBase);

    const daisUpper = markNamedPart(makeMesh(
        'portal_dais_upper',
        makeRoundedBox(L.daisW, L.plinthH2, L.daisD, 0.08 * S, 2, L.smoothness, 0.94),
        matTrim
    ));
    daisUpper.position.set(0, L.plinthH1 + L.plinthH2 * 0.5 - 0.02 * S, 0);
    animGroup.add(daisUpper);

    const stepLowerGeo = makeRoundedBox(1.75 * S, 0.14 * S, 0.42 * S, 0.03 * S, 2, 2.4);
    const stepUpperGeo = makeRoundedBox(1.48 * S, 0.14 * S, 0.34 * S, 0.03 * S, 2, 2.4);
    for (const sz of [1, -1]) {
        const tag = sz > 0 ? 'front' : 'back';
        const s1 = makeMesh(`portal_step_${tag}_low`, stepLowerGeo, matStone);
        s1.position.set(0, L.plinthH1 + 0.05 * S, sz * (L.daisD * 0.5 + 0.18 * S));
        const s2 = makeMesh(`portal_step_${tag}_top`, stepUpperGeo, matTrim);
        s2.position.set(0, L.plinthH1 + 0.15 * S, sz * (L.daisD * 0.5 + 0.02 * S));
        animGroup.add(s1, s2);
    }
    stepLowerGeo.dispose();
    stepUpperGeo.dispose();

    const thresholdPad = makeMesh(
        'portal_threshold_pad',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rPortal * 1.32, 0.06 * S, 0.88 * S, 0.02 * S, 2, 2.5)),
        matAlloy
    );
    thresholdPad.position.set(0, L.daisTopY + 0.02 * S, 0);
    animGroup.add(thresholdPad);

    const daisSigilMat = makeCanvasDecal('mat_portal_dais_sigil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rMax = w * 0.46;
        ctx2d.fillStyle = '#1E2430';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax * 0.86, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax * 0.56, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * rMax * 0.56, cy + Math.sin(a) * rMax * 0.56);
            ctx2d.lineTo(cx + Math.cos(a) * rMax * 0.86, cy + Math.sin(a) * rMax * 0.86);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = pal.glowCore;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax * 0.16, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.32, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const sigilSize = Math.min(0.76 * S, L.rPortal * 0.52);
    mountSurfaceDecal('portal_dais_sigil', thresholdPad, daisSigilMat, [sigilSize, sigilSize], {
        face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 0.24 * S, 0.04 * S, 2, 2.4, 0.78));
    const bollardCapGeo = makeRoundedBox(0.16 * S, 0.08 * S, 0.16 * S, 0.02 * S, 1, 2.5);
    const bolX = L.plinthW * 0.5 - 0.28 * S;
    const bolZ = L.plinthD * 0.5 - 0.28 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bx = sx * bolX, bz = sz * bolZ;
            const bol = makeMesh(`portal_bollard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bollardGeo, matStone);
            bol.position.set(bx, L.plinthH1 + 0.14 * S, bz);
            const cap = makeMesh(`portal_bollard_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bollardCapGeo, matAlloy);
            cap.position.set(bx, L.plinthH1 + 0.33 * S, bz);
            animGroup.add(bol, cap);
        }
    }
    bollardGeo.dispose();
    bollardCapGeo.dispose();

    // ---- 2. Main Monolith Gateway Arch, Buttresses & Crown ----
    const ringSegs = lodSeg(24, 16);
    const archOuterPts = [];
    const archHolePts = [];
    for (let i = 0; i < ringSegs; i++) {
        const aOut = (i / ringSegs) * Math.PI * 2;
        const facetBump = 1 + 0.032 * Math.cos(aOut * 8);
        archOuterPts.push([Math.cos(aOut) * L.rArchOuter * facetBump, Math.sin(aOut) * L.rArchOuter * facetBump]);
        const aIn = -(i / ringSegs) * Math.PI * 2;
        archHolePts.push([Math.cos(aIn) * L.rPortal, Math.sin(aIn) * L.rPortal]);
    }
    const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archOuterPts, L.archDepth, 0.055 * S, {
        axis: 'z', bevelSegments: 2, holes: [archHolePts]
    }));
    const archMesh = markNamedPart(makeMesh('portal_monolith_arch', archGeo, matStone));
    archMesh.position.set(0, L.ringCenterY, 0);
    animGroup.add(archMesh);

    const buttressH = L.ringCenterY - L.daisTopY + 0.32 * S;
    for (const sgn of [-1, 1]) {
        const bxBase = sgn * (L.rPortal + 0.62 * S);
        const bxInner = sgn * (L.rPortal + 0.02 * S);
        const bxTop = sgn * (L.rArchOuter + 0.08 * S);
        const pts = sgn > 0
            ? [[bxInner, 0], [bxBase, 0], [bxTop, buttressH * 0.72], [bxInner + 0.14 * S, buttressH]]
            : [[bxBase, 0], [bxInner, 0], [bxInner - 0.14 * S, buttressH], [bxTop, buttressH * 0.72]];
        const bGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, L.archDepth * 1.16, 0.045 * S, {
            axis: 'z', cornerRadius: 0.05 * S, bevelSegments: 2
        }));
        const bMesh = markNamedPart(makeMesh(`portal_buttress_${sgn > 0 ? 'l' : 'r'}`, bGeo, matTrim));
        bMesh.position.set(0, L.daisTopY - 0.06 * S, 0);
        animGroup.add(bMesh);

        const rearFin = makeMesh(
            `portal_rear_fin_${sgn > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, buttressH * 0.78, 0.56 * S, 0.04 * S, 2, 2.4, 0.82)),
            matStone
        );
        rearFin.position.set(sgn * (L.rPortal + 0.36 * S), L.daisTopY + buttressH * 0.36, -L.archDepth * 0.68);
        animGroup.add(rearFin);
    }

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.52 * S, L.archDepth + 0.18 * S, 0.04 * S, 2, 2.45));
    const clampAngles = [-Math.PI * 0.22, Math.PI * 0.08, Math.PI * 0.34, Math.PI * 0.66, Math.PI * 0.92, Math.PI * 1.22];
    for (let i = 0; i < clampAngles.length; i++) {
        const ang = clampAngles[i];
        const rMid = L.rPortal + L.archThick * 0.56;
        const cl = makeMesh(`portal_arch_clamp_${i}`, clampGeo, matAlloy);
        cl.position.set(Math.cos(ang) * rMid, L.ringCenterY + Math.sin(ang) * rMid, 0);
        cl.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(cl);
    }
    clampGeo.dispose();

    const crownCrest = markNamedPart(makeMesh(
        'portal_crown_crest',
        bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.54 * S, L.archDepth + 0.12 * S, 0.06 * S, 2, 2.4, 0.78)),
        matTrim
    ));
    crownCrest.position.set(0, L.crownY, 0);
    animGroup.add(crownCrest);

    const motifMat = makeCanvasDecal('mat_portal_crown_motif', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', {
            bgColor: '#1C2230', primaryColor: pal.metal, accentColor: glowHex
        });
    }, {
        width: 512, height: 512, roughness: 0.30, metalness: 0.22,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.05 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });
    const plaqueGeo = makeRecessedPanel(0.56 * S, 0.34 * S, 0.10 * S, 0.05 * S, 0.05 * S, 0.015 * S);
    for (const sz of [1, -1]) {
        const pTag = sz > 0 ? 'front' : 'back';
        const plaque = makeMesh(`portal_crown_plaque_${pTag}`, plaqueGeo, matAlloy);
        plaque.position.set(0, L.crownY, sz * ((L.archDepth + 0.12 * S) * 0.5 + 0.02 * S));
        if (sz < 0) plaque.rotation.y = Math.PI;
        animGroup.add(plaque);
        mountSurfaceDecal(`portal_crown_decal_${pTag}`, plaque, motifMat, [0.40 * S, 0.22 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.045 * S, surfaceOffset: 0.006 * S, parent: animGroup
        });
    }
    plaqueGeo.dispose();

    // ---- 3. Articulated Rotary Mechanism (Outer/Inner Glyph Rings + Warp Core + Floating Keystone) ----
    const ringOuterPivot = mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.ringCenterY, 0], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z' }
    });
    markNamedPart(ringOuterPivot);

    const outerRingPts = [];
    const outerHolePts = [];
    for (let i = 0; i < ringSegs; i++) {
        const aOut = (i / ringSegs) * Math.PI * 2;
        outerRingPts.push([Math.cos(aOut) * L.rOuterRing, Math.sin(aOut) * L.rOuterRing]);
        const aIn = -(i / ringSegs) * Math.PI * 2;
        outerHolePts.push([Math.cos(aIn) * (L.rOuterRing - 0.16 * S), Math.sin(aIn) * (L.rOuterRing - 0.16 * S)]);
    }
    const outerRingMesh = makeMesh(
        'portal_outer_glyph_ring',
        bakeConvexEdgeHighlight(makeBeveledExtrude(outerRingPts, 0.22 * S, 0.025 * S, { axis: 'z', bevelSegments: 2, holes: [outerHolePts] })),
        matAlloy
    );
    ringOuterPivot.add(outerRingMesh);

    const chevGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.22 * S, 0.30 * S, 0.02 * S, 1, 2.5));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.08 * S, { wSeg: 6, hSeg: 5, amp: 0.06, scaleX: 0.85, scaleY: 1.25, scaleZ: 1.4 })));
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const rPos = L.rOuterRing - 0.08 * S;
        const chev = makeMesh(`outer_chevron_${i}`, chevGeo, matTrim);
        chev.position.set(Math.cos(ang) * rPos, Math.sin(ang) * rPos, 0);
        chev.rotation.z = ang - Math.PI * 0.5;
        ringOuterPivot.add(chev);
        if (i % 2 === 0) {
            const gem = makeMesh(`outer_glyph_gem_${i}`, gemGeo, matCrystal, false);
            gem.position.set(Math.cos(ang) * (rPos - 0.05 * S), Math.sin(ang) * (rPos - 0.05 * S), 0);
            gem.rotation.z = ang - Math.PI * 0.5;
            ringOuterPivot.add(gem);
        }
    }
    chevGeo.dispose();
    gemGeo.dispose();

    if (ringTiers === 'dual') {
        const ringInnerPivot = mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.ringCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: -22, spinAxis: 'z' }
        });
        markNamedPart(ringInnerPivot);

        const cogPts = makeCogPoints(12, L.rInnerRing + 0.06 * S, L.rInnerRing - 0.02 * S, 0.44);
        const innerHolePts = [];
        for (let i = 0; i < ringSegs; i++) {
            const aIn = -(i / ringSegs) * Math.PI * 2;
            innerHolePts.push([Math.cos(aIn) * (L.rInnerRing - 0.11 * S), Math.sin(aIn) * (L.rInnerRing - 0.11 * S)]);
        }
        const innerRingMesh = makeMesh(
            'portal_inner_glyph_ring',
            bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.14 * S, 0.018 * S, { axis: 'z', bevelSegments: 2, holes: [innerHolePts] })),
            matTrim
        );
        ringInnerPivot.add(innerRingMesh);

        const pipGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.08 * S, 0.14 * S, 0.18 * S, 0.015 * S, 1, 2.5)));
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
            const rPip = L.rInnerRing - 0.05 * S;
            const pip = makeMesh(`inner_rune_pip_${i}`, pipGeo, matCrystal, false);
            pip.position.set(Math.cos(ang) * rPip, Math.sin(ang) * rPip, 0);
            pip.rotation.z = ang - Math.PI * 0.5;
            ringInnerPivot.add(pip);
        }
        pipGeo.dispose();
    }

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.ringCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 30, spinAxis: 'z' }
    });
    markNamedPart(corePivot);

    const vortexGeo = makeErodedVortexGeo(L.rVortex, L.rCore * 0.72, 0.36 * S, {
        radialSeg: lodSeg(20, 12), heightSeg: 6, twistTurns: 1.15, waistPinch: 0.18, vfxFadeEnds: true
    });
    for (const sz of [1, -1]) {
        const vMesh = makeMesh(`portal_vortex_${sz > 0 ? 'front' : 'back'}`, vortexGeo, matVortex, false);
        vMesh.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        vMesh.position.set(0, 0, sz * 0.02 * S);
        vMesh.userData.allowFloat = true;
        corePivot.add(vMesh);
    }
    vortexGeo.dispose();

    const coreBlobGeo = makeFaceted(makeSmoothBlob(L.rCore, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.52 }));
    const corePair = makeVolumetricShellPair('portal_warp_core', coreBlobGeo, matCoreOpaque, matCoreHalo, { coreScale: 0.72 });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    corePivot.add(corePair.group);
    coreBlobGeo.dispose();

    const arcGeo = makeShockwaveRingGeo(L.rVortex * 0.54, L.rVortex * 0.92, 0.12 * S, {
        radialSeg: 14, ringSeg: 2, waveCount: 3, waveAmp: 0.04 * S, arcDeg: 104, vfxFadeEnds: true
    });
    for (let i = 0; i < 3; i++) {
        const arc = makeMesh(`portal_energy_arc_${i}`, arcGeo, matEnergyArc, false);
        arc.rotation.set(Math.PI * 0.5 + (i - 1) * 0.12, 0, (i / 3) * Math.PI * 2);
        arc.userData.allowFloat = true;
        corePivot.add(arc);
    }
    arcGeo.dispose();

    const floatPivot = mountPivotAtLocal('float_pivot', animGroup, [0, L.floatY, 0], {
        role: 'vfx_bob',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-0.08 * S, 0.08 * S] },
        idleMotion: { bobAmpMeters: 0.06 * S, bobHz: 0.85, spinRpm: 18, spinAxis: 'y' }
    });
    markNamedPart(floatPivot);

    const keystoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.24 * S, {
        wSeg: 6, hSeg: 5, amp: 0.06, scaleX: 0.75, scaleY: 1.65, scaleZ: 0.75
    })));
    const keystoneMesh = makeMesh('portal_floating_keystone', keystoneGeo, matCrystal, false);
    keystoneMesh.userData.allowFloat = true;
    floatPivot.add(keystoneMesh);

    const gimbalPts = [];
    const gimbalHole = [];
    for (let i = 0; i < 12; i++) {
        const a1 = (i / 12) * Math.PI * 2;
        gimbalPts.push([Math.cos(a1) * 0.34 * S, Math.sin(a1) * 0.34 * S]);
        const a2 = -(i / 12) * Math.PI * 2;
        gimbalHole.push([Math.cos(a2) * 0.25 * S, Math.sin(a2) * 0.25 * S]);
    }
    const gimbalMesh = makeMesh(
        'portal_keystone_gimbal',
        bakeConvexEdgeHighlight(makeBeveledExtrude(gimbalPts, 0.06 * S, 0.012 * S, { axis: 'z', holes: [gimbalHole] })),
        matAlloy
    );
    gimbalMesh.rotation.x = Math.PI * 0.5;
    gimbalMesh.userData.allowFloat = true;
    floatPivot.add(gimbalMesh);

    // ---- 4. Base Exo-Lichen Accent (Always Present) ----
    const baseMossGeo = makeSmoothBlob(0.26 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.58, scaleZ: 1.15, seed: 11 });
    const baseMoss1 = makeMesh('portal_base_lichen_1', baseMossGeo, matMoss);
    baseMoss1.position.set(L.daisW * 0.36, L.daisTopY + 0.06 * S, L.daisD * 0.34);
    const baseMoss2 = makeMesh('portal_base_lichen_2', baseMossGeo, matMoss);
    baseMoss2.position.set(-L.daisW * 0.38, L.daisTopY + 0.05 * S, -L.daisD * 0.34);
    baseMoss2.scale.set(0.82, 0.85, 0.9);
    animGroup.add(baseMoss1, baseMoss2);
    baseMossGeo.dispose();

    // ---- 5. Optional Flanking Crystal Pylons, Conduits & Asymmetric Dialing Console ----
    if (hasPylonsAndCrystals) {
        const pylonX = Math.min(L.plinthW * 0.5 - 0.42 * S, L.rArchOuter + 0.58 * S);
        const pylonZ = 0.22 * S;
        const pylonBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.72 * S, 0.56 * S, 0.06 * S, 2, 2.4, 0.80));
        const pylonCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.14 * S, 0.48 * S, 0.03 * S, 2, 2.5));
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.18 * S, 0.82 * S, 0.18 * S, 0.03 * S, 1, 2.2, 0.28)));

        for (const sgn of [-1, 1]) {
            const pTag = sgn > 0 ? 'l' : 'r';
            const px = sgn * pylonX;
            const pBase = markNamedPart(makeMesh(`portal_pylon_base_${pTag}`, pylonBaseGeo, matStone));
            pBase.position.set(px, L.plinthH1 + 0.32 * S, pylonZ);
            const pCollar = makeMesh(`portal_pylon_collar_${pTag}`, pylonCollarGeo, matAlloy);
            pCollar.position.set(px, L.plinthH1 + 0.70 * S, pylonZ);
            animGroup.add(pBase, pCollar);

            const shardSpecs = [
                [0, 0.36 * S, 0, 0.05, 0, -sgn * 0.08, 1.0],
                [sgn * 0.11 * S, 0.24 * S, 0.09 * S, 0.18, 0.3, -sgn * 0.24, 0.72],
                [-sgn * 0.09 * S, 0.22 * S, -0.10 * S, -0.16, -0.25, sgn * 0.18, 0.66]
            ];
            for (let k = 0; k < shardSpecs.length; k++) {
                const [ox, oy, oz, rx, ry, rz, sc] = shardSpecs[k];
                const shard = makeMesh(`portal_pylon_crystal_${pTag}_${k}`, shardGeo, matCrystal, false);
                shard.position.set(px + ox, L.plinthH1 + 0.72 * S + oy, pylonZ + oz);
                shard.rotation.set(rx + (rand() - 0.5) * 0.06, ry, rz + (rand() - 0.5) * 0.06);
                shard.scale.set(sc, sc, sc);
                animGroup.add(shard);
            }

            const conduitPts = [
                [px - sgn * 0.18 * S, L.plinthH1 + 0.42 * S, pylonZ],
                [px - sgn * 0.36 * S, L.daisTopY + 0.14 * S, pylonZ * 0.55],
                [sgn * (L.rPortal + 0.22 * S), L.daisTopY + 0.28 * S, 0.08 * S]
            ];
            const conduit = makeMesh(
                `portal_pylon_conduit_${pTag}`,
                makeTaperedTube(conduitPts, [0.065 * S, 0.055 * S, 0.065 * S], 12, 8),
                matAlloy
            );
            animGroup.add(conduit);
        }
        pylonBaseGeo.dispose();
        pylonCollarGeo.dispose();
        shardGeo.dispose();

        // Asymmetric Hero Accent 1: Front-Right Alien Warp Dialing Console
        const conX = -Math.min(L.plinthW * 0.5 - 0.44 * S, L.daisW * 0.42);
        const conZ = L.plinthD * 0.5 - 0.48 * S;
        const conGroup = makeOffsetGroup(animGroup, 'portal_dial_console_offset', { rot: [0, 0.42, 0], pos: [conX, L.plinthH1 - 0.02 * S, conZ] });
        const conPed = markNamedPart(makeMesh(
            'portal_dial_pedestal',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.92 * S, 0.42 * S, 0.05 * S, 2, 2.4, 0.76)),
            matTrim
        ));
        conPed.position.set(0, 0.46 * S, 0);
        conGroup.add(conPed);

        const conHead = makeMesh(
            'portal_dial_bezel',
            makeRecessedPanel(0.56 * S, 0.44 * S, 0.14 * S, 0.05 * S, 0.06 * S, 0.02 * S),
            matAlloy
        );
        conHead.position.set(0, 0.96 * S, 0.05 * S);
        conHead.rotation.x = -0.62;
        conGroup.add(conHead);

        const consoleScreenMat = makeCanvasDecal('mat_portal_dial_screen', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D1522';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.beginPath();
            ctx2d.arc(w * 0.36, h * 0.52, h * 0.28, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.fillStyle = pal.glowCore;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.36, h * 0.52, h * 0.09, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = glowHex;
            for (let r = 0; r < 4; r++) {
                ctx2d.fillRect(w * 0.68, h * (0.24 + r * 0.16), w * 0.20, h * 0.08);
            }
            ctx2d.font = 'bold 28px monospace';
            ctx2d.fillStyle = pal.glowCore;
            ctx2d.fillText('WARP LOCK', 28, 56, w - 56);
        }, {
            width: 512, height: 384, transparent: false, roughness: 0.18, metalness: 0.08,
            emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.48,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('portal_dial_screen', conHead, consoleScreenMat, [0.42 * S, 0.30 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.05 * S, surfaceOffset: 0.005 * S, parent: conGroup
        });

        const conCable = makeMesh(
            'portal_dial_conduit',
            makeTaperedTube([
                [conX, L.plinthH1 + 0.14 * S, conZ - 0.16 * S],
                [conX * 0.72, L.plinthH1 + 0.08 * S, conZ * 0.52],
                [conX * 0.52, L.daisTopY - 0.04 * S, 0.22 * S]
            ], 0.045 * S, 10, 7),
            matAlloy
        );
        animGroup.add(conCable);

        // Asymmetric Hero Accent 2: Rear-Left Bioluminescent Exo-Spore Flora
        const floraX = Math.min(L.plinthW * 0.5 - 0.46 * S, L.daisW * 0.44);
        const floraZ = -L.plinthD * 0.5 + 0.46 * S;
        const floraMound = makeMesh(
            'portal_spore_mound',
            makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.15, scaleX: 1.2, scaleY: 0.62, scaleZ: 1.15, seed: 23 }),
            matMoss
        );
        floraMound.position.set(floraX, L.plinthH1 + 0.08 * S, floraZ);
        animGroup.add(floraMound);

        const bulbGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.0, scaleY: 1.32, scaleZ: 1.0 });
        for (const [si, dx, dz, h, lean] of [[1, -0.06 * S, 0.04 * S, 0.78 * S, 0.18 * S], [2, 0.12 * S, -0.08 * S, 0.56 * S, -0.14 * S]]) {
            const stemPts = [
                [floraX + dx, L.plinthH1 + 0.10 * S, floraZ + dz],
                [floraX + dx + lean * 0.5, L.plinthH1 + 0.10 * S + h * 0.55, floraZ + dz - 0.05 * S],
                [floraX + dx + lean, L.plinthH1 + 0.10 * S + h, floraZ + dz - 0.08 * S]
            ];
            const stem = makeMesh(`portal_spore_stalk_${si}`, makeTaperedTube(stemPts, [0.055 * S, 0.038 * S, 0.028 * S], 10, 7), matMoss);
            const bulb = makeMesh(`portal_spore_bulb_${si}`, bulbGeo, matCrystal, false);
            bulb.position.set(stemPts[2][0], stemPts[2][1] + 0.06 * S, stemPts[2][2]);
            animGroup.add(stem, bulb);
        }
        bulbGeo.dispose();
    }

    // ---- 6. Standard Sockets & Open-Aperture Physics Colliders ----
    addSocket('front_entry', animGroup, [0, L.daisTopY, L.daisD * 0.5 + 0.36 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [0, L.floatY + 0.42 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'vfx_impact']
    });

    addAutoCollider([plinthBase, daisUpper], { name: 'col_portal_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(crownCrest, { name: 'col_portal_crown', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(archMesh, { name: 'col_portal_arch', type: 'box', parentNode: animGroup, layer: 'architecture' });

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