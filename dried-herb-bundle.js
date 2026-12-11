// Asset: dried_herb_bundle | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Upright twine-bound apothecary herb sheaf with sculpted leaves, blossoms, wax seal & parchment tag.
export const meta = {
    id: 'dried_herb_bundle',
    name: 'Dried Herb Bundle',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'crafting_ingredient', 'culinary_herb'],
    sceneTags: ['herb', 'botanical', 'dried', 'bundle', 'apothecary', 'culinary', 'alchemy', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        herbVariety: { type: 'select', group: 'style', default: 'sage_lavender', options: ['sage_lavender', 'rosemary_marigold', 'chamomile_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bundleHeight: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.56, step: 0.04 },
        stemDensity: { type: 'integer', group: 'structure', default: 7, min: 5, max: 9, step: 1 },
        hasApothecaryTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sage & Lavender Sheaf', values: { herbVariety: 'sage_lavender', accentColor: '', bundleHeight: 0.44, stemDensity: 7, hasApothecaryTag: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Mint Bunch', values: { herbVariety: 'chamomile_mint', accentColor: '', bundleHeight: 0.34, stemDensity: 5, hasApothecaryTag: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Harvest Bundle', values: { herbVariety: 'rosemary_marigold', accentColor: '', bundleHeight: 0.56, stemDensity: 9, hasApothecaryTag: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Moonlit Alchemy Herbs', values: { herbVariety: 'sage_lavender', accentColor: '#FF9E2C', bundleHeight: 0.46, stemDensity: 7, hasApothecaryTag: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Kitchen Rosemary Tie', values: { herbVariety: 'rosemary_marigold', accentColor: '#E06D3B', bundleHeight: 0.40, stemDensity: 8, hasApothecaryTag: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['apothecary_mortar_pestle', 'golden_elixir_flask', 'hanging_herb_drying_rack', 'herbalist_foraging_basket'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeLatheProfile, makeTaperedTube, makeRoundedBox, makeSmoothBlob, makeFeatherGeo,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        inferPropVfxRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const herbVariety = pick(options.herbVariety, ['sage_lavender', 'rosemary_marigold', 'chamomile_mint'], 'sage_lavender');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bundleHeight = clamp(options.bundleHeight, 0.34, 0.56, 0.44);
    const stemDensity = clampInt(options.stemDensity, 5, 9, 7);
    const hasApothecaryTag = options.hasApothecaryTag !== undefined ? Boolean(options.hasApothecaryTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ herbVariety, accentColor, bundleHeight, stemDensity, hasApothecaryTag, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        sage_lavender: {
            leaf: '#5F7F5A', leafAlt: '#829A76', stem: '#7A5E3E',
            blossom: '#8B62B8', wax: '#B8333A', dew: '#D6A8FF', label: 'SAGE & LAVENDER'
        },
        rosemary_marigold: {
            leaf: '#456D48', leafAlt: '#6D8C58', stem: '#6E5134',
            blossom: '#E8922D', wax: '#9E3828', dew: '#FFB84D', label: 'ROSEMARY GOLD'
        },
        chamomile_mint: {
            leaf: '#568C64', leafAlt: '#7FA87E', stem: '#846A46',
            blossom: '#F2DE9B', wax: '#C46438', dew: '#FFE88A', label: 'CHAMOMILE MINT'
        }
    };
    const pal = PALETTES[herbVariety] || PALETTES.sage_lavender;
    const blossomHex = resolveHex(accentColor, pal.blossom);
    const dewHex = resolveHex(accentColor, pal.dew);

    const H = bundleHeight * S;
    const L = strictLayout({
        S,
        H,
        tieY: H * 0.36,
        coreH: H * 0.72,
        rBase: 0.066 * S,
        rWaist: 0.048 * S,
        rCrown: 0.088 * S,
        rStem: 0.011 * S,
        rSeal: 0.022 * S,
        rCharm: 0.015 * S,
        tagW: 0.072 * S,
        tagH: 0.098 * S,
        tagD: 0.008 * S,
        tagPivotX: 0.054 * S,
        tagPivotY: H * 0.34,
        tagPivotZ: 0.076 * S,
        stemDensity,
        hasApothecaryTag
    });

    const evalBundleR = (y) => {
        const u = Math.max(0, Math.min(1, y / L.H));
        const tieU = L.tieY / L.H;
        if (u <= tieU) {
            const k = u / Math.max(0.001, tieU);
            return L.rBase + (L.rWaist - L.rBase) * Math.sin(k * Math.PI * 0.5);
        }
        const k = (u - tieU) / Math.max(0.001, 1 - tieU);
        return L.rWaist + (L.rCrown - L.rWaist) * Math.pow(k, 0.85);
    };

    const matStem = makeMat('mat_herb_stem', 'wood_natural', {
        color: pal.stem, roughness: 0.82, metalness: 0.02, microKind: 'bark', weathering: roleProfile.weatheringPreset
    });
    const matLeaf = makeMat('mat_herb_leaf', 'organic_skin', {
        color: pal.leaf, roughness: 0.72, metalness: 0.02, aoMode: 'warm', microKind: 'cloth_fold'
    });
    const matLeafAlt = makeMat('mat_herb_leaf_alt', 'organic_skin', {
        color: pal.leafAlt, roughness: 0.68, metalness: 0.02, aoMode: 'warm'
    });
    const matBlossom = makeMat('mat_herb_blossom', 'cloth_accent', {
        color: blossomHex, roughness: 0.54, metalness: 0.04, aoMode: 'warm'
    });
    const matTwine = makeMat('mat_twine_wrap', 'secondary_trim', {
        color: '#B89362', roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
    });
    const matParchment = makeMat('mat_parchment_tag', 'primary_surface', {
        color: '#F2E4C8', roughness: 0.78, metalness: 0.0, microKind: 'cloth'
    });
    const matWax = makeMat('mat_wax_seal', 'organic_skin', {
        color: pal.wax, roughness: 0.20, metalness: 0.06, clearcoat: 0.45, clearcoatRoughness: 0.18
    });
    const matBrass = makeMat('mat_brass_charm', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPollen = makeMat('mat_pollen_glow', 'emissive_core', {
        color: dewHex, roughness: 0.12, metalness: 0.08,
        emissive: dewHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
        dayEmissive: dewHex, dayEmissiveIntensity: 0.14,
        nightEmissive: dewHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matTagDecal = makeCanvasDecal('mat_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4C2E';
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.lineWidth = 3;
        ctx.strokeRect(38, 38, w - 76, h - 76);

        ctx.strokeStyle = '#4B6B46';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.62);
        ctx.quadraticCurveTo(w * 0.48, h * 0.42, w * 0.5, h * 0.20);
        ctx.stroke();

        ctx.fillStyle = '#5F7F5A';
        for (const [lx, ly, ang] of [
            [0.42, 0.48, -0.6], [0.58, 0.48, 0.6],
            [0.41, 0.36, -0.5], [0.59, 0.36, 0.5],
            [0.44, 0.26, -0.4], [0.56, 0.26, 0.4]
        ]) {
            ctx.save();
            ctx.translate(w * lx, h * ly);
            ctx.rotate(ang);
            ctx.beginPath();
            ctx.ellipse(0, 0, 14, 30, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }

        ctx.fillStyle = '#4A321F';
        ctx.font = 'bold 34px serif';
        ctx.textAlign = 'center';
        ctx.fillText('APOTHECARY', w * 0.5, h * 0.76, w - 96);
        ctx.font = 'bold 26px sans-serif';
        ctx.fillStyle = '#7A4F2B';
        ctx.fillText(pal.label, w * 0.5, h * 0.86, w - 96);
    }, { width: 512, height: 512, roughness: 0.76, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.herbVariety] || PALETTES.sage_lavender;
        const bHex = rHex(applied.accentColor, p.blossom);
        const dHex = rHex(applied.accentColor, p.dew);
        if (matByName.mat_herb_stem) matByName.mat_herb_stem.color.set(p.stem);
        if (matByName.mat_herb_leaf) matByName.mat_herb_leaf.color.set(p.leaf);
        if (matByName.mat_herb_leaf_alt) matByName.mat_herb_leaf_alt.color.set(p.leafAlt);
        if (matByName.mat_herb_blossom) matByName.mat_herb_blossom.color.set(bHex);
        if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.wax);
        if (matByName.mat_pollen_glow) {
            matByName.mat_pollen_glow.color.set(dHex);
            setDayEmissive(matByName.mat_pollen_glow, dHex, 0.14);
            setNightEmissive(matByName.mat_pollen_glow, dHex, 1.35);
        }
    });

    // 1. Primary Sheaf Core & Grounded Cut-Stem Base
    const coreGeo = makeLatheProfile([
        [0, 0],
        [L.rBase * 0.90, 0],
        [L.rBase * 0.82, L.tieY * 0.45],
        [L.rWaist * 0.96, L.tieY],
        [L.rCrown * 0.72, L.coreH * 0.84],
        [L.rCrown * 0.48, L.coreH],
        [0, L.coreH]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('herb_core_bundle', coreGeo, matStem)));
    coreGeo.dispose();

    const cutStemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rStem * 1.15, 0],
        [L.rStem * 1.05, L.tieY * 0.40],
        [L.rStem * 0.85, L.tieY * 1.08],
        [0, L.tieY * 1.10]
    ], 8));
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + 0.18;
        const m = makeMesh(`herb_base_stem_${i + 1}`, cutStemGeo, matStem);
        m.position.set(Math.cos(a) * L.rBase * 0.72, 0, Math.sin(a) * L.rBase * 0.72);
        m.rotation.set(Math.sin(a) * 0.14, 0, -Math.cos(a) * 0.14);
        animGroup.add(m);
    }
    cutStemGeo.dispose();

    // 2. Twine Waist Binding, Knot, Bow, Tails & Back Drying Toggle
    const twineWrapGeo = wrapRibbonOnSurface(
        (y) => evalBundleR(y) + 0.003 * S,
        L.tieY - 0.036 * S,
        L.tieY + 0.036 * S,
        { turns: 4.5, samples: 56, thickness: 0.008 * S, width: 0.011 * S, embed: 0.002 * S, profile: 'round' }
    );
    animGroup.add(markNamedPart(makeMesh('herb_twine_binding', twineWrapGeo, matTwine)));
    twineWrapGeo.dispose();

    const knotZ = evalBundleR(L.tieY) + 0.012 * S;
    const knotGeo = makeSmoothBlob(0.016 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.25, scaleY: 0.92, scaleZ: 0.90, seed: 11 });
    const knotMesh = markNamedPart(makeMesh('herb_twine_knot', knotGeo, matTwine));
    knotMesh.position.set(0, L.tieY, knotZ);
    animGroup.add(knotMesh);
    knotGeo.dispose();

    for (const [sideIdx, sgn] of [-1, 1].entries()) {
        const bowPts = [
            [0, L.tieY, knotZ],
            [sgn * 0.028 * S, L.tieY + 0.022 * S, knotZ + 0.010 * S],
            [sgn * 0.044 * S, L.tieY + 0.004 * S, knotZ + 0.008 * S],
            [sgn * 0.024 * S, L.tieY - 0.016 * S, knotZ + 0.005 * S],
            [0, L.tieY, knotZ]
        ];
        const bowGeo = makeTaperedTube(bowPts, [0.0055 * S, 0.007 * S, 0.0065 * S, 0.006 * S, 0.0055 * S], 12, 6);
        animGroup.add(makeMesh(`herb_twine_bow_${sideIdx + 1}`, bowGeo, matTwine));
        bowGeo.dispose();

        const tailY1 = L.tieY - 0.045 * S;
        const tailY2 = Math.max(0.024 * S, L.tieY - 0.095 * S);
        const tailPts = [
            [sgn * 0.006 * S, L.tieY - 0.006 * S, knotZ],
            [sgn * 0.020 * S, tailY1, evalBundleR(tailY1) + 0.014 * S],
            [sgn * 0.032 * S, tailY2, evalBundleR(tailY2) + 0.016 * S]
        ];
        const tailGeo = makeTaperedTube(tailPts, [0.0055 * S, 0.005 * S, 0.0038 * S], 8, 6);
        animGroup.add(makeMesh(`herb_twine_tail_${sideIdx + 1}`, tailGeo, matTwine));
        tailGeo.dispose();
    }

    // Back-3/4 Artisan Detail: Carved Wooden Drying Toggle & Hanging Loop
    const backR = evalBundleR(L.tieY) + 0.012 * S;
    const toggleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.044 * S], [0.008 * S, -0.042 * S], [0.012 * S, -0.022 * S],
        [0.010 * S, 0], [0.012 * S, 0.022 * S], [0.008 * S, 0.042 * S], [0, 0.044 * S]
    ], 10));
    const toggleMesh = markNamedPart(makeMesh('herb_back_toggle', toggleGeo, matStem));
    toggleMesh.position.set(0, L.tieY, -backR);
    toggleMesh.rotation.set(0, 0, Math.PI * 0.5 + 0.14);
    animGroup.add(toggleMesh);
    toggleGeo.dispose();

    const hangLoopPts = [
        [-0.010 * S, L.tieY + 0.016 * S, -backR + 0.002 * S],
        [-0.018 * S, L.tieY + 0.068 * S, -(evalBundleR(L.tieY + 0.068 * S) + 0.022 * S)],
        [0, L.tieY + 0.105 * S, -(evalBundleR(L.tieY + 0.105 * S) + 0.026 * S)],
        [0.018 * S, L.tieY + 0.068 * S, -(evalBundleR(L.tieY + 0.068 * S) + 0.022 * S)],
        [0.010 * S, L.tieY + 0.016 * S, -backR + 0.002 * S]
    ];
    const hangLoopGeo = makeTaperedTube(hangLoopPts, 0.005 * S, 14, 6);
    animGroup.add(makeMesh('herb_hanging_loop', hangLoopGeo, matTwine));
    hangLoopGeo.dispose();

    // 3. Sculpted Outer Herb Stems, Dried Foliage Blades & Blossom Spikes
    const leafGeoL = makeFeatherGeo(0.095 * S, 0.036 * S, 0.006 * S, { segL: 5, ringPts: 6, droop: 0.018 * S, curveX: 0.010 * S, side: 'l', style: 'avian_organic' });
    const leafGeoR = makeFeatherGeo(0.090 * S, 0.034 * S, 0.006 * S, { segL: 5, ringPts: 6, droop: 0.016 * S, curveX: -0.010 * S, side: 'r', style: 'avian_organic' });
    const budGeo = makeSmoothBlob(0.019 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 0.82, scaleY: 1.42, scaleZ: 0.82, seed: 27 });
    const calyxGeo = makeLatheProfile([
        [0, 0], [0.007 * S, 0.004 * S], [0.015 * S, 0.018 * S], [0.010 * S, 0.022 * S], [0, 0.016 * S]
    ], 8);

    for (let i = 0; i < L.stemDensity; i++) {
        const ang = (i / L.stemDensity) * Math.PI * 2 + (rand() - 0.5) * 0.18;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const hRatio = 0.86 + (i % 3) * 0.06 + (rand() - 0.5) * 0.04;
        const tipY = L.H * hRatio;
        const flareR = L.rCrown * (0.96 + (i % 2) * 0.24);
        const midY = L.tieY + (tipY - L.tieY) * 0.48;
        const midR = L.rWaist + (flareR - L.rWaist) * 0.52;

        const stemPts = [
            [ca * L.rBase * 0.56, 0.004 * S, sa * L.rBase * 0.56],
            [ca * L.rWaist * 0.82, L.tieY, sa * L.rWaist * 0.82],
            [ca * midR, midY, sa * midR],
            [ca * flareR, tipY, sa * flareR]
        ];
        const stemGeo = makeTaperedTube(stemPts, [0.009 * S, 0.0075 * S, 0.006 * S, 0.0038 * S], 10, 6);
        animGroup.add(makeMesh(`herb_outer_stem_${i + 1}`, stemGeo, matStem));
        stemGeo.dispose();

        // Pair of dried leaves along upper stem
        for (let lv = 0; lv < 2; lv++) {
            const tFrac = lv === 0 ? 0.36 : 0.68;
            const ly = L.tieY + (tipY - L.tieY) * tFrac;
            const lr = L.rWaist + (flareR - L.rWaist) * tFrac;
            const lMat = (i + lv) % 2 === 0 ? matLeaf : matLeafAlt;
            const leafM = makeMesh(`herb_leaf_${i + 1}_${lv + 1}`, lv === 0 ? leafGeoL : leafGeoR, lMat);
            leafM.position.set(ca * lr, ly, sa * lr);
            leafM.rotation.set(-0.55 - lv * 0.22 + (rand() - 0.5) * 0.12, Math.atan2(ca, sa) + (lv === 0 ? 0.28 : -0.28), (rand() - 0.5) * 0.18);
            animGroup.add(leafM);
        }

        // Dried blossom calyx + stacked bud whorl at tip
        const tiltX = sa * 0.26;
        const tiltZ = -ca * 0.26;
        const calyx = makeMesh(`herb_calyx_${i + 1}`, calyxGeo, matLeaf);
        calyx.position.set(ca * flareR, tipY - 0.010 * S, sa * flareR);
        calyx.rotation.set(tiltX, ang, tiltZ);
        animGroup.add(calyx);

        const bud = makeMesh(`herb_blossom_${i + 1}`, budGeo, matBlossom);
        bud.position.set(ca * (flareR + 0.005 * S), tipY + 0.016 * S, sa * (flareR + 0.005 * S));
        bud.rotation.set(tiltX, ang, tiltZ);
        bud.scale.setScalar(0.92 + (i % 3) * 0.10);
        animGroup.add(bud);
    }

    // 4. Central Hero Crown Stems, Upper Foliage Rosette & Luminous Dew Core Pivot
    for (let c = 0; c < 3; c++) {
        const ca = (c / 3) * Math.PI * 2 + 0.42;
        const cTopY = L.H * (0.96 + (c === 0 ? 0.06 : 0.0));
        const cRad = L.rCrown * 0.34;
        const cPts = [
            [Math.cos(ca) * 0.012 * S, L.tieY * 0.6, Math.sin(ca) * 0.012 * S],
            [Math.cos(ca) * cRad * 0.65, L.H * 0.68, Math.sin(ca) * cRad * 0.65],
            [Math.cos(ca) * cRad, cTopY, Math.sin(ca) * cRad]
        ];
        const cStemGeo = makeTaperedTube(cPts, [0.008 * S, 0.006 * S, 0.004 * S], 8, 6);
        animGroup.add(makeMesh(`herb_crown_stem_${c + 1}`, cStemGeo, matStem));
        cStemGeo.dispose();

        const crownLeaf = makeMesh(`herb_crown_leaf_${c + 1}`, c % 2 === 0 ? leafGeoL : leafGeoR, matLeafAlt);
        crownLeaf.position.set(Math.cos(ca) * cRad * 0.65, L.H * 0.68, Math.sin(ca) * cRad * 0.65);
        crownLeaf.rotation.set(-0.92, Math.atan2(Math.cos(ca), Math.sin(ca)), 0.12);
        animGroup.add(crownLeaf);

        const crownBud = makeMesh(`herb_crown_blossom_${c + 1}`, budGeo, matBlossom);
        crownBud.position.set(Math.cos(ca) * cRad, cTopY + 0.016 * S, Math.sin(ca) * cRad);
        crownBud.scale.setScalar(1.12);
        animGroup.add(crownBud);
    }

    leafGeoL.dispose();
    leafGeoR.dispose();
    budGeo.dispose();
    calyxGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.H * 0.84, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.006, bobHz: 0.75 }
    });
    const dewGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const [di, dx, dy, dz, ds] of [
        [1, 0.0, 0.045, 0.0, 1.15],
        [2, 0.036, 0.014, 0.024, 0.90],
        [3, -0.034, 0.020, 0.020, 0.85],
        [4, 0.012, 0.018, -0.038, 0.88]
    ]) {
        const dew = makeMesh(`herb_pollen_dew_${di}`, dewGeo, matPollen, false);
        dew.position.set(dx * S, dy * S, dz * S);
        dew.scale.setScalar(ds);
        corePivot.add(dew);
    }
    dewGeo.dispose();

    // 5. Optional Apothecary Tag (with 512px Decal), Wax Seal & Asymmetric Brass Charm
    if (L.hasApothecaryTag) {
        const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rSeal, 0], [L.rSeal * 1.05, 0.006 * S],
            [L.rSeal * 0.82, 0.011 * S], [L.rSeal * 0.62, 0.008 * S], [0, 0.009 * S]
        ], 12));
        const sealMesh = markNamedPart(makeMesh('herb_wax_seal', sealGeo, matWax));
        sealMesh.position.set(0, L.tieY, knotZ + 0.009 * S);
        sealMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(sealMesh);
        sealGeo.dispose();

        const cinchRingGeo = makeTaperedTube(
            Array.from({ length: 12 }, (_, k) => {
                const a = (k / 12) * Math.PI * 2;
                return [Math.cos(a) * 0.013 * S, Math.sin(a) * 0.013 * S, 0];
            }),
            0.0032 * S, 12, 6, { closed: true }
        );
        const ringR = makeMesh('herb_brass_ring_r', cinchRingGeo, matBrass);
        ringR.position.set(L.tagPivotX * 0.78, L.tieY - 0.006 * S, knotZ - 0.002 * S);
        ringR.rotation.y = 0.42;
        animGroup.add(ringR);

        const tagPivot = mountPivotAtLocal('tag_pivot', animGroup, [L.tagPivotX, L.tagPivotY, L.tagPivotZ], {
            role: 'hanging_tag', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-18, 18], z: [-22, 22] },
            idleMotion: { swayAmpDeg: 4.5, swayHz: 0.65 }
        });
        const tagOffset = makeOffsetGroup(tagPivot, 'tag_offset', { rot: [0.06, 0.36, -0.08], pos: [0, 0, 0] });

        makeStrutBetween('herb_tag_cord', [0, 0.004 * S, 0], [0, -0.024 * S, 0], 0.0028 * S, matTwine, { embed: 0.004 * S, parent: tagOffset });

        const tagGeo = makeRoundedBox(L.tagW, L.tagH, L.tagD, 0.003 * S, 2, 2.3);
        const tagMesh = markNamedPart(makeMesh('herb_apothecary_tag', tagGeo, matParchment));
        tagMesh.position.set(0, -0.022 * S - L.tagH * 0.5, 0);
        tagOffset.add(tagMesh);
        tagGeo.dispose();

        const eyeletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.0035 * S, -L.tagD * 0.62], [0.008 * S, -L.tagD * 0.62],
            [0.008 * S, L.tagD * 0.62], [0.0035 * S, L.tagD * 0.62]
        ], 10));
        const eyelet = makeMesh('herb_tag_eyelet', eyeletGeo, matBrass);
        eyelet.position.set(0, -0.022 * S - 0.011 * S, 0);
        eyelet.rotation.x = Math.PI * 0.5;
        tagOffset.add(eyelet);
        eyeletGeo.dispose();

        mountSurfaceDecal('herb_tag_decal', tagMesh, matTagDecal, [L.tagW * 0.86, L.tagH * 0.82], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: tagOffset
        });

        // Asymmetric Left Brass Bell Charm
        const charmX = -0.048 * S;
        const charmY = L.tieY - 0.030 * S;
        const charmZ = evalBundleR(charmY) + 0.016 * S;
        makeStrutBetween('herb_charm_cord', [charmX * 0.72, L.tieY, knotZ - 0.008 * S], [charmX, charmY + L.rCharm * 0.7, charmZ], 0.0028 * S, matTwine, { embed: 0.004 * S, parent: animGroup });
        const charmGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -L.rCharm], [L.rCharm * 0.86, -L.rCharm * 0.65], [L.rCharm, 0],
            [L.rCharm * 0.78, L.rCharm * 0.68], [L.rCharm * 0.35, L.rCharm * 0.95], [0, L.rCharm]
        ], 12));
        const charmMesh = markNamedPart(makeMesh('herb_brass_charm', charmGeo, matBrass));
        charmMesh.position.set(charmX, charmY, charmZ);
        animGroup.add(charmMesh);
        charmGeo.dispose();
        cinchRingGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.tieY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_herb_bundle_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}