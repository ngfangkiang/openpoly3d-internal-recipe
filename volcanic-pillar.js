// Asset: volcanic_pillar | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Sculpted columnar basalt hero pillar with recessed magma fissures, stepped caldera crown, and volcanic crystals.

export const meta = {
    id: 'volcanic_pillar',
    name: 'Volcanic Basalt Pillar',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['environment_landmark', 'night_glow', 'equippable_sockets'],
    sceneTags: ['volcanic', 'lava', 'basalt', 'pillar', 'obsidian', 'magma', 'rock', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_ember', options: ['obsidian_ember', 'sulfur_ash', 'abyssal_magma'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pillarHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.4, max: 6.2, step: 0.4 },
        columnClusters: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasCrystalsAndRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Ember Pillar', values: { colorway: 'obsidian_ember', accentColor: '', pillarHeight: 4.8, columnClusters: 5, hasCrystalsAndRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Weathered Basalt Stump', values: { colorway: 'sulfur_ash', accentColor: '', pillarHeight: 3.4, columnClusters: 3, hasCrystalsAndRings: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Colossal Magma Spire', values: { colorway: 'obsidian_ember', accentColor: '#FF6B1A', pillarHeight: 6.2, columnClusters: 7, hasCrystalsAndRings: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Abyssal Night Vent', values: { colorway: 'abyssal_magma', accentColor: '#00E5FF', pillarHeight: 5.2, columnClusters: 6, hasCrystalsAndRings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Raw Sulfur Monolith', values: { colorway: 'sulfur_ash', accentColor: '#FF9E2C', pillarHeight: 4.4, columnClusters: 4, hasCrystalsAndRings: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['obsidian_magma_altar', 'volcanic_lava_vent', 'basalt_bridge_arch', 'ember_crystal_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_ember', 'sulfur_ash', 'abyssal_magma'], 'obsidian_ember');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pillarHeight = clamp(options.pillarHeight, 3.4, 6.2, 4.8);
    const columnClusters = clampInt(options.columnClusters, 3, 7, 5);
    const hasCrystalsAndRings = options.hasCrystalsAndRings !== undefined ? Boolean(options.hasCrystalsAndRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pillarHeight, columnClusters, hasCrystalsAndRings, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        obsidian_ember: { basalt: '#3B3E47', ash: '#5F5B58', obsidian: '#20232B', brass: '#C89448', crystal: '#FF5733', magma: '#FF7A1A' },
        sulfur_ash: { basalt: '#4A4642', ash: '#787166', obsidian: '#2A2726', brass: '#D4A84C', crystal: '#FFD23F', magma: '#FF9E2C' },
        abyssal_magma: { basalt: '#2E3442', ash: '#4D5668', obsidian: '#181C26', brass: '#9EAAB8', crystal: '#2AE8FF', magma: '#00D4FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_ember;
    const magmaHex = resolveHex(accentColor, pal.magma);
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const hTotal = pillarHeight * S;
    const plinthH = 0.34 * S;
    const collarH = 0.24 * S;
    const shaftBaseY = plinthH + collarH - 0.04 * S;
    const shaftH = hTotal - shaftBaseY - 0.36 * S;
    const crownBaseY = shaftBaseY + shaftH - 0.04 * S;
    const crownH = 0.40 * S;
    const topY = crownBaseY + crownH;

    const L = strictLayout({
        S,
        hTotal,
        plinthH,
        collarH,
        shaftBaseY,
        shaftH,
        crownBaseY,
        crownH,
        topY,
        rPlinth: 1.52 * S,
        rMoatOuter: 1.18 * S,
        rCollar: 1.04 * S,
        rShaftBot: 0.78 * S,
        rShaftMid: 0.64 * S,
        rShaftTop: 0.56 * S,
        rCrownOuter: 0.76 * S,
        rCrownInner: 0.44 * S,
        columnClusters,
        hasCrystalsAndRings: hasCrystalsAndRings ? 1 : 0,
        spoutY: shaftBaseY + shaftH * 0.44,
        spoutTipX: 0.94 * S,
        spoutTipY: shaftBaseY + shaftH * 0.41,
        spoutTipZ: 0.42 * S
    });

    const evalShaftRadiusAtY = (y) => {
        const t = Math.max(0, Math.min(1, (y - L.shaftBaseY) / L.shaftH));
        if (t < 0.55) {
            const u = t / 0.55;
            return L.rShaftBot * (1 - u) + L.rShaftMid * u;
        }
        const u = (t - 0.55) / 0.45;
        return L.rShaftMid * (1 - u) + L.rShaftTop * u;
    };

    const matBasalt = makeMat('mat_pillar_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.88, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle', aoMode: 'warm'
    });
    const matAsh = makeMat('mat_pillar_ash', 'primary_surface', {
        color: pal.ash, roughness: 0.85, metalness: 0.02, microKind: 'stone', weathering: 'subtle', aoMode: 'warm'
    });
    const matObsidian = makeMat('mat_pillar_obsidian', 'secondary_trim', {
        color: pal.obsidian, roughness: 0.24, metalness: 0.14, clearcoat: 0.35, clearcoatRoughness: 0.18
    });
    const matBrass = makeMat('mat_pillar_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_pillar_iron', 'metal_hardware', {
        color: '#363C46', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCrystal = makeMat('mat_pillar_crystal', 'glass_clear', {
        color: crystalHex, roughness: 0.12, metalness: 0.18,
        emissive: crystalHex, emissiveIntensity: nightMode ? 1.15 : 0.32,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.32, nightEmissive: crystalHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const matMagma = makeMat('mat_pillar_magma', 'emissive_core', {
        color: magmaHex, roughness: 0.16, metalness: 0.04,
        emissive: magmaHex, emissiveIntensity: nightMode ? 1.65 : 0.65,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.65, nightEmissive: magmaHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    registerMaterialEffect(matMagma, { pulseHz: 0.65, pulseAmpRange: [0.84, 1.16] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_ember;
        const mHex = rHex(applied.accentColor, p.magma);
        const cHex = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_pillar_basalt) matByName.mat_pillar_basalt.color.set(p.basalt);
        if (matByName.mat_pillar_ash) matByName.mat_pillar_ash.color.set(p.ash);
        if (matByName.mat_pillar_obsidian) matByName.mat_pillar_obsidian.color.set(p.obsidian);
        if (matByName.mat_pillar_brass) matByName.mat_pillar_brass.color.set(p.brass);
        if (matByName.mat_pillar_crystal) {
            matByName.mat_pillar_crystal.color.set(cHex);
            setDayEmissive(matByName.mat_pillar_crystal, cHex, 0.32);
            setNightEmissive(matByName.mat_pillar_crystal, cHex, 1.15);
        }
        if (matByName.mat_pillar_magma) {
            matByName.mat_pillar_magma.color.set(mHex);
            setDayEmissive(matByName.mat_pillar_magma, mHex, 0.65);
            setNightEmissive(matByName.mat_pillar_magma, mHex, 1.65);
        }
    });

    // 1. Stepped Volcanic Plinth & Magma Basin
    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth * 0.96, L.plinthH * 0.72],
        [L.rPlinth * 0.88, L.plinthH],
        [L.rMoatOuter, L.plinthH],
        [L.rMoatOuter * 0.96, L.plinthH - 0.08 * S],
        [0, L.plinthH - 0.08 * S]
    ], 8)));
    const plinthMesh = markNamedPart(makeMesh('pillar_plinth_base', plinthGeo, matBasalt));
    animGroup.add(plinthMesh);

    const magmaBasinGeo = makeLatheProfile([
        [0, L.plinthH - 0.09 * S],
        [L.rMoatOuter * 0.95, L.plinthH - 0.09 * S],
        [L.rMoatOuter * 0.94, L.plinthH - 0.025 * S],
        [0, L.plinthH - 0.025 * S]
    ], 16);
    const magmaBasin = markNamedPart(makeMesh('pillar_magma_basin', magmaBasinGeo, matMagma, false));
    animGroup.add(magmaBasin);

    const collarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.plinthH - 0.05 * S],
        [L.rCollar, L.plinthH - 0.05 * S],
        [L.rCollar * 0.95, L.plinthH + L.collarH * 0.78],
        [L.rCollar * 0.84, L.plinthH + L.collarH],
        [0, L.plinthH + L.collarH]
    ], 6)));
    const collarMesh = markNamedPart(makeMesh('pillar_base_collar', collarGeo, matAsh));
    animGroup.add(collarMesh);

    // 2. Primary Hexagonal Basalt Pillar Core (3 Stacked Fractured Drums + Recessed Magma Core)
    const magmaCoreGeo = makeLatheProfile([
        [0, L.shaftBaseY + 0.06 * S],
        [L.rShaftBot * 0.84, L.shaftBaseY + 0.06 * S],
        [L.rShaftMid * 0.84, L.shaftBaseY + L.shaftH * 0.55],
        [L.rShaftTop * 0.84, L.shaftBaseY + L.shaftH - 0.06 * S],
        [0, L.shaftBaseY + L.shaftH - 0.06 * S]
    ], 10);
    const magmaCore = markNamedPart(makeMesh('pillar_magma_core', magmaCoreGeo, matMagma, false));
    animGroup.add(magmaCore);

    const drumBreaks = [0, 0.34, 0.68, 1.0];
    for (let d = 0; d < 3; d++) {
        const y0 = L.shaftBaseY + L.shaftH * drumBreaks[d] + (d > 0 ? 0.045 * S : 0);
        const y1 = L.shaftBaseY + L.shaftH * drumBreaks[d + 1] - (d < 2 ? 0.045 * S : 0);
        const rBot = evalShaftRadiusAtY(y0) + (d === 0 ? 0.03 * S : 0);
        const rTop = evalShaftRadiusAtY(y1) + (d === 2 ? 0.04 * S : 0);
        const drumGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, y0],
            [rBot * 0.94, y0],
            [rBot, y0 + 0.06 * S],
            [rTop, y1 - 0.06 * S],
            [rTop * 0.94, y1],
            [0, y1]
        ], 6)));
        const drumMesh = markNamedPart(makeMesh(`pillar_shaft_drum_${d + 1}`, drumGeo, d === 1 ? matAsh : matBasalt));
        drumMesh.rotation.y = d * 0.14;
        animGroup.add(drumMesh);
    }

    // 3. Stepped Crown Caldera Rim & Glowing Summit Pool (Top-Down Hero Detail)
    const crownGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.crownBaseY],
        [L.rShaftTop * 0.96, L.crownBaseY],
        [L.rCrownOuter, L.crownBaseY + L.crownH * 0.45],
        [L.rCrownOuter * 0.94, L.topY],
        [L.rCrownInner, L.topY],
        [L.rCrownInner * 0.90, L.topY - 0.14 * S],
        [0, L.topY - 0.14 * S]
    ], 6)));
    const crownMesh = markNamedPart(makeMesh('pillar_caldera_crown', crownGeo, matBasalt));
    animGroup.add(crownMesh);

    const calderaPoolGeo = makeLatheProfile([
        [0, L.topY - 0.15 * S],
        [L.rCrownInner * 0.92, L.topY - 0.15 * S],
        [L.rCrownInner * 0.92, L.topY - 0.06 * S],
        [0, L.topY - 0.06 * S]
    ], 12);
    const calderaPool = markNamedPart(makeMesh('pillar_caldera_pool', calderaPoolGeo, matMagma, false));
    animGroup.add(calderaPool);

    for (let k = 0; k < 6; k++) {
        const ang = (k / 6) * Math.PI * 2 + 0.22;
        const toothH = (0.20 + (k % 3) * 0.09) * S;
        const toothW = (0.24 + (k % 2) * 0.05) * S;
        const toothGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(toothW, toothH, 0.22 * S, 0.03 * S, 1, 2.3, 0.72)));
        const tooth = makeMesh(`crown_battlement_${k + 1}`, toothGeo, k % 2 === 0 ? matObsidian : matAsh);
        const rTooth = (L.rCrownOuter + L.rCrownInner) * 0.48;
        tooth.position.set(Math.cos(ang) * rTooth, L.topY + toothH * 0.36, Math.sin(ang) * rTooth);
        tooth.rotation.set((rand() - 0.5) * 0.08, -ang, (rand() - 0.5) * 0.08);
        animGroup.add(tooth);
    }

    // 4. Subsidiary Columnar Basalt Clusters (Structure Knob: columnClusters)
    const clusterRatios = [0.68, 0.52, 0.76, 0.44, 0.62, 0.48, 0.58];
    for (let i = 0; i < L.columnClusters; i++) {
        const ang = (i / L.columnClusters) * Math.PI * 2 + 0.45;
        const colH = L.shaftH * clusterRatios[i % clusterRatios.length];
        const rCol = (0.26 + (i % 3) * 0.045) * S;
        const dist = L.rShaftBot * 0.88 + rCol * 0.36;
        const colGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [rCol * 1.06, 0],
            [rCol, colH * 0.88],
            [rCol * 0.82, colH],
            [0, colH]
        ], 6)));
        const colMesh = makeMesh(`basalt_column_${i + 1}`, colGeo, i % 2 === 0 ? matBasalt : matAsh);
        colMesh.position.set(Math.cos(ang) * dist, L.plinthH - 0.03 * S, Math.sin(ang) * dist);
        colMesh.rotation.set((rand() - 0.5) * 0.06, ang + 0.3, (rand() - 0.5) * 0.06);
        animGroup.add(colMesh);

        const capGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [rCol * 0.88, 0],
            [rCol * 0.72, 0.10 * S],
            [0, 0.10 * S]
        ], 6)));
        const capMesh = makeMesh(`basalt_column_cap_${i + 1}`, capGeo, matObsidian);
        capMesh.position.set(Math.cos(ang) * dist, L.plinthH + colH - 0.05 * S, Math.sin(ang) * dist);
        capMesh.rotation.y = ang + 0.3;
        animGroup.add(capMesh);
    }

    // 5. Hero Asymmetry: Side Obsidian Magma Overflow Spout & Molten Cascade (+X/+Z Flank)
    const spoutBaseX = evalShaftRadiusAtY(L.spoutY) * 0.78;
    const spoutGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.58 * S, 0.28 * S, 0.34 * S, 0.04 * S, 2, 2.4, 0.86)));
    const spoutMesh = markNamedPart(makeMesh('pillar_magma_spout', spoutGeo, matObsidian));
    spoutMesh.position.set(spoutBaseX + 0.18 * S, L.spoutY, 0.24 * S);
    spoutMesh.rotation.set(0.06, -0.42, -0.18);
    animGroup.add(spoutMesh);

    const lavaStreamGeo = makeTaperedTube([
        [spoutBaseX + 0.34 * S, L.spoutY - 0.02 * S, 0.36 * S],
        [L.spoutTipX + 0.04 * S, L.spoutY - 0.32 * S, L.spoutTipZ + 0.04 * S],
        [L.spoutTipX + 0.02 * S, L.plinthH + 0.65 * S, L.spoutTipZ + 0.06 * S],
        [L.spoutTipX - 0.04 * S, L.plinthH - 0.04 * S, L.spoutTipZ + 0.02 * S]
    ], [0.075 * S, 0.065 * S, 0.055 * S, 0.09 * S], 14, 8, { profile: 'round' });
    const lavaStream = markNamedPart(makeMesh('pillar_lava_cascade', lavaStreamGeo, matMagma, false));
    animGroup.add(lavaStream);

    // 6. Front Obsidian Rune Tablet & 512px Civilization/Volcanic Glyph Decal
    const tabletY = L.shaftBaseY + L.shaftH * 0.28;
    const rAtTablet = evalShaftRadiusAtY(tabletY);
    const tabletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S, 0.84 * S, 0.16 * S, 0.03 * S, 2, 2.45, 0.92));
    const tabletMesh = markNamedPart(makeMesh('pillar_rune_tablet', tabletGeo, matObsidian));
    tabletMesh.position.set(0, tabletY, rAtTablet + 0.04 * S);
    animGroup.add(tabletMesh);

    const runeDecalMat = makeCanvasDecal('mat_pillar_rune_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(36, 36, w - 72, h - 72);
        ctx2d.strokeStyle = magmaHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, 92);
        ctx2d.lineTo(w - 110, h * 0.5);
        ctx2d.lineTo(w * 0.5, h - 92);
        ctx2d.lineTo(110, h * 0.5);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, 150);
        ctx2d.lineTo(w * 0.5, h - 150);
        ctx2d.moveTo(175, h * 0.38);
        ctx2d.lineTo(w * 0.5, h * 0.54);
        ctx2d.lineTo(w - 175, h * 0.38);
        ctx2d.stroke();
        ctx2d.fillStyle = magmaHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, 24, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 512, height: 512, roughness: 0.24, metalness: 0.25, emissive: magmaHex, emissiveIntensity: nightMode ? 1.25 : 0.42, dayEmissive: magmaHex, dayEmissiveIntensity: 0.42, nightEmissive: magmaHex, nightEmissiveIntensity: 1.25, nightUseAccent: true });
    mountSurfaceDecal('pillar_rune_glyph', tabletMesh, runeDecalMat, [0.54 * S, 0.70 * S], { face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup });

    // 7. Grounded Basalt Shore Rocks Clamped Inside Plinth Perimeter
    for (let r = 0; r < 6; r++) {
        const ang = (r / 6) * Math.PI * 2 + 0.18;
        const rRock = (0.16 + (r % 3) * 0.04) * S;
        const dist = L.rMoatOuter + 0.06 * S;
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rRock, { wSeg: 7, hSeg: 6, amp: 0.16, scaleX: 1.2, scaleY: 0.72, scaleZ: 1.0, seed: 41 + r * 17 })));
        const rock = makeMesh(`plinth_shore_rock_${r + 1}`, rockGeo, r % 2 === 0 ? matBasalt : matObsidian);
        rock.position.set(Math.cos(ang) * dist, L.plinthH + rRock * 0.28, Math.sin(ang) * dist);
        rock.rotation.set(0, ang + 0.5, 0);
        animGroup.add(rock);
    }

    // 8. Optional Forged Volcanic Rings, Helical Iron Band & Glossy Ember Crystals (Structure Knob)
    if (hasCrystalsAndRings) {
        const ringHeights = [L.shaftBaseY + L.shaftH * 0.36, L.shaftBaseY + L.shaftH * 0.72];
        for (let ri = 0; ri < ringHeights.length; ri++) {
            const ry = ringHeights[ri];
            const rRing = evalShaftRadiusAtY(ry) + 0.065 * S;
            const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [rRing - 0.07 * S, -0.07 * S],
                [rRing + 0.04 * S, -0.055 * S],
                [rRing + 0.055 * S, 0],
                [rRing + 0.04 * S, 0.055 * S],
                [rRing - 0.07 * S, 0.07 * S],
                [rRing - 0.07 * S, -0.07 * S]
            ], 12));
            const ringMesh = markNamedPart(makeMesh(`forged_collar_ring_${ri + 1}`, ringGeo, ri === 0 ? matIron : matBrass));
            ringMesh.position.set(0, ry, 0);
            animGroup.add(ringMesh);

            for (let rv = 0; rv < 6; rv++) {
                const rvAng = (rv / 6) * Math.PI * 2;
                const rivet = makeMesh(`ring_${ri + 1}_rivet_${rv + 1}`, makeRoundedBox(0.075 * S, 0.075 * S, 0.075 * S, 0.016 * S, 1, 2.5), matBrass);
                rivet.position.set(Math.cos(rvAng) * (rRing + 0.04 * S), ry, Math.sin(rvAng) * (rRing + 0.04 * S));
                rivet.rotation.y = -rvAng;
                animGroup.add(rivet);
            }
        }

        const helicalStrapGeo = wrapRibbonOnSurface(evalShaftRadiusAtY, L.shaftBaseY + L.shaftH * 0.37, L.shaftBaseY + L.shaftH * 0.71, {
            turns: 1.25, samples: 28, thickness: 0.036 * S, width: 0.095 * S, embed: 0.012 * S, startDeg: 35, profile: 'strap'
        });
        const helicalStrap = markNamedPart(makeMesh('pillar_helical_iron_band', helicalStrapGeo, matIron));
        animGroup.add(helicalStrap);

        // Rear Structural Iron Buttress Struts (Back-3/4 Polish)
        for (const sgn of [-1, 1]) {
            const bx = sgn * 0.42 * S;
            makeStrutBetween(
                `rear_iron_brace_${sgn > 0 ? 'l' : 'r'}`,
                [bx, L.plinthH + 0.08 * S, -(L.rCollar * 0.88)],
                [bx * 0.82, L.shaftBaseY + L.shaftH * 0.36, -(evalShaftRadiusAtY(L.shaftBaseY + L.shaftH * 0.36) * 0.94)],
                [0.055 * S, 0.042 * S],
                matIron,
                { parent: animGroup, embed: 0.04 * S }
            );
        }

        // Asymmetric Volcanic Ember Crystal Clusters (Plinth Left + Mid-Shaft + Summit)
        const crystalSpecs = [
            { name: 'crystal_base_1', pos: [-0.84 * S, L.plinthH + 0.14 * S, 0.56 * S], h: 0.68 * S, r: 0.13 * S, rot: [0.22, 0.4, 0.34] },
            { name: 'crystal_base_2', pos: [-0.96 * S, L.plinthH + 0.10 * S, 0.38 * S], h: 0.44 * S, r: 0.095 * S, rot: [0.12, 0.8, 0.52] },
            { name: 'crystal_mid_1', pos: [-evalShaftRadiusAtY(L.shaftBaseY + L.shaftH * 0.58) * 0.92, L.shaftBaseY + L.shaftH * 0.58, -0.22 * S], h: 0.56 * S, r: 0.10 * S, rot: [-0.18, 0.3, 0.68] },
            { name: 'crystal_mid_2', pos: [-evalShaftRadiusAtY(L.shaftBaseY + L.shaftH * 0.54) * 0.94, L.shaftBaseY + L.shaftH * 0.54, -0.06 * S], h: 0.38 * S, r: 0.075 * S, rot: [0.14, 0.1, 0.82] },
            { name: 'crystal_crown_1', pos: [0.26 * S, L.topY - 0.06 * S, -0.30 * S], h: 0.62 * S, r: 0.11 * S, rot: [-0.24, 0.5, -0.22] },
            { name: 'crystal_crown_2', pos: [0.10 * S, L.topY - 0.08 * S, -0.36 * S], h: 0.42 * S, r: 0.08 * S, rot: [-0.36, 0.2, -0.08] }
        ];
        for (const c of crystalSpecs) {
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, -0.06 * S],
                [c.r * 0.82, -0.06 * S],
                [c.r, c.h * 0.58],
                [0, c.h]
            ], 6)));
            const cMesh = makeMesh(c.name, cGeo, matCrystal);
            cMesh.position.set(c.pos[0], c.pos[1], c.pos[2]);
            cMesh.rotation.set(c.rot[0], c.rot[1], c.rot[2]);
            animGroup.add(cMesh);
        }
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.topY + 0.02 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status', 'vfx_thruster'] });
    addSocket('vfx_emitter', animGroup, [L.spoutTipX, L.spoutTipY, L.spoutTipZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_breath'] });

    addAutoCollider(plinthMesh, { name: 'col_pillar_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_pillar_shaft',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, L.shaftBaseY + L.shaftH * 0.5, 0],
        radius: L.rShaftBot * 1.05,
        height: L.shaftH + L.crownH,
        axis: 'y',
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