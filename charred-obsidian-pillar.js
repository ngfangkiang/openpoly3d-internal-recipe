// Asset: charred_obsidian_pillar | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi volcanic obsidian monolith with stepped basalt plinth, localized magma fissures, carved rune plaque, and optional forged iron bands & crystal clusters.

export const meta = {
    id: 'charred_obsidian_pillar',
    name: 'Charred Obsidian Pillar',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['biome_landmark', 'night_embers', 'equippable_sockets'],
    sceneTags: ['pillar', 'obsidian', 'volcanic', 'charred', 'lava', 'monolith', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'magma_char', options: ['magma_char', 'ashen_violet', 'smolder_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pillarHeight: { type: 'number', group: 'proportion', default: 3.6, min: 2.6, max: 4.6, step: 0.5 },
        hasIronBandsAndCrystals: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Magma Char Monolith',
            values: { colorway: 'magma_char', accentColor: '', pillarHeight: 3.6, hasIronBandsAndCrystals: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stunted Basalt Spire',
            values: { colorway: 'magma_char', accentColor: '', pillarHeight: 2.6, hasIronBandsAndCrystals: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Forge Obelisk',
            values: { colorway: 'smolder_gold', accentColor: '', pillarHeight: 4.6, hasIronBandsAndCrystals: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Rift Ember Night',
            values: { colorway: 'ashen_violet', accentColor: '#FF5A2C', pillarHeight: 3.6, hasIronBandsAndCrystals: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Unchained Void Pillar',
            values: { colorway: 'ashen_violet', accentColor: '#C84BFF', pillarHeight: 4.1, hasIronBandsAndCrystals: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['magma_fissure_vent', 'basalt_arch_gate', 'volcanic_ember_brazier', 'obsidian_rune_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLoftSurface, makeTaperedTube, makeSmoothBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['magma_char', 'ashen_violet', 'smolder_gold'], 'magma_char');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pillarHeight = clamp(options.pillarHeight, 2.6, 4.6, 3.6);
    const hasIronBandsAndCrystals = options.hasIronBandsAndCrystals !== undefined ? Boolean(options.hasIronBandsAndCrystals) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pillarHeight, hasIronBandsAndCrystals, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        magma_char: {
            obsidian: '#1E1D24',
            ash: '#46454E',
            crust: '#333139',
            iron: '#3A3E46',
            brass: '#C98A42',
            glow: '#FF6A1A'
        },
        ashen_violet: {
            obsidian: '#211B2B',
            ash: '#4A4456',
            crust: '#352E40',
            iron: '#3B3948',
            brass: '#B589B8',
            glow: '#D14DFF'
        },
        smolder_gold: {
            obsidian: '#1F1E22',
            ash: '#4D4742',
            crust: '#39332E',
            iron: '#3E3A36',
            brass: '#D8A24A',
            glow: '#FFAE2B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.magma_char;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.26 * S;
    const tier2H = 0.22 * S;
    const shaftBotY = plinthH + tier2H - 0.06 * S;
    const shaftH = (pillarHeight - 0.58) * S;
    const shaftTopY = shaftBotY + shaftH;

    const L = strictLayout({
        S,
        pillarHeight: pillarHeight * S,
        hasIronBandsAndCrystals,
        rPlinth: 1.24 * S,
        plinthH,
        rTier2: 0.94 * S,
        tier2H,
        shaftBotY,
        shaftH,
        shaftTopY,
        rBase: 0.62 * S,
        rMid: 0.48 * S,
        rUpper: 0.52 * S,
        rTop: 0.41 * S
    });

    const matObsidian = makeMat('mat_pillar_obsidian', 'primary_surface', {
        color: pal.obsidian,
        roughness: 0.16,
        metalness: 0.18,
        hdrMetalness: 0.30,
        clearcoat: 0.55,
        clearcoatRoughness: 0.14,
        aoMode: 'cool'
    });
    const matAsh = makeMat('mat_pillar_ash_rock', 'stone_mineral', {
        color: pal.ash,
        roughness: 0.90,
        metalness: 0.02,
        microKind: 'stone',
        weathering: 'subtle'
    });
    const matCrust = makeMat('mat_pillar_char_crust', 'secondary_trim', {
        color: pal.crust,
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'stone',
        weathering: 'subtle'
    });
    const matIron = makeMat('mat_pillar_forged_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_pillar_rivet_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.54,
        hdrMetalness: 0.84
    });
    const matMagma = makeMat('mat_pillar_magma_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.18,
        metalness: 0.04,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matMagma, { pulseHz: 0.65, pulseAmpRange: [0.80, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.magma_char;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pillar_obsidian) matByName.mat_pillar_obsidian.color.set(p.obsidian);
        if (matByName.mat_pillar_ash_rock) matByName.mat_pillar_ash_rock.color.set(p.ash);
        if (matByName.mat_pillar_char_crust) matByName.mat_pillar_char_crust.color.set(p.crust);
        if (matByName.mat_pillar_forged_iron) matByName.mat_pillar_forged_iron.color.set(p.iron);
        if (matByName.mat_pillar_rivet_brass) matByName.mat_pillar_rivet_brass.color.set(p.brass);
        if (matByName.mat_pillar_magma_glow) {
            matByName.mat_pillar_magma_glow.color.set(g);
            setDayEmissive(matByName.mat_pillar_magma_glow, g, 0.30);
            setNightEmissive(matByName.mat_pillar_magma_glow, g, 1.55);
        }
    });

    const makePoly2D = (sides, radius, wobbleAmp = 0.04, rotOffset = 0) => {
        const pts = [];
        for (let i = 0; i < sides; i++) {
            const a = rotOffset + (i / sides) * Math.PI * 2;
            const r = radius * (1 + (rand() - 0.5) * 2 * wobbleAmp);
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        return pts;
    };

    const evalShaftRadius = (y) => {
        const u = clamp((y - L.shaftBotY) / Math.max(0.01, L.shaftH), 0, 1, 0);
        if (u < 0.32) {
            const t = u / 0.32;
            return L.rBase + (L.rMid - L.rBase) * t;
        }
        if (u < 0.72) {
            const t = (u - 0.32) / 0.40;
            return L.rMid + (L.rUpper - L.rMid) * t;
        }
        const t = (u - 0.72) / 0.28;
        return L.rUpper + (L.rTop - L.rUpper) * t;
    };

    // 1. Stepped Volcanic Basalt Plinth
    const plinthPts = makePoly2D(8, L.rPlinth, 0.045, Math.PI / 8);
    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(plinthPts, L.plinthH, 0.045 * S, {
        axis: 'y', cornerRadius: 0.06 * S, bevelSegments: 2
    })));
    const plinthBase = markNamedPart(makeMesh('pillar_plinth_base', plinthGeo, matAsh));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const tier2Pts = makePoly2D(7, L.rTier2, 0.04, Math.PI / 7);
    const tier2Geo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(tier2Pts, L.tier2H, 0.036 * S, {
        axis: 'y', cornerRadius: 0.05 * S, bevelSegments: 2
    })));
    const plinthTier2 = markNamedPart(makeMesh('pillar_plinth_tier2', tier2Geo, matCrust));
    plinthTier2.position.set(0, L.plinthH + L.tier2H * 0.5 - 0.025 * S, 0);
    animGroup.add(plinthTier2);

    // 2. Six Hexagonal Basalt Buttress Columns (clamped strictly inside plinth footprint)
    const buttressSpecs = [
        [0.42, 0.78, 0.24, 0.74],
        [1.48, 0.80, 0.21, 0.56],
        [2.52, 0.79, 0.23, 0.68],
        [3.65, 0.82, 0.20, 0.48],
        [4.62, 0.78, 0.24, 0.80],
        [5.58, 0.80, 0.19, 0.44]
    ];
    for (const [idx, [ang, rFrac, colRad, colH]] of buttressSpecs.entries()) {
        const bPts = makePoly2D(6, colRad * S, 0.05, ang);
        const bH = colH * S;
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(bPts, bH, 0.024 * S, {
            axis: 'y', cornerRadius: 0.025 * S, bevelSegments: 1
        })));
        const bMesh = makeMesh(`basalt_buttress_${idx + 1}`, bGeo, idx % 2 === 0 ? matCrust : matAsh);
        const dist = (L.rPlinth - colRad * S - 0.08 * S) * rFrac;
        bMesh.position.set(Math.cos(ang) * dist, L.plinthH + bH * 0.5 - 0.04 * S, Math.sin(ang) * dist);
        bMesh.rotation.set((rand() - 0.5) * 0.07, ang * 0.3, (rand() - 0.5) * 0.07);
        animGroup.add(bMesh);
    }

    // 3. Recessed Magma Vent Pool on Front-Right Terrace
    const poolX = -0.52 * S;
    const poolZ = 0.58 * S;
    const poolRimGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(makePoly2D(7, 0.26 * S, 0.06, 0.3), 0.10 * S, 0.02 * S, {
        axis: 'y', cornerRadius: 0.03 * S
    })));
    const poolRim = makeMesh('pillar_magma_pool_rim', poolRimGeo, matCrust);
    poolRim.position.set(poolX, L.plinthH + 0.03 * S, poolZ);
    animGroup.add(poolRim);

    const poolGlowGeo = makeBeveledExtrude(makePoly2D(7, 0.18 * S, 0.04, 0.3), 0.05 * S, 0.01 * S, {
        axis: 'y', cornerRadius: 0.02 * S
    });
    const poolGlow = makeMesh('pillar_magma_pool_glow', poolGlowGeo, matMagma, false);
    poolGlow.position.set(poolX, L.plinthH + 0.068 * S, poolZ);
    animGroup.add(poolGlow);

    // 4. Primary Faceted Obsidian Monolith Shaft
    const octBase = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const asym = 1 + (i % 3 === 0 ? 0.07 : i % 2 === 0 ? -0.05 : 0.02);
        octBase.push([Math.cos(a) * asym, Math.sin(a) * asym]);
    }
    const shaftPath = [
        [0, L.shaftBotY, 0],
        [0.015 * S, L.shaftBotY + L.shaftH * 0.32, -0.01 * S],
        [-0.015 * S, L.shaftBotY + L.shaftH * 0.72, 0.012 * S],
        [0, L.shaftTopY, 0]
    ];
    const shaftStations = [
        { t: 0.0, profile: octBase, scaleX: L.rBase, scaleY: L.rBase },
        { t: 0.32, profile: octBase, scaleX: L.rMid, scaleY: L.rMid, twistDeg: 4 },
        { t: 0.72, profile: octBase, scaleX: L.rUpper, scaleY: L.rUpper, twistDeg: -3 },
        { t: 1.0, profile: octBase, scaleX: L.rTop, scaleY: L.rTop, twistDeg: 2 }
    ];
    const shaftGeo = bakeConvexEdgeHighlight(makeFaceted(makeLoftSurface(shaftPath, shaftStations, {
        tubularSeg: 10, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1]
    })));
    const shaftMesh = markNamedPart(makeMesh('obsidian_monolith_shaft', shaftGeo, matObsidian));
    animGroup.add(shaftMesh);

    // 5. Fractured Obsidian Crown Spires & Charred Ledge (Asymmetric Top-Down & Back-3/4 Silhouette)
    const crownShelfGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(makePoly2D(7, L.rTop * 1.12, 0.06, 0.4), 0.16 * S, 0.03 * S, {
        axis: 'y', cornerRadius: 0.03 * S
    })));
    const crownShelf = markNamedPart(makeMesh('obsidian_crown_shelf', crownShelfGeo, matCrust));
    crownShelf.position.set(0.02 * S, L.shaftTopY - 0.04 * S, -0.01 * S);
    crownShelf.rotation.set(0.06, 0.2, -0.05);
    animGroup.add(crownShelf);

    const spireDefs = [
        { name: 'obsidian_crown_spire_tall', x: 0.13 * S, z: -0.11 * S, rBot: 0.21 * S, h: 0.74 * S, rx: -0.08, rz: -0.06 },
        { name: 'obsidian_crown_spire_mid', x: -0.15 * S, z: 0.09 * S, rBot: 0.18 * S, h: 0.54 * S, rx: 0.07, rz: 0.09 },
        { name: 'obsidian_crown_spire_low', x: 0.12 * S, z: 0.15 * S, rBot: 0.14 * S, h: 0.36 * S, rx: 0.11, rz: -0.08 }
    ];
    for (const sp of spireDefs) {
        const spProfile = makePoly2D(5, 1.0, 0.06, 0.2);
        const spGeo = bakeConvexEdgeHighlight(makeFaceted(makeLoftSurface(
            [[0, 0, 0], [0, sp.h * 0.65, 0], [0, sp.h, 0]],
            [
                { t: 0, profile: spProfile, scaleX: sp.rBot, scaleY: sp.rBot },
                { t: 0.65, profile: spProfile, scaleX: sp.rBot * 0.68, scaleY: sp.rBot * 0.68 },
                { t: 1.0, profile: spProfile, scaleX: 0.018 * S, scaleY: 0.018 * S }
            ],
            { tubularSeg: 4, radialSeg: 5, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
        )));
        const spMesh = makeMesh(sp.name, spGeo, matObsidian);
        spMesh.position.set(sp.x, L.shaftTopY - 0.08 * S, sp.z);
        spMesh.rotation.set(sp.rx, rand() * Math.PI, sp.rz);
        animGroup.add(spMesh);
    }

    // 6. Asymmetric Mid-Shaft Scorched Slag Ledges (Enriches Back-3/4 & Side Profiles)
    const ledgeSpecs = [
        { name: 'obsidian_slag_ledge_back', ang: -Math.PI * 0.72, yFrac: 0.44, w: 0.34 * S, h: 0.18 * S, d: 0.24 * S },
        { name: 'obsidian_slag_ledge_side', ang: Math.PI * 0.36, yFrac: 0.66, w: 0.28 * S, h: 0.15 * S, d: 0.20 * S }
    ];
    for (const lg of ledgeSpecs) {
        const ly = L.shaftBotY + L.shaftH * lg.yFrac;
        const rWall = evalShaftRadius(ly);
        const lGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(lg.w, lg.h, lg.d, 0.03 * S, 2, 2.3, 0.86)));
        const lMesh = makeMesh(lg.name, lGeo, matCrust);
        lMesh.position.set(Math.sin(lg.ang) * (rWall - 0.02 * S), ly, Math.cos(lg.ang) * (rWall - 0.02 * S));
        lMesh.rotation.set(0.08, lg.ang, -0.06);
        animGroup.add(lMesh);
    }

    // 7. Localized Glowing Magma Fissure Veins (<= 10% Surface Accent Rule)
    const veinDefs = [
        { name: 'magma_vein_front_l', ang0: 0.48, ang1: 0.22, y0: 0.10, y1: 0.86 },
        { name: 'magma_vein_back_r', ang0: -2.42, ang1: -2.75, y0: 0.16, y1: 0.82 },
        { name: 'magma_vein_side_r', ang0: -1.18, ang1: -0.92, y0: 0.24, y1: 0.76 }
    ];
    for (const vd of veinDefs) {
        const pts = [];
        const radii = [];
        for (let k = 0; k <= 6; k++) {
            const t = k / 6;
            const vy = L.shaftBotY + L.shaftH * (vd.y0 + (vd.y1 - vd.y0) * t);
            const ang = vd.ang0 + (vd.ang1 - vd.ang0) * t + Math.sin(t * Math.PI * 2.5) * 0.12;
            const vr = evalShaftRadius(vy) + 0.008 * S;
            pts.push([Math.sin(ang) * vr, vy, Math.cos(ang) * vr]);
            radii.push((0.016 + Math.sin(t * Math.PI) * 0.014) * S);
        }
        const vGeo = makeTaperedTube(pts, radii, 10, 5, { profile: 'ribbon', aspect: 0.45 });
        const vMesh = makeMesh(vd.name, vGeo, matMagma, false);
        animGroup.add(vMesh);
    }

    // 8. Front Carved Rune Tablet & Back Warning Plaque (Mounted Proud of Tapered Shaft + 512px Canvas Decals)
    const frontTablet = markNamedPart(makeMesh(
        'pillar_front_rune_tablet',
        makeRecessedPanel(0.42 * S, 0.74 * S, 0.14 * S, 0.055 * S, 0.055 * S, 0.014 * S),
        matCrust
    ));
    const frontTabletY = L.shaftBotY + L.shaftH * 0.48;
    const frontWallZ = evalShaftRadius(frontTabletY);
    frontTablet.position.set(0, frontTabletY, frontWallZ + 0.03 * S);
    animGroup.add(frontTablet);

    const runeDecalMat = makeCanvasDecal('mat_pillar_rune_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B1921';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.045;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.12);
        ctx2d.lineTo(w * 0.5, h * 0.88);
        ctx2d.moveTo(w * 0.24, h * 0.30);
        ctx2d.lineTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.76, h * 0.30);
        ctx2d.moveTo(w * 0.26, h * 0.52);
        ctx2d.lineTo(w * 0.5, h * 0.38);
        ctx2d.lineTo(w * 0.74, h * 0.52);
        ctx2d.lineTo(w * 0.5, h * 0.68);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF0D6';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.52, w * 0.055, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, roughness: 0.28, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('pillar_front_rune_decal', frontTablet, runeDecalMat, [0.27 * S, 0.56 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.055 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const backTablet = makeMesh(
        'pillar_back_glyph_tablet',
        makeRecessedPanel(0.34 * S, 0.44 * S, 0.12 * S, 0.045 * S, 0.045 * S, 0.012 * S, { face: '-z' }),
        matCrust
    );
    const backTabletY = L.shaftBotY + L.shaftH * 0.58;
    const backWallZ = evalShaftRadius(backTabletY);
    backTablet.position.set(0, backTabletY, -(backWallZ + 0.028 * S));
    animGroup.add(backTablet);
    mountSurfaceDecal('pillar_back_glyph_decal', backTablet, runeDecalMat, [0.21 * S, 0.30 * S], {
        face: '-z', insideRecess: true, recessDepth: 0.045 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 9. Scattered Scorched Pumice Stones on Plinth Terrace
    const stoneSpecs = [
        [0.72 * S, 0.52 * S, 0.13 * S],
        [-0.78 * S, -0.34 * S, 0.15 * S],
        [0.44 * S, -0.74 * S, 0.12 * S],
        [-0.18 * S, 0.84 * S, 0.11 * S]
    ];
    for (const [si, [sx, sz, sr]] of stoneSpecs.entries()) {
        const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(sr, {
            wSeg: 7, hSeg: 5, amp: 0.16, scaleX: 1.2, scaleY: 0.72, scaleZ: 1.05, seed: 31 + si * 17
        })));
        const sMesh = makeMesh(`plinth_pumice_stone_${si + 1}`, sGeo, si % 2 === 0 ? matAsh : matCrust);
        sMesh.position.set(sx, L.plinthH + sr * 0.42, sz);
        sMesh.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI, (rand() - 0.5) * 0.25);
        animGroup.add(sMesh);
    }

    // 10. Structure Knob: Forged Iron Binding Bands, Shackle Chain & Flanking Obsidian Crystals
    if (L.hasIronBandsAndCrystals) {
        const bandFracs = [0.24, 0.78];
        const rivetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.055 * S, 0.015 * S, 1, 2.5));
        for (const [bi, frac] of bandFracs.entries()) {
            const by = L.shaftBotY + L.shaftH * frac;
            const rInner = evalShaftRadius(by) - 0.02 * S;
            const rOuter = evalShaftRadius(by) + 0.085 * S;
            const outerRing = makePoly2D(8, rOuter, 0.015, Math.PI / 8);
            const innerRing = makePoly2D(8, rInner, 0.01, Math.PI / 8).reverse();
            const bandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerRing, 0.15 * S, 0.022 * S, {
                axis: 'y', cornerRadius: 0.02 * S, bevelSegments: 2, holes: [innerRing]
            }));
            const bandMesh = markNamedPart(makeMesh(`forged_iron_band_${bi + 1}`, bandGeo, matIron));
            bandMesh.position.set(0, by, 0);
            animGroup.add(bandMesh);

            for (let ri = 0; ri < 6; ri++) {
                const ra = (ri / 6) * Math.PI * 2 + Math.PI / 6;
                const rv = makeMesh(`iron_band_${bi + 1}_rivet_${ri + 1}`, rivetGeo, matBrass);
                rv.position.set(Math.sin(ra) * (rOuter - 0.008 * S), by, Math.cos(ra) * (rOuter - 0.008 * S));
                rv.rotation.y = ra;
                animGroup.add(rv);
            }
        }
        rivetGeo.dispose();

        // Asymmetric Shackle Lug & Hanging Chain on Upper-Left Band
        const shackleY = L.shaftBotY + L.shaftH * 0.78;
        const shackleAng = 0.88;
        const rShackle = evalShaftRadius(shackleY) + 0.082 * S;
        const lugPos = [Math.sin(shackleAng) * rShackle, shackleY, Math.cos(shackleAng) * rShackle];
        const lugMesh = markNamedPart(makeMesh('iron_shackle_lug', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.13 * S, 0.14 * S, 0.02 * S, 1, 2.5)), matIron));
        lugMesh.position.set(lugPos[0], lugPos[1], lugPos[2]);
        lugMesh.rotation.y = shackleAng;
        animGroup.add(lugMesh);

        const linkPts = [];
        for (let k = 0; k < 10; k++) {
            const a = (k / 10) * Math.PI * 2;
            linkPts.push([Math.cos(a) * 0.075 * S, Math.sin(a) * 0.105 * S, 0]);
        }
        const linkGeo = makeTaperedTube(linkPts, 0.022 * S, 12, 6, { closed: true });
        const link1 = makeMesh('shackle_chain_link_1', linkGeo, matIron);
        link1.position.set(
            lugPos[0] + Math.sin(shackleAng) * 0.06 * S,
            shackleY - 0.11 * S,
            lugPos[2] + Math.cos(shackleAng) * 0.06 * S
        );
        link1.rotation.y = shackleAng;
        const link2 = makeMesh('shackle_chain_link_2', linkGeo, matIron);
        link2.position.set(
            lugPos[0] + Math.sin(shackleAng) * 0.075 * S,
            shackleY - 0.27 * S,
            lugPos[2] + Math.cos(shackleAng) * 0.075 * S
        );
        link2.rotation.y = shackleAng + Math.PI * 0.5;
        animGroup.add(link1, link2);
        linkGeo.dispose();

        // Crown Ember Core Crystal & Forged Retention Prongs
        const beaconGroup = makeGroup('beacon_core');
        beaconGroup.position.set(0, L.shaftTopY + 0.14 * S, 0);
        animGroup.add(beaconGroup);

        const coreProfile = makePoly2D(6, 1.0, 0.03, 0);
        const coreGeo = makeFaceted(makeLoftSurface(
            [[0, -0.14 * S, 0], [0, 0.02 * S, 0], [0, 0.22 * S, 0]],
            [
                { t: 0, profile: coreProfile, scaleX: 0.02 * S, scaleY: 0.02 * S },
                { t: 0.45, profile: coreProfile, scaleX: 0.13 * S, scaleY: 0.13 * S },
                { t: 1.0, profile: coreProfile, scaleX: 0.015 * S, scaleY: 0.015 * S }
            ],
            { tubularSeg: 4, radialSeg: 6, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
        ));
        const coreCrystal = markNamedPart(makeMesh('crown_ember_core', coreGeo, matMagma, false));
        beaconGroup.add(coreCrystal);

        for (let pi = 0; pi < 3; pi++) {
            const pa = (pi / 3) * Math.PI * 2 + 0.4;
            makeStrutBetween(
                `crown_iron_prong_${pi + 1}`,
                [Math.cos(pa) * 0.24 * S, L.shaftTopY - 0.06 * S, Math.sin(pa) * 0.24 * S],
                [Math.cos(pa) * 0.12 * S, L.shaftTopY + 0.20 * S, Math.sin(pa) * 0.12 * S],
                [0.032 * S, 0.018 * S],
                matIron,
                { parent: animGroup, embed: 0.025 * S }
            );
        }

        // Flanking Volcanic Obsidian Crystal Clusters (Seated Cleanly on Plinth)
        const crystalSpecs = [
            { x: -0.62 * S, z: 0.14 * S, r: 0.11 * S, h: 0.62 * S, rx: 0.14, rz: 0.26, mat: matObsidian },
            { x: -0.74 * S, z: 0.24 * S, r: 0.08 * S, h: 0.42 * S, rx: 0.20, rz: 0.36, mat: matMagma },
            { x: 0.66 * S, z: -0.26 * S, r: 0.10 * S, h: 0.56 * S, rx: -0.18, rz: -0.24, mat: matObsidian },
            { x: 0.56 * S, z: -0.40 * S, r: 0.075 * S, h: 0.38 * S, rx: -0.26, rz: -0.18, mat: matMagma }
        ];
        for (const [ci, cs] of crystalSpecs.entries()) {
            const cProf = makePoly2D(5, 1.0, 0.04, ci * 0.5);
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLoftSurface(
                [[0, 0, 0], [0, cs.h * 0.72, 0], [0, cs.h, 0]],
                [
                    { t: 0, profile: cProf, scaleX: cs.r, scaleY: cs.r },
                    { t: 0.72, profile: cProf, scaleX: cs.r * 0.74, scaleY: cs.r * 0.74 },
                    { t: 1.0, profile: cProf, scaleX: 0.012 * S, scaleY: 0.012 * S }
                ],
                { tubularSeg: 4, radialSeg: 5, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
            )));
            const cMesh = makeMesh(`obsidian_crystal_shard_${ci + 1}`, cGeo, cs.mat, cs.mat !== matMagma);
            cMesh.position.set(cs.x, L.plinthH - 0.03 * S, cs.z);
            cMesh.rotation.set(cs.rx, ci * 0.9, cs.rz);
            animGroup.add(cMesh);
        }
    }

    // 11. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.92], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.shaftTopY + (L.hasIronBandsAndCrystals ? 0.36 * S : 0.66 * S), 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status', 'vfx_impact'] });
    addSocket('wall_mount', animGroup, [0, frontTabletY, frontWallZ + 0.11 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinthBase, plinthTier2], { name: 'col_pillar_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([shaftMesh, crownShelf], { name: 'col_pillar_shaft', type: 'capsule', parentNode: animGroup, layer: 'architecture' });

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