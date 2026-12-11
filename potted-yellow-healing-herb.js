// Asset: potted_yellow_healing_herb | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Potted Yellow Healing Herb — vinyl_chibi apothecary collectible with multi-tier sculpted golden leaves, luminous nectar blossom, and optional brass/twine apothecary tag.

export const meta = {
    id: 'potted_yellow_healing_herb',
    name: 'Potted Yellow Healing Herb',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_herb', 'healing_item'],
    sceneTags: ['herb', 'plant', 'healing', 'yellow', 'pot', 'loot', 'pickup', 'alchemy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        herbGrade: { type: 'select', group: 'style', default: 'golden', options: ['sunleaf', 'golden', 'royal_nectar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        foliageDensity: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.3, step: 0.15 },
        potHeight: { type: 'number', group: 'proportion', default: 0.18, min: 0.15, max: 0.24, step: 0.03 },
        hasApothecaryTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Golden Healing Herb', values: { herbGrade: 'golden', accentColor: '', foliageDensity: 1.0, potHeight: 0.18, hasApothecaryTag: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sprout Pot', values: { herbGrade: 'sunleaf', accentColor: '', foliageDensity: 0.7, potHeight: 0.15, hasApothecaryTag: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Royal Nectar Bush', values: { herbGrade: 'royal_nectar', accentColor: '', foliageDensity: 1.3, potHeight: 0.24, hasApothecaryTag: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Luminous Night Bloom', values: { herbGrade: 'golden', accentColor: '#FFD54F', foliageDensity: 1.15, potHeight: 0.18, hasApothecaryTag: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wild Clay Herb', values: { herbGrade: 'royal_nectar', accentColor: '#FF9E2C', foliageDensity: 1.15, potHeight: 0.21, hasApothecaryTag: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['potted_green_healing_herb', 'potted_red_vitality_herb', 'apothecary_mortar_pestle', 'golden_elixir_flask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeRoundedBox, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const herbGrade = pick(options.herbGrade, ['sunleaf', 'golden', 'royal_nectar'], 'golden');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const foliageDensity = clamp(options.foliageDensity, 0.7, 1.3, 1.0);
    const potHeight = clamp(options.potHeight, 0.15, 0.24, 0.18);
    const hasApothecaryTag = options.hasApothecaryTag !== undefined ? Boolean(options.hasApothecaryTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ herbGrade, accentColor, foliageDensity, potHeight, hasApothecaryTag, nightMode, scale: S });

    const rarityMap = { sunleaf: 'uncommon', golden: 'rare', royal_nectar: 'epic' };
    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: rarityMap[herbGrade] || 'rare'
    });

    const PALETTES = {
        sunleaf: {
            pot: '#C9724B', rim: '#DC8A62', leaf: '#EBD142', tip: '#FFF08A',
            stem: '#66963E', nectar: '#FFE14D', brass: '#C79B52', tagTint: '#F5E9CE'
        },
        golden: {
            pot: '#B85D38', rim: '#CE744C', leaf: '#E5B424', tip: '#FFE05C',
            stem: '#558435', nectar: '#FFD23F', brass: '#D4A24C', tagTint: '#EFE2C4'
        },
        royal_nectar: {
            pot: '#6A4A3C', rim: '#8C634E', leaf: '#F0A81E', tip: '#FFD454',
            stem: '#467432', nectar: '#FFAE2B', brass: '#E6B84C', tagTint: '#F2E4C2'
        }
    };
    const pal = PALETTES[herbGrade] || PALETTES.golden;
    const nectarHex = resolveHex(accentColor, pal.nectar);

    const outerCount = Math.round(4 + foliageDensity * 2.3);
    const innerCount = Math.round(2.5 + foliageDensity * 2.0);
    const potBaseY = hasApothecaryTag ? 0.014 * S : 0;
    const potH = potHeight * S;
    const potTopY = potBaseY + potH;
    const soilY = potTopY - 0.018 * S;
    const blossomY = soilY + (0.165 + 0.035 * foliageDensity) * S;

    const L = strictLayout({
        S,
        potBaseY,
        potH,
        potTopY,
        soilY,
        blossomY,
        rBot: 0.078 * S,
        rTop: 0.114 * S,
        rRim: 0.128 * S,
        rInner: 0.098 * S,
        rSaucer: 0.110 * S,
        saucerH: 0.028 * S,
        rStem: 0.009 * S,
        rCore: 0.024 * S,
        outerCount,
        innerCount,
        leafScale: (0.86 + 0.16 * foliageDensity) * S
    });

    const matPot = makeMat('mat_pot_terracotta', 'stone_mineral', {
        color: pal.pot, roughness: 0.78, metalness: 0.02, microKind: 'stone', aoMode: 'warm'
    });
    const matPotRim = makeMat('mat_pot_rim', 'secondary_trim', {
        color: pal.rim, roughness: 0.48, metalness: 0.04, aoMode: 'warm'
    });
    const matSoil = makeMat('mat_soil_loam', 'stone_mineral', {
        color: '#463123', roughness: 0.92, metalness: 0.0, microKind: 'stone', aoMode: 'warm'
    });
    const matPebble = makeMat('mat_soil_pebble', 'stone_mineral', {
        color: '#8D877D', roughness: 0.84, metalness: 0.02
    });
    const matStem = makeMat('mat_herb_stem', 'organic_skin', {
        color: pal.stem, roughness: 0.54, metalness: 0.02, aoMode: 'warm'
    });
    const matLeaf = makeMat('mat_herb_leaf', 'organic_skin', {
        color: pal.leaf, roughness: 0.40, metalness: 0.03, aoMode: 'warm', aoBottom: 0.78, aoTop: 1.08
    });
    const matLeafTip = makeMat('mat_herb_leaf_tip', 'cloth_accent', {
        color: pal.tip, roughness: 0.34, metalness: 0.04, aoMode: 'warm', aoBottom: 0.84, aoTop: 1.10
    });
    const matNectar = makeMat('mat_nectar_core', 'emissive_core', {
        color: nectarHex, roughness: 0.14, metalness: 0.08,
        emissive: nectarHex, emissiveIntensity: nightMode ? 1.42 : 0.28,
        dayEmissive: nectarHex, dayEmissiveIntensity: 0.28,
        nightEmissive: nectarHex, nightEmissiveIntensity: 1.42,
        nightUseAccent: true
    });
    const matDew = makeMat('mat_leaf_dew', 'glass_clear', {
        color: '#E6F9FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.62, side: THREE.FrontSide, depthWrite: false
    });
    const matBrass = makeMat('mat_brass_band', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTwine = makeMat('mat_twine_cord', 'wood_natural', {
        color: '#A98456', roughness: 0.86, metalness: 0.0, microKind: 'woven_basket'
    });
    const matTag = makeMat('mat_tag_parchment', 'wood_natural', {
        color: pal.tagTint, roughness: 0.80, metalness: 0.0, microKind: 'cloth'
    });

    const matTagDecal = makeCanvasDecal('mat_apothecary_label', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F3E7CB';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6B4A2B';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 4;
        ctx.strokeRect(26, 26, w - 52, h - 52);

        ctx.fillStyle = '#D99B16';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.42, w * 0.22, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFF9E2';
        ctx.fillRect(w * 0.44, h * 0.27, w * 0.12, h * 0.30);
        ctx.fillRect(w * 0.35, h * 0.36, w * 0.30, h * 0.12);

        ctx.fillStyle = '#4A311C';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HERB +Y', w * 0.5, h * 0.78, w - 64);
    }, { width: 256, height: 256, roughness: 0.78, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.herbGrade] || PALETTES.golden;
        const glow = rHex(applied.accentColor, p.nectar);
        if (matByName.mat_pot_terracotta) matByName.mat_pot_terracotta.color.set(p.pot);
        if (matByName.mat_pot_rim) matByName.mat_pot_rim.color.set(p.rim);
        if (matByName.mat_herb_leaf) matByName.mat_herb_leaf.color.set(p.leaf);
        if (matByName.mat_herb_leaf_tip) matByName.mat_herb_leaf_tip.color.set(p.tip);
        if (matByName.mat_herb_stem) matByName.mat_herb_stem.color.set(p.stem);
        if (matByName.mat_brass_band) matByName.mat_brass_band.color.set(p.brass);
        if (matByName.mat_tag_parchment) matByName.mat_tag_parchment.color.set(p.tagTint);
        if (matByName.mat_nectar_core) {
            matByName.mat_nectar_core.color.set(glow);
            setDayEmissive(matByName.mat_nectar_core, glow, 0.28);
            setNightEmissive(matByName.mat_nectar_core, glow, 1.42);
        }
    });

    const evalPotOuterR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.potBaseY) / L.potH));
        if (u > 0.80) return L.rRim;
        const belly = Math.sin(u * Math.PI) * 0.010 * S;
        return L.rBot + (L.rTop - L.rBot) * (u / 0.80) + belly;
    };

    if (hasApothecaryTag) {
        const saucerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rSaucer * 0.82, 0], [L.rSaucer, L.saucerH * 0.72],
            [L.rSaucer * 1.03, L.saucerH], [L.rSaucer * 0.90, L.saucerH],
            [L.rSaucer * 0.78, L.potBaseY], [0, L.potBaseY]
        ], 20));
        animGroup.add(markNamedPart(makeMesh('pot_clay_saucer', saucerGeo, matPot)));
        saucerGeo.dispose();
    }

    const potGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.potBaseY],
        [L.rBot * 0.92, L.potBaseY],
        [L.rBot, L.potBaseY + 0.012 * S],
        [evalPotOuterR(L.potBaseY + L.potH * 0.36), L.potBaseY + L.potH * 0.36],
        [evalPotOuterR(L.potBaseY + L.potH * 0.68), L.potBaseY + L.potH * 0.68],
        [L.rTop, L.potBaseY + L.potH * 0.79],
        [L.rRim, L.potBaseY + L.potH * 0.82],
        [L.rRim, L.potTopY - 0.006 * S],
        [L.rRim - 0.008 * S, L.potTopY],
        [L.rInner, L.potTopY],
        [L.rInner * 0.96, L.soilY - 0.016 * S],
        [0, L.soilY - 0.016 * S]
    ], 22));
    const potMesh = markNamedPart(makeMesh('herb_terracotta_pot', potGeo, matPot));
    animGroup.add(potMesh);
    potGeo.dispose();

    const lipBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rInner + 0.002 * S, L.potTopY - 0.004 * S],
        [L.rRim + 0.003 * S, L.potTopY - 0.004 * S],
        [L.rRim + 0.003 * S, L.potBaseY + L.potH * 0.83],
        [L.rTop + 0.002 * S, L.potBaseY + L.potH * 0.81],
        [L.rInner + 0.002 * S, L.potBaseY + L.potH * 0.81]
    ], 22));
    animGroup.add(makeMesh('pot_glazed_rim_collar', lipBandGeo, matPotRim));
    lipBandGeo.dispose();

    for (const [idx, sgn] of [-1, 1].entries()) {
        const lugY = L.potBaseY + L.potH * 0.56;
        const lugR = evalPotOuterR(lugY);
        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.032 * S, 0.026 * S, 0.007 * S, 2, 2.3));
        const lug = makeMesh(`pot_side_lug_${idx === 0 ? 'r' : 'l'}`, lugGeo, matPotRim);
        lug.position.set(sgn * (lugR - 0.002 * S), lugY, 0);
        animGroup.add(lug);
        lugGeo.dispose();
    }

    const soilGeo = makeLatheProfile([
        [0, L.soilY - 0.012 * S],
        [L.rInner * 0.98, L.soilY - 0.012 * S],
        [L.rInner * 0.95, L.soilY + 0.006 * S],
        [L.rInner * 0.58, L.soilY + 0.022 * S],
        [0, L.soilY + 0.028 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('pot_soil_mound', soilGeo, matSoil)));
    soilGeo.dispose();

    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.35;
        const dist = (0.34 + 0.38 * ((i % 3) / 2)) * L.rInner;
        const rPeb = (0.011 + 0.005 * (i % 2)) * S;
        const pebGeo = makeSmoothBlob(rPeb, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.25, scaleY: 0.68, scaleZ: 1.0, seed: 41 + i * 7 });
        const peb = makeMesh(`soil_pebble_${i + 1}`, pebGeo, matPebble);
        const moundH = 0.024 * S * (1 - (dist / L.rInner) * 0.65);
        peb.position.set(Math.cos(ang) * dist, L.soilY + moundH - rPeb * 0.28, Math.sin(ang) * dist);
        peb.rotation.set((rand() - 0.5) * 0.3, ang, (rand() - 0.5) * 0.3);
        animGroup.add(peb);
        pebGeo.dispose();
    }

    const leafProfile = [
        [0, 0.32], [0.54, 0.24], [1.0, 0.08], [0.56, -0.18],
        [0, -0.32], [-0.56, -0.18], [-1.0, 0.08], [-0.54, 0.24]
    ];

    const buildHerbLeaf = (namePrefix, azRad, tierOpts) => {
        const {
            startDist, stemRise, stemOut, leafLen, leafW, leafThick,
            droop, matBlade, addDewdrop
        } = tierOpts;
        const ca = Math.cos(azRad), sa = Math.sin(azRad);
        const p0 = [ca * startDist, L.soilY + 0.004 * S, sa * startDist];
        const p1 = [ca * (startDist + stemOut * 0.48), L.soilY + stemRise * 0.58, sa * (startDist + stemOut * 0.48)];
        const p2 = [ca * (startDist + stemOut), L.soilY + stemRise, sa * (startDist + stemOut)];

        const stemGeo = makeTaperedTube([p0, p1, p2], [L.rStem * 0.95, L.rStem * 0.72, L.rStem * 0.56], 7, 6);
        animGroup.add(makeMesh(`${namePrefix}_stem`, stemGeo, matStem));
        stemGeo.dispose();

        const path = [
            [0, 0, -0.006 * S],
            [0, leafLen * 0.22, leafLen * 0.26],
            [0, leafLen * 0.30, leafLen * 0.56],
            [0, leafLen * (0.24 - droop * 0.45), leafLen * 0.82],
            [0, leafLen * (0.12 - droop), leafLen]
        ];
        const stations = [
            { t: 0.0, profile: leafProfile, scaleX: leafW * 0.16, scaleY: leafThick * 0.55 },
            { t: 0.28, profile: leafProfile, scaleX: leafW * 0.88, scaleY: leafThick * 1.0 },
            { t: 0.56, profile: leafProfile, scaleX: leafW * 1.0, scaleY: leafThick * 0.92 },
            { t: 0.82, profile: leafProfile, scaleX: leafW * 0.60, scaleY: leafThick * 0.62 },
            { t: 1.0, profile: leafProfile, scaleX: leafW * 0.06, scaleY: leafThick * 0.24 }
        ];
        const bladeGeo = makeLoftSurface(path, stations, {
            tubularSeg: 8, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
        });
        const blade = makeMesh(`${namePrefix}_blade`, bladeGeo, matBlade);
        blade.position.set(p2[0], p2[1], p2[2]);
        blade.rotation.set((rand() - 0.5) * 0.08, Math.atan2(ca, sa), (rand() - 0.5) * 0.08);
        animGroup.add(blade);
        bladeGeo.dispose();

        if (addDewdrop) {
            const dewGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.15, seed: 19 });
            const dew = makeMesh(`${namePrefix}_dewdrop`, dewGeo, matDew, false);
            dew.position.set(
                p2[0] + ca * leafLen * 0.44,
                p2[1] + leafLen * 0.31 + leafThick * 0.25,
                p2[2] + sa * leafLen * 0.44
            );
            animGroup.add(dew);
            dewGeo.dispose();
        }
    };

    for (let i = 0; i < L.outerCount; i++) {
        const az = (i / L.outerCount) * Math.PI * 2 + 0.18 + (rand() - 0.5) * 0.14;
        const sizeJitter = 0.93 + 0.14 * ((i % 3) / 2);
        buildHerbLeaf(`herb_outer_leaf_${i + 1}`, az, {
            startDist: 0.022 * S,
            stemRise: (0.082 + 0.010 * (i % 2)) * S,
            stemOut: 0.056 * S,
            leafLen: 0.148 * L.leafScale * sizeJitter,
            leafW: 0.046 * L.leafScale * sizeJitter,
            leafThick: 0.014 * S,
            droop: 0.24,
            matBlade: matLeaf,
            addDewdrop: i === 1
        });
    }

    for (let i = 0; i < L.innerCount; i++) {
        const az = ((i + 0.5) / L.innerCount) * Math.PI * 2 + 0.42 + (rand() - 0.5) * 0.12;
        const sizeJitter = 0.92 + 0.14 * ((i + 1) % 2);
        buildHerbLeaf(`herb_inner_leaf_${i + 1}`, az, {
            startDist: 0.012 * S,
            stemRise: (0.124 + 0.012 * (i % 2)) * S,
            stemOut: 0.030 * S,
            leafLen: 0.118 * L.leafScale * sizeJitter,
            leafW: 0.036 * L.leafScale * sizeJitter,
            leafThick: 0.012 * S,
            droop: 0.08,
            matBlade: matLeafTip,
            addDewdrop: false
        });
    }

    const mainStemGeo = makeTaperedTube([
        [0, L.soilY - 0.008 * S, 0],
        [0.004 * S, L.soilY + (L.blossomY - L.soilY) * 0.52, -0.003 * S],
        [0, L.blossomY - 0.014 * S, 0]
    ], [L.rStem * 1.35, L.rStem * 1.15, L.rStem * 0.95], 8, 8);
    animGroup.add(markNamedPart(makeMesh('herb_central_stem', mainStemGeo, matStem)));
    mainStemGeo.dispose();

    const calyxGeo = makeLatheProfile([
        [0, L.blossomY - 0.022 * S],
        [L.rStem * 1.15, L.blossomY - 0.020 * S],
        [0.028 * S, L.blossomY - 0.004 * S],
        [0.024 * S, L.blossomY + 0.004 * S],
        [0, L.blossomY]
    ], 12);
    animGroup.add(makeMesh('herb_blossom_calyx', calyxGeo, matStem));
    calyxGeo.dispose();

    const petalPath = [
        [0, 0, 0],
        [0, 0.018 * S, 0.022 * S],
        [0, 0.028 * S, 0.048 * S],
        [0, 0.022 * S, 0.068 * S]
    ];
    const petalStations = [
        { t: 0.0, profile: leafProfile, scaleX: 0.008 * S, scaleY: 0.005 * S },
        { t: 0.45, profile: leafProfile, scaleX: 0.022 * S, scaleY: 0.008 * S },
        { t: 0.80, profile: leafProfile, scaleX: 0.018 * S, scaleY: 0.006 * S },
        { t: 1.0, profile: leafProfile, scaleX: 0.004 * S, scaleY: 0.003 * S }
    ];
    const petalGeo = makeLoftSurface(petalPath, petalStations, {
        tubularSeg: 6, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + 0.25;
        const petal = makeMesh(`herb_blossom_petal_${i + 1}`, petalGeo, matLeafTip);
        petal.position.set(0, L.blossomY - 0.004 * S, 0);
        petal.rotation.set(0, a, 0);
        animGroup.add(petal);
    }
    petalGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.blossomY + 0.014 * S, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.006, bobHz: 0.75 }
    });
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
    corePivot.add(markNamedPart(makeMesh('herb_nectar_core', coreGeo, matNectar, false)));
    coreGeo.dispose();

    const stamenGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + 0.4;
        const st = makeMesh(`herb_stamen_bud_${i + 1}`, stamenGeo, matNectar, false);
        st.position.set(Math.cos(a) * 0.028 * S, 0.008 * S, Math.sin(a) * 0.028 * S);
        corePivot.add(st);
    }
    stamenGeo.dispose();

    const shootTip = [0.068 * S, L.blossomY + 0.048 * S, 0.052 * S];
    const shootGeo = makeTaperedTube([
        [0.012 * S, L.soilY + 0.010 * S, 0.008 * S],
        [0.046 * S, L.soilY + (L.blossomY - L.soilY) * 0.72, 0.036 * S],
        shootTip
    ], [L.rStem * 0.85, L.rStem * 0.62, L.rStem * 0.46], 8, 6);
    animGroup.add(makeMesh('herb_side_shoot_stem', shootGeo, matStem));
    shootGeo.dispose();

    const budGeo = makeSmoothBlob(0.019 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.85, scaleY: 1.25, scaleZ: 0.85, seed: 73 });
    const budMesh = markNamedPart(makeMesh('herb_healing_bud', budGeo, matNectar, false));
    budMesh.position.set(shootTip[0], shootTip[1] + 0.008 * S, shootTip[2]);
    budMesh.rotation.set(0.28, 0.4, -0.32);
    animGroup.add(budMesh);
    budGeo.dispose();

    if (hasApothecaryTag) {
        const bandY0 = L.potBaseY + L.potH * 0.71;
        const bandY1 = L.potBaseY + L.potH * 0.79;
        const rBand0 = evalPotOuterR(bandY0) + 0.003 * S;
        const rBand1 = evalPotOuterR(bandY1) + 0.003 * S;
        const brassBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rBand0 - 0.005 * S, bandY0], [rBand0 + 0.005 * S, bandY0],
            [rBand1 + 0.005 * S, bandY1], [rBand1 - 0.005 * S, bandY1],
            [rBand0 - 0.005 * S, bandY0]
        ], 22));
        animGroup.add(markNamedPart(makeMesh('pot_brass_collar', brassBandGeo, matBrass)));
        brassBandGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const rMid = (rBand0 + rBand1) * 0.5 + 0.004 * S;
            const riv = makeMesh(`pot_collar_rivet_${i + 1}`, rivetGeo, matBrass);
            riv.position.set(Math.cos(a) * rMid, (bandY0 + bandY1) * 0.5, Math.sin(a) * rMid);
            animGroup.add(riv);
        }
        rivetGeo.dispose();

        const cordY0 = L.potBaseY + L.potH * 0.62;
        const cordY1 = L.potBaseY + L.potH * 0.70;
        const twineGeo = wrapRibbonOnSurface(evalPotOuterR, cordY0, cordY1, {
            turns: 2, samples: 40, thickness: 0.006 * S, width: 0.007 * S, embed: 0.001 * S, profile: 'round'
        });
        animGroup.add(makeMesh('pot_twine_wrap', twineGeo, matTwine));
        twineGeo.dispose();

        const tagW = 0.056 * S;
        const tagH = 0.072 * S;
        const tagD = 0.008 * S;
        const tagCenterY = L.potBaseY + L.potH * 0.42;
        const maxSpanR = Math.max(
            evalPotOuterR(tagCenterY - tagH * 0.5),
            evalPotOuterR(tagCenterY),
            evalPotOuterR(tagCenterY + tagH * 0.5)
        );
        const tagZ = maxSpanR + 0.011 * S;

        const tagGeo = makeRoundedBox(tagW, tagH, tagD, 0.003 * S, 2, 2.3);
        const tagMesh = markNamedPart(makeMesh('pot_apothecary_tag', tagGeo, matTag));
        tagMesh.position.set(0, tagCenterY, tagZ);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('pot_tag_emblem_decal', tagMesh, matTagDecal, [tagW * 0.88, tagH * 0.88], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const loopGeo = makeTaperedTube([
            [0, cordY0 + 0.004 * S, evalPotOuterR(cordY0) + 0.003 * S],
            [0, tagCenterY + tagH * 0.48, tagZ + 0.002 * S],
            [0, tagCenterY + tagH * 0.36, tagZ]
        ], 0.0035 * S, 6, 6);
        animGroup.add(makeMesh('pot_tag_string', loopGeo, matTwine));
        loopGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.potBaseY + L.potH * 0.78, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_herb_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}